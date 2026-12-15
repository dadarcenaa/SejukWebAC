import { Suspense } from "react";
import type { Metadata } from "next";
import {
  PhoneCall,
  Mail,
  MapPin,
  Clock,
  ShieldCheck,
  MessageCircle,
} from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { BookingForm } from "@/components/BookingForm";
import { buildWhatsAppLink, siteConfig } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Kontak & Booking Jadwal",
  description:
    "Pesan teknisi cuci dan servis AC panggilan secara online atau via WhatsApp. Pilih tanggal dan sesi kunjungan sesuai waktu Anda.",
};

export default function KontakPage() {
  const waHref = buildWhatsAppLink(
    `Halo ${siteConfig.brandName}, saya ingin menjadwalkan layanan cuci/servis AC.`
  );

  return (
    <>
      <PageHeader
        eyebrow="Booking & Layanan Pelanggan"
        title="Jadwalkan Teknisi AC ke Lokasi Anda"
        description="Isi formulir booking di bawah ini untuk pencatatan tiket jadwal, atau hubungi admin kami langsung lewat WhatsApp untuk respon cepat."
        breadcrumbLabel="Kontak & Booking"
      />

      <section
        id="booking"
        className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16"
      >
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="rounded-3xl border border-border bg-white p-8 text-sm text-slate-500">
                  Memuat formulir pemesanan...
                </div>
              }
            >
              <BookingForm />
            </Suspense>
          </div>

          <aside className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-sky-200 bg-gradient-to-br from-sky-700 to-cyan-600 p-6 text-white shadow-md sm:p-8">
              <p className="text-xs font-bold uppercase tracking-wider text-sky-100">
                Respon Cepat
              </p>
              <h2 className="mt-1.5 text-2xl font-extrabold">
                Butuh Teknisi Hari Ini Juga?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-sky-100">
                Klik tombol di bawah untuk langsung terhubung dengan koordinator
                teknisi kami via WhatsApp.
              </p>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-extrabold text-sky-800 shadow-sm hover:bg-sky-50"
              >
                <MessageCircle className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                <span>Chat WhatsApp {siteConfig.phoneDisplay}</span>
              </a>
            </div>

            <div className="rounded-3xl border border-border bg-white p-6 shadow-xs sm:p-8">
              <h2 className="text-lg font-extrabold text-slate-900">
                Informasi Kontak Resmi
              </h2>
              <dl className="mt-5 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <PhoneCall
                    className="mt-0.5 h-5 w-5 shrink-0 text-sky-600"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-bold text-slate-900">Telepon &amp; WhatsApp</dt>
                    <dd className="text-slate-600">{siteConfig.phoneDisplay}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail
                    className="mt-0.5 h-5 w-5 shrink-0 text-sky-600"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-bold text-slate-900">Email Penawaran / Kantor</dt>
                    <dd className="text-slate-600">{siteConfig.email}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock
                    className="mt-0.5 h-5 w-5 shrink-0 text-sky-600"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-bold text-slate-900">Jam Operasional</dt>
                    <dd className="text-slate-600">{siteConfig.operatingHours}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-sky-600"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-bold text-slate-900">Kantor &amp; Posko Utama</dt>
                    <dd className="text-slate-600">{siteConfig.address}</dd>
                  </div>
                </div>
              </dl>

              <div className="mt-6 flex items-center gap-2.5 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-xs font-bold text-emerald-800">
                <ShieldCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>
                  Setiap pesanan dilindungi garansi pengerjaan {siteConfig.warrantyDays}{" "}
                  hari &amp; tanpa biaya jika masalah belum tertangani sesuai
                  kesepakatan.
                </span>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
