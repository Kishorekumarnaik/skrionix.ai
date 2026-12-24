export type ArchIconName =
 | "mic"
 | "phone"
 | "server"
 | "database"
 | "chip"
 | "neural"
 | "globe"
 | "shield"
 | "chart"
 | "layers"
 | "bolt"
 | "doc"
 | "calendar"
 | "message"
 | "transfer"
 | "lock"
 | "radar";

export type ArchTone = "cyan" | "teal" | "petrol" | "dark" | "light";

export interface ArchStage {
 label: string;
 sub?: string;
 icon?: ArchIconName;
 tone?: ArchTone;
}

export interface ArchDiagramSpec {
 id: string;
 title: string;
 caption: string;
 stages: ArchStage[];
 flowLabel?: string;
 loopback?: { label: string };
}

const s = (
 label: string,
 sub?: string,
 icon?: ArchIconName,
 tone?: ArchTone
): ArchStage => ({ label, sub, icon, tone });

export const DOC_ARCHITECTURES: Record<string, ArchDiagramSpec> = {
 introduction: {
 id: "intro-pipeline",
 title: "Real-time voice pipeline",
 caption:
 "Audio streams through every layer in parallel. Nothing waits for a full transcript or a full sentence before the next stage starts.",
 stages: [
 s("Caller", "PSTN / VoIP", "phone", "light"),
 s("Telephony Edge", "Mumbai POP · 25ms", "server"),
 s("Streaming ASR", "partial text · 90ms", "mic"),
 s("LLM + Tools", "RAG · function calls", "neural", "petrol"),
 s("Neural TTS", "clause streaming", "bolt"),
 s("Caller hears", "sub-400ms", "phone", "light"),
 ],
 flowLabel: "live audio frames",
 loopback: { label: "recording · transcript · summary → your CRM" },
 },

 quickstart: {
 id: "quickstart-flow",
 title: "Zero to live call",
 caption: "The five-minute path from a plain-text prompt to a dialled, recorded phone call.",
 stages: [
 s("Write prompt", "plain text", "doc", "light"),
 s("Agent created", "agt_01J9…", "neural"),
 s("Test call", "browser simulator", "mic"),
 s("Attach tools", "KB · webhooks", "layers"),
 s("Deploy", "+91 / BYOC SIP", "server"),
 s("Observe", "transcript · fields", "chart", "petrol"),
 ],
 flowLabel: "each step ~60 seconds",
 },

 authentication: {
 id: "auth-flow",
 title: "Request authentication path",
 caption: "Every REST call is authenticated, scoped and rate-limited before it reaches your workspace.",
 stages: [
 s("Your server", "Bearer skx_live_…", "lock", "light"),
 s("API Gateway", "TLS 1.3", "server"),
 s("Key scope check", "calls:write", "shield"),
 s("Rate limiter", "300 to 1500 req/min", "radar"),
 s("Workspace", "credits · agents", "database", "petrol"),
 ],
 flowLabel: "HTTPS",
 loopback: { label: "401 invalid key · 429 concurrency" },
 },

 "plans-billing": {
 id: "billing-flow",
 title: "How a minute becomes a charge",
 caption: "Only connected talk time is metered, ringing, busy and unanswered legs never reach the meter.",
 stages: [
 s("Dial", "ring · ₹0", "phone", "light"),
 s("Connected", "talk starts", "mic"),
 s("Talk-time meter", "per second", "chart"),
 s("Voice tier rate", "₹7 or ₹9/min", "bolt", "petrol"),
 s("Prepaid credits", "1 credit = ₹1", "database"),
 s("GST invoice", "18% · GSTIN", "doc"),
 ],
 flowLabel: "only this leg is billed",
 },

 "creating-agents": {
 id: "agent-anatomy",
 title: "Anatomy of an agent",
 caption: "Five composable blocks, each editable in natural language or as structured JSON.",
 stages: [
 s("Persona", "system prompt", "neural", "light"),
 s("First message", "{{variables}}", "message"),
 s("Voice profile", "hi-IN ⇄ en-IN", "mic"),
 s("Tools & KB", "REST · documents", "layers"),
 s("Extraction", "typed JSON", "database", "petrol"),
 ],
 flowLabel: "version snapshot on every save",
 },

 "prompt-engineering": {
 id: "prompt-loop",
 title: "Spoken-first prompt loop",
 caption: "Short turns, one question at a time, and hard guardrails keep phone conversations natural.",
 stages: [
 s("Caller speaks", "2 to 6 words", "mic", "light"),
 s("Intent + stage", "flow state", "neural"),
 s("Response draft", "≤ 2 sentences", "doc"),
 s("Guardrails", "no invented facts", "shield", "petrol"),
 s("Spoken reply", "natural pacing", "bolt"),
 ],
 flowLabel: "per turn",
 loopback: { label: "objection → branch · uncertainty → warm transfer" },
 },

 "voices-languages": {
 id: "language-switch",
 title: "Mid-call language switching",
 caption: "The language detector re-routes both transcription and voice synthesis within one audio frame.",
 stages: [
 s("Caller", "starts in Hindi", "phone", "light"),
 s("Detector", "400ms frame", "radar"),
 s("ASR model", "hi-IN ⇄ en-IN", "mic"),
 s("LLM context", "keeps thread", "neural"),
 s("Voice", "same persona", "bolt", "petrol"),
 ],
 flowLabel: "no call restart",
 },

 "knowledge-base": {
 id: "rag-lookup",
 title: "Sub-60ms voice RAG",
 caption: "Retrieval is speculative: it starts while the caller is still finishing the question.",
 stages: [
 s("Question", "partial ASR", "mic", "light"),
 s("Speculative query", "fires early", "bolt"),
 s("Vector shards", "edge index", "database"),
 s("Rerank", "spoken-answer sized", "layers"),
 s("Grounded reply", "cited chunk", "neural", "petrol"),
 ],
 flowLabel: "< 60ms lookup",
 },

 "phone-numbers": {
 id: "number-provisioning",
 title: "Digital KYC to live number",
 caption: "Most standard KYC packs verify in 5 to 30 minutes during business hours.",
 stages: [
 s("Choose circle", "BLR · BOM · DEL", "globe", "light"),
 s("Upload KYC", "COI · PAN · GST", "doc"),
 s("Verification", "5 to 30 minutes", "shield"),
 s("Number live", "IVRS-ready +91", "phone", "petrol"),
 s("Bind agent", "inbound / outbound", "neural"),
 ],
 flowLabel: "no paperwork by post",
 },

 "inbound-calls": {
 id: "inbound-path",
 title: "Inbound call path",
 caption: "Ring one is answered by the AI receptionist, with caller context fetched before the greeting.",
 stages: [
 s("Caller dials", "your +91", "phone", "light"),
 s("Skrionix DID", "ring 1 answer", "server"),
 s("Pre-call webhook", "≤ 300ms", "bolt"),
 s("AI receptionist", "KB grounded", "neural", "petrol"),
 s("Book / resolve", "calendar · SMS", "calendar"),
 s("Warm transfer", "VIP · urgent", "transfer"),
 ],
 flowLabel: "zero hold music",
 },

 "outbound-campaigns": {
 id: "outbound-path",
 title: "Outbound dial path",
 caption: "Compliance guards run before every dial; retries are scheduled by the engine, not by your team.",
 stages: [
 s("Lead source", "Meta · CRM · CSV", "database", "light"),
 s("Webhook / batch", "trigger", "bolt"),
 s("DND + window", "9AM to 9PM IST", "shield"),
 s("Dialer", "N channels", "server"),
 s("AI conversation", "goal capture", "neural", "petrol"),
 s("Retry engine", "busy · callback", "radar"),
 ],
 flowLabel: "speed-to-lead < 15s",
 loopback: { label: "unanswered → ₹0 · rescheduled" },
 },

 "sip-trunking": {
 id: "sip-path",
 title: "Bring your own carrier",
 caption: "Encrypted SIP and media land on our Mumbai edge, then flow into the same AI pipeline.",
 stages: [
 s("Your carrier", "Exotel · Twilio", "server", "light"),
 s("SIP over TLS", "5061 · SRTP", "lock"),
 s("Mumbai edge", "ap-south-1", "globe"),
 s("Media (RTP)", "PCMU · Opus", "mic"),
 s("AI pipeline", "ASR → LLM → TTS", "neural", "petrol"),
 ],
 flowLabel: "static IP whitelisting",
 },

 "mid-call-tools": {
 id: "tool-call",
 title: "Mid-call function calling",
 caption: "The caller hears a natural filler phrase while your API executes, so there is never dead air.",
 stages: [
 s("Caller intent", "“book Saturday”", "mic", "light"),
 s("LLM tool call", "JSON schema", "neural"),
 s("Your REST API", "≤ 4s timeout", "server"),
 s("Spoken filler", "“checking slots…”", "message"),
 s("Result spoken", "confirmed · 200 OK", "bolt", "petrol"),
 ],
 flowLabel: "tool.executed audit event",
 },

 "call-transfers": {
 id: "transfer-path",
 title: "Warm transfer path",
 caption: "Your rep hears a one-line whisper before the caller is bridged, and the AI returns if nobody picks up.",
 stages: [
 s("AI agent", "detects trigger", "neural", "light"),
 s("Summarise", "1 sentence", "doc"),
 s("Whisper to rep", "soft hold 6s", "transfer"),
 s("Bridge call", "caller + human", "phone", "petrol"),
 s("No answer?", "AI returns · callback", "radar"),
 ],
 flowLabel: "SIP REFER / bridge",
 },

 "crm-integrations": {
 id: "crm-sync",
 title: "Two-way CRM sync",
 caption: "Triggers flow in from your CRM; recordings, dispositions and tasks flow straight back out.",
 stages: [
 s("CRM trigger", "new lead", "database", "light"),
 s("Skrionix call", "AI conversation", "neural"),
 s("call.completed", "webhook event", "bolt"),
 s("Write-back", "activity · fields", "layers"),
 s("Task created", "owner · due date", "calendar", "petrol"),
 ],
 flowLabel: "HubSpot · Zoho · Salesforce · LeadSquared",
 },

 "api-calls": {
 id: "calls-api",
 title: "POST /v1/calls/outbound",
 caption: "One request queues a call; the completed payload arrives on your webhook about two seconds after hang-up.",
 stages: [
 s("POST request", "agent_id · to", "doc", "light"),
 s("Validation", "E.164 · credits", "shield"),
 s("Queue → dial", "carrier leg", "server"),
 s("Conversation", "recorded", "mic"),
 s("call.completed", "webhook · 2s", "bolt", "petrol"),
 ],
 flowLabel: "201 call_id · status: queued",
 },

 "api-agents": {
 id: "agents-api",
 title: "Agent lifecycle via REST",
 caption: "Every PATCH creates an immutable version; in-flight calls finish on the snapshot they started with.",
 stages: [
 s("POST /agents", "create", "doc", "light"),
 s("PATCH", "prompt · voice", "layers"),
 s("Version", "v1 → v2 → v3", "database"),
 s("Canary", "10% traffic", "radar"),
 s("Promote", "production", "bolt", "petrol"),
 ],
 flowLabel: "instant rollback",
 },

 webhooks: {
 id: "webhook-flow",
 title: "Signed webhook delivery",
 caption: "Verify the HMAC header before touching your database; failed deliveries retry with exponential backoff.",
 stages: [
 s("Event fired", "call.completed", "bolt", "light"),
 s("HMAC-SHA256", "X-Skrionix-Signature", "lock"),
 s("Your endpoint", "HTTPS", "server"),
 s("Verify + persist", "timing-safe", "shield"),
 s("2xx ack", "or retry ×5", "chart", "petrol"),
 ],
 flowLabel: "X-Skrionix-Delivery idempotency key",
 },

 sdks: {
 id: "sdk-flow",
 title: "Typed SDK path",
 caption: "The SDK handles retries, pagination and webhook verification so your app code stays short.",
 stages: [
 s("Your app", "TS · Python", "doc", "light"),
 s("SDK client", "typed calls", "layers"),
 s("Retry / backoff", "429 · 5xx", "radar"),
 s("REST API", "api.skrionix.in", "server"),
 s("Typed response", "Call · Agent", "database", "petrol"),
 ],
 flowLabel: "npm i @skrionix/sdk",
 },

 "analytics-observability": {
 id: "observability",
 title: "Per-turn observability",
 caption: "Every spoken turn is decomposed into ASR, LLM, tool and TTS latency so slowdowns are attributable.",
 stages: [
 s("Live call", "audio frames", "mic", "light"),
 s("Turn metrics", "ASR · LLM · TTS", "chart"),
 s("P50 / P95", "latency histogram", "radar"),
 s("QA rubric", "auto-scored", "shield"),
 s("Dashboards", "conversion · cost", "database", "petrol"),
 ],
 flowLabel: "100% of calls scored",
 },

 "compliance-security": {
 id: "compliance",
 title: "Compliance guardrails",
 caption: "Regulatory checks run before the dial and are logged against every recording.",
 stages: [
 s("Lead list", "CSV · CRM", "database", "light"),
 s("NDNC scrub", "DND filter", "shield"),
 s("DLT template", "sender ID", "doc"),
 s("Window guard", "9AM to 9PM IST", "radar"),
 s("Consent log", "opt-out sync", "lock", "petrol"),
 ],
 flowLabel: "AES-256 · TLS 1.3 · SRTP",
 },

 "troubleshooting-faq": {
 id: "debug-loop",
 title: "Debugging a failed call",
 caption: "Match the HTTP code to the layer, then adjust one variable at a time.",
 stages: [
 s("Error", "401 · 422 · 429", "radar", "light"),
 s("Code lookup", "table above", "doc"),
 s("Layer check", "auth · E.164 · DND", "shield"),
 s("Fix + retest", "skx_test_ key", "layers"),
 s("Healthy call", "< 400ms turns", "chart", "petrol"),
 ],
 flowLabel: "sandbox keys cost ₹0",
 },
};

export function getArchitecture(slug: string): ArchDiagramSpec {
 return (
 DOC_ARCHITECTURES[slug] ?? DOC_ARCHITECTURES.introduction
 );
}
