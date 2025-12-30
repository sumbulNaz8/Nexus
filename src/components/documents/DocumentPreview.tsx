import React from 'react';
import { FileText, FileImage, File, Download } from 'lucide-react';
import { Button } from '../ui/Button';

interface DocumentPreviewProps {
  file: File | null;
  fileName?: string;
  fileSize?: string;
  previewUrl?: string;
}

export const DocumentPreview: React.FC<DocumentPreviewProps> = ({ 
  file, 
  fileName, 
  fileSize, 
  previewUrl 
}) => {
  if (!file && !previewUrl) {
    return (
      <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
        <FileText className="mx-auto h-12 w-12 text-gray-400" />
        <p className="mt-2 text-sm text-gray-500">No document selected</p>
      </div>
    );
  }

  // Determine file type and icon
  const getFileIcon = () => {
    if (file) {
      if (file.type.includes('pdf')) return <FileText className="h-12 w-12 text-red-500" />;
      if (file.type.includes('word') || file.name?.endsWith('.doc') || file.name?.endsWith('.docx')) 
        return <File className="h-12 w-12 text-blue-500" />;
      if (file.type.includes('image')) return <FileImage className="h-12 w-12 text-green-500" />;
    }
    return <File className="h-12 w-12 text-gray-500" />;
  };

  // Get file name and size
  const displayName = fileName || (file?.name ? file.name : 'Unknown file');
  const displaySize = fileSize || (file?.size ? `${(file.size / 1024 / 1024).toFixed(2)} MB` : 'Unknown size');

  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden">
      <div className="p-4 bg-gray-50 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            {getFileIcon()}
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-900 truncate max-w-xs">{displayName}</p>
              <p className="text-xs text-gray-500">{displaySize}</p>
            </div>
          </div>
          <Button variant="ghost" size="sm">
            <Download className="h-4 w-4" />
          </Button>
        </div>
      </div>
      
      {/* Preview area */}
      <div className="p-4 min-h-[300px] flex items-center justify-center">
        {previewUrl ? (
          <div className="w-full h-full">
            {file?.type.includes('pdf') ? (
              <iframe 
                src={previewUrl} 
                className="w-full h-[300px] border border-gray-200 rounded"
                title="Document Preview"
              />
            ) : file?.type.includes('image') ? (
              <img 
                src={previewUrl} 
                alt="Document preview" 
                className="max-w-full max-h-[300px] object-contain rounded border"
              />
            ) : (
              <div className="text-center p-8">
                <File className="mx-auto h-12 w-12 text-gray-400" />
                <p className="mt-2 text-sm text-gray-500">Preview not available</p>
                <p className="text-xs text-gray-400 mt-1">Download to view</p>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center p-8">
            <File className="mx-auto h-12 w-12 text-gray-400" />
            <p className="mt-2 text-sm text-gray-500">Preview not available</p>
            <p className="text-xs text-gray-400 mt-1">Upload a document to see preview</p>
          </div>
        )}
      </div>
    </div>
  );
};