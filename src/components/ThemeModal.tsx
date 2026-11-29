import React from 'react';
import { X, Moon, Sun, Check, Palette } from 'lucide-react';
import { useTheme, THEME_OPTIONS } from '../context/ThemeContext';
import { useLanguage } from '../i18n/LanguageContext';

interface ThemeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ThemeModal: React.FC<ThemeModalProps> = ({ isOpen, onClose }) => {
  const { themeId, setThemeId, isDark, toggleDark } = useTheme();
  const { t, language } = useLanguage();

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-950/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-t-3xl sm:rounded-3xl max-w-md w-full p-5 sm:p-6 shadow-2xl border border-slate-200 relative space-y-5 max-h-[88vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Palette size={19} />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 leading-tight">
                {t('themeModalTitle')}
              </h3>
              <p className="text-[11px] text-slate-500 mt-0.5">
                {t('themeModalSubtitle')}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
            aria-label="ปิด"
          >
            <X size={20} />
          </button>
        </div>

        {/* โหมดกลางวัน / โหมดมืด (Dark Mode Switch Card) */}
        <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${
                isDark
                  ? 'bg-indigo-500/20 text-indigo-300'
                  : 'bg-amber-100 text-amber-600'
              }`}
            >
              {isDark ? <Moon size={18} /> : <Sun size={18} />}
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900">
                {isDark ? t('darkModeOn') : t('lightModeOn')}
              </p>
              <p className="text-[11px] text-slate-500">
                {t('darkModeDesc')}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={toggleDark}
            role="switch"
            aria-checked={isDark}
            className={`relative w-12 h-7 rounded-full transition-colors duration-200 shrink-0 ${
              isDark ? 'bg-emerald-600' : 'bg-slate-300'
            }`}
          >
            <span
              className={`absolute top-1 left-1 w-5 h-5 rounded-full bg-white shadow-sm transition-transform duration-200 ${
                isDark ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        {/* กริดเลือก 5 ธีมสี (สไตล์การ์ด 3 คอลัมน์เหมือนหน้าเลือกธีมสมัยใหม่) */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between px-0.5">
            <span className="text-xs font-bold text-slate-700">
              {t('selectColorTheme')}
            </span>
            <span className="text-[11px] text-slate-400">
              {t('freeAllThemes')}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            {THEME_OPTIONS.map((theme) => {
              const isSelected = themeId === theme.id;
              const label =
                language === 'th'
                  ? theme.nameTh
                  : language === 'en'
                  ? theme.nameEn
                  : theme.nameAr;
              const desc =
                language === 'th'
                  ? theme.descTh
                  : language === 'en'
                  ? theme.descEn
                  : theme.descAr;

              return (
                <button
                  key={theme.id}
                  type="button"
                  onClick={() => setThemeId(theme.id)}
                  className={`rounded-2xl overflow-hidden text-left border-2 transition-all active:scale-95 bg-white shadow-2xs flex flex-col ${
                    isSelected
                      ? 'shadow-md'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                  style={isSelected ? { borderColor: theme.ringColor } : undefined}
                >
                  {/* ส่วนพรีวิวสี Gradient ด้านบน + จุดสีประจำธีม */}
                  <div
                    className="h-16 w-full relative"
                    style={{
                      background: `linear-gradient(135deg, ${theme.previewFrom}, ${theme.previewTo})`
                    }}
                  >
                    <span
                      className="absolute bottom-2 right-2 w-5 h-5 rounded-full border-2 border-white shadow-sm"
                      style={{ backgroundColor: theme.dotColor }}
                    />
                  </div>

                  {/* ชื่อธีม + สถานะใช้งาน */}
                  <div className="p-2.5 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-bold text-slate-900 truncate leading-tight">
                        {label}
                      </p>
                      <p className="text-[10px] text-slate-500 truncate mt-0.5">
                        {desc}
                      </p>
                    </div>

                    <div className="mt-2 text-[10px] font-bold flex items-center gap-1">
                      {isSelected ? (
                        <span
                          className="inline-flex items-center gap-0.5"
                          style={{ color: theme.dotColor }}
                        >
                          <Check size={11} strokeWidth={3} />
                          <span>{t('themeActiveLabel')}</span>
                        </span>
                      ) : (
                        <span className="text-slate-400 font-medium">
                          {t('themeAvailableLabel')}
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* ปุ่มเสร็จสิ้น */}
        <button
          type="button"
          onClick={onClose}
          className="w-full py-2.5 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm transition-all active:scale-98"
        >
          {t('themeDoneBtn')}
        </button>
      </div>
    </div>
  );
};
