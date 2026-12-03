"use client";

import Link from "next/link";
import { useEffect } from "react";

// Static hosting cannot send HTTP redirects. Keep old bookmarks and fragments working.
export function MovedPage({ href, label }: { href: string; label: string }) {
  useEffect(() => {
    window.location.replace(`${process.env.NEXT_PUBLIC_BASE_PATH || ""}${href}${window.location.search}${window.location.hash}`);
  }, [href]);

  return <main className="container section">
    <h1>{label}</h1>
    <p>Stranica je preseljena. <Link className="text-link" href={href}>Otvorite stranicu na novoj adresi</Link></p>
  </main>;
}
