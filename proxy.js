import { NextResponse } from "next/server";

import {
  MARKDOWN_MEDIA_TYPE,
  resolveMarkdownRequest,
} from "@/lib/agent-content.mjs";

export const config = {
  matcher: ["/((?!_next/|md$|md/|api/).*)"],
};

const MARKDOWN_ROUTE = "/md";

const MARKDOWN_HEADERS = {
  "Content-Type": MARKDOWN_MEDIA_TYPE,
  "Content-Disposition": "inline",
  Vary: "Accept",
  "Cache-Control": "public, max-age=0, must-revalidate",
};

export async function proxy(request) {
  const { markdown, path } = resolveMarkdownRequest(
    request.nextUrl.pathname,
    request.headers.get("accept"),
  );

  const readOnly = request.method === "GET" || request.method === "HEAD";

  if (markdown && readOnly) {
    const target = new URL(
      path === "/" ? MARKDOWN_ROUTE : MARKDOWN_ROUTE + path,
      request.nextUrl.origin,
    );

    try {
      const rendered = await fetch(target, {
        headers: { Accept: "text/markdown" },
      });

      if (rendered.ok || rendered.status === 404) {
        return new Response(
          request.method === "HEAD" ? null : await rendered.text(),
          { status: rendered.status, headers: MARKDOWN_HEADERS },
        );
      }
    } catch {}

    const rewritten = NextResponse.rewrite(target);
    rewritten.headers.set("Vary", "Accept");
    return rewritten;
  }

  const response = NextResponse.next();
  response.headers.append("Vary", "Accept");
  return response;
}
