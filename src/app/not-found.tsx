import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "ไม่พบหน้านี้ | มงคล(ไม่)จำกัด",
};

export default function NotFound() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col justify-center px-4 py-16 md:py-24">
      <p className="caption-3 uppercase tracking-widest text-muted">404</p>
      <h1 className="heading-2 mt-3 max-w-[680px] text-ink">
        หน้านี้ไม่มีอยู่ในสารบบ
      </h1>
      <p className="body-3 mt-4 max-w-[680px] text-muted">
        ลิงก์อาจถูกย้ายหรือพิมพ์ที่อยู่ผิด ลองกลับไปหน้าแรกแล้วเลือกเส้นทางที่ต้องการอีกครั้ง
      </p>
      <Link
        href="/"
        className="button-md mt-8 w-fit rounded-full bg-gold px-3 py-2 text-night transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-gold-soft active:scale-[0.98]"
      >
        กลับไปหน้าแรก
      </Link>
    </div>
  );
}
