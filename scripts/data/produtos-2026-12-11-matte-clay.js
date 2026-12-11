// 2026-12-11 — American Crew Matte Clay com "Envío en 1 a 2 meses" (Creators API desde 8/12).
// Substituto mate: Got2b Beach Matt (n.º 1 em Ceras na Amazon.es a 2026-10-13), em stock e vendido pela
// Amazon. Nas prendas entrou o American Crew Fiber (2000+ compras/mês, visto a 2026-12-03).
// Só para apply-product-replacements.js: as páginas dos substitutos já existem.
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ctx = { window: { OndeCortarCommerce: {} } };
vm.createContext(ctx);
["commerce-products-a.js", "commerce-products-b.js"].forEach((f) =>
  vm.runInContext(fs.readFileSync(path.join(__dirname, "..", "..", f), "utf8"), ctx));
const p = ctx.window.OndeCortarCommerce.products.find((x) => x.slug === "got2b-beach-matt");

module.exports = [{
  ...p,
  asin: p.amazon.match(/\/dp\/([A-Z0-9]{10})/)[1],
  replaces: "american-crew-matte-clay",
  note: {
    title: "Entrega demorada na Amazon.es",
    text: "A Amazon.es indica 1 a 2 meses para entregar este produto (visto a 11 de dezembro de 2026).",
    buyBox: "A Amazon.es indica 1 a 2 meses para entregar este produto. O botão abaixo leva à alternativa que recomendamos"
  }
}];
