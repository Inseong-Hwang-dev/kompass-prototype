import Link from "next/link";
import { Clock, ArrowRight } from "lucide-react";
import PageHeader from "@/components/common/PageHeader";
import { STORIES } from "@/data/stories";
import { placeholderGradient } from "@/lib/utils";

export const metadata = {
  title: "Stories · Kompass",
  description: "Behind the scenes at Kompass and stories from Melbourne's Korean businesses.",
};

export default function StoriesPage() {
  const featured = STORIES.find((s) => s.featured) ?? STORIES[0];
  const rest = STORIES.filter((s) => s.id !== featured.id);

  return (
    <div className="flex flex-col">
      <PageHeader title="Stories / Blog" />

      <div className="px-4 pt-4">
        <p className="text-sm text-muted">
          Behind the scenes, business spotlights, interviews — stories from Melbourne&apos;s Korean businesses.
        </p>
      </div>

      {/* Featured */}
      <section className="px-4 pt-4">
        <Link href={`/stories/${featured.id}`} className="block">
          <div
            className="relative h-44 w-full overflow-hidden rounded-2xl shadow-sm"
            style={{ background: placeholderGradient(featured.image) }}
          >
            <span className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <span className="absolute left-3 top-3 rounded-full bg-brand px-2.5 py-1 text-[10px] font-bold text-white">
              FEATURED
            </span>
            <div className="absolute bottom-3 left-3 right-3 text-white">
              <span className="text-[11px] font-semibold text-white/80">
                {featured.category}
              </span>
              <h2 className="mt-0.5 text-lg font-black leading-snug">{featured.title}</h2>
            </div>
          </div>
        </Link>
      </section>

      {/* List */}
      <section className="flex flex-col gap-3 px-4 pb-10 pt-5">
        {rest.map((story) => (
          <Link
            key={story.id}
            href={`/stories/${story.id}`}
            className="flex gap-3 rounded-2xl bg-surface p-3 shadow-sm ring-1 ring-line"
          >
            <div
              className="h-20 w-24 shrink-0 rounded-xl"
              style={{ background: placeholderGradient(story.image) }}
            />
            <div className="min-w-0 flex-1">
              <span className="text-[11px] font-semibold text-brand">{story.category}</span>
              <h3 className="mt-0.5 line-clamp-2 text-sm font-bold text-ink">
                {story.title}
              </h3>
              <p className="mt-1 flex items-center gap-1 text-[11px] text-muted">
                <Clock size={11} /> {story.readMinutes} min · {story.date}
              </p>
            </div>
          </Link>
        ))}
      </section>

      <section className="px-4 pb-10">
        <Link
          href="/suggest"
          className="flex items-center justify-between rounded-2xl bg-brand-soft p-4"
        >
          <span className="text-sm font-bold text-brand">
            Know a business we should feature?
          </span>
          <ArrowRight size={18} className="text-brand" />
        </Link>
      </section>
    </div>
  );
}
