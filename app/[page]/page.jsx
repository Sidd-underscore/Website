import { forbidden, notFound, redirect, unauthorized } from "next/navigation";
import { buildDirectory, findPage } from "@/lib/pages";

export function generateStaticParams() {
  return buildDirectory()
    .filter((page) => !page.hidden && page.path !== "/" + page.number)
    .map((page) => ({ page: String(page.number) }));
}

const SERVICE_TITLES = {
  401: "Sign-in required",
  403: "Access restricted",
};

export async function generateMetadata({ params }) {
  const { page } = await params;
  const entry = /^\d{3}$/.test(page) ? findPage(page) : undefined;
  return {
    title:
      SERVICE_TITLES[page] ??
      (entry && !entry.hidden ? entry.title : "Page not found"),
    robots: { index: false },
  };
}

export default async function NumberedPage({ params }) {
  const { page } = await params;

  if (page === "401") unauthorized();
  if (page === "403") forbidden();

  const entry = /^\d{3}$/.test(page) ? findPage(page) : undefined;
  if (!entry || entry.hidden) notFound();

  redirect(entry.path);
}
