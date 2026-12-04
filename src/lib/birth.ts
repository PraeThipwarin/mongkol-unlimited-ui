import { products, providers, thaiDays } from "./mock-data";

export type BirthChart = {
  day: (typeof thaiDays)[number];
  lifeNumber: number;
  bars: { label: string; value: number }[];
  summary: string;
  suggestions: {
    providerIds: string[];
    productIds: string[];
  };
};

const barLabels = ["การงาน", "การเงิน", "ความสัมพันธ์", "สุขภาพใจ", "โชคลาภ"];

export function readBirthChart(
  date: string,
  time: string,
  place: string,
): BirthChart | null {
  if (!date) return null;
  const parsed = new Date(`${date}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return null;

  const day = thaiDays[parsed.getDay()];
  const digits = date.replace(/\D/g, "").split("").map(Number);
  const raw = digits.reduce((total, digit) => total + digit, 0);
  const lifeNumber = ((raw - 1) % 9) + 1;

  const seed = raw + digits[digits.length - 1] + time.length + place.length;
  const bars = barLabels.map((label, index) => ({
    label,
    value: 48 + ((seed * (index + 3) + index * 17) % 46),
  }));

  const strongest = [...bars].sort((a, b) => b.value - a.value)[0];
  const weakest = [...bars].sort((a, b) => a.value - b.value)[0];

  const dayPurposes: Record<string, string> = {
    ไฟ: "การงาน",
    น้ำ: "สุขภาพใจ",
    ดิน: "การเงิน",
  };
  const purpose = dayPurposes[day.element] ?? "การงาน";

  const providerIds = providers
    .filter(
      (provider) =>
        provider.purposes.includes(purpose) ||
        provider.specialties.some((item) => item.includes(day.element)),
    )
    .slice(0, 2)
    .map((provider) => provider.id);

  const productIds = products
    .filter((product) => product.purpose.includes(purpose))
    .slice(0, 2)
    .map((product) => product.id);

  return {
    day,
    lifeNumber,
    bars,
    summary: `ดวงกำเนิดวัน${day.day.replace("วัน", "")} ธาตุ${day.element} เด่นด้าน${strongest.label} (${strongest.value}%) และควรดูแลเรื่อง${weakest.label} (${weakest.value}%) พิเศษ เลขชีวิตของคุณคือ ${lifeNumber}`,
    suggestions: {
      providerIds,
      productIds,
    },
  };
}
