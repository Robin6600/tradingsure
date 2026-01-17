
import React, { useState, useCallback, useRef } from 'react';
import { UploadCloudIcon, ImageIcon } from './Icons';

interface ImageUploaderProps {
  onImageChange: (file: File | null) => void;
  previewUrl: string | null;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageChange, previewUrl }) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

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
      onImageChange(e.dataTransfer.files[0]);
    }
  }, [onImageChange]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onImageChange(e.target.files[0]);
    }
  };
  
  const handleClick = () => {
    fileInputRef.current?.click();
  };


  return (
    <div className="w-full">
      <div
        className={`relative border-2 border-dashed rounded-xl p-6 transition-all duration-300 ${isDragging ? 'border-indigo-500 bg-gray-700/50' : 'border-gray-600 hover:border-indigo-500'} bg-gray-800 cursor-pointer`}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onClick={handleClick}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/png, image/jpeg, image/webp"
          className="hidden"
          onChange={handleFileChange}
        />
        {previewUrl ? (
          <div className="flex flex-col items-center">
            <img src={previewUrl} alt="Chart Preview" className="max-h-64 md:max-h-80 w-auto rounded-lg object-contain shadow-2xl"/>
            <p className="mt-4 text-center text-sm text-gray-400">
                Click or drag another image here to replace.
            </p>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center text-center text-gray-400 py-10">
            <UploadCloudIcon className="w-16 h-16 mb-4 text-gray-500"/>
            <p className="text-lg font-semibold text-gray-300">
              Drag & drop your chart image here
            </p>
            <p className="text-sm">or click to browse files</p>
            <p className="mt-4 text-xs text-gray-500">PNG, JPG, WEBP supported</p>
          </div>
        )}
      </div>
    </div>
  );
};
