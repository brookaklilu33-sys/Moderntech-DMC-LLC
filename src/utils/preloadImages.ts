/**
 * Quietly warms the browser cache for below-the-fold responsive images strictly
 * AFTER the initial page load finishes and the main thread is idle.
 * Skips warming when the visitor has Data Saver enabled or is on a 2G link.
 */
interface NetworkInfo {
  saveData?: boolean;
  effectiveType?: string;
}

const MOBILE_WARM_QUEUE: string[] = [
  '/img/hotel-sheraton-480.webp',
  '/img/hotel-skylight-480.webp',
  '/img/hotel-hilton-480.webp',
  '/img/hotel-hyatt-480.webp',
  '/img/fleet-land-cruiser-640.webp',
  '/img/fleet-prado-480.webp',
  '/img/fleet-sedan-480.webp',
  '/img/fleet-hiace-480.webp',
  '/img/fleet-coaster-480.webp',
  '/img/driver-personal-640.webp',
  '/img/flights-lounge-640.webp',
  '/img/conference-hall-640.webp',
  '/img/districts/bole-airport-400.webp',
  '/img/districts/bole-district-400.webp',
  '/img/districts/kazanchis-400.webp',
  '/img/districts/uneca-400.webp',
  '/img/districts/meskel-square-400.webp',
  '/img/districts/convention-centre-400.webp',
  '/img/districts/national-museum-400.webp',
  '/img/districts/diplomatic-area-400.webp',
];

const DESKTOP_WARM_QUEUE: string[] = [
  '/img/hotel-sheraton.webp',
  '/img/hotel-skylight.webp',
  '/img/hotel-hilton.webp',
  '/img/hotel-hyatt.webp',
  '/img/fleet-land-cruiser.webp',
  '/img/fleet-prado.webp',
  '/img/fleet-sedan.webp',
  '/img/fleet-hiace.webp',
  '/img/fleet-coaster.webp',
  '/img/driver-personal.webp',
  '/img/flights-lounge.webp',
  '/img/conference-hall.webp',
  '/img/districts/bole-airport-400.webp',
  '/img/districts/bole-district-400.webp',
  '/img/districts/kazanchis-400.webp',
  '/img/districts/uneca-400.webp',
  '/img/districts/meskel-square-400.webp',
  '/img/districts/convention-centre-400.webp',
  '/img/districts/national-museum-400.webp',
  '/img/districts/diplomatic-area-400.webp',
];

let warmed = false;

export function scheduleIdleImageWarmup(): void {
  if (typeof window === 'undefined' || warmed) return;
  warmed = true;

  const nav = navigator as Navigator & { connection?: NetworkInfo };
  const conn = nav.connection;
  if (conn?.saveData || conn?.effectiveType === 'slow-2g' || conn?.effectiveType === '2g') {
    return;
  }

  const startWarming = () => {
    const isNarrow = window.innerWidth < 768;
    const urls = isNarrow ? MOBILE_WARM_QUEUE : DESKTOP_WARM_QUEUE;
    let index = 0;

    const loadBatch = () => {
      const batch = urls.slice(index, index + 3);
      index += 3;
      for (const url of batch) {
        const img = new Image();
        img.decoding = 'async';
        img.src = url;
      }
      if (index < urls.length) {
        scheduleNext();
      }
    };

    const scheduleNext = () => {
      const idleWin = window as Window & {
        requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      };
      if (typeof idleWin.requestIdleCallback === 'function') {
        idleWin.requestIdleCallback(loadBatch, { timeout: 2200 });
      } else {
        globalThis.setTimeout(loadBatch, 280);
      }
    };

    scheduleNext();
  };

  if (document.readyState === 'complete') {
    window.setTimeout(startWarming, 350);
  } else {
    window.addEventListener(
      'load',
      () => {
        window.setTimeout(startWarming, 350);
      },
      { once: true }
    );
  }
}
