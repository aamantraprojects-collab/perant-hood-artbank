import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { LEGAL_INFO } from "@/lib/legalInfo";

export const metadata = {
  title: "Terms & Conditions | Parenthood ART Bank",
  description: "Terms for signing in to and using the Parenthood ART Bank portal."
};

const SECTIONS = [
  ["scope", "Scope and acceptance"],
  ["access", "Authorised access only"],
  ["security", "Account security and credential confidentiality"],
  ["use", "Permitted use and statutory compliance"],
  ["hospitals", "Responsibilities of hospitals and ART clinics"],
  ["audit", "Audit logging and monitoring"],
  ["ip", "Intellectual property and system availability"],
  ["liability", "Limitation of liability"],
  ["law", "Governing law and jurisdiction"],
  ["contact", "Contact"]
];

export default function TermsPage() {
  const info = LEGAL_INFO;
  return (
    <LegalPage title="Terms & Conditions" updated={info.termsUpdated} sections={SECTIONS}>
      <section id="scope">
        <h2>1. Scope and acceptance</h2>
        <p>
          These Terms &amp; Conditions (&quot;Terms&quot;) govern access to and use of the Parenthood ART Bank portal
          (parenthoodartbank.com), operated by {info.organisation} (Registration Number: {info.registrationNumber}),
          with its registered address at {info.address}, India. By signing in or using the portal, you agree to comply
          with these Terms and all applicable laws.
        </p>
      </section>

      <section id="access">
        <h2>2. Authorised access only</h2>
        <p>
          The portal is a private, invitation-only operational system. Access is limited strictly to provisioned accounts
          issued to authorised Parenthood ART Bank personnel, empaneled hospitals, ART clinics, and authorised clinic-chain
          officers. Public registration or unauthorised access is prohibited.
        </p>
      </section>

      <section id="security">
        <h2>3. Account security and credential confidentiality</h2>
        <ul>
          <li>User accounts are personal to the individual or authorised role provisioned and must not be shared, transferred, or used by any other person.</li>
          <li>You must safeguard your login credentials and immediately notify Parenthood ART Bank if you suspect unauthorised access, password compromise, or a change in staff authorisation (such as employee departure or role change).</li>
          <li>Parenthood ART Bank reserves the right to suspend, lock, or revoke any account immediately where security risks, policy breaches, or unauthorised activity are suspected.</li>
        </ul>
      </section>

      <section id="use">
        <h2>4. Permitted use and statutory compliance</h2>
        <p>
          Users may access and use the portal solely for legitimate Assisted Reproductive Technology (ART) banking,
          inventory management, order coordination, traceability, and statutory recordkeeping permitted under the
          Assisted Reproductive Technology (Regulation) Act, 2021 and its Rules.
        </p>
        <ul>
          <li><b>Confidentiality duty:</b> Users must maintain strict confidentiality of all donor, commissioning couple, recipient, screening, batch, and vial records in accordance with Section 21(e) of the ART (Regulation) Act, 2021.</li>
          <li><b>Prohibited actions:</b> Users must not scrape, bulk-export, copy, photograph, distribute, or disclose portal records outside authorised clinical or statutory workflows, nor attempt to bypass role-based access controls.</li>
        </ul>
      </section>

      <section id="hospitals">
        <h2>5. Responsibilities of hospitals and ART clinics</h2>
        <ul>
          <li>Hospitals, ART clinics, and their authorised users are solely responsible for the accuracy, completeness, authenticity, and lawful submission of all recipient couple information, clinical mappings, declarations, and uploaded PDFs or images entered into the portal.</li>
          <li>Hospitals and ART clinics remain independently responsible for obtaining all required patient/couple consents and complying with their own statutory obligations under the ART (Regulation) Act, 2021 and applicable Indian data protection laws.</li>
        </ul>
      </section>

      <section id="audit">
        <h2>6. Audit logging and monitoring</h2>
        <p>
          All sign-ins, failed login attempts, IP addresses, session details, document uploads/views, and record
          modifications are recorded in system audit logs for cybersecurity, internal governance, and regulatory inspection.
        </p>
      </section>

      <section id="ip">
        <h2>7. Intellectual property and system availability</h2>
        <p>
          All software interfaces, workflows, databases, compilations, and branding on the portal belong to Parenthood
          ART Bank or its licensors. While we strive to maintain reliable availability, the portal is provided on an
          operational &quot;as available&quot; basis without uninterrupted uptime guarantees.
        </p>
      </section>

      <section id="liability">
        <h2>8. Limitation of liability</h2>
        <p>
          To the maximum extent permitted by applicable law, Parenthood ART Bank shall not be liable for indirect,
          incidental, or consequential damages, or for errors, omissions, or clinical decisions arising from inaccurate
          data entered by third-party hospitals or ART clinics.
        </p>
      </section>

      <section id="law">
        <h2>9. Governing law and jurisdiction</h2>
        <p>
          These Terms are governed by the laws of India. Subject to applicable statutory forums, courts at S.A.S. Nagar
          (Mohali), Punjab shall have exclusive jurisdiction over disputes arising out of or relating to the portal.
        </p>
      </section>

      <section id="contact">
        <h2>10. Contact</h2>
        <p>
          For questions regarding these Terms &amp; Conditions, please contact Parenthood ART Bank
          at <a href={`mailto:${info.contactEmail}`}>{info.contactEmail}</a> or <a href={`tel:${info.grievancePhone.replace(/\s/g, "")}`}>{info.grievancePhone}</a>.
          How we handle personal data is explained in our <Link href="/privacy-policy">Privacy Policy</Link>.
        </p>
      </section>
    </LegalPage>
  );
}
