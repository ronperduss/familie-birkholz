"use strict";
const lied = document.querySelector(".lied");
if (lied) {
  const taste = lied.querySelector("button");
  const audio = lied.querySelector("audio");
  lied.hidden = false;
  function zustand() {
    taste.setAttribute("aria-label", audio.paused ? "Musik abspielen" : "Musik anhalten");
    taste.querySelector(".musikname").textContent = audio.paused ? "Musik an" : "Musik aus";
    taste.classList.toggle("laeuft", !audio.paused);
  }
  ["play", "pause", "ended"].forEach(x => audio.addEventListener(x, zustand));
  taste.onclick = () => {
    if (!audio.paused) return audio.pause();
    audio.play().catch(() => { taste.hidden = true; audio.controls = true; });
  };
}
const filter = document.querySelector(".filter");
if (filter && window.tagebuch) {
  const norm = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ß/g,"ss");
  const feld = filter.querySelector("input");
  const von = filter.querySelector("select");
  const themen = document.querySelector(".themen");
  themen.hidden=false;
  themen.querySelectorAll("button").forEach(button => {
    button.addEventListener("click", () => {
      feld.value=button.textContent==="Alle Einträge" ? "" : button.textContent;
      von.selectedIndex=0;
      suchen();
    });
  });
  function suchen() {
    themen.querySelectorAll("button").forEach(button => {
      button.setAttribute("aria-pressed", String(norm(button.textContent)===norm(feld.value.trim())));
    });
    const worte = norm(feld.value.trim()).split(/\s+/);
    let anzahl=0;
    for (const monat of document.querySelectorAll(".monat")) {
      let summe=0;
      for (const k of monat.querySelectorAll(".karte")) {
        const txt = norm(window.tagebuch[k.getAttribute("href")]);
        k.hidden = !(worte.every(s => txt.includes(s)) && (!von.selectedIndex || k.querySelector(".klein").textContent.endsWith(von.value)));
        if (!k.hidden) summe++;
      }
      monat.hidden = !summe;
      anzahl += summe;
    }
    filter.querySelector("[role=status]").textContent=anzahl ? anzahl+(anzahl===1?" Eintrag":" Einträge") : "Kein Eintrag gefunden.";
  }
  filter.hidden=false;
  filter.oninput=suchen;
  window.addEventListener("pageshow",suchen);
  suchen();
}
