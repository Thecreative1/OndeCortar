// Produtos com problema conhecido e aceite na verificação da Creators API
// (scripts/verificar-amazon-api.js): continuam no relatório, mas não fazem falhar o job diário.
// Formato: "slug-do-produto": "motivo e data da decisão"
// Ex.: "parker-srx-maquina": "vendedor terceiro, mantido de propósito (2026-11-21)"
// As entradas com "rever a" têm data: nesse dia, ver o relatório e tirar ou trocar o produto.
module.exports = {
  "barbicide-desinfetante-pulverizador": "sem botão de compra desde 19/11; a Barbicide saiu da Amazon.es e não há substituto à altura — fica (decidido a 2026-11-27)",
  "wahl-super-taper": "a API responde ItemNotAccessible, mas a página da Amazon.es vende-o pela Amazon, em stock (visto por fetch a 2026-12-02); confirmar por fetch /dp/ de vez em quando",
  "braun-series5-51-b1000s": "a API responde ItemNotAccessible desde 16/12, mas a página da Amazon.es vende-o pela Amazon, em stock (captura do utilizador, 2026-12-19) — rever a 2027-01-19",
  "la-roche-posay-anthelios-oil-control": "'Agotado temporalmente' (oscila desde 19/11); protetor solar procura-se no verão — rever em março de 2027; alternativa vendida pela Amazon: B0GNMZVJXR, Oil Control Fluid sem perfume (2026-12-02)",
  "nivea-men-pack-hyaluron": "compra-se pela Amazon, mas com 'Envío en 2 a 5 semanas' (API, 2026-12-09): já não chega antes do Natal — rever a 2026-12-16",
  "braun-aio7545-series-7": "data futura (AVAILABLE_DATE) e vendedor terceiro, API de 2026-12-21; esperar — rever a 2026-12-28",
  "braun-series-3-310s": "a API responde ItemNotAccessible desde 16/12; stock por confirmar na página da Amazon.es — rever a 2026-12-28"
};
