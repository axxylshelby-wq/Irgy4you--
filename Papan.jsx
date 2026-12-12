import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Heading, Reveal, Section } from "./ui.jsx";
import { Pen } from "./icons.jsx";

// ============================================================
//  PAPAN KELAS: pengumuman, catatan, buku tamu, dan artikel.
//  Tulisan disimpan di perangkat pengunjung (localStorage).
//  Agar tulisan terlihat oleh SELURUH kelas, ganti muat() dan simpan()
//  di bawah ini dengan database (mis. Supabase). Bagian lain tidak perlu diubah.
// ============================================================
const KEY = "xtkj4-papan-v1";
const TABS = ["Pengumuman", "Catatan", "Buku tamu", "Artikel"];
const KOSONG = { Pengumuman: [], Catatan: [], "Buku tamu": [], Artikel: [] };

const muat = () => {
  try { return { ...KOSONG, ...JSON.parse(localStorage.getItem(KEY) || "{}") }; } catch { return { ...KOSONG }; }
};
const simpan = (d) => {
  try { localStorage.setItem(KEY, JSON.stringify(d)); } catch { /* penyimpanan penuh atau diblokir browser */ }
};

// Hanya tag format dasar yang boleh tampil. Atribut dan tag lain dibuang (mencegah kode berbahaya).
const BOLEH = new Set(["B", "STRONG", "I", "EM", "U", "H4", "UL", "OL", "LI", "BLOCKQUOTE", "DIV", "P", "BR"]);
function bersih(html) {
  const doc = new DOMParser().parseFromString(String(html || ""), "text/html");
  const hasil = document.createElement("div");
  const salin = (dari, ke) => {
    dari.childNodes.forEach((n) => {
      if (n.nodeType === 3) { ke.appendChild(document.createTextNode(n.nodeValue)); return; }
      if (n.nodeType !== 1 || n.tagName === "SCRIPT" || n.tagName === "STYLE") return;
      if (BOLEH.has(n.tagName)) { const e = document.createElement(n.tagName); salin(n, e); ke.appendChild(e); } else salin(n, ke);
    });
  };
  salin(doc.body, hasil);
  return hasil.innerHTML;
}

const Ic = ({ children }) => (
  <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] shrink-0" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
);
const TAB_IKON = {
  Pengumuman: <Ic><path d="M4 10v4h3l8 4V6L7 10H4z" /><path d="M18 9a4 4 0 0 1 0 6" /></Ic>,
  Catatan: <Ic><path d="M6 3h11v18H6z" /><path d="M9 8h5M9 12h5" /></Ic>,
  "Buku tamu": <Ic><path d="M4 5h16v11H9l-5 4z" /></Ic>,
  Artikel: <Ic><path d="M7 3h7l4 4v14H7z" /><path d="M14 3v4h4M10 12h5M10 16h5" /></Ic>,
};
const ALAT = [
  ["bold", <b key="b">B</b>, "Tebal"], ["italic", <i key="i">I</i>, "Miring"], ["underline", <u key="u">U</u>, "Garis bawah"],
  ["h4", "H", "Subjudul"], ["insertUnorderedList", "•", "Daftar"], ["quote", "“ ”", "Kutipan"],
  ["undo", "↶", "Urungkan"], ["redo", "↷", "Ulangi"],
];

export default function Papan() {
  const calm = useReducedMotion();
  const [tab, setTab] = useState(TABS[0]);
  const [data, setData] = useState(KOSONG);
  const [judul, setJudul] = useState("");
  const [kata, setKata] = useState(0);
  const [err, setErr] = useState("");
  const [terbang, setTerbang] = useState(false);
  const kotak = useRef(null);

  useEffect(() => { setData(muat()); }, []);

  const hitung = () => { const t = (kotak.current?.innerText || "").trim(); setKata(t ? t.split(/\s+/).length : 0); };
  const format = (c) => {
    kotak.current?.focus();
    if (c === "h4" || c === "quote") document.execCommand("formatBlock", false, c === "h4" ? "h4" : "blockquote");
    else document.execCommand(c, false, null);
    hitung();
  };
  const terbit = () => {
    const teks = (kotak.current?.innerText || "").trim();
    if (!judul.trim()) { setErr("Judul belum diisi."); return; }
    if (!teks) { setErr("Isi tulisan belum diisi."); return; }
    setErr("");
    const tgl = new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
    const next = { ...data, [tab]: [{ id: Date.now(), t: judul.trim(), h: bersih(kotak.current.innerHTML), d: tgl }, ...data[tab]] };
    setData(next); simpan(next); setJudul(""); kotak.current.innerHTML = ""; hitung();
    setTerbang(true); setTimeout(() => setTerbang(false), 900);
  };
  const hapus = (id) => {
    if (!window.confirm("Hapus tulisan ini?")) return;
    const next = { ...data, [tab]: data[tab].filter((p) => p.id !== id) };
    setData(next); simpan(next);
  };

  const daftar = data[tab] || [];
  return (
    <Section id="papan">
      <Heading icon={Pen} sub="Tulis dan baca kabar kelas: pengumuman, catatan materi, buku tamu, dan artikel.">Papan Kelas</Heading>
      <Reveal>
        <div role="tablist" aria-label="Jenis tulisan" className="mb-4 flex flex-wrap gap-2">
          {TABS.map((k) => (
            <motion.button key={k} role="tab" aria-selected={tab === k} whileTap={{ scale: 0.94 }} onClick={() => setTab(k)}
              className={`relative inline-flex min-h-11 items-center rounded-full border border-white/15 px-4 text-sm font-semibold transition-colors ${tab === k ? "text-white" : "text-slate-300 hover:text-white"}`}>
              {tab === k && <motion.span layoutId="papan-tab" className="absolute inset-0 rounded-full border border-white/80 bg-white/20" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
              <span className="relative z-10 flex items-center gap-2">{TAB_IKON[k]}{k}</span>
            </motion.button>
          ))}
        </div>

        <div className="glass rounded-3xl p-4 sm:p-6">
          <AnimatePresence mode="wait">
            <motion.div key={tab} role="tabpanel" initial={{ opacity: 0, y: calm ? 0 : 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="grid gap-3">
              {daftar.length === 0 && <p className="py-8 text-center text-sm italic text-slate-300">Belum ada tulisan di sini. Jadilah yang pertama menulis.</p>}
              {daftar.map((p) => (
                <motion.article key={p.id} initial={{ opacity: 0, y: calm ? 0 : 14 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-white/10 bg-white/[.04] p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-head text-xl font-bold uppercase tracking-wide">{p.t}</h3>
                      <time className="text-[11px] text-slate-400">{p.d}</time>
                    </div>
                    <button onClick={() => hapus(p.id)} aria-label={`Hapus tulisan ${p.t}`} className="min-h-11 shrink-0 rounded-lg px-3 text-xs font-semibold text-slate-300 transition hover:bg-white/10 hover:text-white">Hapus</button>
                  </div>
                  <div className="papan-isi mt-2 text-sm leading-relaxed text-slate-200" dangerouslySetInnerHTML={{ __html: bersih(p.h) }} />
                </motion.article>
              ))}
            </motion.div>
          </AnimatePresence>

          <div className="mt-5 border-t border-white/10 pt-5">
            <label htmlFor="papan-judul" className="sr-only">Judul tulisan</label>
            <input id="papan-judul" value={judul} onChange={(e) => setJudul(e.target.value)} maxLength={80} placeholder={`Judul ${tab.toLowerCase()}`}
              className="w-full border-b border-white/20 bg-transparent pb-2 font-head text-2xl font-bold outline-none transition placeholder:text-slate-400 focus:border-white" />
            <div role="toolbar" aria-label="Format teks" className="my-3 flex flex-wrap gap-1.5" onMouseDown={(e) => e.preventDefault()}>
              {ALAT.map(([c, label, nama]) => (
                <motion.button key={c} type="button" whileTap={{ scale: 0.9 }} onClick={() => format(c)} aria-label={nama} title={nama}
                  className="grid h-11 min-w-11 place-items-center rounded-lg border border-white/15 bg-white/5 text-sm transition-colors hover:bg-white/15">{label}</motion.button>
              ))}
            </div>
            <div ref={kotak} contentEditable suppressContentEditableWarning role="textbox" aria-multiline="true" aria-label="Isi tulisan" data-ph="Mulai menulis di sini…" onInput={hitung}
              className="papan-edit max-h-60 min-h-32 overflow-auto rounded-xl bg-black/25 p-3 text-sm leading-relaxed outline-none focus:ring-1 focus:ring-white/40" />
            {err && <p role="alert" className="mt-2 text-xs text-slate-200">{err}</p>}
            <div className="mt-3 flex items-center justify-between gap-3">
              <small className="text-xs text-slate-400">{kata} kata</small>
              <motion.button type="button" whileTap={{ scale: 0.94 }} onClick={terbit}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-white px-5 text-sm font-semibold text-black transition hover:bg-slate-200">
                Terbitkan
                <motion.span className="inline-flex" animate={terbang && !calm ? { x: [0, 14, -14, 0], y: [0, -14, 14, 0], opacity: [1, 0, 0, 1] } : { x: 0, y: 0, opacity: 1 }} transition={{ duration: 0.8 }}>
                  <Ic><path d="M4 12l16-8-6 16-3-7z" /></Ic>
                </motion.span>
              </motion.button>
            </div>
          </div>
        </div>
      </Reveal>
      <p className="mt-5 text-center text-xs text-slate-400">Tulisan tersimpan di perangkat ini saja. Agar terlihat oleh seluruh kelas, bagian ini perlu dihubungkan ke database.</p>
    </Section>
  );
}
