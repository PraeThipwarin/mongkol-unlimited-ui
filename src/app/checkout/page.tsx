"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { EmptyState, Field, Money, Notice, PageHeader } from "@/components/ui";
import { products } from "@/lib/mock-data";
import { useStore } from "@/lib/store";

const shippingOptions = [
  { id: "standard", label: "ส่งธรรมดา 2–3 วัน", price: 50 },
  { id: "express", label: "ส่งด่วน 1 วัน", price: 100 },
  { id: "pickup", label: "รับที่จุดรับ (จำลอง)", price: 0 },
];

const paymentOptions = [
  "พร้อมเพย์ (จำลอง)",
  "บัตรเครดิต (จำลอง)",
  "เก็บเงินปลายทาง (จำลอง)",
];

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, cartTotal, placeOrder } = useStore();
  const [name, setName] = useState("ฐิติวรินทร์ ใจดี");
  const [phone, setPhone] = useState("081-234-5678");
  const [address, setAddress] = useState("");
  const [note, setNote] = useState("");
  const [shippingId, setShippingId] = useState(shippingOptions[0].id);
  const [payment, setPayment] = useState(paymentOptions[0]);
  const [error, setError] = useState("");

  const shipping =
    shippingOptions.find((option) => option.id === shippingId) ??
    shippingOptions[0];

  if (cart.length === 0) {
    return (
      <div className="mx-auto w-full max-w-3xl px-4 py-6 md:py-10">
        <PageHeader
          backHref="/cart"
          eyebrow="ชำระเงิน"
          title="ไม่มีสินค้าให้ชำระ"
          description="กลับไปเลือกสินค้าในร้านค้าก่อนทำรายการ"
        />
        <EmptyState
          title="ตะกร้าว่าง"
          body="เลือกของมงคลที่ตรงกับจุดประสงค์ของคุณ แล้วกลับมาที่นี่อีกครั้ง"
          href="/shop"
          action="ไปที่ร้านค้า"
        />
      </div>
    );
  }

  function submit() {
    if (!name.trim() || !phone.trim() || !address.trim()) {
      setError("กรุณากรอกชื่อ เบอร์โทร และที่อยู่จัดส่งให้ครบ");
      return;
    }
    const order = placeOrder({
      name: name.trim(),
      phone: phone.trim(),
      address: address.trim(),
      note: note.trim() || undefined,
      payment,
      shippingMethod: shipping.label,
      shipping: shipping.price,
    });
    if (!order) {
      setError("เกิดข้อผิดพลาดกับตะกร้า กรุณาลองใหม่อีกครั้ง");
      return;
    }
    router.push("/orders");
  }

  return (
    <div className="mx-auto w-full max-w-4xl px-4 pb-28 py-6 md:py-10">
      <PageHeader
        backHref="/cart"
        eyebrow="ชำระเงิน (จำลอง)"
        title="ที่อยู่จัดส่งและวิธีชำระเงิน"
        description="กรอกข้อมูลให้ครบเพื่อทดลองโฟลว์คำสั่งซื้อจนถึงหน้าติดตามพัสดุ"
      />

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="flex flex-col gap-4">
          <section className="card flex flex-col gap-4 p-4">
            <p className="title-3 text-ink">ข้อมูลผู้รับ</p>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="ชื่อผู้รับ" htmlFor="name">
                <input
                  id="name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  className="input"
                />
              </Field>
              <Field label="เบอร์โทร" htmlFor="phone">
                <input
                  id="phone"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  className="input"
                />
              </Field>
            </div>
            <Field label="ที่อยู่จัดส่ง" htmlFor="address">
              <textarea
                id="address"
                value={address}
                onChange={(event) => setAddress(event.target.value)}
                placeholder="บ้านเลขที่ ซอย ถนน แขวง เขต จังหวัด รหัสไปรษณีย์"
                className="input"
              />
            </Field>
            <Field label="หมายเหตุการจัดส่ง (ไม่บังคับ)" htmlFor="note">
              <input
                id="note"
                value={note}
                onChange={(event) => setNote(event.target.value)}
                placeholder="เช่น ฝากไว้ที่ป้อม รปภ."
                className="input"
              />
            </Field>
          </section>

          <section className="card p-4">
            <p className="title-3 text-ink">วิธีจัดส่ง</p>
            <div className="mt-3 flex flex-col gap-2">
              {shippingOptions.map((option) => (
                <label
                  key={option.id}
                  className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl border p-3 ${
                    shippingId === option.id ? "border-gold" : "border-line"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="shipping"
                      checked={shippingId === option.id}
                      onChange={() => setShippingId(option.id)}
                      className="size-4 accent-[#d9a93d]"
                    />
                    <span className="body-6 text-ink">{option.label}</span>
                  </span>
                  <Money
                    value={option.price}
                    className="caption-2 text-muted"
                  />
                </label>
              ))}
            </div>
          </section>

          <section className="card p-4">
            <p className="title-3 text-ink">วิธีชำระเงิน</p>
            <div className="mt-3 flex flex-col gap-2">
              {paymentOptions.map((option) => (
                <label
                  key={option}
                  className={`flex cursor-pointer items-center gap-2 rounded-xl border p-3 ${
                    payment === option ? "border-gold" : "border-line"
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={payment === option}
                    onChange={() => setPayment(option)}
                    className="size-4 accent-[#d9a93d]"
                  />
                  <span className="body-6 text-ink">{option}</span>
                </label>
              ))}
            </div>
          </section>

          {error ? (
            <p className="rounded-xl border border-clay/40 bg-clay/10 px-3 py-2 body-6 text-clay">
              {error}
            </p>
          ) : null}
        </div>

        <aside className="flex flex-col gap-3">
          <div className="card p-4">
            <p className="title-3 text-ink">รายการสินค้า</p>
            <ul className="mt-3 flex flex-col gap-2">
              {cart.map((line) => {
                const product = products.find(
                  (entry) => entry.id === line.productId,
                );
                if (!product) return null;
                return (
                  <li
                    key={line.productId}
                    className="flex items-start justify-between gap-2"
                  >
                    <span className="body-6 text-muted">
                      {product.name} × {line.qty}
                    </span>
                    <Money
                      value={product.price * line.qty}
                      className="caption-2 shrink-0 text-ink"
                    />
                  </li>
                );
              })}
            </ul>
            <dl className="mt-3 flex flex-col gap-1 border-t border-line pt-3">
              <div className="flex justify-between">
                <dt className="caption-4 text-muted">ยอดสินค้า</dt>
                <dd>
                  <Money value={cartTotal} className="caption-2 text-ink" />
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="caption-4 text-muted">ค่าจัดส่ง</dt>
                <dd>
                  <Money value={shipping.price} className="caption-2 text-ink" />
                </dd>
              </div>
              <div className="mt-1 flex justify-between border-t border-line pt-2">
                <dt className="title-3 text-ink">ยอดสุทธิ</dt>
                <dd>
                  <Money
                    value={cartTotal + shipping.price}
                    className="title-2 text-gold-soft"
                  />
                </dd>
              </div>
            </dl>
          </div>

          <Notice>
            การชำระเงินเป็นขั้นตอนจำลอง ไม่มีการตัดเงินหรือส่งข้อมูลออก
            คำสั่งซื้อจะถูกบันทึกในเครื่องเพื่อทดลองติดตามพัสดุ
          </Notice>

          <Link href="/cart" className="btn btn-secondary w-full">
            กลับไปแก้ไขตะกร้า
          </Link>
        </aside>
      </div>

      <div className="sticky-action px-4">
        <div className="card flex items-center justify-between gap-3 border-gold/30 bg-surface/95 p-3 backdrop-blur-xl">
          <div>
            <p className="caption-5 text-muted">ยอดที่ต้องชำระ (จำลอง)</p>
            <Money
              value={cartTotal + shipping.price}
              className="title-2 text-gold-soft"
            />
          </div>
          <button
            type="button"
            onClick={submit}
            className="btn btn-primary px-4"
          >
            ยืนยันคำสั่งซื้อ
          </button>
        </div>
      </div>
    </div>
  );
}
