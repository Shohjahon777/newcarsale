/**
 * Authentication API utilities
 */

import { apiPost, apiPostForRedirect } from "./client";
import type { LoginRequest, SessionData } from "@/types";

/**
 * Login to the application
 * 
 * The backend expects form-urlencoded data: login=xxx&password=xxx
 * Note: The backend returns a redirect URL on success, not JSON.
 */
export async function login(credentials: LoginRequest): Promise<string> {
  console.log('[Auth] Login attempt', { login: credentials.login });
  
  // Send as form data (application/x-www-form-urlencoded)
  const formData = new URLSearchParams();
  formData.append('login', credentials.login);
  formData.append('password', credentials.password);
  
  const response = await fetch('/b/core/s$logon', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    credentials: 'include',
    body: formData.toString(),
  });
  
  const text = await response.text();
  console.log('[Auth] Login response:', text.substring(0, 100));
  
  if (!response.ok) {
    throw new Error(text.trim() || `Login failed: ${response.status}`);
  }
  
  // Check for error messages in response
  const trimmedText = text.trim();
  if (trimmedText.includes('Неправильный') || 
      trimmedText.includes('ошибка') || 
      trimmedText.includes('error') ||
      trimmedText.includes('Error')) {
    throw new Error(trimmedText);
  }
  
  return text;
}

/**
 * Get full session data (filials, menus, permissions)
 * 
 * Biruni format: { p: {}, d: {} }
 */
export async function getSessionData(): Promise<SessionData> {
  const payload = {
    p: {},
    d: {},
  };
  return await apiPost<SessionData>("core/m$session", payload);
}

/**
 * Logout from the application
 * 
 * Biruni format: { p: {}, d: {} }
 */
export async function logout(): Promise<void> {
  try {
    const payload = { p: {}, d: {} };
    await apiPostForRedirect("core/s$logout", payload);
  } catch {
    // Ignore errors on logout
  }
}

/**
 * Get remaining session time in seconds
 * Returns -1 if session is expired
 */
export async function getSessionInfo(): Promise<number> {
  try {
    const response = await fetch("/util/session_info", {
      credentials: "include",
    });
    
    if (!response.ok) {
      return -1;
    }
    
    const text = await response.text();
    return parseInt(text, 10);
  } catch {
    return -1;
  }
}

/**
 * Change password
 * 
 * Biruni format: { p: {}, d: { old_password, new_password } }
 */
export async function changePassword(
  oldPassword: string,
  newPassword: string
): Promise<void> {
  const payload = {
    p: {},
    d: {
      old_password: oldPassword,
      new_password: newPassword,
    },
  };
  await apiPostForRedirect("core/s$change_password", payload);
}

/**
 * Switch to a different filial (branch)
 * 
 * Biruni format: { p: {}, d: { filial_id } }
 */
export async function switchFilial(filialId: number): Promise<void> {
  const payload = {
    p: {},
    d: { filial_id: filialId },
  };
  await apiPostForRedirect("core/s$switch_filial", payload);
}
