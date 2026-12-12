import type { Locale } from './config';

export interface VipCalloutStrings {
  badge: string;
  title: string;
  desc: string;
  cta: string;
  netUnitBadge: string;
}

export const VIP_CALLOUT: Record<Locale, VipCalloutStrings> = {
  en: {
    badge: 'High-Volume & EA Desk',
    title: 'Trading 100+ lots/month or running automated EAs?',
    desc: 'Contact our institutional desk to unlock custom net client rebate tiers (USD/lot or % of spread) tailored to your monthly volume.',
    cta: 'Request VIP Tier',
    netUnitBadge: 'Net Client Rebate (USD/lot or % of spread)',
  },
  vi: {
    badge: 'High-Volume & EA Desk',
    title: 'Giao dịch 100+ lot/tháng hoặc chạy bot EA tự động?',
    desc: 'Liên hệ bộ phận VIP của RebateLab để nhận hạn mức hoàn phí ròng thực nhận (USD/lot hoặc % spread) tùy chỉnh theo khối lượng hàng tháng.',
    cta: 'Nhận mức VIP riêng',
    netUnitBadge: 'Mức hoàn phí ròng thực nhận (USD/lot hoặc % spread)',
  },
  th: {
    badge: 'High-Volume & EA Desk',
    title: 'เทรด 100+ ล็อต/เดือน หรือรันระบบ EA อัตโนมัติ?',
    desc: 'ติดต่อฝ่าย VIP ของเราเพื่อขอรับอัตรารีเบตสุทธิ (USD/lot หรือ % ของสเปรด) แบบปรับแต่งเฉพาะตามปริมาณการเทรดรายเดือนของคุณ',
    cta: 'ขอรับอัตรา VIP',
    netUnitBadge: 'รีเบตสุทธิที่ลูกค้าได้รับจริง (USD/lot หรือ % ของสเปรด)',
  },
  id: {
    badge: 'High-Volume & EA Desk',
    title: 'Trading 100+ lot/bulan atau menjalankan EA otomatis?',
    desc: 'Hubungi tim VIP kami untuk mendapatkan tarif rebate bersih klien (USD/lot atau % spread) khusus sesuai volume bulanan Anda.',
    cta: 'Minta Tarif VIP',
    netUnitBadge: 'Rebate Bersih Klien (USD/lot atau % spread)',
  },
  es: {
    badge: 'Mesa High-Volume y EA',
    title: '¿Operas más de 100 lotes/mes o usas EAs automatizados?',
    desc: 'Contacta a nuestra mesa VIP para solicitar niveles personalizados de rebate neto al cliente (USD/lote o % del spread).',
    cta: 'Solicitar Tarifa VIP',
    netUnitBadge: 'Rebate Neto al Cliente (USD/lote o % del spread)',
  },
  ar: {
    badge: 'مكتب الأحجام الكبيرة و EA',
    title: 'هل تتداول 100+ لوت شهريًا أو تستخدم أنظمة EA الآلية؟',
    desc: 'تواصل مع مكتب VIP لدينا للحصول على مستويات كاش باك صافية مخصصة للعميل (دولار/لوت أو % من السبريد) حسب حجم تداولك الشهري.',
    cta: 'طلب مستوى VIP',
    netUnitBadge: 'صافي الكاش باك للعميل (USD/lot أو % من السبريد)',
  },
  pt: {
    badge: 'Mesa High-Volume & EA',
    title: 'Opera 100+ lotes/mês ou usa robôs EA automatizados?',
    desc: 'Fale com nossa mesa VIP para desbloquear faixas personalizadas de rebate líquido ao cliente (USD/lote ou % do spread).',
    cta: 'Solicitar Nível VIP',
    netUnitBadge: 'Rebate Líquido ao Cliente (USD/lote ou % do spread)',
  },
  ja: {
    badge: '大口トレーダー・EA専用デスク',
    title: '月間100ロット以上の取引、またはEA自動売買を運用中ですか？',
    desc: '月間取引量に応じたカスタム純還元レート（USD/ロットまたはスプレッド比率）をご案内します。VIPデスクへお気軽にご相談ください。',
    cta: 'VIPレートを相談',
    netUnitBadge: '顧客純還元レート（USD/ロット または スプレッド比率）',
  },
  zh: {
    badge: '高频大客户与 EA 专属通道',
    title: '月交易量超过 100 手或正在运行自动化 EA 策略？',
    desc: '联系 RebateLab VIP 专属团队，按月度交易量定制更高的净客户返佣档位（美元/手或点差比例）。',
    cta: '申请 VIP 定制费率',
    netUnitBadge: '客户实际净返佣（USD/手 或 点差比例）',
  },
  ko: {
    badge: '대량 거래 & EA 전용 데스크',
    title: '월 100랏 이상 거래하거나 자동화 EA를 운영 중이신가요?',
    desc: '월간 거래량에 맞춘 맞춤형 순 고객 리베이트 등급(USD/랏 또는 스프레드 비율)을 VIP 데스크에 문의해 보세요.',
    cta: 'VIP 요율 문의',
    netUnitBadge: '고객 실수령 순 리베이트 (USD/랏 또는 스프레드 %)',
  },
};
