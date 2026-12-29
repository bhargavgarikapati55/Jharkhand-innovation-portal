import React, { useState, useRef, useEffect } from 'react';
import { Upload, X, CheckCircle2, FileText, Image as ImageIcon, AlertCircle } from 'lucide-react';
import Button from './Button';

/**
 * ImageUpload Component
 * 
 * Implements a strict two-stage upload workflow:
 * 1. Selecting an image/file ONLY stores the file in state and generates a local blob preview URL.
 *    It does NOT trigger Supabase Storage or submit any surrounding forms.
 * 2. An explicit "Upload File" / "Confirm Attachment" button must be deliberately clicked
 *    by the user to finalize the upload/attachment.
 * 3. All non-submit buttons strictly declare type="button" to prevent unintended form submission.
 */
export default function ImageUpload({
  label = 'Upload Field Photographs or PDF Reports',
  description = 'Add visual documentation to help understand site conditions. Supported formats: JPG, PNG, PDF (Max 15MB).',
  accept = 'image/jpeg,image/png,image/webp,image/gif,application/pdf',
  maxSizeMB = 15,
  onFileChange, // Callback when user selects a file: (file, previewUrl) => void
  onUpload, // Callback when user clicks explicit upload: (file, previewUrl) => void
  onRemove, // Callback when user removes the file: () => void
  initialPreview = null,
  className = ''
}) {
  const fileInputRef = useRef(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(initialPreview);
  const [isUploaded, setIsUploaded] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  /**
   * File selection handler:
   * ONLY stores the file in local component state and generates a persistent local preview.
   * Does NOT call Supabase Storage or submit any form.
   */
  const handleFileChange = (e) => {
    e.preventDefault();
    setErrorMessage('');

    const files = e.target.files;
    if (!files || files.length === 0) return;

    const file = files[0];

    // File size check
    const fileSizeMB = file.size / (1024 * 1024);
    if (fileSizeMB > maxSizeMB) {
      setErrorMessage(`Selected file is too large (${fileSizeMB.toFixed(1)} MB). Maximum allowed size is ${maxSizeMB} MB.`);
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    // Convert to Base64 data URL for persistent storage & cross-page navigation
    const reader = new FileReader();
    reader.onload = (loadEvent) => {
      const dataUrl = loadEvent.target.result;
      setSelectedFile(file);
      setPreviewUrl(dataUrl);
      setIsUploaded(false);

      // Notify parent of staged file and persistent preview
      if (onFileChange) {
        onFileChange(file, dataUrl);
      }
    };
    reader.onerror = () => {
      setErrorMessage('Failed to read selected file. Please try another image.');
    };
    reader.readAsDataURL(file);
  };

  /**
   * Explicit upload button handler:
   * Uploading/attaching only happens when this button is clicked.
   */
  const handleExplicitUpload = (e) => {
    e.preventDefault();
    if (!selectedFile) return;

    setUploading(true);

    // Simulate upload delay or call parent upload handler
    setTimeout(() => {
      setIsUploaded(true);
      setUploading(false);
      if (onUpload) {
        onUpload(selectedFile, previewUrl);
      }
    }, 400);
  };

  /**
   * Remove/clear selected file
   */
  const handleRemove = (e) => {
    e.preventDefault();
    if (previewUrl && previewUrl.startsWith('blob:')) {
      URL.revokeObjectURL(previewUrl);
    }
    setSelectedFile(null);
    setPreviewUrl(null);
    setIsUploaded(false);
    setErrorMessage('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    if (onRemove) {
      onRemove();
    }
  };

  const isImage = selectedFile
    ? selectedFile.type.startsWith('image/')
    : previewUrl && !previewUrl.includes('.pdf');

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept={accept}
        onChange={handleFileChange}
        className="hidden"
        id="image-upload-input"
      />

      {/* Upload Box / Dropzone */}
      {!selectedFile && !previewUrl ? (
        <div
          onClick={() => fileInputRef.current?.click()}
          className="p-8 border-2 border-dashed border-outline-variant/60 rounded-2xl text-center bg-surface-container-low/60 hover:bg-surface-container transition-all cursor-pointer group"
        >
          <div className="w-14 h-14 mx-auto mb-3 rounded-2xl bg-secondary-fixed/50 flex items-center justify-center group-hover:scale-105 transition-transform">
            <Upload className="w-7 h-7 text-secondary" />
          </div>
          <div className="font-headline text-sm font-bold text-on-surface mb-1">
            {label}
          </div>
          <p className="text-xs text-on-surface-variant max-w-sm mx-auto mb-4 leading-relaxed">
            {description}
          </p>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              fileInputRef.current?.click();
            }}
          >
            Choose File
          </Button>
        </div>
      ) : (
        /* Staged File / Preview Card */
        <div className="p-5 border border-outline-variant/50 rounded-2xl bg-surface-container-low space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              {isImage && previewUrl ? (
                <div className="w-16 h-16 rounded-xl overflow-hidden bg-surface-container border border-outline-variant/40 shrink-0">
                  <img
                    src={previewUrl}
                    alt="Selected Preview"
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="w-14 h-14 rounded-xl bg-secondary-fixed/40 flex items-center justify-center shrink-0">
                  <FileText className="w-7 h-7 text-secondary" />
                </div>
              )}

              <div className="min-w-0">
                <div className="text-xs font-bold text-on-surface truncate max-w-xs md:max-w-md">
                  {selectedFile?.name || 'Attached Evidence Document'}
                </div>
                <div className="text-[11px] text-on-surface-variant mt-0.5">
                  {selectedFile
                    ? `${(selectedFile.size / (1024 * 1024)).toFixed(2)} MB • ${selectedFile.type || 'Document'}`
                    : 'File preview ready'}
                </div>

                {/* Staging / Upload Status Pill */}
                <div className="mt-1.5 flex items-center gap-1.5">
                  {isUploaded ? (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-primary bg-primary-fixed/60 px-2 py-0.5 rounded-full border border-primary/20">
                      <CheckCircle2 className="w-3 h-3" />
                      Attached & Ready for Submission
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-tertiary bg-tertiary-fixed/60 px-2 py-0.5 rounded-full border border-tertiary-fixed-dim">
                      <ImageIcon className="w-3 h-3" />
                      Staged locally (Click Upload to confirm)
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Remove / Clear Button */}
            <button
              type="button"
              onClick={handleRemove}
              className="p-1.5 rounded-lg text-on-surface-variant hover:text-error hover:bg-error/10 transition-colors"
              title="Remove file"
              aria-label="Remove selected file"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Action Bar: Explicit Upload Button */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-outline-variant/30">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="text-xs font-medium text-secondary hover:underline self-start sm:self-auto"
            >
              Choose different file
            </button>

            <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
              <Button
                type="button"
                variant={isUploaded ? 'outlineEmerald' : 'primary'}
                size="sm"
                onClick={handleExplicitUpload}
                loading={uploading}
                disabled={isUploaded}
                icon={isUploaded ? CheckCircle2 : Upload}
              >
                {isUploaded ? 'File Attached' : 'Upload & Attach File'}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Validation Error Message */}
      {errorMessage && (
        <div className="flex items-center gap-2 p-3 rounded-xl bg-error/10 border border-error/20 text-error text-xs">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}
    </div>
  );
}
