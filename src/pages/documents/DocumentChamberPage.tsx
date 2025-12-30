import React, { useState, useRef } from 'react';
import { FileText, Upload, Download, Trash2, Share2, CheckCircle, Clock, FileSignature } from 'lucide-react';
import { Card, CardHeader, CardBody } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { DocumentUpload } from '../../components/documents/DocumentUpload';
import { DocumentPreview } from '../../components/documents/DocumentPreview';
import { SignaturePad } from '../../components/documents/SignaturePad';
import { DocumentStatusBadge } from '../../components/documents/DocumentStatusBadge';

interface Document {
  id: string;
  name: string;
  type: string;
  size: string;
  lastModified: string;
  shared: boolean;
  status: 'draft' | 'in-review' | 'signed';
  previewUrl?: string;
}

const initialDocuments: Document[] = [
  {
    id: '1',
    name: 'Investment Agreement.pdf',
    type: 'PDF',
    size: '2.4 MB',
    lastModified: '2024-02-15',
    shared: true,
    status: 'in-review'
  },
  {
    id: '2',
    name: 'Term Sheet.docx',
    type: 'Document',
    size: '1.8 MB',
    lastModified: '2024-02-10',
    shared: false,
    status: 'draft'
  },
  {
    id: '3',
    name: 'NDA Agreement.pdf',
    type: 'PDF',
    size: '3.2 MB',
    lastModified: '2024-02-05',
    shared: true,
    status: 'signed'
  }
];

export const DocumentChamberPage: React.FC = () => {
  const [documents, setDocuments] = useState<Document[]>(initialDocuments);
  const [selectedDocument, setSelectedDocument] = useState<Document | null>(null);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [signature, setSignature] = useState<string>('');
  const [isSigning, setIsSigning] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (file: File) => {
    setUploadedFile(file);

    // Create a preview URL for the uploaded file
    const previewUrl = URL.createObjectURL(file);

    // Create a new document object
    const newDocument: Document = {
      id: Date.now().toString(),
      name: file.name,
      type: file.type.includes('pdf') ? 'PDF' : 'Document',
      size: `${(file.size / 1024 / 1024).toFixed(2)} MB`,
      lastModified: new Date().toISOString().split('T')[0],
      shared: false,
      status: 'draft',
      previewUrl
    };

    // Add to documents list
    setDocuments(prev => [newDocument, ...prev]);
    setSelectedDocument(newDocument);
  };

  const handleSignatureChange = (signatureData: string) => {
    setSignature(signatureData);
  };

  const handleSignDocument = () => {
    if (!selectedDocument) return;

    // Update document status to signed
    const updatedDocuments = documents.map(doc =>
      doc.id === selectedDocument.id ? { ...doc, status: 'signed' } : doc
    );

    setDocuments(updatedDocuments);
    setSelectedDocument({ ...selectedDocument, status: 'signed' });
    setIsSigning(false);
  };

  const handleStatusChange = (docId: string, newStatus: 'draft' | 'in-review' | 'signed') => {
    const updatedDocuments = documents.map(doc =>
      doc.id === docId ? { ...doc, status: newStatus } : doc
    );

    setDocuments(updatedDocuments);

    // Update selected document if it's the one being changed
    if (selectedDocument && selectedDocument.id === docId) {
      setSelectedDocument({ ...selectedDocument, status: newStatus });
    }
  };

  const handleDownload = (doc: Document) => {
    // In a real app, this would download the actual file
    alert(`Downloading ${doc.name}`);
  };

  const handleDelete = (docId: string) => {
    const updatedDocuments = documents.filter(doc => doc.id !== docId);
    setDocuments(updatedDocuments);

    if (selectedDocument && selectedDocument.id === docId) {
      setSelectedDocument(null);
      setUploadedFile(null);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-[#2F8F6B]">Document Processing Chamber</h1>
          <p className="text-[#2E2E2E]">Manage and process important documents for deals and contracts</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left panel - Document list and upload */}
        <div className="lg:col-span-1 space-y-6">
          {/* Upload section */}
          <Card>
            <CardHeader>
              <h2 className="text-lg font-medium text-[#2F8F6B]">Upload Document</h2>
            </CardHeader>
            <CardBody>
              <DocumentUpload
                onFileUpload={handleFileUpload}
                allowedTypes={['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']}
                maxFileSize={10}
              />
            </CardBody>
          </Card>

          {/* Document list */}
          <Card>
            <CardHeader className="flex justify-between items-center">
              <h2 className="text-lg font-medium text-[#2F8F6B]">Documents</h2>
              <span className="text-sm text-[#5A5A5A]">{documents.length} files</span>
            </CardHeader>
            <CardBody>
              <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2">
                {documents.map(doc => (
                  <div
                    key={doc.id}
                    className={`flex items-center p-3 rounded-lg transition-colors duration-200 cursor-pointer ${
                      selectedDocument?.id === doc.id
                        ? 'bg-amber-100 border border-amber-200'
                        : 'hover:bg-amber-50/50'
                    }`}
                    onClick={() => {
                      setSelectedDocument(doc);
                      setUploadedFile(null); // Clear uploaded file when selecting existing doc
                    }}
                  >
                    <div className="p-2 bg-amber-100 rounded-lg mr-3">
                      <FileText size={20} className="text-[#2F8F6B]" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-medium text-[#2E2E2E] truncate">
                          {doc.name}
                        </h3>
                        <DocumentStatusBadge status={doc.status} />
                      </div>

                      <div className="flex items-center gap-2 mt-1 text-xs text-[#5A5A5A]">
                        <span>{doc.type}</span>
                        <span>•</span>
                        <span>{doc.size}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 ml-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="p-1.5"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDownload(doc);
                        }}
                        aria-label="Download"
                      >
                        <Download size={16} />
                      </Button>

                      <Button
                        variant="ghost"
                        size="sm"
                        className="p-1.5"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDelete(doc.id);
                        }}
                        aria-label="Delete"
                      >
                        <Trash2 size={16} />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>
        </div>

        {/* Right panel - Preview and actions */}
        <div className="lg:col-span-2 space-y-6">
          {/* Document preview */}
          <Card>
            <CardHeader className="flex justify-between items-center">
              <h2 className="text-lg font-medium text-[#2F8F6B]">
                {selectedDocument ? selectedDocument.name : 'Document Preview'}
              </h2>
              {selectedDocument && (
                <div className="flex items-center gap-2">
                  <DocumentStatusBadge status={selectedDocument.status} />
                  <select
                    value={selectedDocument.status}
                    onChange={(e) => handleStatusChange(selectedDocument.id, e.target.value as any)}
                    className="text-xs bg-white border border-gray-300 rounded px-2 py-1 text-[#2E2E2E]"
                  >
                    <option value="draft">Draft</option>
                    <option value="in-review">In Review</option>
                    <option value="signed">Signed</option>
                  </select>
                </div>
              )}
            </CardHeader>
            <CardBody>
              <DocumentPreview
                file={uploadedFile}
                fileName={selectedDocument?.name}
                fileSize={selectedDocument?.size}
                previewUrl={selectedDocument?.previewUrl}
              />
            </CardBody>
          </Card>

          {/* Signature section */}
          <Card>
            <CardHeader>
              <h2 className="text-lg font-medium text-[#2F8F6B] flex items-center">
                <FileSignature className="mr-2" size={20} />
                E-Signature
              </h2>
              <p className="text-sm text-[#5A5A5A]">Draw your signature below</p>
            </CardHeader>
            <CardBody>
              <div className="space-y-4">
                <SignaturePad
                  onSignatureChange={handleSignatureChange}
                  width={600}
                  height={200}
                />

                <div className="flex justify-end gap-2">
                  <Button
                    variant="secondary"
                    onClick={() => setIsSigning(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="primary"
                    onClick={handleSignDocument}
                    disabled={!signature || !selectedDocument}
                  >
                    Apply Signature
                  </Button>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
};