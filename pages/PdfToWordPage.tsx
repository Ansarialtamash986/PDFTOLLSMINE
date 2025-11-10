import React from 'react';
import ToolPage from '../components/ToolPage';
import { FileWarning } from 'lucide-react';

const PdfToWordPage: React.FC = () => {
  return (
    <ToolPage
      title="PDF to WORD Converter"
      description="Convert your PDFs into editable Microsoft Word documents."
    >
        <div className="bg-amber-100 border-l-4 border-amber-500 text-amber-800 p-6 rounded-lg text-left" role="alert">
            <div className="flex items-center">
                <FileWarning className="w-8 h-8 mr-4" />
                <div>
                    <p className="font-bold text-lg">Feature Not Available in Browser</p>
                    <p className="mt-2">
                        Converting a PDF to an editable Word (.docx) document is an extremely complex process. It requires advanced AI to accurately recognize layouts, tables, columns, fonts, and images.
                    </p>
                    <p className="mt-2">
                        This level of processing cannot be performed securely and efficiently within your browser. Therefore, this feature is not available in this client-side-only toolkit.
                    </p>
                </div>
            </div>
        </div>
    </ToolPage>
  );
};

export default PdfToWordPage;