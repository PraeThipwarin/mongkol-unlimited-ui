import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "ความเป็นส่วนตัว | มงคล(ไม่)จำกัด",
  description: "นโยบายความเป็นส่วนตัวของแพลตฟอร์มมงคล(ไม่)จำกัด",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-6 md:py-10">
      <Link
        href="/"
        className="caption-2 text-muted transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-gold-soft"
      >
        กลับไปหน้าแรก
      </Link>
      <h1 className="heading-3 mt-6 text-ink">นโยบายความเป็นส่วนตัว</h1>
      <p className="body-3 mt-4 text-muted">
        หน้านี้เป็นต้นแบบสำหรับการออกแบบ ยังไม่มีระบบจัดเก็บข้อมูลจริง
        ข้อความต่อไปนี้อธิบายแนวทางที่แพลตฟอร์มจะใช้เมื่อเปิดให้บริการ
      </p>

      <h2 className="heading-6 mt-12 text-ink">ข้อมูลที่เก็บ</h2>
      <p className="body-3 mt-3 text-muted">
        เราเก็บอีเมล ประวัติการนัด และคำถามที่คุณส่งให้ผู้ให้คำปรึกษา
        เพื่อให้คุณเปิดกลับมาอ่านได้และเพื่อให้ทีมงานช่วยเหลือได้เมื่อเกิดปัญหา
      </p>

      <h2 className="heading-6 mt-8 text-ink">ผู้ที่เห็นข้อมูล</h2>
      <p className="body-3 mt-3 text-muted">
        ผลการดูดวงเห็นได้เฉพาะคุณกับผู้ให้คำปรึกษาที่คุณเลือก โดยไม่แสดงต่อผู้ใช้อื่น
      </p>

      <h2 className="heading-6 mt-8 text-ink">การลบข้อมูล</h2>
      <p className="body-3 mt-3 text-muted">
        คุณลบบัญชีและข้อมูลทั้งหมดได้จากหน้าบัญชี ระบบจะลบภายใน 30 วันหลังยืนยัน
      </p>
    </div>
  );
}
