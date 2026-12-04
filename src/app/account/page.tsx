import Link from "next/link";
import { InstallHint } from "@/components/install-hint";
import { Badge, Notice, PageHeader } from "@/components/ui";
import {
  ArrowRight,
  Bag,
  CalendarCheck,
  ClipboardList,
  ShieldCheck,
  Smartphone,
  Store,
  User,
} from "@/components/icons";

const shortcuts = [
  {
    href: "/bookings",
    icon: CalendarCheck,
    title: "การจองของฉัน",
    body: "ติดตามสถานะ หลักฐานหน้างาน และรีวิว",
  },
  {
    href: "/orders",
    icon: Bag,
    title: "คำสั่งซื้อของฉัน",
    body: "ดูเลขพัสดุ สถานะจัดส่ง และรีวิวสินค้า",
  },
  {
    href: "/cart",
    icon: Store,
    title: "ตะกร้าสินค้า",
    body: "กลับไปทำรายการที่ค้างไว้ให้เสร็จ",
  },
  {
    href: "/ai",
    icon: Smartphone,
    title: "ผู้ช่วย AI",
    body: "จับคู่บริการหรืออ่านดวงกำเนิดเบื้องต้น",
  },
];

export default function AccountPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-6 md:py-10">
      <PageHeader
        eyebrow="บัญชีของฉัน"
        title="จัดการทุกอย่างในที่เดียว"
        description="ข้อมูลบัญชีนี้เป็นตัวอย่างสำหรับต้นแบบ ยังไม่มีการเข้าสู่ระบบจริง"
      />

      <section className="card flex items-center gap-4 p-4">
        <span className="flex size-14 items-center justify-center rounded-full bg-surface-raised text-gold-soft">
          <User className="size-6" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="title-2 text-ink">ฐิติวรินทร์ ใจดี</p>
            <Badge tone="jade">
              <ShieldCheck className="size-3" />
              บัญชีตัวอย่าง
            </Badge>
          </div>
          <p className="caption-4 mt-1 text-muted">
            thitiwarin@example.com · 081-234-5678
          </p>
        </div>
      </section>

      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {shortcuts.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="card flex items-start gap-3 p-4 transition-colors duration-300 hover:border-gold/40"
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-gold/10 text-gold-soft">
              <item.icon className="size-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="title-3 block text-ink">{item.title}</span>
              <span className="caption-4 mt-1 block text-muted">
                {item.body}
              </span>
            </span>
            <ArrowRight className="mt-1 size-4 shrink-0 text-muted" />
          </Link>
        ))}
      </div>

      <div className="mt-6 grid gap-3 md:grid-cols-2">
        <section className="card flex flex-col gap-3 p-4">
          <p className="title-3 flex items-center gap-2 text-ink">
            <ClipboardList className="size-4 text-gold-soft" />
            สำหรับผู้ให้บริการและร้านค้า
          </p>
          <p className="body-6 text-muted">
            สมัครเป็นผู้ให้บริการ ตรวจสอบสถานะใบสมัคร
            หรือเข้าจัดการคิวและสต็อกสินค้าของคุณ
          </p>
          <div className="flex flex-wrap gap-2">
            <Link href="/partner" className="btn btn-secondary h-9 min-h-0 px-3">
              สมัครผู้ให้บริการ
            </Link>
            <Link
              href="/partner/dashboard"
              className="btn btn-primary h-9 min-h-0 px-3"
            >
              แดชบอร์ด
            </Link>
          </div>
        </section>

        <InstallHint />
      </div>

      <section className="mt-6 flex flex-col gap-2">
        <Link
          href="/admin"
          className="card flex items-center justify-between gap-3 p-4 transition-colors duration-300 hover:border-gold/40"
        >
          <span>
            <span className="title-3 block text-ink">ผู้ดูแลระบบ</span>
            <span className="caption-4 mt-1 block text-muted">
              อนุมัติผู้ให้บริการ จัดการหมวดหมู่ และดูข้อพิพาท
            </span>
          </span>
          <ArrowRight className="size-4 shrink-0 text-gold-soft" />
        </Link>

        <div className="flex flex-wrap gap-4 px-1">
          <Link href="/privacy" className="caption-2 text-muted hover:text-ink">
            ความเป็นส่วนตัว
          </Link>
          <Link href="/terms" className="caption-2 text-muted hover:text-ink">
            ข้อกำหนดการใช้งาน
          </Link>
        </div>
      </section>

      <div className="mt-6">
        <Notice>
          ระบบบัญชี การเข้าสู่ระบบ และข้อมูลผู้ใช้ในหน้านี้เป็นข้อมูลจำลอง
          ทั้งหมด ไม่มีการเชื่อมต่อฐานข้อมูลหรือ API ภายนอก
        </Notice>
      </div>
    </div>
  );
}
