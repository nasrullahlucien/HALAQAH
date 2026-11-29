import React from 'react';
import { Table, ArrowLeftRight, Wallet } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { MatrixView } from './MatrixView';
import { TransactionsView } from './TransactionsView';
import { AppData, Member, Session } from '../types';

interface FinanceViewProps {
  data: AppData;
  onSelectMember: (member: Member) => void;
  onOpenSessionModal: () => void;
  onSelectSession?: (session: Session) => void;
  isAdmin: boolean;
  adminPin: string;
  onOpenAdminModal: () => void;
  onRefreshData: () => Promise<void>;
  subTab: 'matrix' | 'transactions';
  onSubTabChange: (subTab: 'matrix' | 'transactions') => void;
  transactionInitialTab?: 'income' | 'expense' | 'history';
  transactionInitialMemberId?: string;
  onQuickRecordPayment?: (memberId: string) => void;
}

export const FinanceView: React.FC<FinanceViewProps> = ({
  data,
  onSelectMember,
  onOpenSessionModal,
  onSelectSession,
  isAdmin,
  adminPin,
  onOpenAdminModal,
  onRefreshData,
  subTab,
  onSubTabChange,
  transactionInitialTab,
  transactionInitialMemberId,
  onQuickRecordPayment
}) => {
  const { t } = useLanguage();

  return (
    <div className="space-y-4 pb-20">
      {/* ส่วนหัวสลับโหมดการเงิน */}
      <div className="bg-white rounded-2xl p-3.5 sm:p-4 border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="p-2 rounded-xl bg-emerald-50 text-emerald-700 shrink-0">
            <Wallet size={20} />
          </span>
          <div>
            <h2 className="text-base font-bold text-slate-900 leading-tight">
              {t('tabFinance')}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {subTab === 'matrix' ? t('subTabMatrix') : t('subTabTransactions')}
            </p>
          </div>
        </div>

        {/* ปุ่มสลับโหมด: ตารางเงินรวม vs บันทึกรับ-จ่าย */}
        <div className="bg-slate-100 p-1 rounded-xl flex items-center text-xs font-semibold self-start sm:self-auto">
          <button
            onClick={() => onSubTabChange('matrix')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
              subTab === 'matrix'
                ? 'bg-white text-emerald-800 shadow-2xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Table size={14} />
            <span>{t('subTabMatrix')}</span>
          </button>

          <button
            onClick={() => onSubTabChange('transactions')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
              subTab === 'transactions'
                ? 'bg-white text-emerald-800 shadow-2xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <ArrowLeftRight size={14} />
            <span>{t('subTabTransactions')}</span>
          </button>
        </div>
      </div>

      {/* เนื้อหาตามโหมดที่เลือก */}
      {subTab === 'matrix' ? (
        <MatrixView
          data={data}
          onSelectMember={onSelectMember}
          onOpenSessionModal={onOpenSessionModal}
          onSelectSession={onSelectSession}
          onQuickRecordPayment={onQuickRecordPayment}
          isAdmin={isAdmin}
        />
      ) : (
        <TransactionsView
          data={data}
          isAdmin={isAdmin}
          adminPin={adminPin}
          onOpenAdminModal={onOpenAdminModal}
          onRefreshData={onRefreshData}
          initialSubTab={transactionInitialTab}
          initialMemberId={transactionInitialMemberId}
        />
      )}
    </div>
  );
};
