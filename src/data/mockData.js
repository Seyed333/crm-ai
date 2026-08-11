// داده‌های نمایشی (Mock) برای پروتوتایپ — بعداً با API واقعی جایگزین می‌شود

export const channels = {
  telegram: { label: 'تلگرام', color: '#26A5E4' },
  whatsapp: { label: 'واتس‌اپ', color: '#25D366' },
  instagram: { label: 'اینستاگرام', color: '#E1306C' },
  direct: { label: 'وب‌سایت', color: '#6366f1' },
};

export const salespeople = [
  { id: 'u1', name: 'سارا احمدی', avatar: 'س‌ا', role: 'کارشناس فروش ارشد' },
  { id: 'u2', name: 'امیر رضایی', avatar: 'ا‌ر', role: 'کارشناس فروش' },
  { id: 'u3', name: 'نگین کریمی', avatar: 'ن‌ک', role: 'کارشناس فروش' },
  { id: 'u4', name: 'محمد طاهری', avatar: 'م‌ط', role: 'پشتیبانی فروش' },
];

export const pipelineStages = [
  { id: 'lead', name: 'سرنخ جدید', color: '#94a3b8' },
  { id: 'contacted', name: 'در تماس', color: '#60a5fa' },
  { id: 'negotiation', name: 'مذاکره', color: '#f59e0b' },
  { id: 'proposal', name: 'ارسال پیش‌فاکتور', color: '#a78bfa' },
  { id: 'won', name: 'موفق (Won)', color: '#22c55e' },
  { id: 'lost', name: 'از دست رفته', color: '#ef4444' },
];

// پروفایل کامل مشتریان همراه با امتیاز هوش مصنوعی
export const customers = [
  {
    id: 'c1', name: 'رضا مقدم', company: 'فروشگاه زنجیره‌ای بامیلو', phone: '0912xxxxxxx',
    channels: ['telegram', 'whatsapp'], avatarColor: '#6366f1',
    aiScore: 96, tier: 'طلایی', trend: 'up',
    buyingIntent: 92, priceSensitivity: 18, responsiveness: 88, engagementTrend: 'صعودی',
    sentiment: 'مثبت', churnRisk: 6,
    totalSpent: 184500000, openDealValue: 42000000, ordersCount: 7, lastContact: '۲ ساعت پیش',
    assignedTo: 'u1', lastChannel: 'telegram',
    interestTags: ['بسته سازمانی', 'اشتراک سالانه', 'API اختصاصی'],
    behaviorPatterns: [
      'در ۷ گفتگوی اخیر، ۵ بار مستقیماً درخواست فاکتور رسمی داده — نشان‌دهنده قصد خرید قطعی است.',
      'زمان پاسخ‌گویی مشتری به‌طور میانگین کمتر از ۱۰ دقیقه است؛ سطح تعامل بسیار بالا.',
      'در دو نوبت گذشته، خرید را کمتر از ۴۸ ساعت پس از مذاکره نهایی کرده است.',
      'به‌روزرسانی‌های محصول و ویژگی‌های جدید را فعالانه دنبال می‌کند.',
    ],
    riskFlags: [],
    timeline: [
      { date: '۱۴۰۴/۰۵/۱۹', type: 'purchase', text: 'خرید بسته سازمانی به مبلغ ۴۲,۰۰۰,۰۰۰ تومان' },
      { date: '۱۴۰۴/۰۵/۱۵', type: 'chat', text: 'درخواست دمو از نسخه سازمانی در تلگرام' },
      { date: '۱۴۰۴/۰۴/۲۸', type: 'purchase', text: 'تمدید اشتراک سالانه' },
      { date: '۱۴۰۴/۰۴/۱۰', type: 'call', text: 'تماس تلفنی برای مذاکره قیمت' },
    ],
  },
  {
    id: 'c2', name: 'الهام صادقی', company: 'استودیو طراحی وایت‌باکس', phone: '0935xxxxxxx',
    channels: ['instagram'], avatarColor: '#ec4899',
    aiScore: 41, tier: 'برنزی', trend: 'down',
    buyingIntent: 22, priceSensitivity: 85, responsiveness: 40, engagementTrend: 'نزولی',
    sentiment: 'خنثی', churnRisk: 58,
    totalSpent: 0, openDealValue: 6500000, ordersCount: 0, lastContact: '۵ روز پیش',
    assignedTo: 'u3', lastChannel: 'instagram',
    interestTags: ['پکیج پایه'],
    behaviorPatterns: [
      'در ۶ پیام اخیر، در ۵ مورد فقط سؤال قیمت پرسیده و پاسخ فروشنده را نادیده گرفته — الگوی «فقط قیمت‌پرس».',
      'هیچ‌گاه سؤال فنی یا جزئیات محصول نپرسیده؛ نشانه پایین بودن جدیت خرید.',
      'میانگین زمان پاسخ به پیام‌های فروشنده بیش از ۲۴ ساعت است.',
    ],
    riskFlags: ['بدون خرید قبلی', 'زمان پاسخ‌گویی پایین', 'الگوی فقط-قیمت‌پرسی'],
    timeline: [
      { date: '۱۴۰۴/۰۵/۱۴', type: 'chat', text: 'سؤال قیمت پکیج پایه در دایرکت اینستاگرام' },
      { date: '۱۴۰۴/۰۵/۰۹', type: 'chat', text: 'سؤال مجدد قیمت بدون پیگیری' },
    ],
  },
  {
    id: 'c3', name: 'کیوان یوسفی', company: 'شرکت تجهیزات پزشکی آریا', phone: '0919xxxxxxx',
    channels: ['whatsapp', 'direct'], avatarColor: '#0ea5e9',
    aiScore: 88, tier: 'طلایی', trend: 'up',
    buyingIntent: 81, priceSensitivity: 30, responsiveness: 76, engagementTrend: 'صعودی',
    sentiment: 'مثبت', churnRisk: 12,
    totalSpent: 96000000, openDealValue: 78000000, ordersCount: 4, lastContact: '۱ روز پیش',
    assignedTo: 'u1', lastChannel: 'whatsapp',
    interestTags: ['خرید عمده', 'تخفیف حجمی', 'فاکتور رسمی'],
    behaviorPatterns: [
      'درخواست پیش‌فاکتور رسمی برای خرید ۷۸,۰۰۰,۰۰۰ تومانی ثبت شده — در مرحله نهایی تصمیم‌گیری.',
      'در گفتگوها به‌طور مکرر به بودجه سازمانی و تأیید مدیر مالی اشاره کرده.',
      'الگوی خرید فصلی هر ۳ ماه یک‌بار شناسایی شده است.',
    ],
    riskFlags: ['منتظر تأیید داخلی سازمان'],
    timeline: [
      { date: '۱۴۰۴/۰۵/۱۸', type: 'chat', text: 'درخواست پیش‌فاکتور رسمی' },
      { date: '۱۴۰۴/۰۳/۰۲', type: 'purchase', text: 'خرید فصلی تجهیزات' },
    ],
  },
  {
    id: 'c4', name: 'مریم حیدری', company: '—', phone: '0938xxxxxxx',
    channels: ['instagram', 'telegram'], avatarColor: '#f59e0b',
    aiScore: 63, tier: 'نقره‌ای', trend: 'flat',
    buyingIntent: 55, priceSensitivity: 52, responsiveness: 60, engagementTrend: 'ثابت',
    sentiment: 'مثبت', churnRisk: 25,
    totalSpent: 12500000, openDealValue: 3200000, ordersCount: 2, lastContact: '۸ ساعت پیش',
    assignedTo: 'u2', lastChannel: 'telegram',
    interestTags: ['محصول پایه', 'ارسال سریع'],
    behaviorPatterns: [
      'در دو خرید قبلی، تصمیم‌گیری ظرف ۲۴ ساعت پس از دریافت تخفیف انجام شده.',
      'حساسیت متوسط به قیمت دارد اما با پیشنهاد تخفیف کوچک متقاعد می‌شود.',
    ],
    riskFlags: [],
    timeline: [
      { date: '۱۴۰۴/۰۵/۱۷', type: 'chat', text: 'سؤال درباره زمان ارسال' },
      { date: '۱۴۰۴/۰۴/۰۱', type: 'purchase', text: 'خرید محصول پایه' },
    ],
  },
  {
    id: 'c5', name: 'بهنام غفاری', company: 'دیجی‌کالا مارکت‌پلیس', phone: '0921xxxxxxx',
    channels: ['whatsapp'], avatarColor: '#22c55e',
    aiScore: 74, tier: 'نقره‌ای', trend: 'up',
    buyingIntent: 68, priceSensitivity: 40, responsiveness: 70, engagementTrend: 'صعودی',
    sentiment: 'مثبت', churnRisk: 20,
    totalSpent: 34000000, openDealValue: 15000000, ordersCount: 3, lastContact: '۳ ساعت پیش',
    assignedTo: 'u4', lastChannel: 'whatsapp',
    interestTags: ['بسته استارتاپی'],
    behaviorPatterns: ['نرخ پاسخ‌گویی بالا و تعامل روبه‌رشد در یک ماه اخیر شناسایی شده است.'],
    riskFlags: [],
    timeline: [{ date: '۱۴۰۴/۰۵/۱۶', type: 'chat', text: 'درخواست مشاوره خرید بسته استارتاپی' }],
  },
  {
    id: 'c6', name: 'سمیرا رستمی', company: '—', phone: '0902xxxxxxx',
    channels: ['instagram'], avatarColor: '#a78bfa',
    aiScore: 29, tier: 'سرد', trend: 'down',
    buyingIntent: 12, priceSensitivity: 90, responsiveness: 20, engagementTrend: 'نزولی',
    sentiment: 'منفی', churnRisk: 80,
    totalSpent: 0, openDealValue: 0, ordersCount: 0, lastContact: '۱۲ روز پیش',
    assignedTo: 'u3', lastChannel: 'instagram',
    interestTags: [],
    behaviorPatterns: [
      'در آخرین ۴ پیام، صرفاً درباره تخفیف پرسیده و به توضیحات فروشنده پاسخ نداده است.',
      'به هیچ پیام فالوآپ در ۱۰ روز گذشته پاسخ نداده — ریسک از دست رفتن بالا.',
    ],
    riskFlags: ['بدون پاسخ به فالوآپ', 'ریسک ریزش بالا'],
    timeline: [{ date: '۱۴۰۴/۰۵/۰۸', type: 'chat', text: 'سؤال تخفیف بدون ادامه گفتگو' }],
  },
  {
    id: 'c7', name: 'حسین باقری', company: 'گروه صنعتی پارس', phone: '0917xxxxxxx',
    channels: ['direct', 'telegram'], avatarColor: '#14b8a6',
    aiScore: 82, tier: 'طلایی', trend: 'up',
    buyingIntent: 77, priceSensitivity: 25, responsiveness: 65, engagementTrend: 'صعودی',
    sentiment: 'مثبت', churnRisk: 15,
    totalSpent: 61000000, openDealValue: 55000000, ordersCount: 5, lastContact: '۶ ساعت پیش',
    assignedTo: 'u1', lastChannel: 'direct',
    interestTags: ['قرارداد سالانه', 'پشتیبانی VIP'],
    behaviorPatterns: ['درخواست قرارداد سالانه با ارزش بالا مطرح شده و در انتظار تأیید نهایی است.'],
    riskFlags: [],
    timeline: [{ date: '۱۴۰۴/۰۵/۱۸', type: 'chat', text: 'درخواست پیش‌نویس قرارداد سالانه' }],
  },
  {
    id: 'c8', name: 'نازنین شریفی', company: 'بوتیک آنلاین نازلی', phone: '0936xxxxxxx',
    channels: ['instagram', 'whatsapp'], avatarColor: '#f43f5e',
    aiScore: 55, tier: 'نقره‌ای', trend: 'flat',
    buyingIntent: 48, priceSensitivity: 60, responsiveness: 50, engagementTrend: 'ثابت',
    sentiment: 'خنثی', churnRisk: 35,
    totalSpent: 8200000, openDealValue: 4100000, ordersCount: 1, lastContact: '۲ روز پیش',
    assignedTo: 'u2', lastChannel: 'instagram',
    interestTags: ['محصول فصلی'],
    behaviorPatterns: ['رفتار خرید فصلی؛ عمدتاً در فصل‌های تخفیف فعال می‌شود.'],
    riskFlags: [],
    timeline: [{ date: '۱۴۰۴/۰۵/۱۴', type: 'purchase', text: 'خرید محصول فصلی' }],
  },
  {
    id: 'c9', name: 'آرش نوروزی', company: 'استارتاپ فینتک نگین', phone: '0910xxxxxxx',
    channels: ['telegram'], avatarColor: '#eab308',
    aiScore: 68, tier: 'نقره‌ای', trend: 'up',
    buyingIntent: 60, priceSensitivity: 45, responsiveness: 72, engagementTrend: 'صعودی',
    sentiment: 'مثبت', churnRisk: 22,
    totalSpent: 5000000, openDealValue: 21000000, ordersCount: 1, lastContact: '۱ روز پیش',
    assignedTo: 'u3', lastChannel: 'telegram',
    interestTags: ['یکپارچه‌سازی API', 'پلن سازمانی'],
    behaviorPatterns: ['سؤالات فنی متعدد درباره API مطرح کرده — نشانه ارزیابی جدی فنی تیم.'],
    riskFlags: [],
    timeline: [{ date: '۱۴۰۴/۰۵/۱۷', type: 'chat', text: 'سؤالات فنی درباره API' }],
  },
  {
    id: 'c10', name: 'پریسا ملکی', company: '—', phone: '0933xxxxxxx',
    channels: ['whatsapp'], avatarColor: '#8b5cf6',
    aiScore: 34, tier: 'برنزی', trend: 'down',
    buyingIntent: 20, priceSensitivity: 78, responsiveness: 30, engagementTrend: 'نزولی',
    sentiment: 'منفی', churnRisk: 65,
    totalSpent: 1500000, openDealValue: 0, ordersCount: 1, lastContact: '۹ روز پیش',
    assignedTo: 'u4', lastChannel: 'whatsapp',
    interestTags: [],
    behaviorPatterns: ['پس از یک خرید کوچک، دیگر به پیام‌های پیگیری پاسخ نداده است.'],
    riskFlags: ['عدم پاسخ به فالوآپ'],
    timeline: [{ date: '۱۴۰۴/۰۵/۰۲', type: 'purchase', text: 'خرید آزمایشی کوچک' }],
  },
  {
    id: 'c11', name: 'فرهاد کاظمی', company: 'واردات و صادرات کاظمی', phone: '0914xxxxxxx',
    channels: ['whatsapp', 'direct'], avatarColor: '#3b82f6',
    aiScore: 91, tier: 'طلایی', trend: 'up',
    buyingIntent: 89, priceSensitivity: 20, responsiveness: 84, engagementTrend: 'صعودی',
    sentiment: 'مثبت', churnRisk: 8,
    totalSpent: 220000000, openDealValue: 60000000, ordersCount: 9, lastContact: '۴۵ دقیقه پیش',
    assignedTo: 'u1', lastChannel: 'whatsapp',
    interestTags: ['خرید عمده', 'قرارداد بلندمدت'],
    behaviorPatterns: [
      'بزرگ‌ترین مشتری فعال از نظر گردش مالی در سه ماه اخیر.',
      'الگوی سفارش منظم هر ۳۰ روز با میانگین رشد ۱۲٪ در ارزش سفارش.',
    ],
    riskFlags: [],
    timeline: [{ date: '۱۴۰۴/۰۵/۱۹', type: 'purchase', text: 'سفارش عمده جدید' }],
  },
  {
    id: 'c12', name: 'یاسمن توکلی', company: 'آژانس بازاریابی نووا', phone: '0939xxxxxxx',
    channels: ['instagram', 'telegram'], avatarColor: '#06b6d4',
    aiScore: 47, tier: 'برنزی', trend: 'flat',
    buyingIntent: 38, priceSensitivity: 62, responsiveness: 55, engagementTrend: 'ثابت',
    sentiment: 'خنثی', churnRisk: 40,
    totalSpent: 3000000, openDealValue: 2500000, ordersCount: 1, lastContact: '۳ روز پیش',
    assignedTo: 'u2', lastChannel: 'instagram',
    interestTags: ['پکیج پایه'],
    behaviorPatterns: ['تعامل متوسط با نوسان بالا در سرعت پاسخ‌گویی.'],
    riskFlags: [],
    timeline: [{ date: '۱۴۰۴/۰۵/۱۵', type: 'chat', text: 'سؤال درباره تفاوت پلن‌ها' }],
  },
];

// گفتگوهای واحد (Unified Inbox) از پلتفرم‌های مختلف
export const conversations = [
  {
    id: 'conv1', customerId: 'c1', channel: 'telegram', unread: 2, lastTime: '۱۰:۲۲',
    messages: [
      { from: 'customer', text: 'سلام، برای بسته سازمانی فاکتور رسمی می‌خوام.', time: '۱۰:۱۰' },
      { from: 'agent', text: 'سلام رضا جان، حتماً. همین الان پیش‌فاکتور رو براتون آماده می‌کنم.', time: '۱۰:۱۲' },
      { from: 'customer', text: 'ممنون، امکان تخفیف حجمی هم هست؟', time: '۱۰:۲۰' },
      { from: 'customer', text: 'منتظر جواب هستم 🙏', time: '۱۰:۲۲' },
    ],
  },
  {
    id: 'conv2', customerId: 'c2', channel: 'instagram', unread: 0, lastTime: 'دیروز',
    messages: [
      { from: 'customer', text: 'قیمت پکیج پایه چنده؟', time: 'دیروز ۱۸:۰۰' },
      { from: 'agent', text: 'سلام، پکیج پایه از ۱٬۲۰۰٬۰۰۰ تومان شروع می‌شه، می‌تونم جزئیات رو بفرستم؟', time: 'دیروز ۱۸:۱۰' },
    ],
  },
  {
    id: 'conv3', customerId: 'c3', channel: 'whatsapp', unread: 1, lastTime: '۰۹:۴۵',
    messages: [
      { from: 'customer', text: 'پیش‌فاکتور رسمی برای تجهیزات مورد نظرمون رو نیاز داریم.', time: '۰۹:۴۰' },
      { from: 'agent', text: 'چشم، تا ۳۰ دقیقه دیگه براتون ارسال می‌کنم.', time: '۰۹:۴۳' },
      { from: 'customer', text: 'ممنون از همکاریتون 🙏', time: '۰۹:۴۵' },
    ],
  },
  {
    id: 'conv4', customerId: 'c11', channel: 'whatsapp', unread: 3, lastTime: '۱۱:۰۵',
    messages: [
      { from: 'customer', text: 'سفارش جدید رو ثبت کنید مثل دفعه قبل.', time: '۱۰:۵۰' },
      { from: 'agent', text: 'بله حتماً، همون مقادیر قبلی رو ثبت می‌کنم.', time: '۱۰:۵۵' },
      { from: 'customer', text: 'این بار حجم رو ۲۰٪ بیشتر کنید.', time: '۱۱:۰۰' },
      { from: 'customer', text: 'فاکتور رو هم زودتر بفرستید لطفاً.', time: '۱۱:۰۵' },
    ],
  },
  {
    id: 'conv5', customerId: 'c6', channel: 'instagram', unread: 0, lastTime: '۱۲ روز پیش',
    messages: [
      { from: 'customer', text: 'تخفیف نمی‌دید؟', time: '۱۲ روز پیش' },
      { from: 'agent', text: 'سلام، فعلاً کمپین تخفیف نداریم ولی می‌تونم پیشنهاد ویژه بدم.', time: '۱۲ روز پیش' },
    ],
  },
  {
    id: 'conv6', customerId: 'c7', channel: 'direct', unread: 1, lastTime: '۰۸:۳۰',
    messages: [
      { from: 'customer', text: 'پیش‌نویس قرارداد سالانه رو بررسی کردیم، چند تا سؤال داریم.', time: '۰۸:۲۵' },
      { from: 'agent', text: 'در خدمتم، بفرمایید.', time: '۰۸:۲۸' },
      { from: 'customer', text: 'امکان پرداخت قسطی سه‌ماهه هست؟', time: '۰۸:۳۰' },
    ],
  },
];

export const deals = [
  { id: 'd1', customerId: 'c1', title: 'بسته سازمانی — بامیلو', value: 42000000, stage: 'proposal', owner: 'u1', updated: '۲ روز پیش' },
  { id: 'd2', customerId: 'c3', title: 'خرید عمده تجهیزات — آریا', value: 78000000, stage: 'negotiation', owner: 'u1', updated: '۱ روز پیش' },
  { id: 'd3', customerId: 'c7', title: 'قرارداد سالانه — پارس', value: 55000000, stage: 'negotiation', owner: 'u1', updated: '۶ ساعت پیش' },
  { id: 'd4', customerId: 'c11', title: 'سفارش عمده جدید — کاظمی', value: 60000000, stage: 'won', owner: 'u1', updated: '۴۵ دقیقه پیش' },
  { id: 'd5', customerId: 'c5', title: 'بسته استارتاپی — دیجی‌کالا مارکت‌پلیس', value: 15000000, stage: 'contacted', owner: 'u4', updated: '۳ ساعت پیش' },
  { id: 'd6', customerId: 'c9', title: 'پلن سازمانی — نگین', value: 21000000, stage: 'lead', owner: 'u3', updated: '۱ روز پیش' },
  { id: 'd7', customerId: 'c4', title: 'محصول پایه — حیدری', value: 3200000, stage: 'proposal', owner: 'u2', updated: '۸ ساعت پیش' },
  { id: 'd8', customerId: 'c8', title: 'محصول فصلی — نازلی', value: 4100000, stage: 'contacted', owner: 'u2', updated: '۲ روز پیش' },
  { id: 'd9', customerId: 'c2', title: 'پکیج پایه — وایت‌باکس', value: 6500000, stage: 'lost', owner: 'u3', updated: '۵ روز پیش' },
  { id: 'd10', customerId: 'c12', title: 'پکیج پایه — نووا', value: 2500000, stage: 'lead', owner: 'u2', updated: '۳ روز پیش' },
  { id: 'd11', customerId: 'c6', title: 'مذاکره اولیه — رستمی', value: 1800000, stage: 'lost', owner: 'u3', updated: '۱۲ روز پیش' },
];

export const tasks = [
  { id: 't1', title: 'ارسال پیش‌فاکتور برای رضا مقدم', due: 'امروز ۱۶:۰۰', done: false, priority: 'high', owner: 'u1', customerId: 'c1' },
  { id: 't2', title: 'پیگیری تأیید داخلی سازمان آریا', due: 'امروز ۱۸:۰۰', done: false, priority: 'high', owner: 'u1', customerId: 'c3' },
  { id: 't3', title: 'تماس یادآوری با پریسا ملکی', due: 'فردا ۱۰:۰۰', done: false, priority: 'low', owner: 'u4', customerId: 'c10' },
  { id: 't4', title: 'ارسال پیش‌نویس قرارداد سالانه', due: 'امروز ۱۴:۳۰', done: false, priority: 'high', owner: 'u1', customerId: 'c7' },
  { id: 't5', title: 'فالوآپ سمیرا رستمی (ریسک ریزش بالا)', due: 'دیروز', done: false, priority: 'medium', overdue: true, owner: 'u3', customerId: 'c6' },
  { id: 't6', title: 'ارسال کاتالوگ محصولات فصلی', due: 'فردا ۱۲:۰۰', done: true, priority: 'low', owner: 'u2', customerId: 'c8' },
  { id: 't7', title: 'هماهنگی ارسال نمونه برای نگین', due: 'دو روز دیگر', done: false, priority: 'medium', owner: 'u3', customerId: 'c9' },
];

export const tickets = [
  { id: 'tk1', subject: 'مشکل در فعال‌سازی اشتراک', customerId: 'c1', status: 'در حال بررسی', priority: 'بالا', channel: 'telegram', sla: '۲ ساعت مانده', created: '۳ ساعت پیش' },
  { id: 'tk2', subject: 'درخواست بازگشت وجه', customerId: 'c10', status: 'باز', priority: 'متوسط', channel: 'whatsapp', sla: 'نقض شده', created: '۲ روز پیش' },
  { id: 'tk3', subject: 'سؤال درباره نحوه استفاده از API', customerId: 'c9', status: 'پاسخ داده شده', priority: 'پایین', channel: 'telegram', sla: 'در زمان', created: '۱ روز پیش' },
  { id: 'tk4', subject: 'ایراد در فاکتور صادر شده', customerId: 'c3', status: 'باز', priority: 'بالا', channel: 'whatsapp', sla: '۴۵ دقیقه مانده', created: '۱ ساعت پیش' },
  { id: 'tk5', subject: 'درخواست تمدید گارانتی', customerId: 'c11', status: 'بسته شده', priority: 'پایین', channel: 'direct', sla: 'در زمان', created: '۵ روز پیش' },
];

export const automations = [
  { id: 'a1', name: 'پیگیری خودکار سرنخ‌های بی‌پاسخ', trigger: 'بدون پاسخ مشتری بیش از ۲۴ ساعت', action: 'ارسال پیام یادآوری + اطلاع به مسئول فروش', active: true, runs: 128 },
  { id: 'a2', name: 'هشدار مشتریان طلایی', trigger: 'امتیاز هوش مصنوعی بالای ۹۰', action: 'اطلاع فوری به مدیر فروش', active: true, runs: 34 },
  { id: 'a3', name: 'تخصیص خودکار سرنخ اینستاگرام', trigger: 'پیام جدید از اینستاگرام', action: 'تخصیص به کارشناس بر اساس نوبت‌دهی (Round Robin)', active: true, runs: 512 },
  { id: 'a4', name: 'هشدار نشت اطلاعات قیمتی', trigger: 'ارسال شماره حساب/تخفیف خارج از پلن مصوب', action: 'اطلاع به مدیر + قفل موقت مکالمه', active: true, runs: 3 },
  { id: 'a5', name: 'یادآوری تمدید قرارداد', trigger: '۱۵ روز قبل از پایان قرارداد سالانه', action: 'ایجاد وظیفه برای کارشناس مربوطه', active: false, runs: 12 },
];

export const integrations = [
  { id: 'i1', name: 'زرین‌پال', category: 'درگاه پرداخت', connected: true, logo: '💳' },
  { id: 'i2', name: 'سپیدار سیستم', category: 'حسابداری', connected: true, logo: '🧾' },
  { id: 'i3', name: 'اسنپ‌پی', category: 'درگاه پرداخت', connected: false, logo: '💳' },
  { id: 'i4', name: 'هلو', category: 'حسابداری', connected: false, logo: '🧮' },
  { id: 'i5', name: 'تلگرام Business API', category: 'ارتباطات', connected: true, logo: '✈️' },
  { id: 'i6', name: 'واتس‌اپ Business API', category: 'ارتباطات', connected: true, logo: '💬' },
  { id: 'i7', name: 'اینستاگرام Graph API', category: 'ارتباطات', connected: true, logo: '📸' },
  { id: 'i8', name: 'مالیات بر ارزش افزوده (سامانه مودیان)', category: 'مالی', connected: false, logo: '🏛️' },
];

export const customFields = [
  { id: 'f1', label: 'اندازه شرکت', type: 'انتخابی', pipeline: 'فروش سازمانی' },
  { id: 'f2', label: 'بودجه تخمینی', type: 'عددی', pipeline: 'فروش سازمانی' },
  { id: 'f3', label: 'منبع آشنایی', type: 'انتخابی', pipeline: 'همه پایپ‌لاین‌ها' },
  { id: 'f4', label: 'تاریخ تمدید قرارداد', type: 'تاریخ', pipeline: 'فروش سازمانی' },
];

export const lostRevenueAlerts = [
  { id: 'lr1', customerId: 'c6', reason: 'عدم پاسخ به فالوآپ برای ۱۲ روز', amount: 1800000, severity: 'high' },
  { id: 'lr2', customerId: 'c10', reason: 'بدون خرید مجدد پس از خرید آزمایشی', amount: 4200000, severity: 'medium' },
  { id: 'lr3', customerId: 'c2', reason: 'الگوی فقط-قیمت‌پرسی بدون پیگیری کارشناس', amount: 6500000, severity: 'medium' },
];

export const revenueSeries = [
  { month: 'فروردین', income: 210, target: 250, lost: 30 },
  { month: 'اردیبهشت', income: 260, target: 260, lost: 18 },
  { month: 'خرداد', income: 240, target: 270, lost: 42 },
  { month: 'تیر', income: 310, target: 290, lost: 15 },
  { month: 'مرداد', income: 355, target: 320, lost: 24 },
  { month: 'شهریور', income: 298, target: 330, lost: 38 },
];

export const channelDistribution = [
  { name: 'تلگرام', value: 38 },
  { name: 'واتس‌اپ', value: 32 },
  { name: 'اینستاگرام', value: 22 },
  { name: 'وب‌سایت', value: 8 },
];

export function getCustomerById(id) {
  return customers.find((c) => c.id === id);
}
export function getSalespersonById(id) {
  return salespeople.find((s) => s.id === id);
}
