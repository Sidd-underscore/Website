import { renderLlmsTxt } from "@/lib/markdown/llms-txt";
import { MARKDOWN_HEADERS } from "@/lib/markdown/request";

export function GET() {
  return new Response(renderLlmsTxt(), { headers: MARKDOWN_HEADERS });
}
