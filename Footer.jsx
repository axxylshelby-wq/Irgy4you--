import { BRAND, FOOTER, NAV } from "./data.js";
import { clean, initials } from "./ui.jsx";
import { Instagram, MapPin, Link, Code, SchoolLogo, NAV_ICONS } from "./icons.jsx";

const H = ({ children, icon }) => (
  <div className="mb-4"><h4 className="font-head text-lg font-bold uppercase tracking-wide">{children}{icon}</h4><div className="mt-1 h-0.5 w-10 bg-sky-400" /></div>
);

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-black px-5 pb-8 pt-14">
      <div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-head text-2xl font-bold">{BRAND[0]}<span className="text-sky-400">{BRAND[1]}</span><SchoolLogo className="ml-3 inline h-6 w-6 align-middle text-white" /></p>
          <p className="mt-3 text-sm italic leading-relaxed text-slate-400">{FOOTER.deskripsi}</p>
        </div>
        <div>
          <H icon={<Link className="ml-2 inline h-4 w-4 align-[-2px] text-white" />}>Quick Link</H>
          <ul className="space-y-2 text-sm italic text-slate-400">{NAV.map(([id, l]) => { const Ic = NAV_ICONS[id]; return <li key={id}><a href={"#" + id} className="transition hover:text-sky-400">{l}{Ic && <Ic className="ml-2 inline h-3.5 w-3.5 align-[-2px] text-white" />}</a></li>; })}</ul>
        </div>
        <div><H icon={<MapPin className="ml-2 inline h-4 w-4 align-[-2px] text-white" />}>Address</H><p className="text-sm italic leading-relaxed text-slate-400">{FOOTER.alamat}</p></div>
        <div>
          <H icon={<Code className="ml-2 inline h-4 w-4 align-[-2px] text-white" />}>Created By</H>
          <ul className="space-y-3">
            {FOOTER.pembuat.map((p) => (
              <li key={p.nama}>
                <a href={`https://instagram.com/${clean(p.ig)}`} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-full border border-white/50 bg-white/10 text-sm font-bold transition group-hover:border-sky-400">{initials(p.nama)}</span>
                  <span>
                    <span className="block text-sm font-bold transition group-hover:text-sky-400">{p.nama}</span>
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-sky-400">{p.peran}</span>
                    <span className="block text-xs text-slate-400">@{clean(p.ig)} ↗</span>
                  </span>
                  <Instagram className="h-5 w-5 shrink-0" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="mt-12 border-t border-white/10 pt-6 text-center text-xs text-slate-500">© {new Date().getFullYear()} {BRAND[0]}{BRAND[1]} • All rights reserved.</p>
    </footer>
  );
}
