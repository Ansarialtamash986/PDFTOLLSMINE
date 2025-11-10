import React from 'react';
import ToolPage from '../components/ToolPage';
import { FileWarning } from 'lucide-react';

const PdfToExcelPage: React.FC = () => {
  return (
    <ToolPage
      title="PDF to EXCEL Converter"
      description="Convert your PDFs into editable Excel spreadsheets."
    >
        <div className="bg-amber-100 border-l-4 border-amber-500 text-amber-800 p-6 rounded-lg text-left" role="alert">
            <div className="flex items-center">
                <FileWarning className="w-8 h-8 mr-4" />
                <div>
                    <p className="font-bold text-lg">Feature Not Available in Browser</p>
                    <p className="mt-2">
                        Extracting structured data from a PDF and converting it into an organized Excel spreadsheet requires advanced optical character recognition (OCR) and layout analysis AI. The tool needs to intelligently identify tables, rows, and columns from a non-structured format.
                    </p>
                    <p className="mt-2">
                        This level of artificial intelligence is too complex and resource-intensive to run in a web browser. For this reason, the PDF to Excel tool is not available in this application.
                    </p>
                </div>
            </div>
        </div>
    </ToolPage>
  );
};

export default PdfToExcelPage;