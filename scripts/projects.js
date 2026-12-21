import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const site = "https://aaryandeveloper.github.io/aryan-portfolio/";
const read = (file) => readFileSync(file, "utf8");
const projects = JSON.parse(read("src/projects.json"));
const num = (i) => String(i + 1).padStart(2, "0");
const escape = (text) =>
  text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const tags = (items) =>
  items.map((t) => `<span class="project-tag">${escape(t)}</span>`).join("");
const domain = (p) => new URL(p.url).hostname.replace(/^www\./, "");
const arrow = `<span aria-hidden="true">↗</span>`;
const icon = `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 4H4v5m11-5h5v5M9 20H4v-5m11 5h5v-5"/></svg>`;
const visit = (p, cls) =>
  `<a class="${cls}" href="${escape(p.url)}" target="_blank" rel="noopener noreferrer" aria-label="Visit website for ${escape(p.name)} (opens in a new tab)">Visit website ${arrow}</a>`;

// Width descriptors keep the original desktop screenshot available for zoom.
function preview(p, detail) {
  const root = "/previews/" + p.slug + "-";
  const sizes = detail
    ? "(min-width: 1400px) 658px, (min-width: 940px) 47vw, 88vw"
    : "(min-width: 1050px) min(35vw, 464px), (min-width: 720px) 36vw, 88vw";
  return `<span class="screen${p.cropHero ? " hero-crop" : ""}" style="view-transition-name:shot-${p.slug}">
 <span class="address" aria-hidden="true"><i></i>${domain(p)} <b>${detail ? icon : "→"}</b></span>
 <span class="viewport"><img src="${root}800.webp" srcset="${root}480.webp 480w, ${root}800.webp 800w, ${root}1440.webp 1440w" sizes="${sizes}" width="1440" height="${p.height || 900}" alt="${escape(p.name)} homepage" ${detail ? 'fetchpriority="high" decoding="async"' : 'loading="lazy" decoding="async"'} /></span></span>`;
}
function card(p, i) {
  const name = escape(p.name);
  const href = "./projects/" + p.slug + "/";
  return `<article class="project-card featured reveal" data-categories="${p.categories}">
 <a href="${href}" class="cover" tabindex="-1" aria-label="${domain(p)} project details">${preview(p, false)}</a>
 <div class="project-body">
 <div class="project-num">${num(i)} / ${escape(p.category)}</div>
 <h3 class="project-title"><a href="${href}" class="detail-link">${name} <span aria-hidden="true">→</span></a></h3>
 <p class="project-desc">${escape(p.summary)}</p>
 <div class="project-tags">${tags(p.tags)}</div>
 <div class="project-actions">
 ${p.study ? `<a class="study-link" href="#${p.study}" aria-label="Case study for ${name}">Case study</a>` : `<a href="${href}" class="read-more" aria-label="Project details for ${name}">Project details</a>`}
 ${visit(p, "visit")}
 </div></div></article>`;
}
function detail(p, i) {
  const name = escape(p.name);
  const title = name + " | Projects by Aryan Bhatt";
  const url = site + "projects/" + p.slug + "/";
  const image = "previews/" + p.slug + "-1440.webp";
  const prev = projects.at(i - 1);
  const next = projects[(i + 1) % projects.length];
  const description = escape(p.intro);
  const art = read("src/art/" + p.slug + ".svg");
  return `<!doctype html><html lang="en"><head>
 <meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" />
 <title>${title}</title>
 <meta name="description" content="${description}" />
 <link rel="canonical" href="${url}" /><link rel="icon" href="/favicon.svg" />
 <meta name="theme-color" content="#000000" />
 <meta property="og:type" content="article" /><meta property="og:title" content="${title}"/>
 <meta property="og:description" content="${description}" /><meta property="og:url" content="${url}" />
 <meta property="og:image" content="${site + image}" /><meta property="og:image:alt" content="${name} homepage" />
 <meta name="twitter:card" content="summary_large_image" />
 <!-- early-load -->
 <link rel="stylesheet" href="/src/css/main.css"/><link rel="stylesheet" href="/src/css/project.css"/>
 </head>
 <body class="detail">
 <a class="skip-link" href="#main-content">Skip to main content</a>
 <header><nav aria-label="Main navigation">
 <a class="logo" href="../../" aria-label="AB. Aryan Bhatt home">AB<span>.</span></a>
 <a class="back" href="../../#projects"><span aria-hidden="true">←</span> Projects</a>
 <!-- theme --><a class="btn hire" href="../../#contact">Hire Me</a>
 </nav></header>
 <main id="main-content">
 <div class="work-hero">
 <div class="brief">
 <p class="work-label"><span>${num(i)} / ${projects.length}</span>${escape(p.category)}</p>
 <h1>${name}<span>.</span></h1>
 <p class="lead">${description}</p>
 <div class="work-actions">${visit(p, "btn")}
 ${p.study ? `<a class="case-action" href="../../#${p.study}">Read case study <span aria-hidden="true">→</span></a>` : ""}
 </div>
 </div>
 <div class="stage">
 <a class="expand" href="../../${image}" aria-label="Enlarge ${domain(p)} homepage screenshot">${preview(p, true)}</a>
 </div>
 </div>
 <section class="breakdown" aria-labelledby="overview">
 <div class="overview">
 <p class="section-eyebrow">/ Behind the build</p><h2 id="overview">Project overview</h2>
 ${p.role ? `<p class="contribution"><strong>My role</strong> · ${escape(p.role)}</p>` : ""}
 <div class="project-tags">${tags(p.tags)}</div>
 <div class="drawing" aria-hidden="true">${art}</div>
 </div>
 <div class="chapters">${p.sections.map((s, n) => `<div class="chapter"><span aria-hidden="true">${num(n)}</span><div><h3>${escape(s.heading)}</h3><p>${escape(s.text)}</p></div></div>`).join("")}</div>
 </section>
 <nav class="siblings" aria-label="More projects">
 <a rel="prev" href="../${prev.slug}/"><small><span aria-hidden="true">←</span> Previous project</small>${escape(prev.name)}</a>
 <a rel="next" href="../${next.slug}/"><small>Next project <span aria-hidden="true">→</span></small>${escape(next.name)}</a></nav>
 </main>
 <footer><a class="logo" href="../../" aria-label="AB. Aryan Bhatt home">AB<span>.</span></a>
 <a class="case-action" href="../../#projects">All projects</a><a href="../../#contact" class="btn hire">Get in touch</a>
 <!-- whatsapp --></footer>
 <dialog aria-label="${name} homepage screenshot"><form method="dialog"><span>${domain(p)}</span><button aria-label="Close screenshot" autofocus>×</button></form></dialog>
 <script type="module" src="/src/js/project.js"></script>
 </body></html>`;
}

// Emit real entry points so refreshing a nested GitHub Pages URL needs no router.
export function entries() {
  const input = [resolve("index.html")];
  const slugs = new Set();
  for (const [i, p] of projects.entries()) {
    if (
      !/^[a-z0-9-]+$/.test(p.slug) ||
      slugs.has(p.slug) ||
      new URL(p.url).protocol !== "https:"
    )
      throw Error("Invalid project " + p.slug);
    slugs.add(p.slug);
    const dir = resolve("projects", p.slug);
    mkdirSync(dir, { recursive: true });
    const file = resolve(dir, "index.html");
    writeFileSync(file, detail(p, i));
    input.push(file);
  }
  return input;
}

export function portfolio() {
  const preload = [700, 400, 600]
    .map(
      (weight) =>
        `<link rel="preload" href="/fonts/${weight}.woff2" as="font" type="font/woff2" crossorigin>`,
    )
    .join("");
  const early =
    preload +
    `<script>document.documentElement.classList.add('js');try{if(localStorage.getItem('theme')==='dark')document.documentElement.classList.add('dark')}catch{}</script>`;
  return {
    name: "portfolio",
    transformIndexHtml: {
      order: "pre",
      handler(html) {
        return html
          .replace("<!-- project-cards -->", () => projects.map(card).join(""))
          .replace("<!-- early-load -->", early)
          .replace("<!-- theme -->", read("src/partials/theme.html"))
          .replace("<!-- whatsapp -->", read("src/partials/whatsapp.html"))
          .split(/(<pre\b[^>]*>[\s\S]*?<\/pre>)/gi)
          .map((s, i) => (i % 2 ? s : s.replace(/\n\s*/g, " ")))
          .join("");
      },
    },
  };
}
