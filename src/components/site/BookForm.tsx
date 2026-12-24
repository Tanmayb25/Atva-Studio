"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

import { CtaButton, CtaLink } from "@/components/site/Cta";
import { EASE_OUT } from "@/components/site/motion";
import { WEB3FORMS_ACCESS_KEY } from "@/constants/app";
import { BUDGETS, DAYS_OFF, NEEDS, TIMES } from "@/data/booking";
import { trackMeta, trackMetaClick } from "@/lib/metaPixel";
import { cn } from "@/lib/utils";

const LABEL_CLASS = "block text-[13px] text-white/70";
const FIELD_CLASS =
  "mt-1 w-full rounded-none border-b border-white/25 bg-transparent py-2.5 text-lg text-white placeholder-white/35 transition-colors focus:border-white focus:outline-none";
const FLEXIBLE = "I'm flexible";
const DAYS_SHOWN = 5;
/** The first working day is left out, so every slot is still ahead once we have confirmed it. */
const NOTICE_DAYS = 1;
const STEPS = ["What do you need help with?", "When should we talk?", "Where do we reach you?"];

const EMPTY = { name: "", email: "", company: "", budget: "", message: "" };
type Details = typeof EMPTY;

type Answers = { needs: string[]; day: string; time: string; details: Details };
const NO_ANSWERS: Answers = { needs: [], day: "", time: "", details: EMPTY };
/** Kept in memory only, so leaving the page and coming back doesn't clear the form. */
let saved = NO_ANSWERS;

/** Each step is its own history entry, so the browser's Back button moves between steps. */
function historyStep(state: unknown) {
  return (state as { bookStep?: number } | null)?.bookStep ?? 0;
}

function isDayOff(day: Date) {
  const monthDay = `${day.getMonth() + 1}-${day.getDate()}`;
  return (
    day.getDay() === 0 ||
    day.getDay() === 6 ||
    DAYS_OFF.includes(monthDay) ||
    DAYS_OFF.includes(`${day.getFullYear()}-${monthDay}`)
  );
}

/** The next few working days we can offer, after the notice we need to confirm. */
function nextCallDays() {
  const days: { weekday: string; date: string }[] = [];
  const day = new Date();
  let notice = NOTICE_DAYS;
  while (days.length < DAYS_SHOWN) {
    day.setDate(day.getDate() + 1);
    if (isDayOff(day)) continue;
    if (notice > 0) {
      notice--;
      continue;
    }
    days.push({
      weekday: day.toLocaleDateString("en-GB", { weekday: "short" }),
      date: day.toLocaleDateString("en-GB", { day: "numeric", month: "short" }),
    });
  }
  return days;
}

/** For example "India Standard Time". */
function timeZoneName() {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZoneName: "long" }).formatToParts();
  return parts.find((part) => part.type === "timeZoneName")?.value ?? "local time";
}

function Choice({
  selected,
  className,
  children,
  onClick,
}: {
  selected: boolean;
  className?: string;
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={cn(
        "min-h-12 border px-4 py-2.5 text-left font-medium tracking-[-0.01em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
        selected
          ? "border-[#dfd3be] bg-[#dfd3be] text-[#000100]"
          : "border-white/25 text-white hover:border-white/70",
        className,
      )}
    >
      {children}
    </button>
  );
}

/** Three short steps. `onProgress` gets 0 to 1 as answers come in. */
export default function BookForm({ onProgress }: { onProgress: (progress: number) => void }) {
  // Only shown from step two on, so the server never renders a date or time zone
  const [days] = useState(nextCallDays);
  const [timeZone] = useState(timeZoneName);
  const [needs, setNeeds] = useState(saved.needs);
  const [day, setDay] = useState(() =>
    saved.day === FLEXIBLE || days.some(({ weekday, date }) => saved.day === `${weekday} ${date}`)
      ? saved.day
      : "",
  );
  const [time, setTime] = useState(saved.time);
  const [details, setDetails] = useState(saved.details);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  const flexible = day === FLEXIBLE;
  const hasSlot = flexible || (!!day && !!time);
  /** The last step the answers so far allow. */
  const furthest = !needs.length ? 0 : hasSlot ? 2 : 1;
  // With nothing saved (always so on the server) this is step one
  const [step, setStep] = useState(() => (furthest ? Math.min(historyStep(window.history.state), furthest) : 0));
  const slot = flexible ? "at a time that suits us both" : `${day}, ${time.toLowerCase()}`;
  const progress =
    status === "sent"
      ? 1
      : (needs.length ? 0.22 : 0) +
        (hasSlot ? 0.28 : day ? 0.14 : 0) +
        (details.name.trim() ? 0.15 : 0) +
        (details.email.includes("@") ? 0.15 : 0);

  useEffect(() => onProgress(progress), [progress, onProgress]);

  useEffect(() => {
    if (status !== "sent") saved = { needs, day, time, details };
  }, [status, needs, day, time, details]);

  // After a reload the answers are gone, so the entry has to match the step on screen
  const firstStep = useRef(step);
  useEffect(() => {
    if (historyStep(window.history.state) === firstStep.current) return;
    window.history.replaceState({ ...window.history.state, bookStep: firstStep.current }, "");
  }, []);

  useEffect(() => {
    const onPopState = (event: PopStateEvent) => {
      if (window.location.pathname !== "/book") return;
      moved.current = true;
      setError(null);
      setStep(Math.min(historyStep(event.state), furthest));
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [furthest]);

  const goNext = () => {
    const next = step + 1;
    moved.current = true;
    setError(null);
    setStep(next);
    window.history.pushState({ ...window.history.state, bookStep: next }, "");
    trackMetaClick(`BookingStep${next + 1}`);
  };
  const toggleNeed = (need: string) =>
    setNeeds((now) => (now.includes(need) ? now.filter((n) => n !== need) : [...now, need]));
  const field = (name: keyof Details) => ({
    name,
    value: details[name],
    onChange: (event: { target: { value: string } }) =>
      setDetails((now) => ({ ...now, [name]: event.target.value })),
  });

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (step < 2 || status === "sending") return;
    setError(null);
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "content-type": "application/json", accept: "application/json" },
        body: JSON.stringify({
          ...details,
          needs: needs.join(", "),
          preferred_day: day,
          preferred_time: flexible ? "Any" : time,
          time_zone: timeZone,
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New call request from ${details.name}`,
          from_name: "Atva Studio Website",
        }),
      });
      const data = (await res.json().catch(() => null)) as { success?: boolean; message?: string } | null;
      if (!res.ok || !data?.success) throw new Error(data?.message || "That didn't send. Please try again.");
      moved.current = true;
      setStatus("sent");
      saved = NO_ANSWERS;
      // Drop the steps from history, so Back leaves the page instead of reopening the form
      const steps = window.location.pathname === "/book" ? historyStep(window.history.state) : 0;
      if (steps) window.history.go(-steps);
      trackMeta("Lead", { content_name: "Call request" });
    } catch (err) {
      setError(
        err instanceof TypeError
          ? "We couldn't connect. Check your internet and try again."
          : err instanceof Error
            ? err.message
            : "Something went wrong. Please try again.",
      );
      setStatus("idle");
    }
  };

  const view = status === "sent" ? "sent" : `step-${step}`;

  return (
    <div ref={cardRef} className="min-h-[35rem] scroll-mt-20 border border-white/15 bg-[#0c0d0c] p-5 sm:min-h-[35rem] sm:p-8">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={view}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -24, transition: { duration: 0.18 } }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
          onAnimationStart={() => {
            // Move keyboard and screen reader users along with the step
            if (!moved.current) return;
            headingRef.current?.focus({ preventScroll: true });
            // On phones the last step's button can leave the new step's first field above the screen
            const card = cardRef.current;
            if (card && card.getBoundingClientRect().top < 60) card.scrollIntoView({ block: "start" });
          }}
        >
          {status === "sent" ? (
            <div role="status" className="flex min-h-[32rem] flex-col justify-center sm:min-h-[31rem]">
              <h2
                ref={headingRef}
                tabIndex={-1}
                className="text-4xl font-medium tracking-[-0.04em] outline-none md:text-5xl"
              >
                Good move, {details.name.trim().split(" ")[0]}.
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-white/75">
                Your free call: {slot}. We&apos;ll confirm by email at {details.email} within 24 hours.
              </p>
              <CtaLink href="/clients" label="See our work" variant="ghost" className="mt-8 self-start" />
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="flex items-center gap-3 text-[13px] text-white/65">
                <span>Step {step + 1} of 3</span>
                <span aria-hidden className="flex flex-1 gap-1.5">
                  {STEPS.map((title, i) => (
                    <span key={title} className={cn("h-0.5 flex-1", i <= step ? "bg-white" : "bg-white/20")} />
                  ))}
                </span>
              </div>
              <h2
                ref={headingRef}
                tabIndex={-1}
                className="mt-6 text-2xl font-medium tracking-[-0.03em] outline-none md:text-3xl"
              >
                {STEPS[step]}
              </h2>

              {step === 0 && (
                <>
                  <p className="mt-2 text-white/70">Pick as many as you like.</p>
                  <div className="mt-6 grid grid-cols-2 gap-2">
                    {NEEDS.map((need) => (
                      <Choice
                        key={need}
                        selected={needs.includes(need)}
                        onClick={() => toggleNeed(need)}
                        className="last:col-span-2"
                      >
                        {need}
                      </Choice>
                    ))}
                  </div>
                </>
              )}

              {step === 1 && (
                <>
                  <p className="mt-2 text-white/70">
                    Pick what suits you, in {timeZone}.
                  </p>
                  <div role="group" aria-label="Day" className="mt-6 grid grid-cols-3 gap-2">
                    {days.map(({ weekday, date }) => (
                      <Choice
                        key={date}
                        selected={day === `${weekday} ${date}`}
                        onClick={() => setDay(`${weekday} ${date}`)}
                      >
                        <span className="block text-[13px] opacity-70">{weekday}</span>
                        {date}
                      </Choice>
                    ))}
                    <Choice selected={flexible} onClick={() => setDay(FLEXIBLE)}>
                      {FLEXIBLE}
                    </Choice>
                  </div>
                  <div
                    role="group"
                    aria-label="Time of day"
                    className={cn("mt-4 grid grid-cols-3 gap-2 transition-opacity", flexible && "invisible opacity-0")}
                  >
                    {TIMES.map((option) => (
                      <Choice
                        key={option}
                        selected={time === option}
                        onClick={() => setTime(option)}
                        className="px-2 text-center sm:px-4"
                      >
                        {option}
                      </Choice>
                    ))}
                  </div>
                </>
              )}

              {step === 2 && (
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
                    Anything we should know? (optional)
                    <textarea {...field("message")} rows={1} className={`${FIELD_CLASS} resize-none`} />
                  </label>
                </div>
              )}

              {error && (
                <p role="alert" className="mt-5 text-[#ff6a45]">
                  {error}
                </p>
              )}

              <div className="mt-8 flex items-center gap-5">
                {step < 2 ? (
                  <CtaButton
                    key="next"
                    type="button"
                    label={step === 0 ? "Choose a time" : "Last step"}
                    disabled={step === 0 ? !needs.length : !hasSlot}
                    onClick={goNext}
                  />
                ) : (
                  <CtaButton
                    key="send"
                    type="submit"
                    label={status === "sending" ? "Sending..." : "Request my free call"}
                    disabled={status === "sending"}
                  />
                )}
                {step > 0 && (
                  <button
                    type="button"
                    onClick={() => window.history.back()}
                    className="min-h-11 px-1 text-white/70 underline-offset-4 hover:text-white hover:underline"
                  >
                    Back
                  </button>
                )}
              </div>
              {step === 2 && (
                <p className="mt-4 text-[13px] text-white/65">
                  About 30 minutes, {slot}. We confirm by email within 24 hours.
                </p>
              )}
            </form>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
