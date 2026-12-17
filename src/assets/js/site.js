/* (Y)our safe place – apró interakciók */
document.addEventListener("DOMContentLoaded", function () {
  // Levél önmagadnak: beküldés az oldalon belül, névre szóló visszaigazolással
  var lf = document.getElementById("level-form");
  if (lf && window.fetch) {
    var siker = document.getElementById("level-siker"), hiba = document.getElementById("level-hiba");
    lf.addEventListener("submit", function (e) {
      e.preventDefault();
      var gomb = lf.querySelector("button[type=submit]"); gomb.disabled = true; hiba.hidden = true;
      fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams(new FormData(lf)).toString() })
        .then(function (r) {
          if (!r.ok) throw new Error(r.status);
          var nev = (lf.elements.nev.value || "").trim();
          siker.querySelector("[data-nev]").textContent = nev || "jövőbeli önmagam";
          lf.hidden = true; siker.hidden = false;
          siker.querySelector("h2").focus();
        })
        .catch(function () { hiba.hidden = false; })
        .then(function () { gomb.disabled = false; });
    });
    siker.querySelector("[data-ujra]").addEventListener("click", function () {
      lf.reset(); siker.hidden = true; lf.hidden = false;
      document.getElementById("level-feliratkozas").hidden = false;
      document.getElementById("level-feliratkozva").hidden = true;
    });
    // Egy kattintásos feliratkozás a levélben megadott névvel és e-mail-címmel
    var fb = siker.querySelector("[data-feliratkozas]");
    if (fb) fb.addEventListener("click", function () {
      var hiba = document.getElementById("level-feliratkozas-hiba"); hiba.hidden = true; fb.disabled = true;
      var adat = new URLSearchParams({ "form-name": "feliratkozas", "keresztnev": lf.elements.nev.value || "", "email": lf.elements.email.value || "", "hozzajarulas": "igen", "fazis": "vision board workshop (levél oldal)" });
      fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: adat.toString() })
        .then(function (r) {
          if (!r.ok) throw new Error(r.status);
          document.getElementById("level-feliratkozas").hidden = true;
          document.getElementById("level-feliratkozva").hidden = false;
        })
        .catch(function () { hiba.hidden = false; })
        .then(function () { fb.disabled = false; });
    });
  }
  // Kapcsolat: beküldés az oldalon belül, névre szóló visszaigazolással
  var kf = document.getElementById("kapcsolat-form");
  if (kf && window.fetch) {
    var ks = document.getElementById("kapcsolat-siker"), kh = document.getElementById("kapcsolat-hiba");
    kf.addEventListener("submit", function (e) {
      e.preventDefault();
      var g = kf.querySelector("button[type=submit]"); g.disabled = true; kh.hidden = true;
      fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams(new FormData(kf)).toString() })
        .then(function (r) {
          if (!r.ok) throw new Error(r.status);
          ks.querySelector("[data-nev]").textContent = (kf.elements.nev.value || "").trim().split(" ").pop() || "kedves";
          kf.hidden = true; ks.hidden = false; ks.querySelector("h2").focus();
        })
        .catch(function () { kh.hidden = false; })
        .then(function () { g.disabled = false; });
    });
    ks.querySelector("[data-ujra]").addEventListener("click", function () { kf.reset(); ks.hidden = true; kf.hidden = false; });
  }
  // Hamburger menü (telefonon)
  var mg = document.querySelector(".menu-gomb");
  if (mg) {
    var fej = mg.closest(".fejlec");
    var allit = function (nyitva) {
      fej.classList.toggle("nyitva", nyitva);
      mg.setAttribute("aria-expanded", nyitva ? "true" : "false");
      mg.setAttribute("aria-label", nyitva ? "Menü bezárása" : "Menü megnyitása");
    };
    mg.addEventListener("click", function () { allit(!fej.classList.contains("nyitva")); });
    fej.querySelectorAll(".fomenu a").forEach(function (a) { a.addEventListener("click", function () { allit(false); }); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") allit(false); });
  }
  // Visszajelzések lapozása
  document.querySelectorAll("[data-vj]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var sec = btn.closest("section"); var row = sec && sec.querySelector(".vj-sor");
      if (!row) return;
      var card = row.querySelector("figure");
      var step = card ? card.getBoundingClientRect().width + 24 : row.clientWidth;
      row.scrollBy({ left: Number(btn.getAttribute("data-vj")) * step, behavior: "smooth" });
    });
  });
  // Témaszűrők (blog, kérdések)
  document.querySelectorAll(".szuro").forEach(function (group) {
    var list = document.querySelector(group.getAttribute("data-cel"));
    if (!list) return;
    var buttons = group.querySelectorAll("button[data-tema]");
    var styles = Array.prototype.map.call(buttons, function (b) { return b.getAttribute("style"); });
    buttons.forEach(function (b, i) {
      b.addEventListener("click", function () {
        var t = b.getAttribute("data-tema");
        buttons.forEach(function (o, j) {
          var on = o === b;
          o.setAttribute("aria-pressed", on ? "true" : "false");
          o.setAttribute("style", styles[j] + (on ? ";outline:2px solid #4A3D36;outline-offset:2px" : ""));
        });
        list.querySelectorAll("[data-tema]").forEach(function (el) {
          el.style.display = !t || el.getAttribute("data-tema") === t ? "" : "none";
        });
      });
    });
  });
});
