
import Link from "next/link";
import {
  Facebook,
  Instagram,
  Linkedin,
  Globe,
  ArrowUpRight,
} from "lucide-react";
import Image from "next/image";

const footerSections = [
  {
    title: "Discover",
    links: [
      { label: "Explore properties", href: "/dashboard" },
      { label: "Find commercial spaces", href: "/dashboard" },
      { label: "Nearby properties", href: "/dashboard" },
      { label: "List your property", href: "/dashboard/store/create" },
    ],
  },
  {
    title: "For property owners",
    links: [
      { label: "List a property", href: "/dashboard/store/create" },
      { label: "Manage listings", href: "/dashboard/my-stores" },
      { label: "Reach more businesses", href: "/about" },
      { label: "Owner resources", href: "/help" },
    ],
  },
  {
    title: "Nisrent",
    links: [
      { label: "About us", href: "/about" },
      { label: "Contact us", href: "/contact" },
      { label: "Help center", href: "/help" },
      { label: "Careers", href: "/careers" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-gray-200 bg-[#f7f7f7] text-gray-900 dark:border-white/10 dark:bg-[#111116] dark:text-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* FOOTER MAIN */}
        <div className="grid grid-cols-1 gap-10 border-b border-gray-200 py-12 dark:border-white/10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12 lg:py-14">

          {/* BRAND */}
          <div className="max-w-xs">
            <Link href="/" className="flex items-center gap-1">
            <Image src={"/logo.svg"} width={30} height={30} alt="hello"/>
              <span className="text-2xl font-bold tracking-tight">
                Nisrent<span className="text-primary">.</span>
              </span>
            </Link>

            <p className="mt-4 text-xs leading-7 text-gray-600 dark:text-zinc-400">
              Discover the right commercial space for your next business.
              Explore locations, connect with property owners, and find
              opportunities with Nisrent.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <Link
                href="https://www.instagram.com/"
                target="_blank"
                aria-label="Instagram"
                className="flex size-9 items-center justify-center rounded-full border border-gray-200 transition hover:bg-white dark:border-white/10 dark:hover:bg-white/10"
              >
                <Instagram size={17} />
              </Link>

              <Link
                href="https://www.linkedin.com/"
                target="_blank"
                aria-label="LinkedIn"
                className="flex size-9 items-center justify-center rounded-full border border-gray-200 transition hover:bg-white dark:border-white/10 dark:hover:bg-white/10"
              >
                <Linkedin size={17} />
              </Link>

              <Link
                href="https://www.facebook.com/"
                target="_blank"
                aria-label="Facebook"
                className="flex size-9 items-center justify-center rounded-full border border-gray-200 transition hover:bg-white dark:border-white/10 dark:hover:bg-white/10"
              >
                <Facebook size={17} />
              </Link>
            </div>
          </div>

          {/* FOOTER LINKS */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="mb-5 text-sm font-semibold">
                {section.title}
              </h3>

              <ul className="space-y-4">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center gap-1 text-sm text-gray-600 transition hover:text-black dark:text-zinc-400 dark:hover:text-white"
                    >
                      {link.label}
                      <ArrowUpRight
                        size={13}
                        className="opacity-0 transition group-hover:opacity-100"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* BOTTOM FOOTER */}
        <div className="flex flex-col gap-5 py-7 sm:flex-row sm:items-center sm:justify-between">

          {/* COPYRIGHT & LEGAL */}
          <div className="flex flex-col gap-3 text-sm text-gray-600 dark:text-zinc-400 sm:flex-row sm:items-center sm:gap-5">
            <p>© {new Date().getFullYear()} Nisrent, Inc.</p>

            <span className="hidden sm:block">·</span>

            <Link href="/privacy" className="hover:underline">
              Privacy
            </Link>

            <span className="hidden sm:block">·</span>

            <Link href="/terms" className="hover:underline">
              Terms
            </Link>

            <span className="hidden sm:block">·</span>

            <Link href="/sitemap" className="hover:underline">
              Sitemap
            </Link>
          </div>

          {/* LANGUAGE & CURRENCY */}
          <div className="flex flex-wrap items-center gap-5 text-sm font-medium">
            <button
              type="button"
              className="inline-flex items-center gap-2 transition hover:underline"
            >
              <Globe size={16} />
              English (IN)
            </button>

            <button
              type="button"
              className="transition hover:underline"
            >
              ₹ INR
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
