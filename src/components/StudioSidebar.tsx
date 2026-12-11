import React, { useState } from 'react';
import {
  FileText,
  Plus,
  Printer,
  RotateCcw,
  Trash2,
  Users,
} from 'lucide-react';
import {
  CertificateData,
  DEFAULT_CERTIFICATE_DATA,
} from '../types/certificate';

export type StudioTab = 'details' | 'batch';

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
      studentName: 'أنس علي سالم',
      leaveBlankForHandwriting: false,
    });
  };

  return (
    <aside className="bg-white border border-stone-200 rounded-xl overflow-hidden">
      {/* Segmented Control Tabs */}
      <div className="p-2 bg-stone-100/80 border-b border-stone-200 grid grid-cols-2 gap-1">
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
          <span>بيانات الشهادة</span>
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
                  className="text-xs font-medium text-[#146F72] hover:underline whitespace-nowrap"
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
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-stone-300 rounded-lg text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#146F72]/20 focus:border-[#146F72] disabled:bg-stone-50 disabled:text-stone-400"
              />
              <label className="flex items-center gap-2.5 pt-1 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={data.leaveBlankForHandwriting}
                  onChange={(e) =>
                    onChange({ leaveBlankForHandwriting: e.target.checked })
                  }
                  className="h-4 w-4 rounded border-stone-300 text-[#146F72] focus:ring-[#146F72]"
                />
                <span className="text-xs text-stone-600">
                  ترك سطر منقوط فارغ للكتابة اليدوية بعد الطباعة
                </span>
              </label>
            </div>

            {/* Circle, Grade, Exam & Date */}
            <div className="border-t border-stone-100 pt-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-stone-900">
                  بيانات الحلقة والاختبار
                </span>
                <button
                  type="button"
                  onClick={onResetPhrase}
                  className="inline-flex items-center gap-1 text-xs text-stone-500 hover:text-stone-800 whitespace-nowrap"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>استعادة الافتراضي</span>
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
                  placeholder="مثال: عاصم بن أبي النجود"
                  className="w-full px-3.5 py-2 text-sm bg-white border border-stone-300 rounded-lg text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#146F72]/20 focus:border-[#146F72]"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label
                    htmlFor="grade-input"
                    className="block text-xs text-stone-500 mb-1"
                  >
                    الدرجة
                  </label>
                  <input
                    id="grade-input"
                    type="text"
                    value={data.grade}
                    onChange={(e) => onChange({ grade: e.target.value })}
                    placeholder="مثال: ممتاز أو 98%"
                    className="w-full px-3 py-2 text-sm bg-white border border-stone-300 rounded-lg text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#146F72]/20 focus:border-[#146F72]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="exam-name-input"
                    className="block text-xs text-stone-500 mb-1"
                  >
                    اسم الاختبار
                  </label>
                  <input
                    id="exam-name-input"
                    type="text"
                    value={data.examName}
                    onChange={(e) => onChange({ examName: e.target.value })}
                    placeholder="مثال: المسارات"
                    className="w-full px-3 py-2 text-sm bg-white border border-stone-300 rounded-lg text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#146F72]/20 focus:border-[#146F72]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="date-input"
                  className="block text-xs text-stone-500 mb-1"
                >
                  التاريخ (اختياري)
                </label>
                <input
                  id="date-input"
                  type="text"
                  value={data.dateLabel}
                  onChange={(e) => onChange({ dateLabel: e.target.value })}
                  placeholder="مثال: ١٤٤٨/٠٦/١٥ هـ"
                  className="w-full px-3.5 py-2 text-sm bg-white border border-stone-300 rounded-lg text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#146F72]/20 focus:border-[#146F72]"
                />
              </div>
            </div>

            {/* Three Signatories & Logo/Seal */}
            <div className="border-t border-stone-100 pt-4 space-y-3">
              <span className="block text-sm font-semibold text-stone-900">
                أسماء الموقعين والشعار والختم
              </span>
              <div className="space-y-2.5">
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
                      placeholder="الاسم (اختياري)"
                      className="w-full px-3 py-2 text-xs bg-white border border-stone-300 rounded-lg text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#146F72]/20 focus:border-[#146F72]"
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
                      placeholder="الاسم (اختياري)"
                      className="w-full px-3 py-2 text-xs bg-white border border-stone-300 rounded-lg text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#146F72]/20 focus:border-[#146F72]"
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
                    className="w-full px-3 py-2 text-xs bg-white border border-stone-300 rounded-lg text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#146F72]/20 focus:border-[#146F72]"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-x-5 gap-y-2.5 pt-1">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={data.showOfficialLogo}
                    onChange={(e) =>
                      onChange({ showOfficialLogo: e.target.checked })
                    }
                    className="h-4 w-4 rounded border-stone-300 text-[#146F72] focus:ring-[#146F72]"
                  />
                  <span className="text-xs text-stone-700">شعار الجمعية</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={data.showSeal}
                    onChange={(e) => onChange({ showSeal: e.target.checked })}
                    className="h-4 w-4 rounded border-stone-300 text-[#146F72] focus:ring-[#146F72]"
                  />
                  <span className="text-xs text-stone-700">الختم الدائري</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={data.showExtraSignatures}
                    onChange={(e) =>
                      onChange({ showExtraSignatures: e.target.checked })
                    }
                    className="h-4 w-4 rounded border-stone-300 text-[#146F72] focus:ring-[#146F72]"
                  />
                  <span className="text-xs text-stone-700">
                    إظهار توقيعي مدرس ومدير الحلقة
                  </span>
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
                <span>تعديل العنوان أو النصوص الثابتة (اختياري)</span>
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
                      السطر الافتتاحي
                    </label>
                    <input
                      type="text"
                      value={data.introLine1}
                      onChange={(e) => onChange({ introLine1: e.target.value })}
                      className="w-full px-3 py-1.5 text-xs border border-stone-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-stone-500 mb-1">
                      عبارة التهنئة
                    </label>
                    <input
                      type="text"
                      value={data.introLine2}
                      onChange={(e) => onChange({ introLine2: e.target.value })}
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
                placeholder={'أدخل كل اسم في سطر مستقل:\nأنس علي سالم\nمحمد أحمد الحلي\nعبدالرحمن خالد العمري'}
                className="w-full px-3 py-2 text-xs bg-white border border-stone-300 rounded-lg text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#146F72]/20 focus:border-[#146F72]"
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
                          isSelected ? 'bg-[#146F72]/10' : 'hover:bg-stone-50'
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
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-[#146F72] text-white text-xs font-semibold hover:bg-[#0D5255] transition-colors"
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
