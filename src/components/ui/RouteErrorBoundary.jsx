import React, { useEffect } from 'react';
import { useRouteError } from 'react-router-dom';

export default function RouteErrorBoundary() {
  const error = useRouteError();
  const errorMsg = String(error?.message || error?.stack || error || '');

  if (typeof window !== 'undefined' && error) {
    console.error('RouteErrorBoundary intercepted error:', error);
  }

  const isChunkLoadError =
    errorMsg.includes('dynamically imported module') ||
    errorMsg.includes('Failed to fetch') ||
    errorMsg.includes('Loading chunk') ||
    errorMsg.includes('CSS chunk') ||
    error?.name === 'ChunkLoadError';

  useEffect(() => {
    if (isChunkLoadError && typeof window !== 'undefined') {
      const key = 'chunk_route_reload_ts';
      const lastReload = window.sessionStorage.getItem(key);
      const now = Date.now();
      if (!lastReload || now - Number(lastReload) > 15000) {
        window.sessionStorage.setItem(key, String(now));
        window.location.reload();
      }
    }
  }, [isChunkLoadError]);

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-white text-black">
      <div className="max-w-md w-full bg-white border border-black p-8 rounded-[6px] text-center space-y-4">
        <div className="w-12 h-12 mx-auto border border-black bg-black text-white flex items-center justify-center font-sans text-lg">
          !
        </div>
        <h2 className="font-display text-2xl font-bold uppercase text-black">
          {isChunkLoadError ? 'New Update Available' : 'Page Error'}
        </h2>
        <p className="text-sm text-[#525252] leading-relaxed">
          {isChunkLoadError
            ? 'A new version of Zarko Sportswear has been published. Refresh to load the latest catalog.'
            : 'We encountered an error loading this route. Please refresh the page.'}
        </p>
        {!isChunkLoadError && errorMsg && (
          <div className="p-3 bg-[#F5F5F5] border border-[#E5E5E5] text-left text-xs text-black font-sans overflow-auto max-h-32">
            {errorMsg}
          </div>
        )}
        <button
          type="button"
          onClick={() => {
            if (typeof window !== 'undefined') {
              window.sessionStorage.clear();
              window.location.reload();
            }
          }}
          className="w-full py-3 px-6 rounded-[6px] bg-black text-white border border-black hover:bg-white hover:text-black font-sans text-xs font-semibold uppercase tracking-widest transition-colors cursor-pointer"
        >
          Refresh Now
        </button>
      </div>
    </div>
  );
}
