import React from 'react';
import ToolPage from '../components/ToolPage';
import { FileWarning } from 'lucide-react';

const OcrPdfPage: React.FC = () => {
  return (
    <ToolPage
      title="OCR PDF"
      description="Make scanned PDFs selectable and searchable."
    >
        <div className="bg-amber-100 border-l-4 border-amber-500 text-amber-800 p-6 rounded-lg text-left" role="alert">
            <div className="flex items-center">
                <FileWarning className="w-8 h-8 mr-4" />
                <div>
                    <p className="font-bold text-lg">Feature Not Available in Browser</p>
                    <p className="mt-2">
                        Optical Character Recognition (OCR) is a computationally heavy process that analyzes images of text to make them readable by a computer. Running high-quality OCR on a PDF, especially a multi-page document, can be very slow and may freeze your browser.
                    </p>
                    <p className="mt-2">
                        For a fast and reliable experience, this process is best handled by powerful servers. Therefore, the OCR PDF tool is not available in this client-side-only application to ensure performance and stability.
                    </p>
                </div>
            </div>
        </div>
    </ToolPage>
  );
};

export default OcrPdfPage;
