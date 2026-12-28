import { PricingContent } from "@/components/PricingModal";
import { clinicData } from "@/lib/clinicData";

export const metadata = {
  title: `${clinicData.creator.name} — Plans & Pricing`,
  description:
    "24×7 AI Receptionist setup plans for clinics, hospitals, coaching institutes, salons, labs, and local businesses.",
};

export default function PricingPage() {
  return (
    <main className="min-h-screen w-full bg-gradient-to-br from-[#070d18] via-[#0b1526] to-[#0f223d] px-4 py-8 text-white md:py-12">
      <PricingContent standalone />
    </main>
  );
}
