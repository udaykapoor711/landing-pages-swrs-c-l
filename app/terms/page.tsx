import { publicMetadata } from "@/lib/public-metadata";
import Link from "next/link";
import {
  LegalPage,
  type LegalSection,
} from "@/components/landing/legal-page";
import { site } from "@/lib/site";

export const metadata = publicMetadata(
  "Terms of Service",
  "The terms that apply when you use RoofX.",
  "/terms",
);

const sections: LegalSection[] = [
  {
    id: "acceptance",
    title: "Acceptance of terms",
    body: (
      <p>
        These terms govern your use of the {site.name} website and platform,
        provided by {site.legalName}. By creating an account or using the
        service, you agree to these terms. If you use {site.name} on behalf of a
        company, you confirm you are authorized to accept them for that company.
      </p>
    ),
  },
  {
    id: "accounts",
    title: "Accounts and access",
    body: (
      <ul>
        <li>
          You must provide accurate information and keep your login credentials
          secure.
        </li>
        <li>
          Account owners are responsible for the employees and subcontractors
          they invite and the permissions they grant.
        </li>
        <li>
          Let us know promptly if you suspect unauthorized access to your
          account.
        </li>
      </ul>
    ),
  },
  {
    id: "subscriptions",
    title: "Subscriptions and billing",
    body: (
      <ul>
        <li>
          Paid plans are billed in advance on a monthly or yearly basis, as
          selected at checkout.
        </li>
        <li>
          Plans renew automatically until canceled. You can change or cancel
          your plan from your billing settings.
        </li>
        <li>
          Fees are non-refundable except where required by law or stated
          otherwise in writing.
        </li>
        <li>
          We may change pricing with advance notice; changes apply from your
          next billing period.
        </li>
      </ul>
    ),
  },
  {
    id: "your-data",
    title: "Your data",
    body: (
      <p>
        You keep ownership of the data you add to {site.name}. You grant us the
        rights needed to host, process, and display that data to provide the
        service. You are responsible for having the right to use any customer
        information you upload. See our{" "}
        <Link href="/privacy">Privacy Policy</Link> for details.
      </p>
    ),
  },
  {
    id: "acceptable-use",
    title: "Acceptable use",
    body: (
      <>
        <p>You agree not to:</p>
        <ul>
          <li>
            Use the service for anything unlawful, harmful, or fraudulent.
          </li>
          <li>
            Attempt to access accounts or data that are not yours, or disrupt
            the platform.
          </li>
          <li>
            Reverse engineer, resell, or copy the service except as allowed by
            law.
          </li>
          <li>
            Upload malicious code or content that infringes the rights of
            others.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "ai-features",
    title: "AI features",
    body: (
      <p>
        AI features, including Roof Copilot, provide suggestions that may
        be incomplete or inaccurate. Review responses and suggested actions
        before relying on them or confirming them. You remain responsible for
        decisions made using AI output.
      </p>
    ),
  },
  {
    id: "availability",
    title: "Service availability",
    body: (
      <p>
        We work to keep {site.name} available and reliable, but the service is
        provided &ldquo;as is&rdquo; and may occasionally be interrupted for
        maintenance or reasons outside our control. Features may change as the
        product evolves.
      </p>
    ),
  },
  {
    id: "liability",
    title: "Limitation of liability",
    body: (
      <p>
        To the extent permitted by law, {site.legalName} is not liable for
        indirect, incidental, or consequential damages, or for lost profits or
        data. Our total liability for any claim is limited to the fees you paid
        in the twelve months before the claim.
      </p>
    ),
  },
  {
    id: "termination",
    title: "Termination",
    body: (
      <p>
        You may stop using {site.name} at any time. We may suspend or end access
        if these terms are violated or if required by law. On termination, you
        may request an export of your data within a reasonable period.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to these terms",
    body: (
      <p>
        We may update these terms from time to time. We will revise the
        &ldquo;Last updated&rdquo; date and give notice of material changes.
        Continued use after changes take effect means you accept the updated
        terms.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact",
    body: (
      <p>
        Questions about these terms? Email{" "}
        <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a> or use
        our <Link href="/contact">contact page</Link>.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title={
        <>
          Terms of <span className="text-brand-strong">service.</span>
        </>
      }
      description="The terms that apply when you use RoofX."
      sections={sections}
    />
  );
}
