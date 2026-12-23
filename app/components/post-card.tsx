import Link from "next/link";
import { ArrowRightIcon, MessageSquareIcon } from "./icons";
import type { Post } from "@/app/lib/dummy-data";

/** Shared post card used by the homepage feed and category views. */
export function PostCard({ post }: { post: Post }) {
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