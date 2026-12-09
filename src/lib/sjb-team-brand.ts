import { SJB_EVENT } from "./san-juan-bowl";

/**
 * South Alabama's supplied 2026 team toolkit. Team identity and colours stay in
 * SJB_EVENT; this module only interprets the supplied guide for Bowl designers.
 * The original PDF is public, but its internal Dropbox location is never used.
 */
export const SJB_SOUTH_ALABAMA_BRAND = {
  team: SJB_EVENT.away,
  guide: SJB_EVENT.away.brandGuide,
  colors: SJB_EVENT.away.colors,
  primaryFonts: [
    "USA Italic",
    "Bryson Regular",
    "Bryson Oblique",
    "Sanata",
    "Italic Sanata",
    "Dharma Gothic C",
    "Dharma Gothic C Italic",
    "Sofia Pro Bold",
    "Sofia Pro Bold Italic",
  ],
  secondaryFonts: ["Great Vibes", "Black Signature", "CC Spills Base", "Sofia Pro Bold"],
  footballExclusion: {
    name: "Point Guard",
    en: "Point Guard is baseball/softball only — never use it for Bowl football artwork.",
    es: "Point Guard es solo para béisbol/softbol: no la uses en diseños de fútbol americano del Bowl.",
  },
  note: {
    en: "Use this toolkit for South Alabama-specific adaptations. It does not change the Bowl’s master palette, badge, lettering or saved campaign artwork.",
    es: "Usa este kit para adaptaciones específicas de South Alabama. No cambia la paleta, el escudo, el lettering ni las piezas guardadas del Bowl.",
  },
  logoNote: {
    en: "The guide is a brand reference, not standalone logo approval. Use TransPerfect’s December 8 full Jaguars lockup as the primary mark and the separately supplied Jaguar-only files as alternates; other partner-mark assets remain pending. Do not extract substitutes from the guide.",
    es: "La guía es una referencia de marca, no una aprobación de logos independientes. Usa el logotipo completo de Jaguars suministrado por TransPerfect el 8 de diciembre como marca principal y los archivos separados solo con el Jaguar como alternativas; los demás logos de partners siguen pendientes. No extraigas sustitutos de la guía.",
  },
  rules: [
    {
      id: "social-branders",
      titleEn: "South Alabama social graphics",
      titleEs: "Gráficos sociales de South Alabama",
      detailEn: "The guide calls for its supplied brander set on every South Alabama social graphic: Sun Belt, tri-color Jag Head, Adidas, and “Loyal, Strong & Faithful / South Alabama Jaguars / Mobile, Ala.” Use the supplied blue, red or white variation. Bowl adaptations still need approved logo assets and Bowl designer sign-off.",
      detailEs: "La guía pide su brander set en cada gráfico social de South Alabama: Sun Belt, Jag Head tricolor, Adidas y «Loyal, Strong & Faithful / South Alabama Jaguars / Mobile, Ala.». Usa la variante azul, roja o blanca suministrada. Las adaptaciones del Bowl aún necesitan logos aprobados y la validación del diseñador del Bowl.",
    },
    {
      id: "backgrounds",
      titleEn: "Backgrounds and textures",
      titleEs: "Fondos y texturas",
      detailEn: "Start with solid white and one supplied base texture at 25% Fill. Choose only one background-art option; never combine them. Full-colour background artwork receives a black-and-white adjustment filter.",
      detailEs: "Empieza con blanco sólido y una textura base suministrada con Fill al 25 %. Elige una sola opción de arte de fondo; no las combines. El arte de fondo a todo color lleva un filtro de ajuste en blanco y negro.",
    },
    {
      id: "script-numerals",
      titleEn: "Script lettering and zeros",
      titleEs: "Lettering script y ceros",
      detailEn: "Set script primarily in lowercase, with no Type Options selected and vertical kerning at 0. If a font shows a slashed zero, use the letter O instead, as the guide directs.",
      detailEs: "Escribe las scripts principalmente en minúsculas, sin opciones de Type Options y con kerning vertical a 0. Si una fuente muestra un cero con barra, usa la letra O en su lugar, como indica la guía.",
    },
    {
      id: "finishing",
      titleEn: "Light leaks and finishing",
      titleEs: "Light leaks y acabado",
      detailEn: "Use the red light-leak package with primarily red text and the blue package with primarily blue text. Optional shapes, foreground textures and Camera Raw finishing must use the supplied toolkit assets rather than recreated substitutes.",
      detailEs: "Usa el paquete rojo de light leaks cuando predomine el texto rojo y el azul cuando predomine el azul. Las formas opcionales, texturas de primer plano y el acabado Camera Raw deben usar los archivos suministrados, no sustitutos recreados.",
    },
  ],
} as const;
