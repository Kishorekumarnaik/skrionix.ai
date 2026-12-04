export type BlogCategory = "Startups" | "Features" | "Company" | "Pricing";

export interface BlogSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  callout?: { title: string; body: string };
}

export interface BlogPost {
  slug: string;
  title: string;
  category: BlogCategory;
  excerpt: string;
  date: string;
  readTime: string;
  author: string;
  tags: string[];
  featured?: boolean;
  sections: BlogSection[];
}

export const BLOG_CATEGORIES: BlogCategory[] = [
  "Startups",
  "Features",
  "Company",
  "Pricing",
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "introducing-skrionix-ai",
    title: "Introducing Skrionix AI: voice agents built for real phone lines",
    category: "Company",
    excerpt:
      "Skrionix AI is an initiative of The KGV Group (Krish Global Ventures). Here is why we built it, and what makes it different from a generic voice bot.",
    date: "2026-03-18",
    readTime: "5 min read",
    author: "The KGV Group team",
    tags: ["Skrionix AI", "Voice AI", "KGV Group"],
    featured: true,
    sections: [
      {
        id: "why-we-built-it",
        heading: "Why we built Skrionix AI",
        paragraphs: [
          "Most businesses lose high intent customers to missed rings, rigid IVR menus and slow follow ups. A lead that arrives at 11 PM usually waits until the next morning, and by then the buyer has already spoken to two competitors.",
          "Skrionix AI exists to close that gap. It answers inbound calls on the first ring, dials new leads within seconds, and runs bulk campaigns across thousands of contacts, in the language the caller actually speaks.",
        ],
        bullets: [
          "Answers inbound calls 24 hours a day with zero hold music",
          "Calls new leads in under 15 seconds from any form, ad or CRM trigger",
          "Runs bulk campaigns with calling windows, DND screening and auto retries",
          "Hands complex or sensitive conversations to a human with a short summary",
        ],
      },
      {
        id: "built-for-indian-telephony",
        heading: "Built for Indian telephony, not for a demo video",
        paragraphs: [
          "A lot of voice AI looks impressive in a studio recording and falls apart on a real 8kHz phone line with traffic noise in the background. Skrionix AI is tuned for that environment from the ground up: streaming recognition, noise robust models, Indian name and number pronunciation, and rupee amounts spoken the way people actually say them.",
          "The pipeline streams end to end, so the agent starts speaking before the full response is generated. Median turn latency stays under 400ms, which is what makes a conversation feel human instead of robotic.",
        ],
        callout: {
          title: "One platform, every channel",
          body: "Instant lead calling, bulk campaigns and inbound reception all run on the same agent, the same knowledge base and the same tool set. You write the prompt once and deploy it everywhere.",
        },
      },
      {
        id: "simple-pricing",
        heading: "Pricing that stays simple",
        paragraphs: [
          "You pay for connected talk time and nothing else. Standard and expressive neural voices are ₹7 per minute, ultra lifelike HD voices are ₹9 per minute, and Enterprise customers get a custom rate on volume. Ringing, busy tones and unanswered dials cost ₹0.",
          "A dedicated +91 business number is ₹700 per month and includes one channel, which means one call at a time. Each extra channel is ₹700 per month, and you can add or remove channels any month.",
        ],
      },
      {
        id: "part-of-kgv-group",
        heading: "Part of a larger group",
        paragraphs: [
          "Skrionix AI is the flagship venture of The KGV Group (Krish Global Ventures). The group also supports Alpha Auron Private Limited and Heroic Kart Private Limited, and all ventures share the same engineering standards and infrastructure discipline.",
          "You can read more about the portfolio on our Supported Startups page.",
        ],
      },
    ],
  },
  {
    slug: "alpha-auron-kgv-venture",
    title: "Alpha Auron Private Limited: a venture supported by The KGV Group",
    category: "Startups",
    excerpt:
      "Meet Alpha Auron, one of the ventures supported and incubated by The KGV Group (Krish Global Ventures), operating its own brand at alphaauron.com.",
    date: "2026-02-26",
    readTime: "4 min read",
    author: "The KGV Group team",
    tags: ["Alpha Auron", "Startups", "KGV Group"],
    sections: [
      {
        id: "who-is-alpha-auron",
        heading: "Who is Alpha Auron",
        paragraphs: [
          "Alpha Auron Private Limited is a venture supported by The KGV Group. It operates as an independent company with its own brand, products and services, and publishes everything publicly at alphaauron.com.",
          "Within the group, Alpha Auron represents the same approach we take with Skrionix AI: build something specific, launch it early, and improve it in public.",
        ],
        callout: {
          title: "Visit the venture",
          body: "All product, service and contact details for Alpha Auron live on the company's own website at alphaauron.com.",
        },
      },
      {
        id: "what-the-group-provides",
        heading: "What the group provides",
        paragraphs: [
          "Ventures supported by The KGV Group get shared infrastructure, engineering review, compliance guidance and go to market support. That means a small founding team can ship at the pace of a much larger company without rebuilding basics like hosting, security review and billing plumbing.",
        ],
        bullets: [
          "Shared edge infrastructure and monitoring",
          "Engineering and architecture review",
          "Compliance, contracts and finance support",
          "Go to market and distribution guidance",
        ],
      },
      {
        id: "how-to-reach-them",
        heading: "How to reach Alpha Auron",
        paragraphs: [
          "For anything related to Alpha Auron, the company's own website is the right place to start. For group level partnerships across Skrionix AI, Alpha Auron and Heroic Kart, you can mail contact@skrionix.in and we will route it internally.",
        ],
      },
    ],
  },
  {
    slug: "heroic-kart-kgv-venture",
    title: "Heroic Kart Private Limited: a venture supported by The KGV Group",
    category: "Startups",
    excerpt:
      "Meet Heroic Kart, one of the ventures supported and incubated by The KGV Group (Krish Global Ventures), operating its own brand at heroickart.com.",
    date: "2026-02-12",
    readTime: "4 min read",
    author: "The KGV Group team",
    tags: ["Heroic Kart", "Startups", "KGV Group"],
    sections: [
      {
        id: "who-is-heroic-kart",
        heading: "Who is Heroic Kart",
        paragraphs: [
          "Heroic Kart Private Limited is a venture supported by The KGV Group. Like Alpha Auron, it runs as an independent company with its own brand and its own customers, and everything public lives at heroickart.com.",
          "The group's role is to give the venture room to operate while removing the operational drag that slows early stage companies down.",
        ],
        callout: {
          title: "Visit the venture",
          body: "All product, service and contact details for Heroic Kart live on the company's own website at heroickart.com.",
        },
      },
      {
        id: "shared-standards",
        heading: "Shared standards across the portfolio",
        paragraphs: [
          "Every venture in the group is held to the same standards: clear pricing, honest documentation, secure infrastructure and support that answers. Those are the standards Skrionix AI is measured against too.",
        ],
      },
      {
        id: "collaboration",
        heading: "Working with more than one venture",
        paragraphs: [
          "Teams sometimes want to combine capabilities, for example running Skrionix AI voice campaigns for a Heroic Kart or Alpha Auron use case. That is exactly the kind of request we like, and it is easiest to start by mail.",
        ],
      },
    ],
  },
  {
    slug: "mid-call-tools-explained",
    title: "Mid-call tools: how the agent books, sends and syncs while still talking",
    category: "Features",
    excerpt:
      "A transcript is not an outcome. Here is how Skrionix AI executes real actions during a live call, and what that means for your CRM.",
    date: "2026-01-30",
    readTime: "6 min read",
    author: "Skrionix AI engineering",
    tags: ["Mid-call tools", "CRM", "WhatsApp"],
    sections: [
      {
        id: "the-problem",
        heading: "The problem with voice bots that only talk",
        paragraphs: [
          "Plenty of voice agents end a call by writing a transcript into a queue, then a human has to read it, open the CRM and re-enter everything by hand. The automation saves ten minutes of talking and creates five minutes of typing.",
          "Skrionix AI solves this by letting the agent call tools while the conversation is still live.",
        ],
      },
      {
        id: "how-tools-work",
        heading: "How tool calling works on a live call",
        paragraphs: [
          "You define any HTTP endpoint as a tool with a JSON schema. The model decides when the tool is needed, sends the arguments, and speaks the result back to the caller. Because lookups can take a moment, you can set a filler phrase so the caller hears something natural instead of silence.",
        ],
        bullets: [
          "book_site_visit: locks a calendar slot the moment the caller confirms",
          "send_whatsapp_brochure: pushes a PDF, map pin or payment link mid call",
          "check_order_status: reads live data from your store or backend",
          "sync_crm: writes disposition tags and extracted fields to HubSpot, Zoho, Salesforce or LeadSquared",
          "sip_transfer: bridges the caller to a human with a one line whisper summary",
        ],
        callout: {
          title: "Every tool call is logged",
          body: "You get an audit trail per call showing which tool ran, with what arguments, and what came back. Nothing happens silently.",
        },
      },
      {
        id: "latency-budget",
        heading: "Keeping the latency budget honest",
        paragraphs: [
          "Tools that take longer than about four seconds start to feel broken on a phone call. We recommend keeping tool responses fast, adding a spoken filler for anything slower, and hosting your webhook close to our Mumbai edge so round trips stay short.",
        ],
      },
    ],
  },
  {
    slug: "why-we-price-per-minute",
    title: "Why we price per minute, and what a channel actually costs",
    category: "Pricing",
    excerpt:
      "₹7 per minute, ₹9 per minute, ₹700 per month for a number, ₹700 per month per extra channel. Here is the reasoning behind every number.",
    date: "2026-01-14",
    readTime: "5 min read",
    author: "Skrionix AI team",
    tags: ["Pricing", "Billing", "Channels"],
    sections: [
      {
        id: "per-minute-only",
        heading: "One rate per connected minute",
        paragraphs: [
          "There is no monthly subscription and no setup fee. You pay for connected talk time only, at the rate of the voice tier you run. Standard and expressive neural voices are ₹7 per minute. Ultra lifelike HD voices, including custom brand clones, are ₹9 per minute because they cost more to synthesise in real time.",
          "That single rate already includes the telephony leg, streaming speech recognition, model reasoning, voice synthesis, recordings, transcripts and summaries. There are no separate invoices hiding behind it.",
        ],
      },
      {
        id: "number-and-channel",
        heading: "What the ₹700 covers",
        paragraphs: [
          "A dedicated +91 business number is ₹700 per month and includes one channel. A channel means one call at a time on that number. If you want five calls running at once, you add four extra channels at ₹700 per month each, and you can remove them any month.",
        ],
        bullets: [
          "Business number ₹700 per month, includes 1 channel and DLT registration in your name",
          "Extra channel ₹700 per month, adds one more simultaneous call",
          "Each channel handles roughly 55 dials an hour in practice",
          "Unanswered, busy and DND blocked dials are never billed",
        ],
        callout: {
          title: "Bring your own carrier",
          body: "Enterprise customers can skip the number fee entirely by connecting Exotel, Tata Tele, Twilio or Plivo over encrypted SIP, and pay only a custom per minute rate on volume.",
        },
      },
      {
        id: "planning-volume",
        heading: "Planning your volume",
        paragraphs: [
          "A simple way to estimate: take your daily dials, multiply by your connect rate and average talk time, then multiply by your rate per minute. The pricing page has an interactive estimator that does this for you and shows the number and channel cost separately.",
        ],
      },
    ],
  },
  {
    slug: "code-switching-14-languages",
    title: "Hinglish, Tanglish and 14 languages: how code-switching actually works",
    category: "Features",
    excerpt:
      "Real callers do not speak textbook scripts. Here is how Skrionix AI follows a caller who switches from Hindi to English mid sentence.",
    date: "2025-12-19",
    readTime: "5 min read",
    author: "Skrionix AI engineering",
    tags: ["Languages", "Hinglish", "Voices"],
    sections: [
      {
        id: "why-it-matters",
        heading: "Why code-switching matters",
        paragraphs: [
          "Ask a question in Hindi and many callers answer in English, or in a mix of both. A voice agent that only handles one language at a time either fails to understand or forces the caller to restart in a language they did not choose.",
          "Skrionix AI detects the switch within a single audio frame and adapts both transcription and the spoken response, without restarting the call and without changing persona.",
        ],
      },
      {
        id: "what-is-covered",
        heading: "Languages covered",
        paragraphs: [
          "The platform ships with 14 languages and more than 120 neural voices, including Hindi, Hinglish, Indian English, Telugu, Tamil, Marathi, Kannada, Malayalam, Gujarati, Bengali, Punjabi, US and UK English, Gulf Arabic and Spanish.",
        ],
        bullets: [
          "Automatic code-switching with English across Indian regional languages",
          "Indian name, city and rupee pronunciation handled natively",
          "Models tuned on real PSTN audio rather than studio recordings",
          "Custom brand voice cloning available on the HD voice tier",
        ],
      },
      {
        id: "custom-dialects",
        heading: "Custom dialects and cloned voices",
        paragraphs: [
          "If your customers speak a dialect we do not cover out of the box, our team can fine tune a model for it. Voice cloning needs about two minutes of clean studio audio with verified speaker consent.",
        ],
      },
    ],
  },
  {
    slug: "speed-to-lead-15-seconds",
    title: "Speed to lead: why 15 seconds changes everything",
    category: "Features",
    excerpt:
      "Lead quality decays by the minute. Here is how instant calling works in Skrionix AI, and what the auto retry engine does when nobody picks up.",
    date: "2025-12-02",
    readTime: "4 min read",
    author: "Skrionix AI team",
    tags: ["Lead calling", "Campaigns", "Retries"],
    sections: [
      {
        id: "the-window",
        heading: "The window that matters",
        paragraphs: [
          "Someone who fills a form is thinking about your product right now. Call within a few minutes and you reach a person who remembers you. Call the next day and you reach a person who has already moved on.",
          "Skrionix AI calls new leads in a median of 11.4 seconds, whether the lead arrives from Meta Lead Ads, Google Ads forms, your website, a portal or your CRM.",
        ],
      },
      {
        id: "auto-retries",
        heading: "What happens when nobody answers",
        paragraphs: [
          "Unanswered calls cost nothing and are handled by the retry engine. Busy numbers get a retry after a configurable delay, and a caller who says call me tomorrow at five gets a callback scheduled at exactly that time with the earlier attempt remembered.",
        ],
        bullets: [
          "Duplicate suppression so a lead is never called twice for one submission",
          "DND registry screening before every dial",
          "Calling windows enforced in IST, for example 9:30 AM to 8:00 PM",
          "Verbal callbacks detected and scheduled automatically",
        ],
        callout: {
          title: "Only connected time is billed",
          body: "Every retry, ring and no answer is free. You pay for the minutes where a real conversation happens.",
        },
      },
    ],
  },
  {
    slug: "how-kgv-group-builds-startups",
    title: "How The KGV Group builds and supports startups",
    category: "Company",
    excerpt:
      "The KGV Group (Krish Global Ventures) runs Skrionix AI as its flagship and supports Alpha Auron and Heroic Kart. Here is the operating model behind all three.",
    date: "2025-11-20",
    readTime: "4 min read",
    author: "The KGV Group team",
    tags: ["KGV Group", "Company", "Startups"],
    sections: [
      {
        id: "the-model",
        heading: "The operating model",
        paragraphs: [
          "Each venture in the group is a separate company with its own brand and its own customers. The group provides the unglamorous parts that usually slow teams down: infrastructure, security review, compliance, finance and hiring support.",
          "That structure lets a venture stay focused on its product while still shipping with the discipline of a much larger engineering organisation.",
        ],
      },
      {
        id: "shared-infrastructure",
        heading: "Shared infrastructure",
        paragraphs: [
          "Skrionix AI runs on group infrastructure with edge points of presence in Mumbai, Singapore and Frankfurt. Call media, recordings and transcripts are encrypted in transit and at rest, with India data residency by default.",
        ],
      },
      {
        id: "working-with-us",
        heading: "Working with the group",
        paragraphs: [
          "If you want to build on top of Skrionix AI, partner with one of the ventures, or explore something new with the group, mail contact@skrionix.in. Real engineers read that inbox.",
        ],
      },
    ],
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

export function getAdjacentPosts(slug: string): {
  prev: BlogPost | null;
  next: BlogPost | null;
} {
  const index = BLOG_POSTS.findIndex((post) => post.slug === slug);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: index > 0 ? BLOG_POSTS[index - 1] : null,
    next: index < BLOG_POSTS.length - 1 ? BLOG_POSTS[index + 1] : null,
  };
}

export function formatDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
