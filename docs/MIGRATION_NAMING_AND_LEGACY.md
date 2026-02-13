# Migration: Naming Conventions and Legacy File Inconsistencies

## Problem

Conversion is complicated by **inconsistent naming** in the legacy codebase: some developers did not name HTML files according to a single convention. Examples from `carsale/page/form/`:

- **Typos**: `accaount_reference.html` (account), `intetior_color_list.html` (interior), `directordealer_list.html` (missing underscore)
- **Backups/duplicates**: `dealer_list_BK.html`, `model_list — копия.html`, `distribution — копия.html` (Cyrillic "копия" = copy)
- **Inconsistent patterns**: `leads.html` vs `lead.html`, `order2.html`, `tmc_list_list.html`, `tmc_list_dealer.html`
- **Menu URL vs file name**: The URL from m$session (e.g. `ap/dealer_list`) may not match the actual filename if the backend was configured with a different name or the file was renamed

If we derive the Next.js form path purely from the HTML filename, we get wrong or duplicate registry keys and broken menu links.

---

## Strategy: Menu URL as Source of Truth

1. **Canonical form path = menu URL**  
   The form path used in the Next.js registry and routing (e.g. `ap/dealer_list`) must come from **m$session menu data** (the `url` field), not from the HTML file name. That way the sidebar and backend stay in sync.

2. **Explicit mapping: menu URL → legacy HTML file**  
   Because filenames are inconsistent, maintain a **mapping file** that says which legacy file corresponds to which form path:
   - **Form path** (menu URL, e.g. `ap/account_reference`) → **Legacy file** (e.g. `ap/accaount_reference.html`)
   - Use this in the parser: when generating config for `ap/account_reference`, the script reads `ap/accaount_reference.html` and writes `config/forms/ap/account_reference.ts` (correct spelling).
   - New Next.js files always use the **canonical** path (from the menu), so naming is consistent going forward.

3. **Strict naming for new system**  
   In the Next.js app, enforce a single convention so future devs don’t repeat the problem:
   - **Module**: lowercase, one word (e.g. `ap`, `core`, `prt`)
   - **Form name**: lowercase, snake_case, suffix by type: `*_list`, `*_view`, `*_audit`, or base name for edit (e.g. `dealer_list`, `order_view`, `order`)
   - **Config file**: `config/forms/{module}/{formName}.ts` (e.g. `config/forms/ap/dealer_list.ts`)
   - **No** typos, spaces, Cyrillic, or duplicate/backup suffixes (`_BK`, `_copy`, etc.) in the **form path** or **config filename**.

---

## Mapping File Format

Keep a single mapping (e.g. `scripts/form-path-mapping.json` or `config/form-path-mapping.json`) used by the parser and optionally by docs/tooling:

```json
{
  "ap/account_reference": "ap/accaount_reference.html",
  "ap/interior_color_list": "ap/intetior_color_list.html",
  "ap/director_dealer_list": "ap/directordealer_list.html"
}
```

- **Key** = canonical form path (matches menu URL, used as registry key and file path under `config/forms/`).
- **Value** = path to legacy HTML file relative to `carsale/page/form/`.

Rules:

- If the menu URL is `ap/dealer_list` and the file is `ap/dealer_list.html`, no entry is needed (parser assumes `{module}/{formName}.html` by default).
- If the file name differs (typo, different naming), add an entry so the parser knows which HTML to read and still outputs the canonical path.
- Ignore backup/duplicate files (e.g. `_BK`, `копия`) in the mapping; point only to the file that should be converted.

---

## Parser Behavior

1. **Input**: Form path (e.g. from `--form=ap/account_reference`) or list of paths from a menu snapshot.
2. **Resolve HTML file**:  
   - If mapping exists for that form path, use the mapped HTML file.  
   - Else assume `{module}/{formName}.html` (e.g. `ap/account_reference.html`).
3. **Output**: Always generate `config/forms/{module}/{formName}.ts` using the **canonical form path**, not the HTML filename. So we get `account_reference` (correct) even though the source file is `accaount_reference.html`.

This keeps the Next.js codebase consistently named while still parsing legacy files that are not.

---

## Discovery Script (Optional)

A small script can help build the mapping:

1. **List menu URLs**: From m$session response (or a saved JSON), collect all menu `url` values (e.g. `ap/dealer_list`, `ap/order_view`).
2. **List legacy files**: Scan `carsale/page/form/**/*.html` (e.g. all `*_list.html` for list pages).
3. **Report**:
   - Menu URLs with **no matching file** (e.g. expected `ap/account_reference.html` but missing) → candidate for mapping or fix in backend.
   - Files with **no menu URL** (e.g. backups, deprecated pages) → skip or map to a canonical path if it’s the real page.
   - **Normalized fuzzy match**: e.g. `ap/accaount_reference.html` → suggest mapping to `ap/account_reference` if that menu exists. Human approves and adds to mapping file.

This gives a checklist and reduces manual guessing when naming was inconsistent.

---

## Summary

| Concern | Approach |
|--------|----------|
| Legacy filenames wrong or inconsistent | Menu URL = canonical form path; mapping file maps form path → legacy HTML |
| Parser output | Always use canonical path for generated config file and registry key |
| New system | Strict convention: lowercase, snake_case, `*_list` / `*_view` / `*_audit` / base name; document in developer guide |
| Finding mismatches | Optional discovery script: menu URLs vs files, suggest mapping entries |

This way conversion is driven by **menu structure** and **explicit mapping**, not by unreliable HTML filenames, and the new codebase stays consistently named.

---

## Do Not Compile at Once: Custom Functions

### Problem

Many legacy HTML files contain **custom functions** (e.g. custom logic in `<script type="biruni">` blocks, non-standard `page.ctrl` / `page.init` code, custom directives, or business rules). Auto-generating config for all forms in one run would:

- Produce incomplete or wrong configs for pages that rely on custom logic
- Overwrite or conflict with manually written configs
- Make it hard to review and fix each form

So we **do not compile (generate) everything at once**.

### Strategy: Opt-In Generation Only

1. **No batch compile**  
   The parser must **not** run over all `*_list.html` files and emit configs in a single run. Do **not** have a default mode that generates the entire `config/forms/` tree from the whole legacy form folder.

2. **Generate only when explicitly requested**  
   - **Per form**: e.g. `npx tsx scripts/parse-html-forms.ts --form=ap/dealer_list` → generate only `config/forms/ap/dealer_list.ts`.  
   - **Per module**: e.g. `--module=ap` only for forms listed in a **whitelist** (see below), not every file in `ap/`.  
   - **Whitelist**: Maintain a list of form paths that are **safe to generate** (no custom logic, or custom logic has been moved out). The parser generates only for forms in this list when running with `--module` or `--batch`. No "generate all" without a whitelist.

3. **Forms with custom functions**  
   - **Option A**: Exclude from codegen. Add them to a **manual-only** list; their config is written and maintained by hand in `config/forms/{module}/{formName}.ts`.  
   - **Option B**: Generate once as a **stub/skeleton** (columns + basic schema from b-grid), then a developer fills in custom behavior (actions, filters, hooks) manually. The parser does not overwrite that file again unless the dev explicitly re-runs for that form and then re-applies custom code.

4. **Overwrite policy**  
   - **Default**: Parser does **not** overwrite an existing `config/forms/{module}/{formName}.ts` unless a flag is set (e.g. `--overwrite`). That way manual edits and custom logic are preserved.  
   - **Whitelist + overwrite**: Only forms on the "safe to regenerate" list can be overwritten; others require manual merge or stub-then-edit.

### Whitelist / Manual-Only Files

Keep a small config (e.g. next to the mapping file):

- **Whitelist** (e.g. `scripts/generate-whitelist.json`): form paths that are allowed for batch or per-module generation because they have no (or minimal) custom logic.  
  Example: `["ap/color_list", "ap/bank_list"]`.

- **Manual-only** (e.g. same file or `scripts/manual-forms.json`): form paths that must **never** be auto-generated; config is written and updated only by hand.  
  Example: `["ap/order_list", "ap/contract_view"]` (complex custom logic).

Parser behavior:

- `--form=ap/dealer_list`: generate only that form (subject to overwrite policy).  
- `--module=ap`: generate only forms in the whitelist that belong to module `ap`; skip manual-only and forms not in whitelist.  
- No global "generate all" that ignores whitelist/manual-only.

### Summary

| Concern | Approach |
|--------|----------|
| Do not compile at once | No batch generation of all forms; generate per-form or per-module with whitelist only |
| Custom functions in legacy | Mark as manual-only or generate stub once, then dev adds custom logic by hand |
| Overwrite | Do not overwrite existing config by default; use `--overwrite` only when intended |
| Safe to generate | Maintain whitelist; parser generates only for listed forms when running batch/module mode |

This keeps generated configs correct and avoids overwriting custom logic.
