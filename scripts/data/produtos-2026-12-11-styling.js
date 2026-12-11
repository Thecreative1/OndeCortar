// 2026-12-11 — pó texturizante e spray de sal para loja/pomadas-e-ceras/ e o artigo novo
// revista/po-texturizante-e-spray-de-sal-cabelo-homem/. Nicho do radar de 30/11 e 8/12, com "avança" do utilizador a 11/12.
// Procura: Google PT "pó texturizante" (Got2b, Continente, Mercadona, homem), "spray de sal marinho" (para que serve,
// caseiro, estraga o cabelo), "spray água do mar cabelo"; Amazon.es "comprados el mes pasado" a 30/11: Slick Gorilla pó
// 3 000+, Got2b 2 000+, Slick Gorilla spray 1 000+, Dr. Jackson 700+.
// Factos, stock e vendedor pela Creators API a 11/12 (os 4 em stock com buy box; Got2b vendido pela Amazon, Slick Gorilla
// pela loja oficial, Dr. Jackson pela Egalle). Sem preços, avaliações nem "testámos".
const ART = "po-texturizante-e-spray-de-sal-cabelo-homem";
const POMADA = "pomada-cera-ou-gel-cabelo-homem";
module.exports = [
  {
    slug: "slick-gorilla-po-texturizante", name: "Slick Gorilla Pó Texturizante (20 g)", brand: "Slick Gorilla", asin: "B06XZNJWZL",
    image: "imagens/produtos/slick-gorilla-po-texturizante.jpg", alt: "Frasco preto e branco do pó texturizante para cabelo Slick Gorilla Hair Styling Powder, 20 g",
    bestFor: "Volume e textura em cortes curtos",
    summary: "Indicado para quem tem cabelo fino ou sem volume e quer levantar o topo com um acabamento mate, sem sentir produto.",
    useCase: "Polvilha-se um pouco na raiz, com o cabelo seco, e levanta-se com os dedos. Funciona bem em crop, franjas e topos despenteados, e volta a moldar-se com as mãos ao longo do dia.",
    highlight: "Pó com sílica da Slick Gorilla, marca criada por dois irmãos barbeiros: dá volume a partir da raiz, fixação flexível e acabamento mate, e ajuda a absorver a gordura, segundo a marca.",
    strengths: ["volume na raiz com acabamento mate, sem brilho", "fixação flexível: volta a moldar-se com os dedos", "frasco de 20 g, o dobro do Got2b, e sai com champô"],
    limits: ["não serve para penteados polidos ou com brilho: aí é pomada", "vendido pela loja oficial da marca e não pela Amazon: confirma o vendedor antes de comprar"],
    categories: ["pomadas-e-ceras"], articles: [ART, POMADA],
    related: ["got2b-powderful-po-volume", "dr-jackson-antidot-po-texturizante", "slick-gorilla-spray-de-sal-marinho"]
  },
  {
    slug: "got2b-powderful-po-volume", name: "Got2b Powderful Pó de Volume (10 g)", brand: "Got2b", asin: "B004S9WHUU",
    image: "imagens/produtos/got2b-powderful.jpg", alt: "Embalagem roxa do pó de volume para cabelo Got2b Powderful, 10 g",
    bestFor: "Experimentar pó texturizante",
    summary: "Indicado para quem nunca usou pó no cabelo e quer experimentar com uma fixação leve e uma embalagem pequena.",
    useCase: "Podes pôr um pouco nas palmas das mãos, esfregar e passar pelo cabelo seco, ou aplicar direto na raiz quando queres mais volume. A fixação é leve, por isso combina com um ar natural.",
    highlight: "Pó de styling da Got2b para dar volume na raiz e textura: fixação natural, nível 2 numa escala de 6 na embalagem, acabamento natural e fórmula vegana, segundo a marca.",
    strengths: ["fixação leve, um bom ponto de partida para quem nunca usou", "aplica-se com as mãos ou direto na raiz", "vendido pela Amazon"],
    limits: ["só 10 g: quem usa todos os dias gasta-o mais depressa", "nível 2 em 6: num cabelo grosso e pesado pode saber a pouco"],
    categories: ["pomadas-e-ceras"], articles: [ART, POMADA],
    related: ["slick-gorilla-po-texturizante", "dr-jackson-antidot-po-texturizante", "got2b-beach-matt"]
  },
  {
    slug: "dr-jackson-antidot-po-texturizante", name: "Dr. Jackson Antidot 1.5 Pó Texturizante (20 g)", brand: "Dr. Jackson", asin: "B0DGLLG34F",
    image: "imagens/produtos/dr-jackson-antidot-po.jpg", alt: "Frasco preto do pó texturizante Dr. Jackson Antidot 1.5, 20 g, com pó branco ao fundo",
    bestFor: "Pó com fixação mais forte",
    summary: "Indicado para quem gosta do efeito do pó mas precisa de mais fixação, porque o cabelo volta a cair a meio do dia.",
    useCase: "Aplica-se na raiz, com o cabelo seco, e trabalha-se com os dedos. A marca chama-lhe cera em pó: faz o papel de uma cera mate, sem a sensação de gordura nas mãos.",
    highlight: "Cera em pó da Dr. Jackson: volume na raiz, acabamento mate e fixação forte mas flexível, com fórmula vegana, segundo a marca.",
    strengths: ["fixação forte e flexível, segundo a marca", "acabamento mate que absorve o brilho", "frasco de 20 g"],
    limits: ["mais fixação pede menos quantidade: em excesso, o cabelo fica áspero e difícil de pentear", "vendido por um terceiro (Egalle) e não pela Amazon: confirma o vendedor antes de comprar"],
    categories: ["pomadas-e-ceras"], articles: [ART],
    related: ["slick-gorilla-po-texturizante", "got2b-powderful-po-volume", "american-crew-fiber"]
  },
  {
    slug: "slick-gorilla-spray-de-sal-marinho", name: "Slick Gorilla Spray de Sal Marinho (200 ml)", brand: "Slick Gorilla", asin: "B08XL8P2V9",
    image: "imagens/produtos/slick-gorilla-sea-salt-spray.jpg", alt: "Frasco branco com tampa preta do spray de sal marinho Slick Gorilla Sea Salt Spray, 200 ml",
    bestFor: "Ondas e ar de praia",
    summary: "Indicado para cabelo médio, ondulado ou fino que fica sem corpo depois de lavar, e para quem quer um ar de praia sem rigidez.",
    useCase: "Usa-se sozinho, para um acabamento despenteado, ou antes da argila, cera ou pomada, para o penteado pegar melhor. Borrifa, amassa com as mãos e deixa secar.",
    highlight: "Spray de sal marinho da Slick Gorilla com aloé vera, vitamina B5 e extrato de algas: volume, separação e acabamento mate, com fixação flexível, segundo a marca.",
    strengths: ["textura e ondas sem deixar o cabelo rígido, segundo a marca", "serve também de base para cera, argila ou pomada", "200 ml, com aloé vera e vitamina B5"],
    limits: ["fixação leve: sozinho não segura um penteado para cima o dia todo", "o sal pode deixar mais áspero um cabelo já seco: começa por dias alternados"],
    categories: ["pomadas-e-ceras"], articles: [ART, "cabelo-encaracolado-homem-corte-e-cuidados"],
    related: ["slick-gorilla-po-texturizante", "got2b-powderful-po-volume", "tigi-catwalk-curls-rock"]
  }
];
