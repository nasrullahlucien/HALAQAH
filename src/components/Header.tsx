import React from 'react';
import { RefreshCw, ShieldCheck, ShieldAlert, Settings, WifiOff, Palette } from 'lucide-react';
import { LanguageSelector } from './LanguageSelector';
import { useLanguage } from '../i18n/LanguageContext';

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
  const { t } = useLanguage();

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 py-3 shadow-xs">
      <div className="max-w-5xl mx-auto flex items-center justify-between gap-2">
        <div className="flex items-center space-x-2.5 rtl:space-x-reverse min-w-0">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white font-bold text-lg shadow-sm shadow-emerald-200 shrink-0">
            ห
          </div>
          <div className="min-w-0">
            <h1 className="text-sm sm:text-base font-bold text-slate-900 leading-tight flex items-center gap-1.5 truncate">
              <span className="truncate">{groupName || t('appTitle')}</span>
              {isOffline && (
                <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-medium bg-amber-50 text-amber-700 border border-amber-200 shrink-0" title={t('offlineMode')}>
                  <WifiOff size={11} /> {t('offlineMode')}
                </span>
              )}
            </h1>
            <p className="text-[11px] text-slate-500 whitespace-nowrap truncate mt-0.5">
              {t('appSubtitle')}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-1 sm:space-x-1.5 rtl:space-x-reverse shrink-0">
          {/* ตัวเลือกภาษา */}
          <LanguageSelector />

          {/* ปุ่มเลือกธีมสี & โหมดมืด */}
          <button
            onClick={onOpenThemeModal}
            className="p-2 rounded-lg text-slate-500 hover:text-emerald-700 hover:bg-emerald-50 transition-colors active:scale-95"
            title={t('themeModalTitle')}
            aria-label={t('themeModalTitle')}
          >
            <Palette size={17} />
          </button>

          {/* ปุ่ม Refresh ข้อมูล */}
          <button
            onClick={onRefresh}
            disabled={isLoading}
            className="p-2 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors active:scale-95 disabled:opacity-50"
            title={t('refreshData')}
            aria-label={t('refreshData')}
          >
            <RefreshCw size={17} className={isLoading ? 'animate-spin text-emerald-600' : ''} />
          </button>

          {/* ปุ่มตั้งค่า URL API (แสดงเฉพาะเมื่อล็อกอินเป็นเหรัญญิก/ผู้ดูแลเท่านั้น) */}
          {isAdmin && (
            <button
              onClick={onOpenSettingsModal}
              className="p-2 rounded-lg text-emerald-700 bg-emerald-50 hover:bg-emerald-100 transition-colors active:scale-95 border border-emerald-200"
              title={t('dbSettings')}
              aria-label={t('dbSettings')}
            >
              <Settings size={17} />
            </button>
          )}

          {/* ปุ่มโหมดผู้ดูแล */}
          <button
            onClick={onOpenAdminModal}
            className={`flex items-center space-x-1 rtl:space-x-reverse px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 active:scale-95 ${
              isAdmin
                ? 'bg-emerald-100 text-emerald-800 border border-emerald-300 shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {isAdmin ? (
              <>
                <ShieldCheck size={14} className="text-emerald-600" />
                <span className="hidden sm:inline">{t('roleTreasurer')}</span>
              </>
            ) : (
              <>
                <ShieldAlert size={14} className="text-slate-400" />
                <span className="hidden sm:inline">{t('roleMember')}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
