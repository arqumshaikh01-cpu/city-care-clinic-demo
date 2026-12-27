/**
 * ============================================================
 *  REUSABLE BUSINESS DATA & THEME CONFIG
 *  Naye client (Clinic / Salon / Coaching / Lab / Gym / Hotel)
 *  ke liye sirf is file ko edit karein — poora app, colors,
 *  doctor/service cards, AI jawab aur QR standee apne aap
 *  update ho jayenge!
 * ============================================================
 */

export const clinicData = {
  businessName: "City Care Clinic",
  city: "Azamgarh, Uttar Pradesh",
  fullTitle: "City Care Clinic, Azamgarh",
  category: "General & Women's Health Clinic",
  tagline: "24/7 AI Receptionist",
  logoInitials: "CC",
  // Optional DP/Logo: file ko d:\clinic-chatbot\public\ mein rakhein (e.g. "/logo.png")
  // Khali "" rakhne par initials ("CC") dikhenge.
  logoUrl: "/logo.jpg",
  hoursSummary: "Mon–Sat • 10:00 AM – 8:30 PM",
  responseHint: "Instant reply • Hindi & English",

  // Aapki khud ki agency / creator branding (free referral WhatsApp link!)
  // Jab bhi apna final brand naam decide karein, sirf "name" badal dein.
  creator: {
    name: "Arqum AI",
    whatsappHref:
      "https://wa.me/919005951898?text=Hi%2C%20mujhe%20bhi%20apne%20business%20ke%20liye%20AI%20receptionist%20chahiye.",
  },

  // Theme colors — naye client ke brand ke hisaab se badal sakte hain
  // Example: Salon (Gold/Black): #1f2937 / #b45309
  //          Hospital (Blue):    #0f4c81 / #0284c7
  //          Clinic (Teal):      #075E54 / #0f766e
  theme: {
    primary: "#075E54",
    primaryDark: "#05473f",
    accent: "#128C7E",
    bubbleUser: "#DCF8C6",
    softBg: "#e8f3f1",
    badgeText: "#065f46",
  },

  welcomeMessage:
    "Namaste! 👋 City Care Clinic, Azamgarh mein aapka swagat hai. Main aapka digital receptionist hoon. Aap OPD timing, fees, location, doctors ya appointment ke baare mein pooch sakte hain.",

  // Desktop showcase panel highlights (sirf laptop demo screen par dikhte hain)
  highlights: [
    "24×7 digital receptionist — instant replies",
    "No app required — open via link or QR code",
    "Replies in your preferred language",
  ],

  // Starter quick-reply buttons (0 Gemini quota — seedha clinicData se instant jawab!)
  quickReplies: [
    { id: "timing", label: "OPD Timing", prompt: "OPD Timing", icon: "clock" },
    { id: "fees", label: "Fees & Location", prompt: "Fees & Location", icon: "rupee" },
    { id: "booking", label: "Book Appointment", prompt: "Book Appointment", icon: "calendar" },
    { id: "doctors", label: "Doctors", prompt: "Available doctors kaun hain?", icon: "stethoscope" },
  ],

  // Contact details (sample data for demo)
  phone: "+91 98765 43210",
  phoneHref: "tel:+919876543210",
  whatsappHref:
    "https://wa.me/919876543210?text=Namaste%2C%20mujhe%20appointment%20ke%20baare%20mein%20jaankari%20chahiye.",
  whatsappNote: "Reception desk par call ya message karke slot confirm kar sakte hain.",

  // Address, landmark & Google Maps link
  address:
    "Shop No. 12, Near Civil Lines Crossing, Opposite District Hospital Road, Azamgarh, UP - 276001",
  landmark: "Civil Lines Crossing ke paas, SBI ATM ke bagal mein",
  parking: "Free bike aur car parking available hai.",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Civil+Lines+Crossing+Azamgarh+Uttar+Pradesh",

  // Doctors list (AI + Info Drawer dono yahan se data lete hain)
  doctors: [
    {
      initials: "RV",
      photoUrl: "/dr-verma.jpg",
      name: "Dr. Rajesh Verma",
      qualification: "MBBS, MD (General Medicine)",
      specialty: "General Physician (Bukhar, BP, Sugar, Seasonal Illness, Routine Checkup)",
      fee: "₹300",
      daysLabel: "Mon – Sat",
      morningShift: "10:00 AM – 2:00 PM",
      eveningShift: "5:30 PM – 8:30 PM",
    },
    {
      initials: "NS",
      photoUrl: "/dr-neha.jpg",
      name: "Dr. Neha Singh",
      qualification: "MBBS, DGO",
      specialty: "Women's Health & Basic Consultation",
      fee: "₹400",
      daysLabel: "Mon–Sat (Alt. Shifts)",
      morningShift: "Mon, Wed, Fri: 11:00 AM – 2:00 PM",
      eveningShift: "Tue, Thu, Sat: 5:30 PM – 8:00 PM",
    },
  ],

  // Closed day / Sunday info
  weeklyOff:
    "Sunday ko regular OPD band rehti hai. Emergency mein nearest hospital se sampark karein.",

  // Fees (sample data for demo)
  fees: {
    firstVisit: "₹300 (General Physician) / ₹400 (Women's Health)",
    followUp: "₹150 (7 din ke andar follow-up visit ke liye)",
    paymentModes: "Cash, UPI (PhonePe, Google Pay, Paytm) accepted",
  },

  paymentList: ["Cash", "PhonePe", "Google Pay", "Paytm"],

  // Services available
  services: [
    "General OPD Consultation",
    "BP & Sugar Screening",
    "ECG & Basic Health Checkup",
    "Follow-up Consultation",
    "Women's Health Consultation",
  ],

  // Appointment booking instructions
  bookingProcess:
    "Appointment book karne ke liye hamare reception number +91 98765 43210 par call karein ya seedha clinic par aakar token le sakte hain (walk-in allowed hai). Pehle aane wale ko pehle chance milta hai.",

  // Extra FAQs
  faqs: [
    {
      q: "Kya Sunday ko clinic khula rehta hai?",
      a: "Nahi, Sunday ko regular OPD band rehti hai. Monday se Saturday morning (10 AM–2 PM) aur evening (5:30 PM–8:30 PM) OPD chalti hai.",
    },
    {
      q: "Kya blood test yahin hota hai?",
      a: "Basic BP aur Sugar checkup clinic mein hota hai. Detailed lab tests ke liye doctor aapko nearest pathology lab suggest kar denge.",
    },
    {
      q: "Kya online payment chalta hai?",
      a: "Ji haan, Cash aur sabhi UPI apps (PhonePe, Google Pay, Paytm) accept kiye jaate hain.",
    },
  ],
};

/**
 * Instant Zero-Token Replies (Gemini API call nahi hota — 0 quota waste!)
 * Ye function hamesha upar diye gaye clinicData se fresh data padhta hai,
 * isliye naye client ke liye sirf upar data badalne par yeh bhi update ho jata hai.
 */
export function getInstantReply(quickReplyId) {
  if (quickReplyId === "timing") {
    const lines = clinicData.doctors.map(
      (d) =>
        `${d.name}: Morning ${d.morningShift} | Evening ${d.eveningShift}`
    );
    return `OPD Timings (${clinicData.businessName}):\n${lines.join("\n")}\n${clinicData.weeklyOff}\n\nAppointment ya jaankari ke liye call karein: ${clinicData.phone}`;
  }

  if (quickReplyId === "fees") {
    return `Fees: ${clinicData.fees.firstVisit}\nFollow-up: ${clinicData.fees.followUp}\nPayment: ${clinicData.fees.paymentModes}\n\nLocation: ${clinicData.address}\nLandmark: ${clinicData.landmark}\n\nCall / Appointment ke liye: ${clinicData.phone}`;
  }

  if (quickReplyId === "booking") {
    return `${clinicData.bookingProcess}\n\n${clinicData.whatsappNote}`;
  }

  if (quickReplyId === "doctors") {
    const docLines = clinicData.doctors.map(
      (d) => `• ${d.name} (${d.qualification}) — ${d.fee}`
    );
    return `Hamare Doctors:\n${docLines.join("\n")}\n\nFull schedule dekhne ke liye upar "Doctors & Fees" button dabayein ya ${clinicData.phone} par call karein.`;
  }

  return null;
}
