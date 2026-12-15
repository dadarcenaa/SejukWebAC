"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { MapPin, CheckCircle2, X, ZoomIn } from "lucide-react";
import { galleryItems, type GalleryItem } from "@/data/site-config";

const filterOptions: {
  key: "all" | GalleryItem["category"];
  label: string;
}[] = [
  { key: "all", label: "Semua Pekerjaan" },
  { key: "cuci", label: "Cuci AC" },
  { key: "servis", label: "Servis & Freon" },
  { key: "instalasi", label: "Instalasi" },
  { key: "komersial", label: "Komersial" },
];

export function GalleryShowcase() {
  const [activeFilter, setActiveFilter] = useState<
    "all" | GalleryItem["category"]
  >("all");
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const visibleItems =
    activeFilter === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeFilter);

  function openPreview(item: GalleryItem) {
    setSelectedItem(item);
    dialogRef.current?.showModal();
  }

  function closePreview() {
    dialogRef.current?.close();
    setSelectedItem(null);
  }

  return (
    <div>
      <search aria-label="Filter dokumentasi pekerjaan">
        <div className="flex flex-wrap gap-2">
          {filterOptions.map((option) => {
            const isPressed = activeFilter === option.key;
            return (
              <button
                key={option.key}
                type="button"
                aria-pressed={isPressed}
                onClick={() => setActiveFilter(option.key)}
                className={`min-h-11 rounded-full px-4 py-2 text-sm font-bold transition-colors ${
                  isPressed
                    ? "bg-sky-600 text-white shadow-sm"
                    : "border border-border bg-white text-slate-700 hover:bg-sky-50"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </search>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {visibleItems.map((item) => (
          <article
            key={item.id}
            className="group overflow-hidden rounded-2xl border border-border bg-white shadow-xs transition-all hover:shadow-md"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-sky-50">
              <Image
                src={item.image}
                alt={item.title}
                width={800}
                height={600}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-sky-800 shadow-xs backdrop-blur-xs">
                {item.categoryLabel}
              </span>
              <button
                type="button"
                onClick={() => openPreview(item)}
                aria-label={`Lihat detail ${item.title}`}
                className="absolute bottom-4 right-4 inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-slate-900/85 px-3.5 py-2 text-xs font-bold text-white backdrop-blur-xs transition-colors hover:bg-sky-700"
              >
                <ZoomIn className="h-4 w-4" aria-hidden="true" />
                <span>Detail</span>
              </button>
            </div>

            <div className="p-6">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-sky-700">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{item.location}</span>
              </div>
              <h2 className="mt-2 text-xl font-bold text-slate-900">
                {item.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {item.summary}
              </p>
              <p className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                {item.metrics}
              </p>
            </div>
          </article>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        closedby="any"
        aria-labelledby="gallery-dialog-title"
        onCancel={closePreview}
        className="m-auto max-w-2xl rounded-3xl border border-border bg-white p-0 shadow-2xl open:flex open:flex-col"
      >
        {selectedItem && (
          <div>
            <div className="relative aspect-[4/3] w-full bg-sky-50">
              <Image
                src={selectedItem.image}
                alt={selectedItem.title}
                width={800}
                height={600}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={closePreview}
                aria-label="Tutup jendela pratinjau"
                className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-slate-800 shadow-md hover:bg-sky-50"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="p-6 sm:p-8">
              <span className="inline-flex rounded-full bg-sky-50 px-3 py-1 text-xs font-bold text-sky-700">
                {selectedItem.categoryLabel} &bull; {selectedItem.location}
              </span>
              <h3
                id="gallery-dialog-title"
                className="mt-3 text-2xl font-extrabold text-slate-900"
              >
                {selectedItem.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {selectedItem.summary}
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4">
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-700">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  {selectedItem.metrics}
                </span>
                <button
                  type="button"
                  onClick={closePreview}
                  className="min-h-11 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-bold text-white hover:bg-slate-800"
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
