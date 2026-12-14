export type ServiceDivisionId = 'data' | 'web' | 'languages' | 'media';

export type QuoteServiceOption =
  | 'Data & Business Support'
  | 'Website & Content'
  | 'Language Services'
  | 'Video/Audio & Social Media'
  | 'Other';

export type SupportedLanguageCode = 'en' | 'ml' | 'hi';

export interface LanguagePreviewSample {
  code: SupportedLanguageCode;
  label: string;
  nativeLabel: string;
  greeting: string;
  caption: string;
}

export interface ServiceDivision {
  id: ServiceDivisionId;
  index: string;
  shortLabel: string;
  title: string;
  quoteOption: QuoteServiceOption;
  summary: string;
  deliverables: string[];
  turnaround: string;
  idealFor: string;
  accentHex: string;
  orbitAngleRad: number;
  orbitElevation: number;
}

export interface WhyChooseItem {
  id: string;
  index: string;
  title: string;
  description: string;
  metricLabel: string;
}

export interface WorkflowStep {
  stepNumber: number;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  deliverable: string;
  typicalTime: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  topic: string;
}

export const BRAND_CONTACT = {
  companyName: 'K and K Consultancy and Services',
  tagline: 'Your Trusted Digital Partner',
  logoPath: '/assets/aistudio/k_and_k_logo_6aaa9631.png',
  phoneDisplay: '+91 7017688185',
  phoneRaw: '917017688185',
  email: 'kandkdigitalservices@gmail.com',
  formSubmitAjaxUrl: 'https://formsubmit.co/ajax/kandkdigitalservices@gmail.com',
  hours: 'Mon – Sat, 9:00 AM – 6:00 PM',
  registrationStatus: 'MSME Registered',
  establishedYear: 2012,
} as const;

export const HERO_STATS = [
  { label: 'Since 2012', detail: 'Over a decade of delivery' },
  { label: 'MSME Registered', detail: 'Verified Indian enterprise' },
  { label: '4 Core Divisions', detail: 'Data · Web · Languages · Media' },
  { label: '3 Languages', detail: 'English · Malayalam · Hindi' },
] as const;

export const LANGUAGE_PREVIEW_SAMPLES: LanguagePreviewSample[] = [
  {
    code: 'en',
    label: 'English',
    nativeLabel: 'English',
    greeting: 'Welcome to K and K Consultancy — clear, natural business communication tailored to your audience.',
    caption: 'Editorial proofreading, business documents & website copy',
  },
  {
    code: 'ml',
    label: 'Malayalam',
    nativeLabel: 'മലയാളം',
    greeting: 'കെ ആൻഡ് കെ കൺസൾട്ടൻസിയിലേക്ക് സ്വാഗതം — കൃത്യവും സ്വാഭാവികവുമായ പരിഭാഷയും പ്രൂഫ്‌റീഡിംഗും.',
    caption: 'Native Malayalam translation & cultural nuance review',
  },
  {
    code: 'hi',
    label: 'Hindi',
    nativeLabel: 'हिन्दी',
    greeting: 'के एंड के कंसल्टेंसी में आपका स्वागत है — आपके व्यवसाय के लिए सटीक और स्वाभाविक अनुवाद सेवाएँ।',
    caption: 'Accurate Hindi localization, subtitles & document adaptation',
  },
];

export const SERVICE_DIVISIONS: ServiceDivision[] = [
  {
    id: 'data',
    index: '01',
    shortLabel: 'Data',
    title: 'Data & Business Support',
    quoteOption: 'Data & Business Support',
    summary:
      'Accurate back-office operations, clean spreadsheets, and professionally formatted documents that keep your business running on schedule.',
    deliverables: [
      'Data entry, cleanup & structured organization',
      'Excel spreadsheets, formulas & reporting tables',
      'Word, Excel, PowerPoint & PDF formatting',
      'Fast, verified typing & document conversion',
      'Targeted web research & lead list compilation',
      'Dedicated ongoing virtual assistance',
    ],
    turnaround: '24–48 hrs for standard batches',
    idealFor: 'Growing teams, consultants, and agencies offloading daily admin work',
    accentHex: '#0D5BFF',
    orbitAngleRad: 0.35,
    orbitElevation: 0.58,
  },
  {
    id: 'web',
    index: '02',
    shortLabel: 'Web',
    title: 'Website & Content',
    quoteOption: 'Website & Content',
    summary:
      'Clean, responsive custom HTML and WordPress sites backed by ongoing maintenance and sharp editorial copy that communicates clearly.',
    deliverables: [
      'Custom HTML & responsive WordPress website creation',
      'WordPress updates, backups & routine maintenance',
      'SEO-ready articles & long-form blog posts',
      'Website copyediting & structural polish',
      'Landing page refreshes & speed hygiene',
    ],
    turnaround: '5–14 days for full website builds',
    idealFor: 'Businesses launching their online presence or refreshing legacy sites',
    accentHex: '#D97706',
    orbitAngleRad: 0.35 + Math.PI / 2,
    orbitElevation: -0.42,
  },
  {
    id: 'languages',
    index: '03',
    shortLabel: 'Languages',
    title: 'Language Services',
    quoteOption: 'Language Services',
    summary:
      'Natural, human-crafted translation and thorough proofreading across English, Malayalam, and Hindi — never robotic word-for-word output.',
    deliverables: [
      'English ↔ Malayalam ↔ Hindi document translation',
      'Proofreading & grammar refinement for clarity',
      'Website, brochure & marketing localization',
      'Video subtitle translation & script adaptation',
      'Consistent terminology across multi-file projects',
    ],
    turnaround: '24–72 hrs depending on word count',
    idealFor: 'Regional brands, publishers, educators, and pan-India campaigns',
    accentHex: '#0891B2',
    orbitAngleRad: 0.35 + Math.PI,
    orbitElevation: 0.45,
  },
  {
    id: 'media',
    index: '04',
    shortLabel: 'Media',
    title: 'Video, Audio & Social Media',
    quoteOption: 'Video/Audio & Social Media',
    summary:
      'Polished long-form and short-form video edits, crisp podcast audio, accurate subtitles, and dependable YouTube & social channel support.',
    deliverables: [
      'Long-form YouTube & short-form Reels/Shorts editing',
      'Podcast & voiceover audio cleanup and mastering',
      'Synced subtitles & multilingual captions',
      'YouTube upload optimization & scheduling',
      'Consistent social media management support',
    ],
    turnaround: '48–72 hrs per video or episode',
    idealFor: 'Creators, educators, coaches, and business channels publishing weekly',
    accentHex: '#D97706',
    orbitAngleRad: 0.35 + (3 * Math.PI) / 2,
    orbitElevation: -0.52,
  },
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    id: 'saves-time',
    index: '01',
    title: 'Saves Your Time',
    description:
      'Hand off recurring data work, document formatting, edits, and web updates to a team that follows briefs accurately on the first pass.',
    metricLabel: 'Focus on growth',
  },
  {
    id: 'since-2012',
    index: '02',
    title: 'Experience Since 2012',
    description:
      'More than a decade of practical client delivery across industries means steady processes, realistic timelines, and dependable quality.',
    metricLabel: '14+ years active',
  },
  {
    id: 'multilingual',
    index: '03',
    title: 'Multilingual Team',
    description:
      'Native fluency across English, Malayalam, and Hindi lets you publish, translate, and caption content smoothly for diverse audiences.',
    metricLabel: 'EN · ML · HI',
  },
  {
    id: 'one-team',
    index: '04',
    title: 'One Team, Many Skills',
    description:
      'Skip juggling separate freelancers for spreadsheets, websites, translations, and video. Coordinate everything under one reliable roof.',
    metricLabel: '4 unified divisions',
  },
  {
    id: 'clear-comms',
    index: '05',
    title: 'Clear, Jargon-Free Communication',
    description:
      'Direct updates in plain language via phone, WhatsApp, or email — clear quotes, honest turnaround estimates, and zero technical runaround.',
    metricLabel: 'Direct access',
  },
  {
    id: 'msme-dependable',
    index: '06',
    title: 'MSME-Registered & Dependable',
    description:
      'Officially registered MSME consultancy offering accountable business engagements, strict file confidentiality, and consistent follow-through.',
    metricLabel: 'MSME Registered',
  },
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    stepNumber: 1,
    code: '01',
    title: 'Share Your Requirement & Deadline',
    subtitle: 'Tell us what needs to get done',
    description:
      'Send your files, brief, or project idea through our quote form or WhatsApp. Share your preferred format, language needs, and target deadline.',
    deliverable: 'Structured project brief confirmation',
    typicalTime: 'Within 15 minutes of submission',
  },
  {
    stepNumber: 2,
    code: '02',
    title: 'Receive a Clear Quote & Timeline',
    subtitle: 'Transparent scope with no hidden fees',
    description:
      'We review your inputs and reply with a straightforward fixed or milestone quote, exact deliverables, and a realistic delivery date.',
    deliverable: 'Written scope, pricing & schedule',
    typicalTime: 'Same business day (Mon – Sat)',
  },
  {
    stepNumber: 3,
    code: '03',
    title: 'Dedicated Execution by Our Team',
    subtitle: 'Skilled specialists handle the work',
    description:
      'Your task is assigned to the right specialists across our Data, Web, Language, or Media divisions, with clean quality checks at each stage.',
    deliverable: 'Progress check-ins & draft preview',
    typicalTime: 'Matched to agreed milestones',
  },
  {
    stepNumber: 4,
    code: '04',
    title: 'Review, Refine & Final Delivery',
    subtitle: 'Ready-to-use files delivered on time',
    description:
      'Inspect the completed work, share any fine-tuning notes, and receive clean, publication-ready files along with ongoing support whenever needed.',
    deliverable: 'Final approved assets & handover',
    typicalTime: 'On or before your deadline',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-divisions',
    topic: 'Service Scope',
    question: 'What are the four core service groups K and K Consultancy and Services handles?',
    answer:
      'We operate four integrated divisions under one roof: (1) Data & Business Support for data entry, Excel spreadsheets, document formatting, typing, web research, and virtual assistance; (2) Website & Content for custom HTML/WordPress sites, maintenance, blogs, and copyediting; (3) Language Services for natural translation and proofreading across English, Malayalam, and Hindi; and (4) Video, Audio & Social Media for video/podcast editing, captions, and YouTube/social management.',
  },
  {
    id: 'faq-languages',
    topic: 'Languages',
    question: 'Do you handle both translation and proofreading in English, Malayalam, and Hindi?',
    answer:
      'Yes. Our multilingual team provides human-verified translation, localization, and detailed proofreading across English, Malayalam (മലയാളം), and Hindi (हिन्दी). Whether it is business documents, website pages, articles, or video subtitles, we preserve tone, grammar, and cultural accuracy.',
  },
  {
    id: 'faq-wordpress',
    topic: 'Web & WordPress',
    question: 'Can you build a new WordPress website or maintain an existing one?',
    answer:
      'Both. We build custom HTML and WordPress websites tailored to your business goals, and we also take over ongoing WordPress maintenance — including plugin and core updates, layout fixes, content uploads, backups, and copy improvements.',
  },
  {
    id: 'faq-turnaround',
    topic: 'Quotes & Timelines',
    question: 'How quickly will I receive a quote after submitting my requirement?',
    answer:
      'During working hours (Monday to Saturday, 9:00 AM – 6:00 PM IST), we review incoming briefs and reply with a clear quote and realistic delivery timeline the same business day — often within a few hours for standard tasks. For urgent requests, you can reach us directly on WhatsApp at +91 7017688185.',
  },
  {
    id: 'faq-video-social',
    topic: 'Video & Social',
    question: 'What is included in your YouTube and social media video editing support?',
    answer:
      'We edit both long-form YouTube videos and short-form vertical clips (Shorts, Reels), clean and balance voiceover or podcast audio, add accurate English/Malayalam/Hindi subtitles and captions, and assist with regular channel scheduling and social media management.',
  },
  {
    id: 'faq-msme',
    topic: 'Trust & Registration',
    question: 'Is K and K Consultancy and Services a registered business?',
    answer:
      'Yes. K and K Consultancy and Services is an MSME-registered enterprise serving clients consistently since 2012. We work with businesses, entrepreneurs, educators, and creators across India and internationally with professional confidentiality and clear accountability.',
  },
];

export const QUOTE_SERVICE_OPTIONS: QuoteServiceOption[] = [
  'Data & Business Support',
  'Website & Content',
  'Language Services',
  'Video/Audio & Social Media',
  'Other',
];

export function filterServicesByDivision(
  services: ServiceDivision[],
  selectedFilter: 'all' | ServiceDivisionId,
): ServiceDivision[] {
  if (selectedFilter === 'all') {
    return services;
  }
  return services.filter((service) => service.id === selectedFilter);
}

export function getServiceById(id: ServiceDivisionId): ServiceDivision | undefined {
  return SERVICE_DIVISIONS.find((service) => service.id === id);
}

export function getLanguageSample(code: SupportedLanguageCode): LanguagePreviewSample {
  return (
    LANGUAGE_PREVIEW_SAMPLES.find((sample) => sample.code === code) ??
    LANGUAGE_PREVIEW_SAMPLES[0]
  );
}

export interface OrbitPosition3D {
  x: number;
  y: number;
  z: number;
}

/**
 * Pure orbital kinematics calculator for the 4 division nodes surrounding the hero hub.
 * Decoupled from Three.js so it can be deterministically verified via unit tests.
 */
export function computeOrbitNodePosition(
  baseAngleRad: number,
  elevation: number,
  elapsedSec: number,
  radius: number,
  angularSpeed = 0.24,
): OrbitPosition3D {
  const angle = baseAngleRad + elapsedSec * angularSpeed;
  const x = Math.cos(angle) * radius;
  const z = Math.sin(angle) * radius * 0.72;
  const y = elevation + Math.sin(angle * 1.5 + elapsedSec * 0.6) * 0.22;
  return { x, y, z };
}
