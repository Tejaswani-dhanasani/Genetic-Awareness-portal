import { useEffect, useState } from 'react';
import { places, quiz, tips, te } from './data.js';
import { api } from './api.js';

const nav = [['home','🏠','Home'],['diseases','🧬','Genetic Diseases'],['genes','🔬','Gene Explorer'],['symptoms','🩺','Symptoms'],['medications','💊','Medications'],['doctors','👨‍⚕️','Doctors'],['hospitals','🏥','Hospitals'],['about','📖','About Genetics'],['resources','📁','Resources'],['contact','✉️','Contact']];
const quick = [['diseases','🧬','Explore Genetic Diseases'],['symptoms','🩺','Check Symptoms'],['medications','💊','Find Medications'],['doctors','👨‍⚕️','Locate Doctors'],['hospitals','🏥','Find Hospitals']];
const go = id => { window.location.hash = id; };
const read = () => window.location.hash.slice(1) || 'home';

// State that is remembered in the browser
function useSaved(key, start) {
  const [value, set] = useState(() => { try { return JSON.parse(localStorage.getItem(key)) ?? start; } catch { return start; } });
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(value)); } catch {} }, [key, value]);
  return [value, set];
}

// Loads a list from the API; reloads whenever `key` changes
function useList(path, key) {
  const [state, set] = useState({ data: [], loading: true, error: '' });
  useEffect(() => {
    let live = true;
    set(s => ({ ...s, loading: true, error: '' }));
    api(path).then(r => live && set({ data: r.data, loading: false, error: '' }))
      .catch(e => live && set({ data: [], loading: false, error: e.message }));
    return () => { live = false; };
  }, [path, key]);
  return state;
}

function Status({ list, what }) {
  if (list.error) return <p className="note" role="alert">⚠️ {list.error}</p>;
  if (list.loading && !list.data.length) return <p className="note">Loading {what}…</p>;
  if (!list.data.length) return <p className="note">No {what} added yet.</p>;
  return null;
}

function Genes() {
  const [q, setQ] = useState('');
  const list = useList(`genes?q=${encodeURIComponent(q)}`);
  return <>
    <label>Search by symbol or name<input value={q} onChange={e => setQ(e.target.value)} placeholder="e.g. HBB" /></label>
    <Status list={list} what="genes" />
    {list.data.map(g => <div className="box" key={g.id}><b>{g.symbol}</b> — {g.name}<p>{g.function}</p><p>Chromosome {g.chromosome} · {g.inheritance}</p><p><b>Disorders:</b> {g.disorders.join(', ')}</p></div>)}
  </>;
}

function Resources() {
  const list = useList('resources');
  return <>
    <Status list={list} what="resources" />
    {list.data.map(r => <a className="box row" key={r.id} href={r.url} target="_blank" rel="noreferrer"><span><b>{r.title}</b><br /><small>{r.category}</small></span><span>↗</span></a>)}
  </>;
}

function Symptoms({ open, diseases }) {
  const [picked, setPicked] = useState([]);
  const all = [...new Set(diseases.flatMap(d => d.symptoms))];
  const matches = diseases.map(d => ({ d, n: d.symptoms.filter(s => picked.includes(s)).length })).filter(m => m.n).sort((a, b) => b.n - a.n);
  return <>
    <div className="chips">{all.map(s => <button key={s} className={picked.includes(s) ? 'on' : ''} onClick={() => setPicked(p => p.includes(s) ? p.filter(x => x !== s) : [...p, s])}>{s}</button>)}</div>
    {picked.length > 0 && <button className="btn" onClick={() => setPicked([])}>Clear</button>}
    {matches.map(({ d, n }) => <button className="box row" key={d.name} onClick={() => open(d)}><b>{d.name}</b><span>{n} of {d.symptoms.length} signs match</span></button>)}
    <p className="note">These signs have many causes. This is not a diagnosis, so please see a doctor.</p>
  </>;
}

function Finder({ kind }) {
  const [city, setCity] = useState(places[0]);
  const list = kind === 'doctors' ? ['Medical geneticist', 'Genetic counsellor', 'Haematologist', 'Oncologist', 'Pulmonologist'] : ['Government hospital', 'Medical college hospital', 'Cancer hospital', 'Blood bank'];
  return <>
    <label>City<select value={city} onChange={e => setCity(e.target.value)}>{places.map(p => <option key={p}>{p}</option>)}</select></label>
    {list.map(x => <a className="box row" key={x} target="_blank" rel="noreferrer" href={`https://www.google.com/maps/search/${encodeURIComponent(`${x} in ${city}`)}`}><b>{x}</b><span>Search on map ↗</span></a>)}
  </>;
}

function About() {
  const [p1, setP1] = useState('Aa'), [p2, setP2] = useState('Aa');
  const [i, setI] = useState(0), [score, setScore] = useState(0);
  const kids = [...p1].flatMap(a => [...p2].map(b => [a, b].sort().join('')));
  const percent = g => kids.filter(k => k === g).length * 25;
  return <>
    <div className="box"><h3>Inheritance calculator (recessive)</h3><p>A = usual gene, a = changed gene</p>
      {[[p1, setP1, 'Parent 1'], [p2, setP2, 'Parent 2']].map(([v, set, t]) => <label key={t}>{t}<select value={v} onChange={e => set(e.target.value)}><option value="AA">AA (unaffected)</option><option value="Aa">Aa (carrier)</option><option value="aa">aa (affected)</option></select></label>)}
      <p>For each child: unaffected {percent('AA')}%, carrier {percent('Aa')}%, affected {percent('aa')}%</p></div>
    <div className="box"><h3>Quick quiz</h3>
      {i < quiz.length ? <><p>{quiz[i].q}</p>{quiz[i].a.map((a, n) => <button className="btn light" key={a} onClick={() => { if (n === quiz[i].c) setScore(score + 1); setI(i + 1); }}>{a}</button>)}</>
        : <><p>You scored {score} of {quiz.length}.</p><button className="btn" onClick={() => { setI(0); setScore(0); }}>Try again</button></>}</div>
  </>;
}

export default function App() {
  const [page, setPage] = useState(read);
  const [menu, setMenu] = useState(false), [more, setMore] = useState(false);
  const [lang, setLang] = useSaved('lang', 'en');
  const [saved, setSaved] = useSaved('saved', []);
  const [query, setQuery] = useState(''), [type, setType] = useState('All');
  const [selected, setSelected] = useState(null);
  const [tip, setTip] = useState(0), [percent, setPercent] = useState(0);
  const [toast, setToast] = useState(''), [msg, setMsg] = useState('');
  const list = useList('diseases', page);
  const diseases = list.data;
  const [sending, setSending] = useState(false);
  const send = async e => {
    e.preventDefault();
    const form = e.target;
    setSending(true);
    try {
      const r = await api('enquiries', { method: 'POST', body: JSON.stringify(Object.fromEntries(new FormData(form))) });
      form.reset(); setMsg(''); setToast(r.message);
    } catch (err) { setToast(err.message); }
    setSending(false);
  };
  const t = s => (lang === 'te' && te[s]) || s;

  useEffect(() => {
    const change = () => { setPage(read()); setMenu(false); setMore(false); setSelected(null); setQuery(''); window.scrollTo(0, 0); };
    const key = e => e.key === 'Escape' && (setSelected(null), setMore(false), setQuery(''));
    window.addEventListener('hashchange', change); window.addEventListener('keydown', key);
    return () => { window.removeEventListener('hashchange', change); window.removeEventListener('keydown', key); };
  }, []);
  useEffect(() => { const id = setInterval(() => setTip(n => (n + 1) % tips.length), 6000); return () => clearInterval(id); }, []);
  useEffect(() => { setPercent(0); const id = setInterval(() => setPercent(n => Math.min(70, n + 2)), 30); return () => clearInterval(id); }, [page]);
  useEffect(() => { if (!toast) return; const id = setTimeout(() => setToast(''), 2500); return () => clearTimeout(id); }, [toast]);

  const found = diseases.filter(d => `${d.name} ${d.gene} ${d.symptoms.join(' ')}`.toLowerCase().includes(query.trim().toLowerCase()));
  const toggle = name => { setSaved(s => s.includes(name) ? s.filter(x => x !== name) : [...s, name]); setToast(saved.includes(name) ? 'Removed from saved' : 'Saved'); };
  const row = d => <button className="disease" key={d.name} onClick={() => setSelected(d)}>{d.img ? <img src={`images/${d.img}.png`} alt="" /> : <i>🧬</i>}<span><b>{d.name}</b><small>{d.short}</small></span><em>›</em></button>;
  const title = nav.find(n => n[0] === page)?.[2];

  return <>
    <aside className={menu ? 'open' : ''}>
      <img className="logo" src="images/logo.png" alt="" /><h2>GeneBloom</h2><small>Genetic Awareness Portal</small>
      <nav>{nav.map(([id, icon, label]) => <button key={id} className={page === id ? 'on' : ''} onClick={() => { setMenu(false); go(id); }}><span>{icon}</span>{t(label)}</button>)}</nav>
      <div className="motto"><img src="images/helix.png" alt="" /><p>Know. Understand.<br />Prevent.</p></div>
    </aside>
    <div className="main">
      <header>
        <button className="burger" aria-label="Menu" onClick={() => setMenu(!menu)}>☰</button>
        <div className="search">🔍<input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search for diseases, genes or symptoms..." />
          {query.trim() && <div className="drop">{found.length ? found.map(d => <button key={d.name} onClick={() => { setSelected(d); setQuery(''); }}>{d.name}</button>) : <p>No matches found</p>}</div>}</div>
        <button className="globe" title="English / తెలుగు" onClick={() => setLang(lang === 'en' ? 'te' : 'en')}>🌐</button>
        <div className="more"><button onClick={() => setMore(!more)}>👤 Explore More ▾</button>
          {more && <div className="drop">{saved.length ? saved.map(n => <button key={n} onClick={() => { setSelected(diseases.find(d => d.name === n)); setMore(false); }}>★ {n}</button>) : <p>No saved diseases yet</p>}<button onClick={() => go('about')}>Take the quiz</button></div>}</div>
      </header>
      <main>
        {!title || page === 'home' ? <>
          <section className="hero"><h1>Gene<span>Bloom</span></h1><h3>{t('Learn. Explore. Take Action.')}</h3><p>Your complete guide to genetic diseases,<br />their symptoms, treatments and more.</p><button className="btn" onClick={() => go('diseases')}>{t('Explore Now')} →</button></section>
          <h2 className="title">{t('Quick Access')}</h2>
          <div className="quick">{quick.map(([id, icon, label]) => <button key={id} onClick={() => go(id)}><i>{icon}</i>{label}</button>)}</div>
          <div className="cards">
            <div className="card"><div className="head">🧬 Popular Genetic Diseases<button onClick={() => go('diseases')}>View All →</button></div><Status list={list} what="diseases" />{diseases.slice(0, 3).map(row)}</div>
            <div className="card pad"><h3>💡 Did You Know?</h3><div className="know"><img src="images/bulb.png" alt="" /><p>{tips[tip]}</p></div><button className="btn light" onClick={() => go('about')}>Learn More →</button></div>
            <div className="card"><div className="head">📊 Genetic Insights</div><div className="insight"><div className="ring" style={{ '--p': `${percent}%` }}><b>{percent}%</b></div><p>of genetic diseases can be early detected with proper testing.<small>Illustrative figure</small></p></div><p className="together">👨‍👩‍👧‍👦 Together for a Healthier Tomorrow</p></div>
          </div>
        </> : <section className="page">
          <h2 className="title">{t(title)}</h2>
          {page === 'diseases' && <><div className="chips">{['All', 'Dominant', 'Recessive', 'X-linked'].map(x => <button key={x} className={type === x ? 'on' : ''} onClick={() => setType(x)}>{x}</button>)}</div><Status list={list} what="diseases" /><div className="card">{diseases.filter(d => type === 'All' || d.type === type).map(row)}</div></>}
          {page === 'symptoms' && <><Status list={list} what="diseases" /><Symptoms open={setSelected} diseases={diseases} /></>}
          {page === 'genes' && <Genes />}
          {page === 'medications' && <><Status list={list} what="diseases" />{diseases.map(d => <div className="box" key={d.name}><b>{d.name}</b><p>{d.care}</p></div>)}<p className="note">Take medicines only as your doctor advises.</p></>}
          {(page === 'doctors' || page === 'hospitals') && <Finder key={page} kind={page} />}
          {page === 'about' && <About />}
          {page === 'resources' && <Resources />}
          {page === 'contact' && <form className="box" onSubmit={send}><label>Name<input name="name" required minLength="2" /></label><label>Email<input name="email" type="email" required /></label><label>Message<textarea name="message" required minLength="5" rows="4" maxLength="200" value={msg} onChange={e => setMsg(e.target.value)} /></label><small>{msg.length}/200</small><button className="btn" disabled={sending}>{sending ? 'Sending…' : 'Send message'}</button></form>}
        </section>}
      </main>
      <footer><img src="images/foot.png" alt="" /><p>Genetics for a Healthier, Informed and Empowered Society</p><div>{[['▶', 'https://youtube.com', 'YouTube'], ['in', 'https://linkedin.com', 'LinkedIn'], ['𝕏', 'https://x.com', 'X']].map(([i, u, n]) => <a key={n} href={u} aria-label={n} target="_blank" rel="noreferrer">{i}</a>)} Stay Connected</div></footer>
    </div>
    {selected && <div className="modal" onClick={() => setSelected(null)}><div className="box" role="dialog" onClick={e => e.stopPropagation()}><h3>{selected.name}</h3><p>Gene: {selected.gene} ({selected.type})</p><p>{selected.short}</p><p><b>Signs:</b> {selected.symptoms.join(', ')}</p><p><b>Care:</b> {selected.care}</p><button className="btn" onClick={() => toggle(selected.name)}>{saved.includes(selected.name) ? '★ Saved' : '☆ Save'}</button><button className="btn light" onClick={() => setSelected(null)}>Close</button></div></div>}
    {toast && <div className="toast" role="status">{toast}</div>}
  </>;
}
