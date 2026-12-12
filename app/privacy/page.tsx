import type { Metadata } from "next";
import Link from "next/link";
import { PageMasthead } from "@/components/ui/page-masthead";
import { Section } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "Demo privacy information",
  description: "How enquiries work in the Vagus Energy client preview.",
  robots: { index: false, follow: true },
};

export default function PrivacyPage() {
  return (
    <>
      <PageMasthead kicker="Client preview" title="Privacy in this demo" lead="This page explains the prototype’s form behavior. It is not the final production privacy policy." />
      <Section surface="light" label="Demo form information">
        <div className="max-w-3xl space-y-6 text-body leading-relaxed">
          <p>Use sample details to test the enquiry form. The demo confirmation does not send your details or create a booking. If you choose to prepare an email, the form creates a draft in your email app. You can review it before sending it yourself.</p>
          <p>Hosting may involve standard request logs. Links to external maps or shops open services with their own privacy practices.</p>
          <p>An approved privacy policy and the necessary data-handling controls must be in place before production integrations are enabled.</p>
          <Link href="/demo-info" className="inline-flex min-h-11 items-center text-accent">Read the full demo scope →</Link>
        </div>
      </Section>
    </>
  );
}
