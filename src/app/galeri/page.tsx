import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { GalleryShowcase } from "@/components/GalleryShowcase";

export const metadata: Metadata = {
  title: "Galeri & Portofolio",
  description:
    "Dokumentasi pengerjaan cuci AC rumah tangga, pengisian freon R32, instalasi, hingga kontrak perawatan AC kantor oleh teknisi SejukPro.",
};

export default function GaleriPage() {
  return (
    <>
      <PageHeader
        eyebrow="Portofolio Lapangan"
        title="Hasil Pengerjaan Rapi & Terukur di Rumah hingga Kantor"
        description="Lihat dokumentasi pekerjaan cuci AC, diagnosa freon, instalasi unit baru, dan perawatan berkala perkantoran oleh tim teknisi kami."
        breadcrumbLabel="Galeri"
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <GalleryShowcase />

        <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-3xl border border-sky-200 bg-surface-ice p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
              Butuh Penawaran Perawatan AC untuk Kantor atau Ruko?
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Kami melayani kontrak maintenance berkala lengkap dengan invoice
              resmi dan jadwal fleksibel.
            </p>
          </div>
          <Link
            href="/kontak?layanan=Kontrak%20Perawatan%20Kantor%20%26%20Ruko#booking"
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-sky-600 px-6 py-3 text-sm font-bold text-white hover:bg-sky-700"
          >
            <span>Ajukan Jadwal Survei</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
