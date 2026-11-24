import Link from "next/link";
import type { CSSProperties } from "react";
import { Icon } from "./icons";
import { ProgramArt } from "./program-art";
import { programHref, type Program } from "../data/programs";

export function ProgramCards({ programs, className = "" }: { programs: Program[]; className?: string }) {
  return <div className={`program-grid ${className}`}>{programs.map((program, index) =>
    <article className={`program-card ${program.className}`} key={program.slug} data-reveal style={{ "--reveal-delay": `${index * 80}ms` } as CSSProperties}>
      <span className="age-pill">{program.age}</span>
      <ProgramArt kind={program.art} />
      <span className="program-label">{program.label}</span>
      <h3>{program.title}</h3>
      <p>{program.description}</p>
      <Link className="text-link program-card-link" href={programHref(program)}>O programu<span className="sr-only">: {program.title}, {program.age}</span><Icon name="arrow" /></Link>
    </article>
  )}</div>;
}
