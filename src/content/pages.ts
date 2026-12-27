/** Words for "How booking works", "FAQs" and "Prepare for your shoot". */
import type { Shot } from "./services";

export const bookingSteps = [
  {
    title: "Send a request",
    text: "Fill in the booking form with your event type, role, date, time, place and budget. It takes a few minutes.",
    who: "You",
  },
  {
    title: "We check the calendar",
    text: "A person on the team confirms that a photographer is free that day.",
    who: "Kitau",
  },
  {
    title: "You get a quote",
    text: "The quote lists the package, the extras, transport and the total.",
    who: "Kitau",
  },
  {
    title: "You accept and pay the deposit",
    text: "We hold your date for 5 days. The 50% deposit confirms it and is not refundable.",
    who: "You",
  },
  {
    title: "We do the shoot",
    text: "The team arrives at the agreed time. You already know who is coming.",
    who: "Everyone",
  },
  {
    title: "You choose and download",
    text: "You get a private gallery link. Mark your favourites, then download or share them.",
    who: "You",
  },
];

/** `confirmed: false` keeps a question off the live site until Kitau gives the answer. */
export const faqs = [
  {
    question: "How long until I get my photos?",
    answer:
      "Studio photos are ready in 3 working days. Wedding delivery depends on your package, and your quote gives the date.",
    confirmed: true,
  },
  {
    question: "Do you share raw images?",
    answer: "No. We only send edited photos.",
    confirmed: true,
  },
  {
    question: "Do you print photos?",
    answer:
      "Yes. We send soft copies by default, and we make wall mounts from A4 to A0 if you ask.",
    confirmed: true,
  },
  {
    question: "Who pays for transport?",
    answer:
      "For outdoor shoots, the client pays transport and location costs. We show them in the quote.",
    confirmed: true,
  },
  {
    question: "Can I bring my own outfit?",
    answer:
      "Yes. The Basic package includes one of your own outfits, and the Standard package includes up to two.",
    confirmed: true,
  },
  {
    question: "Do you cover weddings and ruracios?",
    answer: "Yes. They are priced by quote, because every one is different.",
    confirmed: true,
  },
  {
    question: "How do I pay?",
    answer:
      "A 50% deposit confirms your date. It is not refundable. Pay by M-Pesa Paybill or cash.",
    confirmed: true,
  },
  {
    question: "What if I need to change my date?",
    answer: "Kitau needs to confirm this answer.",
    confirmed: false,
  },
];

export const prepareTips: (Shot & { title: string; text: string })[] = [
  {
    title: "What to wear",
    text: "Plain colours photograph better than small busy patterns. Bring a second outfit if your package allows it.",
    photo: "groom-maroon-suit",
    focus: [0.5, 0.35],
  },
  {
    title: "Makeup and hair",
    text: "Our makeup artist can do soft glam or full makeup before the session. Arrive with a clean face.",
    photo: "bride-lace-gown-bouquet",
    focus: [0.6, 0.28],
  },
  {
    title: "Outfits you can hire",
    text: "We have wraps, adult and kids gowns, and Maasai and Kikuyu attire. Tell us your size when you book.",
    photo: "woman-yellow-gown-studio",
    focus: [0.45, 0.35],
  },
  {
    title: "Families and children",
    text: "Bring a snack and a favourite toy. Please keep children close to you around the lights and stands.",
    photo: "bride-and-bridesmaids-coral",
    focus: [0.5, 0.45],
  },
];
