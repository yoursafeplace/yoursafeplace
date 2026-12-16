// Ha egy oldal ki van kapcsolva a Beállításokban, nem jön létre (és a menüből is eltűnik).
module.exports = {
  eleventyComputed: {
    permalink: (data) => (data.beallitasok && data.beallitasok[data.oldal] === false ? false : `/${data.oldal}/`)
  }
};
