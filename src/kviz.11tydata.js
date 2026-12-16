module.exports = {
  eleventyComputed: {
    permalink: (data) => (data.beallitasok && data.beallitasok.kviz === false ? false : "/kviz/")
  }
};
