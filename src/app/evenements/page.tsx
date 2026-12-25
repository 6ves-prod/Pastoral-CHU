import { Events } from "../../encounters";
import { pageMetadata } from "../../metadata";

export const metadata = pageMetadata("Événements et rencontres");

export default function Page() {
  return <Events />;
}
