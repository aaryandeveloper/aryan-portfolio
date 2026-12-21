export function setupTheme() {
  const root = document.documentElement;
  const theme = document.querySelector("#theme");
  theme.hidden = false;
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
}
