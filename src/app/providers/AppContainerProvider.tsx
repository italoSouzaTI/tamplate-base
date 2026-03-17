import { createContext, useContext, useMemo } from 'react';

import type { AppContainer } from '../../infra/di/container';
import { createContainer } from '../../infra/di/createContainer';

const AppContainerContext = createContext<AppContainer | null>(null);

export function AppContainerProvider(props: {
  children: React.ReactNode;
  container?: AppContainer;
}) {
  const container = useMemo(() => props.container ?? createContainer(), [props.container]);
  return (
    <AppContainerContext.Provider value={container}>{props.children}</AppContainerContext.Provider>
  );
}

export function useAppContainer(): AppContainer {
  const ctx = useContext(AppContainerContext);
  if (!ctx) throw new Error('useAppContainer must be used within AppContainerProvider');
  return ctx;
}
