import React, { useId } from 'react';
import { FrameStyleId, ThemePalette } from '../types/certificate';

interface FrameProps {
  theme: ThemePalette;
  frameStyle: FrameStyleId;
}

function CornerMedallion({
  theme,
  className,
}: {
  theme: ThemePalette;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      {/* Outer corner angle */}
      <path
        d="M6 114V18C6 11.3726 11.3726 6 18 6H114"
        stroke={theme.primary}
        strokeWidth="2.5"
      />
      <path
        d="M14 114V24C14 18.4772 18.4772 14 24 14H114"
        stroke={theme.gold}
        strokeWidth="1.25"
      />
      {/* Corner 8-pointed geometric rosette */}
      <g transform="translate(36, 36)">
        <rect
          x="-16"
          y="-16"
          width="32"
          height="32"
          stroke={theme.gold}
          strokeWidth="1.25"
          fill={theme.paperBg}
        />
        <rect
          x="-16"
          y="-16"
          width="32"
          height="32"
          transform="rotate(45)"
          stroke={theme.primary}
          strokeWidth="1.25"
          fill="none"
        />
        <circle
          cx="0"
          cy="0"
          r="9"
          stroke={theme.gold}
          strokeWidth="1"
          fill={theme.innerSurface}
        />
        <circle cx="0" cy="0" r="3.5" fill={theme.primary} />
      </g>
      {/* Extending geometric filigree accents */}
      <path
        d="M62 14H96M14 62V96"
        stroke={theme.goldLight}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="104" cy="14" r="2.2" fill={theme.gold} />
      <circle cx="14" cy="104" r="2.2" fill={theme.gold} />
    </svg>
  );
}

export const CertificateFrame: React.FC<FrameProps> = ({ theme, frameStyle }) => {
  const uid = useId();
  const patternId = `islamic-star-grid-${uid}`;

  if (frameStyle === 'classic-double') {
    return (
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {/* Outer solid primary border */}
        <div
          className="absolute inset-[18px]"
          style={{
            border: `3px solid ${theme.primary}`,
          }}
        />
        {/* Inner gold hairline */}
        <div
          className="absolute inset-[27px]"
          style={{
            border: `1.5px solid ${theme.gold}`,
          }}
        />
        {/* Delicate innermost border */}
        <div
          className="absolute inset-[34px]"
          style={{
            border: `0.75px solid ${theme.goldLight}`,
          }}
        />
        {/* Corner square ornaments */}
        {[
          'top-[14px] right-[14px]',
          'top-[14px] left-[14px]',
          'bottom-[14px] right-[14px]',
          'bottom-[14px] left-[14px]',
        ].map((pos, idx) => (
          <svg
            key={idx}
            viewBox="0 0 32 32"
            className={`absolute h-7 w-7 ${pos}`}
            fill="none"
          >
            <rect
              x="4"
              y="4"
              width="24"
              height="24"
              fill={theme.paperBg}
              stroke={theme.primary}
              strokeWidth="2"
            />
            <rect
              x="9"
              y="9"
              width="14"
              height="14"
              fill="none"
              stroke={theme.gold}
              strokeWidth="1.25"
            />
            <circle cx="16" cy="16" r="2.5" fill={theme.primary} />
          </svg>
        ))}
      </div>
    );
  }

  // Default: Islamic Arabesque Geometric Frame
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      {/* Subtle geometric lattice pattern background edge */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.045]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id={patternId}
            width="64"
            height="64"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M32 0L40 24L64 32L40 40L32 64L24 40L0 32L24 24Z"
              fill="none"
              stroke={theme.primary}
              strokeWidth="1"
            />
            <circle
              cx="32"
              cy="32"
              r="10"
              fill="none"
              stroke={theme.gold}
              strokeWidth="0.75"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>

      {/* Main layered frame */}
      <div
        className="absolute inset-[20px]"
        style={{
          border: `3.5px solid ${theme.primary}`,
        }}
      />
      <div
        className="absolute inset-[28px]"
        style={{
          border: `1.5px solid ${theme.gold}`,
        }}
      />
      <div
        className="absolute inset-[35px]"
        style={{
          border: `0.75px dashed ${theme.goldLight}`,
        }}
      />

      {/* Inner radial paper glow for crisp readability */}
      <div
        className="absolute inset-[42px]"
        style={{
          backgroundColor: theme.innerSurface,
          opacity: 0.92,
          boxShadow: `inset 0 0 40px ${theme.paperBg}`,
        }}
      />

      {/* Four symmetrical corner rosettes */}
      <CornerMedallion
        theme={theme}
        className="absolute top-[16px] left-[16px] h-[94px] w-[94px]"
      />
      <CornerMedallion
        theme={theme}
        className="absolute top-[16px] right-[16px] h-[94px] w-[94px] -scale-x-100"
      />
      <CornerMedallion
        theme={theme}
        className="absolute bottom-[16px] left-[16px] h-[94px] w-[94px] -scale-y-100"
      />
      <CornerMedallion
        theme={theme}
        className="absolute bottom-[16px] right-[16px] h-[94px] w-[94px] scale-x-[-1] scale-y-[-1]"
      />
    </div>
  );
};

export const AssociationEmblem: React.FC<{ theme: ThemePalette }> = ({
  theme,
}) => (
  <svg
    viewBox="0 0 88 88"
    className="h-[66px] w-[66px]"
    fill="none"
    aria-hidden="true"
  >
    {/* 8-point star outer seal */}
    <rect
      x="16"
      y="16"
      width="56"
      height="56"
      rx="4"
      stroke={theme.gold}
      strokeWidth="1.5"
      fill={theme.paperBg}
    />
    <rect
      x="16"
      y="16"
      width="56"
      height="56"
      rx="4"
      transform="rotate(45 44 44)"
      stroke={theme.primary}
      strokeWidth="1.75"
      fill="none"
    />
    <circle
      cx="44"
      cy="44"
      r="25"
      fill={theme.innerSurface}
      stroke={theme.gold}
      strokeWidth="1.25"
    />
    {/* Open Quran Mushaf silhouette */}
    <path
      d="M28 50C28 45 31 41 37 41C40 41 42.5 42.3 44 44C45.5 42.3 48 41 51 41C57 41 60 45 60 50V36C60 33.5 57.5 32 52.5 32C48.5 32 45.5 33.4 44 35.5C42.5 33.4 39.5 32 35.5 32C30.5 32 28 33.5 28 36V50Z"
      stroke={theme.primary}
      strokeWidth="1.75"
      strokeLinejoin="round"
      fill={theme.paperBg}
    />
    <path d="M44 35.5V49" stroke={theme.primary} strokeWidth="1.4" />
    {/* Subtle book page lines */}
    <path
      d="M32 37.5H40M32 41H39M48 37.5H56M49 41H56"
      stroke={theme.gold}
      strokeWidth="1.15"
      strokeLinecap="round"
    />
    {/* Top diamond star */}
    <path
      d="M44 23L46.5 26.5L44 30L41.5 26.5Z"
      fill={theme.gold}
    />
  </svg>
);

export const TitleDivider: React.FC<{ theme: ThemePalette }> = ({ theme }) => (
  <svg
    viewBox="0 0 420 20"
    className="h-5 w-[340px]"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M10 10H176M244 10H410"
      stroke={theme.gold}
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <path
      d="M52 10H170M250 10H368"
      stroke={theme.goldLight}
      strokeWidth="0.75"
    />
    <circle cx="182" cy="10" r="2.2" fill={theme.primary} />
    <circle cx="238" cy="10" r="2.2" fill={theme.primary} />
    {/* Central diamond jewel (المسار الألماسي subtle nod) */}
    <path
      d="M210 2L220 10L210 18L200 10Z"
      fill={theme.paperBg}
      stroke={theme.primary}
      strokeWidth="1.5"
    />
    <path
      d="M210 5.5L215 10L210 14.5L205 10Z"
      fill={theme.gold}
    />
  </svg>
);

export const OfficialSeal: React.FC<{ theme: ThemePalette }> = ({ theme }) => {
  const uid = useId();
  const topArcId = `seal-top-arc-${uid}`;
  const bottomArcId = `seal-bottom-arc-${uid}`;

  return (
    <svg
      viewBox="0 0 120 120"
      className="h-[88px] w-[88px]"
      fill="none"
      aria-label="ختم جمعية تحفيظ القرآن الكريم بوادي حلي - حافظ"
    >
      <circle
        cx="60"
        cy="60"
        r="54"
        stroke={theme.primary}
        strokeWidth="2"
        strokeDasharray="3 2"
        opacity="0.82"
      />
      <circle
        cx="60"
        cy="60"
        r="49"
        stroke={theme.primary}
        strokeWidth="1.5"
        opacity="0.88"
      />
      <circle
        cx="60"
        cy="60"
        r="33"
        stroke={theme.gold}
        strokeWidth="1"
        opacity="0.85"
      />
      <defs>
        <path
          id={topArcId}
          d="M 19,60 A 41,41 0 1,1 101,60"
        />
        <path
          id={bottomArcId}
          d="M 101,60 A 41,41 0 1,1 19,60"
        />
      </defs>
      <text
        fill={theme.primary}
        fontSize="8.8"
        fontWeight="700"
        fontFamily="IBM Plex Sans Arabic, sans-serif"
        opacity="0.9"
      >
        <textPath href={`#${topArcId}`} startOffset="50%" textAnchor="middle">
          جمعية تحفيظ القرآن الكريم
        </textPath>
      </text>
      <text
        fill={theme.primary}
        fontSize="9"
        fontWeight="700"
        fontFamily="IBM Plex Sans Arabic, sans-serif"
        opacity="0.9"
      >
        <textPath href={`#${bottomArcId}`} startOffset="50%" textAnchor="middle">
          بوادي حلي
        </textPath>
      </text>
      <text
        x="60"
        y="64"
        textAnchor="middle"
        fill={theme.primary}
        fontSize="20"
        fontWeight="700"
        fontFamily="Amiri, serif"
        opacity="0.92"
      >
        حافظ
      </text>
      <text
        x="60"
        y="77"
        textAnchor="middle"
        fill={theme.gold}
        fontSize="7.5"
        fontWeight="600"
        fontFamily="IBM Plex Sans Arabic, sans-serif"
      >
        ختم الاعتماد
      </text>
    </svg>
  );
};
