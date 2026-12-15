import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Info } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { ServiceCard } from "@/components/ServiceCard";
import { PriceCalculator } from "@/components/PriceCalculator";
import { priceTiers, services, siteConfig } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Layanan & Daftar Harga",
  description:
    "Daftar lengkap layanan cuci AC, servis kerusakan, isi ulang freon R32/R410A, bongkar pasang AC, serta kalkulator estimasi biaya transparan.",
};

export default function LayananPage() {
  return (
    <>
      <PageHeader
        eyebrow="Layanan & Tarif Resmi"
        title="Daftar Layanan & Harga Transparan Tanpa Biaya Tersembunyi"
        description="Pilih paket perawatan AC rumah maupun komersial sesuai kebutuhan Anda. Semua pengerjaan dilengkapi standar kebersihan tinggi dan garansi 30 hari."
        breadcrumbLabel="Layanan & Harga"
      />

      {/* Services Grid */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} detailed />
          ))}
        </div>
      </section>

      {/* Interactive Calculator */}
      <section
        id="kalkulator"
        className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8 lg:pb-16"
      >
        <PriceCalculator />
      </section>

      {/* Transparent Pricing Table */}
      <section
        id="harga"
        className="border-t border-border bg-white py-14 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-sky-700">
                Tabel Tarif Standar
              </p>
              <h2 className="mt-1.5 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                Perbandingan Harga Berdasarkan Kapasitas AC
              </h2>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3.5 py-1.5 text-xs font-bold text-emerald-700">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              Garansi {siteConfig.warrantyDays} Hari
            </span>
          </div>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-border shadow-2xs">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead className="bg-sky-50 text-xs font-bold uppercase tracking-wider text-slate-700">
                <tr>
                  <th scope="col" className="px-5 py-4">
                    Jenis Layanan
                  </th>
                  <th scope="col" className="px-5 py-4">
                    0.5 – 1 PK
                  </th>
                  <th scope="col" className="px-5 py-4">
                    1.5 – 2.5 PK
                  </th>
                  <th scope="col" className="px-5 py-4">
                    Cassette / Standing
                  </th>
                  <th scope="col" className="px-5 py-4">
                    Aksi
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border bg-white">
                {priceTiers.map((tier) => (
                  <tr key={tier.id} className="hover:bg-sky-50/40">
                    <td className="px-5 py-4">
                      <p className="font-bold text-slate-900">{tier.service}</p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {tier.notes}
                      </p>
                    </td>
                    <td className="px-5 py-4 font-mono font-bold text-sky-700">
                      {tier.smallAcPrice}
                    </td>
                    <td className="px-5 py-4 font-mono font-bold text-sky-700">
                      {tier.largeAcPrice}
                    </td>
                    <td className="px-5 py-4 font-mono font-bold text-slate-800">
                      {tier.cassettePrice}
                    </td>
                    <td className="px-5 py-4">
                      <Link
                        href={`/kontak?layanan=${encodeURIComponent(tier.service)}#booking`}
                        className="inline-flex min-h-10 items-center rounded-lg bg-sky-50 px-3.5 py-2 text-xs font-bold text-sky-700 hover:bg-sky-600 hover:text-white transition-colors"
                      >
                        Pesan
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-sky-200 bg-sky-50/60 p-4 text-sm text-slate-700">
            <Info
              className="mt-0.5 h-5 w-5 shrink-0 text-sky-600"
              aria-hidden="true"
            />
            <p>
              <strong>Catatan Transparansi:</strong> Harga di atas berlaku untuk
              pengerjaan standar unit dengan akses aman. Untuk penggantian
              komponen (kapasitor, thermistor, modul PCB, atau pipa tembaga
              tambahan), teknisi akan menyampaikan rincian biaya dan meminta
              persetujuan Anda terlebih dahulu sebelum melakukan tindakan.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
