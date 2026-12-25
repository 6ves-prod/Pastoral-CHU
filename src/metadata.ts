import type { Metadata } from "next";

export const baseline =
  "Écouter la Parole, grandir ensemble et porter l’espérance au cœur du monde.";

export function pageMetadata(
  title: string,
  description = `${title}. ${baseline}`,
): Metadata {
  const full = `${title} · Pastorale`;
  return {
    title: { absolute: full },
    description,
    openGraph: {
      title: full,
      description,
      type: "website",
      images: ["/og.jpg"],
    },
  };
}
