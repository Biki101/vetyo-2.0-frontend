import type { Metadata } from "next";
import { SiteNav } from "@/app/components/site-nav";
import { SiteFooter } from "@/app/components/site-footer";

export const metadata: Metadata = {
  title: "How Vetyo Works — Vetyo",
  description:
    "Vetyo makes it easier for people to connect, share information, and help reunite lost belongings with their rightful owners.",
};

export default function HowItWorksPage() {
  return (
    <>
      <SiteNav activeHref="/how-it-works" />

      <main className="flex-1 max-w-[1120px] w-full mx-auto px-6 py-8">
        <img
          src="/Vetyo_%20How%20Lost%20Things%20Find%20Home.png"
          alt="How Vetyo works — a step-by-step guide to bringing lost things home"
          className="w-full h-auto rounded-md border border-light-outline-variant bg-light-surface-container-lowest"
        />
      </main>

      <SiteFooter />
    </>
  );
}