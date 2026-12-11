// 2026-12-11 — 2 produtos sem stock na Amazon.es (Creators API, 10 e 11/12).
// Os substitutos já estavam na loja e foram escolhidos pelas vendas (pedido do utilizador):
// Philips MG3930 (2000+ compras/mês na Amazon.es, visto a 2026-11-01) e Garnier Vitamina C.
// Ambos vendidos pela Amazon e em stock na Creators API a 2026-12-11.
//
// Só para apply-product-replacements.js: não correr add-store-products.js com este ficheiro
// (as páginas dos substitutos já existem). Os dados vêm do catálogo da loja.
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ctx = { window: { OndeCortarCommerce: {} } };
vm.createContext(ctx);
["commerce-products-a.js", "commerce-products-b.js"].forEach((f) =>
  vm.runInContext(fs.readFileSync(path.join(__dirname, "..", "..", f), "utf8"), ctx));

const substituto = (slug, replaces) => {
  const p = ctx.window.OndeCortarCommerce.products.find((x) => x.slug === slug);
  return { ...p, asin: p.amazon.match(/\/dp\/([A-Z0-9]{10})/)[1], replaces, checkedOn: "11 de dezembro de 2026" };
};

module.exports = [
  substituto("philips-mg3930-series-3000", "braun-bt5525-series-5"),
  substituto("garnier-vitamina-c-serum", "loreal-men-expert-serum-vitamina-c")
];
