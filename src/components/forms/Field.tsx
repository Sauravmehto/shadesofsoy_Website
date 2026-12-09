import type { ReactNode } from "react";

export const inputCls =
  "h-12 w-full border border-forest/25 bg-white/70 px-4 text-base text-charcoal sm:text-[0.95rem] placeholder:text-charcoal/40 focus:border-gold focus:outline-none aria-[invalid=true]:border-[#9b2c2c]";

export function Field({
  label,
  error,
  required,
  hint,
  className = "",
  children,
}: {
  label: string;
  error?: string;
  required?: boolean;
  hint?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="eyebrow !text-forest/80">
        {label}
        {required && <span aria-hidden className="text-gold"> *</span>}
      </span>
      <span className="mt-2 block">{children}</span>
      {hint && !error && <span className="mt-1.5 block text-xs text-charcoal/70">{hint}</span>}
      {error && (
        <span role="alert" className="mt-1.5 block text-xs text-[#9b2c2c]">
          {error}
        </span>
      )}
    </label>
  );
}

export function FormSuccess({ onReset, children }: { onReset: () => void; children: ReactNode }) {
  return (
    <div role="status" className="border border-gold/50 bg-white/60 p-8 text-center">
      <p className="font-heading text-3xl text-forest">Thank you!</p>
      <div className="mt-3 text-sm leading-relaxed text-charcoal/75">{children}</div>
      <button onClick={onReset} className="btn btn-outline-forest mt-6">
        Send another enquiry
      </button>
    </div>
  );
}

export function openWhatsApp(url: string) {
  // Do not pass "noopener" here: window.open would then always return null, even on success,
  // and the fallback below would also navigate this tab away. Detach the opener manually instead.
  const w = window.open(url, "_blank");
  if (w) w.opener = null;
  // Popup blocked (e.g. some in-app browsers) — fall back to same-tab navigation.
  else window.location.href = url;
}

/**
 * For a link that needs a moment to prepare (the order id): the tab is opened right away, during the
 * click, so pop-up blockers allow it, and pointed at WhatsApp once the link is ready. If the link cannot
 * be prepared (the promise rejects) the empty tab is closed again and the error is passed on.
 */
export async function openWhatsAppWhenReady(getUrl: Promise<string>) {
  const w = window.open("", "_blank");
  if (w) w.opener = null;
  let url: string;
  try {
    url = await getUrl;
  } catch (e) {
    if (w && !w.closed) w.close();
    throw e;
  }
  if (w && !w.closed) w.location.href = url;
  else window.location.href = url;
  return url;
}
