import React from 'react';
import Image from 'next/image';
import { QRConfig } from '../../types/qr';
import { ColorPicker } from '../ui/ColorPicker';
import { Button } from '../ui/Button';
import { Palette, Settings, RotateCcw } from 'lucide-react';

interface QRConfigProps {
  config: QRConfig;
  onUpdate: (updates: Partial<QRConfig>) => void;
  onReset: () => void;
}

export const QRConfigPanel: React.FC<QRConfigProps> = ({
  config,
  onUpdate,
  onReset
}) => {
  const sizeOptions = [
    { value: '128', label: '128x128' },
    { value: '256', label: '256x256' },
    { value: '512', label: '512x512' },
    { value: '1024', label: '1024x1024' }
  ];

  const cornerRadiusOptions = [
    { value: '0', label: 'Cuadradas' },
    { value: '8', label: 'Ligeramente redondeadas' },
    { value: '16', label: 'Redondeadas' },
    { value: '24', label: 'Muy redondeadas' }
  ];

  const handleLogoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        onUpdate({ logoUrl: e.target?.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const removeLogo = () => {
    onUpdate({ logoUrl: undefined, includeLogo: false });
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
          <Settings className="w-5 h-5" />
          Personalización
        </h2>
        <Button
          variant="ghost"
          size="sm"
          onClick={onReset}
          className="flex items-center gap-2"
        >
          <RotateCcw className="w-4 h-4" />
          Resetear
        </Button>
      </div>

      <div className="space-y-6">
        {/* Tamaño */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Tamaño del código QR
          </label>
          <div className="grid grid-cols-2 gap-2">
            {sizeOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => onUpdate({ size: parseInt(option.value) })}
                className={`p-3 text-sm border rounded-lg transition-colors ${
                  config.size === parseInt(option.value)
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-300 hover:border-gray-400'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Colores */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium text-gray-800 flex items-center gap-2">
            <Palette className="w-5 h-5" />
            Colores
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <ColorPicker
              label="Color del código QR"
              value={config.foregroundColor}
              onChange={(color) => onUpdate({ foregroundColor: color })}
            />
            
            <ColorPicker
              label="Color de fondo"
              value={config.backgroundColor}
              onChange={(color) => onUpdate({ backgroundColor: color })}
            />
          </div>
        </div>

        {/* Estilo de esquinas */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Estilo de esquinas
          </label>
          <div className="grid grid-cols-2 gap-2">
            {cornerRadiusOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => onUpdate({ cornerRadius: parseInt(option.value) })}
                className={`p-3 text-sm border rounded-lg transition-colors ${
                  config.cornerRadius === parseInt(option.value)
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-300 hover:border-gray-400'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Logo personalizado */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="includeLogo"
              checked={config.includeLogo}
              onChange={(e) => onUpdate({ includeLogo: e.target.checked })}
              className="rounded"
            />
            <label htmlFor="includeLogo" className="text-sm font-medium text-gray-700">
              Incluir logo personalizado
            </label>
          </div>

          {config.includeLogo && (
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Subir logo
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleLogoUpload}
                  className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                />
              </div>

              {config.logoUrl && (
                <div className="space-y-3">
                                     <div className="flex items-center gap-3">
                     <Image
                       src={config.logoUrl}
                       alt="Logo"
                       width={64}
                       height={64}
                       className="w-16 h-16 object-cover rounded-lg border"
                     />
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={removeLogo}
                      className="text-red-600 hover:text-red-700"
                    >
                      Eliminar logo
                    </Button>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Tamaño del logo
                    </label>
                    <input
                      type="range"
                      min="32"
                      max="128"
                      step="8"
                      value={config.logoSize || 64}
                      onChange={(e) => onUpdate({ logoSize: parseInt(e.target.value) })}
                      className="w-full"
                    />
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                      <span>32px</span>
                      <span>{config.logoSize || 64}px</span>
                      <span>128px</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Información adicional */}
        <div className="p-4 bg-blue-50 rounded-lg">
          <h4 className="text-sm font-medium text-blue-800 mb-2">Consejos de diseño</h4>
          <ul className="text-xs text-blue-700 space-y-1">
            <li>• Usa colores con buen contraste para mejor legibilidad</li>
            <li>• El logo debe ser simple y no interferir con el escaneo</li>
            <li>• Tamaños grandes son mejores para impresión</li>
            <li>• Las esquinas redondeadas dan un toque más moderno</li>
          </ul>
        </div>
      </div>
    </div>
  );
};
