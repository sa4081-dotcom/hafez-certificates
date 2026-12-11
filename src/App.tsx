import React, { useEffect, useRef, useState } from 'react';
import { toPng } from 'html-to-image';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  FileDown,
  Printer,
  Share2,
  X,
} from 'lucide-react';
import {
  CERTIFICATE_CANVAS_HEIGHT,
  CERTIFICATE_CANVAS_WIDTH,
  CertificateSheet,
} from './components/CertificateSheet';
import { StudioSidebar, StudioTab } from './components/StudioSidebar';
import {
  CertificateData,
  DEFAULT_CERTIFICATE_DATA,
} from './types/certificate';
import {
  ExportedPdfResult,
  exportCertificateToPdf,
} from './utils/exportPdf';

const STORAGE_KEY_DATA = 'hafiz_certificate_data_v1';
const STORAGE_KEY_BATCH = 'hafiz_certificate_batch_v1';

export default function App() {
  const [data, setData] = useState<CertificateData>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_DATA);
      if (saved) {
        return { ...DEFAULT_CERTIFICATE_DATA, ...JSON.parse(saved) };
      }
    } catch {
      // Ignore storage read errors
    }
    return DEFAULT_CERTIFICATE_DATA;
  });

  const [batchStudents, setBatchStudents] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_BATCH);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // Ignore storage read errors
    }
    return [];
  });

  const [activeTab, setActiveTab] = useState<StudioTab>('details');
  const [selectedBatchIndex, setSelectedBatchIndex] = useState<number | null>(
    null,
  );
  const [printMode, setPrintMode] = useState<'single' | 'batch'>('single');
  const [isExporting, setIsExporting] = useState(false);
  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const [pdfError, setPdfError] = useState<string | null>(null);
  const [exportedPdf, setExportedPdf] = useState<ExportedPdfResult | null>(
    null,
  );
  const [copiedText, setCopiedText] = useState(false);

  const previewContainerRef = useRef<HTMLDivElement>(null);
  const exportSheetRef = useRef<HTMLDivElement>(null);
  const [previewScale, setPreviewScale] = useState(0.75);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_DATA, JSON.stringify(data));
    } catch {
      // Ignore storage write errors
    }
  }, [data]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_BATCH, JSON.stringify(batchStudents));
    } catch {
      // Ignore storage write errors
    }
  }, [batchStudents]);

  // Responsive ResizeObserver scaling for exact A4 aspect ratio preservation
  useEffect(() => {
    const el = previewContainerRef.current;
    if (!el) return;

    const updateScale = () => {
      const availableWidth = el.clientWidth;
      if (availableWidth > 0) {
        const nextScale = Math.min(1, availableWidth / CERTIFICATE_CANVAS_WIDTH);
        setPreviewScale(nextScale);
      }
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleUpdateData = (patch: Partial<CertificateData>) => {
    setData((prev) => ({ ...prev, ...patch }));
  };

  const handleResetPhrase = () => {
    setData((prev) => ({
      ...prev,
      title: DEFAULT_CERTIFICATE_DATA.title,
      bismillah: DEFAULT_CERTIFICATE_DATA.bismillah,
      associationHeader: DEFAULT_CERTIFICATE_DATA.associationHeader,
      introLine: DEFAULT_CERTIFICATE_DATA.introLine,
      circlePrefix: DEFAULT_CERTIFICATE_DATA.circlePrefix,
      circleName: DEFAULT_CERTIFICATE_DATA.circleName,
      achievementLine: DEFAULT_CERTIFICATE_DATA.achievementLine,
      closingLine: DEFAULT_CERTIFICATE_DATA.closingLine,
    }));
  };

  const activeStudentName =
    selectedBatchIndex !== null && batchStudents[selectedBatchIndex]
      ? batchStudents[selectedBatchIndex]
      : data.studentName;

  useEffect(() => {
    const handleAfterPrint = () => {
      document.body.classList.remove('batch-print');
    };
    window.addEventListener('afterprint', handleAfterPrint);
    return () => window.removeEventListener('afterprint', handleAfterPrint);
  }, []);

  const handlePrintSingle = () => {
    document.body.classList.remove('batch-print');
    setPrintMode('single');
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        window.print();
      });
    });
  };

  const handlePrintBatch = () => {
    if (batchStudents.length === 0) return;
    if (batchStudents.length > 1) {
      document.body.classList.add('batch-print');
    } else {
      document.body.classList.remove('batch-print');
    }
    setPrintMode('batch');
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        window.print();
      });
    });
  };

  useEffect(() => {
    return () => {
      if (exportedPdf?.blobUrl) {
        URL.revokeObjectURL(exportedPdf.blobUrl);
      }
    };
  }, [exportedPdf]);

  const handleExportPdf = async () => {
    if (!exportSheetRef.current || isExportingPdf) return;
    setIsExportingPdf(true);
    setPdfError(null);
    try {
      const studentForName = data.leaveBlankForHandwriting
        ? ''
        : activeStudentName;
      const result = await exportCertificateToPdf(
        exportSheetRef.current,
        studentForName,
      );
      setExportedPdf((prev) => {
        if (prev?.blobUrl) {
          URL.revokeObjectURL(prev.blobUrl);
        }
        return result;
      });
    } catch (err) {
      setPdfError(
        err instanceof Error
          ? err.message
          : 'حدث خطأ أثناء إنشاء ملف PDF، يرجى المحاولة مرة أخرى.',
      );
    } finally {
      setIsExportingPdf(false);
    }
  };

  const handleSharePdf = async () => {
    if (!exportedPdf) return;
    try {
      const file = new File([exportedPdf.blob], exportedPdf.filename, {
        type: 'application/pdf',
      });
      if (
        typeof navigator.share === 'function' &&
        (!navigator.canShare || navigator.canShare({ files: [file] }))
      ) {
        await navigator.share({
          files: [file],
          title: exportedPdf.filename,
        });
        return;
      }
    } catch {
      // Fallback to opening blob URL below if user didn't cancel
    }
    window.open(exportedPdf.blobUrl, '_blank', 'noopener,noreferrer');
  };

  const handleDownloadPng = async () => {
    if (!exportSheetRef.current || isExporting) return;
    setIsExporting(true);
    try {
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }
      const dataUrl = await toPng(exportSheetRef.current, {
        width: CERTIFICATE_CANVAS_WIDTH,
        height: CERTIFICATE_CANVAS_HEIGHT,
        pixelRatio: 2.5,
        cacheBust: true,
      });
      const link = document.createElement('a');
      const cleanName = activeStudentName.trim()
        ? activeStudentName.trim().replace(/\s+/g, '_')
        : 'شهادة_انجاز_وتميز';
      link.download = `${cleanName}.png`;
      link.href = dataUrl;
      link.click();
    } finally {
      setIsExporting(false);
    }
  };

  const handleCopyText = async () => {
    const studentText =
      !data.leaveBlankForHandwriting && activeStudentName.trim()
        ? activeStudentName.trim()
        : '.....................';
    const fullText = [
      data.title,
      '',
      `${data.introLine} ${studentText}`,
      `${data.circlePrefix} ( ${data.circleName} )`,
      data.achievementLine,
      data.closingLine,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(fullText);
      setCopiedText(true);
      setTimeout(() => setCopiedText(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const scaledHeight = Math.round(CERTIFICATE_CANVAS_HEIGHT * previewScale);

  return (
    <>
      <div className="min-h-screen flex flex-col bg-[#F6F4EE] text-[#1C1917] no-print">
        {/* Clean 3-Zone Top Bar */}
        <header className="bg-white border-b border-stone-200">
          <div className="max-w-[1440px] mx-auto px-6 py-3.5 flex items-center justify-between gap-8">
            {/* Zone 1: Single-line Brand Title */}
            <span className="text-lg font-bold tracking-tight text-[#0F4C3A] whitespace-nowrap shrink-0">
              منصة شهادات حافظ
            </span>

            {/* Zone 2: Single-line Navigation Links */}
            <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-stone-600">
              <button
                type="button"
                onClick={() => setActiveTab('details')}
                className={`whitespace-nowrap shrink-0 transition-colors hover:text-stone-900 ${
                  activeTab === 'details'
                    ? 'text-[#0F4C3A] underline underline-offset-8 decoration-2'
                    : ''
                }`}
              >
                بيانات الطالب
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('design')}
                className={`whitespace-nowrap shrink-0 transition-colors hover:text-stone-900 ${
                  activeTab === 'design'
                    ? 'text-[#0F4C3A] underline underline-offset-8 decoration-2'
                    : ''
                }`}
              >
                المظهر والإطار
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('batch')}
                className={`whitespace-nowrap shrink-0 transition-colors hover:text-stone-900 ${
                  activeTab === 'batch'
                    ? 'text-[#0F4C3A] underline underline-offset-8 decoration-2'
                    : ''
                }`}
              >
                الإصدار الجماعي
              </button>
              <button
                type="button"
                onClick={handleResetPhrase}
                className="whitespace-nowrap shrink-0 transition-colors hover:text-stone-900"
              >
                استعادة الصياغة
              </button>
            </nav>

            {/* Zone 3: Print & PDF Export Actions */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleExportPdf}
                disabled={isExportingPdf}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#0F4C3A] bg-white border border-[#0F4C3A] rounded-lg hover:bg-[#0F4C3A]/5 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0"
              >
                <FileDown className="w-4 h-4" />
                <span>{isExportingPdf ? 'جاري التصدير...' : 'تصدير PDF'}</span>
              </button>
              <button
                type="button"
                onClick={handlePrintSingle}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#0F4C3A] rounded-lg hover:bg-[#0B3A2C] transition-colors whitespace-nowrap shrink-0"
              >
                <Printer className="w-4 h-4" />
                <span>طباعة الشهادة</span>
              </button>
            </div>
          </div>
        </header>

        {/* Main Studio Workspace */}
        <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 py-6">
          {/* Editorial Intro Strip */}
          <div className="mb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-stone-900 text-balance">
                شهادة إنجاز وتميز — جمعية تحفيظ القرآن الكريم بوادي حلي
              </h1>
              <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-stone-500">
                <span>مقاس A4 أفقي</span>
                <span aria-hidden="true">·</span>
                <span>حلقة {data.circleName}</span>
                <span aria-hidden="true">·</span>
                <span>المسار الألماسي</span>
              </div>
            </div>

            {/* Export & Copy Action Bar */}
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleCopyText}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-stone-700 bg-white border border-stone-300 rounded-lg hover:bg-stone-50 transition-colors whitespace-nowrap shrink-0"
              >
                {copiedText ? (
                  <Check className="w-3.5 h-3.5 text-[#0F4C3A]" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                <span>{copiedText ? 'تم نسخ النص' : 'نسخ نص الشهادة'}</span>
              </button>
              <button
                type="button"
                onClick={handleDownloadPng}
                disabled={isExporting}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-stone-900 bg-white border border-stone-300 rounded-lg hover:bg-stone-50 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="w-3.5 h-3.5" />
                <span>
                  {isExporting ? 'جاري التجهيز...' : 'تحميل صورة PNG'}
                </span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[360px_1fr] gap-6 items-start">
            {/* Controls Column */}
            <StudioSidebar
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              data={data}
              onChange={handleUpdateData}
              onResetPhrase={handleResetPhrase}
              batchStudents={batchStudents}
              setBatchStudents={setBatchStudents}
              selectedBatchIndex={selectedBatchIndex}
              setSelectedBatchIndex={setSelectedBatchIndex}
              onPrintBatch={handlePrintBatch}
            />

            {/* Certificate Canvas Stage */}
            <section className="bg-[#EBE7DD] border border-stone-300/80 rounded-xl p-4 sm:p-6">
              {pdfError && (
                <div className="mb-3 flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800">
                  <span>{pdfError}</span>
                  <button
                    type="button"
                    onClick={() => setPdfError(null)}
                    aria-label="إغلاق التنبيه"
                    className="text-red-600 hover:text-red-900"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}

              {exportedPdf && (
                <div className="mb-3 flex flex-wrap items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg bg-white border border-stone-200 text-xs text-stone-700">
                  <span className="font-medium text-stone-900 truncate max-w-[320px]">
                    تم تجهيز الملف: {exportedPdf.filename}
                  </span>
                  <div className="flex items-center gap-2 shrink-0">
                    <a
                      href={exportedPdf.blobUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#0F4C3A] text-white font-medium hover:bg-[#0B3A2C] transition-colors whitespace-nowrap"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>معاينة / فتح PDF</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleSharePdf}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-stone-100 text-stone-800 font-medium hover:bg-stone-200 transition-colors whitespace-nowrap"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                      <span>حفظ / مشاركة</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setExportedPdf(null)}
                      aria-label="إغلاق"
                      className="p-1 text-stone-400 hover:text-stone-700"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}

              {selectedBatchIndex !== null && batchStudents[selectedBatchIndex] && (
                <div className="mb-3 flex items-center justify-between text-xs text-stone-600">
                  <span className="tabular-nums">
                    معاينة الطالب رقم {selectedBatchIndex + 1} من{' '}
                    {batchStudents.length}:{' '}
                    <strong className="text-stone-900">
                      {batchStudents[selectedBatchIndex]}
                    </strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedBatchIndex(null)}
                    className="text-[#0F4C3A] font-medium hover:underline"
                  >
                    العودة للتحرير الفردي
                  </button>
                </div>
              )}

              <div
                ref={previewContainerRef}
                className="w-full flex justify-center overflow-hidden"
                style={{ height: `${scaledHeight}px` }}
              >
                <div
                  className="origin-top shadow-[0_14px_40px_rgba(28,25,23,0.12)]"
                  style={{
                    width: `${CERTIFICATE_CANVAS_WIDTH}px`,
                    height: `${CERTIFICATE_CANVAS_HEIGHT}px`,
                    transform: `scale(${previewScale})`,
                  }}
                >
                  <CertificateSheet
                    data={data}
                    studentNameOverride={
                      selectedBatchIndex !== null
                        ? batchStudents[selectedBatchIndex]
                        : undefined
                    }
                  />
                </div>
              </div>
            </section>
          </div>
        </main>

        {/* Quiet Attribution Footer */}
        <footer className="border-t border-stone-200/80 bg-white/70">
          <div className="max-w-[1440px] mx-auto px-6 py-4 flex flex-col items-center justify-center gap-1 text-center text-xs text-stone-600">
            <span className="font-semibold text-stone-800">
              إعداد الأستاذ سليمان علي المحمودي
            </span>
            <span dir="ltr" className="text-stone-600">
              Prepared by Suliman Ali Almahmudi
            </span>
            <a
              href="mailto:Sa4081@gmail.com"
              dir="ltr"
              className="text-[#0F4C3A] font-medium hover:underline"
            >
              Sa4081@gmail.com
            </a>
          </div>
        </footer>
      </div>

      {/* Unscaled Offscreen Target for High-DPI PNG & PDF Export */}
      <div
        id="certificate-pdf-wrapper"
        className="fixed -left-[9999px] top-0 pointer-events-none no-print"
        aria-hidden="true"
      >
        <CertificateSheet
          sheetRef={exportSheetRef}
          data={data}
          studentNameOverride={
            selectedBatchIndex !== null
              ? batchStudents[selectedBatchIndex]
              : undefined
          }
        />
      </div>

      {/* Exact A4 Landscape Print Container */}
      <div className="hidden print-only-container">
        {printMode === 'batch' && batchStudents.length > 0 ? (
          batchStudents.map((student, idx) => (
            <div
              key={`${student}-${idx}`}
              className={`print-page ${
                idx < batchStudents.length - 1 ? 'print-page-break' : ''
              }`}
            >
              <CertificateSheet data={data} studentNameOverride={student} />
            </div>
          ))
        ) : (
          <div className="print-page">
            <CertificateSheet
              data={data}
              studentNameOverride={
                selectedBatchIndex !== null
                  ? batchStudents[selectedBatchIndex]
                  : undefined
              }
            />
          </div>
        )}
      </div>
    </>
  );
}
