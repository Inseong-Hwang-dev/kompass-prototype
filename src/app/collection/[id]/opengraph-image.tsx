import { ImageResponse } from "next/og";
import { COLLECTIONS, getCollection, collectionBusinesses } from "@/data/collections";
import { placeholderGradient } from "@/lib/utils";

export const alt = "Kompass themed collection";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return COLLECTIONS.map((c) => ({ id: c.id }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const collection = getCollection(id);
  const title = collection?.title ?? "Kompass";
  const subtitle = collection?.subtitle ?? "A curation of Melbourne's Korean businesses";
  const count = collection ? collectionBusinesses(collection).length : 0;
  const background = placeholderGradient(collection?.image ?? "");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background,
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px", fontSize: 34, fontWeight: 700 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 56,
              height: 56,
              borderRadius: 9999,
              background: "rgba(255,255,255,0.25)",
            }}
          >
            📍
          </div>
          Kompass
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 30, opacity: 0.9, marginBottom: 12 }}>
            {`Themed collection · ${subtitle}`}
          </div>
          <div style={{ fontSize: 84, fontWeight: 900, lineHeight: 1.1 }}>{title}</div>
        </div>
        <div style={{ fontSize: 30, opacity: 0.9 }}>
          {`${count} Korean businesses in Melbourne · at a glance`}
        </div>
      </div>
    ),
    { ...size }
  );
}
