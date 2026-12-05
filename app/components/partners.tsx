"use client";

import { partners } from "../data/partners";
import Image from "./site-image";
import styles from "./partners.module.css";

export function Partners() {
  return (
    <section id="saradnici" className={styles.section} aria-labelledby="partners-title">
      <div className="container">
        <div className={`center-heading ${styles.heading}`}>
          <span className="eyebrow">Zajedno za srećno detinjstvo</span>
          <h2 id="partners-title">Naši saradnici<span className="accent-dot">.</span></h2>
        </div>
        <div className={styles.rail}>
          <div
            id="partners-list"
            className={styles.viewport}
            onFocusCapture={event => {
              if (event.target.matches(":focus-visible")) {
                event.target.scrollIntoView({ block: "nearest", inline: "nearest" });
              }
            }}
            onBlurCapture={event => {
              if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.scrollLeft = 0;
            }}
          >
            <div className={styles.track}>
              {[false, true].map(copy => (
                <ul className={styles.group} key={String(copy)} aria-label={copy ? undefined : "Saradnici Panoramice"} aria-hidden={copy || undefined}>
                  {partners.map(partner => {
                    const label = [partner.name, partner.description].filter(Boolean).join(" – ");
                    const content = partner.logo ? (
                      <Image
                        className={styles.logo}
                        src={partner.logo.src}
                        alt={copy || partner.href ? "" : label}
                        width={partner.logo.width}
                        height={partner.logo.height}
                        sizes="180px"
                        draggable={false}
                      />
                    ) : <span className={styles.name}>{partner.name}</span>;

                    return (
                      <li className={styles.item} key={partner.id} data-partner={partner.id}>
                        {partner.href ? (
                          <a
                            className={styles.partner}
                            href={partner.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            tabIndex={copy ? -1 : undefined}
                            aria-label={copy ? undefined : `${label} (otvara se u novoj kartici)`}
                          >
                            {content}
                          </a>
                        ) : <div className={styles.partner}>{content}</div>}
                      </li>
                    );
                  })}
                </ul>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
