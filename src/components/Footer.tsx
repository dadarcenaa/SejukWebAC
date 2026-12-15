import Link from "next/link";
import { Snowflake, MapPin, Clock, Phone, Mail, ShieldCheck } from "lucide-react";
import { siteConfig, services, buildWhatsAppLink } from "@/data/site-config";

export function Footer() {
  const waHref = buildWhatsAppLink(
    `Halo ${siteConfig.brandName}, saya ingin konsultasi layanan AC.`
  );

  return (
    <footer className="border-t border-border bg-slate-900 text-slate-200">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400 to-cyan-400 text-slate-950">
                <Snowflake className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="text-xl font-extrabold tracking-tight text-white">
                {siteConfig.brandName}
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              {siteConfig.description}
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-300">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              Garansi Pengerjaan {siteConfig.warrantyDays} Hari
            </div>
          </div>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-white">
              Navigasi
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li>
                <Link href="/" className="hover:text-sky-300 transition-colors">
                  Beranda
                </Link>
              </li>
              <li>
                <Link
                  href="/layanan"
                  className="hover:text-sky-300 transition-colors"
                >
                  Layanan &amp; Daftar Harga
                </Link>
              </li>
              <li>
                <Link
                  href="/tentang"
                  className="hover:text-sky-300 transition-colors"
                >
                  Tentang Kami
                </Link>
              </li>
              <li>
                <Link
                  href="/galeri"
                  className="hover:text-sky-300 transition-colors"
                >
                  Galeri &amp; Portofolio
                </Link>
              </li>
              <li>
                <Link
                  href="/kontak"
                  className="hover:text-sky-300 transition-colors"
                >
                  Kontak &amp; Booking
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-white">
              Layanan Utama
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              {services.slice(0, 5).map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/layanan#${service.slug}`}
                    className="hover:text-sky-300 transition-colors"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-white">
              Hubungi Kami
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-sky-400"
                  aria-hidden="true"
                />
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-white hover:text-sky-300"
                >
                  {siteConfig.phoneDisplay} (WhatsApp)
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0 text-sky-400"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="hover:text-sky-300"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-sky-400"
                  aria-hidden="true"
                />
                <span>{siteConfig.operatingHours}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-sky-400"
                  aria-hidden="true"
                />
                <span>{siteConfig.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 text-xs text-slate-400 sm:flex-row">
          <p>
            &copy; 2026 {siteConfig.brandName}. Seluruh hak
            cipta dilindungi.
          </p>
          <p>Area layanan: {siteConfig.serviceAreas.slice(0, 4).join(", ")} &amp; sekitarnya.</p>
        </div>
      </div>
    </footer>
  );
}
