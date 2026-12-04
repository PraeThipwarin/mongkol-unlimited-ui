"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Badge,
  Field,
  Money,
  Notice,
  PageHeader,
  Stat,
  Stars,
} from "@/components/ui";
import {
  CalendarCheck,
  Camera,
  Check,
  MapPin,
  Upload,
  Wallet,
} from "@/components/icons";
import { products, providers } from "@/lib/mock-data";
import {
  bookingStatusText,
  orderStatusText,
  useStore,
} from "@/lib/store";

const tabs = [
  { id: "overview", label: "ภาพรวม" },
  { id: "profile", label: "โปรไฟล์และราคา" },
  { id: "jobs", label: "คิวและงาน" },
  { id: "stock", label: "สต็อกสินค้า" },
  { id: "orders", label: "คำสั่งซื้อ" },
] as const;

type TabId = (typeof tabs)[number]["id"];

const demoProvider = providers[0];

export default function PartnerDashboardPage() {
  const {
    bookings,
    orders,
    stock,
    advanceBooking,
    addProof,
    advanceOrder,
    setStock,
  } = useStore();

  const [tab, setTab] = useState<TabId>("overview");
  const [displayName, setDisplayName] = useState(demoProvider.name);
  const [area, setArea] = useState(demoProvider.area);
  const [lineId, setLineId] = useState("@chanthra-ruk");
  const [tiktok, setTiktok] = useState("");
  const [price, setPrice] = useState(String(demoProvider.services[0].price));
  const [saved, setSaved] = useState(false);

  const openJobs = bookings.filter(
    (booking) => booking.status !== "done",
  ).length;
  const revenue =
    bookings.reduce((total, booking) => total + booking.price, 0) +
    orders.reduce((total, order) => total + order.total, 0);

  const reviewList = [
    ...demoProvider.reviews,
    ...bookings
      .filter((booking) => booking.review)
      .map((booking) => ({
        name: "ผู้ใช้จากต้นแบบ",
        when: booking.date,
        rating: booking.review?.rating ?? 5,
        text: booking.review?.text ?? "",
      })),
  ];

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-6 md:py-10">
      <PageHeader
        backHref="/partner"
        eyebrow="Provider & Store"
        title="แดชบอร์ดผู้ให้บริการ"
        description="จัดการโปรไฟล์ ราคา คิวงาน หลักฐาน และสต็อกสินค้าในที่เดียว"
        action={
          <Link href="/services" className="btn btn-secondary h-9 min-h-0 px-3">
            ดูหน้าผู้ใช้
          </Link>
        }
      />

      <div className="hide-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
        {tabs.map((entry) => (
          <button
            key={entry.id}
            type="button"
            onClick={() => setTab(entry.id)}
            data-active={tab === entry.id}
            className="chip"
          >
            {entry.label}
          </button>
        ))}
      </div>

      {tab === "overview" ? (
        <div className="mt-4 flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
            <Stat label="งานที่เปิดอยู่" value={String(openJobs)} />
            <Stat label="งานทั้งหมด" value={String(bookings.length)} />
            <Stat
              label="รายได้ (จำลอง)"
              value={`฿${revenue.toLocaleString("en-US")}`}
            />
            <Stat
              label="คะแนนเฉลี่ย"
              value={demoProvider.rating.toFixed(1)}
              note={`${demoProvider.reviewCount} รีวิว`}
            />
          </div>

          <div className="card p-4">
            <div className="flex items-center justify-between gap-2">
              <p className="title-3 text-ink">งานล่าสุด</p>
              <button
                type="button"
                onClick={() => setTab("jobs")}
                className="caption-4 text-gold-soft"
              >
                ดูทั้งหมด →
              </button>
            </div>
            <ul className="mt-2 flex flex-col divide-y divide-line">
              {bookings.slice(0, 3).map((booking) => (
                <li key={booking.id} className="py-2">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="title-4 text-ink">{booking.serviceName}</p>
                      <p className="caption-5 mt-1 text-muted">
                        {booking.date} · {booking.time} น. ·{" "}
                        {booking.mode === "in-person"
                          ? booking.area
                          : booking.channel}
                      </p>
                    </div>
                    <Badge tone="gold">
                      {bookingStatusText[booking.status]}
                    </Badge>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <Notice tone="gold">
            แดชบอร์ดนี้ใช้ข้อมูลจำลองร่วมกับฝั่งลูกค้า
            เมื่อเลื่อนสถานะหรือแนบหลักฐาน ลูกค้าจะเห็นการเปลี่ยนแปลงทันที
          </Notice>
        </div>
      ) : null}

      {tab === "profile" ? (
        <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1fr)_300px]">
          <section className="card flex flex-col gap-4 p-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="ชื่อที่แสดง" htmlFor="d-name">
                <input
                  id="d-name"
                  value={displayName}
                  onChange={(event) => {
                    setDisplayName(event.target.value);
                    setSaved(false);
                  }}
                  className="input"
                />
              </Field>
              <Field label="พื้นที่ให้บริการ" htmlFor="d-area">
                <input
                  id="d-area"
                  value={area}
                  onChange={(event) => {
                    setArea(event.target.value);
                    setSaved(false);
                  }}
                  className="input"
                />
              </Field>
              <Field label="Line ID" htmlFor="d-line">
                <input
                  id="d-line"
                  value={lineId}
                  onChange={(event) => {
                    setLineId(event.target.value);
                    setSaved(false);
                  }}
                  className="input"
                />
              </Field>
              <Field
                label="TikTok"
                hint="เว้นว่างได้หากไม่รับคิวผ่าน TikTok"
                htmlFor="d-tiktok"
              >
                <input
                  id="d-tiktok"
                  value={tiktok}
                  onChange={(event) => {
                    setTiktok(event.target.value);
                    setSaved(false);
                  }}
                  placeholder="@username"
                  className="input"
                />
              </Field>
              <Field label="ราคาเริ่มต้น (บาท)" htmlFor="d-price">
                <input
                  id="d-price"
                  type="number"
                  value={price}
                  onChange={(event) => {
                    setPrice(event.target.value);
                    setSaved(false);
                  }}
                  className="input"
                />
              </Field>
            </div>

            <button
              type="button"
              onClick={() => setSaved(true)}
              className="btn btn-primary w-full sm:w-fit"
            >
              <Check className="size-4" />
              บันทึกโปรไฟล์ (จำลอง)
            </button>
            {saved ? (
              <Notice tone="jade">บันทึกแล้วในต้นแบบนี้</Notice>
            ) : null}
          </section>

          <aside className="flex flex-col gap-3">
            <div className="card p-4">
              <p className="title-3 text-ink">ตัวอย่างที่ลูกค้าเห็น</p>
              <div className="mt-3 rounded-xl border border-line bg-surface-raised p-3">
                <p className="title-3 text-ink">{displayName}</p>
                <p className="caption-4 mt-1 text-muted">
                  {demoProvider.headline}
                </p>
                <p className="caption-4 mt-2 flex items-center gap-1 text-muted">
                  <MapPin className="size-3.5" />
                  {area}
                </p>
                <div className="mt-2 flex items-center justify-between border-t border-line pt-2">
                  <span className="caption-5 text-muted">เริ่มต้น</span>
                  <Money
                    value={Number(price) || 0}
                    className="title-3 text-gold-soft"
                  />
                </div>
              </div>
            </div>
            <Notice>
              การแก้ไขโปรไฟล์ในหน้านี้ไม่กระทบข้อมูลจริง
              และไม่ถูกส่งไปที่ใด
            </Notice>
          </aside>
        </div>
      ) : null}

      {tab === "jobs" ? (
        <div className="mt-4 flex flex-col gap-2">
          {bookings.map((booking) => (
            <article key={booking.id} className="card p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="caption-5 text-muted">
                    {booking.id} · {booking.providerName}
                  </p>
                  <p className="title-3 text-ink">{booking.serviceName}</p>
                  <p className="caption-4 mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-muted">
                    <span className="inline-flex items-center gap-1">
                      <CalendarCheck className="size-3.5" />
                      {booking.date} · {booking.time} น.
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="size-3.5" />
                      {booking.mode === "in-person"
                        ? `${booking.area} · ${booking.venue}`
                        : `${booking.channel} · ${booking.contact}`}
                    </span>
                  </p>
                </div>
                <Badge tone={booking.status === "done" ? "jade" : "gold"}>
                  {bookingStatusText[booking.status]}
                </Badge>
              </div>

              {booking.note ? (
                <p className="body-6 mt-2 rounded-lg border border-line bg-surface-raised px-3 py-2 text-muted">
                  หมายเหตุลูกค้า: {booking.note}
                </p>
              ) : null}

              {booking.proofs.length > 0 ? (
                <div className="mt-2">
                  <p className="caption-3 flex items-center gap-1 text-gold-soft">
                    <Camera className="size-3.5" />
                    หลักฐานที่ส่งแล้ว
                  </p>
                  <ul className="mt-1 flex flex-col gap-1">
                    {booking.proofs.map((proof) => (
                      <li
                        key={`${proof.name}-${proof.at}`}
                        className="caption-5 text-muted"
                      >
                        {proof.name} · {proof.at}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {booking.review ? (
                <div className="mt-2 rounded-lg border border-jade/30 bg-jade/10 px-3 py-2">
                  <Stars rating={booking.review.rating} />
                  <p className="body-6 mt-1 text-muted">{booking.review.text}</p>
                </div>
              ) : null}

              <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-line pt-3">
                <button
                  type="button"
                  onClick={() => advanceBooking(booking.id)}
                  disabled={booking.status === "done"}
                  className="btn btn-primary h-9 min-h-0 px-3"
                >
                  ไปสถานะถัดไป
                </button>
                <label className="btn btn-secondary h-9 min-h-0 cursor-pointer px-3">
                  <Upload className="size-4" />
                  อัปโหลดหลักฐาน
                  <input
                    type="file"
                    className="sr-only"
                    onChange={(event) => {
                      const file = event.target.files?.[0];
                      if (file) {
                        addProof(booking.id, file.name);
                        event.target.value = "";
                      }
                    }}
                  />
                </label>
                <span className="ml-auto caption-4 text-muted">
                  ยอดรวม {booking.price.toLocaleString("en-US")} บาท
                </span>
              </div>
            </article>
          ))}
        </div>
      ) : null}

      {tab === "stock" ? (
        <div className="mt-4">
          <Notice>
            สต็อกที่แก้ไขจะถูกบันทึกในเครื่องและแสดงต่อฝั่งลูกค้าทันที
          </Notice>
          <div className="mt-3 flex flex-col gap-2">
            {products.map((product) => {
              const value = stock[product.id] ?? product.stock;
              return (
                <div
                  key={product.id}
                  className="card flex items-center gap-3 p-3"
                >
                  <div className="min-w-0 flex-1">
                    <p className="title-4 text-ink">{product.name}</p>
                    <p className="caption-5 mt-1 text-muted">
                      {product.category} · {product.seller}
                    </p>
                  </div>
                  <span className="caption-4 shrink-0 text-muted">คงเหลือ</span>
                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      aria-label={`ลดสต็อก ${product.name}`}
                      onClick={() => setStock(product.id, value - 1)}
                      className="flex size-8 items-center justify-center rounded-full border border-line text-ink"
                    >
                      −
                    </button>
                    <input
                      type="number"
                      value={value}
                      onChange={(event) =>
                        setStock(product.id, Number(event.target.value) || 0)
                      }
                      aria-label={`จำนวนสต็อก ${product.name}`}
                      className="input h-9 w-16 min-h-0 text-center"
                    />
                    <button
                      type="button"
                      aria-label={`เพิ่มสต็อก ${product.name}`}
                      onClick={() => setStock(product.id, value + 1)}
                      className="flex size-8 items-center justify-center rounded-full border border-line text-ink"
                    >
                      +
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : null}

      {tab === "orders" ? (
        <div className="mt-4 flex flex-col gap-3">
          <div className="card p-4">
            <p className="title-3 flex items-center gap-2 text-ink">
              <Wallet className="size-4 text-gold-soft" />
              คำสั่งซื้อที่ต้องดูแล
            </p>
            <div className="mt-3 flex flex-col divide-y divide-line">
              {orders.map((order) => (
                <div key={order.id} className="py-2">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p className="title-4 text-ink">{order.id}</p>
                      <p className="caption-5 mt-1 text-muted">
                        {order.name} · {order.phone}
                      </p>
                      <p className="caption-5 mt-1 text-muted">
                        {order.lines
                          .map((line) => `${line.name} × ${line.qty}`)
                          .join(", ")}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge
                        tone={order.status === "delivered" ? "jade" : "gold"}
                      >
                        {orderStatusText[order.status]}
                      </Badge>
                      <button
                        type="button"
                        onClick={() => advanceOrder(order.id)}
                        disabled={order.status === "delivered"}
                        className="btn btn-secondary h-9 min-h-0 px-3"
                      >
                        เลื่อนสถานะ
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card p-4">
            <p className="title-3 text-ink">รีวิวและผลลัพธ์</p>
            <div className="mt-2 flex flex-col gap-2">
              {reviewList.map((review, index) => (
                <div
                  key={`${review.name}-${index}`}
                  className="rounded-xl border border-line p-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="title-4 text-ink">{review.name}</p>
                    <span className="caption-5 text-muted">{review.when}</span>
                  </div>
                  <div className="mt-1">
                    <Stars rating={review.rating} />
                  </div>
                  <p className="body-6 mt-1 text-muted">{review.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
