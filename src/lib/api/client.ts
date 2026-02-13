/**
 * API Client for DealerApps
 * 
 * Handles all communication with the existing Tomcat/Java backend.
 * Uses the same request/response formats as the legacy AngularJS app.
 */

import type { QueryParams, QueryResponse, ApiErrorResponse } from "@/types";

const API_BASE = "/b";

/**
 * Get the current filial ID from localStorage
 */
function getFilialId(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('selected_filial_id');
}

/**
 * Build headers for API requests
 * Includes filial_id if available
 */
function buildHeaders(): HeadersInit {
  const headers: HeadersInit = {
    "Content-Type": "application/json",
  };
  
  const filialId = getFilialId();
  if (filialId) {
    headers["filial_id"] = filialId;
  }
  
  return headers;
}

// Custom error class for API errors
export class ApiError extends Error {
  code: string;
  field?: string;
  errors?: Array<{ field: string; message: string }>;

  constructor(data: ApiErrorResponse) {
    super(data.message);
    this.name = "ApiError";
    this.code = data.code;
    this.field = data.field;
    this.errors = data.errors;
  }
}

/**
 * Check if a string is valid JSON
 */
function isJsonString(str: string): boolean {
  if (!str || str.trim().length === 0) return false;
  const firstChar = str.trim()[0];
  // JSON must start with { or [ or " or number or boolean keywords
  return firstChar === '{' || firstChar === '[' || firstChar === '"' || 
         /^[-0-9]/.test(str.trim()) || 
         str.trim() === 'true' || str.trim() === 'false' || str.trim() === 'null';
}

/**
 * Make a POST request to the API
 * 
 * Note: Some endpoints (like login) return a redirect URL instead of JSON.
 * This function handles both cases.
 */
export async function apiPost<T>(path: string, data?: unknown): Promise<T> {
  const response = await fetch(`${API_BASE}/${path}`, {
    method: "POST",
    headers: buildHeaders(),
    credentials: "include", // Include session cookie
    body: data ? JSON.stringify(data) : undefined,
  });

  // Handle authentication errors
  if (response.status === 401) {
    // Session expired - redirect to login, but only if not already on login page
    if (typeof window !== "undefined" && !window.location.pathname.includes('/login')) {
      window.location.href = "/login?expired=true";
    }
    throw new Error("Session expired");
  }

  // Handle other HTTP errors
  if (!response.ok) {
    throw new Error(`API Error: ${response.status} ${response.statusText}`);
  }

  // Get response as text first to check content type
  const text = await response.text();
  
  // If empty response, return empty object
  if (!text || text.trim().length === 0) {
    return {} as T;
  }
  
  // Check if response is JSON
  if (isJsonString(text)) {
    const result = JSON.parse(text);
    
    // Handle API-level errors (business logic errors)
    if (result.error) {
      throw new ApiError(result);
    }
    
    return result as T;
  }
  
  // Response is not JSON (likely a redirect URL or plain text)
  // Return it wrapped in an object with a special key
  return { _redirectUrl: text, _rawResponse: text } as T;
}

/**
 * Make a POST request expecting a redirect URL response (like login)
 */
export async function apiPostForRedirect(path: string, data?: unknown): Promise<string> {
  const url = `${API_BASE}/${path}`;
  
  console.log(`[API] POST ${url}`, data);
  
  const response = await fetch(url, {
    method: "POST",
    headers: buildHeaders(),
    credentials: "include",
    body: data ? JSON.stringify(data) : undefined,
  });

  console.log(`[API] Response status: ${response.status}`);

  // Get response text
  const text = await response.text();
  console.log(`[API] Response text:`, text.substring(0, 200));

  if (!response.ok) {
    console.error(`[API] Error response:`, text);
    throw new Error(text.trim() || `API Error: ${response.status} ${response.statusText}`);
  }

  // Check if response contains error messages (Biruni returns 200 with error text)
  // Error messages typically contain newlines or specific error keywords
  const trimmedText = text.trim();
  if (trimmedText.includes('Неправильный') || 
      trimmedText.includes('ошибка') || 
      trimmedText.includes('error') ||
      trimmedText.includes('Error')) {
    console.error(`[API] Business error:`, trimmedText);
    throw new Error(trimmedText);
  }

  return text;
}

/**
 * Raw response format from Biruni backend table endpoints
 * Data is returned as 2D array where each row is an array of values
 */
interface RawQueryResponse {
  count: number;
  data: unknown[][];
}

/**
 * Make a query request (specialized POST with query parameters)
 * 
 * The Biruni backend expects payload in format:
 * {
 *   p: { column, filter, sort, offset, limit, ... },  // Query parameters
 *   d: { ... }  // Additional data (usually empty for queries)
 * }
 * 
 * The Biruni backend returns table data as a 2D array where:
 * - Each row is an array of values
 * - Column order matches the 'column' parameter in the request
 * 
 * This function transforms the 2D array into an array of objects
 * using the provided column names for mapping.
 * 
 * @param path - API endpoint path (e.g., 'ap/dealer_list&table')
 * @param params - Query parameters including columns, filters, etc.
 * @param columnNames - Optional column names for 2D array to object mapping.
 *                      If provided, transforms [[val1, val2], ...] to [{col1: val1, col2: val2}, ...]
 * @param data - Optional additional data to send in the 'd' object
 */
export async function apiQuery<T = unknown[]>(
  path: string,
  params: QueryParams,
  columnNames?: string[],
  data?: Record<string, unknown>
): Promise<QueryResponse<T>> {
  // Wrap in Biruni format: { p: params, d: data }
  const payload = {
    p: {
      column: params.column || [],
      filter: params.filter || [],
      sort: params.sort || [],
      offset: params.offset ?? 0,
      limit: params.limit ?? 20,
      ...(params.search && { search: params.search }),
      ...(params.searchFields && { search_fields: params.searchFields }),
      ...(params.param && { param: params.param }),
    },
    d: data || {},
  };
  
  console.log(`[API Query] POST ${path}`, payload);
  
  const response = await apiPost<RawQueryResponse>(path, payload);
  
  // If columnNames provided and data is 2D array, transform to objects
  if (columnNames && columnNames.length > 0 && Array.isArray(response.data)) {
    // Check if data is actually a 2D array (array of arrays)
    const isArrayOfArrays = response.data.length === 0 || Array.isArray(response.data[0]);
    
    if (isArrayOfArrays) {
      const transformedData = response.data.map((row: unknown[]) => {
        const obj: Record<string, unknown> = {};
        columnNames.forEach((col, idx) => {
          obj[col] = row[idx];
        });
        return obj;
      });
      
      return {
        column: columnNames,
        data: transformedData as T[],
        count: response.count,
        offset: params.offset || 0,
        limit: params.limit || 20,
      };
    }
  }
  
  // Return as-is if no transformation needed (already objects or no column names)
  return response as unknown as QueryResponse<T>;
}

/**
 * Get data for editing (form load)
 * 
 * Biruni format: { p: { id }, d: {} }
 */
export async function apiEdit<T>(path: string, id: number | string): Promise<T> {
  const payload = {
    p: { id },
    d: {},
  };
  console.log(`[API Edit] POST ${path}$edit`, payload);
  return apiPost<T>(`${path}$edit`, payload);
}

/**
 * Save data (create or update)
 * 
 * Biruni format: { p: {}, d: { ...formData } }
 */
export async function apiSave<T, R = { id: number }>(
  path: string,
  data: T,
  params?: Record<string, unknown>
): Promise<R> {
  const payload = {
    p: params || {},
    d: data,
  };
  console.log(`[API Save] POST ${path}$save`, payload);
  return apiPost<R>(`${path}$save`, payload);
}

/**
 * Delete record(s)
 * 
 * Biruni format: { p: { ids: [...] }, d: {} }
 */
export async function apiDelete(
  path: string,
  ids: number | number[]
): Promise<void> {
  const idsArray = Array.isArray(ids) ? ids : [ids];
  const payload = {
    p: { ids: idsArray },
    d: {},
  };
  console.log(`[API Delete] POST ${path}$delete`, payload);
  await apiPost(`${path}$delete`, payload);
}

// ============================================================================
// Model (Form Permissions) API
// ============================================================================

/**
 * Parsed action from the &model response
 */
export interface ModalAction {
  /** Action key (e.g., 'add', 'edit', 'delete', 'import', custom keys) */
  key: string;
  /** Display title for the action button */
  title: string;
  /** URI for dialog/redirect actions (empty string if server-side POST) */
  uri: string;
  /** Action type: 'S' = server POST, 'D' = dialog, 'R' = replace page, 'C' = clear & open */
  type: string;
}

/**
 * Parsed &model response
 */
export interface ModalResponse {
  /** Form path */
  form: string;
  /** Page title from server */
  title: string;
  /** Form mode */
  mode: string;
  /** Parsed action definitions */
  actions: ModalAction[];
  /** Whether user is filial head */
  isHead: boolean;
  /** Whether user is filial (not head) */
  isFilial: boolean;
  /** Whether the form is a favorite */
  isFavorite: boolean;
  /** Page model data (third element of response array) */
  model: unknown;
  /** Raw metadata from server */
  raw: Record<string, unknown>;
}

/**
 * Convert columnar actions format to array of action objects.
 *
 * Biruni &model returns actions as a matrix (array of arrays):
 *   actions[0] = keys array
 *   actions[1] = titles array
 *   actions[2] = URIs array
 *   actions[3] = types array
 *
 * This maps them to [{key, title, uri, type}, ...]
 */
function mapMatrix(columns: unknown[][]): ModalAction[] {
  if (!columns || columns.length < 2) return [];

  const keys = columns[0] || [];
  const titles = columns[1] || [];
  const uris = columns[2] || [];
  const types = columns[3] || [];

  const length = keys.length;
  const result: ModalAction[] = [];

  for (let i = 0; i < length; i++) {
    result.push({
      key: String(keys[i] || ''),
      title: String(titles[i] || ''),
      uri: String(uris[i] || ''),
      type: String(types[i] || ''),
    });
  }

  return result;
}

/**
 * Fetch form permissions and metadata via &model request.
 *
 * The Biruni backend returns: ["(^_^)", { form, title, actions, ... }, pageData]
 * where actions is in columnar format.
 *
 * @param formPath - Form path (e.g., 'ap/color_list', 'ap/remainder_auto')
 */
export async function apiModel(formPath: string): Promise<ModalResponse> {
  const response = await apiPost<unknown[]>(`${formPath}&model`, {
    p: {},
    d: {},
  });

  // Validate response format: ["(^_^)", { ... }, model]
  if (!Array.isArray(response) || response.length < 2 || response[0] !== '(^_^)') {
    console.warn(`[API Model] Unexpected response format for ${formPath}`, response);
    return {
      form: formPath,
      title: '',
      mode: '',
      actions: [],
      isHead: false,
      isFilial: true,
      isFavorite: false,
      model: null,
      raw: {},
    };
  }

  const meta = (response[1] || {}) as Record<string, unknown>;
  const model = response.length > 2 ? response[2] : null;

  // Parse columnar actions into structured objects
  const actions = mapMatrix((meta.actions as unknown[][]) || []);

  return {
    form: String(meta.form || formPath),
    title: String(meta.title || ''),
    mode: String(meta.mode || ''),
    actions,
    isHead: meta.filial_head === 'Y',
    isFilial: meta.filial_head !== 'Y',
    isFavorite: meta.favorite === 'Y',
    model,
    raw: meta,
  };
}

/**
 * Upload a file
 */
export async function uploadFile(file: File): Promise<{ sha: string; name: string; size: number }> {
  const formData = new FormData();
  formData.append("file", file);

  // Build headers for file upload (no Content-Type, let browser set it for FormData)
  const headers: HeadersInit = {};
  const filialId = getFilialId();
  if (filialId) {
    headers["filial_id"] = filialId;
  }

  const response = await fetch("/b/core/mf$file_upload", {
    method: "POST",
    headers,
    credentials: "include",
    body: formData,
  });

  if (!response.ok) {
    throw new Error("File upload failed");
  }

  return response.json();
}

/**
 * Get image URL from SHA
 */
export function getImageUrl(sha: string, width?: number, height?: number): string {
  let url = `/b/core/mf$load_image?sha=${sha}`;
  if (width) url += `&width=${width}`;
  if (height) url += `&height=${height}`;
  return url;
}

/**
 * Get file download URL
 */
export function getDownloadUrl(sha: string): string {
  return `/b/core/mf$file_download?sha=${sha}`;
}

/**
 * API Client object for convenient access
 * Provides a unified interface for all API operations
 */
export const apiClient = {
  post: apiPost,
  query: apiQuery,
  edit: apiEdit,
  save: apiSave,
  delete: apiDelete,
  model: apiModel,
  uploadFile,
  getImageUrl,
  getDownloadUrl,
  exportExcel,
};

/**
 * Export to Excel
 */
export async function exportExcel(
  path: string,
  columns: string[],
  filters: unknown[],
  fileName: string
): Promise<void> {
  const response = await fetch(`/b/${path}$export`, {
    method: "POST",
    headers: buildHeaders(),
    credentials: "include",
    body: JSON.stringify({
      p: {
        column: columns,
        filter: filters,
        export: true,
        fileName,
      },
      d: {},
    }),
  });

  if (!response.ok) {
    throw new Error("Export failed");
  }

  const blob = await response.blob();
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  a.click();
  window.URL.revokeObjectURL(url);
}
