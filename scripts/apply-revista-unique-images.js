/**
 * apply-revista-unique-images.js — idempotente.
 *
 * 1. Dá uma fotografia editorial própria (imagens/revista/, Unsplash) aos artigos que partilhavam
 *    a mesma capa ou usavam uma foto de produto da Amazon (NEW_HEROES). Na página do artigo troca
 *    só a capa (<figure class="article-hero-media">), og:image, twitter:image e o "image" do
 *    JSON-LD — não mexe noutras imagens do corpo. Atualiza também scripts/data/artigos-*.js
 *    para um rebuild não voltar à foto antiga.
 * 2. Todos os cartões da revista que apontam para um artigo (hub, categorias, relacionados)
 *    passam a mostrar a capa desse artigo, com a classe de foto (sem zoom em pack shots).
 *
 * Depois: python scripts/gerar-webp.py && node scripts/apply-webp-images.js
 */
const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const SITE = "https://ondecortar.pt/";
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
const write = (f, s) => fs.writeFileSync(path.join(ROOT, f), s, "utf8");
const exists = (f) => fs.existsSync(path.join(ROOT, f));
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

// slug do artigo → [ficheiro em imagens/revista/, alt]
const NEW_HEROES = {
  "como-disfarcar-a-calvicie-fibras-capilares": ["disfarcar-calvicie-entradas.jpg", "Barbeiro a cortar o cabelo de um cliente com a máquina, com os lados curtos e o topo penteado com pente"],
  "creme-depilatorio-homem-como-usar": ["creme-depilatorio-homem.jpg", "Tubo de creme e dois boiões num nicho de duche com vapor"],
  "champo-anticaspa-homem-qual-escolher": ["champo-anticaspa-homem.jpg", "Homem no duche, de perfil, a ler o rótulo de um frasco de champô"],
  "cabelos-brancos-homem-como-disfarcar": ["cabelos-brancos-homem.jpg", "Homem de meia-idade com o cabelo grisalho curto e pera branca, ao ar livre junto a um rio"],
  "laminas-gillette-fusion5-proglide-ou-mach3": ["laminas-gillette.jpg", "Homem com espuma de barbear no rosto a fazer a barba com uma máquina de lâminas, à frente de um espelho redondo"],
  "cortes-de-cabelo-masculino-tendencias": ["tendencias-cortes-2027.jpg", "Rapaz com o cabelo encaracolado e texturizado em cima e as laterais curtas, à luz quente do fim de tarde"],
  "po-texturizante-e-spray-de-sal-cabelo-homem": ["po-texturizante-cabelo-homem.jpg", "Homem de casaco de ganga, com o cabelo penteado para o lado com volume e textura e os lados curtos"],
  "tinta-para-barba-como-pintar-a-barba-branca": ["tinta-para-barba.jpg", "Homem de meia-idade com barba aparada e grisalha, de casaco claro, a olhar para a câmara"],
  "como-aparar-pelos-intimos-masculinos": ["aparar-pelos-intimos-masculinos.jpg", "Duas toalhas de banho dobradas, uma vermelha e outra azul, sobre uma mesa branca"],
  "como-tirar-pelos-das-costas-sozinho": ["costas-homem-preto-branco.jpg", "Costas nuas de um homem, a preto e branco"],
  "gillettelabs-fusion5-ou-proglide-qual-compensa": ["homem-barbear-lamina-perfil.jpg", "Homem de perfil a barbear-se com uma lâmina, com espuma no rosto"],
  "philips-multigroom-3000-5000-ou-7000-qual-escolher": ["aparador-pentes-cabo.jpg", "Aparador preto com um pente, escova de limpeza e cabo de carga, sobre uma mesa clara"],
  "cabeca-maquina-de-barbear-quando-trocar-e-qual-comprar": ["cabeca-maquina-de-barbear.jpg", "Máquina de barbear rotativa preta sobre fundo escuro"],
  "laminas-oneblade-qual-comprar-e-quanto-duram": ["laminas-oneblade-aparador-philips.jpg", "Lâmina de um aparador em grande plano, sobre fundo escuro"],
  "melhor-aparador-de-barba": ["aparador-pente-barba.jpg", "Aparador com pente guia a aparar uma barba, em grande plano a preto e branco"],
  "o-que-oferecer-ao-pai": ["prenda-pai.jpg", "Barbeiro de óculos a fazer a barba a um cliente mais velho numa barbearia antiga"],
  "prendas-de-natal-para-homem": ["prendas-natal-homem.jpg", "Prenda de Natal embrulhada em papel castanho, com fio vermelho e branco e um ramo de pinheiro"],
  "aparador-multifuncoes-ou-maquina-profissional-qual-compensa-mais": ["bancada-maquinas-escova.jpg", "Bancada de barbeiro com máquinas de cortar, escova e rolo de papel de pescoço"],
  "como-cortar-o-cabelo-em-casa-com-maquina": ["cortar-cabelo-maquina-espelho.jpg", "Homem a cortar o cabelo de outro com máquina, em frente a um espelho antigo"],
  "como-manter-a-maquina-de-cortar-cabelo-a-funcionar-bem-por-mais-tempo": ["maquina-nuca-cliente.jpg", "Barbeiro a passar a máquina na nuca de um cliente"],
  "trimmer-vs-shaver-diferencas-reais": ["aparar-barba-aparador.jpg", "Homem a aparar a barba com um aparador elétrico"],
  "7-erros-ao-comprar-uma-maquina-de-cortar-cabelo-barata": ["maquina-pente-fundo-azul.jpg", "Máquina de cortar cabelo com pente encaixado sobre fundo azul"],
  "como-limpar-uma-maquina-de-cortar-cabelo": ["maquinas-tapete-borracha.jpg", "Quatro máquinas de cortar cabelo alinhadas num tapete de borracha na bancada do barbeiro"],
  "numeros-da-maquina-de-cortar-cabelo": ["duas-maquinas-mesa.jpg", "Duas máquinas de cortar cabelo sobre uma mesa de madeira"],
  "melhor-kit-de-barba-para-comecar-sem-comprar-as-cegas": ["kit-barbearia-ardosia.jpg", "Máquinas, tesoura, pente e produtos de barbearia sobre ardósia"],
  "melhor-kit-de-barba-para-oferecer": ["produtos-barba-tabuleiro.jpg", "Produtos de barba arrumados num tabuleiro de madeira"],
  "o-que-vale-a-pena-num-kit-de-barba-e-o-que-e-so-ruido-de-catalogo": ["frascos-barba-alinhados.jpg", "Frascos de óleo e bálsamo de barba alinhados sobre fundo bege"],
  "after-shave-para-que-serve": ["frasco-pos-barba-maos.jpg", "Mãos a segurar um frasco de loção pós-barba"],
  "como-escolher-laminas-sem-irritar-a-pele-desnecessariamente": ["maquina-seguranca-mao.jpg", "Mão a segurar uma máquina de barbear de segurança sobre fundo rosa"],
  "barba-falhada-o-que-fazer": ["jovem-barba-poucos-dias.jpg", "Retrato de um jovem com barba de poucos dias"],
  "caspa-na-barba-o-que-fazer": ["grande-plano-barba.jpg", "Grande plano do rosto de um homem com barba"],
  "buzz-cut-corte-militar-que-numero-pedir": ["barbeiro-degrade-maquina.jpg", "Barbeiro a cortar as laterais com máquina a um cliente de barba"],
  "cabelo-encaracolado-homem-corte-e-cuidados": ["homem-cabelo-encaracolado.jpg", "Retrato de um homem de cabelo comprido encaracolado"],
  "como-aparar-as-sobrancelhas-homem": ["sobrancelha-olho-homem.jpg", "Grande plano do olho e da sobrancelha de um homem"],
  "como-escolher-uma-maquina-de-cortar-cabelo-para-usar-em-casa": ["barbeiro-tatuado-maquina.jpg", "Barbeiro tatuado a passar a máquina na nuca de um cliente"],
  "o-essencial-para-tratar-da-barba-em-casa": ["maos-pente-tesoura.jpg", "Mãos de barbeiro a segurar pente e tesoura"],
  "creme-espuma-ou-gel-de-barbear-qual-escolher": ["pincel-taca-barbear.jpg", "Pincel, taça de espuma e máquina de barbear de segurança junto ao lavatório"],
  "primeiro-corte-de-cabelo-crianca-barbearia": ["corte-menino-barbeiro.jpg", "Barbeiro a cortar o cabelo a um menino, a preto e branco"],
  "pomada-cera-ou-gel-cabelo-homem": ["latas-pomada-cabelo.jpg", "Latas de pomada para o cabelo numa prateleira de barbearia"],
  "risco-no-cabelo-masculino": ["barbeiro-pentear-cliente-barbearia.jpg", "Barbeiro a pentear o cabelo de um cliente numa barbearia"],
  "historia-do-poste-de-barbeiro": ["poste-barbeiro-espiral.jpg", "Poste de barbeiro em espiral vermelho, branco e azul"],
  "creme-de-rosto-para-homem-como-escolher": ["homem-creme-rosto-espelho.jpg", "Homem de barba ao espelho da casa de banho a aplicar um produto no rosto"],
  "protetor-solar-para-homem-qual-escolher": ["homem-perfil-sol-forte.jpg", "Grande plano do rosto de um homem com sol forte na pele"],
  "contorno-de-olhos-para-homem-olheiras-e-papos": ["homem-grisalho-maos-rosto.jpg", "Homem grisalho de barba a esfregar os olhos cansados com as mãos"],
  "serum-para-homem-para-que-serve": ["frascos-serum-mesa.jpg", "Dois frascos de vidro âmbar com tampa preta sobre um pano de linho claro"],
  "gel-de-limpeza-para-homem-como-lavar-a-cara": ["homem-lavar-cara-lavatorio.jpg", "Homem com degradê a passar água pela cara num lavatório"],
};

// Artigos com cartão de partilha próprio (imagens/partilha/artigos/, gerado por gerar-imagens-partilha.js
// a 2400×1260): og:image e twitter:image apontam para o cartão; a capa e o "image" do JSON-LD não mudam.
const SHARE_CARDS = {
  "o-que-oferecer-ao-pai": "imagens/partilha/artigos/o-que-oferecer-ao-pai.jpg",
};
const shareImage = (slug, fallback) => (SHARE_CARDS[slug] ? SITE + SHARE_CARDS[slug] : fallback);
for (const [slug, file] of Object.entries(SHARE_CARDS)) {
  if (!exists(file)) throw new Error("Cartão de partilha em falta: " + file + " (node scripts/gerar-imagens-partilha.js " + slug + ")");
}

const stats = { heroes: 0, data: 0, cards: 0, files: 0 };
const articleFile = (slug) => "revista/" + slug + "/index.html";

// ── 1. Capas ─────────────────────────────────────────────────────
for (const [slug, [file, alt]] of Object.entries(NEW_HEROES)) {
  const f = articleFile(slug);
  if (!exists(f)) throw new Error("Artigo inexistente: " + slug);
  if (!exists("imagens/revista/" + file)) throw new Error("Foto em falta: " + file);
  let html = read(f);
  const before = html;
  const rel = "imagens/revista/" + file;
  const newImg = '<img src="../../' + rel + '" alt="' + esc(alt) + '" loading="eager" fetchpriority="high" />';
  html = html.replace(/(<figure class="article-hero-media">)([\s\S]*?)(<\/figure>)/, (m, a, inner, b) => a + newImg + b);
  html = html.replace(/(<meta property="og:image" content=")[^"]*(")/, "$1" + shareImage(slug, SITE + rel) + "$2");
  html = html.replace(/(<meta name="twitter:image" content=")[^"]*(")/, "$1" + shareImage(slug, SITE + rel) + "$2");
  html = html.replace(/(<script type="application\/ld\+json"[^>]*>)(\{[^<]*?"BlogPosting"[^<]*?)(<\/script>)/, (m, o, j, c) => {
    const d = JSON.parse(j); d.image = SITE + rel; return o + JSON.stringify(d) + c;
  });
  if (html !== before) { write(f, html); stats.heroes += 1; }
}

// og:image, twitter:image e JSON-LD de TODOS os artigos = a capa (alguns tinham pack shots da
// Amazon, que aparecem cortados quando o link é partilhado)
for (const d of fs.readdirSync(path.join(ROOT, "revista"))) {
  const f = articleFile(d);
  if (!exists(f)) continue;
  let html = read(f);
  if (!/data-page="article"/.test(html)) continue;
  const m = html.match(/<figure class="article-hero-media">[\s\S]*?<img src="\.\.\/\.\.\/([^"]+)"/);
  if (!m) continue;
  const url = SITE + m[1];
  const before = html;
  html = html.replace(/(<meta property="og:image" content=")[^"]*(")/, "$1" + shareImage(d, url) + "$2")
    .replace(/(<meta name="twitter:image" content=")[^"]*(")/, "$1" + shareImage(d, url) + "$2")
    .replace(/(<script type="application\/ld\+json"[^>]*>)(\{[^<]*?"BlogPosting"[^<]*?)(<\/script>)/, (x, o, j, c) => {
      const data = JSON.parse(j); data.image = url; return o + JSON.stringify(data) + c;
    });
  if (html !== before) { write(f, html); stats.shareImages = (stats.shareImages || 0) + 1; }
}

// Dados dos artigos gerados por build-revista-articles.js
for (const df of fs.readdirSync(path.join(ROOT, "scripts/data")).filter((n) => /^artigos-.*\.js$/.test(n))) {
  const rel = "scripts/data/" + df;
  let s = read(rel);
  const before = s;
  for (const [slug, [file, alt]] of Object.entries(NEW_HEROES)) {
    const i = s.indexOf('slug: "' + slug + '"');
    if (i === -1) continue;
    const next = s.indexOf("\n    slug: ", i + 10);
    const end = next === -1 ? s.length : next;
    let seg = s.slice(i, end);
    seg = seg.replace(/image: "[^"]*"/, 'image: "imagens/revista/' + file + '"').replace(/imageAlt: "[^"]*"/, "imageAlt: " + JSON.stringify(alt));
    s = s.slice(0, i) + seg + s.slice(end);
  }
  if (s !== before) { write(rel, s); stats.data += 1; }
}

// ── 2. Cartões ───────────────────────────────────────────────────
function heroOf(slug) {
  const f = articleFile(slug);
  if (!exists(f)) return null;
  const m = read(f).match(/<figure class="article-hero-media">[\s\S]*?<img src="\.\.\/\.\.\/([^"]+)" alt="([^"]*)"/);
  return m ? { src: m[1], alt: m[2] } : null;
}
const heroCache = new Map();
const hero = (slug) => { if (!heroCache.has(slug)) heroCache.set(slug, heroOf(slug)); return heroCache.get(slug); };

const pages = ["revista/index.html", ...fs.readdirSync(path.join(ROOT, "revista")).map((d) => "revista/" + d + "/index.html").filter(exists)];
for (const f of pages) {
  const root = f === "revista/index.html" ? "../" : "../../";
  let html = read(f);
  const before = html;
  html = html.replace(/<article class="(rev-article-card|article-card)([^"]*)">[\s\S]*?<\/article>/g, (card, kind) => {
    const link = card.match(/href="(?:\.\.\/)+revista\/([a-z0-9-]+)\/"/);
    if (!link) return card;
    const h = hero(link[1]);
    if (!h) return card;
    const img = '<img src="' + root + h.src + '" alt="' + h.alt + '" loading="lazy" />';
    let out = card.replace(/(?:<picture[^>]*>\s*<source[^>]*>\s*)?<img\b[^>]*>(?:\s*<\/picture>)?/, img);
    out = out.replace(/class="rev-article-thumb(?: rev-article-thumb--(?:photo|product))?"/, 'class="rev-article-thumb rev-article-thumb--photo"')
      .replace(/class="article-thumb(?: article-thumb--(?:photo|product))?"/, 'class="article-thumb article-thumb--photo"');
    if (out !== card) stats.cards += 1;
    return out;
  });
  if (html !== before) { write(f, html); stats.files += 1; }
}
console.log(JSON.stringify(stats));
