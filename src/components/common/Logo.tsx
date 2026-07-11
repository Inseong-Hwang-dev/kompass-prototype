import Link from "next/link";
import { MapPin } from "lucide-react";

export default function Logo({ subtitle = false }: { subtitle?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2">
      <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-brand text-white shadow-sm">
        <MapPin size={18} strokeWidth={2.5} />
      </span>
      <span className="leading-tight">
        <span className="block text-base font-black tracking-tight text-ink">
          <span className="text-brand">K</span>ompass
        </span>
        {subtitle && (
          <span className="block text-[10px] font-medium text-muted">
            Melbourne&apos;s Korean Business Map
          </span>
        )}
      </span>
    </Link>
  );
}
