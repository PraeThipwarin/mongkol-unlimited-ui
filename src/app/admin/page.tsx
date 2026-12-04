"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Badge,
  Notice,
  PageHeader,
  Stat,
} from "@/components/ui";
import {
  AlertTriangle,
  Check,
  Plus,
  X,
} from "@/components/icons";
import { products, productCategories } from "@/lib/mock-data";
import {
  bookingStatusText,
  orderStatusText,
  roleLabels,
  useStore,
} from "@/lib/store";

const tabs = [
  { id: "overview", label: "ภาพรวม" },
  { id: "approvals", label: "อนุมัติผู้ให้บริการ" },
  { id: "catalog", label: "หมวดหมู่และแท็ก" },
  { id: "operations", label: "การจองและคำสั่งซื้อ" },
  { id: "disputes", label: "ข้อพิพาท" },
] as const;

type TabId = (typeof tabs)[number]["id"];

const seedCategories = [
  ...productCategories.slice(1),
  "ดูดวงตัวต่อตัว",
  "ดูดวงออนไลน์",
  "ฝากแก้บน",
  "จัดพิธีกรรม",
  "งานศพ",
];

export default function AdminPage() {
  const {
    applications,
    bookings,
    orders,
    disputes,
    decideApplication,
    resolveDispute,
    advanceBooking,
    advanceOrder,
  } = useStore();

  const [tab, setTab] = useState<TabId>("overview");
  const [reasons, setReasons] = useState<Record<string, string>>({});
  const [categories, setCategories] = useState(
    seedCategories.map((name) => ({ name, active: true })),
  );
  const [newCategory, setNewCategory] = useState("");

  const pendingApps = applications.filter(
    (application) => application.status === "pending",
  );
  const openDisputes = disputes.filter((dispute) => dispute.status === "open");
  const gmv =
    bookings.reduce((total, booking) => total + booking.price, 0) +
    orders.reduce((total, order) => total + order.total, 0);

  function addCategory() {
    const value = newCategory.trim();
    if (!value) return;
    if (categories.some((entry) => entry.name === value)) return;
    setCategories((current) => [...current, { name: value, active: true }]);
    setNewCategory("");
  }

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-6 md:py-10">
      <PageHeader
        backHref="/account"
        eyebrow="Platform Admin"
        title="ผู้ดูแลระบบ"
        description="ตรวจสอบผู้ให้บริการใหม่ จัดการหมวดหมู่ ติดตามงาน และดูแลข้อพิพาท"
        action={
          <Link href="/" className="btn btn-secondary h-9 min-h-0 px-3">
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
            {entry.id === "approvals" && pendingApps.length > 0
              ? ` (${pendingApps.length})`
              : null}
          </button>
        ))}
      </div>

      {tab === "overview" ? (
        <div className="mt-4 flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
            <Stat label="รออนุมัติ" value={String(pendingApps.length)} />
            <Stat label="การจองทั้งหมด" value={String(bookings.length)} />
            <Stat label="คำสั่งซื้อ" value={String(orders.length)} />
            <Stat label="ข้อพิพาทที่เปิดอยู่" value={String(openDisputes.length)} />
          </div>

          <div className="card p-4">
            <p className="title-3 text-ink">มูลค่ารวมในระบบ (จำลอง)</p>
            <p className="heading-4 mt-1 text-gold-soft">
              ฿{gmv.toLocaleString("en-US")}
            </p>
            <p className="caption-4 mt-1 text-muted">
              รวมค่าบริการจากการจองและยอดคำสั่งซื้อทั้งหมดในข้อมูลตัวอย่าง
            </p>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            <div className="card p-4">
              <p className="title-3 text-ink">รอตรวจสอบ</p>
              <ul className="mt-2 flex flex-col gap-2">
                {pendingApps.length === 0 ? (
                  <li className="caption-4 text-muted">ไม่มีใบสมัครค้าง</li>
                ) : (
                  pendingApps.map((application) => (
                    <li
                      key={application.id}
                      className="rounded-lg border border-line p-3"
                    >
                      <p className="title-4 text-ink">{application.name}</p>
                      <p className="caption-5 mt-1 text-muted">
                        {application.roles
                          .map((role) => roleLabels[role])
                          .join(", ")}{" "}
                        · {application.area}
                      </p>
                    </li>
                  ))
                )}
              </ul>
              <button
                type="button"
                onClick={() => setTab("approvals")}
                className="caption-4 mt-3 text-gold-soft"
              >
                ไปที่หน้าอนุมัติ →
              </button>
            </div>

            <div className="card p-4">
              <p className="title-3 text-ink">ข้อพิพาทล่าสุด</p>
              <ul className="mt-2 flex flex-col gap-2">
                {disputes.length === 0 ? (
                  <li className="caption-4 text-muted">ไม่มีข้อพิพาท</li>
                ) : (
                  disputes.map((dispute) => (
                    <li
                      key={dispute.id}
                      className="rounded-lg border border-line p-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="title-4 text-ink">{dispute.orderId}</p>
                        <Badge
                          tone={dispute.status === "open" ? "clay" : "jade"}
                        >
                          {dispute.status === "open" ? "เปิดอยู่" : "แก้ไขแล้ว"}
                        </Badge>
                      </div>
                      <p className="caption-5 mt-1 text-muted">
                        {dispute.reason}
                      </p>
                    </li>
                  ))
                )}
              </ul>
            </div>
          </div>
        </div>
      ) : null}

      {tab === "approvals" ? (
        <div className="mt-4 flex flex-col gap-3">
          {applications.map((application) => (
            <article key={application.id} className="card p-4">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="caption-5 text-muted">
                    {application.id} · {application.submitted}
                  </p>
                  <p className="title-3 text-ink">{application.name}</p>
                  <p className="caption-4 mt-1 text-muted">
                    {application.phone} · {application.email} ·{" "}
                    {application.area}
                  </p>
                </div>
                <Badge
                  tone={
                    application.status === "approved"
                      ? "jade"
                      : application.status === "rejected"
                        ? "clay"
                        : "gold"
                  }
                >
                  {application.status === "approved"
                    ? "อนุมัติแล้ว"
                    : application.status === "rejected"
                      ? "ปฏิเสธแล้ว"
                      : "รอตรวจสอบ"}
                </Badge>
              </div>

              <div className="mt-2 flex flex-wrap gap-1">
                {application.roles.map((role) => (
                  <Badge key={role} tone="muted">
                    {roleLabels[role]}
                  </Badge>
                ))}
              </div>

              <p className="body-6 mt-2 text-muted">{application.detail}</p>
              {application.fileName ? (
                <p className="caption-5 mt-1 text-gold-soft">
                  ไฟล์แนบ: {application.fileName}
                </p>
              ) : null}

              {application.status === "pending" ? (
                <div className="mt-3 flex flex-col gap-2 border-t border-line pt-3">
                  <textarea
                    value={reasons[application.id] ?? ""}
                    onChange={(event) =>
                      setReasons((current) => ({
                        ...current,
                        [application.id]: event.target.value,
                      }))
                    }
                    placeholder="เหตุผลเมื่อปฏิเสธ (ไม่บังคับ)"
                    className="input"
                  />
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        decideApplication(application.id, "approved")
                      }
                      className="btn btn-primary h-9 min-h-0 px-3"
                    >
                      <Check className="size-4" />
                      อนุมัติ
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        decideApplication(
                          application.id,
                          "rejected",
                          reasons[application.id]?.trim() ||
                            "ข้อมูลยืนยันตัวตนไม่ครบ",
                        )
                      }
                      className="btn btn-secondary h-9 min-h-0 px-3"
                    >
                      <X className="size-4" />
                      ปฏิเสธ
                    </button>
                  </div>
                </div>
              ) : application.reason ? (
                <p className="mt-2 rounded-lg border border-clay/30 bg-clay/10 px-3 py-2 caption-5 text-clay">
                  เหตุผลที่ปฏิเสธ: {application.reason}
                </p>
              ) : null}
            </article>
          ))}

          <Notice>
            การอนุมัติในหน้านี้เปลี่ยนสถานะในเครื่องทันที
            และแสดงผลในหน้าสมัครของผู้ให้บริการ
          </Notice>
        </div>
      ) : null}

      {tab === "catalog" ? (
        <div className="mt-4 flex flex-col gap-3">
          <section className="card p-4">
            <p className="title-3 text-ink">เพิ่มหมวดหมู่ใหม่</p>
            <div className="mt-2 flex flex-col gap-2 sm:flex-row">
              <input
                value={newCategory}
                onChange={(event) => setNewCategory(event.target.value)}
                placeholder="ชื่อหมวดหมู่หรือแท็ก"
                className="input"
              />
              <button
                type="button"
                onClick={addCategory}
                className="btn btn-primary shrink-0"
              >
                <Plus className="size-4" />
                เพิ่ม
              </button>
            </div>
          </section>

          <section className="card p-4">
            <p className="title-3 text-ink">หมวดหมู่ที่ใช้งาน</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.name}
                  type="button"
                  data-active={category.active}
                  onClick={() =>
                    setCategories((current) =>
                      current.map((entry) =>
                        entry.name === category.name
                          ? { ...entry, active: !entry.active }
                          : entry,
                      ),
                    )
                  }
                  className="chip"
                >
                  {category.name}
                </button>
              ))}
            </div>
            <p className="caption-5 mt-3 text-muted">
              แตะเพื่อเปิดหรือปิดการแสดงหมวดหมู่ (จำลอง) ·
              สินค้าในระบบ {products.length} รายการ
            </p>
          </section>
        </div>
      ) : null}

      {tab === "operations" ? (
        <div className="mt-4 flex flex-col gap-3">
          <section className="card p-4">
            <p className="title-3 text-ink">การจอง</p>
            <div className="mt-2 flex flex-col divide-y divide-line">
              {bookings.map((booking) => (
                <div
                  key={booking.id}
                  className="flex flex-wrap items-center justify-between gap-2 py-2"
                >
                  <div>
                    <p className="title-4 text-ink">
                      {booking.id} · {booking.providerName}
                    </p>
                    <p className="caption-5 mt-1 text-muted">
                      {booking.serviceName} · {booking.date} {booking.time}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge
                      tone={booking.status === "done" ? "jade" : "gold"}
                    >
                      {bookingStatusText[booking.status]}
                    </Badge>
                    <button
                      type="button"
                      onClick={() => advanceBooking(booking.id)}
                      disabled={booking.status === "done"}
                      className="btn btn-secondary h-8 min-h-0 px-2 caption-5"
                    >
                      เลื่อนสถานะ
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="card p-4">
            <p className="title-3 text-ink">คำสั่งซื้อ</p>
            <div className="mt-2 flex flex-col divide-y divide-line">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="flex flex-wrap items-center justify-between gap-2 py-2"
                >
                  <div>
                    <p className="title-4 text-ink">{order.id}</p>
                    <p className="caption-5 mt-1 text-muted">
                      {order.name} · ฿{order.total.toLocaleString("en-US")} ·{" "}
                      {order.tracking}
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
                      className="btn btn-secondary h-8 min-h-0 px-2 caption-5"
                    >
                      เลื่อนสถานะ
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      ) : null}

      {tab === "disputes" ? (
        <div className="mt-4 flex flex-col gap-2">
          {disputes.map((dispute) => (
            <article key={dispute.id} className="card p-4">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="caption-5 text-muted">
                    {dispute.id} · เปิดโดย {dispute.openedBy}
                  </p>
                  <p className="title-3 text-ink">{dispute.orderId}</p>
                  <p className="body-6 mt-1 text-muted">{dispute.reason}</p>
                </div>
                <Badge tone={dispute.status === "open" ? "clay" : "jade"}>
                  {dispute.status === "open" ? "เปิดอยู่" : "แก้ไขแล้ว"}
                </Badge>
              </div>
              {dispute.status === "open" ? (
                <div className="mt-3 flex items-center gap-2 border-t border-line pt-3">
                  <AlertTriangle className="size-4 text-clay" />
                  <button
                    type="button"
                    onClick={() => resolveDispute(dispute.id)}
                    className="btn btn-primary h-9 min-h-0 px-3"
                  >
                    บันทึกว่าแก้ไขแล้ว
                  </button>
                </div>
              ) : null}
            </article>
          ))}
          <Notice>
            ข้อพิพาทเป็นข้อมูลตัวอย่างสำหรับทดลองโฟลว์การดูแลลูกค้า
          </Notice>
        </div>
      ) : null}
    </div>
  );
}
