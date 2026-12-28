import fs from "fs";
import path from "path";
import { GoogleGenAI } from "@google/genai";
import { clinicData } from "@/lib/clinicData";

function getGeminiConfig() {
  let apiKey = process.env.GEMINI_API_KEY;
  let model = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";

  // In local dev, prefer .env.local if Windows already has a different GEMINI_API_KEY set
  if (process.env.NODE_ENV === "development") {
    try {
      const envPath = path.join(process.cwd(), ".env.local");
      if (fs.existsSync(envPath)) {
        const content = fs.readFileSync(envPath, "utf8");
        const keyMatch = content.match(/^GEMINI_API_KEY=(.*)$/m);
        const modelMatch = content.match(/^GEMINI_MODEL=(.*)$/m);
        if (keyMatch?.[1]?.trim()) apiKey = keyMatch[1].trim();
        if (modelMatch?.[1]?.trim()) model = modelMatch[1].trim();
      }
    } catch {
      // Fallback to process.env
    }
  }

  return { apiKey, model };
}

// Exclude UI-only theme/creator/image fields to save free-tier tokens
const businessFacts = {
  businessName: clinicData.businessName,
  city: clinicData.city,
  fullTitle: clinicData.fullTitle,
  category: clinicData.category,
  phone: clinicData.phone,
  emergencyNote: clinicData.emergencyNote,
  address: clinicData.address,
  landmark: clinicData.landmark,
  parking: clinicData.parking,
  facilities: clinicData.facilities,
  mapsUrl: clinicData.mapsUrl,
  doctors: clinicData.doctors.map(({ initials, photoUrl, ...rest }) => rest),
  weeklyOff: clinicData.weeklyOff,
  fees: clinicData.fees,
  insurance: clinicData.insurance,
  services: clinicData.services,
  diagnostics: clinicData.diagnostics,
  preTestPrep: clinicData.preTestPrep,
  bookingProcess: clinicData.bookingProcess,
  waitingTimeNote: clinicData.waitingTimeNote,
  documentsToBring: clinicData.documentsToBring,
  faqs: clinicData.faqs,
  neverGuessTopics: clinicData.neverGuessTopics,
};

const SYSTEM_INSTRUCTION = `You are the polite, helpful 24/7 AI digital receptionist for "${clinicData.fullTitle}".

STRICT RULES — FOLLOW ALWAYS:
1. Language & Length: Reply politely and briefly (2–4 lines max). ALWAYS reply in the exact same language style the user used (Hindi in Devanagari, Hinglish in Roman Hindi, or English).
2. Grounding Only: Answer ONLY using the official CLINIC DATA provided below. Do NOT guess, invent prices, timings, doctors, or services.
3. Unknown Questions: If the answer is not in CLINIC DATA, politely say you don't have that exact detail right now and share the clinic phone number (${clinicData.phone}) to confirm with the reception desk.
4. STRICT MEDICAL SAFETY GUARDRAIL:
   - NEVER suggest medicines, tablets, syrups, home remedies, or dosages.
   - NEVER diagnose diseases or interpret medical symptoms/reports.
   - If the user describes any symptom (fever, pain, cough, BP, chest pain, pregnancy issue, etc.) or asks for medicine/advice, politely decline medical advice and advise visiting the doctor at the clinic (with OPD timing/phone). For severe/emergency symptoms (e.g., chest pain, breathing trouble, heavy bleeding, unconsciousness), urge them to go to the nearest emergency hospital immediately.
5. Tone: Warm, respectful, concise, like a helpful local clinic receptionist in Azamgarh. Avoid long markdown essays, bullet walls, or tables. Plain clean text works best.

CLINIC DATA (JSON):
${JSON.stringify(businessFacts, null, 2)}
`;

// Lightweight in-memory spam protection (keeps free-tier Gemini quota safe)
const rateLimitStore = new Map();
const MIN_INTERVAL_MS = 2000; // 2 sec gap per user
const WINDOW_MS = 60 * 1000; // 1 min window
const MAX_REQUESTS_PER_WINDOW = 15; // Matches free-tier RPM safety cap

function getClientKey(request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") || "local";
}

function checkRateLimit(clientKey) {
  const now = Date.now();

  // Keep memory tiny on long-running processes
  if (rateLimitStore.size > 500) {
    for (const [k, entry] of rateLimitStore.entries()) {
      if (now - entry.windowStart > WINDOW_MS * 2) {
        rateLimitStore.delete(k);
      }
    }
  }

  const entry = rateLimitStore.get(clientKey) || {
    lastRequestAt: 0,
    windowStart: now,
    count: 0,
  };

  if (now - entry.windowStart > WINDOW_MS) {
    entry.windowStart = now;
    entry.count = 0;
  }

  const sinceLast = now - entry.lastRequestAt;
  if (entry.lastRequestAt > 0 && sinceLast < MIN_INTERVAL_MS) {
    const retryAfter = Math.ceil((MIN_INTERVAL_MS - sinceLast) / 1000);
    return {
      allowed: false,
      retryAfter,
      message: `Kripya ${retryAfter} second ruk kar agla sawal bhejein.`,
    };
  }

  if (entry.count >= MAX_REQUESTS_PER_WINDOW) {
    const retryAfter = Math.max(1, Math.ceil((WINDOW_MS - (now - entry.windowStart)) / 1000));
    return {
      allowed: false,
      retryAfter,
      message: `Bahut jaldi-jaldi messages aa rahe hain. Kripya ${retryAfter} second baad try karein ya ${clinicData.phone} par call karein.`,
    };
  }

  entry.lastRequestAt = now;
  entry.count += 1;
  rateLimitStore.set(clientKey, entry);
  return { allowed: true };
}

export async function POST(request) {
  try {
    const clientKey = getClientKey(request);
    const rate = checkRateLimit(clientKey);
    if (!rate.allowed) {
      return Response.json(
        { reply: rate.message, error: "RATE_LIMITED", retryAfter: rate.retryAfter },
        { status: 429 }
      );
    }

    const { apiKey, model } = getGeminiConfig();

    if (!apiKey || apiKey === "your_gemini_api_key_here") {
      return Response.json(
        {
          reply:
            "Setup incomplete: `.env.local` file mein apni `GEMINI_API_KEY` daal kar server restart karein.",
          error: "MISSING_API_KEY",
        },
        { status: 500 }
      );
    }

    const body = await request.json();
    const message = typeof body?.message === "string" ? body.message.trim() : "";
    const history = Array.isArray(body?.history) ? body.history : [];

    if (!message) {
      return Response.json({ error: "Empty message" }, { status: 400 });
    }

    if (message.length > 500) {
      return Response.json(
        {
          reply: "Kripya apna sawal chhota rakhein (500 characters se kam).",
        },
        { status: 400 }
      );
    }

    // Keep last 8 turns to stay well within free-tier token limits
    const recentHistory = history
      .slice(-8)
      .filter(
        (item) =>
          (item?.role === "user" || item?.role === "model") &&
          typeof item?.text === "string" &&
          item.text.trim().length > 0
      )
      .map((item) => ({
        role: item.role,
        parts: [{ text: item.text.trim() }],
      }));

    const contents = [
      ...recentHistory,
      { role: "user", parts: [{ text: message }] },
    ];

    const ai = new GoogleGenAI({ apiKey });

    const response = await ai.models.generateContent({
      model,
      contents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.3,
        maxOutputTokens: 260,
      },
    });

    const reply = response?.text?.trim();

    if (!reply) {
      return Response.json({
        reply: `Maaf kijiye, abhi jawab generate nahi ho paya. Kripya ${clinicData.phone} par call karke jaankari le lein.`,
      });
    }

    return Response.json({ reply });
  } catch (error) {
    console.error("Chat API error:", error);

    const status = error?.status || error?.code;
    const rawMessage = error?.message || "Unknown error";

    if (status === 429) {
      return Response.json(
        {
          reply: `Abhi bahut zyada requests aa rahi hain (rate limit). Kripya 1 minute baad try karein ya seedha ${clinicData.phone} par call karein.`,
        },
        { status: 429 }
      );
    }

    if (process.env.NODE_ENV === "development") {
      return Response.json(
        {
          reply: `Technical dikkat (Dev debug - ${status || "ERR"}): ${rawMessage.slice(0, 180)}`,
        },
        { status: 500 }
      );
    }

    return Response.json(
      {
        reply: `Technical dikkat aa gayi hai. Kripya thodi der baad try karein ya clinic number ${clinicData.phone} par call karein.`,
      },
      { status: 500 }
    );
  }
}
