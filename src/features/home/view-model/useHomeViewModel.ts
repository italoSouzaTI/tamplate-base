import { useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';

import { useAppContainer } from '../../../app/providers/AppContainerProvider';

export function useHomeViewModel() {
  const { greetingRepository } = useAppContainer();

  const query = useQuery({
    queryKey: ['home', 'greeting'],
    queryFn: () => greetingRepository.getGreeting(),
  });

  const state = useMemo(() => {
    if (query.isLoading) return { status: 'loading' as const };
    if (query.isError)
      return {
        status: 'error' as const,
        message: query.error instanceof Error ? query.error.message : String(query.error),
      };
    if (query.data) return { status: 'ready' as const, message: query.data.message };
    return { status: 'idle' as const };
  }, [query.data, query.error, query.isError, query.isLoading]);

  return useMemo(() => ({ state, actions: { reload: query.refetch } }), [query.refetch, state]);
}
