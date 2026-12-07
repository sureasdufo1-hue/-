import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createMesh } from '../src/modules/hero-network.js';
import { validateEmail, computeSha256Hex } from '../src/modules/contact.js';
import { projects, translate, technologies, certifications } from '../src/content.js';
import { createSignalSystem, pointOnEdge } from '../src/modules/network-signals.js';
import { isBackgroundTap } from '../src/modules/network-input.js';
import { createKernelShell } from '../src/modules/kernel-shell.js';
import { getTechIconSvg } from '../src/modules/tech-icons.js';

test('network geometry stays finite and on the unit sphere', () => {
  for (const depth of [0, 2, 3]) {
    const mesh = createMesh(depth);
    for (const vertex of mesh.vertices) {
      assert.ok(vertex.every(Number.isFinite));
      assert.ok(Math.abs(Math.hypot(...vertex) - 1) < 1e-9);
    }
    assert.equal(
      mesh.vertices.length - mesh.edges.length + mesh.faces.length,
      2,
      'mesh should be a closed sphere',
    );
    for (const face of mesh.faces) {
      assert.equal(new Set(face).size, 3, 'triangle must have three distinct vertices');
      assert.ok(face.every((index) => index >= 0 && index < mesh.vertices.length));
    }
  }
});

test('mesh is deterministic for repeatable visual comparison', () => {
  assert.deepEqual(createMesh(2), createMesh(2));
});

test('email validation rejects incomplete addresses without rejecting plus addressing', () => {
  for (const value of ['', 'name', 'a@', '@example.com', 'a b@example.com', 'a@example'])
    assert.equal(validateEmail(value), false, value);
  for (const value of ['preview@example.com', 'name+studio@example.co.kr', ' name@example.com '])
    assert.equal(validateEmail(value), true, value);
});

test('sha256 payload signer produces deterministic 64-character hex digests', async () => {
  const emptyDigest = await computeSha256Hex('');
  assert.equal(
    emptyDigest,
    'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
  );
  const msgDigest = await computeSha256Hex('architect@security.studio\nZero-Trust Test');
  assert.match(msgDigest, /^[0-9a-f]{64}$/);
  assert.notEqual(msgDigest, emptyDigest);
});

test('localization preserves text and falls back safely', () => {
  assert.equal(translate({ ko: '소개', en: 'About' }, 'en'), 'About');
  assert.equal(translate({ ko: '소개' }, 'en'), '소개');
  assert.equal(translate('Network', 'ko'), 'Network');
  assert.equal(translate(null), '');
});

test('projects have bilingual evidence, blueprints, beacons, and valid technology relationships', () => {
  assert.equal(new Set(projects.map((project) => project.id)).size, projects.length);
  for (const item of projects) {
    assert.ok(item.sources.length);
    assert.ok(item.blueprint && item.blueprint.beacon);
    assert.ok(item.blueprint.beacon.code && item.blueprint.beacon.ip && item.blueprint.beacon.proto);
    assert.ok(item.blueprint.nodes.length >= 3);
    assert.equal(item.blueprint.edges.length, item.blueprint.nodes.length - 1);
    for (const node of item.blueprint.nodes) {
      assert.ok(node.tier && node.label && node.meta);
      assert.ok(node.detail.ko.length > 0 && node.detail.en.length > 0);
    }
    for (const use of item.technologies) {
      assert.ok(technologies.some((tech) => tech.id === use.id));
      assert.ok(item.sources.includes(use.source));
      assert.ok(use.usage.ko && use.usage.en);
    }
    for (const field of ['status', 'objective', 'role', 'implementation', 'result']) {
      assert.ok(item[field].ko.length > 0);
      assert.ok(item[field].en.length > 0);
    }
  }
});

test('signals follow real edges, branch, decay and fully expire', () => {
  const mesh = createMesh(1),
    system = createSignalSystem(mesh, { branchChance: 1, capacity: 24, maxHops: 4 });
  system.emit(0, { count: 3 });
  let decayed = false;
  for (let frame = 0; frame < 1200; frame++) {
    system.step(1 / 60);
    assert.ok(system.signals.length <= 24);
    for (const signal of system.signals) {
      assert.ok(system.adjacency[signal.from].includes(signal.to));
      assert.ok(signal.progress >= 0 && signal.progress < 1);
      assert.ok(signal.hops >= 1 && signal.hops <= 4);
      if (signal.energy < 1) decayed = true;
    }
  }
  assert.ok(system.stats.branched > 0);
  assert.ok(decayed);
  assert.equal(system.signals.length, 0);
  assert.ok(system.flashes.every((x) => x === 0));
});

test('moving endpoints and tails always use the current edge', () => {
  const points = [
      { x: 0, y: 0 },
      { x: 100, y: 50 },
    ],
    signal = { from: 0, to: 1, progress: 0.4 };
  assert.deepEqual(pointOnEdge(points, signal), { x: 40, y: 20 });
  points[0] = { x: 10, y: 30 };
  points[1] = { x: 210, y: 130 };
  assert.deepEqual(pointOnEdge(points, signal), { x: 90, y: 70 });
  assert.deepEqual(pointOnEdge(points, signal, 0.2), { x: 50, y: 50 });
  assert.deepEqual(pointOnEdge(points, signal, -1), points[0]);
});

test('background taps reject scroll gestures, drags, long presses, other pointers and UI', () => {
  const start = { x: 20, y: 40, id: 1, stamp: 100, scroll: 0 };
  const end = { ...start, x: 23, stamp: 240, interactive: false };
  assert.equal(isBackgroundTap(start, end), true);
  for (const change of [
    { scroll: 20 },
    { x: 100 },
    { stamp: 1000 },
    { id: 2 },
    { interactive: true },
  ])
    assert.equal(isBackgroundTap(start, { ...end, ...change }), false);
  assert.equal(isBackgroundTap(null, end), false);
});

test('ten minute saturated simulation stays bounded and seeded replay matches', () => {
  const mesh = createMesh(2),
    a = createSignalSystem(mesh, { seed: 27, capacity: 48 }),
    b = createSignalSystem(mesh, { seed: 27, capacity: 48 });
  for (let frame = 0; frame < 36000; frame++) {
    if (frame % 6 === 0) {
      const origin = frame % mesh.vertices.length;
      a.emit(origin);
      b.emit(origin);
    }
    a.step(1 / 60);
    b.step(1 / 60);
    assert.ok(a.signals.length <= 48);
  }
  assert.deepEqual(a.signals, b.signals);
  assert.deepEqual(a.stats, b.stats);
  assert.equal(a.flashes.length, mesh.vertices.length);
  assert.equal(a.stats.peak, 48);
  for (let frame = 0; frame < 600; frame++) a.step(1 / 60);
  assert.equal(a.signals.length, 0);
});

test('kernel shell executes Linux commands, VFS navigation, UI triggers, and autocomplete', () => {
  const events = [];
  let mode = 'cloud';
  const shell = createKernelShell({
    projects,
    technologies,
    copy: { profile: { ko: '네트워크 보안', en: 'Network security' } },
    t: (v) => translate(v, 'en'),
    actions: {
      getState: () => ({ opsMode: mode, xraySplit: 50, defenseCount: 1, stats: { active: 4, capacity: 72 } }),
      setOpsMode: (next) => {
        mode = next;
        events.push(`mode:${next}`);
      },
      mitigate: () => events.push('mitigate'),
      emitProject: (id) => events.push(`emit:${id}`),
      openProject: (id) => events.push(`open:${id}`),
      triggerGlitch: () => events.push('glitch'),
      setTcpdump: (active) => events.push(`tcpdump:${active}`),
    },
  });

  const uname = shell.execute('uname -a');
  assert.match(uname.lines[0].text, /blue-house-kernel 6\.8\.0-sec-hardened/);

  const ls = shell.execute('ls projects');
  assert.match(ls.lines[0].text, /aegis\.conf/);

  const cd = shell.execute('cd projects');
  assert.equal(cd.prompt, 'architect@blue-house-kernel:~/projects$');

  const cat = shell.execute('cat aegis.conf');
  assert.ok(cat.lines.some((l) => l.text.includes('Aegis')));
  assert.ok(events.includes('emit:aegis'));
  assert.ok(events.includes('open:aegis'));

  const sys = shell.execute('systemctl start soc-ops');
  assert.equal(mode, 'soc');
  assert.ok(sys.lines.some((l) => l.text.includes('soc-ops.service')));

  const dumpOn = shell.execute('tcpdump -i eth0');
  assert.equal(shell.isTcpdumpActive(), true);
  assert.ok(dumpOn.lines[0].text.includes('listening on eth0'));
  shell.execute('tcpdump stop');
  assert.equal(shell.isTcpdumpActive(), false);

  const denied = shell.execute('sudo rm -rf /');
  assert.ok(denied.lines[0].text.includes('Zero-Trust Kernel Protection'));
  assert.ok(events.includes('glitch'));
  assert.ok(events.includes('mitigate'));

  const acCmd = shell.autocomplete('neof');
  assert.equal(acCmd.completed, 'neofetch ');
  const acFile = shell.autocomplete('cat aeg');
  assert.equal(acFile.completed, 'cat aegis.conf');
});

test('certifications and representative tech SVG icons are complete', () => {
  assert.equal(certifications.length, 9);
  assert.equal(fs.existsSync(path.join(process.cwd(), 'public', 'docs', 'certs')), false);
  for (const cert of certifications) {
    assert.ok(cert.id && cert.code && cert.domain);
    assert.ok(cert.name.ko && cert.name.en);
    assert.ok(cert.category.ko && cert.category.en);
    assert.equal(cert.pdf, undefined);
  }
  for (const tech of technologies) {
    const svg = getTechIconSvg(tech.id);
    assert.match(svg, /^<svg\b/);
    assert.ok(svg.includes('</svg>'));
  }
});
