import React, { useState, useRef, useEffect } from 'react';
import {
  RefreshCw,
  ShieldCheck,
  ShieldAlert,
  Settings,
  WifiOff,
  Palette,
  Menu,
  X,
  Moon,
  Sun,
  Globe,
  ChevronRight
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { Language } from '../i18n/translations';
import { useTheme, THEME_OPTIONS } from '../context/ThemeContext';

interface HeaderProps {
  groupName: string;
  isAdmin: boolean;
  isOffline: boolean;
  isLoading: boolean;
  onRefresh: () => void;
  onOpenThemeModal: () => void;
  onOpenAdminModal: () => void;
  onOpenSettingsModal: () => void;
}

const LANG_OPTIONS: { code: Language; flag: string; label: string }[] = [
  { code: 'th', flag: '🇹🇭', label: 'ไทย' },
  { code: 'en', flag: '🇬🇧', label: 'EN' },
  { code: 'ar', flag: '🇸🇦', label: 'عربي' }
];

export const Header: React.FC<HeaderProps> = ({
  groupName,
  isAdmin,
  isOffline,
  isLoading,
  onRefresh,
  onOpenThemeModal,
  onOpenAdminModal,
  onOpenSettingsModal
}) => {
  const { t, language, setLanguage } = useLanguage();
  const { themeId, isDark, toggleDark } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // ปิดเมนูเมื่อแตะพื้นที่ด้านนอก
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    if (menuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [menuOpen]);

  const activeThemeObj = THEME_OPTIONS.find((item) => item.id === themeId) || THEME_OPTIONS[0];
  const activeThemeName =
    language === 'th'
      ? activeThemeObj.nameTh
      : language === 'en'
      ? activeThemeObj.nameEn
      : activeThemeObj.nameAr;

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 py-3 shadow-xs">
      <div className="max-w-5xl mx-auto flex items-center justify-between gap-3">
        {/* ด้านซ้าย: โลโก้ HALAQAH + ชื่อกลุ่มเต็มๆ */}
        <div className="flex items-center space-x-2.5 rtl:space-x-reverse min-w-0">
          <div
            className="w-11 h-11 rounded-xl border border-slate-200/90 flex items-center justify-center p-1 shadow-xs shrink-0 overflow-hidden"
            style={{ backgroundColor: '#ffffff' }}
          >
            <img
              src="./halaqah-logo.webp"
              alt="HALAQAH Logo"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="min-w-0">
            <h1 className="text-sm sm:text-base font-bold text-slate-900 leading-tight flex items-center gap-1.5">
              <span className="truncate">{groupName || t('appTitle')}</span>
              {isOffline && (
                <span
                  className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-medium bg-amber-50 text-amber-700 border border-amber-200 shrink-0"
                  title={t('offlineMode')}
                >
                  <WifiOff size={11} /> {t('offlineMode')}
                </span>
              )}
            </h1>
            <p className="text-[11px] text-slate-500 whitespace-nowrap truncate mt-0.5">
              {t('appSubtitle')}
            </p>
          </div>
        </div>

        {/* ด้านขวา: คลีนสุดๆ เหลือแค่ 2 ปุ่ม (รีเฟรช + เมนูตั้งค่า) */}
        <div className="flex items-center gap-1.5 shrink-0" ref={menuRef}>
          {/* 1. ปุ่ม Refresh ข้อมูล */}
          <button
            onClick={onRefresh}
            disabled={isLoading}
            className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors active:scale-95 disabled:opacity-50"
            title={t('refreshData')}
            aria-label={t('refreshData')}
          >
            <RefreshCw size={18} className={isLoading ? 'animate-spin text-emerald-600' : ''} />
          </button>

          {/* 2. ปุ่มเมนูรวม (ภาษา + ธีม + โหมดมืด + เหรัญญิก + ตั้งค่า) */}
          <div className="relative">
            <button
              onClick={() => setMenuOpen((prev) => !prev)}
              className={`relative w-9 h-9 rounded-xl flex items-center justify-center transition-all active:scale-95 border ${
                menuOpen
                  ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                  : isAdmin
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                  : 'bg-slate-100 text-slate-700 border-slate-200/80 hover:bg-slate-200'
              }`}
              title={t('headerMenuTitle')}
              aria-label={t('headerMenuTitle')}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
              {/* จุดสีเขียวมุมขวาบนบอกสถานะเมื่อล็อกอินเป็นเหรัญญิกอยู่ */}
              {isAdmin && !menuOpen && (
                <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-white" />
              )}
            </button>

            {/* Popover Dropdown Menu */}
            {menuOpen && (
              <div className="absolute right-0 rtl:right-auto rtl:left-0 mt-2 w-72 bg-white rounded-2xl shadow-xl border border-slate-200 p-3 z-50 space-y-2.5">
                {/* 1. เลือกภาษา (3 ปุ่มแนวนอน) */}
                <div className="space-y-1.5">
                  <div className="flex items-center gap-1.5 px-1 text-[11px] font-bold text-slate-500">
                    <Globe size={12} />
                    <span>{t('languageLabel')}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-1 bg-slate-100 p-1 rounded-xl">
                    {LANG_OPTIONS.map((opt) => {
                      const active = language === opt.code;
                      return (
                        <button
                          key={opt.code}
                          type="button"
                          onClick={() => setLanguage(opt.code)}
                          className={`flex items-center justify-center gap-1 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                            active
                              ? 'bg-white text-emerald-800 shadow-2xs font-bold'
                              : 'text-slate-600 hover:text-slate-900'
                          }`}
                        >
                          <span>{opt.flag}</span>
                          <span>{opt.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="border-t border-slate-100" />

                {/* 2. ธีมสี & โหมดมืด */}
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      onOpenThemeModal();
                    }}
                    className="flex-1 flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 transition-colors text-left"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-white shrink-0 shadow-2xs"
                        style={{ backgroundColor: activeThemeObj.dotColor }}
                      >
                        <Palette size={15} />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-slate-800 truncate">
                          {t('themeModalTitle')}
                        </p>
                        <p className="text-[10px] text-slate-500 truncate">
                          {activeThemeName} • {isDark ? t('darkModeOn') : t('lightModeOn')}
                        </p>
                      </div>
                    </div>
                    <ChevronRight size={14} className="text-slate-400 shrink-0" />
                  </button>

                  {/* ปุ่มสลับโหมดมืด/สว่างด่วน 1 คลิก */}
                  <button
                    type="button"
                    onClick={toggleDark}
                    className={`w-10 h-10 rounded-xl flex items-center justify-center border transition-colors shrink-0 ${
                      isDark
                        ? 'bg-indigo-500/20 text-indigo-300 border-indigo-400/30'
                        : 'bg-amber-50 text-amber-600 border-amber-200 hover:bg-amber-100'
                    }`}
                    title={isDark ? t('lightModeOn') : t('darkModeOn')}
                  >
                    {isDark ? <Sun size={16} /> : <Moon size={16} />}
                  </button>
                </div>

                <div className="border-t border-slate-100" />

                {/* 3. โหมดผู้ดูแล / เหรัญญิก */}
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenAdminModal();
                  }}
                  className={`w-full flex items-center justify-between p-2.5 rounded-xl transition-colors text-left ${
                    isAdmin
                      ? 'bg-emerald-50 hover:bg-emerald-100/80 text-emerald-800'
                      : 'hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                        isAdmin
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {isAdmin ? <ShieldCheck size={16} /> : <ShieldAlert size={16} />}
                    </span>
                    <div>
                      <p className="text-xs font-bold leading-tight">
                        {isAdmin ? t('adminModeActiveLabel') : t('adminModeLoginLabel')}
                      </p>
                      <p className="text-[10px] text-slate-500 mt-0.5">
                        {isAdmin ? t('roleTreasurer') : t('roleMember')}
                      </p>
                    </div>
                  </div>
                  <ChevronRight size={14} className="text-slate-400 shrink-0" />
                </button>

                {/* 4. ตั้งค่าฐานข้อมูล Google Sheets (แสดงเฉพาะเหรัญญิกเท่านั้น) */}
                {isAdmin && (
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      onOpenSettingsModal();
                    }}
                    className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 transition-colors text-left text-slate-700"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="w-8 h-8 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center shrink-0">
                        <Settings size={16} />
                      </span>
                      <p className="text-xs font-semibold">{t('dbSettings')}</p>
                    </div>
                    <ChevronRight size={14} className="text-slate-400 shrink-0" />
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
