import React from "react";
import Image from "next/image";
import { Metadata } from "next";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.cardroots.com").replace(/\/$/, "");
const AMAZON = "https://www.amazon.co.uk/dp/B0HTTHK8G3";
const PRICE = "£9.99";
const TITLE = "From Player to Creator: Video Game Design Workbook for Kids & Teens";
const DESCRIPTION =
  "A 110-page, screen-free game design workbook for ages 8 to 14. Core loops, characters, levels, game economies and quests, then a one-page game design doc. £9.99 on Amazon UK. Free Module 1 sample.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/from-player-to-creator" },
  openGraph: {
    type: "website",
    url: `${siteUrl}/from-player-to-creator`,
    title: TITLE,
    description: DESCRIPTION,
    siteName: "CardRoots",
    images: [{ url: `${siteUrl}/from-player-to-creator/og.jpg`, width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

const MODULES: [string, string][] = [
  ["Core Loop", "Why games are fun, and how to build a loop that keeps players playing."],
  ["Heroes, Villains and Stats", "Characters with real strengths, weaknesses, and numbers that mean something."],
  ["Level Architecture", "How levels guide a player, step by step, from start to boss."],
  ["Game Economies", "Coins, shops and rewards, and why a potion is worth 50 coins."],
  ["Quests and Lore", "Stories, quests, and a world worth exploring."],
  ["Playtest and your Game Design Doc", "Test it, fix it, and finish with a one-page design doc for your own game."],
];

const FAQ: [string, string][] = [
  ["Is it a paperback?", "Yes. An A4 paperback, 110 pages, with a black-and-white interior and a colour cover."],
  ["What age is it for?", "Ages 8 to 14. It works best for 9 to 13."],
  ["Does my child need to know how to code?", "No. This is game design, not coding. There's no app or account to set up."],
  ["Where do I buy it?", `On Amazon UK for ${PRICE}, delivered by Amazon. Use the button on this page.`],
  ["Is it a good gift?", "Yes. It fits a stocking, a birthday or a half-term project. It's a workbook, so it's meant to be written in."],
  ["Can I see inside before I buy?", "Yes. The free sample is the whole of Module 1, exactly as printed, plus the contents pages."],
];

const PAGES: [string, string][] = [
  ["/from-player-to-creator/core-loop.jpg", "Lesson page: the core loop, the thing a player does again and again"],
  ["/from-player-to-creator/island-hop.jpg", "Try it page: Island Hop, a paper game played with one dice"],
  ["/from-player-to-creator/level-blueprint.jpg", "Blueprint page: map one level of your game on an isometric grid"],
];

const bookJsonLd = {
  "@context": "https://schema.org",
  "@type": "Book",
  name: "From Player to Creator: The Ultimate Video Game Design Workbook for Kids & Teens",
  author: { "@type": "Person", name: "Allen Dunn" },
  bookFormat: "https://schema.org/Paperback",
  numberOfPages: 110,
  inLanguage: "en-GB",
  image: `${siteUrl}/from-player-to-creator/cover.jpg`,
  url: `${siteUrl}/from-player-to-creator`,
  offers: { "@type": "Offer", price: "9.99", priceCurrency: "GBP", url: AMAZON, availability: "https://schema.org/InStock" },
};

function AmazonButton({ className = "" }: { className?: string }) {
  return (
    <a
      href={AMAZON}
      rel="noopener"
      className={`inline-block rounded-full bg-[#f5a524] px-7 py-3.5 text-base font-bold text-[#0e1b33] shadow-md transition hover:bg-[#ffb73d] ${className}`}
    >
      Buy on Amazon · {PRICE}
    </a>
  );
}

export default function PlayerToCreatorPage() {
  return (
    <main className="bg-paper">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(bookJsonLd) }} />

      {/* Hero */}
      <section className="bg-[#0e1b33] px-4 py-16 text-white sm:px-6">
        <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-[1.15fr_0.85fr]">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-[#5fd3e6]">Screen-free STEM workbook · Ages 8–14</p>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight sm:text-5xl">
              From Player <span className="text-[#f5a524]">to Creator</span>
            </h1>
            <p className="mt-3 text-lg font-semibold text-white/90">The Ultimate Video Game Design Workbook for Kids &amp; Teens</p>
            <p className="mt-6 text-2xl font-bold">Your child plays games. Now they can design one.</p>
            <p className="mt-3 text-white/75">110 pages. Screen-free. Ages 8–14. Just a pencil and dice.</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <AmazonButton />
              <a href="#sample" className="rounded-full border border-white/40 px-6 py-3.5 font-semibold text-white transition hover:border-white">
                Free Module 1 sample
              </a>
            </div>
            <p className="mt-4 text-sm text-white/60">A4 paperback by Allen Dunn. Sold and delivered by Amazon UK.</p>
          </div>
          <div className="mx-auto w-full max-w-xs">
            <Image
              src="/from-player-to-creator/cover.jpg"
              alt="Cover of From Player to Creator: The Ultimate Video Game Design Workbook for Kids & Teens, by Allen Dunn"
              width={1001}
              height={1415}
              priority
              className="h-auto w-full rounded-md shadow-2xl"
            />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* What's inside */}
        <section className="py-16">
          <h2 className="font-display text-3xl italic text-ink sm:text-4xl">What&apos;s inside</h2>
          <p className="mt-3 max-w-2xl text-ink/70">Six modules, 40-plus lessons and 22 blueprint pages to draw on. The example game all the way through is Sky Post, with Pip and the Gust Gremlin.</p>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2">
            {MODULES.map(([name, text], i) => (
              <li key={name} className="rounded-2xl border border-ink/10 bg-white p-5 shadow-sm">
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#c77d00]">Module {i + 1}</p>
                <h3 className="mt-1 text-lg font-bold text-ink">{name}</h3>
                <p className="mt-1 text-ink/70">{text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-ink/70">Plus quizzes with answers, a glossary, and a certificate at the end.</p>
        </section>

        {/* Inside pages */}
        <section className="pb-16">
          <h2 className="font-display text-3xl italic text-ink sm:text-4xl">A look inside</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {PAGES.map(([src, alt]) => (
              <figure key={src} className="rounded-xl border border-ink/10 bg-white p-2 shadow-md">
                <Image src={src} alt={alt} width={900} height={1274} className="h-auto w-full rounded-lg" />
                <figcaption className="px-1 pb-1 pt-2 text-sm text-ink/60">{alt.split(":")[0]}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* Who it's for */}
        <section className="grid gap-8 pb-16 md:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl italic text-ink sm:text-4xl">Who it&apos;s for</h2>
            <p className="mt-4 text-ink/75">Kids aged 8 to 14 who love video games and want to make one.</p>
            <p className="mt-3 text-ink/75">Parents, grandparents, teachers and home educators who want screen-free STEM that doesn&apos;t feel like homework.</p>
            <p className="mt-3 text-ink/75">No coding needed. No app, no account, no screen.</p>
          </div>

          {/* Free sample */}
          <div id="sample" className="scroll-mt-24 rounded-2xl border-2 border-[#f5a524] bg-white p-7 shadow-lg">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#c77d00]">Free sample</p>
            <h2 className="mt-2 text-2xl font-bold text-ink">Try Module 1 free</h2>
            <p className="mt-3 text-ink/75">
              The whole of Module 1, exactly as printed, plus the contents pages. 20 pages, PDF, about 1 MB. No email needed.
            </p>
            <a
              href="/from-player-to-creator/sample"
              className="mt-6 inline-block rounded-full bg-[#0e1b33] px-6 py-3 font-semibold text-white transition hover:bg-[#1b2d50]"
            >
              Download the free sample
            </a>
          </div>
        </section>

        {/* FAQ */}
        <section className="pb-16">
          <h2 className="font-display text-3xl italic text-ink sm:text-4xl">Questions</h2>
          <div className="mt-6 divide-y divide-ink/10 border-y border-ink/10">
            {FAQ.map(([q, a]) => (
              <details key={q} className="group py-4">
                <summary className="cursor-pointer list-none font-semibold text-ink marker:hidden">
                  <span className="mr-2 text-[#c77d00] group-open:hidden">+</span>
                  <span className="mr-2 hidden text-[#c77d00] group-open:inline">−</span>
                  {q}
                </summary>
                <p className="mt-2 pl-5 text-ink/75">{a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Closing */}
        <section className="pb-20 text-center">
          <p className="text-2xl font-bold text-ink">Got a gamer who wants to make games, not just play them?</p>
          <div className="mt-6">
            <AmazonButton />
          </div>
          <p className="mt-4 text-sm text-ink/55">
            From Player to Creator, by Allen Dunn. Paperback, {PRICE}, sold via Amazon UK. Questions:{" "}
            <a href="mailto:info@cardroots.com" className="underline">info@cardroots.com</a>
          </p>
        </section>
      </div>
    </main>
  );
}
