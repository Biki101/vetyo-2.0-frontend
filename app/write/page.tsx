import type { Metadata } from "next";
import { SiteNav } from "@/app/components/site-nav";
import { SiteFooter } from "@/app/components/site-footer";
import { PostEditor } from "@/app/components/post-editor";

export const metadata: Metadata = {
  title: "Write a Post — Vetyo",
  description:
    "Share a thought, question, or essay. Posts are text-only, published publicly without an account.",
};

export default function WritePostPage() {
  return (
    <>
      <SiteNav activeHref={null} action="cancel" />

      <main className="flex-1 max-w-[720px] w-full mx-auto px-6 py-8">
        <header className="mb-8">
          <h1 className="font-headline text-headline-lg font-semibold text-light-on-surface mb-1">
            Write a public post
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Share a thought, question, or essay. Posts are text-only, published
            publicly without an account, and subject to community moderation.
          </p>
        </header>

        <PostEditor />
      </main>

      <SiteFooter />
    </>
  );
}