// 2026-12-26 (noite) — depois de publicar as 4 trocas de 26/12, o workflow Amazon stock (Creators API) deu mais 2 esgotados:
// - King C. Gillette Rotina Clássica (B0FMQBG11X): "No disponible."
// - Poste de Barbeiro Clássico Precious Harvest (B0BZRC9CJK): "No disponible."
// Escolha do utilizador a 26/12: encaminhar para produtos que já estão na loja (não se cria página nova).
// - king-c-dupla (B08B92DD8P): a mesma máquina de segurança da rotina, vendida pela Amazon e em stock; sem pincel nem creme.
// - barberpub-poste-barbeiro-70cm (B0DRW6LMM5): em stock, vendedor terceiro; nenhum poste é vendido pela própria Amazon.
// Os campos repetem o catálogo atual (commerce-products-b.js e produtos-2026-12-19-poste.js).
module.exports = [
  {
    slug: "king-c-dupla", name: "King C. Gillette Máquina Dupla", brand: "King C. Gillette", asin: "B08B92DD8P",
    replaces: "king-c-rotina", checkedOn: "26 de dezembro de 2026",
    image: "imagens/produtos/kingc-maquina-dupla.jpg", alt: "Máquina de barbear King C. Gillette com cabo metálico e cinco lâminas",
    bestFor: "Segurança clássica",
    summary: "Indicada para quem quer sair das lâminas descartáveis e ganhar mais controlo no barbear.",
    useCase: "Faz sentido para quem quer barbear rente de forma mais tradicional, com mais controlo do que um cartucho e mais previsibilidade do que uma navalha aberta.",
    highlight: "Entra na seleção como escolha sólida para quem quer começar no duplo gume sem complicar demasiado a curva de adaptação.",
    strengths: ["construção em metal sólido com boa estabilidade na mão", "compatível com lâminas de duplo gume standard", "barbear rente com mais controlo do que cartuchos descartáveis"],
    limits: ["há uma curva de adaptação para quem vem de cartucho", "barbear mais lento do que aparadores elétricos ou cartuchos modernos"],
    categories: ["navalhas-e-laminas"],
    articles: ["como-reduzir-irritacao-ao-fazer-a-barba"]
  },
  {
    slug: "barberpub-poste-barbeiro-70cm", name: "BarberPub Poste de Barbeiro LED (70 cm)", brand: "BarberPub", asin: "B0DRW6LMM5",
    replaces: "poste-barbeiro-classico", checkedOn: "26 de dezembro de 2026",
    image: "imagens/produtos/barberpub-poste-barbeiro-70cm.jpg", alt: "Poste de barbeiro BarberPub de parede, preto, com riscas pretas e brancas",
    bestFor: "Fachada sóbria",
    summary: "Indicado para barbearias que querem um poste de parede mais sóbrio, com riscas pretas e brancas, luz LED e rotação.",
    useCase: "Faz sentido numa entrada abrigada ou no interior, junto à montra: tem 70 cm de altura, monta-se na parede e liga-se a uma tomada com um cabo de 150 cm.",
    highlight: "Poste preto de 70 cm com luz LED e riscas pretas e brancas a rodar. O suporte é de ferro e o corpo de plástico ABS com acrílico, o que o deixa leve para montar na parede, segundo a marca.",
    strengths: ["riscas pretas e brancas a rodar, com luz LED", "70 cm de altura, com suporte de parede em ferro", "cabo de 150 cm com ficha europeia"],
    limits: ["não tem o vermelho, branco e azul tradicional; no exterior tem de ficar abrigado da água", "vendido por um vendedor externo na Amazon.es: confirma prazos e devoluções"],
    categories: ["acessorios-de-barbeiro", "para-barbeiros"],
    articles: ["historia-do-poste-de-barbeiro"]
  }
];
