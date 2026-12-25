"use client";

import { useId, useState } from "react";
import { buttonClass } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import { kenyanPhone, quoteMessage, whatsappLink, type QuoteRequest } from "@/lib/contact";

const EVENTS = [
  "Wedding",
  "Ruracio or koito",
  "Small event",
  "Corporate event",
  "Large event",
  "Studio session",
  "Outdoor shoot",
  "Video only",
];
const ROLES = [
  "Bride",
  "Groom",
  "Parent or family",
  "Event planner",
  "Company contact",
  "Person being photographed",
  "Other",
];
const BUDGETS = [
  "Under KSh 10,000",
  "KSh 10,000 to 50,000",
  "KSh 50,000 to 100,000",
  "Above KSh 100,000",
  "Not sure, advise me",
];
const SOURCES = ["Instagram", "TikTok", "Facebook", "Friend or family", "Saw the studio", "Other"];

const box =
  "h-13 w-full rounded-lg border-[1.5px] border-control bg-card px-4 text-base text-text placeholder:text-muted focus-visible:border-emphasis focus-visible:outline-2 focus-visible:outline-offset-0";

type FieldProps = {
  name: keyof QuoteRequest;
  label: string;
  wide?: boolean;
  error?: string;
  children: (props: {
    id: string;
    name: string;
    "aria-invalid"?: boolean;
    "aria-describedby"?: string;
  }) => React.ReactNode;
};

function Field({ name, label, wide, error, children }: FieldProps) {
  const id = useId();
  return (
    <div className={cn(wide && "sm:col-span-2")}>
      <label htmlFor={id} className="type-label mb-1.5 block text-sm">
        {label}
      </label>
      {children({
        id,
        name,
        ...(error && { "aria-invalid": true, "aria-describedby": `${id}-error` }),
      })}
      {error && (
        <p id={`${id}-error`} className="type-small mt-1.5 text-error">
          {error}
        </p>
      )}
    </div>
  );
}

function Select({
  options,
  empty,
  ...props
}: React.ComponentProps<"select"> & { options: string[]; empty: string }) {
  return (
    <div className="relative">
      <select
        {...props}
        defaultValue=""
        className={cn(box, "appearance-none pr-11 has-[option[value='']:checked]:text-muted")}
      >
        <option value="">{empty}</option>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
      <Icon name="down" className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2" />
    </div>
  );
}

type Errors = Partial<Record<keyof QuoteRequest, string>>;

function check(request: QuoteRequest): Errors {
  const errors: Errors = {};
  if (!request.firstName.trim()) errors.firstName = "Write your first name.";
  if (!kenyanPhone(request.phone))
    errors.phone = "Check the number. A Kenyan number has 9 digits after +254.";
  if (!request.event) errors.event = "Choose the type of event.";
  return errors;
}

/**
 * There is no server yet, so the form writes a WhatsApp message with the visitor's
 * answers and opens WhatsApp. The visitor presses send there. Nothing is stored.
 */
export function QuoteForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [link, setLink] = useState<string | null>(null);

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const request = Object.fromEntries(new FormData(form)) as QuoteRequest;
    const found = check(request);
    setErrors(found);

    const first = Object.keys(found)[0];
    if (first) {
      setLink(null);
      (form.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }
    const whatsapp = whatsappLink(quoteMessage(request));
    setLink(whatsapp);
    window.open(whatsapp, "_blank", "noopener");
  };

  return (
    <form onSubmit={submit} noValidate className="grid gap-x-5 gap-y-4.5 sm:grid-cols-2">
      <Field name="firstName" label="First name" error={errors.firstName}>
        {(p) => <input {...p} autoComplete="given-name" className={cn(box, errors.firstName && "border-2 border-error")} />}
      </Field>
      <Field name="lastName" label="Last name">
        {(p) => <input {...p} autoComplete="family-name" className={box} />}
      </Field>
      <Field name="email" label="Email (optional)">
        {(p) => (
          <input {...p} type="email" autoComplete="email" placeholder="name@example.com" className={box} />
        )}
      </Field>
      <Field name="phone" label="Phone (WhatsApp if possible)" error={errors.phone}>
        {(p) => (
          <div className="relative">
            <span className="type-label pointer-events-none absolute inset-y-3 left-4 flex items-center border-r-[1.5px] border-line pr-3.5">
              +254
            </span>
            <input
              {...p}
              type="tel"
              inputMode="tel"
              autoComplete="tel-national"
              placeholder="7XX XXX XXX"
              className={cn(box, "pl-22", errors.phone && "border-2 border-error")}
            />
          </div>
        )}
      </Field>
      <Field name="event" label="Type of event" error={errors.event}>
        {(p) => <Select {...p} options={EVENTS} empty="Choose one" />}
      </Field>
      <Field name="role" label="Your role in the event">
        {(p) => <Select {...p} options={ROLES} empty="Choose one" />}
      </Field>
      <Field name="date" label="Event date">
        {(p) => <input {...p} type="date" className={box} />}
      </Field>
      <Field name="time" label="Start time">
        {(p) => <input {...p} type="time" className={box} />}
      </Field>
      <Field name="place" label="Event location">
        {(p) => <input {...p} placeholder="Venue and town" className={box} />}
      </Field>
      <Field name="budget" label="Budget (KSh)">
        {(p) => <Select {...p} options={BUDGETS} empty="Choose a range" />}
      </Field>
      <Field name="source" label="How did you hear about us?" wide>
        {(p) => <Select {...p} options={SOURCES} empty="Choose one" />}
      </Field>
      <Field name="notes" label="Special notes" wide>
        {(p) => (
          <textarea
            {...p}
            rows={4}
            maxLength={800}
            placeholder="Anything we should know, like a dress code or a surprise"
            className={cn(box, "block h-30 py-3")}
          />
        )}
      </Field>
      <div className="sm:col-span-2">
        <button type="submit" className={buttonClass({ className: "w-full" })}>
          Request my quote
        </button>
        <p className="type-small mt-3 text-center text-muted" role="status">
          {link ? (
            <>
              Your message is ready in WhatsApp. Press send there to reach us.{" "}
              <a href={link} target="_blank" rel="noopener" className="text-text underline decoration-gold decoration-2 underline-offset-4">
                WhatsApp did not open?
              </a>
            </>
          ) : (
            "This opens WhatsApp with your answers written out. You press send."
          )}
        </p>
      </div>
    </form>
  );
}
