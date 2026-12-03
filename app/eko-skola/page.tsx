import { MovedPage } from "@/app/components/moved-page";
import { siteRoutes } from "@/lib/site-routes";

export default function LegacyPage() {
  return <MovedPage href={siteRoutes.eco} label="Medjunarodna Eko-škola" />;
}
