import Link from "next/link";
import Image from "next/image";
import {
  ShieldCheck,
  Clock,
  Sparkles,
  CheckCircle2,
  Star,
  ArrowRight,
  PhoneCall,
  MapPin,
  ChevronDown,
  ThermometerSnowflake,
  BadgeCheck,
  Droplets,
} from "lucide-react";
import {
  siteConfig,
  services,
  testimonials,
  faqs,
  buildWhatsAppLink,
} from "@/data/site-config";
import { ServiceCard } from "@/components/ServiceCard";

const workflowSteps = [
  {
    step: "01",
    title: "Pesan Jadwal Online / WA",
    description:
      "Pilih layanan, jumlah unit AC, dan sesi waktu kunjungan yang paling sesuai dengan jadwal Anda.",
  },
  {
    step: "02",
    title: "Teknisi Datang Tepat Waktu",
    description:
      "Teknisi berseragam datang membawa alat lengkap, cover pelindung anti-tumpah, serta alat ukur tekanan & suhu.",
  },
  {
    step: "03",
    title: "Uji Dingin & Garansi 30 Hari",
    description:
      "Pengecekan hasil akhir bersama Anda. Pembayaran dilakukan setelah selesai dan garansi 30 hari langsung aktif.",
  },
];

const sopHighlights = [
  {
    icon: Droplets,
    title: "Bebas Cipratan & Kotoran",
    text: "Wajib menggunakan cover plastik penampung air dan alas terpal pelindung perabot rumah Anda.",
  },
  {
    icon: ThermometerSnowflake,
    title: "Ukur Suhu & Tekanan Nyata",
    text: "Kami tidak sekadar menyemprot — suhu embusan dan tekanan freon dicek dengan alat ukur digital.",
  },
  {
    icon: BadgeCheck,
    title: "Harga Jelas Sebelum Kerja",
    text: "Tidak ada biaya tersembunyi. Jika butuh tambah freon atau sparepart, teknisi konfirmasi tarif dulu.",
  },
];

export default function HomePage() {
  const waHref = buildWhatsAppLink(
    `Halo ${siteConfig.brandName}, saya ingin memesan layanan cuci/servis AC hari ini.`
  );

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "HVACBusiness",
    name: siteConfig.brandName,
    description: siteConfig.description,
    telephone: siteConfig.phoneDisplay,
    email: siteConfig.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address,
      addressCountry: "ID",
    },
    areaServed: siteConfig.serviceAreas,
    openingHours: "Mo-Su 07:00-21:00",
    priceRange: "Rp75.000 - Rp850.000",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-sky-50 via-cyan-50/40 to-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-sky-200/40 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-cyan-200/30 blur-3xl"
        />

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:px-8 lg:py-20">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white px-3.5 py-1.5 text-xs font-bold text-sky-800 shadow-2xs">
              <ShieldCheck className="h-4 w-4 text-emerald-600" aria-hidden="true" />
              <span>Teknisi Bersertifikat &bull; Garansi {siteConfig.warrantyDays} Hari</span>
            </div>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
              AC Kembali{" "}
              <span className="bg-gradient-to-r from-sky-600 to-cyan-500 bg-clip-text text-transparent">
                Dingin Maksimal
              </span>
              , Bersih &amp; Hemat Listrik.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Layanan profesional cuci AC, servis perbaikan, isi freon R32/R410A,
              hingga bongkar pasang untuk rumah, apartemen, dan kantor.{" "}
              <strong className="font-semibold text-slate-800">
                Harga transparan mulai Rp 75.000
              </strong>{" "}
              dengan pengerjaan rapi bebas cipratan.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/kontak#booking"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-sky-600 px-6 py-3.5 text-base font-bold text-white shadow-md shadow-sky-600/25 transition-all hover:bg-sky-700"
              >
                <span>Pesan Teknisi Sekarang</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/layanan#harga"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-sky-200 bg-white px-6 py-3.5 text-base font-bold text-sky-800 transition-colors hover:bg-sky-50"
              >
                <span>Cek Daftar Harga</span>
              </Link>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm font-medium text-slate-600">
              <span className="inline-flex items-center gap-2">
                <Clock className="h-4 w-4 text-sky-600" aria-hidden="true" />
                {siteConfig.responseTime}
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-sky-600" aria-hidden="true" />
                Jabodetabek &amp; Sekitarnya
              </span>
            </div>
          </div>

          <div className="relative lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-sky-200 bg-white p-2.5 shadow-xl shadow-sky-900/10">
              <Image
                src="/images/hero-ac.svg"
                alt="Ilustrasi teknisi SejukPro memeriksa unit AC split di ruang keluarga yang bersih dan sejuk"
                width={960}
                height={640}
                priority
                className="h-auto w-full rounded-2xl bg-sky-50 object-cover"
              />
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 sm:absolute sm:-bottom-5 sm:left-6 sm:right-6 sm:mt-0 sm:grid-cols-2">
              <div className="flex items-center gap-3 rounded-2xl border border-sky-100 bg-white/95 p-3.5 shadow-lg backdrop-blur-sm">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-slate-500">
                    Cuci AC Split
                  </p>
                  <p className="font-mono text-sm font-extrabold text-slate-900">
                    Rp 75.000 / unit
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-2xl border border-sky-100 bg-white/95 p-3.5 shadow-lg backdrop-blur-sm">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-500">
                  <Star className="h-5 w-5 fill-amber-400" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-slate-500">
                    Kepuasan Pelanggan
                  </p>
                  <p className="font-mono text-sm font-extrabold text-slate-900">
                    4.9 / 5.0 (640+ ulasan)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Stats Bar */}
      <section aria-label="Statistik layanan" className="border-b border-border bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 lg:grid-cols-4 lg:px-8 lg:py-10">
          {siteConfig.stats.map((stat) => (
            <div key={stat.label} className="text-center lg:text-left">
              <p className="font-mono text-2xl font-extrabold text-sky-700 sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-600">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Services */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-sky-700">
              Layanan Lengkap
            </p>
            <h2 className="mt-1.5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Solusi Perawatan AC Rumah &amp; Bisnis
            </h2>
          </div>
          <Link
            href="/layanan"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-sky-700 hover:text-sky-800"
          >
            <span>Lihat semua layanan &amp; kalkulator harga</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.slice(0, 6).map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </section>

      {/* SOP & Quality Section */}
      <section className="border-y border-border bg-surface-ice">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-20">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-sky-200 bg-white p-2.5 shadow-md">
              <Image
                src="/images/cuci-ac.svg"
                alt="Teknisi mencuci AC menggunakan cover pelindung anti-ciprat"
                width={800}
                height={600}
                className="h-auto w-full rounded-2xl bg-sky-50 object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-700">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              Standar Kerja SejukPro
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Bersih Maksimal Tanpa Bikin Rumah Berantakan
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Kami memahami kekhawatiran Anda saat memanggil tukang AC ke rumah.
              Karena itu setiap teknisi kami bekerja mengikuti 12-poin SOP
              kebersihan dan keselamatan kerja.
            </p>

            <div className="mt-8 space-y-5">
              {sopHighlights.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-4 rounded-2xl border border-sky-100 bg-white p-4 shadow-2xs"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-slate-900">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-600">{item.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-sky-700">
            Proses Mudah &amp; Cepat
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            3 Langkah AC Dingin Kembali
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {workflowSteps.map((item) => (
            <div
              key={item.step}
              className="relative rounded-2xl border border-border bg-white p-7 shadow-2xs"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-sky-600 font-mono text-sm font-extrabold text-white">
                {item.step}
              </span>
              <h3 className="mt-5 text-xl font-bold text-slate-900">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-y border-border bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-sky-700">
                Kata Pelanggan
              </p>
              <h2 className="mt-1.5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Dipercaya Rumah Tangga hingga Klinik &amp; Kantor
              </h2>
            </div>
            <Link
              href="/galeri"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-sky-700 hover:text-sky-800"
            >
              <span>Lihat dokumentasi pekerjaan</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {testimonials.map((item) => (
              <figure
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-border bg-sky-50/40 p-6"
              >
                <div>
                  <div
                    className="flex items-center gap-1 text-amber-400"
                    aria-label={`Rating ${item.rating} dari 5 bintang`}
                  >
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-amber-400"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <blockquote className="mt-4 text-sm leading-relaxed text-slate-700">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>

                <figcaption className="mt-6 border-t border-sky-100 pt-4">
                  <p className="text-sm font-bold text-slate-900">{item.name}</p>
                  <p className="text-xs text-slate-500">
                    {item.role} &bull; {item.area}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-sky-700">
                    {item.service}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-sky-700">
            Pertanyaan Umum
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Yang Sering Ditanyakan Pelanggan
          </h2>
        </div>

        <div className="mt-10 space-y-3" aria-label="Pertanyaan yang sering diajukan">
          {faqs.map((item, idx) => (
            <details
              key={item.question}
              name="faq-home"
              open={idx === 0}
              className="group rounded-2xl border border-border bg-white p-5 transition-colors open:border-sky-300 open:bg-sky-50/30"
            >
              <summary className="flex items-center justify-between gap-4 text-left text-base font-bold text-slate-900">
                <span>{item.question}</span>
                <ChevronDown
                  className="h-5 w-5 shrink-0 text-sky-600 transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-20">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-sky-700 via-sky-600 to-cyan-600 px-6 py-12 text-white shadow-xl sm:px-12 sm:py-14">
          <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                AC Tidak Dingin, Bocor Air, atau Jadwal Cuci Rutin?
              </h2>
              <p className="mt-3 text-base text-sky-100">
                Jadwalkan teknisi {siteConfig.brandName} hari ini. Respon cepat,
                pengerjaan bersih, dan bergaransi {siteConfig.warrantyDays} hari.
              </p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Link
                href="/kontak#booking"
                className="inline-flex min-h-12 items-center justify-center rounded-xl bg-white px-6 py-3 text-sm font-extrabold text-sky-800 shadow-sm transition-colors hover:bg-sky-50"
              >
                Isi Form Booking
              </Link>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/40 bg-sky-800/30 px-6 py-3 text-sm font-bold text-white backdrop-blur-xs transition-colors hover:bg-sky-800/50"
              >
                <PhoneCall className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp {siteConfig.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
