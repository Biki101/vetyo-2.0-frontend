import Link from "next/link";
import { ArrowRightIcon, CheckIcon, TrendingUpIcon } from "./icons";
import {
  HOW_VETYO_WORKS,
  TRENDING_DISCUSSIONS,
  getPostBySlug,
} from "@/app/lib/dummy-data";

export function SiteSidebar() {
  return (
    <aside className="lg:col-span-4 flex flex-col gap-6">
      {/* Trending discussions */}
      <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUpIcon className="w-4 h-4 text-light-primary" />
          <h2 className="font-title text-title-md font-semibold text-light-on-surface">
            Trending discussions
          </h2>
        </div>
        <ul className="divide-y divide-light-surface-container">
          {TRENDING_DISCUSSIONS.map((item) => {
            const post = getPostBySlug(item.slug);
            return (
              <li key={item.slug} className="py-2 first:pt-0 last:pb-0">
                <Link href={`/posts/${item.slug}`} className="block group">
                  <p className="font-body text-body-md text-light-on-surface group-hover:text-light-primary transition-colors duration-150 ease-out mb-1">
                    {item.title}
                  </p>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                    {post ? post.commentsList.length : 0} comments ·{" "}
                    {item.category}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Reserved sidebar advertisement placeholder */}
      <aside
        aria-label="Advertisement"
        className="bg-light-surface-container-low border border-dashed border-light-outline-variant rounded-md p-6 flex flex-col items-center justify-center text-center min-h-[250px]"
      >
        <span className="font-label text-label-sm font-medium uppercase tracking-wider text-light-on-surface-variant mb-1">
          Advertisement
        </span>
        <p className="font-body text-body-sm text-light-on-surface-variant max-w-[220px]">
          Reserved desktop sidebar placement for future Google AdSense
          integration (300×250).
        </p>
      </aside>

      {/* How Vetyo works */}
      <section className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-6">
        <h2 className="font-title text-title-md font-semibold text-light-on-surface mb-2">
          How Vetyo works
        </h2>
        <ul className="flex flex-col gap-2 text-light-on-surface-variant font-body text-body-sm">
          {HOW_VETYO_WORKS.map((principle) => (
            <li key={principle} className="flex items-start gap-2">
              <CheckIcon className="w-4 h-4 text-light-primary shrink-0 mt-0.5" />
              <span>{principle}</span>
            </li>
          ))}
        </ul>
        <Link
          href="/about"
          className="inline-flex items-center gap-1 mt-4 font-label text-label-md font-medium text-light-primary hover:underline"
        >
          <span>Read about Vetyo</span>
          <ArrowRightIcon className="w-3.5 h-3.5" />
        </Link>
      </section>
    </aside>
  );
}