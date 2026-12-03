"use client";

import Link from "next/link";

export default function NewsError({ reset }: { reset: () => void }) {
  return <main className="container" style={{ paddingBlock: 100 }}>
    <h1>Priča trenutno nije dostupna</h1>
    <p>Pokušajte ponovo malo kasnije.</p>
    <button type="button" className="button button-primary" onClick={reset}>Pokušajte ponovo</button>
    <p><Link href="/zivot-u-vrticu/aktuelnosti/">Nazad na aktuelnosti</Link></p>
  </main>;
}
