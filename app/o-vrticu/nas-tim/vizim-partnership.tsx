import Image from "../../components/site-image";
import { Icon } from "../../components/icons";
import styles from "./vizim-partnership.module.css";

export function VizimPartnership() {
  return <div className={styles.partnership} data-reveal>
    <div className={styles.logo}>
      <Image src="/images/vizim-logo.png" alt="Dom zdravlja Vizim" width={500} height={188} sizes="(max-width: 480px) 60vw, 260px" />
    </div>
    <div className={styles.copy}>
      <span className="eyebrow">Naš partner u brizi o deci</span>
      <h4>Dom zdravlja Vizim</h4>
      <p>U saradnji sa Domom zdravlja <a href="https://www.vizim.co.rs/" target="_blank" rel="noopener noreferrer"><strong>Vizim</strong><span className="sr-only"> (otvara se u novoj kartici)</span></a>, stručno lice pedijatrije dolazi jednom nedeljno u naš vrtić.</p>
      <p>Organizujemo redovne godišnje specijalističke preglede, gde nam dolaze fizijatri i stomatolozi koji vode računa o zdravlju dece i njihovom napretku u rastu i razvijanju.</p>
      <a className="text-link" href="https://www.vizim.co.rs/" target="_blank" rel="noopener noreferrer">Posetite sajt Doma zdravlja Vizim<span className="sr-only"> (otvara se u novoj kartici)</span><Icon name="arrow" /></a>
    </div>
  </div>;
}
