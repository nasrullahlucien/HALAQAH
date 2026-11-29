import React from 'react';
import {
  X,
  Calendar,
  CheckCircle2,
  AlertCircle,
  Clock,
  Receipt,
  User,
  ArrowDownLeft,
  Star
} from 'lucide-react';
import { CellPaymentDetail, formatCurrency, formatThaiDate } from '../utils/calculations';
import { useLanguage } from '../i18n/LanguageContext';

interface CellPaymentDetailModalProps {
  detail: CellPaymentDetail | null;
  isAdmin: boolean;
  onClose: () => void;
  onViewMemberProfile: () => void;
  onQuickRecordPayment?: (memberId: string) => void;
}

export const CellPaymentDetailModal: React.FC<CellPaymentDetailModalProps> = ({
  detail,
  isAdmin,
  onClose,
  onViewMemberProfile,
  onQuickRecordPayment
}) => {
  const { t } = useLanguage();

  if (!detail) return null;

  const { member, session, sessionNumber, status, allocatedAmount, requiredAmount, contributions } =
    detail;
  const missingAmount = Math.max(0, requiredAmount - allocatedAmount);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl max-w-md w-full p-5 shadow-2xl border border-slate-100 relative max-h-[88vh] overflow-y-auto custom-scrollbar space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* ปุ่มปิด */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 p-1.5 rounded-xl hover:bg-slate-100 transition-colors"
          aria-label="ปิด"
        >
          <X size={18} />
        </button>

        {/* ส่วนหัว Modal */}
        <div className="flex items-start gap-3 pr-8">
          <div
            className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 ${
              status === 'paid'
                ? 'bg-emerald-100 text-emerald-700'
                : status === 'partial'
                ? 'bg-amber-100 text-amber-700'
                : 'bg-rose-100 text-rose-600'
            }`}
          >
            <Receipt size={20} />
          </div>
          <div className="min-w-0">
            <h3 className="text-sm font-bold text-slate-900 leading-tight">
              {member.name}{' '}
              <span className="text-[11px] font-mono text-slate-400 font-normal">
                ({member.member_id})
              </span>
            </h3>
            <p className="text-xs font-semibold text-emerald-700 mt-0.5">
              {t('colSessionPrefix', { num: sessionNumber })} • ฿{formatCurrency(requiredAmount)}
            </p>
            <div className="flex items-center gap-1 text-[11px] text-slate-500 mt-0.5">
              <Calendar size={12} className="shrink-0" />
              <span>
                {t('sessionDateLabel')}: {formatThaiDate(session.session_date)}
              </span>
            </div>
            {session.topic_or_note && (
              <p className="text-[11px] text-slate-400 mt-0.5 truncate">{session.topic_or_note}</p>
            )}
          </div>
        </div>

        {/* กล่องสรุปสถานะของช่องนี้ */}
        <div
          className={`p-3 rounded-2xl border flex items-center justify-between text-xs ${
            status === 'paid'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : status === 'partial'
              ? 'bg-amber-50 border-amber-200 text-amber-900'
              : 'bg-rose-50 border-rose-200 text-rose-800'
          }`}
        >
          <div className="flex items-center gap-2 font-bold">
            {status === 'paid' && <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />}
            {status === 'partial' && <Clock size={16} className="text-amber-600 shrink-0" />}
            {status === 'unpaid' && <AlertCircle size={16} className="text-rose-600 shrink-0" />}
            <span>
              {status === 'paid'
                ? t('paidFullyBadge')
                : status === 'partial'
                ? t('paidPartialBadge', { amount: formatCurrency(missingAmount) })
                : t('unpaidCellBadge')}
            </span>
          </div>
          <span className="font-mono font-extrabold text-sm">
            ฿{formatCurrency(allocatedAmount)} / ฿{formatCurrency(requiredAmount)}
          </span>
        </div>

        {/* รายละเอียดการตัดยอดจากบิลจ่ายเงิน (FIFO Trace) */}
        {contributions.length > 0 && (
          <div className="space-y-2.5">
            <h4 className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              {t('paidFromSourceHeader')}
            </h4>

            {contributions.map((contrib, idx) => {
              const src = contrib.source;
              const isInitial = src.sourceType === 'initial_balance';

              return (
                <div
                  key={src.paymentId || `init-${idx}`}
                  className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5 text-xs"
                >
                  {/* วันที่จ่าย + ยอดจ่ายครั้งนั้น */}
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="font-bold text-slate-900 flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                        {isInitial ? (
                          <span>{t('initialBalanceSource')}</span>
                        ) : (
                          <span>
                            {t('paidOnDateLabel')}: {formatThaiDate(src.date)}
                          </span>
                        )}
                      </div>
                      {src.note && (
                        <p className="text-[11px] text-slate-500 mt-0.5 pl-3.5">{src.note}</p>
                      )}
                    </div>

                    <div className="text-right shrink-0">
                      <div className="text-[10px] text-slate-400">{t('totalPaidThatTime')}</div>
                      <div className="font-mono font-extrabold text-emerald-700 text-sm">
                        ฿{formatCurrency(src.totalAmount)}
                      </div>
                    </div>
                  </div>

                  {/* ยอดที่ตัดมาใส่งวดนี้ */}
                  <div className="flex items-center justify-between py-1.5 px-2.5 rounded-xl bg-white border border-slate-200/80 text-[11px]">
                    <span className="text-slate-600">{t('allocatedToThisSession')}</span>
                    <span className="font-mono font-bold text-slate-900">
                      ฿{formatCurrency(contrib.amountForThisSession)}
                    </span>
                  </div>

                  {/* แสดงทุกงวดที่ยอดจ่ายก้อนนี้ครอบคลุม */}
                  <div>
                    <p className="text-[10px] font-semibold text-slate-500 mb-1.5">
                      {t('coveredSessionsLabel')}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {src.allocations.map((slice) => {
                        const isThisCell = slice.sessionDate === session.session_date;
                        return (
                          <span
                            key={slice.sessionDate}
                            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[10px] font-bold transition-all ${
                              isThisCell
                                ? 'bg-emerald-600 text-white shadow-2xs ring-2 ring-emerald-200'
                                : 'bg-white text-slate-700 border border-slate-200'
                            }`}
                          >
                            {isThisCell && <Star size={10} fill="currentColor" />}
                            <span>
                              {t('colSessionPrefix', { num: slice.sessionNumber })} • ฿
                              {formatCurrency(slice.amountAllocated)}
                            </span>
                          </span>
                        );
                      })}

                      {src.remainingAdvance > 0 && (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-lg text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                          {t('leftoverAdvanceChip', {
                            amount: formatCurrency(src.remainingAdvance)
                          })}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* ปุ่มดำเนินการด้านล่าง */}
        <div className="flex flex-col sm:flex-row gap-2 pt-1">
          {isAdmin && status !== 'paid' && onQuickRecordPayment && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onQuickRecordPayment(member.member_id);
              }}
              className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs transition-all active:scale-95"
            >
              <ArrowDownLeft size={14} />
              <span>{t('recordPaymentForMemberBtn')}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              onClose();
              onViewMemberProfile();
            }}
            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
          >
            <User size={14} />
            <span>{t('viewMemberHistoryBtn')}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
