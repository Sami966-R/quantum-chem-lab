import { Cpu, Atom, FlaskConical, Sparkles } from "lucide-react";
import Navigation from "@/components/Navigation";
import SiteFooter from "@/components/SiteFooter";

const DrugPage = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />

      {/* HERO */}
      <section className="px-5 pt-28 pb-8 text-center">
        <h1
          className="text-4xl md:text-5xl font-bold text-slate-50"
        >
          From molecular structure to binding affinity
        </h1>

        <p className="mt-6 text-gray-400 max-w-2xl mx-auto">
          Review the steps used to estimate binding affinity or <a className="text-cyan-400 underline" href="/molecule-testing">explore saved ligand structures</a> in Molecule Lab.
        </p>
      </section>
      <div className="mt-2 flex justify-center">
        <figure className="mx-6 overflow-hidden rounded-xl border border-cyan-400/30 bg-slate-900">
         <img src="/api/structure/10gs" alt="RDKit ligand structure for PDB entry 10gs" className="w-full max-w-md bg-white" />
         <figcaption className="p-4 text-center text-sm text-cyan-200">PDBbind · 10gs · Recorded affinity 3.82</figcaption>
       </figure>
      </div>

      {/* PIPELINE */}
      <section className="container mx-auto px-6 py-12 grid md:grid-cols-4 gap-6">
        {[
          {
            icon: <Atom />,
            title: "SMILES Input",
            desc: "A SMILES string describes the ligand.",
          },
          {
            icon: <FlaskConical />,
            title: "RDKit Graph",
            desc: "RDKit represents atoms as nodes and bonds as edges.",
          },
          {
            icon: <Cpu />,
            title: "GNN Processing",
            desc: "DualGNN combines separate representations of the ligand and the protein pocket.",
          },
          {
            icon: <Sparkles />,
            title: "Evaluation",
            desc: "Compare model estimates with recorded affinities in the Results dashboard.",
          },
        ].map((step, i) => (
          <div
            key={i}
            className="bg-white/5 p-6 rounded-xl border border-orange-500/20 backdrop-blur-sm hover:shadow-[0_0_30px_rgba(249,115,22,0.3)] transition"
          >
            <div className="text-cyan-400 mb-3">{step.icon}</div>
            <h3 className="text-lg font-semibold">{step.title}</h3>
            <p className="text-sm text-gray-400">{step.desc}</p>
          </div>
        ))}
      </section>

      <div className="text-center"><a className="inline-block rounded-lg bg-cyan-300 px-5 py-3 font-semibold text-slate-950" href="/results">View evaluation results →</a></div>
      <SiteFooter />
    </div>
  );
};

export default DrugPage;
