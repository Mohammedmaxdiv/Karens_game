export type WorldStatus = 'available' | 'coming_soon';

export interface WorldItem {
  id: string;
  order: number;
  nameAr: string;
  nameEn?: string;
  description: string;
  imageSrc?: string;
  status: WorldStatus;
}

export const COVER_BACKGROUND_IMAGE =
  '/src/assets/images/cover_karins_planet_1796976369520.jpg';

export const WORLDS: WorldItem[] = [
  {
    id: 'karin',
    order: 1,
    nameAr: 'كارين',
    nameEn: 'KARIN',
    description: 'عالم قتال وسحر ووحوش وبوابات وزنازين ونظام الصيادين.',
    imageSrc: '/src/assets/images/world_karin_hunters_1796976381407.jpg',
    status: 'available',
  },
  {
    id: 'kingdoms',
    order: 2,
    nameAr: 'عالم الممالك والوحوش',
    description: 'ممالك متصارعة، قلاع شاهقة، ووحوش أسطورية تحكم البراري والسماء.',
    imageSrc: '/src/assets/images/world_kingdoms_beasts_1796976371490.jpg',
    status: 'available',
  },
  {
    id: 'celestial-sanctuary',
    order: 3,
    nameAr: 'السديم المعلق',
    description: 'جزر رخامية تسبح فوق الغيوم وتربطها سلاسل ذهبية قديمة.',
    imageSrc: '/src/assets/images/world_sky_sanctuary_1796976370143.jpg',
    status: 'coming_soon',
  },
  {
    id: 'obsidian-dunes',
    order: 4,
    nameAr: 'حصن الرمال الأبدية',
    description: 'قلاع حجرية منقوشة بالرونية السحرية وسط صحراء التوأم القمري.',
    imageSrc: '/src/assets/images/world_abyss_citadel_1796976371701.jpg',
    status: 'coming_soon',
  },
  {
    id: 'frozen-spire',
    order: 5,
    nameAr: 'وادي الصقيع المذهب',
    description: 'أبراج جليدية متلألئة وشلالات متجمدة تقود نحو معبد النجوم.',
    imageSrc: '/src/assets/images/world_frozen_spire_1796976373146.jpg',
    status: 'coming_soon',
  },
  {
    id: 'astral-throne',
    order: 6,
    nameAr: 'عرش النجوم الغارق',
    description: 'أطلال فلكية صامتة تطفو على حافة المجرة بانتظار المستكشفين.',
    status: 'coming_soon',
  },
];

export type WorldProfilesMap = Record<string, string>;

const PROFILES_STORAGE_KEY = 'karins_world_profiles';

export function loadWorldProfiles(): WorldProfilesMap {
  try {
    const raw = window.localStorage.getItem(PROFILES_STORAGE_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null) return {};
    const result: WorldProfilesMap = {};
    for (const [key, value] of Object.entries(parsed)) {
      if (typeof value === 'string' && value.trim().length > 0) {
        result[key] = value.trim();
      }
    }
    return result;
  } catch {
    return {};
  }
}

export function saveWorldProfile(worldId: string, characterName: string): WorldProfilesMap {
  const existing = loadWorldProfiles();
  const next: WorldProfilesMap = {
    ...existing,
    [worldId]: characterName.trim(),
  };
  try {
    window.localStorage.setItem(PROFILES_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors in restricted environments
  }
  return next;
}
