import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Badge,
  Money,
  Notice,
  PageHeader,
  Stars,
} from "@/components/ui";
import {
  ArrowRight,
  CalendarCheck,
  Check,
  Clock,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkle,
  Video,
} from "@/components/icons";
import {
  providers,
  serviceKindLabel,
  type Service,
} from "@/lib/mock-data";

export function generateStaticParams() {
  return providers.map((provider) => ({ id: provider.id }));
}

export default async function ProviderPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const provider = providers.find((entry) => entry.id === id);
  if (!provider) notFound();

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6 md:py-10">
      <PageHeader
        backHref="/services"
        eyebrow="โปรไฟล์ผู้ให้บริการ"
        title={provider.name}
        description={provider.headline}
      />

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="flex flex-col gap-4">
          <section className="card p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex size-14 items-center justify-center rounded-full bg-surface-raised text-gold-soft">
                  <Sparkle className="size-6" />
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="title-2 text-ink">{provider.name}</p>
                    {provider.verified ? (
                      <Badge tone="jade">
                        <ShieldCheck className="size-3" />
                        ยืนยันตัวตนแล้ว
                      </Badge>
                    ) : null}
                  </div>
                  <p className="caption-4 mt-1 text-muted">
                    {provider.headline}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <Stars rating={provider.rating} count={provider.reviewCount} />
                <p className="caption-5 mt-1 text-muted">
                  ประสบการณ์ {provider.years} ปี
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <Badge tone="gold">
                <MapPin className="size-3" />
                {provider.area}
              </Badge>
              {provider.mode !== "in-person" ? (
                <Badge>
                  <Video className="size-3" />
                  {provider.onlineChannels.join(" / ")}
                </Badge>
              ) : (
                <Badge>
                  <MapPin className="size-3" />
                  เฉพาะนัดตัวต่อตัว
                </Badge>
              )}
              <Badge>
                <Clock className="size-3" />
                {provider.responseTime}
              </Badge>
            </div>

            <p className="body-6 mt-4 text-muted">{provider.bio}</p>

            <div className="mt-4 flex flex-wrap gap-1">
              {provider.specialties.map((specialty) => (
                <span
                  key={specialty}
                  className="rounded-full border border-line px-2 py-1 caption-5 text-muted"
                >
                  {specialty}
                </span>
              ))}
            </div>
          </section>

          <section>
            <h2 className="heading-6 text-ink">บริการและแพ็กเกจ</h2>
            <p className="caption-4 mt-1 text-muted">
              ราคาที่เห็นคือราคาสุดท้าย ไม่มีค่าใช้จ่ายเพิ่มภายหลัง
            </p>

            <div className="mt-3 flex flex-col gap-2">
              {provider.services.map((service: Service) => (
                <article
                  key={service.id}
                  className="card flex flex-col gap-3 p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="title-3 text-ink">{service.name}</p>
                        {service.urgent ? (
                          <Badge tone="clay">รับงานด่วน</Badge>
                        ) : null}
                      </div>
                      <div className="mt-1 flex flex-wrap items-center gap-2">
                        <Badge tone="muted">
                          {serviceKindLabel[service.kind]}
                        </Badge>
                        <span className="caption-4 inline-flex items-center gap-1 text-muted">
                          <Clock className="size-3.5" />
                          {service.duration}
                        </span>
                      </div>
                    </div>
                    <Money
                      value={service.price}
                      className="title-2 shrink-0 text-gold-soft"
                    />
                  </div>

                  <p className="body-6 text-muted">{service.description}</p>

                  <Link
                    href={`/booking/${provider.id}?service=${service.id}`}
                    className="btn btn-secondary w-fit"
                  >
                    เลือกบริการนี้
                    <ArrowRight className="size-4" />
                  </Link>
                </article>
              ))}
            </div>
          </section>

          <section>
            <h2 className="heading-6 text-ink">
              รีวิวจากผู้ใช้ ({provider.reviewCount})
            </h2>
            <div className="mt-3 flex flex-col gap-2">
              {provider.reviews.map((review) => (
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
          <div className="card p-4">
            <p className="title-3 text-ink">จองแล้วได้อะไร</p>
            <ul className="mt-3 flex flex-col gap-2">
              {[
                "เลือกวันและเวลาที่ว่างได้เอง",
                "เห็นช่องทางและสถานที่ก่อนยืนยัน",
                "ติดตามสถานะและหลักฐานหลังจบงาน",
                "รีวิวได้เมื่อปิดงานแล้ว",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 body-6 text-muted"
                >
                  <Check className="mt-0.5 size-4 shrink-0 text-jade" />
                  {item}
                </li>
              ))}
            </ul>
            <Link
              href={`/booking/${provider.id}`}
              className="btn btn-primary mt-4 w-full"
            >
              <CalendarCheck className="size-4" />
              เริ่มจอง
            </Link>
            {provider.onlineChannels.includes("Line") ? (
              <p className="caption-5 mt-2 flex items-center justify-center gap-1 text-muted">
                <MessageCircle className="size-3.5" />
                รับคิวออนไลน์ผ่าน Line
              </p>
            ) : null}
          </div>

          <Notice>
            โปรไฟล์นี้เป็นข้อมูลตัวอย่างสำหรับต้นแบบ
            การกดจองจะบันทึกเฉพาะในเครื่องของคุณ
          </Notice>
        </aside>
      </div>
    </div>
  );
}
