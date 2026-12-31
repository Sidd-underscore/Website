export const TEXT = {
  paper: "text-paper",
  red: "text-red",
  green: "text-green",
  yellow: "text-yellow",
  blue: "text-blue-lit",
  magenta: "text-magenta",
  cyan: "text-cyan",
  accent: "text-accent",
};

export const FILL = {
  paper: "bg-paper",
  red: "bg-red",
  green: "bg-green",
  yellow: "bg-yellow",
  blue: "bg-blue",
  magenta: "bg-magenta",
  cyan: "bg-cyan",
  accent: "bg-accent",
};

export const BORDER = {
  paper: "border-paper",
  red: "border-red",
  green: "border-green",
  yellow: "border-yellow",
  blue: "border-blue",
  magenta: "border-magenta",
  cyan: "border-cyan",
  accent: "border-accent",
};

export const CHECKER = {
  paper: "checker-paper",
  red: "checker-red",
  green: "checker-green",
  yellow: "checker-yellow",
  blue: "checker-blue",
  magenta: "checker-magenta",
  cyan: "checker-cyan",
};

export function field(color = "paper") {
  return `${FILL[color] ?? FILL.paper} ${color === "blue" ? "text-paper" : "text-ink"}`;
}
