import { QRContentType, WiFiConfig, VCardConfig } from '../types/qr';

interface SMSData {
  phone?: string;
  message?: string;
}

export const generateQRContent = (type: QRContentType, content: string, additionalData?: WiFiConfig | VCardConfig | SMSData): string => {
  switch (type) {
    case 'text':
      return content;
    
    case 'url':
      return content.startsWith('http') ? content : `https://${content}`;
    
    case 'phone':
      return `tel:${content}`;
    
    case 'email':
      return `mailto:${content}`;
    
    case 'sms':
      const smsData = additionalData as SMSData;
      const phone = smsData?.phone || content;
      const message = smsData?.message || '';
      return `sms:${phone}${message ? `:${message}` : ''}`;
    
    case 'wifi':
      const wifiData = additionalData as WiFiConfig;
      return `WIFI:T:${wifiData.encryption};S:${wifiData.ssid};P:${wifiData.password};H:${wifiData.hidden ? 'true' : 'false'};;`;
    
    case 'vcard':
      const vcardData = additionalData as VCardConfig;
      return `BEGIN:VCARD
VERSION:3.0
FN:${vcardData.firstName} ${vcardData.lastName}
N:${vcardData.lastName};${vcardData.firstName};;;
${vcardData.organization ? `ORG:${vcardData.organization}` : ''}
${vcardData.title ? `TITLE:${vcardData.title}` : ''}
${vcardData.phone ? `TEL:${vcardData.phone}` : ''}
${vcardData.email ? `EMAIL:${vcardData.email}` : ''}
${vcardData.address ? `ADR:;;${vcardData.address}` : ''}
${vcardData.website ? `URL:${vcardData.website}` : ''}
END:VCARD`;
    
    default:
      return content;
  }
};

export const validateContent = (type: QRContentType, content: string): boolean => {
  if (!content.trim()) return false;
  
  switch (type) {
    case 'url':
      try {
        new URL(content.startsWith('http') ? content : `https://${content}`);
        return true;
      } catch {
        return false;
      }
    
    case 'phone':
      return /^[\+]?[1-9][\d]{0,15}$/.test(content.replace(/\s/g, ''));
    
    case 'email':
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(content);
    
    case 'wifi':
      return content.length > 0;
    
    case 'vcard':
      return content.length > 0;
    
    default:
      return content.length > 0;
  }
};

export const getDefaultConfig = () => ({
  size: 256,
  foregroundColor: '#000000',
  backgroundColor: '#FFFFFF',
  cornerRadius: 0,
  includeLogo: false,
  logoSize: 64
});

export const getContentPlaceholder = (type: QRContentType): string => {
  switch (type) {
    case 'text':
      return 'Ingresa tu texto aquí...';
    case 'url':
      return 'https://ejemplo.com';
    case 'phone':
      return '+1234567890';
    case 'email':
      return 'usuario@ejemplo.com';
    case 'sms':
      return 'Mensaje de texto...';
    case 'wifi':
      return 'Nombre de la red WiFi';
    case 'vcard':
      return 'Información de contacto';
    default:
      return 'Ingresa contenido...';
  }
};
