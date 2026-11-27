import Studio from "./Studio";

import type { Metadata } from "next";
export { viewport } from "next-sanity/studio";
export const metadata: Metadata = {
  title: "TwoStack Editorial",
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
};

export default function StudioPage() {
  const projectId = process.env.NEXT_SANITY_PROJECT_ID;
  const dataset = process.env.NEXT_SANITY_DATASET ?? "production";

  if (!projectId) {
    return <p>Missing NEXT_SANITY_PROJECT_ID.</p>;
  }

  return <Studio projectId={projectId} dataset={dataset} />;
}
