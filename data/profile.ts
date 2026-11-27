// All site content lives here, so a CV update is a one-file edit.

export type KeyResult = {
  metric: string;
  system: string;
  evaluated: string;
  // Short version of `evaluated`, shown on phones
  vs: string;
  before: string;
  after: string;
  reduction: string;
};

// One step of a flow diagram: what it does and the tool or amount behind it.
// The first step is drawn as the input and the last as the output.
export type PipelineStep = { step: string; tool?: string };

// A small-multiples comparison: each metric draws one bar per system, the first system accented
export type Benchmark = {
  title: string;
  note: string;
  systems: string[];
  metrics: { label: string; unit: string; better: "lower" | "higher"; values: number[] }[];
};

export type Job = {
  // Anchor for links straight to this job
  id?: string;
  title: string;
  company: string;
  // Where space is short (the hero)
  companyShort?: string;
  date: string;
  // One plain sentence on what the work was for, shown before the detail
  summary: string;
  tags?: string[];
  keyResults?: KeyResult[];
  // Plain-language meaning of the key-result metrics
  keyResultsNote?: string;
  // Optional comparison against other systems, shown after the key results
  benchmark?: Benchmark;
  // Optional flow diagram of the main system built, with its caption
  pipeline?: { label: string; steps: PipelineStep[] };
  // Path of this job's case-study page, linked from the overview
  caseStudy?: string;
  // Either one list, or the same kind of bullets split into labelled groups
  bullets?: string[];
  bulletGroups?: { label: string; bullets: string[] }[];
};

export type Link = { label: string; href: string };

export type Project = {
  // Anchor for links straight to this project
  id?: string;
  // Path of this project's case-study page, linked from the overview
  caseStudy?: string;
  title: string;
  role?: string;
  date: string;
  // One plain sentence on what the project does, shown before the results
  summary: string;
  tags: string[];
  // The first 3 are always shown; any extra sit behind "Show more"
  bullets: string[];
  link?: Link;
  // Shown instead of a link when there is nothing public to link to
  linkNote?: string;
  // Optional flow diagram: each step's tool and what it does
  pipeline?: PipelineStep[];
  // Shares (0–1, or a percentage like "98.3%") are drawn as bars; anything else (a time, a cost) is shown as text
  results?: Stat[];
  // Plain-language meaning of the result labels
  resultsNote?: string;
  // A sequence (e.g. a question, then its answer), shown in order
  // `displayWidth` caps how wide a narrow image (a phone screenshot) is drawn, so it is not stretched
  screenshots?: (Image & { caption: string; width: number; height: number; displayWidth?: number })[];
  // Show the screenshots in one row from sm (stacked on phones) instead of one under another
  screenshotsSideBySide?: boolean;
};

export type Image = { src: string; alt: string };

export type Stat = { value: string; label: string };

export type Achievement = {
  title: string;
  badge: string;
  date: string;
  description: string;
  highlights?: Stat[];
};

export type VoiceSample = {
  label: string;
  description: string;
  src: string;
  accent: boolean;
  targetText?: string;
};

export const profile = {
  name: "Nithid Guntasin",
  title: "AI Engineer",
  tagline:
    "I build Thai speech models and LLM apps, from collecting the data to measuring the results.",
  // Proof points under the hero tagline; each opens the page with the evidence
  highlights: [
    { value: "44% → 2.8%", label: "Thai text-to-speech error rate (CER) after fine-tuning", href: "/work/thai-speech#results" },
    { value: "98.3%", label: "Orders right in Tam Sang's offline test, 80 chats × 3 runs", href: "/work/tam-sang#results" },
    { value: "JaiTTS", label: "Co-author · arXiv 2026", href: "/work/thai-speech#paper" },
  ],
  siteUrl: "https://nithid-guntasin.vercel.app",
  photo: "/photo.jpg",
  // The hero's crop of the photo: head to crossed arms, 4:5 (the full photo stays for the social preview)
  heroPhoto: "/photo-hero.jpg",
  // Head and shoulders, square: the small portrait beside the name on phones
  avatarPhoto: "/photo-avatar.jpg",
  resume: "/Resume_NithidGuntasin.pdf",
  github: "https://github.com/GeorgieSmile",
  linkedin: "https://www.linkedin.com/in/nithid-guntasin",
  email: "nguntasin16@gmail.com",
  phone: { display: "+66 62 357 4592", href: "tel:+66623574592" },
};

export const jobs: Job[] = [
  {
    caseStudy: "/work/aiat",
    title: "AI Engineer (Contract)",
    company: "Artificial Intelligence Association of Thailand (AIAT)",
    companyShort: "AIAT",
    date: "Aug 2026 – Present",
    summary:
      "Built the data pipeline behind a government agency's provincial dashboard: about 31,700 scraped records matched into 21,000 distinct entities across all 77 provinces.",
    tags: ["Web scraping", "Record matching", "LLM judge", "DuckDB", "KPI design", "FastAPI", "Dashboard"],
    pipeline: {
      label: "From public websites to the dashboard",
      steps: [
        { tool: "10 scrapers feeding 8 sources, about 31,700 records", step: "Public data" },
        { tool: "One cleaner per source", step: "Clean & standardize" },
        { tool: "Rules, AI-assisted review, LLM judge", step: "Match duplicate records" },
        { tool: "SQL on DuckDB", step: "Compute the KPIs" },
        { tool: "About 21,000 distinct entities, all 77 provinces", step: "Dashboard" },
      ],
    },
    bullets: [
      // The first 2 are shown; the merge and the LLM judge lead, so the job does not read as scraping only
      "Cleaned and standardized about 31,700 records from 8 sources (fed by 10 scrapers) and merged them into 21,000 distinct people, businesses, products, and innovations, for example 15,019 person records into 5,515 people",
      // Hand-checked sample: confirmed by Nithid 2026-11-27; its size was not recorded, so no number
      "Combined matching rules, AI-assisted review, and an LLM judge to decide 27,927 candidate pairs; the judge saw 805 unclear pairs with names masked, a hand-checked sample of its answers guided its prompt, and only its high-confidence “different” answers were applied automatically",
      "Built 10 web scrapers to collect Thai public data on community innovation, local businesses, and cultural sites for a government agency's provincial development dashboard",
      "Designed the KPI definitions and calculations, reporting only the KPIs the collected data could reliably support",
      "Developed and tested the dashboard section with KPIs for all 77 provinces, drill-down to the underlying records, and the source and fetch date on every number",
      "Wrote the developer guide for the dashboard section in English and Thai, with diagrams of the data pipeline, matching decisions, data model, and dashboard flow",
    ],
  },
  {
    id: "jasmine",
    caseStudy: "/work/thai-speech",
    title: "AI Engineer Intern",
    company: "Jasmine Technology Solution",
    date: "Jan 2026 – May 2026",
    summary: "Thai text-to-speech (TTS): built the training data and fine-tuned the models that turn Thai text into spoken Thai.",
    tags: ["MOSS-TTS", "F5-TTS", "XLM-RoBERTa", "Typhoon Whisper", "Gemma 4", "vLLM", "DiariZen", "Silero VAD", "yt-dlp"],
    pipeline: {
      label: "How the training data was built",
      steps: [
        { tool: "~1,000 hours from YouTube", step: "Raw audio" },
        { tool: "MossFormer2", step: "Speech enhancement" },
        { tool: "DiariZen (WavLM-Large), Silero VAD", step: "Diarization & segmentation" },
        { tool: "DNSMOS, AudioBox", step: "Quality filtering" },
        { tool: "Typhoon Whisper, Gemma 4 on vLLM", step: "Transcription & cleaning" },
        { tool: "WavLM, ECAPA-TDNN", step: "Speaker-matched prompt pairing" },
        { tool: "~400 hours kept, plus 150 hours of company data", step: "Dataset assembly" },
        { tool: "550 hours", step: "Training set" },
      ],
    },
    bulletGroups: [
      {
        label: "Building the training data",
        bullets: [
          "Built the 6-stage pipeline shown here, which turned about 1,000 hours of raw YouTube audio into about 400 hours of clean, transcribed speech; with 150 hours of company data, that made the 550-hour training set",
          "Developed a YouTube channel audio downloader with yt-dlp, adding resume support, rate limiting, and FLAC export so it could run unattended for large-scale Thai speech collection",
        ],
      },
      {
        label: "Training the models",
        bullets: [
          "Fine-tuned MOSS-TTS Local (1.7B, not optimized for Thai) on the 550-hour set, choosing between checkpoints by CER, speaker similarity and blind listening tests",
          "Trained an XLM-RoBERTa model on about 100,000 Thai and English clips to predict speech duration for F5-TTS, replacing a byte-count baseline; separate Thai and English models beat a single combined one",
        ],
      },
      {
        label: "Making the pipeline reliable",
        bullets: [
          "Made the pipeline restartable from any stage by saving parquet checkpoints, and kept the H100 GPU busy by preparing audio in parallel on CPU and batching clips by length to avoid out-of-memory errors",
        ],
      },
    ],
    keyResultsNote:
      "Lower is better for all three. CER (character error rate) is the share of characters the speech gets wrong, scored the Seed-TTS-eval way: Typhoon Whisper transcribes the speech, and Thai normalization rules clean both texts before they are compared. MAE is the average error, in seconds, of the predicted speech duration, measured on a 10,000-clip test set. Fine-tuned checkpoints were also compared in blind listening tests: 2 listeners, 20–30 clips per checkpoint.",
    // From the internship report: the best checkpoint on the same test as OmniVoice and real recordings.
    // Test size (~200+ clips) and the Seed-TTS-eval method are from Georgie, not the report.
    benchmark: {
      title: "Against a state-of-the-art model",
      note: "My best checkpoint next to OmniVoice, a state-of-the-art multilingual TTS model, and real human recordings, on about 200 or more test clips. The two models are within about one point of each other on both measures, and the two listeners' blind preferences between them were closely matched. Speaker similarity is the cosine similarity of WavLM speaker embeddings between the speech and its reference clip; real recordings can score lower than cloned speech because each is a separate take, while a cloned clip is built from the reference itself.",
      systems: ["My fine-tuned MOSS-TTS", "OmniVoice", "Real human recordings"],
      metrics: [
        { label: "CER", unit: "%", better: "lower", values: [2.775, 2.883, 1.978] },
        { label: "Speaker similarity", unit: "%", better: "higher", values: [63.6, 64.6, 60.7] },
      ],
    },
    keyResults: [
      {
        metric: "CER",
        system: "MOSS-TTS Local 1.7B",
        evaluated: "Thai fine-tuned TTS model vs. Pretrained Model",
        vs: "vs. pretrained model",
        before: "44.01%",
        after: "2.775%",
        reduction: "↓ 93.7% reduction",
      },
      {
        metric: "MAE",
        system: "Duration predictor (XLM-RoBERTa)",
        evaluated: "Duration predictor model vs. Byte-counting Baseline",
        vs: "vs. byte-count baseline",
        before: "1.70s",
        after: "1.09s",
        reduction: "↓ 35.9% reduction",
      },
      {
        metric: "CER",
        system: "F5-TTS inference",
        evaluated: "Synthesis quality with duration predictor vs. Byte-counting Baseline",
        vs: "vs. byte-count baseline",
        before: "4.78%",
        after: "4.26%",
        reduction: "↓ 10.9% reduction",
      },
    ],
  },
];

export const voiceDemo = {
  instruction: "Listen to the reference voice first, then the two clips the model generated in that same voice.",
  subtitle:
    "Generated by my fine-tuned MOSS-TTS Local 1.7B (best checkpoint), trained on 550 hours of Thai speech during my internship at Jasmine Technology Solution",
  samples: [
    {
      label: "Reference Voice",
      description: "Original voice used as the cloning prompt",
      src: "/audio/prompt.wav",
      accent: false,
    },
    {
      label: "Thai–English code-switching",
      description: "Cloned voice reading Thai mixed with English brand names",
      src: "/audio/prompt_gen1.wav",
      accent: true,
      targetText:
        "Honda คว้ารางวัล gen z top brand award 2026 และรางวัล best costume design award จากงาน motor show 2026",
    },
    {
      label: "Casual conversational Thai",
      description: "Same reference voice, informal spoken style",
      src: "/audio/prompt_gen2.wav",
      accent: true,
      targetText:
        "พอผมใกล้จะทำ Moss TTS version 1 เสร็จ version 2 ก็ใกล้จะออกมาแล้ว",
    },
  ] satisfies VoiceSample[],
};

export const publication = {
  badge: "arXiv · Apr 2026",
  title: "JaiTTS: A Thai Voice Cloning Model",
  authorsBefore:
    "Karnjanaekarin, J., Trakuekul, P., Panitsrisit, N., Sumanakul, S., Nitayasomboon, V.,",
  me: "Guntasin, N.",
  authorsAfter: ", Denkavin, T., & Rutherford, A.T.",
  contributions: [
    "Built the blind A/B listening-test app with Streamlit and SQLite behind this human evaluation, where raters compared randomized model pairs on naturalness and speaker similarity",
    "Added a password-protected admin dashboard reporting head-to-head win rates and Elo ratings, covered by pytest unit tests",
    "Co-created the paper's 231-case long-duration test set from YouTube with manually verified transcripts, and evaluated audio tokenizers and restoration models",
  ],
  // Figure 2 of the paper: blind pairwise votes, 200 per commercial model
  humanEval: {
    title: "Human judgment against commercial models",
    note: "20 native Thai raters each heard two clips without knowing the models and picked the better one. JaiTTS won 283 of 400 comparisons, tied 59 and lost 58.",
    rows: [
      { against: "ElevenLabs v3", wins: 161, ties: 19, losses: 20 },
      { against: "MiniMax speech-2.8-hd", wins: 122, ties: 40, losses: 38 },
    ],
  },
  links: [
    { label: "arXiv:2604.27607", href: "https://arxiv.org/abs/2604.27607" },
    { label: "GitHub", href: "https://github.com/JTS-AI-Team/JaiTTS" },
  ] satisfies Link[],
};

export const projects: Project[] = [
  {
    id: "tam-sang",
    caseStudy: "/work/tam-sang",
    title: "Tam Sang: LLM Ordering Agent on LINE",
    role: "Personal project",
    date: "Nov 2026",
    summary: "A LINE chatbot that takes Thai food orders in everyday chat, sends the PromptPay QR and checks the payment slip.",
    tags: ["LLM tool calling", "Claude Haiku 5.5", "FastAPI", "SQLite", "LINE Messaging API", "Google Cloud", "GitHub Actions"],
    pipeline: [
      { tool: "Customer's LINE message", step: "Thai chat in" },
      { tool: "Claude Haiku 5.5", step: "Read the order, call tools" },
      { tool: "Python + menu.yaml", step: "Check dishes and prices" },
      { tool: "LINE Flex message", step: "Order card" },
      { tool: "PromptPay QR, SlipOK", step: "Payment and slip check" },
      { tool: "Queue and payment status", step: "Kitchen board" },
    ],
    results: [
      { value: "98.3%", label: "Orders right · offline test, 80 chats × 3 runs" },
      { value: "95%", label: "Simulated customers right in all 3 tries" },
      { value: "2.95 s", label: "Median reply time" },
      { value: "฿0.02", label: "LLM cost per order (about $0.00058)" },
    ],
    screenshotsSideBySide: true,
    screenshots: [
      // Taken by the owner in LINE on 2026-11-27, ordering from the bot's demo LINE account; the PromptPay QR is blurred
      {
        src: "/projects/tam-sang-line-chat.jpg",
        alt: "A LINE chat with the bot: the customer types one Thai message ordering two crispy-pork kaphrao, one regular and one mild with an extra-large portion, for pickup. The bot replies with an order card listing both dishes, 60 and 70 baht, total 130 baht, with Confirm and Cancel buttons, then a receipt with queue number 1, a 10 to 15 minute wait, and a blurred PromptPay QR",
        caption: "In LINE: one Thai message orders 2 crispy-pork kaphrao for pickup; the bot sends an order card (130 baht), then the receipt with queue number 1 and the PromptPay QR (blurred here)",
        width: 645,
        height: 2000,
        displayWidth: 360,
      },
      // Taken on 2026-11-27 from the repo's demo app (stub LINE and SlipOK, the real LLM), started with no seeded
      // orders and the quota stub at 200 (no low-quota banner); order #1 repeats the LINE chat's order
      {
        src: "/projects/tam-sang-kitchen-order-1.png",
        alt: "The kitchen board with 3 queued orders: #1, the same 2 crispy-pork kaphrao as the chat, one regular and one mild with an extra-large portion, pickup, 130 baht, unpaid; #2, shrimp fried rice and pork pad see ew for delivery to a dorm, paid by a checked slip; #3, shrimp suki soup with the note no vegetables, soup on the side, pickup, unpaid",
        caption: "The kitchen board in the demo app: the same order as #1, plus 2 more, each with its payment status",
        width: 900,
        height: 1305,
      },
    ],
    resultsNote:
      "There is no real shop, so all four come from an offline test, not real customers. GPT and Gemini wrote the 80 test chats, so the tested model (Claude) never wrote its own test; the Gemini half stayed hidden until the final run. Code, not an LLM, checks each saved order: dishes, options, quantities, and pickup or delivery. Simulated customers: Gemini played 20 customers with hidden orders, 3 times each. The cost is an upper bound.",
    bullets: [
      "Created a LINE chatbot in Python and FastAPI that takes Thai food orders through LLM tool calls: it builds an order summary, sends a PromptPay QR, checks payment slips automatically, and hands hard cases to the owner",
      "Designed an offline evaluation of 80 test cases written by GPT-6.2 and Gemini 4, so the tested model never wrote its own tests; half stayed hidden until the final run, and code graded each saved order instead of an LLM judge",
      "Measured Claude Haiku 5.5 at 98.3% over 3 runs (236 of 240; 97.5% on the hidden half), with a 2.95s median reply and $0.00058 (about 0.02 THB) per test order; Claude Sonnet 5.5 scored 98.75% at about 13 times the cost",
      "Tested full conversations with Gemini role-playing 20 customers, 3 times each: 98.3% of chats ended with the right order and 95% of customers succeeded in all 3 tries; the only failure came from the simulated customer",
      "Deployed on a Google Cloud VM with HTTPS, nightly backups to Cloud Storage, and CI on GitHub Actions; new versions deploy automatically after the configured closing time and roll back if the health check fails",
    ],
    link: { label: "GitHub", href: "https://github.com/GeorgieSmile/tam-sang-bot" },
  },
  {
    title: "Scrybe: RAG Academic Chatbot",
    caseStudy: "/work/scrybe",
    role: "Senior Project · Data & AI Lead (team of 4)",
    linkNote: "The code is not public (university senior project).",
    date: "Aug – Dec 2025",
    summary: "A chatbot that answers students' questions using SIIT web pages and staff-provided FAQs across 7 support domains.",
    tags: ["RAG", "n8n", "Pinecone", "Cohere Rerank", "Gemini 2.5 Flash", "Claude Haiku 4.5"],
    pipeline: [
      { tool: "Student query", step: "Question in" },
      { tool: "Gemini 2.5 Flash", step: "Classify domain" },
      { tool: "Pinecone", step: "Retrieve chunks" },
      { tool: "Cohere Rerank", step: "Rerank" },
      { tool: "Claude Haiku 4.5", step: "Grounded answer" },
    ],
    results: [
      { value: "0.93", label: "Retrieval recall@3" },
      { value: "0.76", label: "Retrieval precision@3" },
      { value: "0.93", label: "Faithfulness (LLM-judged)" },
      { value: "0.82", label: "Helpfulness · 20 students" },
      { value: "฿0.50", label: "LLM cost per query (about $0.014, Claude Haiku 4.5)" },
    ],
    screenshots: [
      {
        src: "/projects/scrybe-question.png",
        alt: "Scrybe's chat window with a student's question: “What do I have to do while doing internship?”",
        caption: "The question",
        width: 871,
        height: 222,
      },
      {
        src: "/projects/scrybe-answer-redacted.png",
        alt: "Scrybe's answer: faculty members may visit during training; after training, submit the final report via Google Classroom while the supervisor emails the evaluation form and time sheet (the address is blurred); accept the first company offer and follow the company's regular working hours; then an offer to clarify further",
        caption: "Most of the answer, drawn from SIIT's own documents",
        width: 871,
        height: 592,
      },
    ],
    resultsNote:
      "All four scores run from 0 to 1, higher is better. Recall@3: how often the right passage is among the top 3 retrieved; precision@3: how many of those 3 are relevant. Both are computed by script against test questions tagged with their correct passages. Faithfulness: how closely an answer sticks to those passages, scored by one LLM judge. Helpfulness: 20 students rated answers to 15 questions from 1 to 5, scaled to 0–1.",
    bullets: [
      "Gathered requirements from students and staff, using their feedback to shape the chatbot's features",
      "Owned the knowledge-base ingestion: cleaned, chunked, embedded, and indexed SIIT web pages and staff-provided FAQs across 7 support domains in Pinecone, with domain metadata on every chunk",
      "Designed and tested the n8n RAG workflow: Gemini 2.5 Flash classifies the query domain to guide retrieval, Pinecone retrieves candidate chunks, Cohere reranks them, and Claude Haiku 4.5 generates answers grounded in the top passages",
      "Evaluated retrieval by script and answer quality with an LLM judge, which also rated correctness at 0.92",
      "Collected user ratings: students rated correctness 0.85, and 2 staff members rated helpfulness 0.98 and correctness 0.86",
    ],
  },
  {
    title: "Thai Sentiment Analysis Web Application",
    date: "Aug 2025",
    summary: "A web app that reads the sentiment of Thai text: single sentences, uploaded files or YouTube comments.",
    tags: ["WangchanBERTa", "FastAPI", "Docker Compose", "Nginx"],
    bullets: [
      "Built a Thai sentiment web app with a FastAPI backend, containerized with Docker Compose and Nginx, supporting single-sentence, batch-file (.txt/.csv), and YouTube-comment analysis with per-class probabilities",
      "Fine-tuned WangchanBERTa on about 25,000 labeled Thai sentences, with 78% accuracy on 3 sentiment classes",
      "Converted the 4-class Wisesight dataset into a 3-class setup through preprocessing and label mapping",
    ],
    link: { label: "GitHub", href: "https://github.com/GeorgieSmile/Thai_Sentiment" },
  },
];

// The overview's work cards: employment first, then projects, each newest first (it doubles as the CV
// view); each opens its own page. The context line ends with the dates, which the card keeps on one line. `anchor` keeps old links
// (#jasmine, #tam-sang) landing on the right card. Every figure is one already used on its page.
export type WorkCard = {
  href: string;
  // Paid work at a company, or a personal or university project: the overview groups them
  kind: "job" | "project";
  // Name in the nav of the work pages
  navLabel: string;
  anchor?: string;
  context: string;
  title: string;
  summary: string;
  figure: Stat;
};

export const work: WorkCard[] = [
  {
    href: "/work/aiat",
    kind: "job",
    navLabel: "AIAT Data Pipeline",
    context: "AI Engineer (Contract) · AIAT · Aug 2026 – Present",
    title: "Provincial Data Pipeline",
    summary:
      "Scraped Thai public data for a government agency, matched duplicate records with rules, AI-assisted review and an LLM judge, and built the dashboard section.",
    figure: { value: "About 31,700 → 21,000", label: "Scraped records matched into distinct entities, across all 77 provinces" },
  },
  {
    href: "/work/thai-speech",
    kind: "job",
    navLabel: "Thai Speech",
    anchor: "jasmine",
    context: "AI Engineer Intern · Jasmine Technology Solution · Jan – May 2026",
    title: "Thai Text-To-Speech",
    summary:
      "Built a 550-hour Thai training set from raw YouTube audio, fine-tuned MOSS-TTS on it, and co-authored the JaiTTS paper.",
    figure: { value: "44.01% → 2.775%", label: "Character error rate against the pretrained model, on par with OmniVoice" },
  },
  {
    href: "/work/tam-sang",
    kind: "project",
    navLabel: "Tam Sang",
    anchor: "tam-sang",
    context: "Personal project · Nov 2026",
    title: "Tam Sang: LLM Ordering Agent on LINE",
    summary: "A LINE chatbot that takes Thai food orders in everyday chat, sends the PromptPay QR and checks the payment slip.",
    figure: { value: "98.3%", label: "Orders right in an offline test, 80 chats × 3 runs (there is no real shop)" },
  },
  {
    href: "/work/scrybe",
    kind: "project",
    navLabel: "Scrybe",
    context: "Senior project · Data & AI Lead, team of 4 · Aug – Dec 2025",
    title: "Scrybe: RAG Academic Chatbot",
    summary: "A chatbot that answers students' questions from SIIT web pages and staff FAQs across 7 support domains.",
    figure: { value: "0.93", label: "Retrieval recall@3: how often the right passage is in the top 3" },
  },
];

export const superAI: Achievement & { photos: Image[] } = {
  title: "Super AI Engineer Season 6",
  badge: "Level 3 · Bronze Medal",
  date: "May 2026 – Sep 2026",
  description:
    "Selected for the Level 2 bootcamp (157 of 10,457 applicants) of Thailand's national AI talent program, run by AIAT with Thailand's Ministry of Higher Education; advanced to Level 3 and earned a Bronze Medal for overall performance across Levels 2 and 3. Developed and evaluated AI prototypes under tight hackathon timelines, including RAG chatbots, sales forecasting, and CCTV object detection.",
  highlights: [
    { value: "2× 1st", label: "Team hackathon wins, plus Judge's Favorite (4 hackathons)" },
    { value: "3rd", label: "Individual Kaggle competition (average of 5 tasks)" },
  ],
  photos: [
    {
      src: "/super-ai/SPAI6-Hack2.jpg",
      alt: "Team winning 1st place at the Edge-AI for Intelligence Transport System hackathon",
    },
    {
      src: "/super-ai/SPAI6-Hack4.jpg",
      alt: "Team winning 1st place at the FahMai Enterprise Data Agent Showdown hackathon",
    },
    {
      src: "/super-ai/SPAI6-Hack3.jpg",
      alt: "Team receiving Judge's Favorite Award at the WellSense AIoT hackathon",
    },
  ],
};

export const achievements: Achievement[] = [
  {
    title: "Mitr Phol GenAI Hackathon",
    badge: "Finalist",
    date: "Aug – Oct 2025",
    description: "Built a prototype GenAI copilot for real-time boiler optimization.",
  },
  {
    title: "Health & Innovation Hackathon",
    badge: "Finalist",
    date: "Sep 2025",
    description:
      "Built a prototype AI-powered EMS dashboard integrating YOLOv8 and speech-to-text to automatically extract and visualize critical patient data.",
  },
  {
    title: "GHB Open Innovation Hackathon",
    badge: "Finalist · Honorable Mention",
    date: "Jul 2025",
    description:
      "Proposed a data-driven Rent-to-Own housing concept integrating solar financing and alternative credit scoring.",
  },
  {
    title: "Cyberwarrior Hackathon",
    badge: "Semi-Finalist",
    date: "Jul 2025",
    description: "Built a prototype cybercrime investigation tool for scam-call network analysis.",
  },
];

export const skillGroups = [
  {
    label: "Programming & Data",
    items: ["Python", "SQL", "JavaScript", "NumPy", "Pandas", "Matplotlib", "Seaborn", "Requests", "BeautifulSoup"],
  },
  {
    label: "ML / DL",
    items: ["PyTorch", "Hugging Face Transformers", "Accelerate", "scikit-learn", "OpenCV", "PyThaiNLP"],
  },
  {
    label: "LLM & RAG",
    items: ["vLLM", "Pinecone", "Cohere Rerank", "n8n", "Gemini & Claude APIs", "tool calling", "LLM-as-judge evaluation"],
  },
  {
    label: "Speech",
    items: ["Whisper", "Silero VAD", "DiariZen", "DNSMOS", "Librosa", "F5-TTS", "MOSS-TTS"],
  },
  {
    label: "Backend & Tools",
    items: ["FastAPI", "Streamlit", "Nginx", "MySQL", "SQLite", "Git", "GitHub Actions", "Docker", "Linux", "Google Cloud", "Weights & Biases", "uv", "yt-dlp"],
  },
  { label: "Languages", items: ["Thai (Native)", "English (CEFR C1; B.Eng. taught in English)"] },
];

export const education = {
  school: "Sirindhorn International Institute of Technology (SIIT), Thammasat University",
  // Used where space is short (the hero)
  schoolShort: "SIIT",
  degree: "B.Eng. Computer Engineering",
  date: "Aug 2022 – May 2026",
  // Non-breaking spaces keep the GPA on one line
  badges: ["GPA\u00a03.65\u00a0/\u00a04.00", "First Class Honors"],
  scholarship:
    "SIIT Scholarship for Good Academic Performance and Good Conduct (GAC) — 25% of tuition, renewed for 3 consecutive semesters (1/2024, 2/2024, 1/2025)",
  coursework: [
    "Machine Learning",
    "Natural Language Processing",
    "Deep Learning",
    "Computer Vision",
    "Database Systems",
    "Big Data Analytics",
  ],
};
