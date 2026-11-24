import Link from "next/link";
import Image from "./site-image";
import { Icon } from "./icons";

export function ClilArt() {
  return <div className="clil-art" aria-hidden="true"><span className="bubble bubble-hello">Hello!<span>✦</span></span><span className="bubble bubble-zdravo">Zdravo!</span><span className="clil-dots">a b c</span></div>;
}

export function EcoSchoolFeature({ id = "eko-skola", titleId = "eco-title", headingLevel = 3 }: { id?: string; titleId?: string; headingLevel?: 2 | 3 }) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return <article id={id} className="learning-feature" aria-labelledby={titleId}>
    <div className="eco-art"><Image src="/images/eco-schools-logo.png" alt="Eco-Schools" width={500} height={500} sizes="110px" /></div>
    <div className="learning-copy"><span className="eyebrow">Male navike, velika promena</span><Heading id={titleId}>Međunarodna<br />Eko-škola.</Heading><p>Nosilac smo sertifikata međunarodne Eko-škole. Kroz igru učimo da čuvamo prirodu i brinemo o svom okruženju.</p></div>
    <Link className="text-link" href="/eko-skola/">O našoj Eko-školi<Icon name="arrow" /></Link>
  </article>;
}

/** Shared CLIL and Eco-School overview used on the home, about and program pages. */
export function LearningFeatures({ headingLevel = 3 }: { headingLevel?: 2 | 3 }) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return <div id="clil" className="clil-banner" data-reveal>
    <article className="learning-feature" aria-labelledby="clil-title">
      <ClilArt />
      <div className="learning-copy"><span className="eyebrow">Mali razgovori, nova otkrića</span><Heading id="clil-title">Engleski kroz igru.<br />Svet kroz iskustvo.</Heading><p>Kroz CLIL pristup, jezik je deo istraživanja, aktivnosti i sadržaja koji su deci bliski.</p></div>
      <Link className="text-link" href="/clil/">Šta je CLIL?<Icon name="arrow" /></Link>
    </article>
    <EcoSchoolFeature headingLevel={headingLevel} />
  </div>;
}
