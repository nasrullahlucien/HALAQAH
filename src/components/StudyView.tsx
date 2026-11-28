import React from 'react';
import { BookOpen, ClipboardList, Globe } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { AmanahView } from './AmanahView';
import { QuranView } from './QuranView';
import { GenFaView } from './GenFaView';
import { AppData } from '../types';

export type StudySubTab = 'amanah' | 'quran' | 'genfa';

interface StudyViewProps {
  data: AppData;
  adminPin?: string;
  onRefreshData: () => Promise<void> | void;
  subTab: StudySubTab;
  onSubTabChange: (subTab: StudySubTab) => void;
}

export const StudyView: React.FC<StudyViewProps> = ({
  data,
  adminPin,
  onRefreshData,
  subTab,
  onSubTabChange
}) => {
  const { t } = useLanguage();

  return (
    <div className="space-y-4 pb-20">
      {/* ส่วนหัวสลับโหมดวิชาการ */}
      <div className="bg-white rounded-2xl p-3.5 sm:p-4 border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="p-2 rounded-xl bg-emerald-50 text-emerald-700 shrink-0">
            <BookOpen size={20} />
          </span>
          <div>
            <h2 className="text-base font-bold text-slate-900 leading-tight">
              {t('tabStudy')}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {subTab === 'amanah' 
                ? t('subTabAmanah') 
                : subTab === 'quran' 
                ? t('subTabQuran') 
                : t('subTabGenfa')}
            </p>
          </div>
        </div>

        {/* ปุ่มสลับ 3 โหมดย่อย: อามานะฮ์ vs กุรอาน & ตัฟซีร vs GenFa */}
        <div className="bg-slate-100 p-1 rounded-xl flex items-center text-xs font-semibold self-start sm:self-auto overflow-x-auto max-w-full">
          <button
            onClick={() => onSubTabChange('amanah')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all shrink-0 ${
              subTab === 'amanah'
                ? 'bg-white text-emerald-800 shadow-2xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <ClipboardList size={14} />
            <span>{t('subTabAmanah')}</span>
          </button>

          <button
            onClick={() => onSubTabChange('quran')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all shrink-0 ${
              subTab === 'quran'
                ? 'bg-white text-emerald-800 shadow-2xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <BookOpen size={14} />
            <span>{t('subTabQuran')}</span>
          </button>

          <button
            onClick={() => onSubTabChange('genfa')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all shrink-0 ${
              subTab === 'genfa'
                ? 'bg-white text-emerald-800 shadow-2xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Globe size={14} />
            <span>GenFa</span>
          </button>
        </div>
      </div>

      {/* เนื้อหาตามโหมดที่เลือก */}
      {subTab === 'amanah' && (
        <AmanahView
          data={data}
          adminPin={adminPin}
          onRefreshData={onRefreshData}
        />
      )}

      {subTab === 'quran' && (
        <QuranView />
      )}

      {subTab === 'genfa' && (
        <GenFaView />
      )}
    </div>
  );
};
