import type { Locale } from './config';

export interface HomeFaqItem {
  question: string;
  answer: string;
}

export interface HomeFaqContent {
  heading: string;
  sub: string;
  commitments: { value: string; label: string; detail: string }[];
  faqs: HomeFaqItem[];
}

const EN_HOME_FAQ: HomeFaqContent = {
  heading: 'Frequently Asked Questions Before Linking Your Account',
  sub: 'Direct answers on spread integrity, existing-account IB transfers, regulatory eligibility, and how net client rebates are calculated.',
  commitments: [
    { value: '0%', label: 'Spread or Commission Markup', detail: 'Identical server execution, raw pricing, and leverage as opening directly.' },
    { value: '1-Click', label: 'Existing-Account IB Transfer', detail: 'Pre-written English email templates for Exness, XM, Tickmill, HFM, and Vantage.' },
    { value: '100% Net', label: 'Published Client Rebate Rates', detail: 'Clear USD/lot or % of spread figures with transparent entity exclusions.' },
  ],
  faqs: [
    {
      question: 'Does linking my broker account to RebateLab widen spreads or increase Raw commissions?',
      answer: 'No. Your spreads, Raw commissions, swap rates, leverage, and order execution speed remain 100% identical to opening a direct account. RebateLab returns a major share of introducing broker (IB) commissions as net client cashback with zero spread markup.',
    },
    {
      question: 'If I change my IB partner on an existing account, are my open trades or history affected?',
      answer: 'Your existing positions and trading history are never altered or closed. Depending on the broker (such as Exness or XM), once your partner assignment is confirmed, you simply open a fresh sub-account inside the same client portal and transfer funds internally so new trades earn rebates.',
    },
    {
      question: 'How are net client rebates calculated — USD per lot or percentage of spread?',
      answer: 'It depends on the broker and account tier. Spread-based accounts (such as Exness Standard at 18% of spread or Tickmill Classic at 40.5% of spread) pay a fixed share of spread, while fixed-tier accounts (such as Exness Raw/Zero, Tickmill Raw at $2.25/lot, HFM Premium up to $4.50/lot, or Vantage Standard STP up to $7.20/lot) pay per standard round-turn lot.',
    },
    {
      question: 'Do I earn forex cashback on both winning and losing trades?',
      answer: 'Yes. Net client rebates are calculated on eligible closed trading volume regardless of whether a trade closes in profit or loss, provided the trade meets broker compliance rules (such as non-churning and applicable minimum holding times).',
    },
    {
      question: 'Which broker regulatory entities and regions are eligible for rebates?',
      answer: 'International offshore entities (such as Seychelles FSA, South Africa FSCA, Belize FSC, CIMA, or Vanuatu VFSC) typically qualify for IB cashback. Retail accounts under EU CySEC, UK FCA, Australia ASIC (where restricted), or the USA are excluded due to regional regulations.',
    },
    {
      question: 'When are rebates paid out, and can High-Volume or EA traders request custom tiers?',
      answer: 'Exness credits Daily via Auto-Rebate ($0 minimum, $0 fee). XM, Tickmill, HFM, and Vantage pay Weekly or Monthly ($10 minimum, $0 fee via USDT or Broker Internal Transfer). Traders executing 100+ lots/month or running automated EAs can request custom VIP tiers via our registration form.',
    },
  ],
};

const EXTRA_HOME_FAQ: Record<Exclude<Locale, 'en'>, HomeFaqContent> = {
  vi: {
    heading: 'Câu Hỏi Thường Gặp Trước Khi Liên Kết Tài Khoản',
    sub: 'Giải đáp trực diện về cam kết không giãn spread, quy trình chuyển IB cho tài khoản đang chạy, pháp nhân hợp lệ và cách tính hoàn phí ròng.',
    commitments: [
      { value: '0%', label: 'Tăng Spread hay Commission', detail: 'Spread, phí Raw, đòn bẩy và tốc độ khớp lệnh giữ nguyên 100% như mở trực tiếp.' },
      { value: '1-Click', label: 'Đổi Mã IB Tài Khoản Cũ', detail: 'Mẫu email tiếng Anh chuẩn cho Exness, XM, Tickmill, HFM và Vantage.' },
      { value: 'Net Rate', label: 'Hoàn Phí Ròng Minh Bạch', detail: 'Niêm yết rõ theo USD/lot hoặc % spread thực nhận, công khai vùng ngoại lệ.' },
    ],
    faqs: [
      {
        question: 'Gắn tài khoản về RebateLab có bị giãn spread hay tăng phí commission không?',
        answer: 'Không. Spread, phí tài khoản Raw, swap, đòn bẩy và máy chủ khớp lệnh của bạn giữ nguyên 100% như tài khoản mở trực tiếp. RebateLab hoàn trả phần lớn hoa hồng IB dưới dạng hoàn phí ròng với cam kết 0% tăng spread.',
      },
      {
        question: 'Đổi mã IB cho tài khoản đang giao dịch có làm đóng lệnh hoặc mất lịch sử không?',
        answer: 'Không. Các lệnh đang mở và lịch sử giao dịch cũ không hề bị ảnh hưởng. Với một số sàn (như Exness hoặc XM), sau khi sàn duyệt gắn đối tác mới, bạn chỉ cần mở thêm một tài khoản con mới ngay trong cùng Khu vực Cá nhân và chuyển tiền nội bộ để bắt đầu nhận hoàn phí.',
      },
      {
        question: 'Hoàn phí ròng được tính theo USD/lot hay % của spread?',
        answer: 'Tùy theo sàn và loại tài khoản. Tài khoản chỉ tính spread (như Exness Standard 18% spread hoặc Tickmill Classic 40.5% spread) hoàn theo tỷ lệ % spread; các tài khoản cố định (như Exness Raw/Zero, Tickmill Raw $2.25/lot, HFM Premium tới $4.50/lot, Vantage Standard STP tới $7.20/lot) hoàn theo USD mỗi lot tiêu chuẩn.',
      },
      {
        question: 'Lệnh thắng và lệnh thua có đều được tính hoàn phí không?',
        answer: 'Có. Tiền hoàn phí được tính dựa trên khối lượng lot đóng hợp lệ bất kể lệnh đó chốt lời hay cắt lỗ, miễn là tuân thủ quy định không gian lận (churning) và thời gian giữ lệnh tối thiểu của sàn (nếu có).',
      },
      {
        question: 'Pháp nhân và quốc gia nào đủ điều kiện nhận hoàn phí?',
        answer: 'Các pháp nhân quốc tế như FSA (Seychelles), FSCA (Nam Phi), FSC (Belize/BVI), CIMA hoặc VFSC thường đủ điều kiện nhận hoàn phí IB. Tài khoản bán lẻ thuộc EU CySEC, UK FCA, Australia ASIC hoặc Mỹ (USA) bị loại trừ theo quy định pháp lý khu vực.',
      },
      {
        question: 'Lịch chi trả hoàn phí ra sao và trader giao dịch khối lượng lớn / chạy EA có mức VIP không?',
        answer: 'Exness tự động hoàn phí hàng ngày trực tiếp vào tài khoản giao dịch (tối thiểu $0, phí $0). XM, Tickmill, HFM và Vantage chi trả hàng tuần hoặc hàng tháng qua USDT (TRC20/ERC20) hoặc chuyển khoản nội bộ sàn (tối thiểu $10, phí $0). Trader giao dịch 100+ lot/tháng có thể chọn mục VIP trong form đăng ký.',
      },
    ],
  },
  th: {
    heading: 'คำถามที่พบบ่อยก่อนเชื่อมต่อบัญชีเทรด',
    sub: 'คำตอบชัดเจนเรื่องการไม่บวกสเปรด การย้าย IB สำหรับบัญชีเดิม นิติบุคคลที่รองรับ และวิธีคำนวณรีเบตสุทธิ',
    commitments: [
      { value: '0%', label: 'ไม่บวกสเปรดหรือคอมมิชชั่นเพิ่ม', detail: 'สเปรด ค่าคอมมิชชั่น Raw และการส่งคำสั่งเหมือนเปิดบัญชีตรง 100%' },
      { value: '1-Click', label: 'ย้ายรหัส IB สำหรับบัญชีเดิม', detail: 'เทมเพลตอีเมลภาษาอังกฤษพร้อมคัดลอกสำหรับ Exness, XM, Tickmill, HFM และ Vantage' },
      { value: 'Net Rate', label: 'แสดงอัตรารีเบตสุทธิชัดเจน', detail: 'ระบุเป็น USD/lot หรือ % ของสเปรดอย่างโปร่งใสพร้อมเงื่อนไขยกเว้น' },
    ],
    faqs: [
      { question: 'การเชื่อมต่อบัญชีกับ RebateLab ทำให้สเปรดกว้างขึ้นหรือค่าคอมมิชชั่น Raw เพิ่มขึ้นหรือไม่?', answer: 'ไม่ สเปรด ค่าคอมมิชชั่น Raw สวอป เลเวอเรจ และความเร็วในการส่งคำสั่งของคุณยังคงเหมือนเปิดบัญชีตรง 100% RebateLab คืนส่วนแบ่งหลักของค่าคอมมิชชั่น IB เป็นรีเบตสุทธิโดยไม่มีการบวกสเปรดเพิ่ม' },
      { question: 'หากเปลี่ยนรหัส IB ในบัญชีเดิม ออเดอร์ที่เปิดอยู่หรือประวัติการเทรดจะได้รับผลกระทบหรือไม่?', answer: 'ไม่ ออเดอร์ที่เปิดอยู่และประวัติการเทรดจะไม่ถูกปิดหรือเปลี่ยนแปลง สำหรับบางโบรกเกอร์ (เช่น Exness หรือ XM) เมื่ออนุมัติแล้วเพียงเปิดบัญชีเทรดย่อยใหม่ในพอร์ทัลเดิมและโอนเงินภายในเพื่อเริ่มรับรีเบต' },
      { question: 'รีเบตสุทธิคำนวณเป็น USD ต่อล็อต หรือเป็นเปอร์เซ็นต์ของสเปรด?', answer: 'ขึ้นอยู่กับโบรกเกอร์และประเภทบัญชี บัญชีสเปรด (เช่น Exness Standard 18% หรือ Tickmill Classic 40.5%) จ่ายเป็น % ของสเปรด ส่วนบัญชีคงที่ (เช่น Tickmill Raw $2.25/lot, HFM Premium สูงสุด $4.50/lot, Vantage STP สูงสุด $7.20/lot) จ่ายเป็น USD ต่อล็อตมาตรฐาน' },
      { question: 'ออเดอร์ที่กำไรและขาดทุนได้รับรีเบตทั้งคู่หรือไม่?', answer: 'ใช่ รีเบตคำนวณจากปริมาณการเทรดที่ปิดอย่างถูกต้องไม่ว่าออเดอร์นั้นจะกำไรหรือขาดทุน ตราบใดที่ปฏิบัติตามเงื่อนไขของโบรกเกอร์' },
      { question: 'นิติบุคคลและภูมิภาคใดบ้างที่เข้าเกณฑ์รับรีเบต?', answer: 'นิติบุคคลสากล เช่น Seychelles FSA, South Africa FSCA, Belize FSC, CIMA และ Vanuatu VFSC เข้าเกณฑ์ ส่วนบัญชีรายย่อยภายใต้ EU CySEC, UK FCA, Australia ASIC และสหรัฐอเมริกาถูกยกเว้นตามกฎระเบียบ' },
      { question: 'รอบการจ่ายรีเบตเป็นอย่างไร และเทรดเดอร์วอลุ่มสูง / EA ขออัตรา VIP ได้หรือไม่?', answer: 'Exness จ่ายอัตโนมัติรายวันเข้าบัญชีเทรดโดยตรง (ขั้นต่ำ $0, ค่าธรรมเนียม $0) ส่วน XM, Tickmill, HFM และ Vantage จ่ายรายสัปดาห์หรือรายเดือนผ่าน USDT (TRC20/ERC20) หรือโอนภายในโบรกเกอร์ (ขั้นต่ำ $10, ค่าธรรมเนียม $0) เทรดเดอร์ 100+ ล็อต/เดือน สามารถเลือกคำขอ VIP ในแบบฟอร์มได้' },
    ],
  },
  id: {
    heading: 'Pertanyaan Umum Sebelum Menautkan Akun Trading',
    sub: 'Jawaban langsung mengenai 0% markup spread, cara transfer IB akun lama tanpa mengganggu order, regulasi, dan perhitungan rebate bersih.',
    commitments: [
      { value: '0%', label: 'Tanpa Markup Spread/Komisi', detail: 'Spread, komisi Raw, leverage, dan eksekusi 100% identik dengan akun langsung.' },
      { value: '1-Click', label: 'Transfer IB Akun Lama', detail: 'Template email bahasa Inggris siap salin untuk Exness, XM, Tickmill, HFM, dan Vantage.' },
      { value: 'Net Rate', label: 'Tarif Rebate Bersih Klien', detail: 'Transparan dalam USD/lot atau % spread beserta aturan pengecualian.' },
    ],
    faqs: [
      { question: 'Apakah menautkan akun ke RebateLab memperlebar spread atau menaikkan komisi Raw?', answer: 'Tidak. Spread, komisi Raw, swap, leverage, dan kecepatan eksekusi tetap 100% identik dengan akun langsung. RebateLab mengembalikan sebagian besar komisi IB sebagai cashback bersih tanpa markup spread.' },
      { question: 'Jika saya mengganti kode IB pada akun lama, apakah posisi terbuka atau riwayat terpengaruh?', answer: 'Tidak. Posisi terbuka dan riwayat trading tidak pernah ditutup atau diubah. Untuk beberapa broker (seperti Exness atau XM), setelah disetujui cukup buka sub-akun baru di portal yang sama lalu transfer dana internal.' },
      { question: 'Bagaimana rebate bersih dihitung — USD per lot atau persentase spread?', answer: 'Tergantung broker dan tipe akun. Akun berbasis spread (seperti Exness Standard 18% spread atau Tickmill Classic 40.5% spread) dibayar sebagai % spread, sedangkan akun tetap (Tickmill Raw $2.25/lot, HFM Premium hingga $4.50/lot, Vantage STP hingga $7.20/lot) dibayar per lot standar.' },
      { question: 'Apakah saya mendapat cashback pada trade yang profit maupun loss?', answer: 'Ya. Cashback dihitung dari volume lot tertutup yang memenuhi syarat, baik profit maupun loss, selama memenuhi aturan kepatuhan broker.' },
      { question: 'Entitas regulasi dan wilayah mana saja yang memenuhi syarat rebate?', answer: 'Entitas internasional seperti Seychelles FSA, South Africa FSCA, Belize FSC, CIMA, dan Vanuatu VFSC umumnya memenuhi syarat. Akun ritel di bawah EU CySEC, UK FCA, Australia ASIC, dan AS dikecualikan.' },
      { question: 'Kapan rebate dibayarkan, dan apakah trader High-Volume / EA bisa meminta tarif VIP?', answer: 'Exness membayar harian otomatis langsung ke akun trading (min $0, biaya $0). XM, Tickmill, HFM, dan Vantage dibayar mingguan/bulanan via USDT (TRC20/ERC20) atau transfer internal broker (min $10, biaya $0). Trader 100+ lot/bulan dapat mengajukan tingkat VIP lewat formulir pendaftaran.' },
    ],
  },
  es: {
    heading: 'Preguntas Frecuentes Antes de Vincular Tu Cuenta',
    sub: 'Respuestas directas sobre cero sobrecargo en spreads, transferencia de IB en cuentas existentes, entidades elegibles y cálculo neto.',
    commitments: [
      { value: '0%', label: 'Sobrecargo en Spread o Comisión', detail: 'Spreads, comisiones Raw y ejecución 100% idénticos a abrir cuenta directa.' },
      { value: '1-Click', label: 'Transferencia IB Cuenta Existente', detail: 'Plantillas de correo en inglés listas para Exness, XM, Tickmill, HFM y Vantage.' },
      { value: 'Net Rate', label: 'Rebate Neto al Cliente', detail: 'Cifras claras en USD/lote o % del spread con exclusiones transparentes.' },
    ],
    faqs: [
      { question: '¿Vincular mi cuenta a RebateLab amplía los spreads o aumenta las comisiones Raw?', answer: 'No. Tus spreads, comisiones Raw, swaps, apalancamiento y ejecución permanecen 100% idénticos a una cuenta directa. RebateLab devuelve una parte mayoritaria de la comisión IB como cashback neto sin sobrecargo.' },
      { question: 'Si cambio el IB de una cuenta existente, ¿se ven afectadas mis operaciones abiertas o mi historial?', answer: 'Nunca. Tus posiciones abiertas e historial permanecen intactos. En brókers como Exness o XM, una vez aprobada la asignación, basta con abrir una subcuenta nueva dentro del mismo portal y transferir fondos internamente.' },
      { question: '¿Cómo se calculan los rebates netos — en USD por lote o en porcentaje del spread?', answer: 'Depende del bróker y tipo de cuenta. Las cuentas de spread (Exness Standard 18% o Tickmill Classic 40.5%) pagan porcentaje del spread, mientras que las tarifas fijas (Tickmill Raw $2.25/lote, HFM Premium hasta $4.50/lote, Vantage STP hasta $7.20/lote) pagan en USD por lote estándar.' },
      { question: '¿Recibo cashback tanto en operaciones ganadoras como perdedoras?', answer: 'Sí. El rebate neto se calcula sobre el volumen cerrado elegible sin importar si la operación termina en ganancia o pérdida, siempre que cumpla las normas del bróker.' },
      { question: '¿Qué entidades reguladas y regiones son elegibles para recibir rebates?', answer: 'Las entidades internacionales como Seychelles FSA, Sudáfrica FSCA, Belice FSC, CIMA y Vanuatu VFSC son elegibles. Las cuentas minoristas bajo EU CySEC, UK FCA, Australia ASIC y EE. UU. quedan excluidas.' },
      { question: '¿Cuándo se pagan los rebates y existen niveles VIP para alto volumen o EAs?', answer: 'Exness abona diariamente por Auto-Rebate directo a tu cuenta ($0 mínimo, $0 comisión). XM, Tickmill, HFM y Vantage pagan semanal o mensualmente por USDT (TRC20/ERC20) o transferencia interna ($10 mínimo, $0 comisión). Traders de 100+ lotes/mes pueden solicitar nivel VIP en el formulario.' },
    ],
  },
  ar: {
    heading: 'الأسئلة الشائعة قبل ربط حساب التداول',
    sub: 'إجابات مباشرة حول عدم زيادة السبريد، نقل رمز الشريك للحسابات القائمة، الجهات الرقابية المؤهلة، وآلية حساب صافي الكاش باك.',
    commitments: [
      { value: '0%', label: 'زيادة على السبريد أو العمولة', detail: 'نفس السبريد وعمولات Raw وسرعة التنفيذ تمامًا كالحساب المباشر.' },
      { value: '1-Click', label: 'نقل IB للحسابات القائمة', detail: 'نماذج بريد إنجليزي جاهزة للنسخ لشركات Exness و XM و Tickmill و HFM و Vantage.' },
      { value: 'Net Rate', label: 'صافي الكاش باك للعميل', detail: 'أرقام واضحة بالدولار/لوت أو % من السبريد مع توضيح الاستثناءات.' },
    ],
    faqs: [
      { question: 'هل يؤدي ربط حسابي بـ RebateLab إلى توسيع السبريد أو زيادة عمولات Raw؟', answer: 'لا. يظل السبريد وعمولات Raw والرافعة المالية وسرعة التنفيذ مطابقة بنسبة 100% للحساب المباشر. تعيد RebateLab الحصة الأكبر من عمولة الشريك IB ككاش باك صافي دون أي زيادة.' },
      { question: 'إذا قمت بتغيير رمز IB لحساب قائم، هل تتأثر صفقاتي المفتوحة أو سجل التداول؟', answer: 'لا تتأثر صفقاتك المفتوحة أو سجلك أبدًا. لدى بعض الوسطاء مثل Exness أو XM، بعد الموافقة على التغيير يمكنك فتح حساب فرعي جديد داخل نفس البوابة وتحويل الأموال داخليًا لبدء احتساب الكاش باك.' },
      { question: 'كيف يُحتسب صافي الكاش باك — بالدولار لكل لوت أم كنسبة من السبريد؟', answer: 'يعتمد ذلك على الوسيط ونوع الحساب. حسابات السبريد (مثل Exness Standard بنسبة 18% أو Tickmill Classic بنسبة 40.5%) تدفع نسبة من السبريد، بينما الحسابات الثابتة (مثل Tickmill Raw بقيمة $2.25/لوت و HFM Premium حتى $4.50/لوت و Vantage STP حتى $7.20/لوت) تدفع بالدولار لكل لوت قياسي.' },
      { question: 'هل أحصل على كاش باك على الصفقات الرابحة والخاسرة معًا؟', answer: 'نعم. يُحتسب الكاش باك على حجم التداول المغلق المؤهل بغض النظر عن نتيجة الصفقة (ربح أو خسارة) طالما استوفت شروط الامتثال لدى الوسيط.' },
      { question: 'ما الجهات الرقابية والمناطق المؤهلة للحصول على الكاش باك؟', answer: 'الجهات الدولية مثل FSA سيشيل و FSCA جنوب أفريقيا و FSC بليز و CIMA و VFSC مؤهلة عادةً. أما حسابات التجزئة الخاضعة لـ EU CySEC أو UK FCA أو Australia ASIC أو الولايات المتحدة فمستبعدة.' },
      { question: 'متى تُصرف المدفوعات وهل تتوفر مستويات VIP للأحجام الكبيرة أو أنظمة EA؟', answer: 'تُدفع أرباح Exness يوميًا تلقائيًا مباشرة إلى حساب التداول (الحد الأدنى $0، الرسوم $0). بينما تُدفع XM و Tickmill و HFM و Vantage أسبوعيًا أو شهريًا عبر USDT (TRC20/ERC20) أو التحويل الداخلي (الحد الأدنى $10، الرسوم $0). يمكن لمتداولي 100+ لوت شهريًا طلب مستوى VIP عبر نموذج التسجيل.' },
    ],
  },
  pt: {
    heading: 'Perguntas Frequentes Antes de Vincular Sua Conta',
    sub: 'Respostas diretas sobre zero markup de spread, transferência de IB em contas existentes, entidades elegíveis e cálculo do rebate líquido.',
    commitments: [
      { value: '0%', label: 'Markup de Spread ou Comissão', detail: 'Spreads, comissões Raw e execução 100% idênticos à conta direta.' },
      { value: '1-Click', label: 'Transferência IB Conta Existente', detail: 'Modelos de e-mail em inglês prontos para Exness, XM, Tickmill, HFM e Vantage.' },
      { value: 'Net Rate', label: 'Rebate Líquido ao Cliente', detail: 'Taxas claras em USD/lote ou % do spread com exclusões transparentes.' },
    ],
    faqs: [
      { question: 'Vincular minha conta à RebateLab aumenta os spreads ou as comissões Raw?', answer: 'Não. Seus spreads, comissões Raw, swaps, alavancagem e execução permanecem 100% idênticos a uma conta direta. A RebateLab devolve a maior parte da comissão IB como cashback líquido sem nenhum markup.' },
      { question: 'Se eu trocar o IB de uma conta existente, minhas ordens abertas ou histórico são afetados?', answer: 'Nunca. Posições abertas e histórico não sofrem alteração. Em corretoras como Exness ou XM, após a confirmação basta abrir uma subconta nova no mesmo portal e transferir saldo internamente.' },
      { question: 'Como os rebates líquidos são calculados — USD por lote ou percentual do spread?', answer: 'Depende da corretora e tipo de conta. Contas de spread (Exness Standard 18% ou Tickmill Classic 40.5%) pagam percentual do spread, enquanto contas fixas (Tickmill Raw $2.25/lote, HFM Premium até $4.50/lote, Vantage STP até $7.20/lote) pagam em USD por lote padrão.' },
      { question: 'Recebo cashback tanto em operações vencedoras quanto perdedoras?', answer: 'Sim. O rebate líquido é calculado sobre o volume fechado elegível independentemente de lucro ou prejuízo, desde que respeite as regras da corretora.' },
      { question: 'Quais entidades reguladas e regiões são elegíveis para rebates?', answer: 'Entidades internacionais como Seychelles FSA, África do Sul FSCA, Belize FSC, CIMA e Vanuatu VFSC são elegíveis. Contas de varejo sob EU CySEC, UK FCA, Austrália ASIC e EUA são excluídas.' },
      { question: 'Quando os rebates são pagos e traders High-Volume / EA podem pedir nível VIP?', answer: 'A Exness paga diariamente via Auto-Rebate direto na conta ($0 mínimo, $0 taxa). XM, Tickmill, HFM e Vantage pagam semanal ou mensalmente via USDT (TRC20/ERC20) ou transferência interna ($10 mínimo, $0 taxa). Traders com 100+ lotes/mês podem solicitar nível VIP no formulário.' },
    ],
  },
  ja: {
    heading: '口座紐付け前のよくある質問',
    sub: 'スプレッド上乗せゼロの保証、既存口座のIB変更手順、対象規制法人、顧客純還元レートの計算方法をわかりやすく解説します。',
    commitments: [
      { value: '0%', label: 'スプレッド・手数料上乗せゼロ', detail: '直接口座と100%同一のスプレッド・約定環境を維持します。' },
      { value: '1-Click', label: '既存口座のIB紐付け対応', detail: 'Exness・XM・Tickmill・HFM・Vantage向けの英語申請テンプレートを完備。' },
      { value: 'Net Rate', label: '明確な顧客純還元レート', detail: 'USD/ロットまたはスプレッド比率で透明に公開し、除外条件も明記。' },
    ],
    faqs: [
      { question: 'RebateLabに口座を紐付けるとスプレッドやRaw手数料は広がりますか？', answer: 'いいえ。スプレッド、Raw手数料、スワップ、レバレッジ、約定環境は直接口座と100%同一です。RebateLabはスプレッド上乗せゼロでIB報酬の大部分を顧客純還元として返還します。' },
      { question: '既存口座のIBを変更すると保有ポジションや取引履歴に影響はありますか？', answer: 'ありません。保有ポジションや履歴はそのまま維持されます。ExnessやXMなどでは承認後に同一ポータル内で追加口座を作成し、内部資金移動するだけでキャッシュバックが開始されます。' },
      { question: '純還元リベートはUSD/ロットとスプレッド比率のどちらで計算されますか？', answer: 'ブローカーと口座タイプにより異なります。スプレッド型口座（Exness Standard 18%、Tickmill Classic 40.5%）はスプレッド比率、固定型口座（Tickmill Raw $2.25/ロット、HFM Premium最大$4.50/ロット、Vantage STP最大$7.20/ロット）は標準1ロットあたりのUSD額で計算されます。' },
      { question: '勝ちトレードだけでなく負けトレードもキャッシュバック対象ですか？', answer: 'はい。ブローカーの規約（最小保有時間など）を満たす決済取引であれば、損益にかかわらずすべての対象ロットが還元対象となります。' },
      { question: 'どの規制法人・地域がキャッシュバック対象ですか？', answer: 'セーシェルFSA、南アフリカFSCA、ベリーズFSC、ケイマンCIMA、バヌアツVFSCなどの国際法人が対象です。EU CySEC、英国FCA、豪州ASIC、米国リテール口座は規制により対象外です。' },
      { question: '支払サイクルと大口・EAトレーダー向けVIP条件を教えてください。', answer: 'Exnessは取引口座へ毎日自動還元（最低$0・手数料$0）。XM・Tickmill・HFM・Vantageは週次または月次でUSDT（TRC20/ERC20）またはブローカー内部送金（最低$10・手数料$0）にて支払われます。月100ロット以上のトレーダーはフォームからVIPレートを申請できます。' },
    ],
  },
  zh: {
    heading: '绑定返佣账户前常见问题解答',
    sub: '直面解答零点差加点保障、老账户转 IB 是否影响持仓、合规划转监管主体以及净客户返佣计算规则。',
    commitments: [
      { value: '0%', label: '零点差与零佣金加点', detail: '点差、Raw 手续费、杠杆与服务器执行速度与官网直开 100% 一致。' },
      { value: '1-Click', label: '老账户一键转 IB 模板', detail: '内置 Exness、XM、Tickmill、HFM 与 Vantage 标准英文申请邮件模板。' },
      { value: 'Net Rate', label: '公开透明的净客户返佣', detail: '明确标示美元/手或点差比例，清晰列出监管资格与例外规则。' },
    ],
    faqs: [
      { question: '将交易账户绑定至 RebateLab 会拉大点差或增加 Raw 手续费吗？', answer: '不会。您的点差、Raw 佣金、隔夜利息、杠杆与服务器执行速度与官网直开账户 100% 一致。RebateLab 在零点差加点的前提下将 IB 佣金的大部分作为净返佣返还给客户。' },
      { question: '老账户申请更换 IB 会导致当前持仓被平仓或丢失历史记录吗？', answer: '绝不会。您的现有持仓和历史账单完全不受影响。部分经纪商（如 Exness 或 XM）在换挂审核通过后，只需在同一后台新开一个子账户并进行内部转账即可开始累计返佣。' },
      { question: '净客户返佣是按美元/手计算，还是按点差百分比计算？', answer: '取决于经纪商与账户类型。点差类账户（如 Exness Standard 返 18% 点差、Tickmill Classic 返 40.5% 点差）按点差比例返还；固定档位账户（如 Tickmill Raw $2.25/手、HFM Premium 最高 $4.50/手、Vantage STP 最高 $7.20/手）按标准手固定美元返还。' },
      { question: '盈利单和亏损单都能获得外汇返佣吗？', answer: '是的。只要平仓订单符合经纪商合规规则（如非刷单套利及满足最短持仓要求），无论该笔交易盈利还是亏损均计入返佣。' },
      { question: '哪些监管主体与地区的账户符合返佣资格？', answer: '塞舌尔 FSA、南非 FSCA、伯利兹 FSC、开曼 CIMA 与瓦努阿图 VFSC 等国际主体通常符合资格；欧盟 CySEC、英国 FCA、澳洲 ASIC 零售及美国账户因监管限制不参与返佣。' },
      { question: '返佣何时结算？高频大客户或 EA 交易者能否申请 VIP 档位？', answer: 'Exness 支持每日自动返佣直达交易账户（最低 $0，手续费 $0）。XM、Tickmill、HFM 与 Vantage 按周或按月通过 USDT（TRC20/ERC20）或经纪商内部转账结算（最低 $10，手续费 $0）。月交易 100 手以上可在表单中直接选择 VIP 申请。' },
    ],
  },
  ko: {
    heading: '계좌 연동 전 자주 묻는 질문',
    sub: '스프레드 마크업 0% 보장, 기존 계좌 IB 이전 시 보유 포지션 영향 여부, 적격 규제 법인 및 순 리베이트 계산 방식을 확인하세요.',
    commitments: [
      { value: '0%', label: '스프레드·수수료 마크업 없음', detail: '직접 개설 계좌와 100% 동일한 스프레드, Raw 수수료 및 체결 속도.' },
      { value: '1-Click', label: '기존 계좌 원클릭 IB 이전', detail: 'Exness, XM, Tickmill, HFM, Vantage용 영문 신청 이메일 템플릿 제공.' },
      { value: 'Net Rate', label: '투명한 고객 실수령 리베이트', detail: 'USD/랏 또는 스프레드 비율 기준의 순 환급액과 제외 규정을 명확히 공개.' },
    ],
    faqs: [
      { question: 'RebateLab에 계좌를 연동하면 스프레드나 Raw 수수료가 늘어나나요?', answer: '아니요. 스프레드, Raw 수수료, 스왑, 레버리지 및 체결 속도는 직접 개설 계좌와 100% 동일합니다. RebateLab은 스프레드 마크업 0%로 IB 커미션의 대부분을 고객 순 캐시백으로 환급합니다.' },
      { question: '기존 계좌의 IB를 변경하면 보유 포지션이나 거래 내역에 영향이 있나요?', answer: '전혀 없습니다. 기존 포지션과 내역은 그대로 유지됩니다. Exness나 XM 같은 브로커는 파트너 변경 승인 후 동일 포털 내에서 추가 계좌를 개설해 내부 이체하면 즉시 리베이트가 적립됩니다.' },
      { question: '순 리베이트는 USD/랏 기준인가요, 스프레드 비율 기준인가요?', answer: '브로커와 계좌 유형에 따라 다릅니다. 스프레드형 계좌(Exness Standard 18%, Tickmill Classic 40.5%)는 스프레드 비율로, 고정형 계좌(Tickmill Raw $2.25/랏, HFM Premium 최대 $4.50/랏, Vantage STP 최대 $7.20/랏)는 표준 1랏당 USD로 계산됩니다.' },
      { question: '수익 거래와 손실 거래 모두 캐시백을 받을 수 있나요?', answer: '네. 브로커의 규정(비정상 거래 금지 및 최소 보유 시간 등)을 충족하는 청산 거래라면 수익·손실 여부와 무관하게 리베이트가 적립됩니다.' },
      { question: '어느 규제 법인과 지역이 리베이트 대상인가요?', answer: '세이셸 FSA, 남아공 FSCA, 벨리즈 FSC, 케이맨 CIMA, 바누아투 VFSC 등 국제 법인이 대상입니다. EU CySEC, 영국 FCA, 호주 ASIC 및 미국 리테일 계좌는 지역 규제로 제외됩니다.' },
      { question: '지급 주기는 어떻게 되며 대량 거래·EA 트레이더용 VIP 등급이 있나요?', answer: 'Exness는 거래 계좌로 매일 자동 환급(최소 $0, 수수료 $0)됩니다. XM, Tickmill, HFM, Vantage는 주간 또는 월간으로 USDT(TRC20/ERC20) 또는 브로커 내부 이체(최소 $10, 수수료 $0)로 지급됩니다. 월 100랏 이상 트레이더는 등록 폼에서 VIP를 신청할 수 있습니다.' },
    ],
  },
};

export function getHomeFaq(locale: Locale): HomeFaqContent {
  if (locale === 'en') return EN_HOME_FAQ;
  return EXTRA_HOME_FAQ[locale] ?? EN_HOME_FAQ;
}
