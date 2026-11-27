import type { Metadata } from "next";
import Image from "../components/site-image";
import { InnerPage, PageIntro, Underline } from "../components/inner-page";
import { Careers } from "./careers";
import { Icon } from "../components/icons";
import { teamGroups } from "../data/team";
import styles from "../components/inner-page.module.css";

export const metadata: Metadata = { title: "Naš tim | Vrtić Panoramica", description: "Upoznajte vaspitače i stručne saradnike Panoramice i saznajte kako možete postati deo našeg tima." };
export default function TeamPage() {
  return <InnerPage page="team">
    <PageIntro label="Naš tim" eyebrow="Ljudi koji prate male, velike korake" title={<>Velika podrška.<br /><Underline>Blizu svakom detetu</Underline></>}>Vaspitači, pedagog, psiholog, logoped i doktor povezuju znanja i pažnju u podršci detetu i porodici.</PageIntro>
    <div id="predstavljanje-zaposlenih">
    <section id="tim" className={`${styles.section} ${styles.sage}`} aria-labelledby="team-title"><div className="container">
      <div className={styles.sectionHeading} data-reveal><div><span className="eyebrow">Naš tim</span><h2 id="team-title">Velika podrška<br />za male ljude<span className="accent-dot">.</span></h2></div><p>Iza svakog ohrabrenja je tim koji sluša, razume i prati razvoj deteta.</p></div>
      
      <div className={styles.teamGroups}>{teamGroups.map(group => <section id={`tim-${group.id}`} className={styles.teamGroup} key={group.id} aria-labelledby={`tim-${group.id}-title`}>
        <div className={group.id === "logopedi" ? styles.professionPanel : undefined}>
        <div className={styles.professionHeader} data-reveal><span className={styles.professionIcon}><Icon name={group.icon} /></span><div><h3 id={`tim-${group.id}-title`}>{group.profession}</h3><p>{group.text}</p></div></div>
        {group.support && <ul className={styles.professionSupport} aria-label={`Podrška: ${group.profession}`}>
          {group.support.map(item => <li className={styles.supportCard} key={item.title} data-reveal>
            <div className={styles.supportCardHeading}><span className={styles.supportIcon}><Icon name={item.icon} /></span><span className={styles.supportLabel}>{item.label}</span></div>
            <h4>{item.title}</h4><p>{item.text}</p>
          </li>)}
        </ul>}
        </div>
        {group.members.length > 0 && <ul className={styles.teamMembers} aria-label={`Zaposleni: ${group.profession}`}>{group.members.map(member => <li className={styles.teamMember} key={member.name} data-reveal><div className={styles.memberPhoto}><Image src={member.photo} alt={`Portret: ${member.name}`} fill sizes="(max-width: 480px) 35vw, (max-width: 1050px) 17vw, 140px" style={{ objectPosition: member.photoPosition ?? "50% 30%" }} /></div><div className={styles.memberInfo}><h4>{member.name}</h4><span className={styles.memberTitle}>{member.title}</span><p>{member.text}</p></div></li>)}</ul>}
      </section>)}</div>
    </div></section>
    </div>
    <Careers />
  </InnerPage>;
}
