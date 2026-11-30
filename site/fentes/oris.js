/* ORISMA — comportements communs à toutes les pages publiques (en-tête, apparitions). */
(function () {
  "use strict";
  var h = document.getElementById("hnav");
  if (h) {
    var maj = function () { h.classList.toggle("small", window.scrollY > 24); };
    maj(); window.addEventListener("scroll", maj, { passive: true });
  }
  /* Parcours : l'étape au milieu de l'écran devient active et l'image fixe change (accueil) */
  var sc = document.querySelector("[data-scrolly]");
  if (sc && "IntersectionObserver" in window) {
    var etapes = sc.querySelectorAll(".step"), images = document.querySelectorAll(".parcoursFig img");
    var active = function (i) {
      etapes.forEach(function (e, k) { e.classList.toggle("actif", k === i); });
      images.forEach(function (e, k) { e.classList.toggle("actif", k === i); });
    };
    active(0);
    var vu = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) active([].indexOf.call(etapes, e.target)); });
    }, { rootMargin: "-45% 0px -45% 0px" });
    etapes.forEach(function (e) { vu.observe(e); });
  }
  /* Contenu créé par le script de la page (Soins) : titres et blocs reçoivent l'apparition eux aussi */
  if (document.body.classList.contains("page-soin")) {
    document.querySelectorAll("main section > .wrap > :is(h2,h3,.tl,.cons,.kp,.facts,.types,ul,details)").forEach(function (e) {
      if (!e.closest(".finPage")) e.classList.add("rv");
    });
  }
  /* Carte des provinces : survol ou toucher d'une province ou d'une barre = mise en avant liée */
  var carte = document.querySelector(".carte");
  if (carte) {
    var info = carte.querySelector(".carteInfo");
    var lie = function (nom) {
      document.querySelectorAll(".carte path[data-prov], .originBars li[data-prov]").forEach(function (e) {
        e.classList.toggle("on", !!nom && e.getAttribute("data-prov") === nom);
      });
      var p = nom && carte.querySelector('path[data-prov="' + nom + '"]');
      if (p) { info.textContent = nom + " · " + p.getAttribute("data-val"); info.classList.add("on"); }
      else info.classList.remove("on");
    };
    document.querySelectorAll(".carte path[data-prov], .originBars li[data-prov]").forEach(function (e) {
      var n = e.getAttribute("data-prov");
      e.addEventListener("mouseenter", function () { lie(n); });
      e.addEventListener("focus", function () { lie(n); });
      e.addEventListener("click", function () { lie(n); });
    });
    carte.addEventListener("mouseleave", function () { lie(null); });
    document.querySelector(".originBars").addEventListener("mouseleave", function () { lie(null); });
  }
  var els = document.querySelectorAll(".rv:not(.in)");
  if (!("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("in"); }); return; }
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  els.forEach(function (e) { io.observe(e); });
})();
// Bouton retour : page précédente si elle est sur un site ORISMA, sinon page parente (lien)
document.querySelectorAll('[data-retour]').forEach(a=>a.addEventListener('click',e=>{try{const r=document.referrer&&new URL(document.referrer);if(r&&/(^|[.])orisma[.]pages[.]dev$/.test(r.hostname)&&r.href!==location.href&&history.length>1){e.preventDefault();history.back()}}catch(_){}}));
