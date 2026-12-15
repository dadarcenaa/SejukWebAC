"use client";

import { useState } from "react";
import Link from "next/link";
import { Calculator, ArrowRight, MessageCircle, Minus, Plus } from "lucide-react";
import { buildWhatsAppLink, formatRupiah, siteConfig } from "@/data/site-config";

const calculatorServices = [
  {
    id: "cuci-reguler",
    label: "Cuci AC Reguler (Indoor + Outdoor)",
    prices: { small: 75000, large: 95000, cassette: 175000 },
  },
  {
    id: "overhaul",
    label: "Cuci Besar / Overhaul AC",
    prices: { small: 225000, large: 275000, cassette: 425000 },
  },
  {
    id: "tambah-freon",
    label: "Tambah Freon R32 / R410A / R22",
    prices: { small: 150000, large: 200000, cassette: 325000 },
  },
  {
    id: "isi-freon-penuh",
    label: "Isi Ulang Freon Penuh + Vakum",
    prices: { small: 275000, large: 350000, cassette: 550000 },
  },
  {
    id: "pasang-ac",
    label: "Jasa Pasang AC Baru / Pindahan",
    prices: { small: 250000, large: 325000, cassette: 650000 },
  },
  {
    id: "bongkar-pasang",
    label: "Paket Bongkar + Pasang AC",
    prices: { small: 375000, large: 450000, cassette: 850000 },
  },
] as const;

type CapacityKey = "small" | "large" | "cassette";

const capacityOptions: { key: CapacityKey; label: string; hint: string }[] = [
  { key: "small", label: "0.5 – 1 PK", hint: "Kamar tidur / ruang kecil" },
  { key: "large", label: "1.5 – 2.5 PK", hint: "Ruang tamu / kantor" },
  { key: "cassette", label: "Cassette / Standing", hint: "Ruang komersial" },
];

export function PriceCalculator() {
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    calculatorServices[0].id
  );
  const [capacity, setCapacity] = useState<CapacityKey>("small");
  const [units, setUnits] = useState<number>(1);

  const activeService =
    calculatorServices.find((item) => item.id === selectedServiceId) ??
    calculatorServices[0];
  const unitPrice = activeService.prices[capacity];
  const subtotal = unitPrice * units;
  const discountRate = units >= 5 ? 0.1 : 0;
  const discountAmount = Math.round(subtotal * discountRate);
  const total = subtotal - discountAmount;

  const capacityLabel =
    capacityOptions.find((c) => c.key === capacity)?.label ?? "0.5 – 1 PK";

  const waHref = buildWhatsAppLink(
    `Halo ${siteConfig.brandName}, saya mau pesan:\n- Layanan: ${activeService.label}\n- Kapasitas: ${capacityLabel}\n- Jumlah: ${units} unit\n- Estimasi: ${formatRupiah(total)}`
  );

  return (
    <section
      aria-labelledby="calc-heading"
      className="rounded-3xl border border-sky-200 bg-gradient-to-br from-white via-sky-50/70 to-cyan-50/60 p-6 shadow-sm sm:p-8 lg:p-10"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-700">
            <Calculator className="h-4 w-4" aria-hidden="true" />
            Simulasi Biaya Transparan
          </p>
          <h2
            id="calc-heading"
            className="mt-1.5 text-2xl font-extrabold text-slate-900 sm:text-3xl"
          >
            Kalkulator Estimasi Biaya AC
          </h2>
        </div>
        <span className="inline-flex w-fit items-center rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
          Diskon 10% otomatis untuk &ge; 5 unit
        </span>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <div>
            <label
              htmlFor="calc-service"
              className="block text-sm font-bold text-slate-800"
            >
              1. Pilih Jenis Layanan
            </label>
            <select
              id="calc-service"
              value={selectedServiceId}
              onChange={(e) => setSelectedServiceId(e.target.value)}
              className="mt-2 min-h-12 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base font-medium text-slate-900 shadow-2xs"
            >
              {calculatorServices.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>

          <fieldset>
            <legend className="text-sm font-bold text-slate-800">
              2. Pilih Kapasitas / Tipe Unit AC
            </legend>
            <div className="mt-2.5 grid gap-3 sm:grid-cols-3">
              {capacityOptions.map((option) => {
                const checked = capacity === option.key;
                return (
                  <label
                    key={option.key}
                    className={`flex min-h-16 cursor-pointer flex-col justify-center rounded-xl border p-3.5 transition-all ${
                      checked
                        ? "border-sky-600 bg-sky-50 ring-2 ring-sky-200"
                        : "border-slate-200 bg-white hover:border-sky-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name="ac-capacity"
                      value={option.key}
                      checked={checked}
                      onChange={() => setCapacity(option.key)}
                      className="sr-only"
                    />
                    <span className="text-sm font-bold text-slate-900">
                      {option.label}
                    </span>
                    <span className="mt-0.5 text-xs text-slate-500">
                      {option.hint}
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <div>
            <span
              id="unit-count-label"
              className="block text-sm font-bold text-slate-800"
            >
              3. Jumlah Unit AC
            </span>
            <div className="mt-2.5 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setUnits((u) => Math.max(1, u - 1))}
                aria-label="Kurangi jumlah unit AC"
                className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-300 bg-white text-slate-700 hover:bg-sky-50"
              >
                <Minus className="h-4 w-4" aria-hidden="true" />
              </button>
              <output
                aria-labelledby="unit-count-label"
                className="flex h-12 min-w-24 items-center justify-center rounded-xl border border-slate-200 bg-white px-4 font-mono text-lg font-bold text-slate-900"
              >
                {units} unit
              </output>
              <button
                type="button"
                onClick={() => setUnits((u) => Math.min(30, u + 1))}
                aria-label="Tambah jumlah unit AC"
                className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-300 bg-white text-slate-700 hover:bg-sky-50"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-sky-200 bg-white p-6 shadow-xs lg:col-span-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Ringkasan Estimasi
            </p>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex items-start justify-between gap-4">
                <dt className="text-slate-600">Layanan</dt>
                <dd className="text-right font-semibold text-slate-900">
                  {activeService.label}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-slate-600">Tarif satuan ({capacityLabel})</dt>
                <dd className="font-mono font-semibold text-slate-900">
                  {formatRupiah(unitPrice)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-slate-600">Jumlah unit</dt>
                <dd className="font-mono font-semibold text-slate-900">
                  &times; {units}
                </dd>
              </div>
              {discountAmount > 0 && (
                <div className="flex items-center justify-between gap-4 text-emerald-700">
                  <dt className="font-medium">Diskon Volume (10%)</dt>
                  <dd className="font-mono font-bold">
                    -{formatRupiah(discountAmount)}
                  </dd>
                </div>
              )}
            </dl>

            <div className="mt-5 border-t border-dashed border-slate-200 pt-4">
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-sm font-bold text-slate-700">
                  Estimasi Total
                </span>
                <span className="font-mono text-3xl font-extrabold text-sky-700">
                  {formatRupiah(total)}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-500">
                *Sudah termasuk biaya kunjungan teknisi area Jabodetabek. Biaya
                material tambahan (bila ada) diinformasikan sebelum dikerjakan.
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-2.5">
            <Link
              href={`/kontak?layanan=${encodeURIComponent(activeService.label)}&pk=${encodeURIComponent(capacityLabel)}&jumlah=${units}#booking`}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-sky-600 px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-sky-700"
            >
              <span>Lanjut Isi Form Booking</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-3 text-sm font-bold text-emerald-800 transition-colors hover:bg-emerald-100"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Kirim Estimasi ke WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
