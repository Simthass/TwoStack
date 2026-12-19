import ActionArrow from "@/components/ActionArrow";
import Link from "next/link";
import {
  ArrowUpRight,
  ChartNoAxesColumnIncreasing,
  Layers,
  ShieldCheck,
  UserRound,
  Zap,
} from "lucide-react";

const BENEFITS = [
  {
    icon: Zap,
    title: "Faster operations",
    description: "Automate repetitive work and get more done with less manual effort.",
  },
  {
    icon: Layers,
    title: "Connected systems",
    description: "Keep your website, tools and data in sync, so everything works together.",
  },
  {
    icon: UserRound,
    title: "Better user experiences",
    description: "Give your customers and team a simpler, easier experience.",
  },
  {
    icon: ChartNoAxesColumnIncreasing,
    title: "Clear performance insights",
    description: "See what is working, track results and make better decisions.",
  },
  {
    icon: ArrowUpRight,
    title: "Room to grow",
    description: "Add new features and adapt as your business grows.",
  },
  {
    icon: ShieldCheck,
    title: "Reliable foundations",
    description: "Build on careful engineering, testing and agreed ongoing support.",
  },
] as const;

const SYSTEMS = ["Website & apps", "Business tools", "AI automation"] as const;

function ConnectedSystem() {
  return (
    <figure
      aria-label="Website and apps, business tools and AI automation work together in one connected system."
      className="w-full min-w-0"
    >
      <div aria-hidden="true">
        <div className="relative grid grid-cols-3 gap-2 sm:gap-4">
          {SYSTEMS.map((system) => (
            <div key={system} className="flex min-w-0 flex-col items-center">
              <div className="flex min-h-[64px] w-full items-center justify-center border border-black px-1.5 py-3 text-center font-satoshi text-[clamp(0.75rem,1.3vw,1rem)] font-semibold leading-tight sm:px-3">
                {system}
              </div>
              <div className="h-6 w-px bg-black" />
            </div>
          ))}
          <div className="absolute bottom-0 left-[16%] right-[16%] h-px bg-black" />
        </div>
        <div className="mx-auto h-6 w-px bg-black" />
        <div className="mx-auto flex min-h-[60px] w-[88%] items-center justify-center bg-black px-4 py-4 text-center font-satoshi text-base font-semibold text-white sm:text-xl">
          One connected system
        </div>
      </div>
    </figure>
  );
}

export default function WhatYouGetSection() {
  return (
    <section
      id="what-you-get"
      aria-labelledby="what-you-get-heading"
      className="w-full border-t border-black/10 bg-white px-6 py-16 text-black md:py-20 lg:px-[35px] lg:py-24"
    >
      <div className="mx-auto max-w-[1300px]">
        <header className="grid items-end gap-5 border-b border-black/20 pb-8 md:grid-cols-2 md:gap-12 md:pb-10">
          <h2
            id="what-you-get-heading"
            className="max-w-[18ch] font-satoshi text-[clamp(2.25rem,4.5vw,3.75rem)] font-bold leading-[1.05] tracking-[-0.025em]"
          >
            What you actually get.
          </h2>
          <p className="max-w-md font-inter text-base leading-7 text-black/70 md:justify-self-end md:text-lg">
            Less manual work. Better experiences. Software that grows with your business.
          </p>
        </header>

        <div className="grid items-center gap-8 border-b border-black/20 py-9 md:grid-cols-2 md:gap-0 md:py-12">
          <div className="md:pr-8 lg:pr-12">
            <h3 className="font-satoshi text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.1] tracking-[-0.02em]">
              Everything works together.
            </h3>
            <p className="mt-4 max-w-lg font-inter text-base leading-7 text-black/65">
              From your website to your daily operations, we connect the systems your business relies on.
            </p>
            <Link
              href="/services"
              className="ts-text-action group mt-6 inline-flex w-fit items-center gap-2 border-b border-black pb-1 font-inter text-sm font-medium transition-opacity hover:opacity-65 focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              Explore our services
              <ActionArrow />
            </Link>
          </div>
          <div className="min-w-0 md:border-l md:border-black/15 md:py-5 md:pl-8 lg:pl-12">
            <ConnectedSystem />
          </div>
        </div>

        <ul className="grid md:grid-cols-2 md:gap-x-12 lg:gap-x-20">
          {BENEFITS.map(({ icon: Icon, title, description }) => (
            <li
              key={title}
              className="grid grid-cols-[2rem_1fr] items-start gap-5 border-b border-black/15 py-6 last:border-b-0 sm:gap-6 md:py-7 md:[&:nth-last-child(2)]:border-b-0"
            >
              <Icon aria-hidden="true" strokeWidth={1.5} className="mt-0.5 h-7 w-7 text-black sm:h-8 sm:w-8" />
              <div>
                <h3 className="font-satoshi text-xl font-bold leading-tight tracking-[-0.015em] sm:text-2xl">
                  {title}
                </h3>
                <p className="mt-1.5 max-w-md font-inter text-sm leading-6 text-black/65 sm:text-[15px]">
                  {description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
