import type { QuoteServiceOption } from './servicesData';

export type AppPageId =
  | 'home'
  | 'about'
  | 'portfolio'
  | 'insights'
  | 'drive'
  | 'privacy-policy'
  | 'terms-and-conditions'
  | 'cookie-policy'
  | 'disclaimer';

export type LegalPageId =
  | 'privacy-policy'
  | 'terms-and-conditions'
  | 'cookie-policy'
  | 'disclaimer';

export type PortfolioCategoryGroup = 'all' | 'data' | 'web' | 'languages' | 'media';

export interface PortfolioProjectItem {
  id: string;
  index: string;
  title: string;
  group: Exclude<PortfolioCategoryGroup, 'all'>;
  groupLabel: string;
  tagline: string;
  highlights: string[];
  quoteOption: QuoteServiceOption;
  sampleOutcome: string;
}

export interface InsightPost {
  id: string;
  slug: string;
  title: string;
  category: 'Data & Productivity' | 'Websites & WordPress' | 'Languages' | 'Video & Social';
  publishedDate: string;
  readTime: string;
  excerpt: string;
  keyTakeaways: string[];
  bodyParagraphs: string[];
  relatedService: QuoteServiceOption;
}

export interface LegalSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface LegalDocument {
  id: LegalPageId;
  title: string;
  shortTitle: string;
  lastUpdated: string;
  intro: string;
  sections: LegalSection[];
}

export interface CompanyPrinciple {
  index: string;
  title: string;
  description: string;
}

export const COMPANY_PRINCIPLES: CompanyPrinciple[] = [
  {
    index: '01',
    title: 'Reliability',
    description: 'We do what we say, respect agreed timelines, and keep you informed along the way.',
  },
  {
    index: '02',
    title: 'Clarity',
    description: 'Plain language, clear quotes, and honest timelines with zero confusing jargon.',
  },
  {
    index: '03',
    title: 'Quality',
    description: 'Careful, consistent work reviewed thoroughly before a single file reaches your inbox.',
  },
  {
    index: '04',
    title: 'Your Time',
    description: 'Our whole purpose is to offload routine digital tasks and give your time back to you.',
  },
];

export const PORTFOLIO_ITEMS: PortfolioProjectItem[] = [
  {
    id: 'youtube-social',
    index: '01',
    title: 'YouTube & Social Media',
    group: 'media',
    groupLabel: 'Video & Social',
    tagline: 'Channels that stay active, organised and ready to grow.',
    highlights: [
      'Video uploads with clear titles, descriptions & tags',
      'Channel upkeep and routine social media support',
      'Content formatted for YouTube, Shorts and Reels',
    ],
    quoteOption: 'Video/Audio & Social Media',
    sampleOutcome: 'Consistent weekly publishing calendars without missed upload slots',
  },
  {
    id: 'website-development',
    index: '02',
    title: 'Website Development',
    group: 'web',
    groupLabel: 'Web & Content',
    tagline: 'Clean, responsive websites in HTML and WordPress.',
    highlights: [
      'Business websites built in custom HTML or WordPress',
      'WordPress updates, security fixes and maintenance',
      'Pages delivered ready with content and clear structure',
    ],
    quoteOption: 'Website & Content',
    sampleOutcome: 'Mobile-friendly service sites with reliable ongoing maintenance',
  },
  {
    id: 'virtual-assistance',
    index: '03',
    title: 'Virtual Assistance',
    group: 'data',
    groupLabel: 'Data & Admin',
    tagline: 'Reliable day-to-day support so you can focus on your work.',
    highlights: [
      'Typing and structured document preparation',
      'Web research summarised clearly for quick decisions',
      'Administrative support tasks handled accurately online',
    ],
    quoteOption: 'Data & Business Support',
    sampleOutcome: 'Hours reclaimed every week for business owners and consultants',
  },
  {
    id: 'data-excel-documents',
    index: '04',
    title: 'Data, Excel & Documents',
    group: 'data',
    groupLabel: 'Data & Admin',
    tagline: 'Organised data and professional business documents.',
    highlights: [
      'Data entry, deduplication and clean organisation',
      'Excel spreadsheets, formulas and cleaned contact lists',
      'Polished Word, PowerPoint and PDF document formatting',
    ],
    quoteOption: 'Data & Business Support',
    sampleOutcome: 'Audit-ready spreadsheets and client-ready presentation decks',
  },
  {
    id: 'content-writing',
    index: '05',
    title: 'Content Writing',
    group: 'web',
    groupLabel: 'Web & Content',
    tagline: 'Words that are clear, consistent and easy to read.',
    highlights: [
      'Well-researched articles and business blog posts',
      'Website service pages and landing page copy',
      'Careful copyediting for clarity, flow and tone',
    ],
    quoteOption: 'Website & Content',
    sampleOutcome: 'Readable web copy tailored to non-technical decision makers',
  },
  {
    id: 'translation-proofreading',
    index: '06',
    title: 'Translation & Proofreading',
    group: 'languages',
    groupLabel: 'Languages',
    tagline: 'English, Malayalam and Hindi that reads naturally.',
    highlights: [
      'English, Malayalam and Hindi document & web translations',
      'Thorough proofreading and grammar cleanup',
      'Natural regional phrasing, never robotic word-for-word text',
    ],
    quoteOption: 'Language Services',
    sampleOutcome: 'Publication-grade multilingual brochures, scripts and websites',
  },
  {
    id: 'video-short-form',
    index: '07',
    title: 'Video & Short-Form Editing',
    group: 'media',
    groupLabel: 'Video & Social',
    tagline: 'Polished videos, Reels and Shorts ready to publish.',
    highlights: [
      'Long-form YouTube and training video editing',
      'Short-form vertical edits for Instagram Reels & Shorts',
      'Clean cuts, pacing and consistent visual finishing',
    ],
    quoteOption: 'Video/Audio & Social Media',
    sampleOutcome: 'Crisp, distraction-free edits delivered on recurring schedules',
  },
  {
    id: 'audio-podcast',
    index: '08',
    title: 'Audio & Podcast Editing',
    group: 'media',
    groupLabel: 'Video & Social',
    tagline: 'Clear, balanced audio for podcasts and recordings.',
    highlights: [
      'Full podcast episode assembly and pacing',
      'Noise reduction, trimming and audio clean-up',
      'Balanced loudness for publish-ready listening',
    ],
    quoteOption: 'Video/Audio & Social Media',
    sampleOutcome: 'Smooth, studio-balanced spoken audio across episodes',
  },
  {
    id: 'subtitles-captions',
    index: '09',
    title: 'Subtitles & Captions',
    group: 'languages',
    groupLabel: 'Languages',
    tagline: 'Accurate text that makes videos easier to follow.',
    highlights: [
      'Timed subtitles for YouTube videos, Reels and Shorts',
      'Readable captions for accessibility and silent autoplay',
      'English, Malayalam & Hindi captions synced to speech',
    ],
    quoteOption: 'Language Services',
    sampleOutcome: 'Higher viewer retention and multilingual reach on every upload',
  },
];

export const INSIGHT_POSTS: InsightPost[] = [
  {
    id: 'insight-excel-hygiene',
    slug: 'spreadsheet-hygiene-for-growing-businesses',
    title: '5 Practical Ways Clean Excel Spreadsheets Save Hours Every Month',
    category: 'Data & Productivity',
    publishedDate: 'November 19, 2026',
    readTime: '4 min read',
    excerpt:
      'Messy columns, duplicate entries, and inconsistent date formats quietly drain hours from small teams. Here is the simple checklist our data desk uses before every handover.',
    keyTakeaways: [
      'Standardise date, phone, and currency formats in a dedicated intake template.',
      'Separate raw source tabs from summary reporting views to prevent accidental formula breaks.',
      'Run duplicate and blank-row audits weekly rather than before quarterly deadlines.',
    ],
    bodyParagraphs: [
      'Most business owners do not realize how much time disappears into fixing small spreadsheet inconsistencies — searching for a missing invoice row, reformatting mixed phone numbers, or untangling broken SUM ranges right before a client meeting.',
      'At K and K Consultancy and Services, we structure every client workbook with three clear layers: raw verified input data, standardized formatting rules, and a clean executive summary sheet. That simple separation eliminates accidental edits while keeping files effortless to hand off.',
      'If your team maintains recurring customer lists, inventory sheets, or PDF-to-Excel conversions, delegating routine data hygiene frees hours of leadership focus every single week.',
    ],
    relatedService: 'Data & Business Support',
  },
  {
    id: 'insight-wordpress-maintenance',
    slug: 'wordpress-maintenance-checklist-2026',
    title: 'Why Regular WordPress Updates Matter More Than a Redesign',
    category: 'Websites & WordPress',
    publishedDate: 'October 28, 2026',
    readTime: '5 min read',
    excerpt:
      'A neglected WordPress site slows down, breaks contact forms, and invites security issues. Learn the monthly maintenance habits that keep business sites fast and dependable.',
    keyTakeaways: [
      'Always take a verified off-site backup before updating themes, plugins, or WordPress core.',
      'Remove unused plugins and compress oversized images so mobile pages load promptly.',
      'Test your contact and quote forms every month to ensure enquiries never silently fail.',
    ],
    bodyParagraphs: [
      'Launching a business website is only step one. Over months of browser updates and plugin releases, unmaintained WordPress installations gradually accumulate layout glitches, slow load times, and broken lead forms.',
      'Routine monthly maintenance does not need to be complicated or expensive. A disciplined cycle of verified backups, staged plugin updates, broken-link checks, and fresh service copy keeps your site trustworthy for first-time visitors.',
      'Whether you need a fresh custom HTML or WordPress site or simply want a reliable team to keep your existing website healthy, consistent upkeep pays for itself in leads captured.',
    ],
    relatedService: 'Website & Content',
  },
  {
    id: 'insight-multilingual-trust',
    slug: 'natural-english-malayalam-hindi-translation',
    title: 'Reaching Customers Naturally in English, Malayalam, and Hindi',
    category: 'Languages',
    publishedDate: 'October 11, 2026',
    readTime: '4 min read',
    excerpt:
      'Literal machine translations often feel stiff or lose local cultural context. Here is how human-reviewed trilingual copy builds instant credibility with regional audiences.',
    keyTakeaways: [
      'Translate intent and tone first, not individual words in strict sentence order.',
      'Keep brand terms and service names consistent across brochures, websites, and subtitles.',
      'Pair translation with native proofreading so grammar and script rendering stay crisp.',
    ],
    bodyParagraphs: [
      'Customers immediately notice when a brochure, website section, or video caption has been run through automated word-for-word translation. Awkward phrasing undermines trust in otherwise strong businesses.',
      'Our multilingual team works natively across English, Malayalam (മലയാളം), and Hindi (हिन्दी), adapting tone for formal corporate documents, friendly service websites, and conversational YouTube subtitles.',
      'Consistent terminology across all three languages ensures your business sounds like one confident, cohesive brand wherever your audience reads or watches.',
    ],
    relatedService: 'Language Services',
  },
  {
    id: 'insight-short-form-video',
    slug: 'consistent-youtube-shorts-workflow',
    title: 'A Simple Editing & Caption Workflow for Consistent YouTube Growth',
    category: 'Video & Social',
    publishedDate: 'September 24, 2026',
    readTime: '5 min read',
    excerpt:
      'Recording is only half the battle — editing, audio cleanup, and subtitles are what usually stall channels. See how repurposing one long video powers a full week of posts.',
    keyTakeaways: [
      'Clean spoken audio first — clear voice levels retain viewers better than flashy transitions.',
      'Extract 3–4 focused vertical clips (Shorts/Reels) from every long-form YouTube recording.',
      'Add accurate synced captions so mobile viewers watching on mute still absorb your message.',
    ],
    bodyParagraphs: [
      'Many creators, coaches, and business founders start strong on YouTube and Instagram, only to burn out when post-production piles up. Editing raw footage, removing background hum, and timing subtitles can take three times longer than filming.',
      'By batching recordings and handing post-production to a dedicated media team, a single 15-minute session can become a polished YouTube episode, cleaned podcast audio, and multiple captioned Reels or Shorts.',
      'Steady weekly publishing beats sporadic perfection — and having one dependable partner for edits, captions, and uploads makes consistency effortless.',
    ],
    relatedService: 'Video/Audio & Social Media',
  },
];

export const LEGAL_DOCUMENTS: Record<LegalPageId, LegalDocument> = {
  'privacy-policy': {
    id: 'privacy-policy',
    title: 'Privacy Policy',
    shortTitle: 'Privacy Policy',
    lastUpdated: 'November 19, 2026',
    intro:
      'K and K Consultancy and Services ("we", "us", "our") respects your privacy. This Privacy Policy explains how we collect, use, store, and protect information when you visit our website or request a quote for our services.',
    sections: [
      {
        heading: 'Information We Collect',
        paragraphs: [
          'When you submit a quote inquiry or contact us via email, phone, or WhatsApp, we collect the details you voluntarily provide — such as your name, email address, phone/WhatsApp number, selected service category, and project description.',
        ],
      },
      {
        heading: 'How We Use Your Information',
        paragraphs: ['We use your contact and project details strictly to:'],
        bullets: [
          'Review your requirement and prepare an accurate project quote and timeline.',
          'Communicate updates, drafts, revisions, and final deliverables.',
          'Maintain essential business records and provide ongoing client support.',
        ],
      },
      {
        heading: 'Client File Confidentiality',
        paragraphs: [
          'Any documents, spreadsheets, website credentials, scripts, audio/video files, or reference materials you share for a project are handled confidentially and used solely to complete your agreed engagement. We do not sell, rent, or trade your personal or business information to third parties.',
        ],
      },
      {
        heading: 'Data Retention & Your Rights',
        paragraphs: [
          'We retain inquiry and project records only for as long as needed to deliver services, handle follow-up revisions, or meet legal and administrative obligations. You may request access to, correction of, or deletion of your personal contact details at any time by contacting us directly.',
        ],
      },
      {
        heading: 'Contact for Privacy Questions',
        paragraphs: [
          'If you have questions about how your data is handled, reach us through the Contact & Quote form on this website or call/WhatsApp +91 7017688185 (Mon – Sat, 9:00 AM – 6:00 PM).',
        ],
      },
    ],
  },
  'terms-and-conditions': {
    id: 'terms-and-conditions',
    title: 'Terms and Conditions',
    shortTitle: 'Terms & Conditions',
    lastUpdated: 'November 19, 2026',
    intro:
      'These Terms and Conditions apply to your use of our website and to the digital and business support services provided by K and K Consultancy and Services ("we", "us"). By using our website or engaging our services, you agree to these terms.',
    sections: [
      {
        heading: 'Our Services',
        paragraphs: [
          'We provide digital and business support services across four divisions: Data & Business Support, Website & Content, Language Services (English, Malayalam, and Hindi), and Video, Audio & Social Media. The exact scope, timeline, and fee for each project are confirmed with you in writing before work begins.',
        ],
      },
      {
        heading: 'Quotes, Payment & Timelines',
        paragraphs: ['Project pricing and schedules operate on transparent written confirmation:'],
        bullets: [
          'Quotes are based on the brief and volume you provide. If project scope changes, the quote and timeline may be adjusted accordingly.',
          'Payment terms are stated in your written quote before work begins.',
          'Timelines are good-faith estimates and depend on timely supply of source files, instructions, and feedback.',
        ],
      },
      {
        heading: 'Your Responsibilities',
        paragraphs: ['To help us deliver accurately and on schedule, you agree to:'],
        bullets: [
          'Provide accurate information, briefs, and source files needed for the work.',
          'Ensure you own, or have permission to use, all content and media provided to us.',
          'Review delivered drafts promptly and share clear revision notes within the agreed window.',
        ],
      },
      {
        heading: 'Revisions & Intellectual Property',
        paragraphs: [
          'We apply reasonable revisions within the agreed project scope until you are satisfied. Work outside the original scope may be quoted separately.',
          'You retain full ownership of the materials you provide. Once agreed payment is received, you may use the final deliverables for your intended business purpose. We retain general know-how and tools used in creating the work.',
        ],
      },
      {
        heading: 'Confidentiality, Liability & Governing Law',
        paragraphs: [
          'We handle your files with care and use them solely for your project. To the extent permitted by law, we are not liable for indirect or consequential losses, and total liability for any claim is limited to the fee paid for the service concerned.',
          'Either party may end an ongoing project by written notice, with payment due for work completed up to that point. These terms are governed by the laws of India, and any dispute is subject to the jurisdiction of the courts in India.',
        ],
      },
    ],
  },
  'cookie-policy': {
    id: 'cookie-policy',
    title: 'Cookie Policy',
    shortTitle: 'Cookie Policy',
    lastUpdated: 'November 19, 2026',
    intro:
      'This Cookie Policy explains how K and K Consultancy and Services uses cookies and similar browser technologies to keep our website responsive, secure, and helpful.',
    sections: [
      {
        heading: 'What Are Cookies?',
        paragraphs: [
          'Cookies are small text files stored on your device when you visit a website. They help websites function smoothly, remember basic interface preferences, and understand aggregate traffic trends.',
        ],
      },
      {
        heading: 'How We Use Cookies',
        paragraphs: ['We keep cookie usage minimal and transparent:'],
        bullets: [
          'Essential cookies: Required for core website navigation, security, and reliable form operation.',
          'Analytics cookies: If enabled, basic privacy-conscious analytics help us understand which service pages visitors find most useful. We do not use cookies to serve third-party advertising.',
        ],
      },
      {
        heading: 'Third-Party Services',
        paragraphs: [
          'This website loads web typography from Google Fonts to render English, Malayalam, and Hindi scripts clearly. Third-party font or analytics providers may process standard technical request information such as browser type or IP address under their respective privacy policies.',
        ],
      },
      {
        heading: 'Managing Cookies',
        paragraphs: [
          'You can block, restrict, or delete cookies at any time through your browser settings. Please note that blocking strictly essential browser storage may affect certain interactive elements.',
        ],
      },
    ],
  },
  disclaimer: {
    id: 'disclaimer',
    title: 'Disclaimer',
    shortTitle: 'Disclaimer',
    lastUpdated: 'November 19, 2026',
    intro:
      'The information published on this website is provided by K and K Consultancy and Services for general informational purposes regarding our digital and business support services.',
    sections: [
      {
        heading: 'General Information & No Professional Advice',
        paragraphs: [
          'While we make every effort to keep descriptions, guides, and blog posts accurate and up to date, we make no warranty that website content is complete or error-free.',
          'Articles, tips, and guides in our Latest Insights section are intended for general business information only and do not constitute legal, financial, tax, or other regulated professional advice.',
        ],
      },
      {
        heading: 'Service Results & Client Review',
        paragraphs: [
          'We execute every assignment with care and quality checks, but external business outcomes — such as search engine rankings, website traffic, social media growth, or sales conversions — depend on many market and platform factors beyond our control and are not guaranteed.',
          'Translations, captions, and edited copy should always be reviewed by you prior to legal, regulatory, or high-stakes publication.',
        ],
      },
      {
        heading: 'External Links & Limitation of Liability',
        paragraphs: [
          'Links to external tools or messaging services (such as WhatsApp) are provided for convenience. We do not control and are not responsible for the content or privacy practices of external platforms. To the fullest extent permitted by law, K and K Consultancy and Services is not liable for loss or damage arising from reliance on general website content.',
        ],
      },
    ],
  },
};

export const LEGAL_PAGE_LIST: LegalDocument[] = [
  LEGAL_DOCUMENTS['privacy-policy'],
  LEGAL_DOCUMENTS['terms-and-conditions'],
  LEGAL_DOCUMENTS['cookie-policy'],
  LEGAL_DOCUMENTS['disclaimer'],
];

export function filterPortfolioByGroup(
  items: PortfolioProjectItem[],
  group: PortfolioCategoryGroup,
): PortfolioProjectItem[] {
  if (group === 'all') return items;
  return items.filter((item) => item.group === group);
}

export function filterInsightsByCategory(
  posts: InsightPost[],
  category: 'all' | InsightPost['category'],
): InsightPost[] {
  if (category === 'all') return posts;
  return posts.filter((post) => post.category === category);
}

export function isLegalPageId(page: AppPageId): page is LegalPageId {
  return (
    page === 'privacy-policy' ||
    page === 'terms-and-conditions' ||
    page === 'cookie-policy' ||
    page === 'disclaimer'
  );
}

export function parsePageFromHash(hash: string): AppPageId {
  const normalized = hash.replace(/^#/, '').trim().toLowerCase();
  if (normalized === 'page/about') return 'about';
  if (normalized === 'page/portfolio') return 'portfolio';
  if (normalized === 'page/insights') return 'insights';
  if (normalized === 'page/drive') return 'drive';
  if (normalized === 'page/privacy-policy') return 'privacy-policy';
  if (normalized === 'page/terms-and-conditions') return 'terms-and-conditions';
  if (normalized === 'page/cookie-policy') return 'cookie-policy';
  if (normalized === 'page/disclaimer') return 'disclaimer';
  return 'home';
}
