/**
 * FormRichTextEditor
 * 
 * Rich text editor component using contenteditable.
 * Equivalent to Biruni's b-editor directive.
 * 
 * For a full-featured editor, consider integrating:
 * - TipTap (recommended): npm install @tiptap/react @tiptap/starter-kit
 * - Slate.js
 * - Quill
 * 
 * This is a lightweight implementation for basic rich text needs.
 * 
 * Usage:
 * ```tsx
 * <FormRichTextEditor
 *   name="description"
 *   label="Description"
 *   placeholder="Enter description..."
 * />
 * ```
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
import {
  Bold,
  Italic,
  Underline,
  List,
  ListOrdered,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Link,
  Unlink,
  Undo,
  Redo,
  Code,
  Quote,
  Heading1,
  Heading2,
  Strikethrough,
  RemoveFormatting,
} from 'lucide-react';

// ============================================================================
// Types
// ============================================================================

export interface FormRichTextEditorProps {
  /** Field name (required) */
  name: string;
  
  /** Label text */
  label?: string;
  
  /** Placeholder text */
  placeholder?: string;
  
  /** Description/help text */
  description?: string;
  
  /** Required field */
  required?: boolean;
  
  /** Disabled state */
  disabled?: boolean;
  
  /** Read-only state */
  readOnly?: boolean;
  
  /** Height in pixels */
  height?: number;
  
  /** Minimum height in pixels */
  minHeight?: number;
  
  /** Maximum height in pixels */
  maxHeight?: number;
  
  /** Custom className */
  className?: string;
  
  /** Toolbar configuration */
  toolbar?: ToolbarConfig;
  
  /** On change callback */
  onChange?: (html: string) => void;
}

export interface ToolbarConfig {
  /** Show formatting buttons (bold, italic, underline, strikethrough) */
  formatting?: boolean;
  /** Show heading buttons */
  headings?: boolean;
  /** Show list buttons */
  lists?: boolean;
  /** Show alignment buttons */
  alignment?: boolean;
  /** Show link button */
  links?: boolean;
  /** Show code/quote buttons */
  blocks?: boolean;
  /** Show undo/redo buttons */
  history?: boolean;
}

const DEFAULT_TOOLBAR: ToolbarConfig = {
  formatting: true,
  headings: true,
  lists: true,
  alignment: true,
  links: true,
  blocks: true,
  history: true,
};

// ============================================================================
// Toolbar Button
// ============================================================================

interface ToolbarButtonProps {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  onClick: () => void;
  active?: boolean;
  disabled?: boolean;
}

const ToolbarButton = React.memo(function ToolbarButton({
  icon: Icon,
  title,
  onClick,
  active,
  disabled,
}: ToolbarButtonProps) {
  return (
    <button
      type="button"
      title={title}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'p-1.5 rounded transition-colors',
        'hover:bg-accent disabled:opacity-50 disabled:cursor-not-allowed',
        active && 'bg-accent text-primary'
      )}
    >
      <Icon className="h-4 w-4" />
    </button>
  );
});

const ToolbarSeparator = () => (
  <div className="w-px h-6 bg-border mx-1" />
);

// ============================================================================
// Component
// ============================================================================

export const FormRichTextEditor: React.FC<FormRichTextEditorProps> = ({
  name,
  label,
  placeholder = 'Enter text...',
  description,
  required,
  disabled,
  readOnly,
  height,
  minHeight = 150,
  maxHeight = 400,
  className,
  toolbar = DEFAULT_TOOLBAR,
  onChange,
}) => {
  const { control, setValue, watch } = useFormContext();
  const editorRef = React.useRef<HTMLDivElement>(null);
  const [isFocused, setIsFocused] = React.useState(false);
  
  const value = watch(name) || '';

  // Initialize editor content
  React.useEffect(() => {
    if (editorRef.current && editorRef.current.innerHTML !== value) {
      editorRef.current.innerHTML = value;
    }
  }, [value]);

  // Execute document command
  const execCommand = (command: string, value?: string) => {
    if (disabled || readOnly) return;
    document.execCommand(command, false, value);
    handleInput();
    editorRef.current?.focus();
  };

  // Handle input change
  const handleInput = () => {
    if (editorRef.current) {
      const html = editorRef.current.innerHTML;
      setValue(name, html, { shouldValidate: true });
      onChange?.(html);
    }
  };

  // Handle paste - strip formatting if needed
  const handlePaste = (e: React.ClipboardEvent) => {
    // Allow rich paste by default
    // To strip formatting, uncomment below:
    // e.preventDefault();
    // const text = e.clipboardData.getData('text/plain');
    // document.execCommand('insertText', false, text);
  };

  // Insert link
  const insertLink = () => {
    const url = window.prompt('Enter URL:');
    if (url) {
      execCommand('createLink', url);
    }
  };

  // Remove link
  const removeLink = () => {
    execCommand('unlink');
  };

  // Clear formatting
  const clearFormatting = () => {
    execCommand('removeFormat');
  };

  // Check if command is active
  const isActive = (command: string) => {
    try {
      return document.queryCommandState(command);
    } catch {
      return false;
    }
  };

  const mergedToolbar = { ...DEFAULT_TOOLBAR, ...toolbar };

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
            <div
              className={cn(
                'rounded-md border border-input overflow-hidden',
                'focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2',
                disabled && 'opacity-50 cursor-not-allowed',
                fieldState.error && 'border-red-500',
                className
              )}
            >
              {/* Toolbar */}
              {!readOnly && (
                <div className={cn(
                  'flex flex-wrap items-center gap-0.5 px-2 py-1.5',
                  'border-b border-border bg-muted/50'
                )}>
                  {/* Formatting */}
                  {mergedToolbar.formatting && (
                    <>
                      <ToolbarButton
                        icon={Bold}
                        title="Bold (Ctrl+B)"
                        onClick={() => execCommand('bold')}
                        active={isActive('bold')}
                        disabled={disabled}
                      />
                      <ToolbarButton
                        icon={Italic}
                        title="Italic (Ctrl+I)"
                        onClick={() => execCommand('italic')}
                        active={isActive('italic')}
                        disabled={disabled}
                      />
                      <ToolbarButton
                        icon={Underline}
                        title="Underline (Ctrl+U)"
                        onClick={() => execCommand('underline')}
                        active={isActive('underline')}
                        disabled={disabled}
                      />
                      <ToolbarButton
                        icon={Strikethrough}
                        title="Strikethrough"
                        onClick={() => execCommand('strikeThrough')}
                        active={isActive('strikeThrough')}
                        disabled={disabled}
                      />
                      <ToolbarSeparator />
                    </>
                  )}

                  {/* Headings */}
                  {mergedToolbar.headings && (
                    <>
                      <ToolbarButton
                        icon={Heading1}
                        title="Heading 1"
                        onClick={() => execCommand('formatBlock', 'h1')}
                        disabled={disabled}
                      />
                      <ToolbarButton
                        icon={Heading2}
                        title="Heading 2"
                        onClick={() => execCommand('formatBlock', 'h2')}
                        disabled={disabled}
                      />
                      <ToolbarSeparator />
                    </>
                  )}

                  {/* Lists */}
                  {mergedToolbar.lists && (
                    <>
                      <ToolbarButton
                        icon={List}
                        title="Bullet list"
                        onClick={() => execCommand('insertUnorderedList')}
                        active={isActive('insertUnorderedList')}
                        disabled={disabled}
                      />
                      <ToolbarButton
                        icon={ListOrdered}
                        title="Numbered list"
                        onClick={() => execCommand('insertOrderedList')}
                        active={isActive('insertOrderedList')}
                        disabled={disabled}
                      />
                      <ToolbarSeparator />
                    </>
                  )}

                  {/* Alignment */}
                  {mergedToolbar.alignment && (
                    <>
                      <ToolbarButton
                        icon={AlignLeft}
                        title="Align left"
                        onClick={() => execCommand('justifyLeft')}
                        active={isActive('justifyLeft')}
                        disabled={disabled}
                      />
                      <ToolbarButton
                        icon={AlignCenter}
                        title="Align center"
                        onClick={() => execCommand('justifyCenter')}
                        active={isActive('justifyCenter')}
                        disabled={disabled}
                      />
                      <ToolbarButton
                        icon={AlignRight}
                        title="Align right"
                        onClick={() => execCommand('justifyRight')}
                        active={isActive('justifyRight')}
                        disabled={disabled}
                      />
                      <ToolbarSeparator />
                    </>
                  )}

                  {/* Blocks */}
                  {mergedToolbar.blocks && (
                    <>
                      <ToolbarButton
                        icon={Quote}
                        title="Quote"
                        onClick={() => execCommand('formatBlock', 'blockquote')}
                        disabled={disabled}
                      />
                      <ToolbarButton
                        icon={Code}
                        title="Code"
                        onClick={() => execCommand('formatBlock', 'pre')}
                        disabled={disabled}
                      />
                      <ToolbarSeparator />
                    </>
                  )}

                  {/* Links */}
                  {mergedToolbar.links && (
                    <>
                      <ToolbarButton
                        icon={Link}
                        title="Insert link"
                        onClick={insertLink}
                        disabled={disabled}
                      />
                      <ToolbarButton
                        icon={Unlink}
                        title="Remove link"
                        onClick={removeLink}
                        disabled={disabled}
                      />
                      <ToolbarSeparator />
                    </>
                  )}

                  {/* Clear & History */}
                  <ToolbarButton
                    icon={RemoveFormatting}
                    title="Clear formatting"
                    onClick={clearFormatting}
                    disabled={disabled}
                  />
                  
                  {mergedToolbar.history && (
                    <>
                      <ToolbarButton
                        icon={Undo}
                        title="Undo (Ctrl+Z)"
                        onClick={() => execCommand('undo')}
                        disabled={disabled}
                      />
                      <ToolbarButton
                        icon={Redo}
                        title="Redo (Ctrl+Y)"
                        onClick={() => execCommand('redo')}
                        disabled={disabled}
                      />
                    </>
                  )}
                </div>
              )}

              {/* Editor */}
              <div
                ref={editorRef}
                contentEditable={!disabled && !readOnly}
                onInput={handleInput}
                onPaste={handlePaste}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                data-placeholder={placeholder}
                style={{
                  height: height ? `${height}px` : 'auto',
                  minHeight: `${minHeight}px`,
                  maxHeight: `${maxHeight}px`,
                }}
                className={cn(
                  'px-3 py-2 overflow-auto outline-none',
                  'prose prose-sm max-w-none',
                  'dark:prose-invert',
                  '[&:empty]:before:content-[attr(data-placeholder)]',
                  '[&:empty]:before:text-muted-foreground',
                  '[&:empty]:before:pointer-events-none',
                  // Style headings
                  '[&_h1]:text-2xl [&_h1]:font-bold [&_h1]:my-2',
                  '[&_h2]:text-xl [&_h2]:font-semibold [&_h2]:my-2',
                  // Style lists
                  '[&_ul]:list-disc [&_ul]:ml-4 [&_ul]:my-2',
                  '[&_ol]:list-decimal [&_ol]:ml-4 [&_ol]:my-2',
                  // Style blockquote
                  '[&_blockquote]:border-l-4 [&_blockquote]:border-primary/30',
                  '[&_blockquote]:pl-4 [&_blockquote]:my-2 [&_blockquote]:italic',
                  // Style code
                  '[&_pre]:bg-muted [&_pre]:p-2 [&_pre]:rounded [&_pre]:my-2',
                  '[&_pre]:font-mono [&_pre]:text-sm',
                  // Style links
                  '[&_a]:text-primary [&_a]:underline',
                )}
              />
            </div>
          </FormControl>
          
          {description && <FormDescription>{description}</FormDescription>}
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default FormRichTextEditor;
