"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Badge,
  Money,
  Notice,
  PageHeader,
  Stars,
} from "@/components/ui";
import {
  Bag,
  Check,
  Minus,
  Plus,
  ShieldCheck,
  Sparkle,
  Store,
  Truck,
} from "@/components/icons";
import type { Product } from "@/lib/mock-data";
import { useStore } from "@/lib/store";

export function ProductDetail({ product }: { product: Product }) {
  const { addToCart, stock } = useStore();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const available = stock[product.id] ?? product.stock;

  return (
    <div className="mx-auto w-full max-w-5xl px-4 pb-28 pt-6 md:py-10">
      <PageHeader
        backHref="/shop"
        eyebrow={product.category}
        title={product.name}
        description={`ขายโดย ${product.seller}`}
      />

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="flex flex-col gap-4">
          <div className="card flex aspect-[4/3] items-center justify-center bg-surface-raised">
            <Store className="size-14 text-gold/60" />
          </div>

          <section className="card p-4">
            <div className="flex flex-wrap items-center gap-2">
              <Stars rating={product.rating} count={product.reviewCount} />
              <Badge tone={available > 0 ? "jade" : "clay"}>
                {available > 0 ? `เหลือ ${available} ชิ้น` : "สินค้าหมด"}
              </Badge>
            </div>
            <p className="body-6 mt-3 text-muted">{product.description}</p>

            <div className="mt-3 flex flex-wrap gap-1">
              {product.purpose.map((entry) => (
                <Badge key={entry} tone="gold">
                  {entry}
                </Badge>
              ))}
            </div>

            <ul className="mt-4 flex flex-col gap-2 border-t border-line pt-3">
              {product.details.map((detail) => (
                <li
                  key={detail}
                  className="flex items-start gap-2 body-6 text-muted"
                >
                  <Check className="mt-0.5 size-4 shrink-0 text-jade" />
                  {detail}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="heading-6 text-ink">
              รีวิวสินค้า ({product.reviewCount})
            </h2>
            <div className="mt-3 flex flex-col gap-2">
              {product.reviews.map((review) => (
                <figure key={review.name} className="card p-4">
                  <div className="flex items-center justify-between gap-3">
                    <p className="title-4 text-ink">{review.name}</p>
                    <span className="caption-5 text-muted">{review.when}</span>
                  </div>
                  <div className="mt-1">
                    <Stars rating={review.rating} />
                  </div>
                  <blockquote className="body-6 mt-2 text-muted">
                    {review.text}
                  </blockquote>
                </figure>
              ))}
            </div>
          </section>
        </div>

        <aside className="flex flex-col gap-3">
          <div className="card flex flex-col gap-3 p-4 lg:sticky lg:top-20">
            <div className="flex items-end justify-between gap-2">
              <Money value={product.price} className="heading-4 text-ink" />
              <span className="caption-4 text-muted">รวมภาษีแล้ว</span>
            </div>

            <div className="flex items-center justify-between gap-2 rounded-xl border border-line bg-surface-raised p-2">
              <span className="caption-4 pl-1 text-muted">จำนวน</span>
              <span className="flex items-center gap-1">
                <button
                  type="button"
                  aria-label="ลดจำนวน"
                  onClick={() => setQty((value) => Math.max(1, value - 1))}
                  className="flex size-8 items-center justify-center rounded-full border border-line text-ink"
                >
                  <Minus className="size-4" />
                </button>
                <span className="w-8 text-center title-4 text-ink">{qty}</span>
                <button
                  type="button"
                  aria-label="เพิ่มจำนวน"
                  onClick={() =>
                    setQty((value) => Math.min(Math.max(1, available), value + 1))
                  }
                  className="flex size-8 items-center justify-center rounded-full border border-line text-ink"
                >
                  <Plus className="size-4" />
                </button>
              </span>
            </div>

            <button
              type="button"
              disabled={available === 0}
              onClick={() => {
                for (let index = 0; index < qty; index += 1) {
                  addToCart(product.id);
                }
                setAdded(true);
              }}
              className="btn btn-primary w-full"
            >
              {added ? (
                <>
                  <Check className="size-4" />
                  เพิ่มลงตะกร้าแล้ว
                </>
              ) : (
                <>
                  <Bag className="size-4" />
                  หยิบใส่ตะกร้า
                </>
              )}
            </button>

            {added ? (
              <Link href="/cart" className="btn btn-secondary w-full">
                ไปที่ตะกร้า
              </Link>
            ) : null}

            <ul className="flex flex-col gap-2 border-t border-line pt-3">
              <li className="flex items-center gap-2 caption-4 text-muted">
                <Truck className="size-4 shrink-0 text-gold-soft" />
                จัดส่ง 2–3 วัน · ฟรีเมื่อครบ 1,500 บาท
              </li>
              <li className="flex items-center gap-2 caption-4 text-muted">
                <ShieldCheck className="size-4 shrink-0 text-gold-soft" />
                ผู้ขายผ่านการยืนยันจากแพลตฟอร์ม
              </li>
            </ul>
          </div>

          <Notice>
            หน้านี้เป็นต้นแบบการออกแบบ สินค้าและรีวิวเป็นข้อมูลตัวอย่าง
          </Notice>

          <Link
            href="/ai"
            className="card flex items-center gap-2 p-4 transition-colors duration-300 hover:border-gold/40"
          >
            <Sparkle className="size-4 shrink-0 text-gold-soft" />
            <span className="caption-4 text-ink">
              ให้ AI ช่วยเลือกของมงคลให้ตรงจุดประสงค์
            </span>
          </Link>
        </aside>
      </div>
    </div>
  );
}
