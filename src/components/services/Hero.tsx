// File: src/components/services/Hero.tsx

"use client";

import ActionArrow from "@/components/ActionArrow";
import Link from "next/link";
import { motion } from "framer-motion";
import SystemStack from "./SystemStack";

export default function Hero() {

  return (
    <section className="w-full bg-[#000000] pt-[clamp(100px,15vw,160px)] pb-[clamp(48px,6vw,80px)] border-b border-white/10 px-6 lg:px-[35px]">
      <div className="mx-auto max-w-[1300px]">
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 items-start">
          <div>
            <motion.div
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" as const }}
              className="font-inter text-[13px] tracking-wider text-white/40 mb-5"
            >
              - Services
            </motion.div>
            <motion.h1
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.05,
                ease: "easeOut" as const,
              }}
              className="font-satoshi font-bold text-white leading-[1.05]"
              style={{ fontSize: "clamp(2.25rem, 4.5vw, 4rem)" }}
            >
              Software development services for your business.
            </motion.h1>
            <motion.p
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.1,
                ease: "easeOut" as const,
              }}
              className="mt-5 font-inter text-white/60 text-[15px] md:text-base leading-relaxed max-w-[54ch]"
            >
              Build websites, mobile apps, online stores, ERP systems and AI tools that work together. We connect the software your customers use with the tools your team needs.
            </motion.p>
            <motion.p
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.15,
                ease: "easeOut" as const,
              }}
              className="mt-4 font-inter text-white/60 text-[15px] md:text-base leading-relaxed max-w-[54ch]"
            >
              Whether you need something new or want to improve an existing system, we start with your goals and help you choose the right solution.
            </motion.p>

            <motion.div
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.2,
                ease: "easeOut" as const,
              }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <Link
                href="/contact"
                className="ts-action"
              >
                Request a project estimate <ActionArrow />
              </Link>
              <a
                href="#system"
                className="ts-action ts-action--outline-light"
              >
                See what we build <ActionArrow />
              </a>
            </motion.div>
          </div>

          <div>
            <div className="font-inter text-[13px] tracking-wider text-white/40 mb-3">
              - The TwoStack System
            </div>
            <SystemStack />
          </div>
        </div>
      </div>
    </section>
  );
}
