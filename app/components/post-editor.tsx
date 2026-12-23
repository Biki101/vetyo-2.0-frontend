"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { CheckIcon } from "./icons";
import { CATEGORIES } from "@/app/lib/dummy-data";

const POST_CATEGORIES = CATEGORIES.filter((category) => category !== "All");
const TITLE_MAX = 120;
const AUTHOR_MAX = 40;
const BODY_MAX = 4000;
const BODY_MIN = 20;

const tabClass = (isActive: boolean) =>
  isActive
    ? "px-4 py-1 rounded-sm bg-light-primary text-light-on-primary font-label text-label-md font-medium transition-colors duration-150 ease-out"
    : "px-4 py-1 rounded-sm text-light-on-surface-variant hover:text-light-on-surface font-label text-label-md font-medium transition-colors duration-150 ease-out";

const inputClass =
  "w-full px-4 py-2 bg-light-surface border border-light-outline-variant rounded font-body text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none";

export function PostEditor() {
  const [mode, setMode] = useState<"write" | "preview">("write");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<string>(POST_CATEGORIES[0]);
  const [author, setAuthor] = useState("");
  const [body, setBody] = useState("");
  const [published, setPublished] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Dummy prototype: there is no backend yet, so publishing just swaps in
    // the success state from the design.
    setPublished(true);
  }

  if (published) {
    return (
      <section className="bg-light-surface-container-lowest border border-light-primary rounded-md p-8 mb-8">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-full bg-light-secondary-container text-light-primary flex items-center justify-center shrink-0">
            <CheckIcon className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-title text-title-lg font-semibold text-light-on-surface mb-1">
              Your post is now public
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant mb-4">
              Anyone can now read your post and reply in the comments.
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {/* TODO: point "View published post" at the created post's
                  details page once a data layer exists. */}
              <Link
                href="/"
                className="px-4 py-2 bg-light-primary text-light-on-primary rounded font-label text-label-lg font-medium hover:bg-light-primary-container"
              >
                View published post
              </Link>
              <Link
                href="/"
                className="px-4 py-2 bg-light-surface border border-light-outline-variant rounded font-label text-label-lg font-medium text-light-on-surface hover:bg-light-surface-container-low"
              >
                Return to feed
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-8 flex flex-col gap-6"
    >
      {/* Mode switcher (Write / Preview) */}
      <div className="flex items-center justify-between border-b border-light-surface-container pb-4">
        <div
          className="inline-flex rounded border border-light-outline-variant bg-light-surface p-0.5"
          role="tablist"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === "write"}
            onClick={() => setMode("write")}
            className={tabClass(mode === "write")}
          >
            Write
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "preview"}
            onClick={() => setMode("preview")}
            className={tabClass(mode === "preview")}
          >
            Preview
          </button>
        </div>
        <span className="font-label text-label-sm font-medium text-light-on-surface-variant">
          Text-only · No media uploads
        </span>
      </div>

      {mode === "write" ? (
        <div className="flex flex-col gap-6">
          <label className="flex flex-col gap-1">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md font-medium text-light-on-surface">
                Post title <span className="text-light-error">*</span>
              </span>
              <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                {title.length} / {TITLE_MAX}
              </span>
            </div>
            <input
              type="text"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              maxLength={TITLE_MAX}
              required
              placeholder="Give your post a clear, descriptive title"
              className={`${inputClass} text-body-lg`}
            />
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md font-medium text-light-on-surface">
                Category <span className="text-light-error">*</span>
              </span>
              <select
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                required
                className={`${inputClass} text-body-md`}
              >
                {POST_CATEGORIES.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md font-medium text-light-on-surface">
                Guest display name (optional)
              </span>
              <input
                type="text"
                value={author}
                onChange={(event) => setAuthor(event.target.value)}
                maxLength={AUTHOR_MAX}
                placeholder="Leave blank for Anonymous"
                className={`${inputClass} text-body-md`}
              />
            </label>
          </div>

          <label className="flex flex-col gap-1">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md font-medium text-light-on-surface">
                Post content <span className="text-light-error">*</span>
              </span>
              <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                {body.length} / {BODY_MAX}
              </span>
            </div>
            <textarea
              rows={10}
              value={body}
              onChange={(event) => setBody(event.target.value)}
              maxLength={BODY_MAX}
              minLength={BODY_MIN}
              required
              placeholder="Write your thoughts clearly. Separate paragraphs with a blank line."
              className={`${inputClass} text-body-lg py-4 resize-y`}
            />
            <span className="font-body text-body-sm text-light-on-surface-variant">
              Minimum {BODY_MIN} characters required for the post body.
            </span>
          </label>
        </div>
      ) : (
        <div className="py-4">
          <div className="flex items-center gap-2 mb-2 text-light-on-surface-variant">
            <span className="px-2 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-md font-medium">
              {category}
            </span>
            <span className="font-body text-body-sm text-light-on-surface">
              {author.trim() ? `Guest · ${author.trim()}` : "Anonymous"}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono text-mono-sm">Just now</span>
          </div>
          <h2 className="font-headline text-headline-md font-semibold text-light-on-surface mb-4">
            {title.trim() || "Untitled post"}
          </h2>
          <p className="font-body text-body-lg text-light-on-surface whitespace-pre-line">
            {body.trim() || "Nothing written yet."}
          </p>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-light-surface-container">
        <span className="font-body text-body-sm text-light-on-surface-variant">
          Published immediately to the public feed.
        </span>
        <div className="flex items-center gap-2">
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-6 py-2 bg-light-primary text-light-on-primary rounded font-label text-label-lg font-medium hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-150 ease-out"
          >
            <span>Publish post</span>
          </button>
        </div>
      </div>
    </form>
  );
}