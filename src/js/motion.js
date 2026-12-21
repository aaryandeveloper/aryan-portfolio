// Animate entire plates and their highlights instead of repainting individual
// paths, dashes and LEDs on every frame.
function assemble(svg) {
  svg
    .getAnimations({ subtree: true })
    .forEach((animation) => animation.cancel());
  svg.querySelectorAll(".layer").forEach((layer, i) => {
    const side = 1 - i;
    layer.animate(
      [
        {
          transform: `translate(${side * 72}px, ${-side * 87}px) rotate(${side * 15}deg) scale(.72)`,
          opacity: 0.55,
        },
        {
          transform: `translate(0, ${side * 24}px) rotate(0deg) scale(1.01)`,
          opacity: 1,
          offset: 0.56,
        },
        { transform: "none", opacity: 1 },
      ],
      {
        duration: 1220,
        delay: i * 115,
        fill: "backwards",
        easing: "cubic-bezier(.25,.7,.32,1)",
      },
    );
  });
  svg
    .querySelector(".circuit")
    .animate(
      { opacity: [0.12, 0.9, 0.48] },
      { duration: 1450, easing: "ease-out" },
    );
  svg
    .querySelector(".glow")
    .animate(
      { opacity: [0, 1, 0.45, 1] },
      { duration: 1120, delay: 210, fill: "backwards" },
    );
  svg
    .querySelector(".code-mark")
    .animate(
      { opacity: [0, 1] },
      { duration: 410, delay: 630, fill: "backwards" },
    );
}

export function setupMotion() {
  const scene = document.querySelector(".machine");
  if (!scene || !Element.prototype.animate || !window.IntersectionObserver)
    return;
  const replay = scene.querySelector(".replay");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const desktop = matchMedia("(min-width: 800px)");
  let svg;
  let loading = false;
  let frame;

  async function play() {
    if (reduced.matches || loading) return;
    observer.disconnect();
    if (!svg) {
      // Keep the WebP visible until the local module is ready. On small
      // screens and metered connections this load requires an explicit tap.
      loading = true;
      try {
        const { default: markup } = await import("./engine.svg?raw");
        if (reduced.matches) return;
        svg = new DOMParser().parseFromString(
          markup,
          "image/svg+xml",
        ).documentElement;
        scene.prepend(svg);
      } catch {
        // A missing chunk (for example after a redeploy) leaves a usable poster.
        replay.hidden = true;
        return;
      } finally {
        loading = false;
      }
    }
    assemble(svg);
  }

  function center() {
    cancelAnimationFrame(frame);
    scene.style.removeProperty("--dx");
    scene.style.removeProperty("--dy");
  }

  scene.addEventListener("pointermove", (event) => {
    if (!svg || event.pointerType !== "mouse") return;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const box = scene.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width - 0.5;
      const y = (event.clientY - box.top) / box.height - 0.5;
      scene.style.setProperty("--dx", x * 42 + "px");
      scene.style.setProperty("--dy", y * 38 + "px");
    });
  });
  scene.addEventListener("pointerleave", center);
  replay.addEventListener("click", play);

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.intersectionRatio >= 0.32 && desktop.matches) play();
    },
    { threshold: 0.32 },
  );

  function sync() {
    replay.hidden = reduced.matches;
    observer.disconnect();
    center();
    if (reduced.matches) {
      svg?.remove();
      svg = undefined;
    } else if (desktop.matches && !navigator.connection?.saveData && !svg) {
      observer.observe(scene);
    }
  }
  reduced.addEventListener("change", sync);
  desktop.addEventListener("change", sync);
  sync();
}
