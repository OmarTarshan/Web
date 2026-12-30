import { LessonCard } from '../types';

export const integrationLessons: LessonCard[] = [
  {
    id: 'int-three-ways-css',
    pillar: 'integration',
    badge: 'HTML + CSS 01',
    title: 'الطرق الثلاث لربط CSS بصفحة HTML وأولوية التطبيق',
    subtitle: 'Inline, Internal & External CSS + Cascade Priority',
    summary:
      'يمكن إضافة قواعد `CSS` إلى مستند `HTML` بثلاث طرق مختلفة؛ فهم الفرق بينها وأولوية التطبيق (`Cascading Order`) أساسي لبناء مواقع منظمة وسهلة الصيانة.',
    keyPoints: [
      '**1. التنسيق السطري (`Inline CSS`)**: عبر خاصية `style="..."` داخل وسم العنصر مباشرة — يفيد لتعديل عنصر واحد فقط لكنه يخلط الشكل بالمحتوى ويصعّب الصيانة.',
      '**2. التنسيق الداخلي (`Internal CSS`)**: داخل وسم `<style>` في قسم `<head>` — يفيد لصفحة واحدة مستقلة أو لتجاوز تنسيق خارجي في صفحة معينة.',
      '**3. التنسيق الخارجي (`External CSS` — الأفضل والأشهر)**: بملف منفصل امتداده `.css` (لا يحتوي أي وسوم `HTML`) ويُربط داخل `<head>` عبر `<link rel="stylesheet" href="styles.css">`؛ فيتيح تعديل تصميم الموقع كله من ملف واحد.',
      '**ترتيب الأولوية (`Cascade & Specificity`)**: `Inline CSS` هو الأقوى ← يليه محدد `#id` ← ثم `.class` ← ثم محدد العنصر (`p`, `h1`) ← وأخيراً الإعدادات الافتراضية للمتصفح.'
    ],
    codeExample: {
      lang: 'html',
      title: 'مقارنة عملية بين External و Internal و Inline',
      code: `<!DOCTYPE html>
<html>
<head>
  <!-- 1. External CSS (مفضل للمواقع متعددة الصفحات) -->
  <link rel="stylesheet" href="styles.css">

  <!-- 2. Internal CSS (لتخصيص هذه الصفحة فقط) -->
  <style>
    p { color: navy; }
  </style>
</head>
<body>
  <!-- 3. Inline CSS (أعلى أولوية لهذا العنصر فقط) -->
  <p style="color: crimson;">This paragraph overrides internal &amp; external CSS!</p>
</body>
</html>`
    },
    examTip:
      'سؤال متكرر في الامتحان: إذا كان لوسم `<p>` لون `blue` في ملف خارجي ولون `green` في `<style>` داخلي ولون `red` في `style="color:red"` سطري، فما اللون الذي سيظهر؟ الإجابة: `red` لأن `Inline CSS` له أعلى أولوية.'
  },
  {
    id: 'int-classes-ids-components',
    pillar: 'integration',
    badge: 'HTML + CSS 02',
    title: 'بناء مكونات متكررة بـ class وعناصر فريدة بـ id',
    subtitle: 'Reusable Card Components, Multiple Classes & Unique IDs',
    summary:
      'الدمج الاحترافي بين `HTML` و`CSS` يعتمد على فصل الهيكل الدلالي (`div`, `h2`, `p`, `span`) عن التنسيق باستخدام `class` للمكونات المتكررة و`id` للعناصر الفريدة.',
    keyPoints: [
      'يمكن لمجموعة بطاقات متشابهة أن تشترك في نفس الكلاس مثل `class="city"`، بينما يأخذ العنوان الرئيسي `id="myHeader"` لتنسيق فريد.',
      'يمكن إعطاء العنصر أكثر من كلاس في نفس الوقت (`class="city featured"`) لدمج التنسيق العام مع تنسيق تمييز إضافي.',
      'تخصيص كلاس لعنصر محدد مثل `span.note` يطبّق التنسيق فقط على وسوم `<span>` التي تحمل الكلاس `note` دون غيرها.'
    ],
    codeExample: {
      lang: 'html',
      title: 'هيكل HTML باستخدام id وكلاسات متعددة',
      code: `<h1 id="myHeader">World Capitals</h1>

<div class="city featured">
  <h2>Cairo</h2>
  <p>The capital of <span class="note">Egypt</span>.</p>
</div>

<div class="city">
  <h2>London</h2>
  <p>The capital of England.</p>
</div>`
    },
    extraCode: {
      lang: 'css',
      title: 'ملف CSS المرافق لتنسيق المكونات',
      code: `#myHeader {
  background-color: #dbeafe;
  color: #0f172a;
  padding: 24px;
  text-align: center;
}

.city {
  background-color: #1e293b;
  color: #ffffff;
  padding: 16px;
  margin: 14px 0;
  border-radius: 10px;
}

.featured {
  border-left: 6px solid #10b981;
}

span.note {
  color: #fbbf24;
  font-weight: bold;
}`
    },
    liveDemo: {
      height: 185,
      html: `<h3 id="myHeader" style="margin:0 0 10px;">World Capitals</h3><div class="city featured"><strong>Cairo</strong> — Capital of <span class="note">Egypt</span></div><div class="city"><strong>London</strong> — Capital of England</div>`,
      css: `#myHeader{background:#dbeafe;color:#0f172a;padding:10px;text-align:center;border-radius:8px;font-size:15px;}.city{background:#1e293b;color:#fff;padding:10px 12px;margin:8px 0;border-radius:8px;font-size:13px;}.featured{border-left:5px solid #10b981;}span.note{color:#fbbf24;font-weight:700;}`
    }
  },
  {
    id: 'int-styling-links-tables',
    pillar: 'integration',
    badge: 'HTML + CSS 03',
    title: 'تنسيق الروابط والجداول والقوائم لتتحول لمكونات حقيقية',
    subtitle: 'Link States, Clean Tables & Horizontal Navigation Bars',
    summary:
      'باستخدام `CSS` يمكن تحويل الروابط العادية إلى أزرار، والقائمة غير المرتبة `<ul>` إلى شريط تنقل أفقي (`Navbar`)، والجدول العادي إلى جدول منظم سهل القراءة.',
    keyPoints: [
      'حالات الرابط (`Pseudo-classes`) بالترتيب الصحيح: `a:link` (عادي)، `a:visited` (تمت زيارته)، `a:hover` (عند مرور الماوس)، `a:active` (أثناء الضغط).',
      'لتحويل رابط إلى زر نضيف `display: inline-block; padding: 10px 18px; text-decoration: none; background-color: ...;`.',
      'لجعل الجدول احترافياً: `border-collapse: collapse; width: 100%;` مع `padding` للخلايا وتلوين الصفوف الزوجية بـ `tr:nth-child(even)`.',
      'لتحويل `<ul>` إلى شريط تنقل: نزيل النقاط بـ `list-style-type: none;` ونستخدم `display: flex; gap: 12px;` أو `display: inline-block;`.'
    ],
    codeExample: {
      lang: 'css',
      title: 'تنسيق جدول احترافي وأزرار روابط',
      code: `table {
  width: 100%;
  border-collapse: collapse;
}

th, td {
  border: 1px solid #cbd5e1;
  padding: 10px 14px;
  text-align: left;
}

th {
  background-color: #0f172a;
  color: white;
}

a.btn {
  display: inline-block;
  padding: 10px 18px;
  background-color: #059669;
  color: white;
  text-decoration: none;
  border-radius: 8px;
}

a.btn:hover {
  background-color: #047857;
}`
    }
  },
  {
    id: 'int-layout-cards-forms',
    pillar: 'integration',
    badge: 'HTML + CSS 04',
    title: 'تصميم بطاقة ونموذج متكامل (Component Blueprint)',
    subtitle: 'Combining Semantic HTML Structure with Modern CSS Layout',
    summary:
      'في الامتحان العملي غالباً ما يُطلب منك بناء عنصر كامل يجمع بين `HTML` و`CSS` مثل بطاقة طالب (`Profile Card`) أو نموذج تسجيل منسق بحدود وحشوات وألوان واضحة.',
    keyPoints: [
      'ابدأ دائماً بكتابة هيكل `HTML` النظيف أولاً (`div` للحاوية، `h2` للعنوان، `p` للوصف، `label` و`input` و`button` للنماذج).',
      'أعطِ كل عنصر كلاس أو معرّف واضح (`card`, `btn-submit`, `form-box`).',
      'طبّق `box-sizing: border-box;` وحدد `width` مع `margin: 20px auto;` لتوسيط البطاقة أو النموذج في الصفحة.',
      'أضف `padding` مريح وحدود `border` مع `border-radius` وتباين ألوان واضح بين النص والخلفية.'
    ],
    codeExample: {
      lang: 'html',
      title: 'بطاقة تسجيل دخول جاهزة للتنفيذ',
      code: `<div class="login-card">
  <h2>Student Login</h2>
  <form>
    <label for="st-id">Student ID</label>
    <input type="text" id="st-id" name="studentId" placeholder="20260123" required>
    <button type="submit">Sign In</button>
  </form>
</div>`
    },
    extraCode: {
      lang: 'css',
      title: 'تنسيق بطاقة تسجيل الدخول',
      code: `.login-card {
  width: 340px;
  margin: 24px auto;
  padding: 20px;
  border: 2px solid #0f172a;
  border-radius: 12px;
  background-color: #ffffff;
}

.login-card input {
  width: 100%;
  padding: 10px;
  margin: 8px 0 14px;
  border: 1px solid #94a3b8;
  border-radius: 6px;
  box-sizing: border-box;
}

.login-card button {
  width: 100%;
  padding: 10px;
  background-color: #059669;
  color: #ffffff;
  border: none;
  border-radius: 6px;
  font-weight: bold;
}`
    }
  }
];
