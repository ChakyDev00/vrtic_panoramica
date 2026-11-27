import type { Metadata } from "next";
import { MoreExperiencePage } from "../../components/more-experience-page";
import { moreExperiencePages } from "../../data/more-experiences";

const library = moreExperiencePages.find(item => item.id === "biblioteka")!;

export const metadata: Metadata = {
  title: `${library.label} | Vrtić Panoramica`,
  description: library.introduction,
};

export default function LibraryPage() {
  return <MoreExperiencePage experience={library} />;
}
