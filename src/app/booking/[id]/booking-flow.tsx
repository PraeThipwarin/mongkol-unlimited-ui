"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import {
  Badge,
  Field,
  Money,
  Notice,
  PageHeader,
  Stepper,
} from "@/components/ui";
import {
  CalendarCheck,
  Check,
  Clock,
  Flame,
  MapPin,
  MessageCircle,
  Music,
  Video,
} from "@/components/icons";
import {
  serviceKindLabel,
  type Provider,
} from "@/lib/mock-data";
import { useStore } from "@/lib/store";

type Mode = "in-person" | "online";

const slots = ["09:00", "10:30", "13:00", "14:30", "16:00", "17:30"];
const areas = ["กรุงเทพฯ", "นนทบุรี", "ปทุมธานี", "เชียงใหม่", "ขอนแก่น"];
const venues = [
  "สตูดิโอของผู้ให้บริการ",
  "วัดที่คุณสะดวก",
  "บ้านหรือสถานที่ของคุณ",
  "สถานที่อื่น (ระบุในหมายเหตุ)",
];

function servicesFor(provider: Provider, mode: Mode) {
  return provider.services.filter((service) =>
    mode === "online"
      ? service.kind === "online" || service.kind === "vow"
      : service.kind === "in-person" ||
        service.kind === "vow" ||
        service.kind === "ceremony",
  );
}

export function BookingFlow({
  provider,
  initialServiceId,
}: {
  provider: Provider;
  initialServiceId?: string;
}) {
  const router = useRouter();
  const { createBooking } = useStore();

  const initialMode: Mode =
    provider.mode === "online" ? "online" : "in-person";

  const [mode, setMode] = useState<Mode>(initialMode);
  const [serviceId, setServiceId] = useState<string | null>(() => {
    const available = servicesFor(provider, initialMode);
    const preset = available.find((service) => service.id === initialServiceId);
    return preset?.id ?? null;
  });
  const [step, setStep] = useState(0);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [area, setArea] = useState(areas[0]);
  const [venue, setVenue] = useState(venues[0]);
  const [channel, setChannel] = useState(
    provider.onlineChannels[0] ?? "Line",
  );
  const [contact, setContact] = useState("");
  const [note, setNote] = useState("");
  const [urgent, setUrgent] = useState(false);
  const [error, setError] = useState("");

  const services = useMemo(() => servicesFor(provider, mode), [provider, mode]);
  const selected = services.find((service) => service.id === serviceId) ?? null;
  const total = (selected?.price ?? 0) + (urgent ? 300 : 0);
  const channels =
    provider.onlineChannels.length > 0
      ? provider.onlineChannels
      : ["Line", "TikTok", "วิดีโอคอล"];

  function selectMode(next: Mode) {
    setMode(next);
    setServiceId(null);
    setError("");
  }

  function next() {
    if (step === 0) {
      if (!selected) {
        setError("กรุณาเลือกบริการที่ต้องการจอง");
        return;
      }
      setError("");
      setStep(1);
      return;
    }

    if (step === 1) {
      if (!date || !time) {
        setError("กรุณาเลือกวันที่และช่วงเวลา");
        return;
      }
      if (mode === "in-person" && !venue.trim()) {
        setError("กรุณาระบุสถานที่นัดพบ");
        return;
      }
      if (mode === "online" && !contact.trim()) {
        setError("กรุณากรอกไอดีติดต่อสำหรับรับคิวออนไลน์");
        return;
      }
      setError("");
      setStep(2);
      return;
    }

    if (!selected) return;
    createBooking({
      providerId: provider.id,
      providerName: provider.name,
      serviceId: selected.id,
      serviceName: selected.name,
      mode,
      date,
      time,
      area: mode === "in-person" ? area : undefined,
      venue: mode === "in-person" ? venue : undefined,
      channel: mode === "online" ? channel : undefined,
      contact: mode === "online" ? contact.trim() : undefined,
      note: note.trim() || undefined,
      price: total,
      urgent,
    });
    router.push("/bookings");
  }

  return (
    <div className="mx-auto w-full max-w-3xl px-4 pb-32 pt-6 md:py-10">
      <PageHeader
        backHref={`/services/${provider.id}`}
        eyebrow="จองบริการ"
        title={provider.name}
        description="เลือกบริการ กรอกรายละเอียด แล้วตรวจสอบก่อนยืนยัน"
      />

      <Stepper steps={["เลือกบริการ", "รายละเอียด", "ยืนยัน"]} current={step} />

      <div className="mt-5">
        {step === 0 ? (
          <div className="flex flex-col gap-3">
            {provider.mode === "both" ? (
              <div>
                <p className="caption-3 mb-2 text-muted">รูปแบบการปรึกษา</p>
                <div className="grid grid-cols-2 gap-2">
                  {(
                    [
                      {
                        id: "in-person" as Mode,
                        label: "ตัวต่อตัว",
                        detail: "นัดพบในพื้นที่",
                        icon: MapPin,
                      },
                      {
                        id: "online" as Mode,
                        label: "ออนไลน์",
                        detail: "Line / TikTok / วิดีโอคอล",
                        icon: Video,
                      },
                    ] as const
                  ).map((entry) => (
                    <button
                      key={entry.id}
                      type="button"
                      onClick={() => selectMode(entry.id)}
                      className={`card flex flex-col gap-2 p-4 text-left transition-colors duration-300 ${
                        mode === entry.id ? "border-gold" : "hover:border-gold/40"
                      }`}
                    >
                      <span className="flex items-center gap-2 title-4 text-ink">
                        <entry.icon className="size-4" />
                        {entry.label}
                      </span>
                      <span className="caption-5 text-muted">
                        {entry.detail}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            ) : null}

            <div>
              <p className="caption-3 mb-2 text-muted">เลือกบริการ</p>
              <div className="flex flex-col gap-2">
                {services.map((service) => (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => {
                      setServiceId(service.id);
                      setError("");
                    }}
                    className={`card flex flex-col gap-2 p-4 text-left transition-colors duration-300 ${
                      serviceId === service.id
                        ? "border-gold"
                        : "hover:border-gold/40"
                    }`}
                  >
                    <span className="flex items-start justify-between gap-3">
                      <span className="title-3 text-ink">{service.name}</span>
                      <Money
                        value={service.price}
                        className="title-3 shrink-0 text-gold-soft"
                      />
                    </span>
                    <span className="flex flex-wrap items-center gap-2">
                      <Badge tone="muted">
                        {serviceKindLabel[service.kind]}
                      </Badge>
                      <span className="caption-4 inline-flex items-center gap-1 text-muted">
                        <Clock className="size-3.5" />
                        {service.duration}
                      </span>
                      {service.urgent ? (
                        <Badge tone="clay">บริการเร่งด่วน</Badge>
                      ) : null}
                    </span>
                    <span className="body-6 text-muted">
                      {service.description}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : null}

        {step === 1 ? (
          <div className="flex flex-col gap-4">
            <div className="card flex flex-col gap-4 p-4">
              <Field label="วันที่ต้องการ" htmlFor="date">
                <input
                  id="date"
                  type="date"
                  value={date}
                  onChange={(event) => setDate(event.target.value)}
                  className="input"
                />
              </Field>

              <div>
                <p className="caption-1 mb-2 text-ink">ช่วงเวลา</p>
                <div className="flex flex-wrap gap-2">
                  {slots.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTime(slot)}
                      data-active={time === slot}
                      className="chip"
                    >
                      {slot} น.
                    </button>
                  ))}
                </div>
              </div>

              {mode === "in-person" ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="พื้นที่ / โซน" htmlFor="area">
                    <select
                      id="area"
                      value={area}
                      onChange={(event) => setArea(event.target.value)}
                      className="input"
                    >
                      {areas.map((entry) => (
                        <option key={entry} value={entry}>
                          {entry}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field label="สถานที่นัดพบ" htmlFor="venue">
                    <select
                      id="venue"
                      value={venue}
                      onChange={(event) => setVenue(event.target.value)}
                      className="input"
                    >
                      {venues.map((entry) => (
                        <option key={entry} value={entry}>
                          {entry}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <div className="sm:col-span-2">
                    <Notice>
                      นัดตัวต่อตัวจะยืนยันสถานที่อีกครั้งทางโทรศัพท์
                      และมีค่าเดินทางเพิ่มเฉพาะนอกเขตที่แจ้งไว้
                    </Notice>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col gap-4">
                  <div>
                    <p className="caption-1 mb-2 text-ink">
                      ช่องทางติดต่อสำหรับรับคิว
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {channels.map((entry) => (
                        <button
                          key={entry}
                          type="button"
                          onClick={() => setChannel(entry)}
                          data-active={channel === entry}
                          className="chip"
                        >
                          {entry === "Line" ? (
                            <MessageCircle className="size-3.5" />
                          ) : entry === "TikTok" ? (
                            <Music className="size-3.5" />
                          ) : (
                            <Video className="size-3.5" />
                          )}
                          {entry}
                        </button>
                      ))}
                    </div>
                  </div>

                  <Field
                    label={`ไอดี ${channel}`}
                    hint="ใช้สำหรับส่งลิงก์ห้องและยืนยันคิว ตัวอย่าง: @mongkol"
                    htmlFor="contact"
                  >
                    <input
                      id="contact"
                      value={contact}
                      onChange={(event) => setContact(event.target.value)}
                      placeholder="@your-id"
                      className="input"
                    />
                  </Field>

                  <div className="rounded-xl border border-line bg-surface-raised p-4">
                    <p className="caption-3 text-gold-soft">
                      ขั้นตอนการรับคิวออนไลน์
                    </p>
                    <ol className="mt-2 flex flex-col gap-2">
                      {[
                        "ผู้ให้บริการกดยืนยันคิวภายใน 2 ชั่วโมง",
                        `ระบบส่งลิงก์ห้องผ่าน ${channel} ก่อนเวลานัด 15 นาที`,
                        "เข้าMeetตามเวลาที่นัด แล้วปิดงานพร้อมสรุปผล",
                      ].map((item, index) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 body-6 text-muted"
                        >
                          <span className="flex size-5 shrink-0 items-center justify-center rounded-full border border-line caption-5 text-gold-soft">
                            {index + 1}
                          </span>
                          {item}
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              )}

              <Field
                label="หมายเหตุถึงผู้ให้บริการ (ไม่บังคับ)"
                htmlFor="note"
              >
                <textarea
                  id="note"
                  value={note}
                  onChange={(event) => setNote(event.target.value)}
                  placeholder="เล่าสั้น ๆ ว่าอยากถามเรื่องอะไร หรือระบุสถานที่ให้ชัดเจน"
                  className="input"
                />
              </Field>
            </div>

            <label className="card flex cursor-pointer items-start gap-3 p-4">
              <input
                type="checkbox"
                checked={urgent}
                onChange={(event) => setUrgent(event.target.checked)}
                className="mt-0.5 size-4 accent-[#d9a93d]"
              />
              <span>
                <span className="title-4 flex items-center gap-1 text-ink">
                  <Flame className="size-4 text-clay" />
                  ต้องการคิวเร่งด่วน
                </span>
                <span className="caption-4 mt-1 block text-muted">
                  จัดคิวภายใน 24 ชั่วโมง มีค่าบริการเร่งด่วน 300 บาท
                </span>
              </span>
            </label>
          </div>
        ) : null}

        {step === 2 && selected ? (
          <div className="flex flex-col gap-3">
            <div className="card divide-y divide-line">
              {[
                ["บริการ", selected.name],
                ["รูปแบบ", mode === "in-person" ? "ตัวต่อตัว" : "ออนไลน์"],
                ["วันที่", date],
                ["เวลา", `${time} น.`],
                ...(mode === "in-person"
                  ? [
                      ["พื้นที่", area],
                      ["สถานที่", venue],
                    ]
                  : [
                      ["ช่องทาง", channel],
                      ["ไอดีติดต่อ", contact],
                    ]),
                ["หมายเหตุ", note.trim() || "-"],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-start justify-between gap-4 px-4 py-3"
                >
                  <span className="caption-2 text-muted">{label}</span>
                  <span className="body-5 text-right text-ink">{value}</span>
                </div>
              ))}
            </div>

            <div className="card flex flex-col gap-2 p-4">
              <div className="flex items-center justify-between">
                <span className="body-6 text-muted">ค่าบริการ</span>
                <Money value={selected.price} className="title-3 text-ink" />
              </div>
              {urgent ? (
                <div className="flex items-center justify-between">
                  <span className="body-6 text-muted">ค่าด่วน</span>
                  <Money value={300} className="title-3 text-ink" />
                </div>
              ) : null}
              <div className="flex items-center justify-between border-t border-line pt-2">
                <span className="title-3 text-ink">ยอดรวม (จำลอง)</span>
                <Money value={total} className="title-2 text-gold-soft" />
              </div>
            </div>

            <Notice tone="gold">
              หน้านี้เป็นต้นแบบการออกแบบ กดยืนยันแล้วจะบันทึกเฉพาะในเครื่อง
              ไม่มีการชำระเงินหรือส่งข้อมูลออก
            </Notice>
          </div>
        ) : null}

        {error ? (
          <p className="mt-3 rounded-xl border border-clay/40 bg-clay/10 px-3 py-2 body-6 text-clay">
            {error}
          </p>
        ) : null}
      </div>

      <div className="sticky-action px-4">
        <div className="card flex items-center justify-between gap-3 border-gold/30 bg-surface/95 p-3 backdrop-blur-xl">
          <div className="min-w-0">
            <p className="caption-5 text-muted">ยอดรวม (จำลอง)</p>
            <Money value={total} className="title-2 text-gold-soft" />
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {step > 0 ? (
              <button
                type="button"
                onClick={() => setStep((value) => value - 1)}
                className="btn btn-secondary"
              >
                ย้อนกลับ
              </button>
            ) : null}
            <button
              type="button"
              onClick={next}
              disabled={step === 0 && !selected}
              className="btn btn-primary px-4"
            >
              {step === 2 ? (
                <>
                  <Check className="size-4" />
                  ยืนยันการจอง
                </>
              ) : (
                <>
                  ถัดไป
                  <CalendarCheck className="size-4" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      <p className="mt-4 text-center caption-5 text-muted">
        ต้องการเปลี่ยนผู้ให้บริการ?{" "}
        <Link href="/services" className="text-gold-soft">
          กลับไปหน้ารวมบริการ
        </Link>
      </p>
    </div>
  );
}
