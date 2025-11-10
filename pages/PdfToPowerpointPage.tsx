import React from 'react';
import ToolPage from '../components/ToolPage';
import { FileWarning } from 'lucide-react';

const PdfToPowerpointPage: React.FC = () => {
  return (
    <ToolPage
      title="PDF to POWERPOINT Converter"
      description="Convert your PDFs into editable PowerPoint presentations."
    >
        <div className="bg-amber-100 border-l-4 border-amber-500 text-amber-800 p-6 rounded-lg text-left" role="alert">
            <div className="flex items-center">
                <FileWarning className="w-8 h-8 mr-4" />
                <div>
                    <p className="font-bold text-lg">Feature Not Available in Browser</p>
                    <p className="mt-2">
                        Converting a PDF file into an editable PowerPoint (.pptx) presentation is a significant technical challenge. It involves using AI to recognize and reconstruct elements like text boxes, images, shapes, and slide layouts.
                    </p>
                    <p className="mt-2">
                        This complex reconstruction process cannot be performed within the browser. It requires powerful server-side processing, and therefore is not included in this client-side toolkit.
                    </p>
                </div>
            </div>
        </div>
    </ToolPage>
  );
};

export default PdfToPowerpointPage;