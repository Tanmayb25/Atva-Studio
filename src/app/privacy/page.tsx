import type { Metadata } from "next";

import CaseStudyHeader from "@/components/case-studies/CaseStudyHeader";
import Footer from "@/components/Footer";
import { CONTACT_EMAIL } from "@/data/booking";

export const metadata: Metadata = {
  metadataBase: new URL("https://atvastudio.com"),
  title: "Privacy Policy | ATVA Studio",
  description: "What ATVA Studio collects through this website, why, who else handles it, and your choices.",
  alternates: { canonical: "/privacy" },
};

const LINK_CLASS = "text-white underline underline-offset-4 hover:no-underline";

function Out({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
      {children}
    </a>
  );
}

const EMAIL = (
  <a href={`mailto:${CONTACT_EMAIL}`} className={LINK_CLASS}>
    {CONTACT_EMAIL}
  </a>
);

// Keep this in step with what the site does: BookForm, ContactLinks and MetaPixel.
const SECTIONS: { title: string; body: React.ReactNode }[] = [
  {
    title: "What you send us",
    body: (
      <>
        <p>
          When you request a call, we receive your name, email, what you need help with, your
          preferred day and time, and your time zone. If you choose to add them, we also receive
          your company or website, budget and message.
        </p>
        <p>
          If you contact us on WhatsApp or by email, we receive your number or address and whatever
          you write.
        </p>
        <p>We use these details to reply, plan the call and work with you.</p>
      </>
    ),
  },
  {
    title: "Cookies and the Meta Pixel",
    body: (
      <>
        <p>
          We use the Meta Pixel to see how well our Facebook and Instagram ads work, and to show our
          ads to people who may be interested in them. It uses cookies and similar technology.
        </p>
        <p>
          It tells Meta which pages you open, which links and buttons you use, and whether you send a
          call request. Meta also receives technical details such as your IP address
          and browser type, and may link this activity to your Meta account. We don&apos;t send Meta
          what you type into our form.
        </p>
        <p>
          Meta explains how it uses this information in its{" "}
          <Out href="https://www.facebook.com/privacy/policy">privacy policy</Out>.
        </p>
      </>
    ),
  },
  {
    title: "Your choices about ads",
    body: (
      <p>
        You can change how Meta uses activity from other websites in the ad settings of your Facebook
        or Instagram account. You can also block or delete cookies in your browser, or opt out of
        interest-based ads from many companies at{" "}
        <Out href="https://www.aboutads.info/choices">aboutads.info/choices</Out>. The site works
        the same either way.
      </p>
    ),
  },
  {
    title: "Who else handles your information",
    body: (
      <>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <Out href="https://web3forms.com/privacy">Web3Forms</Out> delivers our call request form to
            our inbox and stores a copy.
          </li>
          <li>
            <Out href="https://vercel.com/legal/privacy-policy">Vercel</Out> hosts this website and
            handles technical details such as IP addresses to do so.
          </li>
          <li>Meta provides the Meta Pixel and WhatsApp.</li>
        </ul>
        <p>These companies may handle information in countries other than yours.</p>
      </>
    ),
  },
  {
    title: "How long we keep it",
    body: (
      <p>
        We keep what you send us for as long as we need it to reply and work with you, or to meet
        legal duties. You can ask us to delete it sooner.
      </p>
    ),
  },
  {
    title: "Your information, your call",
    body: (
      <p>
        You can ask to see, correct or delete the information we hold about you, or tell us to stop
        contacting you. Email {EMAIL}.
      </p>
    ),
  },
  {
    title: "Changes",
    body: <p>If we change how we handle information, we&apos;ll update this page and the date at the top.</p>,
  },
];

export default function PrivacyPage() {
  return (
    <>
      <CaseStudyHeader closeHref="/" />
      <main className="px-5 py-14 text-white md:px-10 md:py-24">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-4xl leading-tight font-medium tracking-[-0.04em] md:text-6xl">Privacy policy</h1>
          <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-white/80">
            ATVA Studio is a marketing agency based in Pune, India. This page explains what we collect
            through this website, and why. Questions? Email {EMAIL}.
          </p>
          <p className="mt-3 text-[13px] text-white/65">Last updated 23 December 2026</p>

          <div className="mt-14 border-t border-white/15">
            {SECTIONS.map(({ title, body }) => (
              <section key={title} className="grid gap-4 border-b border-white/15 py-8 md:grid-cols-[1fr_2fr] md:gap-10 md:py-10">
                <h2 className="text-2xl font-medium tracking-[-0.03em]">{title}</h2>
                <div className="max-w-[65ch] space-y-4 leading-relaxed text-white/80">{body}</div>
              </section>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
