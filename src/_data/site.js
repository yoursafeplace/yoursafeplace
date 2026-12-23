// Netlify a build közben megadja az oldal fő címét (URL); helyben üres marad.
module.exports = { url: (process.env.URL || "").replace(/\/$/, "") };
