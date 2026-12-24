/** Content for the booking page (see src/components/site/BookView.tsx). */

export const NEEDS = ["Strategy", "Design", "Content", "Marketing", "Not sure yet"];
export const TIMES = ["Morning", "Afternoon", "Evening"];
/**
 * Fixed-date days off, as "month-day". They are never offered for calls.
 * Festivals that move each year (Diwali, Holi) can be added as "year-month-day".
 */
export const DAYS_OFF = ["1-1", "1-26", "8-15", "10-2", "12-25"];
export const BUDGETS = ["Under $500", "$500 - $1,000", "$1,000 - $5,000", "$5,000+"];

/** Real numbers only. Each one also appears in that client's case study. */
export const RESULTS = [
  {
    client: "Helios Investments",
    value: "150+",
    label: "qualified leads in the first quarter, from a website we designed and built",
    image: "/case-studies/helios-investments-brand-website/growth-chart.jpg",
    position: "60% 50%",
  },
  {
    client: "Kianara",
    value: "248",
    label: "add to carts in 30 days, from the first ads the brand ever ran",
    image: "/clients/kianara-strawberry-rolls.jpg",
    position: "50% 55%",
  },
  {
    client: "Brookhaven Market",
    value: "20%",
    label: "higher email open rate, as part of full-funnel marketing for a grocer",
    image: "/case-studies/brookhaven-market-full-funnel-growth-marketing/cover.jpg",
    position: "50% 50%",
  },
];

export const CALL_STEPS = [
  {
    title: "You talk, we listen",
    text: "Where the business is today, where you want it to go, and what you have already tried.",
  },
  {
    title: "We tell you what we'd do first",
    text: "Straight answers from the people who would do the work. If you don't need something, we'll say so.",
  },
  {
    title: "You decide what happens next",
    text: "If we're a fit, we scope a plan around your goals and budget. If not, you leave with a clearer picture.",
  },
];

const WHATSAPP_NUMBER = "919730916033";
export const CONTACT_EMAIL = "contact@atvastudio.com";

/** Both open with a message already started, so nobody faces a blank screen. */
export const WHATSAPP_HREF = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hi ATVA, I found you through your website and I'd like to talk about my business.",
)}`;
export const EMAIL_HREF = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
  "Let's talk about my business",
)}&body=${encodeURIComponent(
  "Hi ATVA,\r\n\r\nMy business or website:\r\nWhat I need help with:\r\n\r\nThanks,\r\n",
)}`;
