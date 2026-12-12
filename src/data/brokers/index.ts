import type { BrokerData, BrokerSlug } from '../schema';
import exness from './exness.json';
import xm from './xm.json';
import hfm from './hfm.json';

export const brokers: BrokerData[] = [
  exness as BrokerData,
  xm as BrokerData,
  hfm as BrokerData,
];

export function getBrokerBySlug(slug: string): BrokerData | undefined {
  return brokers.find((b) => b.slug === (slug as BrokerSlug));
}
