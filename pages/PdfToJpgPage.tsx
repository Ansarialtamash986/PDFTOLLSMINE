import React from 'react';
import ToolPage from '../components/ToolPage';
import UploadBox from '../components/UploadBox';
import { usePdfProcessing } from '../hooks/usePdfProcessing';
import { convertPdfToJpg } from '../services/pdfProcessor';
import { Image, Download, Loader2 } from 'lucide-react';

const PdfToJpgPage: React.FC = () => {
  const {
    files,
    isLoading,
    error,
    resultUrl,
    handleFilesSelected,
    processFiles,
    triggerDownload,
  } = usePdfProcessing(convertPdfToJpg, 'pdf_to_jpg.zip');

  return (
    <ToolPage
      title="Convert PDF to JPG"
      description="Extract every page from your PDF into high-quality JPG images, bundled in a ZIP file."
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
            <Image className="mr-2" />
          )}
          {isLoading ? 'Converting...' : 'Convert PDF to JPG'}
        </button>
      )}

      {error && <p className="mt-4 text-red-500">{error}</p>}

      {resultUrl && (
        <div className="mt-8 text-center">
            <h3 className="text-2xl font-semibold text-green-600 mb-4">Conversion Successful!</h3>
            <p className="text-gray-600 mb-6">Your JPG images (in a ZIP file) are ready for download.</p>
            <button
                onClick={triggerDownload}
                className="w-full max-w-md mx-auto flex items-center justify-center bg-green-600 text-white font-bold py-4 px-6 rounded-lg text-xl hover:bg-green-700 transition-all"
            >
                <Download className="mr-2" />
                Download Images (ZIP)
            </button>
        </div>
      )}
    </ToolPage>
  );
};

export default PdfToJpgPage;
