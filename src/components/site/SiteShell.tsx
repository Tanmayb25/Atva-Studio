"use client";

import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import BookView from "@/components/site/BookView";
import ClientsView from "@/components/site/ClientsView";
import Curtain from "@/components/site/Curtain";
import HomeStage from "@/components/site/HomeStage";
import NewsletterView from "@/components/site/NewsletterView";
import ServicesView from "@/components/site/ServicesView";
import TopBar from "@/components/site/TopBar";
import { CONTENT_DELAY } from "@/components/site/motion";

/** Old one-page anchors, so links already shared keep working. */
const LEGACY_ANCHORS: Record<string, string> = {
  "#contact": "/book",
  "#pricing": "/book",
  "#faq": "/book",
  "#services": "/services",
  "#about": "/services",
  "#work": "/clients",
  "#clients": "/clients",
};

/**
 * Holds the showreel in place while /services, /clients, /book and /newsletter open over it. It
 * lives in the layout, so moving between those pages animates instead of reloading.
 */
export default function SiteShell() {
  const router = useRouter();
  const pathname = usePathname();
  const [, section = "", detail] = pathname.split("/");
  // True until the visitor moves to another page
  const [landing, setLanding] = useState(pathname);
  if (landing && landing !== pathname) setLanding("");
  const isHome = section === "";

  useEffect(() => {
    const target = LEGACY_ANCHORS[window.location.hash];
    if (target) router.replace(target);
  }, [router]);

  useEffect(() => {
    if (isHome) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") router.push(detail ? `/${section}` : "/");
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [router, isHome, section, detail]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="site-shell fixed inset-0 overflow-hidden bg-background text-white">
        <TopBar section={section} detail={detail} />
        <HomeStage active={isHome} />

        <AnimatePresence initial={false}>
          {!isHome && (
            <motion.div
              key="view"
              className="absolute inset-0 z-20"
              initial="closed"
              animate="open"
              exit="closed"
            >
              <Curtain />

              <motion.div
                className="absolute inset-0"
                variants={{
                  closed: { opacity: 0, transition: { duration: 0.25 } },
                  open: { opacity: 1, transition: { duration: 0.4, delay: CONTENT_DELAY } },
                }}
              >
                <AnimatePresence mode="wait">
                  <motion.main
                    key={section}
                    className="absolute inset-0"
                    exit={{ opacity: 0, transition: { duration: 0.25 } }}
                  >
                    {section === "services" && <ServicesView openSlug={detail} />}
                    {section === "clients" && <ClientsView />}
                    {section === "newsletter" && <NewsletterView />}
                    {section === "book" && <BookView instant={landing !== ""} />}
                  </motion.main>
                </AnimatePresence>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
