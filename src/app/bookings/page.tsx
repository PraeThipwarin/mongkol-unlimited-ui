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
import {
  CalendarCheck,
  Camera,
  Flame,
  MapPin,
  Sparkle,
} from "@/components/icons";
import {
  bookingFlow,
  bookingStatusText,
  useStore,
  type BookingStatus,
} from "@/lib/store";

const tone: Record<BookingStatus, "gold" | "jade" | "clay" | "muted"> = {
  pending: "gold",
  confirmed: "jade",
  progress: "jade",
  proof: "gold",
  done: "jade",
};

const guidance: Record<BookingStatus, string> = {
  pending: "รอผู้ให้บริการยืนยันคิว โดยปกติภายใน 2 ชั่วโมง",
  confirmed: "ยืนยันแล้ว เตรียมข้อมูลหรือคำถามที่อยากถามไว้ได้เลย",
  progress: "ผู้ให้บริการกำลังดำเนินการตามนัด",
  proof: "มีหลักฐานหน้างานส่งมาแล้ว ตรวจสอบได้ด้านล่าง",
  done: "งานนี้เสร็จสิ้นแล้ว รีวิวเพื่อช่วยให้คนอื่นตัดสินใจได้",
};

export default function BookingsPage() {
  const { bookings, reviewBooking } = useStore();

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-6 md:py-10">
      <PageHeader
        backHref="/account"
        eyebrow="การจองของฉัน"
        title="ติดตามสถานะทุกคิว"
        description="ดูวันเวลา ช่องทางติดต่อ หลักฐานหน้างาน และรีวิวหลังจบงาน"
        action={
          <Link href="/services" className="btn btn-primary h-9 min-h-0 px-3">
            จองเพิ่ม
          </Link>
        }
      />

      {bookings.length === 0 ? (
        <EmptyState
          title="ยังไม่มีการจอง"
          body="เริ่มจากดูบริการที่ตรงกับเรื่องที่อยากถาม แล้วเลือกช่องทางที่สะดวก"
          href="/services"
          action="ดูบริการทั้งหมด"
        />
      ) : (
        <div className="flex flex-col gap-3">
          {bookings.map((booking) => {
            const index = bookingFlow.indexOf(booking.status);
            return (
              <article key={booking.id} className="card p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="caption-5 text-muted">{booking.id}</p>
                    <Link
                      href={`/services/${booking.providerId}`}
                      className="title-3 text-ink hover:text-gold-soft"
                    >
                      {booking.providerName}
                    </Link>
                    <p className="caption-4 text-muted">{booking.serviceName}</p>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <Badge tone={tone[booking.status]}>
                      {bookingStatusText[booking.status]}
                    </Badge>
                    {booking.urgent ? (
                      <Badge tone="clay">
                        <Flame className="size-3" />
                        เร่งด่วน
                      </Badge>
                    ) : null}
                  </div>
                </div>

                <div className="mt-3 grid gap-1 caption-4 text-muted sm:grid-cols-2">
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
                </div>

                <div className="mt-3">
                  <div className="flex gap-1">
                    {bookingFlow.map((step, stepIndex) => (
                      <span
                        key={step}
                        className={`h-1 flex-1 rounded-full ${
                          stepIndex <= index ? "bg-gold" : "bg-line"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="caption-5 mt-2 text-muted">
                    {guidance[booking.status]}
                  </p>
                </div>

                {booking.proofs.length > 0 ? (
                  <div className="mt-3 rounded-xl border border-line bg-surface-raised p-3">
                    <p className="caption-3 flex items-center gap-1 text-gold-soft">
                      <Camera className="size-3.5" />
                      หลักฐานหน้างาน
                    </p>
                    <ul className="mt-2 flex flex-col gap-1">
                      {booking.proofs.map((proof) => (
                        <li
                          key={`${proof.name}-${proof.at}`}
                          className="flex items-center justify-between gap-2 caption-5 text-muted"
                        >
                          <span className="truncate">{proof.name}</span>
                          <span className="shrink-0">{proof.at}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                <div className="mt-3 flex items-center justify-between gap-3 border-t border-line pt-3">
                  <Money value={booking.price} className="title-3 text-ink" />
                  <Link
                    href={`/services/${booking.providerId}`}
                    className="caption-4 text-gold-soft"
                  >
                    ดูโปรไฟล์ผู้ให้บริการ →
                  </Link>
                </div>

                {booking.status === "done" ? (
                  <div className="mt-3">
                    {booking.review ? (
                      <div className="rounded-xl border border-line bg-surface-raised p-4">
                        <p className="caption-3 text-jade">รีวิวของคุณ</p>
                        <div className="mt-1">
                          <Stars rating={booking.review.rating} />
                        </div>
                        <p className="body-6 mt-1 text-muted">
                          {booking.review.text}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          <Link
                            href="/shop"
                            className="btn btn-secondary h-9 min-h-0 px-3"
                          >
                            ของมงคลที่เกี่ยวข้อง
                          </Link>
                          <Link
                            href="/ai"
                            className="btn btn-ghost h-9 min-h-0 px-3"
                          >
                            <Sparkle className="size-4" />
                            ปรึกษา AI ต่อ
                          </Link>
                        </div>
                      </div>
                    ) : (
                      <ReviewForm
                        title="รีวิวหลังจบงาน"
                        onSubmit={(rating, text) =>
                          reviewBooking(booking.id, rating, text)
                        }
                      />
                    )}
                  </div>
                ) : null}
              </article>
            );
          })}
        </div>
      )}

      <div className="mt-6">
        <Notice>
          สถานะในหน้านี้เป็นข้อมูลจำลอง เปลี่ยนได้จากแดชบอร์ดผู้ให้บริการ
          เพื่อทดลองโฟลว์หลักฐานและการรีวิว
        </Notice>
      </div>
    </div>
  );
}
