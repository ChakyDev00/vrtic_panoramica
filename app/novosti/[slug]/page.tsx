import { MovedPage } from "@/app/components/moved-page";
import { siteRoutes } from "@/lib/site-routes";
import { getNewsContent } from "@/lib/sanity/content";

export async function generateStaticParams() {
  const { data, error } = await getNewsContent();
  if (error) throw new Error("Cannot prepare legacy news routes while Sanity is unavailable.");
  return data.map(({ slug }) => ({ slug }));
}

export default async function LegacyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <MovedPage href={`${siteRoutes.news}${encodeURIComponent(slug)}/`} label="Aktuelnosti iz vrtića" />;
}
