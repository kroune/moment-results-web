import { useEffect, useState } from 'react';

export type Route =
  | { name: 'list' }
  | { name: 'participant'; id: number; tab: 'feed' | 'data' }
  | { name: 'not-found' };

export function parseRoute(hash: string): Route {
  const path = hash.replace(/^#/, '').replace(/^\//, '').split('?')[0];
  if (!path || path === 'participants') return { name: 'list' };
  const match = /^participants\/(\d+)(?:\/(feed|data))?$/.exec(path);
  if (match) return { name: 'participant', id: Number(match[1]), tab: match[2] === 'data' ? 'data' : 'feed' };
  return { name: 'not-found' };
}

export function useRoute(): Route {
  const [hash, setHash] = useState(() => window.location.hash);
  useEffect(() => {
    if (!window.location.hash) window.history.replaceState(null, '', '#/participants');
    const onHashChange = () => setHash(window.location.hash);
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);
  return parseRoute(hash || window.location.hash);
}
