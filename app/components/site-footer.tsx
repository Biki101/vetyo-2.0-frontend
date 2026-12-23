import Link from "next/link";

const FOOTER_LINKS = [
  { href: "/", label: "Home" },
  { href: "/explore", label: "Explore" },
  { href: "/categories", label: "Categories" },
  { href: "/about", label: "About" },
  { href: "/write", label: "Write a Post" },
  { href: "/moderation", label: "Moderation" },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-light-outline-variant bg-light-surface-container-low mt-12">
      <div className="max-w-[1120px] mx-auto px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="font-headline text-title-md font-semibold text-light-on-surface">
            Vetyo
          </span>
          <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
            Open, anonymous, text-first public discussions.
          </p>
        </div>
        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-6 font-label text-label-md font-medium text-light-on-surface-variant"
        >
          {FOOTER_LINKS.map(({ href, label }) => (
            <Link key={label} href={href} className="hover:text-light-on-surface">
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}