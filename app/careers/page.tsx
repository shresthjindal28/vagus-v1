import type { Metadata } from "next";
import { routes, contactWithContext } from "@/lib/routes";
import { ButtonLink } from "@/components/ui/button";
import { Section } from "@/components/ui/primitives";
import { PageMasthead } from "@/components/ui/page-masthead";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Engineering roles at Vagus Energy — design, commissioning and grid integration across Victoria.",
  alternates: { canonical: routes.careers },
};

export default function CareersPage() {
  return (
    <>
      <PageMasthead
        kicker="Careers"
        title="Real problems, measured outcomes."
        lead="We hire engineers who want to see a system through from load profile to monitoring data — not to hand it over at the drawing stage."
        index="06 / Join us"
        imageLabel="Engineering Consulting"
      />

      <Section surface="light" data-treatment="F" label="Expressions of interest">
        <div className="flex flex-col items-start justify-between gap-8 border-t border-hairline pt-12 lg:flex-row lg:items-end">
          <h2 className="max-w-[20ch] text-display-3">
            Tell us what you do.
          </h2>
          <ButtonLink href={contactWithContext("careers")} size="lg">
            Register your interest
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
