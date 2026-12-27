"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { clinicData } from "@/lib/clinicData";
import {
  ArrowLeftIcon,
  MapPinIcon,
  PhoneIcon,
  PrinterIcon,
} from "@/components/Icons";

const themeVars = {
  "--brand-primary": clinicData.theme.primary,
  "--brand-primary-dark": clinicData.theme.primaryDark,
  "--brand-accent": clinicData.theme.accent,
  "--brand-soft-bg": clinicData.theme.softBg,
};

export default function QrStandee() {
  const [url, setUrl] = useState("");

  useEffect(() => {
    setUrl(window.location.origin);
  }, []);

  return (
    <div
      style={themeVars}
      className="app-backdrop min-h-screen w-full px-4 py-6 print:bg-white print:p-0"
    >
      {/* Controls Toolbar (hidden during print) */}
      <div className="mx-auto mb-5 flex max-w-[460px] flex-col gap-3 print:hidden">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-[13px] font-semibold text-[#111b21] shadow-sm transition hover:bg-gray-50"
          >
            <ArrowLeftIcon className="h-4 w-4" />
            Back to Chat
          </Link>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-[13px] font-semibold text-white shadow-sm transition hover:opacity-95 active:scale-95"
            style={{ backgroundColor: "var(--brand-primary)" }}
          >
            <PrinterIcon className="h-4 w-4" />
            Print / Save PDF
          </button>
        </div>

        <label className="rounded-2xl bg-white/90 p-3 shadow-sm border border-black/5">
          <span className="block text-[11px] font-bold uppercase tracking-wider text-[#54656f]">
            QR Link URL (Deploy ke baad live link yahan set karein)
          </span>
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://your-clinic.vercel.app"
            className="mt-1.5 w-full rounded-lg border border-black/10 bg-[#f6f8f7] px-3 py-2 text-[13px] text-[#111b21] outline-none focus:ring-2 focus:ring-[#075E54]/30"
          />
        </label>
      </div>

      {/* Printable Reception Counter Standee Poster */}
      <article className="print-card mx-auto w-full max-w-[460px] overflow-hidden rounded-[28px] bg-white shadow-2xl border border-black/5">
        {/* Poster Top Banner */}
        <div
          className="px-6 pb-8 pt-7 text-center text-white"
          style={{
            background: `linear-gradient(135deg, var(--brand-primary) 0%, var(--brand-primary-dark) 100%)`,
          }}
        >
          <div
            className="mx-auto mb-3 flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl bg-white text-[22px] font-extrabold shadow-md"
            style={{ color: "var(--brand-primary)" }}
          >
            {clinicData.logoUrl ? (
              <img
                src={clinicData.logoUrl}
                alt={clinicData.businessName}
                className="h-full w-full object-cover"
              />
            ) : (
              clinicData.logoInitials
            )}
          </div>
          <h1 className="text-[24px] font-extrabold leading-tight tracking-tight">
            {clinicData.businessName}
          </h1>
          <p className="mt-1 text-[13px] font-medium text-emerald-100">
            {clinicData.category} • {clinicData.city}
          </p>
        </div>

        {/* Poster Body */}
        <div className="px-6 pb-7 pt-6 text-center">
          <span
            className="inline-block rounded-full px-3.5 py-1 text-[11.5px] font-bold uppercase tracking-wider"
            style={{
              backgroundColor: "var(--brand-soft-bg)",
              color: "var(--brand-primary)",
            }}
          >
            24/7 Digital Receptionist
          </span>

          <h2 className="mt-3 text-[22px] font-extrabold text-[#111b21]">
            Scan Karein & Turant Jaanein
          </h2>
          <p className="mt-1 text-[13.5px] font-medium text-[#54656f]">
            OPD Timing • Fees • Doctors • Location • Appointment
          </p>

          {/* Vector QR Box */}
          <div
            className="mx-auto mt-5 flex w-fit flex-col items-center rounded-3xl border-2 border-dashed p-5"
            style={{
              borderColor: "color-mix(in srgb, var(--brand-primary) 35%, transparent)",
              backgroundColor: "var(--brand-soft-bg)",
            }}
          >
            {url ? (
              <QRCodeSVG
                value={url}
                size={210}
                level="H"
                fgColor={clinicData.theme.primaryDark}
                bgColor="#ffffff"
              />
            ) : (
              <div className="h-[210px] w-[210px] animate-pulse rounded-xl bg-gray-100" />
            )}
            <p className="mt-3 text-[11px] font-semibold text-[#54656f]">
              Hindi & English
            </p>
          </div>

          {/* 3 Easy Steps */}
          <div className="mt-5 grid grid-cols-3 gap-2 text-[11.5px] font-semibold text-[#3b4a54]">
            <div className="rounded-xl bg-[#f4f6f5] px-2 py-2.5">
              <span
                className="block text-[14px] font-extrabold"
                style={{ color: "var(--brand-primary)" }}
              >
                1
              </span>
              Camera Kholein
            </div>
            <div className="rounded-xl bg-[#f4f6f5] px-2 py-2.5">
              <span
                className="block text-[14px] font-extrabold"
                style={{ color: "var(--brand-primary)" }}
              >
                2
              </span>
              QR Scan Karein
            </div>
            <div className="rounded-xl bg-[#f4f6f5] px-2 py-2.5">
              <span
                className="block text-[14px] font-extrabold"
                style={{ color: "var(--brand-primary)" }}
              >
                3
              </span>
              Sawal Puchein
            </div>
          </div>

          {/* Footer Contact */}
          <div className="mt-6 space-y-1.5 border-t border-black/10 pt-4 text-[12.5px] text-[#3b4a54]">
            <p className="flex items-center justify-center gap-1.5 font-bold text-[#111b21]">
              <span style={{ color: "var(--brand-primary)" }}>
                <PhoneIcon className="h-4 w-4" />
              </span>
              {clinicData.phone}
            </p>
            <p className="flex items-start justify-center gap-1.5 text-[11.5px] text-[#54656f]">
              <span className="mt-0.5 shrink-0" style={{ color: "var(--brand-primary)" }}>
                <MapPinIcon className="h-3.5 w-3.5" />
              </span>
              <span>{clinicData.landmark}, {clinicData.city}</span>
            </p>
            <p className="pt-2 text-[10.5px] text-[#667781]">
              Powered by{" "}
              <a
                href={clinicData.creator.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold underline decoration-black/20 underline-offset-2"
                style={{ color: "var(--brand-primary)" }}
              >
                {clinicData.creator.name}
              </a>
            </p>
          </div>
        </div>
      </article>
    </div>
  );
}
