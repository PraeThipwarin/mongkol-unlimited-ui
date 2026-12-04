"use client";

import Link from "next/link";
import { ReviewForm } from "@/components/review-form";
import {
  Badge,
  EmptyState,
  Money,
  Notice,
  PageHeader,
  Stars,
} from "@/components/ui";
import { Truck } from "@/components/icons";
import {
  orderFlow,
  orderStatusText,
  useStore,
  type OrderStatus,
} from "@/lib/store";

const tone: Record<OrderStatus, "gold" | "jade" | "clay" | "muted"> = {
  paid: "gold",
  packing: "gold",
  shipped: "jade",
  delivered: "jade",
};

export default function OrdersPage() {
  const { orders, reviewOrder } = useStore();

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-6 md:py-10">
      <PageHeader
        backHref="/account"
        eyebrow="คำสั่งซื้อของฉัน"
        title="ติดตามสถานะการจัดส่ง"
        description="ดูรายการสินค้า ที่อยู่จัดส่ง เลขพัสดุ และรีวิวสินค้าหลังได้รับ"
        action={
          <Link href="/shop" className="btn btn-primary h-9 min-h-0 px-3">
            ช้อปต่อ
          </Link>
        }
      />

      {orders.length === 0 ? (
        <EmptyState
          title="ยังไม่มีคำสั่งซื้อ"
          body="เลือกของมงคลจากร้านค้า แล้วทดลองโฟลว์การสั่งซื้อและการติดตามพัสดุได้ทันที"
          href="/shop"
          action="ไปที่ร้านค้า"
        />
      ) : (
        <div className="flex flex-col gap-3">
          {orders.map((order) => {
            const index = orderFlow.indexOf(order.status);
            return (
              <article key={order.id} className="card p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="caption-5 text-muted">
                      {order.id} · {order.createdAt.slice(0, 10)}
                    </p>
                    <p className="title-3 text-ink">
                      {order.lines.length} รายการ ·{" "}
                      <Money value={order.total} className="title-3" />
                    </p>
                  </div>
                  <Badge tone={tone[order.status]}>
                    {orderStatusText[order.status]}
                  </Badge>
                </div>

                <ul className="mt-3 flex flex-col gap-2 border-t border-line pt-3">
                  {order.lines.map((line) => (
                    <li
                      key={line.productId}
                      className="flex items-center justify-between gap-3"
                    >
                      <span className="body-6 text-muted">
                        {line.name} × {line.qty}
                      </span>
                      <Money
                        value={line.price * line.qty}
                        className="caption-2 shrink-0 text-ink"
                      />
                    </li>
                  ))}
                </ul>

                <div className="mt-3 rounded-xl border border-line bg-surface-raised p-3">
                  <div className="flex gap-1">
                    {orderFlow.map((step, stepIndex) => (
                      <span
                        key={step}
                        className={`h-1 flex-1 rounded-full ${
                          stepIndex <= index ? "bg-gold" : "bg-line"
                        }`}
                      />
                    ))}
                  </div>
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                    <p className="caption-5 inline-flex items-center gap-1 text-muted">
                      <Truck className="size-3.5" />
                      {order.shippingMethod} · {order.payment}
                    </p>
                    <p className="caption-5 text-muted">
                      เลขพัสดุ {order.tracking}
                    </p>
                  </div>
                </div>

                <div className="mt-3 grid gap-1 caption-4 text-muted">
                  <p>ผู้รับ: {order.name} · {order.phone}</p>
                  <p>ที่อยู่: {order.address}</p>
                  {order.note ? <p>หมายเหตุ: {order.note}</p> : null}
                </div>

                <div className="mt-3 border-t border-line pt-3">
                  {order.status === "delivered" ? (
                    order.review ? (
                      <div className="rounded-xl border border-line bg-surface-raised p-4">
                        <p className="caption-3 text-jade">รีวิวสินค้าของคุณ</p>
                        <div className="mt-1">
                          <Stars rating={order.review.rating} />
                        </div>
                        <p className="body-6 mt-1 text-muted">
                          {order.review.text}
                        </p>
                      </div>
                    ) : (
                      <ReviewForm
                        title="รีวิวสินค้าหลังได้รับ"
                        onSubmit={(rating, text) =>
                          reviewOrder(order.id, rating, text)
                        }
                      />
                    )
                  ) : (
                    <p className="caption-5 text-muted">
                      รีวิวจะเปิดให้เขียนเมื่อสถานะเป็น “จัดส่งสำเร็จ”
                      (ทดลองเปลี่ยนได้จากแดชบอร์ดผู้ให้บริการ)
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      <div className="mt-6">
        <Notice>
          คำสั่งซื้อนี้เป็นข้อมูลจำลอง ไม่มีการตัดเงินหรือจัดส่งจริง
          และไม่มีการเรียก API ใด ๆ
        </Notice>
      </div>
    </div>
  );
}
