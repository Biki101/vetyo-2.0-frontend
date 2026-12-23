import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteNav } from "@/app/components/site-nav";
import { SiteFooter } from "@/app/components/site-footer";
import { Discussion } from "@/app/components/discussion";
import { ShareLinkButton } from "@/app/components/share-link-button";
import { ArrowLeftIcon, MessageSquareIcon } from "@/app/components/icons";
import { POSTS, getCategoryByName, getPostBySlug } from "@/app/lib/dummy-data";

export function generateStaticParams() {
  return POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) {
    return { title: "Post not found — Vetyo" };
  }
  return {
    title: `${post.title} — Vetyo`,
    description: post.excerpt,
  };
}

export default async function PostDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const categorySlug = getCategoryByName(post.category)?.slug;

  return (
    <>
      <SiteNav />

      <main className="flex-1 max-w-[720px] w-full mx-auto px-6 py-8">
        {/* Back navigation */}
        <div className="mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1 font-label text-label-md font-medium text-light-on-surface-variant hover:text-light-primary transition-colors duration-150 ease-out"
          >
            <ArrowLeftIcon className="w-4 h-4" />
            <span>Back to public feed</span>
          </Link>
        </div>

        {/* Full post article */}
        <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-8 mb-8">
          <header className="mb-6 pb-6 border-b border-light-surface-container">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div className="flex flex-wrap items-center gap-2 text-light-on-surface-variant">
                <Link
                  href={
                    categorySlug
                      ? `/categories/${categorySlug}`
                      : "/categories"
                  }
                  className="inline-flex items-center px-2 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-md font-medium hover:opacity-90"
                >
                  {post.category}
                </Link>
                <span className="font-body text-body-sm text-light-on-surface">
                  {post.author}
                </span>
                <span aria-hidden="true">·</span>
                <time className="font-mono text-mono-sm tabular-nums">
                  {post.publishedAtLong}
                </time>
              </div>
              <ShareLinkButton />
            </div>

            <h1 className="font-headline text-headline-lg font-semibold text-light-on-surface text-balance">
              {post.title}
            </h1>
          </header>

          <div className="flex flex-col gap-4 font-body text-body-lg text-light-on-surface text-pretty max-w-prose">
            {post.body.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <footer className="mt-8 pt-4 border-t border-light-surface-container flex items-center justify-between text-light-on-surface-variant">
            <span className="inline-flex items-center gap-1 font-label text-label-md font-medium tabular-nums">
              <MessageSquareIcon className="w-4 h-4" />
              <span>{post.commentsList.length} comments</span>
            </span>
            <span className="font-body text-body-sm">
              Public post · Text-only archive
            </span>
          </footer>
        </article>

        {/* Reserved in-content advertisement placeholder */}
        <aside
          aria-label="Advertisement"
          className="bg-light-surface-container-low border border-dashed border-light-outline-variant rounded-md p-4 mb-8 flex flex-col items-center justify-center text-center min-h-[96px]"
        >
          <span className="font-label text-label-sm font-medium uppercase tracking-wider text-light-on-surface-variant mb-1">
            Sponsored · Advertisement
          </span>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Reserved Google AdSense placement between article and discussion
          </p>
        </aside>

        {/* key={post.slug} resets client state (sort, draft comment) when
            navigating between different posts */}
        <Discussion key={post.slug} initialComments={post.commentsList} />
      </main>

      <SiteFooter />
    </>
  );
}