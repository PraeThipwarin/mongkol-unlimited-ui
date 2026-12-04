"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Money, Stars } from "@/components/ui";
import {
  ArrowRight,
  Bag,
  CalendarCheck,
  Check,
  Flame,
  MapPin,
  MessageCircle,
  Sparkle,
  Store,
  Video,
  X,
} from "@/components/icons";
import { readBirthChart, type BirthChart } from "@/lib/birth";
import {
  matchProducts,
  matchProviders,
  type ProductMatch,
  type ProviderMatch,
} from "@/lib/match";
import { products } from "@/lib/mock-data";
import { useStore } from "@/lib/store";

type MatchBlock = {
  purpose: string;
  providers: ProviderMatch[];
  products: ProductMatch[];
  note?: string;
};

type Message = {
  id: string;
  role: "bot" | "user";
  text: string;
  suggestions?: string[];
  matches?: MatchBlock;
  chart?: BirthChart;
  birthForm?: boolean;
};

const initialMessages: Message[] = [
  {
    id: "m0",
    role: "bot",
    text: "สวัสดีค่ะ 🌙 เราคือน้องมงคล ผู้ช่วยของมงคล(ไม่)จำกัด\n\nบอกได้เลยว่าตอนนี้กำลังกังวลเรื่องอะไร หรืออยากได้ของมงคลแบบไหน เดี๋ยวเราช่วยจับคู่ผู้ให้บริการและสินค้าให้ พร้อมเหตุผลว่าทำไมถึงเหมาะกับคุณ",
    suggestions: [
      "ดูดวงเรื่องการงาน",
      "ความรักและความสัมพันธ์",
      "ฝากแก้บน/ขอพร",
      "จัดพิธีงานด่วน",
      "อ่านดวงจากวันเกิด",
      "ของมงคลเสริมดวง",
    ],
  },
];

const openingSuggestions = [
  "ดูดวงเรื่องการงาน",
  "ความรักและความสัมพันธ์",
  "ฝากแก้บน/ขอพร",
  "จัดพิธีงานด่วน",
  "อ่านดวงจากวันเกิด",
  "ของมงคลเสริมดวง",
];

const purposeHints: { purpose: string; keys: string[] }[] = [
  {
    purpose: "ความรัก",
    keys: [
      "รัก",
      "แฟน",
      "คนคุย",
      "เลิก",
      "เนื้อคู่",
      "ความสัมพันธ์",
      "แต่งงาน",
      "คู่",
    ],
  },
  {
    purpose: "การเงิน",
    keys: ["เงิน", "การเงิน", "หนี้", "ลาภ", "ลงทุน", "ขายดี", "ธุรกิจ"],
  },
  {
    purpose: "การงาน",
    keys: ["งาน", "อาชีพ", "สมัคร", "เลื่อน", "ที่ทำงาน", "สอบ", "ธุรกิจ"],
  },
  {
    purpose: "ฤกษ์/พิธี",
    keys: [
      "ฤกษ์",
      "พิธี",
      "ขึ้นบ้าน",
      "เปิดร้าน",
      "บายศรี",
      "ศพ",
      "ฌาปนกิจ",
      "สวด",
    ],
  },
  {
    purpose: "แก้บน/ขอพร",
    keys: ["บน", "แก้บน", "ขอพร", "ไหว้", "สักการะ", "ศาล"],
  },
  {
    purpose: "สุขภาพใจ",
    keys: ["เครียด", "สุขภาพใจ", "สบายใจ", "นอนไม่หลับ", "กังวล", "เศร้า"],
  },
];

const areaHints = ["กรุงเทพฯ", "นนทบุรี", "ปทุมธานี", "เชียงใหม่", "ขอนแก่น"];

function detectPurpose(text: string) {
  const found = purposeHints.find(({ keys }) =>
    keys.some((key) => text.includes(key)),
  );
  return found?.purpose ?? null;
}

function detectBudget(text: string) {
  const match = text.match(/(\d{3,6})/);
  if (!match) return null;
  const value = Number(match[1]);
  return Number.isFinite(value) && value >= 300 ? value : null;
}

function detectMode(text: string): "any" | "in-person" | "online" {
  if (/ออนไลน์|ไลน์|line|tiktok|วิดีโอ|วีดีโอ|video|ทางไกล/i.test(text)) {
    return "online";
  }
  if (/ตัวต่อตัว|เจอกัน|นัดเจอ|ที่ร้าน|ที่สตูดิโอ|เดินทางไป/i.test(text)) {
    return "in-person";
  }
  return "any";
}

function buildMatchReply(
  purpose: string,
  text: string,
  options: { shopOnly?: boolean; note?: string } = {},
): Omit<Message, "id" | "role"> {
  const urgent = /ด่วน|วันนี้|พรุ่งนี้|ทันที|เร่ง|24/.test(text);
  const budget = detectBudget(text) ?? 3000;
  const mode = detectMode(text);
  const area = areaHints.find((entry) => text.includes(entry)) ?? "ทุกพื้นที่";

  const input = { purpose, budget, area, mode, urgent };
  const providers = options.shopOnly ? [] : matchProviders(input);
  const matchedProducts = matchProducts(input);

  const intro = options.shopOnly
    ? purpose === "ภาพรวม"
      ? "นี่คือของมงคลที่ขายดีและหยิบใช้ได้กับหลายเรื่องค่ะ เลือกดูรายละเอียดหรือให้เราหยิบใส่ตะกร้าได้เลย"
      : `สำหรับเรื่อง${purpose} เราเลือกของมงคลที่เข้ากับจุดประสงค์นี้มาให้แล้วค่ะ ดูรายละเอียดก่อนตัดสินใจได้เลย`
    : `เข้าใจแล้วค่ะ เรื่อง${purpose}${urgent ? " แบบเร่งด่วน" : ""} — นี่คือผู้ให้บริการที่ตรงที่สุด พร้อมเหตุผลว่าทำไมถึงเหมาะกับคุณ`;

  return {
    text: intro,
    matches: {
      purpose,
      providers,
      products: matchedProducts,
      note: options.note,
    },
    suggestions: options.shopOnly
      ? ["ดูของทั้งหมด", "อ่านดวงจากวันเกิด", "ปรึกษาเรื่องการงาน"]
      : ["ขอดูตัวเลือกอื่น", "อ่านดวงจากวันเกิด", "ของมงคลที่เกี่ยวข้อง"],
  };
}

function buildReply(text: string): Omit<Message, "id" | "role"> {
  const value = text.trim();

  if (/^(สวัสดี|หวัดดี|ดีจ้ะ|ดีค่ะ|hello|hi)\b/i.test(value)) {
    return {
      text: "สวัสดีค่ะ 😊 วันนี้อยากให้ช่วยเรื่องไหนเป็นพิเศษคะ — ดูดวง จัดพิธี ฝากขอพร หรือเลือกของมงคลก็ได้นะ",
      suggestions: openingSuggestions,
    };
  }

  if (/ขอบคุณ|ขอบใจ|thanks|thank you/i.test(value)) {
    return {
      text: "ยินดีค่ะ 🙏 ถ้ายังมีเรื่องอื่นให้ช่วยต่อ บอกได้เลยนะ",
      suggestions: ["อ่านดวงจากวันเกิด", "ดูบริการทั้งหมด", "ของมงคลเสริมดวง"],
    };
  }

  if (/วันเกิด|ดวงกำเนิด|ผูกดวง|birth/i.test(value)) {
    return {
      text: "ได้เลยค่ะ 🎂 ขอวันเกิด เวลาเกิดโดยประมาณ และสถานที่เกิดก่อนนะ เดี๋ยวเราอ่านดวงกำเนิดเบื้องต้นให้ พร้อมแนะนำบริการและของมงคลที่ต่อยอดจากดวงของคุณ",
      birthForm: true,
    };
  }

  if (/งานศพ|ศพ|ฌาปนกิจ|สวดอภิธรรม| funeral/i.test(value)) {
    return buildMatchReply("ฤกษ์/พิธี", `${value} ด่วน`, {
      note: "สำหรับงานศพและพิธีเร่งด่วน ทุกแพ็กเกจจะแจ้งราคาชัดเจนก่อนยืนยัน และมีทีมประสานพระสงฆ์ในพื้นที่ค่ะ",
    });
  }

  if (/ของทั้งหมด|ดูของ|ร้านค้า|สินค้า|ซื้อ|ตะกร้า|กำไล|หิน|เครื่องราง|น้ำมัน|พวง/i.test(value)) {
    const purpose = detectPurpose(value) ?? "ภาพรวม";
    return buildMatchReply(purpose, value, { shopOnly: true });
  }

  if (/ตัวเลือกอื่น|บริการอื่น|ผู้ให้บริการอื่น|ดูบริการทั้งหมด/i.test(value)) {
    return {
      text: "ลองดูรายชื่อผู้ให้บริการทั้งหมดได้เลยค่ะ กรองตามจุดประสงค์ งบ และพื้นที่ได้ในหน้าเดียวกัน",
      suggestions: ["ดูบริการทั้งหมด", "อ่านดวงจากวันเกิด"],
    };
  }

  const purpose = detectPurpose(value);

  if (!purpose) {
    return {
      text: "อยากช่วยให้ตรงจุดกว่านี้ค่ะ 🙂 เล่าเพิ่มอีกนิดได้ไหมว่ากังวลเรื่องอะไรเป็นหลัก — การงาน การเงิน ความรัก ฤกษ์พิธี แก้บน หรือสุขภาพใจ\n\nหรือถ้าอยากเริ่มจากการอ่านดวงก่อน ก็บอกวันเกิดได้เลย",
      suggestions: openingSuggestions,
    };
  }

  return buildMatchReply(purpose, value);
}

export default function AiPage() {
  const { addToCart, stock } = useStore();
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const [awaitingBirth, setAwaitingBirth] = useState(false);
  const [birthDate, setBirthDate] = useState("");
  const [birthTime, setBirthTime] = useState("09:00");
  const [birthPlace, setBirthPlace] = useState("");
  const [addedId, setAddedId] = useState<string | null>(null);

  const idRef = useRef(0);
  const endRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const timerRef = useRef<number | null>(null);

  function nextId() {
    idRef.current += 1;
    return `m${idRef.current}`;
  }

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, thinking]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  function pushBot(reply: Omit<Message, "id" | "role">) {
    if (reply.birthForm) setAwaitingBirth(true);
    setMessages((previous) => [
      ...previous,
      { id: nextId(), role: "bot", ...reply },
    ]);
  }

  function send(raw?: string) {
    const text = (raw ?? input).trim();
    if (!text || thinking) return;

    setMessages((previous) => [
      ...previous,
      { id: nextId(), role: "user", text },
    ]);
    setInput("");
    setThinking(true);

    timerRef.current = window.setTimeout(() => {
      pushBot(buildReply(text));
      setThinking(false);
      inputRef.current?.focus();
    }, 620);
  }

  function submitBirth(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!birthDate || thinking) return;

    const chart = readBirthChart(birthDate, birthTime, birthPlace);
    const label = new Date(`${birthDate}T00:00:00`).toLocaleDateString("th-TH", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

    setMessages((previous) => [
      ...previous,
      {
        id: nextId(),
        role: "user",
        text: `วันเกิด ${label} เวลา ${birthTime}${birthPlace ? ` ที่ ${birthPlace}` : ""}`,
      },
    ]);
    setAwaitingBirth(false);
    setThinking(true);

    timerRef.current = window.setTimeout(() => {
      if (!chart) {
        pushBot({
          text: "ขออภัยค่ะ อ่านวันเกิดไม่สำเร็จ ลองเลือกวันเกิดอีกครั้งนะ",
          birthForm: true,
        });
      } else {
        pushBot({
          text: `นี่คือดวงกำเนิดเบื้องต้นของคุณค่ะ ✨ ${chart.summary}\n\nด้านล่างคือบริการและของมงคลที่ต่อยอดจากธาตุและจุดเด่นในดวงของคุณ`,
          chart,
          suggestions: ["อ่านดวงจากวันเกิด", "ดูบริการทั้งหมด", "ของมงคลเสริมดวง"],
        });
      }
      setThinking(false);
    }, 700);
  }

  function resetChat() {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setMessages(initialMessages);
    setThinking(false);
    setAwaitingBirth(false);
    setInput("");
    setBirthDate("");
    setBirthPlace("");
    setAddedId(null);
  }

  function handleAdd(productId: string) {
    addToCart(productId);
    setAddedId(productId);
    window.setTimeout(() => setAddedId(null), 1600);
  }

  const last = messages[messages.length - 1];
  const quickReplies = last?.role === "bot" ? (last.suggestions ?? []) : [];

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col px-4 py-5 md:py-8">
      <header className="flex items-center gap-3 border-b border-line pb-4">
        <span className="relative flex size-11 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold-soft">
          <Sparkle className="size-5" />
          <span className="absolute bottom-0 right-0 size-2.5 rounded-full border-2 border-night bg-jade" />
        </span>
        <div className="min-w-0 flex-1">
          <h1 className="title-2 text-ink">น้องมงคล · ผู้ช่วย AI</h1>
          <p className="caption-5 mt-0.5 text-muted">
            ตอบจากข้อมูลตัวอย่างในเครื่อง · ไม่ได้เชื่อมต่อ AI ภายนอก
          </p>
        </div>
        <button
          type="button"
          onClick={resetChat}
          aria-label="เริ่มบทสนทนาใหม่"
          className="flex size-9 items-center justify-center rounded-full text-muted transition-colors duration-300 hover:bg-surface-raised hover:text-ink"
        >
          <X className="size-4" />
        </button>
      </header>

      <div
        aria-live="polite"
        className="flex flex-1 flex-col gap-4 py-5"
      >
        {messages.map((message) => (
          <div key={message.id}>
            {message.role === "bot" ? (
              <div className="flex items-start gap-2">
                <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold-soft">
                  <Sparkle className="size-3.5" />
                </span>
                <div className="min-w-0 max-w-[95%] rounded-2xl rounded-tl-md border border-line bg-surface px-3.5 py-3">
                  <p className="body-6 whitespace-pre-line text-ink">
                    {message.text}
                  </p>

                  {message.birthForm ? (
                    <form
                      onSubmit={submitBirth}
                      className="mt-3 rounded-xl border border-line bg-surface-raised p-3"
                    >
                      <div className="grid gap-3 sm:grid-cols-2">
                        <div className="flex flex-col gap-2">
                          <label
                            htmlFor="chat-birth-date"
                            className="caption-4 text-ink"
                          >
                            วันเกิด
                          </label>
                          <input
                            id="chat-birth-date"
                            type="date"
                            value={birthDate}
                            onChange={(event) => setBirthDate(event.target.value)}
                            className="input"
                          />
                        </div>
                        <div className="flex flex-col gap-2">
                          <label
                            htmlFor="chat-birth-time"
                            className="caption-4 text-ink"
                          >
                            เวลาเกิด (โดยประมาณ)
                          </label>
                          <input
                            id="chat-birth-time"
                            type="time"
                            value={birthTime}
                            onChange={(event) => setBirthTime(event.target.value)}
                            className="input"
                          />
                        </div>
                      </div>
                      <div className="mt-3 flex flex-col gap-2">
                        <label
                          htmlFor="chat-birth-place"
                          className="caption-4 text-ink"
                        >
                          สถานที่เกิด
                        </label>
                        <input
                          id="chat-birth-place"
                          value={birthPlace}
                          onChange={(event) => setBirthPlace(event.target.value)}
                          placeholder="เช่น กรุงเทพฯ / เชียงใหม่"
                          className="input"
                        />
                      </div>
                      <button
                        type="submit"
                        disabled={!birthDate || thinking}
                        className="btn btn-primary mt-3 w-full"
                      >
                        <CalendarCheck className="size-4" />
                        อ่านดวงเบื้องต้น
                      </button>
                    </form>
                  ) : null}

                  {message.chart ? <ChartBlock chart={message.chart} /> : null}

                  {message.matches ? (
                    <MatchBlockView
                      block={message.matches}
                      addedId={addedId}
                      stock={stock}
                      onAdd={handleAdd}
                    />
                  ) : null}

                </div>
              </div>
            ) : (
              <div className="flex justify-end">
                <p className="max-w-[85%] whitespace-pre-line rounded-2xl rounded-br-md bg-gold px-3.5 py-2.5 body-6 text-night">
                  {message.text}
                </p>
              </div>
            )}
          </div>
        ))}

        {thinking ? (
          <div className="flex items-start gap-2" aria-label="AI กำลังพิมพ์">
            <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold-soft">
              <Sparkle className="size-3.5" />
            </span>
            <div className="flex items-center gap-1 rounded-2xl rounded-tl-md border border-line bg-surface px-4 py-3.5">
              {[0, 1, 2].map((dot) => (
                <span
                  key={dot}
                  className="size-1.5 animate-pulse rounded-full bg-muted"
                  style={{ animationDelay: `${dot * 150}ms` }}
                />
              ))}
            </div>
          </div>
        ) : null}

        <div ref={endRef} />
      </div>

      <div className="sticky bottom-[calc(env(safe-area-inset-bottom)+3.75rem)] z-30 -mx-4 mt-1 border-t border-line bg-night/95 px-4 pb-3 pt-3 backdrop-blur-xl md:bottom-0">
        {quickReplies.length > 0 ? (
          <div className="hide-scrollbar -mx-1 mb-2 flex gap-1.5 overflow-x-auto px-1 pb-1">
            {quickReplies.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => send(suggestion)}
                className="chip"
              >
                {suggestion}
              </button>
            ))}
          </div>
        ) : null}

        <form onSubmit={(event) => { event.preventDefault(); send(); }} className="relative">
          <label htmlFor="chat-input" className="sr-only">
            พิมพ์ข้อความถึงผู้ช่วย AI
          </label>
          <input
            id="chat-input"
            ref={inputRef}
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder={
              awaitingBirth
                ? "หรือพิมพ์เรื่องที่อยากปรึกษาต่อ..."
                : "พิมพ์สิ่งที่อยากปรึกษา..."
            }
            className="input h-12 pr-14"
            autoComplete="off"
          />
          <button
            type="submit"
            disabled={!input.trim() || thinking}
            aria-label="ส่งข้อความ"
            className="absolute bottom-1.5 right-1.5 flex size-9 items-center justify-center rounded-full bg-gold text-night transition-colors duration-300 hover:bg-gold-soft disabled:opacity-40"
          >
            <ArrowRight className="size-4" />
          </button>
        </form>

        <p className="mt-2 flex items-center justify-center gap-1.5 caption-5 text-muted">
          <MessageCircle className="size-3.5" />
          เป็นการตอบแบบจำลองจาก mock data ไม่ใช่คำทำนายจริง
        </p>
      </div>
    </div>
  );
}

function MatchBlockView({
  block,
  addedId,
  stock,
  onAdd,
}: {
  block: MatchBlock;
  addedId: string | null;
  stock: Record<string, number>;
  onAdd: (productId: string) => void;
}) {
  return (
    <div className="mt-3 flex flex-col gap-3">
      {block.note ? (
        <p className="rounded-xl border border-gold/30 bg-gold/10 px-3 py-2 caption-2 text-gold-soft">
          {block.note}
        </p>
      ) : null}

      {block.providers.length > 0 ? (
        <div className="flex flex-col gap-2">
          <p className="caption-3 uppercase tracking-widest text-gold-soft">
            ผู้ให้บริการที่แนะนำ
          </p>
          {block.providers.map(({ provider, reasons }, index) => (
            <article
              key={provider.id}
              className="rounded-xl border border-line bg-surface-raised p-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="title-3 text-ink">
                    {index === 0 ? "⭐ " : ""}
                    {provider.name}
                  </p>
                  <p className="caption-4 mt-0.5 text-muted">
                    {provider.headline}
                  </p>
                </div>
              </div>

              <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1">
                <Stars rating={provider.rating} count={provider.reviewCount} />
                <span className="caption-5 inline-flex items-center gap-1 text-muted">
                  {provider.mode === "online" ? (
                    <Video className="size-3" />
                  ) : (
                    <MapPin className="size-3" />
                  )}
                  {provider.area}
                </span>
              </div>

              <ul className="mt-2 flex flex-col gap-1">
                {reasons.map((reason) => (
                  <li
                    key={reason}
                    className="flex items-start gap-1.5 caption-4 text-muted"
                  >
                    <Check className="mt-0.5 size-3.5 shrink-0 text-jade" />
                    {reason}
                  </li>
                ))}
              </ul>

              <div className="mt-2.5 flex items-end justify-between gap-2 border-t border-line pt-2.5">
                <p className="caption-4 text-muted">
                  เริ่มต้น{" "}
                  <Money
                    value={provider.priceFrom}
                    className="title-3 text-gold-soft"
                  />
                </p>
                <div className="flex gap-1.5">
                  <Link
                    href={`/services/${provider.id}`}
                    className="btn btn-secondary h-8 min-h-0 px-2.5 text-xs"
                  >
                    โปรไฟล์
                  </Link>
                  <Link
                    href={`/booking/${provider.id}`}
                    className="btn btn-primary h-8 min-h-0 px-2.5 text-xs"
                  >
                    จองคิว
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : null}

      {block.products.length > 0 ? (
        <div className="flex flex-col gap-2">
          <p className="caption-3 uppercase tracking-widest text-gold-soft">
            ของมงคลที่เข้ากัน
          </p>
          {block.products.map(({ product, reason }) => {
            const available = (stock[product.id] ?? product.stock) > 0;
            const added = addedId === product.id;
            return (
              <div
                key={product.id}
                className="flex items-center gap-2.5 rounded-xl border border-line bg-surface-raised p-2.5"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-gold/10 text-gold-soft">
                  <Store className="size-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <Link
                    href={`/shop/${product.id}`}
                    className="title-4 block truncate text-ink hover:text-gold-soft"
                  >
                    {product.name}
                  </Link>
                  <p className="caption-5 mt-0.5 truncate text-muted">
                    {reason}
                  </p>
                </div>
                <div className="flex shrink-0 flex-col items-end gap-1">
                  <Money value={product.price} className="title-4 text-ink" />
                  <button
                    type="button"
                    onClick={() => onAdd(product.id)}
                    disabled={!available}
                    aria-label={`หยิบ ${product.name} ใส่ตะกร้า`}
                    className="flex size-7 items-center justify-center rounded-full border border-line text-muted transition-colors duration-300 hover:border-gold/40 hover:text-gold-soft disabled:opacity-40"
                  >
                    {added ? (
                      <Check className="size-3.5 text-jade" />
                    ) : (
                      <Bag className="size-3.5" />
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : null}

      <div className="flex flex-wrap gap-1.5">
        <Link
          href={block.providers.length > 0 ? "/services" : "/shop"}
          className="btn btn-secondary h-8 min-h-0 px-2.5 text-xs"
        >
          {block.providers.length > 0 ? "ดูบริการทั้งหมด" : "ดูสินค้าทั้งหมด"}
          <ArrowRight className="size-3.5" />
        </Link>
      </div>
    </div>
  );
}

function ChartBlock({ chart }: { chart: BirthChart }) {
  const suggestedProviders = chart.suggestions.providerIds.slice(0, 2);
  const suggestedProducts = chart.suggestions.productIds;

  return (
    <div className="mt-3 rounded-xl border border-line bg-surface-raised p-3">
      <div className="flex items-center justify-between gap-2">
        <div>
          <p className="caption-5 uppercase tracking-widest text-gold-soft">
            Birth Chart เบื้องต้น
          </p>
          <p className="title-3 mt-0.5 text-ink">
            {chart.day.day} · ธาตุ{chart.day.element}
          </p>
        </div>
        <span className="caption-4 rounded-full border border-gold/30 bg-gold/10 px-2 py-1 text-gold-soft">
          เลขชีวิต {chart.lifeNumber}
        </span>
      </div>

      <div className="mt-3 grid gap-1.5">
        {chart.bars.map((bar) => (
          <div key={bar.label} className="flex items-center gap-2">
            <span className="w-20 shrink-0 caption-5 text-muted">
              {bar.label}
            </span>
            <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-line">
              <span
                className="block h-full rounded-full bg-gold"
                style={{ width: `${bar.value}%` }}
              />
            </span>
            <span className="w-8 shrink-0 text-right caption-5 text-muted">
              {bar.value}%
            </span>
          </div>
        ))}
      </div>

      <div className="mt-3 grid gap-2 border-t border-line pt-2.5 sm:grid-cols-2">
        <div>
          <p className="caption-5 text-muted">จุดแข็ง</p>
          <p className="caption-4 mt-0.5 text-ink">{chart.day.trait}</p>
        </div>
        <div>
          <p className="caption-5 text-muted">สิ่งที่ควรระวัง</p>
          <p className="caption-4 mt-0.5 text-ink">{chart.day.caution}</p>
        </div>
      </div>

      {suggestedProviders.length > 0 ? (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {suggestedProviders.map((id) => (
            <Link
              key={id}
              href={`/booking/${id}`}
              className="btn btn-primary h-8 min-h-0 px-2.5 text-xs"
            >
              <CalendarCheck className="size-3.5" />
              จองคิวต่อจากดวง
            </Link>
          ))}
        </div>
      ) : null}

      {suggestedProducts.length > 0 ? (
        <div className="mt-2 flex flex-wrap gap-1.5">
          {suggestedProducts.map((id) => {
            const product = products.find((entry) => entry.id === id);
            if (!product) return null;
            return (
              <Link
                key={id}
                href={`/shop/${product.id}`}
                className="btn btn-secondary h-8 min-h-0 px-2.5 text-xs"
              >
                <Bag className="size-3.5" />
                {product.name}
              </Link>
            );
          })}
        </div>
      ) : null}

      <p className="mt-2.5 flex items-center gap-1 caption-5 text-muted">
        <Flame className="size-3" />
        อ่านจากวันเกิดและความเชื่อไทยเพื่อสาธิตหน้าจอ ไม่ใช่คำทำนายจริง
      </p>
    </div>
  );
}
