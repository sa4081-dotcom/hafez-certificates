import React, { useState } from 'react';
import titleCalligraphyImg from '../assets/images/certificate_title_calligraphy_1797000285954.jpg';
import {
  CertificateData,
  PHOTO_CERTIFICATE_COLORS,
} from '../types/certificate';
import {
  CircularAssociationSeal,
  FallbackAssociationEmblem,
  IslamicTopBottomRibbon,
  PhotoCornerWaves,
  TitleCalligraphyFlourish,
} from './IslamicOrnament';

interface CertificateSheetProps {
  data: CertificateData;
  studentNameOverride?: string;
  sheetRef?: React.RefObject<HTMLDivElement | null>;
}

// Fixed A4 Landscape logical canvas dimensions (297mm x 210mm at ~96dpi)
export const CERTIFICATE_CANVAS_WIDTH = 1123;
export const CERTIFICATE_CANVAS_HEIGHT = 794;

export const CertificateSheet: React.FC<CertificateSheetProps> = ({
  data,
  studentNameOverride,
  sheetRef,
}) => {
  const [logoLoadError, setLogoLoadError] = useState(false);
  const [titleImgError, setTitleImgError] = useState(false);

  const activeName =
    studentNameOverride !== undefined ? studentNameOverride : data.studentName;
  const trimmedName = activeName.trim();
  const showBlankLine = data.leaveBlankForHandwriting || trimmedName.length === 0;

  const resolvedLogoUrl =
    data.logoUrl.startsWith('/') && !data.logoUrl.startsWith(import.meta.env.BASE_URL)
      ? `${import.meta.env.BASE_URL}${data.logoUrl.slice(1)}`
      : data.logoUrl;

  const shouldRenderImageLogo =
    data.showOfficialLogo && Boolean(resolvedLogoUrl) && !logoLoadError;

  const isDefaultTitle =
    data.title.trim() === 'شهادة إنجاز وتميز' ||
    data.title.trim() === 'شهادة انجاز وتميز';
  const showCalligraphyImage = isDefaultTitle && !titleImgError;

  const hasExtraSignatures =
    data.showExtraSignatures ||
    Boolean(data.teacherName.trim()) ||
    Boolean(data.supervisorName.trim());

  return (
    <div
      ref={sheetRef}
      dir="rtl"
      className="certificate-sheet relative overflow-hidden select-none"
      style={{
        width: `${CERTIFICATE_CANVAS_WIDTH}px`,
        height: `${CERTIFICATE_CANVAS_HEIGHT}px`,
        backgroundColor: PHOTO_CERTIFICATE_COLORS.background,
        color: PHOTO_CERTIFICATE_COLORS.textInk,
        fontFamily: '"Amiri", "Traditional Arabic", serif',
        WebkitPrintColorAdjust: 'exact',
        printColorAdjust: 'exact',
      }}
    >
      {/* Top & Bottom Geometric Islamic Ribbons */}
      <div className="pointer-events-none absolute top-0 left-0 right-0 z-20">
        <IslamicTopBottomRibbon position="top" />
      </div>
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-20">
        <IslamicTopBottomRibbon position="bottom" />
      </div>

      {/* Top-Left & Bottom-Right Curved Teal and Taupe Waves */}
      <PhotoCornerWaves />

      {/* Top-Right Small Association Logo (matching photo) */}
      {data.showOfficialLogo && (
        <div className="absolute top-[42px] right-[62px] z-20 flex items-center justify-center">
          {shouldRenderImageLogo ? (
            <img
              src={resolvedLogoUrl}
              alt="شعار جمعية حافظ لتحفيظ القرآن الكريم بوادي حلي"
              referrerPolicy="no-referrer"
              onError={() => setLogoLoadError(true)}
              className="h-[68px] w-auto max-w-[210px] object-contain mix-blend-multiply"
            />
          ) : (
            <FallbackAssociationEmblem />
          )}
        </div>
      )}

      {/* Main Content Container */}
      <div className="relative z-10 flex h-full w-full flex-col justify-between px-[80px] pt-[36px] pb-[44px]">
        {/* Center Ornate Thuluth Calligraphy Title (matching photo) */}
        <div className="flex flex-col items-center justify-center text-center">
          {showCalligraphyImage ? (
            <img
              src={titleCalligraphyImg}
              alt="شهادة إنجاز وتميز"
              referrerPolicy="no-referrer"
              onError={() => setTitleImgError(true)}
              className="w-[410px] h-auto -my-10 object-contain mix-blend-multiply pointer-events-none"
            />
          ) : (
            <>
              <h1
                className="font-thuluth font-normal leading-[1.12]"
                style={{
                  fontSize: '76px',
                  color: PHOTO_CERTIFICATE_COLORS.textInk,
                  fontFamily: '"Katibeh", "Amiri", serif',
                }}
              >
                {isDefaultTitle ? 'شَهَادَةُ إِنْجَازٍ وَتَمَيُّزٍ' : data.title}
              </h1>
              <div className="-mt-1">
                <TitleCalligraphyFlourish />
              </div>
            </>
          )}
        </div>

        {/* Centered Certificate Body Text (matching exact photo hierarchy) */}
        <div className="mx-auto flex w-full max-w-[820px] flex-col items-center text-center space-y-[10px]">
          <p
            className="text-[23px] font-bold leading-[1.55]"
            style={{ color: PHOTO_CERTIFICATE_COLORS.textInk }}
          >
            {data.introLine1}
          </p>

          <p
            className="text-[32px] font-bold leading-[1.4]"
            style={{ color: PHOTO_CERTIFICATE_COLORS.textInk }}
          >
            {data.introLine2}
          </p>

          {/* Student Name Line in Distinct Brownish-Red */}
          <div className="pt-2 pb-1 flex items-baseline justify-center gap-3 text-[28px] font-bold leading-[1.45]">
            <span style={{ color: PHOTO_CERTIFICATE_COLORS.studentRedBrown }}>
              للطالب /
            </span>
            {showBlankLine ? (
              <span
                className="inline-block w-[320px] h-[30px]"
                style={{
                  borderBottom: `2px dotted ${PHOTO_CERTIFICATE_COLORS.studentRedBrown}`,
                }}
              />
            ) : (
              <span
                className="text-[33px] font-bold"
                style={{ color: PHOTO_CERTIFICATE_COLORS.studentRedBrown }}
              >
                {trimmedName}
              </span>
            )}
          </div>

          {/* Circle Name */}
          <p
            className="text-[24px] font-bold leading-[1.55]"
            style={{ color: PHOTO_CERTIFICATE_COLORS.textInk }}
          >
            <span>من حلقة </span>
            <span>{data.circleName.trim() || '........................'}</span>
          </p>

          {/* Grade & Exam Name */}
          <p
            className="text-[24px] font-bold leading-[1.55]"
            style={{ color: PHOTO_CERTIFICATE_COLORS.textInk }}
          >
            <span>{data.gradePrefix} </span>
            <span style={{ color: PHOTO_CERTIFICATE_COLORS.studentRedBrown }}>
              {data.grade.trim() || '......'}
            </span>
            <span> في اختبار </span>
            <span>{data.examName.trim() || '..................'}</span>
          </p>

          {/* Closing Prayer */}
          <p
            className="pt-1 text-[23px] font-bold leading-[1.55]"
            style={{ color: PHOTO_CERTIFICATE_COLORS.textInk }}
          >
            {data.closingLine}
          </p>
        </div>

        {/* Bottom Area matching Photo: Circular Seal Center + إدارة الجمعية Left + Optional Signatories */}
        <div className="grid grid-cols-3 items-end gap-4 px-2 pb-[8px]">
          {/* Right Zone (above bottom-right curved wave): Optional Teacher/Supervisor if enabled */}
          <div className="flex items-end justify-start gap-6 pb-2">
            {hasExtraSignatures && (
              <>
                <div className="flex flex-col items-center text-center">
                  <span
                    className="text-[14px] font-bold"
                    style={{ color: PHOTO_CERTIFICATE_COLORS.tealDark }}
                  >
                    {data.teacherTitle}
                  </span>
                  <div
                    className="mt-4 h-[18px] w-[120px] text-[13px] font-bold"
                    style={{
                      borderBottom: `1px solid ${PHOTO_CERTIFICATE_COLORS.lineStroke}`,
                      color: PHOTO_CERTIFICATE_COLORS.textInk,
                    }}
                  >
                    {data.teacherName.trim() || ''}
                  </div>
                </div>
                <div className="flex flex-col items-center text-center">
                  <span
                    className="text-[14px] font-bold"
                    style={{ color: PHOTO_CERTIFICATE_COLORS.tealDark }}
                  >
                    {data.supervisorTitle}
                  </span>
                  <div
                    className="mt-4 h-[18px] w-[120px] text-[13px] font-bold"
                    style={{
                      borderBottom: `1px solid ${PHOTO_CERTIFICATE_COLORS.lineStroke}`,
                      color: PHOTO_CERTIFICATE_COLORS.textInk,
                    }}
                  >
                    {data.supervisorName.trim() || ''}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Center: Circular Seal */}
          <div className="flex flex-col items-center justify-end text-center">
            {data.showSeal ? (
              <CircularAssociationSeal />
            ) : (
              <div className="h-[90px]" />
            )}
            {data.dateLabel.trim() && (
              <span
                className="mt-1 text-[12px]"
                style={{
                  color: PHOTO_CERTIFICATE_COLORS.textMuted,
                  fontFamily: '"IBM Plex Sans Arabic", sans-serif',
                }}
              >
                التاريخ: {data.dateLabel}
              </span>
            )}
          </div>

          {/* Left Zone (bottom-left corner, matching photo): إدارة الجمعية */}
          <div className="flex flex-col items-center justify-end text-center pb-2 pl-8">
            <span
              className="text-[19px] font-bold"
              style={{ color: PHOTO_CERTIFICATE_COLORS.textInk }}
            >
              {data.directorTitle}
            </span>
            {data.directorName.trim() && (
              <span
                className="mt-2 text-[15px] font-bold"
                style={{ color: PHOTO_CERTIFICATE_COLORS.textMuted }}
              >
                {data.directorName}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
