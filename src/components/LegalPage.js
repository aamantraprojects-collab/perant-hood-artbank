import Link from "next/link";

export const LEGAL_LINKS = [
  ["/terms", "Terms & Conditions"],
  ["/privacy-policy", "Privacy Policy"],
  ["/cookie-notice", "Cookie Notice"]
];

// Shared frame for the public legal pages: Terms & Conditions, Privacy Policy and Cookie Notice.
export function LegalPage({ title, updated, sections, children }) {
  return (
    <main className="legal-page">
      <header className="legal-header">
        <Link href="/login" className="legal-brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/images/parenthood-art-bank-logo1.png" alt="" />
          <span>Parenthood <b>ART Bank</b></span>
        </Link>
        <Link href="/login" className="btn btn-sm btn-outline-primary">Sign in</Link>
      </header>

      <article className="legal-card">
        <p className="legal-kicker">Legal</p>
        <h1>{title}</h1>
        <p className="legal-updated">Last updated: {updated}</p>
        {sections && (
          <nav className="legal-toc" aria-label="Contents">
            <ol>{sections.map(([id, label]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}</ol>
          </nav>
        )}
        {children}
      </article>

      <footer className="legal-footer">
        {LEGAL_LINKS.map(([href, label]) => <span key={href}><Link href={href}>{label}</Link> · </span>)}
        © {new Date().getFullYear()} Parenthood ART Bank. All rights reserved.
      </footer>
    </main>
  );
}
