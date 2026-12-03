import { MovedPage } from "@/app/components/moved-page";
import { siteRoutes } from "@/lib/site-routes";

export default function LegacyPage() {
  return <MovedPage href={siteRoutes.activities} label="Dodatne aktivnosti" />;
}
