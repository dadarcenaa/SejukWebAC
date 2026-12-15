"use client";

import { useState, useRef, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  MessageCircle,
  CalendarClock,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { buildWhatsAppLink, services, siteConfig } from "@/data/site-config";

interface FormErrors {
  name?: string;
  phone?: string;
  address?: string;
  service?: string;
  date?: string;
}

interface BookingResult {
  ticketId: string;
  whatsappUrl: string;
  summary: {
    name: string;
    service: string;
    units: string;
    date: string;
    timeSlot: string;
  };
}

export function BookingForm() {
  const searchParams = useSearchParams();
  const initialService = searchParams.get("layanan") ?? services[0].name;
  const initialPk = searchParams.get("pk") ?? "0.5 – 1 PK";
  const initialUnits = searchParams.get("jumlah") ?? "1";

  const formRef = useRef<HTMLFormElement>(null);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [area, setArea] = useState(siteConfig.serviceAreas[0]);
  const [address, setAddress] = useState("");
  const [service, setService] = useState(initialService);
  const [capacity, setCapacity] = useState(initialPk);
  const [units, setUnits] = useState(initialUnits);
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("Pagi (08.00 – 11.00 WIB)");
  const [notes, setNotes] = useState("");

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [result, setResult] = useState<BookingResult | null>(null);

  function validateField(field: keyof FormErrors, value: string): string | undefined {
    const trimmed = value.trim();
    if (field === "name" && trimmed.length < 2) {
      return "Masukkan nama lengkap minimal 2 karakter.";
    }
    if (field === "phone") {
      const digits = trimmed.replace(/\D/g, "");
      if (digits.length < 9 || digits.length > 15) {
        return "Masukkan nomor WhatsApp aktif (9–15 digit angka).";
      }
    }
    if (field === "address" && trimmed.length < 10) {
      return "Masukkan alamat lengkap (jalan, nomor rumah, patokan).";
    }
    if (field === "date" && !trimmed) {
      return "Pilih tanggal kunjungan yang diinginkan.";
    }
    return undefined;
  }

  function handleBlur(field: keyof FormErrors, value: string) {
    if (!value) return;
    const errorMsg = validateField(field, value);
    setErrors((prev) => ({ ...prev, [field]: errorMsg }));
  }

  function clearError(field: keyof FormErrors) {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setServerError(null);

    const nextErrors: FormErrors = {
      name: validateField("name", name),
      phone: validateField("phone", phone),
      address: validateField("address", address),
      date: validateField("date", date),
    };

    setErrors(nextErrors);

    const firstInvalidKey = (Object.keys(nextErrors) as (keyof FormErrors)[]).find(
      (key) => Boolean(nextErrors[key])
    );

    if (firstInvalidKey) {
      const el = formRef.current?.querySelector<HTMLElement>(
        `[name="${firstInvalidKey}"]`
      );
      el?.focus();
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          area,
          address,
          service,
          capacity,
          units,
          date,
          timeSlot,
          notes,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        setServerError(
          data.message || "Terjadi kendala saat mengirim formulir. Silakan coba lagi."
        );
        return;
      }

      const waMessage = [
        `Halo ${siteConfig.brandName}, saya baru melakukan booking servis AC:`,
        `Kode Tiket: ${data.ticketId}`,
        `Nama: ${name}`,
        `No. HP: ${phone}`,
        `Layanan: ${service} (${capacity}, ${units} unit)`,
        `Jadwal: ${date} | ${timeSlot}`,
        `Wilayah: ${area}`,
        `Alamat: ${address}`,
        notes ? `Catatan: ${notes}` : "",
      ]
        .filter(Boolean)
        .join("\n");

      setResult({
        ticketId: data.ticketId,
        whatsappUrl: buildWhatsAppLink(waMessage),
        summary: { name, service, units, date, timeSlot },
      });
    } catch {
      setServerError(
        "Koneksi terputus. Anda tetap dapat menghubungi kami langsung via WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (result) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-3xl border border-emerald-200 bg-emerald-50/70 p-6 sm:p-8"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-600 text-white">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h2 className="mt-4 text-2xl font-extrabold text-slate-900">
          Permintaan Booking Tercatat!
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-700">
          Kode referensi pesanan Anda:{" "}
          <strong className="font-mono text-emerald-800">{result.ticketId}</strong>.
          Klik tombol di bawah untuk langsung mengonfirmasi jadwal ke admin
          WhatsApp kami agar teknisi segera dijadwalkan.
        </p>

        <dl className="mt-5 grid gap-2 rounded-2xl border border-emerald-200 bg-white p-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-xs font-semibold text-slate-500">Pemesan</dt>
            <dd className="font-bold text-slate-900">{result.summary.name}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold text-slate-500">Layanan</dt>
            <dd className="font-bold text-slate-900">
              {result.summary.service} ({result.summary.units} unit)
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold text-slate-500">Tanggal</dt>
            <dd className="font-bold text-slate-900">{result.summary.date}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold text-slate-500">Sesi Waktu</dt>
            <dd className="font-bold text-slate-900">{result.summary.timeSlot}</dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={result.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-bold text-white shadow-sm hover:bg-emerald-700"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Konfirmasi via WhatsApp Sekarang</span>
          </a>
          <button
            type="button"
            onClick={() => setResult(null)}
            className="inline-flex min-h-12 items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50"
          >
            Buat Pesanan Baru
          </button>
        </div>
      </div>
    );
  }

  const todayIso = new Date().toISOString().split("T")[0];

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby="booking-form-heading"
      className="rounded-3xl border border-border bg-white p-6 shadow-xs sm:p-8"
    >
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-700">
        <CalendarClock className="h-4 w-4" aria-hidden="true" />
        <span>Jadwalkan Kunjungan Teknisi</span>
      </div>
      <h2
        id="booking-form-heading"
        className="mt-1.5 text-2xl font-extrabold text-slate-900"
      >
        Formulir Pemesanan Servis &amp; Cuci AC
      </h2>
      <p className="mt-1.5 text-sm text-slate-600">
        Isi data di bawah ini. Tanda <span className="text-rose-600">*</span>{" "}
        wajib diisi.
      </p>

      {serverError && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{serverError}</span>
        </div>
      )}

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="booking-name" className="text-sm font-bold text-slate-800">
            Nama Lengkap <span className="text-rose-600" aria-hidden="true">*</span>
          </label>
          <input
            id="booking-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            enterKeyHint="next"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              clearError("name");
            }}
            onBlur={(e) => handleBlur("name", e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "error-name" : undefined}
            placeholder="Contoh: Budi Santoso"
            className="min-h-12 rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 placeholder:text-slate-400"
          />
          {errors.name && (
            <p id="error-name" className="text-xs font-semibold text-rose-600">
              {errors.name}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="booking-phone" className="text-sm font-bold text-slate-800">
            Nomor WhatsApp <span className="text-rose-600" aria-hidden="true">*</span>
          </label>
          <input
            id="booking-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            required
            autoComplete="tel"
            enterKeyHint="next"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              clearError("phone");
            }}
            onBlur={(e) => handleBlur("phone", e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "error-phone" : "hint-phone"}
            placeholder="Contoh: 081234567890"
            className="min-h-12 rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 placeholder:text-slate-400"
          />
          <span id="hint-phone" className="text-xs text-slate-500">
            Digunakan teknisi untuk konfirmasi kedatangan.
          </span>
          {errors.phone && (
            <p id="error-phone" className="text-xs font-semibold text-rose-600">
              {errors.phone}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="booking-service" className="text-sm font-bold text-slate-800">
            Jenis Layanan <span className="text-rose-600" aria-hidden="true">*</span>
          </label>
          <select
            id="booking-service"
            name="service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="min-h-12 rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900"
          >
            {services.map((item) => (
              <option key={item.id} value={item.name}>
                {item.name}
              </option>
            ))}
            {!services.some((s) => s.name === service) && (
              <option value={service}>{service}</option>
            )}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="booking-pk" className="text-sm font-bold text-slate-800">
              Kapasitas AC
            </label>
            <select
              id="booking-pk"
              name="capacity"
              value={capacity}
              onChange={(e) => setCapacity(e.target.value)}
              className="min-h-12 rounded-xl border border-slate-300 bg-white px-3 py-3 text-base text-slate-900"
            >
              <option value="0.5 – 1 PK">0.5 – 1 PK</option>
              <option value="1.5 – 2.5 PK">1.5 – 2.5 PK</option>
              <option value="Cassette / Standing">Cassette / Standing</option>
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="booking-units" className="text-sm font-bold text-slate-800">
              Jumlah Unit
            </label>
            <input
              id="booking-units"
              name="units"
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              value={units}
              onChange={(e) => setUnits(e.target.value.replace(/\D/g, "") || "1")}
              className="min-h-12 rounded-xl border border-slate-300 bg-white px-4 py-3 font-mono text-base text-slate-900"
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="booking-date" className="text-sm font-bold text-slate-800">
            Tanggal Kunjungan <span className="text-rose-600" aria-hidden="true">*</span>
          </label>
          <input
            id="booking-date"
            name="date"
            type="date"
            min={todayIso}
            required
            value={date}
            onChange={(e) => {
              setDate(e.target.value);
              clearError("date");
            }}
            onBlur={(e) => handleBlur("date", e.target.value)}
            aria-invalid={Boolean(errors.date)}
            aria-describedby={errors.date ? "error-date" : undefined}
            className="min-h-12 rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900"
          />
          {errors.date && (
            <p id="error-date" className="text-xs font-semibold text-rose-600">
              {errors.date}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="booking-time" className="text-sm font-bold text-slate-800">
            Pilihan Sesi Waktu
          </label>
          <select
            id="booking-time"
            name="timeSlot"
            value={timeSlot}
            onChange={(e) => setTimeSlot(e.target.value)}
            className="min-h-12 rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900"
          >
            <option value="Pagi (08.00 – 11.00 WIB)">Pagi (08.00 – 11.00 WIB)</option>
            <option value="Siang (11.00 – 14.00 WIB)">Siang (11.00 – 14.00 WIB)</option>
            <option value="Sore (14.00 – 17.30 WIB)">Sore (14.00 – 17.30 WIB)</option>
            <option value="Malam (17.30 – 20.30 WIB)">Malam (17.30 – 20.30 WIB)</option>
          </select>
        </div>

        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <label htmlFor="booking-area" className="text-sm font-bold text-slate-800">
            Wilayah Layanan
          </label>
          <select
            id="booking-area"
            name="area"
            value={area}
            onChange={(e) => setArea(e.target.value)}
            className="min-h-12 rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900"
          >
            {siteConfig.serviceAreas.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <label htmlFor="booking-address" className="text-sm font-bold text-slate-800">
            Alamat Lengkap <span className="text-rose-600" aria-hidden="true">*</span>
          </label>
          <textarea
            id="booking-address"
            name="address"
            rows={3}
            required
            autoComplete="street-address"
            value={address}
            onChange={(e) => {
              setAddress(e.target.value);
              clearError("address");
            }}
            onBlur={(e) => handleBlur("address", e.target.value)}
            aria-invalid={Boolean(errors.address)}
            aria-describedby={errors.address ? "error-address" : undefined}
            placeholder="Nama jalan, nomor rumah/blok, RT/RW, atau nama apartemen & tower"
            className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 placeholder:text-slate-400"
          />
          {errors.address && (
            <p id="error-address" className="text-xs font-semibold text-rose-600">
              {errors.address}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <label htmlFor="booking-notes" className="text-sm font-bold text-slate-800">
            Keluhan / Catatan Tambahan (Opsional)
          </label>
          <textarea
            id="booking-notes"
            name="notes"
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Contoh: AC kamar utama menetes air, merek Daikin Inverter"
            className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 placeholder:text-slate-400"
          />
        </div>
      </div>

      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-slate-500">
          Pembayaran dilakukan setelah pekerjaan selesai &amp; Anda puas dengan
          hasilnya.
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-sky-600 px-6 py-3 text-sm font-bold text-white shadow-sm shadow-sky-600/20 transition-colors hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Memproses Jadwal...</span>
            </>
          ) : (
            <span>Kirim Permintaan Jadwal</span>
          )}
        </button>
      </div>
    </form>
  );
}
