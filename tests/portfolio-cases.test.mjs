import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';

const html = name => readFileSync(new URL('../' + name, import.meta.url), 'utf8');
const order = ['awqm', 'hpe', 'policy', 'switch', 'client', 'cluster'];
test('resume, featured portfolio and project cases use one review order', () => {
  for (const name of ['index.html', 'portfolio.html']) {
    const ids = [...html(name).matchAll(/href="\.\/cases\.html#([a-z]+)"/g)].map(m => m[1]);
    assert.deepEqual(ids, order, name);
  }
  assert.deepEqual([...html('cases.html').matchAll(/<article id="([a-z]+)">/g)].map(m => m[1]), order);
});
test('every case has two outcomes, a pinned test and a local screenshot', () => {
  const rows = html('cases.html').match(/<article [^]*?<\/article>/g);
  assert.equal(rows.length, 6);
  for (const [i, row] of rows.entries()) {
    assert.equal(row.match(/class="result"/g)?.length, 2);
    assert.match(row, /github\.com\/sebia1993\/[^/]+\/blob\/[a-f0-9]{40}\/[^"]+">검증 코드/);
    const image = 'assets/cases/' + order[i] + '.png';
    assert.ok(row.includes('src="./' + image + '"'));
    assert.equal(readFileSync(new URL('../' + image, import.meta.url)).subarray(1, 4).toString(), 'PNG');
  }
});
