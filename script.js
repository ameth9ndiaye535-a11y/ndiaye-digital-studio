"use strict";
document.body.classList.add("js");

const menu = document.querySelector(".menu");
const nav = document.querySelector("#primary-nav");

function setMenu(open, restoreFocus = false) {
  if (!menu || !nav) return;
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
  menu.textContent = open ? "×" : "☰";
  nav.classList.toggle("is-open", open);
  if (restoreFocus) menu.focus();
}

menu?.addEventListener("click", () => {
  setMenu(menu.getAttribute("aria-expanded") !== "true");
});

nav?.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => setMenu(false));
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menu?.getAttribute("aria-expanded") === "true") {
    setMenu(false, true);
  }
});

document.addEventListener("click", event => {
  if (menu?.getAttribute("aria-expanded") !== "true") return;
  if (!nav?.contains(event.target) && !menu.contains(event.target)) setMenu(false);
});

const revealItems = document.querySelectorAll(".service,.steps>div,.feature-copy,.intro-grid,.project-card,.offer,.article");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const reveal = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      reveal.unobserve(entry.target);
    }
  }), { threshold: .12 });
  revealItems.forEach(el => {
    el.classList.add("reveal");
    reveal.observe(el);
  });
}

const selected = [];
const summary = document.querySelector("#cart-summary");
const copyQuote = document.querySelector("#copy-quote");
function updateQuote() {
  if (!summary || !copyQuote) return;
  summary.textContent = selected.length
    ? selected.map((item, index) => (index + 1) + ". " + item).join(" · ")
    : "Aucune solution sélectionnée.";
  copyQuote.disabled = selected.length === 0;
}
document.querySelectorAll(".add-offer").forEach(button => button.addEventListener("click", () => {
  const item = button.dataset.offer;
  if (!item) return;
  selected.push(item);
  updateQuote();
  button.textContent = "Ajouté ✓";
  window.setTimeout(() => button.textContent = "Ajouter à ma demande +", 1200);
}));

async function copyText(value) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(value);
    return;
  }
  const area = document.createElement("textarea");
  area.value = value;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.opacity = "0";
  document.body.appendChild(area);
  area.select();
  const ok = document.execCommand("copy");
  area.remove();
  if (!ok) throw new Error("Copie non disponible");
}

copyQuote?.addEventListener("click", async () => {
  const value = "Demande de devis — NDIAYE BUSINESS\nSolutions souhaitées :\n"
    + selected.map((item, index) => (index + 1) + ". " + item).join("\n")
    + "\n\nMerci de me recontacter pour discuter du besoin et du devis.";
  try {
    await copyText(value);
    copyQuote.textContent = "Récapitulatif copié ✓";
  } catch {
    copyQuote.textContent = "Copie impossible";
  }
  window.setTimeout(() => copyQuote.textContent = "Copier le récapitulatif", 1800);
});

const form = document.querySelector("#brief-form");
form?.addEventListener("submit", async event => {
  event.preventDefault();
  const data = new FormData(form);
  const value = "Demande de contact — NDIAYE BUSINESS\nNom : " + data.get("name")
    + "\nE-mail : " + data.get("email") + "\nProjet :\n" + data.get("message");
  const status = document.querySelector("#form-status");
  try {
    await copyText(value);
    status.textContent = "Votre brief est copié. Vous pouvez maintenant le coller dans votre canal de contact habituel. Rien n'a été envoyé.";
    form.reset();
  } catch {
    status.textContent = "La copie automatique n'est pas disponible sur cet appareil. Sélectionnez et copiez votre texte manuellement.";
  }
});
