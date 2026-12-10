import t0 from "@/assets/sjb-ticketera/sjb-socials-talent-egc-myke-ticketera-1100x800-en.png.asset.json";
import t1 from "@/assets/sjb-ticketera/sjb-socials-talent-egc-myke-ticketera-720x720-en.png.asset.json";
import t2 from "@/assets/sjb-ticketera/sjb-socials-talent-egc-myke-ticketera-1291x918-en.png.asset.json";
import t3 from "@/assets/sjb-ticketera/sjb-socials-talent-egc-myke-ticketera-1210x450-en.png.asset.json";
import t4 from "@/assets/sjb-ticketera/sjb-socials-talent-egc-myke-ticketera-1032x336-en.png.asset.json";
import t5 from "@/assets/sjb-ticketera/sjb-socials-talent-egc-myke-ticketera-640x172-en.png.asset.json";
import t6 from "@/assets/sjb-ticketera/sjb-socials-talent-egc-myke-ticketera-720x338-en.png.asset.json";
import t7 from "@/assets/sjb-ticketera/sjb-socials-talent-egc-myke-ticketera-1100x800-es.png.asset.json";
import t8 from "@/assets/sjb-ticketera/sjb-socials-talent-egc-myke-ticketera-720x720-es.png.asset.json";
import t9 from "@/assets/sjb-ticketera/sjb-socials-talent-egc-myke-ticketera-1291x918-es.png.asset.json";
import t10 from "@/assets/sjb-ticketera/sjb-socials-talent-egc-myke-ticketera-1210x450-es.png.asset.json";
import t11 from "@/assets/sjb-ticketera/sjb-socials-talent-egc-myke-ticketera-1032x336-es.png.asset.json";
import t12 from "@/assets/sjb-ticketera/sjb-socials-talent-egc-myke-ticketera-640x172-es.png.asset.json";
import t13 from "@/assets/sjb-ticketera/sjb-socials-talent-egc-myke-ticketera-720x338-es.png.asset.json";
import t14 from "@/assets/sjb-ticketera/sjb-socials-entertainment-matchup-ticketera-1100x800-en-v2.png.asset.json";
import t15 from "@/assets/sjb-ticketera/sjb-socials-entertainment-matchup-ticketera-720x720-en-v2.png.asset.json";
import t16 from "@/assets/sjb-ticketera/sjb-socials-entertainment-matchup-ticketera-1291x918-en-v2.png.asset.json";
import t17 from "@/assets/sjb-ticketera/sjb-socials-entertainment-matchup-ticketera-1210x450-en-v2.png.asset.json";
import t18 from "@/assets/sjb-ticketera/sjb-socials-entertainment-matchup-ticketera-1032x336-en-v2.png.asset.json";
import t19 from "@/assets/sjb-ticketera/sjb-socials-entertainment-matchup-ticketera-640x172-en-v2.png.asset.json";
import t20 from "@/assets/sjb-ticketera/sjb-socials-entertainment-matchup-ticketera-720x338-en-v2.png.asset.json";
import t21 from "@/assets/sjb-ticketera/sjb-socials-entertainment-matchup-ticketera-1100x800-es-v2.png.asset.json";
import t22 from "@/assets/sjb-ticketera/sjb-socials-entertainment-matchup-ticketera-720x720-es-v2.png.asset.json";
import t23 from "@/assets/sjb-ticketera/sjb-socials-entertainment-matchup-ticketera-1291x918-es-v2.png.asset.json";
import t24 from "@/assets/sjb-ticketera/sjb-socials-entertainment-matchup-ticketera-1210x450-es-v2.png.asset.json";
import t25 from "@/assets/sjb-ticketera/sjb-socials-entertainment-matchup-ticketera-1032x336-es-v2.png.asset.json";
import t26 from "@/assets/sjb-ticketera/sjb-socials-entertainment-matchup-ticketera-640x172-es-v2.png.asset.json";
import t27 from "@/assets/sjb-ticketera/sjb-socials-entertainment-matchup-ticketera-720x338-es-v2.png.asset.json";
import type { SjbTalentBannerSize } from "@/lib/sjb-talent-banner";

/** Ticketera "Medidas de Artes" sizes (rev. Oct 2026) for both performer ads, EN + ES, made December 10, 2026.
 * Each is its own Canva file resized from the nearest existing size: content scaled proportionally and centred,
 * backgrounds widened to fill. None of these sizes may show the event date (Ticketera rule), so the date and
 * kickoff time were removed; the Ticketera logo was already in both designs. Not for release until reviewed. */
export const SJB_TICKETERA_RELEASE = { status: "In progress", forRelease: false, label: "In progress · Ticketera sizes awaiting review" } as const;

export const SJB_TICKETERA_SPEC = "Medidas_Ticketera-REV_OCTUBRE_2026.pdf";

export const SJB_TALENT_TICKETERA: readonly SjbTalentBannerSize[] = [
  { id: "DAHdWXoFcnM", label: "Ticketera wide cover · 1,100 × 800", kind: "ticketera", lang: "en", w: 1100, h: 800, image: t0.url, download: "sjb-socials-talent-egc-myke-ticketera-1100x800-en.png", edit: "https://www.canva.com/d/AwH8dodHxNgLGxV", original: false },
  { id: "DAHdWYjttj4", label: "Ticketera square cover · 720 × 720", kind: "ticketera", lang: "en", w: 720, h: 720, image: t1.url, download: "sjb-socials-talent-egc-myke-ticketera-720x720-en.png", edit: "https://www.canva.com/d/ZxU4ZeD8GAssqXv", original: false },
  { id: "DAHdWekAcDU", label: "Eblast body · 1,291 × 918", kind: "ticketera", lang: "en", w: 1291, h: 918, image: t2.url, download: "sjb-socials-talent-egc-myke-ticketera-1291x918-en.png", edit: "https://www.canva.com/d/ovZ8YwO_9xsdm-R", original: false },
  { id: "DAHdWca0XjM", label: "Vivenu cover · 1,210 × 450", kind: "ticketera", lang: "en", w: 1210, h: 450, image: t3.url, download: "sjb-socials-talent-egc-myke-ticketera-1210x450-en.png", edit: "https://www.canva.com/d/nYGWQktod1kqymz", original: false },
  { id: "DAHdWReBgoQ", label: "Google Wallet image · 1,032 × 336", kind: "ticketera", lang: "en", w: 1032, h: 336, image: t4.url, download: "sjb-socials-talent-egc-myke-ticketera-1032x336-en.png", edit: "https://www.canva.com/d/zvbdbtQDa5iGSqG", original: false },
  { id: "DAHdWdgIQWI", label: "Apple Wallet image · 640 × 172", kind: "ticketera", lang: "en", w: 640, h: 172, image: t5.url, download: "sjb-socials-talent-egc-myke-ticketera-640x172-en.png", edit: "https://www.canva.com/d/FhpnLHtq6M0GaM9", original: false },
  { id: "DAHdWQHU2cs", label: "Dashboard CPR (Coliseo de Puerto Rico only) · 720 × 338", kind: "ticketera", lang: "en", w: 720, h: 338, image: t6.url, download: "sjb-socials-talent-egc-myke-ticketera-720x338-en.png", edit: "https://www.canva.com/d/XKOrnZhxVAh5TUw", original: false },
  { id: "DAHdWTjB-Hk", label: "Ticketera wide cover · 1,100 × 800", kind: "ticketera", lang: "es", w: 1100, h: 800, image: t7.url, download: "sjb-socials-talent-egc-myke-ticketera-1100x800-es.png", edit: "https://www.canva.com/d/q0Mx-HWWg3ROT3W", original: false },
  { id: "DAHdWe64p8o", label: "Ticketera square cover · 720 × 720", kind: "ticketera", lang: "es", w: 720, h: 720, image: t8.url, download: "sjb-socials-talent-egc-myke-ticketera-720x720-es.png", edit: "https://www.canva.com/d/1XBjANi0dyqT_PS", original: false },
  { id: "DAHdWebTz8Y", label: "Eblast body · 1,291 × 918", kind: "ticketera", lang: "es", w: 1291, h: 918, image: t9.url, download: "sjb-socials-talent-egc-myke-ticketera-1291x918-es.png", edit: "https://www.canva.com/d/C7oTqWsYd2jTa_V", original: false },
  { id: "DAHdWbOPUwY", label: "Vivenu cover · 1,210 × 450", kind: "ticketera", lang: "es", w: 1210, h: 450, image: t10.url, download: "sjb-socials-talent-egc-myke-ticketera-1210x450-es.png", edit: "https://www.canva.com/d/xWTp72ZT-LtVP8Q", original: false },
  { id: "DAHdWeJZKJw", label: "Google Wallet image · 1,032 × 336", kind: "ticketera", lang: "es", w: 1032, h: 336, image: t11.url, download: "sjb-socials-talent-egc-myke-ticketera-1032x336-es.png", edit: "https://www.canva.com/d/ua1u4FM0GMoXyBZ", original: false },
  { id: "DAHdWeJ21V4", label: "Apple Wallet image · 640 × 172", kind: "ticketera", lang: "es", w: 640, h: 172, image: t12.url, download: "sjb-socials-talent-egc-myke-ticketera-640x172-es.png", edit: "https://www.canva.com/d/GcdB5AkyQ1cXwte", original: false },
  { id: "DAHdWeav7So", label: "Dashboard CPR (Coliseo de Puerto Rico only) · 720 × 338", kind: "ticketera", lang: "es", w: 720, h: 338, image: t13.url, download: "sjb-socials-talent-egc-myke-ticketera-720x338-es.png", edit: "https://www.canva.com/d/VNQF4MMWM-dTTTS", original: false },
];

export const SJB_ENTERTAINMENT_TICKETERA: readonly SjbTalentBannerSize[] = [
  { id: "DAHdWZ9O-aU", label: "Ticketera wide cover · 1,100 × 800", kind: "ticketera", lang: "en", w: 1100, h: 800, image: t14.url, download: "sjb-socials-entertainment-matchup-ticketera-1100x800-en.png", edit: "https://www.canva.com/d/3jooV2rNybLTeJt", original: false },
  { id: "DAHdWfG8duk", label: "Ticketera square cover · 720 × 720", kind: "ticketera", lang: "en", w: 720, h: 720, image: t15.url, download: "sjb-socials-entertainment-matchup-ticketera-720x720-en.png", edit: "https://www.canva.com/d/g3xWVMi3t9Uv2d9", original: false },
  { id: "DAHdWfzbN5A", label: "Eblast body · 1,291 × 918", kind: "ticketera", lang: "en", w: 1291, h: 918, image: t16.url, download: "sjb-socials-entertainment-matchup-ticketera-1291x918-en.png", edit: "https://www.canva.com/d/LCu6SOtNYY2REOT", original: false },
  { id: "DAHdWYqKSUw", label: "Vivenu cover · 1,210 × 450", kind: "ticketera", lang: "en", w: 1210, h: 450, image: t17.url, download: "sjb-socials-entertainment-matchup-ticketera-1210x450-en.png", edit: "https://www.canva.com/d/jb9Dtq9Aff0BZOS", original: false },
  { id: "DAHdWSl-ZQ4", label: "Google Wallet image · 1,032 × 336", kind: "ticketera", lang: "en", w: 1032, h: 336, image: t18.url, download: "sjb-socials-entertainment-matchup-ticketera-1032x336-en.png", edit: "https://www.canva.com/d/aXp7-zPr19zBhpG", original: false },
  { id: "DAHdWXOEBpQ", label: "Apple Wallet image · 640 × 172", kind: "ticketera", lang: "en", w: 640, h: 172, image: t19.url, download: "sjb-socials-entertainment-matchup-ticketera-640x172-en.png", edit: "https://www.canva.com/d/BCxoMnqfzSu2FWl", original: false },
  { id: "DAHdWRaU-gA", label: "Dashboard CPR (Coliseo de Puerto Rico only) · 720 × 338", kind: "ticketera", lang: "en", w: 720, h: 338, image: t20.url, download: "sjb-socials-entertainment-matchup-ticketera-720x338-en.png", edit: "https://www.canva.com/d/7ATmUr2kpHLb74Y", original: false },
  { id: "DAHdWdd1JWg", label: "Ticketera wide cover · 1,100 × 800", kind: "ticketera", lang: "es", w: 1100, h: 800, image: t21.url, download: "sjb-socials-entertainment-matchup-ticketera-1100x800-es.png", edit: "https://www.canva.com/d/LClvsYz15iA6YGh", original: false },
  { id: "DAHdWXTuQkM", label: "Ticketera square cover · 720 × 720", kind: "ticketera", lang: "es", w: 720, h: 720, image: t22.url, download: "sjb-socials-entertainment-matchup-ticketera-720x720-es.png", edit: "https://www.canva.com/d/6xqoDq66brtzuym", original: false },
  { id: "DAHdWf15aac", label: "Eblast body · 1,291 × 918", kind: "ticketera", lang: "es", w: 1291, h: 918, image: t23.url, download: "sjb-socials-entertainment-matchup-ticketera-1291x918-es.png", edit: "https://www.canva.com/d/-VGaC0t_wP_x_9x", original: false },
  { id: "DAHdWXPxLEI", label: "Vivenu cover · 1,210 × 450", kind: "ticketera", lang: "es", w: 1210, h: 450, image: t24.url, download: "sjb-socials-entertainment-matchup-ticketera-1210x450-es.png", edit: "https://www.canva.com/d/o8-XMPRlvPpGxpb", original: false },
  { id: "DAHdWVwxADE", label: "Google Wallet image · 1,032 × 336", kind: "ticketera", lang: "es", w: 1032, h: 336, image: t25.url, download: "sjb-socials-entertainment-matchup-ticketera-1032x336-es.png", edit: "https://www.canva.com/d/nBLGwOI-VJfFLS_", original: false },
  { id: "DAHdWYRM1sQ", label: "Apple Wallet image · 640 × 172", kind: "ticketera", lang: "es", w: 640, h: 172, image: t26.url, download: "sjb-socials-entertainment-matchup-ticketera-640x172-es.png", edit: "https://www.canva.com/d/peZXuBcV1PjTw7P", original: false },
  { id: "DAHdWRCcVMs", label: "Dashboard CPR (Coliseo de Puerto Rico only) · 720 × 338", kind: "ticketera", lang: "es", w: 720, h: 338, image: t27.url, download: "sjb-socials-entertainment-matchup-ticketera-720x338-es.png", edit: "https://www.canva.com/d/pN5yCrIvEyZDpEf", original: false },
];
