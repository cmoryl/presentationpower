// Builds the Bowl Spanish wording dictionary (src/lib/sjb-es.json) from harvested page wording.
// Usage: bun scripts/sjb-translate-es.ts <harvest.json ...> --out <es.json>
// Inputs are JSON arrays of English strings (collected from the rendered Bowl pages and menus).
// Existing entries in --out are kept, so re-runs only translate new wording.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { streamResponse } from "@lovable.dev/ai-gateway";

const args = process.argv.slice(2);
const outIndex = args.indexOf("--out");
const out = outIndex >= 0 ? args[outIndex + 1] ?? "" : "";
const inputs = args.filter((arg, index) => index !== outIndex && index !== outIndex + 1);
if (!out || inputs.length === 0) throw new Error("Usage: bun scripts/sjb-translate-es.ts <harvest.json ...> --out <es.json>");

const keep = (s: string) => s.length >= 2 && s.length <= 700 && (s.match(/[A-Za-z]/g)?.length ?? 0) >= 3
  && !(/https?:\/\/|www\.|\.(png|jpe?g|webp|pdf|svg|zip|ai|psd|mp4|pptx|csv|json)\b/i.test(s) && s.split(" ").length < 4)
  && !(/^[\w\-./]+$/.test(s) && /[-_/]/.test(s));
const source = new Set<string>();
for (const file of inputs) for (const s of JSON.parse(readFileSync(file, "utf8")) as string[]) if (keep(s)) source.add(s);
const done: Record<string, string> = existsSync(out) ? JSON.parse(readFileSync(out, "utf8")) : {};
const todo = [...source].sort().filter(s => !(s in done));
console.log(`${source.size} strings, ${todo.length} to translate`);

const INSTRUCTIONS = `You translate website interface text for the San Juan Bowl (a college football bowl game in San Juan, Puerto Rico) from English into natural Puerto Rican / Latin American Spanish, for a design-asset site used by marketing teams, designers and print vendors.
Return JSON: one item per input, with the same number "i" and the Spanish text "es".
- Never translate or alter proper names and product terms: San Juan Bowl, TransPerfect, Tailgate, Merch Mercado, Creator Zone, South Alabama, Fresno State, Jaguars, Bulldogs, El Gran Combo, Myke Towers, Sonesta, Canva, Illustrator, Photoshop, PowerPoint, Pac-12, Sun Belt, CBS, ticketera, Dropbox, ENTRADA, VIP, Portón, file names, hex codes, sizes, units (in, ft, px), URLs. "Hiram Bithorn Stadium" becomes "Estadio Hiram Bithorn".
- Keep punctuation, the middle dot " · ", numbers, symbols and roughly the same length; interface labels must stay short. ALL CAPS stays ALL CAPS; otherwise use Spanish sentence case.
- Preferred terms: tickets = boletos; billboard = valla publicitaria; step and repeat = step and repeat; feather flag = bandera pluma; signage = señalización; download = descargar; live file = archivo vivo; brand kit = kit de marca; game day = día del juego; halftime = medio tiempo; pre-game = previo al juego; stage = tarima; print = impresión; artwork = arte; socials = redes sociales; sponsor = auspiciador; merch = mercancía; proof = prueba; approved = aprobado; in progress = en progreso; retired = retirado; current = vigente; coming soon = próximamente; kickoff = patada inicial.
- If a string is only a name, code or something that must not change, return it unchanged.
- Dates: translate month and weekday names (Dec 16, 2026 -> 16 dic 2026; December 16, 2026 -> 16 de diciembre de 2026).`;

async function translate(batch: string[]): Promise<Record<string, string>> {
  const stream = await streamResponse({
    model: "openai/gpt-6.1-sol",
    instructions: INSTRUCTIONS,
    input: JSON.stringify(batch.map((en, i) => ({ i, en }))),
    text: { format: { type: "json_schema", name: "translations", strict: true, schema: {
      type: "object", additionalProperties: false, required: ["items"],
      properties: { items: { type: "array", items: { type: "object", additionalProperties: false, required: ["i", "es"], properties: { i: { type: "integer" }, es: { type: "string" } } } } },
    } } },
  });
  let text = "";
  for await (const event of stream) if (event.type === "response.output_text.delta") text += event.delta;
  const parsed = JSON.parse(text) as { items: { i: number; es: string }[] };
  const result: Record<string, string> = {};
  for (const { i, es } of parsed.items) { const en = batch[i]; if (en && es.trim()) result[en] = es.trim(); }
  return result;
}

const SIZE = 40, LANES = 5;
const batches: string[][] = [];
for (let i = 0; i < todo.length; i += SIZE) batches.push(todo.slice(i, i + SIZE));
let next = 0, failed = 0;
await Promise.all(Array.from({ length: LANES }, async () => {
  while (next < batches.length) {
    const index = next++; const batch = batches[index];
    if (!batch) continue;
    try { Object.assign(done, await translate(batch)); }
    catch (error) { failed++; console.log(`batch ${index} failed: ${String(error).slice(0, 200)}`); }
    if (index % 5 === 0) { writeFileSync(out, JSON.stringify(done)); console.log(`${index + 1}/${batches.length} · ${Object.keys(done).length} entries`); }
  }
}));
// Reviewed wording that always wins over the machine translation.
const OVERRIDES: Record<string, string> = {
  "Latest expanded Canva master: six bilingual price-list variants and 29 item tags. Saved artwork is shown unchanged. JPG exports are RGB previews, not certified print masters.": "Último archivo ampliado de Canva: seis variantes bilingües de listas de precios y 29 etiquetas de artículos. El arte guardado se muestra sin cambios. Los JPG son vistas previas RGB, no archivos certificados para impresión.",
  "US Letter · 8.5 × 11 in, six saved list variants; page 1 includes the souvenir coin": "US Letter · 8.5 × 11 in, seis variantes guardadas de listas; la página 1 incluye la moneda de recuerdo",
  "1920 × 1080 px each; 29 tags, including the souvenir coin on page 2": "1920 × 1080 px cada una; 29 etiquetas, incluida la moneda de recuerdo en la página 2",
  "Canva pages 2–30 · 29 tags · 1920 × 1080 px each · Contact sheet of every tag; Souvenir Coin is page 2": "Canva páginas 2–30 · 29 etiquetas · 1920 × 1080 px cada una · Hoja de contacto de todas las etiquetas; la moneda de recuerdo está en la página 2",
  "Expanded live master selected December 14: Souvenir Coin $5, Tote Bag $5 and Visor $16, matching page 1 and the individual tags.": "Archivo vivo ampliado seleccionado el 14 de diciembre: moneda de recuerdo $5, bolsa de tela $5 y visera $16, según la página 1 y las etiquetas individuales.",
  "Adult T-shirt remains $25; Beach Mesh Bag remains $18. The expanded master has one Visor tag and one Beach Mesh Bag tag, not the two additional tags from the earlier file.": "La camiseta de adulto sigue a $25; el bolso de playa de malla sigue a $18. El archivo ampliado tiene una etiqueta de visera y una de bolso de playa de malla, no las dos etiquetas adicionales del archivo anterior.",
  "The old table-style price lists remain retired. Saved list variants on pages 31–35 contain conflicting prices or earlier item coverage; reconcile them in Canva before print release.": "Las antiguas listas de precios en formato de tabla siguen retiradas. Las variantes guardadas en las páginas 31–35 contienen precios distintos o una selección anterior de artículos; deben unificarse en Canva antes de autorizar la impresión.",
  "Reconcile the saved list variants on Canva pages 31–35 with page 1 and the individual tags before print release; artwork is retained unchanged.": "Unificar las variantes de listas guardadas en las páginas 31–35 de Canva con la página 1 y las etiquetas individuales antes de autorizar la impresión; el arte se conserva sin cambios.",
  "Expanded live Canva master: six price-list variants and 29 item tags, including the souvenir coin. Current pictures and prices updated; list-variant discrepancies remain flagged before print.": "Archivo vivo ampliado de Canva: seis variantes de listas de precios y 29 etiquetas, incluida la moneda de recuerdo. Imágenes y precios actualizados; las diferencias entre listas siguen señaladas antes de imprimir.",
  "Souvenir Coin": "Moneda de recuerdo",
  "Open items": "Asuntos pendientes", "Lightweight barriers": "Barreras livianas", "Brand & assets": "Marca y recursos",
  "Production & share": "Producción y compartir", "Share": "Compartir", "Current": "Vigente", "Test": "Prueba", "Top": "Arriba", "Menu": "Menú",
  "Search": "Buscar", "Sections": "Secciones", "Jump to section": "Ir a la sección", "Nothing matches “": "Nada coincide con “",
  "Previous Bowl pages": "Páginas anteriores del Bowl", "Next Bowl pages": "Páginas siguientes del Bowl",
  "Previous Bowl sections": "Secciones anteriores del Bowl", "Next Bowl sections": "Secciones siguientes del Bowl",
  "Design assets": "Recursos de diseño", "Live Canva designs & examples": "Diseños y ejemplos en vivo de Canva",
  "Source photograph ·": "Fotografía original ·", "Supplied original": "Original suministrado", "Download image": "Descargar imagen",
  "All area": "Todas las áreas", "All status": "Todos los estados", "All kind": "Todos los tipos", "All language": "Todos los idiomas",
  "Team tri-fold · Rosters & stats": "Tríptico de equipos · Listas de jugadores y estadísticas",
  "Team tri-fold · Rosters & stats released": "Tríptico de equipos · Listas de jugadores y estadísticas publicadas",
  "Download Team tri-fold · Rosters & stats": "Descargar tríptico de equipos · Listas de jugadores y estadísticas",
  "Select Team tri-fold · Rosters & stats": "Seleccionar tríptico de equipos · Listas de jugadores y estadísticas",
  "Open the Fresno State · Team tri-fold · Rosters & stats plan full screen": "Abrir el plano de Fresno State · Tríptico del equipo · Listas de jugadores y estadísticas en pantalla completa",
  "Open the South Alabama · Team tri-fold · Rosters & stats plan full screen": "Abrir el plano de South Alabama · Tríptico del equipo · Listas de jugadores y estadísticas en pantalla completa",
  "Zoom into the Fresno State · Team tri-fold · Rosters & stats plan": "Acercar el plano de Fresno State · Tríptico del equipo · Listas de jugadores y estadísticas",
  "Zoom into the South Alabama · Team tri-fold · Rosters & stats plan": "Acercar el plano de South Alabama · Tríptico del equipo · Listas de jugadores y estadísticas",
  "Zoom out of the Fresno State · Team tri-fold · Rosters & stats plan": "Alejar el plano de Fresno State · Tríptico del equipo · Listas de jugadores y estadísticas",
  "Zoom out of the South Alabama · Team tri-fold · Rosters & stats plan": "Alejar el plano de South Alabama · Tríptico del equipo · Listas de jugadores y estadísticas",
  "Fresno State team tri-fold with the 2026 roster and stats": "Tríptico del equipo de Fresno State con la lista de jugadores y las estadísticas de 2026",
  "South Alabama team tri-fold with the 2026 roster and stats": "Tríptico del equipo de South Alabama con la lista de jugadores y las estadísticas de 2026",
  "15-sec B-roll: Old San Juan, beach, Hiram Bithorn at night. 'One night. One game. Under the lights.' End card: tickets.": "B-roll de 15 segundos: Viejo San Juan, playa, Hiram Bithorn de noche. 'Una noche. Un juego. Bajo las luces.' Pantalla final: boletos.",
  "3/4 inch wide, five colourways, repeating SAN JUAN BOWL / TRANSPERFECT (Staff colourway repeats SAN JUAN BOWL / TRANSPERFECT / STAFF).": "3/4 de pulgada de ancho, cinco variantes de color, con SAN JUAN BOWL / TRANSPERFECT repetido (la variante del personal repite SAN JUAN BOWL / TRANSPERFECT / STAFF).",
  "AI-generated illustration, not satellite imagery. Roads, buildings, orientation and the radius ring are illustrative and not to scale; not for directions or site planning.": "Ilustración generada con IA, no imagen satelital. Las carreteras, los edificios, la orientación y el círculo que indica el radio son ilustrativos y no están a escala; no usar para indicaciones ni planificación del lugar.",
  "Banner, sun and highlights": "Banner, sol y brillos",
  "Calendar campaigns · parked for 2027": "Campañas de calendario · aplazadas para 2027",
  "Canva pages 5–34 · 30 tags · 1920 × 1080 px each · Contact sheet of every tag; Visor and Mesh Bag are pages 33–34": "Canva páginas 5–34 · 30 etiquetas · 1920 × 1080 px cada una · Hoja de contacto de todas las etiquetas; Visera y Bolsa de malla están en las páginas 33–34",
  "Center logo camera": "Centrar cámara en el logo",
  "Design for brevity overall": "Priorizar la brevedad en todo el diseño",
  "Download Date strip banners El Gran Combo pre-game": "Descargar banners con franja de fecha de El Gran Combo previo al juego",
  "Download Date strip banners Game": "Descargar banners con franja de fecha del juego",
  "Download Light blue backdrop complete ZIP": "Descargar ZIP completo del fondo azul claro",
  "Download Light blue backdrop print PDF": "Descargar PDF para impresión del fondo azul claro",
  "Download San Juan Bound! PNG": "Descargar ¡Rumbo a San Juan! PNG",
  "Download San Juan Bound! · Centre logo PNG": "Descargar ¡Rumbo a San Juan! · Logo central PNG",
  "Download San Juan Bound! · Centre logo": "Descargar ¡Rumbo a San Juan! · Logo central",
  "Download San Juan Bound!": "Descargar ¡Rumbo a San Juan!",
  "Final countdown + media day quotes.": "Cuenta regresiva final + declaraciones del día de prensa.",
  "Game-day graphics, tickets, scoreboard and social. Team A · badge · Team B with the venue line.": "Gráficos del día del juego, boletos, marcador y redes sociales. Equipo A · emblema · Equipo B con la línea de información de la sede.",
  "Gold player roadside example": "Ejemplo en carretera del jugador dorado",
  "Gold player · footer date roadside example": "Jugador dorado · ejemplo en carretera con fecha al pie",
  "Hero-1920x600 · 40 Frame": "Hero-1920x600 · 40 Frame",
  "Language / Idioma": "Language / Idioma",
  "Latest poster from the live Canva design, in English and Spanish.": "Afiche más reciente del archivo vivo de Canva, en inglés y español.",
  "Latest uploads language": "Idioma de las últimas incorporaciones",
  "Latest uploads": "Últimas incorporaciones",
  "Live Canva templates for both teams in feed, square and Story sizes.": "Plantillas editables de Canva para ambos equipos en tamaños de feed, cuadrado e historia.",
  "Logo elements (waves, sun, yellow ribbon with star ends, palms, fort, birds) may be extended and interpreted in the logo's own illustration style: flat fills, thick navy outlines, two-tone shading, hard white highlights.": "Los elementos del logo (olas, sol, cinta amarilla con extremos en forma de estrella, palmas, fortaleza, aves) se pueden ampliar e interpretar en el estilo de ilustración del logo: rellenos planos, contornos gruesos azul marino, sombreado de dos tonos, brillos blancos definidos.",
  "New posters, print & event files": "Nuevos afiches y archivos de impresión y del evento",
  "Only kickoff is announced. Other times will be added once the organisers confirm them.": "Solo se ha anunciado la hora de la patada inicial. Los demás horarios se añadirán cuando los organizadores los confirmen.",
  "Reflection stripes": "Franjas de reflejo",
  "Review 1 day to go, 2026-12-15": "Revisar: falta 1 día, 2026-12-15",
  "Review San Juan top things to do, undated": "Revisar las principales actividades en San Juan, sin fecha",
  "Rule at x from the badge; OFFICIAL PARTNER label and partner logo start at 2x. The partner logo fits inside its 1100 × 480 slot and never exceeds the badge height.": "Línea a x del emblema; la etiqueta OFFICIAL PARTNER y el logo del auspiciador comienzan a 2x. El logo del auspiciador cabe en su espacio de 1100 × 480 y nunca supera la altura del emblema.",
  "Search designer files": "Buscar archivos del diseñador",
  "Select Buses 1 & 2 · IDs 181, 1070 files": "Seleccionar Buses 1 y 2 · ID 181 · 1070 archivos",
  "Sky-blue fronds, gold and original white trunk highlights of the left palm. The shared navy silhouette stays in the badge base.": "Hojas celestes y reflejos dorados y blancos originales del tronco de la palma izquierda. La silueta compartida en azul marino permanece en la base del emblema.",
  "Sky-blue fronds, gold and original white trunk highlights of the right palm. The shared navy silhouette stays in the badge base.": "Hojas celestes y reflejos dorados y blancos originales del tronco de la palma derecha. La silueta compartida en azul marino permanece en la base del emblema.",
  "Social & digital": "Redes sociales y medios digitales",
  "Stage, entrances, barriers, signs, artist materials and designer live files.": "Tarima, entradas, barreras, señalización, materiales de artistas y archivos vivos de los diseñadores.",
  "Stitching needs about 1 mm per detail; at 60 mm the keyline is 0.39 mm. One-colour embroidery can go to 60 mm with a digitiser stitch-out (see Single colour).": "El bordado necesita aproximadamente 1 mm por detalle; a 60 mm el contorno mide 0.39 mm. El bordado a un color puede reducirse a 60 mm con una prueba de bordado del digitalizador (ver Un solo color).",
  "Tag-style “giveaway card” look: cream burst paper, cyan halftone, navy frame with yellow pinstripe, Heading Now 31–38 Bold slanted, dimensional yellow prices. Every item is bilingual (English + Spanish). All layers at 3× print resolution.": "Estilo de etiqueta tipo “tarjeta promocional”: papel crema con efecto de estallido, semitono cian, marco azul marino con línea fina amarilla, Heading Now 31–38 Bold inclinado, precios amarillos con volumen. Cada pieza es bilingüe (inglés + español). Todas las capas a 3× la resolución de impresión.",
  "The guide calls for its supplied brander set on every South Alabama social graphic: Sun Belt, tri-color Jag Head, Adidas, and “Loyal, Strong & Faithful / South Alabama Jaguars / Mobile, Ala.” Use the supplied blue, red or white variation. Bowl adaptations still need approved logo assets and Bowl designer sign-off.": "La guía exige incluir el conjunto de marca suministrado en cada arte de South Alabama para redes sociales: Sun Belt, Jag Head tricolor, Adidas y “Loyal, Strong & Faithful / South Alabama Jaguars / Mobile, Ala.” Usa la variante azul, roja o blanca suministrada. Las adaptaciones para el Bowl aún requieren archivos de logotipos aprobados y el visto bueno del diseñador del Bowl.",
  "The previous generated-map reconstruction does not meet location accuracy requirements and is withdrawn from the main view. Official historic documentation provides a better reference, but does not establish the current surveyed venue or the approved football conversion.": "La reconstrucción anterior del mapa generado no cumple con los requisitos de precisión de ubicación y se ha retirado de la vista principal. La documentación histórica oficial ofrece una mejor referencia, pero no establece el recinto actual según el levantamiento topográfico ni la conversión aprobada para fútbol americano.",
  "Twelve supplied Football / Fun test comps with AI and SVG source packs.": "Doce composiciones de prueba suministradas de fútbol americano / diversión con paquetes de archivos fuente AI y SVG.",
  "Use the December 8 full Jaguars lockup as the primary mark; the Jaguar-only files are alternates.": "Usa la composición completa de Jaguars del 8 de diciembre como marca principal; los archivos que muestran solo el jaguar son alternativas.",
  "White frame · Landscape · 16:9 overlay preview": "Vista previa de superposición de marco blanco · Horizontal · 16:9",
  "White frame · Link · 1.91:1 overlay preview": "Vista previa de superposición de marco blanco · Enlace · 1.91:1",
  "White frame · Portrait · 4:5 overlay preview": "Vista previa de superposición de marco blanco · Vertical · 4:5",
  "White frame · Square overlay preview": "Vista previa de superposición de marco blanco · Cuadrado",
  "White frame · Story · 9:16 overlay preview": "Vista previa de superposición de marco blanco · Historia · 9:16",
  "White frame · Tall · 3:4 overlay preview": "Vista previa de superposición de marco blanco · Vertical · 3:4",
  "Light action": "Acción sobre fondo claro",
  "Light (light action)": "Claro (acción sobre fondo claro)",
  "Go to Digital billboards · light action": "Ir a Vallas publicitarias digitales · acción sobre fondo claro",
  "Light action roadside example": "Ejemplo en carretera de acción sobre fondo claro",
  "Light action · English · 1728 × 512": "Acción sobre fondo claro · Inglés · 1728 × 512",
  "Light action · URL ribbon roadside example": "Ejemplo en carretera de acción sobre fondo claro · cinta con URL",
  "Light action · URL ribbon · Español · 840 × 400": "Acción sobre fondo claro · Cinta con URL · Español · 840 × 400",
  "Light action · URL ribbon": "Acción sobre fondo claro · Cinta con URL",
  "Light action · headline URL roadside example": "Ejemplo en carretera de acción sobre fondo claro · URL en el titular",
  "Light action · headline URL · Español · 840 × 400": "Acción sobre fondo claro · URL en el titular · Español · 840 × 400",
  "Light action · headline URL": "Acción sobre fondo claro · URL en el titular",
  "Preview Light action · English · 1728 × 512": "Vista previa de acción sobre fondo claro · Inglés · 1728 × 512",
  "Preview Light action · URL ribbon · Español · 840 × 400": "Vista previa de acción sobre fondo claro · Cinta con URL · Español · 840 × 400",
  "Preview Light action · headline URL · Español · 840 × 400": "Vista previa de acción sobre fondo claro · URL en el titular · Español · 840 × 400",
  "Select Light action · English · 1728 × 512": "Seleccionar acción sobre fondo claro · Inglés · 1728 × 512",
  "Select Light action · URL ribbon · Español · 840 × 400": "Seleccionar acción sobre fondo claro · Cinta con URL · Español · 840 × 400",
  "Select Light action · headline URL · Español · 840 × 400": "Seleccionar acción sobre fondo claro · URL en el titular · Español · 840 × 400",
  "View Light action · headline URL 840 es mockup larger": "Ver maqueta ampliada de acción sobre fondo claro · URL en el titular 840 es",
  "Filing": "Clasificación", "Filed assets": "Recursos clasificados", "Unfiled": "Sin clasificar", "Unfiled · Internal review": "Sin clasificar · Revisión interna",
  "Loading private badge examples…": "Cargando ejemplos privados de credenciales…",
  "Working final badge": "Versión final de trabajo de la credencial", "The badge in use is the": "La credencial en uso es la",
  "Source & usage notes": "Notas de origen y uso", "Team logos · Current & alternates": "Logos de equipos · Vigentes y alternativos",
  "Flags, lettering & signage": "Banderas, rotulación y señalización",
  "Saved screen-loop animations": "Animaciones guardadas en bucle para pantallas",
  "DEMO REFERENCES · NOT INSTALLATION PHOTOS OR APPROVED MASTERS": "REFERENCIAS DE DEMOSTRACIÓN · NO SON FOTOS DE INSTALACIÓN NI ARCHIVOS MAESTROS APROBADOS",
  "In-production socials": "Redes sociales en producción",
  "Preview to follow": "Vista previa por añadir",
  "Post-game marketing will be added here as information and artwork are produced.": "El mercadeo posterior al juego se añadirá aquí a medida que se produzcan la información y el arte.",
  "No post-game results or artwork are published yet. These planned content slots will be updated with confirmed information and approved English and Spanish files after the game.": "Aún no se publican resultados ni arte posterior al juego. Estos espacios de contenido planificados se actualizarán con información confirmada y archivos aprobados en inglés y español después del juego.",
  "Final score & result": "Marcador final y resultado",
  "Confirmed score, outcome and approved post-game artwork.": "Marcador confirmado, resultado y arte posterior al juego aprobado.",
  "Champions": "Campeones",
  "Winning-team creative, with the approved result and team artwork.": "Arte del equipo ganador, con el resultado aprobado y el arte del equipo.",
  "MVP & standout players": "MVP y jugadores destacados",
  "Confirmed player recognition, names and verified statistics.": "Reconocimiento confirmado de jugadores, nombres y estadísticas verificadas.",
  "Recap & thank-you": "Resumen y agradecimiento",
  "Game highlights, event recap and closing thank-you creative.": "Momentos destacados del juego, resumen del evento y arte final de agradecimiento.",
  "Champions comps": "Bocetos de campeones",
  "12 comps shown below": "12 bocetos más abajo",
  "Comps for both possible outcomes in Feed 4:5, Square 1:1 and Story 9:16, in English and Spanish. Scores read XX until the result is confirmed. Comps only — not a result and not for release.": "Bocetos para los dos resultados posibles en tamaños feed 4:5, cuadrado 1:1 e historia 9:16, en inglés y español. Los marcadores indican XX hasta que se confirme el resultado. Solo son bocetos; no son un resultado ni están listos para publicarse.",
  "South Alabama champions": "South Alabama campeones",
  "Fresno State champions": "Fresno State campeones",
  "Champions comps · live Canva file": "Bocetos de campeones · archivo en vivo de Canva",
  "Champions comps: 12 pages from the live Canva master — Feed 4:5 (1080 × 1350), Square 1:1 (1080 × 1080) and Story 9:16 (1080 × 1920) for each team in English and Spanish; scores read XX; not for release.": "Bocetos de campeones: 12 páginas del archivo maestro en vivo de Canva — feed 4:5 (1080 × 1350), cuadrado 1:1 (1080 × 1080) e historia 9:16 (1080 × 1920) para cada equipo en inglés y español; los marcadores indican XX; no están listos para publicarse.",
  "December 14: added the 12 Champions comps from the live Canva master for both possible outcomes; pictures are unchanged Canva exports with export metadata removed, and no result is implied.": "14 de diciembre: se añadieron los 12 bocetos de campeones del archivo maestro en vivo de Canva para los dos resultados posibles; las imágenes son exportaciones de Canva sin cambios y sin metadatos de exportación, y no implican ningún resultado.",
  "Champions comps: replace XX with the confirmed score, keep only the winning team's set, and confirm player photo and team logo use before release.": "Bocetos de campeones: reemplazar XX con el marcador confirmado, conservar solo el juego del equipo ganador y confirmar el uso de la foto del jugador y del logo del equipo antes de publicar.",
  "Champions comps: the footer tab reads “SJB 2026”; public-facing artwork must not use SJB, so revise it in the live Canva file before release.": "Bocetos de campeones: la pestaña inferior dice “SJB 2026”; el arte público no debe usar SJB, por lo que debe corregirse en el archivo en vivo de Canva antes de publicar.",
  "MVP comps": "Bocetos de MVP",
  "South Alabama MVP": "MVP de South Alabama",
  "Fresno State MVP": "MVP de Fresno State",
  "Game MVP comps for a player from either team in Feed 4:5, Square 1:1 and Story 9:16, in English and Spanish. Player name, number, position, score and statistics are placeholders until the MVP is confirmed. Comps only — not a selection and not for release.": "Bocetos del MVP del juego para un jugador de cualquiera de los dos equipos en tamaños feed 4:5, cuadrado 1:1 e historia 9:16, en inglés y español. El nombre, número, posición, marcador y estadísticas del jugador son provisionales hasta que se confirme el MVP. Solo son bocetos; no son una selección y no deben publicarse.",
  "MVP comps · live Canva file": "Bocetos de MVP · archivo en vivo de Canva",
  "MVP comps: 12 pages from the live Canva file — Feed 4:5 (1080 × 1350), Square 1:1 (1080 × 1080) and Story 9:16 (1080 × 1920) for each team in English and Spanish; player name, number, position, score and statistics are placeholders; not for release.": "Bocetos de MVP: 12 páginas del archivo en vivo de Canva — feed 4:5 (1080 × 1350), cuadrado 1:1 (1080 × 1080) e historia 9:16 (1080 × 1920) para cada equipo en inglés y español; el nombre, número, posición, marcador y estadísticas del jugador son provisionales; no deben publicarse.",
  "December 14: added the 12 Game MVP comps from the live Canva file for both teams; pictures are unchanged Canva exports with export metadata removed, and no MVP selection is implied.": "14 de diciembre: se añadieron los 12 bocetos del MVP del juego del archivo en vivo de Canva para ambos equipos; las imágenes son exportaciones de Canva sin cambios y sin metadatos de exportación, y no implican ninguna selección de MVP.",
  "MVP comps: replace the placeholder player name, number, position, score and statistics with the confirmed MVP and verified figures, keep only that player's team set, and confirm player photo and team logo use before release.": "Bocetos de MVP: reemplazar el nombre, número, posición, marcador y estadísticas provisionales con el MVP confirmado y las cifras verificadas, conservar solo el juego del equipo de ese jugador y confirmar el uso de la foto del jugador y del logo del equipo antes de publicar.",
  "MVP comps: the artwork reads “SJB MVP” and the footer tab “SJB 2026”; public-facing artwork must not use SJB, so revise it in the live Canva file before release.": "Bocetos de MVP: el arte dice “SJB MVP” y la pestaña inferior “SJB 2026”; el arte público no debe usar SJB, por lo que debe corregirse en el archivo en vivo de Canva antes de publicar.",
  "Player cards": "Tarjetas de jugadores",
  "Post-game player cards will be added here with confirmed player selections, approved photography and verified statistics. English and Spanish versions are planned for both teams.": "Las tarjetas de jugadores posteriores al juego se añadirán aquí con jugadores confirmados, fotografías aprobadas y estadísticas verificadas. Se planifican versiones en inglés y español para ambos equipos.",
  "Current template examples in Square 1:1 and Story 9:16. Examples only — not post-game results or confirmed player selections.": "Ejemplos de las plantillas actuales en tamaños cuadrado 1:1 e historia 9:16. Solo son ejemplos; no son resultados posteriores al juego ni una selección confirmada de jugadores.",
  "South Alabama player cards": "Tarjetas de jugadores de South Alabama",
  "Confirmed South Alabama players, approved photography and verified post-game statistics.": "Jugadores confirmados de South Alabama, fotografías aprobadas y estadísticas del juego verificadas.",
  "Fresno State player cards": "Tarjetas de jugadores de Fresno State",
  "Confirmed Fresno State players, approved photography and verified post-game statistics.": "Jugadores confirmados de Fresno State, fotografías aprobadas y estadísticas del juego verificadas.",
  "Planning section · live source files and artwork to follow": "Sección de planificación · archivos fuente vivos y arte por añadir",
  "Planning section · current template examples shown; post-game source files and artwork to follow": "Sección de planificación · ejemplos de plantillas actuales; archivos fuente y arte posterior al juego por añadir",
  "Socials · In-production socials": "Redes sociales · Redes sociales en producción",
  "Player card examples: existing Square 1:1 (1080 × 1080) and Story 9:16 (1080 × 1920) template artwork for both teams; not post-game results.": "Ejemplos de tarjetas de jugadores: arte de plantillas actuales en tamaño cuadrado 1:1 (1080 × 1080) e historia 9:16 (1080 × 1920) para ambos equipos; no son resultados posteriores al juego.",
  "English and Spanish versions are planned for every post-game piece.": "Se planifican versiones en inglés y español para cada pieza posterior al juego.",
  "December 14: added a shared planning area for post-game marketing; no result, winner, player statistic or artwork has been invented or published.": "14 de diciembre: se añadió un área de planificación compartida para el mercadeo posterior al juego; no se inventó ni publicó ningún resultado, ganador, estadística de jugadores o arte.",
  "December 14: added a dedicated Player cards subsection for South Alabama and Fresno State; player selections, photography and statistics remain unconfirmed.": "14 de diciembre: se añadió una subsección dedicada a las tarjetas de jugadores de South Alabama y Fresno State; la selección de jugadores, las fotografías y las estadísticas siguen sin confirmarse.",
  "December 14: added the current Square and Story template examples for both teams; they illustrate size and layout only and do not confirm post-game players, statistics or release approval.": "14 de diciembre: se añadieron los ejemplos actuales de plantillas cuadradas e historias para ambos equipos; solo ilustran el tamaño y el diseño, y no confirman jugadores, estadísticas ni aprobación de publicación posterior al juego.",
  "Add confirmed post-game information only after the game; preserve English and Spanish versions and existing approval rules.": "Añade información confirmada posterior al juego solo después del juego; conserva las versiones en inglés y español y las reglas de aprobación existentes.",
  "Confirmed final score, outcome, player recognition and verified statistics.": "Marcador final, resultado, reconocimiento de jugadores y estadísticas verificadas por confirmar.",
  "Confirmed player selections and approved photography for South Alabama and Fresno State player cards.": "Selección confirmada de jugadores y fotografías aprobadas para las tarjetas de jugadores de South Alabama y Fresno State.",
  "Designer artwork and live source files for each planned post-game piece.": "Arte del diseñador y archivos fuente vivos para cada pieza posterior al juego planificada.",
  "Release approval before any post-game creative moves to Ready to post.": "Aprobación de publicación antes de que cualquier arte posterior al juego pase a Listo para publicar.",
  "Six Ways to Have a Great Time at the San Juan Bowl": "Seis formas de pasarla en grande en el San Juan Bowl",
  "Six Ways to Have a Great Time": "Seis formas de pasarla en grande",
  "One campaign, four live formats. Every file has Dark + Light versions in English and Spanish. All text is live and editable in Canva.": "Una campaña, cuatro formatos vivos. Cada archivo tiene versiones oscura y clara en inglés y español. Todo el texto es editable en Canva.",
  "One campaign in four live formats, Dark and Light, in English and Spanish; live Canva files ready for review.": "Una campaña en cuatro formatos vivos, oscuro y claro, en inglés y español; archivos vivos de Canva listos para revisión.",
  "Live Canva files · ready for review": "Archivos vivos de Canva · listos para revisión",
  "Master social graphic": "Gráfico maestro para redes",
  "Social carousel 4:5": "Carrusel para redes 4:5",
  "Social carousel square 1:1": "Carrusel cuadrado para redes 1:1",
  "Email header bars": "Barras de encabezado para correo",
  "4 pages": "4 páginas",
  "32 slides": "32 láminas",
  "28 bars": "28 barras",
  "1200×240 (600px email @2x)": "1200×240 (correo de 600 px @2x)",
  "Dark EN, Light EN, Dark ES, Light ES": "Oscuro EN, claro EN, oscuro ES, claro ES",
  "Cover + 01–06 + “See you at the” end slide, ×4 versions": "Portada + 01–06 + lámina final “See you at the”, ×4 versiones",
  "Intro + 01–06, ×4 versions": "Introducción + 01–06, ×4 versiones",
  "Dark · English": "Oscuro · Inglés",
  "Light · English": "Claro · Inglés",
  "Dark · Spanish": "Oscuro · Español",
  "Light · Spanish": "Claro · Español",
  "Dark · English · all 8 slides": "Oscuro · Inglés · las 8 láminas",
  "Light · English · cover": "Claro · Inglés · portada",
  "Dark · Spanish · cover": "Oscuro · Español · portada",
  "Dark · English · 7 bars stacked": "Oscuro · Inglés · 7 barras apiladas",
  "Light · English · intro bar": "Claro · Inglés · barra de introducción",
  "Dark · Spanish · intro bar": "Oscuro · Español · barra de introducción",
  "Open in Canva": "Abrir en Canva",
  "Preview to follow": "Vista previa por añadir",
  "Socials · Six Ways to Have a Great Time": "Redes sociales · Seis formas de pasarla en grande",
  "New campaign in four live formats — master graphic, 4:5 and square carousels, and email header bars — each Dark and Light, in English and Spanish. Live Canva files, ready for review.": "Nueva campaña en cuatro formatos vivos — gráfico maestro, carruseles 4:5 y cuadrado, y barras de encabezado para correo — cada uno en oscuro y claro, en inglés y español. Archivos vivos de Canva, listos para revisión.",
  "Four live Canva files · one per format (links below)": "Cuatro archivos vivos de Canva · uno por formato (enlaces abajo)",
  "Spanish copy not native-reviewed yet.": "El texto en español aún no ha sido revisado por un hablante nativo.",
  "“THE FIRST-EVER … IN PUERTO RICO” badge is English artwork on the ES versions.": "La insignia “THE FIRST-EVER … IN PUERTO RICO” es arte en inglés en las versiones ES.",
  "Some Canva page titles still read “EN” on ES pages.": "Algunos títulos de página en Canva aún dicen “EN” en las páginas ES.",
  "December 14: added the Six Ways campaign from the design sessions as supplied; previews are the supplied JPGs, unchanged, and nothing was redesigned.": "14 de diciembre: se añadió la campaña Seis formas de las sesiones de diseño tal como se suministró; las vistas previas son los JPG suministrados, sin cambios, y no se rediseñó nada.",
  "Item 05 is “Plan Your Route”, never “Plan Your Trip”.": "El punto 05 es “Plan Your Route”, nunca “Plan Your Trip”.",
  "Item 02 shows El Gran Combo and Myke Towers; the existing artist approval requirements still apply before release.": "El punto 02 muestra a El Gran Combo y Myke Towers; los requisitos existentes de aprobación de los artistas siguen vigentes antes de publicar.",
  "Email header bar previews are recorded by file name and will be added when the three pictures are supplied.": "Las vistas previas de las barras de encabezado para correo están registradas por nombre de archivo y se añadirán cuando se suministren las tres imágenes.",
};
Object.assign(done, OVERRIDES);
const sorted = Object.fromEntries(Object.entries(done).sort(([a], [b]) => a.localeCompare(b)));
writeFileSync(out, JSON.stringify(sorted, null, 0));
console.log(`done · ${Object.keys(sorted).length} entries · ${failed} failed batches · ${[...source].filter(s => !(s in sorted)).length} missing`);
