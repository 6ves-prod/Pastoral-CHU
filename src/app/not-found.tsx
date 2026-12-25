import { NotFound } from "../utility";
import { pageMetadata } from "../metadata";

export const metadata = pageMetadata("Page introuvable");

export default function Page() {
  return <NotFound />;
}
