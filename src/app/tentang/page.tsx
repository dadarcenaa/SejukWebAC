import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  Award,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  Users,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { siteConfig } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description:
    "Mengenal tim teknisi AC bersertifikat SejukPro, standar kebersihan kerja 12-poin, visi pelayanan, serta area jangkauan Jabodetabek.",
};

const values = [
  {
    icon: ShieldCheck,
    title: "Kejujuran Diagnosa",
    description:
      "Kami hanya merekomendasikan isi freon atau ganti komponen jika hasil pengukuran manifold dan multimeter memang menunjukkannya.",
  },
  {
    icon: Sparkles,
    title: "Kebersihan Rumah Terjaga",
    description:
      "Setiap pengerjaan wajib memakai alas kerja dan plastik penampung air. Selesai kerja, area sekitar AC dibersihkan kembali.",
  },
  {
    icon: Award,
    title: "Teknisi Terlatih & Berseragam",
    description:
      "Seluruh teknisi melewati pelatihan sistem AC inverter modern, penanganan refrigeran R32 ramah ozon, dan etika pelayanan pelanggan.",
  },
  {
    icon: Users,
    title: "Dukungan Purna Jual",
    description:
      "Setiap transaksi tercatat dengan nomor tiket dan dilindungi garansi pengerjaan selama 30 hari penuh.",
  },
];

export default function TentangPage() {
  return (
    <>
      <PageHeader
        eyebrow="Profil Perusahaan"
        title="Teknisi AC Profesional yang Mengutamakan Kejujuran & Kerapian"
        description={`${siteConfig.brandName} hadir untuk mengubah pengalaman panggil tukang AC menjadi lebih pasti, bersih, transparan, dan bergaransi.`}
        breadcrumbLabel="Tentang Kami"
      />

      {/* Story + Team Photo */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Berawal dari Kebutuhan Layanan AC yang Jujur &amp; Terstandar
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Banyak pemilik rumah dan pengelola kantor pernah mengalami kendala
              klasik saat memanggil jasa servis AC: datang terlambat, ruangan
              jadi kotor terkena cipratan air, hingga saran tambah freon yang
              tidak jelas ukurannya.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              {siteConfig.brandName} membangun sistem kerja berbasis SOP terukur.
              Setiap unit diperiksa suhu embusan dan tekanan freonnya secara
              terbuka di hadapan pelanggan, sehingga Anda tahu persis kondisi AC
              sebelum dan sesudah ditangani.
            </p>

            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                "Teknisi berseragam & beridentitas resmi",
                "Peralatan jet pump & vakum standar HVAC",
                "Tanpa biaya tersembunyi di akhir",
                "Tersedia layanan rumah & kontrak kantor",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm font-semibold text-slate-800"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-sky-600"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-sky-200 bg-white p-2.5 shadow-lg">
              <Image
                src="/images/tim-teknisi.svg"
                alt="Tim teknisi AC SejukPro berseragam biru dengan peralatan servis lengkap"
                width={800}
                height={600}
                className="h-auto w-full rounded-2xl bg-sky-50 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="border-y border-border bg-surface-ice py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-sky-700">
              Nilai Pelayanan
            </p>
            <h2 className="mt-1.5 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              4 Komitmen yang Selalu Kami Pegang
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((val) => {
              const Icon = val.icon;
              return (
                <article
                  key={val.title}
                  className="rounded-2xl border border-sky-100 bg-white p-6 shadow-2xs"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-slate-900">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {val.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Coverage Area */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="rounded-3xl border border-border bg-white p-6 shadow-xs sm:p-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-700">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                Jangkauan Layanan
              </p>
              <h2 className="mt-1.5 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                Siap Datang ke Wilayah Jabodetabek
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Tim lapangan kami tersebar di beberapa titik posko agar waktu
                tempuh lebih singkat dan teknisi tiba tepat sesuai slot pilihan
                Anda.
              </p>
            </div>
            <Link
              href="/kontak#booking"
              className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-sky-600 px-6 py-3 text-sm font-bold text-white hover:bg-sky-700"
            >
              <span>Cek Slot Hari Ini</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {siteConfig.serviceAreas.map((area) => (
              <li
                key={area}
                className="flex items-center gap-2 rounded-xl border border-sky-100 bg-sky-50/50 px-4 py-3 text-sm font-bold text-slate-800"
              >
                <MapPin className="h-4 w-4 shrink-0 text-sky-600" aria-hidden="true" />
                <span>{area}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
