import type { BrokerData } from '../schema';
import exness from './exness.json';
import xm from './xm.json';
import tickmill from './tickmill.json';
import hfm from './hfm.json';
import vantage from './vantage.json';

export const brokers: BrokerData[] = [
  exness as BrokerData,
  xm as BrokerData,
  tickmill as BrokerData,
  hfm as BrokerData,
  vantage as BrokerData,
];
