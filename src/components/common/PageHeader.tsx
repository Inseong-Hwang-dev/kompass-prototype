import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export default function PageHeader({
  title,
  back = "/",
}: {
  title: string;
  back?: string;
}) {
  return (
    <header className="sticky top-0 z-30 flex items-center gap-2 border-b border-line bg-paper/90 px-3 py-3 backdrop-blur">
      <Link
        href={back}
        aria-label="Back"
        className="flex h-9 w-9 items-center justify-center rounded-full text-ink"
      >
        <ChevronLeft size={22} />
      </Link>
      <h1 className="text-base font-bold text-ink">{title}</h1>
    </header>
  );
}
