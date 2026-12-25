import { notFound } from "next/navigation";
import { Event } from "../../../encounters";
import { events } from "../../../data";
import { pageMetadata } from "../../../metadata";

type Props = { params: Promise<{ id: string }> };

// Only the entries in data.ts exist; anything else is a real 404.
export const dynamicParams = false;
export function generateStaticParams() {
  return events.map(({ id }) => ({ id }));
}
export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const entry = events.find((x) => x.id === id);
  if (!entry) notFound();
  return pageMetadata(entry.title, entry.description);
}

export default function Page() {
  return <Event />;
}
