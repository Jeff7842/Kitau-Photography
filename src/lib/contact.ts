/** Builds the links and messages that open WhatsApp, the phone or Google Maps. */

const PHONE = "254702228528";

export const callLink = `tel:+${PHONE}`;

export function whatsappLink(message = "Hello Kitau, I would like to ask about a booking.") {
  return `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;
}

export function directionsLink(place: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`;
}

/**
 * Accepts the ways people in Kenya type a phone number (0702..., 702..., +254 702...)
 * and returns the 9 digits after +254, or null if digits are missing.
 */
export function kenyanPhone(typed: string): string | null {
  const digits = typed.replace(/[\s()-]/g, "").replace(/^\+?254/, "").replace(/^0/, "");
  return /^[17]\d{8}$/.test(digits) ? digits : null;
}

export type QuoteRequest = {
  firstName: string;
  lastName: string;
  phone: string;
  event: string;
  role?: string;
  email?: string;
  date?: string;
  time?: string;
  place?: string;
  budget?: string;
  source?: string;
  notes?: string;
};

/** "2027-02-20" becomes "Saturday 20 February 2027", so nobody mixes up day and month. */
export function readableDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`)
    .toLocaleDateString("en-GB", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    })
    .replace(",", "");
}

export function quoteMessage(request: QuoteRequest) {
  const phone = kenyanPhone(request.phone);
  const lines: [string, string | undefined][] = [
    ["Name", `${request.firstName} ${request.lastName}`.trim()],
    ["Phone", phone ? `+254 ${phone}` : request.phone],
    ["Email", request.email],
    ["Event", request.event],
    ["My role", request.role],
    ["Date", request.date && readableDate(request.date)],
    ["Start time", request.time],
    ["Place", request.place],
    ["Budget", request.budget],
    ["Heard about you from", request.source],
    ["Notes", request.notes],
  ];
  return [
    "Hello Kitau, I would like a quote.",
    "",
    ...lines.filter(([, value]) => value?.trim()).map(([name, value]) => `${name}: ${value}`),
  ].join("\n");
}
