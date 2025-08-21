'use client';

import React, { useState } from 'react';
import { Header } from '../components/Layout/Header';
import { QRForm } from '../components/QRGenerator/QRForm';
import { QRPreview } from '../components/QRGenerator/QRPreview';
import { QRConfigPanel } from '../components/QRGenerator/QRConfig';
import { QRHistory } from '../components/QRGenerator/QRHistory';
import { useQRCode } from '../hooks/useQRCode';
import { useTheme } from '../context/ThemeContext';
import { Settings, QrCode, History, Palette } from 'lucide-react';

export default function Home() {
  const { isDarkMode, toggleTheme } = useTheme();
  const {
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
  } = useQRCode();

  const [activeTab, setActiveTab] = useState<'generator' | 'config' | 'history'>('generator');

  const tabs = [
    {
      id: 'generator',
      label: 'Generador',
      icon: QrCode,
      description: 'Crea tu código QR'
    },
    {
      id: 'config',
      label: 'Personalización',
      icon: Palette,
      description: 'Personaliza colores y estilo'
    },
    {
      id: 'history',
      label: 'Historial',
      icon: History,
      description: 'Códigos generados anteriormente'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header isDarkMode={isDarkMode} onToggleTheme={toggleTheme} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs de navegación */}
        <div className="mb-8">
          <div className="border-b border-gray-200 dark:border-gray-700">
            <nav className="-mb-px flex space-x-8">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as 'generator' | 'config' | 'history')}
                    className={`
                      py-2 px-1 border-b-2 font-medium text-sm flex items-center gap-2 transition-colors
                      ${activeTab === tab.id
                        ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
                      }
                    `}
                  >
                    <Icon className="w-4 h-4" />
                    {tab.label}
                  </button>
                );
              })}
            </nav>
          </div>
          
          {/* Descripción del tab activo */}
          <div className="mt-4">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {tabs.find(tab => tab.id === activeTab)?.description}
            </p>
          </div>
        </div>

        {/* Contenido principal */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Columna izquierda - Formulario */}
          <div className="lg:col-span-1 space-y-6">
            {activeTab === 'generator' && (
              <QRForm
                qrData={qrData}
                onUpdate={updateQRData}
                isValid={isValid}
              />
            )}
            
            {activeTab === 'config' && (
              <QRConfigPanel
                config={qrConfig}
                onUpdate={updateQRConfig}
                onReset={resetToDefaults}
              />
            )}
            
            {activeTab === 'history' && (
              <QRHistory
                history={history}
                onLoadItem={loadFromHistory}
                onClearHistory={clearHistory}
              />
            )}
          </div>

          {/* Columna derecha - Vista previa */}
          <div className="lg:col-span-2">
            <QRPreview
              content={qrContent}
              config={qrConfig}
              isValid={isValid}
              onSaveToHistory={saveToHistory}
            />
          </div>
        </div>

        {/* Información adicional */}
        <div className="mt-12 p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
            ¿Qué puedes hacer con este generador?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <QrCode className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <h4 className="font-medium text-blue-800 dark:text-blue-200">Múltiples tipos</h4>
              <p className="text-sm text-blue-600 dark:text-blue-300">Texto, URLs, teléfonos, emails, WiFi y más</p>
            </div>
            <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <Palette className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <h4 className="font-medium text-green-800 dark:text-green-200">Personalizable</h4>
              <p className="text-sm text-green-600 dark:text-green-300">Colores, tamaño y logo personalizado</p>
            </div>
            <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
              <Settings className="w-8 h-8 text-purple-600 mx-auto mb-2" />
              <h4 className="font-medium text-purple-800 dark:text-purple-200">Descarga múltiple</h4>
              <p className="text-sm text-purple-600 dark:text-purple-300">PNG, SVG y más formatos</p>
            </div>
            <div className="text-center p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
              <History className="w-8 h-8 text-orange-600 mx-auto mb-2" />
              <h4 className="font-medium text-orange-800 dark:text-orange-200">Historial</h4>
              <p className="text-sm text-orange-600 dark:text-orange-300">Guarda y reutiliza tus códigos</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
