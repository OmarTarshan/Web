import { LessonCard } from '../types';

export const integrationLessons: LessonCard[] = [
  {
    id: 'int-three-ways-css',
    pillar: 'integration',
    badge: 'HTML + CSS 01',
    title: 'الطرق الثلاث لربط CSS بصفحة HTML وأولوية التطبيق',
    subtitle: 'Inline, Internal & External CSS + Cascade Priority',
    summary:
      'عندك 3 طرق تربط بيهم CSS بصفحة HTML: جوه الوسم مباشرة (Inline)، أو في `<style>` فوق (Internal)، أو في ملف `.css` منفصل (External — ودي الأفضل للمواقع الحقيقية).',
    keyPoints: [
      '**1. Inline CSS**: بتكتب `style="..."` جوه الوسم نفسه — سريع لتعديل عنصر واحد، لكنه بيلخبط الكود لو كتر.',
      '**2. Internal CSS**: بتكتب `<style>` جوه `<head>` — مناسب لصفحة واحدة بس.',
      '**3. External CSS (الأفضل والأشهر)**: بتعمل ملف `.css` مستقل وتربطه بـ `<link rel="stylesheet" href="styles.css">`؛ كده تعديل واحد في الملف بيغيّر شكل الموقع كله.',
      '**مين يكسب لو في تعارض (الأولوية)؟**: `Inline CSS` هو الأقوى ← بعده `#id` ← بعده `.class` ← بعده اسم العنصر (`p`, `h1`) ← وأخيراً افتراضي المتصفح.'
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
    liveDemo: {
      height: 102,
      html: `<p style="margin:0 0 6px;font-size:13px;font-weight:700;">1. Internal CSS (p { color: navy; })</p><p style="margin:0;font-size:13px;font-weight:700;color:crimson;">2. Inline CSS wins! (style="color: crimson;")</p>`,
      css: `p{color:navy;}`
    },
    examTip:
      'سؤال متكرر في الامتحان: لو `<p>` واخد لون أزرق في ملف خارجي وأخضر في `<style>` وأحمر في `style="color:red"`، هيظهر أنهي لون؟ **الأحمر** لأن `Inline CSS` ليه أعلى أولوية.'
  },
  {
    id: 'int-classes-ids-components',
    pillar: 'integration',
    badge: 'HTML + CSS 02',
    title: 'بناء مكونات متكررة بـ class وعناصر فريدة بـ id',
    subtitle: 'Reusable Card Components, Multiple Classes & Unique IDs',
    summary:
      'الطريقة الصح لدمج HTML وCSS إنك تدي الـ `class` للبطاقات والعناصر اللي بتتكرر (زي بطاقات المدن)، وتدي الـ `id` للعنصر الفريد اللي مش بيتكرر (زي العنوان الرئيسي).',
    keyPoints: [
      'كل بطاقات المدن بتاخد نفس الكلاس `class="city"` عشان يطلعوا بنفس الشكل، والعنوان الرئيسي بياخد `id="myHeader"`.',
      'تقدر تدي عنصر واحد أكتر من كلاس مع بعض زي `class="city featured"` عشان ياخد الشكل العام + تمييز إضافي (زي خط أخضر على الجنب).',
      'لما تكتب `span.note` في CSS فده معناه: طبّق التنسيق ده على وسوم `<span>` اللي واخدة كلاس `note` بس.'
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
      height: 196,
      html: `<h3 id="myHeader" style="margin:0 0 10px;">World Capitals</h3><div class="city featured"><strong style="font-size:15px;">Cairo</strong><p style="margin:4px 0 0;">The capital of <span class="note">Egypt</span>.</p></div><div class="city"><strong style="font-size:15px;">London</strong><p style="margin:4px 0 0;">The capital of England.</p></div>`,
      css: `#myHeader{background:#dbeafe;color:#0f172a;padding:10px;text-align:center;border-radius:8px;font-size:16px;}.city{background:#1e293b;color:#fff;padding:10px 14px;margin:8px 0;border-radius:8px;font-size:13px;}.featured{border-left:6px solid #10b981;}span.note{color:#fbbf24;font-weight:700;}`
    }
  },
  {
    id: 'int-styling-links-tables',
    pillar: 'integration',
    badge: 'HTML + CSS 03',
    title: 'تنسيق الروابط والجداول والقوائم لتتحول لمكونات حقيقية',
    subtitle: 'Link States, Clean Tables & Horizontal Navigation Bars',
    summary:
      'بشوية قواعد CSS بسيطة تقدر تحوّل الرابط العادي لزرار شيك، والقائمة `<ul>` لشريط تنقل أفقي (Navbar)، والجدول البسيط لجدول منظم يفتح النفس للقراءة.',
    keyPoints: [
      'حالات الرابط بتتكتب بالترتيب ده: `a:link` (عادي)، `a:visited` (اتفتح قبل كده)، `a:hover` (لما الماوس يقف عليه)، و`a:active` (لحظة الضغطة).',
      'عشان تحوّل رابط لزرار: ادّيله `display: inline-block; padding: 10px 18px; text-decoration: none; background-color: ...;`.',
      'عشان الجدول يطلع نضيف: اكتب `border-collapse: collapse; width: 100%;` مع `padding` للخلايا ولون خلفية مميز لـ `th`.',
      'عشان تحوّل `<ul>` لـ Navbar أفقي: شيل النقط بـ `list-style-type: none;` ورص العناصر جنب بعض بـ `display: flex; gap: 12px;`.'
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
    },
    liveDemo: {
      height: 162,
      html: `<table><tr><th>Course</th><th>Code</th></tr><tr><td>Web Development</td><td>IT 201</td></tr><tr><td>Database Systems</td><td>IT 205</td></tr></table><div style="margin-top:10px;"><a href="#" onclick="return false;" class="btn">Hover Me (a.btn)</a></div>`,
      css: `table{width:100%;border-collapse:collapse;font-size:13px;}th,td{border:1px solid #cbd5e1;padding:6px 10px;text-align:left;}th{background:#0f172a;color:#fff;}a.btn{display:inline-block;padding:7px 14px;background:#059669;color:#fff;text-decoration:none;border-radius:7px;font-size:13px;font-weight:700;}a.btn:hover{background:#047857;}`
    }
  },
  {
    id: 'int-layout-cards-forms',
    pillar: 'integration',
    badge: 'HTML + CSS 04',
    title: 'تصميم بطاقة ونموذج متكامل (Component Blueprint)',
    subtitle: 'Combining Semantic HTML Structure with Modern CSS Layout',
    summary:
      'في الامتحان العملي غالباً بيتطلب منك تبني مكون كامل يجمع HTML مع CSS (زي بطاقة تسجيل دخول). السر إنك تبني الهيكل صح الأول وبعدها تنسقه خطوة بخطوة.',
    keyPoints: [
      'ابدأ دايماً بكتابة HTML نضيف (`div` للحاوية، `h2` للعنوان، `label` و`input` و`button` للحقول).',
      'ادّي كل عنصر اسم كلاس واضح عشان تعرف تمسكه بسهولة في CSS.',
      'استخدم `box-sizing: border-box;` وحدد `width` مع `margin: 20px auto;` عشان البطاقة تيجي في نص الصفحة بالظبط.',
      'اضبط `padding` مريح و`border` واضح و`border-radius` عشان الشكل يطلع مرتب.'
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
    },
    liveDemo: {
      height: 208,
      html: `<div class="login-card"><h2 style="margin:0 0 10px;font-size:17px;">Student Login</h2><form onsubmit="event.preventDefault();"><label for="st-id" style="font-size:13px;font-weight:700;">Student ID</label><input type="text" id="st-id" placeholder="20260123" /><button type="submit">Sign In</button></form></div>`,
      css: `.login-card{width:100%;max-width:300px;margin:4px auto;padding:16px;border:2px solid #0f172a;border-radius:12px;background:#fff;}.login-card input{width:100%;padding:8px 10px;margin:6px 0 12px;border:1px solid #94a3b8;border-radius:6px;box-sizing:border-box;}.login-card button{width:100%;padding:9px;background:#059669;color:#fff;border:none;border-radius:6px;font-weight:700;cursor:pointer;}`
    }
  }
];
