// ============================================
// Core Types for DealerApps
// ============================================

// Grid Types (re-exported from grid.ts) - FilterClause, FilterOperator, etc are defined there
export * from './grid';

// Import for local use
import type { FilterClause } from './grid';

// API Query Types
export interface QueryParams {
  column?: string[];
  filter?: FilterClause[];
  sort?: string[];
  offset?: number;
  limit?: number;
  param?: Record<string, unknown>;
  search?: string;
  searchFields?: string[];
}

// FilterValue for legacy compatibility
export type FilterValue = string | number | boolean | null | (string | number)[];

// API Error Types
export interface ApiErrorResponse {
  error: true;
  code: string;
  message: string;
  field?: string;
  errors?: Array<{ field: string; message: string }>;
}

// Auth Types
export interface User {
  user_id: string;
  name: string;
  login: string;
  photo_sha?: string;
  password_change_required?: "Y" | "N";
}

export interface Filial {
  id: string;
  name: string;
  photo_sha?: string;
  color?: string;
  name_en?: string;
}

export interface MenuItem {
  id: string;
  parent_id: string;
  name: string;
  order_no: string;
  url?: string;
  children?: MenuItem[];
}

export interface MenuGroup {
  id: string;
  name: string;
  menus: MenuItem[];
}

export interface Project {
  code: string;
  name: string;
  intro_form: string;
  filials: Array<[string, string, string, string, string]>;
  menus: Array<[string, string, string, string]>;
  [filialId: string]: any; // Filial-specific form data
}

export interface SessionData {
  user: User;
  lang_code: string;
  biruni_langs: Record<string, string>;
  projects: Project[];
}

export interface AuthState {
  user: User | null;
  filial: Filial | null;
  filials: Filial[];
  menus: MenuItem[];
  auths: Record<string, boolean>;
  notifications: Notification[];
  biruni_langs: Record<string, string>;
}

export interface LoginRequest {
  login: string;
  password: string;
  filial_id?: string;
}

export interface LoginResponse {
  user: User;
  filial: Filial;
  filials: Filial[];
  menus: MenuGroup[];
  auths: Record<string, boolean>;
}

// Session Types
export interface SessionInfo {
  si: {
    user: User;
    filialName: string;
    notifications: Notification[];
  };
}

export interface Notification {
  id: number;
  title: string;
  time: string;
  read: boolean;
}

// File Types
export interface FileUploadResponse {
  sha: string;
  name: string;
  size: number;
  type: string;
}

// Common Entity Types
export interface BaseEntity {
  id: number;
  created_at?: string;
  modified_at?: string;
  created_by?: number;
  modified_by?: number;
}

// Form Types
export interface FormState {
  isLoading: boolean;
  isSubmitting: boolean;
  isDirty: boolean;
  errors: Record<string, string>;
}

export interface PaginationState {
  page: number;
  limit: number;
  total: number;
}

// Translation Types
export type Locale = "en" | "ru" | "uz";

export interface TranslationFile {
  [key: string]: string | TranslationFile;
}
