import { toPng } from 'html-to-image';
import {
  CERTIFICATE_CANVAS_HEIGHT,
  CERTIFICATE_CANVAS_WIDTH,
} from '../components/CertificateSheet';

interface JsPdfConstructor {
  new (options: {
    orientation: 'landscape' | 'portrait';
    unit: 'mm' | 'pt' | 'px';
    format: string | [number, number];
  }): {
    addImage: (
      imageData: string,
      format: 'PNG' | 'JPEG',
      x: number,
      y: number,
      width: number,
      height: number,
    ) => void;
    output: (type: 'blob' | 'arraybuffer') => Blob | ArrayBuffer;
  };
}

declare global {
  interface Window {
    jspdf?: {
      jsPDF?: JsPdfConstructor;
    };
  }
}

const JSPDF_CDN_URLS = [
  'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js',
  'https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js',
];

function loadScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${src}"]`);
    if (existing) {
      if (window.jspdf?.jsPDF) {
        resolve();
        return;
      }
      existing.addEventListener('load', () => resolve(), { once: true });
      existing.addEventListener(
        'error',
        () => reject(new Error('تعذر تحميل مكتبة jsPDF')),
        { once: true },
      );
      return;
    }

    const script = document.createElement('script');
    script.src = src;
    script.crossOrigin = 'anonymous';
    script.referrerPolicy = 'no-referrer';
    script.onload = () => resolve();
    script.onerror = () => reject(new Error(`تعذر تحميل ${src}`));
    document.head.appendChild(script);
  });
}

async function ensureJsPdf(): Promise<JsPdfConstructor> {
  if (window.jspdf?.jsPDF) {
    return window.jspdf.jsPDF;
  }
  for (const url of JSPDF_CDN_URLS) {
    try {
      await loadScript(url);
      if (window.jspdf?.jsPDF) {
        return window.jspdf.jsPDF;
      }
    } catch {
      // Try next CDN mirror
    }
  }
  throw new Error('تعذر تحميل مكتبة إنشاء ملفات PDF. يرجى التحقق من الاتصال بالإنترنت.');
}

export function isIosDevice(): boolean {
  if (typeof navigator === 'undefined') return false;
  return (
    /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  );
}

export function buildCertificatePdfFilename(studentName: string): string {
  const cleanName = studentName
    .trim()
    .replace(/[\\/:*?"<>|]/g, '')
    .replace(/\s+/g, ' ');
  return cleanName ? `شهادة - ${cleanName}.pdf` : 'شهادة - انجاز وتميز.pdf';
}

export interface ExportedPdfResult {
  blobUrl: string;
  blob: Blob;
  filename: string;
  isIOS: boolean;
}

export async function exportCertificateToPdf(
  certificateElement: HTMLElement,
  studentName: string,
): Promise<ExportedPdfResult> {
  const JsPDF = await ensureJsPdf();

  // 1. Ensure Arabic web fonts are completely loaded
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  // 2. Ensure certificate element is visible and scrolled into view
  certificateElement.scrollIntoView({
    behavior: 'auto',
    block: 'center',
    inline: 'center',
  });

  // 3. Ensure all images inside the certificate are loaded
  const imgs = Array.from(certificateElement.querySelectorAll('img'));
  await Promise.all(
    imgs.map((img) => {
      if (img.complete) return Promise.resolve();
      return new Promise<void>((resolve) => {
        img.addEventListener('load', () => resolve(), { once: true });
        img.addEventListener('error', () => resolve(), { once: true });
      });
    }),
  );

  // Give browser one paint frame after scrollIntoView
  await new Promise<void>((resolve) =>
    requestAnimationFrame(() => resolve()),
  );

  const ios = isIosDevice();
  const pngOptions = {
    width: CERTIFICATE_CANVAS_WIDTH,
    height: CERTIFICATE_CANVAS_HEIGHT,
    pixelRatio: 2,
    backgroundColor: '#ffffff',
    cacheBust: true,
    style: {
      transform: 'none',
      margin: '0',
    },
  };

  // Warm-up pass on iOS Safari so WebKit rasterizes embedded fonts & images reliably
  if (ios) {
    try {
      await toPng(certificateElement, { ...pngOptions, pixelRatio: 1 });
    } catch {
      // Proceed to full render
    }
  }

  // 4. Render crisp PNG using html-to-image (avoids html2canvas oklch limitations)
  const dataUrl = await toPng(certificateElement, pngOptions);

  if (!dataUrl || !dataUrl.startsWith('data:image/png')) {
    throw new Error('فشل التقاط صورة الشهادة لإنشاء ملف PDF.');
  }

  // 5. Place into a single exact A4 Landscape PDF (297mm x 210mm)
  const pdf = new JsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4',
  });

  pdf.addImage(dataUrl, 'PNG', 0, 0, 297, 210);

  const filename = buildCertificatePdfFilename(studentName);
  const arrayBuffer = pdf.output('arraybuffer') as ArrayBuffer;
  const blob = new Blob([arrayBuffer], { type: 'application/pdf' });
  const blobUrl = URL.createObjectURL(blob);

  // Trigger download cleanly
  const link = document.createElement('a');
  link.href = blobUrl;
  link.download = filename;
  link.rel = 'noopener noreferrer';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  return {
    blobUrl,
    blob,
    filename,
    isIOS: ios,
  };
}
