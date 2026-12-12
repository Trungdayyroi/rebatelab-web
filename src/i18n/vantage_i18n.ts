import type { BrokerData } from '../data/schema';
import type { Locale } from './config';

export type BrokerLocalizedOverride = Partial<
  Pick<
    BrokerData,
    | 'seoTitle'
    | 'metaDescription'
    | 'h1'
    | 'directAnswer'
    | 'overview'
    | 'rebateUnitNote'
    | 'exclusions'
    | 'newAccountSteps'
    | 'faqs'
  > & {
    existingAccountFlow?: Partial<
      Pick<BrokerData['existingAccountFlow'], 'supported' | 'channel' | 'steps' | 'fallbackNote'>
    >;
  }
>;

export const VANTAGE_OVERRIDES: Record<Exclude<Locale, 'en'>, BrokerLocalizedOverride> = {
  vi: {
    seoTitle: 'Hoàn Phí Vantage Markets | Tới $7.20/Lot STP & Raw ECN',
    metaDescription: 'Nhận hoàn phí ròng Vantage Markets lên tới $7.20/lot (Standard STP) và $1.60–$1.80/lot (Raw ECN) qua mã IB tHUXT3lS, pháp nhân VFSC/CIMA/FSCA, trả Daily.',
    h1: 'Hoàn Phí Vantage Markets (Backcom)',
    directAnswer: 'Hoàn phí ròng Vantage Markets chi trả lên tới $7.20/lot trên tài khoản Standard STP và $1.60–$1.80/lot trên Raw ECN với 0% tăng spread và chu kỳ tính Daily. Áp dụng cho pháp nhân quốc tế VFSC, CIMA và FSCA qua mã IB tHUXT3lS (loại trừ FCA/ASIC); mức cụ thể thay đổi theo sản phẩm và pháp nhân.',
    overview: 'Vantage (Vantage Markets) là sàn CFD đa tài sản thành lập năm 2009 hỗ trợ MT4, MT5, ProTrader và TradingView. Liên kết tài khoản Vantage quốc tế hợp lệ (VFSC, CIMA, FSCA) dưới mã IB tHUXT3lS giữ nguyên thanh khoản Raw ECN và tốc độ khớp lệnh.',
    rebateUnitNote: 'Dựa trên biểu phí IB công khai tiêu chuẩn; mức hoàn phí ròng chính xác thay đổi theo sản phẩm và pháp nhân với 0% tăng spread.',
    existingAccountFlow: {
      supported: 'Hỗ trợ qua Email gửi bộ phận Hỗ trợ Vantage (tùy xét duyệt của sàn)',
      channel: 'Email Hỗ trợ Khách hàng Vantage',
      fallbackNote: 'Lưu ý: Yêu cầu chuyển IB cho tài khoản cũ do Vantage xem xét. Nếu tài khoản đang gắn IB khác, Vantage có thể yêu cầu mở tài khoản giao dịch bổ sung dưới mã tHUXT3lS.',
    },
  },
  th: {
    seoTitle: 'รีเบต Vantage Markets | สูงสุด $7.20/Lot บัญชี STP & ECN',
    metaDescription: 'รับรีเบตสุทธิ Vantage Markets สูงสุด $7.20/lot (Standard STP) และ $1.60–$1.80/lot (Raw ECN) ด้วยรหัส IB tHUXT3lS รองรับ VFSC/CIMA/FSCA จ่ายรายวัน',
    h1: 'รีเบตและแคชแบ็ก Vantage Markets',
    directAnswer: 'รีเบตสุทธิ Vantage Markets จ่ายสูงสุด $7.20/lot สำหรับบัญชี Standard STP และ $1.60–$1.80/lot สำหรับ Raw ECN โดยไม่บวกสเปรดเพิ่ม รองรับนิติบุคคล VFSC, CIMA และ FSCA ผ่านรหัส IB tHUXT3lS (ไม่รวม FCA/ASIC) พร้อมรอบคำนวณรายวัน',
    overview: 'Vantage (Vantage Markets) เป็นโบรกเกอร์ CFD หลายสินทรัพย์ที่ก่อตั้งในปี 2009 รองรับ MT4, MT5 และ TradingView การเชื่อมต่อผ่านรหัส IB tHUXT3lS คงสเปรดและการส่งคำสั่งเดิม 100%',
    rebateUnitNote: 'อ้างอิงจากตาราง IB สาธารณะมาตรฐาน อัตรารีเบตสุทธิที่แท้จริงขึ้นอยู่กับตราสารและนิติบุคคล โดยไม่มีการบวกสเปรดเพิ่ม',
  },
  id: {
    seoTitle: 'Rebate Vantage Markets | Hingga $7.20/Lot STP & Raw ECN',
    metaDescription: 'Dapatkan rebate bersih Vantage Markets hingga $7.20/lot (Standard STP) dan $1.60–$1.80/lot (Raw ECN) dengan Kode IB tHUXT3lS, entitas VFSC/CIMA/FSCA.',
    h1: 'Rebate & Cashback Vantage Markets',
    directAnswer: 'Rebate bersih Vantage Markets membayar hingga $7.20/lot pada akun Standard STP dan $1.60–$1.80/lot pada Raw ECN tanpa markup spread dengan pelacakan harian. Berlaku untuk entitas VFSC, CIMA, dan FSCA lewat Kode IB tHUXT3lS (mengecualikan FCA/ASIC).',
    overview: 'Vantage (Vantage Markets) adalah broker CFD multi-aset sejak 2009 dengan MT4, MT5, dan TradingView. Menautkan akun internasional di bawah Kode IB tHUXT3lS menjaga spread dan eksekusi tetap identik.',
    rebateUnitNote: 'Berdasarkan jadwal IB publik standar; tarif rebate bersih klien dapat bervariasi menurut instrumen dan entitas regulasi tanpa markup spread.',
  },
  es: {
    seoTitle: 'Rebates Vantage Markets | Hasta $7.20/Lote STP y Raw ECN',
    metaDescription: 'Obtén rebates netos en Vantage Markets de hasta $7.20/lote (Standard STP) y $1.60–$1.80/lote (Raw ECN) con el Código IB tHUXT3lS y entidades VFSC/CIMA/FSCA.',
    h1: 'Rebates y Cashback de Vantage Markets',
    directAnswer: 'Los rebates netos de Vantage Markets pagan hasta $7.20/lote en cuentas Standard STP y $1.60–$1.80/lote en Raw ECN con cero sobrecargo en el spread y cálculo diario. Elegible bajo entidades VFSC, CIMA y FSCA con el Código IB tHUXT3lS (excluye FCA/ASIC).',
    overview: 'Vantage (Vantage Markets) es un bróker CFD global fundado en 2009 compatible con MT4, MT5 y TradingView. Vincular tu cuenta con el Código IB tHUXT3lS mantiene intactas tus condiciones de ejecución.',
    rebateUnitNote: 'Basado en la tabla pública estándar de IB; la tarifa neta exacta varía según instrumento y entidad reguladora.',
  },
  ar: {
    seoTitle: 'كاش باك Vantage Markets | حتى $7.20/لوت لحسابات STP و ECN',
    metaDescription: 'احصل على صافي كاش باك Vantage Markets حتى $7.20/لوت (Standard STP) و $1.60–$1.80/لوت (Raw ECN) عبر رمز الشريك tHUXT3lS لجهات VFSC/CIMA/FSCA.',
    h1: 'كاش باك وريبيت Vantage Markets',
    directAnswer: 'يمنح كاش باك Vantage Markets الصافي حتى $7.20 لكل لوت على حساب Standard STP و $1.60–$1.80/لوت على Raw ECN دون أي زيادة في السبريد وباحتساب يومي. مؤهل لجهات VFSC و CIMA و FSCA عبر رمز الشريك tHUXT3lS (يستثني FCA/ASIC).',
    overview: 'Vantage (Vantage Markets) وسيط CFD متعدد الأصول منذ عام 2009 يدعم MT4 و MT5 و TradingView. ربط حسابك الدولي تحت الرمز tHUXT3lS يحافظ على نفس السبريد وسرعة التنفيذ.',
    rebateUnitNote: 'مبني على جدول الشركاء القياسي العام؛ تختلف النسبة الدقيقة حسب الأداة المالية والجهة الرقابية دون أي زيادة على السبريد.',
  },
  pt: {
    seoTitle: 'Rebates Vantage Markets | Até $7.20/Lote STP e Raw ECN',
    metaDescription: 'Ganhe rebates líquidos na Vantage Markets de até $7.20/lote (Standard STP) e $1.60–$1.80/lote (Raw ECN) com Código IB tHUXT3lS sob VFSC/CIMA/FSCA.',
    h1: 'Rebates e Cashback Vantage Markets',
    directAnswer: 'Os rebates líquidos da Vantage Markets pagam até $7.20/lote na conta Standard STP e $1.60–$1.80/lote na Raw ECN com zero markup de spread e apuração diária. Válido para entidades VFSC, CIMA e FSCA com Código IB tHUXT3lS (exclui FCA/ASIC).',
    overview: 'A Vantage (Vantage Markets) é uma corretora CFD fundada em 2009 com MT4, MT5 e TradingView. Vincular sua conta ao Código IB tHUXT3lS mantém spreads e execução idênticos.',
    rebateUnitNote: 'Baseado na tabela pública padrão de IB; o nível líquido exato varia por ativo e entidade reguladora.',
  },
  ja: {
    seoTitle: 'Vantageキャッシュバック｜最大$7.20/ロット STP・Raw ECN',
    metaDescription: 'Vantage MarketsのStandard STP最大$7.20/ロット・Raw ECN $1.60〜$1.80/ロットの純還元レートとIBコードtHUXT3lS（VFSC/CIMA/FSCA対象）を詳しく解説。',
    h1: 'Vantage Markets キャッシュバック',
    directAnswer: 'Vantage Marketsの顧客純還元リベートは、Standard STP口座で最大$7.20/ロット、Raw ECN口座で$1.60〜$1.80/ロットをスプレッド上乗せゼロ・日次集計で提供します。VFSC・CIMA・FSCA法人（IBコードtHUXT3lS）が対象で、FCA/ASICは除外されます。',
    overview: 'Vantage（Vantage Markets）は2009年設立のマルチアセットCFDブローカーで、MT4・MT5・TradingViewに対応しています。IBコードtHUXT3lS経由でも直接口座と同一のスプレッド・約定環境を維持します。',
    rebateUnitNote: '標準公開IBテーブルに基づく顧客純還元レートです。正確な還元額は銘柄および規制法人により異なります。',
  },
  zh: {
    seoTitle: 'Vantage 外汇返佣指南｜最高 $7.20/手 Standard STP 与 Raw ECN',
    metaDescription: '了解 Vantage Markets 净客户返佣：Standard STP 最高 $7.20/手、Raw ECN $1.60–$1.80/手，支持 VFSC/CIMA/FSCA 监管主体与 IB 代码 tHUXT3lS。',
    h1: 'Vantage Markets 外汇返佣指南',
    directAnswer: 'Vantage Markets 净客户返佣在 Standard STP 账户最高返还 $7.20/手，Raw ECN 账户约 $1.60–$1.80/手，零点差加点并支持日结统计。适用于 VFSC、CIMA 与 FSCA 国际主体（IB 代码 tHUXT3lS），排除 FCA 与 ASIC 零售账户。',
    overview: 'Vantage（Vantage Markets）成立于 2009 年，支持 MT4、MT5 与 TradingView。通过 IB 代码 tHUXT3lS 关联国际合规账户后，点差与执行环境与官网直开完全一致。',
    rebateUnitNote: '基于标准公开 IB 阶梯表换算的净客户返佣，具体标准因交易品种与监管主体而异，全程零加点。',
  },
  ko: {
    seoTitle: 'Vantage 리베이트 및 캐시백｜최대 $7.20/랏 STP·Raw ECN',
    metaDescription: 'Vantage Markets Standard STP 최대 $7.20/랏, Raw ECN $1.60–$1.80/랏 순 고객 리베이트와 IB 코드 tHUXT3lS(VFSC/CIMA/FSCA 법인, 일일 집계)를 확인하세요.',
    h1: 'Vantage Markets 리베이트 & 캐시백',
    directAnswer: 'Vantage Markets 순 고객 리베이트는 Standard STP 계좌 최대 $7.20/랏, Raw ECN 계좌 $1.60–$1.80/랏을 스프레드 마크업 0%와 일일 집계로 환급합니다. VFSC, CIMA, FSCA 국제 법인(IB 코드 tHUXT3lS)이 대상이며 FCA/ASIC 계좌는 제외됩니다.',
    overview: 'Vantage(Vantage Markets)는 2009년 설립된 글로벌 CFD 브로커로 MT4, MT5, TradingView를 지원합니다. IB 코드 tHUXT3lS 연동 시에도 스프레드와 체결 속도는 동일합니다.',
    rebateUnitNote: '표준 공개 IB 요율표 기준 고객 실수령 순 리베이트이며 세부 금액은 종목 및 규제 법인에 따라 달라집니다.',
  },
};
