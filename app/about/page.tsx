import type { Metadata } from "next";
import Link from "next/link";
import { SiteNav } from "@/app/components/site-nav";
import { SiteFooter } from "@/app/components/site-footer";
import { CheckIcon, PenLineIcon } from "@/app/components/icons";

export const metadata: Metadata = {
  title: "About Vetyo — Helping Lost Things Find Their Way Home",
  description:
    "Vetyo is a platform created with one simple purpose: to help people find their lost valuable belongings and reconnect them with the people who own them.",
};

const HELP_ITEMS = [
  {
    lead: "Report Lost Items:",
    text: "Share details about belongings you've lost so others can help you find them.",
  },
  {
    lead: "Report Found Items:",
    text: "Help someone recover their belongings by sharing information about something you've found.",
  },
  {
    lead: "Discover Listings:",
    text: "Browse lost and found reports to identify items that may belong to you.",
  },
  {
    lead: "Reconnect:",
    text: "Help bring people and their valuable belongings back together.",
  },
];

const VALUES = [
  {
    lead: "Community:",
    text: "We believe people can make a difference by helping one another.",
  },
  {
    lead: "Trust:",
    text: "We encourage responsible and honest communication.",
  },
  {
    lead: "Simplicity:",
    text: "Finding and reporting lost belongings should be easy.",
  },
  {
    lead: "Care:",
    text: "Every lost item matters to someone.",
  },
];

function CheckListCard({
  title,
  items,
}: {
  title: string;
  items: { lead: string; text: string }[];
}) {
  return (
    <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-8">
      <h2 className="font-title text-title-lg font-semibold text-light-on-surface mb-4">
        {title}
      </h2>
      <ul className="flex flex-col gap-2 font-body text-body-md text-light-on-surface-variant">
        {items.map((item) => (
          <li key={item.lead} className="flex items-start gap-2">
            <CheckIcon className="w-4 h-4 text-light-primary shrink-0 mt-1" />
            <span>
              <strong className="font-semibold text-light-on-surface">
                {item.lead}
              </strong>{" "}
              {item.text}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function AboutPage() {
  return (
    <>
      <SiteNav activeHref="/about" />

      <main className="flex-1 max-w-[720px] w-full mx-auto px-6 py-8">
        <header className="mb-8 pb-6 border-b border-light-outline-variant">
          <h1 className="font-headline text-display-lg font-bold text-light-on-surface mb-2 text-balance">
            About Vetyo
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            Lost something valuable? Let's help you find it.
          </p>
          <div className="flex flex-col gap-4 mt-4 max-w-prose font-body text-body-lg text-light-on-surface-variant text-pretty">
            <p>
              Vetyo is a platform created with one simple purpose:{" "}
              <strong className="font-semibold text-light-on-surface">
                to help people find their lost valuable belongings and reconnect
                them with the people who own them.
              </strong>
            </p>
            <p>
              Losing something important can be stressful and frustrating.
              Whether it's a phone, wallet, document, bag, piece of jewellery,
              or something personally meaningful, finding it again can make a
              world of difference.
            </p>
            <p>That's where Vetyo comes in.</p>
            <p>
              We provide a place where people can share information about lost
              and found belongings, discover relevant listings, and help bring
              lost items back to their rightful owners.
            </p>
          </div>
        </header>

        <article className="flex flex-col gap-8">
          <section>
            <h2 className="font-headline text-headline-md font-semibold text-light-on-surface mb-2">
              Our Mission
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
              Our mission is to make finding lost belongings easier by
              connecting people through a simple, accessible, and
              community-driven platform.
            </p>
          </section>

          <CheckListCard title="How Vetyo Helps" items={HELP_ITEMS} />

          <section>
            <h2 className="font-headline text-headline-md font-semibold text-light-on-surface mb-2">
              Our Vision
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
              We envision a world where losing something doesn't mean losing it
              forever. We want to build a trusted community where people look
              out for one another and where every lost item has a better chance
              of finding its way home.
            </p>
          </section>

          <CheckListCard title="Our Values" items={VALUES} />

          <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-light-outline-variant">
            <div>
              <h2 className="font-title text-title-md font-semibold text-light-on-surface">
                Be Part of the Community
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Found something that doesn't belong to you? Help it find its
                owner.
                <br />
                Lost something important? Let the community help you find it.
                <br />
                A small act of kindness can make someone's day.
              </p>
            </div>
            <Link
              href="/write"
              className="inline-flex items-center justify-center gap-2 px-6 py-2 bg-light-primary text-light-on-primary rounded font-label text-label-lg font-medium hover:bg-light-primary-container transition-colors duration-150 ease-out"
            >
              <PenLineIcon className="w-4 h-4" />
              <span>Write something</span>
            </Link>
          </section>

          <p className="font-title text-title-lg font-semibold text-light-on-surface">
            Vetyo – Helping Lost Things Find Their Way Home.
          </p>
        </article>
      </main>

      <SiteFooter />
    </>
  );
}