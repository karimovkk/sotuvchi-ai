export interface PricingPlan {
  id: string;
  nameKey: 'starter' | 'pro' | 'enterprise';
  priceMonthlyUZS: number;
  priceMonthlyUSD: number;
  isPopular?: boolean;
  features: {
    key: string;
    included: boolean;
  }[];
}

export const pricingPlans: PricingPlan[] = [
  {
    id: 'starter',
    nameKey: 'starter',
    priceMonthlyUZS: 199000,
    priceMonthlyUSD: 19,
    features: [
      { key: 'telegram', included: true },
      { key: 'instagram', included: false },
      { key: 'web_chat', included: true },
      { key: 'ai_limit_starter', included: true },
      { key: 'analytics', included: true },
      { key: 'crm', included: false },
      { key: 'support_standard', included: true },
      { key: 'fine_tune', included: false }
    ]
  },
  {
    id: 'pro',
    nameKey: 'pro',
    priceMonthlyUZS: 499000,
    priceMonthlyUSD: 49,
    isPopular: true,
    features: [
      { key: 'telegram', included: true },
      { key: 'instagram', included: true },
      { key: 'web_chat', included: true },
      { key: 'ai_limit_pro', included: true },
      { key: 'adv_analytics', included: true },
      { key: 'crm', included: true },
      { key: 'support_standard', included: true },
      { key: 'fine_tune', included: true }
    ]
  },
  {
    id: 'enterprise',
    nameKey: 'enterprise',
    priceMonthlyUZS: 1299000,
    priceMonthlyUSD: 129,
    features: [
      { key: 'telegram', included: true },
      { key: 'instagram', included: true },
      { key: 'web_chat', included: true },
      { key: 'ai_limit_enterprise', included: true },
      { key: 'adv_analytics', included: true },
      { key: 'crm', included: true },
      { key: 'support_priority', included: true },
      { key: 'fine_tune', included: true }
    ]
  }
];
