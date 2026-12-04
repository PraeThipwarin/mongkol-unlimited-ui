import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "ข้อกำหนดการใช้งาน | มงคล(ไม่)จำกัด",
  description: "ข้อกำหนดการใช้งานของแพลตฟอร์มมงคล(ไม่)จำกัด",
};

export default function TermsPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-6 md:py-10">
      <Link
        href="/"
        className="caption-2 text-muted transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-gold-soft"
      >
        กลับไปหน้าแรก
      </Link>
      <h1 className="heading-3 mt-6 text-ink">ข้อกำหนดการใช้งาน</h1>
      <p className="body-3 mt-4 text-muted">
        หน้านี้เป็นต้นแบบสำหรับการออกแบบ ยังไม่มีระบบบัญชีหรือการชำระเงินจริง
        ข้อความต่อไปนี้อธิบายเงื่อนไขที่แพลตฟอร์มจะใช้เมื่อเปิดให้บริการ
      </p>

      <h2 className="heading-6 mt-12 text-ink">การให้บริการ</h2>
      <p className="body-3 mt-3 text-muted">
        แพลตฟอร์มทำหน้าที่เป็นตัวกลางในการจับคู่ผู้ใช้กับผู้ให้คำปรึกษา
        และไม่รับรองผลลัพธ์ในอนาคตของผู้ใช้
      </p>

      <h2 className="heading-6 mt-8 text-ink">การยกเลิก</h2>
      <p className="body-3 mt-3 text-muted">
        ยกเลิกนัดได้ฟรีก่อนถึงเวลานัด 12 ชั่วโมง และเลื่อนนัดได้หนึ่งครั้งโดยไม่มีค่าใช้จ่าย
      </p>

      <h2 className="heading-6 mt-8 text-ink">ความรับผิดชอบของผู้ใช้</h2>
      <p className="body-3 mt-3 text-muted">
        ผู้ใช้ต้องให้ข้อมูลที่ถูกต้องและไม่ใช้แพลตฟอร์มเพื่อคุกคามผู้ให้คำปรึกษาหรือผู้ใช้อื่น
      </p>
    </div>
  );
}
