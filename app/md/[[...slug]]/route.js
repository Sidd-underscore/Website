import { MARKDOWN_HEADERS, renderMarkdown } from "@/lib/agent-content.mjs";
import { agentData } from "@/lib/agent-data";

export async function GET(_request, context) {
  const { slug = [] } = await context.params;
  const { status, body } = renderMarkdown("/" + slug.join("/"), agentData);

  return new Response(body, {
    status,
    headers: {
      ...MARKDOWN_HEADERS,
      Vary: "Accept, rsc, next-router-state-tree, next-router-prefetch, next-router-segment-prefetch",
    },
  });
}
