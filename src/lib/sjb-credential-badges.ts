// Exact current Canva credential pages; page 12 is the shared terms and access-key back.
// Files live only in the private `sjb-credentials` bucket and reach admins through short-lived signed links
// (getSjbCredentialFiles); they are never public downloads.

export interface SjbCredentialBadge {
  page: number;
  label: string;
  /** Path in the private sjb-credentials bucket. */
  key: string;
  download: string;
  width: number;
  height: number;
  influencerZoneHighlighted: boolean;
}

export const SJB_CREDENTIAL_CANVA_URL = "https://www.canva.com/design/DAHcmYsFK70/edit";
export const SJB_CREDENTIAL_ACCESS_ZONE_IDS = ["F", "T", "C", "P", "B", "V", "S", "I"] as const;
export const SJB_CREDENTIAL_INFLUENCER_ZONE = { id: "I", label: "Influencers", colour: "#0A9396" } as const;
export const SJB_CREDENTIAL_SOCIAL_FILLED_ZONES = ["I"] as const;
export const SJB_CREDENTIAL_INFLUENCER_FIELD_ACCESS = "Field access - pre-game, post-game, halftime only" as const;

export const SJB_CREDENTIAL_BADGES: SjbCredentialBadge[] = [
  { page: 1, label: "Staff", key: "credential-dec08-01.png", download: "san-juan-bowl-credential-01.png", width: 1536, height: 2304, influencerZoneHighlighted: false },
  { page: 2, label: "All access", key: "credential-dec08-02.png", download: "san-juan-bowl-credential-02.png", width: 1536, height: 2304, influencerZoneHighlighted: false },
  { page: 3, label: "Field + clubhouse", key: "credential-dec08-03.png", download: "san-juan-bowl-credential-03.png", width: 1536, height: 2304, influencerZoneHighlighted: false },
  { page: 4, label: "Field", key: "credential-dec08-04.png", download: "san-juan-bowl-credential-04.png", width: 1536, height: 2304, influencerZoneHighlighted: false },
  { page: 5, label: "Team", key: "credential-dec08-05.png", download: "san-juan-bowl-credential-05.png", width: 1536, height: 2304, influencerZoneHighlighted: false },
  { page: 6, label: "Player", key: "credential-dec08-06.png", download: "san-juan-bowl-credential-06.png", width: 1536, height: 2304, influencerZoneHighlighted: false },
  { page: 7, label: "VIP", key: "credential-dec08-07.png", download: "san-juan-bowl-credential-07.png", width: 1536, height: 2304, influencerZoneHighlighted: false },
  { page: 8, label: "Rights holder", key: "credential-dec08-08.png", download: "san-juan-bowl-credential-08.png", width: 1536, height: 2304, influencerZoneHighlighted: false },
  { page: 9, label: "Media", key: "credential-dec08-09.png", download: "san-juan-bowl-credential-09.png", width: 1536, height: 2304, influencerZoneHighlighted: false },
  { page: 10, label: "Security", key: "credential-dec08-10.png", download: "san-juan-bowl-credential-10.png", width: 1536, height: 2304, influencerZoneHighlighted: false },
  { page: 11, label: "Social", key: "credential-dec08-11.png", download: "san-juan-bowl-credential-11.png", width: 1536, height: 2304, influencerZoneHighlighted: true },
  { page: 12, label: "Credential terms", key: "credential-dec08-12.png", download: "san-juan-bowl-credential-12.png", width: 1536, height: 2304, influencerZoneHighlighted: false },
];

/** Working final attendee badge (one design, both sides), private bucket paths. */
export const SJB_ATTENDEE_BADGE_FILES = { png: "final-dec04.png", jpg: "final-dec04.jpg" } as const;
export const SJB_CREDENTIAL_BUCKET = "sjb-credentials";
/** Printer package (11 roles, front + back PDFs, bleed, crop marks), private bucket path. */
export const SJB_CREDENTIAL_PRINT_PACKAGE_KEY = "print/SJB-Credentials-Print-Ready-dec08.zip";
export const SJB_CREDENTIAL_FILE_KEYS: readonly string[] = [...SJB_CREDENTIAL_BADGES.map(b => b.key), SJB_CREDENTIAL_PRINT_PACKAGE_KEY, SJB_ATTENDEE_BADGE_FILES.png, SJB_ATTENDEE_BADGE_FILES.jpg];
