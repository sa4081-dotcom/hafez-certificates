export type ThemeId = 'emerald-gold' | 'royal-ivory' | 'diamond-navy';
export type FrameStyleId = 'islamic-arabesque' | 'classic-double';

export interface ThemePalette {
  id: ThemeId;
  name: string;
  description: string;
  paperBg: string;
  innerSurface: string;
  primary: string;
  secondary: string;
  gold: string;
  goldLight: string;
  textMain: string;
  textMuted: string;
  swatchColors: [string, string, string];
}

export const CERTIFICATE_THEMES: Record<ThemeId, ThemePalette> = {
  'emerald-gold': {
    id: 'emerald-gold',
    name: 'الزمردي والذهب',
    description: 'طابع رسمي وقور مستوحى من الجمعيات القرآنية',
    paperBg: '#FCFBF7',
    innerSurface: '#FFFFFF',
    primary: '#0F4C3A',
    secondary: '#17664E',
    gold: '#A67C2E',
    goldLight: '#D8B979',
    textMain: '#1A2420',
    textMuted: '#4A5D55',
    swatchColors: ['#0F4C3A', '#A67C2E', '#FCFBF7'],
  },
  'diamond-navy': {
    id: 'diamond-navy',
    name: 'الكحلي الألماسي',
    description: 'مظهر احتفالي فاخر يليق باختبار المسار الألماسي',
    paperBg: '#FAFBFD',
    innerSurface: '#FFFFFF',
    primary: '#162A4C',
    secondary: '#223E6E',
    gold: '#B08535',
    goldLight: '#DFC286',
    textMain: '#131D2E',
    textMuted: '#4A586E',
    swatchColors: ['#162A4C', '#B08535', '#FAFBFD'],
  },
  'royal-ivory': {
    id: 'royal-ivory',
    name: 'العاجي الملكي',
    description: 'ورق تراثي دافئ بزخرفة ذهبية وبرونزية ناعمة',
    paperBg: '#FAF6EC',
    innerSurface: '#FFFDF8',
    primary: '#5C3D18',
    secondary: '#7C5424',
    gold: '#9E7325',
    goldLight: '#D4B06A',
    textMain: '#261C10',
    textMuted: '#63513B',
    swatchColors: ['#5C3D18', '#9E7325', '#FAF6EC'],
  },
};

export interface CertificateData {
  title: string;
  bismillah: string;
  associationHeader: string;
  introLine: string;
  studentName: string;
  leaveBlankForHandwriting: boolean;
  circlePrefix: string;
  circleName: string;
  achievementLine: string;
  closingLine: string;
  dateLabel: string;
  teacherTitle: string;
  teacherName: string;
  supervisorTitle: string;
  supervisorName: string;
  directorTitle: string;
  directorName: string;
  showSeal: boolean;
  showBismillah: boolean;
  showOfficialLogo: boolean;
  showLogoWatermark: boolean;
  watermarkOpacity: 'light' | 'medium';
  logoUrl: string;
  theme: ThemeId;
  frameStyle: FrameStyleId;
  studentNameScale: 'md' | 'lg' | 'xl';
}

export const OFFICIAL_LOGO_PATH = '/assets/aistudio/IMG_9485_ea681971.jpeg';

export const DEFAULT_CERTIFICATE_DATA: CertificateData = {
  title: 'شهادة انجاز وتميز',
  bismillah: 'بسم الله الرحمن الرحيم',
  associationHeader: 'جمعية تحفيظ القرآن الكريم بوادي حلي ( حافظ )',
  introLine: 'تتقدم إدارة جمعية تحفيظ القرآن الكريم بوادي حلي ( حافظ ) بأصدق التهاني والتبريكات للطالب /',
  studentName: '',
  leaveBlankForHandwriting: false,
  circlePrefix: 'من حلقة',
  circleName: 'عاصم بن أبي النجود',
  achievementLine: 'نظير حصوله على تقدير ممتاز في اختبار المسار الألماسي',
  closingLine: 'سائلين الله له التوفيق والسداد',
  dateLabel: '',
  teacherTitle: 'معلم الحلقة',
  teacherName: '',
  supervisorTitle: 'مدير الحلقة',
  supervisorName: '',
  directorTitle: 'إدارة الجمعية',
  directorName: '',
  showSeal: true,
  showBismillah: true,
  showOfficialLogo: true,
  showLogoWatermark: true,
  watermarkOpacity: 'light',
  logoUrl: OFFICIAL_LOGO_PATH,
  theme: 'emerald-gold',
  frameStyle: 'islamic-arabesque',
  studentNameScale: 'lg',
};
