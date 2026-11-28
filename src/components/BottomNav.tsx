import React from 'react';
import { LayoutDashboard, Table, ArrowLeftRight, CheckSquare, Users, BookOpen, ClipboardList } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export type TabType = 'dashboard' | 'matrix' | 'transactions' | 'attendance' | 'amanah' | 'quran' | 'members';

interface BottomNavProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
  overdueCount: number;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  onTabChange,
  overdueCount
}) => {
  const { t } = useLanguage();

  const tabs = [
    { id: 'dashboard' as TabType, label: t('tabDashboard'), icon: LayoutDashboard },
    { id: 'matrix' as TabType, label: t('tabMatrix'), icon: Table, badge: overdueCount > 0 ? overdueCount : undefined },
    { id: 'transactions' as TabType, label: t('tabTransactions'), icon: ArrowLeftRight },
    { id: 'attendance' as TabType, label: t('tabAttendance'), icon: CheckSquare },
    { id: 'amanah' as TabType, label: t('tabAmanah'), icon: ClipboardList },
    { id: 'quran' as TabType, label: t('tabQuran'), icon: BookOpen },
    { id: 'members' as TabType, label: t('tabMembers'), icon: Users },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200 pb-safe shadow-lg">
      <div className="max-w-xl mx-auto grid grid-cols-7 h-16">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`relative flex flex-col items-center justify-center py-1 transition-all duration-200 ${
                isActive
                  ? 'text-emerald-600 font-semibold scale-105'
                  : 'text-slate-500 hover:text-slate-700 font-normal'
              }`}
            >
              <div className="relative">
                <Icon size={18} className={isActive ? 'stroke-[2.3]' : 'stroke-2'} />
                {tab.badge !== undefined && (
                  <span className="absolute -top-1.5 -right-2 bg-rose-500 text-white text-[9px] font-bold px-1 py-0.2 rounded-full min-w-3.5 text-center leading-tight shadow-xs">
                    {tab.badge}
                  </span>
                )}
              </div>
              <span className="text-[9px] sm:text-[10px] mt-1 leading-tight tracking-tight truncate max-w-[46px] sm:max-w-[54px]">
                {tab.label}
              </span>
              {isActive && (
                <span className="absolute bottom-1 w-4 h-0.5 bg-emerald-600 rounded-full" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
