/* (Y)our safe place – apró interakciók */
document.addEventListener("DOMContentLoaded", function () {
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
