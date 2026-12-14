import { Metadata } from "next";
import StartDownload from "./StartDownload";

export const metadata: Metadata = {
  title: "Your free Module 1 sample | From Player to Creator",
  robots: { index: false, follow: true },
  alternates: { canonical: "/from-player-to-creator" },
};

const PDF = "/from-player-to-creator/From-Player-to-Creator-Module-1-Sample.pdf";
const AMAZON = "https://www.amazon.co.uk/dp/B0HTTHK8G3";

/** A page of its own so each sample download shows up as a page view in analytics. */
export default function SamplePage() {
  return (
    <main className="bg-paper px-4 py-20 sm:px-6">
      <StartDownload href={PDF} />
      <div className="mx-auto max-w-xl text-center">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#c77d00]">From Player to Creator</p>
        <h1 className="mt-3 text-3xl font-bold text-ink">Your free sample is downloading</h1>
        <p className="mt-4 text-ink/75">
          If it doesn&apos;t start, <a href={PDF} download className="font-semibold text-ink underline">download Module 1 here</a> (PDF, 20 pages).
          Print it at 100% on A4 paper.
        </p>
        <div className="mt-10 rounded-2xl border border-ink/10 bg-white p-7 shadow-sm">
          <p className="text-lg font-semibold text-ink">Liked it? The full 110-page workbook is £9.99.</p>
          <a
            href={AMAZON}
            rel="noopener"
            className="mt-5 inline-block rounded-full bg-[#f5a524] px-7 py-3.5 font-bold text-[#0e1b33] shadow-md transition hover:bg-[#ffb73d]"
          >
            Buy on Amazon · £9.99
          </a>
        </div>
        <p className="mt-8">
          <a href="/from-player-to-creator" className="text-sm text-ink/60 underline">Back to the book</a>
        </p>
      </div>
    </main>
  );
}
