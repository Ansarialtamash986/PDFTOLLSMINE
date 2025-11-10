import React from 'react';
import ToolPage from '../components/ToolPage';
import { FileWarning } from 'lucide-react';

const HtmlToPdfPage: React.FC = () => {
  return (
    <ToolPage
      title="HTML to PDF Converter"
      description="Convert webpages to PDF files."
    >
      <div className="bg-amber-100 border-l-4 border-amber-500 text-amber-800 p-6 rounded-lg text-left" role="alert">
        <div className="flex items-center">
            <FileWarning className="w-8 h-8 mr-4" />
            <div>
                <p className="font-bold text-lg">Feature Not Available in Browser</p>
                <p className="mt-2">
                    Accurately converting an HTML webpage to a PDF requires a full web browser rendering engine (like Chrome's) to process CSS, execute JavaScript, and lay out the page correctly. This is typically done on a server using "headless" browsers.
                </p>
                <p className="mt-2">
                    Attempting this in the user's browser is unreliable and cannot guarantee the PDF will look like the original webpage. Therefore, this feature is not included in our client-side toolkit.
                </p>
            </div>
        </div>
      </div>
    </ToolPage>
  );
};

export default HtmlToPdfPage;