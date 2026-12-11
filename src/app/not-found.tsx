import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: true },
};

const LINKS = [
  { href: "/properties", label: "Browse Dubai properties" },
  { href: "/about", label: "About Raasta Realty" },
  { href: "/contact", label: "Talk to a property consultant" },
  { href: "/career", label: "Careers" },
];

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-white px-6 py-24">
      <div className="max-w-xl text-center">
        <p className="text-sm font-semibold text-emerald-600 mb-2">404</p>
        <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">
          This page has moved
        </h1>
        <p className="text-slate-600 mb-8">
          The page you were looking for doesn&apos;t exist anymore. These links
          will take you somewhere useful:
        </p>
        <ul className="grid gap-3 sm:grid-cols-2 text-left">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="block rounded-xl border border-slate-200 px-4 py-3 font-medium text-slate-800 hover:border-emerald-500 hover:text-emerald-600 transition-colors"
              >
                {l.label} →
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="/"
          className="inline-block mt-8 rounded-full bg-slate-900 px-6 py-3 text-white font-semibold hover:bg-slate-700 transition-colors"
        >
          Back to homepage
        </Link>
      </div>
    </main>
  );
}
