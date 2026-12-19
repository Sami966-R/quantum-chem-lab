import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import SiteFooter from "@/components/SiteFooter";

const backend = "https://github.com/Sami966-R/fastapi-backend/blob/main/";
const models = [
  {
    name: "GIN · API architecture",
    file: "main.py",
    description: "RDKit converts a SMILES string into a graph. Each atom has six features. Two GIN layers with 128 hidden channels exchange information between neighbours. Sum pooling combines the atoms into one molecular representation for regression.",
  },
  {
    name: "DualGNN · Training run",
    file: "final_ML_backend.ipynb",
    description: "One encoder reads the ligand and another reads the protein pocket. The model pools each graph separately, joins the two representations and estimates binding affinity. This run used 147 pairs over 30 epochs.",
  },
  {
    name: "Hybrid · Quantum experiments",
    file: "hybrid_quantum_pipline_Testing.ipynb",
    description: "The research notebook explores quantum feature maps and fidelity kernels alongside graph learning. The public demo presents the simulation design and saved outputs.",
  },
];

export default function Overview() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main className="relative z-10 mx-auto max-w-6xl px-5 pt-28 pb-12">
        <p className="font-mono text-xs uppercase tracking-widest text-orange-400">Research overview</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight md:text-5xl">How does a molecule bind to a protein?</h1>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">
          QuantaCure explores how molecular structure and the shape of a protein pocket can help estimate binding affinity.
          The project uses ChEMBL for molecular representation learning and PDBbind for protein–ligand examples.
        </p>
        <section className="mt-10 grid overflow-hidden rounded-2xl border border-cyan-400/30 bg-card md:grid-cols-2">
          <div className="flex items-center justify-center bg-white p-4">
            <img src="/api/structure/10gs" alt="RDKit drawing of the ligand in PDB entry 10gs" width="420" height="220" />
          </div>
          <div className="p-7">
            <p className="font-mono text-xs uppercase tracking-widest text-cyan-400">PDBbind · 10gs</p>
            <h2 className="mt-3 text-2xl font-bold">Recorded affinity 3.82</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">This example pairs a structure drawn from the saved SMILES string with its recorded affinity. Explore 195 entries by PDB ID or molecular fragment.</p>
            <Link className="mt-5 inline-block font-semibold text-cyan-400 hover:underline" to="/molecule-testing">Open Molecule Lab →</Link>
          </div>
        </section>
        <h2 className="mt-14 text-2xl font-bold">Model architecture</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {models.map(model => (
            <article className="flex flex-col rounded-xl border bg-card p-5" key={model.file}>
              <h3 className="font-semibold text-cyan-400">{model.name}</h3>
              <p className="my-4 flex-1 text-sm leading-6 text-muted-foreground">{model.description}</p>
              <a className="text-sm underline underline-offset-4" href={backend + model.file}>View implementation ↗</a>
            </article>
          ))}
        </div>
        <section className="mt-12 border-t pt-8">
          <h2 className="text-2xl font-bold">Reading the results</h2>
          <p className="mt-4 max-w-3xl leading-7 text-muted-foreground">
            The saved DualGNN run reported R² of 0.32, RMSE of 1.57 and MAE of 1.14.
            The evaluation samples appeared in training, so these scores describe that run. Performance on unseen complexes remains unmeasured.
          </p>
          <div className="mt-5 flex flex-wrap gap-6 text-cyan-400">
            <Link to="/benchmark">Training history →</Link>
            <Link to="/results">Error distribution →</Link>
            <a href={backend + "ARCHITECTURE.md"}>FastAPI design ↗</a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
