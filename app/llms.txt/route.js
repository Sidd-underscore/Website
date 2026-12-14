import { renderLlmsTxt } from "@/lib/agent-content.mjs";
import { getAgentData } from "@/lib/agent-data";

export function GET() {
  return new Response(renderLlmsTxt(getAgentData()), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Content-Disposition": "inline",
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  });
}
