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
const OVERRIDES: Record<string, string> = {"Open items": "Asuntos pendientes", "Lightweight barriers": "Barreras livianas", "Brand & assets": "Marca y recursos", "Production & share": "Producción y compartir", "Share": "Compartir", "Current": "Vigente", "Test": "Prueba", "Top": "Arriba", "Menu": "Menú"};
Object.assign(done, OVERRIDES);
const sorted = Object.fromEntries(Object.entries(done).sort(([a], [b]) => a.localeCompare(b)));
writeFileSync(out, JSON.stringify(sorted, null, 0));
console.log(`done · ${Object.keys(sorted).length} entries · ${failed} failed batches · ${[...source].filter(s => !(s in sorted)).length} missing`);
