import Link from "next/link";
import { Target, Globe2, RefreshCw, Building2, ArrowRight } from "lucide-react";
import PageHeader from "@/components/common/PageHeader";
import { BUSINESSES } from "@/data/businesses";
import { CATEGORIES } from "@/data/categories";

export const metadata = {
  title: "About · Kompass",
  description: "Kompass is a digital public diplomacy project showcasing Korean businesses in Melbourne on a map.",
};

export default function AboutPage() {
  const stats = [
    { label: "Listed businesses", value: `${BUSINESSES.length}+` },
    { label: "Categories", value: `${CATEGORIES.length}` },
    { label: "Updates", value: "Quarterly" },
  ];

  return (
    <div className="flex flex-col">
      <PageHeader title="About the project" />

      {/* Hero */}
      <section className="px-4 pb-6 pt-6">
        <h2 className="text-2xl font-black leading-snug text-ink">
          Making Melbourne&apos;s Korean
          <br />
          <span className="text-brand">businesses easier to find.</span>
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Kompass is a static, map-based website showcasing Korean businesses in
          Melbourne. No login required — anyone can browse. Rather than a simple
          search, it takes a curated view of &quot;places worth visiting.&quot;
        </p>

        <div className="mt-5 grid grid-cols-3 gap-2">
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded-2xl bg-surface py-4 text-center shadow-sm ring-1 ring-line"
            >
              <p className="text-xl font-black text-brand">{s.value}</p>
              <p className="mt-0.5 text-[11px] text-muted">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Purpose cards */}
      <section className="flex flex-col gap-3 px-4 pb-6">
        <InfoCard
          icon={<Target size={20} />}
          title="Project purpose"
          body="Showcasing Korean businesses in one place to help Melbourne's Korean business community thrive. Aligned with this year's theme of 'Youth,' the project puts a spotlight on youth-run businesses."
        />
        <InfoCard
          icon={<Globe2 size={20} />}
          title="Digital public diplomacy"
          body="Part of the Consulate's digital public diplomacy initiative, sharing the making-of process and stories from Korean businesses to spread Korean culture."
        />
        <InfoCard
          icon={<RefreshCw size={20} />}
          title="Operations & updates"
          body="Business information is managed as static data (businesses.json), allowing additions, edits, and closures each quarter without code changes. Maintained continuously for 2+ years."
        />
        <InfoCard
          icon={<Building2 size={20} />}
          title="Organized with"
          body="A partnership with the Consulate-General of the Republic of Korea in Melbourne and Melbourne's Korean business community."
        />
      </section>

      <section className="px-4 pb-10">
        <Link
          href="/suggest"
          className="flex items-center justify-between rounded-2xl bg-brand p-4 text-white shadow-lg shadow-brand/25"
        >
          <span>
            <span className="block text-sm font-bold">Add your business</span>
            <span className="block text-xs text-white/80">Let us know about a new business</span>
          </span>
          <ArrowRight size={18} />
        </Link>
      </section>

      <p className="px-4 pb-10 text-center text-[11px] leading-relaxed text-muted">
        Some business data is sourced from OpenStreetMap.
        <br />
        © OpenStreetMap contributors · <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer" className="underline">ODbL</a>
      </p>
    </div>
  );
}

function InfoCard({
  icon,
  title,
  body,
}: {
  icon: React.ReactNode;
  title: string;
  body: string;
}) {
  return (
    <div className="rounded-2xl bg-surface p-4 shadow-sm ring-1 ring-line">
      <div className="flex items-center gap-2.5">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-soft text-brand">
          {icon}
        </span>
        <h3 className="text-sm font-bold text-ink">{title}</h3>
      </div>
      <p className="mt-2.5 text-sm leading-relaxed text-muted">{body}</p>
    </div>
  );
}
