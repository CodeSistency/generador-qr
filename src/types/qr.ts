export type QRContentType = 'text' | 'url' | 'phone' | 'email' | 'sms' | 'wifi' | 'vcard';

export interface QRData {
  type: QRContentType;
  content: string;
  title?: string;
}

export interface QRConfig {
  size: number;
  foregroundColor: string;
  backgroundColor: string;
  cornerRadius: number;
  includeLogo: boolean;
  logoUrl?: string;
  logoSize?: number;
}

export interface QRHistoryItem {
  id: string;
  data: QRData;
  config: QRConfig;
  createdAt: Date;
}

export interface WiFiConfig {
  ssid: string;
  password: string;
  encryption: 'WPA' | 'WEP' | 'nopass';
  hidden: boolean;
}

export interface VCardConfig {
  firstName: string;
  lastName: string;
  organization?: string;
  title?: string;
  phone?: string;
  email?: string;
  address?: string;
  website?: string;
}
