import React, { useState } from 'react';
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle2,
  Users,
  Calendar,
  ArrowUpRight,
  ArrowDownLeft,
  CalendarPlus,
  BookOpen,
  Copy,
  Check,
  CheckSquare,
  ClipboardList,
  Globe,
  Sparkles
} from 'lucide-react';
import { AppData, GroupFinancialSummary } from '../types';
import { formatCurrency, formatThaiDate } from '../utils/calculations';
import { TabType } from './BottomNav';
import { useLanguage } from '../i18n/LanguageContext';

export type NavTarget =
  | TabType
  | 'matrix'
  | 'transactions'
  | 'transactions_expense'
  | 'transactions_history'
  | 'amanah'
  | 'quran'
  | 'genfa';

interface DashboardViewProps {
  data: AppData;
  summary: GroupFinancialSummary;
  isAdmin: boolean;
  onNavigateTab: (tab: NavTarget) => void;
  onOpenSessionModal: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  data,
  summary,
  isAdmin,
  onNavigateTab,
  onOpenSessionModal
}) => {
  const { t } = useLanguage();
  const [copiedLine, setCopiedLine] = useState(false);

  // เรียงลำดับอามานะฮ์ตามวันที่จริง (ใหม่สุดอยู่บนสุด)
  const latestAmanah =
    data.amanah && data.amanah.length > 0
      ? [...data.amanah].sort((a, b) => b.session_date.localeCompare(a.session_date))[0]
      : null;

  const handleQuickCopyLine = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!latestAmanah) return;
    const [y, m, d] = latestAmanah.session_date.split('-');
    const thaiYear2Digits = y ? String(parseInt(y, 10) + 543).slice(-2) : '69';
    const shortDateFormatted = `${parseInt(d, 10)}/${parseInt(m, 10)}/${thaiYear2Digits}`;

    let msg = `السلام عليكم ورحمة الله وبركاته\n\n** ฮาลาเกาะฮฺ สัปดาห์ถัดไป\n${shortDateFormatted}\n\n`;
    latestAmanah.assignments.forEach((assign) => {
      const member = data.members.find((m) => m.member_id === assign.member_id);
      const name = member?.name || assign.member_id;
      const honorific = name.startsWith('อ.') ? name : `อ.${name}`;
      if (assign.role.includes('ตัฟซีร')) {
        msg += `✍️ ${assign.role} ${assign.topic ? assign.topic + ' ' : ''}(${honorific})\n`;
      } else if (
        assign.role.includes('ฮาดิษ') ||
        assign.role.includes('ฮะดีษ') ||
        assign.role.includes('ฟิกฮฺ') ||
        assign.role.includes('ฟิกฮ์') ||
        assign.role.includes('อากีดะ') ||
        assign.role.includes('อะกีดะ')
      ) {
        msg += `📝 ${assign.role}${assign.topic ? ' ' + assign.topic : ''} (${honorific})\n`;
      } else if (assign.role.includes('ข่าว')) {
        msg += `✍️ ${assign.role} (${honorific})\n`;
      } else if (assign.role.includes('ดำเนินรายการ')) {
        msg += `✍️✍️ ${assign.role} (${honorific})\n`;
      } else {
        msg += `✍️ ${assign.role}${assign.topic ? ' ' + assign.topic : ''} (${honorific})\n`;
      }
    });
    if (latestAmanah.general_tasks?.length) {
      msg += `\n✅✅ ภารกิจผู้ศรัทธา\n`;
      latestAmanah.general_tasks.forEach((task) => (msg += `✍️ ${task}\n`));
    }
    if (latestAmanah.location) msg += `\n🏍️🚙🚲 สถานที่ ${latestAmanah.location}\n`;
    if (latestAmanah.note) msg += `\n** ${latestAmanah.note} **`;

    navigator.clipboard.writeText(msg);
    setCopiedLine(true);
    setTimeout(() => setCopiedLine(false), 2000);
  };

  // เรียงลำดับงวดนัดหมายตามวันที่จริง (ใหม่สุดอยู่บนสุด)
  const latestSession =
    data.sessions.length > 0
      ? [...data.sessions].sort((a, b) => b.session_date.localeCompare(a.session_date))[0]
      : null;

  // รวมรายการเคลื่อนไหว 5 รายการล่าสุด (รับ และ จ่าย)
  const combinedActivities = [
    ...data.payments.map((p) => {
      const member = data.members.find((m) => m.member_id === p.member_id);
      return {
        id: p.payment_id,
        type: 'income' as const,
        date: p.date,
        title: `${t('tabRecordIncome')} - ${member?.name || p.member_id}`,
        subtext: p.note || t('defaultPaymentNote'),
        amount: p.amount,
        createdAt: p.created_at || p.date
      };
    }),
    ...data.expenses.map((e) => ({
      id: e.expense_id,
      type: 'expense' as const,
      date: e.date,
      title: e.item,
      subtext: `${e.category} (${e.expense_type === 'communal' ? t('communalGroup') : t('individualPerson')})`,
      amount: e.amount,
      createdAt: e.created_at || e.date
    }))
  ]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5);

  return (
    <div className="space-y-4 pb-20">
      {/* 1. การ์ดยอดคงเหลือกองกลาง (Main Treasury Hero Card) */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-800 via-emerald-700 to-teal-800 text-white p-6 shadow-md">
        <div className="absolute top-0 right-0 -mr-6 -mt-6 w-36 h-36 bg-white/10 rounded-full blur-xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-6 -mb-6 w-32 h-32 bg-emerald-500/20 rounded-full blur-lg pointer-events-none" />

        <div className="relative z-10">
          <div className="flex items-center justify-between text-emerald-100 text-xs font-medium mb-1">
            <span className="flex items-center gap-1.5">
              <Wallet size={16} /> {t('groupBalance')}
            </span>
            <span className="bg-white/15 px-2.5 py-0.5 rounded-full text-[11px] backdrop-blur-xs">
              {data.config.group_name || 'หะละเกาะฮฺ'}
            </span>
          </div>

          <div className="text-3xl font-extrabold tracking-tight mt-1 mb-4">
            ฿{formatCurrency(summary.groupBalance)}
          </div>

          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-white/15 text-xs">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-200">
                <TrendingUp size={16} />
              </div>
              <div>
                <p className="text-emerald-200 text-[11px]">{t('totalInflow')}</p>
                <p className="font-semibold text-white">฿{formatCurrency(summary.totalInflows)}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-rose-500/20 text-rose-200">
                <TrendingDown size={16} />
              </div>
              <div>
                <p className="text-emerald-200 text-[11px]">{t('totalOutflow')}</p>
                <p className="font-semibold text-white">฿{formatCurrency(summary.totalOutflows)}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. สรุปสถานะสมาชิกและยอดค้างชำระ (Alert & Overview Cards) */}
      <div className="grid grid-cols-2 gap-3">
        {/* กล่องสมาชิกค้างชำระ */}
        <div
          onClick={() => onNavigateTab('matrix')}
          className={`p-4 rounded-2xl border transition-all cursor-pointer ${
            summary.overdueMembersCount > 0
              ? 'bg-rose-50/70 border-rose-200 hover:bg-rose-50'
              : 'bg-emerald-50/70 border-emerald-200 hover:bg-emerald-50'
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-600">{t('overdue')}</span>
            <div
              className={`p-1.5 rounded-lg ${
                summary.overdueMembersCount > 0
                  ? 'bg-rose-100 text-rose-700'
                  : 'bg-emerald-100 text-emerald-700'
              }`}
            >
              {summary.overdueMembersCount > 0 ? (
                <AlertTriangle size={16} />
              ) : (
                <CheckCircle2 size={16} />
              )}
            </div>
          </div>

          {summary.overdueMembersCount > 0 ? (
            <>
              <div className="flex items-baseline gap-1.5">
                <span className="text-2xl font-bold text-rose-600">
                  {summary.overdueMembersCount}
                </span>
                <span className="text-xs text-slate-500">{t('unitPeople')}</span>
              </div>
              <p className="text-[11px] text-slate-500 mt-1">
                {t('overdue')}: ฿{formatCurrency(summary.totalOverdueAmount)}
              </p>
            </>
          ) : (
            <>
              <div className="flex items-baseline gap-1.5">
                <span className="text-2xl font-bold text-emerald-700">0</span>
                <span className="text-xs text-emerald-600">{t('unitPeople')}</span>
              </div>
              <p className="text-[11px] text-emerald-700 mt-1 font-semibold">
                {t('allPaidUp')}
              </p>
            </>
          )}
        </div>

        {/* กล่องสมาชิกทั้งหมด */}
        <div
          onClick={() => onNavigateTab('members')}
          className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-slate-300 transition-all cursor-pointer"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-600">{t('totalMembers')}</span>
            <div className="p-1.5 rounded-lg bg-emerald-50 text-emerald-700">
              <Users size={16} />
            </div>
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-bold text-slate-800">
              {summary.activeMembersCount}
            </span>
            <span className="text-xs text-slate-500">/{summary.totalMembersCount}</span>
          </div>
          <p className="text-[11px] text-emerald-600 mt-1 font-medium">
            {t('advanceCount', { count: summary.advanceMembersCount })}
          </p>
        </div>
      </div>

      {/* 3. เมนูลัดสไตล์ Modern Banking / Apple (คลีน โปร่ง ไอคอนตรงแนวเป๊ะ) */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-4 space-y-3 shadow-xs">
        <div className="flex items-center justify-between px-0.5">
          <h3 className="text-xs font-bold text-slate-800 tracking-tight flex items-center gap-1.5">
            <Sparkles size={13} className="text-emerald-600" />
            <span>{t('quickActions')}</span>
          </h3>
          <span className="text-[11px] text-slate-400">{t('quickAccessHint')}</span>
        </div>

        {/* 6 ปุ่มลัด: Clean Grid พื้นขาว + Soft Pastel Squircle Icons */}
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-x-2 gap-y-2.5">
          {/* 1. เช็คชื่อ */}
          <button
            onClick={() => onNavigateTab('attendance')}
            className="flex flex-col items-center justify-start py-2 px-1 rounded-2xl hover:bg-slate-50 active:scale-95 transition-all group"
          >
            <div className="w-12 h-12 rounded-2xl bg-sky-50 text-sky-600 ring-1 ring-inset ring-sky-100 flex items-center justify-center mb-1.5 group-hover:scale-105 group-hover:bg-sky-100/80 transition-all">
              <CheckSquare size={21} strokeWidth={2.1} />
            </div>
            <span className="text-[11px] sm:text-xs font-semibold text-slate-700 group-hover:text-slate-900 whitespace-nowrap truncate max-w-full">
              {t('quickAttendance')}
            </span>
          </button>

          {/* 2. อามานะฮ์ */}
          <button
            onClick={() => onNavigateTab('amanah')}
            className="flex flex-col items-center justify-start py-2 px-1 rounded-2xl hover:bg-slate-50 active:scale-95 transition-all group"
          >
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 ring-1 ring-inset ring-amber-100 flex items-center justify-center mb-1.5 group-hover:scale-105 group-hover:bg-amber-100/80 transition-all">
              <ClipboardList size={21} strokeWidth={2.1} />
            </div>
            <span className="text-[11px] sm:text-xs font-semibold text-slate-700 group-hover:text-slate-900 whitespace-nowrap truncate max-w-full">
              {t('quickAmanah')}
            </span>
          </button>

          {/* 3. อัลกุรอาน */}
          <button
            onClick={() => onNavigateTab('quran')}
            className="flex flex-col items-center justify-start py-2 px-1 rounded-2xl hover:bg-slate-50 active:scale-95 transition-all group"
          >
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 ring-1 ring-inset ring-emerald-100 flex items-center justify-center mb-1.5 group-hover:scale-105 group-hover:bg-emerald-100/80 transition-all">
              <BookOpen size={21} strokeWidth={2.1} />
            </div>
            <span className="text-[11px] sm:text-xs font-semibold text-slate-700 group-hover:text-slate-900 whitespace-nowrap truncate max-w-full">
              {t('quickQuran')}
            </span>
          </button>

          {/* 4. GenFa */}
          <button
            onClick={() => onNavigateTab('genfa')}
            className="flex flex-col items-center justify-start py-2 px-1 rounded-2xl hover:bg-slate-50 active:scale-95 transition-all group"
          >
            <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-600 ring-1 ring-inset ring-teal-100 flex items-center justify-center mb-1.5 group-hover:scale-105 group-hover:bg-teal-100/80 transition-all">
              <Globe size={21} strokeWidth={2.1} />
            </div>
            <span className="text-[11px] sm:text-xs font-semibold text-slate-700 group-hover:text-slate-900 whitespace-nowrap truncate max-w-full">
              {t('quickGenfa')}
            </span>
          </button>

          {/* 5. ตารางเงิน */}
          <button
            onClick={() => onNavigateTab('matrix')}
            className="flex flex-col items-center justify-start py-2 px-1 rounded-2xl hover:bg-slate-50 active:scale-95 transition-all group"
          >
            <div className="w-12 h-12 rounded-2xl bg-violet-50 text-violet-600 ring-1 ring-inset ring-violet-100 flex items-center justify-center mb-1.5 group-hover:scale-105 group-hover:bg-violet-100/80 transition-all">
              <Wallet size={21} strokeWidth={2.1} />
            </div>
            <span className="text-[11px] sm:text-xs font-semibold text-slate-700 group-hover:text-slate-900 whitespace-nowrap truncate max-w-full">
              {t('quickFinance')}
            </span>
          </button>

          {/* 6. สมาชิก */}
          <button
            onClick={() => onNavigateTab('members')}
            className="flex flex-col items-center justify-start py-2 px-1 rounded-2xl hover:bg-slate-50 active:scale-95 transition-all group"
          >
            <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-600 ring-1 ring-inset ring-slate-200/80 flex items-center justify-center mb-1.5 group-hover:scale-105 group-hover:bg-slate-200/70 transition-all">
              <Users size={21} strokeWidth={2.1} />
            </div>
            <span className="text-[11px] sm:text-xs font-semibold text-slate-700 group-hover:text-slate-900 whitespace-nowrap truncate max-w-full">
              {t('quickMembers')}
            </span>
          </button>
        </div>

        {/* แถบการจัดการด่วนสำหรับผู้ดูแล (เหรัญญิก) — ปรับเป็นปุ่ม Soft Pill สมดุล 3 ช่อง */}
        {isAdmin && (
          <div className="pt-3 border-t border-slate-100 space-y-2">
            <span className="text-[11px] font-semibold text-slate-500 flex items-center gap-1 px-0.5">
              <span>{t('adminQuickTitle')}</span>
            </span>

            <div className="grid grid-cols-3 gap-2 text-xs">
              <button
                onClick={onOpenSessionModal}
                className="flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200/90 font-semibold transition-all active:scale-95 whitespace-nowrap"
              >
                <CalendarPlus size={14} className="text-slate-500 shrink-0" />
                <span className="truncate">{t('addSession')}</span>
              </button>

              <button
                onClick={() => onNavigateTab('transactions')}
                className="flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200/90 font-semibold transition-all active:scale-95 whitespace-nowrap"
              >
                <ArrowDownLeft size={14} className="text-emerald-600 shrink-0" />
                <span className="truncate">+ {t('btnIncome')}</span>
              </button>

              <button
                onClick={() => onNavigateTab('transactions_expense')}
                className="flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200/90 font-semibold transition-all active:scale-95 whitespace-nowrap"
              >
                <ArrowUpRight size={14} className="text-rose-600 shrink-0" />
                <span className="truncate">- {t('btnExpense')}</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* 4. การ์ดอามานะฮ์ประจำสัปดาห์ (Amanah Featured Card) */}
      {latestAmanah && (
        <div
          onClick={() => onNavigateTab('amanah')}
          className="bg-gradient-to-br from-amber-500/10 via-amber-50 to-orange-50 border border-amber-200/80 rounded-2xl p-4 shadow-2xs hover:border-amber-400 transition-all cursor-pointer relative overflow-hidden"
        >
          <div className="flex items-center justify-between mb-2.5">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-amber-500 text-white flex items-center justify-center font-bold shadow-2xs">
                <BookOpen size={16} />
              </div>
              <div>
                <h3 className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                  <span>{t('cardAmanahHeader')}</span>
                  <span className="text-[10px] bg-amber-200/60 text-amber-900 font-semibold px-1.5 py-0.2 rounded-full">
                    {formatThaiDate(latestAmanah.session_date)}
                  </span>
                </h3>
                <p className="text-[11px] text-slate-500">{t('rolesSectionTitle')}</p>
              </div>
            </div>

            <button
              onClick={handleQuickCopyLine}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-xl text-[11px] font-bold transition-all shadow-2xs active:scale-95 ${
                copiedLine
                  ? 'bg-emerald-600 text-white'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {copiedLine ? <Check size={12} /> : <Copy size={12} className="text-amber-600" />}
              <span>{copiedLine ? t('copiedDone') : t('btnCopyLine')}</span>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2 text-[11px] pt-1">
            {latestAmanah.assignments.slice(0, 4).map((assign, i) => {
              const mem = data.members.find((m) => m.member_id === assign.member_id);
              const rawName = mem?.name || assign.member_id;
              const displayName = rawName.startsWith('อ.') ? rawName : `อ.${rawName}`;
              return (
                <div key={i} className="flex items-center gap-1.5 text-slate-700 truncate">
                  <span className="text-amber-600 font-bold">✍️</span>
                  <span className="font-semibold text-slate-800">{assign.role}:</span>
                  <span className="text-slate-600 truncate">{displayName}</span>
                </div>
              );
            })}
          </div>

          {latestAmanah.assignments.length > 4 && (
            <div className="mt-2.5 pt-2 border-t border-amber-200/50 text-[11px] font-semibold text-amber-800 text-right">
              {t('moreRolesCount', { count: latestAmanah.assignments.length - 4 })}
            </div>
          )}
        </div>
      )}

      {/* 5. นัดหมายล่าสุด (Latest Session) */}
      {latestSession && (
        <div className="bg-white rounded-2xl border border-slate-200 p-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center border border-amber-200 shrink-0">
              <Calendar size={20} />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs font-bold text-slate-900">
                  {t('latestSession')}: {formatThaiDate(latestSession.session_date)}
                </span>
                {Number(latestSession.amount_per_session) > 0 ? (
                  <span className="text-[10px] bg-slate-100 px-1.5 py-0.5 rounded text-slate-600 font-medium">
                    {t('perPerson', { amount: latestSession.amount_per_session })}
                  </span>
                ) : (
                  <span className="text-[10px] bg-sky-50 text-sky-700 border border-sky-200 px-1.5 py-0.5 rounded font-semibold">
                    {t('noFeeSessionBadge')}
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500 mt-0.5 truncate max-w-[220px] sm:max-w-md">
                {latestSession.topic_or_note || t('defaultSessionTopic')}
              </p>
            </div>
          </div>
          <button
            onClick={() => onNavigateTab('attendance')}
            className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 px-3 py-1.5 bg-emerald-50 rounded-lg hover:bg-emerald-100 transition-colors shrink-0"
          >
            {t('btnAttendance')}
          </button>
        </div>
      )}

      {/* 6. รายการเคลื่อนไหวล่าสุด (Recent Activities) */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
            {t('recentActivities')}
          </h3>
          <button
            onClick={() => onNavigateTab('transactions_history')}
            className="text-xs text-emerald-700 font-medium hover:underline"
          >
            {t('viewAll')}
          </button>
        </div>

        {combinedActivities.length === 0 ? (
          <p className="text-center py-6 text-xs text-slate-400">{t('noTransactionsYet')}</p>
        ) : (
          <div className="divide-y divide-slate-100">
            {combinedActivities.map((item) => (
              <div key={item.id} className="py-2.5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs ${
                      item.type === 'income'
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-rose-100 text-rose-700'
                    }`}
                  >
                    {item.type === 'income' ? (
                      <ArrowDownLeft size={16} />
                    ) : (
                      <ArrowUpRight size={16} />
                    )}
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-800">{item.title}</p>
                    <p className="text-[11px] text-slate-400">
                      {formatThaiDate(item.date)} • {item.subtext}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <span
                    className={`text-xs font-bold ${
                      item.type === 'income' ? 'text-emerald-600' : 'text-slate-800'
                    }`}
                  >
                    {item.type === 'income' ? '+' : '-'}฿{formatCurrency(item.amount)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
