"use client";

import Image from "next/image";
import Link from "next/link";
import { SITE, SERVICE_LINKS } from "@/lib/site";
import { useId } from "react";

const EXPLORE = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/portfolio" },
  { label: "Services", href: "/services" },
  { label: "Process", href: "/process" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

function ClosingArrow() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M3 12h17m-7-7 7 7-7 7" />
    </svg>
  );
}

function Icon({ name }: { name: string }) {
  name = name.toLowerCase();
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {name === "linkedin" ? (
        <>
          <rect x="3" y="9" width="4" height="12" />
          <circle cx="5" cy="4" r="2" />
          <path d="M12 21V9h4v2c3-4 6-1 6 3v7h-4v-6c0-3-2-3-2 0v6z" />
        </>
      ) : name === "facebook" ? (
        <path d="M14 21v-8h4l1-4h-5V7c0-2 1-2 5-2V2h-4c-4 0-5 3-5 6v1H6v4h4v8" />
      ) : name === "instagram" ? (
        <>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <path d="M17.5 6.5h.01" strokeWidth="3" />
        </>
      ) : name === "email" ? (
        <>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 6 9 7 9-7" />
        </>
      ) : name === "phone" ? (
        <path d="M7 3 4 4C1 9 14 23 20 20l1-4-5-3-2 3c-3-1-5-3-6-6l3-2z" />
      ) : (
        <>
          <path d="M20 9c0 5-8 12-8 12S4 14 4 9a8 8 0 1 1 16 0z" />
          <circle cx="12" cy="9" r="2.5" />
        </>
      )}
    </svg>
  );
}

function WorldMotif() {
  const patternId = `closing-map-dots-${useId()}`;
  return (
    <svg
      className="twostack-footer-map"
      viewBox="0 0 240 122"
      aria-hidden="true"
    >
      <defs>
        <pattern
          id={patternId}
          width="3.2"
          height="3.2"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="1.6" cy="1.6" r=".85" fill="#fff" />
        </pattern>
      </defs>
      <g fill={`url(#${patternId})`}>
        <path d="m7 27 16-12 21-2 11 6 18-2 12 10-12 10-6 14-14 4-6 11-14-8-8-16-15-5zM58 64l15-5 20 13-1 11-9 12-7 18-9-10-5-18-8-13zM79 8l20-6 9 11-12 13-12-5zM108 34l12-10 16 2 7-15 20 4 18-7 28 10 20 12-1 12-17 2-7 14-17 1-6 12-11-6-9-16-14 4-10-9-12 6-12-7zM116 51l18-3 16 13-6 15-12 20-11-13-6-17-6-6zM185 88l20-12 18 7 4 16-15 7-21-5zM229 105l5-8 4 5-5 10z" />
      </g>
    </svg>
  );
}

export default function Footer() {
  return (
    <footer
      id="contact"
      className="twostack-footer"
      aria-label="TwoStack footer"
    >
      <style>{FOOTER_STYLES}</style>

      <div className="twostack-footer-inner">
        <div className="twostack-footer-cta">
          <div>
            <p className="twostack-footer-eyebrow">Let’s Build Together</p>
            <h2 className="twostack-footer-title">
              Have a <em>Project</em>
              <br />
              in Mind?
            </h2>
          </div>
          <div className="twostack-footer-copy">
            <p>
              Let’s discuss your idea and turn it into a powerful, real-world
              solution.
            </p>
            <Link
              href="/contact"
              className="twostack-footer-button twostack-footer-cta-button"
            >
              Get in Touch <ClosingArrow />
            </Link>
          </div>
        </div>
        <div className="twostack-footer-grid">
          <div>
            <Link
              href="/"
              className="twostack-footer-brand"
              aria-label="TwoStack home"
            >
              <Image src="/images/Logo.png" width={31} height={43} alt="" />
              TwoStack
            </Link>
            <p className="twostack-footer-brand-desc">
              A software engineering agency building scalable digital products
              for businesses worldwide.
            </p>
            <div className="twostack-footer-socials">
              {Object.entries(SITE.social).map(([name, url]) => (
                <a
                  key={name}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                >
                  <Icon name={name} />
                </a>
              ))}
            </div>
          </div>
          <nav aria-label="Explore">
            <h3>Explore</h3>
            <ul>
              {EXPLORE.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Services">
            <h3>Services</h3>
            <ul>
              {SERVICE_LINKS.map((service) => (
                <li key={service.href}>
                  <Link href={service.href}>
                    {service.href.endsWith("whatsapp-ai-chatbot")
                      ? "WhatsApp AI Agent Development"
                      : service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h3>Contact</h3>
            <ul className="twostack-footer-contact-list">
              <li>
                <Icon name="email" />
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </li>
              <li>
                <Icon name="phone" />
                <a
                  href={SITE.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {SITE.phoneDisplay}
                </a>
              </li>
              <li>
                <Icon name="location" />
                <span>{SITE.location}</span>
              </li>
            </ul>
            <WorldMotif />
          </div>
        </div>
      </div>
      <div className="twostack-footer-brand-stage" aria-hidden="true">
        <svg
          className="twostack-footer-big-brand"
          viewBox="0 0 1440 245"
          fill="#484848"
        >
          <image
            href="/images/Logo.png"
            x="80"
            y="28"
            width="135"
            height="189"
            preserveAspectRatio="xMidYMid meet"
            style={{ filter: "brightness(0.28235)" }}
          />
          <text
            x="810"
            y="205"
            textAnchor="middle"
            fontSize="235"
            textLength="1080"
            lengthAdjust="spacingAndGlyphs"
            transform="translate(0 122.5) skewX(-10) translate(0 -122.5)"
          >
            TwoStack
          </text>
        </svg>
      </div>
      <div className="twostack-footer-inner twostack-footer-legal">
        <span>© {new Date().getFullYear()} TwoStack. All rights reserved.</span>
        <Link href="/contact">Colombo · Sri Lanka · Worldwide</Link>
      </div>
    </footer>
  );
}

const FOOTER_STYLES = `
.twostack-footer {
  font-family: var(--font-satoshi-loaded), Arial, sans-serif;
  isolation: isolate;
  position: relative;
  overflow: hidden;
  width: 100%;
}

.twostack-footer-inner {
  width: min(100% - clamp(40px, 10vw, 144px), 1440px);
  margin-inline: auto;
  position: relative;
  z-index: 1;
}

.twostack-footer-eyebrow {
  margin: 0 0 20px;
  font-size: 12px;
  font-weight: 850;
  letter-spacing: 0.2em;
  text-transform: uppercase;
}

.twostack-footer-title {
  font-size: clamp(47px, 6.25vw, 94px);
  line-height: 0.98;
  letter-spacing: -0.057em;
  font-weight: 900;
  margin: 0;
  padding-right: 0.12em;
  transform: skewX(-10deg);
  transform-origin: left center;
}

.twostack-footer-title em {
  color: var(--footer-accent);
  font-style: normal;
}

.twostack-footer-button {
  min-height: 48px;
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 26px;
  width: max-content;
  max-width: 100%;
  border-radius: 999px;
  background: var(--ink);
  border: 1px solid var(--ink);
  color: #fff;
  padding: 11px 23px;
  font-weight: 750;
  font-size: 15px;
  text-decoration: none;
  white-space: nowrap;
  transition:
    transform 0.28s,
    background 0.28s,
    color 0.28s;
}

.twostack-footer-button svg {
  width: 24px;
  height: 24px;
  transition: transform 0.28s;
  flex: none;
}

.twostack-footer-button:hover {
  transform: translateY(-2px);
}

.twostack-footer-button:hover svg {
  transform: translateX(3px);
}

.twostack-footer {
  --footer-accent: #fff;
  --ink: #000;
  background: #000;
  color: #fff;
  padding-top: clamp(55px, 6vw, 90px);
}

.twostack-footer-cta {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.85fr);
  gap: clamp(28px, 5vw, 70px);
  align-items: center;
  border-bottom: 1px solid #ffffff55;
  padding: 0 0 clamp(34px, 5vw, 65px);
  position: relative;
}

.twostack-footer-cta .twostack-footer-eyebrow {
  color: #fff;
}

.twostack-footer-cta .twostack-footer-title {
  font-size: clamp(49px, 6.4vw, 98px);
}

.twostack-footer-copy {
  border-left: 1px solid #ffffff70;
  padding-left: clamp(22px, 4vw, 60px);
}

.twostack-footer-copy p {
  font-size: clamp(17px, 1.55vw, 23px);
  max-width: 370px;
  line-height: 1.4;
  margin: 0 0 24px;
}

.twostack-footer .twostack-footer-cta-button {
  background: #fff;
  border-color: #fff;
  color: #000;
}

.twostack-footer .twostack-footer-cta-button:hover {
  background: #000;
  color: #fff;
}

.twostack-footer-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.65fr) minmax(0, 1.12fr) minmax(0, 1.22fr);
  gap: clamp(22px, 3vw, 48px);
  padding: clamp(34px, 4vw, 55px) 0;
}

.twostack-footer-grid > * {
  min-width: 0;
}

.twostack-footer-grid > * + * {
  border-left: 1px solid #ffffff28;
  padding-left: clamp(16px, 2.4vw, 36px);
}

.twostack-footer-brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: white;
  text-decoration: none;
  font-size: clamp(28px, 3vw, 43px);
  font-weight: 900;
  letter-spacing: -0.06em;
  line-height: 1;
}

.twostack-footer-brand img {
  width: 30px;
  height: 43px;
  object-fit: contain;
  filter: grayscale(1) brightness(0) invert(1);
}

.twostack-footer-brand-desc {
  color: #ddd;
  font-size: 15px;
  line-height: 1.5;
  max-width: 250px;
  margin: 20px 0;
}

.twostack-footer-grid h3 {
  font-size: 17px;
  font-weight: 800;
  margin: 0 0 20px;
}

.twostack-footer-grid ul {
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
  gap: 10px;
}

.twostack-footer-grid li,
.twostack-footer-grid li a {
  color: #e4e4e4;
  font-size: 14px;
  line-height: 1.35;
  text-decoration: none;
  overflow-wrap: anywhere;
}

.twostack-footer-grid li a:hover {
  color: #fff;
  text-decoration: underline;
  text-underline-offset: 4px;
}

.twostack-footer-socials {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.twostack-footer-socials a {
  border: 1px solid #ffffff4d;
  border-radius: 10px;
  color: #fff;
  display: grid;
  place-items: center;
  width: 39px;
  height: 39px;
  transition:
    background 0.25s,
    color 0.25s;
}

.twostack-footer-socials a:hover {
  color: #000;
  background: #fff;
}

.twostack-footer-socials svg {
  width: 19px;
  height: 19px;
}

.twostack-footer-contact-list li {
  display: flex;
  gap: 10px;
  align-items: flex-start;
}

.twostack-footer-contact-list svg {
  flex: none;
  width: 17px;
  height: 17px;
}

.twostack-footer-map {
  display: block;
  width: min(100%, 215px);
  height: auto;
  margin: 20px 0 0;
  opacity: 0.37;
}

.twostack-footer-brand-stage {
  position: relative;
  z-index: 1;
  width: 100%;
  overflow: hidden;
  padding: 8px 0 0;
  view-timeline-name: --twostack-footer-brand;
  view-timeline-axis: block;
}

.twostack-footer-big-brand {
  width: 100%;
  display: block;
  overflow: visible;
  font-weight: 900;
  letter-spacing: -0.065em;
  transform-origin: center bottom;
  filter: grayscale(1);
}

.twostack-footer-legal {
  position: relative;
  z-index: 2;
  display: flex;
  justify-content: space-between;
  gap: 18px;
  padding: 14px 0 20px;
  font-size: 12px;
  color: #bbb;
  border-top: 1px solid #ffffff20;
}

.twostack-footer-legal a {
  color: inherit;
  text-decoration: none;
}

.twostack-footer-legal a:hover {
  color: #fff;
  text-decoration: underline;
  text-underline-offset: 4px;
}

.twostack-footer a:focus-visible {
  outline: 2px solid #fff;
  outline-offset: 4px;
}

@keyframes twostack-footer-brand-closing {
  0% {
    transform: scaleY(0.25) translateY(15%);
  }
  70% {
    transform: scaleY(1.08);
  }
  100% {
    transform: scaleY(1);
  }
}

@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .twostack-footer-big-brand {
      animation: twostack-footer-brand-closing linear both;
      animation-timeline: --twostack-footer-brand;
      animation-range: entry 0% entry 100%;
    }
  }
}

@media (max-width: 1100px) {
  .twostack-footer-grid {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  }
  .twostack-footer-grid > * {
    padding-left: 0;
    border-left: 0;
  }
  .twostack-footer-grid > *:nth-child(even) {
    padding-left: 20px;
    border-left: 1px solid #ffffff28;
  }
}

@media (max-width: 650px) {
  .twostack-footer-inner {
    width: calc(100% - 40px);
  }

  .twostack-footer-cta {
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
  }
  .twostack-footer-title,
  .twostack-footer-cta .twostack-footer-title {
    font-size: clamp(43px, 11vw, 65px);
  }
  .twostack-footer-eyebrow {
    margin-bottom: 15px;
  }

  .twostack-footer-copy {
    padding-left: 18px;
  }
  .twostack-footer-grid {
    gap: 30px 18px;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  }
  .twostack-footer-grid > *:first-child,
  .twostack-footer-grid > *:last-child {
    grid-column: 1/-1;
  }
  .twostack-footer-grid > *:nth-child(n) {
    border: 0;
    padding-left: 0;
  }
  .twostack-footer-grid > *:nth-child(3) {
    border-left: 1px solid #ffffff28;
    padding-left: 13px;
  }
  .twostack-footer-grid li,
  .twostack-footer-grid li a {
    font-size: 13px;
  }
  /* Keep contact details and the dotted world map side by side on mobile. */
  .twostack-footer-grid > div:last-child {
    display: grid;
    grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr);
    grid-template-rows: auto auto;
    column-gap: 8px;
    align-items: start;
  }
  .twostack-footer-grid > div:last-child > h3 {
    grid-column: 1;
    grid-row: 1;
  }
  .twostack-footer-contact-list {
    grid-column: 1;
    grid-row: 2;
    min-width: 0;
  }
  .twostack-footer-contact-list li > a,
  .twostack-footer-contact-list li > span {
    min-width: 0;
  }
  .twostack-footer-map {
    grid-column: 2;
    grid-row: 1 / 3;
    align-self: center;
    justify-self: end;
    width: 100%;
    max-width: none;
    margin: 0;
  }
  .twostack-footer-legal {
    font-size: 11px;
    flex-wrap: wrap;
  }
}

@media (prefers-reduced-motion: reduce) {

  .twostack-footer * {
    animation: none !important;
    transition: none !important;
  }
}
`;
