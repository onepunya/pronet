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
    logo: string;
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
    name: "Mitra Pronet Media",
    tagline: "Cepat. Stabil. Murah.",
    about:
      "Mitra Pronet Media menghubungkan rumah ke internet yang enak dipakai sehari-hari: cukup kencang untuk meeting dan film, cukup tenang untuk tidak putus-putus, dan cukup masuk akal untuk tagihan keluarga.",
    logo: "/logo.png",
    address: "Cikeusik, Kec. Cikeusik, Kabupaten Pandeglang, Banten",
    hours: "Setiap hari, 08.00–21.00",
    waNumber: "089676358643",
    waGreeting: "Halo Mitra Pronet Media, saya ingin bertanya tentang layanan internet.",
  },
  hero: {
    eyebrow: "Internet rumah untuk keluarga",
    title: "Cepat, stabil, dan murah untuk rumah Anda.",
    subtitle:
      "Pilih paket, cek wilayah lewat WhatsApp, lalu lanjut pemasangan. Pemasangan dan pertanyaan dilayani langsung oleh CS — tanpa formulir yang rumit.",
    highlights: [
      { value: "Cepat", label: "Buat kerja, sekolah daring, dan streaming." },
      { value: "Stabil", label: "Koneksi yang bisa diandalkan tiap hari." },
      { value: "Murah", label: "Harga keluarga, tertulis jelas di paket." },
    ],
  },
  announcement: "Gratis pemasangan untuk pemasangan baru. Chat WhatsApp, kami bantu cek wilayah Anda.",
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
      description: "Mitra Pronet Media berjalan dengan dukungan PT Lintas Network Solusi (LNS.NET) dan APJII.",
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
      "Masukkan lokasi Anda dan kami akan membantu mengecek ketersediaan layanan Mitra Pronet Media di area Anda.",
    buttonLabel: "Cek Coverage via WhatsApp",
    hint: "Tim kami akan membantu memeriksa ketersediaan jaringan di alamat Anda.",
    waMessage:
      "Halo Mitra Pronet Media, saya ingin mengecek apakah layanan internet tersedia di area saya. Lokasi/alamat saya: ",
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

export function mapsHref(address: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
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
