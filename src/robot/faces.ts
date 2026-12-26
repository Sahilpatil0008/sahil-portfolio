// The robot's face is a small dot-matrix screen. Each face is drawn as ordinary
// 2D shapes on a tiny canvas, then every pixel becomes one glowing dot.

export type FaceName = "eyes" | "happy" | "tree" | "ball" | "price";

export const COLS = 44;
export const ROWS = 30;
const DOT = 16;

type Ctx = CanvasRenderingContext2D;

export type FaceState = {
  t: number; // seconds since this face appeared
  lookX: number; // -1..1
  lookY: number; // -1..1
  blink: number; // 0 open, 1 shut
};

const ease = (x: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);

function eyes(c: Ctx, s: FaceState) {
  const h = Math.max(1.5, 13 * (1 - s.blink));
  const x = s.lookX * 5;
  const y = s.lookY * 4;
  for (const side of [-1, 1]) {
    c.beginPath();
    c.roundRect(COLS / 2 + side * 9 - 3.5 + x, ROWS / 2 - h / 2 + y, 7, h, 3.4);
    c.fill();
  }
}

function happy(c: Ctx, s: FaceState) {
  c.lineWidth = 3;
  for (const side of [-1, 1]) {
    c.beginPath();
    c.arc(COLS / 2 + side * 9.5, 14, 5, Math.PI * 1.08, Math.PI * 1.92);
    c.stroke();
  }
  c.lineWidth = 2.4;
  c.beginPath();
  c.arc(COLS / 2, 17 + Math.sin(s.t * 12) * 0.5, 5.5, 0.25, Math.PI - 0.25);
  c.stroke();
}

const NODES: [number, number, number][] = [
  // x, y, parent
  [22, 4.5, -1],
  [11, 13, 0],
  [33, 13, 0],
  [5, 23.5, 1],
  [16, 23.5, 1],
  [28, 23.5, 2],
  [39, 23.5, 2],
];

function tree(c: Ctx, s: FaceState) {
  c.lineWidth = 1.2;
  const bad = 5;
  NODES.forEach(([x, y, parent], i) => {
    const p = ease((s.t - i * 0.12) / 0.35);
    if (p <= 0) return;
    if (parent >= 0) {
      const [px, py] = NODES[parent];
      c.globalAlpha = 0.45;
      c.beginPath();
      c.moveTo(px, py);
      c.lineTo(px + (x - px) * p, py + (y - py) * p);
      c.stroke();
      c.globalAlpha = 1;
    }
    const flagged = i === bad && s.t > 1.2;
    c.beginPath();
    c.arc(x, y, (flagged ? 3.4 + Math.sin(s.t * 7) * 0.9 : 2.7) * p, 0, 7);
    c.fill();
  });
}

function ball(c: Ctx, s: FaceState) {
  const bounce = Math.abs(Math.sin(s.t * 3.2));
  const cx = COLS / 2;
  const cy = 17.5 - bounce * 6;
  const r = 9;
  c.globalAlpha = 0.35;
  c.fillRect(cx - 8 + bounce * 3, 28.5, 16 - bounce * 6, 1.2);
  c.globalAlpha = 1;
  c.beginPath();
  c.arc(cx, cy, r, 0, 7);
  c.fill();
  c.globalCompositeOperation = "destination-out";
  const spin = s.t * 1.4;
  const poly = (x: number, y: number, size: number, rot: number) => {
    c.beginPath();
    for (let i = 0; i < 5; i++) {
      const a = rot + (i / 5) * Math.PI * 2;
      c.lineTo(x + Math.cos(a) * size, y + Math.sin(a) * size);
    }
    c.fill();
  };
  poly(cx, cy, 3.4, spin);
  for (let i = 0; i < 5; i++) {
    const a = spin + (i / 5) * Math.PI * 2;
    poly(cx + Math.cos(a) * 8.6, cy + Math.sin(a) * 8.6, 2.4, a);
  }
  c.globalCompositeOperation = "source-over";
  // Redraw the rim so it reads as a ball, not a cog
  c.lineWidth = 1.5;
  c.beginPath();
  c.arc(cx, cy, r + 0.6, 0, 7);
  c.stroke();
}

function price(c: Ctx, s: FaceState) {
  // Rupee sign
  c.lineWidth = 2.2;
  c.beginPath();
  c.moveTo(8, 6);
  c.lineTo(20, 6);
  c.moveTo(8, 11);
  c.lineTo(20, 11);
  c.moveTo(8, 6);
  c.bezierCurveTo(20, 5, 20, 16, 8, 16);
  c.lineTo(17, 25);
  c.stroke();
  // Offer sliding into the accepted range
  c.globalAlpha = 0.35;
  c.fillRect(30, 4, 4, 22);
  c.globalAlpha = 1;
  c.fillRect(30, 10, 4, 8);
  const y = 14 + Math.cos(s.t * 1.8) * 9 * Math.max(0.15, 1 - s.t * 0.18);
  c.beginPath();
  c.moveTo(35.5, y);
  c.lineTo(40, y - 3);
  c.lineTo(40, y + 3);
  c.fill();
}

const FACES: Record<FaceName, (c: Ctx, s: FaceState) => void> = { eyes, happy, tree, ball, price };

export function createScreen() {
  const small = document.createElement("canvas");
  small.width = COLS;
  small.height = ROWS;
  const sc = small.getContext("2d", { willReadFrequently: true })!;
  const big = document.createElement("canvas");
  big.width = COLS * DOT;
  big.height = ROWS * DOT;
  const bc = big.getContext("2d")!;

  function draw(face: FaceName, state: FaceState, power: number) {
    sc.clearRect(0, 0, COLS, ROWS);
    sc.globalAlpha = 1;
    sc.fillStyle = sc.strokeStyle = "#fff";
    sc.lineCap = sc.lineJoin = "round";
    FACES[face](sc, state);
    sc.globalAlpha = 1;
    const px = sc.getImageData(0, 0, COLS, ROWS).data;

    bc.fillStyle = "#071d21";
    bc.fillRect(0, 0, big.width, big.height);
    // Power-on: the picture opens out from a horizontal line
    const open = (ROWS / 2) * power;
    for (let y = 0; y < ROWS; y++) {
      if (Math.abs(y + 0.5 - ROWS / 2) > open) continue;
      for (let x = 0; x < COLS; x++) {
        const a = px[(y * COLS + x) * 4 + 3] / 255;
        bc.fillStyle = a > 0.12 ? `rgba(124,242,213,${0.15 + a * 0.85})` : "rgba(124,242,213,0.07)";
        bc.beginPath();
        bc.arc((x + 0.5) * DOT, (y + 0.5) * DOT, a > 0.12 ? DOT * 0.44 : DOT * 0.2, 0, 7);
        bc.fill();
      }
    }
  }
  return { canvas: big, draw };
}
