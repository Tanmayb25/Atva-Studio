"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import ConfettiBurst from "@/components/ConfettiBurst";
import TelephonePopArt from "@/components/TelephonePopArt";
import { WEB3FORMS_ACCESS_KEY } from "@/constants/app";

const FIELD_CLASS =
  "w-full px-4 py-3 rounded-xl bg-[#18242e] border border-[#dfd3be]/15 text-white placeholder-white/40 focus:outline-none focus:border-[#e24826] transition-colors";
const LABEL_CLASS = "block text-sm text-[#dfd3be]/80 mb-2";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    budget: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);
  // Bumping this fires a fresh confetti burst — see ConfettiBurst.tsx.
  const [confettiTrigger, setConfettiTrigger] = useState(0);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setSubmitError(null);
    setSubmitSuccess(null);
    setIsSubmitting(true);

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New contact form submission from ${formData.name}`,
          from_name: "Atva Studio Website",
          name: formData.name,
          email: formData.email,
          company: formData.company,
          budget: formData.budget,
          message: formData.message,
        }),
      });

      const data = (await res.json().catch(() => null)) as
        | { success?: boolean; message?: string }
        | null;

      if (!res.ok || !data?.success) {
        throw new Error(data?.message || "Failed to send message");
      }

      setSubmitSuccess("Thanks for reaching out — we'll be in touch within 24 hours.");
      setConfettiTrigger((t) => t + 1);
      setFormData({ name: "", email: "", company: "", budget: "", message: "" });
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="px-6 py-24 md:py-32">
      <div className="mx-auto w-full max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="grid overflow-hidden rounded-[2rem] border border-[#dfd3be]/10 bg-[#1d2b37] shadow-2xl shadow-black/40 md:rounded-[2.5rem] lg:grid-cols-2"
        >
          {/* Left — copy + form */}
          <div className="px-6 py-12 sm:px-10 sm:py-14 md:px-12 md:py-16">
            <p className="mb-4 text-xs font-semibold tracking-[0.25em] text-[#c7f003] uppercase">
              Get In Touch
            </p>
            <h2 className="text-3xl leading-tight font-bold tracking-tight text-white md:text-5xl">
              It's
              <br />
              <span className="text-[#e24826]">Toll Free!</span>
            </h2>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-[#dfd3be]/80 md:text-base">
              Ready to grow your business? Let&apos;s talk. Fill out the form below
              and we&apos;ll get back to you within 24 hours.
            </p>

            <div className="mt-10">
              <AnimatePresence mode="wait">
                {submitSuccess ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.35 }}
                    className="relative overflow-hidden rounded-2xl border-4 border-[#0d1319] bg-[#0d1319] p-8"
                  >
                    {/* scanlines */}
                    <div
                      className="pointer-events-none absolute inset-0 opacity-20"
                      style={{
                        backgroundImage:
                          "repeating-linear-gradient(to bottom, rgba(199,240,3,0.5) 0px, rgba(199,240,3,0.5) 1px, transparent 1px, transparent 3px)",
                      }}
                      aria-hidden
                    />
                    <div className="relative font-mono text-[#c7f003]">
                      <p className="flex items-center gap-2 text-xs tracking-[0.3em] uppercase opacity-70">
                        <span className="h-2 w-2 animate-pulse rounded-full bg-[#c7f003]" />
                        Transmission received
                      </p>
                      <p
                        className="mt-4 text-2xl font-bold tracking-wide md:text-3xl"
                        style={{ animation: "lcd-flicker 1.6s ease-in-out infinite" }}
                      >
                        MESSAGE SENT_
                      </p>
                      <p className="mt-4 text-sm text-[#c7f003]/80">{submitSuccess}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSubmitSuccess(null)}
                      className="relative mt-8 rounded-full border border-[#c7f003]/40 px-5 py-2 font-mono text-xs tracking-[0.2em] text-[#c7f003] uppercase transition-colors hover:bg-[#c7f003]/10"
                    >
                      Send another message →
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    onSubmit={handleSubmit}
                    className="space-y-5"
                  >
                    {submitError && (
                      <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
                        {submitError}
                      </div>
                    )}

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label className={LABEL_CLASS}>Name *</label>
                        <input
                          suppressHydrationWarning
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className={FIELD_CLASS}
                          placeholder="John Doe"
                        />
                      </div>
                      <div>
                        <label className={LABEL_CLASS}>Email *</label>
                        <input
                          suppressHydrationWarning
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className={FIELD_CLASS}
                          placeholder="john@company.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label className={LABEL_CLASS}>Company</label>
                        <input
                          suppressHydrationWarning
                          type="text"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          className={FIELD_CLASS}
                          placeholder="Your Company"
                        />
                      </div>
                      <div>
                        <label className={LABEL_CLASS}>Budget (optional)</label>
                        <select
                          suppressHydrationWarning
                          name="budget"
                          value={formData.budget}
                          onChange={handleChange}
                          className={FIELD_CLASS}
                        >
                          <option value="">Select a range</option>
                          <option value="under-5k">Under $500</option>
                          <option value="5k-15k">$500 - $1,000</option>
                          <option value="15k-50k">$1,000 - $5,000</option>
                          <option value="50k+">$5,000+</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className={LABEL_CLASS}>Message *</label>
                      <textarea
                        suppressHydrationWarning
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={4}
                        className={`${FIELD_CLASS} resize-none`}
                        placeholder="Tell us about your project and goals..."
                      />
                    </div>

                    <motion.button
                      suppressHydrationWarning
                      type="submit"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      disabled={isSubmitting}
                      className="w-full rounded-full bg-gradient-to-r from-[#e2582f] via-[#e24826] to-[#c73a1c] py-4 font-semibold text-white shadow-lg shadow-[#e24826]/25 transition-all duration-300 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {isSubmitting ? "Sending..." : "Send Message"}
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right — 90s pop-art telephone */}
          <TelephonePopArt />
        </motion.div>
      </div>

      <ConfettiBurst trigger={confettiTrigger} durationMs={5000} />
    </section>
  );
}
