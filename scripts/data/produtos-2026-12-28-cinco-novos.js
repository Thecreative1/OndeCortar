// 2026-12-28 — 5 produtos novos pedidos e aprovados pelo utilizador ("Cria os 5"). Radar (26 e 28/12), Google Trends PT e
// sugestões do Google PT; o Search Console mostra que as páginas de produto entram por código de modelo (qp2824/31,
// s5465/18, bt7670/15), por isso só modelos de marca com código pesquisado, em stock e vendidos pela Amazon (Creators API, 28/12).
// Fontes: fichas das marcas na Amazon.es (API, 28/12), philips.pt (BG5480, NT3650, MG5951), se.braun.com (S9110s: 4+1,
// 160x/s, 40°, 60 min, base, bolsa, SmartPlug, cabeça 96M) e gillette.co.uk (só para o rosto).
// O NT3650 está "Descontinuado" em philips.pt, mas em stock na Amazon.es; o sucessor NT5650 tinha envio em 3 a 7 meses.
// Vendas mensais na Amazon.es não verificadas. Sem preços nem avaliações. Não mexe em nenhum artigo.
module.exports = [
  {
    slug: "philips-bodygroom-bg5480-series-5000", name: "Philips Bodygroom Série 5000 BG5480/15", brand: "Philips", asin: "B0FJM1C3GJ",
    image: "imagens/produtos/philips-bg5480.jpg", alt: "Aparador corporal Philips Bodygroom Série 5000 BG5480/15 com acessório dobrável para as costas, três pentes, bolsa e a caixa",
    bestFor: "Corpo e costas",
    summary: "Indicado para quem quer aparar ou rapar o corpo e chegar às costas sem pedir ajuda.",
    useCase: "Faz sentido se os pelos das costas são o problema: o acessório dobrável prolonga a pega e tem vários ajustes. Também serve para o peito, as axilas e a zona íntima, a seco ou no duche.",
    highlight: "Aparador corporal da Philips com acessório dobrável para as costas, sistema de proteção da pele, pentes de 2, 3 e 5 mm e até 100 minutos de bateria, segundo a marca.",
    strengths: ["acessório dobrável com vários ajustes para chegar às costas", "corta até 0,2 mm sem pente, com proteção pensada também para a zona íntima", "100% à prova de água e até 100 minutos de bateria, segundo a Philips"],
    limits: ["só tem pentes de 2, 3 e 5 mm: não serve para aparar a barba comprida nem cortar o cabelo", "se não precisas de chegar às costas, a BG3480 da Série 3000 usa o mesmo tipo de proteção e chega"],
    categories: ["trimmers-e-shavers"],
    articles: ["como-tirar-pelos-das-costas-sozinho", "aparador-corporal-masculino-qual-escolher", "como-aparar-pelos-intimos-masculinos"],
    related: ["philips-bodygroom-bg3480", "philips-oneblade-360-face-body-qp2824", "veet-men-creme-depilatorio-corpo"]
  },
  {
    slug: "gillettelabs-maquina-barra-esfoliante-8-recargas", name: "GilletteLabs (máquina + 8 recargas)", brand: "Gillette", asin: "B0FGDPHLYT",
    image: "imagens/produtos/gillettelabs-maquina-8-recargas.jpg", alt: "Máquina de barbear GilletteLabs com barra esfoliante, edição Champions League, no suporte magnético, com as recargas e a caixa",
    bestFor: "Barbear com lâmina, de raiz",
    summary: "Indicado para quem faz a barba toda com lâmina e quer começar no sistema GilletteLabs já com recargas para vários meses.",
    useCase: "Faz sentido se ainda não tens um cabo Gillette ou se queres mudar de sistema: traz a máquina, 8 recargas e o suporte magnético. Se já tens um cabo Fusion5 ou ProGlide, sai mais simples comprar só as recargas.",
    highlight: "Máquina de barbear com barra esfoliante no cabo, que passa na pele antes das 5 lâminas, cabeça 2D FlexDisc que acompanha o rosto, suporte magnético e 8 recargas.",
    strengths: ["traz 8 recargas e suporte magnético, além da máquina", "barra esfoliante que passa antes das 5 lâminas", "cabeça 2D FlexDisc que acompanha os contornos do rosto"],
    limits: ["só aceita recargas GilletteLabs: as Fusion5, ProGlide e Mach3 não servem neste cabo", "a Gillette indica-a só para o rosto; para o corpo tem uma versão própria"],
    categories: ["navalhas-e-laminas"],
    articles: ["gillettelabs-fusion5-ou-proglide-qual-compensa", "laminas-gillette-fusion5-proglide-ou-mach3", "como-reduzir-irritacao-ao-fazer-a-barba"],
    related: ["gillette-proglide-recargas", "gillette-skinguard-sensitive-recargas", "gillette-labs-gel"]
  },
  {
    slug: "philips-nt3650-aparador-nariz", name: "Philips NT3650/16 Aparador de Nariz", brand: "Philips", asin: "B087VM4TW9",
    image: "imagens/produtos/philips-nt3650.jpg", alt: "Aparador de pelos do nariz, orelhas e sobrancelhas Philips Série 3000 NT3650/16 ao lado da caixa",
    bestFor: "Nariz, orelhas e sobrancelhas",
    summary: "Indicado para quem quer aparar os pelos do nariz e das orelhas sem puxar, e acertar as sobrancelhas com pente.",
    useCase: "Faz sentido se também aparas as sobrancelhas: traz dois pentes, de 3 e 5 mm, para as deixar todas do mesmo comprimento. Funciona a pilha AA, por isso não há cabos nem carregamentos.",
    highlight: "Aparador da Philips com lâminas protegidas, que não tocam diretamente na pele, corte dos dois lados, dois pentes para sobrancelhas (3 e 5 mm) e bolsa.",
    strengths: ["lâminas protegidas, para não tocarem diretamente na pele, segundo a Philips", "traz dois pentes para sobrancelhas, de 3 e 5 mm, e uma bolsa", "totalmente lavável"],
    limits: ["funciona com uma pilha AA, não é recarregável", "a Philips já o dá como descontinuado: compra-se enquanto houver stock"],
    categories: ["trimmers-e-shavers"],
    articles: ["aparador-de-pelos-do-nariz-qual-escolher", "pelos-nas-orelhas-porque-crescem-e-como-tirar", "como-aparar-as-sobrancelhas-homem"],
    related: ["panasonic-er-gn30", "philips-mg5951-series-5000", "philips-mg3930-series-3000"]
  },
  {
    slug: "philips-mg5951-series-5000", name: "Philips All-in-One Série 5000 MG5951/15 (11 em 1)", brand: "Philips", asin: "B0FJM24KXM",
    image: "imagens/produtos/philips-mg5951.jpg", alt: "Aparador Philips All-in-One Série 5000 MG5951/15 com pentes, aparador de nariz, acessórios para o corpo e a caixa",
    bestFor: "Tudo em um intermédio",
    summary: "Indicado para quem quer uma só máquina para barba, cabelo curto, nariz e corpo, com mais bateria do que a Série 3000.",
    useCase: "Faz sentido como ponto do meio entre a MG3930 e a MG7931: tem acessórios para o corpo e 120 minutos de bateria, sem os passos mais finos do pente de precisão da Série 7000.",
    highlight: "11 acessórios para rosto, cabeça e corpo, 17 comprimentos de 0,5 a 16 mm, pente de precisão de 1 a 3 mm em passos de 0,5 mm e 120 minutos de bateria, segundo a Philips.",
    strengths: ["11 acessórios para barba, cabelo, nariz, orelhas e corpo", "120 minutos de bateria de iões de lítio, segundo a marca", "sensor que lê a densidade da barba e lâminas de aço que não precisam de óleo"],
    limits: ["comprimentos só até 16 mm: não serve para manter cabelo comprido", "carrega por USB-A e não traz adaptador de corrente"],
    categories: ["trimmers-e-shavers"],
    articles: ["philips-multigroom-3000-5000-ou-7000-qual-escolher", "melhor-aparador-de-barba", "aparador-multifuncoes-ou-maquina-profissional-qual-compensa-mais"],
    related: ["philips-mg3930-series-3000", "philips-mg7931-series-7000", "braun-series-5-aio5545"]
  },
  {
    slug: "braun-series-9-sport-9110si", name: "Braun Series 9 Sport 9110si", brand: "Braun", asin: "B0H2SD33YY",
    image: "imagens/produtos/braun-series9-sport-9110si.jpg", alt: "Máquina de barbear elétrica de lâminas Braun Series 9 Sport 9110si preta com base de carga, bolsa de viagem e a caixa",
    bestFor: "Lâminas de rede, gama alta",
    summary: "Indicada para quem se barbeia quase todos os dias, prefere lâminas de rede e quer uma Series 9 sem centro de limpeza.",
    useCase: "Faz sentido como máquina principal para barbear rente, a seco ou no duche: a cabeça é compacta, inclina até 40° e chega melhor debaixo do nariz e ao queixo.",
    highlight: "Máquina de barbear de lâminas da Braun com tecnologia 4+1, cabeça que inclina até 40°, sensor que lê a barba 160 vezes por segundo, base de carga e bolsa de viagem.",
    strengths: ["cabeça compacta que inclina até 40° para debaixo do nariz e o queixo", "SensoAdapt: lê a densidade da barba 160 vezes por segundo e ajusta a potência, segundo a marca", "100% à prova de água, até 60 minutos de bateria e carga rápida de 5 minutos"],
    limits: ["não traz centro de limpeza: lava-se à mão, debaixo da torneira", "para quem se barbeia só de vez em quando, a Series 5 chega"],
    categories: ["trimmers-e-shavers"],
    articles: ["melhor-maquina-de-barbear-eletrica-qual-escolher", "cabeca-maquina-de-barbear-quando-trocar-e-qual-comprar", "trimmer-vs-shaver-diferencas-reais"],
    related: ["braun-series-9-pro-9625s", "braun-series5-51-b1000s", "braun-cabeca-96m-series-9"]
  }
];
