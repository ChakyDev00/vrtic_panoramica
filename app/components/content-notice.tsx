export function ContentNotice({ error = false, children }: { error?: boolean; children?: React.ReactNode }) {
  return <p className="content-notice" role={error ? "status" : undefined}>
    {error ? "Sadržaj trenutno nije dostupan. Pokušajte ponovo malo kasnije." : children}
  </p>;
}
