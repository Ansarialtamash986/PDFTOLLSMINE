import React from 'react';
import ToolPage from '../components/ToolPage';
import { FileWarning } from 'lucide-react';

const EditPdfPage: React.FC = () => {
  return (
    <ToolPage
      title="PDF Editor"
      description="Add text, shapes, highlights and annotations to your PDF document."
    >
        <div className="bg-amber-100 border-l-4 border-amber-500 text-amber-800 p-6 rounded-lg text-left" role="alert">
            <div className="flex items-center">
                <FileWarning className="w-8 h-8 mr-4" />
                <div>
                    <p className="font-bold text-lg">Feature Not Available in Browser</p>
                    <p className="mt-2">
                        A full-featured PDF editor that can modify existing text and images is incredibly complex and requires a powerful rendering engine, similar to a word processor.
                    </p>
                    <p className="mt-2">
                        While adding new content (like watermarks or page numbers) is possible in the browser, true editing of existing content is beyond the scope of a client-side-only application. This feature is unavailable to ensure stability and performance.
                    </p>
                </div>
            </div>
        </div>
    </ToolPage>
  );
};

export default EditPdfPage;