import jsPDF from "jspdf";
import html2canvas from "html2canvas";

/**
 * Generates a PDF from the on-screen ChallanDocument (matches View exactly,
 * since it's a screenshot of the same element).
 *
 * @param {string} elementId - id of the ChallanDocument div (e.g. "challan-print-area")
 * @param {string} fileName - e.g. `Challan-${challanNo}.pdf`
 */
export async function generateChallanPdf(elementId, fileName = "challan.pdf") {
  const element = document.getElementById(elementId);
  if (!element) {
    console.error(`Element with id "${elementId}" not found`);
    return;
  }

  const canvas = await html2canvas(element, {
    scale: 2, // sharper output
    useCORS: true, // allows logo images from other origins
  });

  const imgData = canvas.toDataURL("image/png");
  const pdf = new jsPDF("p", "mm", "a4");

  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const imgHeight = (canvas.height * pageWidth) / canvas.width;

  let heightLeft = imgHeight;
  let position = 0;

  // First page
  pdf.addImage(imgData, "PNG", 0, position, pageWidth, imgHeight);
  heightLeft -= pageHeight;

  // Extra pages if content is taller than one A4 page
  while (heightLeft > 0) {
    position = heightLeft - imgHeight;
    pdf.addPage();
    pdf.addImage(imgData, "PNG", 0, position, pageWidth, imgHeight);
    heightLeft -= pageHeight;
  }

  pdf.save(fileName);
}
