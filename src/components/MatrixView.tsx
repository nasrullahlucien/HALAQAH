import React, { useState } from 'react';
import { AppData, Member, Session } from '../types';
import {
  calculateMemberSummary,
  calculateGroupSummary,
  calculateMemberPaymentTrace,
  CellPaymentDetail,
  formatCurrency,
  formatThaiDate
} from '../utils/calculations';
import { AlertCircle, CheckCircle2, Search, Copy, Check, Plus } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { CellPaymentDetailModal } from './CellPaymentDetailModal';

interface MatrixViewProps {
  data: AppData;
  onSelectMember: (member: Member) => void;
  onOpenSessionModal: () => void;
  onSelectSession?: (session: Session) => void;
  onQuickRecordPayment?: (memberId: string) => void;
  isAdmin: boolean;
}

export const MatrixView: React.FC<MatrixViewProps> = ({
  data,
  onSelectMember,
  onOpenSessionModal,
  onSelectSession,
  onQuickRecordPayment,
  isAdmin
}) => {
  const { t } = useLanguage();
  const [search, setSearch] = useState('');
  const [filterMode, setFilterMode] = useState<'all' | 'overdue' | 'advance'>('all');
  const [copiedLine, setCopiedLine] = useState(false);
  const [selectedCellDetail, setSelectedCellDetail] = useState<CellPaymentDetail | null>(null);

  // เรียงลำดับ Sessions จากเก่าไปใหม่ และกรองเฉพาะงวดที่มีการเก็บเงินจริงเท่านั้น (amount_per_session > 0)
  const feeSessions = [...data.sessions]
    .filter((s) => (Number(s.amount_per_session) || 0) > 0)
    .sort((a, b) => a.session_date.localeCompare(b.session_date));

  const latestFeeSessionDate =
    feeSessions.length > 0 ? feeSessions[feeSessions.length - 1].session_date : '';

  // คำนวณสรุปของสมาชิกทุกคน (เฉพาะงวดที่มีการเก็บเงิน)
  const memberSummaries = data.members.map((member) =>
    calculateMemberSummary(member, feeSessions, data)
  );

  // นับจำนวนค้างชำระ / ล่วงหน้าเฉพาะสมาชิก active ให้ตรงกับป้ายแจ้งเตือนหน้าแรกและเมนูล่าง 100%
  const activeOverdueList = memberSummaries.filter(
    (m) => m.isOverdue && m.member.status === 'active'
  );
  const activeAdvanceCount = memberSummaries.filter(
    (m) => m.isAdvance && m.member.status === 'active'
  ).length;

  // กรองตามการค้นหาและ Filter mode
  const filteredSummaries = memberSummaries.filter((item) => {
    const matchesSearch =
      item.member.name.toLowerCase().includes(search.toLowerCase()) ||
      item.member.member_id.toLowerCase().includes(search.toLowerCase());
    if (!matchesSearch) return false;

    if (filterMode === 'overdue') return item.isOverdue && item.member.status === 'active';
    if (filterMode === 'advance') return item.isAdvance && item.member.status === 'active';
    return true; // 'all'
  });

  // รวมผลแต่ละคอลัมน์ในแถวด้านล่าง (คำนวณตามรายการที่กรองอยู่)
  const totalPaidAll = filteredSummaries.reduce((sum, s) => sum + s.totalPaid, 0);
  const totalExpectedAll = filteredSummaries.reduce((sum, s) => sum + s.totalExpected, 0);
  const totalNetBalanceAll = filteredSummaries.reduce((sum, s) => sum + s.netBalance, 0);

  // คำนวณยอดเงินที่เก็บได้ในแต่ละงวด (จาก FIFO allocation)
  const sessionTotalCollected = feeSessions.map((session) => {
    return filteredSummaries.reduce((sum, s) => {
      const status = s.sessionPaymentStatus[session.session_date];
      return sum + (status ? status.allocatedAmount : 0);
    }, 0);
  });

  // แตะที่ช่องยอดเงินของสมาชิกในงวดนั้น เพื่อดูรายละเอียดการตัดยอด FIFO (จ่ายเมื่อไหร่ ยอดก้อนนั้นตัดช่องไหนบ้าง)
  const handleCellClick = (member: Member, session: Session, sessionNumber: number) => {
    const detail = calculateMemberPaymentTrace(member, feeSessions, data, session, sessionNumber);
    setSelectedCellDetail(detail);
  };

  // คัดลอกสรุปยอดเงินกองกลางและรายชื่อค้างชำระลง LINE
  const handleCopyFinanceLine = () => {
    const groupSummary = calculateGroupSummary(data);
    const todayStr = formatThaiDate(new Date().toISOString().split('T')[0]);
    let msg = `💰 สรุปการเงิน${data.config.group_name ? ` (${data.config.group_name})` : 'หะละเกาะฮฺ'}\n📅 อัปเดต ณ วันที่ ${todayStr}\n\n`;
    msg += `🏦 ยอดเงินกองกลางคงเหลือ: ฿${formatCurrency(groupSummary.groupBalance)}\n`;
    msg += `📈 รายรับสะสม: ฿${formatCurrency(groupSummary.totalInflows)}\n`;
    msg += `📉 รายจ่ายสะสม: ฿${formatCurrency(groupSummary.totalOutflows)}\n`;

    if (activeOverdueList.length === 0) {
      msg += `\n✅ สมาชิกทุกท่านชำระครบ 100% ญาซากุมุลลอฮุคอยร็อน ✨`;
    } else {
      msg += `\n📋 รายการค้างชำระ (${activeOverdueList.length} ท่าน / รวม ฿${formatCurrency(
        groupSummary.totalOverdueAmount
      )}):\n`;
      activeOverdueList.forEach((item, i) => {
        msg += `${i + 1}. ${item.member.name} — ฿${formatCurrency(Math.abs(item.netBalance))} (${item.overdueSessionsCount} งวด)\n`;
      });
      msg += `\nสามารถทยอยชำระหรือโอนเข้ากองกลางได้ตามสะดวกครับ ญาซากุมุลลอฮุคอยร็อน 🤲`;
    }

    navigator.clipboard.writeText(msg);
    setCopiedLine(true);
    setTimeout(() => setCopiedLine(false), 2000);
  };

  return (
    <div className="space-y-3">
      {/* 1. แถบควบคุม ค้นหา ฟิลเตอร์ และปุ่มลัด */}
      <div className="bg-white rounded-2xl border border-slate-200 p-3.5 space-y-2.5 shadow-xs">
        <div className="flex flex-col sm:flex-row gap-2">
          {/* ค้นหาชื่อ */}
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3 top-2.5 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t('searchMemberPlaceholder')}
              className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
            />
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {/* ปุ่มคัดลอกสรุปลง LINE */}
            <button
              type="button"
              onClick={handleCopyFinanceLine}
              className={`flex-1 sm:flex-none flex items-center justify-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-xl transition-all shadow-2xs active:scale-95 ${
                copiedLine
                  ? 'bg-emerald-600 text-white'
                  : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200'
              }`}
            >
              {copiedLine ? <Check size={13} /> : <Copy size={13} />}
              <span>{copiedLine ? t('copiedDone') : t('btnCopyFinanceLine')}</span>
            </button>

            {isAdmin && (
              <button
                type="button"
                onClick={onOpenSessionModal}
                className="flex items-center gap-1 text-xs font-semibold px-2.5 py-1.5 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-colors shadow-2xs shrink-0"
              >
                <Plus size={14} /> {t('addSession')}
              </button>
            )}
          </div>
        </div>

        {/* ฟิลเตอร์สถานะ */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
          <button
            onClick={() => setFilterMode('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-colors ${
              filterMode === 'all'
                ? 'bg-slate-900 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {t('filterAll')} ({memberSummaries.length})
          </button>
          <button
            onClick={() => setFilterMode('overdue')}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-colors ${
              filterMode === 'overdue'
                ? 'bg-rose-600 text-white'
                : 'bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200'
            }`}
          >
            <AlertCircle size={13} />
            <span>
              {t('filterOverdue')} ({activeOverdueList.length})
            </span>
          </button>
          <button
            onClick={() => setFilterMode('advance')}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-colors ${
              filterMode === 'advance'
                ? 'bg-emerald-700 text-white'
                : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200'
            }`}
          >
            <CheckCircle2 size={13} />
            <span>
              {t('filterAdvance')} ({activeAdvanceCount})
            </span>
          </button>
        </div>
      </div>

      {/* คำอธิบายสัญลักษณ์สี + คำแนะนำการแตะดูรายละเอียด */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-[11px] text-slate-500 px-1">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> {t('legendPaid')}
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" /> {t('legendPartial')}
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" /> {t('legendUnpaid')}
          </span>
        </div>
        <span className="text-[10px] text-slate-400">
          {t('tapCellForDetailHint')} • {t('scrollHint')}
        </span>
      </div>

      {/* 2. ตารางหลัก (Matrix Spreadsheet View — หัวตารางกระชับแสดงเฉพาะ "งวด") */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left text-xs border-collapse min-w-[620px]">
            {/* Header Row */}
            <thead>
              <tr className="bg-slate-100/90 text-slate-700 border-b border-slate-200 font-semibold">
                {/* คอลัมน์ที่ 1: ชื่อสมาชิก (Freeze Sticky ด้านซ้าย) */}
                <th className="sticky-col-first bg-slate-100 py-2.5 px-3 min-w-[135px] border-r border-slate-200 z-20 shadow-[2px_0_4px_-2px_rgba(0,0,0,0.08)]">
                  {t('colMemberName')}
                </th>

                {/* คอลัมน์ Sessions: แสดงเฉพาะ "งวด X" + "฿20" (แตะหัวตารางเพื่อดูวันที่/แก้ไขงวด) */}
                {feeSessions.map((session, idx) => {
                  const isLatest = session.session_date === latestFeeSessionDate;
                  return (
                    <th
                      key={session.session_id}
                      onClick={() => onSelectSession?.(session)}
                      className={`py-2 px-1.5 text-center min-w-[58px] border-r border-slate-200 cursor-pointer transition-colors select-none group ${
                        isLatest
                          ? 'bg-emerald-50/90 hover:bg-emerald-100/80'
                          : 'hover:bg-slate-200/80'
                      }`}
                      title={`${t('colSessionPrefix', { num: idx + 1 })} — ${formatThaiDate(
                        session.session_date
                      )}`}
                    >
                      <div className="flex flex-col items-center group-hover:scale-105 transition-transform">
                        <span
                          className={`font-bold text-xs leading-tight whitespace-nowrap ${
                            isLatest ? 'text-emerald-900' : 'text-slate-900'
                          }`}
                        >
                          {t('colSessionPrefix', { num: idx + 1 })}
                        </span>
                        <span className="text-[10px] font-mono text-emerald-700 bg-emerald-100/70 px-1.5 py-0.2 rounded mt-0.5 font-semibold">
                          ฿{session.amount_per_session}
                        </span>
                      </div>
                    </th>
                  );
                })}

                {/* คอลัมน์สรุป */}
                <th className="py-2.5 px-3 text-right min-w-[82px] bg-slate-50 border-r border-slate-200">
                  {t('colTotalPaid')}
                </th>
                <th className="py-2.5 px-3 text-right min-w-[82px] bg-slate-50 border-r border-slate-200">
                  {t('colTotalExpected')}
                </th>
                <th className="py-2.5 px-3 text-center min-w-[125px] bg-slate-100 font-bold text-slate-900">
                  {t('colNetBalance')}
                </th>
              </tr>
            </thead>

            {/* Body Rows */}
            <tbody className="divide-y divide-slate-100">
              {filteredSummaries.length === 0 ? (
                <tr>
                  <td
                    colSpan={feeSessions.length + 4}
                    className="py-8 text-center text-slate-400 text-xs"
                  >
                    {t('noMatchingMembers')}
                  </td>
                </tr>
              ) : (
                filteredSummaries.map((item) => {
                  const m = item.member;
                  return (
                    <tr key={m.member_id} className="hover:bg-slate-50/80 transition-colors group">
                      {/* สมาชิก (แตะที่ชื่อเพื่อดูประวัติสมาชิก) */}
                      <td
                        onClick={() => onSelectMember(m)}
                        className="sticky-col-first bg-white group-hover:bg-slate-50 py-2.5 px-3 border-r border-slate-200 z-10 shadow-[2px_0_4px_-2px_rgba(0,0,0,0.06)] cursor-pointer hover:text-emerald-700"
                      >
                        <div className="font-semibold text-slate-900 group-hover:text-emerald-800 flex items-center justify-between gap-1">
                          <span className="truncate max-w-[100px]">{m.name}</span>
                          <span className="text-[10px] font-mono text-slate-400 shrink-0">
                            {m.member_id}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 text-[10px] text-slate-400">
                          {item.attendanceStats.totalSessions > 0 && (
                            <span>
                              {t('attendanceShortLabel', {
                                rate: item.attendanceStats.attendanceRate
                              })}
                            </span>
                          )}
                          {m.status === 'inactive' && (
                            <span className="text-amber-600 font-medium">
                              ({t('statusInactive')})
                            </span>
                          )}
                        </div>
                      </td>

                      {/* แต่ละงวด: แตะที่ช่องเพื่อดูรายละเอียดการตัดยอด FIFO (จ่ายวันไหน ก้อนไหน ครอบคลุมงวดไหนบ้าง) */}
                      {feeSessions.map((session, idx) => {
                        const sStatus = item.sessionPaymentStatus[session.session_date];
                        const statusType = sStatus?.status || 'unpaid';
                        const isLatest = session.session_date === latestFeeSessionDate;

                        return (
                          <td
                            key={session.session_id}
                            onClick={() => handleCellClick(m, session, idx + 1)}
                            className={`py-2 px-1.5 text-center border-r border-slate-200 cursor-pointer transition-colors ${
                              isLatest
                                ? 'bg-emerald-50/25 hover:bg-emerald-100/50'
                                : 'hover:bg-slate-100/80'
                            }`}
                            title={`${m.name} • ${t('colSessionPrefix', { num: idx + 1 })} (${formatThaiDate(
                              session.session_date
                            )})`}
                          >
                            {statusType === 'paid' && (
                              <span className="inline-flex items-center justify-center w-full py-1 px-1.5 rounded-lg bg-emerald-100 hover:bg-emerald-200 text-emerald-800 font-bold text-[11px] shadow-2xs transition-colors active:scale-95">
                                ฿{sStatus.allocatedAmount}
                              </span>
                            )}
                            {statusType === 'partial' && (
                              <span className="inline-flex items-center justify-center w-full py-1 px-1.5 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-800 font-bold text-[11px] transition-colors active:scale-95">
                                ฿{sStatus.allocatedAmount}
                              </span>
                            )}
                            {statusType === 'unpaid' && (
                              <span className="inline-flex items-center justify-center w-full py-1 px-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-500 font-medium text-[11px] border border-rose-200 transition-colors active:scale-95">
                                {t('legendUnpaid')}
                              </span>
                            )}
                          </td>
                        );
                      })}

                      {/* ยอดจ่ายแล้ว */}
                      <td
                        onClick={() => onSelectMember(m)}
                        className="py-2.5 px-3 text-right border-r border-slate-200 font-medium text-slate-700 bg-slate-50/50 cursor-pointer"
                      >
                        ฿{formatCurrency(item.totalPaid)}
                      </td>

                      {/* ยอดควรจ่าย */}
                      <td
                        onClick={() => onSelectMember(m)}
                        className="py-2.5 px-3 text-right border-r border-slate-200 text-slate-500 bg-slate-50/50 cursor-pointer"
                      >
                        ฿{formatCurrency(item.totalExpected)}
                      </td>

                      {/* ช่องสรุปส่วนต่าง (แดงเมื่อค้าง) */}
                      <td
                        onClick={() => onSelectMember(m)}
                        className="py-2 px-2 text-center cursor-pointer"
                      >
                        {item.isOverdue ? (
                          <div className="py-1 px-2 rounded-xl bg-rose-100 border border-rose-300 text-rose-700 text-center font-bold">
                            <div className="text-xs">
                              -฿{formatCurrency(Math.abs(item.netBalance))}
                            </div>
                            <div className="text-[10px] text-rose-600 font-normal">
                              {t('overdueTimes', { count: item.overdueSessionsCount })}
                            </div>
                          </div>
                        ) : item.isAdvance ? (
                          <div className="py-1 px-2 rounded-xl bg-emerald-100 border border-emerald-300 text-emerald-800 text-center font-bold">
                            <div className="text-xs">
                              +฿{formatCurrency(item.netBalance)}
                            </div>
                            <div className="text-[10px] text-emerald-700 font-normal">
                              {t('advanceTimes', { count: item.advanceSessionsCount })}
                            </div>
                          </div>
                        ) : (
                          <div className="py-1 px-2 rounded-xl bg-slate-100 text-slate-600 text-center text-xs font-semibold">
                            {t('settledEqual')}
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>

            {/* Total Row แถวรวมด้านล่าง */}
            <tfoot>
              <tr className="bg-slate-100 font-bold text-slate-900 border-t-2 border-slate-300">
                <td className="sticky-col-first bg-slate-100 py-3 px-3 border-r border-slate-300 z-10 shadow-[2px_0_4px_-2px_rgba(0,0,0,0.08)]">
                  {t('grandTotal')} ({filteredSummaries.length})
                </td>

                {/* รวมแต่ละ Session */}
                {sessionTotalCollected.map((amount, idx) => (
                  <td
                    key={idx}
                    className="py-3 px-1.5 text-center border-r border-slate-300 font-mono text-emerald-700 text-[11px]"
                  >
                    ฿{formatCurrency(amount)}
                  </td>
                ))}

                {/* รวมจ่ายแล้ว */}
                <td className="py-3 px-3 text-right border-r border-slate-300 font-mono text-emerald-700">
                  ฿{formatCurrency(totalPaidAll)}
                </td>

                {/* รวมควรจ่าย */}
                <td className="py-3 px-3 text-right border-r border-slate-300 font-mono text-slate-700">
                  ฿{formatCurrency(totalExpectedAll)}
                </td>

                {/* รวมส่วนต่างสุทธิ */}
                <td className="py-3 px-3 text-center">
                  <span
                    className={`font-mono font-bold ${
                      totalNetBalanceAll < 0 ? 'text-rose-600' : 'text-emerald-700'
                    }`}
                  >
                    {totalNetBalanceAll >= 0 ? '+' : ''}฿{formatCurrency(totalNetBalanceAll)}
                  </span>
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      {/* Modal รายละเอียดการตัดยอด FIFO เมื่อกดที่ช่อง ฿20 / บางส่วน / ค้าง */}
      <CellPaymentDetailModal
        detail={selectedCellDetail}
        isAdmin={isAdmin}
        onClose={() => setSelectedCellDetail(null)}
        onViewMemberProfile={() => {
          if (selectedCellDetail) {
            onSelectMember(selectedCellDetail.member);
          }
        }}
        onQuickRecordPayment={onQuickRecordPayment}
      />
    </div>
  );
};
