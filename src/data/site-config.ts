export interface ServiceItem {
  id: string;
  slug: string;
  name: string;
  shortDesc: string;
  description: string;
  priceLabel: string;
  basePrice: number;
  unit: string;
  duration: string;
  warranty: string;
  category: "cuci" | "servis" | "freon" | "instalasi";
  popular?: boolean;
  includes: string[];
}

export interface PriceTier {
  id: string;
  category: string;
  service: string;
  smallAcPrice: string; // 0.5 - 1 PK
  largeAcPrice: string; // 1.5 - 2 PK
  cassettePrice: string; // Cassette / Standing
  notes: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "cuci" | "servis" | "instalasi" | "komersial";
  categoryLabel: string;
  location: string;
  summary: string;
  image: string;
  metrics: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  area: string;
  service: string;
  rating: number;
  quote: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const siteConfig = {
  brandName: "SejukPro",
  tagline: "Ahli Servis & Cuci AC Terpercaya",
  description:
    "Layanan cuci AC, servis perbaikan, isi ulang freon, dan bongkar pasang AC profesional dengan teknisi bersertifikat, harga transparan, dan garansi pengerjaan 30 hari.",
  phoneDisplay: "0812-3456-7890",
  whatsappNumber: "6281234567890",
  email: "halo@sejukpro.id",
  address: "Jl. Raya Kemang No. 48, Jakarta Selatan 12730",
  operatingHours: "Setiap Hari, 07.00 – 21.00 WIB",
  responseTime: "Estimasi teknisi tiba < 60 menit",
  warrantyDays: 30,
  serviceAreas: [
    "Jakarta Selatan",
    "Jakarta Pusat",
    "Jakarta Barat",
    "Jakarta Timur",
    "Jakarta Utara",
    "Tangerang & BSD",
    "Depok",
    "Bekasi",
  ],
  stats: [
    { value: "2.400+", label: "Unit AC Ditangani" },
    { value: "4.9/5", label: "Rating Pelanggan" },
    { value: "30 Hari", label: "Garansi Pengerjaan" },
    { value: "< 60 Mnt", label: "Respon Teknisi Cepat" },
  ],
};

export const services: ServiceItem[] = [
  {
    id: "cuci-ac-reguler",
    slug: "cuci-ac-reguler",
    name: "Cuci AC Split / Inverter",
    shortDesc:
      "Pembersihan menyeluruh indoor & outdoor dengan jet pump dan plastik cover anti-ciprat.",
    description:
      "Membersihkan debu, lumut, dan bakteri pada evaporator, filter udara, kipas blower, talang air, serta unit outdoor agar AC kembali dingin optimal dan hemat listrik.",
    priceLabel: "Mulai Rp 75.000",
    basePrice: 75000,
    unit: "per unit",
    duration: "30–45 menit",
    warranty: "Garansi 30 hari bebas bocor",
    category: "cuci",
    popular: true,
    includes: [
      "Pemasangan cover pelindung anti-tumpah & alas kerja",
      "Cuci bertekanan tinggi unit indoor & kondensor outdoor",
      "Pembersihan saluran pembuangan (drain) agar tidak menetes",
      "Pengecekan suhu embusan, ampere listrik, dan tekanan freon",
    ],
  },
  {
    id: "deep-clean-overhaul",
    slug: "deep-clean-overhaul",
    name: "Cuci Besar / Overhaul AC",
    shortDesc:
      "Bongkar total unit indoor untuk menghilangkan lendir membandel, bau apek, dan kebocoran parah.",
    description:
      "Direkomendasikan untuk AC yang sudah lebih dari 6 bulan tidak dicuci, mengeluarkan bau tidak sedap, atau mengalami kebocoran air berulang dari talang belakang.",
    priceLabel: "Mulai Rp 225.000",
    basePrice: 225000,
    unit: "per unit",
    duration: "60–90 menit",
    warranty: "Garansi 30 hari",
    category: "cuci",
    includes: [
      "Penurunan & pembongkaran komponen unit indoor",
      "Pencucian evaporator bagian depan & belakang dengan cairan anti-jamur",
      "Flushing saluran drain dengan tekanan udara",
      "Pemasangan ulang presisi & uji kebocoran menyeluruh",
    ],
  },
  {
    id: "isi-freon",
    slug: "isi-freon",
    name: "Tambah & Isi Ulang Freon",
    shortDesc:
      "Pengisian refrigeran R32, R410A, atau R22 sesuai standar PSI pabrikan plus cek kebocoran pipa.",
    description:
      "Mengatasi AC yang hanya mengeluarkan angin atau tidak dingin karena tekanan freon berkurang. Teknisi memeriksa kebocoran sambungan sebelum pengisian.",
    priceLabel: "Mulai Rp 150.000",
    basePrice: 150000,
    unit: "per pengisian",
    duration: "30–45 menit",
    warranty: "Garansi dingin 30 hari",
    category: "freon",
    includes: [
      "Pengukuran tekanan manifold digital",
      "Deteksi kebocoran pada nepel & sambungan flare",
      "Pengisian freon murni R32 / R410A / R22 berstandar SNI",
      "Kalibrasi suhu keluaran indoor",
    ],
  },
  {
    id: "servis-perbaikan",
    slug: "servis-perbaikan",
    name: "Servis & Perbaikan Kerusakan",
    shortDesc:
      "Penanganan AC mati total, berkedip (error), berisik, bocor air, atau penggantian kapasitor & PCB.",
    description:
      "Diagnosa akurat oleh teknisi berpengalaman untuk segala merek (Daikin, Panasonic, LG, Sharp, Gree, Samsung, Mitsubishi). Biaya perbaikan diinformasikan sebelum pengerjaan.",
    priceLabel: "Cek mulai Rp 50.000",
    basePrice: 50000,
    unit: "biaya pengecekan",
    duration: "45–90 menit",
    warranty: "Garansi sparepart & jasa 30 hari",
    category: "servis",
    includes: [
      "Inspeksi kelistrikan, thermistor, kapasitor, dan kompresor",
      "Pengecekan kode error pada unit inverter & non-inverter",
      "Estimasi transparan sebelum tindakan penggantian komponen",
      "Gratis biaya pengecekan jika lanjut pengerjaan servis",
    ],
  },
  {
    id: "bongkar-pasang",
    slug: "bongkar-pasang",
    name: "Bongkar & Pasang AC",
    shortDesc:
      "Layanan pindah posisi AC, pemasangan unit baru, atau pembongkaran rapi dengan pump-down freon.",
    description:
      "Pemasangan AC baru maupun pindahan rumah/kantor menggunakan vakum pompa agar sirkulasi refrigeran bebas udara dan kompresor lebih awet.",
    priceLabel: "Mulai Rp 250.000",
    basePrice: 250000,
    unit: "per unit",
    duration: "90–120 menit",
    warranty: "Garansi instalasi 30 hari",
    category: "instalasi",
    includes: [
      "Pump-down freon aman sebelum pembongkaran (tidak terbuang)",
      "Pemasangan bracket indoor & outdoor dengan waterpass",
      "Proses vakum pipa sebelum membuka katup freon",
      "Uji coba pendinginan dan pengecekan kebocoran flare",
    ],
  },
  {
    id: "kontrak-maintenance",
    slug: "kontrak-maintenance",
    name: "Kontrak Perawatan Kantor & Ruko",
    shortDesc:
      "Paket perawatan berkala 3 bulanan untuk perkantoran, klinik, restoran, dan properti komersial.",
    description:
      "Jadwal rutin terkelola dengan laporan kondisi tiap unit AC, faktur resmi, serta prioritas penanganan darurat untuk menjaga kenyamanan operasional bisnis Anda.",
    priceLabel: "Harga Khusus Korporat",
    basePrice: 65000,
    unit: "min. 5 unit",
    duration: "Terjadwal sesuai jam operasional",
    warranty: "Garansi & laporan inspeksi lengkap",
    category: "cuci",
    includes: [
      "Diskon volume untuk minimal 5 unit AC",
      "Laporan riwayat servis & suhu setiap ruangan",
      "Penjadwalan fleksibel (termasuk akhir pekan / di luar jam kerja)",
      "Dukungan invoice & penawaran resmi perusahaan",
    ],
  },
];

export const priceTiers: PriceTier[] = [
  {
    id: "tier-cuci-reguler",
    category: "Perawatan Rutin",
    service: "Cuci AC Reguler (Indoor + Outdoor)",
    smallAcPrice: "Rp 75.000",
    largeAcPrice: "Rp 95.000",
    cassettePrice: "Rp 175.000",
    notes: "Sudah termasuk cek tekanan freon & pembersihan saluran drain.",
  },
  {
    id: "tier-overhaul",
    category: "Perawatan Rutin",
    service: "Cuci Besar / Overhaul Turun Unit",
    smallAcPrice: "Rp 225.000",
    largeAcPrice: "Rp 275.000",
    cassettePrice: "Rp 425.000",
    notes: "Bongkar casing & blower untuk atasi lendir parah dan bau apek.",
  },
  {
    id: "tier-tambah-freon",
    category: "Refrigeran",
    service: "Tambah Freon R32 / R410A / R22",
    smallAcPrice: "Rp 150.000",
    largeAcPrice: "Rp 200.000",
    cassettePrice: "Rp 325.000",
    notes: "Penambahan tekanan sesuai standar PSI unit.",
  },
  {
    id: "tier-isi-full",
    category: "Refrigeran",
    service: "Isi Ulang Freon Penuh + Vakum",
    smallAcPrice: "Rp 275.000",
    largeAcPrice: "Rp 350.000",
    cassettePrice: "Rp 550.000",
    notes: "Termasuk vakum sistem untuk hasil pendinginan maksimal.",
  },
  {
    id: "tier-pasang",
    category: "Instalasi",
    service: "Jasa Pasang AC Baru / Pindahan",
    smallAcPrice: "Rp 250.000",
    largeAcPrice: "Rp 325.000",
    cassettePrice: "Rp 650.000",
    notes: "Jasa pasang standar + vakum (belum termasuk material pipa/bracket).",
  },
  {
    id: "tier-bongkar-pasang",
    category: "Instalasi",
    service: "Paket Bongkar + Pasang AC",
    smallAcPrice: "Rp 375.000",
    largeAcPrice: "Rp 450.000",
    cassettePrice: "Rp 850.000",
    notes: "Termasuk pump-down freon aman agar refrigeran tetap terjaga.",
  },
];

export const galleryItems: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Cuci 4 Unit AC Inverter Residensial",
    category: "cuci",
    categoryLabel: "Cuci AC",
    location: "Kemang, Jakarta Selatan",
    summary:
      "Pencucian rutin 4 unit AC split inverter menggunakan plastik pelindung penuh sehingga dinding dan sofa ruang keluarga tetap kering dan bersih.",
    image: "/images/cuci-ac.svg",
    metrics: "Suhu keluar turun dari 18°C ke 10,5°C",
  },
  {
    id: "gal-2",
    title: "Pengecekan & Kalibrasi Freon R32",
    category: "servis",
    categoryLabel: "Servis & Freon",
    location: "BSD City, Tangerang Selatan",
    summary:
      "Diagnosa penurunan dingin pada unit 1.5 PK, perbaikan sambungan nepel yang rembes, dilanjutkan vakum dan pengisian freon R32 sesuai standar.",
    image: "/images/servis-freon.svg",
    metrics: "Tekanan kembali normal 145 PSI",
  },
  {
    id: "gal-3",
    title: "Inspeksi Berkala AC Ruang Keluarga",
    category: "instalasi",
    categoryLabel: "Inspeksi & Instalasi",
    location: "Menteng, Jakarta Pusat",
    summary:
      "Pengecekan performa pasca pemasangan unit baru, pengukuran suhu embusan digital, serta edukasi perawatan filter mandiri bagi pemilik rumah.",
    image: "/images/hero-ac.svg",
    metrics: "Garansi instalasi aktif 30 hari",
  },
  {
    id: "gal-4",
    title: "Maintenance 12 Unit AC Kantor & Klinik",
    category: "komersial",
    categoryLabel: "Komersial & Kantor",
    location: "Senopati, Jakarta Selatan",
    summary:
      "Pengerjaan kontrak perawatan berkala oleh 3 teknisi berseragam di akhir pekan agar tidak mengganggu jam operasional klinik dan ruang kerja.",
    image: "/images/tim-teknisi.svg",
    metrics: "Selesai 12 unit dalam 3,5 jam",
  },
];

export const testimonials: TestimonialItem[] = [
  {
    id: "testi-1",
    name: "Ibu Ratna Wijaya",
    role: "Pemilik Rumah",
    area: "Bintaro, Tangerang Selatan",
    service: "Cuci 3 Unit AC Split",
    rating: 5,
    quote:
      "Teknisinya datang tepat waktu dan sangat rapi. Pakai cover plastik jadi tembok dan kasur tidak kena cipratan air sama sekali. Setelah dicuci AC langsung dingin banget!",
  },
  {
    id: "testi-2",
    name: "Bapak Hendra Kusuma",
    role: "Manajer Operasional Klinik",
    area: "Tebet, Jakarta Selatan",
    service: "Kontrak Perawatan 10 Unit",
    rating: 5,
    quote:
      "Sudah langganan 1 tahun lebih untuk klinik kami. Harganya jelas dari awal, tidak ada biaya dadakan yang mengada-ada, dan laporan pengecekan tiap ruangannya lengkap.",
  },
  {
    id: "testi-3",
    name: "Rizky Pratama",
    role: "Penghuni Apartemen",
    area: "Kelapa Gading, Jakarta Utara",
    service: "Atasi AC Bocor & Tambah Freon",
    rating: 5,
    quote:
      "Awalnya AC netes terus dan cuma keluar angin. Teknisi SejukPro cek pakai manifold digital dan bersihkan saluran pembuangan sampai tuntas. Garansinya bikin tenang.",
  },
];

export const faqs: FaqItem[] = [
  {
    question: "Berapa lama sekali AC rumah sebaiknya dicuci?",
    answer:
      "Untuk pemakaian normal di rumah atau apartemen, kami menyarankan cuci AC rutin setiap 3 bulan sekali. Untuk area berdebu, ruang usaha, atau pemakaian hampir 24 jam, sebaiknya setiap 2 bulan sekali agar tarikan listrik tetap hemat dan udara bersih.",
  },
  {
    question: "Apakah harga sudah termasuk biaya transport teknisi?",
    answer:
      "Ya, tarif yang tertera untuk area cakupan Jabodetabek sudah termasuk biaya kunjungan teknisi (kecuali biaya parkir berbayar di gedung/apartemen sesuai tarif resmi setempat).",
  },
  {
    question: "Bagaimana cara kerja garansi 30 hari SejukPro?",
    answer:
      "Jika setelah pencucian atau servis terjadi keluhan yang sama (misalnya AC masih menetes air atau kurang dingin sesuai ruang lingkup pengerjaan), teknisi kami akan datang kembali tanpa biaya jasa tambahan selama masa garansi 30 hari.",
  },
  {
    question: "Apakah lantai dan perabot rumah akan basah saat cuci AC?",
    answer:
      "Tidak. Setiap teknisi wajib menggunakan terpal alas kerja serta cover plastik khusus cuci AC berpenampung saluran air ke ember sehingga dinding, lantai, dan perabot di bawah AC tetap kering dan aman.",
  },
  {
    question: "Merek AC apa saja yang bisa ditangani?",
    answer:
      "Tim kami menangani seluruh merek AC populer di Indonesia, mulai dari Daikin, Panasonic, LG, Sharp, Gree, Samsung, Mitsubishi Electric, Midea, Aqua, hingga Changhong — baik tipe standar, low watt, maupun inverter.",
  },
];

export function buildWhatsAppLink(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encoded}`;
}

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}
