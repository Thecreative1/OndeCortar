// 2026-12-26 — tendências de cortes de cabelo masculino para 2027. Texto base escrito pelo utilizador, ajustado ao site.
// Pesquisas nas sugestões do Google PT (26/12): "cortes de cabelo masculino 2027" (… tendência 2027, … curto 2027,
// melhores … 2027, … liso 2027), "corte cabelo homem 2027", "corte cabelo homem curto", "… 50 anos", "cortes masculinos
// tendencia 2027", e os nomes: low taper fade, french crop, textured crop, mullet moderno, wolf cut masculino, burst fade,
// two block. Muitas sugestões são do Brasil ("cacheado", "degradê") — o texto usa as formas de Portugal.
// Artigo de cortes → estilo-e-tendencias e CTAs para o diretório. Slug sem ano, para atualizar em 2028 sem mudar o URL.
// Referências: só a British GQ e a GQ (confirmadas a 26/12); a página da Highgate Cuts não abriu (bloqueio) e saiu.
// Previsões editoriais, sem "o mais pedido" nem números de procura.
const DIR = [["../../#explorar", "Ver o mapa"], ["../../cidades/", "Procurar por cidade"]];
const DEG = '<a href="../../revista/tipos-de-degrade-como-pedir-o-corte-certo/">tipos de degradê</a>';

function cut(n, name, text, ideal, manut, pedido, extra) {
  return '<h3>' + n + '. ' + name + '</h3><p>' + text + (extra ? ' ' + extra : '') + '</p><ul class="rich-list">' +
    '<li><strong>Ideal para:</strong> ' + ideal + '</li><li><strong>Manutenção:</strong> ' + manut + '</li>' +
    '<li><strong>Como pedir ao barbeiro:</strong> «' + pedido + '»</li></ul>';
}

module.exports = [
  {
    slug: "cortes-de-cabelo-masculino-tendencias",
    category: "estilo-e-tendencias",
    published: "2026-12-26",
    title: "Cortes de cabelo masculino 2027: 15 tendências para mudar de visual",
    h1: "Cortes de cabelo masculino 2027: 15 tendências para mudar de visual",
    description: "Low taper, crop texturizado, French crop, mullet moderno, buzz cut, caracóis e cortes médios: 15 cortes para 2027 e como pedir cada um ao barbeiro.",
    schemaDescription: "Quinze cortes de cabelo masculino para 2027, com o tipo de cabelo indicado, a manutenção e a frase para pedir cada um ao barbeiro.",
    image: "imagens/revista/tendencias-cortes-2027.jpg",
    imageAlt: "Barbeiro de luvas pretas a acertar com a máquina o corte de um cliente de cabelo encaracolado, numa barbearia com luz baixa",
    readMinutes: 9,
    criteria: "Previsões editoriais a partir de tendências publicadas em 2026; não é um ranking de popularidade nem um inquérito em Portugal.",
    lede: "Um bom corte de cabelo não precisa de ser complicado. Precisa de se adaptar ao teu rosto, ao teu tipo de cabelo e à forma como vives o dia a dia. E, se estás a pensar mudar de visual em 2027, há boas razões para olhar para além do degradê tradicional.",
    subcopy: "Nas tendências publicadas ao longo de 2026 destacam-se os cortes com textura, os degradês mais suaves e os comprimentos médios que respeitam o movimento natural do cabelo. Reunimos 15 estilos, dos mais discretos e fáceis de manter aos mais arrojados, com a frase certa para pedir cada um.",
    heroActions: [["#tendencias", "Ver os 15 cortes"], ["#que-corte-escolher", "Que corte escolher"]],
    quick: [
      ["As apostas para 2027?", "Low taper fade, crop texturizado, French crop, mullet moderno, buzz cut, caracóis naturais e cortes médios em camadas."],
      ["Pouco tempo de manhã?", "Buzz cut, crew cut ou crop texturizado: curtos, sem secador e com pouco ou nenhum produto."],
      ["Um visual para o trabalho?", "Low taper, risca ao lado ou um corte à tesoura com contornos suaves."],
      ["Isto é um ranking?", "Não. São previsões editoriais a partir de tendências recentes, não dados de procura nem um inquérito em Portugal."]
    ],
    summary: [
      "Degradês mais suaves: o low taper ganha ao fade alto",
      "Textura no topo: crop texturizado e French crop",
      "Comprimento médio com movimento: curtains, bro flow, wolf cut",
      "Caracóis assumidos, com um taper só nas extremidades",
      "A tesoura volta: cortes sem laterais rapadas",
      "Leva uma fotografia e a frase certa ao barbeiro"
    ],
    sideCard: {
      eyebrow: "Diretório",
      title: "Escolheste o corte?",
      text: "Falta o barbeiro certo. Encontra uma barbearia perto de ti, com morada, contactos e horário.",
      actions: DIR
    },
    sections: [
      {
        id: "tendencias",
        h2: "Cortes curtos e fáceis de manter",
        html:
          "<p>A tendência mais forte é a dos cortes curtos com acabamento suave: menos contraste nas laterais, mais textura em cima. Para escolher a altura e o tipo de transição, vê também os " + DEG + ".</p>" +
          cut(1, "Low taper fade — o degradê discreto", "O low taper concentra a transição de comprimento junto às têmporas e à nuca e preserva mais cabelo nas laterais. O resultado é limpo, sem um contraste demasiado marcado.",
            "quem quer um visual cuidado, que serve tanto no trabalho como no tempo livre.", "média.", "Quero um taper baixo nas têmporas e na nuca, a manter comprimento nas laterais e movimento em cima.") +
          cut(2, "Textured crop — textura sem complicações", "O crop texturizado deixa o topo relativamente curto, com as pontas trabalhadas para criar movimento e uma franja leve para a frente. Pode ajudar a dar a ideia de mais volume.",
            "cabelo liso ou ondulado e quem não quer perder tempo a pentear-se.", "baixa a média.", "Quero o topo com textura, uma franja leve e as laterais mais curtas, sem tirar demasiado volume.") +
          cut(3, "French crop — curto e definido", "Distingue-se pela franja curta e mais definida. Combina com um degradê discreto ou com laterais cortadas à tesoura, e tem uma forma mais estruturada do que o crop texturizado.",
            "quem gosta de cortes curtos com personalidade.", "baixa a média.", "Quero um French crop, com franja curta e definida e transição suave nas laterais.") +
          cut(4, "Buzz cut — simplicidade total", "Um corte muito curto, feito à máquina, com o mesmo comprimento em toda a cabeça ou com uma transição ligeira nas laterais para um acabamento mais atual.",
            "quem quer simplicidade, incluindo quem tem entradas.", "baixa no dia a dia, mas pede retoques para manter o comprimento.", "Quero um buzz cut uniforme, com acabamento natural nas laterais e na nuca.",
            'Os números da máquina para cada versão estão no guia do <a href="../../revista/buzz-cut-corte-militar-que-numero-pedir/">buzz cut</a>.') +
          cut(5, "Crew cut — curto, prático e estruturado", "Curto nas laterais e um pouco mais comprido à frente e no topo. Ao contrário do buzz cut, preserva alguma forma sem pedir um penteado elaborado.",
            "quem faz desporto ou prefere uma rotina simples.", "baixa.", "Quero um crew cut, curto nas laterais e ligeiramente mais comprido à frente.")
      },
      {
        h2: "Cortes com mais personalidade",
        html:
          cut(6, "Mullet moderno — personalidade com equilíbrio", "A versão atual mantém algum comprimento na nuca e as laterais mais curtas, com transições suaves e um contorno equilibrado. Não precisa de ser exagerado para se notar.",
            "cabelo ondulado, encaracolado ou com bastante densidade.", "média.", "Quero um mullet moderno, discreto, a manter comprimento na nuca e uma ligação natural ao topo.") +
          cut(7, "Burst fade — um degradê com outra forma", "Ao contrário de um fade convencional, o burst fade acompanha a curva à volta da orelha e pode preservar mais comprimento atrás. Funciona bem em cortes com volume ou com a silhueta do mullet.",
            "quem procura um visual mais expressivo, sobretudo com cabelo ondulado ou encaracolado.", "média a alta.", "Quero um burst fade à volta das orelhas, sem tirar demasiado comprimento atrás.") +
          cut(8, "Two block — influência dos estilos coreanos", "Junta as laterais e a zona de baixo mais curtas a um topo mais comprido. A diferença entre os dois comprimentos marca a silhueta, que se pode suavizar com uma franja ou com camadas.",
            "cabelo liso, sobretudo com boa densidade.", "média a alta.", "Quero um two block, com o topo comprido e uma franja natural, a manter a parte de baixo mais curta.") +
          cut(9, "Wolf cut masculino — camadas e atitude", "Mistura o shag com o mullet: as camadas dão volume e movimento no topo e mantêm comprimento atrás. É a proposta mais criativa desta lista.",
            "cabelo médio ou comprido, sobretudo ondulado.", "média a alta.", "Quero um corte em camadas, com textura no topo e comprimento atrás, sem um contraste demasiado agressivo.")
      },
      {
        h2: "Textura natural e comprimento médio",
        html:
          cut(10, "Curly taper — caracóis em destaque", "Em vez de encurtar o cabelo todo, preserva os caracóis no topo e limpa aos poucos as têmporas e a nuca. A ideia é trabalhar com a textura natural, não contra ela.",
            "cabelo encaracolado e crespo.", "média; depende do comprimento e da rotina de hidratação.", "Quero manter a forma e o volume dos caracóis, com um taper suave nas extremidades.",
            'Para cortar e cuidar dos caracóis, vê o guia do <a href="../../revista/cabelo-encaracolado-homem-corte-e-cuidados/">cabelo encaracolado</a>.') +
          cut(11, "Curtains — a franja aberta ao meio", "O cabelo médio divide-se ao centro ou um pouco ao lado e cria uma franja aberta que acompanha o rosto. As camadas à tesoura definem o movimento sem rigidez.",
            "cabelo liso ou ondulado com comprimento suficiente.", "média.", "Quero uma franja aberta, com camadas e movimento, a manter comprimento suficiente nas laterais.") +
          cut(12, "Bro flow — comprimento e movimento natural", "Um penteado descontraído, em que o cabelo médio ou comprido segue o movimento natural para os lados e para trás. Serve bem a quem está a deixar crescer o cabelo.",
            "cabelo ondulado ou com volume natural.", "média.", "Quero deixar crescer o cabelo, mas tirar peso e trabalhar a forma em camadas, sem o encurtar demasiado.") +
          cut(13, "Soft scissor cut — o regresso à tesoura", "Nem todos os cortes atuais precisam de máquina ou de um fade marcado. O corte à tesoura, com comprimentos equilibrados e contornos suaves, valoriza a queda natural do cabelo e deixa a forma evoluir à medida que cresce.",
            "quem quer um visual natural, profissional e discreto.", "média.", "Quero um corte à tesoura, com transições suaves e movimento natural, sem rapar as laterais.")
      },
      {
        h2: "Clássicos que continuam",
        html:
          cut(14, "Side part clássico — elegância intemporal", "O cabelo penteado para o lado, com uma risca natural ou discreta e comprimentos equilibrados. Não depende de modas e serve tanto um estilo formal como descontraído.",
            "quem gosta de um visual cuidado e versátil.", "baixa a média.", "Quero um corte com risca ao lado, sem marcar demasiado a separação, e laterais com acabamento natural.",
            'Se queres a risca marcada à navalha, vê o guia do <a href="../../revista/risco-no-cabelo-masculino/">risco no cabelo</a>.') +
          cut(15, "Modern pompadour — volume com menos rigidez", "Volume à frente, puxado para cima e para trás. A versão atual tem uma altura mais moderada e um acabamento menos brilhante e mais flexível do que o clássico.",
            "cabelo com densidade e quem gosta de um estilo elegante.", "alta, sobretudo se pede secador e produto.", "Quero volume na parte da frente, com uma transição suave nas laterais e um acabamento natural.")
      },
      {
        id: "que-corte-escolher",
        h2: "Que corte escolher em 2027?",
        html:
          '<div class="oc-compare-wrap"><table class="oc-compare-table oc-numbers-table"><thead><tr><th scope="col">O que procuras</th><th scope="col">Cortes a considerar</th></tr></thead><tbody>' +
          [["Pouca manutenção diária", "Buzz cut, crew cut, crop texturizado"],
           ["Visual profissional", "Low taper, risca ao lado, corte à tesoura"],
           ["Valorizar a textura natural", "Curly taper, bro flow, wolf cut"],
           ["Visual mais arrojado", "Mullet moderno, burst fade, two block"],
           ["Manter cabelo médio ou comprido", "Curtains, bro flow, wolf cut"]]
            .map(([a, b]) => '<tr><th scope="row">' + a + '</th><td data-label="Cortes a considerar">' + b + '</td></tr>').join("") +
          '</tbody></table></div>' +
          "<p>O formato do rosto também orienta a escolha. Um rosto mais redondo costuma ganhar com volume no topo e laterais menos volumosas; um rosto mais comprido fica mais equilibrado com menos altura no penteado. São pontos de partida, não regras.</p>" +
          '<p>Se tens entradas, cabelo fino ou dúvidas sobre o formato do rosto, vê o guia <a href="../../revista/cortes-de-cabelo-masculino-qual-combina-comigo/">cortes de cabelo masculino: qual combina contigo</a>.</p>'
      },
      {
        h2: "Cortes curtos e cortes depois dos 50",
        html:
          "<p><strong>Se queres curto</strong>, as opções desta lista que mais facilitam o dia a dia são o buzz cut, o crew cut, o crop texturizado e o French crop. A diferença está no topo: o buzz cut é igual em toda a cabeça, o crew cut deixa a frente um pouco mais comprida, e os crops trabalham a franja.</p>" +
          "<p><strong>Depois dos 50</strong>, o cabelo costuma ficar mais fino e grisalho. Funcionam melhor os cortes limpos e fáceis de manter: o low taper, a risca ao lado e o corte à tesoura. O grisalho fica melhor curto e arrumado do que comprido, e um taper discreto cresce de forma mais natural do que um degradê alto.</p>"
      },
      {
        h2: "Como manter o corte em casa",
        html:
          '<ul class="rich-list"><li><strong>Cabelo curto e texturizado:</strong> um produto de acabamento mate, em pouca quantidade. O <a href="../../revista/po-texturizante-e-spray-de-sal-cabelo-homem/">pó texturizante</a> dá volume sem peso.</li>' +
          '<li><strong>Cabelo médio:</strong> um creme de penteado leve ajuda a definir o movimento. As diferenças entre os produtos estão em <a href="../../revista/pomada-cera-ou-gel-cabelo-homem/">pomada, cera ou gel</a>.</li>' +
          "<li><strong>Cabelo encaracolado:</strong> produtos adequados à tua textura, sem pesar os caracóis.</li>" +
          "<li><strong>Penteados com volume:</strong> o secador ajuda a dar forma; usa proteção térmica quando for preciso.</li></ul>" +
          '<p>Na loja reunimos <a href="../../loja/pomadas-e-ceras/">pomadas, ceras e argilas para cabelo de homem</a>, do acabamento mate ao brilho.</p>' +
          "<p>A frequência das idas à barbearia depende do crescimento do cabelo, do comprimento e do acabamento. Um fade definido costuma pedir retoques mais frequentes do que um corte à tesoura com contornos naturais.</p>"
      },
      {
        id: "referencias",
        h2: "Referências editoriais",
        html:
          "<p>As previsões para 2027 partem de tendências e observações publicadas em 2026. Não são dados de procura em Portugal nem entrevistas feitas pelo OndeCortar.pt.</p>" +
          '<ul class="rich-list"><li><a href="https://www.gq-magazine.co.uk/grooming/article/mens-hair-trends" target="_blank" rel="noopener">British GQ — These 21 men\'s hair trends will level up your look in 2026</a></li>' +
          '<li><a href="https://www.gq.com/story/best-short-haircuts-for-men-2026" target="_blank" rel="noopener">GQ — The 7 Best Short Haircuts For Men in 2026</a></li></ul>'
      }
    ],
    faq: [
      ["Qual vai ser o corte masculino mais popular em 2027?", "Ainda não é possível saber qual vai ser o mais popular em Portugal. Os tapers baixos e os crops texturizados são apostas versáteis, a par dos cortes médios em camadas e dos estilos que valorizam a textura natural."],
      ["Os degradês vão sair de moda?", "Não há razão para pôr os degradês de lado. A tendência para acabamentos suaves dá espaço aos tapers e aos fades mais baixos, mas a escolha depende do resultado que procuras."],
      ["Qual é a diferença entre taper e fade?", "O taper costuma concentrar a redução de comprimento nas têmporas e na nuca. O fade abrange uma zona maior da cabeça, com uma transição progressiva entre comprimentos. Os nomes e as técnicas variam entre barbeiros: mostra uma fotografia do resultado que queres."],
      ["Que corte de cabelo curto escolher em 2027?", "O buzz cut, o crew cut, o crop texturizado e o French crop são os curtos desta lista. Se queres o mínimo de trabalho, buzz cut ou crew cut; se gostas de alguma forma no topo, um dos crops."],
      ["Qual é o melhor corte para quem tem entradas?", "O buzz cut, o crew cut e algumas versões do crop texturizado costumam resultar. A escolha depende da densidade do cabelo e da linha capilar, por isso vale a pena pedir a opinião do barbeiro."],
      ["Como explicar ao barbeiro o corte que quero?", "Leva uma ou duas fotografias de referência. Diz quanto comprimento queres manter, onde deve começar a transição e quanto tempo queres dedicar ao penteado. O barbeiro adapta o corte ao teu cabelo."]
    ],
    faqCta: "Já escolheste o próximo corte? Encontra uma barbearia perto de ti no <a href=\"../../#explorar\">mapa do OndeCortar</a>.",
    related: ["tipos-de-degrade-como-pedir-o-corte-certo", "cortes-de-cabelo-masculino-qual-combina-comigo", "buzz-cut-corte-militar-que-numero-pedir"],
    finalCta: {
      h2: "O teu próximo visual começa numa boa conversa com o barbeiro",
      text: "Mais de 1000 barbearias em Portugal, com morada, contactos e horário.",
      actions: DIR
    }
  }
];
