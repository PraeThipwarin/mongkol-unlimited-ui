"use client";

import Link from "next/link";
import {
  EmptyState,
  Money,
  Notice,
  PageHeader,
} from "@/components/ui";
import { Minus, Plus, Trash, Truck } from "@/components/icons";
import { products } from "@/lib/mock-data";
import { useStore } from "@/lib/store";

export default function CartPage() {
  const { cart, setQty, removeLine, cartTotal, cartCount } = useStore();
  const shipping = cartTotal >= 1500 || cartCount === 0 ? 0 : 50;
  const lines = cart
    .map((line) => ({
      line,
      product: products.find((entry) => entry.id === line.productId),
    }))
    .filter((entry) => entry.product);

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-6 md:py-10">
      <PageHeader
        backHref="/shop"
        eyebrow="ตะกร้าสินค้า"
        title={`สินค้าในตะกร้า (${cartCount})`}
        description="ตรวจสอบจำนวนและยอดรวมก่อนไปที่หน้าชำระเงินจำลอง"
      />

      {lines.length === 0 ? (
        <EmptyState
          title="ตะกร้ายังว่าง"
          body="เลือกของมงคลตามจุดประสงค์ หรือให้ AI ช่วยแนะนำก่อนก็ได้"
          href="/shop"
          action="ไปที่ร้านค้า"
        />
      ) : (
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="flex flex-col gap-2">
            {lines.map(({ line, product }) => {
              if (!product) return null;
              return (
                <article key={line.productId} className="card flex gap-3 p-3">
                  <div className="flex size-16 shrink-0 items-center justify-center rounded-lg bg-surface-raised">
                    <Truck className="size-6 text-gold/60" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <Link
                      href={`/shop/${product.id}`}
                      className="title-3 block text-ink hover:text-gold-soft"
                    >
                      {product.name}
                    </Link>
                    <p className="caption-4 text-muted">{product.seller}</p>
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <span className="flex items-center gap-1">
                        <button
                          type="button"
                          aria-label="ลดจำนวน"
                          onClick={() => setQty(product.id, line.qty - 1)}
                          className="flex size-8 items-center justify-center rounded-full border border-line text-ink"
                        >
                          <Minus className="size-3.5" />
                        </button>
                        <span className="w-7 text-center caption-2 text-ink">
                          {line.qty}
                        </span>
                        <button
                          type="button"
                          aria-label="เพิ่มจำนวน"
                          onClick={() =>
                            setQty(
                              product.id,
                              Math.min(product.stock, line.qty + 1),
                            )
                          }
                          className="flex size-8 items-center justify-center rounded-full border border-line text-ink"
                        >
                          <Plus className="size-3.5" />
                        </button>
                      </span>
                      <Money
                        value={product.price * line.qty}
                        className="title-3 text-ink"
                      />
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeLine(product.id)}
                    aria-label={`นำ ${product.name} ออกจากตะกร้า`}
                    className="flex size-8 shrink-0 items-center justify-center rounded-full text-muted hover:bg-surface-raised hover:text-clay"
                  >
                    <Trash className="size-4" />
                  </button>
                </article>
              );
            })}

            <Link
              href="/shop"
              className="caption-2 mt-1 text-gold-soft hover:text-gold"
            >
              ← เลือกสินค้าเพิ่ม
            </Link>
          </div>

          <aside className="flex flex-col gap-3">
            <div className="card p-4">
              <p className="title-3 text-ink">สรุปคำสั่งซื้อ</p>
              <dl className="mt-3 flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <dt className="body-6 text-muted">ยอดรวมสินค้า</dt>
                  <dd>
                    <Money value={cartTotal} className="body-5 text-ink" />
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="body-6 text-muted">ค่าจัดส่ง</dt>
                  <dd>
                    <Money value={shipping} className="body-5 text-ink" />
                  </dd>
                </div>
                <div className="flex items-center justify-between border-t border-line pt-2">
                  <dt className="title-3 text-ink">ยอดสุทธิ</dt>
                  <dd>
                    <Money
                      value={cartTotal + shipping}
                      className="title-2 text-gold-soft"
                    />
                  </dd>
                </div>
              </dl>
              <Link href="/checkout" className="btn btn-primary mt-4 w-full">
                ไปที่หน้าชำระเงิน
              </Link>
              <p className="caption-5 mt-2 text-center text-muted">
                ชำระเงินเป็นขั้นตอนจำลอง ไม่มีการตัดเงิน
              </p>
            </div>

            {cartTotal < 1500 ? (
              <Notice tone="gold">
                เพิ่มอีก{" "}
                <Money value={1500 - cartTotal} className="text-gold-soft" />{" "}
                เพื่อรับส่งฟรี
              </Notice>
            ) : (
              <Notice tone="jade">คุณได้รับสิทธิ์จัดส่งฟรีแล้ว</Notice>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}
