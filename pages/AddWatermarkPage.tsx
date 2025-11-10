import React, { useState } from 'react';
import ToolPage from '../components/ToolPage';
import UploadBox from '../components/UploadBox';
import { usePdfProcessing } from '../hooks/usePdfProcessing';
import { addWatermark } from '../services/pdfProcessor';
import { Droplets, Download, Loader2 } from 'lucide-react';

const AddWatermarkPage: React.FC = () => {
    const [watermarkText, setWatermarkText] = useState<string>('CONFIDENTIAL');
    const {
        files,
        isLoading,
        error,
        resultUrl,
        handleFilesSelected,
        processFiles,
        triggerDownload,
    } = usePdfProcessing(addWatermark, 'watermarked.pdf');

    const handleProcess = () => {
        if (files.length > 0 && watermarkText) {
            processFiles(watermarkText);
        }
    };

    return (
        <ToolPage
            title="Add Watermark to PDF"
            description="Stamp a text watermark on every page of your PDF document."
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
                    <div className="mt-8">
                        <label htmlFor="watermark-text" className="block text-lg font-medium text-gray-700 mb-2">
                            Watermark Text:
                        </label>
                        <input
                            type="text"
                            id="watermark-text"
                            value={watermarkText}
                            onChange={(e) => setWatermarkText(e.target.value)}
                            className="w-full p-3 border border-gray-300 rounded-lg"
                            placeholder="e.g., DRAFT, CONFIDENTIAL"
                            disabled={isLoading || !!resultUrl}
                        />
                    </div>
                    <button
                        onClick={handleProcess}
                        disabled={isLoading || !watermarkText}
                        className="mt-8 w-full flex items-center justify-center bg-red-600 text-white font-bold py-4 px-6 rounded-lg text-xl hover:bg-red-700 transition-all disabled:bg-red-400"
                    >
                        {isLoading ? <Loader2 className="animate-spin mr-2" /> : <Droplets className="mr-2" />}
                        {isLoading ? 'Adding Watermark...' : 'Add Watermark'}
                    </button>
                </div>
            )}

            {error && <p className="mt-4 text-red-500">{error}</p>}

            {resultUrl && (
                <div className="mt-8 text-center">
                    <h3 className="text-2xl font-semibold text-green-600 mb-4">Watermark Added Successfully!</h3>
                    <p className="text-gray-600 mb-6">Your watermarked PDF is ready for download.</p>
                    <button
                        onClick={triggerDownload}
                        className="w-full max-w-md mx-auto flex items-center justify-center bg-green-600 text-white font-bold py-4 px-6 rounded-lg text-xl hover:bg-green-700 transition-all"
                    >
                        <Download className="mr-2" />
                        Download Watermarked PDF
                    </button>
                </div>
            )}
        </ToolPage>
    );
};

export default AddWatermarkPage;
