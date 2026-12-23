import SiteShell from "@/components/site/SiteShell";

/** SiteShell draws every page in this group from the URL, so the pages only supply metadata. */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteShell />
      {children}
    </>
  );
}
