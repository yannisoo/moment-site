import "./style.css";
import { STORES } from "./config";
import { FEED, THEMES, type Card } from "./data";

const icons = import.meta.glob<string>("./icons/*.svg", {
  query: "?raw",
  import: "default",
  eager: true,
});
const icon = (name: string) => icons[`./icons/${name}.svg`] ?? "";
const $ = <T extends HTMLElement>(selector: string) => document.querySelector<T>(selector)!;

document.querySelectorAll<HTMLElement>("[data-icon]").forEach((el) => {
  el.innerHTML = icon(el.dataset.icon!);
});

// --- Moment cards ---------------------------------------------------------------------------------------------------
const card = (c: Card) => `
  <article class="card">
    <div class="card-photo">
      <img src="${c.image}" alt="" width="640" height="640" />
      <span class="glass">${c.when}</span>
      <p class="card-meta"><span>${icon(c.online ? "language" : "location_on")}${c.place}</span><span>${c.spots}</span></p>
    </div>
    <div class="card-body">
      <p class="card-host"><span class="avatar">${c.host[0]}</span>Organisé par ${c.host}<b>${c.theme}</b></p>
      <h3>${c.title}</h3>
    </div>
  </article>`;

// The slot holds the resting pose and never moves on hover, so the card can lift without losing the pointer.
$("#fan").innerHTML = FEED.map((c) => `<div class="slot">${card(c)}</div>`).join("");

// --- Store buttons --------------------------------------------------------------------------------------------------
document.querySelectorAll<HTMLElement>("[data-store]").forEach((el) => {
  const url = STORES[el.dataset.store as keyof typeof STORES];
  if (!url) return;
  const link = document.createElement("a");
  link.href = url;
  link.className = "store live";
  link.innerHTML = el.innerHTML.replace("Bientôt sur", "Télécharger sur");
  el.replaceWith(link);
});

// --- How it works: the phone follows the step being read --------------------------------------------------------------
const steps = [...document.querySelectorAll<HTMLElement>(".step")];
const phones = [...document.querySelectorAll<HTMLElement>(".phone")];
const stepObserver = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const index = steps.indexOf(entry.target as HTMLElement);
      steps.forEach((s, i) => s.classList.toggle("on", i === index));
      phones.forEach((p, i) => p.classList.toggle("on", i === index));
    }
  },
  { rootMargin: "-50% 0px -50% 0px" },
);
steps.forEach((s) => stepObserver.observe(s));

// --- Themes -----------------------------------------------------------------------------------------------------------
const themeList = $("#themes");
const activities = $("#activities");
themeList.innerHTML = Object.keys(THEMES)
  .map((name) => `<button type="button" aria-pressed="false">${name}</button>`)
  .join("");
function pickTheme(button: HTMLButtonElement) {
  themeList
    .querySelectorAll("button")
    .forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
  activities.innerHTML = THEMES[button.textContent!].map((a) => `<li>${a}</li>`).join("");
}
themeList.addEventListener("click", (event) => {
  const button = (event.target as HTMLElement).closest("button");
  if (button) pickTheme(button);
});
pickTheme(themeList.querySelector("button")!);
