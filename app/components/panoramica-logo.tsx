import Image from "./site-image";
import styles from "./panoramica-logo.module.css";

/** Show only Panoramica's artwork from the original combined logo. */
export function PanoramicaLogo({ preload = false }: { preload?: boolean }) {
  return (
    <span className={styles.logo}>
      <Image
        className={styles.artwork}
        src="/images/logo-transparent.png"
        alt="Panoramica — lepši pogled na detinjstvo"
        width={1047}
        height={279}
        preload={preload}
      />
    </span>
  );
}
