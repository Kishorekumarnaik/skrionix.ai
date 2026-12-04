import type { DocPage } from "./docs-types";

export const DOCS_PART_2: DocPage[] = [
 {
 slug: "sip-trunking",
 title: "Custom SIP Trunking & BYOC",
 category: "Telephony & Calls",
 description:
 "Connect your existing Exotel, Twilio, Plivo, Tata Tele, or enterprise PBX SIP trunks directly to Skrionix edge media nodes.",
 readTime: "5 min read",
 badge: "Enterprise",
 sections: [
 {
 id: "byoc-overview",
 heading: "Bring Your Own Carrier (BYOC)",
 paragraphs: [
 "Enterprise teams with existing carrier contracts, PRI lines, or country-specific telecom numbers can connect directly over encrypted SIP (TLS + SRTP) or IP-whitelisted UDP/TCP SIP trunks to our Mumbai (ap-south-1) and Frankfurt/US-East POPs.",
 ],
 table: {
 headers: ["Parameter", "Skrionix India Edge (Mumbai)", "Skrionix Global Edge"],
 rows: [
 ["SIP Origination URI", "sip.in.skrionix.in:5061 (TLS)", "sip.global.skrionix.in:5061 (TLS)"],
 ["Supported Codecs", "PCMU (G.711u), PCMA (G.711a), Opus 16kHz", "PCMU, PCMA, Opus 16kHz"],
 ["DTMF Signaling", "RFC 2833 / SIP INFO", "RFC 2833 / SIP INFO"],
 ["Media Encryption", "SRTP (SDES / AES_CM_128)", "SRTP (SDES / AES_CM_128)"],
 ],
 },
 },
 {
 id: "carrier-guides",
 heading: "Supported Providers",
 paragraphs: [
 "Pre-tested SIP trunk profiles are built into Settings → Telephony → Custom SIP Trunks for:",
 ],
 bullets: [
 "Exotel & Knowlarity (India domestic +91 cloud telephony)",
 "Tata Tele Business Services & Airtel IQ SIP",
 "Twilio Elastic SIP Trunking & Plivo Zentrunk",
 "Asterisk, FreeSWITCH, Genesys Cloud & Amazon Connect",
 ],
 callout: {
 type: "tip",
 title: "Need static IP whitelisting?",
 body: "Email contact@skrionix.in with your workspace ID to request our dedicated Mumbai HA CIDR block and SIP test credentials.",
 },
 },
 ],
 },
 {
 slug: "mid-call-tools",
 title: "Mid-Call Function Calling & Tools",
 category: "Tools & Workflows",
 description:
 "Give your voice agent real-time hands: look up orders, check doctor availability, book calendar slots, and send WhatsApp messages while speaking.",
 readTime: "6 min read",
 sections: [
 {
 id: "how-tools-work",
 heading: "Agentic Actions During a Live Call",
 paragraphs: [
 "A Skrionix agent doesn't wait for the call to finish to do real work. Define any JSON-schema HTTP endpoint as a tool and set an optional filler phrase ('Let me quickly check Saturday slots for you...') so the caller hears natural feedback while your API executes.",
 ],
 codeTabs: [
 {
 label: "Tool Definition JSON",
 language: "json",
 code: `{
 "name": "book_site_visit",
 "description": "Book a property site visit slot once caller confirms date and time.",
 "url": "https://api.yourcrm.com/skrionix/book-visit",
 "method": "POST",
 "timeout_ms": 4000,
 "speak_during_execution": "Just a second, locking in that visit slot for you.",
 "headers": {
 "X-API-Key": "{{secret.CRM_KEY}}"
 },
 "parameters": {
 "type": "object",
 "properties": {
 "lead_phone": { "type": "string" },
 "visit_datetime_ist": { "type": "string", "format": "date-time" },
 "project_code": { "type": "string", "enum": ["SEC150", "GOLF_EXT"] },
 "send_whatsapp_pin": { "type": "boolean" }
 },
 "required": ["lead_phone", "visit_datetime_ist", "project_code"]
 }
}`,
 },
 ],
 },
 {
 id: "built-in-tools",
 heading: "Built-In One-Click Tools",
 paragraphs: [
 "No custom backend required for common workflows, toggle these native tools directly inside your agent studio:",
 ],
 bullets: [
 "Cal.com & Google Calendar live availability + booking",
 "WhatsApp Business template messages (Interakt, Wati, AiSensy, Meta Cloud API)",
 "Transactional SMS with DLT template ID mapping",
 "Send DTMF tones (useful for navigating outbound IVR menus)",
 "End call gracefully once objective is completed or caller declines",
 ],
 },
 ],
 },
 {
 slug: "call-transfers",
 title: "Warm Transfers & Human Escalation",
 category: "Tools & Workflows",
 description:
 "Hand off high-intent buyers, VIP accounts, or sensitive support complaints directly to your human team with zero lost context.",
 readTime: "4 min read",
 sections: [
 {
 id: "cold-vs-warm",
 heading: "Cold Transfer vs Warm Whisper Transfer",
 paragraphs: [
 "Choose how Skrionix bridges calls to your human agents based on your workflow:",
 ],
 table: {
 headers: ["Mode", "Caller Experience", "Human Rep Experience"],
 rows: [
 ["Cold Transfer (SIP REFER)", "Immediate redirect to destination phone/queue", "Answers directly without briefing"],
 ["Warm Transfer (Whisper)", "Brief soft hold tone for ~6 seconds", "AI whispers a 1-sentence summary ('Rahul, 3 BHK Noida, budget ₹1.5 Cr') before bridging"],
 ["Fallback to Callback", "If no rep answers within 20s, AI returns to call", "Priority Slack/CRM alert with callback task"],
 ],
 },
 },
 {
 id: "routing-rules",
 heading: "Conditional Department Routing",
 paragraphs: [
 "Configure multiple transfer destinations (Sales Closing Desk, Billing, Emergency Nurse Line) inside a single agent and define exact trigger conditions in plain English.",
 ],
 },
 ],
 },
 {
 slug: "crm-integrations",
 title: "CRM & Automation Integrations",
 category: "Tools & Workflows",
 description:
 "Connect HubSpot, Salesforce, Zoho CRM, LeadSquared, Shopify, Zapier, Make, and Meta Lead Ads with two-way sync.",
 readTime: "5 min read",
 sections: [
 {
 id: "native-connectors",
 heading: "Native Bi-Directional Connectors",
 paragraphs: [
 "On Growth (₹9/min) and Enterprise plans, Skrionix syncs natively without third-party automation fees, triggering calls on new leads and automatically logging recordings, transcripts, disposition tags, and next follow-up tasks back onto the contact record.",
 ],
 table: {
 headers: ["Platform", "Trigger Inbound to Skrionix", "Auto Write-Back After Call"],
 rows: [
 ["LeadSquared", "New lead / stage change", "Activity note, audio URL, custom fields"],
 ["HubSpot", "Form fill / list enrollment", "Call engagement, transcript, lifecycle stage"],
 ["Zoho CRM", "Lead created / webhook", "Call log module, status, owner task"],
 ["Salesforce", "Flow / Platform Event", "Task object, recording link, opportunity fields"],
 ["Shopify", "COD order created", "Order tags (COD_CONFIRMED / CANCEL_REQ)"],
 ["Meta Lead Ads", "Instant Leadgen webhook", "Calls within 15s + Google Sheet/CRM sync"],
 ],
 },
 },
 {
 id: "zapier-make",
 heading: "Zapier, Make & Pabbly Connect",
 paragraphs: [
 "Starter (₹7/min) workspaces can connect 5,000+ apps in under 2 minutes using our Zapier/Make action ('Start Outbound AI Call') and instant trigger ('When Call Completes').",
 ],
 },
 ],
 },
 {
 slug: "api-calls",
 title: "Calls REST API Reference",
 category: "API Reference",
 description:
 "Trigger outbound calls, retrieve real-time status, download stereo recordings, and fetch structured transcripts and extracted JSON fields.",
 readTime: "5 min read",
 method: "POST",
 endpoint: "/v1/calls/outbound",
 sections: [
 {
 id: "create-outbound-call",
 heading: "POST /v1/calls/outbound",
 paragraphs: [
 "Queues an immediate outbound voice AI call to an E.164 phone number.",
 ],
 table: {
 headers: ["Field", "Type", "Required", "Description"],
 rows: [
 ["agent_id", "string", "Yes", "Unique Skrionix agent identifier (agt_...)"],
 ["to", "string", "Yes", "Destination phone in E.164 format (+9198...)"],
 ["from", "string", "No", "Caller ID number assigned to your workspace"],
 ["variables", "object", "No", "Key-value variables injected into {{placeholders}}"],
 ["webhook_url", "string", "No", "Override default workspace completion webhook"],
 ["max_duration_sec", "integer", "No", "Hard safety cap (default 600s, max 3600s)"],
 ["metadata", "object", "No", "Opaque JSON echoed back in webhooks (e.g. CRM lead ID)"],
 ],
 },
 codeTabs: [
 {
 label: "Request (cURL)",
 language: "bash",
 code: `curl -X POST https://api.skrionix.in/v1/calls/outbound \\
 -H "Authorization: Bearer $SKRIONIX_API_KEY" \\
 -H "Content-Type: application/json" \\
 -d '{
 "agent_id": "agt_01J9SKX82N",
 "to": "+919820451290",
 "max_duration_sec": 420,
 "variables": { "customer_name": "Rohan", "plan": "Growth" },
 "metadata": { "crm_lead_id": "lsq_99281" }
 }'`,
 },
 {
 label: "201 Response",
 language: "json",
 code: `{
 "call_id": "call_01J9T4K8M2P",
 "status": "queued",
 "agent_id": "agt_01J9SKX82N",
 "to": "+919820451290",
 "from": "+918045681200",
 "rate_per_min_inr": 9,
 "created_at": "2026-04-12T10:15:22Z"
}`,
 },
 ],
 },
 {
 id: "get-call-details",
 heading: "GET /v1/calls/:call_id",
 paragraphs: [
 "Fetch full telemetry, recording URL, word-level transcript, sentiment, extracted fields, and billed INR cost for any call.",
 ],
 codeTabs: [
 {
 label: "cURL",
 language: "bash",
 code: `curl https://api.skrionix.in/v1/calls/call_01J9T4K8M2P \\
 -H "Authorization: Bearer $SKRIONIX_API_KEY"`,
 },
 {
 label: "200 Response",
 language: "json",
 code: `{
 "call_id": "call_01J9T4K8M2P",
 "status": "completed",
 "end_reason": "goal_achieved",
 "connected_seconds": 68,
 "cost_inr": 10.20,
 "tier": "growth",
 "recording_url": "https://cdn.skrionix.in/rec/call_01J9T4K8M2P.mp3",
 "summary": "Caller confirmed interest in Tower C 3 BHK and booked a Saturday 11 AM visit.",
 "sentiment": "positive",
 "extracted_fields": {
 "budget_band": "1.4-1.6 Cr",
 "bhk_preference": "3 BHK",
 "visit_slot": "2026-04-18T11:00:00+05:30"
 }
}`,
 },
 ],
 },
 ],
 },
 {
 slug: "api-agents",
 title: "Agents REST API Reference",
 category: "API Reference",
 description:
 "Programmatically list, create, update, version, and delete voice agents for multi-tenant SaaS apps and agencies.",
 readTime: "4 min read",
 method: "GET",
 endpoint: "/v1/agents",
 sections: [
 {
 id: "endpoints-summary",
 heading: "Available Agent Endpoints",
 paragraphs: [
 "Manage your entire agent catalog through standard RESTful operations, ideal for agencies provisioning dedicated AI callers per client.",
 ],
 table: {
 headers: ["Method", "Endpoint", "Description"],
 rows: [
 ["GET", "/v1/agents", "List paginated agents in the active workspace"],
 ["POST", "/v1/agents", "Create a new voice agent"],
 ["GET", "/v1/agents/:agent_id", "Retrieve agent configuration & active version"],
 ["PATCH", "/v1/agents/:agent_id", "Update prompt, voice, tools (auto-increments version)"],
 ["DELETE", "/v1/agents/:agent_id", "Archive and deactivate an agent"],
 ],
 },
 },
 {
 id: "patch-agent",
 heading: "Updating an Agent Prompt",
 paragraphs: [
 "PATCH updates apply immediately to new calls while allowing in-flight calls to finish cleanly on their started snapshot.",
 ],
 codeTabs: [
 {
 label: "cURL",
 language: "bash",
 code: `curl -X PATCH https://api.skrionix.in/v1/agents/agt_01J9SKX82N \\
 -H "Authorization: Bearer $SKRIONIX_API_KEY" \\
 -H "Content-Type: application/json" \\
 -d '{
 "voice_id": "ananya_hi_en_hd",
 "speaking_rate": 1.05,
 "system_prompt": "Updated Q2 offer: mention 0% stamp duty for April bookings."
 }'`,
 },
 ],
 },
 ],
 },
 {
 slug: "webhooks",
 title: "Real-Time Webhooks & Signatures",
 category: "API Reference",
 description:
 "Receive instant signed HTTP callbacks for call lifecycle events, extracted data, transcripts, and campaign milestones.",
 readTime: "5 min read",
 sections: [
 {
 id: "event-types",
 heading: "Webhook Event Types",
 paragraphs: [
 "Configure one or more HTTPS webhook URLs in Settings → Webhooks. Skrionix retries failed non-2xx deliveries up to 5 times with exponential backoff.",
 ],
 table: {
 headers: ["Event", "When Fired"],
 rows: [
 ["call.started", "Carrier answered and AI greeting initiated"],
 ["call.ended", "Call disconnected (raw duration available)"],
 ["call.completed", "Recording, transcript, summary & extracted JSON ready (~2s post-call)"],
 ["call.failed", "Unanswered, busy, invalid number, or DND blocked (₹0 billed)"],
 ["tool.executed", "Audit log whenever a mid-call tool ran"],
 ["campaign.finished", "All contacts & scheduled retries in a CSV batch completed"],
 ],
 },
 },
 {
 id: "verify-signature",
 heading: "Verifying HMAC-SHA256 Signatures",
 paragraphs: [
 "Every webhook includes an X-Skrionix-Signature header signed with your webhook secret so you can verify authenticity before modifying CRM records.",
 ],
 codeTabs: [
 {
 label: "Node.js",
 language: "typescript",
 code: `import crypto from "crypto";

export function verifySkrionixWebhook(
 rawBody: string,
 signatureHeader: string,
 secret: string
): boolean {
 const expected = crypto
 .createHmac("sha256", secret)
 .update(rawBody, "utf8")
 .digest("hex");

 return crypto.timingSafeEqual(
 Buffer.from(signatureHeader.replace("sha256=", "")),
 Buffer.from(expected)
 );
}`,
 },
 {
 label: "Python",
 language: "python",
 code: `import hmac, hashlib

def verify_skrionix_webhook(raw_body: bytes, header: str, secret: str) -> bool:
 expected = hmac.new(secret.encode(), raw_body, hashlib.sha256).hexdigest()
 received = header.replace("sha256=", "")
 return hmac.compare_digest(received, expected)`,
 },
 ],
 },
 ],
 },
 {
 slug: "sdks",
 title: "Node.js & Python SDK Reference",
 category: "API Reference",
 description:
 "Install typed official client wrappers for TypeScript/Node.js and Python to integrate Skrionix voice workflows faster.",
 readTime: "3 min read",
 sections: [
 {
 id: "installation",
 heading: "Installation",
 paragraphs: [
 "Our lightweight SDKs include full TypeScript definitions, automatic retry handling, and built-in webhook signature verification helpers.",
 ],
 codeTabs: [
 {
 label: "Node.js / npm",
 language: "bash",
 code: `npm install @skrionix/sdk`,
 },
 {
 label: "Python / pip",
 language: "bash",
 code: `pip install skrionix`,
 },
 ],
 },
 {
 id: "quick-usage",
 heading: "Typed Client Example",
 paragraphs: [
 "Initialize the client once using your SKRIONIX_API_KEY environment variable.",
 ],
 codeTabs: [
 {
 label: "TypeScript",
 language: "typescript",
 code: `import { Skrionix } from "@skrionix/sdk";

const skrionix = new Skrionix({ apiKey: process.env.SKRIONIX_API_KEY! });

const call = await skrionix.calls.createOutbound({
 agentId: "agt_01J9SKX82N",
 to: "+919820451290",
 variables: { customer_name: "Ananya" },
});

console.log(call.callId, call.status);`,
 },
 {
 label: "Python",
 language: "python",
 code: `from skrionix import Skrionix

client = Skrionix() # reads SKRIONIX_API_KEY from env

call = client.calls.create_outbound(
 agent_id="agt_01J9SKX82N",
 to="+919820451290",
 variables={"customer_name": "Ananya"})
print(call.call_id, call.status)`,
 },
 ],
 },
 ],
 },
 {
 slug: "analytics-observability",
 title: "Analytics, Recordings & QA Evaluation",
 category: "Trust & Monitoring",
 description:
 "Monitor answer rates, median voice latency, conversion outcomes, and automated AI quality rubrics across every call.",
 readTime: "4 min read",
 sections: [
 {
 id: "live-telemetry",
 heading: "Core Observability Metrics",
 paragraphs: [
 "Every call log inside app.skrionix.in includes turn-by-turn latency histograms so your team can diagnose exactly how fast callers heard responses:",
 ],
 bullets: [
 "Answer Rate & Average Connected Duration segmented by circle, hour, and number",
 "P50 / P95 End-to-End Turn Latency (ASR + LLM + Tool + TTS breakdown)",
 "Caller Interruption (Barge-In) Rate & Drop-Off Turn Heatmap",
 "Automated Post-Call Disposition & Goal Achievement Rate",
 "Cost per Qualified Lead & Connected Minute Spend Tracker",
 ],
 },
 {
 id: "simulated-testing",
 heading: "Simulated Testing & Automated QA",
 paragraphs: [
 "Before deploying a prompt change to thousands of leads, run a suite of simulated AI callers representing skeptical buyers, noisy backgrounds, and regional accent switches. Define custom QA rules ('Did the agent confirm the WhatsApp opt-in?', 'Did it avoid quoting unverified discounts?') scored automatically on 100% of live calls.",
 ],
 },
 ],
 },
 {
 slug: "compliance-security",
 title: "DLT Registration, DND & Security",
 category: "Trust & Monitoring",
 description:
 "Stay compliant with TRAI telecom regulations, DND scrubbing, encryption standards, PII redaction, and enterprise data governance.",
 readTime: "5 min read",
 sections: [
 {
 id: "india-telecom",
 heading: "India Telecom & TRAI Compliance",
 paragraphs: [
 "Skrionix builds Indian regulatory guardrails directly into the dialer layer so operations teams stay protected at scale:",
 ],
 bullets: [
 "TRAI DLT entity registration & verified sender IDs for accompanying SMS notifications",
 "Built-in National Customer Preference Register (NDNC / DND) screening for promotional lists",
 "Enforced calling windows (default 9:00 AM to 9:00 PM IST) with automatic pause outside window",
 "Instant opt-out detection: if a caller asks not to be called again, they are suppressed across all campaigns automatically",
 "AI disclosure support & full consent audit trail tied to every recording",
 ],
 },
 {
 id: "data-security",
 heading: "Encryption, Privacy & Retention",
 paragraphs: [
 "All voice audio, transcripts, and API traffic are encrypted in transit (TLS 1.3 / SRTP) and at rest (AES-256). Enterprise customers can configure:",
 ],
 table: {
 headers: ["Control", "Availability", "Details"],
 rows: [
 ["Encryption at Rest & Transit", "All plans", "AES-256 + TLS 1.3 + SRTP"],
 ["Automated PII Redaction", "Growth & Enterprise", "Masks card digits, Aadhaar, PAN in transcripts"],
 ["India Data Residency (Mumbai)", "All plans", "Audio & metadata stored in ap-south-1"],
 ["Custom Recording Retention", "Enterprise", "Zero-retention mode or push to your own S3 bucket"],
 ["SSO / SAML & RBAC", "Enterprise", "Okta, Google Workspace, Azure AD support"],
 ],
 },
 },
 ],
 },
 {
 slug: "troubleshooting-faq",
 title: "Troubleshooting, Latency Tuning & FAQs",
 category: "Trust & Monitoring",
 description:
 "Resolve common webhook errors, reduce perceived call latency, improve answer rates, and find quick answers to frequent questions.",
 readTime: "4 min read",
 sections: [
 {
 id: "error-codes",
 heading: "Common API Error Codes",
 paragraphs: [
 "Standard HTTP status codes and machine-readable error identifiers help you handle edge cases predictably.",
 ],
 table: {
 headers: ["HTTP", "Code", "Cause & Fix"],
 rows: [
 ["401", "invalid_api_key", "Verify Bearer token prefix and ensure key has not been revoked."],
 ["402", "insufficient_credits", "Top up prepaid workspace balance inside Billing settings."],
 ["422", "invalid_phone_e164", "Include country code without spaces, e.g. +919820451290."],
 ["422", "dnd_blocked", "Number is on NDNC registry; exempt transactional consent or skip."],
 ["429", "concurrency_exceeded", "All active channels are busy; queue request or add channels."],
 ],
 },
 },
 {
 id: "improve-latency",
 heading: "Checklist to Keep Calls Under 400ms",
 paragraphs: [
 "If your custom agent feels slower than our reference demos, check these four items:",
 ],
 bullets: [
 "Keep system prompts concise (under 1,200 tokens) and move static catalogs into a Knowledge Base",
 "Always add a speak_during_execution phrase to mid-call tools taking > 500ms",
 "Host your webhook API in Mumbai (ap-south-1) or Singapore to avoid round-trip lag",
 "Upgrade from standard voices to Growth HD streaming voices (₹9/min) for our fastest first-byte audio",
 ],
 },
 {
 id: "need-help",
 heading: "Still Need Help?",
 paragraphs: [
 "Our engineering team is here to help debug SIP trunks, prompt flows, or custom CRM webhooks. Email us anytime at contact@skrionix.in. Our engineers reply personally, usually within 2 business hours.",
 ],
 },
 ],
 },
];
