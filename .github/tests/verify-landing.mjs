import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const destination = 'https://mcretro.net/';
assert.equal(readFileSync('CNAME', 'utf8').trim(), 'retrojunkie.net');
assert.ok(existsSync('.nojekyll'));

for (const path of ['index.html', '404.html']) {
  const html = readFileSync(path, 'utf8');
  assert.match(html, /<html lang="en-AU">/);
  assert.match(html, /<meta http-equiv="refresh" content="60;url=https:\/\/mcretro\.net\/">/);
  assert.match(html, /aria-label="Cancel automatic redirect"/);
  const assets = [...html.matchAll(/<(?:img|link)\b[^>]*?\b(?:src|href)="([^"]+)"/g)].map(m => m[1]);
  assert.equal(assets.filter(p => p.endsWith('.jxl')).length, 5);
  for (const asset of assets) {
    assert.ok(!/^[a-z]+:/i.test(asset), `${path}: unexpected external asset ${asset}`);
    assert.ok(existsSync(asset.replace(/^\//, '')), `${path}: missing ${asset}`);
  }
  const links = [...html.matchAll(/<a\b[^>]*?\bhref="([^"]+)"/g)].map(m => m[1]);
  assert.equal(links.length, 2);
  assert.ok(links.every(link => link === destination));
  const script = html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
  assert.ok(script, `${path}: missing redirect script`);
  for (const cancelled of [false, true]) {
    const elements = Object.fromEntries(['status', 'bar', 'cancel', 'progress'].map(id => [id, { hidden: true, style: {} }]));
    let now = 0, tick, cancel, stopped = false, redirected;
    elements.cancel.addEventListener = (name, callback) => {
      assert.equal(name, 'click');
      cancel = callback;
    };
    const location = { hostname: 'retrojunkie.net', pathname: '/', replace: url => { redirected = url; } };
    runInNewContext(script, {
      document: { getElementById: id => elements[id] },
      location, window: { location },
      performance: { now: () => now },
      setInterval: callback => { tick = callback; return 1; },
      clearInterval: () => { stopped = true; },
    });
    assert.equal(elements.cancel.hidden, false);
    assert.equal(elements.progress.hidden, false);
    now = 59000;
    tick();
    assert.equal(redirected, undefined);
    assert.match(elements.status.textContent, /1 seconds/);
    if (cancelled) {
      cancel();
      assert.equal(stopped, true);
      assert.equal(elements.cancel.hidden, true);
      assert.equal(elements.progress.hidden, true);
      assert.match(elements.status.textContent, /cancelled/);
      assert.equal(redirected, undefined);
    } else {
      now = 60000;
      tick();
      assert.equal(stopped, true);
      assert.equal(redirected, destination);
    }
  }
  console.log(`${path}: assets, links, countdown and cancellation verified`);
}
