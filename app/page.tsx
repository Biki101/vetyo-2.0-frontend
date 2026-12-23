import Link from "next/link";
import { SiteNav } from "./components/site-nav";
import { SiteFooter } from "./components/site-footer";
import { SiteSidebar } from "./components/site-sidebar";
import { PostFeed } from "./components/post-feed";
import { PenLineIcon } from "./components/icons";

export default function Home() {
  return (
    <>
      <SiteNav />

      <main className="flex-1 max-w-[1120px] w-full mx-auto px-6 py-8">
        {/* Welcoming editorial intro */}
        <section className="mb-8 pb-8 border-b border-light-outline-variant flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h1 className="font-headline text-display-lg font-bold text-light-on-surface mb-2 text-balance">
              Open thoughts, no accounts required.
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Vetyo is a calm, text-only public space. Read freely, share an
              idea as a guest, and join thoughtful conversations without
              profiles or sign-ups.
            </p>
          </div>
          <div className="shrink-0">
            <Link
              href="/write"
              className="inline-flex items-center justify-center gap-2 px-6 py-2 bg-light-primary text-light-on-primary rounded font-label text-label-lg font-medium hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-150 ease-out"
            >
              <PenLineIcon className="w-4 h-4" />
              <span>Write something</span>
            </Link>
          </div>
        </section>

        {/* Two-column content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8">
            <PostFeed />
          </div>
          <SiteSidebar />
        </div>
      </main>

      <SiteFooter />
    </>
  );
}