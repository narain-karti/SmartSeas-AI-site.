import { LegalLayout } from '../components/LegalLayout';
import { BRAND } from '../data/aboutContent';

export function PrivacyPolicyPage() {
  return (
    <LegalLayout
      eyebrow="Legal & Privacy"
      title="Privacy Policy"
      lastUpdated="4 September 2025 (reference snapshot)"
      reviewBanner="This structured layout summarizes published Privacy Policy topics for SmartSeas AI Technology Solutions Pvt Ltd. Supply counsel-approved legal text before production publication."
      sections={[
        { id: 'overview', title: '1. Entity & Scope', content: <p>References legal entity <strong>{BRAND.legalName}</strong>. Privacy enquiries: <a className="font-semibold underline" href={`mailto:${BRAND.privacyEmail}`}>{BRAND.privacyEmail}</a>.</p> },
        { id: 'data', title: '2. Information Categories', content: <p>Published policy covers personal information, usage/device telemetry, uploaded operational documentation (manuals, defect logs, scans, images), communications, and optional voice inputs.</p> },
        { id: 'usage', title: '3. How Information Is Used', content: <p>Service operation, AI troubleshooting retrieval, predictive insights, authentication, customer support, safety/compliance improvement, and legal obligations. Policy states data is not sold or rented.</p> },
        { id: 'security', title: '4. Cloud & Security Practices', content: <p>References AWS or encrypted cloud environments, encryption in transit and at rest, role-based access controls, audit logging, and monitoring. Confirm hosting region and data residency options with legal counsel.</p> },
      ]}
    />
  );
}

export function PoshPolicyPage() {
  return (
    <LegalLayout
      eyebrow="Workplace Governance"
      title="POSH Policy"
      lastUpdated="13 November 2025 (reference snapshot)"
      reviewBanner="Note: The legacy smartseas.ai POSH page contained a misplaced privacy paragraph under its complaint procedure heading. Replace with counsel-approved POSH document text prior to launch."
      sections={[
        { id: 'scope', title: '1. Scope & Statute', content: <p>Cites India’s Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013 covering employees and work-related settings.</p> },
        { id: 'committee', title: '2. Internal Committee Contact', content: <p>Published contact address: <a className="font-semibold underline" href={`mailto:${BRAND.poshEmail}`}>{BRAND.poshEmail}</a>. Confirm current Internal Committee roster and Presiding Officer with HR/Legal.</p> },
        { id: 'process', title: '3. Complaint Process & Confidentiality', content: <p>Published reference notes three-month submission windows, inquiry timelines, confidentiality protections, anti-retaliation commitments, and annual reporting.</p> },
      ]}
    />
  );
}

export function TermsPage() {
  return (
    <LegalLayout
      eyebrow="Legal Terms"
      title="Terms & Conditions"
      lastUpdated="Legacy page dated 4 February 2024 (requires replacement)"
      reviewBanner="The legacy public Terms & Conditions page on smartseas.ai contains placeholder text ('[Company Name]') and unrelated family-budget copy. It is intentionally NOT reproduced here — insert counsel-approved Terms before launch."
      sections={[
        { id: 'pending', title: '1. Approved Terms Required', content: <p>SmartSeas AI legal counsel should supply current Terms of Service covering acceptable use, maritime decision-support disclaimers, intellectual property, liability limitations, and governing law.</p> },
        { id: 'contact', title: '2. Legal Enquiries', content: <p>Reach <a className="font-semibold underline" href={`mailto:${BRAND.email}`}>{BRAND.email}</a> for current contractual agreements.</p> },
      ]}
    />
  );
}

export function TrustCenterPage() {
  return (
    <LegalLayout
      eyebrow="Enterprise Trust"
      title="Trust Center"
      lastUpdated="Research snapshot: 22 December 2026"
      reviewBanner="Framework alignment statements are distinct from formal certifications. Verify exact certificate scope, SOC 2 Type I/II status, and audit dates with SmartSeas before enterprise procurement."
      sections={[
        { id: 'security', title: '1. Security Architecture', content: <p>Published Privacy & Why Us pages describe encrypted cloud hosting, TLS/at-rest encryption, role-based access control, audit logs, and monitoring.</p> },
        { id: 'frameworks', title: '2. Standards Alignment', content: <p>Public materials describe alignment with SOC 2, GDPR, and ISO/IEC 27001. Confirm current certificate scope and validity dates directly with SmartSeas.</p> },
        { id: 'human', title: '3. Human Oversight Commitment', content: <p>SmartSeas AI provides source-backed decision support. Qualified vessel engineers and masters retain responsibility for operational safety and verification against approved OEM procedures.</p> },
      ]}
    />
  );
}
