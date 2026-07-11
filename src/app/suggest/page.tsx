"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Send } from "lucide-react";
import PageHeader from "@/components/common/PageHeader";
import { CATEGORIES, categoryGroup } from "@/data/categories";
import type { CategoryId } from "@/types/business";

// 외부 폼 서비스(Formspree/Google Form 등) 엔드포인트. 정적 사이트라 백엔드 없이
// 제출만 외부로 POST한다. 미설정 시에는 데모용 시뮬레이션으로 폴백한다.
const SUGGEST_ENDPOINT = process.env.NEXT_PUBLIC_SUGGEST_ENDPOINT;

export default function SuggestPage() {
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "error">("idle");
  const [category, setCategory] = useState<CategoryId | "">("");

  const group = category ? categoryGroup(category) : null;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // 엔드포인트 미설정: 데모 폴백(제출된 것처럼 처리)
    if (!SUGGEST_ENDPOINT) {
      setSubmitted(true);
      return;
    }
    const formData = new FormData(e.currentTarget);
    setStatus("submitting");
    try {
      const res = await fetch(SUGGEST_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData,
      });
      if (!res.ok) throw new Error(`status ${res.status}`);
      setSubmitted(true);
    } catch {
      setStatus("error");
    }
  }

  if (submitted) {
    return (
      <div className="flex flex-col">
        <PageHeader title="Suggest a business" back="/about" />
        <div className="flex flex-1 flex-col items-center justify-center gap-3 px-8 py-20 text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-soft text-brand">
            <CheckCircle2 size={32} />
          </span>
          <h2 className="text-lg font-bold text-ink">Your suggestion was received!</h2>
          <p className="text-sm text-muted">
            We&apos;ll review it and include it in the next quarterly update. Thank you for the suggestion.
          </p>
          <Link
            href="/explore"
            className="mt-2 rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white"
          >
            Explore businesses
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      <PageHeader title="Suggest a business" back="/about" />

      <div className="px-4 pt-4">
        <p className="text-sm text-muted">
          Do you run or know a Korean business in Melbourne? Let us know and we&apos;ll review it for listing.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4 px-4 py-5">
        <Field label="Business name" required>
          <input
            name="name"
            className={inputClass}
            placeholder="e.g. Hanwoo Madang Korean BBQ"
            required
          />
        </Field>

        <Field label="Category" required>
          <select
            name="category"
            className={inputClass}
            value={category}
            onChange={(e) => setCategory(e.target.value as CategoryId)}
            required
          >
            <option value="">Please select</option>
            {CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
        </Field>

        <div className="grid grid-cols-2 gap-3">
          <Field label="Suburb" required>
            <input name="suburb" className={inputClass} placeholder="e.g. Collingwood" required />
          </Field>
          <Field label="Contact">
            <input name="contact" className={inputClass} placeholder="Phone / KakaoTalk" />
          </Field>
        </div>

        <Field label="Address">
          <input name="address" className={inputClass} placeholder="Enter the full address" />
        </Field>

        {/* 업종별 확장 필드 — 업종 그룹(food/service/education/retail)에 따라 다름 */}
        {group && (
          <div className="rounded-2xl bg-brand-soft/60 p-3">
            <p className="mb-2 text-xs font-bold text-brand">
              {group === "food"
                ? "🍽 Food business details"
                : group === "service"
                  ? "✦ Service business details"
                  : group === "education"
                    ? "🎓 Education business details"
                    : "🛒 Mart details"}
            </p>
            {group === "food" && (
              <div className="grid grid-cols-2 gap-3">
                <Field label="Signature menu">
                  <input name="signatureMenu" className={inputClass} placeholder="e.g. Marinated LA Galbi" />
                </Field>
                <Field label="Price range">
                  <input name="priceBand" className={inputClass} placeholder="e.g. $$ (from $25/person)" />
                </Field>
              </div>
            )}
            {group === "service" && (
              <div className="flex flex-col gap-3">
                <Field label="Services offered">
                  <input name="servicesOffered" className={inputClass} placeholder="e.g. Korean-style perm, haircut" />
                </Field>
                <Field label="Booking method">
                  <input name="booking" className={inputClass} placeholder="e.g. KakaoTalk ID / phone / booking link" />
                </Field>
              </div>
            )}
            {group === "education" && (
              <div className="flex flex-col gap-3">
                <Field label="Classes offered">
                  <input name="classes" className={inputClass} placeholder="e.g. TOPIK prep class, Kids' Hangul class" />
                </Field>
                <Field label="Age group">
                  <input name="ageGroup" className={inputClass} placeholder="e.g. Adults, Primary school" />
                </Field>
              </div>
            )}
            <div className="mt-3">
              <Field label="Languages spoken">
                <input name="languagesSpoken" className={inputClass} placeholder="e.g. Korean, English" />
              </Field>
            </div>
          </div>
        )}

        <Field label="Short description">
          <textarea
            name="description"
            className={`${inputClass} h-24 resize-none`}
            placeholder="Tell us what makes this business special"
          />
        </Field>

        {status === "error" && (
          <p className="rounded-xl bg-red-50 px-3 py-2.5 text-center text-xs font-medium text-red-600">
            Submission failed. Please try again shortly.
          </p>
        )}

        <button
          type="submit"
          disabled={status === "submitting"}
          className="mt-2 flex items-center justify-center gap-2 rounded-2xl bg-brand py-3.5 text-sm font-bold text-white shadow-lg shadow-brand/25 transition-colors hover:bg-brand-dark disabled:opacity-60"
        >
          <Send size={17} /> {status === "submitting" ? "Submitting…" : "Submit"}
        </button>
        <p className="text-center text-[11px] text-muted">
          Submitted information is used only for reviewing business listings.
        </p>
      </form>
    </div>
  );
}

const inputClass =
  "w-full rounded-xl border border-line bg-surface px-3.5 py-2.5 text-sm text-ink outline-none placeholder:text-muted focus:border-brand";

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold text-ink">
        {label} {required && <span className="text-brand">*</span>}
      </span>
      {children}
    </label>
  );
}
