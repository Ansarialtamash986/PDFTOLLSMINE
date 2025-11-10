

import React from 'react';
import ToolPage from '../components/ToolPage';
import UploadBox from '../components/UploadBox';
import { usePdfProcessing } from '../hooks/usePdfProcessing';
import { convertImagesToPdf } from '../services/pdfProcessor';
import { FileImage, Download, Loader2 } from 'lucide-react';

const ConvertPage: React.FC = () => {
  const {
    files,
    isLoading,
    error,
    resultUrl,
    handleFilesSelected,
    processFiles,
    triggerDownload,
  } = usePdfProcessing(convertImagesToPdf, 'converted.pdf');

  return (
    <ToolPage
      title="Convert Images to PDF"
      description="Create a PDF from JPG or PNG images. Upload multiple images to combine them into one PDF."
    >
      <UploadBox
        files={files}
        onFilesSelected={handleFilesSelected}
        acceptedFileTypes="image/jpeg,image/png"
        multiple={true}
        buttonText="Select Images"
      />
      
      {files.length > 0 && !resultUrl && (
        <button
          onClick={() => processFiles()}
          disabled={isLoading}
          className="mt-8 w-full max-w-md mx-auto flex items-center justify-center bg-red-600 text-white font-bold py-4 px-6 rounded-lg text-xl hover:bg-red-700 transition-all disabled:bg-red-400"
        >
          {isLoading ? (
            <Loader2 className="animate-spin mr-2" />
          ) : (
            <FileImage className="mr-2" />
          )}
          {isLoading ? 'Converting...' : 'Convert to PDF'}
        </button>
      )}

      {error && <p className="mt-4 text-red-500">{error}</p>}

      {resultUrl && (
        <div className="mt-8 text-center">
            <h3 className="text-2xl font-semibold text-green-600 mb-4">Conversion Successful!</h3>
            <p className="text-gray-600 mb-6">Your new PDF is ready for download.</p>
            <button
                onClick={triggerDownload}
                className="w-full max-w-md mx-auto flex items-center justify-center bg-green-600 text-white font-bold py-4 px-6 rounded-lg text-xl hover:bg-green-700 transition-all"
            >
                <Download className="mr-2" />
                Download PDF
            </button>
        </div>
      )}
    </ToolPage>
  );
};

export default ConvertPage;
