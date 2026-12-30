// 2026-12-30 — detalhes dos 5 produtos novos de 30/12 (ver fontes em produtos-2026-12-30-worten.js).
// Aplicar com node scripts/apply-product-details.js (corre também no fim de add-store-products.js).
// Perguntas a partir das sugestões do Google PT ("hs5980 vs hs7980", "bg7470 vs bg7480", "bg7480 15 vs bg7485 30",
// "x5004 vs x5006", "qp2724 vs qp2734", "philips 3000 vs 5000"). Sem preços, avaliações nem "testámos".
const FONTE = "Características publicadas pela Philips no seu site português e na Amazon.es, consultadas a 30 de dezembro de 2026. Confirma o modelo antes de comprar.";

module.exports = [
  {
    slug: "philips-hs5980-head-shaver",
    title: "Philips HS5980/15: rapar a cabeça e a diferença para a HS7980",
    description: "Philips Head Shaver 5000 Pro HS5980/15: 36 lâminas, 60 minutos de bateria, o que vem na caixa, como usar e o que muda para a HS7980.",
    porque: [
      "O que corta é igual ao da {{philips-hs7980-head-shaver|Série 7000 Pro}}: 36 lâminas ComfortCut, cabeça flexível a 360° e as mesmas cabeças de substituição (HS740). O que muda são os extras: a 7000 Pro tem 90 minutos de bateria em vez de 60, estação de enxaguamento e uma bolsa melhor.",
      "Se rapas a cabeça em casa e tens onde carregar a máquina, esta chega. A Philips fala em cerca de 15 utilizações por carga. Se preferes uma máquina que se segura na palma da mão, vê a {{remington-rx5-xr1501|Remington RX5}}."
    ],
    paraQuem: "Para quem já rapa a cabeça ou quer começar, fá-lo em casa e não precisa de muitas horas de bateria nem de estação de limpeza.",
    ficha: [
      ["Modelo", "Philips Head Shaver Série 5000 Pro HS5980/15"],
      ["Lâminas", "36 lâminas ComfortCut autoafiáveis"],
      ["Cabeça", "Flexível, roda 360°"],
      ["Bateria", "60 minutos com 1 hora de carga; carga rápida de 5 minutos"],
      ["Água", "A seco ou molhada, também no duche"],
      ["Na caixa", "Máquina, tampa, bolsa, escova de limpeza e cabo USB-A (sem adaptador)"],
      ["Cabeças de substituição", "HS740, a cada 6 meses, segundo a Philips"]
    ],
    fonte: FONTE,
    versao: "HS5980/15 é a Série 5000 Pro. Acima estão a {{philips-hs7980-head-shaver|HS7980/15}}, da Série 7000 Pro, e a Série 9000 Pro. As três usam a mesma cabeça de substituição, a HS740.",
    comoUsar: [
      "Se o cabelo tem mais do que uns dias, corta-o primeiro o mais curto possível com uma máquina de cortar.",
      "Rapa em círculos pequenos, sem carregar, e deixa a cabeça da máquina acompanhar a forma da tua.",
      "Nas orelhas e na nuca, estica a pele com a outra mão e passa devagar.",
      "No fim, esvazia os pelos, lava com água corrente e deixa secar antes de pôr a tampa."
    ],
    faq: [
      ["Philips HS5980 ou HS7980: qual a diferença?", "As lâminas e a cabeça flexível são as mesmas, segundo a Philips. A HS7980 tem 90 minutos de bateria em vez de 60, estação de enxaguamento e uma bolsa de viagem melhor."],
      ["Que cabeças de substituição leva a HS5980?", "As HS740, que a Philips manda trocar a cada 6 meses. São as mesmas da HS7980."],
      ["A HS5980 pode usar-se no duche?", "Pode. A Philips indica-a para usar a seco, com gel ou espuma, ou debaixo do chuveiro."],
      ["Dá para rapar com cabelo comprido?", "Não é para isso. Corta primeiro o cabelo muito curto com uma máquina de cortar e só depois passa a Head Shaver."],
      ["A HS5980 funciona ligada à corrente?", "Não. Segundo a Philips, só funciona sem o cabo. Cinco minutos de carga chegam para rapar uma vez."]
    ]
  },
  {
    slug: "philips-bodygroom-bg7480-series-7000",
    title: "Philips BG7480/15 (Bodygroom 7000): cabeças, pentes e costas",
    description: "Philips Bodygroom Série 7000 BG7480/15: duas cabeças, 11 comprimentos, luz, acessório para as costas e a diferença para a BG7470 e a BG5480.",
    porque: [
      "O que a distingue da {{philips-bodygroom-bg5480-series-5000|BG5480}} é ter duas cabeças: uma flexível, com proteção tripla, para rapar, e outra só para aparar. Também tem luz, pentes ajustáveis com mais comprimentos e 120 minutos de bateria em vez de 100.",
      "As duas trazem o acessório dobrável para as costas. Por isso, se só queres chegar às costas de vez em quando, a Série 5000 basta. Esta compensa a quem trata do corpo todo e muda entre rapar e aparar."
    ],
    paraQuem: "Para quem rapa umas zonas e apara outras, trata disso com regularidade e quer fazer tudo com uma só máquina.",
    ficha: [
      ["Modelo", "Philips Bodygroom Série 7000 BG7480/15"],
      ["Cabeças", "2: uma flexível, para rapar, e outra para aparar"],
      ["Corte mínimo", "Até 0,2 mm, sem pente"],
      ["Pentes", "Precisão de 1 a 3 mm (passos de 0,5 mm), ajustável de 3 a 7 mm e íntimo de 1 mm"],
      ["Costas", "Acessório dobrável com várias regulações"],
      ["Bateria", "Até 120 minutos com 1 hora de carga; carga rápida de 5 minutos"],
      ["Água", "100% à prova de água, a seco ou no duche"],
      ["Na caixa", "Também traz bolsa com fecho, escova e cabo USB-A (sem adaptador)"]
    ],
    fonte: FONTE,
    versao: "BG7480/15 é a versão com acessório para as costas. A BG7470/15 é igual nas especificações da Philips, mas não o traz. A BG7485/30 junta uma base de carga.",
    comoUsar: [
      "Se o pelo está comprido, começa com a cabeça de aparar e o pente de 3 a 7 mm.",
      "Para pele lisa, muda para a cabeça de rapar e passa sem carregar, com a pele esticada.",
      "Na zona íntima, usa o pente próprio e trabalha devagar. Não passes sobre pele ferida ou irritada.",
      "Para as costas, encaixa o acessório dobrável e usa dois espelhos para veres o que fazes."
    ],
    faq: [
      ["Qual a diferença entre a BG7470 e a BG7480?", "Nas especificações da Philips, a diferença é o acessório dobrável para as costas: a BG7480 traz, a BG7470 não."],
      ["E entre a BG7480 e a BG7485?", "A BG7485 junta uma base de carga e tem outra cor. Cabeças, pentes e bateria são os mesmos, segundo a Philips."],
      ["Philips Bodygroom 5000 ou 7000?", "A 7000 tem duas cabeças, luz e pentes ajustáveis até 7 mm. A 5000 (BG5480) tem uma cabeça e três pentes, de 2, 3 e 5 mm. As duas chegam às costas."],
      ["A BG7480 serve para a zona íntima?", "Sim. Traz um pente de 1 mm próprio para zonas sensíveis e a Philips indica a cabeça de proteção tripla também para aí."]
    ]
  },
  {
    slug: "philips-x5004-series-5000x",
    title: "Philips X5004/00 (Série 5000X): lâminas, bateria e cabeças",
    description: "Philips Série 5000X X5004/00: 27 lâminas, revestimento SkinGlide, 50 minutos de bateria, que cabeças leva e a diferença para a S5465.",
    porque: [
      "É uma máquina para uma coisa só: barbear rente. Tem um revestimento de microesferas que, segundo a Philips, desliza 20% melhor na pele, o que interessa sobretudo a quem se barbeia todos os dias.",
      "Em troca, não traz aparador. Se usas bigode ou patilhas, a {{philips-s5465-series-5000|S5465}} tem um de encaixar e bolsa, com a mesma bateria de 50 minutos."
    ],
    paraQuem: "Para quem faz a barba toda com regularidade, não precisa de aparador e quer uma rotativa de gama média.",
    ficha: [
      ["Modelo", "Philips Série 5000X X5004/00"],
      ["Lâminas", "27 PowerCut autoafiáveis, 56 000 cortes por minuto, segundo a marca"],
      ["Cabeças", "3 rotativas, flexíveis a 360°"],
      ["Pele", "Revestimento SkinGlide contra a fricção"],
      ["Bateria", "50 minutos com 1 hora de carga; carga rápida de 5 minutos"],
      ["Água", "À prova de água IPX7, a seco ou no duche"],
      ["Na caixa", "Máquina, tampa e cabo USB-A (sem adaptador)"],
      ["Cabeças de substituição", "SH30, a cada 2 anos, segundo a Philips"]
    ],
    fonte: FONTE,
    versao: "X5004/00 é a versão azul da Série 5000X. A X5006/00 tem as mesmas cabeças, o mesmo revestimento e a mesma bateria, segundo a Philips, noutra cor.",
    comoUsar: [
      "A seco, lava e seca bem a cara antes. Molhado, usa gel ou espuma.",
      "Faz círculos pequenos, sem carregar: as cabeças acompanham o queixo e o pescoço.",
      "Se vens da lâmina, dá uns dias à pele para se habituar à rotativa.",
      "No fim, abre a cabeça com o botão, passa por água e deixa secar aberta."
    ],
    faq: [
      ["Qual a diferença entre a X5004 e a X5006?", "Nas especificações da Philips, as duas têm a mesma cabeça, o mesmo revestimento e a mesma bateria. Muda a cor."],
      ["Que cabeças de substituição leva a X5004?", "As SH30, que a Philips manda trocar a cada 2 anos."],
      ["A X5004 traz aparador de patilhas?", "Não. A caixa traz a máquina, a tampa e o cabo. Se precisas de aparador, vê a S5465 ou a S3241."],
      ["Philips 5000X ou Série 3000?", "A 5000X tem cabeças que rodam 360° e o revestimento SkinGlide. A {{philips-s3241-series-3000|S3241}}, da Série 3000, tem mais bateria e traz aparador e bolsa."]
    ]
  },
  {
    slug: "philips-s3241-series-3000",
    title: "Philips S3241/12 (Série 3000): bateria, aparador e cabeças",
    description: "Philips Série 3000 S3241/12: 27 lâminas, 60 minutos de bateria, aparador de patilhas, bolsa, que cabeças leva e a diferença para a X3053.",
    porque: [
      "É a mais completa das duas Série 3000 da nossa seleção. Em relação à {{philips-x3053-series-3000|X3053}}, passa de 45 para 60 minutos de bateria, usa iões de lítio e as cabeças fletem em cinco direções, em vez de quatro. As lâminas são as mesmas 27.",
      "Também traz o que falta à {{philips-x5004-series-5000x|X5004}}: aparador para bigode e patilhas e bolsa. O que perde são as cabeças a 360° e o revestimento contra a fricção."
    ],
    paraQuem: "Para quem quer a primeira máquina rotativa, leva-a em viagem ou não quer pensar em carregá-la todas as semanas.",
    ficha: [
      ["Modelo", "Philips Série 3000 S3241/12"],
      ["Lâminas", "27 PowerCut autoafiáveis, 55 000 cortes por minuto, segundo a marca"],
      ["Cabeças", "3 rotativas, fletem em 5 direções"],
      ["Aparador", "Para bigode e patilhas, incluído"],
      ["Bateria", "60 minutos com 1 hora de carga; carga rápida de 5 minutos"],
      ["Água", "À prova de água IPX7, a seco ou no duche"],
      ["Na caixa", "Máquina, tampa, bolsa de viagem e cabo USB-A (sem adaptador)"],
      ["Cabeças de substituição", "SH30, a cada 2 anos, segundo a Philips"]
    ],
    fonte: FONTE,
    versao: "S3241/12 é a versão cinzenta com bolsa. A S3143/00 tem as mesmas lâminas e a mesma bateria, mas vem sem bolsa e com um indicador de bateria mais simples.",
    comoUsar: [
      "Carrega uma hora antes da primeira vez.",
      "Faz círculos pequenos, sem carregar, a seco ou com gel.",
      "Deixa as patilhas e o bigode para o fim, com o aparador.",
      "Abre a cabeça com o botão, passa por água e deixa secar antes de guardar na bolsa."
    ],
    faq: [
      ["Que cabeças de substituição leva a S3241?", "As SH30, que a Philips manda trocar a cada 2 anos. Na loja temos uma {{philips-cabeca-sh30|embalagem com duas caixas}}."],
      ["Philips Série 3000 ou 5000?", "Para uma primeira máquina, a Série 3000 chega. Sobe para a 5000 se te barbeias todos os dias e queres cabeças que rodam 360°."],
      ["A S3241 serve para rapar a cabeça?", "A Philips indica-a também para a cabeça. Para quem o faz com frequência, a {{philips-hs5980-head-shaver|Head Shaver HS5980}} foi feita para isso."],
      ["Quanto dura a bateria da S3241?", "60 minutos, cerca de 20 barbas, segundo a Philips. Com 5 minutos de carga rápida fazes a barba uma vez."]
    ]
  },
  {
    slug: "philips-oneblade-360-qp2734",
    title: "Philips OneBlade QP2734/30: pente, bateria e a QP2724",
    description: "Philips OneBlade 360 QP2734/30: pente ajustável de 1 a 5 mm, bateria de 60 minutos, 2 lâminas e a diferença para o OneBlade QP2724.",
    porque: [
      "Corta como o {{philips-oneblade-360-qp2724|OneBlade QP2724}}: a lâmina 360 é a mesma. O que melhora é o resto: um pente ajustável de 1 a 5 mm em vez de três pentes soltos, e bateria de lítio com 60 minutos em vez de 45.",
      "A carga também é mais curta: 4 horas, contra 8 no QP2724. Se queres aparar o corpo, este não serve: o {{philips-oneblade-360-face-body-qp2824|QP2824}} traz o kit corporal."
    ],
    paraQuem: "Para quem usa barba de poucos dias ou curta, muda de comprimento com frequência e perde os pentes pequenos.",
    ficha: [
      ["Modelo", "Philips OneBlade 360 QP2734/30"],
      ["Lâmina", "360, de aço inoxidável; 12 000 movimentos por minuto, segundo a marca"],
      ["Pente", "1 pente ajustável 5 em 1, de 1 a 5 mm"],
      ["Bateria", "Iões de lítio: 60 minutos com 4 horas de carga"],
      ["Água", "À prova de água: a seco, com espuma ou no duche"],
      ["Na caixa", "OneBlade 360, 2 lâminas 360, pente 5 em 1, tampa e cabo USB-A (sem adaptador)"]
    ],
    fonte: FONTE,
    versao: "QP2734/30 é a versão com pente ajustável e bateria de lítio. O QP2724/31 traz três pentes (1, 3 e 5 mm) e bateria NiMH. As {{philips-oneblade-laminas-360|lâminas 360}} de substituição são as mesmas.",
    comoUsar: [
      "Escolhe o comprimento no pente e passa contra o sentido do pelo.",
      "Tira o pente e usa a aresta da lâmina para marcar o pescoço e as maçãs do rosto.",
      "Para rapar, passa sem pente, com movimentos curtos e sem carregar.",
      "Lava a lâmina em água corrente. Troca-a quando aparecer o símbolo de ejeção: a Philips fala em até 4 meses."
    ],
    faq: [
      ["OneBlade QP2724 ou QP2734: qual a diferença?", "A lâmina é a mesma. O QP2734 tem um pente ajustável de 1 a 5 mm e bateria de lítio, com 60 minutos para 4 horas de carga. O QP2724/31 traz três pentes, 45 minutos e 8 horas de carga."],
      ["Que lâminas servem no QP2734?", "As OneBlade 360 da Philips, vendidas em separado. A caixa já traz duas."],
      ["O QP2734 serve para o corpo?", "É a versão só para o rosto. Para o corpo, a Philips tem o QP2824, com kit corporal, e o OneBlade Pro 360 Face + Body."],
      ["O OneBlade QP2734 traz carregador?", "Traz o cabo USB-A, mas não o adaptador de tomada."]
    ]
  }
];
