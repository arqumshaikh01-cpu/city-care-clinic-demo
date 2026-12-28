import { clinicData } from "@/lib/clinicData";

export default function manifest() {
  return {
    name: `${clinicData.fullTitle} — AI Receptionist`,
    short_name: clinicData.businessName,
    description: `24/7 digital receptionist for ${clinicData.fullTitle}. Check OPD timings, fees, doctors, location, and appointment details.`,
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: clinicData.theme.primary,
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any maskable",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any maskable",
      },
    ],
  };
}
