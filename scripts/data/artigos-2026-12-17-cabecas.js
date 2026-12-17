// 2026-12-17 — revista/cabeca-maquina-de-barbear-quando-trocar-e-qual-comprar/ (artigo novo, OK do utilizador a 17/12).
// Não mexe no guia melhor-maquina-de-barbear-eletrica-qual-escolher (regra de 2/11): a procura sobre cabeças de
// substituição ganha artigo próprio, que liga a esse guia.
// Procura: radar de 14/12 (Amazon.es "cabezal braun" 524, "recambio maquina" 513, "recambio braun" 352, "cabezal philips"
// 59, "laminas braun" 83) e Google PT a 17/12: "cabeça maquina de barbear philips", "cabeça de máquina de barbear braun",
// "cabeça braun serie 3/5/7/9/9 pro", "cabeça braun 53b", "cabeça máquina barbear braun serie3 32b", "cabeça de
// substituição sh71", "cabeça de corte de máquina de barbear philips sh50 50 s5000 s6000", "cabeça máquina barbear philips
// série 3000/5000", "laminas braun serie 3/5/7/9", "lâminas máquina barbear philips série 1000/3000/5000/7000/9000",
// "recarga braun serie 3/5/7/9/9 pro".
// Factos das fichas da Braun e da Philips na Amazon.es, pela Creators API a 17/12:
//   21B "compatible con todas las generaciones Serie 3"; 32B "Series 3+ y Series 3 ProSkin"; 54B "generaciones 50, 51,
//   52 de la Serie 5"; 53B "Series 5 y Series 6 (nueva generación)" (vendida por terceiro, Rainer Sells); 94M "Series 9 Pro
//   y Series 9"; 96M "todas las generaciones de la Serie 9"; Braun: "reemplazar … cada 18 meses", "Utiliza solo cabezales
//   de repuesto originales de Braun para asegurar que tu afeitadora no se dañe", "1 clic".
//   SH30/50 "Serie 3000, X3000 y 1000", "reemplazo cada 2 años"; SH50/50 "series 5000 y 6000"; SH71/50 "todas las
//   Philips S7000 y … las S5000 en ángulo", "cada 2 años", "dos sencillos pasos"; SH91/50 "Serie 9000, 9000 Prestige y
//   8000". A Series 7 da Braun e a Philips S5465 ficam sem código: não o confirmámos. Sem preços, avaliações nem testes.
const amzUrl = (asin) => "https://www.amazon.es/dp/" + asin + "?tag=ondecortar27-21&amp;language=pt_PT";
const amz = (asin, text) => "<a href=\"" + amzUrl(asin) + "\" target=\"_blank\" rel=\"sponsored nofollow noopener noreferrer\">" + text + "</a>";
const amzT = (asin, text) => "<a href=\"" + amzUrl(asin) + "\" target=\"_blank\" rel=\"sponsored nofollow noopener noreferrer\" style=\"text-decoration:underline;font-weight:700\">" + text + "</a>";
const cta = (asin, slug) =>
  "<div class=\"hero-actions\"><a class=\"btn btn-primary\" href=\"" + amzUrl(asin) + "\" target=\"_blank\" rel=\"sponsored nofollow noopener noreferrer\">Ver preço na Amazon.es</a><a class=\"btn btn-secondary\" href=\"../../produto/" + slug + "/\">Ver detalhes</a></div>";
const p = (slug, name) => "<a href=\"../../produto/" + slug + "/\">" + name + "</a>";
const r = (href, text) => "<a href=\"../../revista/" + href + "/\">" + text + "</a>";
const row = (maquina, codigo, nota, onde) =>
  "<tr><th scope=\"row\">" + maquina + "</th><td data-label=\"Cabeça\">" + codigo + "</td><td data-label=\"Nota\">" + nota + "</td><td data-label=\"Na Amazon.es\">" + onde + "</td></tr>";
const GUIA = "melhor-maquina-de-barbear-eletrica-qual-escolher";

module.exports = [
  {
    slug: "cabeca-maquina-de-barbear-quando-trocar-e-qual-comprar",
    category: "guias-de-compra",
    published: "2026-12-17",
    title: "Cabeça da máquina de barbear: quando trocar e qual comprar (Braun e Philips)",
    h1: "Cabeça da máquina de barbear: quando trocar e qual comprar",
    description: "Que cabeça serve na tua Braun ou Philips: 21B, 32B, 53B, 54B, 94M, 96M, SH30, SH50 ou SH71. Quando trocar e como evitar comprar a errada.",
    schemaDescription: "Que cabeça de substituição serve em cada máquina de barbear Braun (Series 3, 5 e 9) e Philips (Séries 1000, 3000, 5000, 7000 e 9000), quando a trocar e como distinguir as originais das compatíveis.",
    image: "imagens/revista/cabeca-maquina-de-barbear.jpg",
    imageAlt: "Máquina de barbear rotativa preta sobre fundo escuro",
    readMinutes: 6,
    criteria: "Factos publicados pela Braun e pela Philips nas fichas da Amazon.es, consultados a 17 de dezembro de 2026. Não testamos produtos.",
    lede: "A regra é simples: descobre o código da tua máquina e compra a cabeça original feita para ela. A Braun recomenda trocar a cabeça a cada 18 meses; a Philips, a cada 2 anos. Se a máquina ainda carrega bem, é o que a faz voltar a cortar como nova.",
    subcopy: "Primeiro a tabela de que cabeça serve em que máquina, depois quando trocar, como encontrar o código e porque é que as originais valem o cuidado.",
    heroActions: [["#qual-cabeca", "Ver que cabeça serve na tua máquina"], ["#quando-trocar", "Quando trocar"]],
    quick: [
      ["Que cabeça compro?", "A original com o código da tua máquina. Braun Series 3: 21B. Series 5 recente: 54B. Series 9: 96M ou 94M. Philips Série 3000: SH30. Série 7000: SH71."],
      ["De quanto em quanto tempo troco?", "A Braun recomenda a cada 18 meses e a Philips a cada 2 anos. Troca antes se a máquina começar a puxar, a irritar ou a deixar pelos."],
      ["Como sei o código da minha máquina?", "Está no corpo da máquina, por baixo ou nas costas, e no manual. Na Braun, o número antes do hífen (51-B1000s) é a geração."],
      ["Originais ou compatíveis?", "Originais. O que a Braun e a Philips publicam sobre o corte diz respeito às delas, e a Braun diz que só as originais garantem que a máquina não se estraga. As compatíveis não as testámos."]
    ],
    summary: [
      "Compra pelo código da máquina, não pela série",
      "Braun: trocar a cada 18 meses",
      "Philips: trocar a cada 2 anos",
      "Series 5 da Braun: 53B para as antigas, 54B para as recentes",
      "Series 3: 21B, mas a ProSkin e a 3+ usam a 32B",
      "Compatíveis baratas: lê o título todo"
    ],
    sideCard: {
      eyebrow: "Loja",
      title: "Cabeças originais",
      text: "As cabeças da Braun e da Philips para as máquinas da nossa seleção, com o que serve em cada uma. Se a máquina já não carrega, vê o guia.",
      actions: [["../../loja/trimmers-e-shavers/", "Ver na loja"], ["../../revista/" + GUIA + "/", "Que máquina de barbear escolher"]]
    },
    sections: [
      {
        id: "qual-cabeca",
        h2: "Que cabeça serve na tua máquina?",
        html: "<p>A cabeça escolhe-se pela máquina, e o código importa mais do que a série: há máquinas Series 5 que usam a 53B e outras a 54B. Esta tabela junta o que a Braun e a Philips indicam nas fichas das cabeças originais:</p>" +
          "<div class=\"oc-compare-wrap\"><table class=\"oc-compare-table oc-numbers-table\"><thead><tr><th scope=\"col\">Máquina</th><th scope=\"col\">Cabeça</th><th scope=\"col\">Nota</th><th scope=\"col\">Na Amazon.es</th></tr></thead><tbody>" +
          row("Braun Series 3", "21B", "Todas as gerações da Series 3, segundo a Braun.", amzT("B0F6Y9WHXF", "Ver a 21B")) +
          row("Braun Series 3 ProSkin e Series 3+", "32B", "Parece a 21B, mas é outra cabeça.", amzT("B0F6Y9KW9J", "Ver a 32B")) +
          row("Braun Series 5 (gerações 50, 51 e 52)", "54B", "As recentes: o código começa por 50-, 51- ou 52-.", amzT("B097JSNF22", "Ver a 54B")) +
          row("Braun Series 5 e 6 anteriores", "53B", "Modelos como a 5018s ou a 5050cs. Na Amazon.es, a original vinha de um vendedor terceiro.", amzT("B0872FGXB4", "Ver a 53B")) +
          row("Braun Series 9 e Series 9 Pro", "94M ou 96M", "A 96M é a cabeça da Series 9 Pro+ e serve em todas as gerações da Series 9.", amzT("B08F7RKQBL", "Ver a 96M") + " · " + amzT("B09WGWWYGH", "Ver a 94M")) +
          row("Philips Séries 1000, 3000 e X3000", "SH30", "As cabeças da Philips vêm em conjuntos de 3, uma por cada círculo.", amzT("B0GXXV1117", "Ver a SH30 (2 caixas)")) +
          row("Philips Séries 5000 e 6000 anteriores", "SH50", "As Série 5000 mais antigas, de cabeça direita.", amzT("B00ZR19API", "Ver a SH50")) +
          row("Philips Série 7000 e Série 5000 de cabeça em ângulo", "SH71", "Todas as S7000, segundo a Philips.", amzT("B08FDWPMP6", "Ver a SH71")) +
          row("Philips Séries 8000 e 9000", "SH91", "Também a 9000 Prestige.", "—") +
          "</tbody></table></div>" +
          "<p><strong>Se a tua máquina é uma das da nossa seleção, a resposta é direta:</strong> a " + p("braun-series-3-310s", "Braun Series 3 310S") + " leva a " + p("braun-cabeca-21b-series-3", "21B") + ", a " + p("braun-series5-51-b1000s", "Series 5 51-B1000s") + " a " + p("braun-cabeca-54b-series-5", "54B") + ", a " + p("braun-series-9-pro-9625s", "Series 9 Pro+ 9625S") + " a " + p("braun-cabeca-96m-series-9", "96M") + ", a " + p("philips-s7887-series-7000", "Philips Série 7000 S7887") + " a " + p("philips-cabeca-sh71", "SH71") + " e a " + p("philips-x3053-series-3000", "Série X3000 X3053") + " a " + p("philips-cabeca-sh30", "SH30") + ".</p>" +
          "<p>Duas máquinas ficam de fora porque não conseguimos confirmar a cabeça nas fontes da marca: a Braun Series 7, que tem cabeça própria, e a Philips Série 5000 S5465. Nesses casos, o código está no manual.</p>"
      },
      {
        id: "quando-trocar",
        h2: "Quando trocar a cabeça da máquina de barbear",
        html: "<p><strong>A Braun recomenda trocar a cabeça a cada 18 meses; a Philips, a cada 2 anos.</strong> As duas marcas dizem o mesmo por outras palavras: com o tempo, a rede e as lâminas gastam-se e a máquina deixa de cortar como cortava. A Braun fala em \"recuperar 100% do rendimento\"; a Philips em voltar a \"render a 100%\".</p>" +
          "<p>São prazos de referência, não datas de validade. Quem faz a barba todos os dias e tem pelo grosso gasta a cabeça mais depressa. Os sinais de que está na altura:</p><ul class=\"rich-list\">" +
          "<li>Precisas de passar mais vezes na mesma zona.</li>" +
          "<li>A máquina puxa os pelos em vez de os cortar.</li>" +
          "<li>A pele fica mais irritada do que ficava.</li>" +
          "<li>A rede tem uma amolgadela ou um furo. Neste caso, troca a cabeça antes de voltar a usar a máquina.</li></ul>" +
          ""
      },
      {
        id: "codigo",
        h2: "Como encontrar o código da tua máquina",
        html: "<p>Antes de comprar, confirma o código. Leva um minuto e evita a devolução:</p><ol class=\"rich-list\">" +
          "<li><strong>No corpo da máquina.</strong> Por baixo ou nas costas, em letras pequenas: 51-B1000s, 310s, S7887, X3053.</li>" +
          "<li><strong>Na própria cabeça.</strong> Muitas cabeças Braun trazem a série escrita na armação, como \"S9 PRO+\".</li>" +
          "<li><strong>No manual ou na caixa.</strong> O manual indica a cabeça de substituição pelo código.</li></ol>" +
          "<p><strong>Na Braun, o número antes do hífen é a geração.</strong> Uma 51-B1000s é uma Series 5 da geração 51, por isso leva a 54B. Uma 5050cs não tem hífen: é uma Series 5 mais antiga e leva a 53B. <strong>Na Philips, o primeiro algarismo diz a série:</strong> S7887 é Série 7000, S3xxx é Série 3000.</p>"
      },
      {
        id: "braun",
        h2: "Braun: 21B ou 32B, 53B ou 54B, 94M ou 96M?",
        html: "<p>É nas Braun que se fazem mais trocas por engano, porque o mesmo nome de série tem mais do que uma cabeça.</p>" +
          "<p><strong>Series 3: 21B ou 32B?</strong> A " + p("braun-cabeca-21b-series-3", "21B") + " serve em todas as gerações da Series 3, segundo a Braun. A " + amz("B0F6Y9KW9J", "32B") + " é da Series 3 ProSkin e da Series 3+. Se o nome da tua máquina tem \"ProSkin\" ou \"3+\", é a 32B.</p>" +
          "<p><strong>Series 5: 53B ou 54B?</strong> A " + p("braun-cabeca-54b-series-5", "54B") + " é das gerações 50, 51 e 52, as Series 5 recentes. A " + amz("B0872FGXB4", "53B") + " é das Series 5 e 6 anteriores. É a que mais aparece nas pesquisas, mas não serve nas Series 5 recentes.</p>" +
          "<p><strong>Series 9: 94M ou 96M?</strong> Servem as duas. A " + p("braun-cabeca-96m-series-9", "96M") + " é a da Series 9 Pro+ e a Braun diz que é compatível com todas as gerações da Series 9. A " + amz("B09WGWWYGH", "94M") + " é a da Series 9 Pro. Se a tua máquina é uma Pro+, como a 9625S, fica com a 96M.</p>" +
          cta("B097JSNF22", "braun-cabeca-54b-series-5") +
          "<p>Em todas, a troca faz-se num clique: tira-se a cabeça gasta pela armação e encaixa-se a nova até ouvir o clique.</p>"
      },
      {
        id: "philips",
        h2: "Philips: SH30, SH50, SH71 ou SH91?",
        html: "<p>As máquinas rotativas da Philips têm três cabeças redondas, por isso as cabeças de substituição vêm em conjuntos de 3. O código começa sempre por SH:</p><ul class=\"rich-list\">" +
          "<li><strong>" + p("philips-cabeca-sh30", "SH30") + "</strong> — Séries 1000, 3000 e X3000, com lâminas ComfortCut.</li>" +
          "<li><strong>" + amz("B00ZR19API", "SH50") + "</strong> — Séries 5000 e 6000 anteriores.</li>" +
          "<li><strong>" + p("philips-cabeca-sh71", "SH71") + "</strong> — todas as Série 7000 e as Série 5000 de cabeça em ângulo, com lâminas SteelPrecision.</li>" +
          "<li><strong>SH91</strong> — Séries 8000 e 9000, incluindo a 9000 Prestige.</li></ul>" +
          "<p>A Série 5000 é a que mais confunde: conforme o ano, pode levar a SH50 ou a SH71. Se a cabeça da tua máquina é inclinada em relação ao corpo, a Philips indica a SH71; se não tens a certeza, confirma no manual.</p>" +
          cta("B08FDWPMP6", "philips-cabeca-sh71") +
          "<p>A Philips diz que a troca se faz em dois passos, sem ferramentas.</p>"
      },
      {
        id: "originais",
        h2: "Cabeças originais ou compatíveis?",
        html: "<p>Na Amazon.es, por cada cabeça original aparecem várias de outras marcas \"compatíveis\", muitas vezes em packs de 2 ou 3. <strong>Não as testámos, por isso não as recomendamos nem dizemos que são más.</strong> Mas o que a Braun e a Philips publicam sobre o corte e a proteção da pele diz respeito às cabeças delas, e a Braun escreve na ficha que só as originais garantem que a máquina não se estraga.</p>" +
          "<p>Para saberes o que estás a comprar:</p><ul class=\"rich-list\">" +
          "<li><strong>Lê o título todo.</strong> \"Compatible con\" ou \"para Braun\" sem a marca à frente quer dizer, em regra, que não é da Braun.</li>" +
          "<li><strong>Procura o código.</strong> As originais têm-no no título e na caixa: 54B, 96M, SH71.</li>" +
          "<li><strong>Vê quem vende.</strong> A 17 de dezembro de 2026, as cabeças originais das máquinas da nossa seleção eram vendidas pela própria Amazon. Confirma à data da compra, porque muda.</li></ul>"
      },
      {
        id: "trocar-ou-nova",
        h2: "Trocar a cabeça ou comprar uma máquina nova?",
        html: "<p>Se a máquina carrega bem e só corta pior, troca a cabeça: é a peça que se gasta, e é para isso que as marcas a vendem à parte. Se a bateria já não aguenta um barbear, ou se a cabeça original da tua máquina já não se encontra à venda, compensa mais pensar numa máquina nova.</p>" +
          "<p>Para esse caso, vê " + r(GUIA, "que máquina de barbear elétrica escolher") + ". E se usas um OneBlade, a peça que se troca é a lâmina: está em " + r("laminas-oneblade-qual-comprar-e-quanto-duram", "lâminas OneBlade: qual comprar e quanto duram") + ".</p>"
      }
    ],
    faq: [
      ["De quanto em quanto tempo se troca a cabeça da máquina de barbear?", "A Braun recomenda a cada 18 meses e a Philips a cada 2 anos. Troca antes se a máquina começar a puxar, a irritar a pele, a deixar pelos ou se a rede tiver algum dano."],
      ["Que cabeça serve na Braun Series 5?", "Depende da geração. As Series 5 recentes (gerações 50, 51 e 52, com o código a começar por 50-, 51- ou 52-) usam a 54B. As Series 5 e 6 anteriores, como a 5018s ou a 5050cs, usam a 53B."],
      ["Qual é a diferença entre a cabeça Braun 21B e a 32B?", "A 21B serve em todas as gerações da Series 3. A 32B é da Series 3 ProSkin e da Series 3+. Se o nome da tua máquina tem \"ProSkin\" ou \"3+\", é a 32B."],
      ["A cabeça 94M serve na Braun Series 9 Pro+?", "A Braun indica a 94M para a Series 9 Pro e a Series 9. A cabeça da Series 9 Pro+ é a 96M, que a marca diz servir em todas as gerações da Series 9."],
      ["Que cabeça serve na Philips Série 3000?", "A SH30, que a Philips indica para as Séries 1000, 3000 e X3000."],
      ["A cabeça SH71 serve na Philips Série 5000?", "Só nas Série 5000 de cabeça em ângulo, segundo a Philips. Serve em todas as Série 7000. As Série 5000 mais antigas, de cabeça direita, usam a SH50."],
      ["As cabeças compatíveis valem a pena?", "Não as testámos, por isso não as recomendamos nem dizemos que são más. O que a Braun e a Philips publicam sobre o corte e a proteção da pele diz respeito às cabeças originais."],
      ["Vale mais a pena trocar a cabeça ou comprar uma máquina nova?", "Se a máquina carrega bem e só corta pior, troca a cabeça. Se a bateria já não aguenta um barbear, compensa mais uma máquina nova."]
    ],
    faqCta: "Vê as cabeças na <a href=\"../../loja/trimmers-e-shavers/\">loja</a> ou o guia <a href=\"../../revista/" + GUIA + "/\">que máquina de barbear elétrica escolher</a>.",
    related: [GUIA, "laminas-oneblade-qual-comprar-e-quanto-duram", "trimmer-vs-shaver-diferencas-reais"],
    finalCta: {
      h2: "Primeiro o código, depois a cabeça",
      text: "Confirma o código no corpo da máquina, compra a cabeça original com esse código e troca-a a cada 18 meses na Braun ou 2 anos na Philips.",
      actions: [["#qual-cabeca", "Ver a tabela"], ["../../revista/" + GUIA + "/", "Que máquina de barbear escolher"]]
    }
  }
];
