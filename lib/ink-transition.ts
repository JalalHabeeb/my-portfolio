const DURATION = 800;
const FRAMES = 24;
const POINTS = 140;

// Uneven waves around the blot: `lobes` must be whole numbers so the outline
// closes, and the weights add up to 1.
const WAVES = [
  { lobes: 3, weight: 0.4, drift: 0.9 },
  { lobes: 5, weight: 0.3, drift: -1.3 },
  { lobes: 9, weight: 0.2, drift: 1.8 },
  { lobes: 16, weight: 0.1, drift: -2.4 },
];
const WOBBLE = 0.2;

// Distance from (x, y) to the edge of the window in the direction of `angle`.
const distanceToEdge = (x: number, y: number, angle: number) => {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  return Math.min(
    (cos > 0 ? window.innerWidth - x : x) / Math.abs(cos),
    (sin > 0 ? window.innerHeight - y : y) / Math.abs(sin)
  );
};

// Polygons with the same number of points, so the browser can blend them.
const inkFrames = (x: number, y: number) => {
  const phases = WAVES.map(() => Math.random() * Math.PI * 2);
  const angles = Array.from(
    { length: POINTS },
    (_, point) => (point / POINTS) * Math.PI * 2
  );
  const reachAt = (angle: number, time: number) =>
    1 +
    WOBBLE *
      WAVES.reduce(
        (sum, { lobes, weight, drift }, i) =>
          sum + weight * Math.sin(lobes * angle + phases[i] + drift * time),
        0
      );

  // Just big enough for the last frame to cover the window. Clicks are ignored
  // during a view transition, so don't keep growing off-screen. The corners
  // stick out furthest and can fall between two points, so check them too; the
  // extra 5% makes up for the straight lines between points.
  const corners = [0, window.innerWidth].flatMap((cornerX) =>
    [0, window.innerHeight].map((cornerY) =>
      Math.atan2(cornerY - y, cornerX - x)
    )
  );
  const fullRadius =
    1.05 *
    Math.max(
      ...[...angles, ...corners].map(
        (angle) => distanceToEdge(x, y, angle) / reachAt(angle, 1)
      )
    );

  return Array.from({ length: FRAMES + 1 }, (_, frame) => {
    const time = frame / FRAMES;
    const radius = fullRadius * (1 - (1 - time) ** 1.4);

    const points = angles.map((angle) => {
      const reach = radius * reachAt(angle, time);
      return `${(x + Math.cos(angle) * reach).toFixed(1)}px ${(y + Math.sin(angle) * reach).toFixed(1)}px`;
    });
    return `polygon(${points.join(",")})`;
  });
};

// Runs `update` and lets the result spread over the page like ink from
// `origin`. Falls back to an instant change without View Transitions support
// or when the visitor prefers reduced motion.
export const spreadInk = (origin: Element, update: () => void) => {
  if (
    !document.startViewTransition ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    update();
    return;
  }

  const { left, top, width, height } = origin.getBoundingClientRect();
  const clipPath = inkFrames(left + width / 2, top + height / 2);
  const transition = document.startViewTransition(update);

  transition.ready
    .then(() => {
      const spread = document.documentElement.animate(
        { clipPath },
        {
          duration: DURATION,
          fill: "both",
          pseudoElement: "::view-transition-new(root)",
        }
      );
      // `fill` would otherwise keep the finished animation around.
      return transition.finished.then(() => spread.cancel());
    })
    .catch(() => {
      // Skipped, e.g. by a second click; the theme itself has still changed.
    });
};
