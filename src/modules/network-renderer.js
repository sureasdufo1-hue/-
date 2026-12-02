import { createMesh } from './hero-network.js';
import { createSignalSystem, pointOnEdge } from './network-signals.js';
import { interactiveSelector as interactive, isBackgroundTap } from './network-input.js';

const DEFAULT_BEACONS = [
  { id: 'aegis', code: 'AEGIS-IDS', ip: '10.10.1.12:8443', proto: 'SURICATA/EVE' },
  { id: 'mediq', code: 'MEDIQ-GW', ip: '10.20.4.08:443', proto: 'DICOM-DPoP' },
  { id: 'infrastructure', code: 'DMZ-FW01', ip: '10.10.70.214:443', proto: 'TRUSGUARD+WAF' },
  { id: 'privacy', code: 'PRIV-MASK', ip: '10.30.8.21:9000', proto: 'PII-PIPELINE' },
  { id: 'studio', code: 'EDGE-STUDIO', ip: '127.0.0.1:5173', proto: 'TLS-1.3-GCM' },
];

export function mountNetwork(canvas, options = {}) {
  const ctx = canvas.getContext('2d');
  const host = canvas.closest('.hero-sticky');
  const mesh = createMesh(3);
  const beacons = options.beacons || DEFAULT_BEACONS;
  const onPacket = typeof options.onPacket === 'function' ? options.onPacket : null;
  const onBeaconClick = typeof options.onBeaconClick === 'function' ? options.onBeaconClick : null;
  const onAnomalyNeutralized =
    typeof options.onAnomalyNeutralized === 'function' ? options.onAnomalyNeutralized : null;
  const getSplitRatio = typeof options.getSplitRatio === 'function' ? options.getSplitRatio : null;
  const params = new URLSearchParams(location.search);
  const frozen = params.has('still');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const reduceMotion = () =>
    reduced.matches &&
    !(import.meta.env.DEV && params.get('motion') === 'preview' && params.has('debug'));
  const isSocMode = () => document.documentElement.dataset.opsMode === 'soc';
  const system = createSignalSystem(mesh, {
    seed: Number(params.get('seed') || 7319),
    capacity: matchMedia('(max-width: 600px)').matches ? 48 : 72,
  });

  const beaconMap = new Map();

  let width = 0,
    height = 0,
    frame = 0,
    last = 0,
    time = 0,
    due = 0.2,
    visible = true;
  let points = [],
    pointer = null,
    down = null,
    bursts = 0,
    shieldPulse = 0,
    anomalyNode = -1,
    anomalyTimer = 0.25,
    neutralizedCount = 0,
    interceptBurst = null,
    initialized = false;

  // Visible front-face 2D viewport bounds (keeps all 14 project & cert nodes on the visible plane)
  const isVisibleFrontVertex = (i) => {
    const p = points[i];
    if (!p) return false;
    const rightMargin = width > 520 ? 128 : 48;
    return (
      p.z > 0.16 &&
      p.x >= 48 &&
      p.x <= width - rightMargin &&
      p.y >= Math.max(88, height * 0.24) &&
      p.y <= height - 134
    );
  };

  const pickNextVertex = (current, prev, seedStep) => {
    const neighbors = system.adjacency[current] || [];
    const visibleNeighbors = neighbors.filter((n) => isVisibleFrontVertex(n));
    if (!visibleNeighbors.length) return current;
    const forward = visibleNeighbors.filter((n) => n !== prev);
    const candidates = forward.length ? forward : visibleNeighbors;
    return candidates[seedStep % candidates.length];
  };

  const floatingBeacons = beacons.map((beacon, idx) => ({
    beacon,
    anchorIndex: -1,
    from: -1,
    to: -1,
    prev: -1,
    progress: 0,
    stepCount: idx * 7 + 3,
    // Constant, calm 2D screen-space travel speed (pixels per second)
    pxPerSec: 9 + (idx % 5) * 1.1,
    x: 0,
    y: 0,
    z: 1,
    flash: 0,
  }));

  // Distribute all project & certification nodes evenly across the visible 2D face only
  const placeBeaconsOnVisibleFace = ({ force = false } = {}) => {
    if (!width || !height || !points.length) return;
    const candidates = [];
    for (let i = 0; i < points.length; i++) {
      if (isVisibleFrontVertex(i)) candidates.push(i);
    }
    if (!candidates.length) return;

    const needsInit =
      force ||
      floatingBeacons.some(
        (fb) => fb.from < 0 || !isVisibleFrontVertex(fb.from) || !isVisibleFrontVertex(fb.to),
      );
    if (!needsInit) return;

    // 2D Farthest-Point Sampling across the visible front face so all 14 nodes spread cleanly
    const chosen = [candidates[0]];
    while (chosen.length < floatingBeacons.length && chosen.length < candidates.length) {
      let bestIdx = candidates[0];
      let bestMinDist = -1;
      for (const cand of candidates) {
        if (chosen.includes(cand)) continue;
        let minDist = Infinity;
        for (const picked of chosen) {
          const d = Math.hypot(points[cand].x - points[picked].x, points[cand].y - points[picked].y);
          if (d < minDist) minDist = d;
        }
        if (minDist > bestMinDist) {
          bestMinDist = minDist;
          bestIdx = cand;
        }
      }
      chosen.push(bestIdx);
    }

    beaconMap.clear();
    floatingBeacons.forEach((fb, idx) => {
      const startVertex = chosen[idx % chosen.length];
      beaconMap.set(startVertex, fb.beacon);
      fb.anchorIndex = startVertex;
      fb.from = startVertex;
      fb.prev = -1;
      fb.to = pickNextVertex(startVertex, -1, fb.stepCount++);
      fb.progress = 0;
      fb.x = points[startVertex].x;
      fb.y = points[startVertex].y;
      fb.z = points[startVertex].z;
    });
  };

  const quiet = (p) =>
    0.2 +
    0.8 *
      Math.min(
        1,
        Math.hypot((p.x - width * 0.5) / (width * 0.34), (p.y - height * 0.45) / (height * 0.22)),
      );
  const near = (p) =>
    pointer ? Math.max(0, 1 - Math.hypot(p.x - pointer.x, p.y - pointer.y) / 150) : 0;
  const accept = (i) =>
    points[i] &&
    points[i].z > 0.08 &&
    points[i].x > -100 &&
    points[i].x < width + 100 &&
    points[i].y > height * 0.26 &&
    points[i].y < height * 0.97;

  // Keep the 3D dome geometry and base nodes completely stationary
  const project = () => {
    const mobile = width < 600,
      angle = 0.36,
      tilt = 0.19;
    const cosA = Math.cos(angle),
      sinA = Math.sin(angle),
      cosT = Math.cos(tilt),
      sinT = Math.sin(tilt);
    const rx = Math.max(width * 0.65, mobile ? 570 : 650),
      ry = height * (mobile ? 0.88 : 0.84);
    points = mesh.vertices.map(([vx, vy, vz]) => {
      const x = vx * cosA - vz * sinA;
      let z = vx * sinA + vz * cosA;
      const y = vy * cosT - z * sinT;
      z = vy * sinT + z * cosT;
      return {
        x: width * 0.47 + x * rx,
        y: height * (mobile ? 1.43 : 1.19) + y * ry,
        z,
        alpha: Math.max(0, Math.min(1, (z + 0.15) / 1.15)),
      };
    });
  };

  // Move project & certification beacons at constant 2D pixel speed strictly along visible edges
  const updateFloatingBeacons = (dt = 0) => {
    for (const fb of floatingBeacons) {
      if (fb.from < 0 || !points[fb.from]) continue;
      if (fb.to < 0 || fb.to === fb.from || !points[fb.to]) {
        fb.to = pickNextVertex(fb.from, fb.prev, fb.stepCount++);
      }
      const a = points[fb.from];
      const b = points[fb.to] || a;
      const hovered = pointer && Math.hypot(pointer.x - fb.x, pointer.y - fb.y) < 46;

      if (!frozen && !hovered && dt > 0) {
        const edgeLen = Math.max(36, Math.hypot(b.x - a.x, b.y - a.y));
        fb.progress += (dt * fb.pxPerSec) / edgeLen;
        if (fb.progress >= 1) {
          fb.prev = fb.from;
          fb.from = fb.to;
          fb.to = pickNextVertex(fb.from, fb.prev, fb.stepCount++);
          fb.progress = fb.progress - 1;
        }
      }
      if (fb.flash > 0) fb.flash = Math.max(0, fb.flash - dt * 1.4);

      const curA = points[fb.from] || a;
      const curB = points[fb.to] || curA;
      fb.x = curA.x + (curB.x - curA.x) * fb.progress;
      fb.y = curA.y + (curB.y - curA.y) * fb.progress;
      fb.z = curA.z + (curB.z - curA.z) * fb.progress;
    }
  };

  const findNearestDomeVertices = (x, y, count = 1) => {
    const best = [];
    for (let i = 0; i < points.length; i++) {
      const p = points[i];
      if (p.z <= 0.08 || p.y < 0 || p.y > height + 10) continue;
      const d = Math.hypot(p.x - x, p.y - y);
      if (best.length < count || d < best[best.length - 1].d) {
        best.push({ i, p, d });
        best.sort((a, b) => a.d - b.d);
        if (best.length > count) best.pop();
      }
    }
    return best;
  };
  const origin = () => {
    const candidates = points.map((p, i) => i).filter((i) => accept(i) && quiet(points[i]) > 0.7);
    if (candidates.length) {
      const chosen = candidates[Math.floor(system.random() * candidates.length)];
      system.emit(chosen, { accept });
    }
  };
  const spawnAnomaly = () => {
    if (reduceMotion() || frozen) return;
    const minX = getSplitRatio ? width * Math.min(0.75, getSplitRatio()) + 24 : 0;
    let candidates = points
      .map((p, i) => i)
      .filter(
        (i) =>
          accept(i) &&
          !beaconMap.has(i) &&
          quiet(points[i]) > 0.5 &&
          points[i].x > minX &&
          points[i].y > height * 0.42 &&
          points[i].y < height * 0.86,
      );
    if (!candidates.length) {
      candidates = points
        .map((p, i) => i)
        .filter((i) => accept(i) && !beaconMap.has(i) && points[i].y > height * 0.42 && points[i].y < height * 0.86);
    }
    if (candidates.length) {
      anomalyNode = candidates[Math.floor(system.random() * candidates.length)];
    }
  };
  const neutralizeAnomaly = (via = 'CLICK') => {
    if (anomalyNode < 0 || !points[anomalyNode]) return false;
    const p = points[anomalyNode];
    const idx = anomalyNode;
    interceptBurst = { x: p.x, y: p.y, life: 1 };
    system.emit(idx, { count: 3, strength: 1, teal: true, accept });
    anomalyNode = -1;
    anomalyTimer = 5.5 + system.random() * 3.5;
    neutralizedCount++;
    bursts++;
    if (onAnomalyNeutralized) onAnomalyNeutralized(neutralizedCount, via);
    if (onPacket) {
      onPacket({
        type: 'THREAT_BLOCKED',
        node: idx,
        code: `ANOMALY#${String(idx).padStart(3, '0')}`,
        ip: `198.51.100.${(idx * 13) % 254} -> DROPPED`,
        proto: via === 'MITIGATE' ? 'ACL-WAVE' : 'IDS-INTERCEPT',
        branches: 3,
        rtt: '0.14',
      });
    }
    return true;
  };
  const line = (a, b) => {
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  };
  const circle = (p, r) => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
    ctx.fill();
  };
  const strokeCircle = (p, r) => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
    ctx.stroke();
  };
  const debug = () => {
    if (!params.has('debug')) return;
    Object.assign(canvas.dataset, {
      signals: String(system.signals.length),
      capacity: String(system.capacity),
      peak: String(system.stats.peak),
      arrivals: String(system.stats.arrived),
      branches: String(system.stats.branched),
      bursts: String(bursts),
      time: time.toFixed(3),
      running: String(Boolean(frame)),
      reduced: String(reduceMotion()),
      frozen: String(frozen),
    });
  };
  const draw = () => {
    if (!ctx) {
      const paths = mesh.edges
        .filter(([a, b]) => points[a].z > -0.1 && points[b].z > -0.1)
        .map(([a, b]) => `M${points[a].x},${points[a].y}L${points[b].x},${points[b].y}`)
        .join('');
      const ns = 'http://www.w3.org/2000/svg',
        svg = document.createElementNS(ns, 'svg'),
        path = document.createElementNS(ns, 'path');
      svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
      svg.setAttribute('aria-hidden', 'true');
      svg.classList.add('network-fallback');
      path.setAttribute('d', paths);
      path.setAttribute('fill', 'none');
      path.setAttribute('stroke', '#aaa697');
      path.setAttribute('stroke-width', '1');
      svg.append(path);
      canvas.parentElement.querySelector('.network-fallback')?.remove();
      canvas.after(svg);
      return;
    }
    const defaultSoc = isSocMode();
    ctx.clearRect(0, 0, width, height);

    // Track hovered floating beacon first, then fixed dome nodes
    let hoveredNode = null,
      hoveredIndex = -1,
      hoveredBeacon = null,
      minHoverDist = 52;
    if (pointer) {
      for (const fb of floatingBeacons) {
        if (fb.z <= 0.12) continue;
        const d = Math.hypot(fb.x - pointer.x, fb.y - pointer.y);
        if (d < 36 && d < minHoverDist) {
          minHoverDist = d;
          hoveredNode = fb;
          hoveredBeacon = fb.beacon;
          hoveredIndex = fb.anchorIndex;
        }
      }
      if (!hoveredBeacon) {
        points.forEach((p, i) => {
          if (p.z <= 0.1 || p.y < 0 || p.y > height + 10) return;
          const d = Math.hypot(p.x - pointer.x, p.y - pointer.y);
          if (d < minHoverDist) {
            minHoverDist = d;
            hoveredNode = p;
            hoveredIndex = i;
          }
        });
      }
    }

    const renderDomePass = (soc) => {
    // Draw fixed dome edges
    for (const [a, b] of mesh.edges) {
      const u = points[a],
        v = points[b];
      if (u.z < -0.08 || v.z < -0.08) continue;
      const alpha = (u.alpha + v.alpha) / 2,
        focus = Math.max(near(u), near(v));
      const edgeRgb = soc ? '0, 212, 255' : '113, 108, 88';
      const baseAlpha = soc ? 0.14 + alpha * 0.34 + focus * 0.32 : 0.1 + alpha * 0.28 + focus * 0.2;
      ctx.strokeStyle = `rgba(${edgeRgb},${baseAlpha * Math.min(quiet(u), quiet(v))})`;
      ctx.lineWidth = 0.45 + alpha * 0.9 + focus * 0.35;
      line(u, v);
    }

    // Draw fixed dome base vertices
    points.forEach((p, i) => {
      if (p.z < 0 || p.y < 0 || p.y > height + 10) return;
      const flash = reduceMotion() ? 0 : system.flashes[i],
        focus = near(p),
        strength = quiet(p);
      const nodeRgb = soc ? '130, 232, 255' : '85, 80, 59';
      ctx.fillStyle = `rgba(${nodeRgb},${(0.14 + p.alpha * 0.48 + focus * 0.25) * strength})`;
      circle(p, 1 + p.alpha * 1.6 + focus * 0.8);

      if (flash > 0.01) {
        const flashOuterRgb = soc ? '56, 189, 248' : '166, 146, 103';
        const flashCoreRgb = soc ? '224, 252, 255' : '255, 252, 238';
        ctx.fillStyle = `rgba(${flashOuterRgb},${flash * (soc ? 0.26 : 0.17) * strength})`;
        circle(p, 3 + flash * (soc ? 7 : 6));
        ctx.fillStyle = `rgba(${flashCoreRgb},${flash * 0.92 * strength})`;
        circle(p, 1.8 + flash);
      }
    });

    // Draw independently slow-floating project & certification beacons with subtle dome tethers
    for (const fb of floatingBeacons) {
      if (fb.z <= 0.12) continue;
      const beacon = fb.beacon;
      const p = fb;
      const focus = near(p);
      const strength = quiet(p);
      const flash = fb.flash;
      const beaconAlpha = Math.min(1, (fb.z - 0.12) * 2.1) * Math.max(0.62, strength);
      const isCertBeacon = beacon.kind === 'cert';
      const isAlertBeacon =
        soc &&
        !isCertBeacon &&
        (beacon.id === 'aegis' || beacon.id === 'infrastructure' || beacon.id === 'privacy');
      const displayLabel = beacon.label || beacon.code;

      // Subtle highlight along the active dome edge segment the node is traveling on
      const fromPt = points[fb.from];
      if (fromPt && fromPt.z > 0.05) {
        const trailRgb = isCertBeacon
          ? soc
            ? '251, 191, 36'
            : '176, 118, 34'
          : soc
            ? '56, 189, 248'
            : '61, 126, 138';
        const grad = ctx.createLinearGradient(fromPt.x, fromPt.y, p.x, p.y);
        grad.addColorStop(0, `rgba(${trailRgb}, 0)`);
        grad.addColorStop(1, `rgba(${trailRgb}, ${(0.45 + focus * 0.35) * beaconAlpha})`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.45;
        line(fromPt, p);
      }

      const coreRgb = isAlertBeacon
        ? '244, 63, 94'
        : isCertBeacon
          ? soc
            ? '251, 191, 36'
            : '176, 118, 34'
          : soc
            ? '56, 189, 248'
            : '61, 126, 138';
      ctx.fillStyle = `rgba(${coreRgb},${Math.min(1, (0.72 + focus * 0.28) * beaconAlpha)})`;
      circle(p, (isAlertBeacon ? 3.2 : 2.6) + focus * 1.1);

      if (isAlertBeacon && !reduceMotion()) {
        const cycle = (time * 0.55 + fb.anchorIndex * 0.31) % 1;
        const ignite = cycle < 0.18 ? cycle / 0.18 : 1 - (cycle - 0.18) / 0.82;
        const easeOut = 1 - Math.pow(1 - cycle, 2.6);
        const bloomR = 10 + easeOut * 42;
        const haloAlpha = Math.max(0, ignite) * beaconAlpha;

        const lamp = ctx.createRadialGradient(p.x, p.y, 1, p.x, p.y, bloomR);
        lamp.addColorStop(0, `rgba(255, 65, 95, ${0.55 * haloAlpha})`);
        lamp.addColorStop(0.4, `rgba(244, 63, 94, ${0.22 * haloAlpha})`);
        lamp.addColorStop(1, 'rgba(244, 63, 94, 0)');
        ctx.fillStyle = lamp;
        circle(p, bloomR);

        ctx.strokeStyle = `rgba(255, 70, 102, ${0.78 * haloAlpha})`;
        ctx.lineWidth = 1.6 - easeOut * 0.8;
        strokeCircle(p, 7 + easeOut * 28);

        if (width > 420) {
          const alertTag = `▲ ${displayLabel}`;
          ctx.font = '600 10.5px "Inter Variable", "Pretendard Variable", sans-serif';
          const tw = ctx.measureText(alertTag).width;
          ctx.fillStyle = `rgba(38, 8, 16, ${0.86 * beaconAlpha})`;
          ctx.strokeStyle = `rgba(244, 63, 94, ${(0.45 + ignite * 0.45) * beaconAlpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.roundRect(p.x + 13, p.y - 10, tw + 12, 19, 3);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = `rgba(255, 205, 214, ${0.96 * beaconAlpha})`;
          ctx.fillText(alertTag, p.x + 19, p.y + 3);
        }
      } else if (isCertBeacon) {
        const r = 6.4 + focus * 2.4 + flash * 3;
        const certRgb = soc ? '251, 191, 36' : '176, 118, 34';
        ctx.strokeStyle = `rgba(${certRgb},${(0.48 + focus * 0.45 + flash * 0.3) * beaconAlpha})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y - r);
        ctx.lineTo(p.x + r, p.y);
        ctx.lineTo(p.x, p.y + r);
        ctx.lineTo(p.x - r, p.y);
        ctx.closePath();
        ctx.stroke();

        if (width > 520) {
          ctx.font = '500 10px "Inter Variable", "Pretendard Variable", sans-serif';
          ctx.fillStyle = soc
            ? `rgba(253, 230, 138, ${0.86 * beaconAlpha})`
            : `rgba(116, 76, 20, ${0.85 * beaconAlpha})`;
          ctx.fillText(displayLabel, p.x + 11, p.y + 3.5);
        }
      } else {
        const ringRgb = soc ? '56, 189, 248' : '61, 126, 138';
        ctx.strokeStyle = `rgba(${ringRgb},${(0.45 + focus * 0.45 + flash * 0.3) * beaconAlpha})`;
        ctx.lineWidth = 1.2;
        strokeCircle(p, 7 + focus * 2.5 + flash * 3.2);

        if (width > 520) {
          ctx.font = '600 10.5px "Inter Variable", "Pretendard Variable", sans-serif';
          ctx.fillStyle = soc
            ? `rgba(186, 230, 253, ${0.9 * beaconAlpha})`
            : `rgba(28, 43, 54, ${0.86 * beaconAlpha})`;
          ctx.fillText(displayLabel, p.x + 11, p.y + 3.5);
        }
      }
    }

    // Draw active signals
    if (!reduceMotion()) {
      for (const signal of system.signals) {
        if (points[signal.from].z < 0 || points[signal.to].z < 0) continue;
        const head = pointOnEdge(points, signal),
          tail = pointOnEdge(points, signal, signal.progress - 0.22);
        const alpha = signal.energy * quiet(head);
        const isAnomaly = soc && (signal.from + signal.to) % 3 === 0;
        const rgb = isAnomaly
          ? '244, 63, 94'
          : soc
            ? signal.teal
              ? '56, 189, 248'
              : '245, 158, 11'
            : signal.teal
              ? '80, 151, 143'
              : '158, 135, 87';
        if (Math.hypot(head.x - tail.x, head.y - tail.y) > 0.01) {
          const trail = ctx.createLinearGradient(tail.x, tail.y, head.x, head.y);
          trail.addColorStop(0, `rgba(${rgb},0)`);
          trail.addColorStop(1, `rgba(${rgb},${alpha * 0.88})`);
          ctx.strokeStyle = trail;
          ctx.lineWidth = isAnomaly ? 2.4 : 2;
          line(tail, head);
        }
        ctx.fillStyle = `rgba(${rgb},${alpha * 0.24})`;
        circle(head, isAnomaly ? 6 : 5);
        ctx.fillStyle = `rgba(${rgb},${alpha})`;
        circle(head, 2.4);
        ctx.fillStyle = `rgba(255,255,242,${alpha})`;
        circle(head, 1.25);
      }
    }

    // Draw active anomaly target ONLY under SOC lens (red lamp ignition & expanding bloom)
    if (soc && anomalyNode >= 0 && points[anomalyNode] && points[anomalyNode].z > 0.08 && !reduceMotion()) {
      const ap = points[anomalyNode];
      const cycle = (time * 0.85) % 1;
      const ignite = cycle < 0.16 ? cycle / 0.16 : 1 - (cycle - 0.16) / 0.84;
      const easeOut = 1 - Math.pow(1 - cycle, 2.5);
      const bloomR = 14 + easeOut * 68;

      const glow = ctx.createRadialGradient(ap.x, ap.y, 1, ap.x, ap.y, bloomR);
      glow.addColorStop(0, `rgba(255, 48, 86, ${0.82 * ignite})`);
      glow.addColorStop(0.4, `rgba(244, 63, 94, ${0.38 * ignite})`);
      glow.addColorStop(1, 'rgba(244, 63, 94, 0)');
      ctx.fillStyle = glow;
      circle(ap, bloomR);

      ctx.strokeStyle = `rgba(255, 70, 102, ${0.95 * ignite})`;
      ctx.lineWidth = 2.4 - easeOut * 1.4;
      strokeCircle(ap, 9 + easeOut * 44);

      const cycle2 = (cycle + 0.5) % 1;
      const ignite2 = cycle2 < 0.16 ? cycle2 / 0.16 : 1 - (cycle2 - 0.16) / 0.84;
      const easeOut2 = 1 - Math.pow(1 - cycle2, 2.5);
      ctx.strokeStyle = `rgba(244, 63, 94, ${0.6 * ignite2})`;
      ctx.lineWidth = 1.4;
      strokeCircle(ap, 9 + easeOut2 * 44);

      ctx.strokeStyle = `rgba(255, 110, 135, ${0.65 + ignite * 0.35})`;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(ap.x - 16, ap.y);
      ctx.lineTo(ap.x - 7, ap.y);
      ctx.moveTo(ap.x + 7, ap.y);
      ctx.lineTo(ap.x + 16, ap.y);
      ctx.moveTo(ap.x, ap.y - 16);
      ctx.lineTo(ap.x, ap.y - 7);
      ctx.moveTo(ap.x, ap.y + 7);
      ctx.lineTo(ap.x, ap.y + 16);
      ctx.stroke();

      ctx.fillStyle = `rgba(255, 228, 234, ${0.5 + ignite * 0.5})`;
      circle(ap, 3.6 + ignite * 2.2);
      if (width > 480) {
        ctx.font = '700 10px "Geist Mono Variable", monospace';
        ctx.fillStyle = `rgba(255, 175, 190, ${0.75 + ignite * 0.25})`;
        ctx.fillText('! IDS ALERT [CLICK]', ap.x + 16, ap.y - 9);
      }
    }

    // Draw intercept shockwave burst
    if (interceptBurst && interceptBurst.life > 0.01 && !reduceMotion()) {
      const rgb = soc ? '184, 255, 59' : '15, 118, 110';
      ctx.strokeStyle = `rgba(${rgb}, ${interceptBurst.life * 0.9})`;
      ctx.lineWidth = 2.4;
      strokeCircle(interceptBurst, (1 - interceptBurst.life) * 58 + 8);
    }

    // Draw defensive mitigate wave if active
    if (shieldPulse > 0.01 && !reduceMotion()) {
      ctx.strokeStyle = soc
        ? `rgba(0, 229, 255, ${shieldPulse * 0.45})`
        : `rgba(67, 139, 145, ${shieldPulse * 0.35})`;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(width * 0.47, height * 0.68, (1 - shieldPulse) * Math.max(width, height) * 0.55, 0, Math.PI * 2);
      ctx.stroke();
    }
    };

    const splitRatio = getSplitRatio ? getSplitRatio() : null;
    if (splitRatio !== null && splitRatio > 0.005 && splitRatio < 0.995) {
      const splitX = width * splitRatio;
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, splitX, height);
      ctx.clip();
      renderDomePass(false);
      ctx.restore();
      ctx.save();
      ctx.beginPath();
      ctx.rect(splitX, 0, width - splitX, height);
      ctx.clip();
      renderDomePass(true);
      ctx.restore();
    } else {
      renderDomePass(splitRatio !== null ? splitRatio <= 0.005 : defaultSoc);
    }

    const soc =
      hoveredNode && splitRatio !== null
        ? hoveredNode.x >= width * splitRatio
        : defaultSoc;

    // Draw Hover Telemetry HUD Pill
    const hoveringAnomaly =
      pointer &&
      anomalyNode >= 0 &&
      points[anomalyNode] &&
      Math.hypot(pointer.x - points[anomalyNode].x, pointer.y - points[anomalyNode].y) < 34;
    if (host) host.style.cursor = hoveringAnomaly || Boolean(hoveredBeacon) ? 'pointer' : '';
    if (hoveredNode && hoveredIndex >= 0) {
      const beacon = hoveredBeacon;
      const label = beacon
        ? beacon.kind === 'cert'
          ? `[CERT] ${beacon.label || beacon.code} · ${beacon.meta || beacon.proto} · CLICK ↗`
          : `[PROJECT] ${beacon.label || beacon.code} · ${beacon.proto} · CLICK ↗`
        : `[NODE #${String(hoveredIndex).padStart(3, '0')}] 10.24.${hoveredIndex % 16}.${(hoveredIndex * 7) % 254}:443 · TLS 1.3 · ${(0.3 + (hoveredIndex % 9) * 0.1).toFixed(1)}ms`;
      ctx.font = '500 11px "Inter Variable", "Pretendard Variable", "Geist Mono Variable", sans-serif';
      const textWidth = ctx.measureText(label).width;
      const boxW = textWidth + 18;
      const boxH = 24;
      const bx = Math.max(12, Math.min(width - boxW - 12, hoveredNode.x - boxW / 2));
      const by = Math.max(68, hoveredNode.y - 34);

      ctx.fillStyle = soc ? 'rgba(8, 17, 28, 0.92)' : 'rgba(255, 255, 255, 0.94)';
      ctx.strokeStyle = beacon
        ? beacon.kind === 'cert'
          ? soc
            ? 'rgba(251, 191, 36, 0.85)'
            : 'rgba(176, 118, 34, 0.72)'
          : soc
            ? 'rgba(56, 189, 248, 0.85)'
            : 'rgba(61, 126, 138, 0.75)'
        : soc
          ? 'rgba(56, 189, 248, 0.42)'
          : 'rgba(61, 126, 138, 0.36)';
      ctx.lineWidth = beacon ? 1.3 : 1;
      ctx.beginPath();
      ctx.roundRect(bx, by, boxW, boxH, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = soc ? '#e6f4fc' : '#1c2b36';
      ctx.fillText(label, bx + 9, by + 15.5);
    }

    debug();
  };
  const tick = (now) => {
    frame = 0;
    if (!visible || document.hidden || frozen || !ctx) {
      debug();
      return;
    }
    const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
    last = now;
    time += dt;
    if (shieldPulse > 0) shieldPulse = Math.max(0, shieldPulse - dt * 0.9);
    if (interceptBurst) {
      interceptBurst.life = Math.max(0, interceptBurst.life - dt * 2.2);
      if (interceptBurst.life <= 0) interceptBurst = null;
    }
    updateFloatingBeacons(dt);
    // Only step user-triggered signals (no automatic background signals or anomalies)
    if (system.signals.length || system.flashes.some((f) => f > 0)) {
      system.step(dt, accept);
    }
    frame = requestAnimationFrame(tick);
    draw();
  };
  const sync = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    last = 0;
    pointer = null;
    down = null;
    project();
    updateFloatingBeacons(0);
    if (ctx && visible && !document.hidden && !frozen)
      frame = requestAnimationFrame(tick);
    draw();
  };
  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    const ratio = Math.min(devicePixelRatio || 1, 1.75);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx?.setTransform(ratio, 0, 0, ratio, 0, 0);
    project();
    placeBeaconsOnVisibleFace();
    updateFloatingBeacons(0);
    if (!initialized && width && height) {
      initialized = true;
    }
    sync();
  };
  const coordinates = (event) => {
    const rect = canvas.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  };
  const move = (event) => {
    if (event.pointerType !== 'touch' && !frozen)
      pointer = event.target.closest(interactive) ? null : coordinates(event);
  };
  const leave = () => {
    pointer = null;
  };
  const start = (event) => {
    if (event.isPrimary && event.button === 0 && !event.target.closest(interactive))
      down = {
        ...coordinates(event),
        id: event.pointerId,
        stamp: event.timeStamp,
        scroll: scrollY,
      };
  };
  const end = (event) => {
    const prior = down;
    down = null;
    if (
      !prior ||
      prior.id !== event.pointerId ||
      frozen ||
      !ctx ||
      event.target.closest(interactive)
    )
      return;
    const p = coordinates(event);
    if (
      !isBackgroundTap(prior, {
        ...p,
        id: event.pointerId,
        scroll: scrollY,
        stamp: event.timeStamp,
        interactive: Boolean(event.target.closest(interactive)),
      })
    )
      return;
    if (
      anomalyNode >= 0 &&
      points[anomalyNode] &&
      (getSplitRatio ? points[anomalyNode].x >= width * getSplitRatio() : isSocMode()) &&
      Math.hypot(p.x - points[anomalyNode].x, p.y - points[anomalyNode].y) < 42
    ) {
      neutralizeAnomaly('CLICK');
      debug();
      return;
    }
    // Check floating project & certification beacons first
    let clickedFloating = null,
      bestBeaconDist = 38;
    for (const fb of floatingBeacons) {
      if (fb.z <= 0.12) continue;
      const d = Math.hypot(p.x - fb.x, p.y - fb.y);
      if (d < bestBeaconDist) {
        bestBeaconDist = d;
        clickedFloating = fb;
      }
    }
    if (clickedFloating) {
      clickedFloating.flash = 1;
      const anchor = findNearestDomeVertices(clickedFloating.x, clickedFloating.y, 1)[0];
      const emitIdx = anchor ? anchor.i : clickedFloating.anchorIndex;
      const spawned = system.emit(emitIdx, { count: 3, strength: 1, teal: true, accept });
      bursts++;
      const beacon = clickedFloating.beacon;
      if (onPacket) {
        onPacket({
          type: beacon.kind === 'cert' ? 'CERT_INSPECT' : 'BEACON_TELEPORT',
          node: emitIdx,
          code: beacon.label || beacon.code,
          ip: beacon.ip,
          proto: beacon.proto,
          branches: spawned,
          rtt: '0.28',
        });
      }
      if (onBeaconClick) onBeaconClick(beacon);
      debug();
      return;
    }
    let nearest = -1,
      distance = Infinity;
    points.forEach((node, i) => {
      if (!accept(i)) return;
      const d = Math.hypot(p.x - node.x, p.y - node.y);
      if (d < distance) {
        nearest = i;
        distance = d;
      }
    });
    if (nearest >= 0) {
      const spawned = system.emit(nearest, { count: 3, strength: 1, teal: true, accept });
      bursts++;
      if (onPacket) {
        onPacket({
          type: isSocMode() ? 'IDS_INSPECT' : 'ICMP_ECHO',
          node: nearest,
          code: `NODE#${String(nearest).padStart(3, '0')}`,
          ip: `10.24.${nearest % 16}.${(nearest * 7) % 254}:443`,
          proto: 'TLSv1.3',
          branches: spawned,
          rtt: (0.4 + (nearest % 7) * 0.12).toFixed(2),
        });
      }
      debug();
    }
  };
  const cancel = () => {
    down = null;
  };
  const events = {
    pointermove: move,
    pointerleave: leave,
    pointerdown: start,
    pointerup: end,
    pointercancel: cancel,
  };
  for (const [name, handler] of Object.entries(events))
    host.addEventListener(name, handler, { passive: true });
  const observer = new IntersectionObserver((entries) => {
    visible = entries[0].isIntersecting;
    sync();
  });
  observer.observe(canvas);
  const sizeObserver = new ResizeObserver(resize);
  sizeObserver.observe(canvas);
  document.addEventListener('visibilitychange', sync);
  reduced.addEventListener('change', sync);
  resize();

  const dispose = () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    sizeObserver.disconnect();
    document.removeEventListener('visibilitychange', sync);
    reduced.removeEventListener('change', sync);
    for (const [name, handler] of Object.entries(events)) host.removeEventListener(name, handler);
    system.clear();
  };

  dispose.emitProject = (projectId) => {
    for (const fb of floatingBeacons) {
      if (fb.beacon.id === projectId) {
        fb.flash = 1;
        const anchor = findNearestDomeVertices(fb.x, fb.y, 1)[0];
        const vertexIdx = anchor ? anchor.i : fb.anchorIndex;
        const spawned = system.emit(vertexIdx, { count: 3, strength: 1, teal: true });
        bursts++;
        if (onPacket) {
          onPacket({
            type: 'CLI_PING',
            node: vertexIdx,
            code: fb.beacon.label || fb.beacon.code,
            ip: fb.beacon.ip,
            proto: fb.beacon.proto,
            branches: spawned,
            rtt: '0.38',
          });
        }
        draw();
        return fb.beacon;
      }
    }
    return null;
  };

  dispose.mitigate = () => {
    shieldPulse = 1;
    if (anomalyNode >= 0) neutralizeAnomaly('MITIGATE');
    for (const [vertexIdx] of beaconMap.entries()) {
      system.emit(vertexIdx, { count: 3, strength: 1, teal: true });
    }
    bursts++;
    if (onPacket) {
      onPacket({
        type: 'ZERO_TRUST_MITIGATE',
        node: 0,
        code: 'ALL-BEACONS',
        ip: '0.0.0.0/0 -> ACL_ENFORCED',
        proto: 'DEFENSE-WAVE',
        branches: beaconMap.size * 3,
        rtt: '0.19',
      });
    }
    draw();
  };

  dispose.syncTheme = () => {
    draw();
  };

  dispose.getStats = () => ({
    active: system.signals.length,
    capacity: system.capacity,
    peak: system.stats.peak,
    arrived: system.stats.arrived,
    branched: system.stats.branched,
    bursts,
  });

  return dispose;
}

