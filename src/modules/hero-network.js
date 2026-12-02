// A seeded geodesic mesh, projected onto an oversized, gently moving dome.
// Canvas 2D keeps the scene portable; the same geometry supplies an SVG fallback.
export function createMesh(subdivisions = 2) {
  const p = (1 + Math.sqrt(5)) / 2;
  let vertices = [
    [-1, p, 0],
    [1, p, 0],
    [-1, -p, 0],
    [1, -p, 0],
    [0, -1, p],
    [0, 1, p],
    [0, -1, -p],
    [0, 1, -p],
    [p, 0, -1],
    [p, 0, 1],
    [-p, 0, -1],
    [-p, 0, 1],
  ];
  let faces = [
    [0, 11, 5],
    [0, 5, 1],
    [0, 1, 7],
    [0, 7, 10],
    [0, 10, 11],
    [1, 5, 9],
    [5, 11, 4],
    [11, 10, 2],
    [10, 7, 6],
    [7, 1, 8],
    [3, 9, 4],
    [3, 4, 2],
    [3, 2, 6],
    [3, 6, 8],
    [3, 8, 9],
    [4, 9, 5],
    [2, 4, 11],
    [6, 2, 10],
    [8, 6, 7],
    [9, 8, 1],
  ];
  const normalize = (v) => {
    const length = Math.hypot(...v);
    return v.map((n) => n / length);
  };
  vertices = vertices.map(normalize);
  for (let level = 0; level < subdivisions; level++) {
    const cache = new Map();
    const midpoint = (a, b) => {
      const key = [Math.min(a, b), Math.max(a, b)].join(':');
      if (!cache.has(key)) {
        cache.set(key, vertices.length);
        vertices.push(normalize(vertices[a].map((n, i) => (n + vertices[b][i]) / 2)));
      }
      return cache.get(key);
    };
    faces = faces.flatMap(([a, b, c]) => {
      const ab = midpoint(a, b),
        bc = midpoint(b, c),
        ca = midpoint(c, a);
      return [
        [a, ab, ca],
        [b, bc, ab],
        [c, ca, bc],
        [ab, bc, ca],
      ];
    });
  }
  const edges = new Map();
  faces.forEach(([a, b, c]) =>
    [
      [a, b],
      [b, c],
      [c, a],
    ].forEach(([x, y]) => edges.set([Math.min(x, y), Math.max(x, y)].join(':'), [x, y])),
  );
  return { vertices, faces, edges: [...edges.values()] };
}
