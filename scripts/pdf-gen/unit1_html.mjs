import { SVG_HTML_DOM_TREE, SVG_HTML_BLOCK_INLINE } from './svgs.mjs';
import { qaItem } from './template.mjs';

const H_TITLE = 'الوحدة الأولى: ملخص شامل للغة <span class="ltr" dir="ltr">HTML5</span>';
const H_SUB = 'الهيكل الأساسي · الوسوم · الجداول والقوائم · النماذج · الربط مع DOM';

export const UNIT1_HTML_PAGES = [
  // ==================== PAGE 1 ====================
  {
    pageNum: 1,
    unitHeaderTitle: H_TITLE,
    unitHeaderSub: H_SUB,
    lecTag: 'HTML · جزء 1',
    lecTitle: 'بنية مستند HTML5، العناوين، تنسيق النصوص والألوان',
    partLabel: 'الأساسيات والهيكل',
    bodyHtml: `
      <div class="svg-card span-full">
        ${SVG_HTML_DOM_TREE}
        <div class="svg-cap">شكل (1): تشريح مستند <span class="ltr" dir="ltr">HTML5</span> القياسي وهيكل شجرة <span class="ltr" dir="ltr">DOM Tree</span> داخل المتصفح</div>
      </div>

      <div class="col-box">
        <div>
          <div class="sec-head"><span class="sec-num">1</span><span class="sec-title">ما هي <span class="ltr" dir="ltr">HTML</span> وبنية الصفحة القياسية؟</span></div>
          <ul class="notes-list">
            <li><span class="k">HTML</span> اختصار لـ <span class="ltr" dir="ltr">Hyper Text Markup Language</span>؛ وهي اللغة القياسية لبناء <span class="hl-amber">هيكل ومحتوى</span> صفحات الويب. المتصفح لا يعرض الوسوم (<span class="ltr" dir="ltr">Tags</span>) نفسها بل يفسرها لعرض المحتوى.</li>
            <li>السطر <span class="eq" dir="ltr">&lt;!DOCTYPE html&gt;</span> هو <span class="r">إعلان لنوع المستند</span> (وليس وسماً) يوضع مرة واحدة في أعلى الملف ليخبر المتصفح أن الصفحة مكتوبة بـ <span class="ltr" dir="ltr">HTML5</span> (غير حساس لحالة الحروف).</li>
            <li>العنصر الجذري <span class="eq" dir="ltr">&lt;html lang="en"&gt;</span> يضم قسمين: <span class="k">&lt;head&gt;</span> (بيانات وصفية غير مرئية كعنوان التبويب وروابط <span class="ltr" dir="ltr">CSS</span>) و<span class="r">&lt;body&gt;</span> (كل المحتوى المرئي للمستخدم).</li>
            <li><span class="w">العناصر الفارغة (<span class="ltr" dir="ltr">Empty Elements</span>):</span> ليس لها محتوى ولا وسم إغلاق مثل <span class="eq" dir="ltr">&lt;br&gt;</span> (سطر جديد)، <span class="eq" dir="ltr">&lt;hr&gt;</span> (خط أفقي فاصل)، <span class="eq" dir="ltr">&lt;img&gt;</span>، و<span class="eq" dir="ltr">&lt;input&gt;</span>.</li>
            <li>وسوم وخصائص <span class="ltr" dir="ltr">HTML</span> غير حساسة لحالة الحروف (<span class="eq" dir="ltr">&lt;P&gt;</span> مثل <span class="eq" dir="ltr">&lt;p&gt;</span>)، لكن الأفضل دائماً كتابتها بأحرف صغيرة <span class="hl-mint">lowercase</span> ووضع قيم الخصائص بين علامتي تنصيص <span class="eq" dir="ltr">name="value"</span> (خاصة عند وجود مسافات).</li>
          </ul>
        </div>

        <div>
          <div class="sec-head teal"><span class="sec-num">2</span><span class="sec-title">العناوين والفقرات ووسم <span class="ltr" dir="ltr">&lt;pre&gt;</span></span></div>
          <ul class="notes-list teal-bul">
            <li>العناوين من <span class="eq" dir="ltr">&lt;h1&gt;</span> (الأكبر والأهم لمحركات البحث) حتى <span class="eq" dir="ltr">&lt;h6&gt;</span> (الأصغر).</li>
            <li>المتصفح يتجاهل المسافات والأسطر الإضافية داخل <span class="eq" dir="ltr">&lt;p&gt;</span>؛ وللحفاظ على المسافات والأسطر حرفياً نستخدم <span class="eq" dir="ltr">&lt;pre&gt;</span> (بخط ثابت العرض).</li>
            <li>التعليقات تُكتب بصيغة <span class="eq" dir="ltr">&lt;!-- comment --&gt;</span> ولا تظهر للمستخدم.</li>
          </ul>
        </div>
      </div>

      <div class="col-box">
        <div>
          <div class="sec-head amber"><span class="sec-num">3</span><span class="sec-title">وسوم تنسيق النصوص والاقتباسات</span></div>
          <table class="pastel-tbl teal">
            <thead><tr><th>الوسم</th><th>الوظيفة</th><th>مثال سريع</th></tr></thead>
            <tbody>
              <tr><td class="c-sky"><span class="eq" dir="ltr">&lt;strong&gt;</span> / <span class="eq" dir="ltr">&lt;b&gt;</span></td><td>نص مهم / عريض</td><td class="t-left"><span class="eq" dir="ltr">&lt;strong&gt;Note&lt;/strong&gt;</span></td></tr>
              <tr><td class="c-sky"><span class="eq" dir="ltr">&lt;em&gt;</span> / <span class="eq" dir="ltr">&lt;i&gt;</span></td><td>نص مؤكد / مائل</td><td class="t-left"><span class="eq" dir="ltr">&lt;em&gt;Italic&lt;/em&gt;</span></td></tr>
              <tr><td class="c-amber"><span class="eq" dir="ltr">&lt;mark&gt;</span> / <span class="eq" dir="ltr">&lt;small&gt;</span></td><td>تظليل / نص صغير</td><td class="t-left"><span class="eq" dir="ltr">&lt;mark&gt;Key&lt;/mark&gt;</span></td></tr>
              <tr><td class="c-rose"><span class="eq" dir="ltr">&lt;del&gt;</span> / <span class="eq" dir="ltr">&lt;ins&gt;</span></td><td>مشطوب / مضاف</td><td class="t-left"><span class="eq" dir="ltr">&lt;del&gt;200&lt;/del&gt; &lt;ins&gt;150&lt;/ins&gt;</span></td></tr>
              <tr><td class="c-mint"><span class="eq" dir="ltr">&lt;sub&gt;</span> / <span class="eq" dir="ltr">&lt;sup&gt;</span></td><td>سفلي / علوي</td><td class="t-left"><span class="eq" dir="ltr">H&lt;sub&gt;2&lt;/sub&gt;O , 10&lt;sup&gt;2&lt;/sup&gt;</span></td></tr>
              <tr><td class="c-slate"><span class="eq" dir="ltr">&lt;q&gt;</span> / <span class="eq" dir="ltr">&lt;blockquote&gt;</span></td><td>اقتباس قصير / فقرة</td><td class="t-left"><span class="eq" dir="ltr">&lt;q&gt;Short quote&lt;/q&gt;</span></td></tr>
              <tr><td class="c-slate"><span class="eq" dir="ltr">&lt;abbr&gt;</span> / <span class="eq" dir="ltr">&lt;bdo&gt;</span></td><td>اختصار / عكس اتجاه</td><td class="t-left"><span class="eq" dir="ltr">&lt;bdo dir="rtl"&gt;Hi&lt;/bdo&gt;</span></td></tr>
            </tbody>
          </table>
        </div>

        <div>
          <div class="sec-head rose"><span class="sec-num">4</span><span class="sec-title">الألوان وخاصية <span class="ltr" dir="ltr">style</span> المضمّنة</span></div>
          <ul class="notes-list">
            <li>تُكتب الألوان بـ 5 صيغ: أسماء (<span class="eq" dir="ltr">Tomato</span>)، أو <span class="eq" dir="ltr">rgb(255,99,71)</span>، أو <span class="eq" dir="ltr">rgba(...,0.5)</span> للشفافية، أو <span class="eq" dir="ltr">#ff6347</span> (<span class="ltr" dir="ltr">HEX</span>)، أو <span class="eq" dir="ltr">hsl()/hsla()</span>.</li>
            <li>الصيغة العامة للـ <span class="ltr" dir="ltr">style</span> داخل الوسم: <span class="eq" dir="ltr">&lt;tag style="property:value;"&gt;</span> مثل <span class="eq" dir="ltr">color</span>، <span class="eq" dir="ltr">background-color</span>، <span class="eq" dir="ltr">font-family</span>، <span class="eq" dir="ltr">font-size</span>، و<span class="eq" dir="ltr">text-align</span>.</li>
          </ul>
        </div>

        <div class="code-box">
          <div class="code-box-head"><span>Minimal Valid HTML5 Document</span><span class="lang-tag">HTML5</span></div>
          <pre>&lt;!DOCTYPE html&gt;
&lt;html lang="en"&gt;
&lt;head&gt;
  &lt;meta charset="UTF-8"&gt;
  &lt;title&gt;IT 201 Page&lt;/title&gt;
&lt;/head&gt;
&lt;body&gt;
  &lt;h1 title="Tooltip text"&gt;Welcome&lt;/h1&gt;
  &lt;p&gt;First line.&lt;br&gt;Second line.&lt;/p&gt;
&lt;/body&gt;
&lt;/html&gt;</pre>
        </div>
      </div>
    `
  },

  // ==================== PAGE 2 ====================
  {
    pageNum: 2,
    unitHeaderTitle: H_TITLE,
    unitHeaderSub: H_SUB,
    lecTag: 'HTML · جزء 2',
    lecTitle: 'الروابط، المسارات، الصور، الإطارات، الجداول والقوائم',
    partLabel: 'المكونات والوسائط',
    bodyHtml: `
      <div class="svg-card span-full">
        ${SVG_HTML_BLOCK_INLINE}
        <div class="svg-cap">شكل (2): الفرق البصري والسلوكي بين العناصر الكتلية (<span class="ltr" dir="ltr">Block-Level</span>) والعناصر السطرية (<span class="ltr" dir="ltr">Inline</span>)</div>
      </div>

      <div class="col-box">
        <div>
          <div class="sec-head"><span class="sec-num">5</span><span class="sec-title">الروابط (<span class="ltr" dir="ltr">Links</span>) ومسارات الملفات</span></div>
          <ul class="notes-list">
            <li>الرابط يُعرَّف بـ <span class="eq" dir="ltr">&lt;a href="URL"&gt;Text&lt;/a&gt;</span>، وخاصية <span class="eq" dir="ltr">target</span> تحدد مكان الفتح: <span class="eq" dir="ltr">_self</span> (نفس التبويب — الافتراضي)، <span class="eq" dir="ltr">_blank</span> (تبويب جديد)، أو اسم <span class="ltr" dir="ltr">iframe</span>.</li>
            <li><span class="k">الروابط المرجعية (<span class="ltr" dir="ltr">Bookmarks</span>):</span> نضع <span class="eq" dir="ltr">id="C4"</span> على العنصر المستهدف ثم نربطه بـ <span class="eq" dir="ltr">&lt;a href="#C4"&gt;</span> (أو <span class="eq" dir="ltr">page.html#C4</span> من صفحة أخرى).</li>
            <li><span class="r">المسار المطلق (<span class="ltr" dir="ltr">Absolute</span>):</span> رابط كامل يبدأ بـ <span class="eq" dir="ltr">https://...</span>. أما <span class="r">النسبي (<span class="ltr" dir="ltr">Relative</span>):</span> فيشير لموقع الملف بالنسبة للصفحة الحالية:
              <span class="eq" dir="ltr">pic.jpg</span> (نفس المجلد)، <span class="eq" dir="ltr">images/pic.jpg</span> (مجلد فرعي)، <span class="eq" dir="ltr">/images/pic.jpg</span> (جذر الموقع)، <span class="eq" dir="ltr">../pic.jpg</span> (مجلد أعلى بمستوى).</li>
          </ul>
        </div>

        <div>
          <div class="sec-head teal"><span class="sec-num">6</span><span class="sec-title">الصور (<span class="ltr" dir="ltr">&lt;img&gt;</span>) والإطارات (<span class="ltr" dir="ltr">&lt;iframe&gt;</span>)</span></div>
          <ul class="notes-list teal-bul">
            <li><span class="eq" dir="ltr">&lt;img src="img.jpg" alt="Desc" width="200" height="150"&gt;</span> عنصر فارغ؛ خاصية <span class="k">alt</span> إلزامية للنص البديل وقارئات الشاشة، وتحديد الأبعاد يمنع اهتزاز الصفحة أثناء التحميل.</li>
            <li><span class="eq" dir="ltr">&lt;iframe src="demo.html" name="iframe_a" style="border:none;"&gt;&lt;/iframe&gt;</span> يعرض صفحة داخل صفحة؛ ويمكن فتح رابط داخله عبر <span class="eq" dir="ltr">target="iframe_a"</span>.</li>
          </ul>
        </div>

        <div>
          <div class="sec-head amber"><span class="sec-num">7</span><span class="sec-title">القوائم (<span class="ltr" dir="ltr">Lists</span>) وحاويات <span class="ltr" dir="ltr">div</span> و <span class="ltr" dir="ltr">span</span></span></div>
          <ul class="notes-list">
            <li><span class="k">قائمة نقطية <span class="eq" dir="ltr">&lt;ul&gt;</span>:</span> تتحكم بالشكل عبر <span class="eq" dir="ltr">list-style-type</span> (<span class="eq" dir="ltr">disc</span>, <span class="eq" dir="ltr">circle</span>, <span class="eq" dir="ltr">square</span>, <span class="eq" dir="ltr">none</span>).</li>
            <li><span class="r">قائمة مرقمة <span class="eq" dir="ltr">&lt;ol&gt;</span>:</span> تستخدم <span class="eq" dir="ltr">type</span> (<span class="eq" dir="ltr">1, A, a, I, i</span>) و<span class="eq" dir="ltr">start</span>، بينما <span class="k">قائمة الوصف <span class="eq" dir="ltr">&lt;dl&gt;</span></span> تضم المصطلح <span class="eq" dir="ltr">&lt;dt&gt;</span> وشرحه <span class="eq" dir="ltr">&lt;dd&gt;</span>.</li>
            <li><span class="eq" dir="ltr">&lt;div&gt;</span> حاوية كتلية لتجميع أقسام الصفحة، بينما <span class="eq" dir="ltr">&lt;span&gt;</span> حاوية سطرية لتنسيق جزء من نص داخل سطر.</li>
          </ul>
        </div>
      </div>

      <div class="col-box">
        <div>
          <div class="sec-head rose"><span class="sec-num">8</span><span class="sec-title">الجداول (<span class="ltr" dir="ltr">HTML Tables</span>) ودمج الخلايا</span></div>
          <ul class="notes-list">
            <li>البنية: <span class="eq" dir="ltr">&lt;table&gt;</span> (الجدول)، <span class="eq" dir="ltr">&lt;tr&gt;</span> (الصف)، <span class="eq" dir="ltr">&lt;th&gt;</span> (عنوان العمود — عريض ومتوسط افتراضياً)، و<span class="eq" dir="ltr">&lt;td&gt;</span> (خلية البيانات).</li>
            <li>وسم <span class="eq" dir="ltr">&lt;caption&gt;</span> يضيف عنواناً للجدول ويجب وضعه <span class="hl-amber">مباشرة بعد &lt;table&gt;</span>.</li>
            <li>لدمج أعمدة أفقياً نستخدم <span class="eq" dir="ltr">colspan="2"</span>، ولدمج صفوف عمودياً نستخدم <span class="eq" dir="ltr">rowspan="2"</span>.</li>
            <li>لجعل حدود الجدول خطاً واحداً أنيقاً بدلاً من خطين مزدوجين نكتب في <span class="ltr" dir="ltr">CSS</span>: <span class="eq" dir="ltr">border-collapse: collapse;</span>.</li>
          </ul>
        </div>

        <div class="code-box">
          <div class="code-box-head"><span>Table with Caption, colspan &amp; rowspan</span><span class="lang-tag">HTML</span></div>
          <pre>&lt;table&gt;
  &lt;caption&gt;IT 201 Schedule&lt;/caption&gt;
  &lt;tr&gt;
    &lt;th&gt;Student&lt;/th&gt;
    &lt;th colspan="2"&gt;Modules&lt;/th&gt;
  &lt;/tr&gt;
  &lt;tr&gt;
    &lt;td rowspan="2"&gt;Ahmed&lt;/td&gt;
    &lt;td&gt;HTML5&lt;/td&gt;
    &lt;td&gt;CSS3&lt;/td&gt;
  &lt;/tr&gt;
  &lt;tr&gt;
    &lt;td colspan="2"&gt;ASP.NET Web Forms&lt;/td&gt;
  &lt;/tr&gt;
&lt;/table&gt;</pre>
        </div>

        <div class="trap-box">
          <div class="trap-title">⚠ فخ امتحاني متكرر في الجداول:</div>
          وضع <span class="eq" dir="ltr">&lt;caption&gt;</span> في آخر الجدول خطأ — مكانه الصحيح دائماً <span class="w">بعد &lt;table&gt; مباشرةً</span>. وتذكّر: <span class="eq" dir="ltr">colspan</span> = أعمدة (أفقي)، <span class="eq" dir="ltr">rowspan</span> = صفوف (عمودي).
        </div>
      </div>
    `
  },

  // ==================== PAGE 3 ====================
  {
    pageNum: 3,
    unitHeaderTitle: H_TITLE,
    unitHeaderSub: H_SUB,
    lecTag: 'HTML · جزء 3',
    lecTitle: 'خصائص class/id والربط مع DOM، الرأس، الكيانات، والنماذج',
    partLabel: 'النماذج والـ DOM',
    bodyHtml: `
      <div class="col-box">
        <div>
          <div class="sec-head"><span class="sec-num">9</span><span class="sec-title"><span class="ltr" dir="ltr">class</span> مقابل <span class="ltr" dir="ltr">id</span> + جسر <span class="ltr" dir="ltr">DOM</span> المضمّن</span></div>
          <ul class="notes-list">
            <li><span class="k">class:</span> قابل للتكرار على عدة عناصر (حتى وسوم مختلفة)، ويمكن للعنصر حمل أكثر من كلاس مفصولة بمسافة مثل <span class="eq" dir="ltr">class="city main"</span>، ويُستهدف في <span class="ltr" dir="ltr">CSS</span> بنقطة <span class="eq" dir="ltr">.city</span>.</li>
            <li><span class="r">id:</span> يجب أن يكون <span class="hl-rose">فريداً تماماً</span> داخل الصفحة (بدون مسافات، وحساس لحالة الحروف)، ويُستهدف في <span class="ltr" dir="ltr">CSS</span> بشباك <span class="eq" dir="ltr">#myHeader</span>.</li>
            <li><span class="k">الربط المضمّن مع DOM في الكتاب:</span> نمسك العنصر عبر <span class="eq" dir="ltr">document.getElementById("myHeader")</span> ونعدّل محتواه بـ <span class="eq" dir="ltr">.innerHTML</span> عند حدث <span class="eq" dir="ltr">onclick</span>.</li>
          </ul>
        </div>

        <div class="code-box">
          <div class="code-box-head"><span>Embedded HTML-JS DOM Snippet (from Book)</span><span class="lang-tag">HTML</span></div>
          <pre>&lt;h1 id="myHeader"&gt;Hello World!&lt;/h1&gt;
&lt;button type="button" onclick="displayResult()"&gt;Change&lt;/button&gt;
&lt;script&gt;
function displayResult() {
  document.getElementById("myHeader").innerHTML = "Have a nice day!";
}
&lt;/script&gt;</pre>
        </div>

        <div>
          <div class="sec-head teal"><span class="sec-num">10</span><span class="sec-title">عناصر <span class="ltr" dir="ltr">&lt;head&gt;</span> والكيانات (<span class="ltr" dir="ltr">HTML Entities</span>)</span></div>
          <ul class="notes-list teal-bul">
            <li>وسوم البيانات الوصفية داخل <span class="eq" dir="ltr">&lt;head&gt;</span>: <span class="eq" dir="ltr">&lt;title&gt;</span>، <span class="eq" dir="ltr">&lt;meta charset="UTF-8"&gt;</span>، <span class="eq" dir="ltr">&lt;meta name="viewport" ...&gt;</span>، <span class="eq" dir="ltr">&lt;link&gt;</span>، <span class="eq" dir="ltr">&lt;style&gt;</span>، <span class="eq" dir="ltr">&lt;script&gt;</span>، و<span class="eq" dir="ltr">&lt;base&gt;</span>.</li>
            <li>الكيانات المحجوزة: <span class="eq" dir="ltr">&amp;lt;</span> (<span class="ltr" dir="ltr">&lt;</span>)، <span class="eq" dir="ltr">&amp;gt;</span> (<span class="ltr" dir="ltr">&gt;</span>)، <span class="eq" dir="ltr">&amp;amp;</span> (<span class="ltr" dir="ltr">&amp;</span>)، <span class="eq" dir="ltr">&amp;copy;</span> (<span class="ltr" dir="ltr">©</span>)، <span class="eq" dir="ltr">&amp;nbsp;</span> (مسافة غير منكسرة).</li>
          </ul>
        </div>
      </div>

      <div class="col-box">
        <div>
          <div class="sec-head amber"><span class="sec-num">11</span><span class="sec-title">النماذج (<span class="ltr" dir="ltr">HTML Forms</span>) و <span class="ltr" dir="ltr">GET</span> مقابل <span class="ltr" dir="ltr">POST</span></span></div>
          <ul class="notes-list">
            <li><span class="eq" dir="ltr">action</span> يحدد صفحة الخادم المستقبِلة (حذفه يرسل لنفس الصفحة)، و<span class="eq" dir="ltr">method</span> يحدد طريقة الإرسال (<span class="eq" dir="ltr">GET</span> افتراضياً).</li>
            <li><span class="w">قاعدة ذهبية:</span> أي حقل بدون خاصية <span class="eq" dir="ltr">name</span> <span class="hl-rose">لن تُرسل قيمته أبداً</span> عند الإرسال!</li>
            <li><span class="k">عناصر النماذج:</span> <span class="eq" dir="ltr">&lt;input&gt;</span> (افتراضياً <span class="eq" dir="ltr">type="text"</span> وعرضه 20 حرفاً)، <span class="eq" dir="ltr">&lt;label for="..."&gt;</span>، <span class="eq" dir="ltr">&lt;select&gt;</span> + <span class="eq" dir="ltr">&lt;option&gt;</span> (<span class="eq" dir="ltr">selected</span>, <span class="eq" dir="ltr">size</span>, <span class="eq" dir="ltr">multiple</span>)، <span class="eq" dir="ltr">&lt;textarea rows cols&gt;</span>، <span class="eq" dir="ltr">&lt;fieldset&gt;</span> + <span class="eq" dir="ltr">&lt;legend&gt;</span>، <span class="eq" dir="ltr">&lt;datalist&gt;</span> (يربط بـ <span class="eq" dir="ltr">list</span>)، و<span class="eq" dir="ltr">&lt;output&gt;</span>.</li>
            <li><span class="r">أهم أنواع <span class="ltr" dir="ltr">input</span>:</span> <span class="eq" dir="ltr">text</span>, <span class="eq" dir="ltr">password</span>, <span class="eq" dir="ltr">radio</span> (اختيار واحد بنفس <span class="eq" dir="ltr">name</span>), <span class="eq" dir="ltr">checkbox</span> (متعدد), <span class="eq" dir="ltr">email</span>, <span class="eq" dir="ltr">number</span>, <span class="eq" dir="ltr">date</span>, <span class="eq" dir="ltr">file</span>, <span class="eq" dir="ltr">hidden</span>, <span class="eq" dir="ltr">submit</span>, <span class="eq" dir="ltr">reset</span>.</li>
          </ul>
        </div>

        <table class="pastel-tbl navy">
          <thead><tr><th>المقارنة</th><th><span class="ltr" dir="ltr">method="GET"</span></th><th><span class="ltr" dir="ltr">method="POST"</span></th></tr></thead>
          <tbody>
            <tr><td class="c-amber">مكان البيانات</td><td class="c-rose">تظهر في <span class="ltr" dir="ltr">URL</span></td><td class="c-mint">مخفية في جسم الطلب</td></tr>
            <tr><td class="c-amber">الحجم والأمان</td><td>محدودة (~3000 حرف) / غير آمنة</td><td>غير محدودة / آمنة للبيانات الحساسة</td></tr>
            <tr><td class="c-amber">الحفظ (<span class="ltr" dir="ltr">Bookmark</span>)</td><td class="c-sky">يمكن حفظ الرابط</td><td class="c-slate">لا يمكن حفظ الرابط</td></tr>
          </tbody>
        </table>

        <table class="pastel-tbl teal">
          <thead><tr><th>الخاصية</th><th>الوظيفة عند الإدخال والإرسال (<span class="ltr" dir="ltr">Submit</span>)</th></tr></thead>
          <tbody>
            <tr><td class="c-mint"><span class="eq" dir="ltr">readonly</span></td><td class="t-right">يمنع التعديل ولكن <span class="r">تُرسل قيمته مع النموذج ✓</span></td></tr>
            <tr><td class="c-rose"><span class="eq" dir="ltr">disabled</span></td><td class="t-right">يُعطّل الحقل و<span class="w">لا تُرسل قيمته أبداً ✗</span></td></tr>
            <tr><td class="c-sky"><span class="eq" dir="ltr">required / pattern</span></td><td class="t-right">إلزام التعبئة / التحقق بنمط <span class="ltr" dir="ltr">Regex</span> + <span class="eq" dir="ltr">min/max/step</span></td></tr>
            <tr><td class="c-amber"><span class="eq" dir="ltr">formmethod / formtarget</span></td><td class="t-right">تجاوز <span class="eq" dir="ltr">method</span> أو <span class="eq" dir="ltr">target</span> لزر <span class="eq" dir="ltr">submit</span> محدد</td></tr>
          </tbody>
        </table>
      </div>
    `
  },

  // ==================== PAGE 4 ====================
  {
    pageNum: 4,
    unitHeaderTitle: H_TITLE,
    unitHeaderSub: H_SUB,
    lecTag: 'HTML · جزء 4',
    lecTitle: 'مصائد الامتحان السريعة + أسئلة الامتحان (English Exam Q&A)',
    partLabel: 'المراجعة والأسئلة',
    bodyHtml: `
      <div class="span-full">
        <div class="qa-banner">High-Yield English Exam Questions &amp; Model Answers — Unit 1 (HTML5)</div>
      </div>

      <div class="col-box">
        ${qaItem(1, 'What is the purpose of &lt;!DOCTYPE html&gt;, and is it an HTML tag?', 'ليس وسماً بل <strong>إعلان لنوع المستند (<span class="ltr" dir="ltr">Document Type Declaration</span>)</strong> يوضع مرة واحدة في أول السطر ليخبر المتصفح بتفسير الصفحة وفق معيار <span class="ltr" dir="ltr">HTML5</span>، وهو غير حساس لحالة الحروف.')}
        ${qaItem(2, 'What are Empty HTML Elements? Give four examples.', 'هي عناصر لا تحتوي على محتوى داخلي ولا تحتاج وسم إغلاق، مثل: <span class="eq" dir="ltr">&lt;br&gt;</span>، <span class="eq" dir="ltr">&lt;hr&gt;</span>، <span class="eq" dir="ltr">&lt;img&gt;</span>، و<span class="eq" dir="ltr">&lt;input&gt;</span>.')}
        ${qaItem(3, 'Differentiate between Block-level elements and Inline elements with examples.', '<span class="k">Block-level</span> تبدأ على سطر جديد وتأخذ العرض الكامل مثل <span class="eq" dir="ltr">&lt;div&gt;</span> و<span class="eq" dir="ltr">&lt;p&gt;</span> و<span class="eq" dir="ltr">&lt;table&gt;</span>؛ أما <span class="r">Inline</span> فتبقى في نفس السطر وتأخذ عرض محتواها فقط مثل <span class="eq" dir="ltr">&lt;span&gt;</span> و<span class="eq" dir="ltr">&lt;a&gt;</span> و<span class="eq" dir="ltr">&lt;img&gt;</span>.')}
        ${qaItem(4, 'Where must the &lt;caption&gt; tag be placed, and what is the difference between colspan and rowspan?', 'يجب وضع <span class="eq" dir="ltr">&lt;caption&gt;</span> <strong>مباشرة بعد</strong> <span class="eq" dir="ltr">&lt;table&gt;</span>. و<span class="eq" dir="ltr">colspan</span> تدمج أعمدة أفقياً، بينما <span class="eq" dir="ltr">rowspan</span> تدمج صفوفاً عمودياً.')}
      </div>

      <div class="col-box">
        ${qaItem(5, 'What happens if you omit the name attribute from an &lt;input&gt; inside a &lt;form&gt;?', '<strong>لن تُرسل قيمة هذا الحقل إطلاقاً</strong> عند الضغط على <span class="ltr" dir="ltr">Submit</span>، لأن المتصفح يرسل فقط الحقول التي تحمل خاصية <span class="eq" dir="ltr">name</span>.')}
        ${qaItem(6, 'Compare readonly vs disabled attributes on form inputs when submitting a form.', 'كلاهما يمنع المستخدم من التعديل، لكن <span class="eq" dir="ltr">readonly</span> <strong>تُرسل قيمته</strong> مع النموذج، بينما <span class="eq" dir="ltr">disabled</span> <strong>لا تُرسل قيمته أبداً</strong>.')}
        ${qaItem(7, 'Why should method="GET" never be used to submit passwords?', 'لأن <span class="eq" dir="ltr">GET</span> تلحق البيانات كأزواج <span class="eq" dir="ltr">name=value</span> داخل رابط الـ <span class="ltr" dir="ltr">URL</span> بشكل مكشوف ومحدودة الطول (~3000 حرف)، لذا نستخدم <span class="eq" dir="ltr">POST</span> للبيانات الحساسة.')}
        ${qaItem(8, 'Write the JavaScript line that changes the text of &lt;h1 id="myHeader"&gt;Old&lt;/h1&gt; to "Done".', '<span class="eq" dir="ltr">document.getElementById("myHeader").innerHTML = "Done";</span> — لاحظ أننا نكتب اسم الـ <span class="ltr" dir="ltr">id</span> بدون علامة <span class="eq" dir="ltr">#</span>.')}
      </div>

      <div class="span-full trap-box">
        <div class="trap-title">⚠ خلاصة أهم 5 مصائد امتحانية في وحدة HTML5:</div>
        (1) القيمة الافتراضية لـ <span class="eq" dir="ltr">&lt;input&gt;</span> بدون <span class="eq" dir="ltr">type</span> هي <span class="eq" dir="ltr">text</span>، والقيمة الافتراضية لـ <span class="eq" dir="ltr">target</span> هي <span class="eq" dir="ltr">_self</span>. &nbsp;
        (2) أزرار <span class="eq" dir="ltr">radio</span> لا تمنع تعدد الاختيار إلا إذا تشاركت نفس قيمة <span class="eq" dir="ltr">name</span>. &nbsp;
        (3) المسار <span class="eq" dir="ltr">../img.png</span> يصعد مجلداً واحداً للأعلى، بينما <span class="eq" dir="ltr">/img.png</span> يبدأ من جذر الموقع. &nbsp;
        (4) <span class="eq" dir="ltr">&lt;pre&gt;</span> يحفظ المسافات والأسطر بعكس <span class="eq" dir="ltr">&lt;p&gt;</span>. &nbsp;
        (5) <span class="eq" dir="ltr">id</span> فريد لعنصر واحد، بينما <span class="eq" dir="ltr">class</span> يتكرر ويمكن دمج أكثر من كلاس بمسافة.
      </div>
    `
  }
];
