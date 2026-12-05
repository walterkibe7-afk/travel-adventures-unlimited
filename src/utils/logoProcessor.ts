const LOGO_SOURCE_PATH = '/assets/aistudio/Kudu_head_line_art_4f2a7a0b_de55c6c0.jpg';

const cache = new Map<string, string>();
const pending = new Map<string, Promise<string>>();

export function getTransparentKuduLogo(tint: 'dark' | 'light' = 'dark'): Promise<string> {
  const key = tint;
  const cached = cache.get(key);
  if (cached) return Promise.resolve(cached);

  const existingPromise = pending.get(key);
  if (existingPromise) return existingPromise;

  const p = new Promise<string>((resolve) => {
    if (typeof window === 'undefined') {
      resolve(LOGO_SOURCE_PATH);
      return;
    }

    const img = new Image();
    img.onload = () => {
      try {
        const w = img.naturalWidth;
        const h = img.naturalHeight;
        const off = document.createElement('canvas');
        off.width = w;
        off.height = h;
        const ctx = off.getContext('2d');
        if (!ctx) {
          resolve(LOGO_SOURCE_PATH);
          return;
        }
        ctx.drawImage(img, 0, 0);
        const imgData = ctx.getImageData(0, 0, w, h);
        const d = imgData.data;

        let minX = w;
        let minY = h;
        let maxX = -1;
        let maxY = -1;

        for (let y = 0; y < h; y++) {
          for (let x = 0; x < w; x++) {
            const i = (y * w + x) * 4;
            const lum = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
            const alpha = lum >= 220 ? 0 : lum <= 75 ? 255 : Math.round(((220 - lum) / 145) * 255);
            d[i + 3] = alpha;
            if (alpha > 12) {
              if (x < minX) minX = x;
              if (y < minY) minY = y;
              if (x > maxX) maxX = x;
              if (y > maxY) maxY = y;
            }
          }
        }

        if (maxX < minX || maxY < minY) {
          resolve(LOGO_SOURCE_PATH);
          return;
        }

        const pad = 4;
        minX = Math.max(0, minX - pad);
        minY = Math.max(0, minY - pad);
        maxX = Math.min(w - 1, maxX + pad);
        maxY = Math.min(h - 1, maxY + pad);
        const cw = maxX - minX + 1;
        const ch = maxY - minY + 1;

        const out = document.createElement('canvas');
        out.width = cw;
        out.height = ch;
        const octx = out.getContext('2d');
        if (!octx) {
          resolve(LOGO_SOURCE_PATH);
          return;
        }

        const [r, g, b] = tint === 'light' ? [255, 255, 255] : [31, 25, 24];
        const cropped = octx.createImageData(cw, ch);
        const cd = cropped.data;
        for (let y = 0; y < ch; y++) {
          for (let x = 0; x < cw; x++) {
            const si = ((minY + y) * w + (minX + x)) * 4;
            const di = (y * cw + x) * 4;
            cd[di] = r;
            cd[di + 1] = g;
            cd[di + 2] = b;
            cd[di + 3] = d[si + 3];
          }
        }
        octx.putImageData(cropped, 0, 0);
        const dataUrl = out.toDataURL('image/png');
        cache.set(key, dataUrl);
        resolve(dataUrl);
      } catch {
        resolve(LOGO_SOURCE_PATH);
      }
    };
    img.onerror = () => resolve(LOGO_SOURCE_PATH);
    img.src = LOGO_SOURCE_PATH;
  });

  pending.set(key, p);
  return p;
}
