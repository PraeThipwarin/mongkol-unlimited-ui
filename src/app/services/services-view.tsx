"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { ProviderCard } from "@/components/cards";
import { EmptyState, Notice, PageHeader } from "@/components/ui";
import {
  AlertTriangle,
  Search,
  Sparkle,
} from "@/components/icons";
import { providers } from "@/lib/mock-data";

const tabs = [
  { id: "all", label: "ทั้งหมด" },
  { id: "in-person", label: "ดูดวงตัวต่อตัว" },
  { id: "online", label: "ออนไลน์ Line / TikTok" },
  { id: "vow", label: "ฝากขอพร / แก้บน" },
  { id: "ceremony", label: "จัดพิธีกรรม" },
];

const areas = [
  "ทุกพื้นที่",
  "กรุงเทพฯ",
  "นนทบุรี",
  "ปทุมธานี",
  "เชียงใหม่",
  "ขอนแก่น",
  "ออนไลน์",
];

const budgets = [
  { label: "ทุกงบ", min: 0, max: Infinity },
  { label: "ไม่เกิน 500", min: 0, max: 500 },
  { label: "501–1,000", min: 501, max: 1000 },
  { label: "1,001–2,000", min: 1001, max: 2000 },
  { label: "มากกว่า 2,000", min: 2001, max: Infinity },
];

export function ServicesView() {
  const params = useSearchParams();
  const [tab, setTab] = useState(params.get("view") ?? "all");
  const [area, setArea] = useState("ทุกพื้นที่");
  const [budget, setBudget] = useState("ทุกงบ");
  const [urgentOnly, setUrgentOnly] = useState(params.get("urgent") === "1");
  const [query, setQuery] = useState("");

  const result = useMemo(() => {
    const budgetRange =
      budgets.find((entry) => entry.label === budget) ?? budgets[0];
    const normalized = query.trim().toLowerCase();

    return providers.filter((provider) => {
      if (
        tab !== "all" &&
        !provider.services.some((service) => service.kind === tab)
      ) {
        return false;
      }

      if (area === "ออนไลน์") {
        if (provider.mode === "in-person") return false;
      } else if (area !== "ทุกพื้นที่") {
        if (!provider.area.includes(area)) return false;
      }

      if (
        provider.priceFrom < budgetRange.min ||
        provider.priceFrom > budgetRange.max
      ) {
        return false;
      }

      if (urgentOnly && !provider.services.some((service) => service.urgent)) {
        return false;
      }

      if (normalized) {
        const haystack = [
          provider.name,
          provider.headline,
          provider.bio,
          ...provider.specialties,
          ...provider.purposes,
          provider.area,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(normalized)) return false;
      }

      return true;
    });
  }, [tab, area, budget, urgentOnly, query]);

  const dirty =
    tab !== "all" ||
    area !== "ทุกพื้นที่" ||
    budget !== "ทุกงบ" ||
    urgentOnly ||
    query.trim().length > 0;

  function reset() {
    setTab("all");
    setArea("ทุกพื้นที่");
    setBudget("ทุกงบ");
    setUrgentOnly(false);
    setQuery("");
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6 md:py-10">
      <PageHeader
        eyebrow="Services Hub"
        title="บริการสายมูและพิธีกรรม"
        description="เลือกดูดวง ฝากขอพร หรือจัดพิธี พร้อมเห็นช่องทาง ราคา และพื้นที่ให้บริการก่อนจอง"
        action={
          <Link href="/ai" className="btn btn-secondary h-9 min-h-0 px-3">
            <Sparkle className="size-4" />
            ให้ AI ช่วยเลือก
          </Link>
        }
      />

      <div className="card flex flex-col gap-4 p-4">
        <label className="flex items-center gap-2 rounded-xl border border-line bg-input px-3">
          <Search className="size-4 shrink-0 text-muted" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="ค้นหาชื่อ สายศาสตร์ หรือพื้นที่"
            className="h-11 w-full bg-transparent body-6 text-ink outline-none placeholder:text-muted/70"
          />
        </label>

        <div className="hide-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
          {tabs.map((entry) => (
            <button
              key={entry.id}
              type="button"
              onClick={() => setTab(entry.id)}
              data-active={tab === entry.id}
              className="chip"
            >
              {entry.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setUrgentOnly((value) => !value)}
            data-active={urgentOnly}
            className="chip"
          >
            <AlertTriangle className="size-3.5" />
            งานด่วน
          </button>
        </div>

        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          <select
            aria-label="พื้นที่ให้บริการ"
            value={area}
            onChange={(event) => setArea(event.target.value)}
            className="input"
          >
            {areas.map((entry) => (
              <option key={entry} value={entry}>
                พื้นที่: {entry}
              </option>
            ))}
          </select>

          <select
            aria-label="ช่วงงบประมาณ"
            value={budget}
            onChange={(event) => setBudget(event.target.value)}
            className="input"
          >
            {budgets.map((entry) => (
              <option key={entry.label} value={entry.label}>
                งบประมาณ: {entry.label}
              </option>
            ))}
          </select>

          <div className="flex items-center justify-between gap-2 rounded-xl border border-line bg-input px-3 py-2">
            <span className="caption-4 text-muted">พบ {result.length} คน</span>
            <button
              type="button"
              onClick={reset}
              disabled={!dirty}
              className="caption-4 text-gold-soft disabled:text-muted/50"
            >
              ล้างตัวกรอง
            </button>
          </div>
        </div>
      </div>

      {result.length > 0 ? (
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {result.map((provider) => (
            <ProviderCard key={provider.id} provider={provider} />
          ))}
        </div>
      ) : (
        <div className="mt-5">
          <EmptyState
            title="ยังไม่พบผู้ให้บริการที่ตรงเงื่อนไข"
            body="ลองขยายพื้นที่หรือช่วงงบประมาณ หรือให้ AI ช่วยจับคู่จากสิ่งที่คุณต้องการ"
            href="/ai"
            action="ให้ AI ช่วยเลือก"
          />
        </div>
      )}

      <div className="mt-6">
        <Notice>
          โปรไฟล์และรีวิวทั้งหมดเป็นข้อมูลตัวอย่างสำหรับต้นแบบ
          การจองในหน้านี้ไม่มีการส่งข้อมูลออกหรือตัดเงินจริง
        </Notice>
      </div>
    </div>
  );
}
