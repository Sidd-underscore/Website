export const EXPLORER_FOLDERS = [
  {
    id: "code",
    page: 200,
    name: "Code",
    color: "green",
    files: [
      { project: "resolved" },
      { work: "swe-paylynxs" },
      { project: "prep" },
      { achievement: "oregon-cybersecurity-challenge-cup-2026" },
      { work: "rebound-research-assistant" },
      { project: "pur-ai" },
    ],
  },
  {
    id: "lights",
    page: 300,
    name: "Lights",
    color: "yellow",
    files: [{ project: "lightshows" }, { work: "tech-theatre" }],
  },
  {
    id: "film",
    page: 400,
    name: "Film",
    color: "pink",
    files: [
      { project: "chicago-the-musical" },
      { project: "amelie" },
      { work: "av-livestreaming" },
    ],
  },
  {
    id: "achievements",
    page: 700,
    name: "Achievements",
    color: "red",
    files: [
      { achievement: "oregon-cybersecurity-challenge-cup-2026" },
      { achievement: "congressional-app-challenge-2025" },
      { achievement: "george-fox-cs-2024" },
      { achievement: "delf-certifications" },
      { achievement: "ib-scores" },
      { achievement: "ap-scores" },
    ],
  },
];

export const TIMELINE = [
  {
    when: "Now",
    type: "Code",
    title: "Software development intern, PayLynxs",
    detail:
      "Since summer 2026, engineering in-house workflow automation tooling.",
    link: { work: "swe-paylynxs" },
  },
  {
    when: "Now",
    type: "Lights",
    title: "Lightshows",
    detail: "Synching lights to music.",
    link: { page: 300 },
  },
  {
    when: "Now",
    type: "Film",
    title: "A/V and livestreaming, The Madeleine Parish",
    detail:
      "Since 2023, streaming professionally using OBS and PTZOptics cameras.",
    link: { work: "av-livestreaming" },
  },
  {
    when: "Now",
    type: "Lights",
    title: "Theatre technician, Lincoln HS and independent contracting",
    detail:
      "Since 2023, working in electrics and projection departments, as well as building sets.",
    link: { work: "tech-theatre" },
  },
  {
    when: "2026",
    type: "Code",
    title: "1st place in the Oregon Cybersecurity Challenge Cup",
    detail:
      "Won the Championship round after placing 3rd in the high school league.",
  },
  {
    when: "2026",
    type: "Lights",
    title: "Electrician, Hadestown and Newsies",
    detail: "Broadway Rose Theatre.",
    link: { work: "tech-theatre" },
  },
  {
    when: "2026",
    type: "Lights",
    title: "Lead Electrician and Set Builder, Chicago",
    detail: "Lincoln High School Drama.",
    link: { work: "tech-theatre" },
  },
  {
    when: "2025",
    type: "Code",
    title:
      "Honorable mention, Oregon's 1st District Congressional App Challenge",
    detail:
      "Built Preparedness & Response for Emergency Planning with Brian Wei.",
    link: { project: "prep" },
  },
  {
    when: "2025",
    type: "Code",
    title: "Research assistant, Rebound Orthopedics & Neurosurgery",
    detail: "Software for patient-related data research.",
    link: { work: "rebound-research-assistant" },
  },
  {
    when: "2025",
    type: "Film",
    title: "Projections for Amélie",
    detail: "Started Lincoln High's projections department.",
    link: { project: "amelie" },
  },
  {
    when: "2025",
    type: "Lights",
    title: "Lead Electrician and Set Builder, Hadestown",
    detail: "Lincoln High School Drama.",
    link: { work: "tech-theatre" },
  },
  {
    when: "2025",
    type: "Lights",
    title: "Spotlight and Electrician, Les Misérables",
    detail: "Broadway Rose Theatre.",
    link: { work: "tech-theatre" },
  },
  {
    when: "2024",
    type: "Code",
    title: "2nd place in the George Fox programming contest",
    detail: "Solved 12 high-level Python problems in under five hours.",
  },
  {
    when: "2024",
    type: "Lights",
    title: "Spotlight Operator, The Jungle Book",
    detail: "Broadway Rose Theatre.",
    link: { work: "tech-theatre" },
  },
  {
    when: "2019",
    type: "Code",
    title: "Coding Discord bots",
    detail:
      "I first learned to code for this, using JavaScript and Discord.js.",
    link: { page: 200 },
  },
];
