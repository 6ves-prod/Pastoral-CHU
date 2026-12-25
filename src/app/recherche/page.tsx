import { SearchPage } from "../../community";
import { pageMetadata } from "../../metadata";

// Rendered per request: the filters come from the address (?categorie=, ?q=).
export const dynamic = "force-dynamic";
export const metadata = pageMetadata("Recherche");

export default function Page() {
  return <SearchPage />;
}
