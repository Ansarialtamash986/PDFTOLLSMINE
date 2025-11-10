import React, { useState, useEffect, useRef, useCallback } from 'react';
import ToolPage from '../components/ToolPage';
import { convertImagesToPdf } from '../services/pdfProcessor';
// FIX: Replaced non-existent `Capture` icon from `lucide-react` with `Aperture`.
import { Camera, Video, VideoOff, Download, Loader2, Aperture, X } from 'lucide-react';

const ScanToPdfPage: React.FC = () => {
    const [capturedImages, setCapturedImages] = useState<string[]>([]);
    const [isCameraOn, setIsCameraOn] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [resultUrl, setResultUrl] = useState<string | null>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const streamRef = useRef<MediaStream | null>(null);
    
    const stopCamera = useCallback(() => {
        if (streamRef.current) {
            streamRef.current.getTracks().forEach(track => track.stop());
            streamRef.current = null;
            setIsCameraOn(false);
        }
    }, []);

    const startCamera = async () => {
        stopCamera();
        setError(null);
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
            streamRef.current = stream;
            if (videoRef.current) {
                videoRef.current.srcObject = stream;
            }
            setIsCameraOn(true);
        } catch (err: any) {
            console.error("Error accessing camera:", err);
            if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
                 setError('Camera permission was denied. Please allow camera access in your browser settings.');
            } else {
                 setError('Could not access the camera. Please ensure it is not in use by another application.');
            }
        }
    };
    
    useEffect(() => {
        return () => stopCamera();
    }, [stopCamera]);

    const handleCapture = () => {
        if (!videoRef.current) return;
        const canvas = document.createElement('canvas');
        canvas.width = videoRef.current.videoWidth;
        canvas.height = videoRef.current.videoHeight;
        const context = canvas.getContext('2d');
        if (context) {
            context.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
            const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
            setCapturedImages(prev => [...prev, dataUrl]);
        }
    };

    const handleRemoveImage = (index: number) => {
        setCapturedImages(prev => prev.filter((_, i) => i !== index));
    };

    const handleCreatePdf = async () => {
        if (capturedImages.length === 0) {
            setError('Please capture at least one image.');
            return;
        }
        setIsLoading(true);
        setError(null);
        if(resultUrl) URL.revokeObjectURL(resultUrl);

        try {
            const imageFiles = await Promise.all(capturedImages.map(async (dataUrl, i) => {
                const res = await fetch(dataUrl);
                const blob = await res.blob();
                return new File([blob], `scan_${i + 1}.jpg`, { type: 'image/jpeg' });
            }));
            const pdfBlob = await convertImagesToPdf(imageFiles);
            setResultUrl(URL.createObjectURL(pdfBlob));
            stopCamera();
        } catch(e: any) {
            setError(`Failed to create PDF: ${e.message}`);
        } finally {
            setIsLoading(false);
        }
    };
    
    const triggerDownload = () => {
        if (!resultUrl) return;
        const a = document.createElement('a');
        a.href = resultUrl;
        a.download = 'scanned_document.pdf';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    };

    return (
        <ToolPage title="Scan to PDF" description="Use your device's camera to scan documents and save them as a PDF.">
            {!resultUrl && (
            <div className="space-y-6">
                <div className="bg-gray-900 rounded-lg overflow-hidden aspect-video flex items-center justify-center">
                    <video ref={videoRef} autoPlay playsInline muted className={`w-full h-full object-cover ${!isCameraOn && 'hidden'}`}></video>
                    {!isCameraOn && (
                        <div className="text-center text-gray-400">
                           <Camera size={64} className="mx-auto" />
                           <p className="mt-2">Camera is off</p>
                        </div>
                    )}
                </div>
                 <div className="flex flex-col sm:flex-row gap-4">
                    <button onClick={isCameraOn ? stopCamera : startCamera} className="flex-1 flex items-center justify-center gap-2 bg-gray-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-gray-700 transition-all">
                        {isCameraOn ? <><VideoOff/> Stop Camera</> : <><Video/> Start Camera</>}
                    </button>
                    <button onClick={handleCapture} disabled={!isCameraOn} className="flex-1 flex items-center justify-center gap-2 bg-red-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-red-700 transition-all disabled:bg-red-400">
                        {/* FIX: Replaced non-existent `Capture` icon from `lucide-react` with `Aperture`. */}
                        <Aperture/> Capture Image
                    </button>
                </div>

                {capturedImages.length > 0 && (
                    <div>
                        <h3 className="text-lg font-semibold text-gray-700 text-left mb-4">Captured Images ({capturedImages.length}):</h3>
                        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4">
                            {capturedImages.map((imgSrc, index) => (
                                <div key={index} className="relative group">
                                    <img src={imgSrc} alt={`Capture ${index + 1}`} className="w-full h-auto rounded-md border-2 border-gray-200" />
                                    <button onClick={() => handleRemoveImage(index)} className="absolute top-1 right-1 p-1 bg-black bg-opacity-50 rounded-full text-white hover:bg-opacity-75 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <X size={16}/>
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
                
                 {capturedImages.length > 0 && (
                    <button onClick={handleCreatePdf} disabled={isLoading} className="w-full flex items-center justify-center bg-green-600 text-white font-bold py-4 px-6 rounded-lg text-xl hover:bg-green-700 transition-all disabled:bg-green-400">
                        {isLoading ? <Loader2 className="animate-spin mr-2" /> : <Camera className="mr-2" />}
                        {isLoading ? 'Creating PDF...' : `Create PDF from ${capturedImages.length} Images`}
                    </button>
                 )}
            </div>
            )}
            
            {error && <p className="mt-4 text-red-500 text-center">{error}</p>}

            {resultUrl && (
                <div className="mt-8 text-center">
                    <h3 className="text-2xl font-semibold text-green-600 mb-4">PDF Created Successfully!</h3>
                    <p className="text-gray-600 mb-6">Your scanned document is ready to download.</p>
                    <button onClick={triggerDownload} className="w-full flex items-center justify-center bg-green-600 text-white font-bold py-4 px-6 rounded-lg text-xl hover:bg-green-700 transition-all">
                        <Download className="mr-2" />
                        Download PDF
                    </button>
                    <button onClick={() => { setResultUrl(null); setCapturedImages([]); }} className="mt-4 text-gray-600 hover:text-red-600">Scan More Documents</button>
                </div>
            )}

        </ToolPage>
    );
};

export default ScanToPdfPage;