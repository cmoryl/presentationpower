// Exact current Canva credential pages; page 12 is the shared terms and access-key back.
import page1 from "@/assets/sjb-badges/credential-dec07-clean-01.png.asset.json";
import page2 from "@/assets/sjb-badges/credential-dec07-clean-02.png.asset.json";
import page3 from "@/assets/sjb-badges/credential-dec07-clean-03.png.asset.json";
import page4 from "@/assets/sjb-badges/credential-dec07-clean-04.png.asset.json";
import page5 from "@/assets/sjb-badges/credential-dec07-clean-05.png.asset.json";
import page6 from "@/assets/sjb-badges/credential-dec07-clean-06.png.asset.json";
import page7 from "@/assets/sjb-badges/credential-dec07-clean-07.png.asset.json";
import page8 from "@/assets/sjb-badges/credential-dec07-clean-08.png.asset.json";
import page9 from "@/assets/sjb-badges/credential-dec07-clean-09.png.asset.json";
import page10 from "@/assets/sjb-badges/credential-dec07-clean-10.png.asset.json";
import page11 from "@/assets/sjb-badges/credential-dec07-clean-11.png.asset.json";
import page12 from "@/assets/sjb-badges/credential-dec07-clean-12.png.asset.json";

export interface SjbCredentialBadge {
  page: number;
  label: string;
  image: string;
  download: string;
  width: number;
  height: number;
  influencerZoneHighlighted: boolean;
}

export const SJB_CREDENTIAL_CANVA_URL = "https://www.canva.com/design/DAHcmYsFK70/edit";
export const SJB_CREDENTIAL_ACCESS_ZONE_IDS = ["F", "T", "C", "P", "B", "V", "S", "I"] as const;
export const SJB_CREDENTIAL_INFLUENCER_ZONE = { id: "I", label: "Influencers", colour: "#0A9396" } as const;
export const SJB_CREDENTIAL_SOCIAL_FILLED_ZONES = ["I"] as const;
export const SJB_CREDENTIAL_INFLUENCER_FIELD_ACCESS = "field access - pre-game, post-game, halftime only" as const;

export const SJB_CREDENTIAL_BADGES: SjbCredentialBadge[] = [
  { page: 1, label: "Staff", image: page1.url, download: "san-juan-bowl-credential-01.png", width: 1536, height: 2304, influencerZoneHighlighted: false },
  { page: 2, label: "All access", image: page2.url, download: "san-juan-bowl-credential-02.png", width: 1536, height: 2304, influencerZoneHighlighted: false },
  { page: 3, label: "Field + clubhouse", image: page3.url, download: "san-juan-bowl-credential-03.png", width: 1536, height: 2304, influencerZoneHighlighted: false },
  { page: 4, label: "Field", image: page4.url, download: "san-juan-bowl-credential-04.png", width: 1536, height: 2304, influencerZoneHighlighted: false },
  { page: 5, label: "Team", image: page5.url, download: "san-juan-bowl-credential-05.png", width: 1536, height: 2304, influencerZoneHighlighted: false },
  { page: 6, label: "Player", image: page6.url, download: "san-juan-bowl-credential-06.png", width: 1536, height: 2304, influencerZoneHighlighted: false },
  { page: 7, label: "VIP", image: page7.url, download: "san-juan-bowl-credential-07.png", width: 1536, height: 2304, influencerZoneHighlighted: false },
  { page: 8, label: "Rights holder", image: page8.url, download: "san-juan-bowl-credential-08.png", width: 1536, height: 2304, influencerZoneHighlighted: false },
  { page: 9, label: "Media", image: page9.url, download: "san-juan-bowl-credential-09.png", width: 1536, height: 2304, influencerZoneHighlighted: false },
  { page: 10, label: "Security", image: page10.url, download: "san-juan-bowl-credential-10.png", width: 1536, height: 2304, influencerZoneHighlighted: false },
  { page: 11, label: "Social", image: page11.url, download: "san-juan-bowl-credential-11.png", width: 1536, height: 2304, influencerZoneHighlighted: true },
  { page: 12, label: "Credential terms", image: page12.url, download: "san-juan-bowl-credential-12.png", width: 1536, height: 2304, influencerZoneHighlighted: false },
];
