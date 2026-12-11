import React, { useId } from 'react';
import { PHOTO_CERTIFICATE_COLORS } from '../types/certificate';

export const IslamicTopBottomRibbon: React.FC<{ position: 'top' | 'bottom' }> = ({
  position,
}) => {
  const uid = useId();
  const patternId = `ribbon-pattern-${position}-${uid}`;

  return (
    <svg
      viewBox="0 0 1123 20"
      preserveAspectRatio="none"
      className="h-[20px] w-full block"
      aria-hidden="true"
    >
      <defs>
        <pattern
          id={patternId}
          width="32"
          height="20"
          patternUnits="userSpaceOnUse"
        >
          <rect width="32" height="20" fill={PHOTO_CERTIFICATE_COLORS.background} />
          {/* Top & bottom thin border lines */}
          <line
            x1="0"
            y1="1.5"
            x2="32"
            y2="1.5"
            stroke={PHOTO_CERTIFICATE_COLORS.teal}
            strokeWidth="1"
            strokeOpacity="0.65"
          />
          <line
            x1="0"
            y1="18.5"
            x2="32"
            y2="18.5"
            stroke={PHOTO_CERTIFICATE_COLORS.taupe}
            strokeWidth="1"
            strokeOpacity="0.65"
          />
          {/* Braided geometric zig-zag diamond band matching the photo */}
          <path
            d="M0 10 L8 4 L16 10 L24 4 L32 10 L24 16 L16 10 L8 16 Z"
            fill="none"
            stroke={PHOTO_CERTIFICATE_COLORS.teal}
            strokeWidth="1.25"
            strokeOpacity="0.72"
            strokeLinejoin="round"
          />
          <path
            d="M8 4 L16 10 L8 16 L0 10 Z"
            fill={PHOTO_CERTIFICATE_COLORS.teal}
            fillOpacity="0.16"
          />
          <path
            d="M24 4 L32 10 L24 16 L16 10 Z"
            fill={PHOTO_CERTIFICATE_COLORS.taupe}
            fillOpacity="0.22"
          />
          <path
            d="M16 4 L24 10 L16 16 L8 10 Z"
            fill="none"
            stroke={PHOTO_CERTIFICATE_COLORS.taupe}
            strokeWidth="1"
            strokeOpacity="0.7"
          />
        </pattern>
      </defs>
      <rect width="1123" height="20" fill={`url(#${patternId})`} />
    </svg>
  );
};

export const PhotoCornerWaves: React.FC = () => {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      {/* Top-Left Sweeping Taupe + Teal Curved Waves (matching photo top-left) */}
      <svg
        viewBox="0 0 380 150"
        className="absolute top-[20px] left-0 h-[142px] w-[360px]"
        fill="none"
      >
        {/* Warm taupe-brown outer curve */}
        <path
          d="M0 0 H350 C272 22 204 52 132 76 C74 96 34 114 0 138 Z"
          fill={PHOTO_CERTIFICATE_COLORS.taupe}
          fillOpacity="0.82"
        />
        {/* Deep teal overlapping inner curve */}
        <path
          d="M0 0 H218 C178 44 126 88 54 112 C28 120 12 128 0 138 Z"
          fill={PHOTO_CERTIFICATE_COLORS.teal}
        />
        {/* Thin white highlight arc */}
        <path
          d="M218 0 C178 44 126 88 54 112 C28 120 12 128 0 138"
          stroke={PHOTO_CERTIFICATE_COLORS.background}
          strokeWidth="1.5"
          strokeOpacity="0.7"
        />
      </svg>

      {/* Bottom-Right Sweeping Teal + Taupe Curved Waves (matching photo bottom-right) */}
      <svg
        viewBox="0 0 520 135"
        className="absolute bottom-[20px] right-0 h-[126px] w-[490px]"
        fill="none"
      >
        {/* Warm taupe-brown upper-right curve */}
        <path
          d="M520 135 H160 C238 88 345 48 520 36 Z"
          fill={PHOTO_CERTIFICATE_COLORS.taupe}
          fillOpacity="0.85"
        />
        {/* Deep teal sweeping lower mound */}
        <path
          d="M520 135 H50 C145 86 245 44 352 54 C420 60 474 84 520 112 Z"
          fill={PHOTO_CERTIFICATE_COLORS.teal}
        />
        {/* Thin white highlight arc */}
        <path
          d="M50 135 C145 86 245 44 352 54 C420 60 474 84 520 112"
          stroke={PHOTO_CERTIFICATE_COLORS.background}
          strokeWidth="1.5"
          strokeOpacity="0.7"
        />
      </svg>
    </div>
  );
};

export const TitleCalligraphyFlourish: React.FC = () => (
  <svg
    viewBox="0 0 420 26"
    className="h-[24px] w-[360px]"
    fill="none"
    aria-hidden="true"
  >
    {/* Sweeping calligraphic crescent underline mimicking the Thuluth tail strokes in the photo */}
    <path
      d="M28 16 Q 115 24 210 14 Q 305 4 392 12"
      stroke={PHOTO_CERTIFICATE_COLORS.textInk}
      strokeWidth="1.6"
      strokeOpacity="0.68"
      strokeLinecap="round"
    />
    <path
      d="M78 20 Q 170 25 258 18"
      stroke={PHOTO_CERTIFICATE_COLORS.tealDark}
      strokeWidth="1.15"
      strokeOpacity="0.45"
      strokeLinecap="round"
    />
    {/* Small calligraphic diamond accents */}
    <path
      d="M210 5 L215 9 L210 13 L205 9 Z"
      fill={PHOTO_CERTIFICATE_COLORS.teal}
      fillOpacity="0.65"
    />
    <circle
      cx="188"
      cy="9"
      r="1.6"
      fill={PHOTO_CERTIFICATE_COLORS.taupe}
    />
    <circle
      cx="232"
      cy="9"
      r="1.6"
      fill={PHOTO_CERTIFICATE_COLORS.taupe}
    />
  </svg>
);

export const CircularAssociationSeal: React.FC = () => {
  const uid = useId();
  const topArcId = `circle-seal-top-${uid}`;
  const bottomArcId = `circle-seal-bottom-${uid}`;

  return (
    <svg
      viewBox="0 0 120 120"
      className="h-[90px] w-[90px]"
      fill="none"
      aria-label="ختم جمعية تحفيظ القرآن الكريم بوادي حلي - حافظ"
    >
      <circle
        cx="60"
        cy="60"
        r="54"
        stroke={PHOTO_CERTIFICATE_COLORS.sealColor}
        strokeWidth="1.6"
        strokeOpacity="0.82"
      />
      <circle
        cx="60"
        cy="60"
        r="49"
        stroke={PHOTO_CERTIFICATE_COLORS.sealColor}
        strokeWidth="0.9"
        strokeDasharray="2.5 2"
        strokeOpacity="0.75"
      />
      <circle
        cx="60"
        cy="60"
        r="32"
        stroke={PHOTO_CERTIFICATE_COLORS.sealColor}
        strokeWidth="0.9"
        strokeOpacity="0.65"
      />
      <defs>
        <path id={topArcId} d="M 19,60 A 41,41 0 1,1 101,60" />
        <path id={bottomArcId} d="M 101,60 A 41,41 0 1,1 19,60" />
      </defs>
      <text
        fill={PHOTO_CERTIFICATE_COLORS.sealColor}
        fontSize="8.3"
        fontWeight="700"
        fontFamily="IBM Plex Sans Arabic, sans-serif"
        opacity="0.9"
      >
        <textPath href={`#${topArcId}`} startOffset="50%" textAnchor="middle">
          جمعية تحفيظ القرآن الكريم
        </textPath>
      </text>
      <text
        fill={PHOTO_CERTIFICATE_COLORS.sealColor}
        fontSize="8.8"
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
        fill={PHOTO_CERTIFICATE_COLORS.sealColor}
        fontSize="18"
        fontWeight="700"
        fontFamily="Amiri, serif"
        opacity="0.92"
      >
        حافظ
      </text>
      <text
        x="60"
        y="78"
        textAnchor="middle"
        fill={PHOTO_CERTIFICATE_COLORS.sealColor}
        fontSize="7"
        fontWeight="600"
        fontFamily="IBM Plex Sans Arabic, sans-serif"
        opacity="0.75"
      >
        ترخيص ٣١٥٣
      </text>
    </svg>
  );
};

export const FallbackAssociationEmblem: React.FC = () => (
  <svg viewBox="0 0 64 64" className="h-[52px] w-[52px]" fill="none" aria-hidden="true">
    <rect
      x="12"
      y="12"
      width="40"
      height="40"
      transform="rotate(45 32 32)"
      stroke={PHOTO_CERTIFICATE_COLORS.teal}
      strokeWidth="2"
      fill={PHOTO_CERTIFICATE_COLORS.background}
    />
    <circle
      cx="32"
      cy="32"
      r="16"
      stroke={PHOTO_CERTIFICATE_COLORS.taupe}
      strokeWidth="1.25"
    />
    <text
      x="32"
      y="37"
      textAnchor="middle"
      fill={PHOTO_CERTIFICATE_COLORS.teal}
      fontSize="12"
      fontWeight="700"
      fontFamily="Amiri, serif"
    >
      حافظ
    </text>
  </svg>
);
