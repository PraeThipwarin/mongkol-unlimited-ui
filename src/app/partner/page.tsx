"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Badge,
  Field,
  Notice,
  PageHeader,
} from "@/components/ui";
import {
  CalendarCheck,
  Check,
  Compass,
  Flame,
  MapPin,
  Store,
  Upload,
  Video,
} from "@/components/icons";
import {
  roleLabels,
  useStore,
  type RoleKind,
} from "@/lib/store";

const roleOptions: {
  id: RoleKind;
  icon: typeof Compass;
  body: string;
}[] = [
  {
    id: "reading-in-person",
    icon: MapPin,
    body: "เปิดรับคิวตามพื้นที่และสถานที่ที่คุณกำหนด",
  },
  {
    id: "reading-online",
    icon: Video,
    body: "รับคิวผ่าน Line, TikTok หรือวิดีโอคอล",
  },
  {
    id: "vow",
    icon: Flame,
    body: "รับฝากขอพรและแก้บน พร้อมส่งหลักฐานหน้างาน",
  },
  {
    id: "ceremony",
    icon: CalendarCheck,
    body: "รับจัดพิธี งานมงคล และงานเร่งด่วน 24 ชั่วโมง",
  },
  {
    id: "shop",
    icon: Store,
    body: "ขายหินมงคล เครื่องราง ของไหว้ และชุดพิธีกรรม",
  },
];

const statusTone = {
  pending: "gold",
  approved: "jade",
  rejected: "clay",
} as const;

export default function PartnerPage() {
  const { applications, submitApplication } = useStore();

  const [roles, setRoles] = useState<RoleKind[]>([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [area, setArea] = useState("");
  const [detail, setDetail] = useState("");
  const [fileName, setFileName] = useState<string | undefined>(undefined);
  const [confirmed, setConfirmed] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  function toggleRole(role: RoleKind) {
    setRoles((current) =>
      current.includes(role)
        ? current.filter((entry) => entry !== role)
        : [...current, role],
    );
  }

  function submit() {
    if (roles.length === 0) {
      setError("กรุณาเลือกอย่างน้อย 1 บทบาทที่ต้องการสมัคร");
      return;
    }
    if (
      !name.trim() ||
      !phone.trim() ||
      !email.trim() ||
      !area.trim() ||
      !detail.trim()
    ) {
      setError("กรุณากรอกข้อมูลให้ครบทุกช่อง");
      return;
    }
    if (!confirmed) {
      setError("กรุณายืนยันว่าข้อมูลที่ส่งเป็นความจริง");
      return;
    }
    submitApplication({
      name: name.trim(),
      roles,
      phone: phone.trim(),
      email: email.trim(),
      area: area.trim(),
      detail: detail.trim(),
      fileName,
    });
    setError("");
    setSuccess(true);
    setConfirmed(false);
    setFileName(undefined);
  }

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-6 md:py-10">
      <PageHeader
        backHref="/account"
        eyebrow="Partner Onboarding"
        title="สมัครเป็นผู้ให้บริการหรือร้านค้า"
        description="เลือกบทบาท กรอกข้อมูล และแนบหลักฐานเพื่อให้ทีมงานตรวจสอบ (ขั้นตอนจำลอง)"
      />

      {success ? (
        <Notice tone="jade">
          ส่งใบสมัครเรียบร้อยแล้ว สถานะจะแสดงเป็น “รออนุมัติ”
          และทีมงานจะตรวจสอบภายใน 3 วันทำการ (จำลอง)
        </Notice>
      ) : null}

      <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1fr)_300px]">
        <section className="card flex flex-col gap-4 p-4">
          <div>
            <p className="title-3 text-ink">1. เลือกบทบาท</p>
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              {roleOptions.map((role) => {
                const active = roles.includes(role.id);
                return (
                  <button
                    key={role.id}
                    type="button"
                    onClick={() => toggleRole(role.id)}
                    aria-pressed={active}
                    className={`flex items-start gap-2 rounded-xl border p-3 text-left transition-colors duration-300 ${
                      active
                        ? "border-gold bg-gold/10"
                        : "border-line hover:border-gold/40"
                    }`}
                  >
                    <role.icon
                      className={`mt-0.5 size-4 shrink-0 ${
                        active ? "text-gold-soft" : "text-muted"
                      }`}
                    />
                    <span>
                      <span className="title-4 block text-ink">
                        {roleLabels[role.id]}
                      </span>
                      <span className="caption-5 mt-1 block text-muted">
                        {role.body}
                      </span>
                    </span>
                    {active ? (
                      <Check className="ml-auto mt-0.5 size-4 shrink-0 text-gold-soft" />
                    ) : null}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="title-3 text-ink">2. ข้อมูลผู้สมัคร</p>
            <div className="mt-2 grid gap-4 sm:grid-cols-2">
              <Field label="ชื่อที่ใช้แสดง" htmlFor="p-name">
                <input
                  id="p-name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="เช่น อ.จันทรา ฤกษ์ดี"
                  className="input"
                />
              </Field>
              <Field label="เบอร์โทรศัพท์" htmlFor="p-phone">
                <input
                  id="p-phone"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  placeholder="08x-xxx-xxxx"
                  className="input"
                />
              </Field>
              <Field label="อีเมล" htmlFor="p-email">
                <input
                  id="p-email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@example.com"
                  className="input"
                />
              </Field>
              <Field label="พื้นที่ให้บริการ" htmlFor="p-area">
                <input
                  id="p-area"
                  value={area}
                  onChange={(event) => setArea(event.target.value)}
                  placeholder="เช่น กรุงเทพฯ / ออนไลน์"
                  className="input"
                />
              </Field>
            </div>
            <div className="mt-4">
              <Field
                label="รายละเอียดประสบการณ์"
                hint="เล่าสั้น ๆ ถึงสายศาสตร์ ช่องทาง หรือสินค้าที่คุณขาย"
                htmlFor="p-detail"
              >
                <textarea
                  id="p-detail"
                  value={detail}
                  onChange={(event) => setDetail(event.target.value)}
                  className="input"
                />
              </Field>
            </div>
          </div>

          <div>
            <p className="title-3 text-ink">3. หลักฐานยืนยันตัวตน</p>
            <p className="caption-4 mt-1 text-muted">
              แนบไฟล์ตัวอย่าง เช่น บัตรประชาชนหรือใบรับรองร้านค้า (ไม่มีการอัปโหลดจริง)
            </p>
            <label className="btn btn-secondary mt-2 w-fit cursor-pointer">
              <Upload className="size-4" />
              {fileName ?? "แนบไฟล์"}
              <input
                type="file"
                className="sr-only"
                onChange={(event) =>
                  setFileName(event.target.files?.[0]?.name)
                }
              />
            </label>
            {fileName ? (
              <p className="caption-5 mt-2 text-jade">เลือกไฟล์: {fileName}</p>
            ) : null}
          </div>

          <label className="flex cursor-pointer items-start gap-2 rounded-xl border border-line bg-surface-raised p-3">
            <input
              type="checkbox"
              checked={confirmed}
              onChange={(event) => setConfirmed(event.target.checked)}
              className="mt-0.5 size-4 accent-[#d9a93d]"
            />
            <span className="caption-4 text-muted">
              ข้าพเจ้ายืนยันว่าข้อมูลที่ส่งเป็นความจริง
              และยินยอมให้ทีมงานตรวจสอบก่อนเปิดใช้งาน
            </span>
          </label>

          {error ? (
            <p className="rounded-xl border border-clay/40 bg-clay/10 px-3 py-2 body-6 text-clay">
              {error}
            </p>
          ) : null}

          <button
            type="button"
            onClick={submit}
            className="btn btn-primary w-full sm:w-fit"
          >
            ส่งใบสมัคร (จำลอง)
          </button>
        </section>

        <aside className="flex flex-col gap-3">
          <div className="card p-4">
            <p className="title-3 text-ink">ขั้นตอนการอนุมัติ</p>
            <ol className="mt-3 flex flex-col gap-3">
              {[
                "ส่งข้อมูลและหลักฐานยืนยันตัวตน",
                "ทีมงานตรวจสอบภายใน 3 วันทำการ",
                "เปิดใช้งานโปรไฟล์และเริ่มรับงาน",
              ].map((step, index) => (
                <li key={step} className="flex items-start gap-2">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full border border-line caption-5 text-gold-soft">
                    {index + 1}
                  </span>
                  <span className="body-6 text-muted">{step}</span>
                </li>
              ))}
            </ol>
            <Link
              href="/partner/dashboard"
              className="btn btn-secondary mt-4 w-full"
            >
              ไปที่แดชบอร์ด (ตัวอย่าง)
            </Link>
          </div>

          <div className="card p-4">
            <p className="title-3 text-ink">ใบสมัครของฉัน</p>
            <div className="mt-2 flex flex-col gap-2">
              {applications.map((application) => (
                <div
                  key={application.id}
                  className="rounded-xl border border-line p-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="title-4 text-ink">{application.name}</p>
                    <Badge tone={statusTone[application.status]}>
                      {application.status === "pending"
                        ? "รออนุมัติ"
                        : application.status === "approved"
                          ? "อนุมัติแล้ว"
                          : "ไม่ผ่าน"}
                    </Badge>
                  </div>
                  <p className="caption-5 mt-1 text-muted">
                    {application.id} · {application.submitted}
                  </p>
                  <p className="caption-5 mt-1 text-muted">
                    {application.roles
                      .map((role) => roleLabels[role])
                      .join(", ")}
                  </p>
                  {application.reason ? (
                    <p className="caption-5 mt-2 text-clay">
                      เหตุผล: {application.reason}
                    </p>
                  ) : null}
                </div>
              ))}
            </div>
            <p className="caption-5 mt-2 text-muted">
              เปลี่ยนสถานะได้จากหน้าผู้ดูแลระบบ
            </p>
          </div>

          <Notice>
            การยืนยันตัวตนและสถานะในหน้านี้เป็นข้อมูลจำลอง
            ไม่มีการอัปโหลดไฟล์หรือส่งข้อมูลออกจากเครื่อง
          </Notice>
        </aside>
      </div>
    </div>
  );
}
