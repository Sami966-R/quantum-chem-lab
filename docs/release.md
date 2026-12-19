# Release and verification guide

Cloudflare Pages publishes the workspace from main. Build with `npm run build`, serve `dist` and keep `functions/api` at the repository root. The Python service is separate.

## Before merging

- Use Node 22. Run `npm install`, `node scripts/check-data.mjs` and `npm run build`.
- When updating the dataset, refresh both JSON files together. Update the expected record count, page copy and README if the collection changes.
- Confirm every drawing decompresses and confirm the evaluation numbers against the source report.

## Acceptance checks

1. Open /drug directly and through navigation. Wait for animations to settle, scroll down and return. The title, drawing and four stages must stay visible.
2. Open /molecule-testing. Confirm 10gs displays 3.82 and Next displays 1a30 at 6.49. Switch modes and verify the recorded affinity stays fixed.
3. Search for an unknown identifier and select Show all. Check keyboard focus, narrow screens and reduced motion.
4. Verify /benchmark shows 30 epochs and /results shows the recorded comparisons. Check /api/health for the dataset count. A false model flag is expected for the public workspace.
5. Check the site visually. Text present in the DOM can still be hidden behind a canvas.

## Recovery

If a release fails these checks, restore the last verified Cloudflare deployment, revert the affected change in Git and repeat the checks. Keep model checkpoints and service credentials outside the web build.
