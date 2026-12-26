import {
  ACESFilmicToneMapping,
  CanvasTexture,
  CapsuleGeometry,
  Color,
  CylinderGeometry,
  DirectionalLight,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  Scene,
  Shape,
  ShapeGeometry,
  SphereGeometry,
  SRGBColorSpace,
  TorusGeometry,
  WebGLRenderer,
  type BufferGeometry,
  type Material,
} from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import gsap from "gsap";
import { createScreen, COLS, ROWS, type FaceName } from "./faces";

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

export function createRobot(reducedMotion: boolean) {
  const renderer = new WebGLRenderer({ alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  const canvas = renderer.domElement;

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.55;
  const key = new DirectionalLight(0xfff3e0, 2.6);
  key.position.set(-4, 7, 6);
  const rim = new DirectionalLight(0x7cf2d5, 1.8);
  rim.position.set(5, 3, -5);
  scene.add(key, rim);

  const camera = new PerspectiveCamera(24, 1, 0.1, 100);

  // Materials
  const paint = new MeshPhysicalMaterial({ color: "#ff5216", roughness: 0.38, clearcoat: 0.7, clearcoatRoughness: 0.25 });
  const dark = new MeshPhysicalMaterial({ color: "#12363c", roughness: 0.5, clearcoat: 0.3 });
  const cream = new MeshPhysicalMaterial({ color: "#f3eee0", roughness: 0.5, clearcoat: 0.3 });
  const glow = new MeshBasicMaterial({ color: new Color("#7cf2d5"), toneMapped: false });

  const mesh = (g: BufferGeometry, m: Material, x = 0, y = 0, z = 0) => {
    const o = new Mesh(g, m);
    o.position.set(x, y, z);
    return o;
  };
  const box = (w: number, h: number, d: number, r: number) => new RoundedBoxGeometry(w, h, d, 6, r);

  const robot = new Group();
  scene.add(robot);

  // Legs and feet stay planted
  for (const s of [-1, 1]) {
    robot.add(
      mesh(new CylinderGeometry(0.17, 0.17, 0.7, 24), dark, s * 0.45, 0.62, 0),
      mesh(box(0.68, 0.36, 1.0, 0.16), paint, s * 0.47, 0.18, 0.12),
    );
  }

  const torso = new Group();
  torso.position.y = 0.85;
  robot.add(torso);
  torso.add(
    mesh(box(1.75, 1.45, 1.2, 0.34), paint, 0, 0.75, 0),
    mesh(box(1.12, 0.78, 0.1, 0.05), cream, 0, 0.8, 0.59),
    mesh(new CylinderGeometry(0.3, 0.36, 0.5, 32), dark, 0, 1.6, 0),
  );
  // Chest: two dials and a status lamp
  for (const [x, m] of [[-0.3, dark], [0.02, dark], [0.32, glow]] as const) {
    const dial = mesh(new CylinderGeometry(0.1, 0.1, 0.08, 24), m, x, 0.94, 0.66);
    dial.rotation.x = Math.PI / 2;
    torso.add(dial);
  }
  for (const y of [0.58, 0.68]) torso.add(mesh(box(0.78, 0.045, 0.03, 0.014), dark, 0, y, 0.645));

  // Head
  const head = new Group();
  head.position.y = 1.72;
  torso.add(head);
  head.add(
    mesh(box(2.6, 1.95, 1.6, 0.42), paint, 0, 0.98, 0),
    mesh(box(2.2, 1.55, 0.2, 0.1), dark, 0, 0.98, 0.76),
  );
  const screen = createScreen();
  const texture = new CanvasTexture(screen.canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 4;
  const w = 1.98;
  const h = (w * ROWS) / COLS;
  const r = 0.2;
  const shape = new Shape();
  shape.moveTo(-w / 2 + r, -h / 2);
  shape.lineTo(w / 2 - r, -h / 2);
  shape.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
  shape.lineTo(w / 2, h / 2 - r);
  shape.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
  shape.lineTo(-w / 2 + r, h / 2);
  shape.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
  shape.lineTo(-w / 2, -h / 2 + r);
  shape.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
  const screenGeo = new ShapeGeometry(shape, 10);
  const pos = screenGeo.attributes.position;
  const uv = screenGeo.attributes.uv;
  for (let i = 0; i < pos.count; i++) uv.setXY(i, pos.getX(i) / w + 0.5, pos.getY(i) / h + 0.5);
  head.add(mesh(screenGeo, new MeshBasicMaterial({ map: texture, toneMapped: false }), 0, 0.98, 0.868));

  for (const s of [-1, 1]) {
    const ear = mesh(new CylinderGeometry(0.34, 0.34, 0.24, 32), dark, s * 1.36, 0.98, 0);
    ear.rotation.z = Math.PI / 2;
    const cap = mesh(new CylinderGeometry(0.2, 0.2, 0.12, 32), cream, s * 1.5, 0.98, 0);
    cap.rotation.z = Math.PI / 2;
    head.add(ear, cap);
  }
  const antenna = new Group();
  antenna.position.set(0.6, 1.9, 0);
  antenna.add(
    mesh(new CylinderGeometry(0.035, 0.05, 0.6, 12), dark, 0, 0.3, 0),
    mesh(new SphereGeometry(0.13, 24, 16), paint, 0, 0.65, 0),
  );
  head.add(antenna);

  // Arms: shoulder > elbow > gripper
  const arm = (s: number) => {
    const shoulder = new Group();
    shoulder.position.set(s * 1.0, 1.15, 0);
    shoulder.add(
      mesh(new SphereGeometry(0.25, 24, 16), dark),
      mesh(new CapsuleGeometry(0.14, 0.42, 6, 16), cream, 0, -0.36, 0),
    );
    const elbow = new Group();
    elbow.position.y = -0.7;
    elbow.add(
      mesh(new SphereGeometry(0.17, 20, 14), dark),
      mesh(new CapsuleGeometry(0.17, 0.32, 6, 16), paint, 0, -0.32, 0),
    );
    const claw = mesh(new TorusGeometry(0.19, 0.075, 14, 28, Math.PI * 1.45), dark, 0, -0.78, 0);
    claw.rotation.z = -Math.PI / 2 - Math.PI * 0.725 + Math.PI;
    elbow.add(claw);
    shoulder.add(elbow);
    torso.add(shoulder);
    return { shoulder, elbow };
  };
  const left = arm(-1);
  const right = arm(1);
  const rest = 0.16;
  left.shoulder.rotation.z = -rest;
  right.shoulder.rotation.z = rest;
  left.elbow.rotation.x = right.elbow.rotation.x = -0.45;

  // Soft shadow on the floor
  const sc = document.createElement("canvas");
  sc.width = sc.height = 128;
  const c2 = sc.getContext("2d")!;
  const grad = c2.createRadialGradient(64, 64, 4, 64, 64, 64);
  grad.addColorStop(0, "rgba(4,24,28,.55)");
  grad.addColorStop(0.5, "rgba(4,24,28,.2)");
  grad.addColorStop(1, "rgba(4,24,28,0)");
  c2.fillStyle = grad;
  c2.fillRect(0, 0, 128, 128);
  const shadow = mesh(
    new PlaneGeometry(4.6, 2.6),
    new MeshBasicMaterial({ map: new CanvasTexture(sc), transparent: true, depthWrite: false }),
    0, 0.005, 0.1,
  );
  shadow.rotation.x = -Math.PI / 2;
  scene.add(shadow);

  // State
  let face: FaceName = "eyes";
  let held: FaceName | null = null;
  let faceStart = 0;
  let brief = 0;
  let blinkAt = 2.5;
  let running = false;
  let frame = 0;
  let time = 0;
  let last = 0;
  const target = { x: 0, y: 0 };
  const look = { x: 0, y: 0 };
  const power = { v: reducedMotion ? 1 : 0 };

  const show = (f: FaceName) => {
    if (f !== face) {
      face = f;
      faceStart = time;
    }
  };

  function render(dt: number) {
    time += dt;
    const k = 1 - Math.exp(-dt * 7);
    // A held face looks at the visitor, so the picture on the screen stays readable
    look.x = lerp(look.x, face === "eyes" ? target.x : target.x * 0.3, k);
    look.y = lerp(look.y, face === "eyes" ? target.y : 0, k);
    head.rotation.set(look.y * 0.32, look.x * 0.62, -look.x * 0.05);
    torso.rotation.y = look.x * 0.2;
    antenna.rotation.z = lerp(antenna.rotation.z, (look.x - target.x) * 0.5, k);
    if (!reducedMotion) {
      torso.position.y = 0.85 + Math.sin(time * 1.8) * 0.018;
      left.shoulder.rotation.x = Math.sin(time * 1.1) * 0.05;
    }

    if (brief && time > brief) {
      brief = 0;
      show(held ?? "eyes");
    }
    let blink = 0;
    if (!reducedMotion && face === "eyes") {
      const b = time - blinkAt;
      if (b > 0.18) blinkAt = time + 2 + Math.random() * 3.5;
      else if (b > 0) blink = Math.sin((b / 0.18) * Math.PI);
    }
    // With reduced motion, draw each picture in its settled state
    const t = reducedMotion ? 1.15 : time - faceStart;
    screen.draw(face, { t, lookX: look.x, lookY: look.y, blink }, power.v);
    texture.needsUpdate = true;
    renderer.render(scene, camera);
  }

  function loop(now: number) {
    if (!running) return;
    render(Math.min(0.05, (now - last) / 1000));
    last = now;
    frame = requestAnimationFrame(loop);
  }

  const wave = () => {
    if (reducedMotion) return;
    gsap.killTweensOf([right.shoulder.rotation, right.elbow.rotation]);
    gsap
      .timeline()
      .to(right.shoulder.rotation, { z: 2.35, duration: 0.55, ease: "back.out(1.6)" })
      .to(right.elbow.rotation, { x: 0, z: 0.45, duration: 0.4 }, "<")
      .to(right.elbow.rotation, { z: -0.35, duration: 0.22, repeat: 5, yoyo: true, ease: "sine.inOut" })
      .to(right.shoulder.rotation, { z: rest, duration: 0.6, ease: "power2.inOut" })
      .to(right.elbow.rotation, { x: -0.45, z: 0, duration: 0.5 }, "<");
  };

  return {
    canvas,
    resize(width: number, height: number) {
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      // Fit the whole robot, waving arm included, in whatever shape the slot is
      const half = Math.tan((camera.fov * Math.PI) / 360);
      const dist = Math.max(5.7 / 2 / half, 4.7 / 2 / (half * camera.aspect)) + 0.8;
      camera.position.set(0, 3.1, dist);
      camera.lookAt(0, 2.62, 0);
      camera.updateProjectionMatrix();
      if (!running) render(0);
    },
    lookAt(x: number, y: number) {
      target.x = Math.max(-1, Math.min(1, x));
      target.y = Math.max(-1, Math.min(1, y));
    },
    /** Hold a picture on the screen until called again with null. */
    hold(f: FaceName | null) {
      held = f;
      brief = 0;
      show(f ?? "eyes");
      if (reducedMotion) render(0.2);
    },
    boot() {
      if (reducedMotion) return;
      gsap.fromTo(robot.position, { y: 6 }, { y: 0, duration: 0.9, ease: "bounce.out" });
      gsap.fromTo(shadow.scale, { x: 0.2, y: 0.2 }, { x: 1, y: 1, duration: 0.9, ease: "bounce.out" });
      gsap.to(power, { v: 1, duration: 0.45, delay: 1, ease: "power3.out" });
      gsap.delayedCall(1.7, wave);
    },
    poke() {
      show("happy");
      brief = time + 1.6;
      if (reducedMotion) return;
      gsap
        .timeline()
        .to(robot.scale, { y: 0.9, duration: 0.1 })
        .to(robot.scale, { y: 1, duration: 0.35, ease: "back.out(3)" })
        .to(robot.position, { y: 0.55, duration: 0.22, yoyo: true, repeat: 1, ease: "power2.out" }, "<");
    },
    wave,
    setRunning(on: boolean) {
      if (on === running) return;
      running = on;
      if (on) {
        last = performance.now();
        frame = requestAnimationFrame(loop);
      } else cancelAnimationFrame(frame);
    },
    dispose() {
      running = false;
      cancelAnimationFrame(frame);
      scene.traverse((o) => {
        if (o instanceof Mesh) o.geometry.dispose();
      });
      texture.dispose();
      pmrem.dispose();
      renderer.dispose();
      canvas.remove();
    },
  };
}

export type RobotApi = ReturnType<typeof createRobot>;
