import QRCode from 'qrcode';

export const downloadQRAsPNG = async (qrDataUrl: string, filename: string = 'qr-code') => {
  try {
    const link = document.createElement('a');
    link.download = `${filename}.png`;
    link.href = qrDataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  } catch (error) {
    console.error('Error downloading PNG:', error);
  }
};

export const downloadQRAsSVG = async (content: string, config: { size: number; foregroundColor: string; backgroundColor: string }, filename: string = 'qr-code') => {
  try {
    const svg = await QRCode.toString(content, {
      type: 'svg',
      width: config.size,
      color: {
        dark: config.foregroundColor,
        light: config.backgroundColor
      },
      margin: 1
    });
    
    const blob = new Blob([svg], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.download = `${filename}.svg`;
    link.href = url;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    URL.revokeObjectURL(url);
  } catch (error) {
    console.error('Error downloading SVG:', error);
  }
};

export const downloadQRAsPDF = async () => {
  try {
    // Para PDF necesitaríamos una librería como jsPDF
    // Por ahora solo mostraremos un mensaje
    alert('Descarga de PDF próximamente disponible');
  } catch (error) {
    console.error('Error downloading PDF:', error);
  }
};

export const shareQR = async (qrDataUrl: string, content: string) => {
  if (navigator.share) {
    try {
      await navigator.share({
        title: 'Mi código QR',
        text: `Escanea este código QR: ${content}`,
        url: qrDataUrl
      });
    } catch (error) {
      console.error('Error sharing:', error);
    }
  } else {
    // Fallback para navegadores que no soportan Web Share API
    try {
      await navigator.clipboard.writeText(content);
      alert('Contenido copiado al portapapeles');
    } catch (error) {
      console.error('Error copying to clipboard:', error);
    }
  }
};
