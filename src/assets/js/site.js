/* (Y)our safe place – apró interakciók */
document.addEventListener("DOMContentLoaded", function () {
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
