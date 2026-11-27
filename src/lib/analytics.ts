declare global { interface Window { plausible?: (event: string, options?: { props?: Record<string, string> }) => void } }

export function track(event: string, props?: Record<string, string>) {
  // Analytics must never turn an already delivered enquiry into a form error.
  if (typeof window === "undefined") return;
  try { window.plausible?.(event, props ? { props } : undefined); } catch { /* Best effort. */ }
}
