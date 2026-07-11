import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft, Layers } from "lucide-react";
import { COLLECTIONS, getCollection, collectionBusinesses } from "@/data/collections";
import { placeholderGradient } from "@/lib/utils";
import BusinessCard from "@/components/common/BusinessCard";
import ShareButton from "@/components/business/ShareButton";

export function generateStaticParams() {
  return COLLECTIONS.map((c) => ({ id: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const collection = getCollection(id);
  if (!collection) return { title: "Collection not found · Kompass" };

  const title = `${collection.title} · Kompass`;
  const url = `/collection/${collection.id}`;
  return {
    title,
    description: collection.description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: collection.description,
      url,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: collection.description,
    },
  };
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const collection = getCollection(id);
  if (!collection) notFound();

  const businesses = collectionBusinesses(collection);

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <div
        className="relative h-52 w-full"
        style={{ background: placeholderGradient(collection.image) }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-black/45" />
        <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4">
          <Link
            href="/"
            aria-label="Back"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-ink shadow-sm backdrop-blur"
          >
            <ChevronLeft size={20} />
          </Link>
          <ShareButton title={collection.title} />
        </div>
        <div className="absolute inset-x-0 bottom-0 p-4 text-white">
          <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-1 text-[11px] font-bold backdrop-blur">
            <Layers size={12} /> Themed collection
          </span>
          <p className="mt-1.5 text-xs font-medium text-white/85">{collection.subtitle}</p>
          <h1 className="text-2xl font-black leading-tight">{collection.title}</h1>
        </div>
      </div>

      {/* Description */}
      <section className="px-4 pt-4">
        <p className="text-sm leading-relaxed text-ink/80">{collection.description}</p>
        <p className="mt-2 text-xs font-semibold text-muted">{businesses.length} places</p>
      </section>

      {/* Businesses */}
      <section className="px-4 pb-8 pt-4">
        <div className="flex flex-col gap-2.5">
          {businesses.map((b) => (
            <BusinessCard key={b.id} business={b} />
          ))}
        </div>
      </section>
    </div>
  );
}
