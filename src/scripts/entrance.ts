import type { createSculpture } from "./sculpture.js";

const completionKey = "sai.entrance.v1";
const clamp = (n: number) => Math.min(1, Math.max(0, n));
const ease = (n: number) => n * n * (3 - 2 * n);

export function initEntrance(root: HTMLElement) {
  const find = <T extends HTMLElement>(selector: string) =>
    root.querySelector<T>(selector)!;
  const canvas = find<HTMLCanvasElement>("canvas");
  const panel = find(".float-panel"),
    foyer = find(".foyer"),
    stage = find(".hero-stage");
  const fold = find(".fold"),
    signature = find(".signature"),
    sections = find("#portfolio-sections");
  const replay = find<HTMLButtonElement>(".replay"),
    turn = find<HTMLButtonElement>(".turn");
  const status = find("[data-entrance-status]");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let draw: ReturnType<typeof createSculpture> | undefined;
  let angle = 1,
    reveal = 1,
    direction = 1,
    frame = 0,
    timer = 0,
    generation = 0;
  let gesture: {
    id: number;
    x: number;
    angle: number;
    choose: boolean;
  } | null = null;
  let entryHeight = 0,
    entryTop = 0,
    restHeight = 0,
    restTop = 0;

  function measure() {
    const gutter = Math.min(48, Math.max(21, root.clientWidth * 0.05));
    entryHeight = Math.max(
      document.documentElement.clientHeight,
      panel.offsetHeight + gutter * 2,
    );
    entryTop = (entryHeight - panel.offsetHeight) / 2;
    const scale = 900 / (900 + 382);
    restTop = gutter;
    restHeight =
      gutter +
      panel.offsetHeight * 0.25 * (1 - scale) +
      scale * (stage.offsetTop + stage.offsetHeight - gutter * 1.1);
  }
  function position(t: number) {
    reveal = t;
    const recess = ease(t),
      page = ease(clamp((t - 0.11) / 0.8)),
      byline = ease(clamp((t - 0.06) / 0.71));
    const unfolding = clamp((t - 0.035) / 0.88);
    root.style.setProperty("--surface-depth", String(1 - recess));
    panel.style.setProperty(
      "--panel-top",
      entryTop + (restTop - entryTop) * recess + "px",
    );
    // Flatten the final frame. WebKit can paint an image outside its measured
    // bounds when an offscreen depth transform survives the animation.
    panel.style.transform =
      t === 1
        ? `scale(${900 / (900 + 382)}) translateY(${-restTop * 1.1}px)`
        : `perspective(900px) translate3d(0,${-restTop * 1.1 * recess}px,${-382 * recess}px) rotateX(${-6 * Math.sin(Math.PI * recess)}deg)`;
    foyer.style.height =
      entryHeight + (restHeight - entryHeight) * recess + "px";
    fold.style.gridTemplateRows = 1 - (1 - unfolding) ** 2 + "fr";
    signature.style.opacity = String(byline);
    signature.style.transform = `translateY(${16 * (1 - byline)}px)`;
    sections.style.opacity = String(page);
    sections.style.transform =
      page === 1 ? "" : `translateY(${48 * (1 - page)}px)`;
  }
  function cancel() {
    generation++;
    cancelAnimationFrame(frame);
    clearTimeout(timer);
    gesture = null;
  }
  function rememberTurn() {
    try {
      sessionStorage.setItem(completionKey, "1");
    } catch {
      /* Still usable for this visit. */
    }
  }
  function settle(remember = false) {
    cancel();
    angle = 1;
    delete document.documentElement.dataset.entrancePending;
    root.dataset.phase = "revealed";
    fold.inert = false;
    fold.removeAttribute("aria-hidden");
    canvas.hidden = true;
    delete root.dataset.rendering;
    replay.hidden = false;
    position(1);
    if (remember) {
      rememberTurn();
      status.textContent = "Made by Sai. The portfolio is now open.";
      if (
        document.activeElement === turn ||
        document.activeElement === document.body
      ) {
        find("#about-title").focus({ preventScroll: true });
      }
    }
  }
  function renderAngle() {
    try {
      draw?.(angle);
    } catch {
      settle();
    }
  }
  async function start() {
    cancel();
    const run = generation;
    angle = 0;
    direction = 1;
    measure();
    position(0);
    root.dataset.phase = "idle";
    replay.hidden = true;
    fold.inert = true;
    fold.setAttribute("aria-hidden", "true");
    delete document.documentElement.dataset.entrancePending;
    if (motion.matches) {
      settle();
      return;
    }
    try {
      if (!draw) {
        timer = window.setTimeout(() => settle(), 4500);
        const module = await import("./sculpture.js");
        if (run !== generation) return;
        clearTimeout(timer);
        draw = module.createSculpture(canvas);
      }
      if (run !== generation) return;
      canvas.hidden = false;
      canvas.setAttribute(
        "aria-label",
        "A cobalt sculpture spelling MADE YOU.",
      );
      renderAngle();
      if (root.dataset.phase !== "revealed") root.dataset.rendering = "";
    } catch {
      settle();
    }
  }
  function animate(
    duration: number,
    update: (t: number) => void,
    done: () => void,
  ) {
    const startTime = performance.now(),
      run = generation;
    function tick(now: number) {
      if (generation !== run) return;
      const t = clamp((now - startTime) / duration);
      update(t);
      if (generation !== run) return;
      if (t < 1) frame = requestAnimationFrame(tick);
      else {
        frame = 0;
        done();
      }
    }
    frame = requestAnimationFrame(tick);
  }
  function hold() {
    gesture = null;
    angle = 1;
    root.dataset.phase = "holding";
    rememberTurn();
    renderAngle();
    if (root.dataset.phase === "revealed") return;
    canvas.setAttribute("aria-label", "The sculpture spells LOOK.");
    status.textContent = "LOOK.";
    timer = window.setTimeout(() => {
      root.dataset.phase = "revealing";
      animate(1760, position, () => settle(true));
    }, 390);
  }
  function finish() {
    if (!["idle", "turning"].includes(root.dataset.phase ?? "") || frame)
      return;
    if (!draw || motion.matches) {
      settle(true);
      return;
    }
    root.dataset.phase = "turning";
    gesture = null;
    const from = angle;
    animate(
      Math.max(150, 980 * (1 - from)),
      (t) => {
        angle = from + (1 - from) * ease(t);
        renderAngle();
      },
      hold,
    );
  }
  turn.addEventListener("click", finish);
  replay.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "instant" });
    void start();
    if (!turn.hidden) turn.focus({ preventScroll: true });
  });
  canvas.addEventListener("pointerdown", (e) => {
    if (
      !e.isPrimary ||
      e.button !== 0 ||
      !["idle", "turning"].includes(root.dataset.phase ?? "")
    )
      return;
    cancelAnimationFrame(frame);
    frame = 0;
    gesture = { id: e.pointerId, x: e.clientX, angle, choose: angle === 0 };
    canvas.setPointerCapture(e.pointerId);
  });
  function drag(e: PointerEvent) {
    if (!gesture || gesture.id !== e.pointerId) return;
    const distance = e.clientX - gesture.x;
    if (gesture.choose) {
      if (Math.abs(distance) < 3) return;
      direction = Math.sign(distance);
      gesture.choose = false;
    }
    angle = clamp(
      gesture.angle + (direction * distance) / (canvas.clientWidth * 0.43),
    );
    root.dataset.phase = "turning";
    if (angle >= 1) hold();
    else renderAngle();
  }
  canvas.addEventListener("pointermove", drag);
  canvas.addEventListener("pointerup", (e) => {
    if (!gesture || gesture.id !== e.pointerId) return;
    drag(e);
    gesture = null;
    if (angle >= 84 / 90 && angle < 1) finish();
  });
  canvas.addEventListener("lostpointercapture", () => {
    gesture = null;
  });
  canvas.addEventListener("webglcontextlost", () => {
    draw = undefined;
    settle();
  });
  motion.addEventListener("change", () => {
    if (motion.matches) settle();
  });
  window.addEventListener("hashchange", () => {
    if (!location.hash || root.dataset.phase === "revealed") return;
    settle();
    document.getElementById(location.hash.slice(1))?.scrollIntoView();
  });
  const resize = () => {
    measure();
    position(reveal);
    if (!canvas.hidden) renderAngle();
  };
  new ResizeObserver(resize).observe(stage);
  window.addEventListener("resize", resize);
  measure();
  if (
    document.documentElement.hasAttribute("data-entrance-pending") &&
    !location.hash
  )
    void start();
  else settle();
}
