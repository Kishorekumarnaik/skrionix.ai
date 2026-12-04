export interface IndustryItem {
 id: string;
 name: string;
 tagline: string;
 category: "Sales & Lead Gen" | "Operations & Support" | "Collections & Finance";
 heroMetric: string;
 heroMetricLabel: string;
 secondaryMetric: string;
 description: string;
 recommendedPlan: "Starter (₹7/min)" | "Growth (₹9/min)" | "Enterprise (Custom)";
 useCases: string[];
 midCallTools: string[];
 sampleOpening: string;
 languages: string[];
}

export const INDUSTRIES: IndustryItem[] = [
 {
 id: "real-estate",
 name: "Real Estate & PropTech",
 tagline: "Call every Meta, 99acres & Magicbricks lead in under 15 seconds.",
 category: "Sales & Lead Gen",
 heroMetric: "3.4×",
 heroMetricLabel: "Higher site-visit conversion",
 secondaryMetric: "< 15 sec speed-to-lead",
 description:
 "Qualify budget, BHK preference, possession timeline, and loan readiness in Hindi, Marathi, Telugu, Kannada, or English. Send brochure PDFs & Google Maps pins on WhatsApp before hanging up.",
 recommendedPlan: "Growth (₹9/min)",
 useCases: [
 "Instant callback on Meta Lead Ads & property portals",
 "Weekend site-visit booking & morning confirmation reminders",
 "Re-activating cold / 6-month-old CRM lead databases",
 "Warm transfer of hot ready-to-buy prospects to closing reps",
 ],
 midCallTools: ["LeadSquared / Salesforce sync", "WhatsApp brochure + pin", "Cal.com visit scheduler", "Live warm transfer"],
 sampleOpening:
 "Namaste Amit ji! Nest Realty Noida se Ananya bol rahi hoon, aapne abhi Sector 150 3 BHK brochure ke liye enquiry ki thi. Kya aap investment ya self-use ke liye dekh rahe hain?",
 languages: ["Hindi", "Hinglish", "Marathi", "Kannada", "Telugu", "Tamil"],
 },
 {
 id: "healthcare",
 name: "Healthcare & Diagnostics",
 tagline: "Zero missed patient calls. Automated appointment & prep reminders.",
 category: "Operations & Support",
 heroMetric: "48%",
 heroMetricLabel: "Reduction in no-show rates",
 secondaryMetric: "24/7 inbound reception",
 description:
 "Answer every clinic line without hold music. Book OPD appointments, reschedule diagnostic slots, communicate fasting instructions accurately, and route urgent cases straight to the nurse desk.",
 recommendedPlan: "Growth (₹9/min)",
 useCases: [
 "24/7 inbound appointment booking & doctor availability lookup",
 "Morning diagnostic checkup & fasting prep confirmations",
 "Post-discharge recovery check-ins & feedback collection",
 "Lab report ready notifications with follow-up scheduling",
 ],
 midCallTools: ["HMS / EHR calendar API", "WhatsApp prep checklist", "Urgent triage SIP transfer", "SMS slot confirmation"],
 sampleOpening:
 "Vanakkam! Care Diagnostics receptionist Meera speaking. How can I help you book or reschedule your appointment today?",
 languages: ["English (IN)", "Hindi", "Tamil", "Malayalam", "Telugu", "Bengali"],
 },
 {
 id: "edtech",
 name: "EdTech & Universities",
 tagline: "Scale admissions counseling across peak intake cycles effortlessly.",
 category: "Sales & Lead Gen",
 heroMetric: "62%",
 heroMetricLabel: "Lower cost per qualified student",
 secondaryMetric: "100+ concurrent calls",
 description:
 "Engage webinar registrants, brochure downloaders, and scholarship applicants the moment they show intent. Capture academic background and book counselor Zoom sessions automatically.",
 recommendedPlan: "Growth (₹9/min)",
 useCases: [
 "Instant first-touch qualification for degree & upskilling cohorts",
 "Live masterclass / webinar attendance reminders",
 "Application incomplete & document submission nudges",
 "Fee deadline & EMI scholarship counseling follow-ups",
 ],
 midCallTools: ["NoPaperForms / LeadSquared", "Zoom counseling scheduler", "WhatsApp syllabus link", "Counselor handoff"],
 sampleOpening:
 "Hi Sneha! Divya calling from SkillOrbit Academy. Saw you just downloaded our Data Science syllabus, are you currently studying or working full-time?",
 languages: ["Hinglish", "Indian English", "Telugu", "Tamil", "Hindi", "Marathi"],
 },
 {
 id: "bfsi",
 name: "BFSI, Lending & Insurance",
 tagline: "Compliant, empathetic voice workflows for KYC, renewals & soft reminders.",
 category: "Collections & Finance",
 heroMetric: "41%",
 heroMetricLabel: "Faster KYC & renewal completion",
 secondaryMetric: "100% recorded & DLT audited",
 description:
 "Automate polite pre-due EMI reminders, motor/health policy renewals, and pending video-KYC calls with strict TRAI calling windows, consent logging, and zero script deviation.",
 recommendedPlan: "Enterprise (Custom)",
 useCases: [
 "Pre-due & soft-bucket EMI payment reminders with UPI link",
 "Insurance policy renewal quotes & zero-dep verification",
 "Drop-off loan application & video-KYC completion calls",
 "Credit card activation & onboarding welcome calls",
 ],
 midCallTools: ["Razorpay / Cashfree UPI link", "Core banking REST lookup", "DND & calling window guard", "Consent transcript log"],
 sampleOpening:
 "Namaste Verma ji, FinBridge Capital se automated assistant Kabir baat kar raha hoon. Aapki upcoming EMI due date 5th hai, kya main instant UPI payment link SMS kar doon?",
 languages: ["Hindi", "Gujarati", "Marathi", "Bengali", "Tamil", "English"],
 },
 {
 id: "ecommerce",
 name: "E-Commerce & D2C",
 tagline: "Slash COD RTO losses with instant automated verification calls.",
 category: "Operations & Support",
 heroMetric: "32%",
 heroMetricLabel: "Drop in Return-to-Origin (RTO)",
 secondaryMetric: "₹7/min Starter friendly",
 description:
 "Verify high-risk Cash-on-Delivery orders moments after checkout, convert COD buyers to prepaid with instant UPI discounts, recover abandoned carts, and collect post-delivery NPS.",
 recommendedPlan: "Starter (₹7/min)",
 useCases: [
 "Shopify / WooCommerce COD order & address confirmation",
 "NDR (Non-Delivery Report) re-attempt confirmation with buyer",
 "Abandoned cart recovery calls with coupon code delivery",
 "Post-delivery CSAT / NPS voice feedback",
 ],
 midCallTools: ["Shopify webhook tagger", "Shiprocket NDR update", "WhatsApp prepaid link", "Zendesk ticket creator"],
 sampleOpening:
 "Namaskara Deepa! Calling from Verve Store to quickly confirm your ₹2,499 cash-on-delivery order for Indiranagar before we dispatch it today.",
 languages: ["Hindi", "Kannada", "Tamil", "Telugu", "Marathi", "English"],
 },
 {
 id: "automotive",
 name: "Automotive & Dealerships",
 tagline: "Fill service bays and test-drive calendars without adding headcount.",
 category: "Sales & Lead Gen",
 heroMetric: "2.6×",
 heroMetricLabel: "More booked service slots",
 secondaryMetric: "Auto-retry busy drivers",
 description:
 "Follow up on OEM test-drive enquiries instantly, schedule periodic maintenance pickups, remind customers of insurance expiry, and capture post-service CSI ratings.",
 recommendedPlan: "Starter (₹7/min)",
 useCases: [
 "Periodic service due reminders & doorstep pickup booking",
 "New model launch & OEM test-drive scheduling",
 "Extended warranty & motor insurance renewal calls",
 "Post-delivery & post-service CSI satisfaction calls",
 ],
 midCallTools: ["Dealer Management System API", "Pickup driver SMS dispatch", "Showroom advisor transfer", "WhatsApp quote card"],
 sampleOpening:
 "Namaskar Kulkarni saheb! Sahyadri Motors Pune madhun Rohan boltoy. Tumchya SUV chi periodic service due aahe, Friday free pickup book karu ka?",
 languages: ["Marathi", "Hindi", "Gujarati", "Kannada", "Tamil", "English"],
 },
 {
 id: "hospitality",
 name: "Hospitality & Travel",
 tagline: "Instant multilingual concierge for bookings, check-ins & excursions.",
 category: "Operations & Support",
 heroMetric: "94%",
 heroMetricLabel: "Inbound calls answered on ring 1",
 secondaryMetric: "Global + Indian languages",
 description:
 "Eliminate front-desk hold times during peak season. Confirm room bookings, arrange airport transfers, handle itinerary changes, and promote spa or room upgrades automatically.",
 recommendedPlan: "Growth (₹9/min)",
 useCases: [
 "24/7 reservation enquiry & rate availability desk",
 "Pre-arrival check-in & airport pickup coordination",
 "Restaurant table booking & waitlist confirmations",
 "Visa & holiday package follow-up for travel agencies",
 ],
 midCallTools: ["PMS booking lookup", "WhatsApp check-in pass", "Front-desk warm transfer", "Multi-currency quote"],
 sampleOpening:
 "Hello and welcome to Azure Coastal Resort! This is Claire, your AI concierge. Would you like to check room availability or modify an existing reservation?",
 languages: ["US/UK English", "Indian English", "Hindi", "Arabic", "Spanish"],
 },
 {
 id: "logistics",
 name: "Logistics & Supply Chain",
 tagline: "Automate driver check-ins, dispatch alerts & POD verifications.",
 category: "Operations & Support",
 heroMetric: "70%",
 heroMetricLabel: "Reduction in manual dispatch calls",
 secondaryMetric: "Noisy-road ASR tuned",
 description:
 "Engineered with noise-robust speech recognition so drivers and warehouse teams on highways are understood accurately. Confirm arrival ETAs, dock slots, and proof-of-delivery exceptions.",
 recommendedPlan: "Enterprise (Custom)",
 useCases: [
 "Automated driver ETA & highway checkpoint calls",
 "Consignee delivery window confirmations for B2B freight",
 "Fleet availability discovery across broker networks",
 "Failed delivery & exception resolution calls",
 ],
 midCallTools: ["TMS REST API webhook", "Highway noise suppression", "Ops desk escalation", "SMS dock gate code"],
 sampleOpening:
 "Namaste Rajesh bhai, FleetGrid dispatch se bol rahe hain. Truck MH-12 Bhiwandi hub kab tak pahunchne ka estimate hai?",
 languages: ["Hindi", "Punjabi", "Marathi", "Gujarati", "Telugu", "Tamil"],
 },
];
