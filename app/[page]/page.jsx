import { forbidden, notFound, redirect, unauthorized } from "next/navigation";
import { directory } from "@/lib/pages";

const numberedPages = directory.filter((page) => !page.hidden);

function findPage(number) {
  return numberedPages.find((page) => String(page.number) === number);
}

export function generateStaticParams() {
  return numberedPages.map((page) => ({ page: String(page.number) }));
}

const SERVICE_TITLES = {
  401: "Sign-in required",
  403: "Access restricted",
};

export async function generateMetadata({ params }) {
  const { page } = await params;
  return {
    title: SERVICE_TITLES[page] ?? findPage(page)?.title ?? "Page not found",
    robots: { index: false },
  };
}

export default async function NumberedPage({ params }) {
  const { page } = await params;

  if (page === "401") unauthorized();
  if (page === "403") forbidden();

  const entry = findPage(page);
  if (!entry) notFound();

  redirect(entry.path);
}
