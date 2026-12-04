import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronLeft, Star } from "./icons";

export function Money({
  value,
  className = "",
}: {
  value: number;
  className?: string;
}) {
  return <span className={className}>{`฿${value.toLocaleString("en-US")}`}</span>;
}

export function Stars({
  rating,
  count,
}: {
  rating: number;
  count?: number;
}) {
  return (
    <span className="inline-flex items-center gap-1">
      <span className="flex gap-0.5" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((index) => (
          <Star
            key={index}
            className={`size-3.5 ${
              index <= Math.round(rating) ? "text-gold" : "text-line"
            }`}
            fill={index <= Math.round(rating) ? "currentColor" : "none"}
          />
        ))}
      </span>
      <span className="caption-4 text-muted">
        {rating.toFixed(1)}
        {count !== undefined ? ` (${count})` : ""}
      </span>
    </span>
  );
}

const badgeTones: Record<string, string> = {
  gold: "border-gold/30 bg-gold/10 text-gold-soft",
  jade: "border-jade/30 bg-jade/10 text-jade",
  clay: "border-clay/30 bg-clay/10 text-clay",
  muted: "border-line bg-surface-raised text-muted",
};

export function Badge({
  children,
  tone = "muted",
  className = "",
}: {
  children: ReactNode;
  tone?: "gold" | "jade" | "clay" | "muted";
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2 py-1 caption-4 ${badgeTones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

export function PageHeader({
  eyebrow,
  title,
  description,
  backHref,
  action,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  backHref?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-6">
      {backHref ? (
        <Link
          href={backHref}
          className="mb-4 inline-flex items-center gap-1 caption-2 text-muted transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-ink"
        >
          <ChevronLeft className="size-4" />
          ย้อนกลับ
        </Link>
      ) : null}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="max-w-[680px]">
          {eyebrow ? (
            <p className="caption-3 uppercase tracking-widest text-gold-soft">
              {eyebrow}
            </p>
          ) : null}
          <h1 className="heading-3 mt-1 text-ink">{title}</h1>
          {description ? (
            <p className="body-6 mt-2 text-muted">{description}</p>
          ) : null}
        </div>
        {action}
      </div>
    </div>
  );
}

export function SectionHead({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div className="max-w-[680px]">
        {eyebrow ? (
          <p className="caption-3 uppercase tracking-widest text-gold-soft">
            {eyebrow}
          </p>
        ) : null}
        <h2 className="heading-5 mt-1 text-ink">{title}</h2>
        {description ? (
          <p className="body-6 mt-2 text-muted">{description}</p>
        ) : null}
      </div>
      {action}
    </div>
  );
}

export function Field({
  label,
  hint,
  htmlFor,
  children,
}: {
  label: string;
  hint?: string;
  htmlFor?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={htmlFor} className="caption-1 text-ink">
        {label}
      </label>
      {children}
      {hint ? <p className="caption-5 text-muted">{hint}</p> : null}
    </div>
  );
}

export function Stepper({
  steps,
  current,
}: {
  steps: string[];
  current: number;
}) {
  return (
    <ol className="flex items-center gap-2">
      {steps.map((step, index) => (
        <li key={step} className="flex flex-1 items-center gap-2">
          <span
            className={`flex size-6 shrink-0 items-center justify-center rounded-full border caption-5 ${
              index <= current
                ? "border-gold bg-gold text-night"
                : "border-line text-muted"
            }`}
          >
            {index + 1}
          </span>
          <span
            className={`caption-4 hidden sm:block ${
              index <= current ? "text-ink" : "text-muted"
            }`}
          >
            {step}
          </span>
          {index < steps.length - 1 ? (
            <span
              className={`h-px flex-1 ${
                index < current ? "bg-gold" : "bg-line"
              }`}
            />
          ) : null}
        </li>
      ))}
    </ol>
  );
}

export function Stat({
  label,
  value,
  note,
}: {
  label: string;
  value: string;
  note?: string;
}) {
  return (
    <div className="card flex flex-col gap-1 p-4">
      <p className="caption-3 text-muted">{label}</p>
      <p className="heading-5 text-ink">{value}</p>
      {note ? <p className="caption-5 text-muted">{note}</p> : null}
    </div>
  );
}

export function EmptyState({
  title,
  body,
  href,
  action,
}: {
  title: string;
  body: string;
  href?: string;
  action?: string;
}) {
  return (
    <div className="card flex flex-col items-center gap-3 px-6 py-12 text-center">
      <p className="title-2 text-ink">{title}</p>
      <p className="body-6 max-w-[360px] text-muted">{body}</p>
      {href && action ? (
        <Link href={href} className="btn btn-primary mt-2">
          {action}
        </Link>
      ) : null}
    </div>
  );
}

export function Notice({
  children,
  tone = "muted",
}: {
  children: ReactNode;
  tone?: "muted" | "gold" | "jade" | "clay";
}) {
  const tones: Record<string, string> = {
    muted: "border-line bg-surface text-muted",
    gold: "border-gold/30 bg-gold/10 text-gold-soft",
    jade: "border-jade/30 bg-jade/10 text-jade",
    clay: "border-clay/30 bg-clay/10 text-clay",
  };
  return (
    <div className={`rounded-xl border px-3 py-3 body-6 ${tones[tone]}`}>
      {children}
    </div>
  );
}
