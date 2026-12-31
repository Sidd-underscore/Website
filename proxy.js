import { NextResponse } from "next/server";
import {
  MARKDOWN_HEADERS,
  resolveMarkdownRequest,
} from "@/lib/markdown/request";

export const config = {
  matcher: ["/((?!_next/|md$|md/|api/).*)"],
};

const READ_ONLY_METHODS = ["GET", "HEAD"];

async function fetchMarkdown(url, method) {
  try {
    const rendered = await fetch(url, { headers: { Accept: "text/markdown" } });
    const isUsable = rendered.ok || rendered.status === 404;
    if (!isUsable) return null;

    const body = method === "HEAD" ? null : await rendered.text();
    return new Response(body, {
      status: rendered.status,
      headers: { ...MARKDOWN_HEADERS, Vary: "Accept" },
    });
  } catch {
    return null;
  }
}

function rewriteToMarkdown(url) {
  const response = NextResponse.rewrite(url);
  response.headers.set("Vary", "Accept");
  return response;
}

function continueToPage() {
  const response = NextResponse.next();
  response.headers.append("Vary", "Accept");
  return response;
}

export async function proxy(request) {
  const { method, nextUrl, headers } = request;
  const { wantsMarkdown, path } = resolveMarkdownRequest(
    nextUrl.pathname,
    headers.get("accept"),
  );
  if (!wantsMarkdown || !READ_ONLY_METHODS.includes(method)) {
    return continueToPage();
  }

  const markdownPath = path === "/" ? "/md" : `/md${path}`;
  const url = new URL(markdownPath, nextUrl.origin);
  return (await fetchMarkdown(url, method)) ?? rewriteToMarkdown(url);
}
