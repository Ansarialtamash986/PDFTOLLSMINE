const fileToUint8Array = (file: File): Promise<Uint8Array> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      resolve(new Uint8Array(reader.result as ArrayBuffer));
    };
    reader.onerror = reject;
    reader.readAsArrayBuffer(file);
  });
};

export const mergePdfs = async (files: File[]): Promise<Blob> => {
  const { PDFDocument } = window.PDFLib;
  const mergedPdf = await PDFDocument.create();
  for (const file of files) {
    const pdfBytes = await fileToUint8Array(file);
    const pdf = await PDFDocument.load(pdfBytes);
    const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
    copiedPages.forEach((page) => mergedPdf.addPage(page));
  }
  const mergedPdfBytes = await mergedPdf.save();
  return new Blob([mergedPdfBytes], { type: 'application/pdf' });
};

export const splitPdf = async (file: File): Promise<Blob> => {
    const { JSZip } = window;
    const { PDFDocument } = window.PDFLib;
    const zip = new JSZip();
    const pdfBytes = await fileToUint8Array(file);
    const pdf = await PDFDocument.load(pdfBytes);
    const pageCount = pdf.getPageCount();

    for (let i = 0; i < pageCount; i++) {
        const newPdf = await PDFDocument.create();
        const [copiedPage] = await newPdf.copyPages(pdf, [i]);
        newPdf.addPage(copiedPage);
        const newPdfBytes = await newPdf.save();
        zip.file(`page_${i + 1}.pdf`, newPdfBytes);
    }
    
    const zipBlob = await zip.generateAsync({ type: 'blob' });
    return zipBlob;
};

export const compressPdf = async (file: File): Promise<Blob> => {
    const { PDFDocument } = window.PDFLib;
    const pdfBytes = await fileToUint8Array(file);
    const pdfDoc = await PDFDocument.load(pdfBytes);
    const compressedBytes = await pdfDoc.save();
    return new Blob([compressedBytes], { type: 'application/pdf' });
};

export const convertImagesToPdf = async (files: File[]): Promise<Blob> => {
    const { PDFDocument } = window.PDFLib;
    const pdfDoc = await PDFDocument.create();
    for (const file of files) {
        const page = pdfDoc.addPage();
        const imageBytes = await fileToUint8Array(file);
        
        let image;
        if (file.type === 'image/jpeg') {
            image = await pdfDoc.embedJpg(imageBytes);
        } else if (file.type === 'image/png') {
            image = await pdfDoc.embedPng(imageBytes);
        } else {
            console.warn(`Unsupported image type: ${file.type}. Skipping.`);
            continue;
        }

        const { width, height } = image.scale(1);
        page.setSize(width, height);
        page.drawImage(image, {
            x: 0,
            y: 0,
            width: width,
            height: height,
        });
    }
    const pdfBytes = await pdfDoc.save();
    return new Blob([pdfBytes], { type: 'application/pdf' });
};

export const extractTextFromPdf = async (file: File): Promise<Blob> => {
    const { pdfjsLib } = window;
    const pdfBytes = await fileToUint8Array(file);
    const pdf = await pdfjsLib.getDocument({ data: pdfBytes }).promise;
    let fullText = '';
    for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const textContent = await page.getTextContent();
        fullText += textContent.items.map((item: any) => item.str).join(' ') + '\n\n';
    }
    return new Blob([fullText], { type: 'text/plain;charset=utf-8' });
};

export const convertPdfToJpg = async (file: File): Promise<Blob> => {
    const { pdfjsLib, JSZip } = window;
    const pdfBytes = await fileToUint8Array(file);
    const pdf = await pdfjsLib.getDocument({ data: pdfBytes }).promise;
    const numPages = pdf.numPages;
    
    if (numPages === 0) {
        throw new Error("PDF has no pages.");
    }
    
    const zip = new JSZip();

    for (let i = 1; i <= numPages; i++) {
        const page = await pdf.getPage(i);
        const viewport = page.getViewport({ scale: 2.0 });
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');
        canvas.height = viewport.height;
        canvas.width = viewport.width;

        if (!context) {
            throw new Error("Could not get canvas context");
        }

        const renderContext = {
            canvasContext: context,
            viewport: viewport,
        };
        await page.render(renderContext).promise;

        const blob = await new Promise<Blob | null>((resolve) => {
            canvas.toBlob(resolve, 'image/jpeg', 0.9);
        });
        
        if (blob) {
            zip.file(`page_${i}.jpg`, blob);
        }
    }

    const zipBlob = await zip.generateAsync({ type: 'blob' });
    return zipBlob;
};

export const rotatePdf = async (file: File, angle: number): Promise<Blob> => {
    const { PDFDocument, RotationTypes } = window.PDFLib;
    const pdfBytes = await fileToUint8Array(file);
    const pdfDoc = await PDFDocument.load(pdfBytes);
    const pages = pdfDoc.getPages();
    pages.forEach(page => {
        const currentRotation = page.getRotation().angle;
        page.setRotation({ type: RotationTypes.Degrees, angle: currentRotation + angle });
    });
    const pdfBytesSaved = await pdfDoc.save();
    return new Blob([pdfBytesSaved], { type: 'application/pdf' });
};

export const addPageNumbers = async (file: File): Promise<Blob> => {
    const { PDFDocument, rgb, StandardFonts } = window.PDFLib;
    const pdfBytes = await fileToUint8Array(file);
    const pdfDoc = await PDFDocument.load(pdfBytes);
    const pages = pdfDoc.getPages();
    const font = await pdfDoc.embedFont(StandardFonts.Helvetica);

    for(let i = 0; i < pages.length; i++) {
        const page = pages[i];
        const { width, height } = page.getSize();
        const pageNumberText = `${i + 1} / ${pages.length}`;
        const textSize = 12;
        const textWidth = font.widthOfTextAtSize(pageNumberText, textSize);

        page.drawText(pageNumberText, {
            x: width / 2 - textWidth / 2,
            y: 20,
            size: textSize,
            font: font,
            color: rgb(0, 0, 0),
        });
    }
    const pdfBytesSaved = await pdfDoc.save();
    return new Blob([pdfBytesSaved], { type: 'application/pdf' });
};

export const addWatermark = async (file: File, watermarkText: string): Promise<Blob> => {
    const { PDFDocument, rgb, StandardFonts } = window.PDFLib;
    const pdfBytes = await fileToUint8Array(file);
    const pdfDoc = await PDFDocument.load(pdfBytes);
    const font = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
    const pages = pdfDoc.getPages();
    
    pages.forEach(page => {
        const { width, height } = page.getSize();
        page.drawText(watermarkText, {
            x: width / 2 - 150,
            y: height / 2,
            size: 50,
            font,
            color: rgb(0.75, 0.75, 0.75),
            opacity: 0.5,
            rotate: { type: 'degrees', angle: 45 },
        });
    });

    const pdfBytesSaved = await pdfDoc.save();
    return new Blob([pdfBytesSaved], { type: 'application/pdf' });
};

export const cropPdf = async (file: File, margins: { top: number, left: number, bottom: number, right: number }): Promise<Blob> => {
    const { PDFDocument } = window.PDFLib;
    const pdfBytes = await fileToUint8Array(file);
    const pdfDoc = await PDFDocument.load(pdfBytes);
    const pages = pdfDoc.getPages();

    pages.forEach(page => {
        const { width, height } = page.getSize();
        page.setCropBox(
            margins.left, 
            margins.bottom, 
            width - margins.left - margins.right, 
            height - margins.bottom - margins.top
        );
    });

    const pdfBytesSaved = await pdfDoc.save();
    return new Blob([pdfBytesSaved], { type: 'application/pdf' });
};

export const repairPdf = async (file: File): Promise<Blob> => {
    const { PDFDocument } = window.PDFLib;
    const pdfBytes = await fileToUint8Array(file);
    // Loading and saving the document can fix some corruption issues like a broken cross-reference table.
    const pdfDoc = await PDFDocument.load(pdfBytes, {
      // Use permissive options if available, though pdf-lib is generally quite tolerant.
      ignoreEncryption: true,
    });
    const repairedBytes = await pdfDoc.save();
    return new Blob([repairedBytes], { type: 'application/pdf' });
};

export interface PageModification {
  originalIndex: number;
  rotation: number; // 0, 90, 180, 270
  deleted: boolean;
}

export const organizePdf = async (file: File, modifications: PageModification[]): Promise<Blob> => {
    const { PDFDocument, RotationTypes } = window.PDFLib;
    const pdfBytes = await fileToUint8Array(file);
    const pdfDoc = await PDFDocument.load(pdfBytes);
    const newPdfDoc = await PDFDocument.create();

    const activePages = modifications.filter(mod => !mod.deleted);
    
    const pageIndicesToCopy = activePages.map(mod => mod.originalIndex);
    const copiedPages = await newPdfDoc.copyPages(pdfDoc, pageIndicesToCopy);

    activePages.forEach((mod, newIndex) => {
        const page = newPdfDoc.addPage(copiedPages[newIndex]);
        if (mod.rotation !== 0) {
            page.setRotation({ type: RotationTypes.Degrees, angle: mod.rotation });
        }
    });

    const pdfBytesSaved = await newPdfDoc.save();
    return new Blob([pdfBytesSaved], { type: 'application/pdf' });
};