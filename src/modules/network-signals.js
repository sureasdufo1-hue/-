export function seededRandom(seed = 7319) {
  let state = seed >>> 0;
  return () => {
    state += 0x6d2b79f5;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

export function pointOnEdge(points, signal, progress = signal.progress) {
  const a = points[signal.from],
    b = points[signal.to];
  const position = Math.max(0, Math.min(1, progress));
  return { x: a.x + (b.x - a.x) * position, y: a.y + (b.y - a.y) * position };
}

// Only graph indices and normalized progress are retained. Screen coordinates
// are interpolated from the current projected mesh at draw time.
export function createSignalSystem(
  mesh,
  {
    seed = 7319,
    capacity = 72,
    maxHops = 5,
    branchChance = 0.28,
    decay = 0.74,
    minEnergy = 0.16,
  } = {},
) {
  const random = seededRandom(seed);
  const adjacency = Array.from({ length: mesh.vertices.length }, () => []);
  for (const [a, b] of mesh.edges) {
    adjacency[a].push(b);
    adjacency[b].push(a);
  }
  let signals = [];
  const flashes = new Float32Array(mesh.vertices.length);
  const stats = { emitted: 0, arrived: 0, branched: 0, dropped: 0, peak: 0 };
  const shuffle = (values) => {
    const result = [...values];
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  };
  const add = (from, to, energy, hops, teal) => {
    if (signals.length >= capacity) {
      stats.dropped++;
      return false;
    }
    signals.push({ from, to, energy, hops, teal, progress: 0, duration: 0.48 + random() * 0.7 });
    stats.emitted++;
    stats.peak = Math.max(stats.peak, signals.length);
    return true;
  };
  const emit = (
    from,
    { strength = 1, count = 2, teal = random() < 0.24, accept = () => true } = {},
  ) => {
    if (!adjacency[from]) return 0;
    const destinations = shuffle(adjacency[from].filter(accept)).slice(
      0,
      Math.max(0, Math.min(3, count)),
    );
    let emitted = 0;
    for (const to of destinations) if (add(from, to, strength, maxHops, teal)) emitted++;
    if (emitted) flashes[from] = Math.max(flashes[from], strength);
    return emitted;
  };
  const step = (seconds, accept = () => true) => {
    if (!Number.isFinite(seconds) || seconds <= 0) return;
    const delta = Math.min(seconds, 0.05);
    for (let i = 0; i < flashes.length; i++) flashes[i] = Math.max(0, flashes[i] - delta * 0.88);
    const arrivals = [],
      survivors = [];
    for (const signal of signals) {
      signal.progress += delta / signal.duration;
      if (signal.progress >= 1) arrivals.push(signal);
      else survivors.push(signal);
    }
    signals = survivors;
    for (const signal of arrivals) {
      stats.arrived++;
      flashes[signal.to] = Math.max(flashes[signal.to], signal.energy);
      const energy = signal.energy * decay;
      if (signal.hops <= 1 || energy < minEnergy || !accept(signal.to)) continue;
      const neighbors = shuffle(
        adjacency[signal.to].filter((index) => index !== signal.from && accept(index)),
      );
      const count = random() < branchChance ? 2 + Math.floor(random() * 2) : 1;
      const next = neighbors.slice(0, count);
      let emitted = 0;
      for (const to of next)
        if (add(signal.to, to, energy, signal.hops - 1, signal.teal)) emitted++;
      if (emitted > 1) stats.branched++;
    }
  };
  return {
    emit,
    step,
    flashes,
    stats,
    random,
    capacity,
    adjacency,
    get signals() {
      return signals;
    },
    clear() {
      signals = [];
      flashes.fill(0);
    },
  };
}
