"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { clinicData, getInstantReply } from "@/lib/clinicData";
import ClinicInfoSheet from "@/components/ClinicInfoSheet";
import PricingModal from "@/components/PricingModal";
import PwaInstallButton from "@/components/PwaInstallButton";
import {
  CalendarIcon,
  CheckCircleIcon,
  ClockIcon,
  DoubleCheckIcon,
  InfoIcon,
  MapPinIcon,
  MicIcon,
  PhoneIcon,
  PrinterIcon,
  RefreshIcon,
  RupeeIcon,
  SendIcon,
  StethoscopeIcon,
} from "@/components/Icons";

function formatTime(date) {
  return date.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

function getInitialMessage() {
  return {
    id: "welcome-1",
    role: "model",
    text: clinicData.welcomeMessage,
    time: "",
  };
}

function QuickReplyIcon({ type }) {
  if (type === "clock") return <ClockIcon className="h-3.5 w-3.5 shrink-0" />;
  if (type === "rupee") return <RupeeIcon className="h-3.5 w-3.5 shrink-0" />;
  if (type === "calendar") return <CalendarIcon className="h-3.5 w-3.5 shrink-0" />;
  return <StethoscopeIcon className="h-3.5 w-3.5 shrink-0" />;
}

/** Auto-turns phone numbers inside AI replies into tappable tel: links */
function renderMessageText(text) {
  const splitRegex = /(\+91[\s-]?\d{5}[\s-]?\d{5})/g;
  const isPhoneRegex = /^\+91[\s-]?\d{5}[\s-]?\d{5}$/;
  const parts = text.split(splitRegex);
  return parts.map((part, i) => {
    if (isPhoneRegex.test(part)) {
      const cleaned = part.replace(/[\s-]/g, "");
      return (
        <a
          key={i}
          href={`tel:${cleaned}`}
          className="font-semibold underline decoration-emerald-600/50 underline-offset-2"
          style={{ color: "var(--brand-primary)" }}
        >
          {part}
        </a>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

const themeVars = {
  "--brand-primary": clinicData.theme.primary,
  "--brand-primary-dark": clinicData.theme.primaryDark,
  "--brand-accent": clinicData.theme.accent,
  "--brand-bubble-user": clinicData.theme.bubbleUser,
  "--brand-soft-bg": clinicData.theme.softBg,
  "--brand-badge-text": clinicData.theme.badgeText,
};

const COOLDOWN_SECONDS = 3; // Spam protection gap between AI messages

export default function ChatWidget() {
  const [messages, setMessages] = useState([getInitialMessage()]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [usedQuickIds, setUsedQuickIds] = useState([]);
  const [cooldown, setCooldown] = useState(0);
  const [infoOpen, setInfoOpen] = useState(false);
  const [pricingOpen, setPricingOpen] = useState(false);
  const [shareUrl, setShareUrl] = useState("");

  // Voice input state (Web Speech API — free, ₹0)
  const [voiceSupported, setVoiceSupported] = useState(false);
  const [listening, setListening] = useState(false);
  const [voiceHint, setVoiceHint] = useState("");

  const bottomRef = useRef(null);
  const inputRef = useRef(null);
  const recognitionRef = useRef(null);
  const cooldownTimerRef = useRef(null);
  const instantTimerRef = useRef(null);

  useEffect(() => {
    setMessages((prev) =>
      prev.map((m, idx) =>
        idx === 0 && !m.time ? { ...m, time: formatTime(new Date()) } : m
      )
    );
    setShareUrl(window.location.origin);

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      setVoiceSupported(true);
    }

    return () => {
      clearInterval(cooldownTimerRef.current);
      clearTimeout(instantTimerRef.current);
      try {
        recognitionRef.current?.stop();
      } catch {
        // Ignore cleanup errors
      }
    };
  }, []);

  function startCooldown(seconds = COOLDOWN_SECONDS) {
    clearInterval(cooldownTimerRef.current);
    setCooldown(seconds);
    cooldownTimerRef.current = setInterval(() => {
      setCooldown((prev) => {
        if (prev <= 1) {
          clearInterval(cooldownTimerRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  function resetChat() {
    clearTimeout(instantTimerRef.current);
    clearInterval(cooldownTimerRef.current);
    setMessages([{ ...getInitialMessage(), time: formatTime(new Date()) }]);
    setUsedQuickIds([]);
    setCooldown(0);
    setLoading(false);
    setInput("");
    setVoiceHint("");
    inputRef.current?.focus();
  }

  // Zero-quota instant reply directly from clinicData (no Gemini API call!)
  function handleQuickReply(item) {
    if (loading) return;

    const instantText = getInstantReply(item.id);
    if (!instantText) {
      sendMessage(item.prompt);
      return;
    }

    setUsedQuickIds((prev) =>
      prev.includes(item.id) ? prev : [...prev, item.id]
    );

    const userMsg = {
      id: `u-${Date.now()}`,
      role: "user",
      text: item.label,
      time: formatTime(new Date()),
    };

    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    clearTimeout(instantTimerRef.current);
    instantTimerRef.current = setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: `i-${Date.now()}`,
          role: "model",
          text: instantText,
          time: formatTime(new Date()),
          instant: true,
        },
      ]);
      setLoading(false);
      inputRef.current?.focus();
    }, 220);
  }

  function toggleVoiceInput() {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    if (listening && recognitionRef.current) {
      recognitionRef.current.stop();
      setListening(false);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = "hi-IN";
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setListening(true);
        setVoiceHint("Sun raha hoon... apna sawal boliye");
      };

      recognition.onresult = (event) => {
        let transcript = "";
        for (let i = 0; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript;
        }
        setInput(transcript.trim());
      };

      recognition.onerror = (event) => {
        setListening(false);
        if (event.error === "not-allowed") {
          setVoiceHint("Mic permission allow karein ya type karke poochein.");
        } else {
          setVoiceHint("Voice samajh nahi aaya, kripya dobara try karein.");
        }
      };

      recognition.onend = () => {
        setListening(false);
        setTimeout(() => setVoiceHint(""), 2500);
        inputRef.current?.focus();
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch {
      setListening(false);
      setVoiceHint("Mic start nahi ho paya — kripya type karke poochein.");
    }
  }

  async function sendMessage(rawText) {
    const text = rawText.trim();
    if (!text || loading || cooldown > 0) return;

    if (listening && recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // Ignore
      }
      setListening(false);
    }

    setVoiceHint("");
    setInput("");

    const userMsg = {
      id: `u-${Date.now()}`,
      role: "user",
      text,
      time: formatTime(new Date()),
    };

    const historyPayload = messages
      .filter((m) => m.id !== "welcome-1")
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, history: historyPayload }),
      });

      const data = await res.json();
      const botText =
        data?.reply ||
        `Maaf kijiye, abhi jawab nahi mil paya. Kripya ${clinicData.phone} par call karein.`;

      setMessages((prev) => [
        ...prev,
        {
          id: `b-${Date.now()}`,
          role: "model",
          text: botText,
          time: formatTime(new Date()),
        },
      ]);

      const waitSec =
        res.status === 429 && Number.isFinite(data?.retryAfter)
          ? Math.min(data.retryAfter, 60)
          : COOLDOWN_SECONDS;
      startCooldown(waitSec);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          role: "model",
          text: `Internet ya server error aa gaya hai. Kripya dobara try karein ya ${clinicData.phone} par call karein.`,
          time: formatTime(new Date()),
        },
      ]);
      startCooldown(COOLDOWN_SECONDS);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    sendMessage(input);
  }

  return (
    <main
      style={themeVars}
      className="app-backdrop flex h-[100dvh] w-full items-center justify-center lg:gap-12 lg:px-8"
    >
      {/* Desktop Showcase Side Panel (helps during live client pitches!) */}
      <aside className="hidden lg:flex w-full max-w-[360px] flex-col gap-5">
        <div>
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11.5px] font-semibold shadow-sm border border-black/5 bg-white"
            style={{ color: "var(--brand-badge-text)" }}
          >
            <span className="h-2 w-2 rounded-full bg-[#25D366] online-pulse" />
            Live Interactive Demo
          </span>

          <h2 className="mt-3 text-[30px] font-extrabold leading-tight tracking-tight text-[#111b21]">
            {clinicData.businessName}
          </h2>
          <p className="mt-1 text-[14.5px] font-medium text-[#54656f]">
            {clinicData.category} • {clinicData.city}
          </p>
        </div>

        <ul className="space-y-2.5 text-[13.5px] text-[#2c3a43]">
          {clinicData.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <span className="mt-0.5 shrink-0" style={{ color: "var(--brand-primary)" }}>
                <CheckCircleIcon className="h-4 w-4" />
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {/* Live QR Card */}
        <div className="rounded-3xl border border-black/5 bg-white/90 p-5 shadow-lg backdrop-blur">
          <div className="flex items-center gap-4">
            <div className="flex h-[96px] w-[96px] shrink-0 items-center justify-center rounded-2xl border border-black/10 bg-white p-2 shadow-inner">
              {shareUrl ? (
                <QRCodeSVG
                  value={shareUrl}
                  size={80}
                  level="M"
                  fgColor={clinicData.theme.primaryDark}
                />
              ) : (
                <div className="h-full w-full animate-pulse rounded-lg bg-gray-100" />
              )}
            </div>
            <div className="min-w-0">
              <p className="text-[13.5px] font-bold text-[#111b21]">
                Scan on Mobile
              </p>
              <p className="mt-0.5 text-[12px] leading-snug text-[#54656f]">
                Apne phone ke camera se scan karke real mobile view test karein.
              </p>
              <Link
                href="/qr"
                className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11.5px] font-semibold text-white shadow-sm transition hover:opacity-95"
                style={{ backgroundColor: "var(--brand-primary)" }}
              >
                <PrinterIcon className="h-3.5 w-3.5" />
                Print QR Standee
              </Link>
            </div>
          </div>
        </div>
      </aside>

      {/* Phone-frame Chat Shell (Full screen on mobile, sleek phone frame on desktop) */}
      <div className="relative flex h-full w-full flex-col overflow-hidden bg-white md:h-[min(780px,93dvh)] md:max-w-[430px] md:rounded-[30px] md:border-[6px] md:border-[#1f2933] md:shadow-[0_24px_70px_rgba(11,20,26,0.28)]">
        {/* Header */}
        <header
          className="flex shrink-0 items-center justify-between px-3.5 py-3 text-white shadow-sm"
          style={{
            background: `linear-gradient(135deg, var(--brand-primary) 0%, var(--brand-primary-dark) 100%)`,
          }}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div
              className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white text-[14px] font-extrabold shadow-sm"
              style={{ color: "var(--brand-primary)" }}
            >
              {clinicData.logoUrl ? (
                <img
                  src={clinicData.logoUrl}
                  alt={clinicData.businessName}
                  className="h-full w-full rounded-2xl object-cover"
                />
              ) : (
                clinicData.logoInitials
              )}
              <span
                className="online-pulse absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 bg-[#25D366]"
                style={{ borderColor: "var(--brand-primary-dark)" }}
                aria-hidden="true"
              />
            </div>

            <div className="min-w-0">
              <h1 className="truncate text-[15px] font-bold leading-tight tracking-tight">
                {clinicData.fullTitle}
              </h1>
              <p className="mt-0.5 flex items-center gap-1.5 text-[11.5px] text-emerald-100/95">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#25D366]" />
                Online • {clinicData.tagline}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <PwaInstallButton />
            <button
              type="button"
              onClick={resetChat}
              title="New chat"
              aria-label="Start new chat"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white/12 transition hover:bg-white/22 active:scale-95"
            >
              <RefreshIcon className="h-4 w-4 text-white" />
            </button>
            <button
              type="button"
              onClick={() => setInfoOpen(true)}
              title="Doctors, fees & location"
              aria-label="Open clinic info"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white/12 transition hover:bg-white/22 active:scale-95"
            >
              <InfoIcon className="h-4 w-4 text-white" />
            </button>
          </div>
        </header>

        {/* Sleek Quick-Action Bar */}
        <div className="flex shrink-0 items-center gap-1.5 border-b border-black/5 bg-white px-3 py-2">
          <a
            href={clinicData.phoneHref}
            className="group flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#f3f5f4] py-1.5 text-[12px] font-semibold text-[#111b21] transition hover:bg-[var(--brand-primary)] hover:text-white active:scale-[0.98]"
          >
            <span className="text-[var(--brand-primary)] transition group-hover:text-white">
              <PhoneIcon className="h-3.5 w-3.5" />
            </span>
            Call
          </a>
          <a
            href={clinicData.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#f3f5f4] py-1.5 text-[12px] font-semibold text-[#111b21] transition hover:bg-[var(--brand-primary)] hover:text-white active:scale-[0.98]"
          >
            <span className="text-[var(--brand-primary)] transition group-hover:text-white">
              <MapPinIcon className="h-3.5 w-3.5" />
            </span>
            Directions
          </a>
          <button
            type="button"
            onClick={() => setInfoOpen(true)}
            className="group flex flex-[1.25] items-center justify-center gap-1.5 rounded-xl bg-[#f3f5f4] py-1.5 text-[12px] font-semibold text-[#111b21] transition hover:bg-[var(--brand-primary)] hover:text-white active:scale-[0.98]"
          >
            <span className="text-[var(--brand-primary)] transition group-hover:text-white">
              <StethoscopeIcon className="h-3.5 w-3.5" />
            </span>
            Doctors & Fees
          </button>
        </div>

        {/* Chat Stream */}
        <section className="whatsapp-bg chat-scroll flex-1 overflow-y-auto px-3 py-3">
          {/* Date pill (clean WhatsApp style) */}
          <div className="mb-3 flex justify-center">
            <span className="inline-flex items-center rounded-lg border border-black/5 bg-white/90 px-3 py-1 text-[11px] font-medium text-[#54656f] shadow-sm backdrop-blur-sm">
              Today
            </span>
          </div>

          <div className="flex flex-col gap-2.5">
            {/* Messages */}
            {messages.map((msg, idx) => {
              const isUser = msg.role === "user";
              const isWelcome = idx === 0 && msg.id === "welcome-1";

              return (
                <div
                  key={msg.id}
                  className={`msg-in flex ${isUser ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`relative max-w-[84%] rounded-2xl px-3.5 py-2.5 text-[14px] leading-relaxed shadow-[0_1px_2px_rgba(11,20,26,0.12)] whitespace-pre-wrap break-words ${
                      isUser
                        ? "rounded-tr-sm text-[#111b21]"
                        : "rounded-tl-sm bg-white text-[#111b21]"
                    }`}
                    style={
                      isUser
                        ? { backgroundColor: "var(--brand-bubble-user)" }
                        : undefined
                    }
                  >
                    {isWelcome && (
                      <div className="mb-1.5 flex items-center justify-between gap-2 border-b border-black/5 pb-1.5">
                        <span
                          className="text-[11.5px] font-bold"
                          style={{ color: "var(--brand-primary)" }}
                        >
                          {clinicData.businessName}
                        </span>
                        <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                          {clinicData.hoursSummary.split("•")[0].trim()}
                        </span>
                      </div>
                    )}

                    <p className="m-0">
                      {isUser ? msg.text : renderMessageText(msg.text)}
                    </p>

                    <div className="mt-1 flex items-center justify-end gap-1.5 text-[10px] text-[#667781]">
                      {msg.instant && (
                        <span
                          className="rounded-full px-1.5 py-[1px] text-[9.5px] font-semibold"
                          style={{
                            backgroundColor: "var(--brand-soft-bg)",
                            color: "var(--brand-badge-text)",
                          }}
                        >
                          Instant
                        </span>
                      )}
                      <span>{msg.time}</span>
                      {isUser && (
                        <DoubleCheckIcon className="h-3.5 w-3.5 text-[#53bdeb]" />
                      )}
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Typing Indicator */}
            {loading && (
              <div className="msg-in flex justify-start">
                <div className="flex items-center gap-1.5 rounded-2xl rounded-tl-sm bg-white px-4 py-3 shadow-sm">
                  <span className="typing-dot h-2 w-2 rounded-full bg-[#075E54]/70" />
                  <span className="typing-dot h-2 w-2 rounded-full bg-[#075E54]/70" />
                  <span className="typing-dot h-2 w-2 rounded-full bg-[#075E54]/70" />
                </div>
              </div>
            )}

            {/* Starter Quick Replies (0 Gemini quota — instant local replies!) */}
            {!loading &&
              clinicData.quickReplies.some((q) => !usedQuickIds.includes(q.id)) && (
                <div className="msg-in mt-1.5 flex flex-wrap gap-2">
                  {clinicData.quickReplies
                    .filter((item) => !usedQuickIds.includes(item.id))
                    .map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleQuickReply(item)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white/95 px-3.5 py-2 text-[12.5px] font-semibold text-[var(--brand-primary)] shadow-sm transition hover:border-[var(--brand-primary)] hover:bg-[var(--brand-primary)] hover:text-white active:scale-95"
                      >
                        <QuickReplyIcon type={item.icon} />
                        {item.label}
                      </button>
                    ))}
                </div>
              )}

            <div ref={bottomRef} />
          </div>
        </section>

        {/* Voice Feedback Banner */}
        {voiceHint && (
          <div className="fade-in flex shrink-0 items-center justify-center gap-2 border-t border-black/5 bg-emerald-50 px-3 py-1.5 text-[11.5px] font-medium text-[#065f46]">
            {listening && (
              <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
            )}
            <span>{voiceHint}</span>
          </div>
        )}

        {/* Bottom Input Bar */}
        <footer className="shrink-0 border-t border-black/5 bg-[#f0f2f5] px-2.5 pb-2 pt-2">
          <form onSubmit={handleSubmit} className="flex items-center gap-2">
            <div className="flex flex-1 items-center rounded-full bg-white pl-4 pr-1.5 shadow-sm ring-1 ring-black/5 focus-within:ring-2 focus-within:ring-[#075E54]/35">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={
                  listening
                    ? "Listening..."
                    : "How can we help you?"
                }
                disabled={loading}
                maxLength={500}
                className="min-w-0 flex-1 bg-transparent py-2.5 text-[14px] text-[#111b21] placeholder-[#667781] outline-none disabled:opacity-60"
              />

              {voiceSupported && (
                <button
                  type="button"
                  onClick={toggleVoiceInput}
                  disabled={loading}
                  title="Hindi / Hinglish voice typing"
                  aria-label={listening ? "Stop voice input" : "Start voice input"}
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition active:scale-95 ${
                    listening
                      ? "mic-pulse bg-red-500 text-white"
                      : "text-[#54656f] hover:bg-gray-100"
                  }`}
                >
                  <MicIcon className="h-4 w-4" />
                </button>
              )}
            </div>

            <button
              type="submit"
              disabled={loading || cooldown > 0 || !input.trim()}
              aria-label="Send message"
              title={cooldown > 0 ? `Wait ${cooldown}s` : "Send message"}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white shadow-sm transition hover:opacity-95 active:scale-95 disabled:opacity-50"
              style={{ backgroundColor: "var(--brand-primary)" }}
            >
              {cooldown > 0 ? (
                <span className="text-[12px] font-bold">{cooldown}s</span>
              ) : (
                <SendIcon className="h-5 w-5 translate-x-[1px]" />
              )}
            </button>
          </form>

          <p className="mt-1.5 text-center text-[10px] text-[#667781]">
            Powered by{" "}
            {clinicData.creator.showPricingModal ? (
              <button
                type="button"
                onClick={() => setPricingOpen(true)}
                className="font-semibold underline decoration-black/20 underline-offset-2 transition hover:opacity-80"
                style={{ color: "var(--brand-primary)" }}
              >
                {clinicData.creator.name}
              </button>
            ) : (
              <a
                href={clinicData.creator.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold underline decoration-black/20 underline-offset-2 transition hover:opacity-80"
                style={{ color: "var(--brand-primary)" }}
              >
                {clinicData.creator.name}
              </a>
            )}
          </p>
        </footer>

        {/* Slide-up Clinic Info & Doctors Drawer */}
        <ClinicInfoSheet open={infoOpen} onClose={() => setInfoOpen(false)} />

        {/* Sleek Arqum AI Pricing Modal */}
        {clinicData.creator.showPricingModal && (
          <PricingModal
            open={pricingOpen}
            onClose={() => setPricingOpen(false)}
          />
        )}
      </div>
    </main>
  );
}
