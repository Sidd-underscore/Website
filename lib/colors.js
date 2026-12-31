export const TEXT = {
  paper: "text-paper",
  green: "text-green",
  yellow: "text-yellow",
  blue: "text-blue-lit",
  magenta: "text-magenta",
  cyan: "text-cyan",
};

const FILL = {
  paper: "bg-paper",
  red: "bg-red",
  green: "bg-green",
  yellow: "bg-yellow",
  magenta: "bg-magenta",
  cyan: "bg-cyan",
};

export const BORDER = {
  paper: "border-paper",
  green: "border-green",
  yellow: "border-yellow",
  magenta: "border-magenta",
};

export const CHECKER = {
  paper: "checker-paper",
  red: "checker-red",
  green: "checker-green",
  yellow: "checker-yellow",
  magenta: "checker-magenta",
  cyan: "checker-cyan",
};

export function field(color) {
  return `${FILL[color]} text-ink`;
}
