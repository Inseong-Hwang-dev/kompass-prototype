import { notFound } from "next/navigation";
import { Clock } from "lucide-react";
import PageHeader from "@/components/common/PageHeader";
import { STORIES, getStory } from "@/data/stories";
import { placeholderGradient } from "@/lib/utils";

export function generateStaticParams() {
  return STORIES.map((s) => ({ id: s.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const story = getStory(id);
  if (!story) return { title: "Story not found · Kompass" };
  return { title: `${story.title} · Kompass`, description: story.excerpt };
}

export default async function StoryDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const story = getStory(id);
  if (!story) notFound();

  return (
    <div className="flex flex-col">
      <PageHeader title="Story" back="/stories" />

      <div
        className="h-52 w-full"
        style={{ background: placeholderGradient(story.image) }}
      />

      <article className="px-4 pt-5">
        <span className="text-xs font-bold text-brand">{story.category}</span>
        <h1 className="mt-1 text-2xl font-black leading-snug text-ink">{story.title}</h1>
        <p className="mt-2 flex items-center gap-1 text-xs text-muted">
          <Clock size={12} /> {story.readMinutes} min read · {story.date}
        </p>

        <div className="mt-5 flex flex-col gap-4 pb-12">
          {story.body.map((para, i) => (
            <p key={i} className="text-[15px] leading-relaxed text-ink/85">
              {para}
            </p>
          ))}
        </div>
      </article>
    </div>
  );
}
