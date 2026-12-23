import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteNav } from "@/app/components/site-nav";
import { SiteFooter } from "@/app/components/site-footer";
import { PostCard } from "@/app/components/post-card";
import { PenLineIcon } from "@/app/components/icons";
import {
  CATEGORY_LIST,
  POSTS,
  getCategoryBySlug,
} from "@/app/lib/dummy-data";

export function generateStaticParams() {
  return CATEGORY_LIST.map((category) => ({ category: category.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const found = getCategoryBySlug(category);
  if (!found) {
    return { title: "Category not found — Vetyo" };
  }
  return {
    title: `${found.name} — Categories — Vetyo`,
    description: found.description,
  };
}

export default async function CategoryViewPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const categoryPosts = POSTS.filter(
    (post) => post.category === category.name,
  );
  const postCount = categoryPosts.length;

  return (
    <>
      <SiteNav activeHref="/categories" />

      <main className="flex-1 max-w-[1120px] w-full mx-auto px-6 py-8">
        {/* Category switcher pills */}
        <nav
          aria-label="Category switcher"
          className="flex flex-wrap items-center gap-2 mb-6"
        >
          {CATEGORY_LIST.map((item) => {
            const isActive = item.slug === category.slug;
            return (
              <Link
                key={item.slug}
                href={`/categories/${item.slug}`}
                className={
                  isActive
                    ? "px-4 py-1 rounded-full bg-light-primary text-light-on-primary font-label text-label-md font-medium"
                    : "px-4 py-1 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant hover:border-light-outline font-label text-label-md font-medium transition-colors duration-150 ease-out"
                }
              >
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Category banner */}
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-8 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h1 className="font-headline text-headline-lg font-semibold text-light-on-surface">
                {category.name}
              </h1>
              <span className="px-2 py-1 rounded-full bg-light-surface-container text-light-on-surface-variant font-mono text-mono-sm tabular-nums">
                {postCount} {postCount === 1 ? "post" : "posts"}
              </span>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-xl">
              {category.description}
            </p>
          </div>
          <Link
            href="/write"
            className="shrink-0 inline-flex items-center gap-2 px-4 py-2 bg-light-primary text-light-on-primary rounded font-label text-label-lg font-medium hover:bg-light-primary-container transition-colors duration-150 ease-out"
          >
            <PenLineIcon className="w-4 h-4" />
            <span>Write in {category.name}</span>
          </Link>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Post column */}
          <div className="lg:col-span-8 flex flex-col gap-4">
            {postCount === 0 ? (
              <div className="bg-light-surface-container-lowest border border-dashed border-light-outline-variant rounded-md p-6 text-center">
                <p className="font-body text-body-md text-light-on-surface-variant">
                  No posts in this category yet. Be the first to write one.
                </p>
              </div>
            ) : (
              categoryPosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))
            )}
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4 flex flex-col gap-6">
            <aside
              aria-label="Advertisement"
              className="bg-light-surface-container-low border border-dashed border-light-outline-variant rounded-md p-6 flex flex-col items-center justify-center text-center min-h-[250px]"
            >
              <span className="font-label text-label-sm font-medium uppercase tracking-wider text-light-on-surface-variant mb-1">
                Advertisement
              </span>
              <p className="font-body text-body-sm text-light-on-surface-variant max-w-[220px]">
                Reserved desktop sidebar placement for Google AdSense
                (300×250).
              </p>
            </aside>
          </aside>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}