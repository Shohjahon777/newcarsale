/**
 * DynamicFormModal
 *
 * Renders a form modal dynamically based on GridSchema configuration.
 * Generates form fields from the schema's columns and requiredFields,
 * handling add/edit operations for any registered form.
 */

'use client';

import * as React from 'react';
import { useForm, useFormContext, FormProvider } from 'react-hook-form';
import { useSave } from '@/hooks/useMutation';
import {
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
} from './Modal';
import { FormInput } from './form/FormInput';
import { FormNumber } from './form/FormNumber';
import { FormTextarea } from './form/FormTextarea';
import { FormSelect } from './form/FormSelect';
import { FormDatePicker } from './form/FormDatePicker';
import { FormCheckbox } from './form/FormCheckbox';
import { Button } from './button';
import { cn } from '@/lib/utils';
import { AlertTriangle, Loader2 } from 'lucide-react';
import type { GridSchema, ColumnDef } from '@/types';

// ============================================================================
// Types
// ============================================================================

export interface DynamicFormModalProps {
  /** Whether the modal is open */
  isOpen: boolean;

  /** Close handler */
  onClose: () => void;

  /** Grid schema to generate form from */
  schema: GridSchema<unknown>;

  /** Item being edited (null for new) */
  editingItem: Record<string, unknown> | null;

  /** Called on successful save */
  onSuccess: () => void;

  /** Custom title override */
  title?: string;
}

interface FieldConfig {
  name: string;
  label: string;
  type: 'text' | 'number' | 'date' | 'select' | 'textarea' | 'checkbox' | 'color';
  required?: boolean;
  readonly?: boolean;
  hidden?: boolean;
  options?: { value: string | number; label: string }[];
}

// ============================================================================
// Field Type Detection
// ============================================================================

/** Infer field type from name and column definition */
function inferFieldType(
  name: string,
  column?: ColumnDef<unknown>
): FieldConfig['type'] {
  // Color field (column has asHtml: 'color')
  if (column?.asHtml === 'color') return 'color';

  // ID fields are numbers
  if (name.endsWith('_id') || name === 'id') return 'number';

  // Date fields — including legacy Biruni naming: ddate, d_*
  if (
    name === 'ddate' ||
    name.endsWith('_date') ||
    name.endsWith('_on') ||
    name === 'created_on' ||
    name === 'updated_on' ||
    name.startsWith('d_') ||
    name === 'dDate'
  )
    return 'date';

  // Count/value/amount fields are numbers
  if (
    name.endsWith('_count') ||
    name.endsWith('_value') ||
    name.endsWith('_amount') ||
    name.endsWith('_price') ||
    name === 'price' ||
    name === 'amount' ||
    name.endsWith('_percent') ||
    name === 'pcode' ||
    name === 'rating' ||
    name === 'order_no'
  )
    return 'number';

  // Note/description fields are textarea
  if (
    name === 'note' ||
    name === 'description' ||
    name === 'comment' ||
    name === 'remark' ||
    name.endsWith('_note')
  )
    return 'textarea';

  // Boolean fields
  if (
    name.startsWith('is_') ||
    name.startsWith('has_') ||
    name === 'active'
  )
    return 'checkbox';

  // Column format hint
  if (column?.format === 'number' || column?.format === 'amount') return 'number';
  if (column?.format === 'date' || column?.format === 'datetime') return 'date';

  return 'text';
}

/** Check if a field should be hidden from the form */
function isHiddenField(name: string): boolean {
  // System fields that shouldn't be editable
  const systemFields = [
    'created_on', 'updated_on', 'created_by', 'updated_by',
    'created_by_name', 'updated_by_name',
  ];
  if (systemFields.includes(name)) return true;

  // Display-only fields (decorated names)
  if (name.endsWith('_name') && !['name', 'full_name', 'first_name', 'last_name'].includes(name)) {
    return true;
  }

  // HTML-rendered display fields
  if (name.endsWith('_hl')) return true;

  return false;
}

/** Check if a field is a primary key (ID) that should be readonly on edit */
function isPrimaryKeyField(name: string, schema: GridSchema<unknown>): boolean {
  const requiredFields = schema.requiredFields || [];
  return requiredFields.length > 0 && name === requiredFields[0];
}

// ============================================================================
// Build Form Fields from Schema
// ============================================================================

function buildFormFields(schema: GridSchema<unknown>): FieldConfig[] {
  const fieldMap = new Map<string, FieldConfig>();
  const columns = schema.columns || [];
  const requiredFields = new Set(schema.requiredFields || []);

  // State/status selector
  const hasState = requiredFields.has('state') ||
    columns.some(c => c.name === 'state' || c.name === 'state_name');

  // First: Add required fields (these are the editable fields)
  for (const name of requiredFields) {
    if (isHiddenField(name)) continue;

    const column = columns.find(c => c.name === name);
    const type = inferFieldType(name, column);

    fieldMap.set(name, {
      name,
      label: column?.label || formatLabel(name),
      type,
      required: true,
      hidden: false,
    });
  }

  // Second: Add visible column fields that aren't decoration
  for (const col of columns) {
    if (fieldMap.has(col.name)) continue;
    if (isHiddenField(col.name)) continue;
    if (col.hidden) continue;

    const type = inferFieldType(col.name, col);

    fieldMap.set(col.name, {
      name: col.name,
      label: col.label || formatLabel(col.name),
      type,
      required: false,
      hidden: false,
    });
  }

  // Convert to array and add state select at the end if applicable
  const fields = Array.from(fieldMap.values());

  if (hasState && !fieldMap.has('state')) {
    fields.push({
      name: 'state',
      label: 'Статус',
      type: 'select',
      required: false,
      options: [
        { value: 'A', label: 'Активен' },
        { value: 'N', label: 'Новый' },
        { value: 'B', label: 'Заблокирован' },
        { value: 'D', label: 'Удален' },
      ],
    });
  } else if (hasState && fieldMap.has('state')) {
    const stateField = fieldMap.get('state')!;
    stateField.type = 'select';
    stateField.options = [
      { value: 'A', label: 'Активен' },
      { value: 'N', label: 'Новый' },
      { value: 'B', label: 'Заблокирован' },
      { value: 'D', label: 'Удален' },
    ];
  }

  return fields;
}

/** Map of legacy Biruni field names to readable labels */
const LEGACY_LABELS: Record<string, string> = {
  sname: 'Наименование',
  scode: 'Код',
  name_: 'Название',
  note: 'Примечание',
  ddate: 'Дата',
  pcode: 'Порядковый код',
  order_no: 'Порядок',
};

function formatLabel(name: string): string {
  if (LEGACY_LABELS[name]) return LEGACY_LABELS[name];
  return name
    .replace(/_/g, ' ')
    .replace(/\b\w/g, c => c.toUpperCase());
}

// ============================================================================
// Component
// ============================================================================

export function DynamicFormModal({
  isOpen,
  onClose,
  schema,
  editingItem,
  onSuccess,
  title,
}: DynamicFormModalProps) {
  const isEditing = !!editingItem;

  // Derive API path from queryPath (e.g., 'ap/color$list' -> 'ap/color')
  const basePath = React.useMemo(() => {
    const qp = schema.queryPath || '';
    return qp.replace(/\$list$/, '').replace(/&table$/, '');
  }, [schema.queryPath]);

  // Build fields from schema
  const fields = React.useMemo(() => buildFormFields(schema), [schema]);

  // Build default values
  const defaultValues = React.useMemo(() => {
    const defaults: Record<string, unknown> = {};
    fields.forEach(f => {
      if (f.type === 'select' && f.name === 'state') {
        defaults[f.name] = 'A';
      } else if (f.type === 'number') {
        defaults[f.name] = '';
      } else if (f.type === 'checkbox') {
        defaults[f.name] = false;
      } else if (f.type === 'color') {
        defaults[f.name] = '#000000';
      } else {
        defaults[f.name] = '';
      }
    });
    return defaults;
  }, [fields]);

  const form = useForm({
    defaultValues,
  });

  // Save mutation
  const saveMutation = useSave(basePath, {
    invalidateKeys: [schema.queryPath],
    onSuccess: () => {
      onSuccess();
      form.reset(defaultValues);
    },
  });

  // Reset form when opening
  React.useEffect(() => {
    if (isOpen) {
      if (editingItem) {
        // Populate form with editing item data
        const values: Record<string, unknown> = { ...defaultValues };
        Object.entries(editingItem).forEach(([key, val]) => {
          if (fields.some(f => f.name === key)) {
            values[key] = val ?? '';
          }
        });
        form.reset(values);
      } else {
        form.reset(defaultValues);
      }
    }
  }, [isOpen, editingItem, form, defaultValues, fields]);

  const handleSubmit = form.handleSubmit(async (data) => {
    // Clean up empty strings for number fields
    const cleaned: Record<string, unknown> = {};
    Object.entries(data).forEach(([key, val]) => {
      if (val === '' || val === undefined) return;
      cleaned[key] = val;
    });

    // Include primary key for edit
    if (isEditing && editingItem) {
      const pkField = schema.requiredFields?.[0];
      if (pkField && editingItem[pkField] !== undefined) {
        cleaned[pkField] = editingItem[pkField];
      }
    }

    await saveMutation.mutateAsync(cleaned);
  });

  const modalTitle = title ||
    (isEditing ? 'Редактирование' : 'Добавление') +
    (schema.name ? ` — ${formatLabel(schema.name.replace(/_list$/, ''))}` : '');

  if (!isOpen) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="lg">
      <FormProvider {...form}>
        <form onSubmit={handleSubmit}>
          <ModalHeader>{modalTitle}</ModalHeader>

          <ModalBody>
            {/* Error display */}
            {saveMutation.error && (
              <div className="mb-4 flex items-center gap-2 p-3 rounded-lg bg-red-500/10 border border-red-500/20">
                <AlertTriangle className="h-4 w-4 text-red-500 flex-shrink-0" />
                <p className="text-sm text-red-500">
                  {saveMutation.error.message || 'Произошла ошибка при сохранении'}
                </p>
              </div>
            )}

            {/* Form fields grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {fields.map((field) => {
                const isReadonly = isEditing && isPrimaryKeyField(field.name, schema);

                return (
                  <div
                    key={field.name}
                    className={cn(
                      field.type === 'textarea' && 'md:col-span-2'
                    )}
                  >
                    {renderField(field, isReadonly)}
                  </div>
                );
              })}
            </div>

            {fields.length === 0 && (
              <p className="text-sm text-muted-foreground text-center py-8">
                Нет доступных полей для редактирования.
              </p>
            )}
          </ModalBody>

          <ModalFooter>
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={saveMutation.isPending}
            >
              Отмена
            </Button>
            <Button
              type="submit"
              disabled={saveMutation.isPending || fields.length === 0}
            >
              {saveMutation.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Сохранение...
                </>
              ) : (
                'Сохранить'
              )}
            </Button>
          </ModalFooter>
        </form>
      </FormProvider>
    </Modal>
  );
}

// ============================================================================
// Color Picker Field
// ============================================================================

function ColorPickerField({
  name,
  label,
  disabled,
}: {
  name: string;
  label: string;
  disabled?: boolean;
}) {
  const { register, setValue, watch } = useFormContext<Record<string, unknown>>();
  const currentValue = (watch(name) as string) || '#000000';

  const handleColorChange = React.useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setValue(name, e.target.value.toUpperCase(), { shouldDirty: true });
    },
    [name, setValue]
  );

  const handleTextChange = React.useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      let val = e.target.value.toUpperCase().replace(/[^0-9A-F#]/g, '');
      if (!val.startsWith('#')) val = '#' + val;
      if (val.length <= 7) {
        setValue(name, val, { shouldDirty: true });
      }
    },
    [name, setValue]
  );

  return (
    <div className="space-y-1.5">
      <label className="text-sm font-medium">{label}</label>
      <div className="flex items-center gap-3">
        <input
          type="color"
          value={currentValue.startsWith('#') ? currentValue : `#${currentValue}`}
          onChange={handleColorChange}
          disabled={disabled}
          className="w-10 h-10 rounded-lg border border-gray-300 cursor-pointer p-0.5 bg-transparent"
        />
        <input
          type="text"
          value={currentValue}
          onChange={handleTextChange}
          disabled={disabled}
          placeholder="#000000"
          maxLength={7}
          className={cn(
            'flex-1 px-3 py-2 rounded-lg border text-sm font-mono',
            'outline-none transition-colors focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500',
            'bg-transparent border-gray-300 dark:border-gray-600'
          )}
        />
        <div
          className="w-10 h-10 rounded-lg border border-gray-300 shadow-inner flex-shrink-0"
          style={{
            backgroundColor: currentValue.startsWith('#') ? currentValue : `#${currentValue}`,
          }}
        />
      </div>
    </div>
  );
}

// ============================================================================
// Field Renderer
// ============================================================================

function renderField(field: FieldConfig, readonly: boolean) {
  switch (field.type) {
    case 'number':
      return (
        <FormNumber
          name={field.name}
          label={field.label}
          required={field.required}
          disabled={readonly}
        />
      );

    case 'date':
      return (
        <FormDatePicker
          name={field.name}
          label={field.label}
          required={field.required}
          disabled={readonly}
        />
      );

    case 'textarea':
      return (
        <FormTextarea
          name={field.name}
          label={field.label}
          required={field.required}
          disabled={readonly}
          rows={3}
        />
      );

    case 'checkbox':
      return (
        <FormCheckbox
          name={field.name}
          label={field.label}
          disabled={readonly}
        />
      );

    case 'select':
      return (
        <FormSelect
          name={field.name}
          label={field.label}
          required={field.required}
          disabled={readonly}
          options={field.options || []}
        />
      );

    case 'color':
      return <ColorPickerField name={field.name} label={field.label} disabled={readonly} />;

    case 'text':
    default:
      return (
        <FormInput
          name={field.name}
          label={field.label}
          required={field.required}
          disabled={readonly}
        />
      );
  }
}

export default DynamicFormModal;
