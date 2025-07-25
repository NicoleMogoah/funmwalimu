import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';

export const generateExamPDF = async ({ title, questions, date }) => {
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([600, 800]);
  const { width, height } = page.getSize();
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);

  // Add title
  page.drawText(title, {
    x: 50,
    y: height - 50,
    size: 24,
    font,
    color: rgb(0, 0, 0)
  });

  // Add date
  page.drawText(`Date: ${date}`, {
    x: width - 150,
    y: height - 50,
    size: 12,
    font,
    color: rgb(0, 0, 0)
  });

  // Add questions
  let yPosition = height - 100;
  questions.forEach((question, index) => {
    // Question text
    page.drawText(`${index + 1}. ${question.questionText}`, {
      x: 50,
      y: yPosition,
      size: 14,
      font,
      color: rgb(0, 0, 0)
    });
    yPosition -= 25;

    // Options
    question.options.forEach((option, i) => {
      page.drawText(`${String.fromCharCode(97 + i)}. ${option}`, {
        x: 70,
        y: yPosition,
        size: 12,
        font,
        color: rgb(0, 0, 0)
      });
      yPosition -= 20;
    });

    yPosition -= 15;
  });

  return await pdfDoc.save();
};