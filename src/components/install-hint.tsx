"use client";

import { useState } from "react";
import { Download, Smartphone, X } from "./icons";

export function InstallHint() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="card flex items-center gap-3 p-4">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-gold/10 text-gold-soft">
          <Smartphone className="size-5" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="title-4 text-ink">ใช้งานบนมือถือได้ทันที</p>
          <p className="caption-5 mt-1 text-muted">
            เพิ่มลงหน้าจอหลักเพื่อเปิดเร็วขึ้น (ตัวอย่างการติดตั้ง)
          </p>
        </div>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="btn btn-secondary h-9 min-h-0 shrink-0 px-3"
        >
          <Download className="size-4" />
          วิธีติดตั้ง
        </button>
      </div>

      {open ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="วิธีติดตั้งแอป"
          className="fixed inset-0 z-[60] flex items-end justify-center bg-night/80 p-4 backdrop-blur-sm sm:items-center"
        >
          <div className="card w-full max-w-md p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="title-2 text-ink">ติดตั้งลงหน้าจอหลัก</p>
                <p className="caption-4 mt-1 text-muted">
                  ต้นแบบการออกแบบ ยังไม่มีการติดตั้งจริง
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="ปิด"
                className="flex size-9 items-center justify-center rounded-full text-muted hover:bg-surface-raised hover:text-ink"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="mt-5 flex flex-col gap-4">
              <div>
                <p className="caption-3 text-gold-soft">iPhone / iPad</p>
                <p className="body-6 mt-1 text-muted">
                  เปิดด้วย Safari แล้วแตะปุ่มแชร์ จากนั้นเลือก “เพิ่มไปยังหน้าจอโฮม”
                </p>
              </div>
              <div>
                <p className="caption-3 text-gold-soft">Android</p>
                <p className="body-6 mt-1 text-muted">
                  เปิดด้วย Chrome แล้วแตะเมนูสามจุด จากนั้นเลือก “ติดตั้งแอป”
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setOpen(false)}
              className="btn btn-primary mt-6 w-full"
            >
              เข้าใจแล้ว
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}
