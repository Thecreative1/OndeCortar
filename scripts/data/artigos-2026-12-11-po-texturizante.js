// 2026-12-11 — revista/po-texturizante-e-spray-de-sal-cabelo-homem/ (artigo novo; não mexe no guia pomada/cera/gel).
// Procura (Google PT, 11/12): "pó texturizante" (cabelo volume got2b, para cabelo continente, homem, mercadona),
// "pó texturizador" (masculino, faz mal), "pó de volume cabelo" (homem, mercadona, continente), "pó para cabelo homem";
// "spray de sal marinho" (para cabelo, para que serve, onde comprar, faz mal, caseiro, masculino), "spray de sal cabelo"
// (liso, caseiro), "estraga o cabelo", "como usar spray de sal no cabelo", "spray água do mar cabelo" (homem, mercadona,
// continente), "slick gorilla portugal". Amazon.es a 30/11: pó 3 000+/2 000+/700+, spray 1 000+ compras/mês.
// Factos dos produtos: fichas das marcas na Amazon.es, pela Creators API, a 11/12. O resto são conselhos gerais.
const cta = (asin, slug) =>
  "<div class=\"hero-actions\"><a class=\"btn btn-primary\" href=\"https://www.amazon.es/dp/" + asin + "?tag=ondecortar27-21&amp;language=pt_PT\" target=\"_blank\" rel=\"sponsored nofollow noopener noreferrer\">Ver preço na Amazon.es</a><a class=\"btn btn-secondary\" href=\"../../produto/" + slug + "/\">Ver detalhes</a></div>";
const p = (slug, name) => "<a href=\"../../produto/" + slug + "/\">" + name + "</a>";
const r = (href, text) => "<a href=\"../../revista/" + href + "/\">" + text + "</a>";
const table = (heads, rows) =>
  "<div class=\"oc-compare-wrap\"><table class=\"oc-compare-table oc-numbers-table\"><thead><tr>" + heads.map((h) => "<th scope=\"col\">" + h + "</th>").join("") + "</tr></thead><tbody>" +
  rows.map((c) => "<tr><th scope=\"row\">" + c[0] + "</th>" + c.slice(1).map((x, i) => "<td data-label=\"" + heads[i + 1] + "\">" + x + "</td>").join("") + "</tr>").join("") + "</tbody></table></div>";

const SG = "slick-gorilla-po-texturizante";
const G2B = "got2b-powderful-po-volume";
const DJ = "dr-jackson-antidot-po-texturizante";
const SAL = "slick-gorilla-spray-de-sal-marinho";

module.exports = [
  {
    slug: "po-texturizante-e-spray-de-sal-cabelo-homem",
    category: "guias-de-compra",
    published: "2026-12-11",
    title: "Pó texturizante ou spray de sal: qual usar no cabelo",
    h1: "Pó texturizante ou spray de sal: qual usar para dar volume ao cabelo",
    description: "Pó texturizante ou spray de sal marinho? Para que serve cada um, como usar no cabelo de homem, se estraga ou faz mal e qual escolher para o teu corte.",
    schemaDescription: "Pó texturizante e spray de sal marinho para cabelo de homem: para que servem, a diferença, como usar sem exagerar, se fazem mal ao cabelo e qual escolher.",
    image: "imagens/revista/po-texturizante-cabelo-homem.jpg",
    imageAlt: "Homem de casaco de ganga, com o cabelo penteado para o lado com volume e textura e os lados curtos",
    readMinutes: 7,
    criteria: "Características conforme publicadas pelas marcas nas fichas da Amazon.es, consultadas a 11 de dezembro de 2026. Os conselhos de uso são gerais: confirma sempre a embalagem. Não testamos produtos.",
    lede: "Se o teu cabelo é curto e cai sem volume, usa pó texturizante: levanta a raiz em segundos e não deixa brilho. Se é médio ou ondulado e queres um ar de praia, usa spray de sal marinho. São produtos diferentes para o mesmo problema, o cabelo que não tem corpo, e a escolha depende quase só do comprimento.",
    subcopy: "O que faz cada um, como usar sem ficar com o cabelo áspero, se fazem mal e quais escolhíamos.",
    heroActions: [["#diferenca", "Pó ou spray?"], ["#qual-escolher", "Qual escolher"]],
    quick: [
      ["Para que serve o pó texturizante?", "Para dar volume na raiz e textura, com acabamento mate. Usa-se no cabelo seco e em pouca quantidade."],
      ["Para que serve o spray de sal marinho?", "Para dar ondas, separação e corpo, com ar de praia. Serve também de base antes da cera ou da argila."],
      ["Cabelo curto?", "Pó. Num crop ou num topo despenteado, o spray de sal tem pouco cabelo onde trabalhar."],
      ["Fazem mal ao cabelo?", "Usados com moderação e bem lavados, o mais comum é deixarem o cabelo seco ou áspero. Se o couro cabeludo irritar, para."]
    ],
    summary: [
      "Cabelo curto e sem volume: pó texturizante",
      "Cabelo médio ou ondulado: spray de sal marinho",
      "Pó: cabelo seco, na raiz, um pouco de cada vez",
      "Spray: borrifar, amassar com as mãos e deixar secar",
      "Os dois deixam acabamento mate, sem brilho",
      "Lavar bem no fim do dia evita acumulação"
    ],
    sideCard: {
      eyebrow: "Loja",
      title: "Pomadas, ceras e pós",
      text: "Pós texturizantes, spray de sal, argilas, pomadas e cremes para caracóis, com o que cada um faz bem e as limitações.",
      actions: [["../../loja/pomadas-e-ceras/", "Ver pomadas e ceras"], ["../../revista/pomada-cera-ou-gel-cabelo-homem/", "Pomada, cera ou gel?"]]
    },
    sections: [
      {
        id: "diferenca",
        h2: "Pó texturizante ou spray de sal: a diferença",
        html: "<p>Os dois dão corpo e tiram o brilho. O que muda é onde atuam: o pó trabalha na raiz e levanta; o spray trabalha no comprimento e separa. Por isso o pó se nota logo num corte curto, e o spray só começa a compensar quando há cabelo suficiente para fazer onda.</p>" +
          table(["", "Pó texturizante", "Spray de sal marinho"], [
            ["Faz melhor", "Volume na raiz", "Ondas, separação e corpo"],
            ["Cabelo", "Curto a médio, fino ou sem volume", "Médio a comprido, liso com algum corpo ou ondulado"],
            ["Aplica-se", "Com o cabelo seco", "Antes de secar, ou no cabelo seco para reavivar"],
            ["Fixação", "Leve a forte, conforme o pó", "Leve"],
            ["Acabamento", "Mate", "Mate, com ar de praia"],
            ["Cuidado", "Em excesso, o cabelo fica áspero", "O sal pode secar o cabelo"]
          ]) +
          "<p><strong>A nossa posição: com o cabelo curto, compra o pó e esquece o spray.</strong> É o que se nota mais e o que gasta menos tempo de manhã. O spray ganha a partir do momento em que tens comprimento para amassar com as mãos. Se queres brilho ou um penteado com risca, nenhum dos dois serve: vê " + r("pomada-cera-ou-gel-cabelo-homem", "pomada, cera, argila ou gel") + ".</p>"
      },
      {
        id: "po",
        h2: "Pó texturizante: para que serve e em que cortes resulta",
        html: "<p>O pó texturizante, também chamado pó de volume ou pó volumizador, é um pó fino, muitas vezes com sílica, que cria atrito entre os fios. O cabelo deixa de escorregar, fica de pé na raiz e parece mais cheio. Como absorve gordura, tira também o brilho.</p><ul class=\"rich-list\">" +
          "<li><strong>Resulta bem</strong> em crop com franja, topo despenteado, lados em degradê e cabelo fino que cai a meio da manhã.</li>" +
          "<li><strong>Resulta menos</strong> em cabelo muito comprido, muito encaracolado ou em penteados polidos.</li>" +
          "<li><strong>Não faz crescer cabelo.</strong> Dá volume enquanto lá está. Se o que queres é tapar zonas com menos cabelo, o produto certo são as " + r("como-disfarcar-a-calvicie-fibras-capilares", "fibras capilares") + ", que têm cor.</li></ul>" +
          "<p>Se ainda estás a escolher o corte, vê " + r("cortes-de-cabelo-masculino-qual-combina-comigo", "que corte combina contigo") + ". Um topo com textura feita à tesoura precisa de muito menos pó.</p>"
      },
      {
        id: "como-usar-po",
        h2: "Como usar pó texturizante sem exagerar",
        html: "<ol class=\"rich-list\">" +
          "<li><strong>Seca bem o cabelo.</strong> Em cabelo molhado o pó empasta.</li>" +
          "<li><strong>Põe pouco.</strong> Um ou dois toques do frasco na raiz chegam para começar. Se preferires, põe nas palmas das mãos, esfrega e passa pelo cabelo.</li>" +
          "<li><strong>Afasta o frasco da cara</strong> e aplica devagar, para não respirares o pó nem o deixares cair nos olhos.</li>" +
          "<li><strong>Massaja a raiz com os dedos</strong> e levanta. Nada de pente: alisa o volume que acabaste de criar.</li>" +
          "<li><strong>Se cair a meio do dia</strong>, mexe outra vez na raiz com os dedos antes de pores mais.</li></ol>" +
          "<p>Se ficares com zonas brancas, puseste pó a mais no mesmo sítio: espalha com os dedos. E lava com champô no fim do dia, sobretudo se usares todos os dias.</p>"
      },
      {
        id: "spray",
        h2: "Spray de sal marinho: para que serve e como usar",
        html: "<p>O spray de sal marinho, o \"spray de água do mar\" ou <em>sea salt spray</em>, imita o que acontece ao cabelo depois de um dia de praia: fica mais encorpado, separado e com ondas. Faz sentido em cabelo médio, ondulado ou fino que fica sem corpo depois de lavar.</p><ol class=\"rich-list\">" +
          "<li><strong>Seca o cabelo com a toalha</strong>, até ficar só húmido.</li>" +
          "<li><strong>Borrifa no comprimento</strong>, não só por cima.</li>" +
          "<li><strong>Amassa com as mãos</strong>, das pontas para a raiz, para marcar a onda.</li>" +
          "<li><strong>Deixa secar ao ar</strong> ou usa o secador com pouco calor. Ao ar fica mais natural; com secador, mais volume.</li>" +
          "<li><strong>Para segurar mais</strong>, acaba com um pouco de argila ou cera. O spray faz de base.</li></ol>" +
          "<p><strong>Em cabelo liso</strong>, dá corpo e textura, mas não cria caracóis. <strong>Em cabelo encaracolado</strong>, usa pouco: o sal pode secar, e um creme próprio costuma fazer melhor. Explicamos em " + r("cabelo-encaracolado-homem-corte-e-cuidados", "cabelo encaracolado: corte e cuidados") + ".</p>"
      },
      {
        id: "qual-escolher",
        h2: "Qual escolher: os três pós e o spray",
        html: "<p>Escolhemos pelo que se vende na Amazon.es e pelo que cada marca publica na ficha.</p>" +
          table(["Produto", "Fixação", "Quantidade", "Para quem"], [
            [p(SG, "Slick Gorilla pó"), "Flexível", "20 g", "A maioria dos cortes curtos"],
            [p(G2B, "Got2b Powderful"), "Leve (nível 2 de 6)", "10 g", "Experimentar pela primeira vez"],
            [p(DJ, "Dr. Jackson Antidot 1.5"), "Forte e flexível", "20 g", "Cabelo que volta a cair"],
            [p(SAL, "Slick Gorilla spray de sal"), "Leve e flexível", "200 ml", "Cabelo médio ou ondulado"]
          ]) +
          "<h3>O que escolhíamos: Slick Gorilla pó texturizante</h3>" +
          "<p>O " + p(SG, "pó da Slick Gorilla") + " é o meio-termo certo: volume na raiz, acabamento mate e uma fixação que deixa mexer no cabelo ao longo do dia, segundo a marca, que foi criada por dois irmãos barbeiros. É vendido pela loja oficial da marca na Amazon.es.</p>" +
          cta("B06XZNJWZL", SG) +
          "<h3>Para experimentar: Got2b Powderful</h3>" +
          "<p>O " + p(G2B, "Got2b Powderful") + " tem fixação leve e só 10 g. É a forma mais simples de perceberes se gostas da sensação do pó, que é seca e um pouco áspera ao toque e não agrada a toda a gente.</p>" +
          cta("B004S9WHUU", G2B) +
          "<h3>Para mais fixação: Dr. Jackson Antidot 1.5</h3>" +
          "<p>O " + p(DJ, "Antidot 1.5") + " é descrito pela marca como uma cera em pó, com fixação forte mas flexível. Faz sentido se o teu cabelo volta a cair com um pó mais leve.</p>" +
          "<h3>O spray: Slick Gorilla Sea Salt Spray</h3>" +
          "<p>O " + p(SAL, "spray de sal da Slick Gorilla") + " junta ao sal aloé vera, vitamina B5 e extrato de algas. A marca indica-o para usar sozinho ou antes de argila, cera ou pomada.</p>" +
          cta("B08XL8P2V9", SAL)
      },
      {
        id: "faz-mal",
        h2: "O pó texturizante faz mal? E o spray de sal estraga o cabelo?",
        html: "<p>São as duas dúvidas mais pesquisadas, e a resposta é parecida: o problema costuma ser o excesso, não o produto.</p><ul class=\"rich-list\">" +
          "<li><strong>Pó:</strong> deixa o cabelo áspero e mais difícil de pentear. Se puxares com força, partes fios. Passa primeiro os dedos, ou lava, antes de usares o pente.</li>" +
          "<li><strong>Spray de sal:</strong> o sal pode secar o cabelo, sobretudo se já for seco, pintado ou descolorado. Usa em dias alternados e põe amaciador quando lavares.</li>" +
          "<li><strong>Couro cabeludo:</strong> os dois acumulam se não lavares. Com comichão, vermelhidão ou descamação, para de usar. Se for caspa, vê " + r("champo-anticaspa-homem-qual-escolher", "que champô anticaspa escolher") + ".</li>" +
          "<li><strong>Queda:</strong> se notas mais cabelo a cair, com ou sem produto, fala com um médico em vez de mudares de marca.</li></ul>"
      },
      {
        id: "caseiro",
        h2: "Spray de sal caseiro: vale a pena?",
        html: "<p>Dá para fazer: uma colher de chá rasa de sal marinho fino dissolvida em 250 ml de água morna, num frasco com spray. Agita antes de usar e faz pouca quantidade de cada vez, porque não leva conservantes.</p>" +
          "<p>Serve para perceberes se gostas do efeito. O que perdes são os ingredientes que os sprays de marca juntam para compensar o sal, como o aloé vera, por isso o caseiro tende a deixar o cabelo mais seco. Não aumentes o sal para ter mais efeito: só fica mais áspero e entope o spray.</p>"
      },
      {
        id: "onde-comprar",
        h2: "Supermercado, barbearia ou Amazon?",
        html: "<p>Muita gente procura o pó e o spray no Continente ou na Mercadona. Seja onde for, compara três coisas na embalagem: a <strong>fixação</strong>, os <strong>gramas</strong> (há frascos de 10 e de 20 g, e o preço engana) e o <strong>acabamento</strong>, que deve dizer mate.</p>" +
          "<p>Na barbearia tens uma vantagem: o barbeiro põe-te o produto no fim do corte e vês logo se resulta no teu cabelo. Pede-lhe que te mostre a quantidade. Encontras barbearias perto de ti no <a href=\"../../#mapa\">mapa do OndeCortar</a>.</p>"
      }
    ],
    faq: [
      ["Para que serve o pó texturizante?", "Para dar volume na raiz e textura ao cabelo, com acabamento mate. Usa-se com o cabelo seco e em pouca quantidade, e resulta melhor em cabelo curto a médio."],
      ["Para que serve o spray de sal marinho no cabelo?", "Para dar corpo, separação e ondas, com um ar de praia. Também serve de base antes de argila, cera ou pomada."],
      ["O pó texturizante faz mal ao cabelo?", "Com moderação e bem lavado, o mais comum é deixar o cabelo áspero. Evita puxar com o pente e para de usar se o couro cabeludo irritar."],
      ["O spray de sal marinho estraga o cabelo?", "O sal pode secar o cabelo, sobretudo se já for seco, pintado ou descolorado. Usa em dias alternados e põe amaciador quando lavares."],
      ["Posso usar pó texturizante todos os dias?", "Podes, desde que uses pouco e laves bem o cabelo para o pó não acumular. Se a raiz ficar com comichão ou o cabelo muito seco, faz pausas."],
      ["O spray de sal funciona em cabelo liso?", "Dá corpo e textura, mas não cria caracóis. Num cabelo liso e curto, o pó texturizante nota-se mais."],
      ["Posso usar o pó e o spray juntos?", "Podes: spray primeiro, com o cabelo húmido, deixar secar, e depois um pouco de pó na raiz. Na maioria dos cortes um só chega."]
    ],
    faqCta: "Vê o <a href=\"../../produto/" + SG + "/\">pó da Slick Gorilla</a>, o <a href=\"../../produto/" + G2B + "/\">Got2b Powderful</a> ou o <a href=\"../../produto/" + SAL + "/\">spray de sal marinho</a>.",
    related: ["pomada-cera-ou-gel-cabelo-homem", "cortes-de-cabelo-masculino-qual-combina-comigo", "cabelo-encaracolado-homem-corte-e-cuidados"],
    finalCta: {
      h2: "Curto, pó. Médio, spray.",
      text: "Começa com menos do que achas que precisas e mexe com os dedos. Acrescentar demora dois segundos; tirar obriga a lavar.",
      actions: [["../../loja/pomadas-e-ceras/", "Ver pomadas, ceras e pós"], ["../../cidades/", "Barbearias por cidade"]]
    }
  }
];
