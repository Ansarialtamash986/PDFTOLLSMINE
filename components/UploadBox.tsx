import React, { useState, useCallback } from 'react';
import { File as FileIcon, X, Triangle, Box } from 'lucide-react';
import { useCloudPicker } from '../hooks/useCloudPicker';

interface UploadBoxProps {
  onFilesSelected: (files: File[]) => void;
  acceptedFileTypes: string;
  multiple: boolean;
  files: File[];
  buttonText: string;
}

const UploadBox: React.FC<UploadBoxProps> = ({ onFilesSelected, acceptedFileTypes, multiple, files, buttonText }) => {
  const [isDragging, setIsDragging] = useState(false);
  const { handleGoogleDrivePick, handleDropboxPick } = useCloudPicker(onFilesSelected);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      onFilesSelected(Array.from(e.target.files));
    }
  };

  const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };
  
  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const droppedFiles = Array.from(e.dataTransfer.files);
      const filteredFiles = droppedFiles.filter((file: File) => {
          const fileType = file.type;
          return acceptedFileTypes.split(',').some(acceptedType => {
              const trimmedType = acceptedType.trim();
              if (trimmedType.endsWith('/*')) {
                  return fileType.startsWith(trimmedType.slice(0, -1));
              }
              return fileType === trimmedType;
          });
      });
      onFilesSelected(filteredFiles);
    }
  }, [acceptedFileTypes, onFilesSelected]);
  
  const handleRemoveFile = (index: number) => {
    const newFiles = [...files];
    newFiles.splice(index, 1);
    onFilesSelected(newFiles);
  };

  return (
    <div
      onDragEnter={handleDragEnter}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`relative rounded-lg py-12 text-center transition-colors duration-200 ${
        isDragging ? 'bg-red-50' : ''
      }`}
    >
        <input
          type="file"
          id="file-upload"
          className="hidden"
          onChange={handleFileChange}
          accept={acceptedFileTypes}
          multiple={multiple}
        />

        <div className="flex items-center justify-center gap-2">
            <button 
                onClick={handleGoogleDrivePick}
                className="bg-white p-4 rounded-md shadow-md border border-gray-200 hover:bg-gray-100 transition-colors" 
                title="Select from Google Drive"
            >
                <Triangle className="text-red-600 fill-current" />
            </button>
            <label
                htmlFor="file-upload"
                className="bg-red-600 text-white font-bold py-4 px-10 text-xl rounded-lg cursor-pointer hover:bg-red-700 transition-transform transform hover:scale-105 shadow-lg"
            >
                {buttonText}
            </label>
             <button 
                onClick={handleDropboxPick}
                className="bg-white p-4 rounded-md shadow-md border border-gray-200 hover:bg-gray-100 transition-colors" 
                title="Select from Dropbox"
             >
                <Box className="text-red-600" />
            </button>
        </div>
        <p className="mt-6 text-gray-500">or drop files here</p>

      {files.length > 0 && (
        <div className="mt-8 max-w-lg mx-auto">
          <h3 className="text-lg font-semibold text-gray-700 text-left mb-4">Selected Files:</h3>
          <ul className="space-y-3">
            {files.map((file, index) => (
              <li
                key={index}
                className="flex items-center justify-between bg-gray-100 p-3 rounded-lg shadow-sm"
              >
                <div className="flex items-center gap-3 overflow-hidden">
                  <FileIcon className="w-5 h-5 text-red-500 flex-shrink-0" />
                  <span className="truncate text-sm text-gray-800">{file.name}</span>
                </div>
                <button
                  onClick={() => handleRemoveFile(index)}
                  className="p-1 rounded-full hover:bg-gray-200"
                  aria-label="Remove file"
                >
                  <X className="w-4 h-4 text-gray-600" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default UploadBox;