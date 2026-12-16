module.exports = {
  layout: "layouts/bejegyzes.njk",
  eleventyComputed: {
    permalink: (data) => (data.beallitasok && data.beallitasok.blog === false ? false : `/blog/${data.page.fileSlug}/`)
  }
};
