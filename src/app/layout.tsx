import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "../styles.css";
import "../editorial.css";
import "../encounters.css";
import "../events-orbit.css";
import "../community.css";
import "../home-revision.css";
import "../home-compact.css";
import "../ribbon.css";
import "../event-rail.css";
import "../footer-revision.css";
import "../motion-design.css";
import { Shell } from "../Shell";
import { baseline } from "../metadata";

export const metadata: Metadata = {
  title: "Pastorale · Une foi vivante",
  description: baseline,
  // Demonstration content: keep search engines out until it is validated.
  robots: { index: false, follow: false },
  icons: { icon: "/pastorale.svg", apple: "/apple-touch-icon.png" },
};
export const viewport: Viewport = { themeColor: "#800000" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <head>
        {["Medium", "Italic"].map((face) => (
          <link
            key={face}
            rel="preload"
            href={`/fonts/CormorantGaramond-${face}.woff2`}
            as="font"
            type="font/woff2"
            crossOrigin="anonymous"
          />
        ))}
      </head>
      <body>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
