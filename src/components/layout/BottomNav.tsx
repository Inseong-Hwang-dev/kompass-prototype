"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Map, BookOpen, Info } from "lucide-react";
import { cn } from "@/lib/utils";

const TABS = [
  { href: "/", label: "Home", icon: Home, match: (p: string) => p === "/" },
  {
    href: "/explore",
    label: "Explore",
    icon: Map,
    match: (p: string) => p.startsWith("/explore") || p.startsWith("/business"),
  },
  {
    href: "/stories",
    label: "Stories",
    icon: BookOpen,
    match: (p: string) => p.startsWith("/stories"),
  },
  {
    href: "/about",
    label: "About",
    icon: Info,
    match: (p: string) => p.startsWith("/about") || p.startsWith("/suggest"),
  },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="safe-bottom fixed inset-x-0 bottom-0 z-40 mx-auto max-w-[var(--shell-max)] border-t border-line bg-surface/95 backdrop-blur">
      <ul className="flex items-stretch justify-around px-2 py-1.5">
        {TABS.map((tab) => {
          const active = tab.match(pathname);
          const Icon = tab.icon;
          return (
            <li key={tab.href} className="flex-1">
              <Link
                href={tab.href}
                className={cn(
                  "flex flex-col items-center gap-0.5 rounded-xl py-1.5 text-[11px] font-medium transition-colors",
                  active ? "text-brand" : "text-muted hover:text-ink"
                )}
              >
                <Icon size={22} strokeWidth={active ? 2.5 : 2} />
                {tab.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
