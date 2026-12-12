"use client";

import { useRouter } from "next/navigation";
import { useId, useState, useSyncExternalStore } from "react";
import { allSolutions } from "@/lib/content/categories";
import { site } from "@/lib/content/site";
import { routes } from "@/lib/routes";
import { track } from "@/lib/analytics";
import { Button, ButtonLink } from "./ui/button";

const propertyTypes = [
  { value: "home", label: "Home" },
  { value: "business", label: "Business" },
];

const interestOptions = [
  ...allSolutions()
    .filter((solution) => solution.status === "live")
    .map(({ slug, name }) => ({ value: slug, label: name })),
  { value: "products", label: "Product purchase" },
  { value: "support", label: "Support for an existing system" },
];
const inputClass = "mt-2 min-h-11 w-full border-b border-hairline-strong bg-transparent py-2 text-body text-ink outline-none focus-visible:border-accent";

function subscribeToHydration() {
  return () => {};
}

function Field({
  id,
  name,
  label,
  type = "text",
  required = false,
  autoComplete,
  min,
  step,
}: {
  id: string;
  name: string;
  label: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
  min?: number;
  step?: number;
}) {
  return (
    <div>
      <label htmlFor={id} className="kicker">
        {label}
        {required ? " *" : ""}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        min={min}
        step={step}
        className={inputClass}
      />
    </div>
  );
}

export function ContactForm({ context }: { context: string | null }) {
  const router = useRouter();
  const formId = useId();
  const defaultInterest = context === "shop" ? "products" : interestOptions.find((option) => option.value === context)?.value ?? "";
  const hydrated = useSyncExternalStore(subscribeToHydration, () => true, () => false);
  const [propertyType, setPropertyType] = useState(defaultInterest.startsWith("commercial-") ? "business" : "home");
  const [started, setStarted] = useState(false);
  const [sending, setSending] = useState(false);
  const [draftEmail, setDraftEmail] = useState("");

  return (
    <form
      aria-label="Contact enquiry"
      aria-describedby={`${formId}-demo-note`}
      className="border border-hairline p-6 lg:p-10"
      method="post"
      onChange={() => setDraftEmail("")}
      onFocus={() => {
        if (started) return;
        setStarted(true);
        track("form_start", { inquiry_type: propertyType, context: context ?? "direct" });
      }}
      onSubmit={(event) => {
        event.preventDefault();
        const submitter = (event.nativeEvent as SubmitEvent).submitter;
        if (submitter instanceof HTMLButtonElement && submitter.value === "email") {
          const data = new FormData(event.currentTarget);
          const interest = interestOptions.find((option) => option.value === data.get("interest"));
          const subject = interest?.value === "products" ? "Product enquiry" : "Vagus Energy enquiry";
          const fields = [
            ["Property type", propertyTypes.find((type) => type.value === propertyType)?.label],
            ["Name", data.get("name")],
            ["Email", data.get("email")],
            ["Phone", data.get("phone")],
            ["Suburb or postcode", data.get("location")],
            ["Average quarterly bill (AUD)", data.get("quarterly_bill")],
            ["Interest", interest?.label],
            ["Message", data.get("message")],
          ];
          const body = fields.filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`).join("\r\n");
          setDraftEmail(`mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
          return;
        }

        if (sending) return;
        setSending(true);
        track("form_submit", { inquiry_type: propertyType, context: context ?? "direct" });
        router.push(`${routes.thankYou}?type=consultation`);
      }}
    >
      <fieldset>
        <legend className="kicker">Property type</legend>
        <div className="mt-4 flex flex-wrap gap-2">
          {propertyTypes.map((type) => (
            <label
              key={type.value}
              className={`flex min-h-11 cursor-pointer items-center rounded-pill border px-4 text-body-sm focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent ${
                propertyType === type.value
                  ? "border-accent bg-accent text-on-accent"
                  : "border-hairline text-body hover:border-ink hover:text-ink"
              }`}
            >
              <input
                type="radio"
                name="property_type"
                value={type.value}
                checked={propertyType === type.value}
                onChange={() => setPropertyType(type.value)}
                className="sr-only"
              />
              {type.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <Field id={`${formId}-name`} name="name" label="Name" required autoComplete="name" />
        <Field id={`${formId}-email`} name="email" label="Email" type="email" required autoComplete="email" />
        <Field id={`${formId}-phone`} name="phone" label="Phone" type="tel" autoComplete="tel" />
        <Field id={`${formId}-location`} name="location" label="Suburb or postcode" />
        <Field id={`${formId}-bill`} name="quarterly_bill" label="Average quarterly bill (AUD)" type="number" min={0} step={0.01} />
        <div>
          <label htmlFor={`${formId}-interest`} className="kicker">I’m interested in</label>
          <select id={`${formId}-interest`} name="interest" defaultValue={defaultInterest} className={inputClass}>
            <option value="">Not sure yet</option>
            {interestOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-8">
        <label htmlFor={`${formId}-message`} className="kicker">Message</label>
        <textarea id={`${formId}-message`} name="message" rows={4} className={inputClass} />
      </div>

      <div className="mt-8">
        <p id={`${formId}-demo-note`} className="text-body-sm">Prepare a draft for your email app, or use sample details to try the demo.</p>
        <div className="mt-4 flex flex-wrap gap-4">
          <Button type="submit" value="email" disabled={!hydrated || sending}>
            Prepare email
          </Button>
          <Button type="submit" value="demo" variant="secondary" disabled={!hydrated} loading={sending} loadingLabel="Opening confirmation…">
            Submit demo enquiry
          </Button>
        </div>
        <div aria-live="polite">
          {draftEmail ? (
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <ButtonLink href={draftEmail} variant="secondary">Open email draft</ButtonLink>
              <p className="text-body-sm">Review and send it in your email app.</p>
            </div>
          ) : null}
        </div>
      </div>
    </form>
  );
}
