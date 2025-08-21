import React, { useState } from 'react';
import { QRContentType } from '../../types/qr';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { getContentPlaceholder } from '../../utils/qrHelpers';

interface QRFormProps {
  qrData: {
    type: QRContentType;
    content: string;
    title?: string;
  };
  onUpdate: (updates: Partial<{ type: QRContentType; content: string; title?: string }>) => void;
  isValid: boolean;
}

export const QRForm: React.FC<QRFormProps> = ({ qrData, onUpdate, isValid }) => {
  const [additionalData, setAdditionalData] = useState({
    phone: '',
    message: '',
    ssid: '',
    password: '',
    encryption: 'WPA',
    hidden: false,
    firstName: '',
    lastName: '',
    organization: '',
    title: '',
    phoneVCard: '',
    email: '',
    address: '',
    website: ''
  });

  const qrTypeOptions = [
    { value: 'text', label: 'Texto' },
    { value: 'url', label: 'URL' },
    { value: 'phone', label: 'Teléfono' },
    { value: 'email', label: 'Email' },
    { value: 'sms', label: 'SMS' },
    { value: 'wifi', label: 'WiFi' },
    { value: 'vcard', label: 'Tarjeta de Contacto' }
  ];

  const encryptionOptions = [
    { value: 'WPA', label: 'WPA/WPA2' },
    { value: 'WEP', label: 'WEP' },
    { value: 'nopass', label: 'Sin contraseña' }
  ];

  const handleTypeChange = (type: string) => {
    onUpdate({ type: type as QRContentType, content: '', title: '' });
    setAdditionalData({
      phone: '',
      message: '',
      ssid: '',
      password: '',
      encryption: 'WPA',
      hidden: false,
      firstName: '',
      lastName: '',
      organization: '',
      title: '',
      phoneVCard: '',
      email: '',
      address: '',
      website: ''
    });
  };

  const renderAdditionalFields = () => {
    switch (qrData.type) {
      case 'sms':
        return (
          <div className="space-y-3">
            <Input
              label="Número de teléfono"
              type="tel"
              value={additionalData.phone}
              onChange={(e) => setAdditionalData(prev => ({ ...prev, phone: e.target.value }))}
              placeholder="+1234567890"
            />
            <Input
              label="Mensaje (opcional)"
              value={additionalData.message}
              onChange={(e) => setAdditionalData(prev => ({ ...prev, message: e.target.value }))}
              placeholder="Mensaje predefinido"
            />
          </div>
        );

      case 'wifi':
        return (
          <div className="space-y-3">
            <Input
              label="Nombre de la red (SSID)"
              value={additionalData.ssid}
              onChange={(e) => setAdditionalData(prev => ({ ...prev, ssid: e.target.value }))}
              placeholder="MiWiFi"
            />
            <Input
              label="Contraseña"
              type="password"
              value={additionalData.password}
              onChange={(e) => setAdditionalData(prev => ({ ...prev, password: e.target.value }))}
              placeholder="Contraseña WiFi"
            />
            <Select
              label="Tipo de encriptación"
              options={encryptionOptions}
              value={additionalData.encryption}
              onChange={(value) => setAdditionalData(prev => ({ ...prev, encryption: value }))}
            />
            <div className="flex items-center">
              <input
                type="checkbox"
                id="hidden"
                checked={additionalData.hidden}
                onChange={(e) => setAdditionalData(prev => ({ ...prev, hidden: e.target.checked }))}
                className="mr-2"
              />
              <label htmlFor="hidden" className="text-sm text-gray-700">
                Red oculta
              </label>
            </div>
          </div>
        );

      case 'vcard':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Input
              label="Nombre"
              value={additionalData.firstName}
              onChange={(e) => setAdditionalData(prev => ({ ...prev, firstName: e.target.value }))}
              placeholder="Juan"
            />
            <Input
              label="Apellido"
              value={additionalData.lastName}
              onChange={(e) => setAdditionalData(prev => ({ ...prev, lastName: e.target.value }))}
              placeholder="Pérez"
            />
            <Input
              label="Organización"
              value={additionalData.organization}
              onChange={(e) => setAdditionalData(prev => ({ ...prev, organization: e.target.value }))}
              placeholder="Empresa S.A."
            />
            <Input
              label="Cargo"
              value={additionalData.title}
              onChange={(e) => setAdditionalData(prev => ({ ...prev, title: e.target.value }))}
              placeholder="Desarrollador"
            />
                         <Input
               label="Teléfono"
               type="tel"
               value={additionalData.phoneVCard}
               onChange={(e) => setAdditionalData(prev => ({ ...prev, phoneVCard: e.target.value }))}
               placeholder="+1234567890"
             />
            <Input
              label="Email"
              type="email"
              value={additionalData.email}
              onChange={(e) => setAdditionalData(prev => ({ ...prev, email: e.target.value }))}
              placeholder="juan@email.com"
            />
            <Input
              label="Dirección"
              value={additionalData.address}
              onChange={(e) => setAdditionalData(prev => ({ ...prev, address: e.target.value }))}
              placeholder="Calle Principal 123"
              className="md:col-span-2"
            />
            <Input
              label="Sitio web"
              type="url"
              value={additionalData.website}
              onChange={(e) => setAdditionalData(prev => ({ ...prev, website: e.target.value }))}
              placeholder="https://ejemplo.com"
              className="md:col-span-2"
            />
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-6">Generar Código QR</h2>
      
      <div className="space-y-4">
        <Select
          label="Tipo de contenido"
          options={qrTypeOptions}
          value={qrData.type}
          onChange={handleTypeChange}
        />

        <Input
          label="Título (opcional)"
          value={qrData.title || ''}
          onChange={(e) => onUpdate({ title: e.target.value })}
          placeholder="Mi código QR"
        />

        {qrData.type === 'text' && (
          <Input
            label="Texto"
            value={qrData.content}
            onChange={(e) => onUpdate({ content: e.target.value })}
            placeholder={getContentPlaceholder(qrData.type)}
            multiline
          />
        )}

        {qrData.type === 'url' && (
          <Input
            label="URL"
            type="url"
            value={qrData.content}
            onChange={(e) => onUpdate({ content: e.target.value })}
            placeholder={getContentPlaceholder(qrData.type)}
            helperText="Puedes incluir https:// o escribirlo sin protocolo"
          />
        )}

        {qrData.type === 'phone' && (
          <Input
            label="Número de teléfono"
            type="tel"
            value={qrData.content}
            onChange={(e) => onUpdate({ content: e.target.value })}
            placeholder={getContentPlaceholder(qrData.type)}
          />
        )}

        {qrData.type === 'email' && (
          <Input
            label="Dirección de email"
            type="email"
            value={qrData.content}
            onChange={(e) => onUpdate({ content: e.target.value })}
            placeholder={getContentPlaceholder(qrData.type)}
          />
        )}

        {renderAdditionalFields()}

        {!isValid && qrData.content && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-600">
              Por favor, verifica que el contenido sea válido para el tipo seleccionado.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
