import { publicMetadata } from "@/lib/public-metadata";
import Link from "next/link";
import {
  LegalPage,
  type LegalSection,
} from "@/components/landing/legal-page";
import { site } from "@/lib/site";

export const metadata = publicMetadata(
  "Privacy Policy",
  "How RoofX collects, uses, and protects information.",
  "/privacy",
);

const sections: LegalSection[] = [
  {
    id: "overview",
    title: "Overview",
    body: (
      <p>
        This policy explains how {site.legalName} (&ldquo;we&rdquo;,
        &ldquo;us&rdquo;) collects, uses, and protects information when you
        visit our website or use the {site.name} platform. By using {site.name},
        you agree to the practices described here.
      </p>
    ),
  },
  {
    id: "information-we-collect",
    title: "Information we collect",
    body: (
      <>
        <p>
          We collect information you provide and information generated when you
          use the service:
        </p>
        <ul>
          <li>
            <strong>Account details</strong> such as your name, email address,
            company, and role.
          </li>
          <li>
            <strong>Business data</strong> you add to the platform, including
            leads, customers, projects, proposals, schedules, and invoices.
          </li>
          <li>
            <strong>Billing details</strong> handled by our payment provider. We
            do not store full card numbers.
          </li>
          <li>
            <strong>Usage data</strong> such as device, browser, and pages
            visited, used to keep the service running and improve it.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "how-we-use-information",
    title: "How we use information",
    body: (
      <ul>
        <li>To provide, maintain, and secure the {site.name} platform.</li>
        <li>To process subscriptions, payments, and account requests.</li>
        <li>
          To send service messages, such as account, billing, and security
          notices.
        </li>
        <li>
          To understand usage and improve features, including AI assistance.
        </li>
        <li>To meet legal obligations and enforce our terms.</li>
      </ul>
    ),
  },
  {
    id: "ai-features",
    title: "AI features",
    body: (
      <p>
        Features such as Roof Copilot / AI and training tools may process the
        content you submit to generate responses. When Roof Copilot / AI
        prepares an action for you, such as creating an appointment, you can
        approve or cancel it before it is carried out. Some AI and voice
        features rely on trusted third-party providers that process data on our
        behalf.
      </p>
    ),
  },
  {
    id: "sharing",
    title: "How we share information",
    body: (
      <>
        <p>We do not sell your personal information. We share it only:</p>
        <ul>
          <li>
            With service providers that help us run the platform, such as
            hosting, payments, email, and AI providers.
          </li>
          <li>
            With people you choose to share with, such as homeowners viewing a
            project link or subcontractors you invite.
          </li>
          <li>
            When required by law, or to protect the rights and safety of our
            users and the public.
          </li>
          <li>
            As part of a merger, acquisition, or sale of assets, with notice
            where required.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "security-retention",
    title: "Security and retention",
    body: (
      <p>
        We use reasonable technical and organizational safeguards to protect
        your information. No system is completely secure, so we cannot guarantee
        absolute security. We keep information for as long as your account is
        active or as needed to provide the service and meet legal obligations.
      </p>
    ),
  },
  {
    id: "your-choices",
    title: "Your rights and choices",
    body: (
      <p>
        Depending on where you live, you may have the right to access, correct,
        export, or delete your personal information, and to object to certain
        processing. Account owners can update most information in their
        settings. To make a request, <Link href="/contact">contact us</Link>.
      </p>
    ),
  },
  {
    id: "cookies",
    title: "Cookies",
    body: (
      <p>
        We use cookies and similar technologies to keep you signed in, remember
        preferences, and understand how the site is used. You can control
        cookies through your browser settings; some features may not work
        without them.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: (
      <p>
        We may update this policy from time to time. When we do, we will revise
        the &ldquo;Last updated&rdquo; date and, for material changes, provide
        additional notice.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact",
    body: (
      <p>
        Questions about this policy? Email{" "}
        <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a> or use
        our <Link href="/contact">contact page</Link>.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title={
        <>
          Privacy <span className="text-brand">policy.</span>
        </>
      }
      description="How we collect, use, and protect your information."
      sections={sections}
    />
  );
}
