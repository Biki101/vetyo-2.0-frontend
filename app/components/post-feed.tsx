"use client";

import { Fragment, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  MessageSquareIcon,
  SearchIcon,
} from "./icons";
import {
  CATEGORIES,
  POSTS,
  TOTAL_PUBLIC_POSTS,
  type Post,
} from "@/app/lib/dummy-data";

const AD_SLOT_INDEX = 2;

function PostCard({ post }: { post: Post }) {
  return (
    <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 hover:border-light-outline transition-colors duration-150 ease-out">
      <header className="flex flex-wrap items-center justify-between gap-2 mb-2">
        <div className="flex flex-wrap items-center gap-2 text-light-on-surface-variant">
          <span className="inline-flex items-center px-2 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-md font-medium">
            {post.category}
          </span>
          <span className="font-body text-body-sm text-light-on-surface">
            {post.author}
          </span>
          <span aria-hidden="true">·</span>
          <time className="font-mono text-mono-sm tabular-nums">
            {post.publishedAt}
          </time>
        </div>
      </header>
      <div className="mb-4">
        <h2 className="font-title text-title-lg font-semibold text-light-on-surface mb-1 text-balance">
          <Link
            href={`/posts/${post.slug}`}
            className="hover:text-light-primary transition-colors duration-150 ease-out"
          >
            {post.title}
          </Link>
        </h2>
        <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
          {post.excerpt}
        </p>
      </div>
      <footer className="flex items-center justify-between pt-2 border-t border-light-surface-container">
        <span className="inline-flex items-center gap-1 text-light-on-surface-variant font-label text-label-md font-medium tabular-nums">
          <MessageSquareIcon className="w-4 h-4" />
          <span>{post.commentsList.length} comments</span>
        </span>
        <Link
          href={`/posts/${post.slug}`}
          className="inline-flex items-center gap-1 font-label text-label-lg font-medium text-light-primary hover:underline"
        >
          <span>Read more</span>
          <ArrowRightIcon className="w-4 h-4" />
        </Link>
      </footer>
    </article>
  );
}

function InFeedAdSlot() {
  return (
    <aside
      aria-label="Advertisement"
      className="bg-light-surface-container-low border border-dashed border-light-outline-variant rounded-md p-4 flex flex-col items-center justify-center text-center min-h-[104px]"
    >
      <span className="font-label text-label-sm font-medium uppercase tracking-wider text-light-on-surface-variant mb-1">
        Sponsored · Advertisement
      </span>
      <p className="font-body text-body-sm text-light-on-surface-variant">
        Reserved Google AdSense in-feed unit (Responsive)
      </p>
    </aside>
  );
}

export function PostFeed() {
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [query, setQuery] = useState("");

  const visiblePosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return POSTS.filter((post) => {
      const matchesCategory =
        activeFilter === "all" || post.category === activeFilter;
      const matchesQuery =
        q.length === 0 ||
        `${post.title} ${post.excerpt} ${post.author} ${post.category}`
          .toLowerCase()
          .includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [activeFilter, query]);

  return (
    <>
      {/* Search & category filters */}
      <section
        className="mb-6 flex flex-col gap-4"
        aria-label="Search and filter posts"
      >
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <label className="flex-1 max-w-md">
            <span className="sr-only font-label text-label-md font-medium">
              Search discussions
            </span>
            <div className="relative flex items-center">
              <span
                aria-hidden="true"
                className="absolute left-3 text-light-on-surface-variant pointer-events-none"
              >
                <SearchIcon className="w-4 h-4" />
              </span>
              <input
                id="feed-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search public posts by title or keyword..."
                className="w-full pl-10 pr-4 py-2 bg-light-surface-container-lowest border border-light-outline-variant rounded font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none transition-colors duration-150 ease-out"
              />
            </div>
          </label>
          <div className="flex items-center gap-2 text-light-on-surface-variant">
            <span className="font-label text-label-md font-medium">
              Showing latest 1–{POSTS.length} of {TOTAL_PUBLIC_POSTS} public
              posts
            </span>
          </div>
        </div>

        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Category filters"
        >
          {CATEGORIES.map((category) => {
            const value = category === "All" ? "all" : category;
            const isSelected = activeFilter === value;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveFilter(value)}
                className={
                  isSelected
                    ? "px-4 py-1 rounded-full bg-light-primary text-light-on-primary font-label text-label-md font-medium transition-colors duration-150 ease-out"
                    : "px-4 py-1 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant hover:border-light-outline font-label text-label-md font-medium transition-colors duration-150 ease-out"
                }
              >
                {category}
              </button>
            );
          })}
        </div>
      </section>

      {/* Feed column */}
      <div className="flex flex-col gap-4">
        {visiblePosts.length === 0 ? (
          <div className="bg-light-surface-container-lowest border border-dashed border-light-outline-variant rounded-md p-6 text-center">
            <p className="font-body text-body-md text-light-on-surface-variant">
              No posts match your search yet. Try a different keyword or
              category.
            </p>
          </div>
        ) : (
          visiblePosts.map((post, index) => (
            <Fragment key={post.id}>
              <PostCard post={post} />
              {index === AD_SLOT_INDEX - 1 &&
              visiblePosts.length > AD_SLOT_INDEX ? (
                <InFeedAdSlot />
              ) : null}
            </Fragment>
          ))
        )}

        {/* Pagination (dummy) */}
        <nav
          aria-label="Pagination"
          className="pt-4 flex items-center justify-between"
        >
          <button
            type="button"
            disabled
            className="inline-flex items-center gap-1 px-4 py-2 bg-light-surface-container-lowest border border-light-outline-variant rounded font-label text-label-lg font-medium text-light-on-surface-variant opacity-50 cursor-not-allowed"
          >
            <ChevronLeftIcon className="w-4 h-4" />
            <span>Previous</span>
          </button>
          <div className="flex items-center gap-1">
            <button
              type="button"
              aria-current="page"
              className="w-9 h-9 rounded bg-light-primary text-light-on-primary font-mono text-mono-sm tabular-nums"
            >
              1
            </button>
            <button
              type="button"
              className="w-9 h-9 rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low font-mono text-mono-sm tabular-nums"
            >
              2
            </button>
            <button
              type="button"
              className="w-9 h-9 rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low font-mono text-mono-sm tabular-nums"
            >
              3
            </button>
          </div>
          <button
            type="button"
            className="inline-flex items-center gap-1 px-4 py-2 bg-light-surface-container-lowest border border-light-outline-variant rounded font-label text-label-lg font-medium text-light-on-surface hover:bg-light-surface-container-low transition-colors duration-150 ease-out"
          >
            <span>Next</span>
            <ChevronRightIcon className="w-4 h-4" />
          </button>
        </nav>
      </div>
    </>
  );
}