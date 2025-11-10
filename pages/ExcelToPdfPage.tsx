import React from 'react';
import ToolPage from '../components/ToolPage';
import { FileWarning } from 'lucide-react';

const ExcelToPdfPage: React.FC = () => {
  return (
    <ToolPage
      title="EXCEL to PDF Converter"
      description="Convert your Excel spreadsheets to professional PDFs."
    >
      <div className="bg-amber-100 border-l-4 border-amber-500 text-amber-800 p-6 rounded-lg text-left" role="alert">
        <div className="flex items-center">
            <FileWarning className="w-8 h-8 mr-4" />
            <div>
                <p className="font-bold text-lg">Feature Not Available in Browser</p>
                <p className="mt-2">
                    Converting an Excel (.xlsx) file to a PDF requires a sophisticated engine to interpret formulas, cell styling, charts, and page layouts. This process is computationally intensive and cannot be reliably performed in a web browser.
                </p>
                <p className="mt-2">
                    For a high-quality conversion that preserves the spreadsheet's formatting, a server-side solution is necessary. As this application runs entirely on your device, this feature is not available.
                </p>
            </div>
        </div>
      </div>
    </ToolPage>
  );
};

export default ExcelToPdfPage;