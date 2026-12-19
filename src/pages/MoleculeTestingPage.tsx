import { useEffect, useState } from "react";
import Navigation from "@/components/Navigation";

import savedRecords from "@/data/records.json";

export default function MoleculeTestingPage() {
  const [rows, setRows] = useState(savedRecords);
  const [query, setQuery] = useState("");
  const [index, select] = useState(0);
  const [mode, setMode] = useState(0);
  const [failed, setFailed] = useState("");
  const modes = ["Classical", "Hybrid", "Quantum"];
  const presets = ["89.5", "93.8", "94.2"];

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/records", { signal: controller.signal })
      .then(response => response.ok ? response.json() : null)
      .then(result => {
        if (Array.isArray(result?.data) && result.data.length && result.data.every(row => row?.formula && row.id && row.smiles)) {
          setRows(result.data);
        }
      })
      .catch(() => { /* The bundled snapshot is already displayed. */ });
    return () => controller.abort();
  }, []);

  const key = query.trim();
  const matches = rows.filter(row => row.id.toLowerCase().includes(key.toLowerCase()) || row.smiles.includes(key));
  const position = index < matches.length ? index : 0;
  const row = matches[position];
  const values = rows.map(item => Number(item.affinity)).sort((a,b) => a-b);
  const median = values[Math.floor(values.length / 2)];
  const rank = row ? 1 + values.filter(value => value > Number(row.affinity)).length : 0;
  const button = "rounded-lg border border-white/20 px-3 py-2 text-sm hover:border-cyan-300 disabled:opacity-40";
  function search(value: string) {
    setQuery(value);
    select(0);
    setFailed("");
  }
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main className="relative z-10 mx-auto max-w-6xl px-5 pt-28 pb-36">
        <p className="font-mono text-xs tracking-widest text-cyan-300">PDBbind · {rows.length} complexes</p>
        <h1 className="my-3 text-4xl font-bold">Molecule Lab</h1>
        <div className="flex flex-wrap items-end gap-2 mb-5">
          <label className="grow text-sm">PDB ID or SMILES fragment
            <input id="lookup" className="mt-2 block w-full rounded-lg border bg-card px-3 py-2" placeholder="Search saved ligands" value={query} onChange={e => search(e.target.value)} />
          </label>
          {["10gs","1a30","1bcu"].map(id => <button key={id} className={button} onClick={() => search(id)}>{id}</button>)}
          <button className={button} onClick={() => search("")}>Show all</button>
        </div>
        {!row ? <p role="status">No match in the saved records. Choose an example above or clear your search.</p> :
          <article className="grid gap-5 lg:grid-cols-2">
            <section className="min-w-0 rounded-2xl border bg-card p-5">
              <div className="flex items-center justify-between gap-2 mb-4">
                <h2 className="text-2xl font-bold uppercase">{row.id}</h2>
                <div className="flex items-center gap-3 text-sm">
                  <button className={button} disabled={!position} onClick={() => select(position-1)}>Prev</button>
                  <span role="status">{position+1} / {matches.length}</span>
                  <button className={button} disabled={position+1 >= matches.length} onClick={() => select(position+1)}>Next</button>
                </div>
              </div>
              {failed === row.id ? <p className="py-8">Drawing unavailable. <a className="underline" href={"https://www.rcsb.org/structure/"+row.id}>View PDB entry</a></p> :
                <img key={row.id} onError={() => setFailed(row.id)} className="w-full rounded-xl bg-white" width="420" height="220" src={"/api/structure/"+row.id} alt={"RDKit structure of ligand "+row.id} />}
              <div className="my-4 grid grid-cols-2 gap-3 text-sm text-slate-300">
                <div>Formula<strong className="block break-all text-base text-white">{row.formula}</strong></div>
                <div>Molar mass<strong className="block text-base text-white">{row.mass} g/mol</strong></div>
              </div>
              <p className="text-xs text-cyan-300">SMILES</p>
              <code className="block mt-1 break-all text-xs leading-5">{row.smiles}</code>
            </section>
            <div className="space-y-4">
              <section className="rounded-2xl border border-cyan-400/30 bg-gradient-to-br from-cyan-950/60 to-card p-5">
                <h2 className="text-sm text-cyan-200">Recorded affinity · {row.id}</h2>
                <div className="my-3 flex items-baseline justify-between gap-2"><strong className="text-4xl">{row.affinity}</strong><span>Rank {rank} of {rows.length}</span></div>
                <div className="relative my-3 h-2 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-300">
                  <span className="absolute -top-1 h-4 w-1 rounded bg-white" style={{left:((Number(row.affinity)-values[0])/(values[values.length-1]-values[0] || 1))*99+"%"}} />
                </div>
                <div className="flex justify-between text-xs text-slate-300"><span>Min {values[0]}</span><span>Median {median}</span><span>Max {values[values.length-1]}</span></div>
                <p className="mt-4 text-sm">Rank uses all saved affinity values, highest first. Ties share a rank.</p>
              </section>
              <section className="rounded-2xl border border-violet-400/30 bg-card p-5">
                <h2 className="font-semibold">Simulation modes</h2>
                <div className="my-3 flex flex-wrap gap-2">{modes.map((name,i) => <button key={name} aria-pressed={mode===i} className={button+(mode===i?" bg-violet-600 text-white":"")} onClick={() => setMode(i)}>{name}</button>)}</div>
                <p aria-live="polite" className="text-violet-200">{modes[mode]} preset · {presets[mode]}%</p>
                <p className="mt-2 text-sm text-slate-300">The FastAPI prototype uses the same GIN model in each mode. This fixed demo percentage leaves the recorded affinity unchanged.</p>
              </section>
              <details className="rounded-xl border p-4 text-sm">
                <summary className="cursor-pointer">How the prototype processes a ligand</summary>
                <p className="mt-3">RDKit converts SMILES into a graph with six features per atom. Two 128-channel GIN layers combine neighbouring atom features. Sum pooling feeds a regression head. This demo displays saved CSV values without running inference.</p>
              </details>
            </div>
          </article>}
        <div className="mt-6 flex flex-wrap gap-6 text-cyan-300"><a href="/benchmark">Training metrics</a><a href="/results">Results dashboard</a><a href="https://github.com/Sami966-R/fastapi-backend/blob/main/pdbbind_with_affinity.csv">Source CSV</a></div>
      </main>
    </div>
  );
}
