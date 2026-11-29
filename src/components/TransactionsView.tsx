import React, { useState, useEffect, useMemo } from 'react';
import {
  ArrowDownLeft,
  ArrowUpRight,
  Calendar,
  User,
  FileText,
  AlertCircle,
  Trash2,
  ExternalLink,
  CheckCircle2,
  Search
} from 'lucide-react';
import { AppData, ExpenseType, DeductFrom } from '../types';
import { calculateMemberSummary, formatCurrency, formatThaiDate } from '../utils/calculations';
import { executeAdminAction } from '../services/api';
import { useLanguage } from '../i18n/LanguageContext';

interface TransactionsViewProps {
  data: AppData;
  isAdmin: boolean;
  adminPin: string;
  onOpenAdminModal: () => void;
  onRefreshData: () => void;
  initialSubTab?: 'income' | 'expense' | 'history';
  initialMemberId?: string;
}

export const TransactionsView: React.FC<TransactionsViewProps> = ({
  data,
  isAdmin,
  adminPin,
  onOpenAdminModal,
  onRefreshData,
  initialSubTab,
  initialMemberId
}) => {
  const { t } = useLanguage();

  // สมาชิกทั่วไปเปิดหน้า "ประวัติทั้งหมด" อัตโนมัติ ส่วนเหรัญญิกเปิดหน้า "บันทึกรับ" (หรือตาม initialSubTab)
  const [activeSubTab, setActiveSubTab] = useState<'income' | 'expense' | 'history'>(
    initialSubTab || (isAdmin ? 'income' : 'history')
  );

  useEffect(() => {
    if (initialSubTab) {
      setActiveSubTab(initialSubTab);
    }
  }, [initialSubTab]);

  // Form State: รายรับ
  const [paymentMemberId, setPaymentMemberId] = useState(
    initialMemberId || data.members[0]?.member_id || ''
  );

  useEffect(() => {
    if (initialMemberId) {
      setPaymentMemberId(initialMemberId);
    }
  }, [initialMemberId]);
  const [paymentAmount, setPaymentAmount] = useState('20');
  const [paymentDate, setPaymentDate] = useState(new Date().toISOString().split('T')[0]);
  const [paymentNote, setPaymentNote] = useState('');

  // Form State: รายจ่าย
  const [expenseItem, setExpenseItem] = useState('');
  const [expenseAmount, setExpenseAmount] = useState('');
  const [expenseCategory, setExpenseCategory] = useState('อาหาร/เครื่องดื่ม');
  const [expenseType, setExpenseType] = useState<ExpenseType>('communal');
  const [expenseMemberId, setExpenseMemberId] = useState(data.members[0]?.member_id || '');
  const [expenseDeductFrom, setExpenseDeductFrom] = useState<DeductFrom>('group_fund');
  const [expenseReceiptUrl, setExpenseReceiptUrl] = useState('');
  const [expenseDate, setExpenseDate] = useState(new Date().toISOString().split('T')[0]);

  // History Search & Filter
  const [historySearch, setHistorySearch] = useState('');
  const [historyFilter, setHistoryFilter] = useState<'all' | 'payment' | 'expense'>('all');

  // Status
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  // ซิงค์รหัสสมาชิกเริ่มต้นเมื่อโหลดข้อมูลจริงจาก Google Sheets เสร็จ
  useEffect(() => {
    if (data.members.length > 0) {
      const firstActive = data.members.find((m) => m.status === 'active') || data.members[0];
      if (!data.members.some((m) => m.member_id === paymentMemberId)) {
        setPaymentMemberId(firstActive.member_id);
      }
      if (!data.members.some((m) => m.member_id === expenseMemberId)) {
        setExpenseMemberId(firstActive.member_id);
      }
    }
  }, [data.members, paymentMemberId, expenseMemberId]);

  // คำนวณยอดค้าง / ยอดล่วงหน้าของสมาชิกที่เลือกอยู่ในฟอร์มบันทึกรายรับ
  const selectedMemberSummary = useMemo(() => {
    const member = data.members.find((m) => m.member_id === paymentMemberId);
    if (!member) return null;
    const feeSessions = data.sessions.filter((s) => (Number(s.amount_per_session) || 0) > 0);
    return calculateMemberSummary(member, feeSessions, data);
  }, [data, paymentMemberId]);

  // รายการประวัติทั้งหมดพร้อมกรองและค้นหา
  const filteredHistoryItems = useMemo(() => {
    const allItems = [
      ...data.payments.map((p) => {
        const m = data.members.find((mem) => mem.member_id === p.member_id);
        return {
          type: 'payment' as const,
          id: p.payment_id,
          date: p.date,
          title: `${t('historyPrefixIncome')} ${m?.name || p.member_id}`,
          sub: p.note || t('defaultPaymentNote'),
          amount: p.amount,
          searchText: `${m?.name || ''} ${p.member_id} ${p.note || ''}`.toLowerCase(),
          raw: p
        };
      }),
      ...data.expenses.map((e) => {
        const m = e.member_id ? data.members.find((mem) => mem.member_id === e.member_id) : null;
        return {
          type: 'expense' as const,
          id: e.expense_id,
          date: e.date,
          title: `${t('historyPrefixExpense')} ${e.item}`,
          sub: `${e.category} • ${
            e.expense_type === 'communal'
              ? t('communalGroup')
              : `${t('individualPerson')} (${m?.name || e.member_id})`
          }`,
          amount: e.amount,
          searchText: `${e.item} ${e.category} ${m?.name || ''} ${e.member_id || ''}`.toLowerCase(),
          raw: e
        };
      })
    ].sort((a, b) => b.date.localeCompare(a.date));

    return allItems.filter((item) => {
      if (historyFilter !== 'all' && item.type !== historyFilter) return false;
      if (historySearch.trim() && !item.searchText.includes(historySearch.toLowerCase().trim())) {
        return false;
      }
      return true;
    });
  }, [data.payments, data.expenses, data.members, historyFilter, historySearch, t]);

  const filteredIncomeSum = filteredHistoryItems
    .filter((i) => i.type === 'payment')
    .reduce((sum, i) => sum + i.amount, 0);
  const filteredExpenseSum = filteredHistoryItems
    .filter((i) => i.type === 'expense')
    .reduce((sum, i) => sum + i.amount, 0);

  // Categories
  const categories = ['อาหาร/เครื่องดื่ม', 'เอกสาร/อุปกรณ์', 'สถานที่', 'วิทยากร/ของขวัญ', 'อื่นๆ'];
  // Amount presets
  const presetAmounts = [20, 40, 60, 100, 200];

  const handleIncomeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAdmin) {
      onOpenAdminModal();
      return;
    }

    if (!paymentMemberId) {
      setStatusMessage({ text: t('selectMemberRequired'), type: 'error' });
      return;
    }
    const amt = parseFloat(paymentAmount);
    if (isNaN(amt) || amt <= 0) {
      setStatusMessage({ text: t('enterValidAmount'), type: 'error' });
      return;
    }

    setSubmitting(true);
    setStatusMessage(null);

    const result = await executeAdminAction('add_payment', adminPin, {
      member_id: paymentMemberId,
      amount: amt,
      date: paymentDate,
      note: paymentNote
    });

    setSubmitting(false);
    if (result.success) {
      setStatusMessage({ text: t('incomeSuccess'), type: 'success' });
      setPaymentNote('');
      onRefreshData();
    } else {
      setStatusMessage({ text: result.error || t('saveFailed'), type: 'error' });
    }
  };

  const handleExpenseSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAdmin) {
      onOpenAdminModal();
      return;
    }

    if (!expenseItem.trim()) {
      setStatusMessage({ text: t('enterExpenseDesc'), type: 'error' });
      return;
    }
    const amt = parseFloat(expenseAmount);
    if (isNaN(amt) || amt <= 0) {
      setStatusMessage({ text: t('enterValidAmount'), type: 'error' });
      return;
    }

    setSubmitting(true);
    setStatusMessage(null);

    const result = await executeAdminAction('add_expense', adminPin, {
      item: expenseItem.trim(),
      amount: amt,
      category: expenseCategory,
      expense_type: expenseType,
      member_id: expenseType === 'individual' ? expenseMemberId : '',
      deduct_from: expenseType === 'individual' ? expenseDeductFrom : 'group_fund',
      receipt_url: expenseReceiptUrl.trim(),
      date: expenseDate
    });

    setSubmitting(false);
    if (result.success) {
      setStatusMessage({ text: t('expenseSuccess'), type: 'success' });
      setExpenseItem('');
      setExpenseAmount('');
      setExpenseReceiptUrl('');
      onRefreshData();
    } else {
      setStatusMessage({ text: result.error || t('saveFailed'), type: 'error' });
    }
  };

  const handleDeletePayment = async (paymentId: string) => {
    if (!isAdmin) {
      onOpenAdminModal();
      return;
    }
    if (!confirm(t('deleteConfirm'))) return;

    const res = await executeAdminAction('delete_payment', adminPin, { payment_id: paymentId });
    if (res.success) {
      onRefreshData();
    } else {
      alert(res.error || 'ลบไม่สำเร็จ');
    }
  };

  const handleDeleteExpense = async (expenseId: string) => {
    if (!isAdmin) {
      onOpenAdminModal();
      return;
    }
    if (!confirm(t('deleteConfirm'))) return;

    const res = await executeAdminAction('delete_expense', adminPin, { expense_id: expenseId });
    if (res.success) {
      onRefreshData();
    } else {
      alert(res.error || 'ลบไม่สำเร็จ');
    }
  };

  return (
    <div className="space-y-4">
      {/* แท็บสลับ: บันทึกรับ / บันทึกจ่าย / ประวัติ */}
      <div className="bg-slate-200/80 p-1 rounded-2xl grid grid-cols-3 text-xs font-semibold">
        <button
          onClick={() => {
            setActiveSubTab('income');
            setStatusMessage(null);
          }}
          className={`flex items-center justify-center gap-1.5 py-2 rounded-xl transition-all ${
            activeSubTab === 'income'
              ? 'bg-white text-emerald-800 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <ArrowDownLeft size={15} className="text-emerald-600" />
          <span>{t('tabRecordIncome')}</span>
        </button>

        <button
          onClick={() => {
            setActiveSubTab('expense');
            setStatusMessage(null);
          }}
          className={`flex items-center justify-center gap-1.5 py-2 rounded-xl transition-all ${
            activeSubTab === 'expense'
              ? 'bg-white text-rose-800 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <ArrowUpRight size={15} className="text-rose-600" />
          <span>{t('tabRecordExpense')}</span>
        </button>

        <button
          onClick={() => {
            setActiveSubTab('history');
            setStatusMessage(null);
          }}
          className={`flex items-center justify-center gap-1.5 py-2 rounded-xl transition-all ${
            activeSubTab === 'history'
              ? 'bg-white text-slate-900 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <FileText size={15} />
          <span>{t('tabHistory')}</span>
        </button>
      </div>

      {/* แจ้งเตือนสถานะการบันทึก */}
      {statusMessage && (
        <div
          className={`p-3 rounded-xl text-xs flex items-center gap-2 ${
            statusMessage.type === 'success'
              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
              : 'bg-rose-50 text-rose-800 border border-rose-200'
          }`}
        >
          {statusMessage.type === 'success' ? (
            <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
          ) : (
            <AlertCircle size={16} className="text-rose-600 shrink-0" />
          )}
          <span>{statusMessage.text}</span>
        </div>
      )}

      {/* ไม่ได้อยู่ในโหมดผู้ดูแล */}
      {!isAdmin && activeSubTab !== 'history' && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-xs text-amber-800 flex items-start justify-between gap-3">
          <div>
            <p className="font-bold">{t('memberOnlyWarning')}</p>
            <p className="text-[11px] text-amber-700 mt-0.5">{t('enterPinAdminPrompt')}</p>
          </div>
          <button
            onClick={onOpenAdminModal}
            className="px-3 py-1.5 bg-amber-600 text-white font-semibold rounded-lg shrink-0 shadow-xs"
          >
            {t('enterPinBtn')}
          </button>
        </div>
      )}

      {/* ========================================================= */}
      {/* 1. ฟอร์มบันทึกรายรับ (Income Form) */}
      {/* ========================================================= */}
      {activeSubTab === 'income' && (
        <form
          onSubmit={handleIncomeSubmit}
          className="bg-white rounded-2xl border border-slate-200 p-4 space-y-4"
        >
          <div className="border-b border-slate-100 pb-2">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              {t('tabRecordIncome')}
            </h3>
            <p className="text-[11px] text-slate-500 mt-0.5">{t('incomeFormHint')}</p>
          </div>

          {/* เลือกสมาชิก */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-slate-700">
              {t('payerMember')} <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <select
                value={paymentMemberId}
                onChange={(e) => setPaymentMemberId(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
              >
                {data.members.map((m) => (
                  <option key={m.member_id} value={m.member_id}>
                    {m.name} ({m.member_id}){' '}
                    {m.status === 'inactive' ? `(${t('statusInactive')})` : ''}
                  </option>
                ))}
              </select>
              <User size={15} className="absolute right-3 top-3 text-slate-400 pointer-events-none" />
            </div>

            {/* แสดงสถานะยอดค้าง / ยอดล่วงหน้าของสมาชิกที่เลือก + ปุ่มกรอกอัตโนมัติ */}
            {selectedMemberSummary && (
              <div
                className={`p-2.5 rounded-xl border text-xs flex flex-wrap items-center justify-between gap-2 ${
                  selectedMemberSummary.isOverdue
                    ? 'bg-rose-50/80 border-rose-200 text-rose-800'
                    : selectedMemberSummary.isAdvance
                    ? 'bg-emerald-50/80 border-emerald-200 text-emerald-800'
                    : 'bg-slate-50 border-slate-200 text-slate-600'
                }`}
              >
                <span className="font-semibold">
                  {selectedMemberSummary.isOverdue
                    ? t('memberCurrentStatusOverdue', {
                        amount: formatCurrency(Math.abs(selectedMemberSummary.netBalance)),
                        count: selectedMemberSummary.overdueSessionsCount
                      })
                    : selectedMemberSummary.isAdvance
                    ? t('memberCurrentStatusAdvance', {
                        amount: formatCurrency(selectedMemberSummary.netBalance),
                        count: selectedMemberSummary.advanceSessionsCount
                      })
                    : t('settledEqual')}
                </span>

                {selectedMemberSummary.isOverdue && (
                  <button
                    type="button"
                    onClick={() =>
                      setPaymentAmount(String(Math.abs(selectedMemberSummary.netBalance)))
                    }
                    className="px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-[11px] font-bold transition-colors shadow-2xs active:scale-95"
                  >
                    {t('fillOverdueBtn', {
                      amount: formatCurrency(Math.abs(selectedMemberSummary.netBalance))
                    })}
                  </button>
                )}
              </div>
            )}
          </div>

          {/* จำนวนเงิน */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              {t('amountBaht')} <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <input
                type="number"
                min="1"
                step="any"
                value={paymentAmount}
                onChange={(e) => setPaymentAmount(e.target.value)}
                placeholder="20, 60..."
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
              />
              <span className="absolute right-3 top-3 text-xs text-slate-400 font-medium">฿</span>
            </div>

            {/* ปุ่มลัดจำนวนเงิน */}
            <div className="flex gap-1.5 mt-2 overflow-x-auto pb-1">
              {presetAmounts.map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => setPaymentAmount(String(amt))}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors ${
                    paymentAmount === String(amt)
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  +{amt}
                </button>
              ))}
            </div>
          </div>

          {/* วันที่รับเงิน */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              {t('paymentDate')}
            </label>
            <div className="relative">
              <input
                type="date"
                value={paymentDate}
                onChange={(e) => setPaymentDate(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
              />
              <Calendar
                size={15}
                className="absolute right-3 top-2.5 text-slate-400 pointer-events-none"
              />
            </div>
          </div>

          {/* หมายเหตุ */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              {t('noteOptional')}
            </label>
            <input
              type="text"
              value={paymentNote}
              onChange={(e) => setPaymentNote(e.target.value)}
              placeholder="เช่น โอนเข้าบัญชี, เงินสด, จ่ายล่วงหน้า 3 ครั้ง"
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-xl shadow-sm transition-all active:scale-98 disabled:opacity-50"
          >
            {submitting ? t('savingText') : t('btnSavePayment')}
          </button>
        </form>
      )}

      {/* ========================================================= */}
      {/* 2. ฟอร์มบันทึกรายจ่าย (Expense Form) */}
      {/* ========================================================= */}
      {activeSubTab === 'expense' && (
        <form
          onSubmit={handleExpenseSubmit}
          className="bg-white rounded-2xl border border-slate-200 p-4 space-y-4"
        >
          <div className="border-b border-slate-100 pb-2">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-rose-500" />
              {t('tabRecordExpense')}
            </h3>
            <p className="text-[11px] text-slate-500 mt-0.5">{t('expenseFormHint')}</p>
          </div>

          {/* รายการ */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              {t('expenseItem')} <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              value={expenseItem}
              onChange={(e) => setExpenseItem(e.target.value)}
              placeholder="เช่น ค่าอาหารว่าง, ค่าถ่ายเอกสาร, หนังสือ"
              className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
            />
          </div>

          {/* จำนวนเงิน */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              {t('amountBaht')} <span className="text-rose-500">*</span>
            </label>
            <input
              type="number"
              min="1"
              step="any"
              value={expenseAmount}
              onChange={(e) => setExpenseAmount(e.target.value)}
              placeholder="0"
              className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
            />
          </div>

          {/* หมวดหมู่ */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              {t('category')}
            </label>
            <div className="flex flex-wrap gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setExpenseCategory(cat)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors ${
                    expenseCategory === cat
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* ประเภทรายจ่าย: ส่วนกลาง vs เฉพาะคน */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              {t('expenseType')}
            </label>
            <div className="grid grid-cols-2 gap-2">
              <label
                className={`flex items-center justify-center gap-2 p-2.5 rounded-xl border cursor-pointer text-xs font-semibold transition-all ${
                  expenseType === 'communal'
                    ? 'bg-emerald-50 border-emerald-500 text-emerald-800'
                    : 'bg-slate-50 border-slate-200 text-slate-600'
                }`}
              >
                <input
                  type="radio"
                  name="expenseType"
                  value="communal"
                  checked={expenseType === 'communal'}
                  onChange={() => setExpenseType('communal')}
                  className="sr-only"
                />
                <span>{t('communalGroup')}</span>
              </label>

              <label
                className={`flex items-center justify-center gap-2 p-2.5 rounded-xl border cursor-pointer text-xs font-semibold transition-all ${
                  expenseType === 'individual'
                    ? 'bg-emerald-50 border-emerald-500 text-emerald-800'
                    : 'bg-slate-50 border-slate-200 text-slate-600'
                }`}
              >
                <input
                  type="radio"
                  name="expenseType"
                  value="individual"
                  checked={expenseType === 'individual'}
                  onChange={() => setExpenseType('individual')}
                  className="sr-only"
                />
                <span>{t('individualPerson')}</span>
              </label>
            </div>
          </div>

          {/* ตัวเลือกเพิ่มเติมเมื่อเลือก "เฉพาะคน" */}
          {expenseType === 'individual' && (
            <div className="p-3 bg-amber-50/70 border border-amber-200 rounded-xl space-y-3">
              <div>
                <label className="block text-xs font-semibold text-amber-900 mb-1">
                  {t('expenseOwnerLabel')}
                </label>
                <select
                  value={expenseMemberId}
                  onChange={(e) => setExpenseMemberId(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-amber-300 rounded-xl text-xs text-slate-800"
                >
                  {data.members.map((m) => (
                    <option key={m.member_id} value={m.member_id}>
                      {m.name} ({m.member_id})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-amber-900 mb-1">
                  {t('deductFrom')}
                </label>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <label
                    className={`p-2 rounded-lg border cursor-pointer text-center font-medium ${
                      expenseDeductFrom === 'group_fund'
                        ? 'bg-amber-100 border-amber-400 text-amber-900 font-bold'
                        : 'bg-white border-slate-200 text-slate-600'
                    }`}
                  >
                    <input
                      type="radio"
                      name="deductFrom"
                      value="group_fund"
                      checked={expenseDeductFrom === 'group_fund'}
                      onChange={() => setExpenseDeductFrom('group_fund')}
                      className="sr-only"
                    />
                    <span>{t('deductGroupFund')}</span>
                  </label>

                  <label
                    className={`p-2 rounded-lg border cursor-pointer text-center font-medium ${
                      expenseDeductFrom === 'member_balance'
                        ? 'bg-amber-100 border-amber-400 text-amber-900 font-bold'
                        : 'bg-white border-slate-200 text-slate-600'
                    }`}
                  >
                    <input
                      type="radio"
                      name="deductFrom"
                      value="member_balance"
                      checked={expenseDeductFrom === 'member_balance'}
                      onChange={() => setExpenseDeductFrom('member_balance')}
                      className="sr-only"
                    />
                    <span>{t('deductMemberBalance')}</span>
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* ลิงก์รูปใบเสร็จ */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              {t('receiptUrl')}
            </label>
            <input
              type="url"
              value={expenseReceiptUrl}
              onChange={(e) => setExpenseReceiptUrl(e.target.value)}
              placeholder="https://drive.google.com/..."
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
            />
          </div>

          {/* วันที่จ่าย */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              {t('expenseDateLabel')}
            </label>
            <input
              type="date"
              value={expenseDate}
              onChange={(e) => setExpenseDate(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 bg-rose-600 hover:bg-rose-700 text-white font-semibold text-xs rounded-xl shadow-sm transition-all active:scale-98 disabled:opacity-50"
          >
            {submitting ? t('savingText') : t('btnSaveExpense')}
          </button>
        </form>
      )}

      {/* ========================================================= */}
      {/* 3. ประวัติรายการทั้งหมด (All Transactions History + Search/Filter) */}
      {/* ========================================================= */}
      {activeSubTab === 'history' && (
        <div className="space-y-3">
          <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-slate-900">
                {t('historyTitle')} ({filteredHistoryItems.length})
              </h3>

              {/* สรุปยอดรับ-จ่ายของรายการที่กรอง */}
              <div className="flex items-center gap-2 text-[11px] font-mono font-bold">
                <span className="px-2 py-0.5 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200">
                  +฿{formatCurrency(filteredIncomeSum)}
                </span>
                <span className="px-2 py-0.5 rounded-lg bg-rose-50 text-rose-700 border border-rose-200">
                  -฿{formatCurrency(filteredExpenseSum)}
                </span>
              </div>
            </div>

            {/* ช่องค้นหา + ตัวกรองประเภท */}
            <div className="flex flex-col sm:flex-row gap-2">
              <div className="relative flex-1">
                <Search size={14} className="absolute left-3 top-2.5 text-slate-400" />
                <input
                  type="text"
                  value={historySearch}
                  onChange={(e) => setHistorySearch(e.target.value)}
                  placeholder={t('searchHistoryPlaceholder')}
                  className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
                />
              </div>

              <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-xs font-semibold shrink-0 self-start sm:self-auto">
                <button
                  type="button"
                  onClick={() => setHistoryFilter('all')}
                  className={`px-2.5 py-1 rounded-lg transition-all ${
                    historyFilter === 'all'
                      ? 'bg-slate-900 text-white shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {t('filterAll')}
                </button>
                <button
                  type="button"
                  onClick={() => setHistoryFilter('payment')}
                  className={`px-2.5 py-1 rounded-lg transition-all ${
                    historyFilter === 'payment'
                      ? 'bg-emerald-600 text-white shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {t('filterIncomeOnly')}
                </button>
                <button
                  type="button"
                  onClick={() => setHistoryFilter('expense')}
                  className={`px-2.5 py-1 rounded-lg transition-all ${
                    historyFilter === 'expense'
                      ? 'bg-rose-600 text-white shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {t('filterExpenseOnly')}
                </button>
              </div>
            </div>

            <div className="space-y-2">
              {filteredHistoryItems.length === 0 ? (
                <p className="text-center py-8 text-xs text-slate-400">{t('noTransactionsYet')}</p>
              ) : (
                filteredHistoryItems.map((item) => (
                  <div
                    key={item.id}
                    className="p-3 rounded-xl border border-slate-100 hover:border-slate-200 bg-slate-50/50 flex items-center justify-between text-xs gap-2"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                          item.type === 'payment'
                            ? 'bg-emerald-100 text-emerald-700'
                            : 'bg-rose-100 text-rose-700'
                        }`}
                      >
                        {item.type === 'payment' ? (
                          <ArrowDownLeft size={16} />
                        ) : (
                          <ArrowUpRight size={16} />
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold text-slate-800 truncate">{item.title}</p>
                        <p className="text-[11px] text-slate-500 truncate">
                          {formatThaiDate(item.date)} • {item.sub}
                        </p>
                        {item.type === 'expense' && (item.raw as any).receipt_url && (
                          <a
                            href={(item.raw as any).receipt_url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-[10px] text-emerald-600 hover:underline mt-0.5"
                          >
                            <ExternalLink size={10} /> {t('viewReceiptLink')}
                          </a>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span
                        className={`font-mono font-bold ${
                          item.type === 'payment' ? 'text-emerald-700' : 'text-slate-900'
                        }`}
                      >
                        {item.type === 'payment' ? '+' : '-'}฿{formatCurrency(item.amount)}
                      </span>

                      {isAdmin && (
                        <button
                          onClick={() =>
                            item.type === 'payment'
                              ? handleDeletePayment(item.id)
                              : handleDeleteExpense(item.id)
                          }
                          className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg transition-colors"
                          title={t('deleteRecordTitle')}
                        >
                          <Trash2 size={14} />
                        </button>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
