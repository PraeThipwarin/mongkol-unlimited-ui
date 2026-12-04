"use client";

import Link from "next/link";
import { useState } from "react";
import type { Product, Provider } from "@/lib/mock-data";
import { useStore } from "@/lib/store";
import { Badge, Money, Stars } from "./ui";
import {
  Bag,
  Check,
  MapPin,
  ShieldCheck,
  Sparkle,
  Video,
  Store,
  Flame,
  CalendarCheck,
} from "./icons";

export function ModeBadges({ provider }: { provider: Provider }) {
  return (
    <div className="flex flex-wrap gap-1">
      {provider.mode !== "online" ? (
        <Badge tone="muted">
          <MapPin className="size-3" />
          ตัวต่อตัว
        </Badge>
      ) : null}
      {provider.mode !== "in-person" ? (
        <Badge tone="muted">
          <Video className="size-3" />
          ออนไลน์ {provider.onlineChannels.join(" / ")}
        </Badge>
      ) : null}
      {provider.urgent ? (
        <Badge tone="clay">
          <Flame className="size-3" />
          รับงานด่วน
        </Badge>
      ) : null}
    </div>
  );
}

export function ProviderCard({ provider }: { provider: Provider }) {
  return (
    <Link
      href={`/services/${provider.id}`}
      className="card flex h-full flex-col gap-3 p-4 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-gold/40"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-3">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-surface-raised text-gold-soft">
            <Sparkle className="size-5" />
          </span>
          <div className="min-w-0">
            <p className="title-3 text-ink">{provider.name}</p>
            <p className="caption-4 text-muted">{provider.headline}</p>
          </div>
        </div>
        {provider.verified ? (
          <Badge tone="jade">
            <ShieldCheck className="size-3" />
            ยืนยัน
          </Badge>
        ) : null}
      </div>

      <ModeBadges provider={provider} />

      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <Stars rating={provider.rating} count={provider.reviewCount} />
        <span className="caption-4 inline-flex items-center gap-1 text-muted">
          <MapPin className="size-3.5" />
          {provider.area}
        </span>
      </div>

      <p className="body-6 line-clamp-2 text-muted">{provider.bio}</p>

      <div className="mt-auto flex items-end justify-between gap-3 border-t border-line pt-3">
        <div>
          <p className="caption-5 text-muted">เริ่มต้น</p>
          <Money value={provider.priceFrom} className="title-3 text-gold-soft" />
        </div>
        <span className="caption-4 inline-flex items-center gap-1 text-ink">
          ดูโปรไฟล์
          <span aria-hidden="true">→</span>
        </span>
      </div>
    </Link>
  );
}

const categoryIcon = {
  หินมงคล: Sparkle,
  เครื่องราง: ShieldCheck,
  ของไหว้: Flame,
  ชุดพิธีกรรม: CalendarCheck,
} as const;

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, stock } = useStore();
  const [added, setAdded] = useState(false);
  const available = (stock[product.id] ?? product.stock) > 0;
  const Icon =
    categoryIcon[product.category as keyof typeof categoryIcon] ?? Store;

  function handleAdd() {
    addToCart(product.id);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  }

  return (
    <article className="card flex h-full flex-col overflow-hidden">
      <Link href={`/shop/${product.id}`} className="group flex flex-1 flex-col">
        <div className="relative flex aspect-[4/3] items-center justify-center border-b border-line bg-surface-raised">
          <Icon className="size-9 text-gold/70" />
          <span className="absolute left-3 top-3">
            <Badge tone="muted">{product.category}</Badge>
          </span>
        </div>
        <div className="flex flex-1 flex-col gap-2 p-4">
          <p className="title-3 text-ink transition-colors duration-300 group-hover:text-gold-soft">
            {product.name}
          </p>
          <p className="caption-4 text-muted">{product.seller}</p>
          <Stars rating={product.rating} count={product.reviewCount} />
          <p className="caption-5 mt-auto text-muted">
            เหมาะกับ {product.purpose.join(" · ")}
          </p>
        </div>
      </Link>
      <div className="flex items-center justify-between gap-2 border-t border-line p-3">
        <Money value={product.price} className="title-3 text-ink" />
        <button
          type="button"
          onClick={handleAdd}
          disabled={!available}
          className="btn btn-secondary h-9 min-h-0 px-3"
        >
          {added ? (
            <>
              <Check className="size-4" />
              เพิ่มแล้ว
            </>
          ) : (
            <>
              <Bag className="size-4" />
              หยิบใส่ตะกร้า
            </>
          )}
        </button>
      </div>
    </article>
  );
}
