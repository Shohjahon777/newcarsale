/**
 * FormFileUpload
 * 
 * File upload component with drag and drop support.
 */

'use client';

import * as React from 'react';
import { useFormContext } from 'react-hook-form';
import { cn } from '@/lib/utils';
import { 
  FormField, 
  FormItem, 
  FormLabel, 
  FormControl, 
  FormMessage,
  FormDescription,
} from './FormField';
import { Upload, X, File, Image, FileText, Film } from 'lucide-react';

// ============================================================================
// Types
// ============================================================================

export interface FileInfo {
  file?: File;
  name: string;
  size: number;
  type: string;
  url?: string;
  id?: string | number;
}

export interface FormFileUploadProps {
  /** Field name (required) */
  name: string;
  
  /** Label text */
  label?: string;
  
  /** Description/help text */
  description?: string;
  
  /** Required field */
  required?: boolean;
  
  /** Accept file types */
  accept?: string;
  
  /** Multiple files */
  multiple?: boolean;
  
  /** Maximum file size in bytes */
  maxSize?: number;
  
  /** Maximum number of files */
  maxFiles?: number;
  
  /** Show preview for images */
  showPreview?: boolean;
  
  /** Disabled state */
  disabled?: boolean;
  
  /** Custom className */
  className?: string;
  
  /** Upload handler */
  onUpload?: (files: File[]) => Promise<FileInfo[]>;
  
  /** Remove handler */
  onRemove?: (file: FileInfo) => Promise<void>;
}

// ============================================================================
// Helpers
// ============================================================================

function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
}

function getFileIcon(type: string) {
  if (type.startsWith('image/')) return Image;
  if (type.startsWith('video/')) return Film;
  if (type.includes('pdf') || type.includes('document')) return FileText;
  return File;
}

// ============================================================================
// Component
// ============================================================================

export const FormFileUpload: React.FC<FormFileUploadProps> = ({
  name,
  label,
  description,
  required,
  accept,
  multiple = false,
  maxSize,
  maxFiles = 10,
  showPreview = true,
  disabled,
  className,
  onUpload,
  onRemove,
}) => {
  const { control, setValue, watch } = useFormContext();
  const [isDragging, setIsDragging] = React.useState(false);
  const [isUploading, setIsUploading] = React.useState(false);
  const [uploadError, setUploadError] = React.useState<string | null>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);
  
  const files: FileInfo[] = watch(name) || [];

  // Handle file selection
  const handleFiles = async (selectedFiles: FileList | File[]) => {
    setUploadError(null);
    
    const fileArray = Array.from(selectedFiles);
    
    // Validate file count
    if (!multiple && fileArray.length > 1) {
      setUploadError('Only one file allowed');
      return;
    }
    
    if (files.length + fileArray.length > maxFiles) {
      setUploadError(`Maximum ${maxFiles} files allowed`);
      return;
    }
    
    // Validate file sizes
    if (maxSize) {
      const oversized = fileArray.find(f => f.size > maxSize);
      if (oversized) {
        setUploadError(`File ${oversized.name} exceeds maximum size of ${formatFileSize(maxSize)}`);
        return;
      }
    }
    
    // Create file info objects
    const newFiles: FileInfo[] = fileArray.map(file => ({
      file,
      name: file.name,
      size: file.size,
      type: file.type,
      url: file.type.startsWith('image/') ? URL.createObjectURL(file) : undefined,
    }));
    
    if (onUpload) {
      setIsUploading(true);
      try {
        const uploaded = await onUpload(fileArray);
        setValue(name, multiple ? [...files, ...uploaded] : uploaded, { shouldValidate: true });
      } catch (error) {
        setUploadError('Upload failed');
        console.error('Upload error:', error);
      } finally {
        setIsUploading(false);
      }
    } else {
      setValue(name, multiple ? [...files, ...newFiles] : newFiles, { shouldValidate: true });
    }
  };

  // Handle input change
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      handleFiles(e.target.files);
    }
  };

  // Handle drop
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (disabled) return;
    
    if (e.dataTransfer.files.length) {
      handleFiles(e.dataTransfer.files);
    }
  };

  // Handle drag events
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    if (!disabled) {
      setIsDragging(true);
    }
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  // Handle remove
  const handleRemove = async (file: FileInfo, index: number) => {
    if (onRemove) {
      try {
        await onRemove(file);
      } catch (error) {
        console.error('Remove error:', error);
        return;
      }
    }
    
    // Revoke object URL if exists
    if (file.url && file.url.startsWith('blob:')) {
      URL.revokeObjectURL(file.url);
    }
    
    const newFiles = files.filter((_, i) => i !== index);
    setValue(name, newFiles, { shouldValidate: true });
  };

  // Click to upload
  const handleClick = () => {
    if (!disabled && inputRef.current) {
      inputRef.current.click();
    }
  };

  return (
    <FormField
      control={control}
      name={name}
      render={({ fieldState }) => (
        <FormItem>
          {label && (
            <FormLabel required={required}>
              {label}
            </FormLabel>
          )}
          
          <FormControl>
            <div className={className}>
              {/* Drop zone */}
              <div
                onClick={handleClick}
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                className={cn(
                  'relative border-2 border-dashed rounded-lg p-6',
                  'flex flex-col items-center justify-center gap-2',
                  'cursor-pointer transition-colors duration-200',
                  isDragging && 'border-primary bg-primary/5',
                  !isDragging && 'border-input hover:border-primary/50',
                  disabled && 'cursor-not-allowed opacity-50',
                  fieldState.error && 'border-red-500'
                )}
              >
                <input
                  ref={inputRef}
                  type="file"
                  accept={accept}
                  multiple={multiple}
                  disabled={disabled}
                  onChange={handleInputChange}
                  className="sr-only"
                />
                
                <Upload className={cn(
                  'h-10 w-10',
                  isDragging ? 'text-primary' : 'text-muted-foreground'
                )} />
                
                <div className="text-center">
                  <p className="text-sm font-medium">
                    {isUploading 
                      ? 'Uploading...' 
                      : isDragging 
                        ? 'Drop files here' 
                        : 'Click or drag files here'}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {accept && `Accepted: ${accept}`}
                    {maxSize && ` • Max: ${formatFileSize(maxSize)}`}
                    {multiple && ` • Up to ${maxFiles} files`}
                  </p>
                </div>
              </div>
              
              {/* Error */}
              {uploadError && (
                <p className="text-xs text-red-500 mt-2">{uploadError}</p>
              )}
              
              {/* File list */}
              {files.length > 0 && (
                <div className="mt-3 space-y-2">
                  {files.map((file, index) => {
                    const FileIcon = getFileIcon(file.type);
                    const isImage = file.type.startsWith('image/');
                    
                    return (
                      <div
                        key={file.id ?? index}
                        className={cn(
                          'flex items-center gap-3 p-2 rounded-md',
                          'bg-accent/50 border border-border'
                        )}
                      >
                        {/* Preview or icon */}
                        {showPreview && isImage && file.url ? (
                          <div className="h-10 w-10 rounded overflow-hidden shrink-0">
                            <img
                              src={file.url}
                              alt={file.name}
                              className="h-full w-full object-cover"
                            />
                          </div>
                        ) : (
                          <div className="h-10 w-10 flex items-center justify-center shrink-0">
                            <FileIcon className="h-6 w-6 text-muted-foreground" />
                          </div>
                        )}
                        
                        {/* File info */}
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">
                            {file.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {formatFileSize(file.size)}
                          </p>
                        </div>
                        
                        {/* Remove button */}
                        {!disabled && (
                          <button
                            type="button"
                            onClick={() => handleRemove(file, index)}
                            className={cn(
                              'p-1 rounded hover:bg-accent',
                              'transition-colors duration-150'
                            )}
                          >
                            <X className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </FormControl>
          
          {description && <FormDescription>{description}</FormDescription>}
          <FormMessage />
        </FormItem>
      )}
    />
  );
};
