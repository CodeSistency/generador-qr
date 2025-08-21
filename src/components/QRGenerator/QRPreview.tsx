import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { QRCodeCanvas } from 'qrcode.react';
import { QRConfig } from '../../types/qr';
import { Button } from '../ui/Button';
import { Download, Share2, Copy, QrCode } from 'lucide-react';
import { downloadQRAsPNG, downloadQRAsSVG, shareQR } from '../../utils/downloadHelpers';

interface QRPreviewProps {
  content: string;
  config: QRConfig;
  isValid: boolean;
  onSaveToHistory: () => void;
}

export const QRPreview: React.FC<QRPreviewProps> = ({
  content,
  config,
  isValid,
  onSaveToHistory
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownloadPNG = async () => {
    if (!canvasRef.current) return;
    
    setIsDownloading(true);
    try {
      const dataUrl = canvasRef.current.toDataURL('image/png');
      await downloadQRAsPNG(dataUrl, 'qr-code');
    } finally {
      setIsDownloading(false);
    }
  };

  const handleDownloadSVG = async () => {
    setIsDownloading(true);
    try {
      await downloadQRAsSVG(content, config, 'qr-code');
    } finally {
      setIsDownloading(false);
    }
  };

  const handleShare = async () => {
    if (!canvasRef.current) return;
    
    const dataUrl = canvasRef.current.toDataURL('image/png');
    await shareQR(dataUrl, content);
  };

  const handleCopyContent = async () => {
    try {
      await navigator.clipboard.writeText(content);
      // Mostrar toast o notificación
      alert('Contenido copiado al portapapeles');
    } catch (error) {
      console.error('Error copying to clipboard:', error);
    }
  };

  if (!content || !isValid) {
    return (
      <div className="bg-white rounded-lg shadow-md p-8 text-center">
        <QrCode className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-500 mb-2">
          Sin vista previa
        </h3>
        <p className="text-gray-400">
          Ingresa contenido válido para generar el código QR
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-800">Vista Previa</h2>
        <Button
          variant="primary"
          size="sm"
          onClick={onSaveToHistory}
          className="flex items-center gap-2"
        >
          <Copy className="w-4 h-4" />
          Guardar
        </Button>
      </div>

      <div className="flex flex-col items-center space-y-6">
        {/* QR Code */}
        <div className="relative">
          <div
            className="p-4 rounded-lg"
            style={{ backgroundColor: config.backgroundColor }}
          >
                         <QRCodeCanvas
               value={content}
               size={config.size}
               fgColor={config.foregroundColor}
               bgColor={config.backgroundColor}
               level="M"
               includeMargin={true}
               ref={canvasRef}
             />
          </div>
          
                     {/* Logo overlay si está habilitado */}
           {config.includeLogo && config.logoUrl && (
             <div
               className="absolute inset-0 flex items-center justify-center pointer-events-none"
               style={{ width: config.size, height: config.size }}
             >
               <Image
                 src={config.logoUrl}
                 alt="Logo"
                 width={config.logoSize || 64}
                 height={config.logoSize || 64}
                 className="rounded-lg"
               />
             </div>
           )}
        </div>

        {/* Contenido del QR */}
        <div className="text-center max-w-md">
          <p className="text-sm text-gray-500 mb-2">Contenido del código QR:</p>
          <p className="text-sm text-gray-700 break-all bg-gray-50 p-3 rounded-lg">
            {content}
          </p>
        </div>

        {/* Botones de acción */}
        <div className="flex flex-wrap gap-3 justify-center">
          <Button
            variant="primary"
            onClick={handleDownloadPNG}
            disabled={isDownloading}
            className="flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            Descargar PNG
          </Button>
          
          <Button
            variant="outline"
            onClick={handleDownloadSVG}
            disabled={isDownloading}
            className="flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            Descargar SVG
          </Button>
          
          <Button
            variant="outline"
            onClick={handleShare}
            className="flex items-center gap-2"
          >
            <Share2 className="w-4 h-4" />
            Compartir
          </Button>
          
          <Button
            variant="ghost"
            onClick={handleCopyContent}
            className="flex items-center gap-2"
          >
            <Copy className="w-4 h-4" />
            Copiar
          </Button>
        </div>

        {/* Información del QR */}
        <div className="text-xs text-gray-500 text-center">
          <p>Tamaño: {config.size}x{config.size}px</p>
          <p>Colores: {config.foregroundColor} / {config.backgroundColor}</p>
          {config.cornerRadius > 0 && (
            <p>Esquinas redondeadas: {config.cornerRadius}px</p>
          )}
        </div>
      </div>
    </div>
  );
};
