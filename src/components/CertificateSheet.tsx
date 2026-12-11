import React, { useState } from 'react';
import {
  CERTIFICATE_THEMES,
  CertificateData,
} from '../types/certificate';
import {
  AssociationEmblem,
  CertificateFrame,
  TitleDivider,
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
  const theme = CERTIFICATE_THEMES[data.theme];
  const activeName =
    studentNameOverride !== undefined ? studentNameOverride : data.studentName;
  const trimmedName = activeName.trim();
  const showBlankLine = data.leaveBlankForHandwriting || trimmedName.length === 0;

  const studentNameFontSize =
    data.studentNameScale === 'xl'
      ? '42px'
      : data.studentNameScale === 'md'
        ? '32px'
        : '37px';

  const resolvedLogoUrl =
    data.logoUrl.startsWith('/') && !data.logoUrl.startsWith(import.meta.env.BASE_URL)
      ? `${import.meta.env.BASE_URL}${data.logoUrl.slice(1)}`
      : data.logoUrl;

  const shouldRenderImageLogo =
    data.showOfficialLogo && Boolean(resolvedLogoUrl) && !logoLoadError;
  const shouldRenderWatermark =
    data.showLogoWatermark && Boolean(resolvedLogoUrl) && !logoLoadError;
  const watermarkOpacityValue = data.watermarkOpacity === 'medium' ? 0.13 : 0.075;

  return (
    <div
      ref={sheetRef}
      dir="rtl"
      className="certificate-sheet relative overflow-hidden select-none"
      style={{
        width: `${CERTIFICATE_CANVAS_WIDTH}px`,
        height: `${CERTIFICATE_CANVAS_HEIGHT}px`,
        backgroundColor: theme.paperBg,
        color: theme.textMain,
        fontFamily: '"Amiri", "Traditional Arabic", serif',
        WebkitPrintColorAdjust: 'exact',
        printColorAdjust: 'exact',
      }}
    >
      {/* Vector Border & Geometric Background */}
      <CertificateFrame theme={theme} frameStyle={data.frameStyle} />

      {/* Transparent Association Logo Background Watermark */}
      {shouldRenderWatermark && (
        <div
          className="pointer-events-none absolute inset-0 z-[5] flex items-center justify-center"
          aria-hidden="true"
        >
          <img
            src={resolvedLogoUrl}
            alt=""
            referrerPolicy="no-referrer"
            onError={() => setLogoLoadError(true)}
            className="w-[650px] h-auto object-contain mix-blend-multiply brightness-110 contrast-110"
            style={{ opacity: watermarkOpacityValue }}
          />
        </div>
      )}

      {/* Main Content Container */}
      <div className="relative z-10 flex h-full w-full flex-col justify-between px-[86px] pt-[50px] pb-[52px]">
        {/* Top Institutional Header */}
        <div className="flex flex-col items-center text-center">
          {data.showBismillah && (
            <p
              className="mb-1.5 text-[17px] font-normal tracking-normal"
              style={{ color: theme.textMuted }}
            >
              {data.bismillah}
            </p>
          )}

          {shouldRenderImageLogo ? (
            <div className="flex items-center justify-center">
              <img
                src={resolvedLogoUrl}
                alt="شعار جمعية حافظ لتحفيظ القرآن الكريم بوادي حلي"
                referrerPolicy="no-referrer"
                onError={() => setLogoLoadError(true)}
                className="h-[88px] w-auto max-w-[340px] object-contain mix-blend-multiply brightness-105 contrast-105"
              />
            </div>
          ) : (
            <div className="flex items-center justify-center gap-4">
              <AssociationEmblem theme={theme} />
              <div className="flex flex-col items-start text-right">
                <span
                  className="text-[20px] font-bold leading-snug"
                  style={{ color: theme.primary }}
                >
                  {data.associationHeader}
                </span>
                <span
                  className="text-[12.5px] font-medium"
                  style={{
                    color: theme.gold,
                    fontFamily: '"IBM Plex Sans Arabic", sans-serif',
                  }}
                >
                  الحلقات القرآنية — التميز والإتقان
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Certificate Title */}
        <div className="flex flex-col items-center text-center my-1">
          <h1
            className="text-[52px] font-bold leading-[1.18]"
            style={{ color: theme.primary }}
          >
            {data.title}
          </h1>
          <div className="mt-2">
            <TitleDivider theme={theme} />
          </div>
        </div>

        {/* Certificate Body — Preserving exact user phrasing */}
        <div className="mx-auto flex w-full max-w-[880px] flex-col items-center text-center space-y-[14px]">
          <p
            className="text-[25px] leading-[1.65]"
            style={{ color: theme.textMain }}
          >
            {data.introLine}
          </p>

          {/* Student Name Highlight Slot */}
          <div className="flex w-full max-w-[660px] flex-col items-center pt-1 pb-2">
            {showBlankLine ? (
              <div
                className="h-[46px] w-full max-w-[540px]"
                style={{
                  borderBottom: `2px dotted ${theme.gold}`,
                }}
              />
            ) : (
              <div
                className="px-8 pb-1 font-bold leading-[1.35]"
                style={{
                  fontSize: studentNameFontSize,
                  color: theme.primary,
                  borderBottom: `1.5px solid ${theme.goldLight}`,
                  minWidth: '360px',
                }}
              >
                {trimmedName}
              </div>
            )}
          </div>

          <p
            className="text-[25px] leading-[1.6]"
            style={{ color: theme.textMain }}
          >
            <span>{data.circlePrefix} </span>
            <span className="font-bold" style={{ color: theme.primary }}>
              ( {data.circleName} )
            </span>
          </p>

          <p
            className="text-[26px] font-bold leading-[1.6]"
            style={{ color: theme.textMain }}
          >
            {data.achievementLine}
          </p>

          <p
            className="pt-1 text-[23px] leading-[1.6]"
            style={{ color: theme.textMuted }}
          >
            {data.closingLine}
          </p>
        </div>

        {/* Bottom Signatories & Stamp Label Row */}
        <div className="mt-2 grid grid-cols-4 items-end gap-5 px-2">
          {/* Signatory 1: Teacher */}
          <div className="flex flex-col items-center text-center">
            <span
              className="text-[17px] font-bold"
              style={{ color: theme.primary }}
            >
              {data.teacherTitle}
            </span>
            <div
              className="mt-4 flex h-[32px] w-[170px] items-end justify-center pb-1 text-[16px] font-semibold"
              style={{
                borderBottom: `1px solid ${theme.goldLight}`,
                color: theme.textMain,
              }}
            >
              {data.teacherName.trim() || ''}
            </div>
          </div>

          {/* Signatory 2: Circle Supervisor (مدير الحلقة) */}
          <div className="flex flex-col items-center text-center">
            <span
              className="text-[17px] font-bold"
              style={{ color: theme.primary }}
            >
              {data.supervisorTitle}
            </span>
            <div
              className="mt-4 flex h-[32px] w-[170px] items-end justify-center pb-1 text-[16px] font-semibold"
              style={{
                borderBottom: `1px solid ${theme.goldLight}`,
                color: theme.textMain,
              }}
            >
              {data.supervisorName.trim() || ''}
            </div>
          </div>

          {/* Stamp Word (ختم) & Optional Date */}
          <div className="flex flex-col items-center justify-between text-center min-h-[74px]">
            {data.showSeal ? (
              <span
                className="text-[17px] font-bold"
                style={{ color: theme.primary }}
              >
                ختم
              </span>
            ) : (
              <span />
            )}
            {data.dateLabel.trim() ? (
              <span
                className="mt-auto text-[12.5px]"
                style={{
                  color: theme.textMuted,
                  fontFamily: '"IBM Plex Sans Arabic", sans-serif',
                }}
              >
                التاريخ: {data.dateLabel}
              </span>
            ) : (
              <span />
            )}
          </div>

          {/* Signatory 3: Association Management */}
          <div className="flex flex-col items-center text-center">
            <span
              className="text-[17px] font-bold"
              style={{ color: theme.primary }}
            >
              {data.directorTitle}
            </span>
            <div
              className="mt-4 flex h-[32px] w-[170px] items-end justify-center pb-1 text-[16px] font-semibold"
              style={{
                borderBottom: `1px solid ${theme.goldLight}`,
                color: theme.textMain,
              }}
            >
              {data.directorName.trim() || ''}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
