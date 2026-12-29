import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  CalendarCheck,
  CheckCircle2,
  Layers,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { SITE } from "@/data/site";
import { useStore } from "@/context/StoreContext";

const frameOptions = [
  "Not sure yet — let stylist guide me",
  "Full Rim Acetate",
  "Rimless Titanium",
  "Cat-Eye Geometric",
  "Aviator / Navigator",
  "Polarized Sunglasses",
];

const serviceOptions = [
  "Complimentary 12-Step Eye Test",
  "Haute Frame Styling Session",
  "Zero-Distortion Lens Fitting",
  "Frame Adjustment & Maintenance",
  "General Optical Consultation",
];

function InstagramIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <path d="M14.5 8.5V6.8c0-.8.5-1.3 1.4-1.3H18V2.5h-2.8c-2.7 0-4.2 1.6-4.2 4.2v1.8H8v3h3V21h3.5v-9.5h2.6l.4-3h-3Z" />
    </svg>
  );
}

export function ContactSection() {
  const reduceMotion = useReducedMotion();
  const { notify } = useStore();
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [activeBranchId, setActiveBranchId] = useState("optics-india");
  const [mapMode, setMapMode] = useState("satellite");

  const activeBranch =
    SITE.branches.find((b) => b.id === activeBranchId) || SITE.branches[0];
  const aynCareBranch =
    SITE.branches.find((b) => b.id === "ayn-care") || SITE.branches[1];

  const handleSelectBranch = (branchId) => {
    const target = SITE.branches.find((b) => b.id === branchId);
    setActiveBranchId(branchId);
    if (target?.defaultMapMode) {
      setMapMode(target.defaultMapMode);
    }
  };

  const activeMapUrl =
    mapMode === "satellite"
      ? activeBranch.mapEmbedSatelliteUrl
      : activeBranch.mapEmbedStandardUrl;

  const handleSubmit = (event) => {
    event.preventDefault();
    setSending(true);
    window.setTimeout(() => {
      setSending(false);
      setSubmitted(true);
      notify("Visit request received — our clinic concierge will call you shortly");
    }, 850);
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-[#eaf4fa] py-20 sm:py-28 text-slate-900">
      <style>{`
        .contact-map-frame {
          transition: opacity 0.3s ease;
        }
      `}</style>

      {/* Ambient Radial Sky Aura */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_90%_15%,rgba(162,222,252,0.4),transparent_40%),radial-gradient(circle_at_10%_85%,rgba(219,242,253,0.5),transparent_45%)]" />

      <div className="container-luxe relative z-10 mx-auto">
        {/* ===================================================================
            1. SECTION HEADER & AYN CARE QUICK CONTACT CARD
           =================================================================== */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <h2 className="display-serif text-[clamp(2.2rem,4vw,3.4rem)] font-normal tracking-[-0.025em] text-[#0b1320] leading-[1.06]">
              Come see us.
              <br />
              <span className="italic text-sky-900">Try things on.</span>
            </h2>
            <p className="mt-3 max-w-md text-xs sm:text-sm leading-relaxed text-slate-600">
              Visit <strong className="text-slate-900">AYN CARE</strong> on Gandhinagar Bypass Road or our heritage <strong className="text-slate-900">Optics India</strong> showroom on Anna Salai, Tiruvannamalai.
            </p>
          </div>

          {/* Store Info & Quick Contact Card (AYN CARE Primary Hub) */}
          <div className="w-full sm:max-w-md lg:max-w-lg rounded-2xl sm:rounded-3xl border border-sky-200/90 bg-white/95 p-4.5 sm:p-5 shadow-[0_12px_32px_-8px_rgba(14,165,233,0.12)] backdrop-blur-xl">
            {/* Hours & Social Quick Strip */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-sky-100">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-50/90 px-3 py-1 text-xs font-semibold text-emerald-800">
                <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Shop Open: 10:00 AM – 9:15 PM</span>
              </div>

              <div className="flex items-center gap-1.5">
                <a
                  href={SITE.facebookUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="AYN Care Facebook"
                  title="Follow AYN Care on Facebook"
                  className="grid size-7 place-items-center rounded-lg border border-sky-200 bg-sky-50/80 text-sky-700 transition hover:bg-sky-600 hover:border-sky-600 hover:text-white"
                >
                  <FacebookIcon className="size-3.5" />
                </a>
                <a
                  href={SITE.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`AYN Care Instagram (${SITE.instagramHandle})`}
                  title={`Instagram: ${SITE.instagramHandle}`}
                  className="grid size-7 place-items-center rounded-lg border border-pink-200 bg-pink-50/80 text-pink-700 transition hover:bg-pink-600 hover:border-pink-600 hover:text-white"
                >
                  <InstagramIcon className="size-3.5" />
                </a>
                <a
                  href={SITE.mapShareUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="AYN Care Google Map"
                  title="Open AYN Care on Google Maps"
                  className="grid size-7 place-items-center rounded-lg border border-amber-200 bg-amber-50/80 text-amber-700 transition hover:bg-amber-500 hover:border-amber-500 hover:text-white"
                >
                  <MapPin className="size-3.5" />
                </a>
                <a
                  href={`mailto:${SITE.email}`}
                  aria-label={`Email ${SITE.email}`}
                  title={`Email: ${SITE.email}`}
                  className="grid size-7 place-items-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 transition hover:bg-[#0b1320] hover:border-[#0b1320] hover:text-white"
                >
                  <Mail className="size-3.5" />
                </a>
              </div>
            </div>

            {/* AYN Care Clinic Address */}
            <div className="mt-3 flex items-start gap-2.5">
              <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-sky-50 text-sky-600 border border-sky-100 mt-0.5">
                <MapPin className="size-3.5 text-sky-600" />
              </span>
              <div className="text-xs sm:text-[0.82rem] leading-relaxed text-slate-700">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="rounded-md bg-sky-600 px-1.5 py-0.5 text-[0.58rem] font-bold uppercase tracking-wider text-white">
                    AYN CARE
                  </span>
                  <p className="font-semibold text-slate-900">
                    {aynCareBranch.address.line1}
                  </p>
                </div>
                <p className="text-slate-500 text-[0.76rem] sm:text-[0.8rem] mt-0.5">
                  {aynCareBranch.address.line2}
                </p>
              </div>
            </div>

            {/* Email Line */}
            <div className="mt-2.5 flex items-center gap-2.5 text-xs text-slate-600">
              <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-sky-50/70 text-sky-600 border border-sky-100">
                <Mail className="size-3.5" />
              </span>
              <a
                href={`mailto:${SITE.email}`}
                className="font-semibold text-slate-800 hover:text-sky-700 transition truncate"
              >
                {SITE.email}
              </a>
            </div>

            {/* Phone & WhatsApp CTA Bar */}
            <div className="mt-3.5 pt-3 border-t border-sky-100 flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
              <a
                href={`tel:${SITE.callingPhone.raw}`}
                className="flex-1 flex items-center justify-between gap-3 rounded-xl bg-[#0b1320] px-4 py-2.5 text-white shadow-sm transition hover:bg-slate-800 active:scale-[0.99] group cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <span className="grid size-7 place-items-center rounded-lg bg-white/10 text-sky-300 group-hover:bg-sky-500 group-hover:text-white transition-colors">
                    <Phone className="size-3.5" />
                  </span>
                  <div>
                    <span className="block text-[0.54rem] uppercase font-bold tracking-wider text-slate-400">
                      AYN Care Calling
                    </span>
                    <span className="block text-sm sm:text-[0.92rem] font-bold tracking-wide text-white">
                      {SITE.callingPhone.display}
                    </span>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 text-[0.68rem] font-semibold text-sky-300 group-hover:text-white transition-colors">
                  Call
                  <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </a>

              <a
                href={`https://wa.me/${SITE.whatsapp}?text=Hello%20AYN%20Care%2C%20I%20have%20an%20inquiry%20regarding%20store%20timings%20and%20frames.`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-3.5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-700 active:scale-[0.99] cursor-pointer"
                title={`Chat with AYN Care on WhatsApp (${SITE.whatsappDisplay})`}
              >
                <MessageCircle className="size-4 shrink-0" />
                <div className="text-left leading-tight">
                  <span className="block text-[0.5rem] uppercase tracking-wider text-emerald-100">
                    AYN Care WhatsApp
                  </span>
                  <span className="block text-[0.76rem] font-bold">
                    {SITE.whatsappDisplay}
                  </span>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* ===================================================================
            2. CLEAN CENTERED APPOINTMENT BOOKING HUB
           =================================================================== */}
        <div className="mt-10 max-w-xl sm:max-w-2xl mx-auto">
          <motion.div
            initial={reduceMotion ? undefined : { opacity: 0, y: 20 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-sky-200/80 bg-white/95 p-5 sm:p-7 md:p-8 shadow-xl backdrop-blur-xl"
          >
            {/* Subtle glow orb inside card */}
            <div className="pointer-events-none absolute right-0 top-0 size-56 rounded-full bg-sky-200/35 blur-3xl" />

            {submitted ? (
              <div className="relative flex min-h-[20rem] flex-col items-center justify-center text-center">
                <motion.span
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 18 }}
                  className="grid size-16 place-items-center rounded-full border border-sky-400 bg-sky-100 text-sky-900 shadow-md"
                >
                  <CheckCircle2 className="size-8" strokeWidth={1.5} />
                </motion.span>
                <p className="mt-4 text-[0.52rem] font-bold uppercase tracking-[0.22em] text-sky-900">
                  Request Confirmed
                </p>
                <h3 className="display-serif mt-1.5 text-2xl font-normal text-[#0b1320] sm:text-3xl">
                  We will see you soon.
                </h3>
                <p className="mt-2 max-w-md text-xs leading-relaxed text-slate-600">
                  Thank you for choosing AYN CARE. Our optometrist Farook L will call you shortly to
                  confirm your visit and prepare a curated selection in your preferred style.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#0d1522] px-6 py-2.5 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-white shadow-md transition hover:bg-slate-800 active:scale-95 cursor-pointer"
                >
                  <span>Book Another Visit</span>
                  <ArrowUpRight className="size-3" />
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="relative">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="display-serif text-[clamp(1.5rem,3vw,2.1rem)] font-normal tracking-tight text-[#0b1320] leading-[1.08]">
                      Reserve your visit{" "}
                      <span className="italic text-sky-850">at the studio.</span>
                    </h3>
                  </div>
                  <span className="hidden size-10 shrink-0 place-items-center rounded-full border border-sky-200 bg-sky-50 text-sky-900 shadow-2xs sm:grid">
                    <CalendarCheck className="size-4" strokeWidth={1.6} />
                  </span>
                </div>

                {/* Form Inputs Grid */}
                <div className="mt-5 space-y-2.5">
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    <Field label="Your Name" htmlFor="name">
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        className="light-field !min-h-[2.45rem] !py-1.5 !px-3 !text-[0.74rem] !rounded-lg"
                      />
                    </Field>
                    <Field label="Phone Number" htmlFor="phone">
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        className="light-field !min-h-[2.45rem] !py-1.5 !px-3 !text-[0.74rem] !rounded-lg"
                      />
                    </Field>
                  </div>

                  <div className="grid gap-2.5 sm:grid-cols-2">
                    <Field label="Email Address" htmlFor="email">
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        className="light-field !min-h-[2.45rem] !py-1.5 !px-3 !text-[0.74rem] !rounded-lg"
                      />
                    </Field>
                    <Field label="Preferred Date" htmlFor="date">
                      <input
                        id="date"
                        name="date"
                        type="date"
                        defaultValue={new Date().toISOString().split("T")[0]}
                        className="light-field !min-h-[2.45rem] !py-1.5 !px-3 !text-[0.74rem] !rounded-lg cursor-pointer"
                      />
                    </Field>
                  </div>

                  <div className="grid gap-2.5 sm:grid-cols-2">
                    <Field label="Preferred Frame" htmlFor="frame">
                      <select
                        id="frame"
                        name="frame"
                        className="light-field !min-h-[2.45rem] !py-1.5 !px-3 !text-[0.74rem] !rounded-lg cursor-pointer"
                        defaultValue=""
                      >
                        <option value="" disabled>
                          Select a silhouette
                        </option>
                        {frameOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </Field>
                    <Field label="Appointment Request" htmlFor="service">
                      <select
                        id="service"
                        name="service"
                        className="light-field !min-h-[2.45rem] !py-1.5 !px-3 !text-[0.74rem] !rounded-lg cursor-pointer"
                        defaultValue=""
                      >
                        <option value="" disabled>
                          How can we help?
                        </option>
                        {serviceOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </Field>
                  </div>
                </div>

                <div className="mt-4 pt-1">
                  <button
                    type="submit"
                    disabled={sending}
                    className="btn-primary shine w-full !min-h-10 sm:!min-h-11 !rounded-xl !text-[0.68rem] font-bold uppercase tracking-[0.14em] cursor-pointer"
                  >
                    <span>{sending ? "Securing your appointment..." : "Request Appointment"}</span>
                    {sending ? (
                      <span className="size-3.5 animate-spin rounded-full border-2 border-white/20 border-t-white" />
                    ) : (
                      <Send className="size-3" />
                    )}
                  </button>
                </div>
              </form>
            )}

            {/* Quick Contact Ribbon under form */}
            <div className="mt-5 border-t border-sky-100 pt-4">
              <div className="flex flex-wrap items-center justify-between gap-3 text-xs sm:text-[0.78rem] text-slate-600 font-medium">
                <a
                  href={`mailto:${SITE.email}`}
                  className="flex items-center gap-1.5 min-w-0 hover:text-sky-700 transition"
                >
                  <Mail className="size-3.5 text-sky-600 shrink-0" />
                  <span className="truncate">{SITE.email}</span>
                </a>
                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <a
                    href={`tel:${SITE.callingPhone.raw}`}
                    className="flex items-center gap-1.5 font-bold text-slate-900 hover:text-sky-600 transition"
                  >
                    <Phone className="size-3.5 text-sky-600" />
                    <span>{SITE.callingPhone.display}</span>
                  </a>
                  <a
                    href={`https://wa.me/${SITE.whatsapp}?text=Hello%20AYN%20Care%2C%20I%20would%20like%20to%20reserve%20an%20appointment.`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-3 py-1 text-xs font-semibold text-white hover:bg-emerald-700 transition shadow-2xs"
                  >
                    <MessageCircle className="size-3" />
                    <span>WhatsApp · {SITE.whatsappDisplay}</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ===================================================================
            3. MULTI-BRANCH DIRECTORY & INTERACTIVE BRANCH MAP
           =================================================================== */}
        <div className="mx-auto mt-12 w-full max-w-4xl">
          {/* 2-Column Branch Info Cards (Click either card to focus map) */}
          <div className="mb-5 grid gap-3.5 sm:grid-cols-2">
            {SITE.branches.map((branch) => {
              const isActive = branch.id === activeBranch.id;
              return (
                <div
                  key={branch.id}
                  onClick={() => handleSelectBranch(branch.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleSelectBranch(branch.id);
                    }
                  }}
                  className={`group relative flex flex-col justify-between rounded-2xl border p-4 transition-all cursor-pointer ${
                    isActive
                      ? "border-sky-500 bg-white shadow-[0_12px_28px_-8px_rgba(14,165,233,0.22)] ring-2 ring-sky-400/25"
                      : "border-sky-200/80 bg-white/80 hover:border-sky-300 hover:bg-white shadow-xs"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[0.6rem] font-bold uppercase tracking-[0.14em] ${
                          branch.id === "ayn-care"
                            ? "bg-sky-600 text-white"
                            : "bg-[#0b1320] text-sky-200"
                        }`}
                      >
                        <MapPin className="size-3" />
                        <span>{branch.badge}</span>
                      </span>

                      <span
                        className={`text-[0.6rem] font-bold uppercase tracking-wider ${
                          isActive ? "text-sky-600" : "text-slate-400 group-hover:text-sky-600"
                        }`}
                      >
                        {isActive ? "● Viewing on Map" : "Click to View Map →"}
                      </span>
                    </div>

                    <h4 className="mt-2.5 text-sm sm:text-[0.95rem] font-bold text-slate-900">
                      {branch.name}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {branch.address.line1}
                      <br />
                      {branch.address.line2}
                    </p>
                  </div>

                  {/* Direct Branch Call & WhatsApp Pills */}
                  <div
                    className="mt-3.5 pt-2.5 border-t border-sky-100 flex flex-wrap items-center gap-2"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {branch.id === "ayn-care" && (
                      <a
                        href={`tel:${branch.phone.raw}`}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-2.5 py-1.5 text-[0.68rem] font-bold text-white transition hover:bg-slate-800"
                      >
                        <Phone className="size-3 text-sky-300" />
                        <span>Call: {branch.phone.display}</span>
                      </a>
                    )}
                    <a
                      href={branch.whatsapp.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-2.5 py-1.5 text-[0.68rem] font-bold text-white transition hover:bg-emerald-700"
                    >
                      <MessageCircle className="size-3" />
                      <span>WhatsApp: {branch.whatsapp.display}</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          {/* =================================================================
              INTERACTIVE MAP CARD (WITH IN-MAP "AYN CARE" BADGE SWITCHER)
             ================================================================= */}
          <div className="overflow-hidden rounded-2xl sm:rounded-3xl border-2 border-sky-300/40 bg-[#0d1522] shadow-[0_20px_45px_-12px_rgba(14,165,233,0.18)]">
            <div className="relative">
              <iframe
                key={`${activeBranch.id}-${mapMode}`}
                src={activeMapUrl}
                className="contact-map-frame h-76 w-full border-0 sm:h-88 md:h-[25rem]"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy={activeBranch.referrerPolicy}
                title={`${activeBranch.name} location on Google Maps`}
              />

              {/* Map Top Floating Glass Bar */}
              <div className="pointer-events-none absolute inset-x-0 top-0 flex flex-wrap items-center justify-between gap-2 p-3 sm:p-4">
                {/* In-Map Clickable Branch Switcher Badges (Optics India | AYN Care) */}
                <div className="pointer-events-auto flex items-center rounded-full border border-white/20 bg-[#0b1320]/90 p-0.5 shadow-xl backdrop-blur-md">
                  {SITE.branches.map((branch) => {
                    const isActive = branch.id === activeBranch.id;
                    return (
                      <button
                        key={branch.id}
                        type="button"
                        onClick={() => handleSelectBranch(branch.id)}
                        className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-[0.52rem] sm:text-[0.56rem] font-bold uppercase tracking-[0.12em] transition-all cursor-pointer ${
                          isActive
                            ? "bg-emerald-500 text-[#06131f] shadow-sm"
                            : "text-slate-200 hover:text-white hover:bg-white/10"
                        }`}
                      >
                        <span
                          className={`size-1.5 rounded-full ${
                            isActive ? "bg-[#06131f]" : "bg-emerald-400"
                          }`}
                        />
                        <span>{branch.badge}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Map Mode Switcher */}
                <div className="pointer-events-auto flex items-center rounded-full border border-white/20 bg-[#0b1320]/90 p-0.5 shadow-xl backdrop-blur-md">
                  <button
                    type="button"
                    onClick={() => setMapMode("satellite")}
                    className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-[0.5rem] sm:text-[0.52rem] font-bold uppercase tracking-[0.12em] transition-all cursor-pointer ${
                      mapMode === "satellite"
                        ? "bg-sky-500 text-white shadow-sm"
                        : "text-slate-300 hover:text-white"
                    }`}
                  >
                    <Layers className="size-3" />
                    <span>Satellite</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setMapMode("standard")}
                    className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-[0.5rem] sm:text-[0.52rem] font-bold uppercase tracking-[0.12em] transition-all cursor-pointer ${
                      mapMode === "standard"
                        ? "bg-sky-500 text-white shadow-sm"
                        : "text-slate-300 hover:text-white"
                    }`}
                  >
                    <MapPin className="size-3" />
                    <span>Map</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Sub-bar Address & Open Google Maps */}
            <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-white/10 bg-[#0d1522] px-4 py-3 text-[0.62rem] sm:text-xs text-slate-300 sm:px-5">
              <div className="flex items-start sm:items-center gap-2">
                <MapPin className="size-3.5 text-sky-400 shrink-0 mt-0.5 sm:mt-0" />
                <div>
                  <span className="mr-2 inline-block rounded bg-sky-500/20 border border-sky-400/30 px-1.5 py-0.5 text-[0.54rem] font-bold uppercase tracking-wider text-sky-300">
                    {activeBranch.badge}
                  </span>
                  <span className="font-semibold text-white">{activeBranch.address.full}</span>
                </div>
              </div>
              <a
                href={activeBranch.mapShareUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-bold text-sky-400 hover:text-sky-300 hover:underline shrink-0"
              >
                Open Google Maps
                <ArrowUpRight className="size-3" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, htmlFor, children }) {
  return (
    <label htmlFor={htmlFor} className="block">
      <span className="mb-1.5 block text-[0.52rem] font-bold uppercase tracking-[0.14em] text-slate-600">
        {label}
      </span>
      {children}
    </label>
  );
}
