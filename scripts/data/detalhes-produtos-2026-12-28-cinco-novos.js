// 2026-12-28 — detalhes dos 5 produtos novos de 28/12 (ver fontes em produtos-2026-12-28-cinco-novos.js).
// Aplicar com node scripts/apply-product-details.js (corre também no fim de add-store-products.js).
// Perguntas a partir das sugestões do Google PT. Sem preços, avaliações nem "testámos".
const fonte = (quem) => "Características publicadas " + quem + ", consultadas a 28 de dezembro de 2026. Confirma o modelo antes de comprar.";

module.exports = [
  {
    slug: "philips-bodygroom-bg5480-series-5000",
    title: "Philips BG5480/15 (Bodygroom 5000): costas, corpo e pentes",
    description: "Philips Bodygroom Série 5000 BG5480/15: acessório para as costas, pentes de 2, 3 e 5 mm, 100 minutos de bateria e a diferença para a BG3480.",
    porque: [
      "O que a separa da {{philips-bodygroom-bg3480|BG3480}} é o acessório dobrável para as costas: prolonga a pega e tem vários ajustes, para aparares sozinho uma zona a que a mão não chega bem.",
      "O sistema de proteção tem pontas arredondadas e uma rede hipoalergénica, e a Philips indica-o também para a zona íntima. Sem pente, corta até 0,2 mm."
    ],
    paraQuem: "Para quem tem pelos nas costas e quer tratar deles sozinho, com a mesma máquina que usa no peito, nas axilas e na zona íntima.",
    ficha: [
      ["Modelo", "Philips Bodygroom Série 5000 BG5480/15"],
      ["Corte mínimo", "Até 0,2 mm, sem pente"],
      ["Pentes", "3 pentes de dois sentidos: 2, 3 e 5 mm"],
      ["Costas", "Acessório dobrável com vários ajustes"],
      ["Bateria", "Até 100 minutos sem fio, segundo a Philips"],
      ["Água", "100% à prova de água, a seco ou no duche"]
    ],
    fonte: fonte("pela Philips no seu site e na Amazon.es"),
    versao: "BG5480/15 é a Série 5000 com acessório para as costas. A {{philips-bodygroom-bg3480|BG3480/15}} é a Série 3000: pentes de 2 e 3 mm e até 80 minutos de bateria.",
    comoUsar: [
      "Se o pelo está comprido, começa com o pente de 5 mm e só depois passa sem pente.",
      "Para as costas, encaixa o acessório dobrável, ajusta o ângulo e trabalha em frente a um espelho, com outro na mão.",
      "Passa devagar e sem carregar, contra o sentido do pelo, com a pele esticada nas zonas de dobra.",
      "No fim, lava a cabeça debaixo da torneira e deixa secar antes de guardar."
    ],
    faq: [
      ["A Philips BG5480 serve para as costas?", "Sim. Traz um acessório dobrável que prolonga a pega e tem vários ajustes, pensado pela Philips para as zonas difíceis de alcançar."],
      ["Qual a diferença entre a BG5480 e a BG3480?", "A BG5480 (Série 5000) traz o acessório para as costas, pentes de 2, 3 e 5 mm e até 100 minutos de bateria. A BG3480 (Série 3000) tem pentes de 2 e 3 mm e até 80 minutos."],
      ["Pode usar-se a BG5480 na zona íntima?", "Sim, a Philips indica-a também para as zonas íntimas. Estica a pele, passa sem carregar e não uses sobre pele ferida ou irritada."],
      ["A BG5480 pode ir para o duche?", "Pode. A Philips diz que é 100% à prova de água e que se usa a seco ou molhada."]
    ]
  },
  {
    slug: "gillettelabs-maquina-barra-esfoliante-8-recargas",
    title: "GilletteLabs com barra esfoliante: o que traz e que recargas usa",
    description: "GilletteLabs com barra esfoliante, 8 recargas e suporte magnético: como funciona, que recargas servem e a diferença para a Fusion5 e a ProGlide.",
    porque: [
      "Compensa sobretudo a quem começa do zero: além da máquina, traz 8 recargas e o suporte magnético. Segundo a ficha da Gillette na Amazon.es, cada recarga dura até 30 barbeados.",
      "A barra esfoliante está no cabo e passa na pele antes das lâminas. Se já tens um cabo Fusion5 ou ProGlide e estás contente, fica com as {{gillette-proglide-recargas|recargas ProGlide}}: as GilletteLabs não servem nesse cabo."
    ],
    paraQuem: "Para quem se barbeia com lâmina, quer a barba toda rente e prefere comprar já a máquina com recargas para vários meses.",
    ficha: [
      ["Modelo", "GilletteLabs com barra esfoliante, edição Champions League"],
      ["Lâminas", "5 por recarga, com banda lubrificante"],
      ["Cabeça", "2D FlexDisc, acompanha os contornos do rosto"],
      ["Duração", "Até 30 barbeados por recarga, segundo a ficha da Gillette na Amazon.es"],
      ["Compatibilidade", "Só recargas GilletteLabs"],
      ["Na caixa", "1 máquina, 8 recargas e suporte magnético"]
    ],
    fonte: fonte("pela Gillette na Amazon.es e no seu site britânico"),
    versao: "Há GilletteLabs para o rosto (esta, com barra esfoliante) e para o corpo (Body + Intimate). O desenho do cabo muda com a edição; esta é a da Champions League. O que interessa ao comprar recargas é o nome GilletteLabs na caixa.",
    comoUsar: [
      "Molha a cara com água morna e espalha gel ou creme.",
      "Passa a máquina no sentido do pelo, sem carregar: a barra vai à frente das lâminas.",
      "Enxagua a recarga a cada duas ou três passagens.",
      "No fim, passa por água, sacode e pousa no suporte. Troca a recarga quando começar a puxar."
    ],
    faq: [
      ["Como funciona a GilletteLabs?", "O cabo tem uma barra esfoliante que passa na pele antes das 5 lâminas, para tirar sujidade e pele morta do caminho. A cabeça inclina para acompanhar o rosto."],
      ["GilletteLabs ou Fusion5: qual a diferença?", "As duas têm 5 lâminas. A GilletteLabs acrescenta a barra esfoliante no cabo e outra cabeça. As recargas não são trocáveis entre os dois sistemas."],
      ["Que recargas servem na GilletteLabs?", "Só as GilletteLabs, que têm uma abertura no centro para a barra. As Fusion5, ProGlide e Mach3 não servem neste cabo."],
      ["Posso usar a GilletteLabs no corpo?", "A Gillette indica esta versão só para o rosto. Para o corpo tem outra, a GilletteLabs Body + Intimate."]
    ]
  },
  {
    slug: "philips-nt3650-aparador-nariz",
    title: "Philips NT3650/16: aparador de nariz, orelhas e sobrancelhas",
    description: "Philips Série 3000 NT3650/16: como usar no nariz e nas orelhas, pentes para sobrancelhas, pilha AA e a diferença para o Panasonic ER-GN30.",
    porque: [
      "As lâminas estão protegidas para não tocarem diretamente na pele, e o corte faz-se dos dois lados. É simples: uma pilha AA e está pronto.",
      "A diferença para o {{panasonic-er-gn30|Panasonic ER-GN30}} está nas sobrancelhas: o Philips traz dois pentes, de 3 e 5 mm. A Philips já o dá como descontinuado no seu site, por isso só faz sentido enquanto houver stock."
    ],
    paraQuem: "Para quem quer tratar do nariz, das orelhas e das sobrancelhas com um aparelho pequeno, sem cabos nem carregamentos.",
    ficha: [
      ["Modelo", "Philips Série 3000 NT3650/16"],
      ["Uso", "Nariz, orelhas e sobrancelhas"],
      ["Pentes", "2 para sobrancelhas: 3 e 5 mm"],
      ["Alimentação", "1 pilha AA"],
      ["Limpeza", "Totalmente lavável"],
      ["Estado", "Descontinuado pela Philips; à venda enquanto houver stock"]
    ],
    fonte: fonte("pela Philips no seu site"),
    versao: "NT3650/16 é o modelo da Série 3000. A Philips tem também o NT5650/16, da Série 5000, que acrescenta uma cabeça de precisão para os contornos da barba.",
    comoUsar: [
      "Limpa o nariz antes de começar.",
      "Entra no máximo 0,5 cm, como indica a Philips, e roda devagar. Não empurres.",
      "Nas orelhas, apara só o que se vê, com a orelha limpa de cera.",
      "Nas sobrancelhas, encaixa o pente de 5 mm primeiro e passa contra o sentido do pelo. Se quiseres mais curto, muda para o de 3 mm."
    ],
    faq: [
      ["O Philips NT3650 é recarregável?", "Não. Funciona com uma pilha AA."],
      ["Philips NT3650 ou Panasonic ER-GN30?", "Os dois servem para nariz, orelhas e sobrancelhas e funcionam com uma pilha AA. O Philips traz dois pentes para sobrancelhas, de 3 e 5 mm. O Panasonic tem lâmina curva de fio duplo e pode usar-se a seco ou molhado."],
      ["Quanto se deve enfiar o aparador no nariz?", "A Philips diz para não passar de 0,5 cm e para o rodar devagar, com o nariz limpo."],
      ["O NT3650 ainda se fabrica?", "Não. A Philips dá-o como descontinuado no seu site português. Ainda se encontra à venda enquanto houver stock."]
    ]
  },
  {
    slug: "philips-mg5951-series-5000",
    title: "Philips MG5951/15: 11 em 1 para barba, cabelo e corpo",
    description: "Philips All-in-One Série 5000 MG5951/15: 11 acessórios, 17 comprimentos, 120 minutos de bateria e a diferença para as Séries 3000 e 7000.",
    porque: [
      "Fica a meio da gama. Em relação à {{philips-mg3930-series-3000|MG3930}}, tem o dobro da bateria (120 minutos contra 60), mais comprimentos e acessórios para o corpo.",
      "Só vale a pena subir para a {{philips-mg7931-series-7000|MG7931}} se manténs a barba muito curta e queres passos de 0,2 mm: aqui, o pente de precisão vai de 1 a 3 mm em passos de 0,5 mm."
    ],
    paraQuem: "Para quem usa barba e cabelo curtos, apara também o corpo e quer resolver tudo com uma máquina.",
    ficha: [
      ["Modelo", "Philips All-in-One Série 5000 MG5951/15"],
      ["Acessórios", "11, para rosto, cabeça, nariz, orelhas e corpo"],
      ["Comprimentos", "17, de 0,5 a 16 mm"],
      ["Pente de precisão", "1 a 3 mm, em passos de 0,5 mm"],
      ["Bateria", "Iões de lítio, 120 minutos, segundo a marca"],
      ["Carga", "Por USB-A, adaptador de corrente não incluído"]
    ],
    fonte: fonte("pela Philips no seu site e na Amazon.es"),
    versao: "MG5951/15 é a versão de 11 acessórios da Série 5000. Há outros códigos muito parecidos (MG5940, MG5950), com conjuntos diferentes: confirma o número na caixa e a lista de acessórios antes de comprar.",
    comoUsar: [
      "Lava e seca a barba ou o cabelo antes de cortar.",
      "Começa sempre pelo comprimento maior e vai descendo até gostares.",
      "Para barba de poucos dias, usa o pente de precisão, de 1 a 3 mm.",
      "Tira o pente para os contornos e limpa a lâmina no fim. Não precisa de óleo, segundo a Philips."
    ],
    faq: [
      ["Philips Série 3000, 5000 ou 7000: qual escolher?", "A MG3930 (Série 3000) tem 7 acessórios e 60 minutos de bateria. A MG5951 (Série 5000) tem 11 e 120 minutos. A MG7931 (Série 7000) tem 16 e um pente de precisão com passos de 0,2 mm."],
      ["A MG5951 corta o cabelo?", "Corta cabelo curto, até 16 mm. Para manter o cabelo mais comprido, escolhe uma máquina de cortar cabelo com pentes maiores."],
      ["A MG5951 serve para o corpo?", "Sim. A Philips inclui acessórios para o corpo entre os 11 da caixa."],
      ["A MG5951 traz carregador?", "Carrega por USB-A, mas o adaptador de corrente não vem na caixa."]
    ]
  },
  {
    slug: "braun-series-9-sport-9110si",
    title: "Braun Series 9 Sport 9110si: o que traz e diferença para a Pro+",
    description: "Braun Series 9 Sport 9110si: tecnologia 4+1, cabeça até 40°, 60 minutos de bateria, que cabeça de substituição usa e a diferença para a Series 9 Pro+.",
    porque: [
      "É uma forma de entrar na Series 9 sem centro de limpeza: a caixa traz base de carga, bolsa de viagem e escova. Lava-se debaixo da torneira.",
      "A {{braun-series-9-pro-9625s|Series 9 Pro+}} tem mais um elemento de corte, um sensor que lê a barba 300 vezes por segundo (aqui são 160) e um estojo que carrega a máquina. Para barba normal, a {{braun-series5-51-b1000s|Series 5}} continua a chegar."
    ],
    paraQuem: "Para quem se barbeia rente quase todos os dias, prefere lâminas de rede e lava a máquina à mão.",
    ficha: [
      ["Modelo", "Braun Series 9 Sport 9110si, preta"],
      ["Corte", "Lâminas de rede, tecnologia 4+1; até 0,05 mm, segundo a marca"],
      ["Cabeça", "Compacta, inclina até 40°"],
      ["Bateria", "Iões de lítio: até 60 minutos, com 60 minutos de carga"],
      ["Água", "100% à prova de água, a seco ou molhada"],
      ["Cabeça de substituição", "96M; a Braun aconselha trocar a cada 18 meses"]
    ],
    fonte: fonte("pela Braun no seu site (modelo 9110s) e na Amazon.es"),
    versao: "9110si é a versão com base de carga e bolsa de viagem, vendida na Amazon.es. A 9150cc é a mesma linha com centro de limpeza. A Series 9 Pro+ é outra máquina, com 5+1 elementos de corte.",
    comoUsar: [
      "A seco, barbeia-te antes de lavar a cara. Molhada, usa gel ou espuma.",
      "Segura a máquina direita em relação à pele e passa contra o sentido do pelo, sem carregar.",
      "Estica a pele no pescoço e no queixo.",
      "No fim, passa a cabeça por água, deixa secar e usa a escova para o que ficar."
    ],
    faq: [
      ["Qual a diferença entre a Series 9 Sport e a Series 9 Pro+?", "A Sport tem tecnologia 4+1 e um sensor que lê a barba 160 vezes por segundo. A Pro+ tem 5+1 elementos de corte e 300 leituras por segundo, segundo a Braun."],
      ["Que cabeça de substituição usa a Series 9 Sport?", "A 96M. A Braun aconselha a trocá-la mais ou menos a cada 18 meses."],
      ["A Braun Series 9 Sport pode usar-se no duche?", "Pode. A Braun diz que é 100% à prova de água e que se usa a seco ou molhada."],
      ["A 9110si traz centro de limpeza?", "Não. Traz base de carga, bolsa de viagem e escova. A versão com centro de limpeza é a 9150cc."]
    ]
  }
];
