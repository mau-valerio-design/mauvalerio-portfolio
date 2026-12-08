export interface Metric {
  value: string;
  label: string;
}

export interface Screen {
  src: string;
  caption: string;
}

export interface Project {
  slug: string;
  name: string;
  sector: string;
  platform: string;
  role: string;
  period: string;
  location: string;
  tagline: string;
  summary: string;
  contribution: string[];
  metrics: Metric[];
  screens: Screen[];
  gallery?: Screen[];
  theme: {
    bg: string; // case hero / hover background
    fg: string; // text on bg
    accent: string;
  };
}

export const projects: Project[] = [
  {
    slug: 'dingdoor',
    name: 'Dingdoor',
    sector: 'Home Services Marketplace',
    platform: 'iOS · Android · Web',
    role: 'Head of Product',
    period: '2023 — 2025',
    location: 'Miami, US',
    tagline: 'A two-sided marketplace where any home service is three quotes away.',
    summary:
      'Built and scaled a home-service marketplace that lets users request any service for free and compare up to three quotes from verified providers. I orchestrated the business model strategy and owned the full UX, design system, back office and brand — delivering 15+ products, setting quarterly OKRs and leading an 8-person team across 5 Latin American countries, reporting directly to the CEO.',
    contribution: [
      'Designed both sides of the marketplace: the customer request flow (AI-generated qualifying questions, provider matching, chat and calls) and the provider economy (credits, guaranteed connections, Dingdoorpro subscription).',
      'Created the design system from scratch — Poppins-based type ramp, playful pink/orange/blue palette and a rounded illustration language that keeps a transactional product feeling human.',
      'Ran continuous discovery with customers and providers in Miami to turn churn and refund pain points into the credit-guarantee model.',
    ],
    metrics: [
      { value: '4×', label: 'Monthly requests, 340 → 1,500' },
      { value: '30k+', label: 'Users signed up' },
      { value: '3×', label: 'Annual revenue in two years' },
      { value: '15+', label: 'Products delivered' },
    ],
    screens: [
      { src: '/work/page-01.png', caption: 'Homepage & responsive web — service-request bar and visual mosaic' },
      { src: '/work/page-02.png', caption: 'Customer features — inbox, chat, provider profiles and AI-guided requests' },
      { src: '/work/page-03.png', caption: 'Provider features — onboarding, request inbox, credits and Dingdoorpro subscription' },
      { src: '/work/page-04.png', caption: 'Design system — color, Poppins type ramp and illustration language' },
    ],
    theme: { bg: '#F5305E', fg: '#FFFFFF', accent: '#FF8A00' },
    gallery: [
      { src: '/portfolio/Dingdoor/Home_web_app_version.png', caption: 'Home, web app — a service-request bar and visual mosaic welcome every visitor' },
      { src: '/portfolio/Dingdoor/Home_Native_App_Version.png', caption: 'Home, native app — the same request-first logic adapted to iOS and Android' },
      { src: '/portfolio/Dingdoor/Searching_screen.png', caption: 'Search — any home service, found in seconds' },
      { src: '/portfolio/Dingdoor/3-step_AI_Agent_questions.png', caption: 'AI Agent — three qualifying questions generated per service to scope the job' },
      { src: '/portfolio/Dingdoor/Request_sent_notice.png', caption: 'Request sent — clear confirmation while providers are matched' },
      { src: '/portfolio/Dingdoor/Inbox.png', caption: 'Inbox — every conversation and quote in one place' },
      { src: '/portfolio/Dingdoor/Chat.png', caption: 'Chat — where customers and providers negotiate and close the deal' },
      { src: '/portfolio/Dingdoor/Provider_profile.png', caption: 'Provider profile — reviews, verified badges and past work build trust' },
      { src: '/portfolio/Dingdoor/On_boarding_screen_for_providers.png', caption: 'Provider onboarding — from download to first job with minimal friction' },
      { src: '/portfolio/Dingdoor/New_available_requests_inbox.png', caption: 'Available requests — providers browse and pick jobs that fit' },
      { src: '/portfolio/Dingdoor/Job_acceptance_with_request_details.png', caption: 'Job acceptance — full request details before spending a credit' },
      { src: '/portfolio/Dingdoor/Buy_credits_pop-up.png', caption: 'Credits — the provider economy, with guaranteed connections' },
      { src: '/portfolio/Dingdoor/Dingdoorpro_subscription.png', caption: 'Dingdoorpro — the subscription tier for high-volume providers' },
      { src: '/portfolio/Dingdoor/Provider_account.png', caption: 'Provider account — earnings, credits and reputation at a glance' },
    ],
  },
  {
    slug: 'diagnostikare',
    name: 'Diagnostikare',
    sector: 'Telemedicine Platform',
    platform: 'iOS · Android · Web',
    role: 'Product Consultancy',
    period: '2024 — Present',
    location: 'Mexico City, MX',
    tagline: 'Fast, reliable and secure medical care — redesigned end to end.',
    summary:
      'Led the redesign of the platform’s identity and end-to-end UX: how patients access care, connect with specialists via chat and video, and receive accurate diagnoses and personalized recommendations. Increased medical bookings 35% with a push notification strategy, cut registration churn 50% with conversational WhatsApp flows, and partnered with corporate stakeholders to build a product that detects potential labor fines and anticipates employee absenteeism. Ran 10+ pilots and killed 8 based on user engagement results.',
    contribution: [
      'Redesigned the patient journey: symptom flows with visual pain indicators, medic selection, health profile and medical records.',
      'Designed the communication layer — chat, mobile and desktop video consultations — where trust is won or lost in a medical product.',
      'Built the design system: Merriweather for credible medical titles, Nunito Sans for an approachable body, greens that reinforce health with purple/orange accents for key interactions.',
      'Designed, vibe-coded and deployed the new diagnostikare.com — the site that presents CORA to patients, employers and health plans, taken from concept to production on my own with AI coding tools.',
    ],
    metrics: [
      { value: '+35%', label: 'Medical bookings via push strategy' },
      { value: '−50%', label: 'Registration churn with WhatsApp flows' },
      { value: '10+', label: 'Pilots run, 8 killed on engagement data' },
    ],
    screens: [
      { src: '/work/page-05.png', caption: 'Homepage, onboarding and registration — two primary paths to see a doctor' },
      { src: '/work/page-06.png', caption: 'Patient features — health profile, symptom flow and medic selection' },
      { src: '/work/page-07.png', caption: 'Communication — chat and video consultation on mobile and desktop' },
      { src: '/work/page-08.png', caption: 'Design system — Merriweather + Nunito Sans, calming medical palette' },
    ],
    theme: { bg: '#0E4A2F', fg: '#FFFFFF', accent: '#27C46F' },
    gallery: [
      { src: '/portfolio/Diagnostikare/Homescreen.png', caption: 'Homescreen — welcome and quick access to care options' },
      { src: '/portfolio/Diagnostikare/Onboarding_flow.png', caption: 'Onboarding — patient health profile setup' },
      { src: '/portfolio/Diagnostikare/My_Health.png', caption: 'My Health — health profile, medical history and vital signs' },
      { src: '/portfolio/Diagnostikare/Appontment_schedule.png', caption: 'Appointment schedule — visual pain indicators and symptom flow' },
      { src: '/portfolio/Diagnostikare/Chat.png', caption: 'Chat — secure communication with healthcare specialists' },
      { src: '/portfolio/Diagnostikare/Chat_and_videocall_mobile.png', caption: 'Chat & video on mobile — consultations on the go' },
      { src: '/portfolio/Diagnostikare/Videocall_desktop.png', caption: 'Video call desktop — full-screen consultation experience' },
    ],
  },
  {
    slug: 'temis',
    name: 'Temis',
    sector: 'Legaltech · Notarial AI',
    platform: 'Web',
    role: 'Co-Founder & Head of Product',
    period: '2025 — 2026',
    location: 'Mexico City, MX',
    tagline: 'An AI copilot that drafts notarial deeds — in the voice of your notary, in under five minutes.',
    summary:
      'My first venture: a legaltech platform that automates notarial processes through AI. I defined the product from scratch — mapping the real workflows inside a notary office, shaping the value proposition, and building both the brand identity and the platform design. Temis works directly inside each office’s own database, so nothing is ever exposed publicly, and drafts complete deeds in the notary’s own language and format. I led commercial validation in person, positioning the solution directly to 6+ notary offices and turning their feedback into the roadmap.',
    contribution: [
      'Mapped the notarial workflow end to end — from document intake to deed drafting — and translated dense legal processes into a product a notary’s team can actually use.',
      'Designed the multi-agent experience: transcription of documents of any size, data extraction and validation, and full draft generation in notary-specific language and format.',
      'Built the brand identity and the platform design from zero, and ran commercial validation in person — demoing with real notarial documents to turn feedback into the roadmap.',
    ],
    metrics: [
      { value: '90%', label: 'Time saved on legal drafting work' },
      { value: '5×', label: 'Productivity increase for notary teams' },
      { value: '<5 min', label: 'To draft a complete deed with context' },
      { value: '10+', label: 'AI agents working in coordination' },
    ],
    screens: [
      { src: '/portfolio/Temis/Homepage.png', caption: 'Homepage — the entry point into the notary’s AI workspace' },
      { src: '/portfolio/Temis/Landing_page.png', caption: 'Landing page — introducing Temis to notary offices' },
      { src: '/portfolio/Temis/AI_Chatbot.png', caption: 'AI chatbot — the conversational layer that guides each deed request' },
      { src: '/portfolio/Temis/Property_Deed_Creation.png', caption: 'Deed creation — drafting a complete document in the notary’s own format' },
      { src: '/portfolio/Temis/Preview_&_Adjustment_Chat.png', caption: 'Preview & adjustment — reviewing and refining the draft in chat' },
      { src: '/portfolio/Temis/Brand_Temis.jpg', caption: 'Brand identity — the visual system built from scratch for Temis' },
    ],
    theme: { bg: '#1A1A2E', fg: '#FFFFFF', accent: '#C9A227' },
    gallery: [
      { src: '/portfolio/Temis/Homepage.png', caption: 'Homepage — the entry point into the notary’s AI workspace' },
      { src: '/portfolio/Temis/Landing_page.png', caption: 'Landing page — introducing Temis to notary offices' },
      { src: '/portfolio/Temis/AI_Chatbot.png', caption: 'AI chatbot — the conversational layer that guides each deed request' },
      { src: '/portfolio/Temis/Property_Deed_Creation.png', caption: 'Deed creation — drafting a complete document in the notary’s own format' },
      { src: '/portfolio/Temis/Preview_&_Adjustment_Chat.png', caption: 'Preview & adjustment — reviewing and refining the draft in chat' },
      { src: '/portfolio/Temis/Brand_Temis.jpg', caption: 'Brand identity — the visual system built from scratch for Temis' },
    ],
  },
  {
    slug: 'play-business',
    name: 'Play Business',
    sector: 'Fintech · Crowdfunding',
    platform: 'Web · Mobile & Desktop',
    role: 'VP of Product',
    period: '2016 — 2023',
    location: 'Mexico City, MX',
    tagline: 'LatAm’s leading crowdfunding platform, designed from the ground up.',
    summary:
      'Seven years shaping Play Business from brand identity to product vision. Defined the product vision and design strategy for a platform with 28,000+ investors and USD 22.8M raised. Led the KYC implementation and the regulatory process to obtain Fintech certification from Mexico’s CNBV — after four years as Product Manager/Owner — alongside a 6-person product team, and drove retention through gamification, the Investor’s Portfolio and an in-app wallet.',
    contribution: [
      'Designed the investment experience end to end: company snapshots with pitch videos and financial indicators, a profit simulator, three-step checkout and investment upgrades.',
      'Built the investor dashboard — portfolio, returns, wallet and secondary market — turning dense financial data into something a first-time investor can read.',
      'Built the platform foundations and design system spanning 50+ features: Rubik for confident headings, Lato for data-heavy body text, a green-driven palette that communicates financial trust.',
    ],
    metrics: [
      { value: '28k+', label: 'Registered investors' },
      { value: '$22.8M', label: 'USD raised on the platform' },
      { value: 'CNBV', label: 'Fintech certification obtained' },
      { value: '50+', label: 'Platform features built' },
    ],
    screens: [
      { src: '/work/page-09.png', caption: 'Startup snapshot — pitch videos, key details and financial indicators' },
      { src: '/work/page-10.png', caption: 'Snapshot features — profit simulator, investment opportunity and team' },
      { src: '/work/page-11.png', caption: 'Investor features — checkout, upgrades and the investor dashboard' },
      { src: '/work/page-12.png', caption: 'Design system — Rubik + Lato, green-driven financial palette' },
    ],
    theme: { bg: '#22393B', fg: '#FFFFFF', accent: '#8CD44E' },
    gallery: [
      { src: '/portfolio/Play_Business/Desktop_Snapshot.png', caption: 'Desktop snapshot — startup overview with pitch video and key metrics' },
      { src: '/portfolio/Play_Business/Mobile_Snapshot.png', caption: 'Mobile snapshot — responsive design for on-the-go investors' },
      { src: '/portfolio/Play_Business/Earnings_Simulator.png', caption: 'Earnings simulator — interactive profit projections for each investment' },
      { src: '/portfolio/Play_Business/Investment_Checkout.png', caption: 'Investment checkout — seamless three-step purchase flow' },
      { src: '/portfolio/Play_Business/Investor\'s_Dashboard.png', caption: 'Investor dashboard — portfolio performance, returns and wallet overview' },
    ],
  },
];

export const experience = [
  {
    company: 'Diagnostikare',
    role: 'Product Consultancy',
    period: 'Jan 2024 — Present',
    place: 'Mexico City · Telemedicine',
    note: 'Increased medical bookings 35%, cut registration churn 50%, ran 10+ pilots and killed 8 on engagement data. Designed, vibe-coded and deployed the new diagnostikare.com.',
  },
  {
    company: 'Temis',
    role: 'Co-Founder & Head of Product',
    period: 'Sep 2025 — Jul 2026',
    place: 'Mexico City · Legaltech',
    note: 'First venture: AI platform automating notarial processes. Defined the product from scratch and validated it positioning the solution directly to 6+ notaries.',
  },
  {
    company: 'Dingdoor',
    role: 'Head of Product',
    period: 'Oct 2023 — Dec 2025',
    place: 'Miami · Home Services Marketplace',
    note: 'Grew monthly requests 4×, signed up 30,000+ users and tripled annual revenue. Set quarterly OKRs for an 8-person team across 5 Latin American countries.',
  },
  {
    company: 'Play Business',
    role: 'VP of Product',
    period: 'May 2016 — Sep 2023',
    place: 'Mexico City · Fintech',
    note: 'Product vision and design strategy for LatAm’s leading crowdfunding platform. Led KYC and CNBV Fintech certification; 50+ platform features.',
  },
];

export const contact = {
  email: 'dgmvalerio@gmail.com',
  phone: '+52 55 3263 4697',
  linkedin: 'https://linkedin.com/in/mauvalerio',
  cv: '/Mauricio-Valerio-CV.pdf',
};
