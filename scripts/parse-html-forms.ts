/**
 * HTML Form Parser
 * 
 * Parses legacy Biruni HTML files and generates TypeScript GridSchema configs.
 * 
 * Usage:
 *   npx ts-node scripts/parse-html-forms.ts
 *   npx ts-node scripts/parse-html-forms.ts --module ap
 *   npx ts-node scripts/parse-html-forms.ts --file dealer_list.html
 */

import * as fs from 'fs';
import * as path from 'path';

// ============================================================================
// Types
// ============================================================================

interface ParsedColumn {
  name: string;
  size?: number;
  sortBy?: string;
  asHtml?: boolean;
}

interface ParsedFilter {
  name: string;
  directive?: string;
  decorateWith?: string;
  extra?: boolean;
}

interface ParsedGrid {
  name: string;
  required?: string[];
  search?: string[];
  searchable?: string[];
  extraColumns?: string[];
  sticky?: boolean;
  columns: ParsedColumn[];
  filters: ParsedFilter[];
  hasOnDblclick: boolean;
  hasOnCheck: boolean;
}

interface ParsedForm {
  filePath: string;
  module: string;
  formName: string;
  grids: ParsedGrid[];
  queries: string[];
  actions: string[];
}

// ============================================================================
// Parser Functions
// ============================================================================

function parseHtmlFile(filePath: string): ParsedForm | null {
  const content = fs.readFileSync(filePath, 'utf-8');
  const fileName = path.basename(filePath, '.html');
  const module = path.basename(path.dirname(filePath));

  // Skip non-list files for grid parsing
  // (but we still extract info for reference)

  const result: ParsedForm = {
    filePath,
    module,
    formName: fileName,
    grids: [],
    queries: [],
    actions: [],
  };

  // Extract queries from page.init or page.ctrl
  const queryMatches = content.matchAll(/page\.query\(['"](\w+)['"]\)/g);
  for (const match of queryMatches) {
    if (!result.queries.includes(match[1])) {
      result.queries.push(match[1]);
    }
  }

  // Extract fi actions
  const fiMatches = content.matchAll(/fi\.(\w+)/g);
  for (const match of fiMatches) {
    if (!result.actions.includes(match[1])) {
      result.actions.push(match[1]);
    }
  }

  // Parse b-grid elements
  const gridRegex = /<b-grid\s+([^>]+)>/gi;
  let gridMatch;

  while ((gridMatch = gridRegex.exec(content)) !== null) {
    const gridAttrs = gridMatch[1];
    const gridEndIndex = content.indexOf('</b-grid>', gridMatch.index);
    const gridContent = content.substring(gridMatch.index, gridEndIndex + 9);

    const grid = parseGrid(gridAttrs, gridContent);
    if (grid) {
      result.grids.push(grid);
    }
  }

  return result;
}

function parseGrid(attrs: string, content: string): ParsedGrid | null {
  const grid: ParsedGrid = {
    name: extractAttr(attrs, 'name') || 'table',
    columns: [],
    filters: [],
    hasOnDblclick: attrs.includes('on-dblclick'),
    hasOnCheck: attrs.includes('on-check'),
  };

  // Parse required fields
  const required = extractAttr(attrs, 'required');
  if (required) {
    grid.required = required.split(',').map(s => s.trim()).filter(Boolean);
  }

  // Parse search fields
  const search = extractAttr(attrs, 'search');
  if (search) {
    grid.search = search.split(',').map(s => s.trim()).filter(Boolean);
  }

  // Parse searchable fields
  const searchable = extractAttr(attrs, 'searchable');
  if (searchable) {
    grid.searchable = searchable.split(',').map(s => s.trim()).filter(Boolean);
  }

  // Parse extra-columns
  const extraColumns = extractAttr(attrs, 'extra-columns');
  if (extraColumns) {
    grid.extraColumns = extraColumns.split(',').map(s => s.trim()).filter(Boolean);
  }

  // Check sticky
  grid.sticky = attrs.includes('sticky');

  // Parse columns (b-col)
  const colRegex = /<b-col\s+([^/>]+)\/?>/gi;
  let colMatch;
  while ((colMatch = colRegex.exec(content)) !== null) {
    const colAttrs = colMatch[1];
    const col: ParsedColumn = {
      name: extractAttr(colAttrs, 'name') || '',
    };

    const size = extractAttr(colAttrs, 'size');
    if (size) {
      col.size = parseInt(size, 10);
    }

    const sortBy = extractAttr(colAttrs, 'sort-by');
    if (sortBy) {
      col.sortBy = sortBy;
    }

    if (colAttrs.includes('as-html')) {
      col.asHtml = true;
    }

    if (col.name) {
      grid.columns.push(col);
    }
  }

  // Parse filters (b-filter)
  const filterRegex = /<b-filter\s+([^/>]+)\/?>/gi;
  let filterMatch;
  while ((filterMatch = filterRegex.exec(content)) !== null) {
    const filterAttrs = filterMatch[1];
    const filter: ParsedFilter = {
      name: extractAttr(filterAttrs, 'name') || '',
    };

    const directive = extractAttr(filterAttrs, 'directive');
    if (directive) {
      filter.directive = directive;
    }

    const decorateWith = extractAttr(filterAttrs, 'decorate-with');
    if (decorateWith) {
      filter.decorateWith = decorateWith;
    }

    if (filterAttrs.includes('extra')) {
      filter.extra = true;
    }

    if (filter.name) {
      grid.filters.push(filter);
    }
  }

  return grid;
}

function extractAttr(attrs: string, name: string): string | null {
  // Match name="value" or name='value'
  const regex = new RegExp(`${name}=["']([^"']+)["']`, 'i');
  const match = attrs.match(regex);
  return match ? match[1] : null;
}

// ============================================================================
// Code Generation
// ============================================================================

function generateGridSchema(form: ParsedForm): string {
  if (form.grids.length === 0) {
    return '';
  }

  const grid = form.grids[0]; // Primary grid
  // Include module prefix to avoid naming conflicts between modules
  const modulePrefix = toPascalCase(form.module);
  const baseFormName = form.formName.replace(/_list$/, '');
  const configName = toCamelCase(form.module) + toPascalCase(form.formName) + 'Config';
  const entityName = modulePrefix + toPascalCase(baseFormName);
  // Use &table format for Biruni framework compatibility
  // e.g., ap/dealer_list&table (not ap/dealer$list)
  const queryPath = `${form.module}/${form.formName}&table`;

  // Determine ID field
  const idField = grid.required?.[0] || 'id';

  let code = `
/**
 * ${entityName} List Configuration
 * Generated from: ${form.filePath}
 */
export const ${configName}: GridSchema<${entityName}> = {
  name: '${form.formName}',
  queryPath: '${queryPath}',
  columns: [
${grid.columns.map(col => generateColumnDef(col)).join(',\n')}
  ],`;

  if (grid.filters.length > 0) {
    code += `
  filters: [
${grid.filters.map(f => generateFilterDef(f)).join(',\n')}
  ],`;
  }

  if (grid.search && grid.search.length > 0) {
    code += `
  searchFields: [${grid.search.map(s => `'${s}'`).join(', ')}],`;
  }

  if (grid.required && grid.required.length > 0) {
    code += `
  requiredFields: [${grid.required.map(s => `'${s}'`).join(', ')}],`;
  }

  if (grid.extraColumns && grid.extraColumns.length > 0) {
    code += `
  extraColumns: [${grid.extraColumns.map(s => `'${s}'`).join(', ')}],`;
  }

  code += `
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',`;

  if (grid.hasOnDblclick) {
    code += `
  onDblClick: 'edit',`;
  }

  if (grid.sticky) {
    code += `
  sticky: true,`;
  }

  code += `
  getRowId: (row) => row.${idField},
  actions: {`;

  // Add standard actions based on detected fi actions
  if (form.actions.includes('add')) {
    code += `
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },`;
  }

  if (form.actions.includes('edit')) {
    code += `
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },`;
  }

  if (form.actions.includes('delete')) {
    code += `
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },`;
  }

  // Add custom row actions
  const customActions = form.actions.filter(a => 
    !['add', 'edit', 'delete', 'save'].includes(a)
  );
  
  if (customActions.length > 0) {
    code += `
    row: [
${customActions.slice(0, 5).map(a => `      {
        id: '${a}',
        label: '${a}',
        permission: 'fi.${a}',
        onClick: (row) => console.log('${a}:', row.${idField}),
      }`).join(',\n')}
    ],`;
  }

  code += `
  },
};
`;

  return code;
}

function generateColumnDef(col: ParsedColumn): string {
  let def = `    { 
      name: '${col.name}', 
      label: '${toLabel(col.name)}'`;

  if (col.size) {
    // Convert old ratio-based size to pixel width
    const width = Math.round(col.size * 40);
    def += `, 
      width: ${width}`;
  }

  if (col.sortBy) {
    def += `,
      sortBy: '${col.sortBy}'`;
  }

  if (col.asHtml) {
    def += `,
      asHtml: true`;
  }

  // Add sortable/searchable based on common patterns
  if (['name', 'code', 'login'].includes(col.name)) {
    def += `,
      sortable: true,
      searchable: true`;
  }

  // Add status renderer for state columns
  if (col.name === 'state_name' || col.name.endsWith('_state_name')) {
    const stateField = col.name.replace('_name', '');
    def += `,
      render: (row) => renderStatusBadge(row, (row as unknown as Record<string, unknown>)['${stateField}'])`;
  }

  def += ` 
    }`;

  return def;
}

function generateFilterDef(filter: ParsedFilter): string {
  let def = `    { 
      name: '${filter.name}'`;

  if (filter.directive === 'equal') {
    def += `, 
      type: 'equal'`;
  } else {
    def += `, 
      type: 'text'`;
  }

  if (filter.decorateWith) {
    def += `,
      decorateWith: '${filter.decorateWith}'`;
  }

  if (filter.extra) {
    def += `,
      extra: true`;
  }

  def += ` 
    }`;

  return def;
}

/**
 * Sanitize and split field names (handles comma-separated fields)
 */
function sanitizeFieldNames(fieldName: string): string[] {
  // Split by comma and trim whitespace
  return fieldName.split(',')
    .map(f => f.trim())
    .filter(f => f && /^[a-zA-Z_][a-zA-Z0-9_]*$/.test(f));
}

function generateEntityInterface(form: ParsedForm): string {
  if (form.grids.length === 0) return '';

  const grid = form.grids[0];
  // Include module prefix to avoid naming conflicts
  const modulePrefix = toPascalCase(form.module);
  const entityName = modulePrefix + toPascalCase(form.formName.replace(/_list$/, ''));
  const idField = grid.required?.[0] || 'id';

  const allFields = new Set<string>();
  
  // Add required fields
  grid.required?.forEach(f => sanitizeFieldNames(f).forEach(sf => allFields.add(sf)));
  
  // Add column fields
  grid.columns.forEach(c => sanitizeFieldNames(c.name).forEach(sf => allFields.add(sf)));
  
  // Add extra columns
  grid.extraColumns?.forEach(f => sanitizeFieldNames(f).forEach(sf => allFields.add(sf)));
  
  // Add filter fields
  grid.filters.forEach(f => {
    sanitizeFieldNames(f.name).forEach(sf => allFields.add(sf));
    if (f.decorateWith) {
      sanitizeFieldNames(f.decorateWith).forEach(sf => allFields.add(sf));
    }
  });

  let code = `
export interface ${entityName} {
  ${idField}: number;`;

  allFields.forEach(field => {
    if (field === idField) return;
    
    // Guess type based on field name
    let type = 'string';
    if (field.endsWith('_id')) type = 'number';
    else if (field.endsWith('_date')) type = 'string';
    else if (field === 'state') type = 'string';
    else if (field.endsWith('_count')) type = 'number';
    else if (field.endsWith('_value')) type = 'number';
    
    code += `
  ${field}?: ${type};`;
  });

  code += `
}
`;

  return code;
}

// ============================================================================
// Utilities
// ============================================================================

function toCamelCase(str: string): string {
  return str.replace(/_([a-z])/g, (_, letter) => letter.toUpperCase());
}

function toPascalCase(str: string): string {
  const camel = toCamelCase(str);
  return camel.charAt(0).toUpperCase() + camel.slice(1);
}

function toLabel(fieldName: string): string {
  // Convert snake_case to Title Case
  return fieldName
    .replace(/_/g, ' ')
    .replace(/\b\w/g, c => c.toUpperCase());
}

// ============================================================================
// Main
// ============================================================================

function findHtmlFiles(dir: string, pattern?: string): string[] {
  const files: string[] = [];
  
  function walk(currentDir: string) {
    const entries = fs.readdirSync(currentDir, { withFileTypes: true });
    
    for (const entry of entries) {
      const fullPath = path.join(currentDir, entry.name);
      
      if (entry.isDirectory()) {
        walk(fullPath);
      } else if (entry.name.endsWith('.html')) {
        if (!pattern || entry.name.includes(pattern)) {
          files.push(fullPath);
        }
      }
    }
  }
  
  walk(dir);
  return files;
}

function main() {
  const args = process.argv.slice(2);
  const moduleArg = args.find(a => a.startsWith('--module='))?.split('=')[1];
  const fileArg = args.find(a => a.startsWith('--file='))?.split('=')[1];
  const listOnly = args.includes('--list');

  // Path to old HTML forms
  const formsPath = path.resolve(__dirname, '../../carsale/page/form');
  
  if (!fs.existsSync(formsPath)) {
    console.error(`Forms directory not found: ${formsPath}`);
    process.exit(1);
  }

  let searchPath = formsPath;
  if (moduleArg) {
    searchPath = path.join(formsPath, moduleArg);
  }

  const htmlFiles = findHtmlFiles(searchPath, fileArg);
  
  // Filter to only list files for grid generation
  const listFiles = htmlFiles.filter(f => f.includes('_list.html'));

  console.log(`Found ${htmlFiles.length} HTML files (${listFiles.length} list pages)`);

  if (listOnly) {
    listFiles.forEach(f => console.log(f));
    return;
  }

  // Parse and generate
  const parsedForms: ParsedForm[] = [];
  const generatedCode: string[] = [];
  const generatedInterfaces: string[] = [];

  for (const file of listFiles) {
    const parsed = parseHtmlFile(file);
    if (parsed && parsed.grids.length > 0) {
      parsedForms.push(parsed);
      
      const interfaceCode = generateEntityInterface(parsed);
      const schemaCode = generateGridSchema(parsed);
      
      if (interfaceCode) generatedInterfaces.push(interfaceCode);
      if (schemaCode) generatedCode.push(schemaCode);
      
      console.log(`✓ Parsed: ${parsed.module}/${parsed.formName}`);
    }
  }

  // Output generated code
  const outputFile = path.resolve(__dirname, '../src/config/generated-forms.tsx');
  
  const fullCode = `/**
 * Auto-Generated Form Configurations
 * 
 * Generated from legacy HTML files by parse-html-forms.ts
 * Generated on: ${new Date().toISOString()}
 * 
 * DO NOT EDIT MANUALLY - Regenerate with:
 *   npx ts-node scripts/parse-html-forms.ts
 */

import React from 'react';
import type { GridSchema } from '@/types';
import { renderStatusBadge } from './formRegistry';

// ============================================================================
// Entity Interfaces
// ============================================================================
${generatedInterfaces.join('\n')}

// ============================================================================
// Grid Configurations
// ============================================================================
${generatedCode.join('\n')}

// ============================================================================
// Registry
// ============================================================================

export const GENERATED_FORM_REGISTRY: Record<string, GridSchema<unknown>> = {
${parsedForms.map(f => `  '${f.module}/${f.formName}': ${toCamelCase(f.module)}${toPascalCase(f.formName)}Config as GridSchema<unknown>,`).join('\n')}
};
`;

  fs.writeFileSync(outputFile, fullCode, 'utf-8');
  console.log(`\n✓ Generated ${parsedForms.length} form configs to: ${outputFile}`);
}

main();
