import { MovedPage } from "@/app/components/moved-page";
import { siteRoutes } from "@/lib/site-routes";
import { programs } from "@/app/data/programs";

export function generateStaticParams() {
  return programs.map(({ slug }) => ({ slug }));
}

export default async function LegacyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <MovedPage href={`${siteRoutes.programs}${encodeURIComponent(slug)}/`} label="Program" />;
}
