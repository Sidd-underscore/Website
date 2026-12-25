export const shows = [
  {
    id: "d5Bs3YxNydQ",
    title: "Knock2 - day1s | Lightshow",
  },
  {
    id: "qkknl4tB6MM",
    title: "ISOKNOCK - Blind (Rave Mix) | Lightshow",
  },
  {
    id: "6nVq0lOSp0Y",
    title: "Martin Garrix, Arijit Singh - Angels For Each Other | Lightshow",
  },
  {
    id: "1ndWtmUYq5o",
    title: "DJ Isaac - Rise (Lightshow)",
  },
  {
    id: "HWh7Jb_952c",
    title: "Chase & Status, Bou - Baddadan (Henry Fong Remix) | Lightshow",
  },
  {
    id: "E8QyNwXD09g",
    title: "KSHMR - The Spook (Returns) | Lightshow",
  },
];

export const shorts = [
  {
    id: "LFjQp1ohxBo",
    title: "Knock2 - day1s | Lightshow (Short)",
  },
  {
    id: "XiACl4cPNxs",
    title: "Knock2 - Rookie | Lightshow (Short)",
  },
  {
    id: "s4nkJ6IpveM",
    title: "Daft Punk - Crescendolls | Lightshow (Short)",
  },
  {
    id: "RBCQnhb5nC4",
    title: "REZZ & NGHTMRE - All Night | Lightshow (Short)",
  },
  {
    id: "WOD1j5Z8JLY",
    title: "NGHTMRE & REZZ - All Night | Lightshow (Short)",
  },
  {
    id: "kKXrOEhjJds",
    title: "ISOKNOCK | Lightshow (Short)",
  },
  {
    id: "RGIijTv7I3U",
    title: "ISOKNOCK 4EVR | Lightshow (Short)",
  },
  {
    id: "t6FlNOKa4zg",
    title: "Fred again.. & Latin Mafia - Quiereme | Lightshow (Short)",
  },
];

export function showTitle(title) {
  return title.replace(/\s*[|(]\s*Lightshow.*$/i, "").trim();
}
