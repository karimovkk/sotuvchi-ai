export interface FeatureItem {
  id: string;
  iconName: 'MessageSquareCode' | 'UserCheck' | 'ShoppingCart' | 'Shuffle' | 'BarChart3' | 'Zap';
  key: string;
}

export const featureItems: FeatureItem[] = [
  {
    id: 'ai_replies',
    iconName: 'MessageSquareCode',
    key: 'ai_replies'
  },
  {
    id: 'leads',
    iconName: 'UserCheck',
    key: 'leads'
  },
  {
    id: 'orders',
    iconName: 'ShoppingCart',
    key: 'orders'
  },
  {
    id: 'multichannel',
    iconName: 'Shuffle',
    key: 'multichannel'
  },
  {
    id: 'analytics',
    iconName: 'BarChart3',
    key: 'analytics'
  },
  {
    id: 'instant_setup',
    iconName: 'Zap',
    key: 'instant_setup'
  }
];
