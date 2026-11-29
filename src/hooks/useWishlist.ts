import { useEffect, useState } from 'react';
const KEY = 'roamly-wishlist';
/** Isolated, device-local wishlist; no remote account is implied. */
export function useWishlist() {
  const [saved, setSaved] = useState<string[]>([]);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const read = () => {
      try { const data: unknown = JSON.parse(localStorage.getItem(KEY) ?? '[]'); setSaved(Array.isArray(data) ? data.filter((v): v is string => typeof v === 'string') : []); } catch { setSaved([]); }
      setLoaded(true);
    };
    read(); window.addEventListener('storage', read); window.addEventListener('roamly-wishlist', read);
    return () => { window.removeEventListener('storage', read); window.removeEventListener('roamly-wishlist', read); };
  }, []);
  const toggle = (id: string) => {
    const next = saved.includes(id) ? saved.filter(v => v !== id) : [...saved, id];
    setSaved(next);
    try { localStorage.setItem(KEY, JSON.stringify(next)); window.dispatchEvent(new Event('roamly-wishlist')); } catch { /* Saving remains available in memory if storage is blocked. */ }
  };
  return { saved, toggle, loaded };
}
