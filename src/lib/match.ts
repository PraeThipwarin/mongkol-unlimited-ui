import { products, providers, type Product, type Provider } from "./mock-data";

export type MatchInput = {
  purpose: string;
  budget: number;
  area: string;
  mode: "in-person" | "online" | "any";
  urgent: boolean;
};

export type ProviderMatch = {
  provider: Provider;
  reasons: string[];
};

export type ProductMatch = {
  product: Product;
  reason: string;
};

function areaOf(provider: Provider) {
  return provider.area.split(" · ")[0];
}

export function matchProviders(input: MatchInput): ProviderMatch[] {
  const scored = providers.map((provider) => {
    let score = provider.rating * 2;
    const reasons: string[] = [];

    if (provider.purposes.includes(input.purpose)) {
      score += 6;
      reasons.push(`เชี่ยวชาญเรื่อง${input.purpose}`);
    }

    if (input.mode === "any") {
      if (provider.mode === "both") {
        score += 2;
        reasons.push("เลือกได้ทั้งนัดตัวต่อตัวและออนไลน์");
      }
    } else if (provider.mode === "both" || provider.mode === input.mode) {
      score += 4;
      reasons.push(
        input.mode === "online"
          ? `รองรับคิวออนไลน์ ${provider.onlineChannels.join(" / ")}`
          : "รับนัดตัวต่อตัวในพื้นที่",
      );
    } else {
      score -= 20;
    }

    const isOnline = input.mode === "online";
    if (
      input.area === "ทุกพื้นที่" ||
      isOnline ||
      areaOf(provider) === input.area ||
      provider.area.includes(input.area)
    ) {
      score += 3;
      if (input.area !== "ทุกพื้นที่" && !isOnline) {
        reasons.push(`อยู่ในพื้นที่ ${input.area}`);
      }
    }

    if (input.urgent) {
      if (provider.urgent) {
        score += 5;
        reasons.push("รับงานเร่งด่วนภายใน 24 ชั่วโมง");
      } else {
        score -= 8;
      }
    }

    const affordable = provider.services
      .filter((service) => service.price <= input.budget)
      .sort((a, b) => a.price - b.price);

    if (affordable.length > 0) {
      score += 3;
      reasons.push(
        `มีบริการเริ่มต้น ${affordable[0].price.toLocaleString("en-US")} บาท อยู่ในงบ`,
      );
    } else {
      score -= 6;
    }

    return { provider, score, reasons };
  });

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(({ provider, reasons }) => ({
      provider,
      reasons: reasons.slice(0, 3),
    }));
}

export function matchProducts(input: MatchInput): ProductMatch[] {
  const scored = products.map((product) => {
    let score = product.rating;
    const reasons: string[] = [];

    if (product.purpose.includes(input.purpose)) {
      score += 5;
      reasons.push(`เลือกไว้สำหรับเรื่อง${input.purpose}`);
    }
    if (input.urgent) {
      score += 1;
    }
    if (product.price <= input.budget) {
      score += 2;
      reasons.push("ราคาอยู่ในงบที่ตั้งไว้");
    }

    return {
      product,
      score,
      reason:
        reasons[0] ?? `สินค้าขายดีจาก ${product.seller} ที่เข้ากับความเชื่อของคุณ`,
    };
  });

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(({ product, reason }) => ({ product, reason }));
}
