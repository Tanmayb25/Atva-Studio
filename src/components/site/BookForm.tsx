"use client";

import { useEffect, useRef, useState } from "react";

import { CtaButton, CtaLink } from "@/components/site/Cta";
import { WEB3FORMS_ACCESS_KEY } from "@/constants/app";
import { BUDGETS } from "@/data/booking";
import { trackMeta } from "@/lib/metaPixel";

const LABEL_CLASS = "block text-[13px] text-white/70";
const FIELD_CLASS =
  "mt-1 w-full rounded-none border-b border-white/25 bg-transparent py-2.5 text-lg text-white placeholder-white/35 transition-colors focus:border-white focus:outline-none";

const EMPTY = { name: "", email: "", company: "", budget: "", message: "" };
type Details = typeof EMPTY;

/** One short form. `onProgress` gets 0 to 1 as answers come in. */
export default function BookForm({ onProgress }: { onProgress: (progress: number) => void }) {
  const [details, setDetails] = useState<Details>(EMPTY);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);

  const progress =
    status === "sent"
      ? 1
      : (details.name.trim() ? 0.25 : 0) +
        (details.email.includes("@") ? 0.25 : 0) +
        (details.message.trim() ? 0.25 : 0);

  useEffect(() => onProgress(progress), [progress, onProgress]);

  useEffect(() => {
    // On phones the send button sits below the top of the card, so bring the thank you into view
    if (status !== "sent") return;
    doneRef.current?.focus({ preventScroll: true });
    doneRef.current?.scrollIntoView({ block: "center" });
  }, [status]);

  const field = (name: keyof Details) => ({
    name,
    value: details[name],
    onChange: (event: { target: { value: string } }) =>
      setDetails((now) => ({ ...now, [name]: event.target.value })),
  });

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (status === "sending") return;
    setError(null);
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "content-type": "application/json", accept: "application/json" },
        body: JSON.stringify({
          ...details,
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New message from ${details.name}`,
          from_name: "Atva Studio Website",
        }),
      });
      const data = (await res.json().catch(() => null)) as { success?: boolean } | null;
      if (!res.ok || !data?.success) throw new Error("rejected");
      setStatus("sent");
      trackMeta("Lead", { content_name: "Call request" });
    } catch {
      setError("That didn't send. Please try again, or use WhatsApp or email instead.");
      setStatus("idle");
    }
  };

  return (
    <div className="border border-white/15 bg-[#0c0d0c] p-5 sm:p-8">
      {status === "sent" ? (
        <div role="status" className="flex min-h-[26rem] flex-col justify-center">
          <h2
            ref={doneRef}
            tabIndex={-1}
            className="text-4xl font-medium tracking-[-0.04em] outline-none md:text-5xl"
          >
            Message sent.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-white/75">
            Thanks, {details.name.trim().split(" ")[0]}. We&apos;ll reply to {details.email} within 24 hours to
            set up your free call.
          </p>
          <CtaLink href="/clients" label="See our work" variant="ghost" className="mt-8 self-start" />
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <h2 className="text-2xl font-medium tracking-[-0.03em] md:text-3xl">Tell us about your business</h2>
          <div className="mt-6 grid gap-x-6 gap-y-5 sm:grid-cols-2">
            <label className={LABEL_CLASS}>
              Name
              <input {...field("name")} required autoComplete="name" className={FIELD_CLASS} />
            </label>
            <label className={LABEL_CLASS}>
              Email
              <input {...field("email")} type="email" required autoComplete="email" className={FIELD_CLASS} />
            </label>
            <label className={LABEL_CLASS}>
              Company or website (optional)
              <input {...field("company")} autoComplete="organization" className={FIELD_CLASS} />
            </label>
            <label className={LABEL_CLASS}>
              Budget (optional)
              <select {...field("budget")} className={`${FIELD_CLASS} h-[3.05rem] *:bg-[#101110]`}>
                <option value="">Not sure yet</option>
                {BUDGETS.map((budget) => (
                  <option key={budget}>{budget}</option>
                ))}
              </select>
            </label>
            <label className={`${LABEL_CLASS} sm:col-span-2`}>
              Message
              <textarea
                {...field("message")}
                required
                rows={3}
                placeholder="What do you need help with?"
                className={`${FIELD_CLASS} resize-none`}
              />
            </label>
          </div>

          {error && (
            <p role="alert" className="mt-5 text-[#ff6a45]">
              {error}
            </p>
          )}

          <CtaButton
            type="submit"
            label={status === "sending" ? "Sending..." : "Send message"}
            disabled={status === "sending"}
            className="mt-7"
          />
          <p className="mt-4 text-[13px] text-white/65">We reply within 24 hours.</p>
        </form>
      )}
    </div>
  );
}
