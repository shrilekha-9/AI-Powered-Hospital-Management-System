import jsPDF from 'jspdf';
import 'jspdf-autotable';
import * as XLSX from 'xlsx';

/**
 * Export data to an Excel file
 */
export const exportToExcel = (data: any[], fileName: string) => {
  const worksheet = XLSX.utils.json_to_sheet(data);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');
  XLSX.writeFile(workbook, `${fileName}.xlsx`);
};

/**
 * Export data to a PDF file with a table
 */
export const exportToPDF = (
  title: string, 
  headers: string[], 
  data: string[][], 
  fileName: string
) => {
  const doc = new jsPDF();
  
  // Add Title
  doc.setFontSize(18);
  doc.setTextColor(40, 40, 40);
  doc.text(title, 14, 22);
  
  // Add Date
  doc.setFontSize(11);
  doc.setTextColor(100, 100, 100);
  doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 14, 30);

  // Add Table
  (doc as any).autoTable({
    startY: 40,
    head: [headers],
    body: data,
    theme: 'grid',
    headStyles: { fillColor: [59, 130, 246] }, // Tailwind blue-500
    styles: { fontSize: 10, cellPadding: 4 },
  });

  doc.save(`${fileName}.pdf`);
};
