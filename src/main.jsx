import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

const initialProjects = [
  { id: 1, name: "Pengurangan Sampah Plastik", category: "Lingkungan", progress: 72, status: "Berjalan", target: "31 Des 2026", owner: "Tim Operasional" },
  { id: 2, name: "Efisiensi Energi Gedung", category: "Energi", progress: 48, status: "Berjalan", target: "15 Jan 2027", owner: "Tim Fasilitas" },
  { id: 3, name: "Program Penanaman Pohon", category: "Keanekaragaman Hayati", progress: 100, status: "Selesai", target: "20 Nov 2026", owner: "Tim Relawan" }
];
const initialActivities = [
  { id: 1, title: "Audit penggunaan listrik", type: "Energi", date: "2026-12-01", value: "1.250 kWh", note: "Pengukuran gedung utama" },
  { id: 2, title: "Pengumpulan sampah terpilah", type: "Sampah", date: "2026-11-29", value: "85 kg", note: "Plastik dan kertas" },
  { id: 3, title: "Penanaman bibit pohon", type: "Lingkungan", date: "2026-11-25", value: "40 pohon", note: "Area sekitar kampus" }
];
const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };

function App() {
  const [page, setPage] = useState("Beranda");
  const [projects, setProjects] = useState(() => read("rl_projects", initialProjects));
  const [activities, setActivities] = useState(() => read("rl_activities", initialActivities));
  const [profile, setProfile] = useState(() => read("rl_profile", { name: "Administrator", org: "Workspace Saya" }));
  const [showProject, setShowProject] = useState(false);
  const [showActivity, setShowActivity] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const [toast, setToast] = useState("");
  useEffect(() => localStorage.setItem("rl_projects", JSON.stringify(projects)), [projects]);
  useEffect(() => localStorage.setItem("rl_activities", JSON.stringify(activities)), [activities]);
  useEffect(() => localStorage.setItem("rl_profile", JSON.stringify(profile)), [profile]);
  const notify = (msg) => { setToast(msg); setTimeout(() => setToast(""), 2600); };
  const completed = projects.filter(p => p.status === "Selesai").length;
  const avg = projects.length ? Math.round(projects.reduce((s,p)=>s+Number(p.progress),0)/projects.length) : 0;
  const nav = [{name:"Beranda",icon:"⌂"},{name:"Proyek",icon:"▦"},{name:"Aktivitas",icon:"◷"},{name:"Laporan",icon:"▤"},{name:"Pengaturan",icon:"⚙"}];

  function addProject(e) {
    e.preventDefault(); const f = new FormData(e.currentTarget);
    setProjects([...projects, { id: Date.now(), name:f.get("name"), category:f.get("category"), progress:Number(f.get("progress")), status:f.get("status"), target:f.get("target"), owner:f.get("owner") || "Belum ditentukan" }]);
    setShowProject(false); notify("Proyek berhasil ditambahkan.");
  }
  function addActivity(e) {
    e.preventDefault(); const f = new FormData(e.currentTarget);
    setActivities([{ id:Date.now(), title:f.get("title"), type:f.get("type"), date:f.get("date"), value:f.get("value"), note:f.get("note") }, ...activities]);
    setShowActivity(false); notify("Aktivitas berhasil dicatat.");
  }
  function exportCSV() {
    const rows = [["Nama Proyek","Kategori","Progress","Status","Target","Penanggung Jawab"], ...projects.map(p=>[p.name,p.category,p.progress+"%",p.status,p.target,p.owner])];
    const csv = rows.map(r=>r.map(v=>`"${String(v??"").replaceAll('"','""')}"`).join(",")).join("\n");
    const a=document.createElement("a"); a.href=URL.createObjectURL(new Blob(["\ufeff"+csv],{type:"text/csv;charset=utf-8;"})); a.download="laporan-proyek-ruang-lestari.csv"; a.click(); URL.revokeObjectURL(a.href); notify("Laporan CSV berhasil diunduh.");
  }

  return <div className="app-shell">
    <aside className={`sidebar ${mobileNav?"show":""}`}>
      <div className="brand"><div className="brand-mark">RL</div><div><b>RUANG LESTARI</b><small>Measure · Improve · Sustain</small></div></div>
      <div className="workspace-label">WORKSPACE KEBERLANJUTAN</div>
      <div className="workspace"><span className="workspace-dot"></span><span>{profile.org}</span><span className="chevron">⌄</span></div>
      <div className="nav-label">MENU UTAMA</div>
      <nav>{nav.map(n=><button key={n.name} className={page===n.name?"active":""} onClick={()=>{setPage(n.name);setMobileNav(false)}}><span className="nav-icon">{n.icon}</span>{n.name}{page===n.name&&<i/>}</button>)}</nav>
      <div className="sidebar-bottom"><div className="help-card"><div className="help-icon">✦</div><b>Butuh bantuan?</b><p>Kelola data keberlanjutan workspace dengan lebih teratur.</p><button onClick={()=>notify("Hubungi administrator workspace untuk bantuan.")}>Pusat bantuan ↗</button></div><div className="user-mini"><div className="avatar">A</div><div><b>{profile.name}</b><small>Administrator</small></div><button title="Pengaturan" onClick={()=>setPage("Pengaturan")}>•••</button></div></div>
    </aside>
    {mobileNav && <div className="scrim" onClick={()=>setMobileNav(false)} />}
    <main className="main">
      <header className="topbar"><button className="hamburger" onClick={()=>setMobileNav(!mobileNav)}>☰</button><div className="crumb">RUANG LESTARI <span>/</span> {page}</div><div className="top-actions"><span className="status-pill"><i/> Workspace aktif</span><button className="icon-button" onClick={()=>notify("Belum ada notifikasi baru.")}>♧</button><div className="avatar small">{profile.name.slice(0,1).toUpperCase()}</div></div></header>
      <div className="content">
        {page==="Beranda" && <Dashboard projects={projects} activities={activities} avg={avg} completed={completed} onAddProject={()=>setShowProject(true)} onAddActivity={()=>setShowActivity(true)} setPage={setPage}/>}
        {page==="Proyek" && <Projects projects={projects} setProjects={setProjects} onAdd={()=>setShowProject(true)} notify={notify}/>}
        {page==="Aktivitas" && <Activities activities={activities} setActivities={setActivities} onAdd={()=>setShowActivity(true)} notify={notify}/>}
        {page==="Laporan" && <Reports projects={projects} activities={activities} exportCSV={exportCSV}/>}
        {page==="Pengaturan" && <Settings profile={profile} setProfile={setProfile} notify={notify}/>}
        <footer>© 2026 Ruang Lestari <span>Workspace pengelolaan keberlanjutan</span></footer>
      </div>
    </main>
    {showProject&&<Modal title="Tambah proyek" close={()=>setShowProject(false)}><form onSubmit={addProject} className="form-grid"><label className="full">Nama proyek<input name="name" required placeholder="Contoh: Penghematan air"/></label><label>Kategori<select name="category"><option>Lingkungan</option><option>Energi</option><option>Sampah</option><option>Sosial</option><option>Keanekaragaman Hayati</option></select></label><label>Status<select name="status"><option>Berjalan</option><option>Direncanakan</option><option>Selesai</option></select></label><label>Progress (%)<input name="progress" type="number" min="0" max="100" defaultValue="0"/></label><label>Target selesai<input name="target" type="date"/></label><label className="full">Penanggung jawab<input name="owner" placeholder="Nama tim atau penanggung jawab"/></label><div className="form-actions full"><button type="button" className="btn secondary" onClick={()=>setShowProject(false)}>Batal</button><button className="btn primary">Simpan proyek</button></div></form></Modal>}
    {showActivity&&<Modal title="Catat aktivitas" close={()=>setShowActivity(false)}><form onSubmit={addActivity} className="form-grid"><label className="full">Nama aktivitas<input name="title" required placeholder="Contoh: Pengumpulan sampah"/></label><label>Jenis<select name="type"><option>Lingkungan</option><option>Energi</option><option>Sampah</option><option>Air</option><option>Sosial</option></select></label><label>Tanggal<input name="date" type="date" required defaultValue={new Date().toISOString().slice(0,10)}/></label><label>Hasil / jumlah<input name="value" placeholder="Contoh: 25 kg"/></label><label className="full">Catatan<input name="note" placeholder="Keterangan tambahan"/></label><div className="form-actions full"><button type="button" className="btn secondary" onClick={()=>setShowActivity(false)}>Batal</button><button className="btn primary">Simpan aktivitas</button></div></form></Modal>}
    {toast&&<div className="toast">✓ {toast}</div>}
  </div>;
}

function PageHeading({eyebrow,title,desc,action}) { return <div className="page-heading"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{desc}</p></div>{action}</div>; }
function Dashboard({projects,activities,avg,completed,onAddProject,onAddActivity,setPage}) {
  return <><PageHeading eyebrow="RINGKASAN WORKSPACE" title="Selamat datang kembali 👋" desc="Pantau inisiatif dan aktivitas keberlanjutan dalam satu tempat." action={<button className="btn primary" onClick={onAddProject}>＋ Tambah proyek</button>}/>
    <div className="welcome-banner"><div><div className="banner-tag">SUSTAINABILITY WORKSPACE</div><h2>Langkah kecil, dampak<br/>besar untuk masa depan.</h2><p>Kelola target, catat aktivitas, dan pantau perkembangan keberlanjutan.</p><button className="banner-btn" onClick={()=>setPage("Proyek")}>Lihat semua proyek <span>→</span></button></div><div className="banner-art"><div className="sun"></div><div className="hill hill-one"></div><div className="hill hill-two"></div><div className="plant">♧</div></div></div>
    <div className="section-title"><div><h2>Ringkasan performa</h2><p>Ikhtisar workspace saat ini</p></div><span className="updated">● Data tersimpan di perangkat ini</span></div>
    <div className="stats-grid"><Stat icon="▦" label="Total proyek" value={projects.length} note="Seluruh proyek terdaftar" color="green"/><Stat icon="✓" label="Proyek selesai" value={completed} note="Status telah diselesaikan" color="blue"/><Stat icon="◷" label="Rata-rata progres" value={avg+"%"} note="Berdasarkan seluruh proyek" color="orange"/><Stat icon="✦" label="Aktivitas tercatat" value={activities.length} note="Catatan aktivitas workspace" color="purple"/></div>
    <div className="two-col"><section className="panel"><div className="panel-head"><div><h3>Proyek terbaru</h3><p>Pantau progres inisiatif utama</p></div><button className="text-link" onClick={()=>setPage("Proyek")}>Lihat semua →</button></div>{projects.length?projects.slice(0,4).map(p=><div className="project-row" key={p.id}><div className="project-symbol">{p.category==="Energi"?"ϟ":p.category==="Sampah"?"♲":"♧"}</div><div className="project-info"><b>{p.name}</b><small>{p.category} · {p.owner}</small><div className="progress-track"><i style={{width:p.progress+"%"}}/></div></div><div className="project-percent">{p.progress}%<small>{p.status}</small></div></div>):<Empty text="Belum ada proyek. Tambahkan proyek pertama."/>}</section>
    <section className="panel"><div className="panel-head"><div><h3>Aktivitas terbaru</h3><p>Catatan kegiatan workspace</p></div><button className="text-link" onClick={()=>setPage("Aktivitas")}>Lihat semua →</button></div>{activities.length?activities.slice(0,4).map(a=><div className="activity-row" key={a.id}><div className="activity-date"><b>{new Date(a.date+"T00:00:00").getDate()}</b><small>{new Date(a.date+"T00:00:00").toLocaleDateString("id-ID",{month:"short"})}</small></div><div className="activity-info"><b>{a.title}</b><small>{a.type} · {a.value||"Tanpa jumlah"}</small></div><span className="activity-dot">•</span></div>):<Empty text="Belum ada aktivitas tercatat."/>}<button className="btn outline full-btn" onClick={onAddActivity}>＋ Catat aktivitas</button></section></div>
  </>;
}
function Stat({icon,label,value,note,color}) {return <div className="stat-card"><div className={"stat-icon "+color}>{icon}</div><div className="stat-label">{label}</div><div className="stat-value">{value}</div><div className="stat-note">{note}</div></div>}
function Projects({projects,setProjects,onAdd,notify}) {
  const [filter,setFilter]=useState("Semua");
  const shown=projects.filter(p=>filter==="Semua"||p.status===filter);
  return <><PageHeading eyebrow="MANAJEMEN WORKSPACE" title="Daftar proyek" desc="Buat, pantau, dan perbarui seluruh proyek keberlanjutan." action={<button className="btn primary" onClick={onAdd}>＋ Tambah proyek</button>}/><div className="filterbar"><div className="tabs">{["Semua","Berjalan","Direncanakan","Selesai"].map(x=><button className={filter===x?"selected":""} onClick={()=>setFilter(x)} key={x}>{x}</button>)}</div><span className="count">{shown.length} proyek</span></div><div className="panel table-panel"><div className="table-wrap"><table><thead><tr><th>Nama proyek</th><th>Kategori</th><th>Progress</th><th>Status</th><th>Target</th><th></th></tr></thead><tbody>{shown.map(p=><tr key={p.id}><td><b>{p.name}</b><small className="cell-sub">{p.owner}</small></td><td>{p.category}</td><td><div className="table-progress"><div className="progress-track"><i style={{width:p.progress+"%"}}/></div><b>{p.progress}%</b></div></td><td><span className={"badge "+(p.status==="Selesai"?"done":p.status==="Berjalan"?"running":"planned")}>{p.status}</span></td><td>{p.target||"—"}</td><td><button className="delete-btn" title="Hapus proyek" onClick={()=>{if(confirm("Hapus proyek ini?")){setProjects(projects.filter(x=>x.id!==p.id));notify("Proyek dihapus.")}}}>×</button></td></tr>)}</tbody></table>{!shown.length&&<Empty text="Tidak ada proyek pada kategori ini."/>}</div></div></>;
}
function Activities({activities,setActivities,onAdd,notify}) {return <><PageHeading eyebrow="CATATAN WORKSPACE" title="Aktivitas" desc="Dokumentasikan kegiatan dan hasil yang telah dilakukan." action={<button className="btn primary" onClick={onAdd}>＋ Catat aktivitas</button>}/><div className="panel table-panel"><div className="table-wrap"><table><thead><tr><th>Aktivitas</th><th>Jenis</th><th>Tanggal</th><th>Hasil</th><th>Catatan</th><th></th></tr></thead><tbody>{activities.map(a=><tr key={a.id}><td><b>{a.title}</b></td><td>{a.type}</td><td>{a.date}</td><td><b>{a.value||"—"}</b></td><td>{a.note||"—"}</td><td><button className="delete-btn" title="Hapus aktivitas" onClick={()=>{if(confirm("Hapus catatan ini?")){setActivities(activities.filter(x=>x.id!==a.id));notify("Aktivitas dihapus.")}}}>×</button></td></tr>)}</tbody></table>{!activities.length&&<Empty text="Belum ada aktivitas tercatat."/>}</div></div></>}
function Reports({projects,activities,exportCSV}) {const total=projects.length;const avg=total?Math.round(projects.reduce((s,p)=>s+p.progress,0)/total):0;return <><PageHeading eyebrow="ANALISIS DATA" title="Laporan workspace" desc="Ringkasan perkembangan proyek dan aktivitas keberlanjutan." action={<button className="btn primary" onClick={exportCSV}>↓ Unduh laporan CSV</button>}/><div className="stats-grid"><Stat icon="▦" label="Total proyek" value={total} note="Proyek terdaftar" color="green"/><Stat icon="✓" label="Selesai" value={projects.filter(p=>p.status==="Selesai").length} note="Proyek selesai" color="blue"/><Stat icon="◷" label="Rata-rata progres" value={avg+"%"} note="Seluruh proyek" color="orange"/><Stat icon="✦" label="Aktivitas" value={activities.length} note="Catatan tersimpan" color="purple"/></div><div className="panel report-panel"><div className="panel-head"><div><h3>Komposisi status proyek</h3><p>Distribusi berdasarkan status saat ini</p></div></div>{["Berjalan","Direncanakan","Selesai"].map((s,i)=>{let n=projects.filter(p=>p.status===s).length;let pct=total?Math.round(n/total*100):0;return <div className="report-bar" key={s}><div><b>{s}</b><span>{n} proyek · {pct}%</span></div><div className="progress-track"><i style={{width:pct+"%"}}/></div></div>})}<p className="hint">Data laporan berasal dari proyek dan aktivitas yang dicatat pada workspace ini.</p></div></>}
function Settings({profile,setProfile,notify}) {const [name,setName]=useState(profile.name);const [org,setOrg]=useState(profile.org);return <><PageHeading eyebrow="PREFERENSI" title="Pengaturan" desc="Atur identitas workspace dan profil administrator."/><div className="panel settings-panel"><h3>Profil workspace</h3><p className="muted">Informasi ini ditampilkan pada navigasi aplikasi.</p><form onSubmit={e=>{e.preventDefault();setProfile({name,org});notify("Pengaturan berhasil disimpan.")}} className="settings-form"><label>Nama administrator<input value={name} onChange={e=>setName(e.target.value)} required/></label><label>Nama workspace<input value={org} onChange={e=>setOrg(e.target.value)} required/></label><button className="btn primary">Simpan perubahan</button></form></div><div className="panel settings-panel"><h3>Penyimpanan data</h3><p className="muted">Versi ini menyimpan data di penyimpanan lokal browser pada perangkat yang digunakan. Data belum tersinkronisasi antarperangkat atau antar pengguna.</p></div></>}
function Empty({text}) {return <div className="empty">{text}</div>}
function Modal({title,close,children}) {return <div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)close()}}><div className="modal"><div className="modal-head"><h3>{title}</h3><button onClick={close}>×</button></div>{children}</div></div>}
createRoot(document.getElementById("root")).render(<App/>);
