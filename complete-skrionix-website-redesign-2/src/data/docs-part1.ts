import type { DocPage } from "./docs-types";

export const DOCS_PART_1: DocPage[] = [
 {
 slug: "introduction",
 title: "Introduction to Skrionix AI",
 category: "Getting Started",
 description:
 "Learn how Skrionix AI powers ultra-low-latency, prompt-driven voice agents for inbound support, instant lead calling, and bulk campaigns across India and global markets.",
 readTime: "3 min read",
 badge: "Start here",
 sections: [
 {
 id: "what-is-skrionix",
 heading: "What is Skrionix AI?",
 paragraphs: [
 "Skrionix AI is a full-stack voice AI platform that lets product teams, founders, and call operations build, test, deploy, and monitor human-grade phone agents in minutes, simply by prompting.",
 "Instead of wiring together separate speech-to-text (ASR), LLM orchestration, text-to-speech (TTS), barge-in cancellation, and Indian telecom SIP trunks yourself, Skrionix bundles the entire real-time streaming pipeline behind a visual prompt studio and clean REST API.",
 ],
 bullets: [
 "Sub-400ms median voice-to-voice turnaround with natural interruption (barge-in) handling",
 "Native code-switching across Hindi, Hinglish, Indian English, Tamil, Telugu, Marathi, Kannada, Malayalam, Gujarati, Bengali, and global accents",
 "Mid-call agentic tool execution: book meetings, send WhatsApp confirmations, query your CRM, or warm-transfer to a human rep",
 "Pay strictly for connected talk time, ₹7/min (Starter), ₹9/min (Growth), or custom Enterprise volume pricing",
 ],
 },
 {
 id: "five-step-lifecycle",
 heading: "The 5-Step Agent Lifecycle",
 paragraphs: [
 "Every voice agent on app.skrionix.in follows a disciplined lifecycle designed for reliability on live carrier traffic:",
 ],
 steps: [
 {
 title: "1. Write",
 detail: "Describe your agent's role, language, qualification goals, and guardrails in plain text, or start from a ready-made industry template.",
 },
 {
 title: "2. Test",
 detail: "Run instant browser test calls and automated simulated caller scenarios to check objections, accents, and edge cases before dialing real leads.",
 },
 {
 title: "3. Add Functionalities",
 detail: "Attach knowledge bases (PDF/URLs), custom REST webhooks, calendar booking tools, WhatsApp triggers, and warm transfer targets via chat or drag-and-drop.",
 },
 {
 title: "4. Deploy",
 detail: "Connect a DLT-ready +91 or global number in 5 minutes, or bring your own SIP trunk (Exotel, Twilio, Plivo), and launch inbound or outbound traffic.",
 },
 {
 title: "5. Observe & Monitor",
 detail: "Inspect full call recordings, word-level transcripts, structured extracted fields, sentiment scores, latency metrics, and QA evaluations in real time.",
 },
 ],
 },
 {
 id: "platform-architecture",
 heading: "Streaming Pipeline Overview",
 paragraphs: [
 "Traditional turn-based voice bots wait for a complete transcript, wait for the full LLM response, and only then synthesize audio, creating awkward 3 to 5 second silences. Skrionix streams partial audio chunks end-to-end:",
 ],
 table: {
 headers: ["Layer", "Target Latency", "What Skrionix Handles"],
 rows: [
 ["Telephony & Edge Media", "20 to 45 ms", "Mumbai & global POPs, jitter buffers, noise suppression, VAD barge-in"],
 ["Streaming ASR", "80 to 120 ms", "Partial transcription with native Indian & bilingual code-switch models"],
 ["LLM + Tool Orchestrator", "140 to 210 ms", "State memory, RAG retrieval, structured field extraction, function calls"],
 ["Neural Streaming TTS", "70 to 110 ms", "Sentence/clause streaming with natural Hindi/regional prosody"],
 ],
 },
 callout: {
 type: "tip",
 title: "Ready to build your first agent?",
 body: "Create a free workspace at app.skrionix.in/signup and follow the 5-Minute Quickstart to place your first live test call with zero credit card required.",
 },
 },
 ],
 },
 {
 slug: "quickstart",
 title: "5-Minute Quickstart Guide",
 category: "Getting Started",
 description:
 "Go from zero to a live AI phone call in under five minutes using either the Skrionix visual studio or the REST API.",
 readTime: "4 min read",
 badge: "Popular",
 sections: [
 {
 id: "prerequisites",
 heading: "Prerequisites",
 paragraphs: [
 "All you need to complete this guide is a free Skrionix account and a phone number where you can receive a test call.",
 ],
 bullets: [
 "Sign up at app.skrionix.in/signup (free starter credits included, no card required)",
 "Copy your workspace API key from Settings → API Keys (skx_live_...)",
 "Node.js 18+ or Python 3.9+ if running the SDK examples",
 ],
 },
 {
 id: "step-1-create-agent",
 heading: "Step 1: Create an Agent via Prompt",
 paragraphs: [
 "Inside app.skrionix.in, click Create Agent and enter a plain-text prompt, or create one programmatically via POST /v1/agents.",
 ],
 codeTabs: [
 {
 label: "cURL",
 language: "bash",
 code: `curl -X POST https://api.skrionix.in/v1/agents \\
 -H "Authorization: Bearer $SKRIONIX_API_KEY" \\
 -H "Content-Type: application/json" \\
 -d '{
 "name": "Nest Realty Lead Qualifier",
 "voice_id": "ananya_hi_en_hd",
 "tier": "growth",
 "language": "hi-IN",
 "code_switching": ["en-IN"],
 "first_message": "Namaste {{customer_name}} ji! Main Ananya bol rahi hoon Nest Realty se. Kya 2 minute baat ho sakti hai?",
 "system_prompt": "You are Ananya, a warm real estate assistant for Nest Realty Noida. Qualify budget, BHK preference, and offer a Saturday 11 AM or Sunday 4 PM site visit.",
 "extract_fields": ["budget_band", "bhk_preference", "visit_slot", "lead_status"]
 }'`,
 },
 {
 label: "Node.js",
 language: "typescript",
 code: `const res = await fetch("https://api.skrionix.in/v1/agents", {
 method: "POST",
 headers: {
 Authorization: \`Bearer \${process.env.SKRIONIX_API_KEY}\`,
 "Content-Type": "application/json",
 },
 body: JSON.stringify({
 name: "Nest Realty Lead Qualifier",
 voice_id: "ananya_hi_en_hd",
 tier: "growth",
 language: "hi-IN",
 code_switching: ["en-IN"],
 first_message:
 "Namaste {{customer_name}} ji! Main Ananya bol rahi hoon Nest Realty se.",
 system_prompt:
 "You are Ananya, a warm real estate assistant. Qualify budget, BHK, and book a weekend site visit.",
 extract_fields: ["budget_band", "bhk_preference", "visit_slot"],
 }),
});

const agent = await res.json();
console.log("Created agent:", agent.id);`,
 },
 {
 label: "Python",
 language: "python",
 code: `import os, requests

response = requests.post(
 "https://api.skrionix.in/v1/agents",
 headers={"Authorization": f"Bearer {os.environ['SKRIONIX_API_KEY']}"},
 json={
 "name": "Nest Realty Lead Qualifier",
 "voice_id": "ananya_hi_en_hd",
 "tier": "growth",
 "language": "hi-IN",
 "code_switching": ["en-IN"],
 "first_message": "Namaste {{customer_name}} ji! Main Ananya bol rahi hoon Nest Realty se.",
 "system_prompt": "Qualify budget, BHK preference, and book a weekend site visit.",
 "extract_fields": ["budget_band", "bhk_preference", "visit_slot"],
 })
print(response.json()["id"])`,
 },
 ],
 },
 {
 id: "step-2-place-call",
 heading: "Step 2: Trigger Your First Outbound Call",
 paragraphs: [
 "Pass the returned agent_id and any dynamic template variables ({{customer_name}}, {{project}}) to dial your phone immediately.",
 ],
 codeTabs: [
 {
 label: "cURL",
 language: "bash",
 code: `curl -X POST https://api.skrionix.in/v1/calls/outbound \\
 -H "Authorization: Bearer $SKRIONIX_API_KEY" \\
 -H "Content-Type: application/json" \\
 -d '{
 "agent_id": "agt_01J9SKX82N",
 "to": "+919820451290",
 "from": "+918045681200",
 "variables": {
 "customer_name": "Rahul",
 "project": "Sector 150 Towers"
 },
 "webhook_url": "https://yourapp.com/webhooks/skrionix"
 }'`,
 },
 {
 label: "Node.js",
 language: "typescript",
 code: `const callRes = await fetch("https://api.skrionix.in/v1/calls/outbound", {
 method: "POST",
 headers: {
 Authorization: \`Bearer \${process.env.SKRIONIX_API_KEY}\`,
 "Content-Type": "application/json",
 },
 body: JSON.stringify({
 agent_id: "agt_01J9SKX82N",
 to: "+919820451290",
 variables: { customer_name: "Rahul" },
 webhook_url: "https://yourapp.com/webhooks/skrionix",
 }),
});
const call = await callRes.json();
console.log("Call queued:", call.call_id);`,
 },
 ],
 callout: {
 type: "info",
 title: "Unanswered calls are never billed",
 body: "If your test call goes busy, unanswered, or reaches voicemail before conversation starts, ₹0 is deducted from your balance.",
 },
 },
 {
 id: "step-3-inspect-result",
 heading: "Step 3: Inspect Recording, Transcript & Extracted Fields",
 paragraphs: [
 "Within 2 seconds of hang-up, Skrionix posts a call.completed webhook event containing the stereo recording URL, timestamped transcript, concise AI summary, sentiment, connected duration, and structured JSON fields.",
 ],
 },
 ],
 },
 {
 slug: "authentication",
 title: "Authentication & API Keys",
 category: "Getting Started",
 description:
 "Authenticate server-side requests using scoped Bearer API keys, rotate secrets safely, and isolate staging vs production workspaces.",
 readTime: "3 min read",
 sections: [
 {
 id: "bearer-auth",
 heading: "Bearer Token Header",
 paragraphs: [
 "All Skrionix REST API endpoints are served over HTTPS at https://api.skrionix.in/v1. Include your workspace API key in the Authorization header on every request.",
 ],
 codeTabs: [
 {
 label: "HTTP Header",
 language: "http",
 code: `Authorization: Bearer skx_live_9f8a2b1c4d5e6f7a8b9c0d1e2f3a4b5c
Content-Type: application/json`,
 },
 ],
 callout: {
 type: "warning",
 title: "Keep secret keys server-side",
 body: "Never expose skx_live_ keys in client-side JavaScript, mobile apps, or public Git repositories. Use short-lived ephemeral browser tokens for WebRTC test calls.",
 },
 },
 {
 id: "key-scopes",
 heading: "Key Prefixes & Scopes",
 paragraphs: [
 "Skrionix supports granular role scopes so CI pipelines, CRM connectors, and analytics jobs follow least-privilege access.",
 ],
 table: {
 headers: ["Prefix", "Environment", "Typical Scopes"],
 rows: [
 ["skx_live_", "Production", "calls:write, agents:read, campaigns:write, webhooks:manage"],
 ["skx_test_", "Sandbox", "Simulates calls without carrier spend; returns mock recordings"],
 ["skx_ro_", "Read-Only", "calls:read, analytics:read for BI dashboards & warehouse sync"],
 ],
 },
 },
 {
 id: "rate-limits",
 heading: "API Rate Limits",
 paragraphs: [
 "Default API rate limits protect your credit pool from runaway loops. Response headers include X-RateLimit-Limit, X-RateLimit-Remaining, and X-RateLimit-Reset.",
 ],
 table: {
 headers: ["Plan Tier", "REST Requests / min", "Concurrent Calls"],
 rows: [
 ["Starter (₹7/min)", "300 req/min", "Up to 10 channels"],
 ["Growth (₹9/min)", "1,500 req/min", "Up to 100 channels"],
 ["Enterprise (Custom)", "Custom (10,000+)", "Unlimited dedicated pools"],
 ],
 },
 },
 ],
 },
 {
 slug: "plans-billing",
 title: "Plans, Credits & Per-Minute Billing",
 category: "Getting Started",
 description:
 "Understand Skrionix's transparent pay-for-talk-time billing model: Starter (₹7/min), Growth (₹9/min), and Enterprise Custom plans.",
 readTime: "4 min read",
 sections: [
 {
 id: "plan-overview",
 heading: "Per-Minute Plans",
 paragraphs: [
 "Skrionix never charges setup fees, mandatory platform seat fees, or unanswered call charges. You pay strictly for connected voice talk time rounded fairly per second after the first 6 seconds.",
 ],
 table: {
 headers: ["Plan", "Connected Rate", "Voice Engine", "Ideal For"],
 rows: [
 ["Starter", "₹7 / min", "Standard & Expressive Neural", "Lead follow-ups, COD verification, reminders, SMB support"],
 ["Growth", "₹9 / min", "Ultra-Lifelike HD + Custom Clone", "High-converting sales, clinics, premium brand reception"],
 ["Enterprise", "Custom (Talk to us)", "Dedicated studio / BYOC SIP", "100,000+ min/mo teams, BFSI, BPOs, custom SLAs"],
 ],
 },
 },
 {
 id: "whats-included",
 heading: "What is Included in Every Connected Minute?",
 paragraphs: [
 "Unlike raw developer APIs that bill you separately for telephony, STT, LLM tokens, TTS characters, and recording storage, every Skrionix minute is all-inclusive:",
 ],
 bullets: [
 "Inbound or outbound Indian PSTN carrier leg (when using Skrionix numbers)",
 "Real-time streaming speech recognition (ASR) in 12+ languages",
 "LLM reasoning, RAG knowledge retrieval & structured extraction",
 "Neural voice synthesis (TTS) with full barge-in support",
 "90-day stereo call recording retention, transcript & AI summary",
 ],
 },
 {
 id: "numbers-channels",
 heading: "Business Numbers & GST",
 paragraphs: [
 "A dedicated +91 IVRS-ready business number with 1 included calling channel is ₹700/month. Each extra concurrent channel is ₹700/month and can be added or removed anytime directly from your billing console, one channel means one call at a time on your number. All published INR prices exclude 18% GST; GST-compliant tax invoices with your GSTIN are emailed automatically on every top-up.",
 ],
 callout: {
 type: "info",
 title: "Need volume discounts or Enterprise invoicing?",
 body: "Teams running high monthly volumes qualify for custom rates, postpaid NEFT/wire invoicing, and BYOC SIP trunk pricing. Email contact@skrionix.in or visit our Contact page.",
 },
 },
 ],
 },
 {
 slug: "creating-agents",
 title: "Creating & Prompting Voice Agents",
 category: "Voice Agents",
 description:
 "Design natural, reliable AI voice assistants using plain-text prompts, reusable templates, dynamic variables, and structured post-call schemas.",
 readTime: "5 min read",
 sections: [
 {
 id: "anatomy-of-agent",
 heading: "Anatomy of a Skrionix Agent",
 paragraphs: [
 "Every Skrionix agent consists of five composable blocks that you can edit via natural-language chat ('make her slightly warmer and ask about loan pre-approval before closing') or structured JSON configuration:",
 ],
 bullets: [
 "Persona & System Prompt, identity, tone, conversation goals, and strict guardrails",
 "First Message & Initiation Mode, AI speaks first (outbound) vs waits for caller greeting (inbound)",
 "Voice & Language Profile, Starter (₹7/min) or Growth HD (₹9/min) voice, speaking rate, and allowed code-switching languages",
 "Tools & Knowledge Base, connected documents, webhooks, calendar slots, WhatsApp templates, and transfer numbers",
 "Post-Call Extraction Schema, typed fields returned automatically at hang-up (strings, booleans, enums, ISO dates)",
 ],
 },
 {
 id: "dynamic-variables",
 heading: "Using Dynamic Variables",
 paragraphs: [
 "Inject CRM context into any prompt or first message using double curly braces {{variable_name}}. You can also define fallback defaults like {{customer_name | there}} so calls never sound robotic when a field is empty.",
 ],
 codeTabs: [
 {
 label: "Prompt Template",
 language: "text",
 code: `Greeting: "Namaste {{customer_name | sir/ma'am}}! Main Ananya bol rahi hoon {{company_name}} se."

Context:
- Lead Source: {{lead_source}}
- Interested Product: {{product_name}}
- City: {{city}}
- Previous Note: {{last_note | First time calling}}`,
 },
 ],
 },
 {
 id: "versioning-drafts",
 heading: "Versioning & Safe Rollouts",
 paragraphs: [
 "Every saved prompt edit creates an immutable version snapshot (v1, v2, v3…). You can test drafts in the browser simulator or send 10% canary traffic to a new prompt before promoting it to production.",
 ],
 },
 ],
 },
 {
 slug: "prompt-engineering",
 title: "Voice Prompt Engineering Best Practices",
 category: "Voice Agents",
 description:
 "Write concise, spoken-first prompts that keep phone calls natural, crisp, and resistant to off-topic tangents.",
 readTime: "6 min read",
 sections: [
 {
 id: "spoken-vs-written",
 heading: "Write for the Ear, Not the Screen",
 paragraphs: [
 "Prompts written like chatbot essays cause voice agents to speak long monologues that callers interrupt. Keep every turn under 2 short sentences and ask one question at a time.",
 ],
 table: {
 headers: ["Avoid (Chatbot Style)", "Prefer (Spoken Voice Style)"],
 rows: [
 ["Here are 4 bullet points covering our features, pricing, SLA, and onboarding...", "We offer two simple plans: Starter at ₹7 a minute and Growth at ₹9. Would you like me to share which fits your call volume?"],
 ["Please tell me your full name, email address, company size, and budget.", "To get started, roughly how many calls does your team handle each day?"],
 ["Markdown **bold**, URLs like https://..., emoji", "Natural pauses, spoken digits ('double nine four zero'), no URLs read aloud"],
 ],
 },
 },
 {
 id: "recommended-structure",
 heading: "Recommended 5-Block Prompt Structure",
 paragraphs: [
 "Our highest-converting production agents use a clean modular outline:",
 ],
 steps: [
 { title: "Identity & Tone", detail: "1 to 2 lines defining name, company, warmth, and pacing." },
 { title: "Primary Objective", detail: "Single clear success outcome (e.g., confirm COD order or book a site visit)." },
 { title: "Conversation Flow", detail: "Numbered stages with short branching transitions." },
 { title: "Objection Handling", detail: "Brief 1-sentence responses to 'I am busy', 'Send on WhatsApp', or 'Too expensive'." },
 { title: "Guardrails & Escalation", detail: "Never invent prices, dates, or policy terms; warm-transfer when uncertain." },
 ],
 },
 {
 id: "numbers-pronunciation",
 heading: "Numbers, Dates & Currency Formatting",
 paragraphs: [
 "Remind your agent to pronounce Indian currency naturally ('one crore forty-five lakhs' instead of '14.5 million') and confirm phone numbers or OTP-free booking slots in groups of 2 to 3 digits.",
 ],
 },
 ],
 },
 {
 slug: "voices-languages",
 title: "Voices, Languages & Code-Switching",
 category: "Voice Agents",
 description:
 "Configure expressive neural voices across 12+ Indian and global languages with automatic mid-sentence bilingual switching.",
 readTime: "4 min read",
 sections: [
 {
 id: "supported-languages",
 heading: "Supported Languages & Accents",
 paragraphs: [
 "Skrionix maintains native acoustic models tuned specifically for real Indian telephony audio (8kHz/16kHz PSTN lines), background traffic noise, and bilingual urban speech.",
 ],
 table: {
 headers: ["Language", "Locale Code", "Auto Code-Switch", "Available Voices"],
 rows: [
 ["Hindi / Hinglish", "hi-IN", "Yes (with en-IN)", "14+ voices"],
 ["Indian English", "en-IN", "Yes (with hi/regional)", "18+ voices"],
 ["Telugu", "te-IN", "Yes (with en-IN)", "8 voices"],
 ["Tamil", "ta-IN", "Yes (with en-IN)", "8 voices"],
 ["Marathi", "mr-IN", "Yes (with hi/en)", "8 voices"],
 ["Kannada", "kn-IN", "Yes (with en-IN)", "6 voices"],
 ["Malayalam", "ml-IN", "Yes (with en-IN)", "6 voices"],
 ["Gujarati / Bengali / Punjabi", "gu-IN / bn-IN / pa-IN", "Yes", "17 voices"],
 ["US / UK English, Arabic, Spanish", "en-US / en-GB / ar-AE / es-ES", "Optional", "38+ voices"],
 ],
 },
 },
 {
 id: "auto-code-switching",
 heading: "Automatic Mid-Call Language Switching",
 paragraphs: [
 "When a caller answers a Hindi greeting in English ('Actually can we speak in English?') or switches from Tamil to English mid-sentence, Skrionix detects the shift on the first 400ms frame and adapts both transcription and response voice seamlessly without restarting the call.",
 ],
 codeTabs: [
 {
 label: "Voice Config JSON",
 language: "json",
 code: `{
 "voice_id": "ananya_hi_en_hd",
 "primary_language": "hi-IN",
 "allowed_switch_languages": ["en-IN", "mr-IN"],
 "speaking_rate": 1.02,
 "barge_in_sensitivity": "medium",
 "ambient_sound": "subtle_office_low"
}`,
 },
 ],
 },
 {
 id: "voice-cloning",
 heading: "Custom Brand Voice Cloning (Growth & Enterprise)",
 paragraphs: [
 "Upload 2 minutes of clean studio audio (with verified speaker consent) to clone your brand's signature voice. Available on Growth (₹9/min) and Enterprise workspaces.",
 ],
 },
 ],
 },
 {
 slug: "knowledge-base",
 title: "Knowledge Base & RAG Grounding",
 category: "Voice Agents",
 description:
 "Ground your voice agent in accurate PDF brochures, price sheets, FAQs, and live web pages with low-latency hybrid retrieval.",
 readTime: "4 min read",
 sections: [
 {
 id: "how-rag-works",
 heading: "Sub-60ms Voice RAG",
 paragraphs: [
 "Standard document search can add 800ms+ of dead air to a phone call. Skrionix indexes your documents into edge vector shards and fires speculative retrieval while the caller is finishing their question, keeping lookup latency under 60ms.",
 ],
 bullets: [
 "Supported sources: PDF, DOCX, TXT, CSV price lists, Markdown, and auto-crawled URLs",
 "Automatic chunking & semantic reranking optimized for concise spoken answers",
 "Zero-hallucination guardrail: instruct agents to offer a callback or WhatsApp PDF when a fact is missing",
 ],
 },
 {
 id: "upload-api",
 heading: "Uploading Documents via API",
 paragraphs: [
 "Attach up to 50 documents per knowledge base and share one knowledge base across multiple agents.",
 ],
 codeTabs: [
 {
 label: "cURL",
 language: "bash",
 code: `curl -X POST https://api.skrionix.in/v1/knowledge-bases/kb_realty_01/documents \\
 -H "Authorization: Bearer $SKRIONIX_API_KEY" \\
 -F "file=@sector-150-price-sheet.pdf" \\
 -F "metadata={\\"project\\":\\"Tower C\\",\\"effective\\":\\"2026-Q2\\"}"`,
 },
 ],
 },
 ],
 },
 {
 slug: "phone-numbers",
 title: "Phone Numbers & Digital KYC",
 category: "Telephony & Calls",
 description:
 "Provision IVRS-ready +91 business numbers and global virtual numbers in minutes with guided digital KYC.",
 readTime: "4 min read",
 sections: [
 {
 id: "india-numbers",
 heading: "Provisioning +91 Business Numbers",
 paragraphs: [
 "Order dedicated virtual mobile or landline (+91-80, +91-22, +91-11, +91-40, +91-44) numbers right inside the Skrionix console. Each dedicated number costs ₹700/month and includes 1 concurrent calling channel (one call at a time). Each additional channel is ₹700/month.",
 ],
 steps: [
 { title: "Select Circle & Type", detail: "Choose your preferred Indian telecom circle (Bengaluru, Mumbai, Delhi NCR, etc.) or toll-free 1800 prefix." },
 { title: "Submit Digital KYC", detail: "Upload Certificate of Incorporation / GST certificate, company PAN, and authorized signatory Aadhaar/PAN." },
 { title: "Instant Activation", detail: "Most standard KYCs verify within 5 to 30 minutes during business hours. Assign directly to any inbound or outbound agent." },
 ],
 },
 {
 id: "global-numbers",
 heading: "International Numbers",
 paragraphs: [
 "Provision US (+1), UK (+44), UAE (+971), Singapore (+65), and Australia (+61) numbers via our global carrier partners or connect your existing Twilio/Plivo inventory via SIP trunking.",
 ],
 },
 ],
 },
 {
 slug: "inbound-calls",
 title: "Handling 24/7 Inbound Calls",
 category: "Telephony & Calls",
 description:
 "Replace rigid 'Press 1 for Sales' IVR trees with an intelligent AI receptionist that answers on the first ring day and night.",
 readTime: "4 min read",
 sections: [
 {
 id: "binding-number",
 heading: "Routing Your Business Number to Skrionix",
 paragraphs: [
 "You can either publish a newly provisioned Skrionix number directly on your website and Google Business Profile, or configure unconditional / after-hours call forwarding from your existing office reception line.",
 ],
 bullets: [
 "Answer every caller on Ring 1 with zero hold music",
 "Handle up to 100+ simultaneous inbound callers during ad spikes or launches",
 "Recognize returning callers via real-time pre-call CRM webhook lookup",
 "Schedule business-hours vs after-hours personas automatically",
 ],
 },
 {
 id: "pre-call-lookup",
 heading: "Dynamic Pre-Call Caller Personalization",
 paragraphs: [
 "Configure an inbound webhook so Skrionix fetches the caller's name, active order, or open support ticket before saying hello (must respond within 300ms).",
 ],
 codeTabs: [
 {
 label: "Webhook Response JSON",
 language: "json",
 code: `{
 "variables": {
 "customer_name": "Karthik Nair",
 "membership_tier": "Priority",
 "last_order_status": "Out for delivery today by 6 PM"
 },
 "override_first_message": "Welcome back Karthik! This is Meera at Verve Support. Calling about your order arriving today?"
}`,
 },
 ],
 },
 ],
 },
 {
 slug: "outbound-campaigns",
 title: "Outbound Lead Calling & Bulk Campaigns",
 category: "Telephony & Calls",
 description:
 "Dial new ad leads in under 15 seconds or run CSV bulk campaigns with smart pacing, calling hours, DND checks, and automatic retries.",
 readTime: "5 min read",
 sections: [
 {
 id: "instant-vs-bulk",
 heading: "Instant Speed-to-Lead vs Bulk Campaigns",
 paragraphs: [
 "Skrionix supports both event-driven single calls (triggered the second someone submits a Meta Lead Ad, Google Form, or website form) and high-throughput CSV bulk campaigns across thousands of contacts.",
 ],
 table: {
 headers: ["Feature", "Instant Lead Call", "Bulk CSV Campaign"],
 rows: [
 ["Trigger", "REST API, Zapier, Make, CRM Webhook", "CSV upload or Batch API"],
 ["Typical Dial Time", "< 15 seconds after lead submission", "Paced across calling window"],
 ["Duplicate Guard", "Skips repeat submissions within X hours", "Automatic phone deduplication"],
 ["Smart Auto-Retries", "Configurable (e.g. +2h, +1d)", "Busy / no-answer / 'call me at 5 PM'"],
 ],
 },
 },
 {
 id: "smart-retry-rules",
 heading: "Auto-Retries & Callback Extraction",
 paragraphs: [
 "When a prospect says 'I'm driving right now, call me at 5 PM tomorrow', Skrionix automatically detects the callback request, logs the exact ISO timestamp, and schedules the follow-up call with full context of the earlier attempt.",
 ],
 codeTabs: [
 {
 label: "Campaign Policy JSON",
 language: "json",
 code: `{
 "calling_window": {
 "timezone": "Asia/Kolkata",
 "start": "09:30",
 "end": "20:00",
 "days": ["MON", "TUE", "WED", "THU", "FRI", "SAT"]
 },
 "concurrency_limit": 20,
 "respect_dnd": true,
 "retry_policy": {
 "max_attempts": 3,
 "on_busy_delay_minutes": 90,
 "on_no_answer_delay_minutes": 240,
 "honor_verbal_callback": true
 }
}`,
 },
 ],
 },
 ],
 },
];
