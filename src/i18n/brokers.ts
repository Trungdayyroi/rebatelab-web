import { brokers, getBrokerBySlug } from '../data/brokers';
import type { BrokerData, BrokerSlug, Locale } from '../data/schema';

export function getAllBrokers(): BrokerData[] {
  return brokers;
}

export function getBroker(slug: BrokerSlug): BrokerData {
  const found = getBrokerBySlug(slug);
  if (!found) {
    throw new Error(`Unknown broker slug: ${slug}`);
  }
  return found;
}

export function getBrokerPartnerLink(broker: BrokerData, locale: Locale): string {
  return broker.partnerLinks[locale];
}
