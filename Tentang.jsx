import { KELAS, TENTANG, INFO, STATS } from "./data.js";
import { Counter, Depth, Heading, Reveal, Section } from "./ui.jsx";
import { SchoolLogo, Info, Cap, User, Crown, Calendar, MapPin, Users, Mars, Venus } from "./icons.jsx";

// label info -> ikon (Sekolah memakai logo sekolah). Label baru tanpa ikon tetap tampil normal.
const ICON = { Jurusan: Cap, "Wali Kelas": User, "Ketua Kelas": Crown, "Tahun Ajaran": Calendar, Alamat: MapPin };
const STAT_ICON = { Students: Users, Boys: Mars, Girls: Venus };

export default function Tentang() {
  return (
    <Section id="tentang">
      <Heading icon={Info} sub={TENTANG.deskripsi}>Tentang {KELAS.nama}</Heading>
      <Depth speed={0.04}>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {INFO.map(([l, v], i) => {
          const Ic = ICON[l];
          return (
          <Reveal key={l} d={i * 0.06} className="glass glow-hover rounded-2xl p-4">
            <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.2em] text-sky-400">{l === "Sekolah" ? <SchoolLogo className="h-[15px] w-[15px] shrink-0 text-white" /> : Ic && <Ic className="h-[15px] w-[15px] shrink-0 text-white" />}{l}</p>
            <p className="mt-1.5 text-sm font-bold leading-snug">{v}</p>
          </Reveal>
          );
        })}
      </div>
      </Depth>
      <Depth speed={-0.05}>
      <Reveal className="glass mt-10 grid grid-cols-3 gap-2 rounded-3xl px-4 py-12 text-center">
        {STATS.map(([n, l]) => {
          const Ic = STAT_ICON[l];
          return (
          <div key={l}>
            <p className="font-head text-5xl font-bold sm:text-7xl"><Counter to={n} /></p>
            <p className="mt-1 flex items-center justify-center gap-1 text-[11px] font-bold uppercase tracking-[.25em] text-slate-300 sm:text-sm">{Ic && <Ic className="h-3 w-3 shrink-0 text-white sm:h-4 sm:w-4" />}{l}</p>
          </div>
          );
        })}
      </Reveal>
      </Depth>
    </Section>
  );
}
