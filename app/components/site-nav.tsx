import Link from "next/link";
import { PenLineIcon, XIcon } from "./icons";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/categories", label: "Categories" },
  { href: "/about", label: "About" },
  { href: "/how-it-works", label: "How it works" },
] as const;

type SiteNavProps = {
  /** Route to highlight in the nav; pass null for no active item. */
  activeHref?: string | null;
  /** Right-side action: the default "Write a Post" button, or "Cancel" (used on /write). */
  action?: "write" | "cancel";
};

export function SiteNav({
  activeHref = "/",
  action = "write",
}: SiteNavProps = {}) {
  return (
    <header className="sticky top-0 z-30 bg-light-surface-container-lowest border-b border-light-outline-variant">
      <div className="max-w-[1120px] mx-auto px-6 h-16 flex items-center justify-between gap-6">
        <div className="flex items-center gap-8">
          <Link
            href="/"
            className="flex items-center gap-2 text-light-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded"
          >
            <span className="w-8 h-8 rounded bg-light-primary text-light-on-primary flex items-center justify-center font-headline text-title-md font-semibold">
              V
            </span>
            <span className="font-headline text-title-lg font-semibold tracking-tight">
              Vetyo
            </span>
          </Link>
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6"
          >
            {NAV_LINKS.map(({ href, label }) => {
              const isActive = activeHref !== null && href === activeHref;
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={isActive ? "page" : undefined}
                  className={
                    isActive
                      ? "font-label text-label-lg font-medium text-light-primary border-b-2 border-light-primary py-5"
                      : "font-label text-label-lg font-medium text-light-on-surface-variant hover:text-light-on-surface py-5 transition-colors duration-150 ease-out"
                  }
                >
                  {label}
                </Link>
              );
            })}
          </nav>
        </div>
        <div className="flex items-center gap-2">
          {action === "cancel" ? (
            <Link
              href="/"
              className="inline-flex items-center gap-1 px-4 py-2 text-light-on-surface-variant hover:text-light-on-surface font-label text-label-lg font-medium transition-colors duration-150 ease-out"
            >
              <XIcon className="w-4 h-4" />
              <span>Cancel</span>
            </Link>
          ) : (
            <Link
              href="/write"
              className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-light-primary text-light-on-primary rounded font-label text-label-lg font-medium hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-150 ease-out"
            >
              <PenLineIcon className="w-4 h-4" />
              <span>Write a Post</span>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}