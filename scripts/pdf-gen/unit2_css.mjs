import { SVG_CSS_BOX_MODEL, SVG_CSS_FLEXBOX } from './svgs.mjs';
import { qaItem } from './template.mjs';

const H_TITLE = 'الوحدة الثانية: ملخص شامل للغة <span class="ltr" dir="ltr">CSS3</span>';
const H_SUB = 'المحددات · الألوان والخطوط · الحدود · Box Model · الخلفيات و Flexbox';

export const UNIT2_CSS_PAGES = [
  // ==================== PAGE 1 ====================
  {
    pageNum: 1,
    unitHeaderTitle: H_TITLE,
    unitHeaderSub: H_SUB,
    lecTag: 'CSS · جزء 1',
    lecTitle: 'قواعد CSS، المحددات، الألوان و RGBA مقابل Opacity',
    partLabel: 'المحددات والألوان',
    bodyHtml: `
      <div class="svg-card span-full">
        ${SVG_CSS_BOX_MODEL}
        <div class="svg-cap">شكل (1): الطبقات الأربع لنموذج الصندوق (<span class="ltr" dir="ltr">CSS Box Model</span>) والفرق بين <span class="ltr" dir="ltr">content-box</span> و<span class="ltr" dir="ltr">border-box</span> وقاعدة التوسيط</div>
      </div>

      <div class="col-box">
        <div>
          <div class="sec-head"><span class="sec-num">1</span><span class="sec-title">بنية قاعدة <span class="ltr" dir="ltr">CSS</span> وأنواع المحددات (<span class="ltr" dir="ltr">Selectors</span>)</span></div>
          <ul class="notes-list">
            <li>بينما تصف <span class="ltr" dir="ltr">HTML</span> <strong>ما هو المحتوى</strong>، تتحكم <span class="k">CSS</span> في <strong>كيف يبدو</strong> (الألوان، الخطوط، الأبعاد، التخطيط).</li>
            <li>الصيغة القياسية: <span class="eq" dir="ltr">selector { property: value; }</span> — كل تعريف ينتهي بفاصلة منقوطة <span class="eq" dir="ltr">;</span>، والتعليق يُكتب بين <span class="eq" dir="ltr">/* ... */</span>.</li>
            <li><span class="k">أنواع المحددات الأساسية:</span>
              محدد العنصر <span class="eq" dir="ltr">p</span>، محدد الكلاس <span class="eq" dir="ltr">.card</span> (أو مخصص <span class="eq" dir="ltr">p.error</span>)، محدد المعرّف <span class="eq" dir="ltr">#main</span>، التجميع بفاصلة <span class="eq" dir="ltr">h1, h2</span>، والمحدد الشامل <span class="eq" dir="ltr">*</span> لكل العناصر.</li>
            <li><span class="r">ترتيب الأولوية (<span class="ltr" dir="ltr">Specificity</span>):</span> <span class="eq" dir="ltr">Inline &gt; #id &gt; .class &gt; element</span>. وعند تساوي القوة، القاعدة المكتوبة <span class="hl-amber">أخيراً</span> هي التي تفوز.</li>
          </ul>
        </div>

        <div class="code-box">
          <div class="code-box-head"><span>Core CSS Selectors &amp; Grouping</span><span class="lang-tag">CSS3</span></div>
          <pre>/* Element, Class, ID &amp; Grouping */
h1, h2 { font-family: Arial, sans-serif; }
.card  { background-color: #f8fafc; padding: 12px; }
#hero  { text-align: center; color: #0284c7; }
p.note { color: #be123c; font-weight: 700; }</pre>
        </div>
      </div>

      <div class="col-box">
        <div>
          <div class="sec-head teal"><span class="sec-num">2</span><span class="sec-title">الألوان والفرق الحاسم بين <span class="ltr" dir="ltr">RGBA</span> و <span class="ltr" dir="ltr">opacity</span></span></div>
          <ul class="notes-list teal-bul">
            <li><span class="eq" dir="ltr">color</span> يغيّر لون <span class="k">النص</span>، أما <span class="eq" dir="ltr">background-color</span> فيغيّر لون <span class="r">الخلفية</span>.</li>
            <li>يوجد 17 لوناً أساسياً بالاسم (<span class="eq" dir="ltr">navy, teal, olive, maroon, aqua...</span>) و147 اسماً قياسياً، بالإضافة إلى <span class="eq" dir="ltr">HEX (#F39642)</span> و<span class="eq" dir="ltr">RGB (12,120,255)</span>.</li>
            <li><span class="k">RGBA Alpha Channel:</span> القيمة الرابعة في <span class="eq" dir="ltr">rgba(12, 120, 55, 0.3)</span> تتراوح من <span class="eq" dir="ltr">0.0</span> (شفاف تماماً) إلى <span class="eq" dir="ltr">1.0</span> (معتم تماماً).</li>
          </ul>
        </div>

        <table class="pastel-tbl navy">
          <thead><tr><th>المقارنة</th><th><span class="ltr" dir="ltr">background-color: rgba(..., 0.5)</span></th><th><span class="ltr" dir="ltr">opacity: 0.5</span></th></tr></thead>
          <tbody>
            <tr><td class="c-amber">التأثير</td><td class="c-mint">يجعل <strong>الخلفية فقط</strong> شبه شفافة</td><td class="c-rose">يجعل <strong>العنصر كاملاً</strong> شفافاً</td></tr>
            <tr><td class="c-amber">النص الداخلي</td><td class="c-mint">يبقى واضحاً بنسبة 100% ✓</td><td class="c-rose">يبهت النص والصور معه ✗</td></tr>
          </tbody>
        </table>

        <div class="trap-box">
          <div class="trap-title">⚠ فخ امتحاني من الكتاب (CSS Part 2):</div>
          نسيان الفاصلة المنقوطة <span class="eq" dir="ltr">;</span> في نهاية سطر <span class="ltr" dir="ltr">CSS</span> أو ترك مسافة بين الرقم والوحدة مثل <span class="eq" dir="ltr">3 px</span> (الصحيح <span class="eq" dir="ltr">3px</span>) يمنع تطبيق الخاصية تماماً!
        </div>
      </div>
    `
  },

  // ==================== PAGE 2 ====================
  {
    pageNum: 2,
    unitHeaderTitle: H_TITLE,
    unitHeaderSub: H_SUB,
    lecTag: 'CSS · جزء 2',
    lecTitle: 'خصائص الخطوط والنصوص (Typography) والحدود (Borders)',
    partLabel: 'النصوص والحدود',
    bodyHtml: `
      <div class="col-box">
        <div>
          <div class="sec-head"><span class="sec-num">3</span><span class="sec-title">خصائص الخطوط (<span class="ltr" dir="ltr">Font Properties</span>)</span></div>
          <ul class="notes-list">
            <li><span class="k">font-family:</span> نكتب قائمة خطوط بديلة (<span class="ltr" dir="ltr">Fallback Stack</span>) لأن الخط يجب أن يتوفر على جهاز المستخدم؛ والخط المكوّن من أكثر من كلمة يوضع بين تنصيص مثل <span class="eq" dir="ltr">"Times New Roman", serif</span>. ويمكن استدعاء خطوط الويب عبر <span class="ltr" dir="ltr">Google Fonts</span> داخل <span class="eq" dir="ltr">&lt;head&gt;</span>.</li>
            <li><span class="r">font-size:</span> يُحدد بكلمات (<span class="eq" dir="ltr">small, large</span>)، أو نسبة <span class="eq" dir="ltr">%</span>، أو <span class="eq" dir="ltr">vw</span> (نسبة من عرض نافذة المتصفح للتجاوب)، أو <span class="eq" dir="ltr">px</span>. <span class="w">ملاحظة الكتاب:</span> الوحدات النسبية (<span class="eq" dir="ltr">%, small</span>) أفضل لسهولة التكبير لذوي ضعف البصر مقارنة بـ <span class="eq" dir="ltr">px</span> الثابتة.</li>
            <li><span class="k">font-weight:</span> السماكة من <span class="eq" dir="ltr">100</span> إلى <span class="eq" dir="ltr">900</span>؛ حيث <span class="hl-amber">normal = 400</span> و<span class="hl-mint">bold = 700</span>.</li>
            <li><span class="k">font-style:</span> القيم <span class="eq" dir="ltr">normal</span> أو <span class="eq" dir="ltr">italic</span> (مائل) أو <span class="eq" dir="ltr">oblique</span>.</li>
          </ul>
        </div>

        <div>
          <div class="sec-head teal"><span class="sec-num">4</span><span class="sec-title">خصائص النصوص (<span class="ltr" dir="ltr">Text Properties</span>)</span></div>
          <table class="pastel-tbl teal">
            <thead><tr><th>الخاصية</th><th>الوظيفة والقيم الشائعة</th></tr></thead>
            <tbody>
              <tr><td class="c-sky"><span class="eq" dir="ltr">text-align</span></td><td class="t-right">محاذاة النص: <span class="eq" dir="ltr">left | center | right | justify</span></td></tr>
              <tr><td class="c-sky"><span class="eq" dir="ltr">text-indent</span></td><td class="t-right">مسافة بادئة لأول سطر فقط مثل <span class="eq" dir="ltr">25px</span></td></tr>
              <tr><td class="c-amber"><span class="eq" dir="ltr">text-decoration</span></td><td class="t-right"><span class="eq" dir="ltr">none</span> (إزالة خط الرابط)، <span class="eq" dir="ltr">underline</span>، <span class="eq" dir="ltr">overline</span>، <span class="eq" dir="ltr">line-through</span></td></tr>
              <tr><td class="c-mint"><span class="eq" dir="ltr">line-height</span></td><td class="t-right">تباعد الأسطر داخل الفقرة مثل <span class="eq" dir="ltr">1.6</span> أو <span class="eq" dir="ltr">120%</span></td></tr>
              <tr><td class="c-rose"><span class="eq" dir="ltr">text-shadow</span></td><td class="t-right">ظل النص: <span class="eq" dir="ltr">horizontal vertical [blur] color</span></td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="col-box">
        <div>
          <div class="sec-head amber"><span class="sec-num">5</span><span class="sec-title">الحدود (<span class="ltr" dir="ltr">Borders</span>) وتدوير الزوايا</span></div>
          <ul class="notes-list">
            <li><span class="w">قاعدة إلزامية:</span> لا يظهر أي حد للعنصر إطلاقاً بدون تحديد <span class="eq" dir="ltr">border-style</span> لأن قيمتها الافتراضية <span class="eq" dir="ltr">none</span>!</li>
            <li>أنماط الحدود في الكتاب: <span class="eq" dir="ltr">solid</span>, <span class="eq" dir="ltr">dotted</span>, <span class="eq" dir="ltr">dashed</span>, <span class="eq" dir="ltr">double</span>, <span class="eq" dir="ltr">groove</span>, <span class="eq" dir="ltr">ridge</span>, <span class="eq" dir="ltr">inset</span>, <span class="eq" dir="ltr">outset</span>.</li>
            <li><span class="r">الصيغة المختصرة (<span class="ltr" dir="ltr">Shorthand</span>):</span> <span class="eq" dir="ltr">border: 2px solid purple;</span> (السماكة + النمط + اللون). ويمكن تخصيص جانب واحد فقط مثل <span class="eq" dir="ltr">border-bottom-style: dashed;</span>.</li>
            <li><span class="k">تدوير الزوايا:</span> <span class="eq" dir="ltr">border-radius: 16px;</span> للزوايا الأربع، أو <span class="eq" dir="ltr">border-top-left-radius: 30px;</span> لزاوية واحدة، أو <span class="eq" dir="ltr">border-radius: 50%;</span> لتحويل مربع إلى دائرة.</li>
            <li>يمكن استخدام صورة كإطار عبر <span class="eq" dir="ltr">border-image: url("border.jpg") 30 round;</span> (<span class="eq" dir="ltr">round | stretch | repeat</span>).</li>
          </ul>
        </div>

        <div class="code-box">
          <div class="code-box-head"><span>Typography &amp; Borders Example</span><span class="lang-tag">CSS3</span></div>
          <pre>h1 {
  font-family: "Times New Roman", Georgia, serif;
  font-size: 200%;
  font-weight: 700;
  text-align: center;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.25);
  border: 3px solid #0f766e;
  border-radius: 12px;
}</pre>
        </div>

        <div class="trap-box">
          <div class="trap-title">⚠ فخ تصميمي وامتحاني:</div>
          استخدام <span class="eq" dir="ltr">text-decoration: underline;</span> على نصوص عادية يربك المستخدم فيظنها روابط، بينما نستخدم <span class="eq" dir="ltr">text-decoration: none;</span> لتحويل <span class="eq" dir="ltr">&lt;a&gt;</span> إلى زر نظيف.
        </div>
      </div>
    `
  },

  // ==================== PAGE 3 ====================
  {
    pageNum: 3,
    unitHeaderTitle: H_TITLE,
    unitHeaderSub: H_SUB,
    lecTag: 'CSS · جزء 3',
    lecTitle: 'نموذج الصندوق، الخلفيات، التخطيط و Flexbox و Positioning',
    partLabel: 'التخطيط والخلفيات',
    bodyHtml: `
      <div class="svg-card span-full">
        ${SVG_CSS_FLEXBOX}
        <div class="svg-cap">شكل (2): محاور <span class="ltr" dir="ltr">Flexbox</span> (<span class="ltr" dir="ltr">Main Axis</span> و<span class="ltr" dir="ltr">Cross Axis</span>) وأشهر أنماط توزيع العناصر بـ <span class="ltr" dir="ltr">justify-content</span></div>
      </div>

      <div class="col-box">
        <div>
          <div class="sec-head"><span class="sec-num">6</span><span class="sec-title">نموذج الصندوق (<span class="ltr" dir="ltr">Box Model</span>) والأبعاد</span></div>
          <ul class="notes-list">
            <li><span class="k">padding:</span> المسافة <strong>الداخلية</strong> بين المحتوى والحد (وتأخذ لون خلفية العنصر).</li>
            <li><span class="r">margin:</span> المسافة <strong>الخارجية</strong> بين الحد والعناصر المجاورة (شفافة دائماً).</li>
            <li>قاعدة الاختصار (مع عقارب الساعة): <span class="eq" dir="ltr">margin: top right bottom left;</span> — قيمتان تعنيان (أعلى/أسفل ثم يمين/يسار).</li>
            <li><span class="hl-mint">لتوسيط عنصر كتلي أفقياً:</span> نحدد له <span class="eq" dir="ltr">width</span> ثم نكتب <span class="eq" dir="ltr">margin: 0 auto;</span>. وخاصية <span class="eq" dir="ltr">max-width</span> تمنع العنصر من تجاوز عرض محدد على الشاشات الصغيرة.</li>
            <li><span class="eq" dir="ltr">box-sizing: border-box;</span> تجعل <span class="eq" dir="ltr">width</span> شاملاً للـ <span class="eq" dir="ltr">padding</span> والـ <span class="eq" dir="ltr">border</span> فلا ينتفخ الصندوق.</li>
          </ul>
        </div>

        <div>
          <div class="sec-head teal"><span class="sec-num">7</span><span class="sec-title">الخلفيات (<span class="ltr" dir="ltr">Backgrounds</span>) وتنسيق <span class="ltr" dir="ltr">body</span></span></div>
          <ul class="notes-list teal-bul">
            <li><span class="eq" dir="ltr">background-image: url("bg.jpg");</span> تتكرر تلقائياً كالبلاط؛ لمنع التكرار نستخدم <span class="eq" dir="ltr">background-repeat: no-repeat;</span> (أو <span class="eq" dir="ltr">repeat-x / repeat-y</span>).</li>
            <li><span class="eq" dir="ltr">background-position</span> يحدد الموقع (<span class="eq" dir="ltr">right top</span>, <span class="eq" dir="ltr">center</span>, <span class="eq" dir="ltr">20% 40%</span>).</li>
            <li><span class="k">background-size:</span> <span class="eq" dir="ltr">cover</span> تملأ الحاوية بالكامل، بينما <span class="eq" dir="ltr">contain</span> تُظهر كامل الصورة دون قص.</li>
            <li>الاختصار: <span class="eq" dir="ltr">background: red url("pic.jpg") no-repeat right top;</span>. وتنسيق <span class="eq" dir="ltr">body</span> يضبط الافتراضي للصفحة كلها.</li>
          </ul>
        </div>
      </div>

      <div class="col-box">
        <div>
          <div class="sec-head amber"><span class="sec-num">8</span><span class="sec-title">التخطيط (<span class="ltr" dir="ltr">Display, Flexbox &amp; Position</span>)</span></div>
          <table class="pastel-tbl navy">
            <thead><tr><th>الخاصية / القيمة</th><th>السلوك العملي في الصفحة</th></tr></thead>
            <tbody>
              <tr><td class="c-sky"><span class="eq" dir="ltr">display: inline-block</span></td><td class="t-right">يبقى في نفس السطر ويقبل <span class="eq" dir="ltr">width / height / padding</span> (مثالي للأزرار)</td></tr>
              <tr><td class="c-mint"><span class="eq" dir="ltr">display: flex</span></td><td class="t-right">يرص الأبناء مرناً عبر <span class="eq" dir="ltr">justify-content</span> و<span class="eq" dir="ltr">align-items</span> و<span class="eq" dir="ltr">gap</span></td></tr>
              <tr><td class="c-amber"><span class="eq" dir="ltr">position: relative</span></td><td class="t-right">يزيح العنصر بالنسبة لمكانه الأصلي ويُستخدم كمرجع للأبناء</td></tr>
              <tr><td class="c-rose"><span class="eq" dir="ltr">position: absolute</span></td><td class="t-right">يخرج العنصر من التدفق ويتموضع بالنسبة لأقرب أب <span class="eq" dir="ltr">relative</span></td></tr>
              <tr><td class="c-slate"><span class="eq" dir="ltr">position: fixed / sticky</span></td><td class="t-right">يثبّت العنصر مع التمرير (مثل الهيدر العلوي)</td></tr>
            </tbody>
          </table>
        </div>

        <div class="code-box">
          <div class="code-box-head"><span>Responsive Card + Flex Navbar</span><span class="lang-tag">CSS3</span></div>
          <pre>.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}
.box {
  width: 340px; max-width: 100%;
  padding: 20px; border: 2px solid #0284c7;
  margin: 16px auto; box-sizing: border-box;
}</pre>
        </div>
      </div>
    `
  },

  // ==================== PAGE 4 ====================
  {
    pageNum: 4,
    unitHeaderTitle: H_TITLE,
    unitHeaderSub: H_SUB,
    lecTag: 'CSS · جزء 4',
    lecTitle: 'تنسيق الجداول والنماذج + أسئلة الامتحان (English Exam Q&A)',
    partLabel: 'التطبيقات والأسئلة',
    bodyHtml: `
      <div class="span-full">
        <div class="qa-banner">High-Yield English Exam Questions &amp; Model Answers — Unit 2 (CSS3)</div>
      </div>

      <div class="col-box">
        ${qaItem(1, 'List the four layers of the CSS Box Model from innermost to outermost.', 'من الداخل للخارج: <span class="eq" dir="ltr">1. Content</span> ← <span class="eq" dir="ltr">2. Padding</span> ← <span class="eq" dir="ltr">3. Border</span> ← <span class="eq" dir="ltr">4. Margin</span>.')}
        ${qaItem(2, 'What is the exact difference between padding and margin?', '<span class="eq" dir="ltr">padding</span> مسافة <strong>داخلية</strong> بين النص والحد وتأخذ لون خلفية العنصر؛ أما <span class="eq" dir="ltr">margin</span> فمسافة <strong>خارجية</strong> بين الحد والعناصر المجاورة وتكون شفافة.')}
        ${qaItem(3, 'Why does a border fail to appear when you only write border-width: 3px; border-color: red;?', 'لأن خاصية <span class="eq" dir="ltr">border-style</span> (مثل <span class="eq" dir="ltr">solid</span> أو <span class="eq" dir="ltr">dashed</span>) <strong>إجبارية</strong>؛ وبدونها تبقى قيمتها الافتراضية <span class="eq" dir="ltr">none</span> فلا يُرسم أي حد.')}
        ${qaItem(4, 'How does background-color: rgba(12, 120, 55, 0.3) differ from opacity: 0.3?', '<span class="eq" dir="ltr">rgba()</span> يجعل <strong>لون الخلفية فقط</strong> شفافاً ويبقى النص واضحاً 100%، بينما <span class="eq" dir="ltr">opacity: 0.3</span> يطبّق الشفافية على <strong>العنصر كاملاً بما فيه النص</strong>.')}
      </div>

      <div class="col-box">
        ${qaItem(5, 'How do you horizontally center a block-level &lt;div&gt; on a web page using CSS?', 'نحدد له عرضاً ثابتاً مثل <span class="eq" dir="ltr">width: 500px;</span> ثم نكتب <span class="eq" dir="ltr">margin: 0 auto;</span> فيوزّع المتصفح الهامشين الأيمن والأيسر بالتساوي.')}
        ${qaItem(6, 'In CSS font-weight, what numeric values correspond to normal and bold?', 'القيمة <span class="eq" dir="ltr">normal</span> تكافئ <span class="eq" dir="ltr">400</span>، والقيمة <span class="eq" dir="ltr">bold</span> تكافئ <span class="eq" dir="ltr">700</span> (من سلم 100 حتى 900).')}
        ${qaItem(7, 'Compare background-size: cover versus background-size: contain.', '<span class="eq" dir="ltr">cover</span> تكبّر الصورة لتغطي كامل مساحة الصندوق (قد يُقص جزء من الحواف)، بينما <span class="eq" dir="ltr">contain</span> تُظهر الصورة كاملة داخل الصندوق دون قص.')}
        ${qaItem(8, 'What CSS property merges double borders in an HTML table into a single clean border?', 'الخاصية <span class="eq" dir="ltr">border-collapse: collapse;</span> على وسم <span class="eq" dir="ltr">table</span>، مع إضافة <span class="eq" dir="ltr">padding</span> للخلايا <span class="eq" dir="ltr">th, td</span>.')}
      </div>

      <div class="span-full trap-box">
        <div class="trap-title">⚠ خلاصة تنسيق الجداول والنماذج ومصائد CSS3:</div>
        (1) لتنسيق حقول النماذج بنظافة نضع <span class="eq" dir="ltr">width: 100%; padding: 10px; box-sizing: border-box;</span> حتى لا تخرج الحقول خارج البطاقة. &nbsp;
        (2) نضع علامتي تنصيص حول اسم الخط المركب مثل <span class="eq" dir="ltr">"Times New Roman"</span>. &nbsp;
        (3) في <span class="ltr" dir="ltr">Flexbox</span>: <span class="eq" dir="ltr">justify-content</span> للمحور الرئيسي و<span class="eq" dir="ltr">align-items</span> للمحور العمودي. &nbsp;
        (4) <span class="eq" dir="ltr">background-repeat: no-repeat;</span> تمنع تكرار الصورة كالبلاط.
      </div>
    `
  }
];
