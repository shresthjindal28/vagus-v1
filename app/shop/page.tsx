import type { Metadata } from "next";
import { contactWithContext, routes } from "@/lib/routes";
import { ButtonLink } from "@/components/ui/button";
import { PageMasthead } from "@/components/ui/page-masthead";

export const metadata: Metadata = {
  title: { absolute: "Solar & Energy Products Shop | Vagus Energy" },
  description: "Ask Vagus Energy about solar, battery storage and EV charging products, including equipment compatibility and availability.",
  alternates: { canonical: routes.shop },
  robots: { index: false, follow: true },
};

export default function ShopPage() {
  return (
    <PageMasthead
      kicker="Shop"
      title="Solar and energy products"
      lead="For product availability, pricing or advice on equipment for your system, get in touch with the Vagus Energy team."
      imageLabel="Inverter and electrical equipment"
    >
      <ButtonLink href={contactWithContext("shop")} size="lg">
        Enquire about products
      </ButtonLink>
    </PageMasthead>
  );
}
