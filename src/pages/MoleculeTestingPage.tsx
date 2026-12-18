import { useEffect, useState } from "react";
import Navigation from "@/components/Navigation";

import savedRecords from "@/data/records.json";

export default function MoleculeTestingPage() {
  const [rows, setRows] = useState(savedRecords);
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(10);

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
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main className="mx-auto max-w-4xl px-5 pt-28 pb-32">
        <h1 className="text-4xl font-bold">Molecule Lab</h1>
        <p className="mt-3 text-muted-foreground">Explore saved PDBbind records. Affinity values come from the project CSV. Live inference is unavailable.</p>
        <label className="block mt-8 mb-2" htmlFor="lookup">PDB ID or SMILES fragment</label>
        <input id="lookup" className="w-full rounded-lg border bg-background p-3" placeholder="Try 10gs or 1a30" value={query} onChange={event => { setQuery(event.target.value); setLimit(10); }} />
        <p role="status" className="my-4 text-cyan-400">{matches.length + " of " + rows.length + " records"}</p>
        {!matches.length && <p>No saved record matches. Try 10gs or 1a30.</p>}
        {matches.slice(0, limit).map(row => (
          <article className="mb-3 rounded-xl border bg-card p-5" key={row.id}>
            <div className="flex justify-between"><strong>{row.id}</strong><span>Recorded affinity · {row.affinity}</span></div>
            <div className="mt-4 flex flex-wrap items-center gap-5">
              <img className="w-full max-w-xs rounded-lg bg-white" loading="lazy" width="420" height="220"
                src={"/api/structure/" + row.id} alt={"Structure of ligand " + row.id} />
              <div><p>{row.formula}</p><p className="text-sm text-muted-foreground">{row.mass} g/mol · RDKit</p></div>
            </div>
            <p className="mt-3 break-all font-mono text-sm text-muted-foreground">{row.smiles}</p>
          </article>
        ))}
        {matches.length > limit && <button className="border rounded-lg px-4 py-2" onClick={() => setLimit(limit + 10)}>Show more</button>}
        <div className="mt-6 flex gap-6 text-cyan-400"><a href="/results">Results dashboard</a><a href="https://github.com/Sami966-R/fastapi-backend/blob/main/pdbbind_with_affinity.csv">Source CSV</a></div>
      </main>
    </div>
  );
}
