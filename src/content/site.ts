// Language-independent facts about the studio. Copy that needs translating lives in dictionaries.ts.

export const locales = ["vi", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "vi";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export const contact = {
  representative: "Vũ Đức Toàn",
  phone: "+84901372694",
  phoneDisplay: "+84 901 372 694",
  email: "toanvu@usavstudio.com",
  facebook: "https://www.facebook.com/usavstudio",
  facebookDisplay: "facebook.com/usavstudio",
  liveHandle: "USAVSTUDIO",
};

export const team = [
  { name: "Vũ Đức Toàn", role: "founder" },
  { name: "Đặng Nhật Anh", role: "producer" },
  { name: "Minh Cao", role: "caster" },
  { name: "Quang giáo sư", role: "editor" },
  { name: "Trung Bùi", role: "operations" },
] as const;

// Delta Force Dream HEAT, from the tournament poster.
export const heat = {
  name: "Delta Force Dream",
  edition: "HEAT",
  registration: "03.10 – 10.10",
  matches: "15.10 – 17.10",
  year: "2026",
  prize: "5.000.000 VNĐ",
  prizeExtra: "Delta Ticket",
  // Served from /public; the detail page shows the viewer once this file exists.
  rulebook: "/docs/delta-force-dream-heat-rulebook.pdf",
};

// Final results of Delta Force Dream HEAT, from the broadcast result cards.
export const heatResults = {
  champion: { team: "Bách Quỷ Dạ Hành", tag: "BQ", players: ["ChuTG", "Bin2k4", "Ting2k5"] },
  fmvp: { player: "Zippo", tag: "OOP", kills: 9, assists: 4 },
  standingsRound: "Round 3 – Brakesh",
  standings: [
    { team: "Bách Quỷ Dạ Hành", mandel: 25, kills: 17, assets: 19, total: 61 },
    { team: "Only Operation", mandel: 0, kills: 11, assets: 7, total: 18 },
    { team: "Hội Người Già", mandel: 0, kills: 6, assets: 6, total: 12 },
    { team: "Clown 10", mandel: 0, kills: 3, assets: 8, total: 11 },
    { team: "Infinity", mandel: 0, kills: 1, assets: 3, total: 4 },
    { team: "USAV Esport", mandel: 0, kills: 0, assets: 2, total: 2 },
  ],
};

// DF HEAT SEA, the current USAV x ROG Community ID regional tournament (Nov-Dec 2026).
export const heatSea = {
  name: "DF HEAT SEA",
  organizer: "USAV x ROG Community ID",
  groupStageDates: "21 – 22.11.2026",
  year: "2026",
};

// Group stage standings (Bảng A/B/C), from the studio's own match tracking.
export const heatSeaGroups = [
  {
    name: "Bảng A",
    standings: [
      { team: "Dream To Future", mandel: 30, kills: 22, assets: 20, total: 72 },
      { team: "Joker Omega", mandel: 0, kills: 8, assets: 6, total: 14 },
      { team: "USAV", mandel: 0, kills: 5, assets: 4, total: 9 },
      { team: "SIMPLE", mandel: 0, kills: 2, assets: 3, total: 5 },
      { team: "Black Triad", mandel: 0, kills: 1, assets: 2, total: 3 },
    ],
  },
  {
    name: "Bảng B",
    standings: [
      { team: "Knight Of Glory", mandel: 45, kills: 16, assets: 7, total: 68 },
      { team: "THE EXPENDABLES", mandel: 15, kills: 17, assets: 11, total: 43 },
      { team: "Cerberus Esports", mandel: 0, kills: 18, assets: 9, total: 27 },
      { team: "Drake", mandel: 0, kills: 14, assets: 7, total: 21 },
      { team: "IFN Emperor", mandel: 0, kills: 1, assets: 2, total: 3 },
    ],
  },
  {
    name: "Bảng C",
    standings: [
      { team: "Bách Quỷ Dạ Hành", mandel: 45, kills: 21, assets: 20, total: 86 },
      { team: "Mùa Đông Gaming", mandel: 15, kills: 21, assets: 11, total: 47 },
      { team: "Revenge Trio", mandel: 0, kills: 17, assets: 6, total: 23 },
      { team: "SAMPLE", mandel: 0, kills: 6, assets: 4, total: 10 },
      { team: "Ifinity Funny Moments", mandel: 0, kills: 0, assets: 2, total: 2 },
    ],
  },
] as const;

// Vietnam Finals (Chung kết Việt Nam, completed 22.11.2026): top 2 from each group.
// Top 1 advances straight to the SEA grand final, top 2 to the SEA semifinal,
// the rest head to the VN Play-Off / regional qualifier.
export const heatSeaFinalGroup = {
  name: "Chung kết Việt Nam",
  date: "22.11.2026",
  standings: [
    { team: "Dream To Future", mandel: 15, kills: 39, assets: 18, total: 72 },
    { team: "Knight Of Glory", mandel: 30, kills: 22, assets: 15, total: 67 },
    { team: "THE EXPENDABLES", mandel: 30, kills: 25, assets: 7, total: 62 },
    { team: "Mùa Đông Gaming", mandel: 15, kills: 25, assets: 8, total: 48 },
    { team: "Bách Quỷ Dạ Hành", mandel: 15, kills: 13, assets: 2, total: 30 },
    { team: "Joker Omega", mandel: 0, kills: 4, assets: 1, total: 5 },
  ],
} as const;

// Road to the SEA semifinal/final: remaining stage dates and confirmed teams.
// Groups' top 1-2 already advanced to the (completed) Vietnam Finals, whose
// top 1 and top 2 are the confirmed semifinal/final entrants below.
export const heatSeaStages = [
  {
    key: "playoff",
    date: "05.12.2026",
    teams: ["USAV", "SIMPLE", "Cerberus Esports", "Drake", "Revenge Trio", "SAMPLE"],
  },
  // Chung kết Việt Nam's top 3-6 are already confirmed; the Play-Off's top 2 join later.
  {
    key: "qualifierVn",
    date: "05.12.2026",
    teams: ["THE EXPENDABLES", "Mùa Đông Gaming", "Bách Quỷ Dạ Hành", "Joker Omega"],
  },
  {
    key: "qualifierTh",
    date: "06.12.2026",
    teams: ["Moogrob Gang", "Little Pig", "8E88", "Inside Who You Know", "Green Chocolate", "Free Agent"],
  },
  {
    key: "qualifierId",
    date: "06.12.2026",
    // ROG and Double Agent are pre-qualified from Indonesia and go straight to the final/semifinal below,
    // separate from the six teams competing here.
    teams: ["Flanker", "Tarunk x VHL", "90s", "Undercover", "Spirit Breaker", "HEHE"],
  },
  { key: "semifinal", date: "12.12.2026", teams: ["Knight Of Glory", "Double Agent", "Gold Silver"] },
  { key: "final", date: "13.12.2026", teams: ["Dream To Future", "ROG"] },
] as const;

export function heatSeaStageDate(key: (typeof heatSeaStages)[number]["key"]) {
  return heatSeaStages.find((stage) => stage.key === key)?.date ?? "";
}

// USAV offline meetup held on 3 October 2026, from the invitation card.
export const event = {
  name: "Làm ly cho vui",
  date: "03.10.2026",
  time: "18:00",
  address: "68 Phan Kế Bính, Ba Đình, Hà Nội",
  host: "Pikachill",
};

// Weapon usage across the DFUT group stage, from the studio's own match tracking.
export const weaponMeta = {
  total: 261,
  classes: [
    { name: "Rifle", picks: 211 },
    { name: "SMG", picks: 32 },
    { name: "MR", picks: 10 },
    { name: "LMG", picks: 8 },
  ],
  topWeapon: { name: "AS-VAL", picks: 58 },
};
