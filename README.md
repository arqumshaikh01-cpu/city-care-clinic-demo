# City Care Clinic, Azamgarh — AI Receptionist Demo

Mobile-first, WhatsApp-style **web chatbot** built with Next.js (App Router), Tailwind CSS, and Google Gemini API (`@google/genai`).

## 1. Local Setup (3 Simple Steps)

1. `.env.local.example` ko copy karke `.env.local` naam se save karein:
   ```powershell
   Copy-Item .env.local.example .env.local
   ```
2. `.env.local` open karein aur apni Google AI Studio free-tier API key dalein:
   ```env
   GEMINI_API_KEY=your_actual_key_here
   GEMINI_MODEL=gemini-3.5-flash-lite
   ```
3. Server start karein:
   ```powershell
   npm.cmd run dev
   ```
   Browser mein open karein: `http://localhost:3000`

## 2. Reusable for New Clients

Naye local business (clinic, coaching, gym, salon, pathology lab, hotel) ke liye sirf **`lib/clinicData.js`** file edit karein — baaki code change karne ki zaroorat nahi hai.

## 3. Free Hosting (Vercel)

1. Code ko GitHub repo par push karein (`.env.local` automatically ignore rahega).
2. Vercel par repo import karein.
3. **Environment Variables** mein `GEMINI_API_KEY` aur `GEMINI_MODEL` add karein.
4. Deploy karein aur live URL ka QR code banakar shop counter/demo ke liye use karein.
