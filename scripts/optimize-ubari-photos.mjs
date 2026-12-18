import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const sourceDir = path.join(root, "Ubari fotos");
const outDir = path.join(root, "public/images/ubari");
const defaultMaxBytes = 120 * 1024;

/** Nome original (NFC) → arquivo em public/images/ubari/ */
const jobs = [
  ["UBARI (52).JPG", "hero-fachada.jpg", { edge: 2000, maxBytes: 260 * 1024 }],
  ["IMG_20250324_171423223_HDR_AE.jpg", "hero-recepcao.jpg", { edge: 2000, maxBytes: 260 * 1024 }],
  ["UBARI (43).JPG", "home-saude-fachada.jpg"],
  ["UBARI (14).JPG", "home-banner-sacada.jpg", { edge: 2000, maxBytes: 260 * 1024 }],
  ["UBARI (35).JPG", "home-historia-recepcao.jpg"],
  ["UBARI (54).JPG", "home-equipe.jpg"],
  ["UBARI (16).JPG", "servico-psicologia.jpg"],
  ["IMG_8231.JPG", "servico-nutricao.jpg"],
  ["UBARI (269).JPG", "servico-psicopedagogia.jpg"],
  ["_MG_7924.JPG", "servico-avaliacao.jpg"],
  ["IMG_20260828_145513513_HDR.jpg", "galeria-fachada.jpg"],
  ["UBARI (29).JPG", "galeria-recepcao.jpg"],
  ["IMG_20231206_183407057_HDR_AE.jpg", "galeria-sacada-jardim.jpg"],
  ["IMG_20260701_080421130_HDR.jpg", "galeria-casarao-placa.jpg"],
  ["IMG_20260903_172211776.jpg", "galeria-ambiente-interno.jpg"],
  ["UBARI (41).JPG", "galeria-area-externa.jpg"],
  ["UBARI (10).JPG", "psicologia-hero.jpg", { edge: 2000, maxBytes: 260 * 1024 }],
  ["ESPAÇO UBARI (101).JPG", "psicologia-consultorio.jpg"],
  ["IMG_8377.JPG", "psicopedagogia-caixa-de-areia.jpg"],
  ["IMG_8171.JPG", "psicopedagogia-lapis.jpg"],
  ["_MG_7924.JPG", "avaliacao-livros.jpg", { edge: 2000, maxBytes: 260 * 1024 }],
  ["ESPAÇO UBARI (198).JPG", "a-ubari-fundadora.jpg"],
  ["IMG_20231206_183407057_HDR_AE.jpg", "nutricao-sacada.jpg", { edge: 2000, maxBytes: 260 * 1024 }],
  ["UBARI (917).JPG", "infantil-caixa-de-areia.jpg"],
  ["UBARI (351).JPG", "online-atendimento.jpg"],
];

async function indexSources() {
  const names = await fs.readdir(sourceDir);
  const byNfc = new Map();
  for (const name of names) {
    byNfc.set(name.normalize("NFC"), name);
  }
  return byNfc;
}

async function compress(input, opts = {}) {
  const maxBytes = opts.maxBytes ?? defaultMaxBytes;
  let edge = opts.edge ?? 1400;
  let quality = 58;

  for (;;) {
    const buffer = await sharp(input)
      .rotate()
      .resize({
        width: edge,
        height: edge,
        fit: "inside",
        withoutEnlargement: true,
      })
      .jpeg({ quality, mozjpeg: true, chromaSubsampling: "4:2:0" })
      .toBuffer();

    if (buffer.length <= maxBytes || (quality <= 45 && edge <= 960)) {
      return buffer;
    }

    if (quality > 48) {
      quality -= 4;
    } else {
      edge -= 160;
      quality = 52;
    }
  }
}

const sources = await indexSources();
await fs.mkdir(outDir, { recursive: true });

for (const [original, target, opts] of jobs) {
  const found = sources.get(original.normalize("NFC"));
  if (!found) {
    throw new Error(`Arquivo não encontrado: ${original}`);
  }

  const buffer = await compress(path.join(sourceDir, found), opts);
  const destination = path.join(outDir, target);
  await fs.writeFile(destination, buffer);
  const meta = await sharp(buffer).metadata();
  const kb = (buffer.length / 1024).toFixed(0);
  console.log(`${target}  ${meta.width}x${meta.height}  ${kb} KB`);
}
