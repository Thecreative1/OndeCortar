// 2026-12-30 — 5 produtos novos escolhidos pelo utilizador ("Criar os cinco"): modelos que mais vendem na Worten
// (ordem "Mais vendidos", 30/12) e que ainda não estavam no site, na versão vendida pela Amazon.es (stock e vendedor
// pela Creators API, 30/12). A X5004 é a irmã da X5006 e a S3241/12 a irmã da S3143 e da S3242 da Worten.
// Regra do utilizador (30/12): acrescentar ao lado do que existe, sem trocar nem tirar produtos.
// Fontes: especificações e funções da Philips Portugal (serviço de dados do site, 30/12) e fichas da Philips na Amazon.es.
// O PowerAdapt da HS5980 vem com 125 leituras/s na Philips Portugal e 250 na Amazon.es: número omitido.
// Sem preços nem avaliações.
module.exports = [
  {
    slug: "philips-hs5980-head-shaver", name: "Philips Head Shaver Série 5000 Pro HS5980/15", brand: "Philips", asin: "B0FJS57295",
    image: "imagens/produtos/philips-hs5980.jpg", alt: "Máquina de rapar a cabeça Philips Head Shaver Série 5000 Pro HS5980/15 com tampa, bolsa, cabo USB e a caixa",
    bestFor: "Cabeça rapada, o essencial",
    summary: "Indicada para quem rapa a cabeça em casa e quer as mesmas lâminas da Série 7000 Pro, sem os extras.",
    useCase: "Faz sentido se rapas a cabeça várias vezes por semana e carregas a máquina em casa: tem as mesmas 36 lâminas ComfortCut da Série 7000 Pro e recolhe os pelos em vez de os largar no lavatório.",
    highlight: "Máquina de rapar a cabeça da Philips com 36 lâminas ComfortCut, cabeça flexível a 360°, recolha de pelos e até 60 minutos de bateria com uma hora de carga, segundo a marca.",
    strengths: ["36 lâminas ComfortCut e cabeça flexível a 360°, como na Série 7000 Pro", "recolhe os pelos enquanto rapas, para não ficarem no lavatório", "60 minutos com uma hora de carga; 5 minutos chegam para rapar uma vez, segundo a Philips"],
    limits: ["rapa rente e não deixa comprimento: com cabelo comprido, passa primeiro uma máquina de cortar", "a Philips manda trocar as cabeças a cada 6 meses: conta com esse gasto"],
    categories: ["trimmers-e-shavers"],
    articles: ["como-rapar-a-cabeca-em-casa-shaver-ou-maquina", "buzz-cut-corte-militar-que-numero-pedir"],
    related: ["philips-hs7980-head-shaver", "remington-rx5-xr1501", "philips-hc5650-series-5000"]
  },
  {
    slug: "philips-bodygroom-bg7480-series-7000", name: "Philips Bodygroom Série 7000 BG7480/15", brand: "Philips", asin: "B0FJM3ZVLJ",
    image: "imagens/produtos/philips-bg7480.jpg", alt: "Aparador corporal Philips Bodygroom Série 7000 BG7480/15 com cabeça de aparar, pentes, acessório dobrável para as costas, bolsa e a caixa",
    bestFor: "Corpo todo, gama alta",
    summary: "Indicado para quem trata do corpo todo com frequência e quer uma cabeça para rapar e outra para aparar.",
    useCase: "Faz sentido se ora rapas ora deixas algum comprimento: trocas a cabeça em vez de trocar de máquina. A luz ajuda nas zonas onde se vê mal e o acessório dobrável chega às costas.",
    highlight: "Aparador corporal da Philips com duas cabeças, uma flexível para rapar e outra para aparar, 11 comprimentos, luz, acessório dobrável para as costas e até 120 minutos de bateria, segundo a marca.",
    strengths: ["duas cabeças: uma para rapar, que acompanha o corpo, e outra para aparar", "11 comprimentos, com passos de 0,5 mm entre 1 e 3 mm, e um pente próprio para a zona íntima", "luz, acessório dobrável para as costas e até 120 minutos de bateria"],
    limits: ["são mais peças para lavar, secar e guardar do que num aparador simples", "se só aparas de vez em quando, a BG5480 da Série 5000 também chega às costas e basta"],
    categories: ["trimmers-e-shavers"],
    articles: ["como-tirar-pelos-das-costas-sozinho", "aparador-corporal-masculino-qual-escolher", "como-aparar-pelos-intimos-masculinos"],
    related: ["philips-bodygroom-bg5480-series-5000", "philips-bodygroom-bg3480", "philips-oneblade-intimate-qp1924"]
  },
  {
    slug: "philips-x5004-series-5000x", name: "Philips Série 5000X X5004/00", brand: "Philips", asin: "B0CVXRZ4QV",
    image: "imagens/produtos/philips-x5004.jpg", alt: "Máquina de barbear rotativa Philips Série 5000X X5004/00 azul-escura ao lado da caixa e do cabo USB",
    bestFor: "Barba rente todos os dias",
    summary: "Indicada para quem faz a barba toda, todos os dias, e quer uma rotativa que deslize melhor na pele, sem acessórios.",
    useCase: "Faz sentido se só queres barbear: tem um revestimento que reduz a fricção e as cabeças rodam 360° para não perder o contacto no queixo e no pescoço.",
    highlight: "Máquina de barbear rotativa da Philips com 27 lâminas PowerCut autoafiáveis, revestimento SkinGlide contra a fricção, cabeças flexíveis a 360° e 50 minutos de bateria, segundo a marca.",
    strengths: ["revestimento SkinGlide, que segundo a Philips desliza 20% melhor na pele", "27 lâminas PowerCut autoafiáveis e cabeças flexíveis a 360°", "à prova de água IPX7: a seco, com espuma ou no duche"],
    limits: ["não traz aparador para bigode e patilhas nem bolsa: só a máquina, a tampa e o cabo", "é rotativa: para lâminas de rede, vê a Braun Series 5"],
    categories: ["trimmers-e-shavers"],
    articles: ["melhor-maquina-de-barbear-eletrica-qual-escolher", "cabeca-maquina-de-barbear-quando-trocar-e-qual-comprar", "como-reduzir-irritacao-ao-fazer-a-barba"],
    related: ["philips-s5465-series-5000", "philips-s3241-series-3000", "philips-s7887-series-7000"]
  },
  {
    slug: "philips-s3241-series-3000", name: "Philips Série 3000 S3241/12", brand: "Philips", asin: "B0CHMPNCM4",
    image: "imagens/produtos/philips-s3241.jpg", alt: "Máquina de barbear rotativa Philips Série 3000 S3241/12 cinzenta com tampa, bolsa de viagem, cabo USB e a caixa",
    bestFor: "Entrada de gama completa",
    summary: "Indicada para quem quer uma rotativa simples já com aparador de patilhas, bolsa e bateria para várias semanas.",
    useCase: "Faz sentido como primeira máquina para usar em casa e levar em viagem: são cerca de 20 barbas por carga, segundo a Philips, que a indica também para rapar a cabeça.",
    highlight: "Máquina de barbear rotativa da Philips com 27 lâminas PowerCut autoafiáveis, cabeças que fletem em cinco direções, aparador de bigode e patilhas, bolsa e 60 minutos de bateria, segundo a marca.",
    strengths: ["60 minutos de bateria, cerca de 20 barbas por carga, segundo a Philips", "aparador para bigode e patilhas e bolsa de viagem incluídos", "cabeças que fletem em cinco direções, a seco ou no duche"],
    limits: ["só funciona sem fio: se ficar sem carga, tens de esperar uns minutos", "as cabeças não rodam 360° como nas Séries 5000 e 5000X"],
    categories: ["trimmers-e-shavers"],
    articles: ["melhor-maquina-de-barbear-eletrica-qual-escolher", "cabeca-maquina-de-barbear-quando-trocar-e-qual-comprar", "trimmer-vs-shaver-diferencas-reais"],
    related: ["philips-x3053-series-3000", "philips-x5004-series-5000x", "philips-cabeca-sh30"]
  },
  {
    slug: "philips-oneblade-360-qp2734", name: "Philips OneBlade 360 QP2734/30", brand: "Philips", asin: "B0C815WY3Z",
    image: "imagens/produtos/philips-qp2734.jpg", alt: "Philips OneBlade 360 QP2734/30 com lâmina 360 extra, pente ajustável 5 em 1, cabo USB e a caixa",
    bestFor: "Barba curta, um só pente",
    summary: "Indicado para quem mantém a barba entre 1 e 5 mm e quer mudar o comprimento sem trocar de pente.",
    useCase: "Faz sentido se usas o OneBlade só no rosto: um pente ajustável faz os cinco comprimentos, e a bateria de lítio dá 60 minutos com 4 horas de carga, segundo a Philips.",
    highlight: "OneBlade 360 para o rosto com pente ajustável de 1 a 5 mm, duas lâminas 360 e bateria de iões de lítio de 60 minutos, segundo a Philips.",
    strengths: ["um só pente ajustável, de 1 a 5 mm", "bateria de iões de lítio: 60 minutos com 4 horas de carga", "traz 2 lâminas 360, até 4 meses de uso cada uma, segundo a marca"],
    limits: ["é só para o rosto: não traz kit corporal", "o pente acaba nos 5 mm: para barba comprida, o OneBlade Pro 360 vai mais longe"],
    categories: ["trimmers-e-shavers"],
    articles: ["qual-oneblade-comprar", "laminas-oneblade-qual-comprar-e-quanto-duram", "melhor-aparador-de-barba"],
    related: ["philips-oneblade-360-qp2724", "philips-oneblade-360-face-body-qp2824", "philips-oneblade-laminas-360"]
  }
];
