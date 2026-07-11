import { Suspense } from "react";
import ExploreClient from "@/components/explore/ExploreClient";

export default function ExplorePage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-sm text-muted">Loading…</div>}>
      <ExploreClient />
    </Suspense>
  );
}
