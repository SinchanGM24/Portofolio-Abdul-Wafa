import { useId, useRef, useState } from "react";
import { Download, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { downloadResume } from "@/lib/resume";
import { downloadPortfolio } from "@/lib/portfolio";

const visible = (items = []) => items.filter(item => item.published !== false).sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0));

function choices(data, type) {
  const groups = [
    { key: "profile", title: "Profil", items: [{ id: "profile", label: "Ringkasan profil" }] },
    { key: "projects", title: "Proyek", items: visible(data.projects).map(x => ({ id: x.id, label: x.title })) },
    { key: "journey", title: type === "cv" ? "Pengalaman dan pendidikan" : "Dokumentasi pengalaman", items: visible(data.journey).filter(x => type === "cv" || x.image).map(x => ({ id: x.id, label: x.title })) },
    { key: "activities", title: "Organisasi dan publikasi", items: visible(data.activities).filter(x => type === "cv" || x.image || x.link || x.document).map(x => ({ id: x.id, label: x.title })) },
    { key: "certifications", title: "Sertifikasi", items: visible(data.certifications).map(x => ({ id: x.id, label: x.title })) },
  ];
  if (type === "cv") {
    visible(data.skills).forEach(group => groups.push({ key: `skills:${group.id}`, title: `Keahlian · ${group.label}`, items: (group.items || []).map((label, index) => ({ id: String(index), label })) }));
    groups.push({ key: "languages", title: "Bahasa", items: visible(data.languages).map(x => ({ id: x.id, label: x.name })) });
  }
  return groups.filter(group => group.items.length);
}

export default function DocumentDownload({ site, professional, type, dark = false }) {
  const dialog = useRef(null);
  const titleId = useId();
  const [step, setStep] = useState("mode"), [selected, setSelected] = useState({}), [loading, setLoading] = useState(false), [error, setError] = useState("");
  const groups = choices(professional, type);
  const count = Object.values(selected).reduce((total, ids) => total + ids.length, 0);
  const name = type === "cv" ? "CV" : "Portofolio";
  const open = () => { setStep("mode"); setSelected({}); setError(""); dialog.current?.showModal(); };
  const update = (key, ids) => setSelected(current => ({ ...current, [key]: ids }));
  const run = async custom => {
    setError(""); setLoading(true);
    try {
      let data = professional;
      if (custom) {
        data = { ...professional };
        for (const key of ["projects", "journey", "activities", "certifications", "languages"]) data[key] = (professional[key] || []).filter(item => (selected[key] || []).includes(item.id));
        data.skills = (professional.skills || []).map(group => ({ ...group, items: (group.items || []).filter((_, index) => (selected[`skills:${group.id}`] || []).includes(String(index))) })).filter(group => group.items.length);
      }
      const options = { includeProfile: !custom || (selected.profile || []).includes("profile") };
      await (type === "cv" ? downloadResume(site, data, options) : downloadPortfolio(site, data, options));
      dialog.current?.close();
    } catch (err) { console.error(err); setError("PDF gagal dibuat. Silakan coba lagi."); }
    finally { setLoading(false); }
  };
  return <>
    <Button variant="outline" className={dark ? "border-white/25 bg-transparent text-white hover:bg-white/10" : ""} onClick={open}><Download/>Unduh {name}</Button>
    <dialog ref={dialog} className="download-dialog" aria-labelledby={titleId} onClick={e => { if (e.target === e.currentTarget && !loading) e.currentTarget.close(); }} onCancel={e => { if (loading) e.preventDefault(); }}>
      <div className="download-dialog-inner">
        <div className="download-dialog-header"><div><span className="download-kicker">PDF / {name}</span><h2 id={titleId}>{step === "mode" ? `Unduh ${name}` : `Sesuaikan ${name}`}</h2><p>{step === "mode" ? "Pilih isi dokumen yang ingin diunduh." : "Pilih materi yang ingin dimasukkan ke dalam PDF."}</p></div><button type="button" className="download-close" onClick={() => dialog.current?.close()} disabled={loading} aria-label="Tutup"><X size={20}/></button></div>
        {step === "mode" ? <div className="download-mode"><button type="button" onClick={() => run(false)} disabled={loading}><strong>Unduh lengkap</strong><span>Semua materi yang tersedia dalam satu PDF.</span></button><button type="button" onClick={() => setStep("custom")} disabled={loading}><strong>Sesuaikan isi</strong><span>Pilih sendiri materi yang relevan.</span></button></div> : <>
          <div className="download-selection"><div className="download-selection-top"><p>Nama dan kontak selalu disertakan.</p><div><button type="button" onClick={() => setSelected(Object.fromEntries(groups.map(g => [g.key, g.items.map(x => x.id)])))}>Pilih semua</button><button type="button" onClick={() => setSelected({})}>Hapus pilihan</button></div></div>
          {groups.map(group => { const ids = selected[group.key] || []; return <fieldset key={group.key} className="download-group"><legend>{group.title} <span>{ids.length}/{group.items.length}</span></legend><div className="download-group-actions"><button type="button" onClick={() => update(group.key, group.items.map(x => x.id))}>Pilih semua</button><button type="button" onClick={() => update(group.key, [])}>Hapus</button></div><div className="download-items">{group.items.map(item => <label key={item.id}><input type="checkbox" checked={ids.includes(item.id)} onChange={e => update(group.key, e.target.checked ? [...ids, item.id] : ids.filter(id => id !== item.id))}/><span>{item.label}</span></label>)}</div></fieldset>; })}</div>
          <div className="download-footer"><button type="button" className="download-back" onClick={() => setStep("mode")} disabled={loading}>Kembali</button><span aria-live="polite">{count} materi dipilih</span><Button onClick={() => run(true)} disabled={!count || loading}><Download/>{loading ? "Menyiapkan PDF..." : `Unduh ${name}`}</Button></div>
        </>}
        {loading && step === "mode" && <p role="status" className="download-status">Menyiapkan PDF...</p>}{error && <p role="alert" className="download-error">{error}</p>}
      </div>
    </dialog>
  </>;
}
