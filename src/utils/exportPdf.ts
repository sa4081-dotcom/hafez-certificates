import {
  CERTIFICATE_CANVAS_HEIGHT,
  CERTIFICATE_CANVAS_WIDTH,
} from '../components/CertificateSheet';

interface Html2PdfWorker {
  set: (opt: Record<string, unknown>) => Html2PdfWorker;
  from: (el: HTMLElement) => Html2PdfWorker;
  toPdf: () => Html2PdfWorker;
  get: <T = unknown>(key: string) => Promise<T>;
}

interface JsPdfInstance {
  internal: {
    getNumberOfPages: () => number;
  };
  deletePage: (page: number) => void;
  output: (type: 'blob' | 'arraybuffer') => Blob | ArrayBuffer;
}

declare global {
  interface Window {
    html2pdf?: () => Html2PdfWorker;
  }
}

const CDN_URLS = [
  'https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js',
  'https://cdn.jsdelivr.net/npm/html2pdf.js@0.10.1/dist/html2pdf.bundle.min.js',
];

function loadScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${src}"]`);
    if (existing) {
      if (window.html2pdf) {
        resolve();
        return;
      }
      existing.addEventListener('load', () => resolve(), { once: true });
      existing.addEventListener('error', () => reject(new Error('CDN load failed')), {
        once: true,
      });
      return;
    }

    const script = document.createElement('script');
    script.src = src;
    script.crossOrigin = 'anonymous';
    script.referrerPolicy = 'no-referrer';
    script.onload = () => resolve();
    script.onerror = () => reject(new Error(`Failed to load ${src}`));
    document.head.appendChild(script);
  });
}

async function ensureHtml2Pdf(): Promise<() => Html2PdfWorker> {
  if (typeof window.html2pdf === 'function') {
    return window.html2pdf;
  }
  for (const url of CDN_URLS) {
    try {
      await loadScript(url);
      if (typeof window.html2pdf === 'function') {
        return window.html2pdf;
      }
    } catch {
      // Try next CDN mirror
    }
  }
  throw new Error('تعذر تحميل مكتبة تصدير PDF من الشبكة');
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
  sourceElement: HTMLElement,
  studentName: string,
): Promise<ExportedPdfResult> {
  const html2pdfFactory = await ensureHtml2Pdf();

  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  // Wait for all images inside the certificate to finish decoding
  const imgs = Array.from(sourceElement.querySelectorAll('img'));
  await Promise.all(
    imgs.map((img) => {
      if (img.complete) return Promise.resolve();
      return new Promise<void>((resolve) => {
        img.addEventListener('load', () => resolve(), { once: true });
        img.addEventListener('error', () => resolve(), { once: true });
      });
    }),
  );

  const filename = buildCertificatePdfFilename(studentName);

  // Target pixel size slightly under 297mm x 210mm (at 96dpi: 1122.52 x 793.70)
  // so html2pdf never overflows onto a blank second page.
  const targetWidth = CERTIFICATE_CANVAS_WIDTH - 1; // 1122px (~296.86mm)
  const targetHeight = CERTIFICATE_CANVAS_HEIGHT - 1; // 793px (~209.81mm)

  const options = {
    margin: 0,
    filename,
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: {
      scale: 3,
      useCORS: true,
      backgroundColor: '#ffffff',
      width: targetWidth,
      height: targetHeight,
      windowWidth: targetWidth,
      windowHeight: targetHeight,
      scrollX: 0,
      scrollY: 0,
      logging: false,
      onclone: (clonedDoc: Document) => {
        // Override Tailwind v4 oklch/oklab defaults inside cloned DOM so html2canvas never throws
        const safeStyle = clonedDoc.createElement('style');
        safeStyle.textContent = `
          html, body {
            margin: 0 !important;
            padding: 0 !important;
            background: #ffffff !important;
            color: #1c1917 !important;
          }
          #certificate-pdf-wrapper,
          #certificate-pdf-wrapper * {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
            --tw-shadow-color: transparent !important;
            --tw-ring-color: transparent !important;
            --tw-ring-offset-color: transparent !important;
            outline-color: transparent !important;
          }
        `;
        clonedDoc.head.appendChild(safeStyle);

        // Hide app UI in cloned doc and place certificate cleanly at (0, 0)
        Array.from(clonedDoc.body.children).forEach((child) => {
          const el = child as HTMLElement;
          if (el.id !== 'certificate-pdf-wrapper') {
            el.style.display = 'none';
          }
        });

        const wrapper = clonedDoc.getElementById('certificate-pdf-wrapper');
        if (wrapper) {
          wrapper.style.position = 'fixed';
          wrapper.style.left = '0';
          wrapper.style.top = '0';
          wrapper.style.width = `${targetWidth}px`;
          wrapper.style.height = `${targetHeight}px`;
          wrapper.style.margin = '0';
          wrapper.style.padding = '0';
          wrapper.style.overflow = 'hidden';
          wrapper.style.zIndex = '99999';
          wrapper.style.visibility = 'visible';
          wrapper.style.opacity = '1';

          const sheet = wrapper.firstElementChild as HTMLElement | null;
          if (sheet) {
            sheet.style.position = 'absolute';
            sheet.style.left = '0';
            sheet.style.top = '0';
            sheet.style.transform = `scale(${targetWidth / CERTIFICATE_CANVAS_WIDTH})`;
            sheet.style.transformOrigin = 'top left';
          }
        }
      },
    },
    jsPDF: {
      unit: 'mm',
      format: 'a4',
      orientation: 'landscape',
    },
    pagebreak: { mode: ['avoid-all'] },
  };

  const pdf = await html2pdfFactory()
    .set(options)
    .from(sourceElement)
    .toPdf()
    .get<JsPdfInstance>('pdf');

  // Guarantee strictly 1 page
  while (pdf.internal.getNumberOfPages() > 1) {
    pdf.deletePage(pdf.internal.getNumberOfPages());
  }

  const arrayBuffer = pdf.output('arraybuffer') as ArrayBuffer;
  const blob = new Blob([arrayBuffer], { type: 'application/pdf' });
  const blobUrl = URL.createObjectURL(blob);
  const ios = isIosDevice();

  // Trigger standard download (works on desktop and Safari iOS 15+)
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
