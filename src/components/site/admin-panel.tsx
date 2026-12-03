import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { Link, useRouter } from "@tanstack/react-router";
import { ChevronDown, ChevronUp, Plus, Trash2 } from "lucide-react";
import { Mark } from "@/components/site/mark";
import {
  newId,
  type Coverage,
  type PackageItem,
  type SiteContent,
  type TextItem,
} from "@/lib/site/content";
import { changePin, checkPin, saveSite, type SitePayload } from "@/lib/site/functions";
import { cn } from "@/lib/utils";

const PIN_KEY = "mitrapronet-admin-pin";

const tabs = [
  ["umum", "Umum"],
  ["paket", "Paket"],
  ["layanan", "Layanan"],
  ["wilayah", "Wilayah"],
  ["halaman", "Halaman"],
  ["sandi", "Sandi"],
] as const;

type Tab = (typeof tabs)[number][0];

export function AdminPanel({ initial }: { initial: SitePayload }) {
  const router = useRouter();
  const [phase, setPhase] = useState<"boot" | "login" | "editor">("boot");
  const [pin, setPin] = useState("");
  const [pinIsDefault, setPinIsDefault] = useState(initial.pinIsDefault);
  const [site, setSite] = useState(initial.content);
  const [saved, setSaved] = useState(() => JSON.stringify(initial.content));
  const [tab, setTab] = useState<Tab>("umum");
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const [nextPin, setNextPin] = useState("");
  const dirty = JSON.stringify(site) !== saved;

  useEffect(() => {
    const stored = sessionStorage.getItem(PIN_KEY) ?? "";
    if (!stored) {
      setPhase("login");
      return;
    }
    void checkPin({ data: stored })
      .then((result) => {
        if (result.ok) {
          setPin(stored);
          setPhase("editor");
        } else {
          sessionStorage.removeItem(PIN_KEY);
          setError(result.error);
          setPhase("login");
        }
      })
      .catch(() => setPhase("login"));
  }, []);

  useEffect(() => {
    if (!dirty) return;
    const onLeave = (event: BeforeUnloadEvent) => {
      event.preventDefault();
    };
    window.addEventListener("beforeunload", onLeave);
    return () => window.removeEventListener("beforeunload", onLeave);
  }, [dirty]);

  function update(recipe: (current: SiteContent) => SiteContent) {
    setStatus("");
    setError("");
    setSite(recipe);
  }

  async function enter(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const result = await checkPin({ data: pin });
      if (!result.ok) {
        setError(result.error);
        return;
      }
      sessionStorage.setItem(PIN_KEY, pin);
      setPhase("editor");
    } catch {
      setError("Tidak bisa menghubungi panel. Coba lagi.");
    } finally {
      setBusy(false);
    }
  }

  async function save() {
    setBusy(true);
    setError("");
    setStatus("");
    try {
      const result = await saveSite({ data: { pin, content: site } });
      if (!result.ok) {
        setError(result.error);
        if (result.error === "Sandi salah.") {
          sessionStorage.removeItem(PIN_KEY);
          setPhase("login");
        }
        return;
      }
      setSite(result.content);
      setSaved(JSON.stringify(result.content));
      setStatus("Tersimpan. Pengunjung akan melihat versi ini.");
      await router.invalidate();
    } catch {
      setError("Gagal menyimpan. Coba lagi.");
    } finally {
      setBusy(false);
    }
  }

  async function replacePin(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setStatus("");
    try {
      const result = await changePin({ data: { pin, next: nextPin } });
      if (!result.ok) {
        setError(result.error);
        return;
      }
      sessionStorage.setItem(PIN_KEY, nextPin.trim());
      setPin(nextPin.trim());
      setNextPin("");
      setPinIsDefault(false);
      setStatus("Sandi diganti. Simpan baik-baik, sandi lama tidak berlaku lagi.");
    } catch {
      setError("Gagal mengganti sandi.");
    } finally {
      setBusy(false);
    }
  }

  if (phase !== "editor") {
    return (
      <main className="mx-auto grid min-h-screen max-w-md place-items-center px-5 py-16">
        <form onSubmit={enter} className="card w-full p-6">
          <Mark className="size-12" />
          <h1 className="mt-5 font-display text-3xl tracking-tight">Panel MitraProNet</h1>
          <p className="mt-2 text-sm text-mist">
            {phase === "boot"
              ? "Membuka panel…"
              : "Masuk untuk mengubah paket, wilayah, logo, dan nomor WhatsApp."}
          </p>
          <label className="mt-6 grid gap-2 text-sm">
            <span className="font-medium">Sandi</span>
            <input
              className="field"
              type="password"
              autoComplete="current-password"
              value={pin}
              onChange={(event) => setPin(event.target.value)}
              disabled={phase === "boot"}
            />
          </label>
          {pinIsDefault ? (
            <p className="mt-3 text-sm text-sand">
              Sandi awal: <span className="font-semibold">mitrapronet</span>. Ganti setelah masuk.
            </p>
          ) : null}
          {error ? <p className="mt-3 text-sm text-sand">{error}</p> : null}
          <button className="btn btn-signal mt-5 w-full" type="submit" disabled={busy || phase === "boot"}>
            Masuk
          </button>
          <Link to="/" className="focus-ring mt-4 inline-flex rounded-full text-sm text-mist">
            Kembali ke situs
          </Link>
        </form>
      </main>
    );
  }


  return (
    <main className="mx-auto max-w-5xl px-5 py-6 md:px-8 md:py-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Mark className="size-10" />
          <div>
            <h1 className="font-display text-2xl tracking-tight">Kelola situs</h1>
            <p className="text-sm text-mist">{site.brand.name}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Link to="/" className="btn btn-ghost">
            Lihat situs
          </Link>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => {
              sessionStorage.removeItem(PIN_KEY);
              setPin("");
              setPhase("login");
            }}
          >
            Keluar
          </button>
        </div>
      </div>

      {pinIsDefault ? (
        <ul className="card mt-5 grid gap-2 p-4 text-sm text-sand">
          {pinIsDefault ? <li>Sandi masih bawaan. Ganti di tab Sandi sebelum situs dibuka ke orang lain.</li> : null}
        </ul>
      ) : null}

      <div className="mt-5 flex gap-2 overflow-x-auto pb-1">
        {tabs.map(([id, label]) => (
          <button
            key={id}
            type="button"
            className={cn("btn shrink-0", tab === id ? "btn-signal" : "btn-ghost")}
            onClick={() => setTab(id)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="mt-5 grid gap-4">
        {tab === "umum" ? <GeneralTab site={site} update={update} /> : null}
        {tab === "paket" ? <PackageTab site={site} update={update} /> : null}
        {tab === "layanan" ? (
          <ItemTab
            title="Layanan"
            hint="Kartu pemakaian di halaman depan."
            items={site.services}
            onChange={(services) => update((current) => ({ ...current, services }))}
          />
        ) : null}
        {tab === "wilayah" ? <AreaTab site={site} update={update} /> : null}
        {tab === "halaman" ? <PageTab site={site} update={update} /> : null}
        {tab === "sandi" ? (
          <form onSubmit={replacePin} className="card grid gap-4 p-5">
            <h2 className="font-display text-2xl tracking-tight">Ganti sandi panel</h2>
            <Field label="Sandi baru" hint="Minimal 6 karakter. Jangan lupa, tidak ada pemulihan otomatis.">
              <input
                className="field"
                type="password"
                autoComplete="new-password"
                value={nextPin}
                onChange={(event) => setNextPin(event.target.value)}
              />
            </Field>
            <button className="btn btn-signal w-fit" type="submit" disabled={busy}>
              Simpan sandi baru
            </button>
          </form>
        ) : null}
      </div>

      <div className="sticky bottom-3 z-20 mt-6 flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-foam/15 bg-ink/95 px-4 py-3 backdrop-blur">
        <p className={cn("text-sm", error ? "text-sand" : "text-mist")}>
          {error || status || (dirty ? "Ada perubahan yang belum disimpan." : "Tidak ada perubahan baru.")}
        </p>
        <button type="button" className="btn btn-signal" onClick={() => void save()} disabled={busy || !dirty}>
          Simpan perubahan
        </button>
      </div>
    </main>
  );
}

function GeneralTab({
  site,
  update,
}: {
  site: SiteContent;
  update: (recipe: (current: SiteContent) => SiteContent) => void;
}) {
  const [logoError, setLogoError] = useState("");

  function patchBrand(partial: Partial<SiteContent["brand"]>) {
    update((current) => ({ ...current, brand: { ...current.brand, ...partial } }));
  }

  function patchHero(partial: Partial<SiteContent["hero"]>) {
    update((current) => ({ ...current, hero: { ...current.hero, ...partial } }));
  }

  async function onLogo(file: File | undefined) {
    setLogoError("");
    if (!file) return;
    try {
      patchBrand({ logoDataUrl: await fileToLogo(file) });
    } catch (error) {
      setLogoError(error instanceof Error ? error.message : "Logo tidak bisa dipakai.");
    }
  }

  return (
    <div className="grid gap-4">
      <section className="card grid gap-4 p-5">
        <h2 className="font-display text-2xl tracking-tight">Logo</h2>
        <div className="flex flex-wrap items-center gap-4">
          {site.brand.logoDataUrl ? (
            <img src={site.brand.logoDataUrl} alt="" className="h-16 w-auto max-w-40 object-contain" />
          ) : (
            <Mark className="size-16" />
          )}
          <div className="grid gap-2">
            <label className="btn btn-ghost w-fit">
              Unggah logo
              <input
                className="sr-only"
                type="file"
                accept="image/png,image/jpeg,image/webp,image/gif"
                onChange={(event) => void onLogo(event.target.files?.[0])}
              />
            </label>
            {site.brand.logoDataUrl ? (
              <button type="button" className="text-left text-sm text-mist" onClick={() => patchBrand({ logoDataUrl: null })}>
                Hapus logo, pakai tanda bawaan
              </button>
            ) : (
              <p className="text-sm text-mist">PNG atau JPG. Akan diperkecil otomatis.</p>
            )}
            {logoError ? <p className="text-sm text-sand">{logoError}</p> : null}
          </div>
        </div>
      </section>

      <section className="card grid gap-4 p-5 md:grid-cols-2">
        <Field label="Nama">
          <input className="field" value={site.brand.name} onChange={(event) => patchBrand({ name: event.target.value })} />
        </Field>
        <Field label="Slogan">
          <input
            className="field"
            value={site.brand.tagline}
            onChange={(event) => patchBrand({ tagline: event.target.value })}
          />
        </Field>
        <Field label="Label kecil di hero">
          <input className="field" value={site.hero.eyebrow} onChange={(event) => patchHero({ eyebrow: event.target.value })} />
        </Field>
        <Field label="Judul utama">
          <input className="field" value={site.hero.title} onChange={(event) => patchHero({ title: event.target.value })} />
        </Field>
        <div className="md:col-span-2">
          <Field label="Pengantar">
            <textarea className="field" value={site.hero.subtitle} onChange={(event) => patchHero({ subtitle: event.target.value })} />
          </Field>
        </div>
        <div className="md:col-span-2">
          <Field label="Tentang perusahaan">
            <textarea className="field" value={site.brand.about} onChange={(event) => patchBrand({ about: event.target.value })} />
          </Field>
        </div>
        <div className="md:col-span-2">
          <Field label="Pengumuman di paling atas" hint="Kosongkan kalau tidak dipakai.">
            <input
              className="field"
              value={site.announcement}
              onChange={(event) => update((current) => ({ ...current, announcement: event.target.value }))}
            />
          </Field>
        </div>
        {site.hero.highlights.map((item, index) => (
          <Field key={index} label={`Pilar ${index + 1}`}>
            <input
              className="field"
              value={item.value}
              onChange={(event) => {
                const highlights = site.hero.highlights.map((row, rowIndex) =>
                  rowIndex === index ? { ...row, value: event.target.value } : row,
                );
                patchHero({ highlights });
              }}
            />
            <input
              className="field mt-2"
              value={item.label}
              onChange={(event) => {
                const highlights = site.hero.highlights.map((row, rowIndex) =>
                  rowIndex === index ? { ...row, label: event.target.value } : row,
                );
                patchHero({ highlights });
              }}
            />
          </Field>
        ))}
      </section>

      <section className="card grid gap-4 p-5 md:grid-cols-2">
        <h2 className="font-display text-2xl tracking-tight md:col-span-2">Kontak</h2>
        <Field label="Nomor WhatsApp" hint="Boleh 08… atau 628…. Semua tombol paket dan CS memakai nomor ini.">
          <input
            className="field"
            inputMode="tel"
            value={site.brand.waNumber}
            onChange={(event) => patchBrand({ waNumber: event.target.value })}
          />
        </Field>
        <Field label="Jam layanan">
          <input className="field" value={site.brand.hours} onChange={(event) => patchBrand({ hours: event.target.value })} />
        </Field>
        <div className="md:col-span-2">
          <Field label="Kalimat pembuka chat CS">
            <textarea
              className="field"
              value={site.brand.waGreeting}
              onChange={(event) => patchBrand({ waGreeting: event.target.value })}
            />
          </Field>
        </div>
        <div className="md:col-span-2">
          <Field label="Alamat kantor" hint="Kosongkan kalau belum mau ditampilkan.">
            <input
              className="field"
              value={site.brand.address}
              onChange={(event) => patchBrand({ address: event.target.value })}
            />
          </Field>
        </div>
      </section>
    </div>
  );
}

function PackageTab({
  site,
  update,
}: {
  site: SiteContent;
  update: (recipe: (current: SiteContent) => SiteContent) => void;
}) {
  function setPackages(packages: PackageItem[]) {
    update((current) => ({ ...current, packages }));
  }

  return (
    <section className="grid gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="max-w-xl text-sm text-mist">
          Harga contoh bisa diganti. Tombol pesan membuka WhatsApp dengan nama paket, kecepatan, dan harga.
        </p>
        <button
          type="button"
          className="btn btn-ghost"
          onClick={() =>
            setPackages([
              ...site.packages,
              {
                id: newId("paket"),
                name: "Paket baru",
                speed: "20 Mbps",
                price: 100000,
                period: "/ bulan",
                features: ["Isi keunggulan paket"],
                highlight: false,
              },
            ])
          }
        >
          <Plus className="size-4" /> Tambah paket
        </button>
      </div>
      {site.packages.map((item, index) => (
        <article key={item.id} className="card grid gap-3 p-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-xl">{item.name || "Paket"}</h2>
            <RowActions
              index={index}
              total={site.packages.length}
              onMove={(dir) => setPackages(move(site.packages, index, dir))}
              onDelete={() => setPackages(site.packages.filter((row) => row.id !== item.id))}
            />
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            <Field label="Nama">
              <input
                className="field"
                value={item.name}
                onChange={(event) => setPackages(patchAt(site.packages, index, { name: event.target.value }))}
              />
            </Field>
            <Field label="Kecepatan">
              <input
                className="field"
                value={item.speed}
                onChange={(event) => setPackages(patchAt(site.packages, index, { speed: event.target.value }))}
              />
            </Field>
            <Field label="Harga (rupiah)">
              <input
                className="field tabular-nums"
                inputMode="numeric"
                value={item.price}
                onChange={(event) =>
                  setPackages(
                    patchAt(site.packages, index, {
                      price: Number(event.target.value.replace(/\D/g, "")) || 0,
                    }),
                  )
                }
              />
            </Field>
            <Field label="Satuan">
              <input
                className="field"
                value={item.period}
                onChange={(event) => setPackages(patchAt(site.packages, index, { period: event.target.value }))}
              />
            </Field>
          </div>
          <Field label="Fitur, satu baris satu poin">
            <textarea
              className="field"
              value={item.features.join("\n")}
              onChange={(event) =>
                setPackages(patchAt(site.packages, index, { features: event.target.value.split("\n") }))
              }
            />
          </Field>
          <label className="flex min-h-11 items-center gap-3 text-sm">
            <input
              type="checkbox"
              className="size-4"
              checked={item.highlight}
              onChange={(event) => setPackages(patchAt(site.packages, index, { highlight: event.target.checked }))}
            />
            Tandai sebagai unggulan
          </label>
        </article>
      ))}
    </section>
  );
}

function ItemTab({
  title,
  hint,
  items,
  onChange,
}: {
  title: string;
  hint: string;
  items: TextItem[];
  onChange: (items: TextItem[]) => void;
}) {
  return (
    <section className="grid gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-mist">{hint}</p>
        <button
          type="button"
          className="btn btn-ghost"
          onClick={() => onChange([...items, { id: newId("item"), title: title, description: "" }])}
        >
          <Plus className="size-4" /> Tambah
        </button>
      </div>
      {items.map((item, index) => (
        <article key={item.id} className="card grid gap-3 p-5">
          <div className="flex justify-end">
            <RowActions
              index={index}
              total={items.length}
              onMove={(dir) => onChange(move(items, index, dir))}
              onDelete={() => onChange(items.filter((row) => row.id !== item.id))}
            />
          </div>
          <Field label="Judul">
            <input
              className="field"
              value={item.title}
              onChange={(event) => onChange(patchAt(items, index, { title: event.target.value }))}
            />
          </Field>
          <Field label="Deskripsi">
            <textarea
              className="field"
              value={item.description}
              onChange={(event) => onChange(patchAt(items, index, { description: event.target.value }))}
            />
          </Field>
        </article>
      ))}
    </section>
  );
}

function AreaTab({
  site,
  update,
}: {
  site: SiteContent;
  update: (recipe: (current: SiteContent) => SiteContent) => void;
}) {
  const coverage = site.coverage;

  function patch(partial: Partial<Coverage>) {
    update((current) => ({ ...current, coverage: { ...current.coverage, ...partial } }));
  }

  return (
    <section className="card grid gap-4 p-5">
      <p className="text-sm text-mist">
        Teks bagian &quot;Coverage Area&quot; di halaman depan. Tombolnya membuka WhatsApp CS dengan pesan di bawah.
      </p>
      <Field label="Label kecil">
        <input
          className="field"
          value={coverage.eyebrow}
          onChange={(event) => patch({ eyebrow: event.target.value })}
        />
      </Field>
      <Field label="Judul">
        <input
          className="field"
          value={coverage.title}
          onChange={(event) => patch({ title: event.target.value })}
        />
      </Field>
      <Field label="Deskripsi">
        <textarea
          className="field"
          value={coverage.subtitle}
          onChange={(event) => patch({ subtitle: event.target.value })}
        />
      </Field>
      <Field label="Teks tombol">
        <input
          className="field"
          value={coverage.buttonLabel}
          onChange={(event) => patch({ buttonLabel: event.target.value })}
        />
      </Field>
      <Field label="Teks di bawah tombol">
        <input
          className="field"
          value={coverage.hint}
          onChange={(event) => patch({ hint: event.target.value })}
        />
      </Field>
      <Field label="Pesan WhatsApp" hint="Pesan awal yang terkirim ke CS saat tombol ditekan.">
        <textarea
          className="field"
          value={coverage.waMessage}
          onChange={(event) => patch({ waMessage: event.target.value })}
        />
      </Field>
    </section>
  );
}

function PageTab({
  site,
  update,
}: {
  site: SiteContent;
  update: (recipe: (current: SiteContent) => SiteContent) => void;
}) {
  return (
    <div className="grid gap-8">
      <ItemTab
        title="Keunggulan"
        hint="Empat kartu di bagian tentang."
        items={site.advantages}
        onChange={(advantages) => update((current) => ({ ...current, advantages }))}
      />
      <ItemTab
        title="Langkah"
        hint="Urutan berlangganan."
        items={site.steps}
        onChange={(steps) => update((current) => ({ ...current, steps }))}
      />
      <section className="grid gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-mist">Pertanyaan yang dibuka-tutup di halaman.</p>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() =>
              update((current) => ({
                ...current,
                faqs: [...current.faqs, { id: newId("faq"), q: "Pertanyaan baru", a: "" }],
              }))
            }
          >
            <Plus className="size-4" /> Tambah FAQ
          </button>
        </div>
        {site.faqs.map((item, index) => (
          <article key={item.id} className="card grid gap-3 p-5">
            <div className="flex justify-end">
              <RowActions
                index={index}
                total={site.faqs.length}
                onMove={(dir) => update((current) => ({ ...current, faqs: move(current.faqs, index, dir) }))}
                onDelete={() =>
                  update((current) => ({ ...current, faqs: current.faqs.filter((row) => row.id !== item.id) }))
                }
              />
            </div>
            <Field label="Pertanyaan">
              <input
                className="field"
                value={item.q}
                onChange={(event) =>
                  update((current) => ({ ...current, faqs: patchAt(current.faqs, index, { q: event.target.value }) }))
                }
              />
            </Field>
            <Field label="Jawaban">
              <textarea
                className="field"
                value={item.a}
                onChange={(event) =>
                  update((current) => ({ ...current, faqs: patchAt(current.faqs, index, { a: event.target.value }) }))
                }
              />
            </Field>
          </article>
        ))}
      </section>
    </div>
  );
}

function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="grid gap-2 text-sm">
      <span className="font-medium">{label}</span>
      {children}
      {hint ? <span className="text-mist">{hint}</span> : null}
    </label>
  );
}

function RowActions({
  index,
  total,
  onMove,
  onDelete,
}: {
  index: number;
  total: number;
  onMove: (dir: -1 | 1) => void;
  onDelete: () => void;
}) {
  const [ask, setAsk] = useState(false);
  return (
    <div className="flex items-center gap-1">
      <button type="button" className="btn btn-ghost size-11 px-0" aria-label="Naikkan" disabled={index === 0} onClick={() => onMove(-1)}>
        <ChevronUp className="size-4" />
      </button>
      <button
        type="button"
        className="btn btn-ghost size-11 px-0"
        aria-label="Turunkan"
        disabled={index === total - 1}
        onClick={() => onMove(1)}
      >
        <ChevronDown className="size-4" />
      </button>
      {ask ? (
        <button type="button" className="btn btn-ghost text-sand" onClick={onDelete}>
          Hapus?
        </button>
      ) : (
        <button type="button" className="btn btn-ghost size-11 px-0" aria-label="Hapus" onClick={() => setAsk(true)}>
          <Trash2 className="size-4" />
        </button>
      )}
    </div>
  );
}

function move<T>(list: T[], index: number, dir: -1 | 1): T[] {
  const next = index + dir;
  if (next < 0 || next >= list.length) return list;
  const copy = list.slice();
  const [item] = copy.splice(index, 1);
  copy.splice(next, 0, item);
  return copy;
}

function patchAt<T>(list: T[], index: number, partial: Partial<T>): T[] {
  return list.map((item, itemIndex) => (itemIndex === index ? { ...item, ...partial } : item));
}

async function fileToLogo(file: File): Promise<string> {
  if (!/^image\/(png|jpeg|webp|gif)$/.test(file.type)) {
    throw new Error("Gunakan PNG, JPG, atau WebP.");
  }
  const bitmap = await createImageBitmap(file);
  const maxEdge = 480;
  const scale = Math.min(1, maxEdge / Math.max(bitmap.width, bitmap.height));
  const width = Math.max(1, Math.round(bitmap.width * scale));
  const height = Math.max(1, Math.round(bitmap.height * scale));
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Gambar tidak bisa diproses.");
  ctx.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();
  const mime = file.type === "image/png" ? "image/png" : "image/jpeg";
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, mime, 0.88));
  if (!blob) throw new Error("Gambar tidak bisa diproses.");
  if (blob.size > 350_000) throw new Error("Logo masih terlalu besar. Coba berkas yang lebih sederhana.");
  return blobToDataUrl(blob);
}

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Logo tidak bisa dibaca."));
    reader.readAsDataURL(blob);
  });
}
