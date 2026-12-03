export type Highlight = { label: string; value: string };

export type PackageItem = {
  id: string;
  name: string;
  speed: string;
  price: number;
  period: string;
  features: string[];
  highlight: boolean;
};

export type TextItem = { id: string; title: string; description: string };

export type Coverage = {
  eyebrow: string;
  title: string;
  subtitle: string;
  buttonLabel: string;
  hint: string;
  waMessage: string;
};

export type FaqItem = { q: string; a: string; id: string };

export type SiteContent = {
  brand: {
    name: string;
    tagline: string;
    about: string;
    logoDataUrl: string | null;
    address: string;
    hours: string;
    waNumber: string;
    waGreeting: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    highlights: Highlight[];
  };
  announcement: string;
  packages: PackageItem[];
  services: TextItem[];
  advantages: TextItem[];
  steps: TextItem[];
  coverage: Coverage;
  faqs: FaqItem[];
};

export const defaultContent: SiteContent = {
  brand: {
    name: "MitraProNet",
    tagline: "Cepat. Stabil. Murah.",
    about:
      "MitraProNet menghubungkan rumah ke internet yang enak dipakai sehari-hari: cukup kencang untuk meeting dan film, cukup tenang untuk tidak putus-putus, dan cukup masuk akal untuk tagihan keluarga.",
    logoDataUrl: null,
    address: "",
    hours: "Setiap hari, 08.00–21.00",
    waNumber: "089676358643",
    waGreeting: "Halo MitraProNet, saya ingin bertanya tentang layanan internet.",
  },
  hero: {
    eyebrow: "Internet rumah untuk keluarga",
    title: "Cepat, stabil, dan murah untuk rumah Anda.",
    subtitle:
      "Pilih paket, cek wilayah lewat WhatsApp, lalu lanjut pemasangan. Pemasangan dan pertanyaan dilayani langsung oleh CS — tanpa antre formulir yang berputar-putar.",
    highlights: [
      { value: "Cepat", label: "Buat kerja, sekolah daring, dan streaming." },
      { value: "Stabil", label: "Koneksi yang bisa diandalkan tiap hari." },
      { value: "Murah", label: "Harga keluarga, tertulis jelas di paket." },
    ],
  },
  announcement: "Gratis pemasangan untuk pemasangan baru. Chat WhatsApp, kami bantu cek wilayahmu.",
  packages: [
    {
      id: "hemat",
      name: "Hemat",
      speed: "15 Mbps",
      price: 120000,
      period: "/ bulan",
      features: ["Optimal untuk 6 pengguna", "Gratis pemasangan baru"],
      highlight: false,
    },
    {
      id: "keluarga",
      name: "Keluarga",
      speed: "20 Mbps",
      price: 150000,
      period: "/ bulan",
      features: ["Optimal untuk 8 pengguna", "Mendukung TV dan CCTV", "Gratis pemasangan baru"],
      highlight: true,
    },
    {
      id: "plus",
      name: "Plus",
      speed: "25 Mbps",
      price: 185000,
      period: "/ bulan",
      features: ["Optimal untuk 12 pengguna", "Mendukung TV dan CCTV", "Gratis pemasangan baru"],
      highlight: false,
    },
    {
      id: "maksimal",
      name: "Maksimal",
      speed: "30 Mbps",
      price: 200000,
      period: "/ bulan",
      features: ["Tanpa batas pengguna", "Mendukung TV dan CCTV", "Gratis pemasangan baru"],
      highlight: false,
    },
  ],
  services: [
    {
      id: "rumah",
      title: "Internet rumah",
      description: "Satu koneksi untuk semua orang di rumah, dari pagi sampai malam.",
    },
    {
      id: "kerja",
      title: "Kerja dari rumah",
      description: "Meeting, kirim file, dan aplikasi kerja yang tidak mudah putus.",
    },
    {
      id: "hiburan",
      title: "Streaming",
      description: "Film, YouTube, dan media sosial lebih nyaman dinikmati bersama.",
    },
    {
      id: "sekolah",
      title: "Sekolah daring",
      description: "Kelas online dan cari bahan belajar tanpa kuota yang cepat habis.",
    },
  ],
  advantages: [
    {
      id: "harga",
      title: "Harga yang kelihatan",
      description: "Angka di katalog adalah angka yang dibahas saat pemesanan. Tidak disembunyikan.",
    },
    {
      id: "pasang",
      title: "Gratis pemasangan",
      description: "Pemasangan baru tanpa biaya. Setelah wilayah tersedia, jadwal pasang disepakati lewat WhatsApp.",
    },
    {
      id: "cs",
      title: "CS yang bisa dihubungi",
      description: "Pertanyaan paket, gangguan, atau pindah alamat langsung ke chat yang sama.",
    },
    {
      id: "jaringan",
      title: "Didukung penyedia jaringan",
      description: "MitraProNet berjalan dengan dukungan PT Lintas Network Solusi (LNS.NET) dan APJII.",
    },
  ],
  steps: [
    { id: "1", title: "Pilih paket", description: "Lihat kecepatan dan harga yang sesuai isi rumah." },
    { id: "2", title: "Cek wilayah", description: "Kirim lokasi Anda lewat WhatsApp, tim kami bantu cek ketersediaannya." },
    { id: "3", title: "Chat WhatsApp", description: "Kirim pilihan paket. CS membalas dari nomor yang sama." },
    { id: "4", title: "Jadwal pasang", description: "Teknisi datang sesuai janji, lalu internet bisa dipakai." },
  ],
  coverage: {
    eyebrow: "Coverage Area",
    title: "Apakah Area Anda Sudah Terjangkau?",
    subtitle:
      "Masukkan lokasi Anda dan kami akan membantu mengecek ketersediaan layanan MitraProNet di area Anda.",
    buttonLabel: "Cek Coverage via WhatsApp",
    hint: "Tim kami akan membantu memeriksa ketersediaan jaringan di alamat Anda.",
    waMessage:
      "Halo MitraProNet, saya ingin mengecek apakah layanan internet tersedia di area saya. Lokasi/alamat saya: ",
  },
  faqs: [
    {
      id: "kuota",
      q: "Apakah pemakaiannya dibatasi kuota harian?",
      a: "Paket yang tertera ditujukan untuk pemakaian rumah tanpa drama kuota. Detail kebijakan jaringan dijelaskan CS saat pemesanan, supaya sesuai kondisi wilayah Anda.",
    },
    {
      id: "biaya-pasang",
      q: "Apakah ada biaya pemasangan?",
      a: "Pemasangan baru gratis. Syarat lengkapnya dijelaskan CS di chat sebelum teknisi berangkat.",
    },
    {
      id: "pasang",
      q: "Berapa lama sampai terpasang?",
      a: "Tergantung antrean teknisi dan ketersediaan di wilayah. Setelah chat, CS memberi perkiraan jadwal yang nyata, bukan janji instan.",
    },
    {
      id: "wilayah",
      q: "Bagaimana cara tahu wilayah saya sudah terjangkau?",
      a: "Klik tombol Cek Coverage via WhatsApp, lalu kirim nama kampung, alamat, atau patokan. Tim kami yang memeriksa ketersediaan jaringan di lokasi Anda.",
    },
    {
      id: "bayar",
      q: "Bagaimana cara berlangganan?",
      a: "Pilih paket di situs, lalu lanjut ke WhatsApp. Pembayaran dan syarat pasang dijelaskan di chat sebelum teknisi berangkat.",
    },
    {
      id: "gangguan",
      q: "Kalau internet bermasalah, hubungi siapa?",
      a: "Nomor WhatsApp yang sama dengan pemesanan. Sertakan nama pelanggan dan gejala yang terjadi.",
    },
  ],
};

const LOGO_RE = /^data:image\/(png|jpeg|jpg|webp|gif);base64,[a-z0-9+/=\s]+$/i;

function clip(value: unknown, max: number, fallback = ""): string {
  if (typeof value !== "string") return fallback;
  return value.replace(/\r\n/g, "\n").trim().slice(0, max);
}

function line(value: unknown, max: number, fallback: string): string {
  const next = clip(value, max).replace(/\s+/g, " ").trim();
  return next || fallback;
}

function num(value: unknown, fallback: number, min: number, max: number): number {
  const n = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

function uid(value: unknown, fallback: string): string {
  const next = line(value, 48, "");
  return next || fallback;
}

function cleanLogo(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const compact = value.trim();
  if (!LOGO_RE.test(compact) || compact.length > 500_000) return null;
  return compact;
}

export function normalizeContent(input: unknown): SiteContent {
  const base = defaultContent;
  const raw = input && typeof input === "object" ? (input as Partial<SiteContent>) : {};
  const brandIn: Partial<SiteContent["brand"]> =
    raw.brand && typeof raw.brand === "object" ? raw.brand : {};
  const heroIn: Partial<SiteContent["hero"]> =
    raw.hero && typeof raw.hero === "object" ? raw.hero : {};
  const coverageIn: Partial<Coverage> =
    raw.coverage && typeof raw.coverage === "object" ? raw.coverage : {};

  const highlights = Array.isArray(heroIn.highlights) ? heroIn.highlights : base.hero.highlights;
  const packages = Array.isArray(raw.packages) ? raw.packages : base.packages;
  const services = Array.isArray(raw.services) ? raw.services : base.services;
  const advantages = Array.isArray(raw.advantages) ? raw.advantages : base.advantages;
  const steps = Array.isArray(raw.steps) ? raw.steps : base.steps;
  const faqs = Array.isArray(raw.faqs) ? raw.faqs : base.faqs;

  return {
    brand: {
      name: line(brandIn.name, 40, base.brand.name),
      tagline: line(brandIn.tagline, 80, base.brand.tagline),
      about: clip(brandIn.about, 900, base.brand.about) || base.brand.about,
      logoDataUrl: cleanLogo(brandIn.logoDataUrl),
      address: line(brandIn.address, 180, ""),
      hours: line(brandIn.hours, 80, base.brand.hours),
      waNumber: line(brandIn.waNumber, 20, "").replace(/[^\d+\s-]/g, ""),
      waGreeting: line(brandIn.waGreeting, 240, base.brand.waGreeting),
    },
    hero: {
      eyebrow: line(heroIn.eyebrow, 120, base.hero.eyebrow),
      title: line(heroIn.title, 140, base.hero.title),
      subtitle: clip(heroIn.subtitle, 400, base.hero.subtitle) || base.hero.subtitle,
      highlights: highlights.slice(0, 3).map((item, index) => {
        const fallback = base.hero.highlights[index] ?? base.hero.highlights[0];
        const row = item && typeof item === "object" ? (item as Partial<Highlight>) : {};
        return {
          value: line(row.value, 24, fallback.value),
          label: line(row.label, 90, fallback.label),
        };
      }),
    },
    announcement: line(raw.announcement, 160, ""),
    packages: packages.slice(0, 12).map((item, index) => {
      const row = item && typeof item === "object" ? (item as Partial<PackageItem>) : {};
      const features = Array.isArray(row.features) ? row.features : [];
      return {
        id: uid(row.id, `paket-${index + 1}`),
        name: line(row.name, 40, `Paket ${index + 1}`),
        speed: line(row.speed, 24, "30 Mbps"),
        price: Math.round(num(row.price, 0, 0, 100_000_000)),
        period: line(row.period, 24, "/ bulan"),
        features: features
          .map((feature) => line(feature, 80, ""))
          .filter(Boolean)
          .slice(0, 8),
        highlight: Boolean(row.highlight),
      };
    }),
    services: cleanItems(services, 8, "Layanan"),
    advantages: cleanItems(advantages, 8, "Keunggulan"),
    steps: cleanItems(steps, 6, "Langkah"),
    coverage: {
      eyebrow: line(coverageIn.eyebrow, 40, base.coverage.eyebrow),
      title: line(coverageIn.title, 120, base.coverage.title),
      subtitle: clip(coverageIn.subtitle, 320, base.coverage.subtitle) || base.coverage.subtitle,
      buttonLabel: line(coverageIn.buttonLabel, 48, base.coverage.buttonLabel),
      hint: line(coverageIn.hint, 160, base.coverage.hint),
      waMessage: clip(coverageIn.waMessage, 240, base.coverage.waMessage) || base.coverage.waMessage,
    },
    faqs: faqs.slice(0, 20).map((item, index) => {
      const row = item && typeof item === "object" ? (item as Partial<FaqItem>) : {};
      return {
        id: uid(row.id, `faq-${index + 1}`),
        q: line(row.q, 160, `Pertanyaan ${index + 1}`),
        a: clip(row.a, 600, "") || "Jawaban menyusul.",
      };
    }),
  };
}

function cleanItems(items: unknown[], max: number, label: string): TextItem[] {
  const list = Array.isArray(items) ? items : [];
  return list.slice(0, max).map((item, index) => {
    const row = item && typeof item === "object" ? (item as Partial<TextItem>) : {};
    return {
      id: uid(row.id, `${label}-${index + 1}`),
      title: line(row.title, 60, `${label} ${index + 1}`),
      description: line(row.description, 220, ""),
    };
  });
}

export function waDigits(input: string): string {
  let digits = input.replace(/\D/g, "");
  if (digits.startsWith("0")) digits = `62${digits.slice(1)}`;
  else if (digits.startsWith("8")) digits = `62${digits}`;
  return digits;
}

export function waHref(number: string, text: string): string | null {
  const digits = waDigits(number);
  if (digits.length < 10 || digits.length > 15) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

export function formatRp(value: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

export function mbpsOf(speed: string): number {
  const match = speed.match(/(\d+(?:[.,]\d+)?)/);
  if (!match) return 0;
  return Number(match[1].replace(",", "."));
}

export function orderMessage(site: SiteContent, item: PackageItem): string {
  return `Halo ${site.brand.name}, saya ingin berlangganan paket ${item.name} (${item.speed}, ${formatRp(item.price)}${item.period}). Mohon dibantu cek ketersediaan di wilayah saya.`;
}

export function newId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 8);
  return `${prefix}-${rand}`;
}
