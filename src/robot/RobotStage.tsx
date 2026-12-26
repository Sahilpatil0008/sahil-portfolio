import { createContext, useCallback, useContext, useEffect, useRef, type ReactNode } from "react";
import type { RobotApi } from "./createRobot";
import type { FaceName } from "./faces";

// One robot, one WebGL canvas. Slots around the page borrow it as they scroll into view.

type Stage = {
  register: (slot: HTMLElement, wave: boolean) => () => void;
  hold: (face: FaceName | null) => void;
};

const StageContext = createContext<Stage | null>(null);
export const useRobot = () => useContext(StageContext)!;

export function RobotStage({ children }: { children: ReactNode }) {
  const robot = useRef<RobotApi | null>(null);
  const slots = useRef(new Map<HTMLElement, { wave: boolean; ratio: number }>());
  const current = useRef<HTMLElement | null>(null);
  const io = useRef<IntersectionObserver | null>(null);

  const settle = useCallback(() => {
    const api = robot.current;
    if (!api) return;
    let best: HTMLElement | null = null;
    let ratio = 0;
    slots.current.forEach((s, el) => {
      if (s.ratio > ratio) [best, ratio] = [el, s.ratio];
    });
    const slot = best as HTMLElement | null;
    if (slot && slot !== current.current) {
      const first = current.current === null;
      current.current = slot;
      slot.append(api.canvas);
      api.resize(slot.clientWidth, slot.clientHeight);
      if (first) api.boot();
      else if (slots.current.get(slot)?.wave) api.wave();
    }
    api.setRunning(!!slot && !document.hidden);
  }, []);

  useEffect(() => {
    let dead = false;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

    io.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          const s = slots.current.get(e.target as HTMLElement);
          if (s) s.ratio = e.isIntersecting ? Math.max(0.01, e.intersectionRatio) : 0;
        });
        settle();
      },
      { threshold: [0, 0.25, 0.5, 0.75] },
    );
    slots.current.forEach((_, el) => io.current!.observe(el));

    const ro = new ResizeObserver(() => {
      const el = current.current;
      if (el) robot.current?.resize(el.clientWidth, el.clientHeight);
    });
    slots.current.forEach((_, el) => ro.observe(el));

    const onMove = (e: PointerEvent) => {
      const el = current.current;
      if (!el) return;
      const b = el.getBoundingClientRect();
      robot.current?.lookAt(
        (e.clientX - (b.left + b.width / 2)) / (innerWidth * 0.5),
        (e.clientY - (b.top + b.height * 0.32)) / (innerHeight * 0.5),
      );
    };
    addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("visibilitychange", settle);

    import("./createRobot").then(({ createRobot }) => {
      if (dead) return;
      try {
        robot.current = createRobot(still);
      } catch {
        return; // No WebGL: the page works without the robot
      }
      robot.current.canvas.addEventListener("click", () => robot.current?.poke());
      settle();
    });

    return () => {
      dead = true;
      io.current?.disconnect();
      ro.disconnect();
      removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", settle);
      robot.current?.dispose();
      robot.current = null;
      current.current = null;
    };
  }, [settle]);

  const register = useCallback((slot: HTMLElement, wave: boolean) => {
    slots.current.set(slot, { wave, ratio: 0 });
    io.current?.observe(slot);
    return () => {
      slots.current.delete(slot);
      io.current?.unobserve(slot);
    };
  }, []);
  const hold = useCallback((f: FaceName | null) => robot.current?.hold(f), []);
  const value = useRef<Stage>({ register, hold });

  return <StageContext.Provider value={value.current}>{children}</StageContext.Provider>;
}

export function RobotSlot({ className, wave = false }: { className: string; wave?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const { register } = useRobot();
  useEffect(() => register(ref.current!, wave), [register, wave]);
  return <div className={className} ref={ref} aria-hidden="true" />;
}
