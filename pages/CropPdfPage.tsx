import React, { useState } from 'react';
import ToolPage from '../components/ToolPage';
import UploadBox from '../components/UploadBox';
import { usePdfProcessing } from '../hooks/usePdfProcessing';
import { cropPdf } from '../services/pdfProcessor';
import { Crop, Download, Loader2 } from 'lucide-react';

const CropPdfPage: React.FC = () => {
    const [margins, setMargins] = useState({ top: 0, left: 0, bottom: 0, right: 0 });
    const {
        files,
        isLoading,
        error,
        resultUrl,
        handleFilesSelected,
        processFiles,
        triggerDownload,
    } = usePdfProcessing(cropPdf, 'cropped.pdf');

    const handleProcess = () => {
        if (files.length > 0) {
            processFiles(margins);
        }
    };
    
    const handleMarginChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setMargins(prev => ({...prev, [name]: Number(value) }));
    }

    return (
        <ToolPage
            title="Crop PDF"
            description="Trim the margins of your PDF pages. Enter crop values in points (1 inch = 72 points)."
        >
            <UploadBox
                files={files}
                onFilesSelected={handleFilesSelected}
                acceptedFileTypes="application/pdf"
                multiple={false}
                buttonText="Select PDF file"
            />

            {files.length > 0 && !resultUrl && (
                <div className="max-w-md mx-auto">
                    <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 text-left">
                        <div>
                            <label htmlFor="left" className="block text-sm font-medium text-gray-700">Left</label>
                            <input type="number" name="left" id="left" value={margins.left} onChange={handleMarginChange} className="mt-1 block w-full p-2 border border-gray-300 rounded-md" disabled={isLoading || !!resultUrl} />
                        </div>
                         <div>
                            <label htmlFor="right" className="block text-sm font-medium text-gray-700">Right</label>
                            <input type="number" name="right" id="right" value={margins.right} onChange={handleMarginChange} className="mt-1 block w-full p-2 border border-gray-300 rounded-md" disabled={isLoading || !!resultUrl} />
                        </div>
                         <div>
                            <label htmlFor="top" className="block text-sm font-medium text-gray-700">Top</label>
                            <input type="number" name="top" id="top" value={margins.top} onChange={handleMarginChange} className="mt-1 block w-full p-2 border border-gray-300 rounded-md" disabled={isLoading || !!resultUrl} />
                        </div>
                         <div>
                            <label htmlFor="bottom" className="block text-sm font-medium text-gray-700">Bottom</label>
                            <input type="number" name="bottom" id="bottom" value={margins.bottom} onChange={handleMarginChange} className="mt-1 block w-full p-2 border border-gray-300 rounded-md" disabled={isLoading || !!resultUrl} />
                        </div>
                    </div>
                    <button
                        onClick={handleProcess}
                        disabled={isLoading}
                        className="mt-8 w-full flex items-center justify-center bg-red-600 text-white font-bold py-4 px-6 rounded-lg text-xl hover:bg-red-700 transition-all disabled:bg-red-400"
                    >
                        {isLoading ? <Loader2 className="animate-spin mr-2" /> : <Crop className="mr-2" />}
                        {isLoading ? 'Cropping...' : 'Crop PDF'}
                    </button>
                </div>
            )}

            {error && <p className="mt-4 text-red-500">{error}</p>}

            {resultUrl && (
                <div className="mt-8 text-center">
                    <h3 className="text-2xl font-semibold text-green-600 mb-4">Cropping Successful!</h3>
                    <p className="text-gray-600 mb-6">Your cropped PDF is ready for download.</p>
                    <button
                        onClick={triggerDownload}
                        className="w-full max-w-md mx-auto flex items-center justify-center bg-green-600 text-white font-bold py-4 px-6 rounded-lg text-xl hover:bg-green-700 transition-all"
                    >
                        <Download className="mr-2" />
                        Download Cropped PDF
                    </button>
                </div>
            )}
        </ToolPage>
    );
};

export default CropPdfPage;
