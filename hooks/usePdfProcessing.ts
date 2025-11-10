import { useState, useEffect } from 'react';

type ProcessorFunction = (...args: any[]) => Promise<Blob>;

export const usePdfProcessing = (processor: ProcessorFunction, outputFilename: string) => {
  const [files, setFiles] = useState<File[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [resultUrl, setResultUrl] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (resultUrl) {
        URL.revokeObjectURL(resultUrl);
      }
    };
  }, [resultUrl]);

  const handleFilesSelected = (selectedFiles: File[]) => {
    setFiles(selectedFiles);
    setError(null);
    if (resultUrl) {
      URL.revokeObjectURL(resultUrl);
      setResultUrl(null);
    }
  };

  const processFiles = async (args?: any) => {
    if (files.length === 0) {
      setError('Please select at least one file.');
      return;
    }
    setIsLoading(true);
    setError(null);
    if (resultUrl) {
        URL.revokeObjectURL(resultUrl);
        setResultUrl(null);
    }

    try {
      // Pass files array as first argument, then spread any additional args
      const processorArgs = files.length > 1 ? [files] : [files[0]];
      if(args) {
        processorArgs.push(args);
      }
      
      const resultBlob = await processor(...processorArgs);
      const url = URL.createObjectURL(resultBlob);
      setResultUrl(url);
    } catch (e: any) {
      console.error('Processing failed:', e);
      setError(`An error occurred: ${e.message || 'Unknown error'}`);
    } finally {
      setIsLoading(false);
    }
  };
  
  const triggerDownload = () => {
    if (!resultUrl) return;
    const a = document.createElement('a');
    a.href = resultUrl;
    a.download = outputFilename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return {
    files,
    isLoading,
    error,
    resultUrl,
    handleFilesSelected,
    processFiles,
    triggerDownload,
    setFiles,
  };
};