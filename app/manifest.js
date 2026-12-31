import { slateDark } from "@radix-ui/colors";

export default function manifest() {
  return {
    name: "Sidd",
    short_name: "Sidd",
    description: "I code, produce films, design lights, and more",
    start_url: "/",
    display: "standalone",
    background_color: slateDark.slate1,
    theme_color: slateDark.slate1,
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
