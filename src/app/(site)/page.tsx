import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "./_components/PageShell";

export const metadata: Metadata = {
  title: "diag image: Diagnostic Insight at Upload Speed",
  description:
    "diag image gives U.S. clinicians a compliant place to stage studies before interpretation. Avoid version sprawl and keep annotations synchronized.",
  alternates: { canonical: "https://diagimage.com/" },
};

export default function HomePage() {
  return (
    <PageShell>
      <article className="landing">
        <section className="hero">
          <h1>diag image: Diagnostic Insight at Upload Speed</h1>
          <p>
            diag image gives U.S. clinicians, radiology coordinators, and imaging researchers a calm, compliant place to
            stage their studies before interpretation. By centering every workflow around a single upload hub, teams avoid
            version sprawl, keep annotations synchronized, and push data to specialists in minutes instead of days.
          </p>
          <Link className="hero-cta" href="/diage">
            Launch upload workspace
          </Link>
        </section>

        {[
          "Built exclusively for American healthcare environments, diag image respects HIPAA boundaries while smoothing the patient journey. Instead of juggling VPN drives, encrypted emails, and incomplete faxed forms, your team uploads through the platform, triggers automated quality checks, and keeps every artifact traceable while aligning with U.S. privacy expectations, consent flows, and payer documentation standards from the start.",
          "Each diag image submission flows through configurable review lanes. Night shifts can pre-triage STAT studies, flag anomalies, and invite sub-specialists without waiting for daytime coverage. Morning teams open the workspace to a ready-made queue that highlights what changed overnight. The shared context stored within diag image ensures radiologists pick up precisely where technologists left off, slashing clarification calls and rework.",
          "To keep rural clinics competitive, diag image compresses imaging runs into web-friendly packets while preserving diagnostic fidelity. You can compare historical scans side-by-side, capture how tissue density evolved, and package curated evidence for academic consults. Because the system maintains a pristine audit log, compliance officers confirm every access in seconds, even during accreditation audits.",
          "Emergency departments appreciate how diag image pairs urgent uploads with smart intake questions. By gathering triage notes, insurance IDs, and preliminary vitals at the point of submission, downstream partners receive context-rich packets. When specialists open the review console, the relevant story is already present, making it easier to prioritize complex trauma, stroke evaluations, or pediatric cases that cannot wait.",
          "diag image also supports longitudinal research. Investigators running multi-site studies configure the service to enforce protocol-specific naming conventions, contrast timing, and de-identification rules. Whether a trial runs for six months or six years, diag image keeps imaging metadata normalized so that statisticians and machine learning teams can trust their baselines. The same safeguards extend to community hospitals looking to benchmark outcomes against national registries.",
          "Streamlined collaboration is reinforced by diag image notifications. Instead of silent queues, specialists get real-time nudges when a file they follow changes status inside the dashboard. Consent managers receive alerts before access expires. Quality directors receive weekly digests that summarize how diag image is cutting repeat scans and reducing downtime.",
          "Standing up diag image inside your organization is refreshingly direct. Our team provides a U.S.-centric launch kit with workflow templates, SSO integrations, and secure archival options, then trains champions to tailor the environment for their modality mix. Because the platform remains cloud-native, administrators track uptime, storage, and usage analytics without learning another dashboard. Most customers deploy diag image in under three weeks.",
          "After go-live, diag image continues to evolve. Feedback loops monitor how radiologists tag cases, how nurses gather bedside notes, and how compliance teams audit interactions. When new reimbursement rules arrive, the application introduces templates that capture the right modifiers. When emerging modalities surface, diag image rolls out optimized compression profiles so technicians stay focused on patients. That cadence makes the service a reliable ally rather than another static portal.",
          "Your next step is simple: invite your care partners to experience diag image together. Upload a challenging series, annotate findings, and watch the platform harmonize the conversation across departments. From rural clinics to metropolitan research hospitals, diag image keeps the narrative intact and the pace humane. When every moment matters, the service keeps diagnostics moving forward with clarity and confidence.",
        ].map((paragraph, idx) => (
          <section key={idx} className="section">
            <p>{paragraph}</p>
          </section>
        ))}
      </article>
    </PageShell>
  );
}
