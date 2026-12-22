// Genera las versiones web de las fotos en public/img y anota sus medidas en data/fotos.json.
// Uso: npm run imagenes
import { mkdirSync, readdirSync, writeFileSync } from "node:fs";
import sharp from "sharp";

const ORIGEN = "public/images/";
const SALIDA = "public/img/";
const ANCHOS = [480, 960, 1600];
const fundacion = readdirSync(ORIGEN).find((f) => f.startsWith("Fundaci"));
const fuentes = {
  aerea: "Banner3.jpg", torre: "Banner-2.png", jardin: "Banner1.jpg", cancha: "Banner4.jpg",
  estudiantes: "psicologia.webp", muro: "img-inicio-1.webp", banca: "img-inicio-2.png", equipo: "students.jpg",
  biblioteca: "ingenieriasistemas.jpg", lectura: "juridica.webp", computo: "Banner2.webp",
  "logo-color": "UsoLOGO.png", "logo-blanco": "LogoWhite.png",
  mineducyt: "Minesteriodeeducacion.jpg", udes: "UDES.png", fsa: "Fsda.png", gs1: "GS1.png", fmrd: fundacion,
  "video-futbol": "vida/futbol.png", "video-baloncesto": "vida/baloncesto.png", "video-taekwondo": "vida/taekwondo.png", "video-ajedrez": "vida/ajedrez.png",
};
const logos = new Set(["logo-color", "logo-blanco", "mineducyt", "udes", "fsa", "gs1", "fmrd"]);

mkdirSync(SALIDA, { recursive: true });
const fotos = {};
for (const [nombre, archivo] of Object.entries(fuentes)) {
  const img = sharp(ORIGEN + archivo);
  const { width, height } = await img.metadata();
  const maximo = logos.has(nombre) ? 480 : 1600;
  const anchos = [...new Set(ANCHOS.filter((a) => a <= maximo).map((a) => Math.min(a, width)))];
  for (const w of anchos) await img.clone().resize({ width: w }).webp({ quality: logos.has(nombre) ? 90 : 76 }).toFile(`${SALIDA}${nombre}-${w}.webp`);
  const mayor = anchos.at(-1);
  fotos[nombre] = { anchos, w: mayor, h: Math.round((height * mayor) / width) };
}
writeFileSync("data/fotos.json", JSON.stringify(fotos, null, 1) + "\n");
console.log(`${Object.keys(fotos).length} fotos listas`);
