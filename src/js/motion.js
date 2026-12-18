import artwork from "./engine.svg?raw";

export function setupMotion() {
  const scene = document.querySelector(".machine");
  const replay = scene.querySelector(".replay");
  const preference = matchMedia("(prefers-reduced-motion: reduce)");
  if (!Element.prototype.animate || !window.IntersectionObserver) return;
  // Only the bundled local SVG is parsed here.
  const svg = new DOMParser().parseFromString(
    artwork,
    "image/svg+xml",
  ).documentElement;
  if (svg.localName !== "svg") return;
  scene.prepend(svg);
  const layers = [...svg.querySelectorAll(".layer")];
  const arcs = [];
  // Follow the projected bevel of each plate with a moving edge highlight.
  layers.forEach((layer, i) => {
    const edge = document.createElementNS(svg.namespaceURI, "use");
    edge.setAttribute("href", "#plate");
    edge.setAttribute("fill", "none");
    edge.setAttribute("stroke", i === 1 ? "white" : "#ff1227");
    edge.setAttribute("stroke-width", "3");
    edge.setAttribute("stroke-dasharray", "124 890");
    edge.setAttribute("opacity", "0");
    layer.firstElementChild.append(edge);
    arcs.push(edge);
  });
  function play() {
    if (preference.matches) return;
    svg.getAnimations({ subtree: true }).forEach((a) => a.cancel());
    layers.forEach((layer, i) => {
      const side = 1 - i;
      layer.animate(
        [
          {
            transform:
              "translate(" +
              side * 130 +
              "px," +
              -side * 80 +
              "px) scale(.36) rotate(" +
              side * 32 +
              "deg)",
            opacity: 0,
          },
          {
            transform:
              "translate(0px," + -side * 82 + "px) scale(.91) rotate(0deg)",
            opacity: 1,
            offset: 0.38,
          },
          {
            transform: "translate(0px," + side * 18 + "px) scale(1.02)",
            offset: 0.76,
          },
          { transform: "none", opacity: 1 },
        ],
        {
          duration: 1620,
          delay: i * 155,
          fill: "backwards",
          easing: "cubic-bezier(.25,.7,.32,1)",
        },
      );
      arcs[i].animate(
        { strokeDashoffset: [0, -1014], opacity: [0, 1, 1, 0] },
        { duration: 1550, delay: 930 + i * 190 },
      );
    });
    svg
      .querySelectorAll(".trace")
      .forEach((line) =>
        line.animate(
          {
            strokeDasharray: ["0 850", "850 0"],
            stroke: ["#ff1227", "#ff1227", "#8d9297"],
            strokeWidth: [3, 2, 0.8],
          },
          { duration: 2100, easing: "ease-out" },
        ),
      );
    svg
      .querySelectorAll("circle")
      .forEach((node, i) =>
        node.animate(
          { r: ["2px", "8px", "3px"], fill: ["#ff1227", "#ffffff", "#ff1227"] },
          { delay: 1400 + i * 85, duration: 710 },
        ),
      );
    svg
      .querySelectorAll(
        ".lid path[stroke-linecap], .lid g[stroke-linecap] path",
      )
      .forEach((path) =>
        path.animate(
          { strokeDasharray: ["0 180", "180 0"] },
          { delay: 1040, duration: 780, fill: "backwards" },
        ),
      );
  }
  function center() {
    scene.style.setProperty("--dx", "0px");
    scene.style.setProperty("--dy", "0px");
  }
  scene.addEventListener("pointermove", (event) => {
    if (preference.matches || event.pointerType !== "mouse") return;
    const box = scene.getBoundingClientRect();
    scene.style.setProperty(
      "--dx",
      ((event.clientX - box.left) / box.width - 0.5) * 42 + "px",
    );
    scene.style.setProperty(
      "--dy",
      ((event.clientY - box.top) / box.height - 0.5) * 38 + "px",
    );
  });
  scene.addEventListener("pointerleave", center);
  replay.onclick = play;
  const observer = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting) {
        play();
        observer.disconnect();
      }
    },
    { threshold: 0.32 },
  );
  function sync() {
    replay.hidden = preference.matches;
    observer.disconnect();
    center();
    if (preference.matches)
      svg.getAnimations({ subtree: true }).forEach((a) => a.cancel());
    else observer.observe(scene);
  }
  preference.addEventListener("change", sync);
  sync();
}
