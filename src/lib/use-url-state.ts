import { useSearchParams } from 'react-router-dom';

/** Keeps a flat set of string filters/state in the URL's query string. */
export function useUrlState<T extends Record<string, string>>(defaults: T) {
  const [searchParams, setSearchParams] = useSearchParams();

  const state = { ...defaults };
  for (const key of Object.keys(defaults) as (keyof T)[]) {
    const raw = searchParams.get(key as string);
    if (raw !== null) state[key] = raw as T[keyof T];
  }

  const setState = (patch: Partial<T>) => {
    const next = new URLSearchParams(searchParams);
    for (const key of Object.keys(patch) as (keyof T)[]) {
      const value = patch[key];
      if (value === undefined || value === '' || value === defaults[key]) next.delete(key as string);
      else next.set(key as string, String(value));
    }
    setSearchParams(next, { replace: true });
  };

  return [state, setState] as const;
}
