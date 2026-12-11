import React, { useState } from 'react';
import {
  Check,
  FileText,
  Palette,
  Plus,
  Printer,
  RotateCcw,
  Trash2,
  Users,
} from 'lucide-react';
import {
  CERTIFICATE_THEMES,
  CertificateData,
  DEFAULT_CERTIFICATE_DATA,
  FrameStyleId,
  ThemeId,
} from '../types/certificate';

export type StudioTab = 'details' | 'design' | 'batch';

interface StudioSidebarProps {
  activeTab: StudioTab;
  setActiveTab: (tab: StudioTab) => void;
  data: CertificateData;
  onChange: (patch: Partial<CertificateData>) => void;
  onResetPhrase: () => void;
  batchStudents: string[];
  setBatchStudents: React.Dispatch<React.SetStateAction<string[]>>;
  selectedBatchIndex: number | null;
  setSelectedBatchIndex: (index: number | null) => void;
  onPrintBatch: () => void;
}

export const StudioSidebar: React.FC<StudioSidebarProps> = ({
  activeTab,
  setActiveTab,
  data,
  onChange,
  onResetPhrase,
  batchStudents,
  setBatchStudents,
  selectedBatchIndex,
  setSelectedBatchIndex,
  onPrintBatch,
}) => {
  const [showPhraseEditor, setShowPhraseEditor] = useState(false);
  const [batchInput, setBatchInput] = useState('');

  const handleAddBatchStudents = () => {
    const lines = batchInput
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line.length > 0);
    if (lines.length === 0) return;

    setBatchStudents((prev) => [...prev, ...lines]);
    setBatchInput('');
    if (selectedBatchIndex === null) {
      setSelectedBatchIndex(batchStudents.length);
    }
  };

  const handleRemoveStudent = (idx: number) => {
    setBatchStudents((prev) => prev.filter((_, i) => i !== idx));
    if (selectedBatchIndex === idx) {
      setSelectedBatchIndex(null);
    } else if (selectedBatchIndex !== null && selectedBatchIndex > idx) {
      setSelectedBatchIndex(selectedBatchIndex - 1);
    }
  };

  const handleFillSampleName = () => {
    setSelectedBatchIndex(null);
    onChange({
      studentName: 'عبدالله بن محمد بن علي الحلي',
      leaveBlankForHandwriting: false,
    });
  };

  return (
    <aside className="bg-white border border-stone-200 rounded-xl overflow-hidden">
      {/* Segmented Control Tabs */}
      <div className="p-2 bg-stone-100/80 border-b border-stone-200 grid grid-cols-3 gap-1">
        <button
          type="button"
          onClick={() => setActiveTab('details')}
          className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
            activeTab === 'details'
              ? 'bg-white text-stone-900 shadow-xs border border-stone-200/70'
              : 'text-stone-600 hover:text-stone-900'
          }`}
        >
          <FileText className="w-3.5 h-3.5" />
          <span>البيانات</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('design')}
          className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
            activeTab === 'design'
              ? 'bg-white text-stone-900 shadow-xs border border-stone-200/70'
              : 'text-stone-600 hover:text-stone-900'
          }`}
        >
          <Palette className="w-3.5 h-3.5" />
          <span>المظهر</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('batch')}
          className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
            activeTab === 'batch'
              ? 'bg-white text-stone-900 shadow-xs border border-stone-200/70'
              : 'text-stone-600 hover:text-stone-900'
          }`}
        >
          <Users className="w-3.5 h-3.5" />
          <span>الطلاب</span>
          {batchStudents.length > 0 && (
            <span className="text-[11px] text-stone-500 tabular-nums">
              ({batchStudents.length})
            </span>
          )}
        </button>
      </div>

      <div className="p-5 space-y-5">
        {activeTab === 'details' && (
          <>
            {/* Student Name Section */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="student-name-input"
                  className="text-sm font-semibold text-stone-900"
                >
                  اسم الطالب
                </label>
                <button
                  type="button"
                  onClick={handleFillSampleName}
                  className="text-xs font-medium text-[#0F4C3A] hover:underline whitespace-nowrap"
                >
                  إدراج اسم تجريبي
                </button>
              </div>
              <input
                id="student-name-input"
                type="text"
                value={data.studentName}
                disabled={data.leaveBlankForHandwriting}
                onChange={(e) => {
                  setSelectedBatchIndex(null);
                  onChange({ studentName: e.target.value });
                }}
                placeholder="اكتب اسم الطالب الثلاثي أو الرباعي..."
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-stone-300 rounded-lg text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#0F4C3A]/20 focus:border-[#0F4C3A] disabled:bg-stone-50 disabled:text-stone-400"
              />
              <label className="flex items-center gap-2.5 pt-1 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={data.leaveBlankForHandwriting}
                  onChange={(e) =>
                    onChange({ leaveBlankForHandwriting: e.target.checked })
                  }
                  className="h-4 w-4 rounded border-stone-300 text-[#0F4C3A] focus:ring-[#0F4C3A]"
                />
                <span className="text-xs text-stone-600">
                  ترك سطر منقوط فارغ للكتابة اليدوية بعد الطباعة
                </span>
              </label>
            </div>

            <div className="border-t border-stone-100 pt-4 space-y-3">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="circle-name-input"
                  className="text-sm font-semibold text-stone-900"
                >
                  الحلقة والتاريخ
                </label>
                <button
                  type="button"
                  onClick={onResetPhrase}
                  className="inline-flex items-center gap-1 text-xs text-stone-500 hover:text-stone-800 whitespace-nowrap"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>استعادة الصياغة الأصلية</span>
                </button>
              </div>

              <div>
                <label
                  htmlFor="circle-name-input"
                  className="block text-xs text-stone-500 mb-1"
                >
                  اسم الحلقة
                </label>
                <input
                  id="circle-name-input"
                  type="text"
                  value={data.circleName}
                  onChange={(e) => onChange({ circleName: e.target.value })}
                  className="w-full px-3.5 py-2 text-sm bg-white border border-stone-300 rounded-lg text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#0F4C3A]/20 focus:border-[#0F4C3A]"
                />
              </div>

              <div>
                <label
                  htmlFor="date-input"
                  className="block text-xs text-stone-500 mb-1"
                >
                  التاريخ (اختياري — يُترك فارغاً إن لم ترغب بطباعته)
                </label>
                <input
                  id="date-input"
                  type="text"
                  value={data.dateLabel}
                  onChange={(e) => onChange({ dateLabel: e.target.value })}
                  placeholder="مثال: ١٤٤٨/٠٦/١٥ هـ"
                  className="w-full px-3.5 py-2 text-sm bg-white border border-stone-300 rounded-lg text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#0F4C3A]/20 focus:border-[#0F4C3A]"
                />
              </div>
            </div>

            {/* Signatories */}
            <div className="border-t border-stone-100 pt-4 space-y-3">
              <span className="block text-sm font-semibold text-stone-900">
                التوقيعات والختم
              </span>
              <div className="grid grid-cols-1 gap-2.5">
                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label
                      htmlFor="teacher-name"
                      className="block text-xs text-stone-500 mb-1"
                    >
                      {data.teacherTitle}
                    </label>
                    <input
                      id="teacher-name"
                      type="text"
                      value={data.teacherName}
                      onChange={(e) => onChange({ teacherName: e.target.value })}
                      placeholder="اسم المعلم (اختياري)"
                      className="w-full px-3 py-2 text-xs bg-white border border-stone-300 rounded-lg text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#0F4C3A]/20 focus:border-[#0F4C3A]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="supervisor-name"
                      className="block text-xs text-stone-500 mb-1"
                    >
                      {data.supervisorTitle}
                    </label>
                    <input
                      id="supervisor-name"
                      type="text"
                      value={data.supervisorName}
                      onChange={(e) =>
                        onChange({ supervisorName: e.target.value })
                      }
                      placeholder="اسم مدير الحلقة (اختياري)"
                      className="w-full px-3 py-2 text-xs bg-white border border-stone-300 rounded-lg text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#0F4C3A]/20 focus:border-[#0F4C3A]"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="director-name"
                    className="block text-xs text-stone-500 mb-1"
                  >
                    {data.directorTitle}
                  </label>
                  <input
                    id="director-name"
                    type="text"
                    value={data.directorName}
                    onChange={(e) => onChange({ directorName: e.target.value })}
                    placeholder="اسم مدير الجمعية (اختياري)"
                    className="w-full px-3 py-2 text-xs bg-white border border-stone-300 rounded-lg text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#0F4C3A]/20 focus:border-[#0F4C3A]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 pt-1">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={data.showOfficialLogo}
                    onChange={(e) =>
                      onChange({ showOfficialLogo: e.target.checked })
                    }
                    className="h-4 w-4 rounded border-stone-300 text-[#0F4C3A] focus:ring-[#0F4C3A]"
                  />
                  <span className="text-xs text-stone-700">شعار في الأعلى</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={data.showLogoWatermark}
                    onChange={(e) =>
                      onChange({ showLogoWatermark: e.target.checked })
                    }
                    className="h-4 w-4 rounded border-stone-300 text-[#0F4C3A] focus:ring-[#0F4C3A]"
                  />
                  <span className="text-xs text-stone-700">خلفية شفافة للشعار</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={data.showSeal}
                    onChange={(e) => onChange({ showSeal: e.target.checked })}
                    className="h-4 w-4 rounded border-stone-300 text-[#0F4C3A] focus:ring-[#0F4C3A]"
                  />
                  <span className="text-xs text-stone-700">كلمة ختم</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={data.showBismillah}
                    onChange={(e) =>
                      onChange({ showBismillah: e.target.checked })
                    }
                    className="h-4 w-4 rounded border-stone-300 text-[#0F4C3A] focus:ring-[#0F4C3A]"
                  />
                  <span className="text-xs text-stone-700">البسملة</span>
                </label>
              </div>
            </div>

            {/* Optional Advanced Phrase Editing */}
            <div className="border-t border-stone-100 pt-4">
              <button
                type="button"
                onClick={() => setShowPhraseEditor((prev) => !prev)}
                className="flex w-full items-center justify-between text-xs font-medium text-stone-600 hover:text-stone-900"
              >
                <span>تعديل نصوص الصياغة (اختياري)</span>
                <span>{showPhraseEditor ? 'إخفاء' : 'فتح'}</span>
              </button>

              {showPhraseEditor && (
                <div className="mt-3 space-y-2.5">
                  <div>
                    <label className="block text-[11px] text-stone-500 mb-1">
                      عنوان الشهادة
                    </label>
                    <input
                      type="text"
                      value={data.title}
                      onChange={(e) => onChange({ title: e.target.value })}
                      className="w-full px-3 py-1.5 text-xs border border-stone-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-stone-500 mb-1">
                      نص التهنئة الافتتاحي
                    </label>
                    <textarea
                      rows={2}
                      value={data.introLine}
                      onChange={(e) => onChange({ introLine: e.target.value })}
                      className="w-full px-3 py-1.5 text-xs border border-stone-300 rounded-lg resize-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-stone-500 mb-1">
                      سطر التقدير والمسار
                    </label>
                    <input
                      type="text"
                      value={data.achievementLine}
                      onChange={(e) =>
                        onChange({ achievementLine: e.target.value })
                      }
                      className="w-full px-3 py-1.5 text-xs border border-stone-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-stone-500 mb-1">
                      العبارة الختامية
                    </label>
                    <input
                      type="text"
                      value={data.closingLine}
                      onChange={(e) =>
                        onChange({ closingLine: e.target.value })
                      }
                      className="w-full px-3 py-1.5 text-xs border border-stone-300 rounded-lg"
                    />
                  </div>
                </div>
              )}
            </div>
          </>
        )}

        {activeTab === 'design' && (
          <div className="space-y-5">
            {/* Color Palette Selector */}
            <div className="space-y-2.5">
              <span className="block text-sm font-semibold text-stone-900">
                لوحة الألوان الرسمية
              </span>
              <div className="space-y-2">
                {(Object.keys(CERTIFICATE_THEMES) as ThemeId[]).map((key) => {
                  const palette = CERTIFICATE_THEMES[key];
                  const isActive = data.theme === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => onChange({ theme: key })}
                      className={`w-full flex items-center justify-between p-3 rounded-lg border text-right transition-colors ${
                        isActive
                          ? 'border-[#0F4C3A] bg-stone-50'
                          : 'border-stone-200 hover:border-stone-300 bg-white'
                      }`}
                    >
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold text-stone-900">
                            {palette.name}
                          </span>
                          {isActive && (
                            <Check className="w-3.5 h-3.5 text-[#0F4C3A]" />
                          )}
                        </div>
                        <p className="text-xs text-stone-500">
                          {palette.description}
                        </p>
                      </div>
                      <div className="flex items-center gap-1 shrink-0 mr-3">
                        {palette.swatchColors.map((hex, i) => (
                          <span
                            key={i}
                            className="w-4 h-4 rounded-full border border-stone-300"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Frame Ornament Style */}
            <div className="border-t border-stone-100 pt-4 space-y-2.5">
              <span className="block text-sm font-semibold text-stone-900">
                نمط الإطار الزخرفي
              </span>
              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    { id: 'islamic-arabesque', label: 'زخرفة هندسية إسلامية' },
                    { id: 'classic-double', label: 'إطار كلاسيكي مزدوج' },
                  ] as { id: FrameStyleId; label: string }[]
                ).map((item) => {
                  const active = data.frameStyle === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onChange({ frameStyle: item.id })}
                      className={`py-2.5 px-3 rounded-lg border text-xs font-medium transition-colors whitespace-nowrap ${
                        active
                          ? 'border-[#0F4C3A] bg-[#0F4C3A]/5 text-[#0F4C3A]'
                          : 'border-stone-200 text-stone-700 hover:border-stone-300'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Student Name Font Scale */}
            <div className="border-t border-stone-100 pt-4 space-y-2.5">
              <span className="block text-sm font-semibold text-stone-900">
                حجم خط اسم الطالب
              </span>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: 'md', label: 'متوسط' },
                    { id: 'lg', label: 'قياسي' },
                    { id: 'xl', label: 'كبير' },
                  ] as const
                ).map((size) => (
                  <button
                    key={size.id}
                    type="button"
                    onClick={() => onChange({ studentNameScale: size.id })}
                    className={`py-2 px-3 rounded-lg border text-xs font-medium transition-colors whitespace-nowrap ${
                      data.studentNameScale === size.id
                        ? 'border-[#0F4C3A] bg-[#0F4C3A]/5 text-[#0F4C3A]'
                        : 'border-stone-200 text-stone-700 hover:border-stone-300'
                    }`}
                  >
                    {size.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Watermark Opacity */}
            {data.showLogoWatermark && (
              <div className="border-t border-stone-100 pt-4 space-y-2.5">
                <span className="block text-sm font-semibold text-stone-900">
                  وضوح الشعار في الخلفية
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {(
                    [
                      { id: 'light', label: 'شفاف خفيف' },
                      { id: 'medium', label: 'شفاف متوسط' },
                    ] as const
                  ).map((level) => (
                    <button
                      key={level.id}
                      type="button"
                      onClick={() => onChange({ watermarkOpacity: level.id })}
                      className={`py-2 px-3 rounded-lg border text-xs font-medium transition-colors whitespace-nowrap ${
                        data.watermarkOpacity === level.id
                          ? 'border-[#0F4C3A] bg-[#0F4C3A]/5 text-[#0F4C3A]'
                          : 'border-stone-200 text-stone-700 hover:border-stone-300'
                      }`}
                    >
                      {level.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'batch' && (
          <div className="space-y-4">
            <div className="space-y-1">
              <h3 className="text-sm font-semibold text-stone-900">
                الإصدار الجماعي لطلاب الحلقة
              </h3>
              <p className="text-xs text-stone-500 leading-relaxed">
                أضف أسماء طلاب حلقة ({data.circleName || DEFAULT_CERTIFICATE_DATA.circleName})
                سطراً تلو الآخر لمعاينة كل شهادة أو طباعتها جميعاً دفعة واحدة.
              </p>
            </div>

            <div className="space-y-2">
              <textarea
                rows={4}
                value={batchInput}
                onChange={(e) => setBatchInput(e.target.value)}
                placeholder={'أدخل كل اسم في سطر مستقل:\nمحمد بن أحمد الحلي\nعبدالرحمن بن خالد العمري\nسلمان بن فهد القرني'}
                className="w-full px-3 py-2 text-xs bg-white border border-stone-300 rounded-lg text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#0F4C3A]/20 focus:border-[#0F4C3A]"
              />
              <button
                type="button"
                onClick={handleAddBatchStudents}
                disabled={!batchInput.trim()}
                className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-4 rounded-lg bg-stone-900 text-white text-xs font-medium hover:bg-stone-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>إضافة الأسماء للقائمة</span>
              </button>
            </div>

            {batchStudents.length > 0 ? (
              <div className="border-t border-stone-100 pt-3 space-y-2.5">
                <div className="flex items-center justify-between text-xs text-stone-600">
                  <span className="font-medium tabular-nums">
                    عدد الطلاب: {batchStudents.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setBatchStudents([]);
                      setSelectedBatchIndex(null);
                    }}
                    className="text-red-700 hover:underline"
                  >
                    مسح القائمة
                  </button>
                </div>

                <ul className="max-h-[210px] overflow-y-auto divide-y divide-stone-100 border border-stone-200 rounded-lg">
                  {batchStudents.map((name, idx) => {
                    const isSelected = selectedBatchIndex === idx;
                    return (
                      <li
                        key={`${name}-${idx}`}
                        className={`flex items-center justify-between px-3 py-2 text-xs transition-colors ${
                          isSelected ? 'bg-[#0F4C3A]/8' : 'hover:bg-stone-50'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedBatchIndex(idx);
                            onChange({ leaveBlankForHandwriting: false });
                          }}
                          className="flex-1 text-right font-medium text-stone-800 truncate"
                        >
                          <span className="text-stone-400 tabular-nums ml-2">
                            {idx + 1}.
                          </span>
                          {name}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRemoveStudent(idx)}
                          aria-label={`حذف ${name}`}
                          className="p-1 text-stone-400 hover:text-red-600 transition-colors shrink-0"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </li>
                    );
                  })}
                </ul>

                <button
                  type="button"
                  onClick={onPrintBatch}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-[#0F4C3A] text-white text-xs font-semibold hover:bg-[#0B3A2C] transition-colors"
                >
                  <Printer className="w-4 h-4" />
                  <span className="tabular-nums">
                    طباعة جميع الشهادات ({batchStudents.length})
                  </span>
                </button>
              </div>
            ) : (
              <div className="border border-dashed border-stone-200 rounded-lg p-4 text-center text-xs text-stone-500">
                لا توجد أسماء مضافة بعد. يمكنك لصق قائمة أسماء الطلاب هنا لطباعة
                شهادات الحلقة كاملة بضغطة واحدة.
              </div>
            )}
          </div>
        )}
      </div>
    </aside>
  );
};
