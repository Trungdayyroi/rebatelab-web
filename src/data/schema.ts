export type Locale = 'en' | 'vi';

export type BrokerSlug = 'exness' | 'xm' | 'hfm';

export type RouteKey =
  | 'home'
  | 'compare'
  | 'ib-transfer'
  | 'broker-exness'
  | 'broker-xm'
  | 'broker-hfm'
  | 'tools'
  | 'tool-rebate-calc'
  | 'tool-position-size'
  | 'tool-market-hours'
  | 'about'
  | 'contact'
  | 'risk-disclaimer'
  | 'privacy'
  | 'terms'
  | 'guides'
  | 'guide-markup-trap'
  | 'guide-xau-cost'
  | 'guide-dns-access';

export interface LocalizedText {
  vi: string;
  en: string;
}

export interface BrokerAccountTier {
  name: string;
  spreadInfo: LocalizedText;
  commissionInfo: LocalizedText;
  xauRebateLabel: LocalizedText;
  /** Numeric USD/lot estimate for XAU/USD calculator when applicable (0 if not rebate-eligible like Shares) */
  calcXauRatePerLot: number;
  /** Typical all-in trading cost (spread + commission) in USD/lot for Net Cost guard */
  typicalCostUsdPerLot: number;
  eligible: boolean;
  note: LocalizedText;
}

export interface BrokerExistingFlow {
  supported: LocalizedText;
  channel: LocalizedText;
  supportEmail: string;
  steps: { vi: string[]; en: string[] };
  emailSubject: string;
  emailTemplate: string;
  fallbackNote: LocalizedText;
}

export interface BrokerFaq {
  question: string;
  answer: string;
}

export interface BrokerData {
  slug: BrokerSlug;
  routeKey: 'broker-exness' | 'broker-xm' | 'broker-hfm';
  name: string;
  alternateNames: string[];
  officialUrl: string;
  foundedYear: number;
  headquarters: LocalizedText;
  regulators: string[];
  regulatorsShort: string;
  minDeposit: string;
  maxLeverage: string;
  platforms: string[];
  ibCode: string;
  partnerLinks: {
    vi: string;
    en: string;
  };
  /** SSOT XAU/USD rebate per standard lot from verified partner schedule */
  xauRebatePerLot: number;
  /** SSOT max rebate per standard lot depending on instrument */
  maxRebatePerLot: number;
  /** Typical reference XAU/USD spread cost in USD/lot (for Net Cost comparison) */
  typicalXauSpreadUsd: number;
  noMarkupHighlight: boolean;
  noMarkupBadge: LocalizedText;
  payoutShort: LocalizedText;
  payoutSchedule: LocalizedText;
  payoutWallet: LocalizedText;
  minWithdrawal: string;
  withdrawalFee: string;
  accountTiers: BrokerAccountTier[];
  eligibleEntities: string[];
  restrictedRegions: { vi: string[]; en: string[] };
  eligibleRules: { vi: string[]; en: string[] };
  exclusionRules: { vi: string[]; en: string[] };
  newAccountSteps: { vi: string[]; en: string[] };
  existingAccountFlow: BrokerExistingFlow;
  seo: {
    vi: { title: string; description: string; h1: string; directAnswer: string; overview: string };
    en: { title: string; description: string; h1: string; directAnswer: string; overview: string };
  };
  faqs: {
    vi: BrokerFaq[];
    en: BrokerFaq[];
  };
  datePublished: string;
  lastUpdated: string;
}

export interface SiteConfig {
  brandName: string;
  domain: string;
  siteUrl: string;
  defaultOgImage: string;
  contactEmail: string;
  responseHours: LocalizedText;
  editorialDesk: {
    name: LocalizedText;
    role: LocalizedText;
    bio: LocalizedText;
  };
  verificationDesk: {
    name: LocalizedText;
    role: LocalizedText;
    bio: LocalizedText;
  };
  advertisingDisclosure: LocalizedText;
  riskWarning: LocalizedText;
}

export interface TickerBaseline {
  updatedStamp: LocalizedText;
  items: {
    id: 'xauusd' | 'eurusd' | 'usdvnd';
    label: string;
    value: string;
    changeText: string;
    direction: 'up' | 'down' | 'flat';
  }[];
}
