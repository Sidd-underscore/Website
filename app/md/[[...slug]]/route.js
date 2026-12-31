import { renderMarkdown } from "@/lib/markdown/pages";
import { MARKDOWN_HEADERS } from "@/lib/markdown/request";

export async function GET(_request, context) {
  const { slug = [] } = await context.params;
  const { status, body } = renderMarkdown(`/${slug.join("/")}`);

  return new Response(body, {
    status,
    headers: {
      ...MARKDOWN_HEADERS,
      Vary: "Accept, rsc, next-router-state-tree, next-router-prefetch, next-router-segment-prefetch",
    },
  });
}
