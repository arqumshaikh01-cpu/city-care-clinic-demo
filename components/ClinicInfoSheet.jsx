"use client";

import Link from "next/link";
import { useEffect } from "react";
import { clinicData } from "@/lib/clinicData";
import {
  ClockIcon,
  CloseIcon,
  MapPinIcon,
  PhoneIcon,
  QrCodeIcon,
  ShieldIcon,
  WhatsAppIcon,
} from "@/components/Icons";

export default function ClinicInfoSheet({ open, onClose }) {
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
      className="fade-in absolute inset-0 z-30 flex items-end bg-black/45 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Clinic details, doctors and fees"
    >
      <div
        className="sheet-in flex max-h-[88%] w-full flex-col overflow-hidden rounded-t-3xl bg-[#f6f8f7] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drag handle + header */}
        <div className="shrink-0 bg-white px-4 pb-3 pt-2.5 border-b border-black/5">
          <div className="mx-auto mb-2.5 h-1 w-10 rounded-full bg-gray-300" />
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div
                className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-2xl text-[15px] font-bold text-white shadow-sm"
                style={{ backgroundColor: "var(--brand-primary)" }}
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
              <div className="min-w-0">
                <h2 className="truncate text-[16px] font-bold text-[#111b21]">
                  {clinicData.businessName}
                </h2>
                <p className="truncate text-[12px] text-[#54656f]">
                  {clinicData.category} • {clinicData.city}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close clinic info"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gray-100 text-[#54656f] transition hover:bg-gray-200"
            >
              <CloseIcon className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable body */}
        <div className="chat-scroll flex-1 space-y-3 overflow-y-auto p-4">
          {/* Doctors */}
          <section>
            <h3 className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[#54656f]">
              Doctors & OPD Schedule
            </h3>
            <div className="space-y-2.5">
              {clinicData.doctors.map((doc) => (
                <div
                  key={doc.name}
                  className="rounded-2xl border border-black/5 bg-white p-3.5 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div
                        className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl text-[13px] font-bold"
                        style={{
                          backgroundColor: "var(--brand-soft-bg)",
                          color: "var(--brand-primary)",
                        }}
                      >
                        {doc.photoUrl ? (
                          <img
                            src={doc.photoUrl}
                            alt={doc.name}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          doc.initials
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-[14px] font-semibold text-[#111b21]">
                          {doc.name}
                        </p>
                        <p className="truncate text-[11.5px] text-[#54656f]">
                          {doc.qualification}
                          {doc.experience ? ` • ${doc.experience}` : ""}
                        </p>
                      </div>
                    </div>
                    <span
                      className="shrink-0 rounded-full px-2.5 py-1 text-[11.5px] font-bold"
                      style={{
                        backgroundColor: "var(--brand-soft-bg)",
                        color: "var(--brand-badge-text)",
                      }}
                    >
                      {doc.fee}
                    </span>
                  </div>

                  <p className="mt-2 text-[12px] text-[#3b4a54]">{doc.specialty}</p>

                  <div className="mt-2.5 space-y-1 rounded-xl bg-[#f6f8f7] px-3 py-2 text-[11.5px] text-[#3b4a54]">
                    <div className="flex items-center gap-1.5">
                      <ClockIcon className="h-3.5 w-3.5 shrink-0" />
                      <span>
                        <strong>Morning:</strong> {doc.morningShift}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <ClockIcon className="h-3.5 w-3.5 shrink-0" />
                      <span>
                        <strong>Evening:</strong> {doc.eveningShift}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Fees & Payments */}
          <section className="rounded-2xl border border-black/5 bg-white p-3.5 shadow-sm">
            <h3 className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-[#54656f]">
              Fees & Payment Modes
            </h3>
            <p className="text-[12.5px] text-[#111b21]">
              <strong>First Visit:</strong> {clinicData.fees.firstVisit}
            </p>
            <p className="mt-0.5 text-[12.5px] text-[#111b21]">
              <strong>Follow-up:</strong> {clinicData.fees.followUp}
            </p>
            {clinicData.fees.seniorDiscount && (
              <p className="mt-1 text-[11.5px] text-[#3b4a54]">
                <strong>Discount:</strong> {clinicData.fees.seniorDiscount}
              </p>
            )}
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {clinicData.paymentList.map((mode) => (
                <span
                  key={mode}
                  className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                  style={{
                    backgroundColor: "var(--brand-soft-bg)",
                    color: "var(--brand-badge-text)",
                  }}
                >
                  {mode}
                </span>
              ))}
            </div>
          </section>

          {/* Location */}
          <section className="rounded-2xl border border-black/5 bg-white p-3.5 shadow-sm">
            <h3 className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-[#54656f]">
              Location & Hours
            </h3>
            <p className="text-[12.5px] leading-relaxed text-[#111b21]">
              {clinicData.address}
            </p>
            <p className="mt-1 text-[12px] text-[#54656f]">
              <strong>Landmark:</strong> {clinicData.landmark}
            </p>
            <p className="mt-1 text-[12px] text-[#54656f]">{clinicData.parking}</p>
            <p className="mt-2 rounded-lg bg-amber-50 px-2.5 py-1.5 text-[11.5px] text-amber-800 border border-amber-200/70">
              {clinicData.weeklyOff}
            </p>
          </section>

          {/* Lab & Diagnostics */}
          {clinicData.diagnostics && (
            <section className="rounded-2xl border border-black/5 bg-white p-3.5 shadow-sm">
              <h3 className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-[#54656f]">
                Lab Tests & Reports
              </h3>
              <p className="text-[12px] text-[#3b4a54]">
                {clinicData.diagnostics.reportTiming}
              </p>
              <p className="mt-1 text-[12px] text-[#3b4a54]">
                <strong>Home Sample:</strong> {clinicData.diagnostics.homeSample}
              </p>
            </section>
          )}

          {/* Facilities */}
          {clinicData.facilities?.length > 0 && (
            <section className="rounded-2xl border border-black/5 bg-white p-3.5 shadow-sm">
              <h3 className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[#54656f]">
                Facilities
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {clinicData.facilities.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg bg-[#f3f5f4] px-2.5 py-1 text-[11.5px] font-medium text-[#3b4a54]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* Services */}
          <section className="rounded-2xl border border-black/5 bg-white p-3.5 shadow-sm">
            <h3 className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[#54656f]">
              Services
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {clinicData.services.map((service) => (
                <span
                  key={service}
                  className="rounded-lg bg-[#f3f5f4] px-2.5 py-1 text-[11.5px] font-medium text-[#3b4a54]"
                >
                  {service}
                </span>
              ))}
            </div>
          </section>

          {/* QR standee link + Safety notice */}
          <div className="flex items-center justify-between gap-2 rounded-2xl border border-black/5 bg-white p-3 shadow-sm">
            <div className="min-w-0">
              <p className="text-[12.5px] font-semibold text-[#111b21]">
                Clinic Counter QR Standee
              </p>
              <p className="text-[11px] text-[#54656f]">
                Print-ready poster for reception desk
              </p>
            </div>
            <Link
              href="/qr"
              className="flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-2 text-[12px] font-semibold text-white shadow-sm transition hover:opacity-95"
              style={{ backgroundColor: "var(--brand-primary)" }}
            >
              <QrCodeIcon className="h-3.5 w-3.5" />
              Open QR
            </Link>
          </div>

          <p className="flex items-center justify-center gap-1.5 pb-1 text-[11px] text-[#667781]">
            <ShieldIcon className="h-3.5 w-3.5" />
            Sample demo data • AI never gives medical advice
          </p>
        </div>

        {/* Sticky Footer Actions */}
        <div className="grid shrink-0 grid-cols-3 gap-2 border-t border-black/5 bg-white p-3">
          <a
            href={clinicData.phoneHref}
            className="flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-[12.5px] font-semibold text-white shadow-sm transition hover:opacity-95 active:scale-[0.98]"
            style={{ backgroundColor: "var(--brand-primary)" }}
          >
            <PhoneIcon className="h-4 w-4" />
            Call
          </a>
          <a
            href={clinicData.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 rounded-xl bg-[#25D366] py-2.5 text-[12.5px] font-semibold text-white shadow-sm transition hover:brightness-95 active:scale-[0.98]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            WhatsApp
          </a>
          <a
            href={clinicData.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 rounded-xl border border-black/10 bg-[#f6f8f7] py-2.5 text-[12.5px] font-semibold text-[#111b21] transition hover:bg-gray-200/70 active:scale-[0.98]"
          >
            <MapPinIcon className="h-4 w-4" />
            Maps
          </a>
        </div>
      </div>
    </div>
  );
}
