import { MARKDOWN_MEDIA_TYPE, renderMarkdown } from "@/lib/agent-content.mjs";
import { getAgentData } from "@/lib/agent-data";

export async function GET(_request, context) {
  const { slug } = await context.params;
  const path = "/" + (slug ?? []).join("/");
  const { status, body } = renderMarkdown(path, getAgentData());

  return new Response(body, {
    status,
    headers: {
      "Content-Type": MARKDOWN_MEDIA_TYPE,
      "Content-Disposition": "inline",
      Vary: "Accept, rsc, next-router-state-tree, next-router-prefetch, next-router-segment-prefetch",
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  });
}
