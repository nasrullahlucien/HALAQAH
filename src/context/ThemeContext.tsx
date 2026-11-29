import React, { createContext, useContext, useState, useEffect } from 'react';

export type ThemeId = 'emerald' | 'navy' | 'gold' | 'olive' | 'mono';

export interface ThemeOption {
  id: ThemeId;
  nameTh: string;
  nameEn: string;
  nameAr: string;
  descTh: string;
  descEn: string;
  descAr: string;
  previewFrom: string;
  previewTo: string;
  dotColor: string;
  ringColor: string;
}

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'emerald',
    nameTh: 'เอมเมอรัลด์',
    nameEn: 'Emerald',
    nameAr: 'زمردي',
    descTh: 'เขียวมรกตคลาสสิก',
    descEn: 'Classic Islamic emerald',
    descAr: 'الأخضر الزمردي الكلاسيكي',
    previewFrom: '#6ee7b7',
    previewTo: '#047857',
    dotColor: '#059669',
    ringColor: '#10b981'
  },
  {
    id: 'navy',
    nameTh: 'สุขุมกรมท่า',
    nameEn: 'Executive Navy',
    nameAr: 'كحلي رسمي',
    descTh: 'น้ำเงินเข้ม ภูมิฐาน',
    descEn: 'Deep executive navy',
    descAr: 'أزرق كحلي أنيق',
    previewFrom: '#3b82f6',
    previewTo: '#1e3a8a',
    dotColor: '#1d4ed8',
    ringColor: '#2563eb'
  },
  {
    id: 'gold',
    nameTh: 'ทรายทองอบอุ่น',
    nameEn: 'Warm Gold',
    nameAr: 'ذهبي دافئ',
    descTh: 'ครีมอุ่น & ทองละมุน',
    descEn: 'Warm cream & gold',
    descAr: 'كريمي وذهبي دافئ',
    previewFrom: '#fde68a',
    previewTo: '#d97706',
    dotColor: '#d97706',
    ringColor: '#f59e0b'
  },
  {
    id: 'olive',
    nameTh: 'เขียวมะกอก',
    nameEn: 'Olive Minimal',
    nameAr: 'زيتوني هادئ',
    descTh: 'มินิมอล สงบสบายตา',
    descEn: 'Calm minimal sage',
    descAr: 'أخضر زيتوني هادئ',
    previewFrom: '#bef264',
    previewTo: '#4d7c0f',
    dotColor: '#4d7c0f',
    ringColor: '#65a30d'
  },
  {
    id: 'mono',
    nameTh: 'โมโนโครม',
    nameEn: 'Monochrome',
    nameAr: 'أحادي اللون',
    descTh: 'ขาว-เทา-ดำ เรียบเท่',
    descEn: 'Minimal studio slate',
    descAr: 'رمادي وأسود عصري',
    previewFrom: '#d4d4d8',
    previewTo: '#27272a',
    dotColor: '#27272a',
    ringColor: '#52525b'
  }
];

const THEME_STORAGE_KEY = 'halaqah_theme_id';
const DARK_STORAGE_KEY = 'halaqah_dark_mode';

interface ThemeContextType {
  themeId: ThemeId;
  setThemeId: (id: ThemeId) => void;
  isDark: boolean;
  setIsDark: (dark: boolean) => void;
  toggleDark: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [themeId, setThemeIdState] = useState<ThemeId>(() => {
    const saved = localStorage.getItem(THEME_STORAGE_KEY) as ThemeId | null;
    if (saved && THEME_OPTIONS.some((t) => t.id === saved)) {
      return saved;
    }
    return 'emerald';
  });

  const [isDark, setIsDarkState] = useState<boolean>(() => {
    return localStorage.getItem(DARK_STORAGE_KEY) === 'true';
  });

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', themeId);
    localStorage.setItem(THEME_STORAGE_KEY, themeId);
  }, [themeId]);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem(DARK_STORAGE_KEY, String(isDark));
  }, [isDark]);

  const setThemeId = (id: ThemeId) => setThemeIdState(id);
  const setIsDark = (dark: boolean) => setIsDarkState(dark);
  const toggleDark = () => setIsDarkState((prev) => !prev);

  return (
    <ThemeContext.Provider value={{ themeId, setThemeId, isDark, setIsDark, toggleDark }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within a ThemeProvider');
  return ctx;
};
