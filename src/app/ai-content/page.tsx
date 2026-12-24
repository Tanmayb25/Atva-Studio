import type { Metadata } from "next";
import Link from "next/link";

/**
 * One shared page for both AiOptIn answers ("Yes, I like AI content" /
 * "No, I don't") — content swaps via `?stance=`, so the two audiences get
 * different framing without duplicating the layout/thumbnail boilerplate.
 * Unknown/missing `stance` values default to "yes".
 */
type Stance = "yes" | "no";

type StanceContent = {
  title: string;
  description: string;
  headline: string;
  body: string[];
};

// Placeholder copy — swap for the real text whenever it's ready.
const CONTENT: Record<Stance, StanceContent> = {
  yes: {
    title: "How to sustain originality in the age of AI? | atva",
    description:
      "A quick note on why leaning entirely on AI for your brand's content can quietly flatten what makes it yours.",
    headline: "How to sustain originality in the age of AI?",
    body: [
      "AI can write fast. It can't write yours.",
      "The moment a brand hands its voice over to a prompt, everything starts to sound like everything else — same rhythm, same phrases, same safe middle ground. Content stops being a reflection of the brand and starts being a reflection of the model.",
      "We use AI too — for research, for speed, for the boring parts. But the ideas, the tone, and the judgment calls that make a brand recognizable still come from people who understand that brand. That's the part AI can't do for you.",
    ],
  },
  no: {
    title: "Why using AI the right way still matters | atva",
    description:
      "A quick note on why skipping AI entirely costs more than it saves — and how to use it without losing your voice.",
    headline: "Ignoring AI isn't playing it safe.",
    body: [
      "The world isn't slowing down to wait for brands that opt out of AI entirely. Every day you skip it is a day competitors spend on research, drafts, and the busywork that used to eat your team's time.",
      "Used well, AI doesn't replace your brand's voice — it clears the way for it. The ideas, the tone, the calls that make you sound like you still come from people. AI just handles what shouldn't need a person in the first place.",
      "That's the line we draw for every client: AI where it buys you speed, people where it buys you judgment. Not all in, not all out — just used where it actually helps.",
    ],
  },
};

function resolveStance(value: string | string[] | undefined): Stance {
  return value === "no" ? "no" : "yes";
}

type PageProps = {
  searchParams: Promise<{ stance?: string | string[] }>;
};

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const { stance } = await searchParams;
  const { title, description } = CONTENT[resolveStance(stance)];
  return { title, description, alternates: { canonical: "/ai-content" } };
}

// Placeholder thumbnail — styled like a YouTube video card. Swap the video ID
// / href once the real video is ready, and this becomes a real link.
function VideoThumbnail({ caption }: { caption: string }) {
  return (
    <div className="mx-auto mt-12 w-full max-w-xl">
      <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-gradient-to-br from-[#242424] to-[#0a0a0a] shadow-lg shadow-black/40">
        {/* Play button */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex h-16 w-20 items-center justify-center rounded-xl bg-[#e24826]/90 shadow-lg">
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-7 w-7 translate-x-0.5 text-white"
              aria-hidden
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>
        {/* Duration chip, YouTube-style */}
        <span className="absolute bottom-2 right-2 rounded bg-black/80 px-1.5 py-0.5 text-xs font-medium text-white">
          --:--
        </span>
      </div>
      <p className="mt-3 text-left text-sm font-medium text-white/90 md:text-base">{caption}</p>
      <p className="text-left text-xs text-white/50">Video coming soon</p>
    </div>
  );
}

export default async function AiContentPage({ searchParams }: PageProps) {
  const { stance } = await searchParams;
  const { headline, body } = CONTENT[resolveStance(stance)];

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#000100] px-6 py-24 text-white">
      <div className="w-full max-w-xl text-center">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white"
        >
          <svg
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4"
            aria-hidden
          >
            <path
              d="M13 8H3M3 8L7 4M3 8L7 12"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Back to atva
        </Link>

        <h1 className="mt-8 text-2xl font-medium tracking-[-0.03em] leading-tight text-[#c6e641] md:text-4xl">
          {headline}
        </h1>

        <div className="mt-8 space-y-5 text-left text-base leading-relaxed text-white/80 md:text-lg">
          {body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <VideoThumbnail caption={headline} />
      </div>
    </main>
  );
}
