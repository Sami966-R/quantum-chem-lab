import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { gunzipSync } from 'node:zlib'

const read = name => JSON.parse(readFileSync(new URL('../src/data/' + name + '.json', import.meta.url), 'utf8'))
const rows = read('records')
const drawings = read('structures')
assert.equal(rows.length, 195)
assert.equal(new Set(rows.map(r => r.id)).size, rows.length)
for (const row of rows) {
  assert.ok(row.id && row.smiles && row.formula && Number(row.mass) > 0, row.id)
  assert.ok(String(row.affinity).trim() && Number.isFinite(Number(row.affinity)), row.id)
  assert.ok(Object.hasOwn(drawings, row.id), row.id)
  assert.match(gunzipSync(Buffer.from(drawings[row.id], 'base64')).toString(), /<svg\b/, row.id)
}
console.log('Verified ' + rows.length + ' records and compressed SVG structures')
