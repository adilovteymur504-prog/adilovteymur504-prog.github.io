/* ==========================================================================
   main.js: shared site behaviour
   - Injects the navigation bar and footer into every page, so they are
     edited in one place only.
   - Highlights the link for the current page.
   - Handles the mobile menu toggle.
   ========================================================================== */

/* ---- Site settings: edit these values once, every page picks them up ---- */
const SITE = {
  ownerName: "Teymur Adilov",
  repoUrl: "https://github.com/adilovteymur504-prog/adilovteymur504-prog.github.io",
  // Pages listed in the nav bar. Add a new page here and it appears everywhere.
  pages: [
    { href: "index.html", label: "Home" },
    { href: "about.html", label: "About" },
    { href: "projects.html", label: "Projects" },
  ],
};

/* GitHub mark (inline SVG, so no external icon library is needed) */
const GITHUB_ICON = `
  <svg class="icon" viewBox="0 0 16 16" width="20" height="20" aria-hidden="true" focusable="false">
    <path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38
      0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53
      .63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95
      0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09
      2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65
      3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/>
  </svg>`;

/* Name of the file currently open, e.g. "about.html" ("" on the site root) */
function currentPage() {
  const file = window.location.pathname.split("/").pop();
  if (file === "") return "index.html";
  // GitHub Pages also serves /about as about.html
  return file.endsWith(".html") ? file : `${file}.html`;
}

function renderHeader() {
  const header = document.getElementById("site-header");
  if (!header) return;

  const here = currentPage();
  const links = SITE.pages
    .map(({ href, label }) => {
      const active = href === here ? ' class="active" aria-current="page"' : "";
      return `<li><a href="${href}"${active}>${label}</a></li>`;
    })
    .join("");

  header.innerHTML = `
    <nav class="navbar container" aria-label="Main">
      <a class="brand" href="index.html">${SITE.ownerName}</a>
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-links">
        <span class="sr-only">Open menu</span>
        <span class="bar"></span><span class="bar"></span><span class="bar"></span>
      </button>
      <ul class="nav-links" id="nav-links">
        ${links}
        <li>
          <a class="icon-link" href="${SITE.repoUrl}" target="_blank" rel="noopener"
             aria-label="Source code on GitHub" title="Source code on GitHub">${GITHUB_ICON}</a>
        </li>
      </ul>
    </nav>`;

  const toggle = header.querySelector(".nav-toggle");
  const menu = header.querySelector(".nav-links");
  toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
}

function renderFooter() {
  const footer = document.getElementById("site-footer");
  if (!footer) return;

  const year = new Date().getFullYear();
  footer.innerHTML = `
    <div class="container footer-inner">
      <p>&copy; ${year} ${SITE.ownerName}</p>
      <a class="icon-link" href="${SITE.repoUrl}" target="_blank" rel="noopener"
         aria-label="Source code on GitHub">${GITHUB_ICON}<span>Source on GitHub</span></a>
    </div>`;
}

document.addEventListener("DOMContentLoaded", () => {
  renderHeader();
  renderFooter();
});
