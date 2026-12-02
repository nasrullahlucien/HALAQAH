export type Language = 'th' | 'en' | 'ar';

export interface Translations {
  [key: string]: {
    th: string;
    en: string;
    ar: string;
  };
}

export const translations: Translations = {
  // App Title & Header
  appTitle: {
    th: 'ระบบบันทึกหะละเกาะฮฺ',
    en: 'Halaqah Recording System',
    ar: 'نظام تسجيل الحلقة'
  },
  appSubtitle: {
    th: 'การเงิน • เช็คชื่อ • วิชาการ',
    en: 'Finance • Attendance • Study',
    ar: 'المالية • الحضور • الدراسة'
  },
  offlineMode: {
    th: 'ออฟไลน์',
    en: 'Offline',
    ar: 'غير متصل'
  },
  refreshData: {
    th: 'รีเฟรชข้อมูล',
    en: 'Refresh Data',
    ar: 'تحديث البيانات'
  },
  dbSettings: {
    th: 'ตั้งค่าการเชื่อมต่อ Google Sheets',
    en: 'Google Sheets Settings',
    ar: 'إعدادات جداول بيانات جوجل'
  },
  roleTreasurer: {
    th: 'เหรัญญิก',
    en: 'Admin/Treasurer',
    ar: 'المشرف / أمين الصندوق'
  },
  roleMember: {
    th: 'สมาชิก',
    en: 'Member',
    ar: 'عضو'
  },

  // Navigation Tabs
  tabDashboard: {
    th: 'หน้าแรก',
    en: 'Home',
    ar: 'الرئيسية'
  },
  tabFinance: {
    th: 'การเงิน',
    en: 'Finance',
    ar: 'المالية'
  },
  tabMatrix: {
    th: 'ตารางเงิน',
    en: 'Matrix',
    ar: 'جدول الاشتراكات'
  },
  tabTransactions: {
    th: 'รับ-จ่าย',
    en: 'Finance',
    ar: 'المعاملات'
  },
  tabAttendance: {
    th: 'เช็คชื่อ',
    en: 'Attendance',
    ar: 'الحضور'
  },
  tabStudy: {
    th: 'วิชาการ',
    en: 'Study',
    ar: 'الدراسة'
  },
  tabAmanah: {
    th: 'อามานะฮ์',
    en: 'Amanah',
    ar: 'الأمانة والتكليف'
  },
  tabQuran: {
    th: 'กุรอาน',
    en: 'Quran',
    ar: 'القرآن'
  },
  tabMembers: {
    th: 'สมาชิก',
    en: 'Members',
    ar: 'الأعضاء'
  },

  // Sub-tabs for Finance & Study
  subTabMatrix: {
    th: 'ตารางเงินรวม',
    en: 'Payment Matrix',
    ar: 'جدول الاشتراكات'
  },
  subTabTransactions: {
    th: 'บันทึกรับ-จ่าย',
    en: 'Income & Expense',
    ar: 'المقبوضات والمصروفات'
  },
  subTabAmanah: {
    th: 'อามานะฮ์',
    en: 'Amanah Duties',
    ar: 'تكليفات الأمانة'
  },
  subTabQuran: {
    th: 'กุรอาน & ตัฟซีร',
    en: 'Quran & Tafseer',
    ar: 'القرآن والتفسير'
  },
  subTabGenfa: {
    th: 'คลังความรู้ GenFa',
    en: 'GenFa Library',
    ar: 'منصة GenFa'
  },

  // GenFa View
  genfaTitle: {
    th: 'GenFa คลังความรู้ & สื่อการสอน',
    en: 'GenFa Islamic Knowledge Hub',
    ar: 'منصة GenFa للمعرفة والوسائط الإسلامية'
  },
  genfaSubtitle: {
    th: 'บทความอิสลามร่วมสมัย แผนภาพ E-Book และเกร็ดความรู้สำหรับหะละเกาะฮฺ',
    en: 'Contemporary Islamic articles, infographics, E-Books, and study resources',
    ar: 'مقالات إسلامية معاصرة، خرائط توضيحية، كتب إلكترونية، وفوائد علمية'
  },
  openGenFa: {
    th: 'เปิดเว็บไซต์ GenFa.co',
    en: 'Open GenFa.co',
    ar: 'فتح موقع GenFa.co'
  },

  // Quran & Tafseer View
  quranTitle: {
    th: 'อัลกุรอาน & ตัฟซีร',
    en: 'Quran & Tafseer',
    ar: 'القرآن والتفسير'
  },
  quranSubtitle: {
    th: 'คลังการศึกษาอัลกุรอาน มุศหัฟ เสียงอ่านกอรี และตำราตัฟซีรภาษาไทย',
    en: 'Quran recitation, Thai translation, and Tafseer study library',
    ar: 'تلاوة القرآن الكريم وترجمة معانيه وكتب التفسير باللغة التايلاندية'
  },
  quranTafseerMode: {
    th: 'ตัฟซีร (คำอธิบาย)',
    en: 'Tafseer Books',
    ar: 'كتب التفسير'
  },
  quranReadMode: {
    th: 'อ่าน & ฟังเสียง',
    en: 'Read & Listen',
    ar: 'قراءة واستماع'
  },
  quranOpenInNewTab: {
    th: 'เปิดในแท็บใหม่',
    en: 'Open in new tab',
    ar: 'فتحใน تبويب جديد'
  },
  quranReload: {
    th: 'โหลดใหม่',
    en: 'Reload',
    ar: 'إعادة التحميل'
  },
  quranFullscreen: {
    th: 'เต็มจอ',
    en: 'Fullscreen',
    ar: 'ملء الشاشة'
  },

  // Dashboard View
  groupBalance: {
    th: 'ยอดเงินคงเหลือกองกลาง',
    en: 'Group Fund Balance',
    ar: 'رصيد الصندوق المشترك'
  },
  totalInflow: {
    th: 'รายรับทั้งหมด',
    en: 'Total Inflow',
    ar: 'إجمالي المقبوضات'
  },
  totalOutflow: {
    th: 'รายจ่ายกองกลาง',
    en: 'Total Outflow',
    ar: 'إجمالي المصروفات'
  },
  overdue: {
    th: 'ค้างชำระ',
    en: 'Overdue',
    ar: 'المتأخرات'
  },
  totalMembers: {
    th: 'สมาชิกทั้งหมด',
    en: 'Total Members',
    ar: 'إجمالي الأعضاء'
  },
  advanceCount: {
    th: 'จ่ายล่วงหน้า {count} คน',
    en: '{count} Paid in advance',
    ar: '{count} مدفوع مقدماً'
  },
  quickActions: {
    th: 'เมนูลัด',
    en: 'Quick Shortcuts',
    ar: 'روابط سريعة'
  },
  quickAccessHint: {
    th: 'เข้าถึงเร็วในคลิกเดียว',
    en: 'One-tap access',
    ar: 'وصول سريع بنقرة واحدة'
  },
  unitPeople: {
    th: 'คน',
    en: 'people',
    ar: 'أشخاص'
  },
  allPaidUp: {
    th: 'ชำระครบทุกคน 100% ✨',
    en: 'All members paid 100% ✨',
    ar: 'جميع الأعضاء سددوا 100% ✨'
  },
  noFeeSessionBadge: {
    th: 'งดเก็บเงิน (พบปะอย่างเดียว)',
    en: 'No fee (Meeting only)',
    ar: 'بدون اشتراك (لقاء فقط)'
  },
  defaultSessionTopic: {
    th: 'พบปะกลุ่มหะละเกาะฮฺ',
    en: 'Halaqah Gathering',
    ar: 'لقاء الحلقة'
  },
  defaultPaymentNote: {
    th: 'ชำระเงินหะละเกาะฮฺ',
    en: 'Halaqah Contribution',
    ar: 'اشتراك الحلقة'
  },
  moreRolesCount: {
    th: '+ อีก {count} หน้าที่ (แตะเพื่อดูทั้งหมด)',
    en: '+ {count} more roles (tap to view all)',
    ar: '+ {count} مهام أخرى (انقر لعرض الكل)'
  },
  quickAttendance: {
    th: 'เช็คชื่อ',
    en: 'Attendance',
    ar: 'الحضور'
  },
  quickAmanah: {
    th: 'อามานะฮ์',
    en: 'Amanah',
    ar: 'الأمانة'
  },
  quickQuran: {
    th: 'อัลกุรอาน',
    en: 'Quran',
    ar: 'القرآن'
  },
  quickGenfa: {
    th: 'GenFa',
    en: 'GenFa',
    ar: 'GenFa'
  },
  quickFinance: {
    th: 'ตารางเงิน',
    en: 'Finance',
    ar: 'المالية'
  },
  quickMembers: {
    th: 'สมาชิก',
    en: 'Members',
    ar: 'الأعضاء'
  },
  adminQuickTitle: {
    th: 'การจัดการด่วน (เหรัญญิก)',
    en: 'Treasurer Actions',
    ar: 'إجراءات أمين الصندوق'
  },
  addSession: {
    th: 'เพิ่มงวดนัด',
    en: 'Add Session',
    ar: 'إضافة لقاء'
  },
  btnIncome: {
    th: 'รับเงิน',
    en: 'Income',
    ar: 'قبض'
  },
  btnExpense: {
    th: 'จ่ายเงิน',
    en: 'Expense',
    ar: 'صرف'
  },
  btnAttendance: {
    th: 'เช็คชื่อ',
    en: 'Attendance',
    ar: 'حضور'
  },
  btnMatrix: {
    th: 'ตารางค้าง',
    en: 'Debts',
    ar: 'المتأخرات'
  },
  latestSession: {
    th: 'งวดล่าสุด',
    en: 'Latest Session',
    ar: 'آخر لقاء'
  },
  perPerson: {
    th: '฿{amount}/คน',
    en: '฿{amount}/person',
    ar: '฿{amount} / للشخص'
  },
  recentActivities: {
    th: 'รายการเคลื่อนไหวล่าสุด',
    en: 'Recent Activities',
    ar: 'آخر الحركات'
  },
  viewAll: {
    th: 'ดูทั้งหมด',
    en: 'View All',
    ar: 'عرض الكل'
  },
  noTransactionsYet: {
    th: 'ยังไม่มีรายการบันทึก',
    en: 'No transactions yet',
    ar: 'لا توجد حركات مسجلة'
  },

  // Matrix View
  matrixTitle: {
    th: 'ตารางสถานะการเงิน (Matrix)',
    en: 'Financial Status Matrix',
    ar: 'جدول الحالة المالية'
  },
  matrixSubtitle: {
    th: 'ตัดยอดตามงวดเก่าสุดก่อนอัตโนมัติ (FIFO) • แตะที่ชื่อเพื่อดูประวัติ',
    en: 'Auto-allocated oldest session first (FIFO) • Tap member name for history',
    ar: 'تسوية الأقدم أولاً تلقائياً • اضغط على اسم العضو لعرض السجل'
  },
  searchMemberPlaceholder: {
    th: 'ค้นหาชื่อสมาชิก...',
    en: 'Search member name...',
    ar: 'بحث عن اسم العضو...'
  },
  filterAll: {
    th: 'ทั้งหมด',
    en: 'All',
    ar: 'الكل'
  },
  filterOverdue: {
    th: 'ค้างชำระ',
    en: 'Overdue',
    ar: 'المتأخرون'
  },
  filterAdvance: {
    th: 'ล่วงหน้า',
    en: 'In Advance',
    ar: 'الدافعون مقدماً'
  },
  legendPaid: {
    th: 'ครบถ้วน',
    en: 'Paid',
    ar: 'مدفوع'
  },
  legendPartial: {
    th: 'บางส่วน',
    en: 'Partial',
    ar: 'جزئي'
  },
  legendUnpaid: {
    th: 'ค้าง',
    en: 'Unpaid',
    ar: 'متأخر'
  },
  scrollHint: {
    th: 'เลื่อนตารางแนวนอนได้ 👉',
    en: 'Swipe horizontally 👉',
    ar: 'اسحب أفقياً 👉'
  },
  colMemberName: {
    th: 'ชื่อสมาชิก',
    en: 'Member Name',
    ar: 'اسم العضو'
  },
  colSessionPrefix: {
    th: 'งวด {num}',
    en: 'Session {num}',
    ar: 'لقاء {num}'
  },
  colTotalPaid: {
    th: 'จ่ายแล้ว',
    en: 'Paid',
    ar: 'المدفوع'
  },
  colTotalExpected: {
    th: 'ควรจ่าย',
    en: 'Expected',
    ar: 'المستحق'
  },
  colNetBalance: {
    th: 'ส่วนต่างสุทธิ',
    en: 'Net Balance',
    ar: 'الصافي'
  },
  overdueTimes: {
    th: '(ค้าง {count} ครั้ง)',
    en: '(Overdue {count})',
    ar: '(متأخر {count} لقاءات)'
  },
  advanceTimes: {
    th: '(ล่วงหน้า {count} ครั้ง)',
    en: '(Advance {count})',
    ar: '(مقدم {count} لقاءات)'
  },
  settledEqual: {
    th: 'ครบถ้วน (฿0)',
    en: 'Settled (฿0)',
    ar: 'مستوفى (฿0)'
  },
  grandTotal: {
    th: 'รวมทั้งหมด',
    en: 'Grand Total',
    ar: 'الإجمالي العام'
  },

  // Transactions View
  tabRecordIncome: {
    th: 'บันทึกรายรับ',
    en: 'Record Income',
    ar: 'تسجيل قبض'
  },
  tabRecordExpense: {
    th: 'บันทึกรายจ่าย',
    en: 'Record Expense',
    ar: 'تسجيل صرف'
  },
  tabHistory: {
    th: 'ประวัติทั้งหมด',
    en: 'Full History',
    ar: 'السجل الكامل'
  },
  memberOnlyWarning: {
    th: 'ขณะนี้ท่านอยู่ในโหมดสมาชิก (ดูอย่างเดียว)',
    en: 'You are currently in view-only member mode',
    ar: 'أنت حالياً في وضع العرض فقط (كعضو)'
  },
  enterPinAdminPrompt: {
    th: 'ต้องเข้าสู่โหมดผู้ดูแล/เหรัญญิกเพื่อบันทึกรายการ',
    en: 'Please enter treasurer PIN to record transactions',
    ar: 'يرجى إدخال رمز المشرف لإجراء المعاملات'
  },
  enterPinBtn: {
    th: 'ใส่ PIN เหรัญญิก',
    en: 'Enter PIN',
    ar: 'إدخال الرمز'
  },
  payerMember: {
    th: 'สมาชิกผู้จ่าย',
    en: 'Paying Member',
    ar: 'العضو الدافع'
  },
  amountBaht: {
    th: 'จำนวนเงิน (บาท)',
    en: 'Amount (THB)',
    ar: 'المبلغ (بات)'
  },
  paymentDate: {
    th: 'วันที่รับเงิน',
    en: 'Payment Date',
    ar: 'تاريخ القبض'
  },
  noteOptional: {
    th: 'หมายเหตุ (ถ้ามี)',
    en: 'Note (Optional)',
    ar: 'ملاحظات (اختياري)'
  },
  btnSavePayment: {
    th: 'บันทึกการรับเงิน',
    en: 'Save Payment',
    ar: 'حفظ سند القبض'
  },
  expenseItem: {
    th: 'รายการค่าใช้จ่าย',
    en: 'Expense Item Description',
    ar: 'بيان المصروف'
  },
  category: {
    th: 'หมวดหมู่',
    en: 'Category',
    ar: 'التصنيف'
  },
  expenseType: {
    th: 'ประเภทรายจ่าย',
    en: 'Expense Type',
    ar: 'نوع المصروف'
  },
  communalGroup: {
    th: 'ส่วนกลาง (ทั้งกลุ่ม)',
    en: 'Communal (Group)',
    ar: 'عام (للمجموعة)'
  },
  individualPerson: {
    th: 'เฉพาะคน (รายบุคคล)',
    en: 'Individual (Personal)',
    ar: 'خاص (لشخص معين)'
  },
  deductFrom: {
    th: 'แหล่งหักเงิน',
    en: 'Deduct From',
    ar: 'جهة الخصم'
  },
  deductGroupFund: {
    th: 'หักจากกองกลาง',
    en: 'From Group Fund',
    ar: 'خصم من الصندوق'
  },
  deductMemberBalance: {
    th: 'หักจากยอดสะสมคนนั้น',
    en: 'From Member Balance',
    ar: 'خصم من رصيد العضو'
  },
  receiptUrl: {
    th: 'ลิงก์รูปใบเสร็จ / สลิป (ถ้ามี)',
    en: 'Receipt Image / Slip Link (Optional)',
    ar: 'رابط الإيصال / الفاتورة (إن وجد)'
  },
  btnSaveExpense: {
    th: 'บันทึกรายจ่าย',
    en: 'Save Expense',
    ar: 'حفظ سند الصرف'
  },
  incomeFormHint: {
    th: 'จ่ายก้อนเดียวหลายครั้งหรือจ่ายค้างได้ ระบบจะตัดงวดเก่าสุดให้อัตโนมัติ (FIFO)',
    en: 'Supports lump-sum or overdue payments (auto FIFO oldest-first allocation)',
    ar: 'يدعم الدفع المجمع أو سداد المتأخرات (تخصيص تلقائي للأقدم أولاً)'
  },
  expenseFormHint: {
    th: 'รองรับทั้งรายจ่ายส่วนกลาง และรายจ่ายเฉพาะคน',
    en: 'Supports both communal group expenses and individual expenses',
    ar: 'يدعم المصروفات العامة للمجموعة والمصروفات الفردية'
  },
  expenseDateLabel: {
    th: 'วันที่จ่ายเงิน',
    en: 'Expense Date',
    ar: 'تاريخ الصرف'
  },
  expenseOwnerLabel: {
    th: 'เลือกสมาชิกที่เป็นเจ้าของค่าใช้จ่าย',
    en: 'Select member responsible for this expense',
    ar: 'اختر العضو المعني بهذا المصروف'
  },
  fillOverdueBtn: {
    th: 'กรอกยอดค้างทั้งหมด (฿{amount})',
    en: 'Fill full overdue (฿{amount})',
    ar: 'تعبئة كامل المتأخرات (฿{amount})'
  },
  memberCurrentStatusOverdue: {
    th: 'ค้างชำระ ฿{amount} ({count} งวด)',
    en: 'Overdue ฿{amount} ({count} sessions)',
    ar: 'متأخر ฿{amount} ({count} لقاءات)'
  },
  memberCurrentStatusAdvance: {
    th: 'จ่ายล่วงหน้า +฿{amount} ({count} งวด)',
    en: 'Paid in advance +฿{amount} ({count} sessions)',
    ar: 'مدفوع مقدماً +฿{amount} ({count} لقاءات)'
  },
  historyTitle: {
    th: 'ประวัติรายการรับ-จ่ายทั้งหมด',
    en: 'All Income & Expense History',
    ar: 'سجل جميع المقبوضات والمصروفات'
  },
  searchHistoryPlaceholder: {
    th: 'ค้นหาชื่อสมาชิก, รายการ, หรือหมวดหมู่...',
    en: 'Search member, item, or category...',
    ar: 'ابحث عن عضو، بيان، أو تصنيف...'
  },
  filterIncomeOnly: {
    th: 'รายรับ',
    en: 'Income',
    ar: 'المقبوضات'
  },
  filterExpenseOnly: {
    th: 'รายจ่าย',
    en: 'Expense',
    ar: 'المصروفات'
  },
  historyPrefixIncome: {
    th: 'รับเงิน:',
    en: 'Income:',
    ar: 'قبض:'
  },
  historyPrefixExpense: {
    th: 'จ่าย:',
    en: 'Expense:',
    ar: 'صرف:'
  },
  viewReceiptLink: {
    th: 'ดูรูปใบเสร็จ',
    en: 'View Receipt',
    ar: 'عرض الإيصال'
  },
  deleteRecordTitle: {
    th: 'ลบรายการ',
    en: 'Delete record',
    ar: 'حذف السجل'
  },
  btnCopyFinanceLine: {
    th: 'คัดลอกสรุปลง LINE',
    en: 'Copy LINE Summary',
    ar: 'نسخ ملخص المالية'
  },
  attendanceShortLabel: {
    th: 'เข้า {rate}%',
    en: 'Att. {rate}%',
    ar: 'حضور {rate}%'
  },
  noMatchingMembers: {
    th: 'ไม่พบข้อมูลสมาชิกตามเงื่อนไขที่เลือก',
    en: 'No members match the selected filter',
    ar: 'لا يوجد أعضاء مطابقون للتصفية المحددة'
  },
  tapCellForDetailHint: {
    th: 'แตะช่องยอดเงินเพื่อดูวันจ่ายจริง',
    en: 'Tap cell for payment date & details',
    ar: 'انقر على الخلية لعرض تفاصيل الدفع'
  },
  cellDetailTitle: {
    th: 'รายละเอียดการชำระเงิน',
    en: 'Payment Breakdown',
    ar: 'تفاصيل الدفع'
  },
  sessionDateLabel: {
    th: 'วันที่นัดพบ',
    en: 'Session Date',
    ar: 'تاريخ اللقاء'
  },
  paidFullyBadge: {
    th: 'ชำระครบแล้ว',
    en: 'Paid in full',
    ar: 'مدفوع بالكامل'
  },
  paidPartialBadge: {
    th: 'ชำระบางส่วน (ขาดอีก ฿{amount})',
    en: 'Partial (฿{amount} remaining)',
    ar: 'مدفوع جزئياً (متبقي ฿{amount})'
  },
  unpaidCellBadge: {
    th: 'ยังไม่ได้ชำระงวดนี้',
    en: 'Unpaid for this session',
    ar: 'لم يتم الدفع لهذا اللقاء'
  },
  paidFromSourceHeader: {
    th: 'ตัดยอดจากรายการชำระเงิน (FIFO):',
    en: 'Funded by payment(s) (FIFO):',
    ar: 'تم التخصيص من الدفعات التالية (FIFO):'
  },
  initialBalanceSource: {
    th: 'ยอดยกมาตั้งต้น',
    en: 'Initial Carried Balance',
    ar: 'الرصيد الافتتاحي المرحل'
  },
  paidOnDateLabel: {
    th: 'จ่ายเมื่อ',
    en: 'Paid on',
    ar: 'تاريخ الدفع'
  },
  totalPaidThatTime: {
    th: 'ยอดโอน/จ่ายครั้งนั้น',
    en: 'Total paid in transaction',
    ar: 'إجمالي المبلغ المدفوع آنذاك'
  },
  allocatedToThisSession: {
    th: 'ตัดมาใส่งวดนี้',
    en: 'Applied to this session',
    ar: 'المخصص لهذا اللقاء'
  },
  coveredSessionsLabel: {
    th: 'ยอดจ่ายครั้งนั้นถูกนำไปตัดช่อง:',
    en: 'This payment covered:',
    ar: 'غطّت هذه الدفعة اللقاءات:'
  },
  leftoverAdvanceChip: {
    th: 'เหลือล่วงหน้า +฿{amount}',
    en: 'Advance credit +฿{amount}',
    ar: 'رصيد مقدم +฿{amount}'
  },
  viewMemberHistoryBtn: {
    th: 'ดูประวัติทั้งหมดของคนนี้',
    en: 'View Member Profile',
    ar: 'عرض ملف العضو'
  },
  recordPaymentForMemberBtn: {
    th: 'บันทึกรับเงินให้คนนี้',
    en: 'Record Payment',
    ar: 'تسجيل دفعة لهذا العضو'
  },
  enterMemberNameRequired: {
    th: 'กรุณากรอกชื่อสมาชิก',
    en: 'Please enter member name',
    ar: 'يرجى إدخال اسم العضو'
  },

  // Theme & Dark Mode Modal
  themeModalTitle: {
    th: 'ธีมสี & โหมดมืด',
    en: 'Themes & Dark Mode',
    ar: 'الألوان والوضع الليلي'
  },
  themeModalSubtitle: {
    th: 'ปรับแต่งสีหน้าจอส่วนตัว (บันทึกเฉพาะเครื่องของคุณ)',
    en: 'Personalize appearance (saved on this device only)',
    ar: 'خصص مظهر التطبيق (يُحفظ على جهازك فقط)'
  },
  darkModeOn: {
    th: 'โหมดมืด (เปิดอยู่)',
    en: 'Dark Mode (On)',
    ar: 'الوضع الليلي (مفعّل)'
  },
  lightModeOn: {
    th: 'โหมดกลางวัน (สว่าง)',
    en: 'Light Mode',
    ar: 'الوضع النهاري'
  },
  darkModeDesc: {
    th: 'ถนอมสายตาสำหรับอ่านกุรอานหรือใช้งานตอนกลางคืน',
    en: 'Eye-friendly contrast for evening sessions & reading',
    ar: 'مريح للعين أثناء اللقاءات المسائية وتلاوة القرآن'
  },
  selectColorTheme: {
    th: 'เลือกชุดสีธีม (5 ธีม)',
    en: 'Color Themes (5)',
    ar: 'اختر لون الثيم (5 ألوان)'
  },
  freeAllThemes: {
    th: 'ใช้งานได้ฟรีทุกธีม',
    en: 'All themes unlocked',
    ar: 'جميع الألوان مجانية'
  },
  themeActiveLabel: {
    th: 'ใช้อยู่',
    en: 'Active',
    ar: 'مفعّل'
  },
  themeAvailableLabel: {
    th: 'แตะเพื่อใช้',
    en: 'Tap to use',
    ar: 'اختر'
  },
  themeDoneBtn: {
    th: 'เรียบร้อย',
    en: 'Done',
    ar: 'تم'
  },
  headerMenuTitle: {
    th: 'เมนูและการตั้งค่า',
    en: 'Menu & Settings',
    ar: 'القائمة والإعدادات'
  },
  languageLabel: {
    th: 'ภาษา',
    en: 'Language',
    ar: 'اللغة'
  },
  adminModeActiveLabel: {
    th: 'โหมดเหรัญญิก (เข้าสู่ระบบแล้ว)',
    en: 'Treasurer Mode (Signed in)',
    ar: 'وضع أمين الصندوق (مفعّل)'
  },
  adminModeLoginLabel: {
    th: 'เข้าสู่โหมดเหรัญญิก (ใส่ PIN)',
    en: 'Treasurer Sign In (PIN)',
    ar: 'دخول أمين الصندوق (رمز)'
  },

  // Attendance View
  attendanceTitle: {
    th: 'เช็คชื่อการเข้าพบ (Attendance)',
    en: 'Session Attendance',
    ar: 'تسجيل الحضور'
  },
  attendanceSubtitle: {
    th: 'บันทึกเวลาพบปะ แยกจากตารางเงิน (บางสัปดาห์พบปะโดยไม่เก็บเงิน)',
    en: 'Track attendance separately from finance (some weeks have no fees)',
    ar: 'سجل الحضور منفصل عن المالية (بعض اللقاءات بدون اشتراك)'
  },
  viewAttendanceMatrix: {
    th: 'ตารางรวม',
    en: 'Matrix Register',
    ar: 'جدول الحضور العام'
  },
  viewAttendanceDaily: {
    th: 'เช็คชื่อด่วน (รายวัน)',
    en: 'Daily Check-in',
    ar: 'تسجيل الحضور اليومي'
  },
  colPresentCount: {
    th: 'มา',
    en: 'Pres.',
    ar: 'ح'
  },
  colLeaveCount: {
    th: 'ลา',
    en: 'Leave',
    ar: 'ل'
  },
  colAbsentCount: {
    th: 'ขาด',
    en: 'Abs.',
    ar: 'غ'
  },
  colTotalAttended: {
    th: 'เข้าพบ',
    en: 'Total',
    ar: 'المجموع'
  },
  colSummaryRate: {
    th: 'สรุปผล',
    en: 'Rate',
    ar: 'النسبة'
  },
  sessionWithFee: {
    th: 'ปกติ (พบปะ + เก็บเงิน)',
    en: 'Regular (With Fee)',
    ar: 'لقاء عادي (مع اشتراك)'
  },
  sessionNoFee: {
    th: 'งดเก็บเงิน (พบปะอย่างเดียว ฿0)',
    en: 'Meet-up Only (No Fee ฿0)',
    ar: 'لقاء فقط (بدون اشتراك)'
  },
  sessionFeeLabel: {
    th: 'ประเภทงวดนัดพบ',
    en: 'Session Type',
    ar: 'نوع اللقاء'
  },
  tapToChangeAttendance: {
    th: 'แตะที่ช่องในตารางเพื่อสลับสถานะ (มา ➔ ลา ➔ ขาด)',
    en: 'Tap table cell to toggle status (Present ➔ Leave ➔ Absent)',
    ar: 'اضغط على الخلية لتغيير الحالة (حاضر ➔ مستأذن ➔ غائب)'
  },
  sessionsCount: {
    th: '{count} ครั้ง',
    en: '{count} sessions',
    ar: '{count} لقاءات'
  },
  meetingOnlyShort: {
    th: 'พบปะ',
    en: 'Meet',
    ar: 'لقاء'
  },
  noMembersFound: {
    th: 'ไม่พบรายชื่อสมาชิก',
    en: 'No members found',
    ar: 'لم يتم العثور على أعضاء'
  },
  totalPresentRow: {
    th: 'รวมคนมา ({count} คน)',
    en: 'Total Present ({count})',
    ar: 'إجمالي الحضور ({count})'
  },
  attendanceOverviewFooter: {
    th: 'ภาพรวมการเข้าพบ',
    en: 'Attendance Overview',
    ar: 'ملخص الحضور'
  },
  topicLabel: {
    th: 'หัวข้อ:',
    en: 'Topic:',
    ar: 'الموضوع:'
  },
  feePerPersonBadge: {
    th: 'เก็บเงิน ฿{amount}/คน',
    en: 'Fee ฿{amount}/person',
    ar: 'اشتراك ฿{amount}/شخص'
  },
  btnCopyAttendanceLine: {
    th: 'คัดลอกสรุปลง LINE',
    en: 'Copy LINE Summary',
    ar: 'نسخ ملخص الحضور'
  },
  filterCurrentTerm: {
    th: 'เทอมปัจจุบัน',
    en: 'Current Term',
    ar: 'الفصل الحالي'
  },
  filterAllTerms: {
    th: 'ทั้งหมด (รวมเทอมก่อน)',
    en: 'All Terms',
    ar: 'جميع الفصول'
  },
  filterByMonthPlaceholder: {
    th: 'เลือกเดือน...',
    en: 'By Month...',
    ar: 'حسب الشهر...'
  },
  monthlySummaryBanner: {
    th: 'สรุปการเข้าพบประจำเดือน {month}',
    en: 'Monthly Attendance Summary — {month}',
    ar: 'ملخص الحضور الشهري — {month}'
  },
  setAllPresent: {
    th: 'ตั้งทุกคน "มา"',
    en: 'Set All Present',
    ar: 'تحديد الكل "حاضر"'
  },
  statusPresent: {
    th: 'มา',
    en: 'Present',
    ar: 'حاضر'
  },
  statusLeave: {
    th: 'ลา',
    en: 'Leave',
    ar: 'مستأذن'
  },
  statusAbsent: {
    th: 'ไม่มา',
    en: 'Absent',
    ar: 'غائب'
  },
  saveAttendanceBatch: {
    th: 'บันทึกการเช็คชื่อทั้งหมด',
    en: 'Save All Attendance',
    ar: 'حفظ كشف الحضور كاملاً'
  },

  // Amanah View
  amanahTitle: {
    th: 'อามานะฮ์ประจำสัปดาห์',
    en: 'Weekly Amanah (Assignments)',
    ar: 'أمانة وتكاليف الأسبوع'
  },
  amanahBadge: {
    th: 'หน้าที่รับผิดชอบ',
    en: 'Responsibilities',
    ar: 'المهام والمسؤوليات'
  },
  amanahSubtitle: {
    th: 'มอบหมายบทบาทและภารกิจสำหรับนัดพบสัปดาห์ถัดไป',
    en: 'Assign roles & duties for the upcoming session',
    ar: 'توزيع الأدوار والمهام للقاء القادم'
  },
  btnEditAmanah: {
    th: 'แก้ไข / กรอกอามานะฮ์',
    en: 'Edit / Fill Amanah',
    ar: 'تعديل / تعبئة الأمانة'
  },
  sessionNextWeekPrefix: {
    th: 'นัดพบสัปดาห์ถัดไป:',
    en: 'Next week session:',
    ar: 'لقاء الأسبوع القادم:'
  },
  sessionNextWeekLabel: {
    th: 'วันที่นัดพบ (สัปดาห์ถัดไป)',
    en: 'Session Date (Next Week)',
    ar: 'تاريخ اللقاء (الأسبوع القادم)'
  },
  cardAmanahHeader: {
    th: '⭐ ฮาลาเกาะฮฺ สัปดาห์ถัดไป',
    en: '⭐ Halaqah Next Session',
    ar: '⭐ لقاء الحلقة القادم'
  },
  rolesSectionTitle: {
    th: 'หน้าที่รับผิดชอบแต่ละคน',
    en: 'Assigned Duties',
    ar: 'توزيع المهام الفردية'
  },
  generalTasksTitle: {
    th: 'ภารกิจผู้ศรัทธา',
    en: 'Believers Tasks',
    ar: 'مهام المؤمنين'
  },
  locationTitle: {
    th: 'สถานที่:',
    en: 'Location:',
    ar: 'المكان:'
  },
  btnCopyLine: {
    th: 'คัดลอกข้อความ LINE',
    en: 'Copy LINE Text',
    ar: 'نسخ الرسالة لـ LINE'
  },
  copiedDone: {
    th: 'คัดลอกแล้ว!',
    en: 'Copied!',
    ar: 'تم النسخ!'
  },
  btnShareLine: {
    th: 'ส่งเข้ากลุ่ม LINE',
    en: 'Share to LINE',
    ar: 'إرسال لمجموعة LINE'
  },
  selectSubjectTag: {
    th: 'เลือกวิชา:',
    en: 'Subject:',
    ar: 'المادة:'
  },
  btnSaveAmanah: {
    th: 'บันทึกอามานะฮ์',
    en: 'Save Amanah',
    ar: 'حفظ الأمانة'
  },

  // Subjects / Roles
  roleTafsir: {
    th: 'ตัฟซีร',
    en: 'Tafsir',
    ar: 'تفسير'
  },
  roleHadith: {
    th: 'ฮาดิษ',
    en: 'Hadith',
    ar: 'حديث'
  },
  roleFiqh: {
    th: 'อัลฟิกฮฺ',
    en: 'Fiqh',
    ar: 'فقه'
  },
  roleAqeedah: {
    th: 'อากีดะห์',
    en: 'Aqeedah',
    ar: 'عقيدة'
  },
  roleNews: {
    th: 'ข่าว',
    en: 'News/Sharing',
    ar: 'أخبار وفوائد'
  },
  roleMC: {
    th: 'ดำเนินรายการ',
    en: 'Moderator (MC)',
    ar: 'إدارة اللقاء'
  },
  roleOther: {
    th: 'อื่นๆ',
    en: 'Other',
    ar: 'أخرى'
  },

  // Members View
  membersTitle: {
    th: 'สมาชิกหะละเกาะฮฺ',
    en: 'Halaqah Members',
    ar: 'أعضاء الحلقة'
  },
  membersSubtitle: {
    th: 'แตะชื่อสมาชิกเพื่อดูประวัติการจ่าย ยอดค้าง และเปอร์เซ็นต์เข้าพบ',
    en: 'Tap member to view payments, debts & attendance rate',
    ar: 'اضغط على العضو لمشاهدة سجل المدفوعات والديون ونسبة الحضور'
  },
  btnAddMember: {
    th: 'เพิ่มสมาชิก',
    en: 'Add Member',
    ar: 'إضافة عضو'
  },
  statusActive: {
    th: 'ยังอยู่ในกลุ่ม',
    en: 'Active',
    ar: 'مستمر'
  },
  statusInactive: {
    th: 'ออกแล้ว',
    en: 'Inactive',
    ar: 'منسحب'
  },
  btnEdit: {
    th: 'แก้ไข',
    en: 'Edit',
    ar: 'تعديل'
  },
  btnCancel: {
    th: 'ยกเลิก',
    en: 'Cancel',
    ar: 'إلغاء'
  },
  btnSave: {
    th: 'บันทึก',
    en: 'Save',
    ar: 'حفظ'
  },
  savingText: {
    th: 'กำลังบันทึก...',
    en: 'Saving...',
    ar: 'جاري الحفظ...'
  },
  editMemberTitle: {
    th: 'แก้ไขข้อมูลสมาชิก',
    en: 'Edit Member Details',
    ar: 'تعديل بيانات العضو'
  },
  memberName: {
    th: 'ชื่อสมาชิก',
    en: 'Member Name',
    ar: 'اسم العضو'
  },
  initialBalance: {
    th: 'ยอดยกมาจากชีทเดิม (บาท)',
    en: 'Initial Balance (THB)',
    ar: 'الرصيد الافتتاحي (بات)'
  },
  memberStatus: {
    th: 'สถานะสมาชิก',
    en: 'Member Status',
    ar: 'حالة العضو'
  },
  attendanceRate: {
    th: 'อัตราการเข้าพบ',
    en: 'Attendance Rate',
    ar: 'نسبة الحضور'
  },
  newSession: {
    th: 'นัดวันใหม่',
    en: 'New Session',
    ar: 'لقاء جديد'
  },
  reasonOptional: {
    th: 'ระบุเหตุผล (เช่น ลาป่วย, ติดงาน)',
    en: 'Reason (e.g. sick leave, busy)',
    ar: 'بيان العذر (مرض، عمل...)'
  },
  saveAttendanceSuccess: {
    th: 'บันทึกการเช็คชื่อเข้าพบเรียบร้อยแล้ว',
    en: 'Attendance saved successfully',
    ar: 'تم حفظ سجل الحضور بنجاح'
  },
  saveAttendanceFail: {
    th: 'บันทึกไม่สำเร็จ',
    en: 'Failed to save attendance',
    ar: 'فشل حفظ الحضور'
  },
  incomeSuccess: {
    th: 'บันทึกรายรับสำเร็จเรียบร้อย',
    en: 'Income recorded successfully',
    ar: 'تم تسجيل سند القبض بنجاح'
  },
  expenseSuccess: {
    th: 'บันทึกรายจ่ายสำเร็จเรียบร้อย',
    en: 'Expense recorded successfully',
    ar: 'تم تسجيل سند الصرف بنجاح'
  },
  selectMemberRequired: {
    th: 'กรุณาเลือกสมาชิก',
    en: 'Please select a member',
    ar: 'يرجى اختيار عضو'
  },
  enterValidAmount: {
    th: 'กรุณาระบุจำนวนเงินที่ถูกต้อง',
    en: 'Please enter a valid amount',
    ar: 'يرجى إدخال مبلغ صحيح'
  },
  enterExpenseDesc: {
    th: 'กรุณาระบุชื่อรายการค่าใช้จ่าย',
    en: 'Please enter expense description',
    ar: 'يرجى إدخال بيان المصروف'
  },
  deleteConfirm: {
    th: 'ต้องการลบรายการนี้ใช่หรือไม่?',
    en: 'Are you sure you want to delete this item?',
    ar: 'هل أنت متأكد من حذف هذا السجل؟'
  },
  deleteSuccess: {
    th: 'ลบรายการสำเร็จ',
    en: 'Item deleted successfully',
    ar: 'تم الحذف بنجاح'
  },
  editSessionTitle: {
    th: 'จัดการงวดนัดพบ',
    en: 'Manage Session',
    ar: 'إدارة اللقاء'
  },
  deleteSession: {
    th: 'ลบงวดนัดนี้',
    en: 'Delete Session',
    ar: 'حذف هذا اللقاء'
  },
  confirmDeleteSession: {
    th: 'ต้องการลบงวดนัดนี้ใช่หรือไม่? (ข้อมูลการเช็คชื่อในงวดนี้จะถูกลบออกด้วย)',
    en: 'Are you sure you want to delete this session? (Attendance records will be deleted)',
    ar: 'هل أنت متأكد من حذف هذا اللقاء؟ (سيتم حذف سجل الحضور المرتبط به)'
  },
  updateSessionSuccess: {
    th: 'อัปเดตข้อมูลงวดนัดเรียบร้อยแล้ว',
    en: 'Session updated successfully',
    ar: 'تم تحديث اللقاء بنجاح'
  },
  deleteSessionSuccess: {
    th: 'ลบงวดนัดเรียบร้อยแล้ว',
    en: 'Session deleted successfully',
    ar: 'تم حذف اللقاء بنجاح'
  },

  // Language names
  langThai: {
    th: 'ไทย',
    en: 'Thai',
    ar: 'التايلاندية'
  },
  langEnglish: {
    th: 'อังกฤษ',
    en: 'English',
    ar: 'الإنجليزية'
  },
  langArabic: {
    th: 'อาหรับ',
    en: 'Arabic',
    ar: 'العربية'
  }
};
