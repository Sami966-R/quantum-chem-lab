# QuantaCure · Molecular binding affinity

**Live website**  
[https://quantum-chem-lab.pages.dev/](https://quantum-chem-lab.pages.dev/)

[Overview](https://quantum-chem-lab.pages.dev/overview) · [Benchmarks](https://quantum-chem-lab.pages.dev/benchmark) · [Molecule Lab](https://quantum-chem-lab.pages.dev/molecule-testing) · [Research code and data](https://github.com/Sami966-R/fastapi-backend)

QuantaCure brings molecular structures, recorded binding affinities and model evaluations into one research workspace. Use it to review individual ligands, compare records and trace each result to its source.

## Repository map

| Path | Responsibility |
| --- | --- |
| `src/pages/` | Route views for research, benchmarks and screening |
| `src/components/` | Navigation, charts and shared interface elements |
| `src/data/` | Ligand records and compressed RDKit drawings |
| `functions/api/` | Read-only Cloudflare endpoints and saved metrics |
| `scripts/` | Data integrity checks |
| `docs/` | [Release and verification guide](docs/release.md) |

## Try the lab

1. Open Molecule Lab. Entry **10gs** shows the RDKit drawing, formula, molar mass, SMILES and recorded affinity of **3.82**.
2. Choose **1a30** to see **6.49**. Use **Show all** and **Next** to browse 195 saved PDBbind records. Search accepts PDB IDs or case-sensitive SMILES fragments.
3. Compare each record with the full dataset. Rank sorts recorded affinity from highest to lowest and gives ties the same position.
4. Switch between Classical, Hybrid and Quantum. The prototype uses fixed display percentages of 89.5%, 93.8% and 94.2%. They do not measure accuracy or change the saved value.

## Research and results

The [FastAPI prototype](https://github.com/Sami966-R/fastapi-backend/blob/main/main.py) uses six features per atom, two 128-channel GIN layers, sum pooling and a regression head. The [DualGNN notebook](https://github.com/Sami966-R/fastapi-backend/blob/main/final_ML_backend.ipynb) separately encodes ligand and protein pocket graphs.

The [benchmark](https://quantum-chem-lab.pages.dev/benchmark) and [results](https://quantum-chem-lab.pages.dev/results) show a saved run with 147 pairs, 30 epochs and 16 plotted actual/predicted pairs. Recorded metrics were R² 0.32, RMSE 1.57 and MAE 1.14. Evaluation records also participated in training, so these scores cannot establish performance on unseen molecules.

## Deployment architecture

Cloudflare Pages serves the Vite build. Pages Functions under `functions/api` serve saved data from [pdbbind_with_affinity.csv](https://github.com/Sami966-R/fastapi-backend/blob/main/pdbbind_with_affinity.csv) and [ml_results.json](https://github.com/Sami966-R/fastapi-backend/blob/main/ml_results.json). The lab also bundles `src/data/records.json` for immediate display. Source changes require refreshing the snapshots and redeploying.

| Request | Response |
| --- | --- |
| GET /api/records?id=10gs | Matching saved records |
| GET /api/structure/10gs | Ligand SVG |
| GET /api/ml-dashboard/metrics | Recorded regression metrics |
| GET /api/health | Record count and model status |

The public site runs independently of the Python server. It does not load model weights or predict new molecules.

## Run locally

With Node.js 22 and npm, run these commands from the repository root.

```sh
npm install
node scripts/check-data.mjs
npm run build
npx wrangler pages dev dist
```

Open the local URL printed by Wrangler. For frontend-only work, `npm run dev` starts Vite on port 8080. Use Wrangler to include API routes and structure drawings.

For Cloudflare Pages, use branch `main`, build command `npm run build` and output directory `dist`. GitHub Pages alone cannot execute the Pages Functions.
