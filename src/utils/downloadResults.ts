import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export interface DownloadOptions {
  filename: string;
  elementId: string;
  format?: 'pdf' | 'png';
  orientation?: 'portrait' | 'landscape';
}

/**
 * Downloads a DOM element as PDF or PNG
 * @param options Download configuration options
 */
export const downloadResults = async (options: DownloadOptions): Promise<void> => {
  const {
    filename,
    elementId,
    format = 'pdf',
    orientation = 'portrait'
  } = options;

  try {
    const element = document.getElementById(elementId);
    
    if (!element) {
      throw new Error(`Element with id "${elementId}" not found`);
    }

    // Create canvas from the element
    const canvas = await html2canvas(element, {
      scale: 2, // Higher quality
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff',
    });

    if (format === 'png') {
      // Download as PNG
      const link = document.createElement('a');
      link.download = `${filename}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } else {
      // Download as PDF
      const imgData = canvas.toDataURL('image/png');
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;

      // A4 dimensions in mm
      const pdfWidth = orientation === 'portrait' ? 210 : 297;
      const pdfHeight = orientation === 'portrait' ? 297 : 210;

      // Calculate scaling to fit content
      const ratio = Math.min(
        pdfWidth / imgWidth,
        pdfHeight / imgHeight
      );

      const scaledWidth = imgWidth * ratio;
      const scaledHeight = imgHeight * ratio;

      // Center content on page
      const x = (pdfWidth - scaledWidth) / 2;
      const y = (pdfHeight - scaledHeight) / 2;

      const pdf = new jsPDF({
        orientation,
        unit: 'mm',
        format: 'a4',
      });

      pdf.addImage(
        imgData,
        'PNG',
        x,
        y,
        scaledWidth,
        scaledHeight
      );

      pdf.save(`${filename}.pdf`);
    }
  } catch (error) {
    console.error('Error downloading results:', error);
    throw error;
  }
};

/**
 * Generate filename with timestamp
 */
export const generateFilename = (prefix: string): string => {
  const date = new Date();
  const timestamp = date.toISOString().split('T')[0];
  return `${prefix}_${timestamp}`;
};