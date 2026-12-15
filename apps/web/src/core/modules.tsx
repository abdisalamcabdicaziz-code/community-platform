import React from 'react';

export interface PlatformModule {
  id: string;
  name: string;
  path: string;
  enabled: boolean;
  icon?: React.ReactNode;
}

export const REGISTERED_MODULES: PlatformModule[] = [];

export function getEnabledModules(
  modules: PlatformModule[] = REGISTERED_MODULES
): PlatformModule[] {
  return modules.filter((mod) => mod.enabled);
}
