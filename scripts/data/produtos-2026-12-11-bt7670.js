// 2026-12-11 — Philips BT7670 (B0F6YJ4K4S) com 1 unidade, de um vendedor terceiro (Creators API, 11/12).
// Substituto: OneBlade Pro 360 (B0DC72VG9Q), vendido pela Amazon, em stock, 600+ compras/mês (Amazon.es,
// 2026-11-25); faz contornos com a aresta da lâmina e tem pente de 20 comprimentos.
// Só para apply-product-replacements.js: a página do substituto já existe.
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ctx = { window: { OndeCortarCommerce: {} } };
vm.createContext(ctx);
["commerce-products-a.js", "commerce-products-b.js"].forEach((f) =>
  vm.runInContext(fs.readFileSync(path.join(__dirname, "..", "..", f), "utf8"), ctx));
const p = ctx.window.OndeCortarCommerce.products.find((x) => x.slug === "philips-oneblade-pro-360");

module.exports = [{
  ...p,
  asin: p.amazon.match(/\/dp\/([A-Z0-9]{10})/)[1],
  replaces: "philips-bt7670-series-7000",
  note: {
    title: "Últimas unidades na Amazon.es",
    text: "Restava 1 unidade na Amazon.es, de um vendedor terceiro (visto a 11 de dezembro de 2026).",
    buyBox: "Restava 1 unidade deste aparador na Amazon.es. O botão abaixo leva à alternativa que recomendamos"
  }
}];
