// Események: csak a „Saját aloldal” jelölésű események kapnak külön oldalt.
module.exports = {
  layout: "layouts/esemeny.njk",
  eleventyComputed: {
    permalink: (data) => (data.reszletes ? `/esemenyek/${data.page.fileSlug}/` : false),
  },
};
