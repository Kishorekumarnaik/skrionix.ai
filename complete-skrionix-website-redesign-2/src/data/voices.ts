export interface VoiceSample {
 id: string;
 name: string;
 gender: "Female" | "Male";
 language: string;
 nativeLabel: string;
 langCode: string;
 region: "Indian Regional" | "Bilingual Code-Switch" | "Global";
 tier: "Starter (₹7/min)" | "Growth (₹9/min)";
 role: string;
 company: string;
 city: string;
 duration: string;
 accentNote: string;
 latencyMs: number;
 spokenPreview: string;
 transcript: Array<{
 speaker: "AI Agent" | "Caller";
 time: string;
 text: string;
 actionBadge?: string;
 }>;
}

export const VOICE_SAMPLES: VoiceSample[] = [
 {
 id: "ananya-hinglish",
 name: "Ananya",
 gender: "Female",
 language: "Hindi + English",
 nativeLabel: "हिन्दी / Hinglish",
 langCode: "hi-IN",
 region: "Bilingual Code-Switch",
 tier: "Growth (₹9/min)",
 role: "Real Estate Site Visit",
 company: "Nest Realty",
 city: "Noida",
 duration: "1:08",
 accentNote: "Warm Delhi NCR bilingual prosody; switches seamlessly to English.",
 latencyMs: 360,
 spokenPreview:
 "Namaste Rahul ji! Main Ananya bol rahi hoon Nest Realty Noida se. Aapne Sector 150 ke 3 BHK flats ke liye enquiry ki thi, kya aap is weekend site visit schedule karna chahenge?",
 transcript: [
 {
 speaker: "AI Agent",
 time: "0:02",
 text: "Namaste Rahul ji! Main Ananya bol rahi hoon Nest Realty Noida se. Aapne abhi Sector 150 ke 3 BHK project ke liye enquiry submit ki thi, kya do minute baat ho sakti hai?",
 },
 {
 speaker: "Caller",
 time: "0:12",
 text: "Haan ji, actually I'm looking for possession by next year. What is the starting budget?",
 },
 {
 speaker: "AI Agent",
 time: "0:18",
 text: "Sure Rahul! Tower C has RERA possession next October, starting at ₹1.45 Cr all-inclusive. Would Saturday 11 AM or Sunday 4 PM work for a quick guided visit?",
 actionBadge: "Switched to English · Looked up Tower C inventory",
 },
 {
 speaker: "Caller",
 time: "0:32",
 text: "Saturday 11 AM works well. Please send the Google Maps pin on WhatsApp.",
 },
 {
 speaker: "AI Agent",
 time: "0:39",
 text: "Done! I've booked your visit for Saturday at 11 AM and sent the brochure and location pin to your WhatsApp right now. Looking forward to hosting you!",
 actionBadge: "Calendar booked · WhatsApp brochure sent",
 },
 ],
 },
 {
 id: "aarav-en-in",
 name: "Aarav",
 gender: "Male",
 language: "Indian English",
 nativeLabel: "English (IN)",
 langCode: "en-IN",
 region: "Bilingual Code-Switch",
 tier: "Starter (₹7/min)",
 role: "SaaS Inbound Qualification",
 company: "CloudLedger",
 city: "Bengaluru",
 duration: "0:58",
 accentNote: "Crisp Bengaluru corporate tone for B2B sales & demos.",
 latencyMs: 340,
 spokenPreview:
 "Hi Priya, this is Aarav calling from CloudLedger. Thanks for requesting a demo on our website just now. Could I ask roughly how many invoices your finance team processes each month?",
 transcript: [
 {
 speaker: "AI Agent",
 time: "0:02",
 text: "Hi Priya, this is Aarav from CloudLedger. Thanks for requesting a demo a moment ago, are you free for 60 seconds so I can match you with the right specialist?",
 },
 {
 speaker: "Caller",
 time: "0:11",
 text: "Yes, we process around 8,000 GST invoices a month and use Zoho Books.",
 },
 {
 speaker: "AI Agent",
 time: "0:19",
 text: "Great fit, we have a native two-way Zoho Books connector. Our solutions engineer Kabir is free today at 3:30 PM IST. Shall I block that slot and email the calendar invite?",
 actionBadge: "CRM scored: Enterprise Fit · Checked Kabir's calendar",
 },
 {
 speaker: "Caller",
 time: "0:31",
 text: "Yes please, 3:30 PM works.",
 },
 ],
 },
 {
 id: "meera-tamil",
 name: "Meera",
 gender: "Female",
 language: "Tamil",
 nativeLabel: "தமிழ்",
 langCode: "ta-IN",
 region: "Indian Regional",
 tier: "Growth (₹9/min)",
 role: "Clinic Appointment Desk",
 company: "ApolloCare Chennai",
 city: "Chennai",
 duration: "1:14",
 accentNote: "Natural conversational Chennai Tamil with medical clarity.",
 latencyMs: 390,
 spokenPreview:
 "Vanakkam Karthik sir! Naan Meera pesuren, Chennai Care Clinic la irundhu. Ungaloda naalaikku morning master health checkup slot confirm panna call pannen.",
 transcript: [
 {
 speaker: "AI Agent",
 time: "0:02",
 text: "Vanakkam Karthik sir! Naan Meera pesuren, Care Diagnostics Chennai la irundhu. Naalaikku 8:30 AM health checkup slot confirm panna call pannen.",
 },
 {
 speaker: "Caller",
 time: "0:13",
 text: "Vanakkam, fasting venuma? Can I shift it to 9:30 AM instead?",
 },
 {
 speaker: "AI Agent",
 time: "0:20",
 text: "Aama sir, 10 hours fasting thevai, plain water kudikkalam. Naan unga slot ah 9:30 AM ku reschedule panniten, WhatsApp la prep instructions anupiruken.",
 actionBadge: "Rescheduled to 9:30 AM · WhatsApp reminder sent",
 },
 ],
 },
 {
 id: "divya-telugu",
 name: "Divya",
 gender: "Female",
 language: "Telugu",
 nativeLabel: "తెలుగు",
 langCode: "te-IN",
 region: "Indian Regional",
 tier: "Growth (₹9/min)",
 role: "EdTech Admission Counselor",
 company: "SkillOrbit",
 city: "Hyderabad",
 duration: "1:04",
 accentNote: "Friendly Hyderabad Telugu-English code-switching voice.",
 latencyMs: 380,
 spokenPreview:
 "Namaskaram Sai garu! Nenu Divya matladutunnanu SkillOrbit Hyderabad nundi. Meeru AI Engineering cohort brochure download chesaru, batch details cheppana?",
 transcript: [
 {
 speaker: "AI Agent",
 time: "0:03",
 text: "Namaskaram Sai garu! Nenu Divya matladutunnanu SkillOrbit nundi. Meeru weekend AI Engineering cohort ki enquire chesaru kada?",
 },
 {
 speaker: "Caller",
 time: "0:14",
 text: "Yes, next batch eppudu start avutundi? Working professionals ki suit avutunda?",
 },
 {
 speaker: "AI Agent",
 time: "0:21",
 text: "Next batch 18th start avutundi sir, completely Saturday-Sunday live sessions. Meeku free counseling call book cheyyana ee evening 6 PM ki?",
 actionBadge: "Lead logged to LeadSquared · Slot held",
 },
 ],
 },
 {
 id: "rohan-marathi",
 name: "Rohan",
 gender: "Male",
 language: "Marathi",
 nativeLabel: "मराठी",
 langCode: "mr-IN",
 region: "Indian Regional",
 tier: "Starter (₹7/min)",
 role: "Auto Service Reminder",
 company: "Sahyadri Motors",
 city: "Pune",
 duration: "0:52",
 accentNote: "Polite Pune Marathi tone with crisp number pronunciation.",
 latencyMs: 375,
 spokenPreview:
 "Namaskar Kulkarni saheb! Mi Rohan boltoy Sahyadri Motors Pune madhun. Tumchya car chi regular periodic service due aahe, free pickup slot book karu ka?",
 transcript: [
 {
 speaker: "AI Agent",
 time: "0:02",
 text: "Namaskar Kulkarni saheb! Mi Rohan boltoy Sahyadri Motors Baner madhun. Tumchya SUV chi 20,000 km service due aahe.",
 },
 {
 speaker: "Caller",
 time: "0:12",
 text: "Ho, Friday sakali driver pickup milel ka?",
 },
 {
 speaker: "AI Agent",
 time: "0:18",
 text: "Nakki saheb! Friday sakali 9:30 la complimentary pickup confirm kela aahe. Driver details SMS var yetil.",
 actionBadge: "DMS Service Bay Booked · SMS triggered",
 },
 ],
 },
 {
 id: "nandini-kannada",
 name: "Nandini",
 gender: "Female",
 language: "Kannada",
 nativeLabel: "ಕನ್ನಡ",
 langCode: "kn-IN",
 region: "Indian Regional",
 tier: "Starter (₹7/min)",
 role: "COD Order Verification",
 company: "Verve D2C",
 city: "Bengaluru",
 duration: "0:46",
 accentNote: "Warm Bengaluru Kannada ideal for retail & delivery calls.",
 latencyMs: 370,
 spokenPreview:
 "Namaskara Deepa avare! Naanu Nandini, Verve Store inda call maadtiddini. Nimma ₹2,499 cash-on-delivery order dispatch ge confirm maadbekittu.",
 transcript: [
 {
 speaker: "AI Agent",
 time: "0:02",
 text: "Namaskara Deepa avare! Verve Store inda Nandini. Nimma ₹2,499 COD order Indiranagar address ge confirm maadbeka?",
 },
 {
 speaker: "Caller",
 time: "0:11",
 text: "Howdu, confirm maadi. Delivery naale aagutta?",
 },
 {
 speaker: "AI Agent",
 time: "0:17",
 text: "Thank you! Order confirm aagide, naale sanje olage deliver aagutte. Tracking link WhatsApp ge kalsiddini.",
 actionBadge: "Shopify Order Tagged: COD_CONFIRMED",
 },
 ],
 },
 {
 id: "lakshmi-malayalam",
 name: "Lakshmi",
 gender: "Female",
 language: "Malayalam",
 nativeLabel: "മലയാളം",
 langCode: "ml-IN",
 region: "Indian Regional",
 tier: "Growth (₹9/min)",
 role: "Hospital Follow-Up",
 company: "KeralaCare",
 city: "Kochi",
 duration: "1:02",
 accentNote: "Calm, reassuring Kochi Malayalam voice for patient care.",
 latencyMs: 400,
 spokenPreview:
 "Namaskaram Nair sir, njan Lakshmi aanu KeralaCare Hospital il ninnu. Lab report ready aayittundu, doctor consultation afternoon slot book cheyyatte?",
 transcript: [
 {
 speaker: "AI Agent",
 time: "0:02",
 text: "Namaskaram sir, KeralaCare Kochi il ninnu Lakshmi aanu. Ningale blood test report ready aayi, Dr. Menon 4 PM slot available aanu.",
 },
 {
 speaker: "Caller",
 time: "0:13",
 text: "Shari, 4 PM book cheyyoo.",
 },
 {
 speaker: "AI Agent",
 time: "0:18",
 text: "Booked aayittundu sir! Report PDF WhatsApp il ayachittundu.",
 actionBadge: "EHR Updated · PDF Report Sent",
 },
 ],
 },
 {
 id: "kabir-gujarati",
 name: "Kabir",
 gender: "Male",
 language: "Gujarati",
 nativeLabel: "ગુજરાતી",
 langCode: "gu-IN",
 region: "Indian Regional",
 tier: "Starter (₹7/min)",
 role: "FinTech Policy Renewal",
 company: "FinBridge",
 city: "Ahmedabad",
 duration: "0:56",
 accentNote: "Trustworthy, clear Ahmedabad Gujarati & Hindi switch.",
 latencyMs: 385,
 spokenPreview:
 "Namaste Patel bhai! Hu Kabir bolu chu FinBridge Ahmedabad thi. Tamari motor insurance policy aavta athvadiye renew thavani che, instant payment link moklu?",
 transcript: [
 {
 speaker: "AI Agent",
 time: "0:03",
 text: "Namaste Patel bhai! Hu Kabir bolu chu FinBridge thi. Tamari policy next week expire thay che, zero-depreciation renewal ready che.",
 },
 {
 speaker: "Caller",
 time: "0:13",
 text: "Ha, WhatsApp par quote ane payment link mokli do.",
 },
 {
 speaker: "AI Agent",
 time: "0:19",
 text: "Bilkul! Link ane quote PDF tamara WhatsApp par mokli didha che.",
 actionBadge: "UPI Payment Link Sent",
 },
 ],
 },
 {
 id: "ishita-bengali",
 name: "Ishita",
 gender: "Female",
 language: "Bengali",
 nativeLabel: "বাংলা",
 langCode: "bn-IN",
 region: "Indian Regional",
 tier: "Growth (₹9/min)",
 role: "Banking KYC Assistant",
 company: "EastPay Finance",
 city: "Kolkata",
 duration: "0:59",
 accentNote: "Articulate Kolkata Bengali with polite formal register.",
 latencyMs: 390,
 spokenPreview:
 "Namaskar Chatterjee da! Ami Ishita bolchi EastPay theke. Apnar video KYC pending ache, ami ki ekhoni secure link ta pathiye debo?",
 transcript: [
 {
 speaker: "AI Agent",
 time: "0:02",
 text: "Namaskar! Ami Ishita bolchi EastPay theke. Apnar account activation er jonno video KYC matro 2 minute lagbe.",
 },
 {
 speaker: "Caller",
 time: "0:11",
 text: "Accha, link ta SMS e pathan, ami lunch er por korbo.",
 },
 ],
 },
 {
 id: "claire-en-us",
 name: "Claire",
 gender: "Female",
 language: "US / UK English",
 nativeLabel: "English (Global)",
 langCode: "en-US",
 region: "Global",
 tier: "Growth (₹9/min)",
 role: "Global Support Concierge",
 company: "ScaleOps AI",
 city: "San Francisco / London",
 duration: "1:05",
 accentNote: "Expressive transatlantic global English for international queues.",
 latencyMs: 320,
 spokenPreview:
 "Hey Alex, this is Claire with ScaleOps support! I saw your ticket about updating your workspace billing email, I can take care of that right now or connect you to an engineer.",
 transcript: [
 {
 speaker: "AI Agent",
 time: "0:02",
 text: "Hey Alex, this is Claire from ScaleOps support. Calling about ticket #4821, would you like me to verify and transfer you to billing?",
 },
 {
 speaker: "Caller",
 time: "0:12",
 text: "Yes, actually please resend last month's invoice to finance@acme.co first.",
 },
 {
 speaker: "AI Agent",
 time: "0:18",
 text: "Sent! You should see invoice #INV-902 in finance@acme.co within a few seconds.",
 actionBadge: "Stripe Invoice Re-sent · Ticket Closed",
 },
 ],
 },
];

export const LANGUAGE_COVERAGE = [
 { name: "Hindi", native: "हिन्दी", speakers: "600M+", codeSwitch: true, region: "Indian Regional", status: "GA", voices: 14 },
 { name: "Indian English", native: "English (IN)", speakers: "250M+", codeSwitch: true, region: "Bilingual Code-Switch", status: "GA", voices: 18 },
 { name: "Hinglish", native: "हिन्दी + EN", speakers: "350M+", codeSwitch: true, region: "Bilingual Code-Switch", status: "GA", voices: 16 },
 { name: "Telugu", native: "తెలుగు", speakers: "96M+", codeSwitch: true, region: "Indian Regional", status: "GA", voices: 8 },
 { name: "Tamil", native: "தமிழ்", speakers: "86M+", codeSwitch: true, region: "Indian Regional", status: "GA", voices: 8 },
 { name: "Marathi", native: "मराठी", speakers: "99M+", codeSwitch: true, region: "Indian Regional", status: "GA", voices: 8 },
 { name: "Kannada", native: "ಕನ್ನಡ", speakers: "59M+", codeSwitch: true, region: "Indian Regional", status: "GA", voices: 6 },
 { name: "Malayalam", native: "മലയാളം", speakers: "38M+", codeSwitch: true, region: "Indian Regional", status: "GA", voices: 6 },
 { name: "Gujarati", native: "ગુજરાતી", speakers: "62M+", codeSwitch: true, region: "Indian Regional", status: "GA", voices: 6 },
 { name: "Bengali", native: "বাংলা", speakers: "107M+", codeSwitch: true, region: "Indian Regional", status: "GA", voices: 7 },
 { name: "Punjabi", native: "ਪੰਜਾਬੀ", speakers: "36M+", codeSwitch: true, region: "Indian Regional", status: "GA", voices: 4 },
 { name: "US / UK English", native: "English (Global)", speakers: "1.1B+", codeSwitch: false, region: "Global", status: "GA", voices: 24 },
 { name: "Arabic (Gulf)", native: "العربية", speakers: "120M+", codeSwitch: true, region: "Global", status: "GA", voices: 6 },
 { name: "Spanish", native: "Español", speakers: "500M+", codeSwitch: true, region: "Global", status: "GA", voices: 8 },
];
