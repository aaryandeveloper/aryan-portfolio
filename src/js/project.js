import { setupTheme } from "./theme.js";
setupTheme();

const link = document.querySelector(".expand");
const dialog = document.querySelector("dialog");
if (dialog.showModal) {
  link.setAttribute("aria-haspopup", "dialog");
  link.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)
      return;
    event.preventDefault();
    if (!dialog.querySelector("img")) {
      const img = new Image();
      img.alt = link.querySelector("img").alt;
      img.src = link.href;
      const box = document.createElement("div");
      box.className = "zoom-view";
      const zoom = document.createElement("button");
      zoom.type = "button";
      zoom.setAttribute("aria-label", "Show screenshot at full resolution");
      zoom.setAttribute("aria-pressed", "false");
      zoom.addEventListener("click", () =>
        zoom.setAttribute(
          "aria-pressed",
          String(zoom.getAttribute("aria-pressed") !== "true"),
        ),
      );
      zoom.append(img);
      box.append(zoom);
      dialog.append(box);
      dialog.addEventListener("close", () => {
        zoom.setAttribute("aria-pressed", "false");
        box.scrollTo(0, 0);
      });
    }
    dialog.showModal();
  });
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
}
if (
  "IntersectionObserver" in window &&
  matchMedia("(prefers-reduced-motion:no-preference)").matches
) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add(
            entry.target.matches(".drawing") ? "tracing" : "seen",
          );
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.15 },
  );
  document
    .querySelectorAll(".chapter,.drawing,.siblings")
    .forEach((el) => observer.observe(el));
}
