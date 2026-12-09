// Produtos com problema conhecido e aceite na verificação da Creators API
// (scripts/verificar-amazon-api.js): continuam no relatório, mas não fazem falhar o job diário.
// Formato: "slug-do-produto": "motivo e data da decisão"
// Ex.: "parker-srx-maquina": "vendedor terceiro, mantido de propósito (2026-11-21)"
// As entradas com "rever a" têm data: nesse dia, ver o relatório e tirar ou trocar o produto.
module.exports = {
  "barbicide-desinfetante-pulverizador": "sem botão de compra desde 19/11; a Barbicide saiu da Amazon.es e não há substituto à altura — fica (decidido a 2026-11-27)",
  "wahl-super-taper": "a API responde ItemNotAccessible, mas a página da Amazon.es vende-o pela Amazon, em stock (visto por fetch a 2026-12-02); confirmar por fetch /dp/ de vez em quando",
  "la-roche-posay-anthelios-oil-control": "'Agotado temporalmente' (oscila desde 19/11); protetor solar procura-se no verão — rever em março de 2027; alternativa vendida pela Amazon: B0GNMZVJXR, Oil Control Fluid sem perfume (2026-12-02)",
  "nivea-men-pack-hyaluron": "compra-se pela Amazon, mas com 'Envío en 2 a 5 semanas' (API, 2026-12-09): já não chega antes do Natal — rever a 2026-12-16",
  "old-spice-captain-after-shave": "a API dá AVAILABLE_DATE (4/12), mas a 2026-12-05 a página vendia-o pela Amazon, com botão de compra — rever a 2026-12-12",
  "philips-oneblade-intimate-qp1924": "a API dá AVAILABLE_DATE (4/12), mas a 2026-12-05 a página estava em stock com botão de compra (vendedor terceiro Vectora, como desde o início) — rever a 2026-12-12",
  "american-crew-matte-clay": "'Envío en 1 a 2 meses' na API (2026-12-08/09); a Amazon.es está bloqueada nos browsers e não deu para procurar substituto — rever a 2026-12-16"
};
