import { forbidden, redirect, unauthorized } from "next/navigation";
import { directory } from "@/lib/pages";

export const dynamicParams = false;

export function generateStaticParams() {
  return directory
    .filter((page) => page.path !== "/404")
    .map((page) => ({ page: String(page.number) }));
}

async function findPage(params) {
  const { page: number } = await params;
  return directory.find((page) => String(page.number) === number);
}

export async function generateMetadata({ params }) {
  const { title } = await findPage(params);
  return { title, robots: { index: false } };
}

export default async function NumberedPage({ params }) {
  const { number, path } = await findPage(params);

  if (number === 401) unauthorized();
  if (number === 403) forbidden();

  redirect(path);
}
