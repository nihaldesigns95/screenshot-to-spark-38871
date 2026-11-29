import earth from '@/assets/earth-fallback.png.asset.json';
export function GlobeFallback({ loading = false }: { loading?: boolean }) {
  return <div className="globe-fallback"><img src={earth.url} alt="Earth, centred on Asia and the Indian Ocean" />{loading && <span className="loading-earth" role="status">Connecting you to the world…</span>}</div>;
}
