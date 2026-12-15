import Link from "next/link";
import {
  Wind,
  Wrench,
  Gauge,
  Sparkles,
  Settings,
  Building2,
  CheckCircle2,
  ArrowRight,
  Clock,
  ShieldCheck,
} from "lucide-react";
import type { ServiceItem } from "@/data/site-config";

function ServiceIcon({ slug }: { slug: string }) {
  const iconClass = "h-6 w-6 text-sky-600";
  switch (slug) {
    case "cuci-ac-reguler":
      return <Wind className={iconClass} aria-hidden="true" />;
    case "deep-clean-overhaul":
      return <Sparkles className={iconClass} aria-hidden="true" />;
    case "isi-freon":
      return <Gauge className={iconClass} aria-hidden="true" />;
    case "servis-perbaikan":
      return <Wrench className={iconClass} aria-hidden="true" />;
    case "bongkar-pasang":
      return <Settings className={iconClass} aria-hidden="true" />;
    default:
      return <Building2 className={iconClass} aria-hidden="true" />;
  }
}

export function ServiceCard({
  service,
  detailed = false,
}: {
  service: ServiceItem;
  detailed?: boolean;
}) {
  return (
    <article
      id={detailed ? service.slug : undefined}
      className={`group relative flex flex-col justify-between rounded-2xl border bg-white p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md ${
        service.popular
          ? "border-sky-300 ring-1 ring-sky-200/70"
          : "border-border"
      }`}
    >
      {service.popular && (
        <span className="absolute -top-3 right-5 rounded-full bg-gradient-to-r from-sky-600 to-cyan-500 px-3 py-1 text-xs font-bold text-white shadow-sm">
          Paling Diminati
        </span>
      )}

      <div>
        <div className="flex items-start justify-between gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-50 border border-sky-100">
            <ServiceIcon slug={service.slug} />
          </div>
          <div className="text-right">
            <p className="font-mono text-sm font-bold text-sky-700">
              {service.priceLabel}
            </p>
            <p className="text-xs text-slate-500">{service.unit}</p>
          </div>
        </div>

        <h3 className="mt-5 text-xl font-bold text-slate-900">{service.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          {detailed ? service.description : service.shortDesc}
        </p>

        {detailed && (
          <>
            <div className="mt-4 flex flex-wrap gap-3 text-xs font-medium text-slate-600">
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-50 px-2.5 py-1">
                <Clock className="h-3.5 w-3.5 text-sky-600" aria-hidden="true" />
                {service.duration}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 px-2.5 py-1 text-emerald-700">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                {service.warranty}
              </span>
            </div>

            <ul className="mt-5 space-y-2 border-t border-border/70 pt-4 text-sm text-slate-600">
              {service.includes.map((point) => (
                <li key={point} className="flex items-start gap-2">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-cyan-600"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>

      <div className="mt-6 flex items-center justify-between gap-3 border-t border-border/60 pt-4">
        <Link
          href={`/kontak?layanan=${encodeURIComponent(service.name)}#booking`}
          className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-sky-50 px-4 py-2.5 text-sm font-bold text-sky-700 transition-colors group-hover:bg-sky-600 group-hover:text-white"
        >
          <span>Pesan Layanan</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
