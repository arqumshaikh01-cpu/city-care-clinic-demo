"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { clinicData } from "@/lib/clinicData";
import { CheckCircleIcon, CloseIcon, WhatsAppIcon } from "@/components/Icons";

function buildPlanWhatsappUrl(plan, billing) {
  const number = clinicData.creator.whatsappNumber || "919005951898";
  let msg = "";
  if (plan.id === "custom") {
    msg = `Hi Arqum AI, mujhe apne business ke liye Custom / White-Label AI Receptionist plan discuss karna hai.`;
  } else {
    const recurring =
      billing === "yearly"
        ? `${plan.yearlyPrice}/year (${plan.yearlySavings})`
        : `${plan.monthlyPrice}/month`;
    msg = `Hi Arqum AI, mujhe *${plan.name} Plan* (${plan.setupPrice} setup + ${recurring}) apne business ke liye chahiye. Details share karein!`;
  }
  return `https://wa.me/${number}?text=${encodeURIComponent(msg)}`;
}

export function PricingContent({ standalone = false, onClose }) {
  const [billing, setBilling] = useState("yearly");
  const { pricing, name } = clinicData.creator;

  return (
    <div
      className={
        standalone
          ? "mx-auto w-full max-w-5xl"
          : "flex max-h-[90%] w-full flex-col overflow-hidden rounded-t-3xl bg-[#0b1320] text-white shadow-2xl"
      }
    >
      {/* Header */}
      <div
        className={`relative shrink-0 px-5 pb-4 pt-4 ${
          standalone
            ? "text-center md:pb-8 md:pt-6"
            : "border-b border-white/10 bg-gradient-to-br from-[#10203a] via-[#0d182b] to-[#0b1320]"
        }`}
      >
        {!standalone && (
          <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-white/25" />
        )}

        <div
          className={`flex gap-3 ${
            standalone
              ? "flex-col items-center text-center"
              : "items-start justify-between"
          }`}
        >
          <div className={standalone ? "mx-auto max-w-3xl" : "min-w-0"}>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/30 bg-sky-500/15 px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-wider text-sky-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Setup Plans
            </span>
            <h2
              className={`mt-2 font-extrabold tracking-tight text-white ${
                standalone ? "text-[26px] md:text-[36px]" : "text-[19px] leading-snug"
              }`}
            >
              {pricing.headline}
            </h2>
            <p
              className={`mt-1 text-slate-300 ${
                standalone ? "text-[14px] md:text-[15px]" : "text-[12px] leading-relaxed"
              }`}
            >
              {pricing.subline}
            </p>
          </div>

          {!standalone && onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close pricing"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-slate-200 transition hover:bg-white/20"
            >
              <CloseIcon className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Monthly / Yearly Toggle */}
        <div
          className={`mt-4 inline-flex items-center rounded-full border border-white/10 bg-white/5 p-1 ${
            standalone ? "mx-auto" : ""
          }`}
        >
          <button
            type="button"
            onClick={() => setBilling("monthly")}
            className={`rounded-full px-3.5 py-1.5 text-[11.5px] font-semibold transition ${
              billing === "monthly"
                ? "bg-white text-[#0b1320] shadow-sm"
                : "text-slate-300 hover:text-white"
            }`}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => setBilling("yearly")}
            className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11.5px] font-semibold transition ${
              billing === "yearly"
                ? "bg-sky-500 text-white shadow-sm"
                : "text-slate-300 hover:text-white"
            }`}
          >
            Yearly
            <span
              className={`rounded-full px-1.5 py-[1px] text-[9.5px] font-bold ${
                billing === "yearly"
                  ? "bg-emerald-400 text-[#052e16]"
                  : "bg-emerald-500/20 text-emerald-300"
              }`}
            >
              2 Mo Free
            </span>
          </button>
        </div>
      </div>

      {/* Plans List */}
      <div
        className={
          standalone
            ? "grid grid-cols-1 gap-5 md:grid-cols-3"
            : "chat-scroll flex-1 space-y-3 overflow-y-auto px-4 pb-5 pt-4"
        }
      >
        {pricing.plans.map((plan) => {
          const isCustom = plan.id === "custom";
          const priceLine = isCustom
            ? "Custom quote"
            : billing === "yearly"
            ? `${plan.yearlyPrice}/yr`
            : `${plan.monthlyPrice}/mo`;

          return (
            <div
              key={plan.id}
              className={`relative flex flex-col rounded-2xl border p-4 transition ${
                plan.highlight
                  ? "border-sky-400/70 bg-gradient-to-b from-[#132b4f] to-[#0f1d35] shadow-[0_8px_30px_rgba(14,165,233,0.18)]"
                  : "border-white/10 bg-white/[0.04]"
              }`}
            >
              {plan.badge && (
                <span
                  className={`absolute right-3.5 top-3.5 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
                    plan.highlight
                      ? "bg-sky-400 text-[#062038]"
                      : "bg-white/10 text-slate-200"
                  }`}
                >
                  {plan.badge}
                </span>
              )}

              <h3 className="text-[16px] font-bold text-white">{plan.name}</h3>
              <p className="mt-0.5 text-[11.5px] text-slate-300">{plan.tagline}</p>

              {/* Price block */}
              <div className="mt-3 flex items-baseline gap-2 border-b border-white/10 pb-3">
                <span className="text-[24px] font-extrabold tracking-tight text-white">
                  {plan.setupPrice}
                </span>
                {!isCustom && (
                  <span className="text-[11px] font-medium text-slate-300">
                    one-time setup
                  </span>
                )}
              </div>

              <div className="mt-2 flex items-center gap-2 text-[12px]">
                <span className="font-semibold text-sky-300">
                  {isCustom ? "Tailored support & API" : `+ ${priceLine} care`}
                </span>
                {!isCustom && billing === "yearly" && plan.yearlySavings && (
                  <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
                    {plan.yearlySavings}
                  </span>
                )}
              </div>

              {/* Feature bullets */}
              <ul className="mt-3 flex-1 space-y-2 text-[12px] text-slate-200">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <span className="mt-0.5 shrink-0 text-emerald-400">
                      <CheckCircleIcon className="h-3.5 w-3.5" />
                    </span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              {/* WhatsApp CTA */}
              <a
                href={buildPlanWhatsappUrl(plan, billing)}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl py-2.5 text-[12.5px] font-bold transition active:scale-[0.98] ${
                  plan.highlight
                    ? "bg-[#25D366] text-[#052e16] shadow-md hover:brightness-105"
                    : "bg-white/12 text-white hover:bg-white/20"
                }`}
              >
                <WhatsAppIcon className="h-4 w-4" />
                {isCustom ? "Discuss Custom Plan" : `Choose ${plan.name}`}
              </a>
            </div>
          );
        })}

        {/* Quiet Add-Ons Strip */}
        <div
          className={`rounded-2xl border border-white/10 bg-white/[0.03] p-3.5 ${
            standalone ? "md:col-span-3" : ""
          }`}
        >
          <p className="text-[10.5px] font-bold uppercase tracking-wider text-slate-400">
            Optional Add-Ons
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {pricing.addons.map((addon) => (
              <span
                key={addon.label}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11.5px] text-slate-200"
              >
                {addon.label}:{" "}
                <strong className="text-sky-300">{addon.price}</strong>
              </span>
            ))}
          </div>
        </div>

        {/* Footer note */}
        <div
          className={`flex items-center justify-between gap-2 pt-1 text-[11px] text-slate-400 ${
            standalone ? "md:col-span-3 justify-center flex-col text-center gap-3 pt-2" : ""
          }`}
        >
          <span>Direct setup by {name} • Azamgarh, UP</span>
          {standalone ? (
            <Link
              href="/"
              className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-[12px] font-semibold text-white transition hover:bg-white/20"
            >
              ← Back to Live Demo
            </Link>
          ) : (
            <Link
              href="/pricing"
              className="font-semibold text-sky-300 underline decoration-sky-400/40 underline-offset-2 hover:text-sky-200"
            >
              Full page →
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

export default function PricingModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    function onKey(e) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fade-in absolute inset-0 z-40 flex items-end bg-black/60 backdrop-blur-[3px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Arqum AI pricing plans"
    >
      <div
        className="sheet-in flex max-h-[92%] w-full flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <PricingContent onClose={onClose} />
      </div>
    </div>
  );
}
