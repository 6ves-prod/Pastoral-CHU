import { notFound } from "next/navigation";
import { Father } from "../../../community";
import { authors } from "../../../data";
import { pageMetadata } from "../../../metadata";

type Props = { params: Promise<{ id: string }> };

// Only the entries in data.ts exist; anything else is a real 404.
export const dynamicParams = false;
export function generateStaticParams() {
  return authors.map(({ id }) => ({ id }));
}
export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const entry = authors.find((x) => x.id === id);
  if (!entry) notFound();
  return pageMetadata(entry.name, entry.bio);
}

export default function Page() {
  return <Father />;
}
