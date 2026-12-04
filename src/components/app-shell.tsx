"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import {
  Bag,
  Compass,
  Home,
  Sparkle,
  User,
} from "./icons";
import { useStore } from "@/lib/store";

const mobileNav = [
  { href: "/", label: "หน้าแรก", icon: Home },
  { href: "/services", label: "บริการ", icon: Compass },
  { href: "/shop", label: "ร้านค้า", icon: Bag },
  { href: "/ai", label: "ผู้ช่วย AI", icon: Sparkle },
  { href: "/account", label: "บัญชี", icon: User },
];

const deskNav = [
  { href: "/services", label: "บริการสายมู" },
  { href: "/shop", label: "ของมงคล" },
  { href: "/ai", label: "ผู้ช่วย AI" },
  { href: "/partner", label: "สำหรับผู้ให้บริการ" },
];

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { cartCount } = useStore();

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-50 border-b border-line/80 bg-night/85 backdrop-blur-xl">
        <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between gap-3 px-4">
          <Link href="/" className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="flex size-7 items-center justify-center rounded-full bg-gold text-xs font-semibold text-night"
            >
              ม
            </span>
            <span className="title-3 text-ink">มงคล(ไม่)จำกัด</span>
          </Link>

          <nav aria-label="การนำทางหลัก" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {deskNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`title-4 block rounded-full px-3 py-2 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-surface-raised ${
                      isActive(pathname, item.href)
                        ? "bg-surface-raised text-ink"
                        : "text-muted hover:text-ink"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-1">
            <Link
              href="/cart"
              aria-label={`ตะกร้าสินค้า${cartCount > 0 ? ` ${cartCount} ชิ้น` : ""}`}
              className="relative flex size-10 items-center justify-center rounded-full text-muted transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-surface-raised hover:text-ink"
            >
              <Bag className="size-5" />
              {cartCount > 0 ? (
                <span className="absolute right-1 top-1 flex size-4 items-center justify-center rounded-full bg-gold text-[10px] font-semibold text-night">
                  {cartCount}
                </span>
              ) : null}
            </Link>
            <Link
              href="/account"
              aria-label="บัญชีของฉัน"
              className="flex size-10 items-center justify-center rounded-full text-muted transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-surface-raised hover:text-ink"
            >
              <User className="size-5" />
            </Link>
            <Link
              href="/services"
              className="btn btn-primary ml-1 hidden h-9 min-h-0 px-4 md:inline-flex"
            >
              เริ่มใช้งาน
            </Link>
          </div>
        </div>
      </header>

      <main id="main" className="flex-1 pb-24 md:pb-0">
        {children}
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="flex size-6 items-center justify-center rounded-full bg-gold text-[11px] font-semibold text-night"
              >
                ม
              </span>
              <span className="title-3 text-ink">มงคล(ไม่)จำกัด</span>
            </div>
            <p className="body-6 max-w-[320px] text-muted">
              รวมหมอดู ผู้ทำพิธี และของมงคลที่คัดสรร พร้อมราคาและสถานะที่ชัดเจน
              ตั้งแต่ต้นจนจบ
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <p className="caption-3 text-muted">ลูกค้า</p>
            <Link href="/services" className="body-6 text-ink hover:text-gold-soft">
              บริการสายมูและพิธีกรรม
            </Link>
            <Link href="/shop" className="body-6 text-ink hover:text-gold-soft">
              ร้านของมงคล
            </Link>
            <Link href="/ai" className="body-6 text-ink hover:text-gold-soft">
              ผู้ช่วย AI
            </Link>
            <Link href="/bookings" className="body-6 text-ink hover:text-gold-soft">
              การจองของฉัน
            </Link>
            <Link href="/orders" className="body-6 text-ink hover:text-gold-soft">
              คำสั่งซื้อของฉัน
            </Link>
          </div>

          <div className="flex flex-col gap-2">
            <p className="caption-3 text-muted">ผู้ให้บริการและร้านค้า</p>
            <Link href="/partner" className="body-6 text-ink hover:text-gold-soft">
              สมัครเป็นผู้ให้บริการ
            </Link>
            <Link
              href="/partner/dashboard"
              className="body-6 text-ink hover:text-gold-soft"
            >
              แดชบอร์ดผู้ให้บริการ
            </Link>
            <Link href="/admin" className="body-6 text-ink hover:text-gold-soft">
              ผู้ดูแลระบบ
            </Link>
          </div>

          <div className="flex flex-col gap-2">
            <p className="caption-3 text-muted">แพลตฟอร์ม</p>
            <Link href="/account" className="body-6 text-ink hover:text-gold-soft">
              บัญชีของฉัน
            </Link>
            <Link href="/privacy" className="body-6 text-ink hover:text-gold-soft">
              ความเป็นส่วนตัว
            </Link>
            <Link href="/terms" className="body-6 text-ink hover:text-gold-soft">
              ข้อกำหนดการใช้งาน
            </Link>
          </div>
        </div>
        <p className="mx-auto w-full max-w-6xl border-t border-line px-4 py-6 caption-5 text-muted/80">
          © 2569 มงคล(ไม่)จำกัด · ต้นแบบ UI สำหรับออกแบบเท่านั้น
          ข้อมูล รีวิว และสถานะทั้งหมดเป็นข้อมูลตัวอย่าง ไม่มีการเชื่อมต่อ API
          หรือระบบชำระเงินจริง
        </p>
      </footer>

      <nav
        aria-label="เมนูล่างสำหรับมือถือ"
        className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-night/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl md:hidden"
      >
        <ul className="mx-auto flex max-w-md items-stretch">
          {mobileNav.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <li key={item.href} className="flex-1">
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex min-h-14 flex-col items-center justify-center gap-1 px-1 py-2 ${
                    active ? "text-gold-soft" : "text-muted"
                  }`}
                >
                  <item.icon className="size-5" />
                  <span className="caption-5">{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
