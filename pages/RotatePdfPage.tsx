import React, { useState } from 'react';
import ToolPage from '../components/ToolPage';
import UploadBox from '../components/UploadBox';
import { usePdfProcessing } from '../hooks/usePdfProcessing';
import { rotatePdf } from '../services/pdfProcessor';
import { RotateCw, Download, Loader2 } from 'lucide-react';

const RotatePdfPage: React.FC = () => {
    const [angle, setAngle] = useState<number>(90);
    const {
        files,
        isLoading,
        error,
        resultUrl,
        handleFilesSelected,
        processFiles,
        triggerDownload,
    } = usePdfProcessing(rotatePdf, 'rotated.pdf');

    const handleProcess = () => {
        if (files.length > 0) {
            processFiles(angle);
        }
    };

    return (
        <ToolPage
            title="Rotate PDF"
            description="Rotate all pages in your PDF file by 90, 180, or 270 degrees."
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
                        <label htmlFor="angle-select" className="block text-lg font-medium text-gray-700 mb-2">
                            Select rotation angle:
                        </label>
                        <select
                            id="angle-select"
                            value={angle}
                            onChange={(e) => setAngle(Number(e.target.value))}
                            className="w-full p-3 border border-gray-300 rounded-lg"
                            disabled={isLoading || !!resultUrl}
                        >
                            <option value={90}>90 degrees clockwise</option>
                            <option value={180}>180 degrees</option>
                            <option value={270}>270 degrees clockwise (90 counter-clockwise)</option>
                        </select>
                    </div>
                    <button
                        onClick={handleProcess}
                        disabled={isLoading}
                        className="mt-8 w-full flex items-center justify-center bg-red-600 text-white font-bold py-4 px-6 rounded-lg text-xl hover:bg-red-700 transition-all disabled:bg-red-400"
                    >
                        {isLoading ? <Loader2 className="animate-spin mr-2" /> : <RotateCw className="mr-2" />}
                        {isLoading ? 'Rotating...' : 'Rotate PDF'}
                    </button>
                </div>
            )}

            {error && <p className="mt-4 text-red-500">{error}</p>}

            {resultUrl && (
                <div className="mt-8 text-center">
                    <h3 className="text-2xl font-semibold text-green-600 mb-4">Rotation Successful!</h3>
                    <p className="text-gray-600 mb-6">Your rotated PDF is ready for download.</p>
                    <button
                        onClick={triggerDownload}
                        className="w-full max-w-md mx-auto flex items-center justify-center bg-green-600 text-white font-bold py-4 px-6 rounded-lg text-xl hover:bg-green-700 transition-all"
                    >
                        <Download className="mr-2" />
                        Download Rotated PDF
                    </button>
                </div>
            )}
        </ToolPage>
    );
};

export default RotatePdfPage;
