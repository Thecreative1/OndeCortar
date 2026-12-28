// 2026-12-28 — três artigos novos (OK do utilizador a 28/12: "Escreve os 3") para ligar os 5 produtos de 28/12.
// Nenhum artigo existente é reescrito (regra de 2/11): estes ligam aos guias que já funcionam.
//
// Procura (sugestões do Google PT, 28/12):
//  1. Costas: "como tirar pelos das costas sozinho", "pelos nas costas homem", "… é normal", "… o que fazer",
//     "depilar as costas sozinho / com cera / a laser / com gillette", "aparador de pelos (para as) costas",
//     "aparador de pelos philips costas", "creme depilatorio masculino costas", "pelos encravados costas".
//  2. GilletteLabs: "gillette labs vs fusion 5 / proglide / mach 3 / skinguard", "gillette labs recargas",
//     "gillette labs como funciona", "gillette fusion 5 ou proglide / mach 3".
//  3. Philips: "philips multigroom 5000 vs 7000", "all in one trimmer 3000 vs 5000 vs 7000 vs 9000",
//     "philips multigroom series 3000 / 5000 / 7000", códigos MG3930, MG5940, MG5950, MG7931, MG7950.
//
// Fontes: Philips (philips.pt e fichas da Amazon.es pela Creators API, 28/12), Gillette (fichas da Amazon.es e
// gillette.co.uk, 28/12 e 20/11), Veet Men (ficha da Amazon.es, já na página do produto). Pele: NHS "Ingrown hairs" e
// Cleveland Clinic "How to shave", lidos a 28/12. Sem preços, avaliações nem "testámos".
const amzUrl = (asin) => "https://www.amazon.es/dp/" + asin + "?tag=ondecortar27-21&amp;language=pt_PT";
const cta = (asin, slug) =>
  "<div class=\"hero-actions\"><a class=\"btn btn-primary\" href=\"" + amzUrl(asin) + "\" target=\"_blank\" rel=\"sponsored nofollow noopener noreferrer\">Ver preço na Amazon.es</a><a class=\"btn btn-secondary\" href=\"../../produto/" + slug + "/\">Ver detalhes</a></div>";
const p = (slug, name) => "<a href=\"../../produto/" + slug + "/\">" + name + "</a>";
const r = (href, text) => "<a href=\"../../revista/" + href + "/\">" + text + "</a>";
const ext = (href, text) => "<a href=\"" + href + "\" target=\"_blank\" rel=\"noopener\">" + text + "</a>";
const table = (heads, rows) =>
  "<div class=\"oc-compare-wrap\"><table class=\"oc-compare-table oc-numbers-table\"><thead><tr>" +
  heads.map((h) => "<th scope=\"col\">" + h + "</th>").join("") + "</tr></thead><tbody>" +
  rows.map((c) => "<tr><th scope=\"row\">" + c[0] + "</th>" +
    c.slice(1).map((v, i) => "<td data-label=\"" + heads[i + 1] + "\">" + v + "</td>").join("") + "</tr>").join("") +
  "</tbody></table></div>";
const list = (items) => "<ul class=\"rich-list\">" + items.map((i) => "<li>" + i + "</li>").join("") + "</ul>";
const steps = (items) => "<ol class=\"rich-list\">" + items.map((i) => "<li>" + i + "</li>").join("") + "</ol>";

const BG5480 = "philips-bodygroom-bg5480-series-5000";
const BG3480 = "philips-bodygroom-bg3480";
const VEET = "veet-men-creme-depilatorio-corpo";
const LABS = "gillettelabs-maquina-barra-esfoliante-8-recargas";
const MG3 = "philips-mg3930-series-3000";
const MG5 = "philips-mg5951-series-5000";
const MG7 = "philips-mg7931-series-7000";
const NT = "philips-nt3650-aparador-nariz";
const NHS = "https://www.nhs.uk/conditions/ingrown-hairs/";
const CLEVELAND = "https://health.clevelandclinic.org/how-to-shave";

module.exports = [
  {
    slug: "como-tirar-pelos-das-costas-sozinho",
    category: "guias-de-compra",
    published: "2026-12-28",
    title: "Como tirar os pelos das costas sozinho: aparador, creme ou cera",
    h1: "Como tirar os pelos das costas sozinho",
    description: "Pelos nas costas: como os tirar sozinho com aparador, creme ou lâmina, quando compensa a cera ou o laser e como evitar pelos encravados.",
    schemaDescription: "Como tirar os pelos das costas sem ajuda: aparador com acessório para as costas, creme depilatório, lâmina, cera e laser, com o passo a passo e os cuidados para evitar pelos encravados.",
    image: "imagens/revista/costas-homem-preto-branco.jpg",
    imageAlt: "Costas nuas de um homem, a preto e branco",
    readMinutes: 6,
    criteria: "Características publicadas pela Philips e pela Veet, consultadas a 28 de dezembro de 2026. Cuidados com a pele segundo o NHS e a Cleveland Clinic. Não testamos produtos.",
    lede: "Se vives sozinho ou não queres pedir ajuda, o mais prático é um aparador de corpo com acessório para as costas: chega onde a mão não chega e é mais difícil magoares-te do que com uma lâmina. O creme depilatório deixa a pele lisa, mas espalhá-lo sozinho é mais difícil. Cera e laser são para fazer com um profissional.",
    subcopy: "Que método escolher, como fazer sozinho passo a passo e o que evitar para não acabares com borbulhas e pelos encravados.",
    heroActions: [["#metodo", "Comparar os métodos"], ["#passo-a-passo", "Ver o passo a passo"]],
    quick: [
      ["Qual é a forma mais fácil de o fazer sozinho?", "Com um aparador de corpo que tenha acessório para as costas, em frente a um espelho e com outro na mão."],
      ["Quero a pele lisa, sem pelo nenhum. E agora?", "Creme depilatório para o corpo, com ajuda para o espalhar, ou cera num profissional. O aparador deixa sempre um pouco de pelo."],
      ["Posso rapar as costas com uma gillette?", "Podes, mas é o método em que é mais fácil cortares-te e ficares com pelos encravados, porque não vês o que fazes."],
      ["Ter pelos nas costas é normal?", "É. Muitos homens têm, e não precisas de os tirar por saúde ou higiene. É uma escolha tua."]
    ],
    summary: [
      "Sozinho: aparador com acessório para as costas",
      "Pele lisa: creme, com ajuda para espalhar",
      "Mais tempo sem pelo: cera ou laser, num profissional",
      "Primeiro apara, só depois rapa",
      "A favor do pelo e sem insistir na mesma zona",
      "Borbulhas: não espremas nem raspes por cima"
    ],
    sideCard: {
      eyebrow: "Loja",
      title: "Para corpo e costas",
      text: "O aparador da Philips com acessório para as costas e o creme da Veet Men para zonas grandes.",
      actions: [["../../produto/" + BG5480 + "/", "Ver o aparador"], ["../../produto/" + VEET + "/", "Ver o creme"]]
    },
    sections: [
      {
        id: "metodo",
        h2: "Aparador, creme, lâmina, cera ou laser?",
        html: "<p>O que muda nas costas não é o pelo, é o acesso. Um método que funciona bem no peito pode ser uma dor de cabeça numa zona que não vês e a que mal chegas. Por isso, a primeira pergunta é se o vais fazer sozinho:</p>" +
          table(["Método", "Sozinho?", "Como fica", "A ter em conta"], [
            ["Aparador com acessório", "Sim", "Pelo muito curto", "O mais simples. Repete-se quando o pelo cresce."],
            ["Creme depilatório", "Com dificuldade", "Pele lisa, até 7 dias segundo a Veet", "Teste de pele antes. Espalhar por igual pede ajuda."],
            ["Lâmina", "Com dificuldade", "Pele lisa", "Mais risco de cortes e de pelos encravados."],
            ["Cera", "Não", "Pele lisa, porque tira o pelo pela raiz", "Dói mais. Num profissional."],
            ["Laser", "Não", "Menos pelo ao longo do tempo", "Várias sessões. Pede avaliação numa clínica."]
          ]) +
          "<p><strong>A nossa escolha para fazer sozinho é o aparador.</strong> Não deixa a pele completamente lisa, mas é o único que se faz sem ajuda e sem grande risco. Se a pele lisa é o que te interessa, passa para o creme ou para a cera.</p>"
      },
      {
        id: "aparador",
        h2: "Que aparador serve para as costas",
        html: "<p>Um aparador de corpo normal chega aos ombros e ao fundo das costas, mas falha no meio. O que resolve é uma pega mais comprida. Na nossa seleção, é isso que distingue a " + p(BG5480, "Philips Bodygroom Série 5000 BG5480") + ": traz um acessório dobrável para as costas, com vários ajustes.</p>" +
          list([
            "<strong>Corte:</strong> até 0,2 mm sem pente, ou com pentes de 2, 3 e 5 mm.",
            "<strong>Bateria:</strong> até 100 minutos, segundo a Philips.",
            "<strong>No duche:</strong> é à prova de água, e os pelos vão pelo ralo em vez de ficarem no chão.",
            "<strong>Limitação:</strong> apara, não depila. Se queres a pele lisa ao toque, não é isto."
          ]) +
          cta("B0FJM1C3GJ", BG5480) +
          "<p>Se tens quem te ajude, não precisas do acessório: a " + p(BG3480, "BG3480") + ", da Série 3000, tem pentes de 2 e 3 mm e faz o mesmo trabalho nas mãos de outra pessoa.</p>"
      },
      {
        id: "passo-a-passo",
        h2: "Como aparar os pelos das costas sozinho, passo a passo",
        html: steps([
          "<strong>Prepara os espelhos.</strong> Fica de costas para o espelho da casa de banho e segura outro à frente, para veres as costas nele.",
          "<strong>Começa com o pente maior.</strong> No BG5480 é o de 5 mm. Tira o volume e mostra-te onde há mais pelo.",
          "<strong>Encaixa o acessório e ajusta o ângulo.</strong> A cabeça do aparador deve ficar assente na pele, sem a picar.",
          "<strong>Divide as costas em três.</strong> Primeiro os ombros, depois o fundo das costas e só no fim o meio, que é o mais difícil.",
          "<strong>Passa devagar e sem carregar.</strong> Para acertar tudo, muda de pente ou de ângulo em vez de fazeres força.",
          "<strong>Só no fim tira o pente,</strong> se quiseres mais curto. Evita passar por cima de sinais e borbulhas.",
          "<strong>Toma um duche e hidrata.</strong> Água fresca no fim e um creme simples, sem perfume."
        ]) +
          "<p>Na primeira vez, deixa os 3 ou 5 mm e vê como fica. Podes sempre cortar mais no dia seguinte.</p>"
      },
      {
        id: "creme",
        h2: "Creme depilatório nas costas: como usar",
        html: "<p>O creme dissolve o pelo à superfície e deixa a pele lisa sem lâmina. O " + p(VEET, "Veet Men para pele sensível") + " é indicado pela marca para as costas, o peito, os braços, as pernas e as axilas, atua em 5 a 10 minutos e vem num frasco de 400 ml, que chega para zonas grandes. Segundo a Veet, o resultado dura até 7 dias.</p>" +
          "<p>O problema nas costas é outro: tens de o espalhar por igual e tirá-lo a tempo. <strong>Pede a alguém que te ajude.</strong> Uma zona que não consegues ver é uma zona onde o creme pode ficar tempo a mais, e é assim que a pele queima.</p>" +
          list([
            "Faz o teste de pele numa zona pequena, no dia anterior.",
            "Se o pelo for comprido, apara-o primeiro: gastas menos creme.",
            "Conta o tempo com o telemóvel e não passes do que diz a embalagem.",
            "Não uses sobre pele ferida, irritada ou acabada de rapar."
          ]) +
          cta("B07DDPBBWH", VEET) +
          "<p>O resto dos cuidados, incluindo o que fazer se arder, está em " + r("creme-depilatorio-homem-como-usar", "creme depilatório para homem: como usar") + ".</p>"
      },
      {
        id: "lamina",
        h2: "Rapar as costas com lâmina: só se tiveres ajuda",
        html: "<p>Com uma gillette normal, sozinho, estás a passar uma lâmina numa zona que não vês e com o braço torcido. Se mesmo assim preferes a lâmina, pede ajuda e segue o que os médicos aconselham para qualquer zona do corpo:</p>" +
          list([
            "Apara primeiro. A lâmina entope com pelo comprido.",
            "Amolece a pele com água morna e usa gel ou creme de barbear.",
            "Lâmina nova, no sentido em que o pelo cresce e com poucas passagens.",
            "Enxagua a lâmina a cada passagem."
          ]) +
          "<p>São os conselhos da " + ext(CLEVELAND, "Cleveland Clinic") + " e do " + ext(NHS, "serviço de saúde britânico (NHS)") + " para evitar cortes e irritação.</p>"
      },
      {
        id: "cera-laser",
        h2: "Cera ou laser: quando compensa",
        html: "<p><strong>A cera</strong> tira o pelo pela raiz, por isso demora mais a voltar do que com a lâmina ou o aparador. Nas costas, não a faças sozinho: é uma zona grande, e a cera tem de ser puxada no ângulo certo. Muitos centros de estética fazem costas de homem; pergunta antes de marcar, e diz se é a tua primeira vez.</p>" +
          "<p><strong>O laser</strong> compensa se já estás farto de repetir o mesmo todos os meses. São várias sessões, o resultado depende da cor do pelo e da pele, e convém ser avaliado antes numa clínica. O NHS refere-o também como solução mais duradoura para quem tem pelos encravados muitas vezes.</p>"
      },
      {
        id: "encravados",
        h2: "Como evitar borbulhas e pelos encravados nas costas",
        html: "<p>As costas são uma das zonas onde o NHS diz que é mais provável ter pelos encravados quando se rapa, a par do peito, da cara, das axilas e da zona íntima. Para os evitar:</p>" +
          list([
            "<strong>Não cortes demasiado rente.</strong> O NHS aconselha deixar pelo menos 1 mm. É mais um ponto a favor do aparador com pente.",
            "<strong>Não rapes todos os dias.</strong> Dá tempo à pele.",
            "<strong>Esfolia com suavidade</strong> no duche, para soltar os pelos presos.",
            "<strong>Não espremas nem coces.</strong> Podes ferir a pele e infetar."
          ]) +
          "<p>Se as borbulhas doerem, tiverem pus ou não passarem, fala com o farmacêutico ou com o médico. Para o resto do corpo e para a barba, vê " + r("pelos-encravados-como-evitar", "como evitar pelos encravados") + ".</p>"
      }
    ],
    faq: [
      ["Como tirar os pelos das costas sozinho?", "Com um aparador de corpo que tenha acessório para as costas. Fica de costas para um espelho, segura outro à frente e vai do pente maior para o mais pequeno, sem carregar."],
      ["É normal ter pelos nas costas?", "É. Muitos homens têm pelos nas costas e nos ombros, e não é preciso tirá-los por saúde ou higiene."],
      ["Posso usar creme depilatório nas costas?", "Podes, se o creme for indicado para o corpo, como o Veet Men para pele sensível. Faz o teste de pele no dia anterior, respeita o tempo da embalagem e pede ajuda para o espalhar e tirar."],
      ["Rapar as costas faz o pelo crescer mais grosso?", "Não. A lâmina corta o pelo a direito e, ao crescer, a ponta parece mais áspera. O pelo não fica mais grosso."],
      ["Qual é o melhor aparador para os pelos das costas?", "Se o vais usar sozinho, escolhemos a Philips BG5480, porque traz um acessório dobrável para as costas. Com ajuda, a BG3480 chega. Não testamos produtos."],
      ["Quanto tempo dura a depilação das costas?", "Depende do método. O aparador só encurta o pelo. A Veet fala em até 7 dias com o creme. A cera dura mais, porque tira o pelo pela raiz."]
    ],
    faqCta: "Vê também que <a href=\"../../revista/aparador-corporal-masculino-qual-escolher/\">aparador corporal escolher</a> ou <a href=\"../../revista/como-aparar-pelos-intimos-masculinos/\">como aparar os pelos íntimos</a>.",
    related: ["aparador-corporal-masculino-qual-escolher", "creme-depilatorio-homem-como-usar", "pelos-encravados-como-evitar"],
    finalCta: {
      h2: "Sozinho, começa pelo aparador",
      text: "Pente de 5 mm, dois espelhos e sem pressa. Se depois quiseres a pele lisa, passas para o creme com ajuda ou para a cera.",
      actions: [["#passo-a-passo", "Ver o passo a passo"], ["../../produto/" + BG5480 + "/", "Ver o aparador para as costas"]]
    }
  },
  {
    slug: "gillettelabs-fusion5-ou-proglide-qual-compensa",
    category: "guias-de-compra",
    published: "2026-12-28",
    title: "GilletteLabs vs Fusion5, ProGlide e Mach3: vale a pena mudar?",
    h1: "GilletteLabs, Fusion5 ou ProGlide: vale a pena mudar?",
    description: "GilletteLabs vs Fusion5, ProGlide, Mach3 e SkinGuard: o que faz a barra esfoliante, que recargas servem e quando compensa mudar de máquina.",
    schemaDescription: "O que distingue a GilletteLabs da Fusion5, da ProGlide, da Mach3 e da SkinGuard, que recargas servem em cada cabo e em que casos compensa mudar de máquina.",
    image: "imagens/revista/homem-barbear-lamina-perfil.jpg",
    imageAlt: "Homem de perfil a barbear-se com uma lâmina, com espuma no rosto",
    readMinutes: 5,
    criteria: "Características publicadas pela Gillette nas fichas da Amazon.es e no seu site britânico, consultadas a 28 de dezembro de 2026. Os barbeados por recarga são os números da marca. Não testamos produtos.",
    lede: "Se já tens um cabo Fusion5 ou ProGlide e estás contente, não mudes: as recargas ProGlide servem nele e duram, segundo a Gillette, os mesmos 30 barbeados que as GilletteLabs. A GilletteLabs faz sentido se vais comprar uma máquina de raiz e gostas da ideia de uma barra que esfolia a pele antes de a lâmina passar.",
    subcopy: "O que muda de facto entre as máquinas da Gillette, o que faz a barra esfoliante e quanto te prende às recargas.",
    heroActions: [["#comparacao", "Ver a comparação"], ["#mudar", "Vale a pena mudar?"]],
    quick: [
      ["GilletteLabs ou Fusion5?", "As duas têm 5 lâminas. A Labs acrescenta a barra esfoliante no cabo e, segundo a marca, dura até 30 barbeados por recarga, contra 20 da Fusion5."],
      ["GilletteLabs ou ProGlide?", "Se já tens o cabo, ProGlide: a mesma duração por recarga e não compras máquina nova. De raiz, a Labs é a que traz a barra."],
      ["As recargas são compatíveis?", "Não. As GilletteLabs só servem em cabos GilletteLabs, e as Fusion5, ProGlide e Mach3 não servem nela."],
      ["E para pele sensível?", "Antes da Labs, olha para a SkinGuard Sensitive: foi feita para isso e serve num cabo Fusion ou ProGlide."]
    ],
    summary: [
      "Já tens Fusion5 ou ProGlide: fica com o cabo",
      "Vais começar do zero: a Labs faz sentido",
      "A barra esfolia antes das lâminas",
      "Recargas Labs só em cabos Labs",
      "Pele sensível: SkinGuard Sensitive",
      "Faz as contas às recargas, não à máquina"
    ],
    sideCard: {
      eyebrow: "Loja",
      title: "GilletteLabs com 8 recargas",
      text: "A máquina com barra esfoliante, 8 recargas e suporte magnético. Para quem começa do zero.",
      actions: [["../../produto/" + LABS + "/", "Ver a GilletteLabs"], ["../../loja/navalhas-e-laminas/", "Navalhas e lâminas"]]
    },
    sections: [
      {
        id: "comparacao",
        h2: "GilletteLabs vs Fusion5, ProGlide, Mach3 e SkinGuard",
        html: "<p>O nome na caixa diz pouco. O que interessa é quantas lâminas tem, quanto dura cada recarga e em que cabo encaixa, porque é a recarga que vais comprar vezes sem conta. A tabela junta o que a Gillette publica sobre cada uma:</p>" +
          table(["Máquina", "Lâminas", "O que a distingue", "Duração por recarga*", "Recargas que usa"], [
            ["GilletteLabs", "5", "Barra esfoliante no cabo, antes das lâminas", "até 30 barbeados", "Só GilletteLabs"],
            ["ProGlide", "5", "Cabeça Flexball, que acompanha os contornos", "até 30 barbeados", "ProGlide, Fusion5 e SkinGuard Sensitive"],
            ["Fusion5", "5", "Aparador de precisão nas costas da recarga", "até 20 barbeados", "Fusion5, ProGlide e SkinGuard Sensitive"],
            ["Mach3", "3", "A mais simples", "até 15 barbeados", "Só Mach3"],
            ["SkinGuard Sensitive", "2", "Proteção entre as lâminas, para pele sensível", "até 1 mês", "SkinGuard Sensitive"]
          ]) +
          "<p><small>* Números da Gillette. São máximos: barba dura e pouca espuma gastam a lâmina mais depressa.</small></p>"
      },
      {
        id: "como-funciona",
        h2: "Como funciona a barra esfoliante da GilletteLabs",
        html: "<p>A barra está no cabo, não na recarga. Fica encaixada numa abertura no centro da cabeça e toca na pele antes das lâminas. A ideia da Gillette é tirar do caminho a sujidade e a pele morta, para a lâmina passar mais limpa.</p>" +
          "<p>Faz sentido no papel: esfoliar antes de rapar é também um conselho da " + ext(CLEVELAND, "Cleveland Clinic") + ", porque ajuda a prevenir pelos encravados. Mas repara que o conselho é esfoliar, não é comprar esta máquina. Um esfoliante suave no duche, antes da barba, cumpre a mesma função com o cabo que já tens.</p>" +
          "<p>A outra diferença é a cabeça, a que a Gillette chama 2D FlexDisc, que inclina para acompanhar o rosto. A ProGlide faz algo parecido com a Flexball.</p>"
      },
      {
        id: "mudar",
        h2: "Vale a pena mudar para a GilletteLabs?",
        html: "<p>Depende do que tens na casa de banho:</p>" +
          list([
            "<strong>Tens uma ProGlide:</strong> não mudes. Tens 5 lâminas, cabeça que se adapta ao rosto e a mesma duração por recarga, segundo a marca.",
            "<strong>Tens uma Fusion5:</strong> experimenta primeiro as " + p("gillette-proglide-recargas", "recargas ProGlide") + ". Servem no teu cabo e passas de 20 para 30 barbeados por recarga, sem comprar máquina.",
            "<strong>Tens uma Mach3 e queres mais lâminas:</strong> aqui já precisas de um cabo novo de qualquer maneira. A Labs é uma opção tão boa para começar como a ProGlide.",
            "<strong>Não tens nada, ou usas descartáveis:</strong> é o melhor caso para a Labs. O conjunto traz a máquina, 8 recargas e o suporte."
          ]) +
          "<p>A nossa escolha para quem começa é o conjunto de 8 recargas. Pelos números da marca, chega para vários meses, e só depois tens de pensar em recargas.</p>" +
          cta("B0FGDPHLYT", LABS)
      },
      {
        id: "recargas",
        h2: "Recargas GilletteLabs: o que tens de saber antes",
        html: "<p>Comprar uma GilletteLabs é escolher também as recargas dos próximos anos. <strong>Só as recargas GilletteLabs servem</strong>, porque têm a abertura no centro para a barra. Se tiveres em casa uma caixa de Fusion5, não a vais aproveitar.</p>" +
          list([
            "Procura o nome <strong>GilletteLabs</strong> na caixa. Ao lado de recargas Fusion5 e ProGlide, é fácil trazer a errada.",
            "Compara o preço por recarga, não o preço da caixa. Conta também com os barbeados que cada uma dura.",
            "A Labs do rosto e a do corpo são máquinas diferentes: a Body + Intimate é a que a Gillette faz para o corpo."
          ]) +
          "<p>Se já escolheste o cabo e só queres saber que recargas comprar, isso está em " + r("laminas-gillette-fusion5-proglide-ou-mach3", "lâminas Gillette: Fusion5, ProGlide ou Mach3") + ".</p>"
      },
      {
        id: "pele-sensivel",
        h2: "Pele sensível: GilletteLabs ou SkinGuard?",
        html: "<p>Se a tua queixa é a pele vermelha ou com borbulhas depois da barba, começa pela " + p("gillette-skinguard-sensitive-recargas", "SkinGuard Sensitive") + ". Tem só 2 lâminas, com uma proteção entre elas que, segundo a marca, reduz o contacto com a pele, e encaixa num cabo Fusion ou ProGlide. Barbeia menos rente, e é essa a troca.</p>" +
          "<p>Uma barra que esfolia pode ser a mais numa pele já irritada. Nesse caso, primeiro trata da técnica: água morna, gel, lâmina nova e a favor do pelo. Vê " + r("como-reduzir-irritacao-ao-fazer-a-barba", "como reduzir a irritação ao fazer a barba") + ".</p>"
      },
      {
        id: "eletrica",
        h2: "E se o problema for a lâmina?",
        html: "<p>Se te cansas de comprar recargas ou a pele nunca se dá bem com a lâmina, mudar de Gillette não resolve. Uma máquina elétrica barbeia menos rente, mas dispensa espuma e recargas mensais. O nosso guia ajuda-te a decidir " + r("melhor-maquina-de-barbear-eletrica-qual-escolher", "que máquina de barbear elétrica escolher") + ".</p>"
      }
    ],
    faq: [
      ["Qual é a diferença entre a GilletteLabs e a Fusion5?", "As duas têm 5 lâminas. A GilletteLabs tem uma barra esfoliante no cabo e, segundo a Gillette, dura até 30 barbeados por recarga, contra 20 da Fusion5. As recargas não são compatíveis entre si."],
      ["GilletteLabs ou ProGlide: qual é melhor?", "Se já tens cabo ProGlide ou Fusion5, fica com a ProGlide: a duração por recarga que a marca indica é a mesma. Se vais comprar uma máquina de raiz, a GilletteLabs acrescenta a barra esfoliante. Não testamos produtos."],
      ["As recargas Fusion5 servem na GilletteLabs?", "Não. Na GilletteLabs só servem recargas GilletteLabs, que têm uma abertura no centro para a barra."],
      ["Quanto dura uma recarga GilletteLabs?", "Até 30 barbeados, segundo a ficha da Gillette na Amazon.es. Troca-a antes se começar a puxar ou a irritar."],
      ["A GilletteLabs é boa para pele sensível?", "A Gillette tem uma recarga feita para isso, a SkinGuard Sensitive, com 2 lâminas e uma proteção entre elas. É por ela que começávamos se a tua pele fica irritada."],
      ["Posso usar a GilletteLabs no corpo?", "A versão com barra esfoliante é indicada pela marca só para o rosto. Para o corpo há a GilletteLabs Body + Intimate."]
    ],
    faqCta: "Vê todas as opções em <a href=\"../../loja/navalhas-e-laminas/\">navalhas e lâminas</a> ou o guia das <a href=\"../../revista/laminas-gillette-fusion5-proglide-ou-mach3/\">recargas Gillette</a>.",
    related: ["laminas-gillette-fusion5-proglide-ou-mach3", "como-reduzir-irritacao-ao-fazer-a-barba", "creme-espuma-ou-gel-de-barbear-qual-escolher"],
    finalCta: {
      h2: "Tens cabo? Fica com ele. Não tens? Labs",
      text: "Num cabo Fusion5 ou ProGlide, muda só a recarga. Se vais começar do zero, a GilletteLabs com 8 recargas é a nossa escolha.",
      actions: [["../../produto/" + LABS + "/", "Ver a GilletteLabs"], ["../../revista/laminas-gillette-fusion5-proglide-ou-mach3/", "Que recargas comprar"]]
    }
  },
  {
    slug: "philips-multigroom-3000-5000-ou-7000-qual-escolher",
    category: "guias-de-compra",
    published: "2026-12-28",
    title: "Philips Multigroom 3000, 5000 ou 7000: qual escolher?",
    h1: "Philips Multigroom 3000, 5000 ou 7000: qual escolher",
    description: "Philips Multigroom Série 3000, 5000 ou 7000: acessórios, bateria e comprimentos da MG3930, MG5951 e MG7931, e quando compensa pagar mais.",
    schemaDescription: "Diferenças entre as máquinas Philips Multigroom (All-in-One) das Séries 3000, 5000, 7000 e 9000: acessórios, comprimentos, pente de precisão e bateria, e qual escolher para barba, cabelo e corpo.",
    image: "imagens/revista/aparador-pentes-cabo.jpg",
    imageAlt: "Aparador preto com um pente, escova de limpeza e cabo de carga, sobre uma mesa clara",
    readMinutes: 5,
    criteria: "Características publicadas pela Philips no seu site e nas fichas da Amazon.es, consultadas a 28 de dezembro de 2026. Não testamos produtos.",
    lede: "Para a maioria, a Série 5000 é a que faz mais sentido: tem o dobro da bateria da 3000 e já traz acessórios para o corpo. A 3000 chega para barba e nariz. A 7000 só compensa se manténs a barba muito curta e queres acertar o comprimento de 0,2 em 0,2 mm.",
    subcopy: "O que muda entre as séries, como ler os códigos MG e em que casos nenhuma delas é a máquina certa.",
    heroActions: [["#comparacao", "Ver a comparação"], ["#qual", "Qual escolher"]],
    quick: [
      ["Qual é a melhor para a maioria?", "A Série 5000. A MG5951 tem 11 acessórios, 17 comprimentos e 120 minutos de bateria, para barba, cabelo curto e corpo."],
      ["5000 ou 7000?", "A 7000 tem um pente de precisão com passos de 0,2 mm; na 5000 são de 0,5 mm. Se não usas barba de 1 a 3 mm, não vais notar a diferença."],
      ["A 3000 chega?", "Chega para barba, nariz e orelhas. Tem 7 acessórios e 60 minutos de bateria, mas não traz acessórios para o corpo."],
      ["Servem para cortar o cabelo?", "Só cabelo curto, até 16 mm nestes três modelos. Para mais comprido, precisas de uma máquina de cortar cabelo."]
    ],
    summary: [
      "Barba e nariz: Série 3000",
      "Barba, cabelo curto e corpo: Série 5000",
      "Barba muito curta, ao milímetro: Série 7000",
      "Séries 3000 e 5000: carga por USB-A, sem adaptador",
      "Cabelo acima de 16 mm: outra máquina",
      "Compra pelo código MG, não pela série"
    ],
    sideCard: {
      eyebrow: "Loja",
      title: "Philips MG5951",
      text: "A Série 5000 da nossa seleção: 11 em 1, para barba, cabelo curto, nariz e corpo.",
      actions: [["../../produto/" + MG5 + "/", "Ver a MG5951"], ["../../loja/trimmers-e-shavers/", "Todos os aparadores"]]
    },
    sections: [
      {
        id: "comparacao",
        h2: "Multigroom 3000 vs 5000 vs 7000: as diferenças",
        html: "<p>A Philips chama-lhes agora All-in-One, mas é a mesma família a que toda a gente chama Multigroom. Estes são os modelos de cada série na nossa seleção:</p>" +
          table(["Modelo", "Acessórios", "Comprimentos", "Pente de precisão", "Bateria", "Corpo"], [
            ["MG3930 (Série 3000)", "7", "10, de 0,5 a 16 mm", "—", "60 minutos", "Não"],
            ["MG5951 (Série 5000)", "11", "17, de 0,5 a 16 mm", "1 a 3 mm, passos de 0,5", "120 minutos", "Sim"],
            ["MG7931 (Série 7000)", "16", "21, de 0,5 a 16 mm", "1 a 3 mm, passos de 0,2", "até 120 minutos", "Sim"]
          ]) +
          "<p>As três têm lâminas de aço autoafiáveis que, segundo a Philips, não precisam de óleo. Na prática, entre elas mudam os pentes, a bateria e o que vem na caixa.</p>"
      },
      {
        id: "qual",
        h2: "Qual escolher: a nossa resposta",
        html: "<p><strong>A Série 5000, para a maioria.</strong> A " + p(MG5, "MG5951") + " resolve barba, cabelo curto, nariz, orelhas e corpo com uma só máquina, e os 120 minutos de bateria dão para várias utilizações entre cargas. A limitação: carrega por USB-A e o adaptador de corrente não vem na caixa.</p>" +
          cta("B0FJM24KXM", MG5) +
          "<p><strong>A Série 3000, se só tratas da barba.</strong> A " + p(MG3, "MG3930") + " tem pentes para barba e cabelo, aparador de nariz e um pente que ajusta de 3 a 7 mm. Não traz acessórios para o corpo e tem metade da bateria, mas para uma barba por semana chega bem.</p>" +
          cta("B0F79XWF8H", MG3) +
          "<p><strong>A Série 7000, se és exigente com barba curta.</strong> A " + p(MG7, "MG7931") + " tem 11 posições entre 1 e 3 mm. É para quem sabe que gosta da barba a 1,4 e não a 1,6. Se esta frase te parece estranha, poupa a diferença e fica com a 5000.</p>" +
          cta("B0FPM96L6G", MG7)
      },
      {
        id: "5000-vs-7000",
        h2: "Philips 5000 ou 7000: compensa pagar mais?",
        html: "<p>É a dúvida mais comum, e a resposta está em três perguntas:</p>" +
          list([
            "<strong>Usas a barba entre 1 e 3 mm?</strong> Se sim, os passos de 0,2 mm da 7000 têm utilidade. Se a usas mais comprida, não.",
            "<strong>Vais usar 16 acessórios?</strong> Pensa nos que usas hoje. Muitos acabam na gaveta.",
            "<strong>A bateria decide?</strong> Aqui não: a Philips indica 120 minutos para as duas."
          ]) +
          "<p>Dentro da Série 7000 há versões maiores, como a MG7961, com 17 acessórios e comprimentos até 20 mm. A Série 9000 acrescenta uma cabeça OneBlade e vai de 0,2 a 20 mm na MG9956. São mais completas, não são necessariamente melhores para ti.</p>"
      },
      {
        id: "codigos",
        h2: "MG3930, MG5951, MG7931: como ler os códigos",
        html: "<p>O primeiro algarismo a seguir a MG é a série: MG3 é a 3000, MG5 a 5000, MG7 a 7000 e MG9 a 9000. O resto muda com o ano e com os acessórios incluídos.</p>" +
          "<p>É aqui que se fazem compras erradas. Uma MG5940, uma MG5950 e uma MG5951 são todas Série 5000, mas a caixa pode trazer peças diferentes. <strong>Antes de comprar, lê a lista do que vem incluído</strong> e procura o acessório que queres mesmo usar. O número depois da barra, como em MG5951/15, é a versão comercial, não outra máquina.</p>"
      },
      {
        id: "quando-nao",
        h2: "Quando uma Multigroom não é a melhor escolha",
        html: list([
            "<strong>Queres cortar o cabelo em casa todos os meses.</strong> Uma máquina própria tem lâmina mais larga e pentes maiores. Vê " + r("melhores-maquinas-para-cortar-cabelo-em-casa", "as melhores máquinas para cortar cabelo em casa") + ".",
            "<strong>Só queres tratar do nariz e das orelhas.</strong> Um aparelho pequeno sai mais simples, como o " + p(NT, "Philips NT3650") + ", que trabalha com uma pilha AA. Atenção: a Philips já o descontinuou, por isso só o encontras enquanto houver stock.",
            "<strong>O problema são as costas.</strong> Os acessórios de corpo não te dão mais alcance. Para isso, vê " + r("como-tirar-pelos-das-costas-sozinho", "como tirar os pelos das costas sozinho") + ".",
            "<strong>Queres a cara lisa.</strong> Um aparador deixa sempre um pouco de pelo. Precisas de uma máquina de barbear."
          ]) +
          "<p>Se ainda estás indeciso entre um tudo em um e uma máquina a sério, comparámos os dois em " + r("aparador-multifuncoes-ou-maquina-profissional-qual-compensa-mais", "aparador multifunções ou máquina profissional") + ".</p>"
      }
    ],
    faq: [
      ["Qual é a diferença entre a Philips Multigroom 5000 e a 7000?", "O pente de precisão e os acessórios. A MG7931 (Série 7000) ajusta de 1 a 3 mm em passos de 0,2 mm e traz 16 acessórios. A MG5951 (Série 5000) ajusta em passos de 0,5 mm e traz 11. A Philips indica 120 minutos de bateria para as duas."],
      ["A Philips Multigroom Série 3000 é suficiente?", "Para barba, nariz e orelhas, sim. A MG3930 tem 7 acessórios e 60 minutos de bateria. Não traz acessórios para o corpo."],
      ["A Philips Multigroom corta cabelo?", "Corta cabelo curto. Nos três modelos comparados, o comprimento máximo é de 16 mm. Para cabelo mais comprido, escolhe uma máquina de cortar cabelo."],
      ["Multigroom e All-in-One são a mesma coisa?", "São a mesma família de aparadores multifunções da Philips. Nas caixas atuais, o nome que aparece é All-in-One."],
      ["É preciso pôr óleo nas lâminas da Philips Multigroom?", "Não, segundo a Philips: as lâminas são autoafiáveis e não precisam de lubrificação. Limpa-as depois de cada uso."],
      ["A Philips Multigroom traz carregador?", "A MG3930 e a MG5951 carregam por USB-A e não trazem o adaptador de corrente. Confirma na caixa dos outros modelos."]
    ],
    faqCta: "Vê todos os <a href=\"../../loja/trimmers-e-shavers/\">trimmers e shavers</a> da loja ou o guia do <a href=\"../../revista/melhor-aparador-de-barba/\">melhor aparador de barba</a>.",
    related: ["melhor-aparador-de-barba", "aparador-multifuncoes-ou-maquina-profissional-qual-compensa-mais", "como-aparar-a-barba-em-casa"],
    finalCta: {
      h2: "Na dúvida, Série 5000",
      text: "Bateria a dobrar em relação à 3000, acessórios para o corpo e sem pagar por um pente que talvez não uses.",
      actions: [["../../produto/" + MG5 + "/", "Ver a MG5951"], ["#comparacao", "Rever a comparação"]]
    }
  }
];
