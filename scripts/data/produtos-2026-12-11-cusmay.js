// 2026-12-11 — Kit CUSMAY 11 em 1 (B0CHDX1X2B) com 5 unidades, de um vendedor terceiro (Creators API, 10 e 11/12).
// Substituto: Oukzon 10 em 1, em stock, "100+ comprados el mes pasado" (Amazon.es, 2026-10-18).
// Onde o Oukzon já estava entrou o Viking Revolution Kit de Escova e Pente (300+, radar de 2026-11-30).
// Só para apply-product-replacements.js: as páginas dos substitutos já existem.
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ctx = { window: { OndeCortarCommerce: {} } };
vm.createContext(ctx);
["commerce-products-a.js", "commerce-products-b.js"].forEach((f) =>
  vm.runInContext(fs.readFileSync(path.join(__dirname, "..", "..", f), "utf8"), ctx));
const p = ctx.window.OndeCortarCommerce.products.find((x) => x.slug === "oukzon-kit-barba-10-em-1");

module.exports = [{
  ...p,
  asin: p.amazon.match(/\/dp\/([A-Z0-9]{10})/)[1],
  replaces: "cusmay-kit-barba-11-em-1",
  note: {
    title: "Últimas unidades na Amazon.es",
    text: "Restavam 5 unidades na Amazon.es, de um vendedor terceiro (visto a 11 de dezembro de 2026).",
    buyBox: "Restavam poucas unidades deste kit na Amazon.es. O botão abaixo leva à alternativa que recomendamos"
  }
}];
