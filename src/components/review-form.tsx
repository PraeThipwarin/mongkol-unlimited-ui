"use client";

import { useState } from "react";
import { Star } from "./icons";

export function ReviewForm({
  title = "ให้คะแนนและรีวิว",
  onSubmit,
}: {
  title?: string;
  onSubmit: (rating: number, text: string) => void;
}) {
  const [rating, setRating] = useState(5);
  const [text, setText] = useState("");
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <div className="rounded-xl border border-jade/30 bg-jade/10 px-3 py-3 body-6 text-jade">
        ขอบคุณสำหรับรีวิว รีวิวนี้ถูกบันทึกไว้ในต้นแบบแล้ว
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-line bg-surface-raised p-4">
      <p className="title-4 text-ink">{title}</p>
      <div className="mt-2 flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => setRating(value)}
            aria-label={`ให้ ${value} ดาว`}
            aria-pressed={rating === value}
            className="flex size-8 items-center justify-center"
          >
            <Star
              className={`size-5 ${
                value <= rating ? "text-gold" : "text-line"
              }`}
              fill={value <= rating ? "currentColor" : "none"}
            />
          </button>
        ))}
      </div>
      <textarea
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="เล่าประสบการณ์สั้น ๆ เพื่อช่วยให้คนอื่นตัดสินใจ"
        className="input mt-2"
      />
      <button
        type="button"
        onClick={() => {
          onSubmit(rating, text.trim() || "ไม่ได้เขียนความคิดเห็นเพิ่มเติม");
          setDone(true);
        }}
        className="btn btn-primary mt-2 w-full"
      >
        ส่งรีวิว (จำลอง)
      </button>
    </div>
  );
}
