import React from 'react';
import ToolPage from '../components/ToolPage';
import { FileWarning } from 'lucide-react';

const PowerpointToPdfPage: React.FC = () => {
  return (
    <ToolPage
      title="POWERPOINT to PDF Converter"
      description="Convert your PowerPoint presentations to professional PDFs."
    >
      <div className="bg-amber-100 border-l-4 border-amber-500 text-amber-800 p-6 rounded-lg text-left" role="alert">
        <div className="flex items-center">
            <FileWarning className="w-8 h-8 mr-4" />
            <div>
                <p className="font-bold text-lg">Feature Not Available in Browser</p>
                <p className="mt-2">
                    Microsoft PowerPoint (.pptx) files have complex structures including animations, transitions, and special formatting. Accurately converting these presentations to PDF requires a dedicated rendering engine that can interpret this format.
                </p>
                <p className="mt-2">
                    This type of conversion is too complex for a web browser to handle alone and needs server-side processing. As this is a client-side application, this feature is not available.
                </p>
            </div>
        </div>
      </div>
    </ToolPage>
  );
};

export default PowerpointToPdfPage;