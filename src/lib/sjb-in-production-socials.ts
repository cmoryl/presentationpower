import { SJB_EVENT } from "./san-juan-bowl";
import { SJB_PLAYER_CARD_TEMPLATES } from "./sjb-team-cards";

export const SJB_IN_PRODUCTION_SOCIALS = {
  id: "in-production-socials",
  title: "In-production socials",
  status: "In progress",
  sentence: "Post-game marketing will be added here as information and artwork are produced.",
  note: "No post-game results or artwork are published yet. These planned content slots will be updated with confirmed information and approved English and Spanish files after the game.",
  items: [
    { id: "final-score", title: "Final score & result", detail: "Confirmed score, outcome and approved post-game artwork." },
    { id: "champions", title: "Champions", detail: "Winning-team creative, with the approved result and team artwork.", anchor: "in-production-champions", anchorLabel: "12 comps shown below" },
    { id: "standout-players", title: "MVP & standout players", detail: "Confirmed player recognition, names and verified statistics.", anchor: "in-production-mvp", anchorLabel: "12 comps shown below" },
    { id: "recap-thanks", title: "Recap & thank-you", detail: "Game highlights, event recap and closing thank-you creative." },
  ],
  champions: {
    id: "in-production-champions",
    title: "Champions comps",
    note: "Comps for both possible outcomes in Feed 4:5, Square 1:1 and Story 9:16, in English and Spanish. Scores read XX until the result is confirmed. Comps only — not a result and not for release.",
    items: [
      { id: "south-alabama", title: `${SJB_EVENT.away.name} champions` },
      { id: "fresno-state", title: `${SJB_EVENT.home.name} champions` },
    ],
  },
  mvp: {
    id: "in-production-mvp",
    title: "MVP comps",
    note: "Game MVP comps for a player from either team in Feed 4:5, Square 1:1 and Story 9:16, in English and Spanish. Player name, number, position, score and statistics are placeholders until the MVP is confirmed. Comps only — not a selection and not for release.",
    items: [
      { id: "south-alabama", title: `${SJB_EVENT.away.name} MVP` },
      { id: "fresno-state", title: `${SJB_EVENT.home.name} MVP` },
    ],
  },
  playerCards: {
    id: "in-production-player-cards",
    title: "Player cards",
    note: "Post-game player cards will be added here with confirmed player selections, approved photography and verified statistics. English and Spanish versions are planned for both teams.",
    exampleNote: "Current template examples in Square 1:1 and Story 9:16. Examples only — not post-game results or confirmed player selections.",
    items: [
      { id: "south-alabama", title: `${SJB_EVENT.away.name} player cards`, detail: `Confirmed ${SJB_EVENT.away.name} players, approved photography and verified post-game statistics.` },
      { id: "fresno-state", title: `${SJB_EVENT.home.name} player cards`, detail: `Confirmed ${SJB_EVENT.home.name} players, approved photography and verified post-game statistics.` },
    ],
  },
} as const;

/** Existing designer templates only: the two player-social sizes requested for this planning area. */
export const SJB_IN_PRODUCTION_PLAYER_CARD_EXAMPLES = SJB_PLAYER_CARD_TEMPLATES.filter(
  card => card.format === "Square" || card.format === "Story",
);
