import type { BrokerData } from '../data/schema';
import type { Locale } from './config';

type NonEnViLocale = Exclude<Locale, 'en' | 'vi'>;

interface RateHighlight {
  summary: Record<NonEnViLocale, string>;
}

const BROKER_RATE_HIGHLIGHTS: Record<string, RateHighlight> = {
  'exness-rebates': {
    summary: {
      th: '18% ของสเปรด (Standard/Cent), 15.3% (Pro), $0.39/lot EURUSD และ $1.35/lot XAUUSD (Raw/Zero)',
      id: '18% spread (Standard/Cent), 15.3% (Pro), $0.39/lot EURUSD & $1.35/lot XAUUSD (Raw/Zero)',
      es: '18% del spread (Standard/Cent), 15.3% (Pro), $0.39/lote EURUSD y $1.35/lote XAUUSD (Raw/Zero)',
      ar: '18% من السبريد (Standard/Cent)، و15.3% (Pro)، و$0.39/لوت EURUSD و$1.35/لوت XAUUSD (Raw/Zero)',
      pt: '18% do spread (Standard/Cent), 15.3% (Pro), $0.39/lote EURUSD e $1.35/lote XAUUSD (Raw/Zero)',
      ja: 'Standard/Cent 18%・Pro 15.3%（スプレッド還元）、Raw/Zero EURUSD $0.39・XAUUSD $1.35/ロット',
      zh: 'Standard/Cent 返 18% 点差、Pro 返 15.3% 点差、Raw/Zero 返 $0.39/手 EURUSD 及 $1.35/手 XAUUSD',
      ko: 'Standard/Cent 18%·Pro 15.3% 스프레드, Raw/Zero EURUSD $0.39·XAUUSD $1.35/랏',
    },
  },
  'xm-rebates': {
    summary: {
      th: 'สูงสุด $18.00/lot สำหรับ Standard FX (Micro และ Ultra Low ขึ้นอยู่กับตราสาร)',
      id: 'hingga $18.00/lot pada Standard FX (Micro dan Ultra Low bervariasi per instrumen)',
      es: 'hasta $18.00/lote en Standard FX (Micro y Ultra Low varían según instrumento)',
      ar: 'حتى $18.00/لوت على Standard FX (تختلف Micro و Ultra Low حسب الأداة)',
      pt: 'até $18.00/lote na Standard FX (Micro e Ultra Low variam por ativo)',
      ja: 'Standard FX 最大 $18.00/ロット（Micro・Ultra Lowは銘柄別）',
      zh: 'Standard FX 最高 $18.00/手（Micro 与 Ultra Low 因品种而异）',
      ko: 'Standard FX 최대 $18.00/랏 (Micro·Ultra Low 종목별 상이)',
    },
  },
  'tickmill-rebates': {
    summary: {
      th: '40.5% ของสเปรด (Classic) และ $2.25/lot (Raw) สำหรับ Forex และทองคำ',
      id: '40.5% spread (Classic) dan $2.25/lot (Raw) untuk Forex & Logam',
      es: '40.5% del spread (Classic) y $2.25/lote (Raw) en Forex y Metales',
      ar: '40.5% من السبريد (Classic) و$2.25/لوت (Raw) للفوركس والمعادن',
      pt: '40.5% do spread (Classic) e $2.25/lote (Raw) em Forex e Metais',
      ja: 'Classic スプレッド40.5%還元、Raw $2.25/ロット（FX・貴金属）',
      zh: 'Classic 返 40.5% 点差，Raw 固定返 $2.25/手（外汇与贵金属）',
      ko: 'Classic 스프레드 40.5%, Raw $2.25/랏 (FX·귀금속)',
    },
  },
  'hfm-rebates': {
    summary: {
      th: '$3.60/lot EURUSD และ $4.50/lot XAUUSD (Premium), $0.45/lot EURUSD และ $0.90/lot XAUUSD (Pro)',
      id: '$3.60/lot EURUSD & $4.50/lot XAUUSD (Premium), $0.45/lot EURUSD & $0.90/lot XAUUSD (Pro)',
      es: '$3.60/lote EURUSD y $4.50/lote XAUUSD (Premium), $0.45/lote EURUSD y $0.90/lote XAUUSD (Pro)',
      ar: '$3.60/لوت EURUSD و$4.50/لوت XAUUSD (Premium)، و$0.45 و$0.90/لوت (Pro)',
      pt: '$3.60/lote EURUSD e $4.50/lote XAUUSD (Premium), $0.45/lote EURUSD e $0.90/lote XAUUSD (Pro)',
      ja: 'Premium EURUSD $3.60・XAUUSD $4.50/ロット、Pro EURUSD $0.45・XAUUSD $0.90/ロット',
      zh: 'Premium 返 $3.60/手 EURUSD 及 $4.50/手 XAUUSD，Pro 返 $0.45 及 $0.90/手',
      ko: 'Premium EURUSD $3.60·XAUUSD $4.50/랏, Pro EURUSD $0.45·XAUUSD $0.90/랏',
    },
  },
  'vantage-rebates': {
    summary: {
      th: 'สูงสุด $7.20/lot (Standard STP) และ $1.60–$1.80/lot (Raw ECN)',
      id: 'hingga $7.20/lot (Standard STP) dan $1.60–$1.80/lot (Raw ECN)',
      es: 'hasta $7.20/lote (Standard STP) y $1.60–$1.80/lote (Raw ECN)',
      ar: 'حتى $7.20/لوت (Standard STP) و$1.60–$1.80/لوت (Raw ECN)',
      pt: 'até $7.20/lote (Standard STP) e $1.60–$1.80/lote (Raw ECN)',
      ja: 'Standard STP 最大 $7.20/ロット、Raw ECN $1.60〜$1.80/ロット',
      zh: 'Standard STP 最高 $7.20/手，Raw ECN 约 $1.60–$1.80/手',
      ko: 'Standard STP 최대 $7.20/랏, Raw ECN $1.60–$1.80/랏',
    },
  },
};

export function buildLocalizedBrokerDetails(locale: NonEnViLocale, b: BrokerData) {
  const rate = BROKER_RATE_HIGHLIGHTS[b.slug]?.summary[locale] ?? '';
  const isExness = b.slug === 'exness-rebates';
  const payoutText: Record<NonEnViLocale, string> = isExness
    ? {
        th: 'จ่ายอัตโนมัติรายวันเข้าบัญชีเทรดโดยตรง (ขั้นต่ำ $0, ค่าธรรมเนียม $0)',
        id: 'otomatis harian langsung ke akun trading (min $0, biaya $0)',
        es: 'diario automático directo a tu cuenta ($0 mínimo, $0 comisión)',
        ar: 'يومي تلقائي مباشرة إلى حساب التداول (الحد الأدنى $0، الرسوم $0)',
        pt: 'diário automático direto na conta ($0 mínimo, $0 taxa)',
        ja: '取引口座へ毎日自動還元（最低$0・手数料$0）',
        zh: '每日自动返佣直达交易账户（最低 $0，手续费 $0）',
        ko: '거래 계좌로 매일 자동 환급 (최소 $0, 수수료 $0)',
      }
    : {
        th: 'จ่ายรายสัปดาห์หรือรายเดือนผ่าน USDT หรือโอนภายในโบรกเกอร์ (ขั้นต่ำ $10, ค่าธรรมเนียม $0)',
        id: 'mingguan/bulanan via USDT (TRC20/ERC20) atau transfer internal (min $10, biaya $0)',
        es: 'semanal o mensual por USDT (TRC20/ERC20) o transferencia interna ($10 mínimo, $0 comisión)',
        ar: 'أسبوعي أو شهري عبر USDT (TRC20/ERC20) أو التحويل الداخلي (الحد الأدنى $10، الرسوم $0)',
        pt: 'semanal ou mensal via USDT (TRC20/ERC20) ou transferência interna ($10 mínimo, $0 taxa)',
        ja: '週次/月次でUSDT（TRC20/ERC20）または内部送金（最低$10・手数料$0）',
        zh: '每周/每月通过 USDT（TRC20/ERC20）或内部转账结算（最低 $10，手续费 $0）',
        ko: '주간/월간 USDT(TRC20/ERC20) 또는 내부 이체 지급 (최소 $10, 수수료 $0)',
      };

  const directAnswerMap: Record<NonEnViLocale, string> = {
    th: `รีเบตสุทธิ ${b.name} จ่าย ${rate} โดยไม่มีการบวกสเปรดเพิ่ม เชื่อมต่อผ่านรหัส IB ${b.ibCode} พร้อมรอบจ่าย${payoutText.th} รองรับทั้งเปิดบัญชีใหม่และย้ายบัญชีเดิมภายใต้กฎหมายสากล`,
    id: `Rebate bersih ${b.name} membayar ${rate} tanpa markup spread. Daftar menggunakan Kode IB ${b.ibCode} dengan pembayaran ${payoutText.id}, mendukung akun baru maupun transfer IB akun lama.`,
    es: `Los rebates netos de ${b.name} pagan ${rate} con cero sobrecargo en el spread. Vincula tu cuenta con el Código IB ${b.ibCode} y recibe pago ${payoutText.es}, válido para cuentas nuevas y existentes.`,
    ar: `يمنح صافي كاش باك ${b.name} نسبة ${rate} دون أي زيادة على السبريد. اربط حسابك برمز الشريك ${b.ibCode} مع دفع ${payoutText.ar} للحسابات الجديدة والقائمة المؤهلة.`,
    pt: `Os rebates líquidos da ${b.name} pagam ${rate} com zero markup de spread. Vincule sua conta com o Código IB ${b.ibCode} e pagamento ${payoutText.pt}, disponível para contas novas e existentes.`,
    ja: `${b.name}の顧客純還元リベートは ${rate}（スプレッド上乗せゼロ）です。IBコード ${b.ibCode} で新規開設または既存口座の紐付けが可能で、支払いは${payoutText.ja}です。`,
    zh: `${b.name} 净客户返佣为 ${rate}，全程零点差加点。通过 IB 代码 ${b.ibCode} 开户或老账户换挂均可参与，结算方式为${payoutText.zh}。`,
    ko: `${b.name} 순 고객 리베이트는 ${rate}(스프레드 마크업 0%)입니다. IB 코드 ${b.ibCode}로 신규 개설 또는 기존 계좌 이전이 가능하며 지급은 ${payoutText.ko} 기준입니다.`,
  };

  const newStepsMap: Record<NonEnViLocale, string[]> = {
    th: [
      `เปิดหน้าต่างไม่ระบุตัวตนและสมัครผ่านลิงก์พาร์ทเนอร์ ${b.name} หรือสแกน QR โค้ด (รหัส IB: ${b.ibCode})`,
      `ยืนยันตัวตน (KYC) ภายใต้นิติบุคคลสากลที่เข้าเกณฑ์และเปิดบัญชีเทรดจริง (${b.accountTypes.join(', ')})`,
      `กรอกเลขบัญชีเทรดจริงในแบบฟอร์มลงทะเบียนด้านล่างเพื่อเปิดใช้งานการรับรีเบต`,
    ],
    id: [
      `Buka jendela privat lalu daftar melalui tautan mitra ${b.name} atau pindai kode QR (Kode IB: ${b.ibCode}).`,
      `Selesaikan verifikasi KYC di bawah entitas internasional yang memenuhi syarat dan buka akun live (${b.accountTypes.join(', ')}).`,
      `Kirim nomor akun trading live Anda pada Formulir Pendaftaran tepat di bawah untuk mengaktifkan pelacakan.`,
    ],
    es: [
      `Abre una ventana privada y regístrate mediante nuestro enlace de socio de ${b.name} o escanea el código QR (Código IB: ${b.ibCode}).`,
      `Completa la verificación KYC bajo una entidad internacional elegible y abre tu cuenta real (${b.accountTypes.join(', ')}).`,
      `Envía tu número de cuenta real en el Formulario de Registro debajo para activar el seguimiento de rebates.`,
    ],
    ar: [
      `افتح نافذة تصفح خاص وسجّل عبر رابط الشريك لـ ${b.name} أو امسح رمز QR (رمز الشريك: ${b.ibCode}).`,
      `أكمل التحقق من الهوية (KYC) تحت جهة دولية مؤهلة وافتح حساب تداول حقيقي (${b.accountTypes.join('، ')}).`,
      `أرسل رقم حساب التداول الحقيقي في نموذج التسجيل أدناه لتفعيل تتبع الكاش باك.`,
    ],
    pt: [
      `Abra uma janela anônima e cadastre-se pelo link parceiro da ${b.name} ou escaneie o QR Code (Código IB: ${b.ibCode}).`,
      `Conclua a verificação KYC em uma entidade internacional elegível e abra sua conta real (${b.accountTypes.join(', ')}).`,
      `Envie o número da sua conta real no Formulário de Registro abaixo para ativar o rastreamento.`,
    ],
    ja: [
      `シークレットウィンドウを開き、${b.name}パートナーリンクまたはQRコードから登録します（IBコード: ${b.ibCode}）。`,
      `対象となる国際法人で本人確認（KYC）を完了し、ライブ口座（${b.accountTypes.join('・')}）を開設します。`,
      `すぐ下の口座登録フォームからMT4/MT5口座番号を送信し、キャッシュバック計測を有効化します。`,
    ],
    zh: [
      `打开浏览器无痕窗口，点击 ${b.name} 合作链接或扫描二维码完成注册（IB 代码：${b.ibCode}）。`,
      `在符合条件的国际监管主体下完成实名认证（KYC），并开设真实交易账户（${b.accountTypes.join('、')}）。`,
      `在下方账号登记表单提交您的真实交易账号，即可激活返佣统计与结算。`,
    ],
    ko: [
      `시크릿 창에서 ${b.name} 파트너 링크를 클릭하거나 QR 코드를 스캔해 가입합니다 (IB 코드: ${b.ibCode}).`,
      `적격 국제 규제 법인에서 본인 인증(KYC)을 완료하고 실거래 계좌(${b.accountTypes.join(', ')})를 개설합니다.`,
      `바로 아래 계좌 등록 양식에 거래 계좌 번호를 제출해 리베이트 추적을 활성화하세요.`,
    ],
  };

  const existingStepsMap: Record<NonEnViLocale, string[]> = {
    th: [
      `ติดต่อฝ่ายสนับสนุน ${b.name} (${b.existingAccountFlow.supportEmail}) จากอีเมลที่ลงทะเบียนไว้`,
      `คัดลอกเทมเพลตอีเมลภาษาอังกฤษด้านล่างพร้อมระบุเลขบัญชีและรหัส IB ${b.ibCode}`,
      `หลังโบรกเกอร์ยืนยันแล้ว (หรือเปิดบัญชีเทรดย่อยใหม่ตามเงื่อนไข) ให้ส่งเลขบัญชีในแบบฟอร์มลงทะเบียนด้านล่าง`,
    ],
    id: [
      `Hubungi dukungan ${b.name} (${b.existingAccountFlow.supportEmail}) dari email terdaftar Anda.`,
      `Salin template email bahasa Inggris di bawah dengan mencantumkan nomor akun dan Kode IB ${b.ibCode}.`,
      `Setelah dikonfirmasi broker (atau buka sub-akun tambahan jika diperlukan), daftarkan nomor akun Anda di formulir bawah.`,
    ],
    es: [
      `Contacta al soporte de ${b.name} (${b.existingAccountFlow.supportEmail}) desde tu correo registrado.`,
      `Copia la plantilla en inglés de abajo indicando tu número de cuenta y el Código IB ${b.ibCode}.`,
      `Tras la confirmación del bróker (o apertura de subcuenta adicional), registra tu ID en el formulario de abajo.`,
    ],
    ar: [
      `تواصل مع دعم ${b.name} (${b.existingAccountFlow.supportEmail}) من بريدك الإلكتروني المسجل.`,
      `انسخ نموذج البريد الإنجليزي أدناه مع إدخال رقم حسابك ورمز الشريك ${b.ibCode}.`,
      `بعد تأكيد الوسيط (أو فتح حساب فرعي إضافي عند الطلب)، سجّل رقم حسابك في النموذج أدناه.`,
    ],
    pt: [
      `Envie e-mail ao suporte da ${b.name} (${b.existingAccountFlow.supportEmail}) pelo endereço cadastrado.`,
      `Copie o modelo em inglês abaixo informando o número da conta e o Código IB ${b.ibCode}.`,
      `Após a confirmação da corretora (ou abertura de subconta adicional), registre o ID no formulário abaixo.`,
    ],
    ja: [
      `登録済みメールアドレスから ${b.name} サポート（${b.existingAccountFlow.supportEmail}）へ連絡します。`,
      `下の英語テンプレートをコピーし、口座番号とIBコード ${b.ibCode} を記入して送信します。`,
      `承認完了後（必要に応じて追加口座を開設後）、下の登録フォームから口座番号を送信してください。`,
    ],
    zh: [
      `使用注册邮箱联系 ${b.name} 官方客服（${b.existingAccountFlow.supportEmail}）。`,
      `一键复制下方标准英文邮件模板，填入您的交易账号与 IB 代码 ${b.ibCode} 并发送。`,
      `待经纪商审核确认（或按要求新开子账户）后，在下方表单提交账号完成激活。`,
    ],
    ko: [
      `등록된 이메일로 ${b.name} 고객지원(${b.existingAccountFlow.supportEmail})에 문의합니다.`,
      `아래 영문 이메일 템플릿을 복사해 계좌 번호와 IB 코드 ${b.ibCode}를 기입해 발송합니다.`,
      `브로커 승인(또는 추가 계좌 개설) 완료 후 아래 등록 폼에 계좌 번호를 제출하세요.`,
    ],
  };

  const faqsMap: Record<NonEnViLocale, { question: string; answer: string }[]> = {
    th: [
      { question: `อัตรารีเบตสุทธิของ ${b.name} อยู่ที่เท่าไร?`, answer: `${b.name} จ่ายรีเบตสุทธิ ${rate} โดยไม่มีการบวกสเปรดหรือค่าคอมมิชชั่นเพิ่ม` },
      { question: `บัญชี ${b.name} เดิมสามารถย้ายมาอยู่ใต้รหัส IB ${b.ibCode} ได้หรือไม่?`, answer: `ได้ เพียงส่งอีเมลไปยัง ${b.existingAccountFlow.supportEmail} ด้วยเทมเพลตด้านบน (หรือเปิดบัญชีเสริมในพอร์ทัล) แล้วลงทะเบียนเลขบัญชีในแบบฟอร์มด้านล่าง` },
      { question: `รอบการจ่ายรีเบตและยอดถอนขั้นต่ำของ ${b.name} คือเท่าไร?`, answer: `รีเบต ${b.name} จ่ายแบบ${payoutText.th}` },
      { question: `นิติบุคคลใดของ ${b.name} ที่รองรับรีเบต?`, answer: `นิติบุคคลสากล (${b.eligibleEntities.join(', ')}) เข้าเกณฑ์ ส่วนบัญชีรายย่อย EU CySEC, UK FCA และสหรัฐอเมริกาถูกยกเว้น` },
    ],
    id: [
      { question: `Berapa tarif rebate bersih untuk akun ${b.name}?`, answer: `${b.name} memberikan rebate bersih klien ${rate} tanpa markup spread maupun komisi tambahan.` },
      { question: `Bisakah akun ${b.name} lama dipindahkan ke Kode IB ${b.ibCode}?`, answer: `Bisa. Kirim email ke ${b.existingAccountFlow.supportEmail} menggunakan template di atas (atau buka akun tambahan di portal) lalu kirim ID akun di formulir bawah.` },
      { question: `Kapan rebate ${b.name} dibayarkan dan berapa minimum penarikannya?`, answer: `Pembayaran rebate ${b.name} diproses ${payoutText.id}.` },
      { question: `Entitas regulasi ${b.name} mana yang memenuhi syarat?`, answer: `Entitas internasional (${b.eligibleEntities.join(', ')}) memenuhi syarat, sedangkan akun ritel EU CySEC, UK FCA, dan AS dikecualikan.` },
    ],
    es: [
      { question: `¿Cuáles son las tarifas netas de rebate en ${b.name}?`, answer: `${b.name} ofrece rebates netos de ${rate} con cero sobrecargo en spreads o comisiones.` },
      { question: `¿Puedo vincular mi cuenta existente de ${b.name} al Código IB ${b.ibCode}?`, answer: `Sí. Envía un correo a ${b.existingAccountFlow.supportEmail} con la plantilla en inglés superior (o abre una cuenta adicional en el portal) y registra tu ID en el formulario inferior.` },
      { question: `¿Cuándo se pagan los rebates de ${b.name} y cuál es el retiro mínimo?`, answer: `Los rebates de ${b.name} se abonan en modo ${payoutText.es}.` },
      { question: `¿Qué entidades reguladas de ${b.name} califican para cashback?`, answer: `Las entidades internacionales (${b.eligibleEntities.join(', ')}) califican; las cuentas minoristas de EU CySEC, UK FCA y EE. UU. están excluidas.` },
    ],
    ar: [
      { question: `ما هي نسب صافي الكاش باك لحسابات ${b.name}؟`, answer: `يمنح ${b.name} صافي كاش باك ${rate} دون أي زيادة على السبريد أو العمولات.` },
      { question: `هل يمكنني ربط حساب ${b.name} القائم برمز الشريك ${b.ibCode}؟`, answer: `نعم، راسل ${b.existingAccountFlow.supportEmail} باستخدام النموذج الإنجليزي أعلاه (أو افتح حسابًا إضافيًا في البوابة) ثم سجّل رقم الحساب في النموذج أدناه.` },
      { question: `متى تُدفع مستحقات كاش باك ${b.name} وما الحد الأدنى للسحب؟`, answer: `يتم صرف كاش باك ${b.name} بشكل ${payoutText.ar}.` },
      { question: `ما الجهات الرقابية المؤهلة لدى ${b.name}؟`, answer: `الجهات الدولية (${b.eligibleEntities.join('، ')}) مؤهلة، بينما حسابات التجزئة الخاضعة لـ EU CySEC أو UK FCA أو الولايات المتحدة مستبعدة.` },
    ],
    pt: [
      { question: `Quais são as taxas líquidas de rebate na ${b.name}?`, answer: `A ${b.name} paga rebates líquidos de ${rate} sem nenhum aumento de spread ou comissão.` },
      { question: `Posso vincular minha conta existente da ${b.name} ao Código IB ${b.ibCode}?`, answer: `Sim. Envie e-mail para ${b.existingAccountFlow.supportEmail} com o modelo em inglês acima (ou abra uma conta adicional no portal) e registre o ID no formulário abaixo.` },
      { question: `Quando os rebates da ${b.name} são pagos e qual o saque mínimo?`, answer: `Os rebates da ${b.name} têm pagamento ${payoutText.pt}.` },
      { question: `Quais entidades da ${b.name} são elegíveis ao cashback?`, answer: `Entidades internacionais (${b.eligibleEntities.join(', ')}) são elegíveis, enquanto contas de varejo EU CySEC, UK FCA e EUA são excluídas.` },
    ],
    ja: [
      { question: `${b.name}の顧客純還元リベート率はいくらですか？`, answer: `${b.name}の純還元レートは ${rate} であり、スプレッドや手数料の上乗せは一切ありません。` },
      { question: `既存の${b.name}口座をIBコード ${b.ibCode} に紐付けできますか？`, answer: `はい。上の英語テンプレートを用いて ${b.existingAccountFlow.supportEmail} へ申請（または追加口座を開設）した上で、下のフォームに口座番号を登録してください。` },
      { question: `${b.name}のリベート支払サイクルと最低出金額は？`, answer: `${b.name}の支払いは${payoutText.ja}です。` },
      { question: `${b.name}のどの規制法人がキャッシュバック対象ですか？`, answer: `国際法人（${b.eligibleEntities.join('・')}）が対象であり、EU CySEC・英国FCA・米国リテール口座は対象外です。` },
    ],
    zh: [
      { question: `${b.name} 的净客户返佣费率是多少？`, answer: `${b.name} 净返佣为 ${rate}，点差与手续费与官网直开 100% 一致，零加点。` },
      { question: `已有的 ${b.name} 老账户可以换挂至 IB 代码 ${b.ibCode} 吗？`, answer: `可以。复制上方英文模板发送至 ${b.existingAccountFlow.supportEmail}（或在后台新开同名子账户），获批后在下方表单提交账号即可激活。` },
      { question: `${b.name} 的返佣结算周期与最低提现额是多少？`, answer: `${b.name} 采用${payoutText.zh}。` },
      { question: `${b.name} 哪些监管主体符合返佣资格？`, answer: `国际主体（${b.eligibleEntities.join('、')}）符合资格；欧盟 CySEC、英国 FCA 与美国零售账户不参与返佣。` },
    ],
    ko: [
      { question: `${b.name}의 고객 실수령 순 리베이트 요율은 얼마인가요?`, answer: `${b.name} 순 리베이트는 ${rate}이며 스프레드나 수수료 마크업은 0%입니다.` },
      { question: `기존 ${b.name} 계좌도 IB 코드 ${b.ibCode}로 이전할 수 있나요?`, answer: `네. 위 영문 템플릿을 복사해 ${b.existingAccountFlow.supportEmail}로 신청(또는 추가 계좌 개설)한 뒤 아래 등록 양식에 계좌 번호를 제출하세요.` },
      { question: `${b.name} 리베이트 지급 주기와 최소 출금액은 얼마인가요?`, answer: `${b.name} 리베이트는 ${payoutText.ko} 방식으로 지급됩니다.` },
      { question: `${b.name}의 어떤 규제 법인이 캐시백 대상인가요?`, answer: `국제 법인(${b.eligibleEntities.join(', ')})이 대상이며 EU CySEC, 영국 FCA, 미국 리테일 계좌는 제외됩니다.` },
    ],
  };

  return {
    directAnswer: directAnswerMap[locale],
    newAccountSteps: newStepsMap[locale],
    existingAccountSteps: existingStepsMap[locale],
    faqs: faqsMap[locale],
    payoutFrequency: payoutText[locale],
  };
}
