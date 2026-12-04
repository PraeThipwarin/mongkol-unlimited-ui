import Link from "next/link";
import { ProductCard, ProviderCard } from "@/components/cards";
import { InstallHint } from "@/components/install-hint";
import { Reveal } from "@/components/reveal";
import { TaglineReveal } from "@/components/tagline-reveal";
import { Badge, SectionHead } from "@/components/ui";
import {
  AlertTriangle,
  ArrowRight,
  Camera,
  Clock,
  Compass,
  ShieldCheck,
  Smartphone,
  Sparkle,
  Store,
} from "@/components/icons";
import { products, providers } from "@/lib/mock-data";

const zones = [
  {
    href: "/services",
    icon: Compass,
    title: "บริการสายมูและพิธีกรรม",
    body: "นัดหมอดู ฝากขอพร แก้บน หรือจัดพิธี พร้อมเห็นช่องทางและราคาก่อนจอง",
    tags: ["ตัวต่อตัว", "ออนไลน์ Line / TikTok", "แก้บน", "พิธี"],
  },
  {
    href: "/shop",
    icon: Store,
    title: "หน้าร้านของมงคล",
    body: "หินมงคล เครื่องราง ของไหว้ และชุดพิธีกรรม พร้อมติดตามพัสดุและรีวิว",
    tags: ["หินมงคล", "เครื่องราง", "ของไหว้"],
  },
  {
    href: "/ai",
    icon: Sparkle,
    title: "ผู้ช่วย AI อัจฉริยะ",
    body: "บอกจุดประสงค์และงบ แล้วให้ AI จับคู่บริการหรืออ่านดวงกำเนิดเบื้องต้นให้",
    tags: ["จับคู่บริการ", "Birth Chart"],
  },
];

const trust = [
  { icon: ShieldCheck, label: "ผู้ให้บริการยืนยันตัวตน" },
  { icon: Camera, label: "มีหลักฐานหน้างาน" },
  { icon: Clock, label: "ติดตามสถานะได้ทุกขั้น" },
];

const featured = ["chanthra", "manee", "boonruean"]
  .map((id) => providers.find((provider) => provider.id === id))
  .filter((provider): provider is (typeof providers)[number] =>
    Boolean(provider),
  );

const steps = [
  {
    title: "เลือกโซนที่ใช่",
    body: "บริการสายมู ร้านของมงคล หรือผู้ช่วย AI แยกเส้นทางชัดเจน ไม่ปนกัน",
  },
  {
    title: "กรอกตามประเภทงาน",
    body: "ตัวต่อตัวเลือกพื้นที่และคิว ออนไลน์เลือกช่องทาง Line หรือ TikTok",
  },
  {
    title: "ติดตามจนจบงาน",
    body: "ดูสถานะ หลักฐานรูปหรือวิดีโอ แล้วรีวิวได้เมื่อปิดงาน",
  },
];

export default function Home() {
  return (
    <>
      <section className="mx-auto w-full max-w-6xl px-4 pb-10 pt-8 md:pt-12">
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div>
            <Badge tone="gold">
              <Smartphone className="size-3.5" />
              เว็บแอปบนมือถือ · เพิ่มลงหน้าจอหลักได้
            </Badge>

            <h1 className="heading-1 mt-4 max-w-[720px] text-ink">
              เรื่องมงคล
              <br />
              จัดการได้<span className="text-gold">ในที่เดียว</span>
            </h1>

            <p className="body-3 mt-4 max-w-[560px] text-muted">
              นัดหมอดู ฝากแก้บน จัดพิธี ซื้อของมงคล และปรึกษาผู้ช่วย AI
              พร้อมราคา ช่องทาง และสถานะที่ชัดเจนตั้งแต่ต้น
              ไม่ต้องทักถามทีละร้าน
            </p>

            <div className="mt-6 flex flex-col gap-2 sm:flex-row">
              <Link href="/services" className="btn btn-primary px-4">
                ดูบริการทั้งหมด
                <ArrowRight className="size-4" />
              </Link>
              <Link href="/ai" className="btn btn-secondary px-4">
                <Sparkle className="size-4" />
                ให้ AI ช่วยเลือก
              </Link>
            </div>

            <dl className="mt-6 grid grid-cols-1 gap-2 border-t border-line pt-5 sm:grid-cols-3">
              {trust.map((item) => (
                <div key={item.label} className="flex items-center gap-2">
                  <item.icon className="size-4 shrink-0 text-gold-soft" />
                  <dt className="caption-4 text-muted">{item.label}</dt>
                </div>
              ))}
            </dl>
          </div>

          <div className="flex flex-col gap-3">
            <div className="mx-auto hidden w-[260px] rounded-[2rem] border border-line bg-surface p-2 lg:block">
              <div className="rounded-[1.5rem] bg-night p-3">
                <div className="flex items-center justify-between">
                  <span className="caption-5 text-muted">9:41</span>
                  <span className="flex items-center gap-1">
                    <span className="size-1.5 rounded-full bg-gold" />
                    <span className="size-1.5 rounded-full bg-line" />
                    <span className="size-1.5 rounded-full bg-line" />
                  </span>
                </div>

                <div className="mt-3 rounded-xl border border-gold/30 bg-gold/10 p-3">
                  <p className="caption-5 text-gold-soft">นัดถัดไป</p>
                  <p className="title-3 mt-1 text-ink">อ.จันทรา ฤกษ์ดี</p>
                  <p className="caption-5 mt-1 text-muted">
                    ตัวต่อตัว · 8 ธ.ค. 10:30 น.
                  </p>
                </div>

                <div className="mt-2 flex flex-col gap-1">
                  {[
                    ["ฝากแก้บน", "รอส่งหลักฐาน"],
                    ["ชุดไหว้พระ 9 วัด", "จัดส่งแล้ว"],
                  ].map(([title, status]) => (
                    <div
                      key={title}
                      className="flex items-center justify-between gap-2 rounded-lg border border-line px-2 py-2"
                    >
                      <span className="caption-5 text-ink">{title}</span>
                      <span className="caption-5 text-muted">{status}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-2 grid grid-cols-4 gap-1 rounded-xl border border-line p-2 text-center">
                  {["หน้าแรก", "บริการ", "ร้านค้า", "บัญชี"].map(
                    (label, index) => (
                      <span
                        key={label}
                        className={`caption-5 ${
                          index === 0 ? "text-gold-soft" : "text-muted"
                        }`}
                      >
                        {label}
                      </span>
                    ),
                  )}
                </div>
              </div>
            </div>

            <InstallHint />
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 pb-10">
        <Reveal>
          <div className="card flex flex-col gap-3 border-clay/30 bg-clay/10 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <AlertTriangle className="mt-0.5 size-5 shrink-0 text-clay" />
              <div>
                <p className="title-4 text-ink">ต้องการผู้ทำพิธีภายใน 24 ชั่วโมง</p>
                <p className="caption-4 mt-1 text-muted">
                  ทีมงานและผู้ให้บริการที่รับงานด่วน พร้อมประสานงานตลอดวัน
                </p>
              </div>
            </div>
            <Link
              href="/services?urgent=1"
              className="btn btn-secondary h-9 min-h-0 shrink-0 self-start px-3 sm:self-auto"
            >
              ดูสายด่วน
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </Reveal>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 pb-12">
        <SectionHead
          eyebrow="สามโซนหลัก"
          title="เลือกเส้นทางที่ตรงกับสิ่งที่ต้องการ"
          description="บริการและสินค้าแยกโฟลว์กันชัดเจน เพื่อไม่ให้การจองปะปนกับการช้อปปิ้ง"
        />

        <div className="mt-5 grid gap-3 md:grid-cols-3">
          {zones.map((zone, index) => (
            <Reveal key={zone.href} delay={index * 80}>
              <Link
                href={zone.href}
                className="card flex h-full flex-col gap-4 p-5 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-gold/40"
              >
                <span className="flex size-11 items-center justify-center rounded-xl bg-gold/10 text-gold-soft">
                  <zone.icon className="size-5" />
                </span>
                <div>
                  <p className="title-2 text-ink">{zone.title}</p>
                  <p className="body-6 mt-2 text-muted">{zone.body}</p>
                </div>
                <div className="flex flex-wrap gap-1">
                  {zone.tags.map((tag) => (
                    <Badge key={tag}>{tag}</Badge>
                  ))}
                </div>
                <span className="mt-auto inline-flex items-center gap-1 caption-4 text-gold-soft">
                  เข้าไปดู
                  <ArrowRight className="size-3.5" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 pb-12">
        <SectionHead
          eyebrow="บริการแนะนำ"
          title="ผู้ให้บริการที่ผ่านการยืนยันตัวตน"
          action={
            <Link
              href="/services"
              className="caption-2 inline-flex items-center gap-1 text-gold-soft hover:text-gold"
            >
              ดูทั้งหมด
              <ArrowRight className="size-4" />
            </Link>
          }
        />
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((provider, index) => (
            <Reveal key={provider.id} delay={index * 80}>
              <ProviderCard provider={provider} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 pb-12">
        <SectionHead
          eyebrow="ของมงคล"
          title="คัดตามจุดประสงค์ ไม่ต้องไล่หาทีละร้าน"
          action={
            <Link
              href="/shop"
              className="caption-2 inline-flex items-center gap-1 text-gold-soft hover:text-gold"
            >
              เข้าร้านค้า
              <ArrowRight className="size-4" />
            </Link>
          }
        />
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {products.slice(0, 4).map((product, index) => (
            <Reveal key={product.id} delay={index * 80}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 pb-12">
        <div className="card grid gap-4 p-5 md:grid-cols-[1fr_1fr] md:items-center md:p-8">
          <div>
            <p className="caption-3 uppercase tracking-widest text-gold-soft">
              ผู้ช่วย AI
            </p>
            <h2 className="heading-5 mt-2 text-ink">
              ยังไม่แน่ใจว่าเหมาะกับอะไร ให้เริ่มจากคำถามสั้น ๆ
            </h2>
            <p className="body-6 mt-2 text-muted">
              AI ช่วยจับคู่บริการและสินค้าจากงบ พื้นที่ และความเร่งด่วน
              หรือจะอ่านดวงกำเนิดเบื้องต้นก่อนก็ได้
            </p>
            <Link href="/ai" className="btn btn-primary mt-4 w-fit">
              <Sparkle className="size-4" />
              เริ่มคุยกับ AI
            </Link>
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            <Link
              href="/ai"
              className="rounded-xl border border-line bg-surface-raised p-4 transition-colors duration-300 hover:border-gold/40"
            >
              <p className="title-4 text-ink">AI จับคู่บริการ</p>
              <p className="caption-5 mt-1 text-muted">
                กรอกจุดประสงค์ งบ และพื้นที่ รับผลพร้อมเหตุผล
              </p>
            </Link>
            <Link
              href="/ai"
              className="rounded-xl border border-line bg-surface-raised p-4 transition-colors duration-300 hover:border-gold/40"
            >
              <p className="title-4 text-ink">Birth Chart เบื้องต้น</p>
              <p className="caption-5 mt-1 text-muted">
                วัน เวลา และสถานที่เกิด สู่การอ่านธาตุและเลขชีวิต
              </p>
            </Link>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-surface/40 py-12">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-5 px-4">
          <p className="caption-3 uppercase tracking-widest text-gold-soft">
            หลักคิดของเรา
          </p>
          <TaglineReveal
            lines={[
              "มงคลไม่จำกัดอยู่ที่ฤกษ์",
              "แต่อยู่ที่การเลือกของคนที่ลงมือทำ",
            ]}
          />
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-12">
        <SectionHead
          eyebrow="เริ่มต้นง่าย"
          title="สามขั้นตอนก่อนได้คำตอบ"
        />
        <ol className="mt-5 grid gap-3 md:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.title} className="card flex flex-col gap-3 p-5">
              <span className="caption-3 flex size-8 items-center justify-center rounded-full border border-line text-gold-soft">
                {index + 1}
              </span>
              <p className="title-2 text-ink">{step.title}</p>
              <p className="body-6 text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
