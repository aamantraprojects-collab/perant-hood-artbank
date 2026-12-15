import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { LEGAL_INFO } from "@/lib/legalInfo";

export const metadata = {
  title: "Cookie & Browser Storage Notice | Parenthood ART Bank",
  description: "How the Parenthood ART Bank portal uses browser storage."
};

export default function CookieNoticePage() {
  return (
    <LegalPage title="Cookie & Browser Storage Notice" updated={LEGAL_INFO.cookiesUpdated}>
      <section>
        <h2>1. What this notice covers</h2>
        <p>
          This Cookie &amp; Browser Storage Notice explains how the Parenthood ART Bank portal (parenthoodartbank.com)
          uses browser storage and technical request mechanisms when you sign in and use the system.
        </p>
      </section>

      <section>
        <h2>2. Strictly necessary storage only</h2>
        <ul>
          <li><b>Essential authentication and state:</b> The portal uses strictly necessary browser storage solely to maintain your authenticated login session and basic session state (such as user name and assigned role) while you navigate pages.</li>
          {/* Matches src/lib/api.js: the token is in sessionStorage, name and role in localStorage. */}
          <li><b>Automatic clearing:</b> Your sign-in token is kept in session storage and is cleared when you sign out or close the browser. Your name and assigned role are removed when you sign out.</li>
          <li><b>No tracking or advertising cookies:</b> We do not use advertising cookies, marketing pixels, analytics trackers, or cross-site behavioural profiling technologies.</li>
        </ul>
      </section>

      <section>
        <h2>3. Content delivery resources</h2>
        <p>
          Certain interface stylesheets and icons are loaded via the jsDelivr content delivery network. When your browser
          requests those static assets, standard technical connection metadata (such as your IP address and browser
          user-agent) may be received by the network provider solely to deliver the files.
        </p>
      </section>

      <section>
        <h2>4. Managing browser storage</h2>
        <p>
          Because browser storage is strictly required for authentication and security on this private portal, disabling
          or blocking browser storage/cookies may prevent you from signing in or using portal features.
        </p>
        <p>See also our <Link href="/privacy-policy">Privacy Policy</Link> and <Link href="/terms">Terms &amp; Conditions</Link>.</p>
      </section>
    </LegalPage>
  );
}
