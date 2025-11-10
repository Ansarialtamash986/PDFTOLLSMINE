
import React from 'react';
import ToolPage from '../components/ToolPage';
import UploadBox from '../components/UploadBox';
import { usePdfProcessing } from '../hooks/usePdfProcessing';
import { mergePdfs } from '../services/pdfProcessor';
import { Merge, Download, Loader2 } from 'lucide-react';

const MergePage: React.FC = () => {
  const {
    files,
    isLoading,
    error,
    resultUrl,
    handleFilesSelected,
    processFiles,
    triggerDownload,
  } = usePdfProcessing(mergePdfs, 'merged.pdf');

  return (
    <ToolPage
      title="Merge PDF Files"
      description="Combine multiple PDFs in the order you want into one single PDF file."
    >
      <UploadBox
        files={files}
        onFilesSelected={handleFilesSelected}
        acceptedFileTypes="application/pdf"
        multiple={true}
        buttonText="Select PDF files"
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
            <Merge className="mr-2" />
          )}
          {isLoading ? 'Merging...' : 'Merge PDFs'}
        </button>
      )}

      {error && <p className="mt-4 text-red-500">{error}</p>}

      {resultUrl && (
        <div className="mt-8 text-center">
            <h3 className="text-2xl font-semibold text-green-600 mb-4">Merging Successful!</h3>
            <p className="text-gray-600 mb-6">Your merged PDF is ready for download.</p>
            <button
                onClick={triggerDownload}
                className="w-full max-w-md mx-auto flex items-center justify-center bg-green-600 text-white font-bold py-4 px-6 rounded-lg text-xl hover:bg-green-700 transition-all"
            >
                <Download className="mr-2" />
                Download Merged PDF
            </button>
        </div>
      )}
    </ToolPage>
  );
};

export default MergePage;
