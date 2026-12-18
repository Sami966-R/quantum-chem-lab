import { motion } from "framer-motion";
import { Cpu, Atom, FlaskConical, Sparkles } from "lucide-react";
import Navigation from "@/components/Navigation";
import SiteFooter from "@/components/SiteFooter";

const fadeUp = {
  initial: { opacity: 0, y: 60 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

const DrugPage = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />

      {/* HERO */}
      <section className="pt-28 pb-16 text-center">
        <motion.h1
          {...fadeUp}
          className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-orange-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent"
        >
          From Structure to Affinity
        </motion.h1>

        <motion.p {...fadeUp} className="mt-6 text-gray-400 max-w-2xl mx-auto">
          Follow the model design below or <a className="text-cyan-400 underline" href="/molecule-testing">explore saved ligand structures</a> in Molecule Lab.
        </motion.p>
      </section>
      <div className="mt-12 flex justify-center">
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
            desc: "The research model combines ligand and protein pocket information.",
          },
          {
            icon: <Sparkles />,
            title: "Saved output",
            desc: "The Results page compares estimated and recorded affinities.",
          },
        ].map((step, i) => (
          <motion.div
            key={i}
            {...fadeUp}
            className="bg-white/5 p-6 rounded-xl border border-orange-500/20 backdrop-blur-sm hover:shadow-[0_0_30px_rgba(249,115,22,0.3)] transition"
          >
            <div className="text-cyan-400 mb-3">{step.icon}</div>
            <h3 className="text-lg font-semibold">{step.title}</h3>
            <p className="text-sm text-gray-400">{step.desc}</p>
          </motion.div>
        ))}
      </section>

      <SiteFooter />
    </div>
  );
};

export default DrugPage;
