import Link from "next/link";
import { Search, Map, ArrowRight, Sparkles, Send } from "lucide-react";
import Logo from "@/components/common/Logo";
import CategoryNav from "@/components/common/CategoryNav";
import HomeMapSection from "@/components/home/HomeMapSection";
import BusinessCard from "@/components/common/BusinessCard";
import { BUSINESSES } from "@/data/businesses";
import { COLLECTIONS } from "@/data/collections";
import { placeholderGradient } from "@/lib/utils";

export default function HomePage() {
  const featured = BUSINESSES.filter((b) => b.featured).slice(0, 6);
  const todaysPicks = BUSINESSES.filter((b) => b.hot || b.featured).slice(0, 8);

  return (
    <div className="flex flex-col">
      {/* Top bar */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-line bg-paper/90 px-4 py-3 backdrop-blur">
        <Logo subtitle />
        <Link
          href="/explore"
          aria-label="Search"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-surface text-muted shadow-sm ring-1 ring-line"
        >
          <Search size={18} />
        </Link>
      </header>

      {/* Hero — identity in 3 seconds + single primary CTA */}
      <section className="px-4 pb-5 pt-6">
        <p className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-3 py-1 text-xs font-bold text-brand">
          <Sparkles size={13} /> A curation of Melbourne&apos;s Korean businesses
        </p>
        <h1 className="mt-3 text-[26px] font-black leading-snug text-ink">
          Korean businesses
          <br />
          worth visiting in <span className="text-brand">Melbourne</span>,
          <br />
          all in one place.
        </h1>
        <p className="mt-2 text-sm text-muted">
          Food, cafes, marts, beauty, academies — explore them all on the map.
        </p>

        <Link
          href="/explore"
          className="mt-4 flex items-center justify-center gap-2 rounded-2xl bg-brand py-3.5 text-sm font-bold text-white shadow-lg shadow-brand/25 transition-colors hover:bg-brand-dark"
        >
          <Map size={18} /> Explore the map
        </Link>
      </section>

      {/* Category quick nav */}
      <section className="px-4 pb-6">
        <div className="mb-3 flex items-baseline justify-between">
          <h2 className="text-base font-bold text-ink">Categories</h2>
          <Link href="/explore" className="text-xs font-medium text-muted">
            View all
          </Link>
        </div>
        <CategoryNav />
      </section>

      {/* Map — inline preview of the explore map */}
      <HomeMapSection />

      {/* Today's picks — curation first */}
      <section className="pb-6">
        <div className="mb-3 flex items-baseline justify-between px-4">
          <h2 className="flex items-center gap-1.5 text-base font-bold text-ink">
            🔥 Today&apos;s picks
          </h2>
          <Link href="/explore" className="text-xs font-medium text-muted">
            See more
          </Link>
        </div>
        <div className="no-scrollbar flex gap-3 overflow-x-auto px-4 pb-1">
          {todaysPicks.map((b) => (
            <BusinessCard key={b.id} business={b} variant="tile" />
          ))}
        </div>
      </section>

      {/* Themed collections */}
      <section className="pb-6">
        <div className="mb-3 flex items-baseline justify-between px-4">
          <h2 className="text-base font-bold text-ink">Themed collections</h2>
          <span className="text-xs font-medium text-muted">Shareable</span>
        </div>
        <div className="no-scrollbar flex gap-3 overflow-x-auto px-4 pb-1">
          {COLLECTIONS.map((collection) => (
            <Link
              key={collection.id}
              href={`/collection/${collection.id}`}
              className="relative h-28 w-44 shrink-0 overflow-hidden rounded-2xl shadow-sm"
              style={{ background: placeholderGradient(collection.image) }}
            >
              <span className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <span className="absolute bottom-3 left-3 right-3">
                <span className="block text-sm font-bold leading-tight text-white">
                  {collection.title}
                </span>
                <span className="mt-0.5 block text-[11px] text-white/80">
                  {collection.subtitle}
                </span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Recommended businesses */}
      <section className="px-4 pb-6">
        <h2 className="mb-3 text-base font-bold text-ink">Recommended</h2>
        <div className="flex flex-col gap-2.5">
          {featured.map((b) => (
            <BusinessCard key={b.id} business={b} />
          ))}
        </div>
      </section>

      {/* About preview */}
      <section className="px-4 pb-6">
        <div className="rounded-2xl bg-brand-soft p-5">
          <h2 className="text-base font-bold text-ink">What is Kompass?</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-ink/80">
            Kompass is a digital public diplomacy project showcasing Korean businesses
            in Melbourne on a map. No login required — anyone can browse.
          </p>
          <Link
            href="/about"
            className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-brand"
          >
            About the project <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      {/* Suggest CTA */}
      <section className="px-4 pb-8">
        <Link
          href="/suggest"
          className="flex items-center justify-between rounded-2xl bg-surface p-4 shadow-sm ring-1 ring-line"
        >
          <span className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-pink-soft text-pink">
              <Send size={18} />
            </span>
            <span>
              <span className="block text-sm font-bold text-ink">Add your business</span>
              <span className="block text-xs text-muted">Business owner? Let us know</span>
            </span>
          </span>
          <ArrowRight size={18} className="text-muted" />
        </Link>
      </section>

      <footer className="border-t border-line px-4 py-6 text-center text-[11px] text-muted">
        Kompass · Melbourne&apos;s Korean Business Map
        <br />
        Digital public diplomacy project · Updated quarterly
        <br />
        Some business data © OpenStreetMap contributors (ODbL)
      </footer>
    </div>
  );
}
