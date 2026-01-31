/**
 * Authentication API utilities
 */

import { apiPost, apiPostForRedirect } from "./client";
import type { LoginRequest, SessionData } from "@/types";

/**
 * Login to the application
 * 
 * Biruni format for login: { p: {}, d: { login, password } }
 * Note: The backend returns a redirect URL on success, not JSON.
 */
export async function login(credentials: LoginRequest): Promise<string> {
  const payload = {
    p: {},
    d: credentials,
  };
  console.log('[Auth] Login attempt', { login: credentials.login });
  const redirectUrl = await apiPostForRedirect("core/s$logon", payload);
  return redirectUrl;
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
