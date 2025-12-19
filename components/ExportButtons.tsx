
import React, { useState } from 'react';
import { FileDownloadIcon } from './icons';

// Declare types for CDN libraries to satisfy TypeScript
declare const html2canvas: any;
declare const jspdf: any;

interface ExportButtonsProps {
  exportRef: React.RefObject<HTMLDivElement>;
}

const ExportButtons: React.FC<ExportButtonsProps> = ({ exportRef }) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleExport = async (format: 'pdf' | 'png') => {
    if (!exportRef.current) {
      console.error("Export target element not found.");
      return;
    }
    setIsLoading(true);

    try {
      const canvas = await html2canvas(exportRef.current, {
          scale: 2, // Higher scale for better quality
          useCORS: true,
          backgroundColor: '#FFFBEB' // Light amber background for export
      });

      const imgData = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');

      if (format === 'pdf') {
        const { jsPDF } = jspdf;
        const pdf = new jsPDF({
          orientation: 'portrait',
          unit: 'px',
          format: [canvas.width, canvas.height]
        });
        pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
        pdf.save(`meu-controle-financeiro-${timestamp}.pdf`);
      } else {
        link.href = imgData;
        link.download = `meu-controle-financeiro-${timestamp}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
    } catch (error) {
        console.error("Error during export:", error);
        alert("Ocorreu um erro ao exportar. Tente novamente.");
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <div className="p-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-lg shadow-lg border border-amber-200 dark:border-amber-800">
        <h2 className="text-xl font-bold mb-4 text-amber-800 dark:text-amber-300">Exportar Relatório</h2>
        <div className="flex flex-col sm:flex-row gap-4">
            <button
                onClick={() => handleExport('pdf')}
                disabled={isLoading}
                className="flex-1 inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-amber-600 hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-gray-800 focus:ring-amber-500 disabled:bg-amber-300 disabled:cursor-not-allowed"
            >
                <FileDownloadIcon className="h-5 w-5 mr-2" />
                {isLoading ? 'Exportando...' : 'Salvar como PDF'}
            </button>
            <button
                onClick={() => handleExport('png')}
                disabled={isLoading}
                className="flex-1 inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-amber-500 hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-gray-800 focus:ring-amber-400 disabled:bg-amber-200 disabled:cursor-not-allowed"
            >
                <FileDownloadIcon className="h-5 w-5 mr-2" />
                {isLoading ? 'Exportando...' : 'Salvar como Imagem'}
            </button>
        </div>
    </div>
  );
};

export default ExportButtons;
