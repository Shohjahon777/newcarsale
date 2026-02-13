'use client';

/**
 * CustomizationSync
 *
 * Ensures customization store values are applied to the DOM.
 * Runs on mount and whenever customization state changes.
 *
 * Without this, applyToDOM only runs on user interaction (e.g. changing a setting).
 * On first visit or when rehydration is delayed, CSS variables would stay at defaults.
 */

import { useEffect } from 'react';
import { useCustomizationStore } from '@/stores/customization';

export function CustomizationSync() {
  const applyToDOM = useCustomizationStore((state) => state.applyToDOM);

  useEffect(() => {
    applyToDOM();
  }, [applyToDOM]);

  // Re-apply when any customization value changes (persist may hydrate async)
  const colorPreset = useCustomizationStore((state) => state.colorPreset);
  const sidebarStyle = useCustomizationStore((state) => state.sidebarStyle);
  const sidebarWidth = useCustomizationStore((state) => state.sidebarWidth);
  const sidebarCollapsed = useCustomizationStore((state) => state.sidebarCollapsed);
  const density = useCustomizationStore((state) => state.density);
  const fontScale = useCustomizationStore((state) => state.fontScale);
  const borderRadius = useCustomizationStore((state) => state.borderRadius);
  const backgroundImage = useCustomizationStore((state) => state.backgroundImage);
  const backgroundOpacity = useCustomizationStore((state) => state.backgroundOpacity);
  const enableAnimations = useCustomizationStore((state) => state.enableAnimations);
  const animationSpeed = useCustomizationStore((state) => state.animationSpeed);

  useEffect(() => {
    applyToDOM();
  }, [
    applyToDOM,
    colorPreset,
    sidebarStyle,
    sidebarWidth,
    sidebarCollapsed,
    density,
    fontScale,
    borderRadius,
    backgroundImage,
    backgroundOpacity,
    enableAnimations,
    animationSpeed,
  ]);

  return null;
}
