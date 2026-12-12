/* ==========================================================================
   circuit.js: interactive "Circuit Board" on the About page
   - Each switch powers one copper trace, its LED and a fact card.
   - Keys 1-4 toggle the matching switch; 0 resets the board.
   - With all four circuits on, the output LED and summary unlock.
   Content lives in CIRCUITS below; markup is built from it.
   ========================================================================== */

const CIRCUITS = [
  {
    id: "programming",
    label: "Programming",
    facts: [
      "Python, SQL, HTML, CSS and JavaScript.",
      "This site is hand-written HTML, CSS and JavaScript with no framework. The board you are clicking is <code>js/circuit.js</code>.",
    ],
  },
  {
    id: "hardware",
    label: "Hardware & Digital Logic",
    facts: [
      "Built logic gates from transistors on a breadboard and in Tinkercad.",
      "Wired a breadboard circuit with a power supply module, transistors, resistors, a push button and an LED.",
      "Assemble and configure PCs myself.",
    ],
  },
  {
    id: "academics",
    label: "University & Academics",
    facts: [
      "B.S. in Computer Science at ADA University, Baku, started Fall 2026.",
      "Finished high school in 2026. Final exams: Azerbaijani language and literature, calculus, biology, physics, geography, ICT.",
    ],
  },
  {
    id: "projects",
    label: "Hands-on Projects",
    facts: [
      "Line-following robot that drives a closed black-tape track.",
      "Helped run an Hour of Code / Hour of AI session in CS Education Week 2026.",
      "Set up and run modded game servers.",
    ],
    link: { href: "projects.html", text: "See the projects" },
  },
];

const SUMMARY =
  "First-year Computer Science student at ADA University. I write Python, SQL and web code, " +
  "and I like building the hardware it runs on.";

/* ---- Markup builders ---------------------------------------------------- */

function rowTemplate(circuit, index) {
  const n = index + 1;
  return `
    <div class="pcb-row" data-circuit="${circuit.id}">
      <button class="pcb-switch" type="button" aria-pressed="false"
              aria-controls="fact-${circuit.id}">
        <span class="switch-key" aria-hidden="true">${n}</span>
        <span class="switch-toggle" aria-hidden="true"><span class="switch-knob"></span></span>
        <span class="switch-label">${circuit.label}</span>
      </button>
      <span class="pcb-trace" aria-hidden="true"><span class="trace-current"></span></span>
      <span class="pcb-led" aria-hidden="true"></span>
    </div>`;
}

function cardTemplate(circuit, index) {
  const facts = circuit.facts.map((f) => `<li>${f}</li>`).join("");
  const link = circuit.link
    ? `<a class="fact-link" href="${circuit.link.href}">${circuit.link.text} &rarr;</a>`
    : "";
  return `
    <article class="fact-card" id="fact-${circuit.id}" hidden>
      <p class="fact-tag">CH${index + 1} &middot; ${circuit.label}</p>
      <ul>${facts}</ul>
      ${link}
    </article>`;
}

function boardTemplate() {
  return `
    <div class="pcb">
      <div class="pcb-status">
        <span class="pcb-count"><span data-count>0</span>/${CIRCUITS.length} circuits powered</span>
        <button class="pcb-reset" type="button" data-reset>Reset</button>
      </div>
      <div class="pcb-rows">${CIRCUITS.map(rowTemplate).join("")}</div>
      <div class="pcb-bus" aria-hidden="true"></div>
      <div class="pcb-output">
        <span class="pcb-led pcb-led-output" aria-hidden="true"></span>
        <span class="output-label">SYSTEM ONLINE</span>
      </div>
    </div>
    <p class="sr-only" aria-live="polite" data-announce></p>
    <div class="fact-grid">${CIRCUITS.map(cardTemplate).join("")}</div>
    <article class="fact-card fact-summary" data-summary hidden>
      <p class="fact-tag">OUTPUT &middot; System online</p>
      <p>${SUMMARY}</p>
    </article>`;
}

/* ---- Behaviour ---------------------------------------------------------- */

function initCircuitBoard(root) {
  root.innerHTML = boardTemplate();

  const rows = [...root.querySelectorAll(".pcb-row")];
  const board = root.querySelector(".pcb");
  const count = root.querySelector("[data-count]");
  const summary = root.querySelector("[data-summary]");
  const announce = root.querySelector("[data-announce]");
  const state = new Set();

  function setPowered(index, on) {
    const circuit = CIRCUITS[index];
    const row = rows[index];
    const card = root.querySelector(`#fact-${circuit.id}`);

    if (on) state.add(circuit.id);
    else state.delete(circuit.id);

    row.classList.toggle("is-on", on);
    row.querySelector(".pcb-switch").setAttribute("aria-pressed", String(on));
    card.hidden = !on;

    const online = state.size === CIRCUITS.length;
    const wasOnline = board.classList.contains("is-online");
    board.classList.toggle("is-online", online);
    summary.hidden = !online;
    count.textContent = state.size;

    announce.textContent = online && !wasOnline
      ? "All circuits powered. System online."
      : `${circuit.label} ${on ? "on" : "off"}.`;
  }

  const toggle = (index) => setPowered(index, !state.has(CIRCUITS[index].id));

  rows.forEach((row, i) => {
    row.querySelector(".pcb-switch").addEventListener("click", () => toggle(i));
  });

  root.querySelector("[data-reset]").addEventListener("click", () => {
    CIRCUITS.forEach((_, i) => setPowered(i, false));
    announce.textContent = "Board reset.";
  });

  document.addEventListener("keydown", (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.target.closest("input, textarea, select, [contenteditable]")) return;

    const n = Number(event.key);
    if (event.key === "0") {
      root.querySelector("[data-reset]").click();
    } else if (n >= 1 && n <= CIRCUITS.length) {
      toggle(n - 1);
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const root = document.querySelector("[data-circuit-board]");
  if (root) initCircuitBoard(root);
});
