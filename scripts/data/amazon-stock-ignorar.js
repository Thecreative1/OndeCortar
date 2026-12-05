// Produtos com problema conhecido e aceite na verificação da Creators API
// (scripts/verificar-amazon-api.js): continuam no relatório, mas não fazem falhar o job diário.
// Formato: "slug-do-produto": "motivo e data da decisão"
// Ex.: "parker-srx-maquina": "vendedor terceiro, mantido de propósito (2026-11-21)"
// As entradas com "rever a" têm data: nesse dia, ver o relatório e tirar ou trocar o produto.
module.exports = {
  "barbicide-desinfetante-pulverizador": "sem botão de compra desde 19/11; a Barbicide saiu da Amazon.es e não há substituto à altura — fica (decidido a 2026-11-27)",
  "wahl-super-taper": "a API responde ItemNotAccessible, mas a página da Amazon.es vende-o pela Amazon, em stock (visto por fetch a 2026-12-02); confirmar por fetch /dp/ de vez em quando",
  "la-roche-posay-anthelios-oil-control": "'Agotado temporalmente' (oscila desde 19/11); protetor solar procura-se no verão — rever em março de 2027; alternativa vendida pela Amazon: B0GNMZVJXR, Oil Control Fluid sem perfume (2026-12-02)",
  "nivea-men-pack-hyaluron": "compra-se pela Amazon, mas a 2026-12-02 a entrega era 18–28/12 (AVAILABLE_DATE) — rever a 2026-12-09",
  "braun-series5-51-b1000s": "sem stock novo desde ~1/12 (só usados), 2 mil+ compras/mês: à espera de reposição — rever a 2026-12-09; se continuar, trocar pela Series 5 52-N1650SI (B0F9X5JCM2) ou 52-B1600S (B0F9X65B1D), vendidas pela Amazon (2026-12-02)",
  "proraso-pre-barba": "'Temporariamente esgotado' na Amazon (3/12), sem outra oferta nem outra listagem da versão pele sensível; 300+ compras/mês, à espera de reposição — rever a 2026-12-09; se continuar, a Proraso pré-barba refrescante B0082BYLS6 (Amazon) é outro produto (eucalipto e mentol, não é para pele sensível): obriga a rever o texto",
  "hs-clinical-strength-anticaspa": "a API dá AVAILABLE_DATE com vendedor terceiro, mas a 2026-12-03 a página vendia-o pela Amazon, em stock, entrega a 6/12 (oscila desde 26/11) — rever a 2026-12-09",
  "old-spice-captain-after-shave": "a API dá AVAILABLE_DATE (4/12), mas a 2026-12-05 a página vendia-o pela Amazon, com botão de compra — rever a 2026-12-12",
  "philips-oneblade-intimate-qp1924": "a API dá AVAILABLE_DATE (4/12), mas a 2026-12-05 a página estava em stock com botão de compra (vendedor terceiro Vectora, como desde o início) — rever a 2026-12-12"
};
