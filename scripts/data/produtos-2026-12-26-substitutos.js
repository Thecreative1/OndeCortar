// 2026-12-26 — alerta do workflow Amazon stock (Creators API, 26/12, run 51954921840), vermelho desde 22/12:
// - Wahl Home Pro Deluxe (B000H9HXXG): "No disponible."
// - Wahl Color Pro Cordless Clipper Combo (B07MKT2BDF): "Agotado temporalmente."
// - NIVEA MEN Pack Cuidado Completo necessaire (B0DK1N6LJY): "No disponible."
// - Wahl Gold Edition Travel Shaver (B0CVY1696Z): "Envío en 8 a 9 días", vendedor terceiro (TechInn).
// Substitutos escolhidos pelo utilizador a 26/12, todos vendidos pela Amazon e em stock (Creators API, 26/12).
// Só factos das fichas da Amazon.es (lidas pela Creators API a 26/12). Sem preços, avaliações ou alegações de teste.
module.exports = [
  {
    slug: "wahl-home-pro-combo-3-em-1", name: "Wahl Home Pro Combo 3 em 1", brand: "Wahl", asin: "B0D1CT54VV",
    replaces: "wahl-home-pro-deluxe", checkedOn: "26 de dezembro de 2026",
    image: "imagens/produtos/wahl-home-pro-combo-3em1.jpg", alt: "Conjunto Wahl Home Pro Combo 3 em 1 com máquina de cortar com fio, mini aparador, aparador de nariz, pentes e tesoura",
    bestFor: "Máquina + aparador",
    summary: "Conjunto Wahl com máquina de cortar com fio, mini aparador para contornos e aparador de nariz e orelhas.",
    useCase: "Faz sentido para quem quer cortar o cabelo, acertar a nuca e as patilhas e tratar do nariz e das orelhas sem comprar três aparelhos em separado.",
    highlight: "Junta a máquina com fio (10 pentes, de 0,8 a 25 mm), um aparador compacto para contornos e um aparador de nariz a pilhas, segundo a Wahl.",
    strengths: ["máquina, mini aparador e aparador de nariz no mesmo conjunto", "10 pentes de 0,8 a 25 mm", "alavanca para acertar entre 0,8 e 1,5 mm sem pente"],
    limits: ["a máquina principal funciona só com fio", "o aparador de nariz usa pilhas"],
    categories: ["maquinas-de-cortar", "para-casa"],
    articles: ["melhores-maquinas-para-cortar-cabelo-em-casa", "7-erros-ao-comprar-uma-maquina-de-cortar-cabelo-barata"],
    related: ["philips-hc5650-series-5000", "wahl-rapid-clip", "remington-hc5811-genius"]
  },
  {
    slug: "wahl-color-pro-kit", name: "Wahl Color Pro Kit (máquina e aparador sem fios)", brand: "Wahl", asin: "B0F38G7D6B",
    replaces: "wahl-color-pro-cordless-clipper-combo", checkedOn: "26 de dezembro de 2026",
    image: "imagens/produtos/wahl-color-pro-kit.jpg", alt: "Wahl Color Pro Kit com máquina de cortar e aparador sem fios, pentes guia coloridos e bolsa",
    bestFor: "Casa sem dúvidas",
    summary: "Indicado para quem quer cortar cabelo em casa sem fios e escolher o pente pela cor, sem decorar medidas.",
    useCase: "Faz sentido em cortes de família e manutenção em casa: máquina e aparador sem fios, com 12 pentes de cores que correspondem às marcas da máquina.",
    highlight: "Máquina e aparador sem fios com bateria de lítio de 120 minutos e carga USB, alavanca para degradês e 12 pentes de cores, segundo a Wahl.",
    strengths: ["pentes de cores facilitam escolher o comprimento", "máquina e aparador sem fios, 120 minutos de bateria", "carga por USB"],
    limits: ["pensada para casa, não para ritmo de barbearia", "12 pentes são muitas peças para guardar"],
    categories: ["maquinas-de-cortar"], needs: ["para-casa"],
    articles: ["como-escolher-uma-maquina-de-cortar-cabelo-para-usar-em-casa", "7-erros-ao-comprar-uma-maquina-de-cortar-cabelo-barata"],
    related: ["wahl-rapid-clip", "philips-hc5650-series-5000", "remington-colourcut-hc5035"]
  },
  {
    slug: "nivea-men-sensitive-set", name: "NIVEA MEN Sensitive Kit (com bolsa de viagem)", brand: "NIVEA MEN", asin: "B0FB9QJS4T",
    replaces: "nivea-men-pack-neceser", checkedOn: "26 de dezembro de 2026",
    image: "imagens/produtos/nivea-men-sensitive-set.jpg", alt: "Caixa NIVEA MEN Sensitive Kit com espuma de barbear, bálsamo after shave, desodorizante roll-on e bolsa de viagem cinzenta",
    bestFor: "Prenda clássica e segura",
    summary: "Indicado para oferecer a quem faz a barba e tem a pele sensível: o básico do barbear numa bolsa de viagem.",
    useCase: "Faz sentido para o pai, o avô ou o amigo que faz a barba com lâmina: espuma, after shave e desodorizante prontos para a mala.",
    highlight: "Espuma de barbear Sensitive (200 ml) sem álcool, bálsamo after shave (100 ml), desodorizante roll-on Black & White (50 ml) e bolsa de viagem, segundo a NIVEA.",
    strengths: ["espuma e after shave da linha Sensitive, com camomila e vitamina E, segundo a marca", "bolsa de viagem reutilizável", "três produtos de uso diário"],
    limits: ["só faz sentido para quem faz a barba com lâmina", "gama básica: quem já tem rotina de barbear não ganha muito"],
    categories: ["para-oferecer", "cuidados-de-rosto"],
    articles: ["prendas-de-natal-para-homem", "after-shave-para-que-serve"],
    related: ["nivea-men-pack-hyaluron", "king-c-rotina", "oukzon-kit-barba-10-em-1"]
  },
  {
    slug: "moser-mobile-shaver", name: "Moser Mobile Shaver", brand: "Wahl", asin: "B0047UE91U",
    replaces: "wahl-gold-travel-shaver", checkedOn: "26 de dezembro de 2026",
    image: "imagens/produtos/moser-mobile-shaver.jpg", alt: "Shaver de folha Moser Mobile Shaver preto e prateado com tampa de proteção",
    bestFor: "Rente e acabamentos",
    summary: "Indicado para quem quer um shaver de folha compacto para deixar a pele rente e limpar contornos, em casa ou em viagem.",
    useCase: "Faz sentido para acabamentos rentes depois de aparar e para levar na mala: é sem fios, leve e vem com bolsa de viagem e folha extra.",
    highlight: "Shaver de folha sem fios da Wahl (marca Moser), com folha flexível que segue o contorno da cara, bolsa de viagem e folha de substituição, segundo a ficha.",
    strengths: ["compacto e leve, com bolsa de viagem", "inclui folha de substituição", "bom para acabamentos e contornos rentes"],
    limits: ["cerca de 45 minutos de bateria, com carga de 8 horas", "não apara comprimento: é só para deixar rente"],
    categories: ["trimmers-e-shavers", "para-casa"],
    articles: ["trimmer-vs-shaver-diferencas-reais", "como-reduzir-irritacao-ao-fazer-a-barba"],
    related: ["philips-oneblade-pro-360", "braun-series-3-310s", "remington-rx5-xr1501"]
  }
];
