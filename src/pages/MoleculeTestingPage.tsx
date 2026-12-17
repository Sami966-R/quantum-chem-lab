import { useEffect, useState } from "react";
import Navigation from "@/components/Navigation";

type RecordEntry = { id: string; smiles: string; affinity: string };

export default function MoleculeTestingPage() {
  const [rows, setRows] = useState<RecordEntry[]>([]);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("Loading records…");
  const [limit, setLimit] = useState(10);

  useEffect(() => {
    fetch("/api/records")
      .then(response => {
        if (!response.ok) throw new Error();
        return response.json();
      })
      .then(({ data }) => {
        if (!Array.isArray(data)) throw new Error();
        setRows(data);
        setStatus("");
      })
      .catch(() => setStatus("Could not load records. Refresh to retry or open the source below."));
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
        <p role="status" className="my-4 text-cyan-400">{status || matches.length + " of " + rows.length + " records"}</p>
        {matches.slice(0, limit).map(row => (
          <article className="mb-3 rounded-xl border bg-card p-5" key={row.id}>
            <div className="flex justify-between"><strong>{row.id}</strong><span>Recorded affinity · {row.affinity}</span></div>
            <p className="mt-3 break-all font-mono text-sm text-muted-foreground">{row.smiles}</p>
          </article>
        ))}
        {matches.length > limit && <button className="border rounded-lg px-4 py-2" onClick={() => setLimit(limit + 10)}>Show more</button>}
        <div className="mt-6 flex gap-6 text-cyan-400"><a href="/results">Results dashboard</a><a href="https://github.com/Sami966-R/fastapi-backend/blob/main/pdbbind_with_affinity.csv">Source CSV</a></div>
      </main>
    </div>
  );
}
