import "./globals.css";
import { clinicData } from "@/lib/clinicData";

export const metadata = {
  title: `${clinicData.fullTitle} — AI Receptionist`,
  description: `24/7 digital receptionist for ${clinicData.fullTitle}. Check OPD timings, fees, doctors, location, and appointment details.`,
  appleWebApp: {
    capable: true,
    title: clinicData.businessName,
    statusBarStyle: "default",
  },
  icons: {
    icon: "/icon-192.png",
    apple: "/icon-192.png",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: clinicData.theme.primary,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
