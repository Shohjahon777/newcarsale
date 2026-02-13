/**
 * Copy Translations Script
 * 
 * Copies translation files from the legacy carsale/page/lang structure
 * to the new Next.js public/locales structure.
 * 
 * Usage:
 *   npx tsx scripts/copy-translations.ts                    # Copy all
 *   npx tsx scripts/copy-translations.ts --module=ap        # Copy ap module only
 *   npx tsx scripts/copy-translations.ts --form=ap/dealer_list  # Copy single form
 *   npx tsx scripts/copy-translations.ts --list             # List available translations
 */

import * as fs from 'fs';
import * as path from 'path';

// ============================================================================
// Configuration
// ============================================================================

const LEGACY_LANG_PATH = path.resolve(__dirname, '../../carsale/page/lang');
const OUTPUT_PATH = path.resolve(__dirname, '../public/locales');
const LOCALES = ['ru', 'en', 'uz'] as const;

// ============================================================================
// Utilities
// ============================================================================

function ensureDir(dir: string): void {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

function findJsonFiles(dir: string): string[] {
  const files: string[] = [];
  
  function walk(currentDir: string) {
    if (!fs.existsSync(currentDir)) return;
    
    const entries = fs.readdirSync(currentDir, { withFileTypes: true });
    
    for (const entry of entries) {
      const fullPath = path.join(currentDir, entry.name);
      
      if (entry.isDirectory()) {
        walk(fullPath);
      } else if (entry.name.endsWith('.json')) {
        files.push(fullPath);
      }
    }
  }
  
  walk(dir);
  return files;
}

function copyTranslation(
  locale: string, 
  formPath: string, 
  overwrite: boolean = false
): boolean {
  const [module, ...rest] = formPath.split('/');
  const formName = rest.join('/') || formPath;
  
  const sourcePath = path.join(LEGACY_LANG_PATH, locale, module, `${formName}.json`);
  const destDir = path.join(OUTPUT_PATH, locale, module);
  const destPath = path.join(destDir, `${formName}.json`);
  
  if (!fs.existsSync(sourcePath)) {
    return false;
  }
  
  if (fs.existsSync(destPath) && !overwrite) {
    console.log(`⊘ Skipped (exists): ${destPath}`);
    return false;
  }
  
  ensureDir(destDir);
  
  try {
    // Read, validate JSON, and write
    const content = fs.readFileSync(sourcePath, 'utf-8');
    const json = JSON.parse(content);
    fs.writeFileSync(destPath, JSON.stringify(json, null, 2), 'utf-8');
    return true;
  } catch (error) {
    console.warn(`⚠ Failed to copy ${sourcePath}:`, error);
    return false;
  }
}

// ============================================================================
// Main
// ============================================================================

function main() {
  const args = process.argv.slice(2);
  
  const moduleArg = args.find(a => a.startsWith('--module='))?.split('=')[1];
  const formArg = args.find(a => a.startsWith('--form='))?.split('=')[1];
  const listOnly = args.includes('--list');
  const overwrite = args.includes('--overwrite');
  
  if (!fs.existsSync(LEGACY_LANG_PATH)) {
    console.error(`Legacy lang directory not found: ${LEGACY_LANG_PATH}`);
    process.exit(1);
  }
  
  // Find all available translations (use 'ru' as reference)
  const ruPath = path.join(LEGACY_LANG_PATH, 'ru');
  const allFiles = findJsonFiles(ruPath);
  
  let formPaths = allFiles.map(f => {
    const relativePath = path.relative(ruPath, f);
    return relativePath.replace(/\.json$/, '').replace(/\\/g, '/');
  });
  
  // Filter by module or form
  if (formArg) {
    formPaths = [formArg];
  } else if (moduleArg) {
    formPaths = formPaths.filter(p => p.startsWith(`${moduleArg}/`));
  }
  
  console.log(`Found ${formPaths.length} translation files\n`);
  
  if (listOnly) {
    formPaths.forEach(p => console.log(`  ${p}`));
    return;
  }
  
  // Copy translations
  let copied = 0;
  let skipped = 0;
  let failed = 0;
  
  for (const formPath of formPaths) {
    let formCopied = false;
    
    for (const locale of LOCALES) {
      const success = copyTranslation(locale, formPath, overwrite);
      if (success) {
        formCopied = true;
      }
    }
    
    if (formCopied) {
      console.log(`✓ Copied: ${formPath}`);
      copied++;
    } else {
      skipped++;
    }
  }
  
  console.log(`\n✓ Done. Copied: ${copied}, Skipped: ${skipped}`);
}

main();
