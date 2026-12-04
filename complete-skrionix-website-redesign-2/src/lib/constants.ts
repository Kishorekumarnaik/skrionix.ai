export const LOGIN_URL = "https://app.skrionix.in/login?next=%2F";
export const SIGNUP_URL = "https://app.skrionix.in/signup?next=%2F";
export const CONTACT_EMAIL = "contact@skrionix.in";
export const SITE_URL = "https://app.skrionix.in";

/**
 * Numbers & channels (monthly, excl. GST).
 * One channel = one call at a time on your number.
 */
export const BUSINESS_NUMBER_MONTHLY = 700; // dedicated +91 number, includes 1 channel
export const EXTRA_CHANNEL_MONTHLY = 700; // each additional concurrent call
export const DIALS_PER_CHANNEL_PER_HOUR = 55; // measured on live campaigns
export const CREDIT_VALUE_INR = 1; // 1 credit = ₹1

/**
 * Plans are priced per connected minute only, no bundled feature tiers.
 * The only variable is the voice engine rate and the volume commitment.
 */
export interface PricingPlan {
 id: "starter" | "growth" | "enterprise";
 name: string;
 badge: string;
 priceLabel: string;
 unitLabel: string;
 numericRate: number | null;
 rateAppliesTo: string;
 highlighted?: boolean;
 dark?: boolean;
 ctaLabel: string;
 ctaHref: string;
 externalCta: boolean;
}

export const PRICING_PLANS: PricingPlan[] = [
 {
 id: "starter",
 name: "Starter",
 badge: "Standard voices",
 priceLabel: "₹7",
 unitLabel: "/ min",
 numericRate: 7,
 rateAppliesTo: "Standard & expressive neural voices",
 ctaLabel: "Start for free",
 ctaHref: SIGNUP_URL,
 externalCta: true,
 },
 {
 id: "growth",
 name: "Growth",
 badge: "Most chosen",
 priceLabel: "₹9",
 unitLabel: "/ min",
 numericRate: 9,
 rateAppliesTo: "Ultra-lifelike HD voices",
 highlighted: true,
 ctaLabel: "Get started",
 ctaHref: SIGNUP_URL,
 externalCta: true,
 },
 {
 id: "enterprise",
 name: "Enterprise",
 badge: "Custom volume",
 priceLabel: "Custom",
 unitLabel: "per min",
 numericRate: null,
 rateAppliesTo: "Quoted on your monthly volume",
 dark: true,
 ctaLabel: "Talk to us",
 ctaHref: "/contact?plan=enterprise",
 externalCta: false,
 },
];

export const NAV_ITEMS = [
  { label: "Products", href: "/products" },
  { label: "Industries", href: "/industries" },
  { label: "Languages", href: "/languages" },
  { label: "Pricing", href: "/pricing" },
  { label: "Docs", href: "/docs" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/** Official corporate site for the Skrionix AI venture. */
export const SKRIONIX_SITE_URL = "https://skrionix.in";
