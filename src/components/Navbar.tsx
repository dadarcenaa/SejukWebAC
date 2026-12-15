"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Snowflake, PhoneCall } from "lucide-react";
import { siteConfig, buildWhatsAppLink } from "@/data/site-config";

const navLinks = [
  { href: "/", label: "Beranda" },
  { href: "/layanan", label: "Layanan & Harga" },
  { href: "/tentang", label: "Tentang Kami" },
  { href: "/galeri", label: "Galeri" },
  { href: "/kontak", label: "Kontak" },
];

export function Navbar() {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const mobileOpen = openForPath === pathname;

  const waHref = buildWhatsAppLink(
    `Halo ${siteConfig.brandName}, saya ingin memesan layanan cuci/servis AC.`
  );

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-lg py-1 pr-2 transition-opacity hover:opacity-90"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-cyan-500 text-white shadow-sm shadow-sky-500/25">
            <Snowflake className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-lg font-extrabold tracking-tight text-slate-900">
              {siteConfig.brandName}
            </span>
            <span className="text-[11px] font-medium text-sky-700">
              Servis &amp; Cuci AC
            </span>
          </span>
        </Link>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-1 md:flex">
          {navLinks.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? "bg-sky-50 text-sky-700"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-sky-200 bg-sky-50 px-3.5 py-2 text-sm font-semibold text-sky-800 transition-colors hover:bg-sky-100"
          >
            <PhoneCall className="h-4 w-4 text-sky-600" aria-hidden="true" />
            <span>{siteConfig.phoneDisplay}</span>
          </a>
          <Link
            href="/kontak#booking"
            className="inline-flex min-h-11 items-center justify-center rounded-xl bg-sky-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm shadow-sky-600/25 transition-all hover:bg-sky-700"
          >
            Pesan Teknisi
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpenForPath(mobileOpen ? null : pathname)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-white text-slate-700 hover:bg-sky-50 md:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-menu"
          className="border-t border-border bg-white px-4 pb-5 pt-3 shadow-lg md:hidden"
        >
          <nav aria-label="Navigasi seluler" className="flex flex-col gap-1">
            {navLinks.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpenForPath(null)}
                  aria-current={active ? "page" : undefined}
                  className={`flex min-h-12 items-center rounded-xl px-4 text-base font-semibold ${
                    active
                      ? "bg-sky-50 text-sky-700"
                      : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 grid grid-cols-1 gap-2.5 border-t border-border pt-4">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-12 items-center justify-center gap-2 rounded-xl border border-sky-200 bg-sky-50 px-4 text-sm font-bold text-sky-800"
            >
              <PhoneCall className="h-4 w-4" aria-hidden="true" />
              Chat WhatsApp ({siteConfig.phoneDisplay})
            </a>
            <Link
              href="/kontak#booking"
              onClick={() => setOpenForPath(null)}
              className="flex min-h-12 items-center justify-center rounded-xl bg-sky-600 px-4 text-sm font-bold text-white shadow-sm"
            >
              Pesan Teknisi Sekarang
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
