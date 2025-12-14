'use client';

/**
 * Client Wrapper - Évite les erreurs d'hydration SSR
 * Utilise un fallback invisible pour éviter le flash
 */

import { useState, useEffect, ReactNode } from 'react';

interface ClientWrapperProps {
  children: ReactNode;
}

export function ClientWrapper({ children }: ClientWrapperProps) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Render invisible placeholder during SSR to avoid layout shift
  // The key is to match the expected layout structure
  if (!isMounted) {
    return <div className="min-h-screen" />;
  }

  return <>{children}</>;
}
