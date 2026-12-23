"use client";

import { useMemo, useState, type FormEvent } from "react";
import { formatRelativeTime } from "@/app/lib/relative-time";
import type { Comment } from "@/app/lib/dummy-data";

type SortOrder = "newest" | "oldest";

const MAX_COMMENT_LENGTH = 1000;

export function Discussion({ initialComments }: { initialComments: Comment[] }) {
  const [sortOrder, setSortOrder] = useState<SortOrder>("newest");
  const [comments, setComments] = useState<Comment[]>(initialComments);
  const [author, setAuthor] = useState("");
  const [body, setBody] = useState("");

  const sortedComments = useMemo(() => {
    return [...comments].sort((a, b) =>
      sortOrder === "newest" ? a.minutesAgo - b.minutesAgo : b.minutesAgo - a.minutesAgo,
    );
  }, [comments, sortOrder]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedBody = body.trim();
    if (!trimmedBody) return;

    setComments((previous) => [
      {
        id:
          typeof crypto !== "undefined" && "randomUUID" in crypto
            ? crypto.randomUUID()
            : `local-${Date.now()}`,
        author: author.trim() || "Anonymous",
        minutesAgo: 0,
        body: trimmedBody,
      },
      ...previous,
    ]);
    setAuthor("");
    setBody("");
  }

  const sortButtonClass = (order: SortOrder) =>
    sortOrder === order
      ? "px-2 py-1 rounded-sm bg-light-primary text-light-on-primary font-label text-label-md font-medium transition-colors duration-150 ease-out"
      : "px-2 py-1 rounded-sm text-light-on-surface-variant hover:text-light-on-surface font-label text-label-md font-medium transition-colors duration-150 ease-out";

  return (
    <section aria-label="Discussion">
      <div className="flex items-center justify-between gap-4 mb-6">
        <h2 className="font-headline text-headline-md font-semibold text-light-on-surface">
          Discussion{" "}
          <span className="text-light-on-surface-variant font-mono text-mono-sm tabular-nums">
            ({comments.length})
          </span>
        </h2>
        <div
          className="inline-flex rounded border border-light-outline-variant bg-light-surface-container-lowest p-0.5"
          role="group"
          aria-label="Sort comments"
        >
          <button
            type="button"
            onClick={() => setSortOrder("newest")}
            className={sortButtonClass("newest")}
          >
            Newest
          </button>
          <button
            type="button"
            onClick={() => setSortOrder("oldest")}
            className={sortButtonClass("oldest")}
          >
            Oldest
          </button>
        </div>
      </div>

      {/* Comment submission form */}
      <form
        onSubmit={handleSubmit}
        className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 mb-8 flex flex-col gap-4"
      >
        <div className="flex items-center justify-between">
          <h3 className="font-title text-title-md font-semibold text-light-on-surface">
            Add a comment
          </h3>
          <span className="font-body text-body-sm text-light-on-surface-variant">
            No account needed
          </span>
        </div>

        <label className="flex flex-col gap-1">
          <span className="font-label text-label-md font-medium text-light-on-surface">
            Guest display name (optional)
          </span>
          <input
            type="text"
            value={author}
            onChange={(event) => setAuthor(event.target.value)}
            placeholder="Leave blank to comment as Anonymous"
            className="w-full px-4 py-2 bg-light-surface border border-light-outline-variant rounded font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
          />
        </label>

        <label className="flex flex-col gap-1">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-md font-medium text-light-on-surface">
              Your comment
            </span>
            <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
              {body.length} / {MAX_COMMENT_LENGTH}
            </span>
          </div>
          <textarea
            rows={4}
            maxLength={MAX_COMMENT_LENGTH}
            required
            value={body}
            onChange={(event) => setBody(event.target.value)}
            placeholder="Share a thoughtful reply..."
            className="w-full px-4 py-2 bg-light-surface border border-light-outline-variant rounded font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none resize-y"
          />
        </label>

        <div className="flex items-center justify-end">
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-6 py-2 bg-light-primary text-light-on-primary rounded font-label text-label-lg font-medium hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-150 ease-out"
          >
            <span>Post comment</span>
          </button>
        </div>
      </form>

      {/* Comment list */}
      <div className="flex flex-col gap-4">
        {sortedComments.map((comment) => (
          <article
            key={comment.id}
            className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6"
          >
            <header className="flex items-center justify-between gap-2 mb-2">
              <span className="font-title text-title-md font-semibold text-light-on-surface">
                {comment.author}
              </span>
              <time className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                {formatRelativeTime(comment.minutesAgo)}
              </time>
            </header>
            <p className="font-body text-body-md text-light-on-surface text-pretty whitespace-pre-line">
              {comment.body}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}