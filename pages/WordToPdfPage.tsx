import React from 'react';
import ToolPage from '../components/ToolPage';
import { FileWarning } from 'lucide-react';

const WordToPdfPage: React.FC = () => {
  return (
    <ToolPage
      title="WORD to PDF Converter"
      description="Convert your Microsoft Word documents to professional PDFs."
    >
      <div className="bg-amber-100 border-l-4 border-amber-500 text-amber-800 p-6 rounded-lg text-left" role="alert">
        <div className="flex items-center">
            <FileWarning className="w-8 h-8 mr-4" />
            <div>
                <p className="font-bold text-lg">Feature Not Available in Browser</p>
                <p className="mt-2">
                    Parsing and rendering a Microsoft Word (.docx) file with perfect accuracy to a PDF requires a full document rendering engine. This process is too complex to be handled reliably and securely within a web browser.
                </p>
                <p className="mt-2">
                    To ensure high-quality conversions, this operation would need to be processed on a server. As this is a client-side-only application, the WORD to PDF tool is not implemented.
                </p>
            </div>
        </div>
      </div>
    </ToolPage>
  );
};

export default WordToPdfPage;