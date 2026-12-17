// (Y)our safe place – Eleventy beállítások
const HONAPOK = ["január", "február", "március", "április", "május", "június", "július", "augusztus", "szeptember", "október", "november", "december"];
const NAPOK = ["vasárnap", "hétfő", "kedd", "szerda", "csütörtök", "péntek", "szombat"];

function toDate(d) {
  if (!d) return null;
  const x = d instanceof Date ? d : new Date(d);
  return isNaN(x) ? null : x;
}

module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy("src/admin");

  // Dátumok magyarul
  eleventyConfig.addFilter("datum", (d) => {
    const x = toDate(d);
    return x ? `${x.getFullYear()}. ${HONAPOK[x.getMonth()]} ${x.getDate()}.` : "";
  });
  eleventyConfig.addFilter("honap", (d) => { const x = toDate(d); return x ? HONAPOK[x.getMonth()].slice(0, 3) + "." : ""; });
  eleventyConfig.addFilter("nap", (d) => { const x = toDate(d); return x ? x.getDate() : ""; });
  eleventyConfig.addFilter("napnev", (d) => { const x = toDate(d); return x ? NAPOK[x.getDay()] : ""; });
  eleventyConfig.addFilter("ev", () => new Date().getFullYear());
  eleventyConfig.addFilter("iso", (d) => { const x = toDate(d); return x ? x.toISOString().slice(0, 10) : ""; });

  // Események: közelgő és korábbi szétválogatás (az oldalon egy kis szkript is ellenőrzi)
  const ma = () => { const t = new Date(); t.setHours(0, 0, 0, 0); return t; };
  eleventyConfig.addFilter("kozelgo", (list) => (list || []).filter((e) => !toDate(e.data.datum) || toDate(e.data.datum) >= ma()).sort((a, b) => (toDate(a.data.datum) || 8.64e15) - (toDate(b.data.datum) || 8.64e15)));
  eleventyConfig.addFilter("korabbi", (list) => (list || []).filter((e) => toDate(e.data.datum) && toDate(e.data.datum) < ma()).sort((a, b) => toDate(b.data.datum) - toDate(a.data.datum)));
  eleventyConfig.addFilter("ujakElol", (list) => [...(list || [])].sort((a, b) => (toDate(b.data.datum) || 0) - (toDate(a.data.datum) || 0)));
  eleventyConfig.addFilter("elsoKiemelt", (list) => (list || []).find((p) => p.data.kiemelt) || null);
  eleventyConfig.addFilter("limit", (list, n) => (list || []).slice(0, n));
  eleventyConfig.addFilter("md", (s) => {
    if (!s) return "";
    const esc = String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    return esc.split(/\n{2,}/).map((p) => `<p>${p.replace(/\n/g, "<br>")}</p>`).join("");
  });

  eleventyConfig.addCollection("esemenyek", (api) => api.getFilteredByGlob("src/esemenyek/*.md"));
  eleventyConfig.addCollection("blog", (api) => api.getFilteredByGlob("src/blog/*.md").sort((a, b) => b.date - a.date));
  eleventyConfig.addCollection("valaszok", (api) => api.getFilteredByGlob("src/valaszok/*.md").sort((a, b) => b.date - a.date));

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    templateFormats: ["njk", "md"]
  };
};
