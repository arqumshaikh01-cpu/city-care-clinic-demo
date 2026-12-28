/**
 * ============================================================
 *  REUSABLE BUSINESS DATA & THEME CONFIG (PRO-LEVEL DEMO)
 *  Powered by: Arqum AI — Client Onboarding Checklist ke hisaab
 *  se full realistic sample data bhara gaya hai.
 *
 *  Naye client ke liye sirf is file ka data (+ public/ photos)
 *  replace karein — poora app, AI replies, Info Sheet aur QR
 *  standee apne aap update ho jayenge!
 * ============================================================
 */

export const clinicData = {
  // ── A. Brand Identity ──────────────────────────────────────
  businessName: "City Care Clinic",
  city: "Azamgarh, Uttar Pradesh",
  fullTitle: "City Care Clinic, Azamgarh",
  category: "General & Women's Health Clinic",
  tagline: "24/7 AI Receptionist",
  logoInitials: "CC",
  logoUrl: "/logo.jpg",
  hoursSummary: "Mon–Sat • 10:00 AM – 8:30 PM",
  responseHint: "Instant reply • Hindi & English",

  // Creator / Agency Branding
  // showPricingModal: true -> "Arqum AI" tap karne par sleek Pricing Window khulegi
  // showPricingModal: false -> direct WhatsApp link (ya white-label ke liye UI se hide karein)
  creator: {
    name: "Arqum AI",
    whatsappNumber: "919005951898",
    whatsappHref:
      "https://wa.me/919005951898?text=Hi%2C%20mujhe%20bhi%20apne%20business%20ke%20liye%20AI%20receptionist%20chahiye.",
    showPricingModal: true,
    pricing: {
      headline: "24×7 AI Receptionist for Your Business",
      subline: "Link • Counter QR Standee • Installable Mini-App — No Play Store needed",
      plans: [
        {
          id: "starter",
          name: "Starter",
          badge: "",
          tagline: "Small clinics, salons & shops",
          setupPrice: "₹2,999",
          monthlyPrice: "₹499",
          yearlyPrice: "₹4,990",
          yearlySavings: "Save ₹998",
          highlight: false,
          features: [
            "Custom branded chat (Logo & colors)",
            "4 instant quick-reply buttons (0 delay)",
            "Call, WhatsApp & Google Maps links",
            "Hindi & English replies",
            "Printable Counter QR Standee (PDF)",
          ],
        },
        {
          id: "growth",
          name: "Growth",
          badge: "Most Popular",
          tagline: "Hospitals, coaching & busy clinics",
          setupPrice: "₹5,999",
          monthlyPrice: "₹899",
          yearlyPrice: "₹8,990",
          yearlySavings: "Save ₹1,798",
          highlight: true,
          features: [
            "Everything in Starter",
            "Doctor / Service profile cards + Info drawer",
            "15–25 custom FAQs & smart emergency routing",
            "Bold highlights & 1-tap action pills",
            "Mic voice input + Installable Mini-App (PWA)",
            "Priority timing, fee & holiday updates",
          ],
        },
        {
          id: "custom",
          name: "Custom",
          badge: "White-Label",
          tagline: "Big hospitals & multi-branch brands",
          setupPrice: "Let's Talk",
          monthlyPrice: "Custom",
          yearlyPrice: "Custom",
          yearlySavings: "",
          highlight: false,
          features: [
            "Multi-department / PDF Knowledge Base",
            "Official Meta WhatsApp Cloud API option",
            "Dedicated client project & privacy setup",
            "Remove 'Powered by Arqum AI' branding",
            "Custom domain & ongoing support",
          ],
        },
      ],
      addons: [
        { label: "Custom .in Domain", price: "₹999/yr" },
        { label: "Acrylic QR Standee", price: "₹399" },
        { label: "Remove Branding", price: "+₹1,000" },
      ],
    },
  },

  // Theme Colors (naye client ke board/letterhead ke hisaab se badlein)
  theme: {
    primary: "#075E54",
    primaryDark: "#05473f",
    accent: "#128C7E",
    bubbleUser: "#DCF8C6",
    softBg: "#e8f3f1",
    badgeText: "#065f46",
  },

  welcomeMessage:
    "Namaste! 👋 City Care Clinic, Azamgarh mein aapka swagat hai. Main aapka digital receptionist hoon. Aap OPD timing, fees, doctors, lab tests, Ayushman/UPI, location ya appointment ke baare mein pooch sakte hain.",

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

  // ── B. Contact, Location & Accessibility ───────────────────
  phone: "+91 98765 43210",
  phoneHref: "tel:+919876543210",
  whatsappHref:
    "https://wa.me/919876543210?text=Namaste%2C%20mujhe%20appointment%20ke%20baare%20mein%20jaankari%20chahiye.",
  whatsappNote: "Reception desk par call ya WhatsApp karke slot confirm kar sakte hain.",
  emergencyNote:
    "Regular OPD ke baad ya Sunday emergency mein turant nearest emergency hospital jayein ya 108 Ambulance par call karein. (Sample demo note)",

  address:
    "Shop No. 12, Ground Floor, Near Civil Lines Crossing, Opposite District Hospital Road, Azamgarh, UP - 276001",
  landmark:
    "Roadways Bus Stand se lagbhag 5 minute; Civil Lines Crossing ke paas, SBI ATM ke bilkul bagal mein",
  parking: "Clinic ke bahar free bike aur car parking available hai.",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Civil+Lines+Crossing+Azamgarh+Uttar+Pradesh",

  facilities: [
    "Ground Floor OPD (No stairs)",
    "Wheelchair Available",
    "AC Waiting Lounge",
    "Clean Washroom & RO Water",
    "In-House Medical Store",
    "Free Bike & Car Parking",
  ],

  // ── C. Doctors & OPD Schedule ──────────────────────────────
  doctors: [
    {
      initials: "RV",
      photoUrl: "/dr-verma.jpg",
      name: "Dr. Rajesh Verma",
      qualification: "MBBS, MD (General Medicine)",
      experience: "14+ yrs exp.",
      specialty: "General Physician",
      conditionsSeen:
        "Fever, Cold/Cough, BP, Diabetes (Sugar), Thyroid, Stomach issues, Routine Health Checkup",
      fee: "₹300",
      followUpRule: "₹150 (7 din ke andar purani parchi ke saath)",
      daysLabel: "Mon – Sat",
      morningShift: "10:00 AM – 2:00 PM",
      eveningShift: "5:30 PM – 8:30 PM",
    },
    {
      initials: "NS",
      photoUrl: "/dr-neha.jpg",
      name: "Dr. Neha Singh",
      qualification: "MBBS, DGO",
      experience: "9+ yrs exp.",
      specialty: "Women's Health & Basic Maternity Care",
      conditionsSeen:
        "Women's routine checkup, Pregnancy follow-up consultation, PCOD/Period care, Anemia",
      fee: "₹400",
      followUpRule: "₹200 (7 din ke andar purani parchi ke saath)",
      daysLabel: "Mon–Sat (Alt. Shifts)",
      morningShift: "Mon, Wed, Fri: 11:00 AM – 2:00 PM",
      eveningShift: "Tue, Thu, Sat: 5:30 PM – 8:00 PM",
    },
  ],

  weeklyOff:
    "Sunday ko regular OPD band rehti hai. Emergency mein nearest hospital ya 108 Ambulance se sampark karein.",

  // ── D. Fees, Insurance & Payments ──────────────────────────
  fees: {
    firstVisit: "₹300 (Dr. Rajesh Verma) / ₹400 (Dr. Neha Singh)",
    followUp: "7 din ke andar: ₹150 (General) / ₹200 (Women's Health) — purani parchi laani zaroori hai",
    registrationFee: "Alag se koi file/registration charge nahi hai.",
    seniorDiscount: "Har Tuesday subah 10 AM – 12 PM senior citizens (60+) ke liye OPD par 10% discount.",
    paymentModes: "Cash, UPI (PhonePe, Google Pay, Paytm) aur Debit Card accepted",
  },

  paymentList: ["Cash", "PhonePe", "Google Pay", "Paytm", "Debit Card"],

  insurance: {
    ayushmanCard:
      "Normal OPD consultation ke liye Ayushman Card nahi lagta. Approved inpatient/hospital referrals ke baare mein reception par confirm karein.",
    healthInsurance:
      "Abhi direct cashless TPA nahi hai; zaroorat padne par proper bill aur prescription diya jata hai reimbursement claim ke liye.",
  },

  // ── E. Services, Lab Diagnostics & Pre-Test Prep ───────────
  services: [
    "General OPD Consultation",
    "Women's Health Consultation",
    "BP, Sugar & Thyroid Screening",
    "Blood Test Collection Center",
    "ECG & Basic Health Checkup",
    "In-House Medical Store",
  ],

  diagnostics: {
    inHouseTests: "BP Check, Random/Fasting Sugar, ECG, aur Basic Blood Test sample collection.",
    reportTiming:
      "CBC, Sugar, Urine: same day shaam 6:00 PM tak. Thyroid, Lipid Profile, Vitamin D: 24 ghante mein.",
    reportDelivery: "Counter se hard copy ya registered WhatsApp number par PDF milti hai.",
    homeSample:
      "Azamgarh city area (5 km radius) mein subah 7:30 AM – 10:30 AM tak home sample collection available hai (extra ₹50 visit charge).",
    medicalStore: "Clinic ke andar hi Medical Store hai — OPD timing (Mon–Sat) mein khula rehta hai.",
    notAvailableHere: "MRI, CT Scan aur indoor admission yahan available nahi hai.",
  },

  preTestPrep: [
    {
      test: "Fasting Blood Sugar / Lipid Profile",
      prep: "Test se 10–12 ghante pehle kuch na khayein (sirf sada paani allowed hai). Subah 8–10 AM best time hai.",
    },
    {
      test: "Thyroid Profile (T3/T4/TSH)",
      prep: "Subah khaali pet karwana behtar hota hai. Regular thyroid goli leni hai ya nahi, ye apne doctor se confirm karein.",
    },
    {
      test: "CBC / Routine Blood Test",
      prep: "Iske liye fasting zaroori nahi hai; kabhi bhi OPD timing mein de sakte hain.",
    },
    {
      test: "Basic Ultrasound (referred outside)",
      prep: "Lower abdomen scan ke liye aam taur par 1 ghante pehle 4–5 glass paani peena hota hai — lab ke instructions follow karein.",
    },
  ],

  // ── F. Appointment, Walk-in & Documents ────────────────────
  bookingProcess:
    "Appointment book karne ke liye +91 98765 43210 par call karein ya seedha clinic aakar token lein (walk-in allowed hai). Token first-come, first-served milta hai.",
  waitingTimeNote:
    "Rush hours (subah 11 AM – 1 PM aur shaam 6 PM – 8 PM) mein 20–40 min wait ho sakta hai. Kam bheed ke liye subah 10:00–11:00 AM ya shaam 5:30–6:00 PM best hai.",
  documentsToBring:
    "Purani parchi (follow-up ke liye), pichli test reports, aur jo dawaiyan chal rahi hain unki list ya strip saath le aayein.",

  // ── G. Top Real Receptionist FAQs ──────────────────────────
  faqs: [
    {
      q: "Kya Sunday ko clinic khula rehta hai?",
      a: "Nahi, Sunday ko regular OPD band rehti hai. Monday se Saturday morning (10 AM–2 PM) aur evening (5:30 PM–8:30 PM) OPD chalti hai.",
    },
    {
      q: "Kam bheed kis time rehti hai?",
      a: "Subah 10:00–11:00 AM aur shaam 5:30–6:00 PM ke beech bheed kam rehti hai. Rush hours mein 20–40 minute wait ho sakta hai.",
    },
    {
      q: "Kya female doctor available hain?",
      a: "Ji haan, Dr. Neha Singh (MBBS, DGO) Women's Health ke liye Mon/Wed/Fri morning (11 AM–2 PM) aur Tue/Thu/Sat evening (5:30 PM–8 PM) available hain.",
    },
    {
      q: "Kya Ayushman Card ya health insurance chalta hai?",
      a: "Regular OPD mein Ayushman Card nahi lagta aur direct cashless TPA abhi available nahi hai. Reimbursement ke liye proper bill/prescription mil jata hai.",
    },
    {
      q: "Kya blood test aur ECG yahin hota hai?",
      a: "Ji haan, BP, Sugar, ECG aur basic blood sample collection clinic mein hota hai. MRI ya CT Scan yahan nahi hota.",
    },
    {
      q: "Report kitne time mein aur kaise milti hai?",
      a: "CBC, Sugar aur Urine report same day shaam 6 PM tak; Thyroid/Lipid/Vitamin D 24 ghante mein. Counter copy aur WhatsApp PDF dono options hain.",
    },
    {
      q: "Kya ghar se blood sample collect hota hai?",
      a: "Ji haan, Azamgarh city (5 km radius) mein subah 7:30–10:30 AM tak home sample facility hai (₹50 extra visit charge). Book karne ke liye +91 98765 43210 par call karein.",
    },
    {
      q: "Sugar ya Lipid Profile test ke liye kya khana band rakhna hai?",
      a: "10–12 ghante khaali pet aana hota hai; sirf sada paani pi sakte hain. Subah 8–10 AM sample ke liye best time hai.",
    },
    {
      q: "Purani parchi kitne din tak chalti hai?",
      a: "7 din ke andar follow-up visit par kam fee lagti hai (General ₹150 / Women's Health ₹200). Purani parchi saath laana zaroori hai.",
    },
    {
      q: "Kya senior citizens ke liye koi discount hai?",
      a: "Ji haan, har Tuesday subah 10 AM – 12 PM senior citizens (60+) ke liye OPD fee par 10% discount hai.",
    },
    {
      q: "Kya clinic mein wheelchair, lift ya parking hai?",
      a: "OPD ground floor par hai (stairs nahi hain), wheelchair aur AC waiting lounge available hai, aur bahar free bike/car parking hai.",
    },
    {
      q: "Kya clinic mein hi dawai ki dukaan (medical store) hai?",
      a: "Ji haan, clinic ke andar hi Medical Store hai jo OPD timing (Monday–Saturday) mein khula rehta hai.",
    },
    {
      q: "Kya bahar ki purani test reports dikha sakte hain?",
      a: "Ji haan, aap apni purani reports aur chal rahi dawaiyon ki list saath lekar doctor ko dikha sakte hain.",
    },
    {
      q: "Kya online payment / card chalta hai?",
      a: "Ji haan, Cash, PhonePe, Google Pay, Paytm aur Debit Card accepted hain.",
    },
  ],

  // Topics the AI must NEVER guess or quote — always redirect to reception phone
  neverGuessTopics: [
    "Doctor personal mobile numbers",
    "Operation/surgery final package quotes",
    "Exact medicine names, doses, or medical diagnosis",
    "Comparisons with other clinics/hospitals",
  ],
};

/**
 * Instant Zero-Token Replies (Gemini API call nahi hota — 0 quota waste!)
 * Hamesha upar diye gaye clinicData se fresh data padhta hai.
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
    return `${clinicData.bookingProcess}\n\n${clinicData.waitingTimeNote}\n${clinicData.documentsToBring}`;
  }

  if (quickReplyId === "doctors") {
    const docLines = clinicData.doctors.map(
      (d) => `• ${d.name} (${d.qualification}, ${d.experience}) — ${d.fee}`
    );
    return `Hamare Doctors:\n${docLines.join("\n")}\n\nFull schedule dekhne ke liye upar "Doctors & Fees" button dabayein ya ${clinicData.phone} par call karein.`;
  }

  return null;
}
