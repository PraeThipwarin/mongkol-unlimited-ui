"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { ProductCard } from "@/components/cards";
import { EmptyState, Notice, PageHeader } from "@/components/ui";
import { Search, Sparkle } from "@/components/icons";
import {
  productCategories,
  products,
  purposes,
} from "@/lib/mock-data";

export function ShopView() {
  const params = useSearchParams();
  const [category, setCategory] = useState(
    params.get("cat") ?? productCategories[0],
  );
  const [purpose, setPurpose] = useState(params.get("purpose") ?? "ทุกจุดประสงค์");
  const [query, setQuery] = useState("");

  const result = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return products.filter((product) => {
      if (category !== productCategories[0] && product.category !== category) {
        return false;
      }
      if (purpose !== "ทุกจุดประสงค์" && !product.purpose.includes(purpose)) {
        return false;
      }
      if (normalized) {
        const haystack = [
          product.name,
          product.seller,
          product.description,
          ...product.purpose,
          product.category,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(normalized)) return false;
      }
      return true;
    });
  }, [category, purpose, query]);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6 md:py-10">
      <PageHeader
        eyebrow="Sacred Goods"
        title="หน้าร้านของมงคล"
        description="เลือกตามจุดประสงค์ ไม่ต้องไล่หาทีละร้าน พร้อมรีวิวและสถานะพัสดุ"
        action={
          <Link href="/cart" className="btn btn-secondary h-9 min-h-0 px-3">
            ดูตะกร้า
          </Link>
        }
      />

      <div className="card flex flex-col gap-4 p-4">
        <label className="flex items-center gap-2 rounded-xl border border-line bg-input px-3">
          <Search className="size-4 shrink-0 text-muted" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="ค้นหาสินค้า จุดประสงค์ หรือร้านค้า"
            className="h-11 w-full bg-transparent body-6 text-ink outline-none placeholder:text-muted/70"
          />
        </label>

        <div className="hide-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
          {productCategories.map((entry) => (
            <button
              key={entry}
              type="button"
              onClick={() => setCategory(entry)}
              data-active={category === entry}
              className="chip"
            >
              {entry}
            </button>
          ))}
        </div>

        <div className="grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
          <select
            aria-label="กรองตามจุดประสงค์"
            value={purpose}
            onChange={(event) => setPurpose(event.target.value)}
            className="input"
          >
            <option>ทุกจุดประสงค์</option>
            {purposes.map((entry) => (
              <option key={entry} value={entry}>
                {entry}
              </option>
            ))}
          </select>
          <p className="caption-4 text-muted sm:text-right">
            พบ {result.length} รายการ
          </p>
        </div>
      </div>

      <div className="mt-5">
        {result.length > 0 ? (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {result.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="ยังไม่พบสินค้าที่ตรงเงื่อนไข"
            body="ลองล้างตัวกรองหรือให้ AI ช่วยแนะนำของมงคลจากจุดประสงค์ของคุณ"
            href="/ai"
            action="ให้ AI ช่วยเลือก"
          />
        )}
      </div>

      <div className="mt-6 flex flex-col gap-2">
        <Notice>
          สินค้าและรีวิวทั้งหมดเป็นข้อมูลตัวอย่าง การกดหยิบใส่ตะกร้า
          และชำระเงินไม่มีการตัดเงินจริง
        </Notice>
        <Link
          href="/ai"
          className="card flex items-center justify-between gap-3 p-4 transition-colors duration-300 hover:border-gold/40"
        >
          <span>
            <span className="title-4 flex items-center gap-1 text-ink">
              <Sparkle className="size-4 text-gold-soft" />
              ไม่แน่ใจว่าเหมาะกับอะไร
            </span>
            <span className="caption-4 mt-1 block text-muted">
              ให้ AI ช่วยจับคู่ของมงคลกับจุดประสงค์และงบประมาณของคุณ
            </span>
          </span>
          <span className="caption-4 shrink-0 text-gold-soft">ลองเลย →</span>
        </Link>
      </div>
    </div>
  );
}
