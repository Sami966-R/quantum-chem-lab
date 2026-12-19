import Navigation from "@/components/Navigation";
import ErrorAnalysis from "@/components/ErrorAnalysis";

export default function ErrorAnalysisPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main className="pt-16 pb-36">
        <p className="container mx-auto px-5 pt-8 text-sm text-cyan-200">
          Illustrative simulations · These charts use generated samples. For recorded model errors, open the <a className="underline" href="/results">results dashboard</a>.
        </p>
        <ErrorAnalysis />
        <div className="container mx-auto flex flex-wrap gap-6 px-5 text-cyan-300">
          <a href="/datasets">Explore datasets</a>
          <a href="/benchmark">Review training metrics</a>
          <a href="/results">Compare predictions</a>
        </div>
      </main>
    </div>
  );
}
