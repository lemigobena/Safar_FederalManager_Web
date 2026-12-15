import { useCallback, useEffect, useState } from 'react';

export type LoadState<T> = { phase: 'loading' } | { phase: 'failed' } | { phase: 'ready'; data: T };

/**
 * Loads data when the page opens. `retry` starts over with the loading message;
 * `refresh` reloads quietly after a change. `load` must be a stable function.
 */
export function useLoad<T>(load: () => Promise<T>) {
  const [state, setState] = useState<LoadState<T>>({ phase: 'loading' });
  const [request, setRequest] = useState(0);

  useEffect(() => {
    let active = true;
    load().then(
      (data) => active && setState({ phase: 'ready', data }),
      () => active && setState({ phase: 'failed' }),
    );
    return () => {
      active = false;
    };
  }, [load, request]);

  const refresh = useCallback(() => setRequest((n) => n + 1), []);
  const retry = useCallback(() => {
    setState({ phase: 'loading' });
    refresh();
  }, [refresh]);

  return { state, retry, refresh };
}
