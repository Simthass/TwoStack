"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { SERVICE_LINKS, SITE } from "@/lib/site";

const COMPANY_LINKS = [
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/blog" },
  { label: "Process", href: "/process" },
  { label: "Contact", href: "/contact" },
] as const;

const getSocialIcon = (name: string) => {
  const lowerName = name.toLowerCase();

  if (lowerName.includes("facebook")) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
      </svg>
    );
  }
  if (lowerName.includes("instagram")) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
      </svg>
    );
  }
  if (lowerName.includes("linkedin")) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
        <rect x="2" y="9" width="4" height="12"></rect>
        <circle cx="4" cy="4" r="2"></circle>
      </svg>
    );
  }

  return <span className="capitalize text-xs">{name}</span>;
};

export default function Footer() {
  const sectionRef = useRef<HTMLElement>(null);

  // Subtle scroll-linked rise for the bottom brand showcase
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end end"],
  });
  const brandY = useTransform(scrollYProgress, [0, 1], [36, 0]);
  const brandScale = useTransform(scrollYProgress, [0, 1], [0.96, 1]);

  const fadeUpVariants = {
    hidden: { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <footer
      ref={sectionRef}
      className="relative w-full overflow-hidden border-t border-white/10 bg-[#000000] text-white"
    >
      <motion.div
        variants={fadeUpVariants}
        initial={false}
        animate="visible"
        className="mx-auto max-w-[1300px] px-6 pt-12 md:px-12 md:pt-16"
      >
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <Link href="/" className="inline-block" aria-label="TwoStack home">
              <Image
                src="/images/Logo.png"
                alt="TwoStack logo"
                width={64}
                height={64}
                className="h-16 w-16 object-contain"
              />
            </Link>
            <p className="mt-4 max-w-md font-inter text-sm leading-6 text-white/45">
              AI-powered web, ecommerce, mobile, ERP, automation and custom
              software engineering from Colombo, Sri Lanka.
            </p>
            <p className="mt-5 font-inter text-xs uppercase tracking-[0.14em] text-white/25">
              Colombo · Sri Lanka · Worldwide
            </p>
          </div>

          <nav aria-label="Services" className="md:col-span-4">
            <p className="font-inter text-[11px] uppercase tracking-[0.16em] text-white/30">
              Services
            </p>
            <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-1">
              {SERVICE_LINKS.map((service) => (
                <li key={service.href}>
                  <Link
                    href={service.href}
                    className="font-inter text-sm text-white/55 transition-colors hover:text-white"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company" className="md:col-span-3">
            <p className="font-inter text-[11px] uppercase tracking-[0.16em] text-white/30">
              Company
            </p>
            <ul className="mt-4 space-y-2">
              {COMPANY_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-inter text-sm text-white/55 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="font-inter text-sm text-white/55 transition-colors hover:text-white"
                >
                  {SITE.email}
                </a>
              </li>
              <li>
                <a
                  href={SITE.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-inter text-sm text-white/55 transition-colors hover:text-white"
                >
                  {SITE.phoneDisplay}
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="flex flex-col gap-6 pt-7 font-inter text-xs text-white/25 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} TwoStack. All rights reserved.</p>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            {Object.entries(SITE.social).map(([name, url]) => (
              <a
                key={name}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                className="p-1 text-white/40 transition-colors hover:text-white"
              >
                {getSocialIcon(name)}
              </a>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Full-Width Architectural Brand Showcase */}
      <div
        aria-hidden="true"
        className="group relative mt-10 w-full select-none pt-12 pb-8 md:mt-14 md:pt-16 md:pb-12"
      >
        {/* Masked Engineering Grid Background */}
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_75%_85%_at_50%_60%,#000_30%,transparent_100%)]" />

        {/* Subtle Top Horizon Beam */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

        <motion.div
          style={{ y: brandY, scale: brandScale }}
          className="relative mx-auto flex max-w-[1300px] items-center justify-center gap-3.5 px-6 sm:gap-6 md:gap-8 md:px-12"
        >
          {/* Beveled Glass Logo Badge */}
          <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-gradient-to-b from-white/[0.1] to-white/[0.02] p-2.5 shadow-[0_0_50px_rgba(255,255,255,0.07),inset_0_1px_0_rgba(255,255,255,0.25)] backdrop-blur-md transition-transform duration-500 group-hover:scale-105 sm:h-20 sm:w-20 sm:rounded-3xl sm:p-4 md:h-28 md:w-28 md:p-5 lg:h-32 lg:w-32">
            <Image
              src="/images/Logo.png"
              alt=""
              width={128}
              height={128}
              className="h-full w-full object-contain drop-shadow-[0_4px_16px_rgba(255,255,255,0.2)]"
            />
          </div>

          {/* Dual-Tone Solid + Outlined Wordmark */}
          <div className="flex items-baseline font-inter text-[12vw] font-bold leading-[0.9] tracking-[-0.045em] xl:text-[168px]">
            <span className="bg-gradient-to-b from-white via-white to-white/60 bg-clip-text text-transparent">
              Two
            </span>
            <span className="text-transparent transition-all duration-500 [-webkit-text-stroke:1.5px_rgba(255,255,255,0.35)] group-hover:[-webkit-text-stroke:1.5px_rgba(255,255,255,0.85)] md:[-webkit-text-stroke:2px_rgba(255,255,255,0.35)]">
              Stack
            </span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
