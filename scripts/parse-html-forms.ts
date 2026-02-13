/**
 * HTML Form Parser
 * 
 * Parses legacy Biruni HTML files and generates TypeScript GridSchema configs.
 * 
 * NEW MODULAR OUTPUT (recommended):
 *   npx tsx scripts/parse-html-forms.ts --form=ap/dealer_list
 *   npx tsx scripts/parse-html-forms.ts --module=ap --whitelist
 *   npx tsx scripts/parse-html-forms.ts --form=ap/account_reference --overwrite
 * 
 * LEGACY SINGLE FILE OUTPUT (deprecated):
 *   npx tsx scripts/parse-html-forms.ts --legacy
 * 
 * Options:
 *   --form=<module/form>   Generate single form config (e.g. ap/dealer_list)
 *   --module=<name>        Generate forms for a module (requires --whitelist or explicit forms)
 *   --whitelist            Use whitelist from scripts/generate-whitelist.json
 *   --overwrite            Overwrite existing config files
 *   --list                 List available forms without generating
 *   --legacy               Output to single generated-forms.tsx (deprecated)
 *   --dry-run              Show what would be generated without writing files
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
  canonicalPath: string; // Full path like ap/dealer_list
  grids: ParsedGrid[];
  queries: string[];
  actions: string[];
}

interface FormPathMapping {
  [canonicalPath: string]: string; // canonical path -> legacy HTML file
}

interface WhitelistConfig {
  whitelist: string[];    // Forms safe to auto-generate
  manualOnly: string[];   // Forms that must not be auto-generated
}

// ============================================================================
// Configuration Loading
// ============================================================================

const SCRIPTS_DIR = __dirname;
const PROJECT_ROOT = path.resolve(SCRIPTS_DIR, '..');
const LEGACY_FORMS_PATH = path.resolve(PROJECT_ROOT, '../carsale/page/form');
const OUTPUT_DIR = path.resolve(PROJECT_ROOT, 'src/config/forms');
const MAPPING_FILE = path.resolve(SCRIPTS_DIR, 'form-path-mapping.json');
const WHITELIST_FILE = path.resolve(SCRIPTS_DIR, 'generate-whitelist.json');

function loadMapping(): FormPathMapping {
  if (fs.existsSync(MAPPING_FILE)) {
    return JSON.parse(fs.readFileSync(MAPPING_FILE, 'utf-8'));
  }
  return {};
}

function loadWhitelist(): WhitelistConfig {
  if (fs.existsSync(WHITELIST_FILE)) {
    return JSON.parse(fs.readFileSync(WHITELIST_FILE, 'utf-8'));
  }
  return { whitelist: [], manualOnly: [] };
}

// ============================================================================
// Parser Functions
// ============================================================================

function resolveHtmlFile(canonicalPath: string, mapping: FormPathMapping): string | null {
  // Check mapping first
  if (mapping[canonicalPath]) {
    const mappedFile = path.join(LEGACY_FORMS_PATH, mapping[canonicalPath]);
    if (fs.existsSync(mappedFile)) {
      return mappedFile;
    }
    console.warn(`Warning: Mapped file not found: ${mappedFile}`);
  }
  
  // Default: assume module/formName.html
  const defaultFile = path.join(LEGACY_FORMS_PATH, `${canonicalPath}.html`);
  if (fs.existsSync(defaultFile)) {
    return defaultFile;
  }
  
  return null;
}

function parseHtmlFile(filePath: string, canonicalPath: string): ParsedForm | null {
  const content = fs.readFileSync(filePath, 'utf-8');
  const [module, ...rest] = canonicalPath.split('/');
  const formName = rest.join('/') || path.basename(filePath, '.html');

  const result: ParsedForm = {
    filePath,
    module,
    formName,
    canonicalPath,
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
  const regex = new RegExp(`${name}=["']([^"']+)["']`, 'i');
  const match = attrs.match(regex);
  return match ? match[1] : null;
}

// ============================================================================
// Per-Form Code Generation (NEW)
// ============================================================================

function generatePerFormFile(form: ParsedForm): string {
  if (form.grids.length === 0) {
    return '';
  }

  const grid = form.grids[0];
  const baseFormName = form.formName.replace(/_list$/, '').replace(/\//g, '_');
  const entityName = toPascalCase(baseFormName);
  const configName = toCamelCase(baseFormName.replace(/_list$/, '')) + 'ListConfig';
  const queryPath = `${form.canonicalPath}&table`;
  const idField = grid.required?.[0] || 'id';

  // Generate the entity interface
  const entityInterface = generateEntityInterfacePerForm(form, entityName, idField);
  
  // Generate the schema
  const schemaCode = generateSchemaPerForm(form, grid, entityName, configName, queryPath, idField);

  return `/**
 * ${entityName} List Configuration
 * 
 * @module ${form.module}
 * @form ${form.formName}
 * @pageType list
 * @generated true
 * @generatedFrom ${form.filePath}
 * @generatedAt ${new Date().toISOString()}
 * 
 * NOTE: This is an auto-generated file. If you need custom logic,
 * move this to manual-only list and edit by hand.
 */

import type { GridSchema } from '@/types';
import { renderStatusBadge } from '../shared';

// ============================================================================
// Entity Interface
// ============================================================================

${entityInterface}

// ============================================================================
// Grid Schema
// ============================================================================

${schemaCode}

export default ${configName};
`;
}

function generateEntityInterfacePerForm(form: ParsedForm, entityName: string, idField: string): string {
  if (form.grids.length === 0) return '';

  const grid = form.grids[0];
  const allFields = new Set<string>();
  
  grid.required?.forEach(f => sanitizeFieldNames(f).forEach(sf => allFields.add(sf)));
  grid.columns.forEach(c => sanitizeFieldNames(c.name).forEach(sf => allFields.add(sf)));
  grid.extraColumns?.forEach(f => sanitizeFieldNames(f).forEach(sf => allFields.add(sf)));
  grid.filters.forEach(f => {
    sanitizeFieldNames(f.name).forEach(sf => allFields.add(sf));
    if (f.decorateWith) {
      sanitizeFieldNames(f.decorateWith).forEach(sf => allFields.add(sf));
    }
  });

  let code = `export interface ${entityName} {
  ${idField}: number;`;

  allFields.forEach(field => {
    if (field === idField) return;
    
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
}`;

  return code;
}

function generateSchemaPerForm(
  form: ParsedForm, 
  grid: ParsedGrid, 
  entityName: string, 
  configName: string, 
  queryPath: string, 
  idField: string
): string {
  let code = `export const ${configName}: GridSchema<${entityName}> = {
  name: '${form.formName}',
  queryPath: '${queryPath}',
  columns: [
${grid.columns.map(col => generateColumnDefPerForm(col)).join(',\n')}
  ],`;

  if (grid.filters.length > 0) {
    code += `
  filters: [
${grid.filters.map(f => generateFilterDefPerForm(f)).join(',\n')}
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

  const customActions = form.actions.filter(a => 
    !['add', 'edit', 'delete', 'save', 'view'].includes(a)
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
};`;

  return code;
}

function generateColumnDefPerForm(col: ParsedColumn): string {
  let def = `    { 
      name: '${col.name}', 
      label: '${toLabel(col.name)}'`;

  if (col.size) {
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

  if (['name', 'code', 'login'].includes(col.name)) {
    def += `,
      sortable: true,
      searchable: true`;
  }

  if (col.name === 'state_name' || col.name.endsWith('_state_name')) {
    const stateField = col.name.replace('_name', '');
    def += `,
      render: (row) => renderStatusBadge(row, row.${stateField})`;
  }

  def += ` 
    }`;

  return def;
}

function generateFilterDefPerForm(filter: ParsedFilter): string {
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

// ============================================================================
// Utilities
// ============================================================================

function sanitizeFieldNames(fieldName: string): string[] {
  return fieldName.split(',')
    .map(f => f.trim())
    .filter(f => f && /^[a-zA-Z_][a-zA-Z0-9_]*$/.test(f));
}

function toCamelCase(str: string): string {
  return str.replace(/_([a-z])/g, (_, letter) => letter.toUpperCase());
}

function toPascalCase(str: string): string {
  const camel = toCamelCase(str);
  return camel.charAt(0).toUpperCase() + camel.slice(1);
}

function toLabel(fieldName: string): string {
  return fieldName
    .replace(/_/g, ' ')
    .replace(/\b\w/g, c => c.toUpperCase());
}

function ensureDir(dir: string): void {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

// ============================================================================
// Legacy Single-File Generation (deprecated)
// ============================================================================

function generateLegacySingleFile(parsedForms: ParsedForm[]): void {
  const generatedCode: string[] = [];
  const generatedInterfaces: string[] = [];

  for (const form of parsedForms) {
    const modulePrefix = toPascalCase(form.module);
    const baseFormName = form.formName.replace(/_list$/, '');
    const entityName = modulePrefix + toPascalCase(baseFormName);
    const idField = form.grids[0]?.required?.[0] || 'id';
    
    const interfaceCode = generateEntityInterfacePerForm(form, entityName, idField);
    const schemaCode = generateLegacySchema(form, entityName);
    
    if (interfaceCode) generatedInterfaces.push(interfaceCode);
    if (schemaCode) generatedCode.push(schemaCode);
  }

  const outputFile = path.resolve(PROJECT_ROOT, 'src/config/generated-forms.tsx');
  
  const fullCode = `/**
 * Auto-Generated Form Configurations
 * 
 * Generated from legacy HTML files by parse-html-forms.ts
 * Generated on: ${new Date().toISOString()}
 * 
 * DO NOT EDIT MANUALLY - Regenerate with:
 *   npx tsx scripts/parse-html-forms.ts --legacy
 * 
 * @deprecated Use per-form files in src/config/forms/{module}/ instead
 */

import React from 'react';
import type { GridSchema } from '@/types';
import { renderStatusBadge } from './forms/shared';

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
${parsedForms.map(f => `  '${f.canonicalPath}': ${toCamelCase(f.module)}${toPascalCase(f.formName)}Config as GridSchema<unknown>,`).join('\n')}
};
`;

  fs.writeFileSync(outputFile, fullCode, 'utf-8');
  console.log(`✓ Generated ${parsedForms.length} form configs to: ${outputFile}`);
}

function generateLegacySchema(form: ParsedForm, entityName: string): string {
  if (form.grids.length === 0) return '';

  const grid = form.grids[0];
  const configName = toCamelCase(form.module) + toPascalCase(form.formName) + 'Config';
  const queryPath = `${form.canonicalPath}&table`;
  const idField = grid.required?.[0] || 'id';

  return generateSchemaPerForm(form, grid, entityName, configName, queryPath, idField);
}

// ============================================================================
// File Discovery
// ============================================================================

function findHtmlFiles(dir: string, pattern?: string): string[] {
  const files: string[] = [];
  
  function walk(currentDir: string) {
    if (!fs.existsSync(currentDir)) return;
    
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

// ============================================================================
// Main
// ============================================================================

function main() {
  const args = process.argv.slice(2);
  
  // Parse arguments
  const formArg = args.find(a => a.startsWith('--form='))?.split('=')[1];
  const moduleArg = args.find(a => a.startsWith('--module='))?.split('=')[1];
  const useWhitelist = args.includes('--whitelist');
  const overwrite = args.includes('--overwrite');
  const listOnly = args.includes('--list');
  const legacyMode = args.includes('--legacy');
  const dryRun = args.includes('--dry-run');

  // Load configuration
  const mapping = loadMapping();
  const whitelistConfig = loadWhitelist();

  if (!fs.existsSync(LEGACY_FORMS_PATH)) {
    console.error(`Legacy forms directory not found: ${LEGACY_FORMS_PATH}`);
    process.exit(1);
  }

  // Determine which forms to process
  let formsToProcess: string[] = [];

  if (formArg) {
    // Single form mode
    formsToProcess = [formArg];
  } else if (moduleArg) {
    // Module mode - find forms in module
    const moduleDir = path.join(LEGACY_FORMS_PATH, moduleArg);
    const htmlFiles = findHtmlFiles(moduleDir);
    const listFiles = htmlFiles.filter(f => f.includes('_list.html'));
    
    formsToProcess = listFiles.map(f => {
      const relativePath = path.relative(LEGACY_FORMS_PATH, f);
      return relativePath.replace(/\.html$/, '').replace(/\\/g, '/');
    });

    // Filter by whitelist if requested
    if (useWhitelist) {
      formsToProcess = formsToProcess.filter(p => 
        whitelistConfig.whitelist.includes(p) && 
        !whitelistConfig.manualOnly.includes(p)
      );
    }
  } else if (legacyMode) {
    // Legacy mode - all list files
    const htmlFiles = findHtmlFiles(LEGACY_FORMS_PATH);
    const listFiles = htmlFiles.filter(f => f.includes('_list.html'));
    
    formsToProcess = listFiles.map(f => {
      const relativePath = path.relative(LEGACY_FORMS_PATH, f);
      return relativePath.replace(/\.html$/, '').replace(/\\/g, '/');
    });
  } else {
    console.log(`
HTML Form Parser - Modular Output

Usage:
  npx tsx scripts/parse-html-forms.ts --form=ap/dealer_list    # Generate single form
  npx tsx scripts/parse-html-forms.ts --module=ap --whitelist  # Generate whitelisted forms in module
  npx tsx scripts/parse-html-forms.ts --list                   # List available forms
  npx tsx scripts/parse-html-forms.ts --legacy                 # Generate single file (deprecated)

Options:
  --form=<path>     Generate single form (e.g. ap/dealer_list)
  --module=<name>   Process forms in a module
  --whitelist       Only process whitelisted forms
  --overwrite       Overwrite existing files
  --list            List forms without generating
  --dry-run         Show what would be generated
  --legacy          Output to single generated-forms.tsx

Configuration files:
  scripts/form-path-mapping.json   - Map canonical paths to legacy HTML files
  scripts/generate-whitelist.json  - Whitelist and manual-only forms
`);
    return;
  }

  // Filter out manual-only forms
  formsToProcess = formsToProcess.filter(p => !whitelistConfig.manualOnly.includes(p));

  console.log(`\nForms to process: ${formsToProcess.length}`);

  if (listOnly) {
    formsToProcess.forEach(f => console.log(`  ${f}`));
    return;
  }

  // Process forms
  const parsedForms: ParsedForm[] = [];

  for (const canonicalPath of formsToProcess) {
    const htmlFile = resolveHtmlFile(canonicalPath, mapping);
    
    if (!htmlFile) {
      console.warn(`✗ HTML file not found for: ${canonicalPath}`);
      continue;
    }

    const parsed = parseHtmlFile(htmlFile, canonicalPath);
    
    if (!parsed || parsed.grids.length === 0) {
      console.warn(`✗ No grid found in: ${canonicalPath}`);
      continue;
    }

    parsedForms.push(parsed);
    console.log(`✓ Parsed: ${canonicalPath}`);
  }

  if (parsedForms.length === 0) {
    console.log('\nNo forms to generate.');
    return;
  }

  // Generate output
  if (legacyMode) {
    if (!dryRun) {
      generateLegacySingleFile(parsedForms);
    } else {
      console.log('\n[Dry run] Would generate single file with', parsedForms.length, 'forms');
    }
  } else {
    // Per-form output
    for (const form of parsedForms) {
      const [module, ...rest] = form.canonicalPath.split('/');
      const formFileName = rest.length > 0 ? rest.join('_') : form.formName;
      const outputDir = path.join(OUTPUT_DIR, module);
      const outputFile = path.join(outputDir, `${formFileName}.ts`);

      // Check if file exists
      if (fs.existsSync(outputFile) && !overwrite) {
        console.log(`⊘ Skipped (exists): ${outputFile}`);
        continue;
      }

      const code = generatePerFormFile(form);
      
      if (dryRun) {
        console.log(`\n[Dry run] Would write: ${outputFile}`);
        console.log(code.substring(0, 500) + '...\n');
      } else {
        ensureDir(outputDir);
        fs.writeFileSync(outputFile, code, 'utf-8');
        console.log(`✓ Generated: ${outputFile}`);
      }
    }
  }

  console.log(`\n✓ Done. Processed ${parsedForms.length} forms.`);
}

main();
