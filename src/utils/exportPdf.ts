import { jsPDF } from 'jspdf';
import { DIAGRAMS, DIAGRAM_ORDER } from '@/src/data/diagrams';
import { DiagramId } from '@/src/types/modelcraft';

function drawCheatsheetPage(doc: jsPDF, diagramId: DiagramId, isFirstPage: boolean) {
  if (!isFirstPage) {
    doc.addPage();
  }
  const spec = DIAGRAMS[diagramId];
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 16;
  const contentWidth = pageWidth - margin * 2;
  let y = 18;

  // Header box
  doc.setDrawColor(0, 0, 0);
  doc.setLineWidth(0.6);
  doc.rect(margin, y, contentWidth, 24);
  doc.setFillColor(0, 0, 0);
  doc.rect(margin, y, 36, 24, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('MODELCRAFT', margin + 5, y + 10);
  doc.setFontSize(8);
  doc.text(spec.cheatsheet.sdlcPhase.toUpperCase(), margin + 5, y + 17);

  doc.setTextColor(0, 0, 0);
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.text(spec.name, margin + 42, y + 10);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text(`Question: ${spec.questionAnswered}`, margin + 42, y + 18);

  y += 32;

  // In Simple Words
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('IN SIMPLE WORDS', margin, y);
  y += 5;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  const defLines = doc.splitTextToSize(spec.simpleDefinition, contentWidth);
  doc.text(defLines, margin, y);
  y += defLines.length * 5 + 3;

  const analogyLines = doc.splitTextToSize(`Analogy: ${spec.realLifeAnalogy}`, contentWidth);
  doc.text(analogyLines, margin, y);
  y += analogyLines.length * 5 + 6;

  // Key Symbols
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('KEY SYMBOLS', margin, y);
  y += 5;

  spec.symbols.forEach((sym) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.text(`• ${sym.name}:`, margin + 2, y);
    doc.setFont('helvetica', 'normal');
    const symText = doc.splitTextToSize(`${sym.meaning} (e.g., ${sym.example})`, contentWidth - 46);
    doc.text(symText, margin + 44, y);
    y += Math.max(5.5, symText.length * 4.5 + 1.5);
  });

  y += 4;

  // Rules
  doc.setDrawColor(0, 0, 0);
  doc.setLineWidth(0.4);
  const rulesHeight = spec.cheatsheet.rules.length * 6 + 12;
  doc.rect(margin, y, contentWidth, rulesHeight);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.text('GOLDEN RULES', margin + 4, y + 7);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  spec.cheatsheet.rules.forEach((rule, idx) => {
    doc.text(`${idx + 1}. ${rule}`, margin + 4, y + 13 + idx * 5.5);
  });
  y += rulesHeight + 8;

  // 3 Do's & 3 Don'ts side-by-side
  const colW = (contentWidth - 6) / 2;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.text("DO'S", margin, y);
  doc.text("DON'TS", margin + colW + 6, y);
  y += 5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  for (let i = 0; i < 3; i++) {
    const doLines = doc.splitTextToSize(`[+] ${spec.cheatsheet.dos[i]}`, colW);
    const dontLines = doc.splitTextToSize(`[x] ${spec.cheatsheet.donts[i]}`, colW);
    doc.text(doLines, margin, y);
    doc.text(dontLines, margin + colW + 6, y);
    y += Math.max(doLines.length, dontLines.length) * 4.5 + 3;
  }

  y += 4;
  // Worked Example Summary
  doc.setLineWidth(0.4);
  doc.line(margin, y, pageWidth - margin, y);
  y += 6;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.text(`WORKED EXAMPLE: ${spec.workedSystemTitle.toUpperCase()}`, margin, y);
  y += 5;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  const readLines = doc.splitTextToSize(`How to read: ${spec.howToRead}`, contentWidth);
  doc.text(readLines, margin, y);
  y += readLines.length * 4.5 + 3;

  spec.workedSteps.forEach((step) => {
    const stepLine = doc.splitTextToSize(`${step.stepNumber}. ${step.title} — ${step.explanation}`, contentWidth);
    if (y + stepLine.length * 4.2 < 280) {
      doc.text(stepLine, margin, y);
      y += stepLine.length * 4.2 + 1.5;
    }
  });

  // Footer
  doc.setFontSize(8);
  doc.text('ModelCraft · Software Engineering System Modeling', margin, 287);
  doc.text(`Cheatsheet: ${spec.name}`, pageWidth - margin - 45, 287);
}

export function downloadDiagramCheatsheetPdf(diagramId: DiagramId) {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  drawCheatsheetPage(doc, diagramId, true);
  doc.save(`ModelCraft-${diagramId}-cheatsheet.pdf`);
}

export function downloadAllCheatsheetsPdf() {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  DIAGRAM_ORDER.forEach((id, index) => {
    drawCheatsheetPage(doc, id, index === 0);
  });
  doc.save('ModelCraft-all-5-cheatsheets.pdf');
}
