import { SVG_INTEGRATION_LINKING } from './svgs.mjs';
import { qaItem } from './template.mjs';

const H_TITLE = 'الوحدة الثالثة: دمج <span class="ltr" dir="ltr">HTML + CSS</span> وبناء المكونات';
const H_SUB = 'طرق الربط الثلاث · أولوية التطبيق · استهداف المحددات · مكونات عملية ومصائد';

export const UNIT3_INTEGRATION_PAGES = [
  // ==================== PAGE 1 ====================
  {
    pageNum: 1,
    unitHeaderTitle: H_TITLE,
    unitHeaderSub: H_SUB,
    lecTag: 'HTML+CSS · 1',
    lecTitle: 'طرق ربط CSS بصفحة HTML وأولوية التطبيق (Cascade & Specificity)',
    partLabel: 'معمارية الربط',
    bodyHtml: `
      <div class="svg-card span-full">
        ${SVG_INTEGRATION_LINKING}
        <div class="svg-cap">شكل (1): معمارية ربط <span class="ltr" dir="ltr">CSS</span> بصفحات <span class="ltr" dir="ltr">HTML</span> (الطرق الثلاث) وهرم أولوية التطبيق (<span class="ltr" dir="ltr">Cascade &amp; Specificity</span>)</div>
      </div>

      <div class="col-box">
        <div>
          <div class="sec-head"><span class="sec-num">1</span><span class="sec-title">مقارنة الطرق الثلاث لإضافة <span class="ltr" dir="ltr">CSS</span> إلى <span class="ltr" dir="ltr">HTML</span></span></div>
          <table class="pastel-tbl teal">
            <thead><tr><th>الطريقة</th><th>مكان الكتابة</th><th>متى نستخدمها؟</th></tr></thead>
            <tbody>
              <tr><td class="c-rose">1. Inline</td><td class="t-left"><span class="eq" dir="ltr">&lt;p style="..."&gt;</span></td><td class="t-right">تعديل سريع لعنصر واحد فقط (يشتت الكود لو كثر)</td></tr>
              <tr><td class="c-amber">2. Internal</td><td class="t-left"><span class="eq" dir="ltr">&lt;style&gt;</span> في <span class="eq" dir="ltr">&lt;head&gt;</span></td><td class="t-right">تخصيص صفحة واحدة مستقلة</td></tr>
              <tr><td class="c-mint">3. External</td><td class="t-left"><span class="eq" dir="ltr">&lt;link rel="stylesheet" href="s.css"&gt;</span></td><td class="t-right"><strong>الأفضل للمواقع:</strong> ملف واحد يتحكم بـ 100 صفحة!</td></tr>
            </tbody>
          </table>
        </div>

        <div>
          <div class="sec-head amber"><span class="sec-num">2</span><span class="sec-title">قواعد التداخل (<span class="ltr" dir="ltr">Cascade</span>) وتعدد ملفات <span class="ltr" dir="ltr">CSS</span></span></div>
          <ul class="notes-list">
            <li>إذا تعارضت قاعدتان على نفس العنصر: <span class="w">Inline CSS</span> يتفوق دائماً على <span class="k">Internal</span> و<span class="r">External</span>.</li>
            <li>عند ربط أكثر من ملف <span class="ltr" dir="ltr">CSS</span> (أو وجود <span class="eq" dir="ltr">&lt;link&gt;</span> و<span class="eq" dir="ltr">&lt;style&gt;</span> بنفس قوة المحدد): <span class="hl-amber">الملف أو القاعدة المكتوبة أسفل (أخيراً) هي التي تفوز</span>!</li>
            <li>الميزة الكبرى لـ <span class="k">External CSS</span> (مثل موقع <span class="ltr" dir="ltr">CSS Zen Garden</span> المذكور في الكتاب): يمكنك تغيير مظهر الموقع بالكامل فقط بتبديل ملف <span class="eq" dir="ltr">.css</span> دون لمس الـ <span class="ltr" dir="ltr">HTML</span>.</li>
          </ul>
        </div>
      </div>

      <div class="col-box">
        <div class="code-box">
          <div class="code-box-head"><span>All 3 Methods Combined (Priority Demo)</span><span class="lang-tag">HTML + CSS</span></div>
          <pre>&lt;!DOCTYPE html&gt;
&lt;html lang="en"&gt;
&lt;head&gt;
  &lt;!-- 3. External CSS --&gt;
  &lt;link rel="stylesheet" href="styles.css"&gt;
  &lt;!-- 2. Internal CSS (overrides External if below it) --&gt;
  &lt;style&gt;
    p { color: navy; }
  &lt;/style&gt;
&lt;/head&gt;
&lt;body&gt;
  &lt;p&gt;Uses Internal CSS (navy).&lt;/p&gt;
  &lt;!-- 1. Inline CSS (HIGHEST priority) --&gt;
  &lt;p style="color: crimson;"&gt;Always crimson!&lt;/p&gt;
&lt;/body&gt;
&lt;/html&gt;</pre>
        </div>

        <div class="trap-box">
          <div class="trap-title">⚠ فخ امتحاني شهير في ترتيب الملفات:</div>
          إذا ربطت <span class="eq" dir="ltr">&lt;link rel="stylesheet" href="a.css"&gt;</span> ثم بعده <span class="eq" dir="ltr">&lt;link rel="stylesheet" href="b.css"&gt;</span> وكلاهما ينسّق <span class="eq" dir="ltr">h1</span>، فالتنسيق الذي يظهر هو الموجود في <span class="w">b.css</span> لأنه الأخير. ولا تنسَ أن <span class="eq" dir="ltr">&lt;link&gt;</span> بدون <span class="eq" dir="ltr">rel="stylesheet"</span> لن يعمل!
        </div>
      </div>
    `
  },

  // ==================== PAGE 2 ====================
  {
    pageNum: 2,
    unitHeaderTitle: H_TITLE,
    unitHeaderSub: H_SUB,
    lecTag: 'HTML+CSS · 2',
    lecTitle: 'أنماط الاستهداف وبناء مكونات متكاملة (Cards, Navbar, Tables, Forms)',
    partLabel: 'التطبيق العملي',
    bodyHtml: `
      <div class="col-box">
        <div>
          <div class="sec-head"><span class="sec-num">3</span><span class="sec-title">توظيف <span class="ltr" dir="ltr">class</span> و <span class="ltr" dir="ltr">id</span> معاً في المكونات</span></div>
          <ul class="notes-list">
            <li><span class="k">العناصر المتكررة (مثل البطاقات):</span> تأخذ <span class="eq" dir="ltr">class="city"</span>؛ ولتمييز بطاقة واحدة نضيف كلاساً ثانياً بمسافة: <span class="eq" dir="ltr">class="city featured"</span>.</li>
            <li><span class="r">العنصر الفريد (مثل العنوان الرئيسي):</span> يأخذ <span class="eq" dir="ltr">id="myHeader"</span>.</li>
            <li><span class="k">تخصيص وسم بكلاس:</span> <span class="eq" dir="ltr">span.note</span> يطبق التنسيق فقط على <span class="eq" dir="ltr">&lt;span&gt;</span> التي تحمل كلاس <span class="eq" dir="ltr">note</span>.</li>
          </ul>
        </div>

        <div>
          <div class="sec-head teal"><span class="sec-num">4</span><span class="sec-title">حالات الروابط (<span class="ltr" dir="ltr">LVHA</span>) وشريط التنقل (<span class="ltr" dir="ltr">Navbar</span>)</span></div>
          <ul class="notes-list teal-bul">
            <li>الترتيب الصحيح لحالات الروابط: <span class="eq" dir="ltr">a:link</span> ← <span class="eq" dir="ltr">a:visited</span> ← <span class="eq" dir="ltr">a:hover</span> ← <span class="eq" dir="ltr">a:active</span> (احفظها بكلمة <span class="hl-amber">LoVe HAte</span>).</li>
            <li>لتحويل <span class="eq" dir="ltr">&lt;a&gt;</span> إلى زر أنيق: <span class="eq" dir="ltr">display: inline-block; padding: 10px 18px; text-decoration: none; border-radius: 8px;</span>.</li>
            <li>لتحويل قائمة <span class="eq" dir="ltr">&lt;ul&gt;</span> إلى <span class="ltr" dir="ltr">Navbar</span> أفقي: نزيل النقاط بـ <span class="eq" dir="ltr">list-style-type: none; margin: 0; padding: 0;</span> ثم نرص العناصر بـ <span class="eq" dir="ltr">display: flex;</span> (أو <span class="eq" dir="ltr">float: left;</span> كما في الكتاب).</li>
          </ul>
        </div>

        <div class="code-box">
          <div class="code-box-head"><span>Horizontal Navigation Bar (UL + CSS)</span><span class="lang-tag">CSS</span></div>
          <pre>ul.nav {
  list-style-type: none; margin: 0; padding: 0;
  background: #1e293b; display: flex;
}
ul.nav li a {
  display: block; color: #fff; padding: 12px 16px;
  text-decoration: none;
}
ul.nav li a:hover { background: #0f766e; }</pre>
        </div>
      </div>

      <div class="col-box">
        <div>
          <div class="sec-head amber"><span class="sec-num">5</span><span class="sec-title">نموذج عملي متكامل: بطاقة تسجيل دخول (<span class="ltr" dir="ltr">Login Card</span>)</span></div>
          <ul class="notes-list">
            <li>الخطوة 1: اكتب هيكل <span class="ltr" dir="ltr">HTML</span> دلالي نظيف (<span class="eq" dir="ltr">div.login-card</span> + <span class="eq" dir="ltr">form</span> + <span class="eq" dir="ltr">label</span> + <span class="eq" dir="ltr">input</span> + <span class="eq" dir="ltr">button</span>).</li>
            <li>الخطوة 2: وسّط البطاقة بـ <span class="eq" dir="ltr">width: 340px; margin: 24px auto;</span> واضبط <span class="eq" dir="ltr">box-sizing: border-box;</span> للحقول لتطابق عرض البطاقة تماماً.</li>
          </ul>
        </div>

        <div class="code-box">
          <div class="code-box-head"><span>Component Blueprint: HTML + CSS</span><span class="lang-tag">HTML + CSS</span></div>
          <pre>&lt;!-- HTML --&gt;
&lt;div class="login-card"&gt;
  &lt;h2&gt;Student Login&lt;/h2&gt;
  &lt;form action="/login" method="post"&gt;
    &lt;label for="sid"&gt;Student ID&lt;/label&gt;
    &lt;input type="text" id="sid" name="studentId" required&gt;
    &lt;button type="submit"&gt;Sign In&lt;/button&gt;
  &lt;/form&gt;
&lt;/div&gt;

/* CSS */
.login-card {
  width: 340px; margin: 24px auto; padding: 20px;
  border: 2px solid #0f172a; border-radius: 12px;
}
.login-card input, .login-card button {
  width: 100%; padding: 10px; box-sizing: border-box;
  border-radius: 6px; margin-top: 8px;
}
.login-card button {
  background: #059669; color: #fff; border: none;
}</pre>
        </div>
      </div>
    `
  },

  // ==================== PAGE 3 ====================
  {
    pageNum: 3,
    unitHeaderTitle: H_TITLE,
    unitHeaderSub: H_SUB,
    lecTag: 'HTML+CSS · 3',
    lecTitle: 'أخطاء الدمج الشائعة + أسئلة الامتحان (English Exam Q&A)',
    partLabel: 'المصائد والأسئلة',
    bodyHtml: `
      <div class="span-full">
        <div class="sec-head rose"><span class="sec-num">6</span><span class="sec-title">قائمة فحص أخطاء الدمج الشائعة (<span class="ltr" dir="ltr">Common Integration Pitfalls</span>)</span></div>
        <table class="pastel-tbl navy">
          <thead><tr><th>المشكلة في الصفحة</th><th>السبب الشائع</th><th>الحل الصحيح</th></tr></thead>
          <tbody>
            <tr><td class="c-rose">ملف <span class="ltr" dir="ltr">CSS</span> لا يعمل نهائياً</td><td>نسيان <span class="eq" dir="ltr">rel="stylesheet"</span> أو مسار <span class="eq" dir="ltr">href</span> خاطئ</td><td class="c-mint"><span class="eq" dir="ltr">&lt;link rel="stylesheet" href="styles.css"&gt;</span></td></tr>
            <tr><td class="c-amber">توسيط <span class="eq" dir="ltr">margin: auto</span> لا يعمل</td><td>نسيان تحديد <span class="eq" dir="ltr">width</span> أو العنصر <span class="eq" dir="ltr">inline</span></td><td class="c-mint">أضف <span class="eq" dir="ltr">display: block; width: 400px;</span></td></tr>
            <tr><td class="c-sky">الحقل <span class="eq" dir="ltr">input</span> يخرج خارج البطاقة</td><td><span class="eq" dir="ltr">width: 100%</span> + <span class="eq" dir="ltr">padding</span> بدون <span class="eq" dir="ltr">border-box</span></td><td class="c-mint">أضف <span class="eq" dir="ltr">box-sizing: border-box;</span></td></tr>
            <tr><td class="c-rose">تنسيق <span class="eq" dir="ltr">.City</span> لا يطابق <span class="eq" dir="ltr">class="city"</span></td><td>أسماء الـ <span class="ltr" dir="ltr">class</span> والـ <span class="ltr" dir="ltr">id</span> حساسة لحالة الحروف</td><td class="c-mint">طابق حالة الأحرف بدقة (<span class="ltr" dir="ltr">Case-Sensitive</span>)</td></tr>
          </tbody>
        </table>
      </div>

      <div class="span-full">
        <div class="qa-banner">High-Yield English Exam Questions &amp; Model Answers — Unit 3 (HTML + CSS Integration)</div>
      </div>

      <div class="col-box">
        ${qaItem(1, 'What are the three ways to add CSS to an HTML document, and which is best for multi-page websites?', 'الطرق الثلاث: <span class="eq" dir="ltr">Inline</span>، و<span class="eq" dir="ltr">Internal</span>، و<span class="eq" dir="ltr">External</span>. والطريقة <strong>الخارجية (<span class="ltr" dir="ltr">External</span>)</strong> هي الأفضل لأن تعديل ملف واحد يحدّث جميع صفحات الموقع فوراً.')}
        ${qaItem(2, 'Write the exact HTML tag used inside &lt;head&gt; to link an external stylesheet named styles.css.', '<span class="eq" dir="ltr">&lt;link rel="stylesheet" href="styles.css"&gt;</span> — وهو عنصر فارغ لا يحتاج وسم إغلاق.')}
        ${qaItem(3, 'A &lt;p&gt; has color: blue in styles.css, color: green in &lt;style&gt;, and style="color: red;" inline. Which color renders?', 'يظهر اللون <strong>الأحمر (<span class="ltr" dir="ltr">red</span>)</strong>؛ لأن <span class="eq" dir="ltr">Inline CSS</span> يمتلك أعلى أولوية ويتغلب على <span class="ltr" dir="ltr">Internal</span> و<span class="ltr" dir="ltr">External</span>.')}
        ${qaItem(4, 'Rank the specificity priority from highest to lowest: Element selector, #id, Inline CSS, .class.', 'الترتيب من الأقوى للأضعف: <span class="eq" dir="ltr">Inline CSS &gt; #id &gt; .class &gt; Element selector</span>.')}
      </div>

      <div class="col-box">
        ${qaItem(5, 'What does the CSS selector span.note target, and how do you assign multiple classes to one element?', '<span class="eq" dir="ltr">span.note</span> يستهدف فقط وسوم <span class="eq" dir="ltr">&lt;span&gt;</span> التي تحمل الكلاس <span class="eq" dir="ltr">note</span>. ولإعطاء أكثر من كلاس نفصل بينها بمسافة مثل <span class="eq" dir="ltr">class="city featured"</span>.')}
        ${qaItem(6, 'If two external stylesheets style the same h1 element, which rule is applied by the browser?', 'تُطبَّق القاعدة الموجودة في <strong>ملف الـ <span class="ltr" dir="ltr">CSS</span> المربوط أخيراً (الأسفل)</strong> داخل <span class="eq" dir="ltr">&lt;head&gt;</span>.')}
        ${qaItem(7, 'What CSS rules convert an unordered list &lt;ul&gt; into a clean horizontal navigation bar?', 'نزيل النقاط والهوامش بـ <span class="eq" dir="ltr">list-style-type: none; margin: 0; padding: 0;</span> ونرص العناصر أفقياً عبر <span class="eq" dir="ltr">display: flex;</span> (أو <span class="eq" dir="ltr">float: left;</span>) مع <span class="eq" dir="ltr">text-decoration: none;</span> للروابط.')}
      </div>
    `
  }
];
