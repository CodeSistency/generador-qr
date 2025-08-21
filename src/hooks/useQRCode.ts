import { useState, useCallback, useEffect } from 'react';
import { QRData, QRConfig, QRHistoryItem } from '../types/qr';
import { generateQRContent, validateContent, getDefaultConfig } from '../utils/qrHelpers';

export const useQRCode = () => {
  const [qrData, setQrData] = useState<QRData>({
    type: 'text',
    content: '',
    title: ''
  });
  
  const [qrConfig, setQrConfig] = useState<QRConfig>(getDefaultConfig());
  const [qrContent, setQrContent] = useState<string>('');
  const [isValid, setIsValid] = useState<boolean>(false);
  const [history, setHistory] = useState<QRHistoryItem[]>([]);

  // Generar contenido QR cuando cambien los datos o configuración
  useEffect(() => {
    if (qrData.content.trim()) {
      const content = generateQRContent(qrData.type, qrData.content);
      setQrContent(content);
      setIsValid(validateContent(qrData.type, qrData.content));
    } else {
      setQrContent('');
      setIsValid(false);
    }
  }, [qrData]);

  // Cargar historial desde localStorage
  useEffect(() => {
    const savedHistory = localStorage.getItem('qr-history');
    if (savedHistory) {
      try {
        const parsed = JSON.parse(savedHistory);
        setHistory(parsed.map((item: Omit<QRHistoryItem, 'createdAt'> & { createdAt: string }) => ({
          ...item,
          createdAt: new Date(item.createdAt)
        })));
      } catch (error) {
        console.error('Error loading history:', error);
      }
    }
  }, []);

  // Guardar en historial
  const saveToHistory = useCallback(() => {
    if (!isValid || !qrData.content.trim()) return;

    const newItem: QRHistoryItem = {
      id: Date.now().toString(),
      data: { ...qrData },
      config: { ...qrConfig },
      createdAt: new Date()
    };

    const newHistory = [newItem, ...history.slice(0, 9)]; // Mantener solo los últimos 10
    setHistory(newHistory);
    localStorage.setItem('qr-history', JSON.stringify(newHistory));
  }, [qrData, qrConfig, isValid, history]);

  // Actualizar datos del QR
  const updateQRData = useCallback((updates: Partial<QRData>) => {
    setQrData(prev => ({ ...prev, ...updates }));
  }, []);

  // Actualizar configuración del QR
  const updateQRConfig = useCallback((updates: Partial<QRConfig>) => {
    setQrConfig(prev => ({ ...prev, ...updates }));
  }, []);

  // Cargar desde historial
  const loadFromHistory = useCallback((item: QRHistoryItem) => {
    setQrData(item.data);
    setQrConfig(item.config);
  }, []);

  // Limpiar historial
  const clearHistory = useCallback(() => {
    setHistory([]);
    localStorage.removeItem('qr-history');
  }, []);

  // Resetear a valores por defecto
  const resetToDefaults = useCallback(() => {
    setQrData({
      type: 'text',
      content: '',
      title: ''
    });
    setQrConfig(getDefaultConfig());
  }, []);

  return {
    qrData,
    qrConfig,
    qrContent,
    isValid,
    history,
    updateQRData,
    updateQRConfig,
    saveToHistory,
    loadFromHistory,
    clearHistory,
    resetToDefaults
  };
};
