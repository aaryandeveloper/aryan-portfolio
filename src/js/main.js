import { setupMotion } from "./motion.js";
const root = document.documentElement;
const find = (selector) => document.querySelector(selector);
const menu = find("#menu");
const theme = find("#theme");
const links = [...document.querySelectorAll("#links a")];
const progress = find("#scroll-progress");
const sections = links.map((link) => find(link.hash));
root.classList.add("js");
menu.hidden = theme.hidden = false;
function setMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
}
menu.onclick = () => setMenu(menu.getAttribute("aria-expanded") !== "true");
document.addEventListener("click", (e) => {
  if (!menu.contains(e.target)) setMenu(false);
});
document.addEventListener("focusin", (e) => {
  if (!e.target.closest("header nav")) setMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menu.focus();
  }
});
function setTheme(dark) {
  root.classList.toggle("dark", dark);
  theme.setAttribute("aria-pressed", String(dark));
}
try {
  setTheme(localStorage.getItem("theme") === "dark");
} catch {
  /* Storage is optional. */
}
theme.onclick = () => {
  setTheme(!root.classList.contains("dark"));
  try {
    localStorage.setItem(
      "theme",
      root.classList.contains("dark") ? "dark" : "light",
    );
  } catch {
    /* Storage is optional. */
  }
};
function setupProjectList() {
  const grid = find("#project-list");
  const cards = Array.from(grid.children);
  const filters = find("#project-filters");
  const buttons = Array.from(filters.querySelectorAll("button"));
  const toggle = find("#project-toggle");
  const status = find("#project-count");
  const limit = 6;
  const motion = matchMedia("(prefers-reduced-motion: no-preference)");
  let selected = buttons[0];
  let matches = cards;
  const results = new Map(
    buttons.map((button) => {
      const key = button.dataset.filter;
      const group =
        key === "all"
          ? cards
          : cards.filter((card) =>
              card.dataset.categories?.split(" ").includes(key),
            );
      button.querySelector("span").textContent = group.length;
      return [button, group];
    }),
  );

  function render(expanded, animate = false) {
    const visible = expanded ? matches : matches.slice(0, limit);
    for (const card of cards) {
      card.hidden = !visible.includes(card);
      card.classList.toggle(
        "wide-project",
        visible.length % 3 === 1 && card === visible.at(-1),
      );
    }
    toggle.hidden = matches.length <= limit;
    toggle.setAttribute("aria-expanded", String(expanded));
    toggle.querySelector("span").textContent = expanded
      ? "Show Less"
      : "View All Projects";
    const label = selected.firstChild.textContent.trim();
    status.textContent =
      label +
      " · Showing " +
      visible.length +
      " of " +
      matches.length +
      (matches.length === 1 ? " project" : " projects");
    if (animate && motion.matches && grid.animate) {
      visible.forEach((card, i) => {
        card
          .getAnimations()
          .filter((a) => a.id === "filter-reveal")
          .forEach((a) => a.cancel());
        card.animate(
          [
            { opacity: 0.35, translate: "0 16px", scale: ".985" },
            { opacity: 1, translate: "0 0", scale: "1" },
          ],
          {
            id: "filter-reveal",
            duration: 440,
            delay: i * 48,
            fill: "backwards",
            easing: "cubic-bezier(.2,.75,.25,1)",
          },
        );
      });
    }
  }

  for (const button of buttons) {
    button.addEventListener("click", () => {
      if (button === selected) return;
      const from = selected.getBoundingClientRect();
      const to = button.getBoundingClientRect();
      selected.setAttribute("aria-pressed", "false");
      selected = button;
      selected.setAttribute("aria-pressed", "true");
      matches = results.get(selected);
      render(false, true);
      if (motion.matches && selected.animate) {
        // Travel along a row, but never sweep across other controls on a wrapped layout.
        const offset =
          Math.abs(from.top - to.top) < 2 ? (from.left - to.left) * 0.12 : 0;
        selected.animate(
          [
            { transform: "translateX(" + offset + "px) scale(.95)" },
            { transform: "none" },
          ],
          { duration: 330, easing: "cubic-bezier(.2,.85,.35,1.3)" },
        );
      }
      updateScroll();
    });
  }
  filters.hidden = false;
  render(false);
  toggle.addEventListener("click", () => {
    const expanding = toggle.getAttribute("aria-expanded") === "false";
    render(expanding);
    const target = expanding ? matches[limit] : toggle;
    if (expanding) target.tabIndex = -1;
    target.focus({ preventScroll: true });
    target.scrollIntoView({
      block: expanding ? "start" : "center",
      behavior: expanding ? "auto" : "instant",
    });
    updateScroll();
  });
}
setupProjectList();

let active = -1;
function updateScroll() {
  const distance = root.scrollHeight - innerHeight;
  progress.style.transform =
    "scaleX(" + Math.min(1, Math.max(0, scrollY / (distance || 1))) + ")";
  const index =
    scrollY >= distance - 1
      ? sections.length - 1
      : Math.max(
          0,
          sections.reduce(
            (current, section, i) =>
              section.getBoundingClientRect().top <= 110 ? i : current,
            0,
          ),
        );
  if (index !== active) {
    links[active]?.removeAttribute("aria-current");
    links[index].setAttribute("aria-current", "location");
    active = index;
  }
}
window.addEventListener("scroll", updateScroll, { passive: true });
window.addEventListener("resize", updateScroll);
requestAnimationFrame(updateScroll);
if ("IntersectionObserver" in window) {
  // Stagger related items independently inside each section.
  for (const selector of [".skill-tags", ".contact-info", ".contact-form"]) {
    document.querySelectorAll(selector).forEach((group) => {
      group
        .querySelectorAll(".skill-tag, .contact-item, .form-input")
        .forEach((item, index) => item.style.setProperty("--order", index));
    });
  }
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries)
      if (entry.isIntersecting) {
        entry.target.classList.add("seen");
        observer.unobserve(entry.target);
      }
  });
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

const form = find("#contact-form");
const statusBox = form.querySelector("[role=status]");
const submit = form.querySelector("[type=submit]");
const fields = [...form.querySelectorAll(".form-input")];
function validate(field) {
  const min = field.tagName === "TEXTAREA" ? 10 : 1;
  field.setCustomValidity(
    field.value.trim().length < min
      ? min === 1
        ? "Please fill in this field."
        : "Please enter at least 10 characters."
      : "",
  );
}
fields.forEach((field) => (field.oninput = () => validate(field)));
form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (submit.disabled) return;
  fields.forEach(validate);
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  if (data.get("_honey")) {
    statusBox.textContent = "Submission blocked. Please email me directly.";
    return;
  }
  const controller = new AbortController();
  // Allow for slow provider connections without retrying a potentially delivered POST.
  const timeout = setTimeout(() => controller.abort(), 45000);
  const delayNotice = setTimeout(() => {
    statusBox.textContent = "Still waiting for FormSubmit. Please keep this page open.";
  }, 8000);
  submit.disabled = true;
  fields.forEach((field) => (field.readOnly = true));
  statusBox.textContent = "Sending your message…";
  try {
    const endpoint = new URL(form.action);
    endpoint.pathname = "/ajax" + endpoint.pathname;
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: data,
      signal: controller.signal,
    });
    const result = await response.json();
    if (
      !response.ok ||
      ![true, "true"].includes(result.success) ||
      /activat|confirm your email|verify/i.test(result.message || "")
    ) {
      statusBox.textContent =
        "Submission could not be confirmed. Please email me directly.";
      return;
    }
    form.reset();
    statusBox.textContent = "Thanks! FormSubmit accepted your message.";
  } catch (error) {
    statusBox.textContent =
      (error.name === "AbortError"
        ? "The request timed out. Delivery is uncertain."
        : "No confirmation received.") +
      " Your message is still here. You can email me directly.";
  } finally {
    clearTimeout(delayNotice);
    clearTimeout(timeout);
    submit.disabled = false;
    fields.forEach((field) => (field.readOnly = false));
  }
});

setupMotion();
// Fragment links still reach all three articles when scripting is unavailable.
function setupStudies() {
  const nav = find(".study-nav");
  const choices = [...nav.querySelectorAll("a")];
  const panels = choices.map((link) => find(link.hash));
  function show(choice) {
    choices.forEach((link, index) => {
      panels[index].hidden = link !== choice;
      if (link === choice) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  }
  function followHash() {
    const choice = choices.find((link) => link.hash === location.hash);
    if (!choice) return;
    show(choice);
    choice.focus({ preventScroll: true });
    nav.scrollIntoView({ block: "start", behavior: "instant" });
  }
  show(choices[0]);
  if (location.hash.startsWith("#case-")) followHash();
  window.addEventListener("hashchange", followHash);
  for (const link of document.querySelectorAll(".study-nav a, .study-link")) {
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.shiftKey || event.metaKey || event.altKey)
        return;
      event.preventDefault();
      if (location.hash !== link.hash) history.pushState(null, "", link.hash);
      const choice = choices.find((item) => item.hash === link.hash);
      show(choice);
      if (!nav.contains(link)) {
        choice.focus({ preventScroll: true });
        nav.scrollIntoView({ block: "start" });
      }
      updateScroll();
    });
  }
}
setupStudies();
