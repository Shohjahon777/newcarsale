/**
 * Forms Index
 * 
 * Central export point for all form configurations.
 * Re-exports module forms and the combined registry.
 */

// Module exports
export * from './ap';
export * from './core';
export * from './prt';

// Shared utilities
export * from './shared';

// Registry
export { FORM_REGISTRY, getFormConfig, hasFormConfig, getRegisteredForms, getFormsByModule } from './registry';
