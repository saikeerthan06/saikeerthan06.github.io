const orbitDuration = 2360;
const revealDuration = 1290;
const duration = orbitDuration + revealDuration;
const progress = (time: number, start: number, end: number) =>
  Math.max(0, Math.min(1, (time - start) / (end - start)));
function ease(t: number) {
  return t * t * (3 - 2 * t);
}

export function initEntrance(root: HTMLElement) {
  const find = <T extends HTMLElement>(selector: string) => root.querySelector<T>(selector)!;
  const control = find<HTMLButtonElement>(".entrance-control");
  const label = find(".entrance-control span");
  const stage = find(".universe");
  const orbit = find(".orbits");
  const objects = [...orbit.querySelectorAll<HTMLElement>("[data-orbiter]")];
  const name = find(".intro-name");
  const sections = find("#portfolio-sections");
  const portrait = find(".portrait-frame");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const html = document.documentElement;
  let animation = 0;
  let deadline = 0;
  let started = 0;
  let radiusX = 0, radiusY = 0;
  let dx = 0, dy = 0, initialScale = 1;
  const playing = () => root.dataset.phase === "orbiting";

  function measure() {
    radiusX = orbit.offsetWidth / 2;
    radiusY = orbit.offsetHeight / 2;
    // Measure the resting position without interrupting a flight on resize.
    const transform = portrait.style.transform;
    portrait.style.transform = "none";
    const target = portrait.getBoundingClientRect();
    portrait.style.transform = transform;
    const viewport = stage.getBoundingClientRect();
    dx = viewport.left + viewport.width / 2 - (target.left + target.width / 2);
    dy = viewport.top + viewport.height / 2 - (target.top + target.height / 2);
    initialScale = Math.min(292, viewport.height * .39, viewport.width * .42) / target.width;
  }

  function draw(ms: number) {
    // Keep the orbit moving at full speed until the portrait reveal begins.
    const reveal = ms - orbitDuration;
    const collapse = ease(progress(reveal, 30, 690));
    const angle = -.79 + ms * .00056 + collapse * .79;
    const enter = 1 - (1 - progress(ms, 0, 480)) ** 3;
    const radius = (.87 + .13 * enter) * (1 - collapse);
    orbit.style.transform = `scale(${radius})`;
    orbit.style.opacity = String(1 - ease(progress(reveal, 430, 660)));
    objects.forEach((item, index) => {
      const phase = angle + index * 2 * Math.PI / objects.length;
      const x = Math.cos(phase) * radiusX, y = Math.sin(phase) * radiusY;
      const depth = Math.sin(phase);
      const appear = 1 - (1 - progress(ms, 35 * index, 410 + 35 * index)) ** 3;
      const size = (.96 + .12 * depth) * (.62 + .38 * appear);
      const tilt = 9 + Math.sin(phase * 2 + ms * .002) * 9;
      item.style.opacity = String(appear);
      item.style.transform = `translate(-50%,-50%) translate3d(${x}px,${y}px,0) rotate(${tilt}deg) scale(${size})`;
    });
    const vanish = ease(progress(reveal, 0, 360));
    name.style.transform = `scale(${.96 + .04 * enter - .24 * vanish})`;
    name.style.opacity = String(1 - vanish);

    if (reveal < 380) return;
    const appear = 1 - (1 - progress(reveal, 380, 780)) ** 3;
    const move = ease(progress(reveal, 660, 1150));
    const scale = initialScale * appear * (1 - move) + move;
    portrait.style.opacity = String(Math.min(1, appear * 2));
    portrait.style.transform = `translate(${dx * (1 - move)}px,${dy * (1 - move)}px) scale(${scale})`;
    stage.style.opacity = String(1 - ease(progress(reveal, 630, 1000)));
    root.style.setProperty("--arrived", String(ease(progress(reveal, 780, 1230))));
    root.style.setProperty("--details", String(ease(progress(reveal, 1080, revealDuration))));
  }

  function finish() {
    if (!playing()) return;
    cancelAnimationFrame(animation);
    clearTimeout(deadline);
    root.dataset.phase = "revealed";
    root.style.removeProperty("--arrived");
    root.style.removeProperty("--details");
    portrait.style.removeProperty("transform");
    portrait.style.removeProperty("opacity");
    sections.inert = false;
    label.textContent = "Replay entrance";
    try {
      sessionStorage.setItem("sai.entrance.v2", "1");
    } catch { /* The page also works with storage disabled. */ }
  }

  function tick(now: number) {
    if (now - started >= duration) return finish();
    draw(now - started);
    animation = requestAnimationFrame(tick);
  }

  function start() {
    delete html.dataset.entrancePending;
    root.dataset.phase = "orbiting";
    sections.inert = true;
    label.textContent = "Skip entrance";
    stage.style.opacity = "1";
    measure();
    started = performance.now();
    // An explicit replay with reduced motion is a still, dismissed by the visitor.
    if (reduced.matches) return draw(800);
    // A backgrounded or busy browser can suspend animation frames mid-orbit.
    // Release the page on schedule even if the last frame never arrives.
    deadline = window.setTimeout(finish, duration);
    tick(started);
  }

  control.hidden = false;
  control.addEventListener("click", () => {
    if (playing()) return finish();
    window.scrollTo({ top: 0, behavior: "instant" });
    start();
  });
  stage.addEventListener("click", finish);
  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") finish();
  });
  window.addEventListener("wheel", finish, { passive: true });
  window.addEventListener("touchmove", finish, { passive: true });
  window.addEventListener("scroll", () => { if (window.scrollY > 0) finish(); });
  window.addEventListener("hashchange", finish);
  window.addEventListener("pagehide", finish);
  reduced.addEventListener("change", finish);
  window.addEventListener("resize", () => {
    if (!playing()) return;
    measure();
    if (reduced.matches) draw(800);
  });

  if (html.hasAttribute("data-entrance-pending") && !location.hash && !window.scrollY && !reduced.matches) start();
  else delete html.dataset.entrancePending;
}
