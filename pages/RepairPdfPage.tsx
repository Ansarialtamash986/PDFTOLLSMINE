import React from 'react';
import ToolPage from '../components/ToolPage';
import UploadBox from '../components/UploadBox';
import { usePdfProcessing } from '../hooks/usePdfProcessing';
import { repairPdf } from '../services/pdfProcessor';
import { Wrench, Download, Loader2 } from 'lucide-react';

const RepairPdfPage: React.FC = () => {
  const {
    files,
    isLoading,
    error,
    resultUrl,
    handleFilesSelected,
    processFiles,
    triggerDownload,
  } = usePdfProcessing(repairPdf, 'repaired.pdf');

  return (
    <ToolPage
      title="Repair PDF"
      description="Attempt to fix and recover a corrupted or damaged PDF file. This tool can fix some issues like broken cross-reference tables."
    >
      <UploadBox
        files={files}
        onFilesSelected={handleFilesSelected}
        acceptedFileTypes="application/pdf"
        multiple={false}
        buttonText="Select PDF file"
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
            <Wrench className="mr-2" />
          )}
          {isLoading ? 'Repairing...' : 'Repair PDF'}
        </button>
      )}

      {error && <p className="mt-4 text-red-500">{error}</p>}

      {resultUrl && (
        <div className="mt-8 text-center">
            <h3 className="text-2xl font-semibold text-green-600 mb-4">Repair Attempt Finished!</h3>
            <p className="text-gray-600 mb-6">Your repaired PDF is ready for download. Please check the file to see if the issue is resolved.</p>
            <button
                onClick={triggerDownload}
                className="w-full max-w-md mx-auto flex items-center justify-center bg-green-600 text-white font-bold py-4 px-6 rounded-lg text-xl hover:bg-green-700 transition-all"
            >
                <Download className="mr-2" />
                Download Repaired PDF
            </button>
        </div>
      )}
    </ToolPage>
  );
};

export default RepairPdfPage;
