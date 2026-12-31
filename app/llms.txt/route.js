import { MARKDOWN_HEADERS, renderLlmsTxt } from "@/lib/agent-content.mjs";
import { agentData } from "@/lib/agent-data";

export function GET() {
  return new Response(renderLlmsTxt(agentData), { headers: MARKDOWN_HEADERS });
}
