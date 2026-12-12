import type { Metadata } from "next";
import { site } from "@/lib/content/site";
import { routes, contactWithContext } from "@/lib/routes";
import { ButtonLink } from "@/components/ui/button";
import { Section } from "@/components/ui/primitives";
import { PageMasthead } from "@/components/ui/page-masthead";
import { FaqList } from "@/components/faq-list";

export const metadata: Metadata = {
  title: { absolute: "Solar, Battery & EV Charging FAQs | Vagus Energy" },
  description:
    "Answers about Australian solar and batteries, from picking an installer and understanding payback to getting your system connected and looking after it.",
  alternates: { canonical: routes.faq },
};

const questions = [
  {
    title: "Planning and installation",
    faqs: [
      {
        question: "How long does an installation take?",
        answer: "Timing depends on the size of the installation, the condition of the site, equipment availability and any approvals. Ask for separate estimates for the work on site and the time from your assessment to switch-on.",
      },
      {
        question: "How do I choose a solar installer in Australia?",
        answer: "Check the installer’s electrical licence and relevant solar or battery accreditation. Get a written scope and ask who handles network approval, installation, warranties and aftercare.",
      },
      {
        question: "How long does solar grid approval take?",
        answer: "Connection timing depends on the electricity distributor, the capacity you propose to connect and whether the site needs extra assessment. Ask when the application will be lodged and whether the distributor has set an export limit.",
      },
      {
        question: "Do you handle rebates and paperwork?",
        answer: "Start by checking eligibility through the relevant rebate or certificate program. Ask which documents are needed, who is responsible for submitting them and how any incentive will appear on your quote.",
      },
      {
        question: "Are your figures quotes or estimates?",
        answer: "A site-specific quote accounts for the roof, switchboard, equipment and connection requirements. When comparing estimates, check which of those costs are already included.",
      },
    ],
  },
  {
    title: "Solar, storage and EV charging",
    faqs: [
      {
        question: "How long does commercial solar take to pay back?",
        answer: "Payback depends on the installed cost, how much solar energy you use on site and what you pay for electricity today. Ask for a calculation based on your actual usage data and tariff.",
      },
      {
        question: "Is solar worth it for farms?",
        answer: "It depends on when you use power. Compare generation with demand from pumps, refrigeration and other equipment through the year, along with your tariffs and connection limits.",
      },
      {
        question: "How do batteries reduce demand charges?",
        answer: "On a demand-based tariff, a battery can discharge when the site draws the most power. This can reduce the measured grid demand that determines the charge, provided the battery can cover the relevant interval.",
      },
      {
        question: "How do I install EV charging at work?",
        answer: "Identify who needs to charge, how long vehicles stay and whether you need billing or access controls. Have a licensed electrician assess the site’s available capacity and whether chargers need to share power.",
      },
      {
        question: "Can I add a battery or EV charger later?",
        answer: "Often you can, but the answer depends on the existing inverter, switchboard, available capacity and any connection requirements. Mention future plans during design so the installer can allow for them.",
      },
    ],
  },
  {
    title: "Living with your system",
    faqs: [
      {
        question: "Do solar panels need cleaning?",
        answer: "Dust, debris or bird droppings can reduce output. Follow the manufacturer’s maintenance guidance, check your monitoring for unexpected drops and use a qualified professional for roof access.",
      },
      {
        question: "Does solar affect home insurance?",
        answer: "Coverage varies by policy. Ask your insurer whether the system changes your building cover, sum insured or obligations to notify them about the installation.",
      },
      {
        question: "What happens if something fails after handover?",
        answer: "Keep your handover and warranty documents handy. Contact your installer with the equipment details and any monitoring alerts so they can help identify the issue and the right warranty process.",
      },
    ],
  },
];

export default function FaqPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: questions.flatMap(({ faqs }) => faqs.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    }))),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <PageMasthead
        kicker="FAQs"
        title="Solar, battery and EV charging FAQs"
        lead="Answers for planning a system, getting it installed and looking after it."
        imageLabel="Residential solar panels"
      />

      {questions.map(({ title, faqs }, index) => (
        <Section key={title} surface={index % 2 === 0 ? "tint" : "light"} data-treatment="C" label={title}>
          <div className="grid gap-8 lg:grid-cols-[1fr_2fr]">
            <h2 className="text-display-3">{title}</h2>
            <FaqList faqs={faqs} />
          </div>
        </Section>
      ))}

      <Section surface="light" data-treatment="F" label="Start a consultation">
        <div className="flex flex-col items-start justify-between gap-8 border-t border-hairline pt-12 lg:flex-row lg:items-end">
          <h2 className="text-display-3">Have a question about your site?</h2>
          <ButtonLink href={contactWithContext("faq")} size="lg">
            {site.consultationCta}
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
