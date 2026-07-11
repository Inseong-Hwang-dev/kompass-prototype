import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ChevronLeft,
  Star,
  MapPin,
  Phone,
  Globe,
  AtSign,
  Navigation,
  Clock,
  Languages,
  Flame,
  Utensils,
  CalendarClock,
  Sparkles,
  CalendarCheck,
} from "lucide-react";
import type {
  BusinessDetail,
  Dietary,
  SpiceLevel,
} from "@/types/business";
import { BUSINESSES } from "@/data/businesses";
import { getCategory } from "@/data/categories";
import { placeholderGradient, directionsUrl } from "@/lib/utils";
import LocationMap from "@/components/business/LocationMap";
import ShareButton from "@/components/business/ShareButton";
import BusinessCard from "@/components/common/BusinessCard";

export function generateStaticParams() {
  return BUSINESSES.map((b) => ({ id: b.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const business = BUSINESSES.find((b) => b.id === id);
  if (!business) return { title: "Business not found · Kompass" };
  return {
    title: `${business.name} · Kompass`,
    description: business.description,
  };
}

export default async function BusinessDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const business = BUSINESSES.find((b) => b.id === id);
  if (!business) notFound();

  const category = getCategory(business.category);
  const Icon = category.icon;
  const mapsUrl = directionsUrl(business);

  const related = BUSINESSES.filter(
    (b) => b.id !== business.id && b.category === business.category
  ).slice(0, 4);

  const { detail, languagesSpoken } = business;

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <div
        className="relative h-60 w-full"
        style={{ background: placeholderGradient(business.images[0] ?? "") }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/10" />
        <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4">
          <Link
            href="/explore"
            aria-label="Back"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-ink shadow-sm backdrop-blur"
          >
            <ChevronLeft size={20} />
          </Link>
          <ShareButton title={business.name} />
        </div>
        {business.images.length > 1 && (
          <span className="absolute bottom-3 right-3 rounded-full bg-black/45 px-2.5 py-1 text-[11px] font-semibold text-white">
            1 / {business.images.length}
          </span>
        )}
      </div>

      {/* Title block */}
      <section className="px-4 pt-4">
        <span
          className="inline-flex items-center gap-1 text-xs font-bold"
          style={{ color: category.color }}
        >
          <Icon size={14} /> {category.label}
        </span>
        <h1 className="mt-1 text-2xl font-black text-ink">{business.name}</h1>
        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
          {business.rating != null && (
            <span className="flex items-center gap-1">
              <Star size={15} className="fill-amber-400 text-amber-400" />
              <span className="font-bold text-ink">{business.rating}</span>
              {business.reviewCount != null && (
                <span className="text-muted">{business.reviewCount} reviews</span>
              )}
            </span>
          )}
          <span className="flex items-center gap-1 text-muted">
            <MapPin size={14} /> {business.suburb}
          </span>
          <span
            className={`flex items-center gap-1 font-semibold ${
              business.isOpen ? "text-emerald-600" : "text-muted"
            }`}
          >
            <Clock size={14} /> {business.isOpen ? "Open" : "Closed"}
          </span>
        </div>

        {business.tags && business.tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {business.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-brand-soft px-2.5 py-1 text-xs font-medium text-brand"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {languagesSpoken && languagesSpoken.length > 0 && (
          <div className="mt-2.5 flex items-center gap-1.5 text-xs text-muted">
            <Languages size={14} />
            <span className="font-semibold text-ink">Languages spoken</span>
            {languagesSpoken.map((lang) => (
              <span
                key={lang}
                className="rounded-full bg-surface px-2 py-0.5 text-[11px] font-medium text-ink ring-1 ring-line"
              >
                {lang}
              </span>
            ))}
          </div>
        )}
      </section>

      {/* Primary action */}
      <section className="px-4 pt-4">
        <a
          href={mapsUrl}
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-center gap-2 rounded-2xl bg-brand py-3.5 text-sm font-bold text-white shadow-lg shadow-brand/25 transition-colors hover:bg-brand-dark"
        >
          <Navigation size={18} /> Directions (Google Maps)
        </a>
        <div className="mt-2.5 grid grid-cols-3 gap-2">
          <ContactButton
            href={business.phone ? `tel:${business.phone}` : undefined}
            icon={<Phone size={18} />}
            label="Call"
          />
          <ContactButton
            href={
              business.instagram
                ? `https://instagram.com/${business.instagram.replace("@", "")}`
                : undefined
            }
            icon={<AtSign size={18} />}
            label="Instagram"
          />
          <ContactButton
            href={business.website}
            icon={<Globe size={18} />}
            label="Website"
          />
        </div>
      </section>

      {/* 업종별 확장 정보 */}
      {detail && <DetailSection detail={detail} />}

      {/* Info */}
      <section className="px-4 pt-6">
        <h2 className="mb-2 text-base font-bold text-ink">Details</h2>
        <div className="divide-y divide-line rounded-2xl bg-surface px-4 shadow-sm ring-1 ring-line">
          <InfoRow icon={<MapPin size={16} />} label="Address" value={business.address} />
          {business.phone && (
            <InfoRow icon={<Phone size={16} />} label="Phone" value={business.phone} />
          )}
          {business.website && (
            <InfoRow icon={<Globe size={16} />} label="Website" value={business.website} />
          )}
          {business.instagram && (
            <InfoRow
              icon={<AtSign size={16} />}
              label="Instagram"
              value={business.instagram}
            />
          )}
        </div>
      </section>

      {/* Description */}
      <section className="px-4 pt-6">
        <h2 className="mb-2 text-base font-bold text-ink">About</h2>
        <p className="text-sm leading-relaxed text-ink/80">{business.description}</p>
      </section>

      {/* Gallery */}
      {business.images.length > 0 && (
        <section className="pt-6">
          <h2 className="mb-2 px-4 text-base font-bold text-ink">Photos</h2>
          <div className="no-scrollbar flex gap-2 overflow-x-auto px-4">
            {business.images.map((img, i) => (
              <div
                key={i}
                className="h-32 w-40 shrink-0 rounded-xl shadow-sm"
                style={{ background: placeholderGradient(img) }}
              />
            ))}
          </div>
        </section>
      )}

      {/* Location */}
      <section className="px-4 pt-6">
        <h2 className="mb-2 text-base font-bold text-ink">Location</h2>
        <div className="h-48 overflow-hidden rounded-2xl ring-1 ring-line">
          <LocationMap business={business} />
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="px-4 pb-8 pt-6">
          <h2 className="mb-3 text-base font-bold text-ink">
            More {category.shortLabel} you might like
          </h2>
          <div className="flex flex-col gap-2.5">
            {related.map((b) => (
              <BusinessCard key={b.id} business={b} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function ContactButton({
  href,
  icon,
  label,
}: {
  href?: string;
  icon: React.ReactNode;
  label: string;
}) {
  const base =
    "flex flex-col items-center gap-1 rounded-xl py-2.5 text-xs font-semibold ring-1 ring-line";
  if (!href) {
    return (
      <span className={`${base} bg-surface text-muted/50`}>
        {icon}
        {label}
      </span>
    );
  }
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel="noreferrer"
      className={`${base} bg-surface text-ink transition-colors hover:text-brand`}
    >
      {icon}
      {label}
    </a>
  );
}

function InfoRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3 py-3">
      <span className="mt-0.5 text-muted">{icon}</span>
      <div className="min-w-0">
        <p className="text-[11px] font-semibold text-muted">{label}</p>
        <p className="break-words text-sm text-ink">{value}</p>
      </div>
    </div>
  );
}

const SPICE_LABEL: Record<SpiceLevel, string> = {
  0: "Mild",
  1: "Slightly spicy",
  2: "Spicy",
  3: "Very spicy",
};

const DIETARY_LABEL: Record<Dietary, string> = {
  vegetarian: "Vegetarian",
  vegan: "Vegan",
  halal: "Halal",
  glutenFree: "Gluten-free",
};

const BOOKING_LABEL: Record<"phone" | "kakao" | "link", string> = {
  phone: "Book by phone",
  kakao: "Book via KakaoTalk",
  link: "Book online",
};

// 업종 성격(food / service / education)에 따라 다른 확장 정보를 렌더한다.
function DetailSection({ detail }: { detail: BusinessDetail }) {
  if (detail.kind === "food") {
    const hasAny =
      detail.signatureMenu?.length ||
      detail.spiceLevel !== undefined ||
      detail.dietary?.length ||
      detail.priceBand;
    if (!hasAny) return null;
    return (
      <section className="px-4 pt-6">
        <h2 className="mb-2 flex items-center gap-1.5 text-base font-bold text-ink">
          <Utensils size={16} /> Menu &amp; Pricing
        </h2>
        <div className="flex flex-col gap-3 rounded-2xl bg-surface p-4 shadow-sm ring-1 ring-line">
          <div className="flex flex-wrap items-center gap-2">
            {detail.priceBand && (
              <span className="rounded-full bg-brand-soft px-2.5 py-1 text-xs font-bold text-brand">
                Price range {detail.priceBand}
              </span>
            )}
            {detail.spiceLevel !== undefined && (
              <span className="flex items-center gap-1 rounded-full bg-surface px-2.5 py-1 text-xs font-semibold text-ink ring-1 ring-line">
                {Array.from({ length: detail.spiceLevel + 1 }).map((_, i) => (
                  <Flame
                    key={i}
                    size={13}
                    className={
                      detail.spiceLevel === 0
                        ? "text-muted"
                        : "fill-red-500 text-red-500"
                    }
                  />
                ))}
                {SPICE_LABEL[detail.spiceLevel]}
              </span>
            )}
            {detail.dietary?.map((d) => (
              <span
                key={d}
                className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700"
              >
                {DIETARY_LABEL[d]}
              </span>
            ))}
          </div>
          {detail.signatureMenu && detail.signatureMenu.length > 0 && (
            <div className="divide-y divide-line">
              {detail.signatureMenu.map((m) => (
                <div
                  key={m.name}
                  className="flex items-center justify-between py-2 text-sm"
                >
                  <span className="font-medium text-ink">{m.name}</span>
                  {m.price && <span className="text-muted">{m.price}</span>}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    );
  }

  if (detail.kind === "service") {
    if (!detail.servicesOffered?.length && !detail.booking) return null;
    return (
      <section className="px-4 pt-6">
        <h2 className="mb-2 flex items-center gap-1.5 text-base font-bold text-ink">
          <Sparkles size={16} /> Services &amp; Booking
        </h2>
        <div className="flex flex-col gap-3 rounded-2xl bg-surface p-4 shadow-sm ring-1 ring-line">
          {detail.servicesOffered && detail.servicesOffered.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {detail.servicesOffered.map((s) => (
                <span
                  key={s}
                  className="rounded-full bg-brand-soft px-2.5 py-1 text-xs font-medium text-brand"
                >
                  {s}
                </span>
              ))}
            </div>
          )}
          {detail.booking && (
            <a
              href={bookingHref(detail.booking)}
              target={detail.booking.type === "link" ? "_blank" : undefined}
              rel="noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl bg-ink py-3 text-sm font-bold text-white transition-colors hover:bg-ink/90"
            >
              <CalendarCheck size={17} />{" "}
              {detail.booking.label ?? BOOKING_LABEL[detail.booking.type]}
            </a>
          )}
        </div>
      </section>
    );
  }

  // education
  if (!detail.classes?.length) return null;
  return (
    <section className="px-4 pt-6">
      <h2 className="mb-2 flex items-center gap-1.5 text-base font-bold text-ink">
        <CalendarClock size={16} /> Class Schedule
      </h2>
      <div className="divide-y divide-line rounded-2xl bg-surface px-4 shadow-sm ring-1 ring-line">
        {detail.classes.map((c) => (
          <div key={c.name} className="py-3">
            <p className="text-sm font-bold text-ink">{c.name}</p>
            <p className="mt-0.5 flex flex-wrap gap-x-3 text-xs text-muted">
              {c.schedule && <span>🗓 {c.schedule}</span>}
              {c.ageGroup && <span>👤 {c.ageGroup}</span>}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function bookingHref(booking: { type: "phone" | "kakao" | "link"; value: string }): string {
  switch (booking.type) {
    case "phone":
      return `tel:${booking.value}`;
    case "kakao":
      return `https://open.kakao.com/o/${booking.value}`;
    case "link":
      return booking.value;
  }
}
