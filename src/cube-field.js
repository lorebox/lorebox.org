// Geometry and motion based on neo/ui Cube Field (MIT); see public/licenses/neo-ui.txt.
const halfWidth = 22;
const rowHeight = halfWidth * .58;
export const tileWidth = halfWidth * 2;
export const tileHeight = rowHeight * 2;
export const tileCenters = [
  [halfWidth, -rowHeight],
  [0, 0], [tileWidth, 0],
  [halfWidth, rowHeight],
  [0, tileHeight], [tileWidth, tileHeight],
];
export function cubeFaces(lift = 0) {
  const depth = 10 + .4 * lift;
  return [
    ['left', [[-halfWidth, 0], [0, rowHeight], [0, rowHeight + depth], [-halfWidth, depth]]],
    ['right', [[0, rowHeight], [halfWidth, 0], [halfWidth, depth], [0, rowHeight + depth]]],
    ['top', [[-halfWidth, 0], [0, -rowHeight], [halfWidth, 0], [0, rowHeight]]],
  ];
}

const paletteSteps = 16;
const waveSpeed = .52;
const hoverRadius = 150;
const maxLift = 30;
const waveDuration = 1600;

function polygon(points) {
  const path = new Path2D();
  path.moveTo(...points[0]);
  for (const point of points.slice(1)) path.lineTo(...point);
  path.closePath();
  return path;
}

const rimBands = [
  { inset: 0, strength: .78 },
  { inset: .6, strength: .17 },
  { inset: 1.2, strength: 0 },
];

function topBands() {
  const top = cubeFaces()[2][1];
  return rimBands.map(({ inset }) => {
    const scale = 1 - inset / rowHeight;
    return polygon(top.map(([x, y]) => [x * scale, y * scale]));
  });
}

function makeCells(width, height) {
  const cells = [];
  for (let row = -1; row * rowHeight < height + rowHeight + maxLift; row++) {
    for (let x = row % 2 ? halfWidth : 0; x <= width + halfWidth; x += tileWidth) {
      cells.push({ x, y: row * rowHeight, lift: 0 });
    }
  }
  return cells;
}

export function mountCubeField(backdrop) {
  const hero = backdrop.closest('section');
  const canvas = backdrop.querySelector('canvas');
  const animate = matchMedia('(width > 42rem) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)');
  let context, paths, bands, palette, pointer, frame = 0, last = 0, visible = false;
  let width = 0, height = 0, scale = 0, cells = [];
  const waves = [];

  function schedule() {
    if (!frame && visible && animate.matches) frame = requestAnimationFrame(draw);
  }

  function draw(now) {
    frame = 0;
    if (!visible || !animate.matches) return;
    context ??= canvas.getContext('2d');
    if (!context || context.isContextLost?.()) return;
    paths ??= Array.from({ length: paletteSteps + 1 }, (_, step) => (
      cubeFaces(step / paletteSteps * maxLift).map(([, points]) => polygon(points))
    ));
    bands ??= topBands();
    palette ??= makePalette();

    const nextScale = Math.min(devicePixelRatio, 2);
    if (width !== backdrop.clientWidth || height !== backdrop.clientHeight || scale !== nextScale) {
      width = backdrop.clientWidth;
      height = backdrop.clientHeight;
      scale = nextScale;
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      cells = makeCells(width, height);
    }
    if (!width || !height) return;

    context.resetTransform();
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.strokeStyle = palette.edge;
    context.lineWidth = 1.2;
    const ease = 1 - Math.exp(-Math.min(now - last, 40) / 67);
    last = now;
    while (waves.length && now - waves[0].start >= waveDuration) {
      waves.shift();
    }
    let moving = false;
    for (const cell of cells) {
      const { x, y } = cell;
      const distance = pointer ? Math.hypot(x - pointer.x, (y - pointer.y) * 1.7) : Infinity;
      let target = Math.max(0, 1 - distance / hoverRadius) ** 2 * maxLift;
      for (const wave of waves) {
        const age = now - wave.start;
        const distance = Math.hypot(x - wave.x, (y - wave.y) * 1.7);
        const band = Math.abs(distance - age * waveSpeed);
        const crest = Math.max(0, 1 - band / 40);
        target = Math.max(target, 18 * crest * (1 - age / waveDuration));
      }
      cell.lift += (target - cell.lift) * ease;
      if (Math.abs(target - cell.lift) < .04) cell.lift = target;
      else moving = true;

      const shade = Math.round(cell.lift / maxLift * paletteSteps);
      context.setTransform(scale, 0, 0, scale, x * scale, (y - cell.lift) * scale);
      const [left, right, top] = paths[shade];
      const { faces, rim } = palette.shades[shade];
      context.fillStyle = faces[0];
      context.fill(left);
      context.fillStyle = faces[1];
      context.fill(right);
      if (rim) {
        // Blend inside the top face so the rim never crosses onto the side faces.
        for (const [index, path] of bands.entries()) {
          context.fillStyle = rim[index];
          context.fill(path);
        }
      } else {
        context.fillStyle = faces[2];
        context.fill(top);
        if (shade === 0) context.stroke(top);
      }
    }
    canvas.hidden = false;
    if (moving || waves.length) schedule();
  }

  function makePalette() {
    const style = getComputedStyle(backdrop);
    const accent = `color-mix(in srgb, ${style.getPropertyValue('--link')} 85%, ${style.getPropertyValue('--background')})`;
    const colors = cubeFaces().map(([face]) => style.getPropertyValue(`--cube-${face}`));
    const edge = style.getPropertyValue('--cube-edge');
    const dark = style.colorScheme === 'dark';
    const rimColor = dark ? style.getPropertyValue('--foreground') : edge;
    const rimOpacity = dark ? .26 : 1;
    const shades = Array.from({ length: paletteSteps + 1 }, (_, step) => {
      const heat = Math.min(1, step * maxLift / (paletteSteps * 22));
      const faces = colors.map((base, i) => (
        heat ? `color-mix(in srgb, ${base}, ${accent} ${heat * [70, 55, 85][i]}%)` : base
      ));
      const rim = heat > 0 && heat < 1 ? rimBands.map(({ strength }) => (
        strength ? `color-mix(in srgb, ${faces[2]}, ${rimColor} ${strength * (1 - heat) * rimOpacity * 100}%)` : faces[2]
      )) : null;
      return { faces, rim };
    });
    return { shades, edge };
  }

  function locate(event) {
    const { left, top } = backdrop.getBoundingClientRect();
    return { x: event.clientX - left, y: event.clientY - top };
  }

  hero.addEventListener('pointermove', event => {
    if (!animate.matches || event.pointerType === 'touch') return;
    pointer = locate(event);
    schedule();
  });
  hero.addEventListener('pointerleave', () => {
    pointer = null;
    schedule();
  });
  hero.addEventListener('pointerdown', event => {
    if (!animate.matches || event.pointerType === 'touch' || event.button !== 0 ||
        event.target.closest('a, button, input, select, textarea, [role="button"]')) return;
    waves.push({ ...locate(event), start: performance.now() });
    if (waves.length > 4) waves.shift();
    schedule();
  });
  animate.addEventListener('change', () => {
    if (!animate.matches) {
      cancelAnimationFrame(frame);
      frame = 0;
      canvas.hidden = true;
      pointer = null;
      waves.length = 0;
      for (const cell of cells) cell.lift = 0;
    }
    schedule();
  });
  canvas.addEventListener('contextlost', () => { canvas.hidden = true; });
  canvas.addEventListener('contextrestored', schedule);
  new ResizeObserver(schedule).observe(backdrop);
  new MutationObserver(() => {
    palette = null;
    schedule();
  }).observe(document.documentElement, { attributeFilter: ['data-theme'] });
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    schedule();
  }).observe(backdrop);
}
