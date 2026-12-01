import { useEffect, useState } from 'react';

export type OfflineStatus = 'checking' | 'caching' | 'ready' | 'unsupported';

export function useServiceWorkerStatus(): OfflineStatus {
  const [status, setStatus] = useState<OfflineStatus>(() => {
    if (typeof window === 'undefined' || !('serviceWorker' in navigator)) {
      return 'unsupported';
    }
    return 'checking';
  });

  useEffect(() => {
    if (!('serviceWorker' in navigator)) {
      setStatus('unsupported');
      return;
    }

    let cancelled = false;

    const markReadyIfCached = async () => {
      try {
        if (!('caches' in window)) return;
        const cacheNames = await window.caches.keys();
        const guideCaches = cacheNames.filter((name) =>
          name.startsWith('chandigarh-guide-'),
        );
        if (guideCaches.length === 0) return;

        for (const name of guideCaches) {
          const cache = await window.caches.open(name);
          const keys = await cache.keys();
          if (keys.length > 0 && !cancelled) {
            setStatus('ready');
            return;
          }
        }
      } catch {
        // Cache inspection can fail in restricted browsing contexts; rely on SW events.
      }
    };

    const handleMessage = (event: MessageEvent) => {
      const data = event.data as { type?: string; ready?: boolean } | undefined;
      if (!data) return;
      if (data.type === 'SW_OFFLINE_READY') {
        if (!cancelled) setStatus('ready');
      } else if (data.type === 'SW_OFFLINE_STATUS' && data.ready) {
        if (!cancelled) setStatus('ready');
      }
    };

    const handleControllerChange = () => {
      if (!cancelled) {
        setStatus('ready');
      }
    };

    navigator.serviceWorker.addEventListener('message', handleMessage);
    navigator.serviceWorker.addEventListener(
      'controllerchange',
      handleControllerChange,
    );

    const registerSw = async () => {
      try {
        if (!import.meta.env.PROD) {
          // Keep dev mode free of cache-first interception, while checking if preview cache exists.
          await markReadyIfCached();
          if (!cancelled) {
            setStatus((prev) => (prev === 'ready' ? 'ready' : 'checking'));
          }
          return;
        }

        const registration = await navigator.serviceWorker.register('/sw.js', {
          scope: '/',
        });

        if (registration.active && registration.active.state === 'activated') {
          await markReadyIfCached();
          registration.active.postMessage({ type: 'CHECK_OFFLINE_READY' });
          if (!cancelled) {
            setStatus('ready');
          }
        } else {
          if (!cancelled) setStatus('caching');
        }

        const trackWorker = (worker: ServiceWorker | null) => {
          if (!worker) return;
          worker.addEventListener('statechange', () => {
            if (worker.state === 'activated' && !cancelled) {
              setStatus('ready');
            }
          });
        };

        trackWorker(registration.installing);
        trackWorker(registration.waiting);

        registration.addEventListener('updatefound', () => {
          trackWorker(registration.installing);
        });

        await navigator.serviceWorker.ready;
        await markReadyIfCached();
        if (!cancelled) {
          setStatus('ready');
        }
      } catch {
        if (!cancelled) {
          setStatus('unsupported');
        }
      }
    };

    void registerSw();

    return () => {
      cancelled = true;
      navigator.serviceWorker.removeEventListener('message', handleMessage);
      navigator.serviceWorker.removeEventListener(
        'controllerchange',
        handleControllerChange,
      );
    };
  }, []);

  return status;
}
