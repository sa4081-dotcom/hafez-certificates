export interface CertificateData {
  title: string;
  introLine1: string;
  introLine2: string;
  studentName: string;
  leaveBlankForHandwriting: boolean;
  circleName: string;
  gradePrefix: string;
  grade: string;
  examName: string;
  closingLine: string;
  dateLabel: string;
  teacherTitle: string;
  teacherName: string;
  supervisorTitle: string;
  supervisorName: string;
  directorTitle: string;
  directorName: string;
  showSeal: boolean;
  showOfficialLogo: boolean;
  showExtraSignatures: boolean;
  logoUrl: string;
}

export const OFFICIAL_LOGO_PATH = '/assets/aistudio/IMG_9485_ea681971.jpeg';

export const PHOTO_CERTIFICATE_COLORS = {
  background: '#FFFFFF',
  teal: '#1B6E73',
  tealDark: '#164E52',
  taupe: '#8A796B',
  taupeLight: '#B6A596',
  studentRedBrown: '#8B261D',
  textInk: '#1F2933',
  textMuted: '#374151',
  lineStroke: '#C5B8AA',
  sealColor: '#4B5563',
};

export const DEFAULT_CERTIFICATE_DATA: CertificateData = {
  title: 'شهادة إنجاز وتميز',
  introLine1: 'تتقدم إدارة جمعية تحفيظ القرآن الكريم بوادي حلي ( حافظ )',
  introLine2: 'بأصدق التهاني والتبريكات',
  studentName: '',
  leaveBlankForHandwriting: false,
  circleName: 'عاصم بن أبي النجود',
  gradePrefix: 'نظير حصوله على درجة',
  grade: 'ممتاز',
  examName: 'المسارات ( الألماسي )',
  closingLine: 'سائلين الله له التوفيق والسداد',
  dateLabel: '',
  teacherTitle: 'مدرس الحلقة',
  teacherName: '',
  supervisorTitle: 'مدير الحلقة',
  supervisorName: '',
  directorTitle: 'إدارة الجمعية',
  directorName: '',
  showSeal: true,
  showOfficialLogo: true,
  showExtraSignatures: false,
  logoUrl: OFFICIAL_LOGO_PATH,
};
