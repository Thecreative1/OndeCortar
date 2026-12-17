// 2026-12-17 — cabeças de substituição originais para as máquinas de barbear da loja, com o artigo
// revista/cabeca-maquina-de-barbear-quando-trocar-e-qual-comprar/. OK do utilizador a 17/12 ("Sim, as 5").
// Procura: radar de 14/12 (Amazon.es: "cabezal braun" 524, "recambio maquina" 513, "recambio braun" 352, "cabezal
// philips" 59; Google PT: "cabeca braun serie 5/7/9") e Google PT a 17/12 ("cabeça braun serie 3/5/7/9", "cabeça braun
// 53b", "série3 32b", "cabeça de substituição sh71", "sh50 s5000", "lâminas máquina barbear philips série 3000/5000/7000",
// "recarga braun serie 5/9 pro").
// Compatibilidades, stock e vendedor pela Creators API (17/12), a partir das fichas da Braun e da Philips:
//   96M → todas as gerações da Series 9 (a nossa 9625S); 54B → gerações 50, 51 e 52 da Series 5 (a nossa 51-B1000s);
//   21B → todas as gerações da Series 3 (a nossa 310S); SH71 → todas as Philips S7000 e as S5000 "en ángulo" (a nossa
//   S7887); SH30 → Serie 3000, X3000 e 1000 (a nossa X3053). A S5465 fica sem cabeça: não confirmámos qual lhe serve.
// Troca: Braun "cada 18 meses"; Philips "cada 2 años". Todas vendidas pela Amazon, em stock. Sem preços, avaliações
// nem testes; sem volume de compras (Amazon.es bloqueada no browser a 17/12).
const ART = "cabeca-maquina-de-barbear-quando-trocar-e-qual-comprar";
const GUIA = "melhor-maquina-de-barbear-eletrica-qual-escolher";
module.exports = [
  {
    slug: "braun-cabeca-96m-series-9", name: "Braun 96M, cabeça de substituição Series 9 Pro+", brand: "Braun", asin: "B08F7RKQBL",
    image: "imagens/produtos/cabeca-braun-96m.jpg", alt: "Cabeça de substituição Braun Series 9 Pro+ 96M prateada, ao lado da caixa original",
    bestFor: "Braun Series 9 e Series 9 Pro",
    summary: "Indicada para quem tem uma Braun Series 9 com mais de ano e meio de uso e sente que já não corta tão rente.",
    useCase: "Troca-se num clique, sem ferramentas: tira-se a cabeça gasta e encaixa-se a nova. Serve na Braun Series 9 Pro+ 9625S da nossa seleção.",
    highlight: "Cabeça original da Braun, fabricada na Alemanha, com 5 + 1 elementos de corte. A marca diz que é compatível com todas as gerações da Series 9 e recomenda trocá-la a cada 18 meses.",
    strengths: ["compatível com todas as gerações da Series 9, segundo a Braun", "troca-se num clique, sem ferramentas", "original da Braun e vendida pela Amazon"],
    limits: ["só serve nas máquinas Series 9: as Series 3, 5 e 7 têm cabeças próprias", "numa Series 9 Pro também serve a 94M: compara as duas antes de comprar"],
    categories: ["trimmers-e-shavers"], articles: [ART],
    related: ["braun-series-9-pro-9625s", "braun-cabeca-54b-series-5", "philips-cabeca-sh71"]
  },
  {
    slug: "braun-cabeca-54b-series-5", name: "Braun 54B, cabeça de substituição Series 5", brand: "Braun", asin: "B097JSNF22",
    image: "imagens/produtos/cabeca-braun-54b.jpg", alt: "Cabeça de substituição Braun Series 5 54B preta, ao lado da caixa original",
    bestFor: "Braun Series 5 das gerações 50, 51 e 52",
    summary: "Indicada para quem tem uma Braun Series 5 recente (modelos 50-, 51- ou 52-) e quer recuperar o corte de quando era nova.",
    useCase: "Troca-se num clique. Serve na Braun Series 5 51-B1000s da nossa seleção: o número antes do hífen, no corpo da máquina, diz a geração.",
    highlight: "Cabeça original da Braun, fabricada na Alemanha, com 3 lâminas flexíveis que seguem os contornos do rosto. Compatível com as gerações 50, 51 e 52 da Series 5, segundo a marca, que recomenda trocá-la a cada 18 meses.",
    strengths: ["para as Series 5 recentes: gerações 50, 51 e 52", "3 lâminas flexíveis, como a cabeça original da máquina", "original da Braun e vendida pela Amazon"],
    limits: ["não serve nas Series 5 mais antigas (5018s, 5050cs…): essas usam a 53B", "confirma a geração da tua máquina antes de comprar"],
    categories: ["trimmers-e-shavers"], articles: [ART],
    related: ["braun-series5-51-b1000s", "braun-cabeca-21b-series-3", "braun-cabeca-96m-series-9"]
  },
  {
    slug: "braun-cabeca-21b-series-3", name: "Braun 21B, cabeça de substituição Series 3", brand: "Braun", asin: "B0F6Y9WHXF",
    image: "imagens/produtos/cabeca-braun-21b.jpg", alt: "Cabeça de substituição Braun Series 3 21B preta, ao lado da caixa original",
    bestFor: "Braun Series 3",
    summary: "Indicada para quem tem uma Braun Series 3 e nota que puxa ou deixa pelos depois de um ano e meio de uso.",
    useCase: "Troca-se num clique. Serve na Braun Series 3 310S da nossa seleção e, segundo a Braun, em todas as gerações da Series 3.",
    highlight: "Cabeça original da Braun, fabricada na Alemanha, com 2 lâminas e um cortador central. A marca diz que é compatível com todas as gerações da Series 3 e recomenda trocá-la a cada 18 meses.",
    strengths: ["compatível com todas as gerações da Series 3, segundo a Braun", "troca-se num clique, sem ferramentas", "original da Braun e vendida pela Amazon"],
    limits: ["não serve na Series 3 ProSkin nem na Series 3+: essas usam a 32B", "é uma peça de substituição: só faz sentido se a máquina ainda carrega bem"],
    categories: ["trimmers-e-shavers"], articles: [ART],
    related: ["braun-series-3-310s", "braun-cabeca-54b-series-5", "philips-cabeca-sh30"]
  },
  {
    slug: "philips-cabeca-sh71", name: "Philips SH71/50, cabeças de substituição Série 7000", brand: "Philips", asin: "B08FDWPMP6",
    image: "imagens/produtos/cabeca-philips-sh71.jpg", alt: "Três cabeças de substituição Philips SH71/50 ao lado da caixa original",
    bestFor: "Philips Série 7000",
    summary: "Indicada para quem tem uma Philips Série 7000 com cerca de dois anos e quer que volte a cortar como nova.",
    useCase: "Troca-se em dois passos, sem ferramentas. Serve na Philips Série 7000 S7887 da nossa seleção. Na Série 5000, só nos modelos de cabeça em ângulo.",
    highlight: "Três cabeças originais da Philips com lâminas SteelPrecision. A marca indica-as para todas as máquinas S7000 e para as S5000 de cabeça em ângulo, e recomenda trocá-las a cada 2 anos.",
    strengths: ["servem em todas as Philips S7000, segundo a marca", "trocam-se em dois passos", "originais da Philips e vendidas pela Amazon"],
    limits: ["na Série 5000 só servem nos modelos de cabeça em ângulo: confirma o código no manual", "não servem nas Séries 1000 e 3000, que usam a SH30"],
    categories: ["trimmers-e-shavers"], articles: [ART],
    related: ["philips-s7887-series-7000", "philips-cabeca-sh30", "braun-cabeca-96m-series-9"]
  },
  {
    slug: "philips-cabeca-sh30", name: "Philips SH30/50, cabeças de substituição Série 3000 (2 caixas)", brand: "Philips", asin: "B0GXXV1117",
    image: "imagens/produtos/cabeca-philips-sh30.jpg", alt: "Duas caixas de cabeças de substituição Philips SH30/50, com três cabeças cada",
    bestFor: "Philips Série 1000, 3000 e X3000",
    summary: "Indicada para quem tem uma Philips Série 3000 ou X3000 e quer ter cabeças para duas trocas.",
    useCase: "Cada caixa traz as três cabeças da máquina e troca-se sem ferramentas. Serve na Philips Série X3000 X3053 da nossa seleção.",
    highlight: "Duas caixas de cabeças originais da Philips com lâminas ComfortCut, compatíveis com as Séries 3000, X3000 e 1000, segundo a marca, que recomenda trocá-las a cada 2 anos.",
    strengths: ["servem nas Séries 1000, 3000 e X3000, segundo a Philips", "duas caixas: dá para duas trocas", "originais da Philips e vendidas pela Amazon"],
    limits: ["duas caixas de uma vez: quem só quer uma troca paga a mais", "não servem nas Séries 5000 e 7000"],
    categories: ["trimmers-e-shavers"], articles: [ART],
    related: ["philips-x3053-series-3000", "philips-cabeca-sh71", "braun-cabeca-21b-series-3"]
  }
];
