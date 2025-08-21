import React from 'react';
import { QRHistoryItem } from '../../types/qr';
import { Button } from '../ui/Button';
import { History, Trash2, Clock, QrCode } from 'lucide-react';

interface QRHistoryProps {
  history: QRHistoryItem[];
  onLoadItem: (item: QRHistoryItem) => void;
  onClearHistory: () => void;
}

export const QRHistory: React.FC<QRHistoryProps> = ({
  history,
  onLoadItem,
  onClearHistory
}) => {
  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  const getTypeLabel = (type: string) => {
    const typeLabels: Record<string, string> = {
      text: 'Texto',
      url: 'URL',
      phone: 'Teléfono',
      email: 'Email',
      sms: 'SMS',
      wifi: 'WiFi',
      vcard: 'Tarjeta de Contacto'
    };
    return typeLabels[type] || type;
  };

  const getTypeIcon = (type: string) => {
    const iconClasses = "w-4 h-4";
    switch (type) {
      case 'url':
        return <QrCode className={`${iconClasses} text-blue-500`} />;
      case 'phone':
        return <QrCode className={`${iconClasses} text-green-500`} />;
      case 'email':
        return <QrCode className={`${iconClasses} text-purple-500`} />;
      case 'wifi':
        return <QrCode className={`${iconClasses} text-orange-500`} />;
      default:
        return <QrCode className={`${iconClasses} text-gray-500`} />;
    }
  };

  if (history.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-8 text-center">
        <History className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-500 mb-2">
          Sin historial
        </h3>
        <p className="text-gray-400">
          Los códigos QR que generes aparecerán aquí
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
          <History className="w-5 h-5" />
          Historial
        </h2>
        <Button
          variant="outline"
          size="sm"
          onClick={onClearHistory}
          className="flex items-center gap-2 text-red-600 hover:text-red-700"
        >
          <Trash2 className="w-4 h-4" />
          Limpiar
        </Button>
      </div>

      <div className="space-y-3 max-h-96 overflow-y-auto">
        {history.map((item) => (
          <div
            key={item.id}
            className="border border-gray-200 rounded-lg p-4 hover:border-gray-300 transition-colors cursor-pointer"
            onClick={() => onLoadItem(item)}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  {getTypeIcon(item.data.type)}
                  <span className="text-sm font-medium text-gray-900">
                    {getTypeLabel(item.data.type)}
                  </span>
                  {item.data.title && (
                    <span className="text-sm text-gray-500">
                      - {item.data.title}
                    </span>
                  )}
                </div>
                
                <p className="text-sm text-gray-600 truncate mb-2">
                  {item.data.content}
                </p>
                
                <div className="flex items-center gap-4 text-xs text-gray-500">
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {formatDate(item.createdAt)}
                  </div>
                  
                  <div className="flex items-center gap-1">
                    <span>Tamaño: {item.config.size}x{item.config.size}px</span>
                  </div>
                  
                  {item.config.includeLogo && (
                    <div className="flex items-center gap-1">
                      <span>Con logo</span>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="flex items-center gap-2 ml-4">
                <div
                  className="w-12 h-12 border rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: item.config.backgroundColor }}
                >
                  <QrCode
                    className="w-6 h-6"
                    style={{ color: item.config.foregroundColor }}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 p-3 bg-gray-50 rounded-lg">
        <p className="text-xs text-gray-600 text-center">
          Haz clic en cualquier elemento del historial para cargarlo y editarlo
        </p>
      </div>
    </div>
  );
};
