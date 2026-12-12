export interface RebateRow {
  assetClass: string;
  rates: Record<string, string>;
}

export interface AccountCalcSpec {
  calcMode: 'fixed' | 'spread_pct' | 'estimate' | 'on_request';
  /** USD/lot for fixed/estimate, or percentage (e.g. 18 for 18%) for spread_pct, or 0 for on_request */
  calcRatePerLot: number;
  /** Typical spread/commission cost in USD per standard lot for accurate Net Cost comparison */
  typicalSpreadUsdPerLot: number;
  /** Short transparent note explaining what the calculator estimate represents */
  calcNote: string;
}

export interface HeroCalcSpec {
  calcMode: 'fixed' | 'spread_pct' | 'estimate';
  /** Effective USD/lot used by the HeroVisualHub estimator */
  ratePerLot: number;
  /** Short transparent note displayed under the HeroVisualHub terminal chart */
  note: string;
}

export interface ExistingAccountFlow {
  supported: string;
  channel: string;
  supportEmail: string;
  steps: string[];
  emailSubject: string;
  emailTemplate: string;
  fallbackNote: string;
}

export interface BrokerFaq {
  question: string;
  answer: string;
}

export interface BrokerData {
  slug: string;
  name: string;
  alternateNames: string[];
  officialUrl: string;
  foundedYear: number;
  headquarters: string;
  regulators: string[];
  eligibleEntities: string[];
  restrictedRegions: string[];
  seoTitle: string;
  metaDescription: string;
  h1: string;
  directAnswer: string;
  overview: string;
  accountTypes: string[];
  rebateUnitNote: string;
  rebateMatrix: RebateRow[];
  /** SSOT calculator specifications keyed by accountType */
  accountCalc: Record<string, AccountCalcSpec>;
  /** SSOT hero estimator specification */
  heroCalc: HeroCalcSpec;
  partnerLink: string;
  ibCode: string;
  payoutFrequency: string;
  payoutMethods: string;
  minWithdrawal: string;
  withdrawalFee: string;
  exclusions: string[];
  newAccountSteps: string[];
  existingAccountFlow: ExistingAccountFlow;
  faqs: BrokerFaq[];
  lastUpdated: string;
}

export interface SiteConfig {
  brandName: string;
  siteUrl: string;
  defaultOgImage: string;
  contactEmail: string;
  author: {
    name: string;
    role: string;
    bio: string;
  };
  reviewer: {
    name: string;
    role: string;
    bio: string;
  };
  advertisingDisclosure: string;
  riskWarning: string;
}
