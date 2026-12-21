
import Link from "next/link";
import {
  ArrowRight,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { FaPaperPlane } from "react-icons/fa";

type PropertyEnquiryBannerProps = {
  title?: string;
  city: string;
  storeSize: string;
};

export default function PropertyEnquiryBanner({
  title = "Found the right space for your business?",
  city,
  storeSize,
}: PropertyEnquiryBannerProps) {
  return (
    <section className="relative isolate mb-[180px] my-10 overflow-hidden rounded-3xl border border-gray-200 bg-white px-6 py-12 shadow-[0_8px_35px_-20px_rgba(0,0,0,0.2)] dark:border-white/10 dark:bg-[#111116] sm:px-10 sm:py-14">
      {/* BACKGROUND ACCENTS */}
      <div className="pointer-events-none absolute -right-20 -top-24 -z-10 size-72 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-28 -left-20 -z-10 size-64 rounded-full bg-blue-400/10 blur-3xl" />

      <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
        {/* EYEBROW */}
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3.5 py-1.5 text-xs font-semibold text-primary">
          <Sparkles size={14} />
          Find your next business space
        </div>

        {/* HEADING */}
        <h2 className="max-w-xl text-2xl font-semibold leading-tight tracking-tight text-gray-900 dark:text-white sm:text-4xl">
          {title}
        </h2>

        {/* DESCRIPTION */}
        <p className="mt-4 max-w-lg text-sm leading-6 text-gray-500 dark:text-zinc-400 sm:text-base">
          Connect directly with the property owner, discuss rental terms, and
          arrange a visit before making your decision.
        </p>

        {/* PROPERTY INFO */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
          <span className="rounded-full bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-600 dark:bg-white/5 dark:text-zinc-300">
            {storeSize}
          </span>

          <span className="rounded-full bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-600 dark:bg-white/5 dark:text-zinc-300">
            {city}
          </span>
        </div>

        {/* CTA */}
        <Link
          href="#contact-owner"
          className="group mt-8 inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-xl bg-primary px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/25 active:translate-y-0 sm:w-auto sm:min-w-[240px]"
        >
          <FaPaperPlane />
          Enquire about this property
          
        </Link>

        {/* TRUST MESSAGE */}
        <div className="mt-5 flex items-center gap-2 text-xs text-gray-500 dark:text-zinc-500">
          <ShieldCheck size={15} className="text-emerald-600" />
          Connect with the owner to discuss property details
        </div>
      </div>
    </section>
  );
}
