import follow from "../../../components/scroll-follow.module.css";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InnerPage, PageIntro } from "../../../components/inner-page";
import { Icon } from "../../../components/icons";
import { ProgramArt } from "../../../components/program-art";
import { ProgramCards } from "../../../components/program-cards";
import { ExperienceFeatures } from "../../../components/experience-features";
import { programs } from "../../../data/programs";
import { siteRoutes } from "../../../../lib/site-routes";
import shared from "../../../components/inner-page.module.css";
import styles from "./program.module.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return programs.map(({ slug }) => ({ slug }));
}

function findProgram(slug: string) {
  const program = programs.find(program => program.slug === slug);
  if (!program) notFound();
  return program;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const program = findProgram((await params).slug);
  const title = `${program.title} (${program.age}) | Vrtić Panoramica`;
  const description = `${program.label}, ${program.age}. ${program.description} Upoznajte pristup, ciljeve i primere aktivnosti programa.`;
  return { title, description, openGraph: { title, description, locale: "sr_RS", type: "website" } };
}

export default async function ProgramPage({ params }: Props) {
  const program = findProgram((await params).slug);
  return <InnerPage page="program">
    <PageIntro label={program.title} parent={{ label: "Vaspitno-obrazovni rad", href: siteRoutes.education }} eyebrow={`${program.label} · ${program.age}`} title={program.title}>{program.intro}</PageIntro>

    <section className={styles.overview} aria-labelledby="program-overview-title"><div className="container">
      <div className={`${styles.overviewCard} ${program.className}`} data-reveal>
        <div className={styles.illustration}><ProgramArt kind={program.art} /><span className="age-pill">{program.age}</span><span className="program-label">{program.label}</span></div>
        <div className={styles.overviewCopy}><span className="eyebrow">O programu</span><h2 id="program-overview-title">{program.heading}<span className="accent-dot">.</span></h2>{program.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}<a className="text-link" href="#aktivnosti">Zavirite u aktivnosti<Icon name="arrow" /></a></div>
      </div>

    </div></section>

    <section className={`${shared.section} ${shared.white}`} aria-labelledby="program-goals-title"><div className={`container ${styles.goalsGrid}`}>
      <div className={`${shared.copy} ${follow.lead}`} data-reveal><span className="eyebrow">Mali koraci, važni pomaci</span><h2 id="program-goals-title">Šta negujemo<br />kroz ovaj program<span className="accent-dot">.</span></h2><p>Pratimo dete i njegove mogućnosti. Podršku prilagodjavamo interesovanjima i ritmu, bez požurivanja i poredjenja.</p></div>
      <ul className={styles.goals}>{program.goals.map((goal, index) => <li key={goal} data-reveal><span className={styles.goalNumber} aria-hidden="true">0{index + 1}</span><span>{goal}</span><Icon name="check" /></li>)}</ul>
    </div></section>

    <section id="aktivnosti" className={`${shared.section} ${shared.sage}`} aria-labelledby="program-activities-title"><div className="container">
      <div className={shared.sectionHeading} data-reveal><div><span className="eyebrow">Igra koja otvara svet</span><h2 id="program-activities-title">Kako izgleda<br />naše istraživanje<span className="accent-dot">.</span></h2></div><p>Primeri aktivnosti za ovaj uzrast. Dečja pitanja i ideje daju im nove pravce svakog dana.</p></div>
      <div className={shared.valuesGrid}>{program.activities.map(activity => <article className={shared.valueCard} key={activity.title} data-reveal><span className={shared.valueIcon}><Icon name={activity.icon} /></span><h3>{activity.title}</h3><p>{activity.text}</p></article>)}</div>
    </div></section>

    <section className={`${shared.section} ${styles.familySection}`} aria-labelledby="program-family-title"><div className="container">
      <div className={styles.familyPanel} data-reveal><span className={styles.familyIcon}><Icon name="team" /></span><div className={shared.copy}><span className="eyebrow">Vrtić i porodica</span><h2 id="program-family-title">Zajedno pratimo<br />male, velike korake<span className="accent-dot">.</span></h2><p>{program.family}</p><Link className="text-link" href="/kontakt/">Razgovarajmo o vašem detetu<Icon name="arrow" /></Link></div></div>
    </div></section>

    <ExperienceFeatures />

    <section id="drugi-programi" className={`${shared.section} ${shared.white}`} aria-labelledby="other-programs-title"><div className="container">
      <div className={shared.sectionHeading} data-reveal><div><span className="eyebrow">Nastavite da istražujete</span><h2 id="other-programs-title">Drugi programi<span className="accent-dot">.</span></h2></div><p>Svaki uzrast donosi nova pitanja. Upoznajte i ostale delove našeg malog sveta.</p></div>
      <ProgramCards programs={programs.filter(other => other.slug !== program.slug)} className={styles.relatedGrid} />
      <div className={styles.backLink}><Link className="text-link" href={siteRoutes.education}>O našem vaspitno-obrazovnom radu<Icon name="arrow" /></Link></div>
    </div></section>
  </InnerPage>;
}
