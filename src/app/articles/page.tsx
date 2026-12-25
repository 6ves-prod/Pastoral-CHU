import { Articles } from "../../editorial";
import { pageMetadata } from "../../metadata";

// Rendered per request: the filters come from the address (?categorie=, ?q=).
export const dynamic = "force-dynamic";
export const metadata = pageMetadata("Articles et méditations");

export default function Page() {
  return <Articles />;
}
