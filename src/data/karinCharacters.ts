export interface KarinCharacterPreset {
  id: string;
  nameAr: string;
  roleAr?: string;
  description: string;
  imageSrc: string;
  // جهز لإضافة خصائص، عتاد، مهارات أو تفاصيل للشخصيات لاحقاً
  customAttributes?: Record<string, unknown>;
}

export const KARIN_CHARACTER_PRESETS: KarinCharacterPreset[] = [
  {
    id: 'kyle',
    nameAr: 'كايل',
    roleAr: 'صياد الظل',
    description: 'تصميم مقاتل بزي جلدي مذهب وخناجر طاقة مزدوجة مع وشاح داكن.',
    imageSrc: '/src/assets/images/karin_hunter_kyle_1797071221931.jpg',
    customAttributes: {},
  },
  {
    id: 'lyra',
    nameAr: 'ليرا',
    roleAr: 'ساحرة الهالة',
    description: 'تصميم ساحرة برداء أبيض كحلي مطرز بالذهب ودوائر طاقة أثيرية متوهجة.',
    imageSrc: '/src/assets/images/karin_hunter_lyra_1797071222207.jpg',
    customAttributes: {},
  },
  {
    id: 'zain',
    nameAr: 'زين',
    roleAr: 'فارس الحصن',
    description: 'تصميم دروع فولاذية ثقيلة مع نقوش ذهبية فاخرة ورمح طويل متوهج.',
    imageSrc: '/src/assets/images/karin_hunter_zain_1797071222974.jpg',
    customAttributes: {},
  },
  {
    id: 'akira',
    nameAr: 'أكيرا',
    roleAr: 'قناص الرونية',
    description: 'تصميم رامي أثيري بعباءة صيد تكتيكية ورموز ذهبية وقوس طاقة مشع.',
    imageSrc: '/src/assets/images/karin_hunter_akira_1797071222626.jpg',
    customAttributes: {},
  },
];
