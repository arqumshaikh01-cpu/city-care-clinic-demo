import QrStandee from "@/components/QrStandee";
import { clinicData } from "@/lib/clinicData";

export const metadata = {
  title: `${clinicData.businessName} — Printable QR Standee`,
  description: `Printable reception counter QR code standee for ${clinicData.fullTitle}.`,
};

export default function QrPage() {
  return <QrStandee />;
}
