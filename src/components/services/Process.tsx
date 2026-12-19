"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const steps = [
  {
    n: "01",
    title: "Understand",
    body: "We learn how your business runs, what takes up your time and what you want to improve.",
  },
  {
    n: "02",
    title: "Build",
    body: "We agree on the tools and features you need, then build and test them. The timeline depends on your project.",
  },
  {
    n: "03",
    title: "Launch",
    body: "We check that everything works and agree on any human review needed before automated tasks go live.",
  },
  {
    n: "04",
    title: "Improve",
    body: "After launch, we can agree on ongoing support, fixes and useful improvements.",
  },
];

const fadeUpVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

export default function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: progressRef,
    offset: ["start 0.8", "end 0.2"],
  });

  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      ref={sectionRef}
      id="how"
      className="w-full bg-[#ffffff] border-t border-[#000000]/10 py-20 lg:py-28 px-6 lg:px-[35px]"
    >
      <div className="mx-auto max-w-[1300px]">
        <motion.div
          variants={fadeUpVariants}
          initial={false}
          animate="visible"
          className="mb-12 text-center"
        >
          <h2
            className="font-satoshi font-bold text-[#000000] leading-[1.05]"
            style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}
          >
            A clear process for every project.
          </h2>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial={false}
          animate="visible"
          className="relative pl-8 max-w-2xl mx-auto"
          ref={progressRef}
        >
          {/* Track - full height, faint */}
          <div className="absolute left-[7px] top-2 bottom-2 w-px bg-[#000000]/10" />

          {/* Progress line - grows top to bottom with scroll */}
          <motion.div
            style={{ scaleY, transformOrigin: "top" }}
            className="absolute left-[7px] top-2 bottom-2 w-px bg-[#000000]"
          />

          <div className="flex flex-col gap-10">
            {steps.map((step) => (
              <motion.div
                key={step.n}
                variants={fadeUpVariants}
                className="relative"
              >
                <div className="absolute -left-8 top-1 w-3.5 h-3.5 rounded-full bg-[#000000] border-2 border-[#ffffff] ring-1 ring-[#000000]/10 z-10" />
                <div className="font-inter text-xs text-[#000000]/40 mb-1">
                  {step.n}
                </div>
                <h3 className="font-satoshi font-semibold text-[#000000] text-xl mb-2">
                  {step.title}
                </h3>
                <p className="font-inter text-[15px] leading-relaxed text-[#000000]/60 max-w-[56ch]">
                  {step.body}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
