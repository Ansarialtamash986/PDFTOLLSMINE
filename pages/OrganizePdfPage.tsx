import React, { useState, useEffect, useCallback } from 'react';
import ToolPage from '../components/ToolPage';
import UploadBox from '../components/UploadBox';
import { usePdfProcessing } from '../hooks/usePdfProcessing';
import { organizePdf } from '../services/pdfProcessor';
import { Layers, Download, Loader2, RotateCw, Trash2 } from 'lucide-react';

interface PageInfo {
  originalIndex: number;
  rotation: number;
  deleted: boolean;
  thumbnailUrl: string;
}

const OrganizePdfPage: React.FC = () => {
  const {
    files,
    isLoading,
    error,
    resultUrl,
    handleFilesSelected,
    processFiles,
    triggerDownload,
    setFiles,
  } = usePdfProcessing(organizePdf, 'organized.pdf');

  const [pages, setPages] = useState<PageInfo[]>([]);
  const [isPdfLoading, setIsPdfLoading] = useState(false);
  const [draggedItemIndex, setDraggedItemIndex] = useState<number | null>(null);

  const generateThumbnails = useCallback(async (file: File) => {
    setIsPdfLoading(true);
    setPages([]);

    try {
      const { pdfjsLib } = window;
      const fileReader = new FileReader();
      fileReader.onload = async (e) => {
        const typedarray = new Uint8Array(e.target?.result as ArrayBuffer);
        const pdf = await pdfjsLib.getDocument(typedarray).promise;
        const pagePromises: Promise<PageInfo>[] = [];

        for (let i = 1; i <= pdf.numPages; i++) {
          const promise = (async () => {
            const page = await pdf.getPage(i);
            const viewport = page.getViewport({ scale: 0.5 });
            const canvas = document.createElement('canvas');
            const context = canvas.getContext('2d');
            canvas.height = viewport.height;
            canvas.width = viewport.width;
            await page.render({ canvasContext: context!, viewport }).promise;
            return {
              originalIndex: i - 1,
              rotation: 0,
              deleted: false,
              thumbnailUrl: canvas.toDataURL(),
            };
          })();
          pagePromises.push(promise);
        }
        const generatedPages = await Promise.all(pagePromises);
        setPages(generatedPages);
      };
      fileReader.readAsArrayBuffer(file);
    } catch (e: any) {
      console.error(e);
    } finally {
      setIsPdfLoading(false);
    }
  }, []);
  
  useEffect(() => {
    if (files.length === 1 && !resultUrl) {
      generateThumbnails(files[0]);
    } else {
      setPages([]);
    }
  }, [files, resultUrl, generateThumbnails]);

  const handleDeletePage = (index: number) => {
    setPages(prev => prev.map((page, i) => i === index ? { ...page, deleted: !page.deleted } : page));
  };

  const handleRotatePage = (index: number) => {
    setPages(prev => prev.map((page, i) => i === index ? { ...page, rotation: (page.rotation + 90) % 360 } : page));
  };

  const handleProcess = () => {
    const modifications = pages.map(({ originalIndex, rotation, deleted }) => ({ originalIndex, rotation, deleted }));
    processFiles(modifications);
  };
  
  const handleDragStart = (e: React.DragEvent<HTMLDivElement>, index: number) => {
    setDraggedItemIndex(index);
    e.dataTransfer.effectAllowed = 'move';
  };
  
  const handleDragOver = (e: React.DragEvent<HTMLDivElement>, index: number) => {
    e.preventDefault();
    if (draggedItemIndex === null || draggedItemIndex === index) return;
    
    const newPages = [...pages];
    const draggedItem = newPages.splice(draggedItemIndex, 1)[0];
    newPages.splice(index, 0, draggedItem);
    
    setDraggedItemIndex(index);
    setPages(newPages);
  };
  
  const handleDragEnd = () => {
    setDraggedItemIndex(null);
  };
  

  return (
    <ToolPage 
        title="Organize PDF" 
        description="Sort, add and delete PDF pages. Drag and drop the page thumbnails and sort them in our PDF organizer."
    >
      {!resultUrl && !isPdfLoading && pages.length === 0 && (
        <UploadBox 
            files={files} 
            onFilesSelected={handleFilesSelected} 
            acceptedFileTypes="application/pdf" 
            multiple={false} 
            buttonText="Select PDF file"
        />
      )}

      {isPdfLoading && <div className="mt-8 flex justify-center items-center"><Loader2 className="animate-spin mr-2" /> Loading PDF Preview...</div>}

      {!isPdfLoading && pages.length > 0 && !resultUrl && (
        <>
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {pages.map((page, index) => (
            <div
              key={`${page.originalIndex}-${index}`}
              draggable
              onDragStart={(e) => handleDragStart(e, index)}
              onDragOver={(e) => handleDragOver(e, index)}
              onDragEnd={handleDragEnd}
              className={`relative group border-2 rounded-lg p-1 cursor-move transition-all ${page.deleted ? 'opacity-30' : ''} ${draggedItemIndex === index ? 'border-red-500 scale-105' : 'border-gray-200'}`}
            >
              <img src={page.thumbnailUrl} alt={`Page ${page.originalIndex + 1}`} className="w-full h-auto rounded-md" style={{ transform: `rotate(${page.rotation}deg)`}}/>
              <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => handleRotatePage(index)} className="p-2 text-white hover:text-red-400" title="Rotate"><RotateCw size={20}/></button>
                <button onClick={() => handleDeletePage(index)} className="p-2 text-white hover:text-red-400" title="Delete"><Trash2 size={20}/></button>
              </div>
               <span className="absolute bottom-1 right-1 bg-red-600 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">{index + 1}</span>
               {page.deleted && <div className="absolute inset-0 flex items-center justify-center"><Trash2 className="text-red-500 w-12 h-12"/></div>}
            </div>
          ))}
        </div>
        <button
          onClick={handleProcess}
          disabled={isLoading}
          className="mt-8 w-full max-w-md mx-auto flex items-center justify-center bg-red-600 text-white font-bold py-4 px-6 rounded-lg text-xl hover:bg-red-700 transition-all disabled:bg-red-400"
        >
          {isLoading ? <Loader2 className="animate-spin mr-2" /> : <Layers className="mr-2" />}
          {isLoading ? 'Organizing...' : `Apply Changes (${pages.filter(p => !p.deleted).length} pages)`}
        </button>
        </>
      )}

      {error && <p className="mt-4 text-red-500">{error}</p>}
      
      {resultUrl && (
        <div className="mt-8 text-center">
            <h3 className="text-2xl font-semibold text-green-600 mb-4">Organization Successful!</h3>
            <p className="text-gray-600 mb-6">Your reorganized PDF is ready to download.</p>
            <button onClick={triggerDownload} className="w-full max-w-md mx-auto flex items-center justify-center bg-green-600 text-white font-bold py-4 px-6 rounded-lg text-xl hover:bg-green-700 transition-all">
                <Download className="mr-2" />
                Download Organized PDF
            </button>
            <button onClick={() => { setFiles([]); handleFilesSelected([])}} className="mt-4 text-gray-600 hover:text-red-600">Start Over</button>
        </div>
      )}
    </ToolPage>
  );
};

export default OrganizePdfPage;
