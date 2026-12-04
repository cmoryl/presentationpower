// Current Canva email artwork, refreshed Dec 4, 2026. Preserve exact exported pixels.
import page1 from "@/assets/sjb/email-dec04-page-01.png.asset.json";
import page2 from "@/assets/sjb/email-dec04-page-02.png.asset.json";
import page3 from "@/assets/sjb/email-dec04-page-03.png.asset.json";
import page4 from "@/assets/sjb/email-dec04-page-04.png.asset.json";
import page5 from "@/assets/sjb/email-dec04-page-05.png.asset.json";
import page6 from "@/assets/sjb/email-dec04-page-06.png.asset.json";
import page7 from "@/assets/sjb/email-dec04-page-07.png.asset.json";
import page8 from "@/assets/sjb/email-dec04-page-08.png.asset.json";
import page9 from "@/assets/sjb/email-dec04-page-09.png.asset.json";
import page10 from "@/assets/sjb/email-dec04-page-10.png.asset.json";
import page11 from "@/assets/sjb/email-dec04-page-11.png.asset.json";
import page12 from "@/assets/sjb/email-dec04-page-12.png.asset.json";

export interface SjbEmailBanner {
  id: string;
  /** Artwork treatment, as it appears in Canva. */
  look: string;
  language: "es" | "en";
  languageLabel: string;
  label: string;
  /** Page number inside the Canva design. */
  page: number;
  width: number;
  height: number;
  image: string;
  download: string;
  alt: string;
}

export const SJB_EMAIL_BANNER_CANVA_URL =
  "https://www.canva.com/design/DAHb866XCIw/jVQig170ur7bMfgFBvLenA/edit";

export const SJB_EMAIL_BANNER_SIZE = { width: 800, height: 350 } as const;

export const SJB_EMAIL_BANNERS: SjbEmailBanner[] = [
  {
    id: "gold-player-ribbon-en",
    look: "Gold player · ribbon",
    language: "en",
    languageLabel: "English",
    label: "Gold player · ribbon — English",
    page: 1,
    ...SJB_EMAIL_BANNER_SIZE,
    image: page1.url,
    download: "san-juan-bowl-email-gold-player-ribbon-en.png",
    alt: "Email banner, English: San Juan Bowl shield, gold player · ribbon, CBS Sports Network and sanjuanbowl.com, as saved on Canva page 1.",
  },
  {
    id: "gold-player-footer-ribbon-en",
    look: "Gold player · footer ribbon",
    language: "en",
    languageLabel: "English",
    label: "Gold player · footer ribbon — English",
    page: 2,
    ...SJB_EMAIL_BANNER_SIZE,
    image: page2.url,
    download: "san-juan-bowl-email-gold-player-footer-ribbon-en.png",
    alt: "Email banner, English: San Juan Bowl shield, gold player · footer ribbon, CBS Sports Network and sanjuanbowl.com, as saved on Canva page 2.",
  },
  {
    id: "gold-player-footer-en",
    look: "Gold player · footer",
    language: "en",
    languageLabel: "English",
    label: "Gold player · footer — English",
    page: 3,
    ...SJB_EMAIL_BANNER_SIZE,
    image: page3.url,
    download: "san-juan-bowl-email-gold-player-footer-en.png",
    alt: "Email banner, English: San Juan Bowl shield, gold player · footer, CBS Sports Network and sanjuanbowl.com, as saved on Canva page 3.",
  },
  {
    id: "backlit-player-en",
    look: "Backlit player",
    language: "en",
    languageLabel: "English",
    label: "Backlit player — English",
    page: 4,
    ...SJB_EMAIL_BANNER_SIZE,
    image: page4.url,
    download: "san-juan-bowl-email-backlit-player-en.png",
    alt: "Email banner, English: San Juan Bowl shield, backlit player, CBS Sports Network and sanjuanbowl.com, as saved on Canva page 4.",
  },
  {
    id: "gold-player-closeup-en",
    look: "Gold player close-up",
    language: "en",
    languageLabel: "English",
    label: "Gold player close-up — English",
    page: 5,
    ...SJB_EMAIL_BANNER_SIZE,
    image: page5.url,
    download: "san-juan-bowl-email-gold-player-closeup-en.png",
    alt: "Email banner, English: San Juan Bowl shield, gold player close-up, CBS Sports Network and sanjuanbowl.com, as saved on Canva page 5.",
  },
  {
    id: "blue-player-es",
    look: "Player in blue",
    language: "es",
    languageLabel: "Spanish",
    label: "Player in blue — Spanish",
    page: 6,
    ...SJB_EMAIL_BANNER_SIZE,
    image: page6.url,
    download: "san-juan-bowl-email-blue-player-es.png",
    alt: "Email banner, Spanish: San Juan Bowl shield, player in blue, CBS Sports Network and sanjuanbowl.com, as saved on Canva page 6.",
  },
  {
    id: "football-player-es",
    look: "Player holding football",
    language: "es",
    languageLabel: "Spanish",
    label: "Player holding football — Spanish",
    page: 7,
    ...SJB_EMAIL_BANNER_SIZE,
    image: page7.url,
    download: "san-juan-bowl-email-football-player-es.png",
    alt: "Email banner, Spanish: San Juan Bowl shield, player holding football, CBS Sports Network and sanjuanbowl.com, as saved on Canva page 7.",
  },
  {
    id: "blue-player-en",
    look: "Player in blue",
    language: "en",
    languageLabel: "English",
    label: "Player in blue — English",
    page: 8,
    ...SJB_EMAIL_BANNER_SIZE,
    image: page8.url,
    download: "san-juan-bowl-email-blue-player-en.png",
    alt: "Email banner, English: San Juan Bowl shield, player in blue, CBS Sports Network and sanjuanbowl.com, as saved on Canva page 8.",
  },
  {
    id: "silhouette-es",
    look: "Backlit silhouette",
    language: "es",
    languageLabel: "Spanish",
    label: "Backlit silhouette — Spanish",
    page: 9,
    ...SJB_EMAIL_BANNER_SIZE,
    image: page9.url,
    download: "san-juan-bowl-email-silhouette-es.png",
    alt: "Email banner, Spanish: San Juan Bowl shield, backlit silhouette, CBS Sports Network and sanjuanbowl.com, as saved on Canva page 9.",
  },
  {
    id: "silhouette-en",
    look: "Backlit silhouette",
    language: "en",
    languageLabel: "English",
    label: "Backlit silhouette — English",
    page: 10,
    ...SJB_EMAIL_BANNER_SIZE,
    image: page10.url,
    download: "san-juan-bowl-email-silhouette-en.png",
    alt: "Email banner, English: San Juan Bowl shield, backlit silhouette, CBS Sports Network and sanjuanbowl.com, as saved on Canva page 10.",
  },
  {
    id: "football-es",
    look: "Football close-up",
    language: "es",
    languageLabel: "Spanish",
    label: "Football close-up — Spanish",
    page: 11,
    ...SJB_EMAIL_BANNER_SIZE,
    image: page11.url,
    download: "san-juan-bowl-email-football-es.png",
    alt: "Email banner, Spanish: San Juan Bowl shield, football close-up, CBS Sports Network and sanjuanbowl.com, as saved on Canva page 11.",
  },
  {
    id: "football-en",
    look: "Football close-up",
    language: "en",
    languageLabel: "English",
    label: "Football close-up — English",
    page: 12,
    ...SJB_EMAIL_BANNER_SIZE,
    image: page12.url,
    download: "san-juan-bowl-email-football-en.png",
    alt: "Email banner, English: San Juan Bowl shield, football close-up, CBS Sports Network and sanjuanbowl.com, as saved on Canva page 12.",
  },
];

export const SJB_EMAIL_BANNER_LOOKS = [...new Set(SJB_EMAIL_BANNERS.map((banner) => banner.look))];
