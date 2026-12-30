import { CompilerChallenge, ValidationCheck, ValidationResult } from '../types';

/**
 * Helper: resolves any CSS color string (named, hex, rgb, hsl) into the
 * browser's canonical computed rgb(...) / rgba(...) string inside the iframe.
 */
function resolveColor(doc: Document, win: Window, cssColor: string): string {
  const probe = doc.createElement('span');
  probe.style.color = cssColor;
  probe.style.display = 'none';
  doc.body.appendChild(probe);
  const computed = win.getComputedStyle(probe).color;
  probe.remove();
  return computed;
}

function colorsMatch(
  doc: Document,
  win: Window,
  actualComputed: string,
  acceptedColors: string[]
): boolean {
  if (!actualComputed || actualComputed === 'rgba(0, 0, 0, 0)' || actualComputed === 'transparent') {
    return false;
  }
  const normalizedActual = actualComputed.replace(/\s+/g, '');
  return acceptedColors.some((c) => {
    const target = resolveColor(doc, win, c).replace(/\s+/g, '');
    return target === normalizedActual;
  });
}

function buildResult(checks: ValidationCheck[]): ValidationResult {
  const passedCount = checks.filter((c) => c.passed).length;
  const passed = passedCount === checks.length;
  return {
    passed,
    checks,
    summary: passed
      ? 'ممتاز! الكود يحقق جميع متطلبات التحدي بدقة.'
      : `تم استيفاء ${passedCount} من ${checks.length} متطلبات — راجع العناصر المفقودة أدناه.`
  };
}

export const compilerChallenges: CompilerChallenge[] = [
  {
    id: 'ch-01-heading-color',
    title: 'عنوان رئيسي وفقرة منسقة',
    pillar: 'integration',
    difficulty: 'مبتدئ',
    prompt:
      'أنشئ عنواناً رئيسياً `<h1>` بداخله نص (مثل `Welcome to IT 201`) وفقرة `<p>` تحتها، ثم لوّن نص الـ `<h1>` باللون الأزرق (`blue`) ووسّطه في منتصف الصفحة (`center`).',
    requirements: [
      'وجود عنصر `<h1>` يحتوي على نص غير فارغ',
      'وجود عنصر `<p>` يحتوي على نص غير فارغ',
      'لون نص `<h1>` أزرق (بأي صيغة صحيحة مثل `blue` أو `#0000ff` أو `rgb(0,0,255)`)',
      'محاذاة نص `<h1>` في المنتصف (`text-align: center`)'
    ],
    hint: 'اكتب `<h1>` و`<p>` في محرر `HTML`، ثم في محرر `CSS` اكتب قاعدة لـ `h1` تحدد `color: blue;` و`text-align: center;`.',
    htmlPlaceholder: '<!-- Write HTML here, e.g. <h1>Welcome</h1> and <p>...</p> -->',
    cssPlaceholder: '/* Write CSS here, e.g. h1 { color: blue; text-align: center; } */',
    singlePlaceholder: '<!-- Write HTML + <style>...</style> or inline style="..." here -->',
    htmlSolution: `<h1>Welcome to IT 201</h1>
<p>Learning HTML and CSS together is fun and practical.</p>`,
    cssSolution: `h1 {
  color: blue;
  text-align: center;
}`,
    validate: (doc, win) => {
      const h1 = doc.querySelector('h1');
      const p = doc.querySelector('p');
      const h1Style = h1 ? win.getComputedStyle(h1) : null;

      const checks: ValidationCheck[] = [
        {
          label: 'وجود عنصر <h1> بنص ظاهر',
          passed: Boolean(h1 && h1.textContent && h1.textContent.trim().length > 0),
          feedback: 'أضف وسم <h1> واكتب بداخله عنواناً.'
        },
        {
          label: 'وجود فقرة <p> بنص ظاهر',
          passed: Boolean(p && p.textContent && p.textContent.trim().length > 0),
          feedback: 'أضف وسم <p> واكتب بداخله نص الفقرة.'
        },
        {
          label: 'لون نص <h1> أزرق',
          passed: Boolean(
            h1Style && colorsMatch(doc, win, h1Style.color, ['blue', '#0000ff', '#1d4ed8', '#0284c7', 'royalblue', 'dodgerblue'])
          ),
          feedback: 'عيّن خاصية color للوسم h1 لتكون باللون الأزرق (مثلاً color: blue;).'
        },
        {
          label: 'توسيط نص <h1> في المنتصف',
          passed: Boolean(h1Style && h1Style.textAlign === 'center'),
          feedback: 'أضف text-align: center; للوسم h1.'
        }
      ];
      return buildResult(checks);
    }
  },
  {
    id: 'ch-02-class-card',
    title: 'بطاقة منسقة باستخدام class و Box Model',
    pillar: 'integration',
    difficulty: 'مبتدئ',
    prompt:
      'أنشئ حاوية `<div>` تحمل الكلاس `card` وبداخلها عنوان `<h2>` وفقرة `<p>`. نسّق `.card` بحد متصل (`solid border`) وحشوة داخلية (`padding`) لا تقل عن `16px` وزوايا دائرية (`border-radius`).',
    requirements: [
      'عنصر `div.card` يحتوي على `<h2>` و`<p>`',
      'إطار متصل (`border-style: solid`) بسماكة أكبر من `0`',
      'حشوة داخلية `padding` لا تقل عن `16px`',
      'زوايا دائرية `border-radius` أكبر من `0px`'
    ],
    hint: 'في `HTML` استخدم `<div class="card">...</div>`، وفي `CSS` استخدم `.card { border: 2px solid #0f172a; padding: 20px; border-radius: 12px; }`.',
    htmlPlaceholder: '<!-- Create <div class="card"> with <h2> and <p> inside -->',
    cssPlaceholder: '/* Style .card with border, padding, and border-radius */',
    singlePlaceholder: '<!-- Write <div class="card"> + <style>.card { ... }</style> -->',
    htmlSolution: `<div class="card">
  <h2>Cairo</h2>
  <p>The capital of Egypt and one of the largest cities in Africa.</p>
</div>`,
    cssSolution: `.card {
  border: 2px solid #0f172a;
  padding: 20px;
  border-radius: 12px;
  background-color: #f8fafc;
}`,
    validate: (doc, win) => {
      const card = doc.querySelector('div.card');
      const hasH2 = Boolean(card && card.querySelector('h2')?.textContent?.trim());
      const hasP = Boolean(card && card.querySelector('p')?.textContent?.trim());
      const st = card ? win.getComputedStyle(card) : null;

      const checks: ValidationCheck[] = [
        {
          label: 'وجود <div class="card"> بداخلها <h2> و <p>',
          passed: Boolean(card && hasH2 && hasP),
          feedback: 'تأكد من كتابة <div class="card"> ووضع <h2> و <p> بداخلها.'
        },
        {
          label: 'وجود إطار متصل (border solid)',
          passed: Boolean(st && st.borderTopStyle === 'solid' && parseFloat(st.borderTopWidth) > 0),
          feedback: 'أضف إطاراً متصلاً مثل border: 2px solid black; على .card.'
        },
        {
          label: 'حشوة داخلية (padding >= 16px)',
          passed: Boolean(st && parseFloat(st.paddingTop) >= 16 && parseFloat(st.paddingLeft) >= 16),
          feedback: 'اجعل padding على .card يساوي 16px أو أكثر.'
        },
        {
          label: 'زوايا دائرية (border-radius > 0)',
          passed: Boolean(st && parseFloat(st.borderTopLeftRadius) > 0),
          feedback: 'أضف border-radius (مثل 12px) لتدوير زوايا البطاقة.'
        }
      ];
      return buildResult(checks);
    }
  },
  {
    id: 'ch-03-table-colspan',
    title: 'جدول بيانات مع دمج أعمدة (colspan) و border-collapse',
    pillar: 'html',
    difficulty: 'متوسط',
    prompt:
      'ابنِ جدولاً `<table>` يحتوي على `<caption>` وصف عناوين `<th>` وخلية واحدة على الأقل تستخدم `colspan="2"`، مع صف بيانات واحد على الأقل (`<td>`). وفي `CSS` وحّد حدود الجدول بـ `border-collapse: collapse;` وضع حدوداً للخلايا.',
    requirements: [
      'جدول `<table>` يحتوي على عنوان `<caption>`',
      'وجود خلية تستخدم `colspan="2"` (أو أكبر)',
      'وجود خلايا `<th>` و`<td>` بمحتوى نصي',
      'تطبيق `border-collapse: collapse;` وحدود ظاهرة للخلايا'
    ],
    hint: 'ضع `<caption>` مباشرة بعد `<table>`، واستخدم `<th colspan="2">Courses</th>` ثم نسّق `table { border-collapse: collapse; }` و`th, td { border: 1px solid #334155; padding: 8px; }`.',
    htmlPlaceholder: '<!-- Build <table> with <caption>, <tr>, <th colspan="2">, and <td> -->',
    cssPlaceholder: '/* Style table { border-collapse: collapse; } and th, td borders */',
    singlePlaceholder: '<!-- Write <table> + <style>table { border-collapse: collapse; }</style> -->',
    htmlSolution: `<table>
  <caption>IT 201 Schedule</caption>
  <tr>
    <th>Student</th>
    <th colspan="2">Subjects</th>
  </tr>
  <tr>
    <td>Omar</td>
    <td>HTML5</td>
    <td>CSS3</td>
  </tr>
</table>`,
    cssSolution: `table {
  border-collapse: collapse;
  width: 100%;
}

th, td {
  border: 1px solid #334155;
  padding: 10px;
  text-align: left;
}`,
    validate: (doc, win) => {
      const table = doc.querySelector('table');
      const caption = table?.querySelector('caption');
      const colspanCell = table?.querySelector('[colspan]');
      const colspanVal = colspanCell ? parseInt(colspanCell.getAttribute('colspan') || '0', 10) : 0;
      const th = table?.querySelector('th');
      const td = table?.querySelector('td');
      const tblStyle = table ? win.getComputedStyle(table) : null;
      const tdStyle = td ? win.getComputedStyle(td) : null;

      const checks: ValidationCheck[] = [
        {
          label: 'وجود جدول <table> مع <caption>',
          passed: Boolean(table && caption && caption.textContent?.trim()),
          feedback: 'أضف <table> وبداخله <caption> بعنوان غير فارغ.'
        },
        {
          label: 'دمج عمودين أو أكثر بـ colspan',
          passed: Boolean(colspanCell && colspanVal >= 2),
          feedback: 'أضف الخاصية colspan="2" لإحدى خلايا <th> أو <td>.'
        },
        {
          label: 'وجود خلايا عناوين <th> وبيانات <td>',
          passed: Boolean(th?.textContent?.trim() && td?.textContent?.trim()),
          feedback: 'أضف صف عناوين <th> وصف بيانات <td>.'
        },
        {
          label: 'تطبيق border-collapse: collapse وحدود للخلايا',
          passed: Boolean(
            tblStyle?.borderCollapse === 'collapse' &&
            tdStyle &&
            tdStyle.borderTopStyle !== 'none' &&
            parseFloat(tdStyle.borderTopWidth) > 0
          ),
          feedback: 'أضف border-collapse: collapse; على table وحدوداً على th, td.'
        }
      ];
      return buildResult(checks);
    }
  },
  {
    id: 'ch-04-id-and-class',
    title: 'التمييز بين المعرّف #id والكلاس .class',
    pillar: 'integration',
    difficulty: 'متوسط',
    prompt:
      'أنشئ عنواناً فريداً `<h1 id="myHeader">` بلون خلفية فاتح وتوسيط نص، وتحته عنصرين على الأقل يحملان نفس الكلاس `city` (مثل `<h2>` أو `<div>`) بلون خلفية داكن ونص أبيض.',
    requirements: [
      'عنصر يحمل `id="myHeader"` وموسّط النص وله لون خلفية',
      'عنصران على الأقل يحملان الكلاس `city`',
      'عناصر `.city` لها لون نص أبيض ولون خلفية مميز'
    ],
    hint: 'استخدم `#myHeader { background-color: lightblue; text-align: center; }` و`.city { background-color: tomato; color: white; padding: 10px; }`.',
    htmlPlaceholder: '<!-- Add <h1 id="myHeader"> and two elements with class="city" -->',
    cssPlaceholder: '/* Style #myHeader and .city here */',
    singlePlaceholder: '<!-- Write #myHeader and .city elements + <style>...</style> -->',
    htmlSolution: `<h1 id="myHeader">My Cities</h1>
<h2 class="city">London</h2>
<h2 class="city">Paris</h2>`,
    cssSolution: `#myHeader {
  background-color: lightblue;
  color: black;
  padding: 20px;
  text-align: center;
}

.city {
  background-color: tomato;
  color: white;
  padding: 12px;
  margin-top: 8px;
}`,
    validate: (doc, win) => {
      const header = doc.getElementById('myHeader');
      const cities = Array.from(doc.querySelectorAll('.city'));
      const hStyle = header ? win.getComputedStyle(header) : null;
      const firstCityStyle = cities[0] ? win.getComputedStyle(cities[0]) : null;

      const hasBg = (st: CSSStyleDeclaration | null) =>
        Boolean(st && st.backgroundColor && st.backgroundColor !== 'rgba(0, 0, 0, 0)' && st.backgroundColor !== 'transparent');

      const checks: ValidationCheck[] = [
        {
          label: 'وجود عنصر id="myHeader" بتوسيط وخلفية',
          passed: Boolean(header && hStyle?.textAlign === 'center' && hasBg(hStyle)),
          feedback: 'أضف عنصراً بـ id="myHeader" ونسّقه بـ text-align: center ولون background-color.'
        },
        {
          label: 'وجود عنصرين على الأقل بالكلاس .city',
          passed: cities.length >= 2,
          feedback: 'أنشئ عنصرين على الأقل يحملان class="city".'
        },
        {
          label: 'لون النص أبيض مع خلفية لعناصر .city',
          passed: Boolean(
            firstCityStyle &&
            hasBg(firstCityStyle) &&
            colorsMatch(doc, win, firstCityStyle.color, ['white', '#ffffff', '#fff', 'rgb(255,255,255)'])
          ),
          feedback: 'اجعل .city لها color: white; و background-color واضح.'
        }
      ];
      return buildResult(checks);
    }
  },
  {
    id: 'ch-05-center-box',
    title: 'توسيط صندوق كتلي باستخدام width و margin: auto',
    pillar: 'css',
    difficulty: 'متوسط',
    prompt:
      'أنشئ `<div class="box">` بداخله نص، وحدد له عرضاً ثابتاً (`width` بين `200px` و`500px`) ووسّطه أفقياً داخل الصفحة باستخدام `margin: auto`، مع خلفية بلون شفاف باستخدام `rgba(...)`.',
    requirements: [
      'عنصر `<div class="box">` يحتوي على نص',
      'عرض محدد بين `200px` و`500px`',
      'توسيط أفقي تلقائي (الهامش الأيمن يساوي الهامش الأيسر وأكبر من `0`)',
      'خلفية شبه شفافة باستخدام `rgba` (قيمة alpha أقل من 1 وأكبر من 0)'
    ],
    hint: 'استخدم `.box { width: 320px; margin: 20px auto; padding: 16px; background-color: rgba(12, 120, 55, 0.3); }`.',
    htmlPlaceholder: '<!-- Add <div class="box">Centered Box</div> -->',
    cssPlaceholder: '/* Set width, margin: auto, and background-color: rgba(...) */',
    singlePlaceholder: '<!-- Write <div class="box"> + <style>.box { width: ...; margin: auto; }</style> -->',
    htmlSolution: `<div class="box">
  Centered Box with RGBA Transparency
</div>`,
    cssSolution: `.box {
  width: 320px;
  margin: 24px auto;
  padding: 20px;
  background-color: rgba(12, 120, 55, 0.3);
  border: 2px solid green;
  text-align: center;
}`,
    validate: (doc, win) => {
      const box = doc.querySelector('div.box') as HTMLElement | null;
      const st = box ? win.getComputedStyle(box) : null;
      const width = st ? parseFloat(st.width) : 0;
      const ml = st ? parseFloat(st.marginLeft) : 0;
      const mr = st ? parseFloat(st.marginRight) : 0;
      const isCentered = ml > 5 && mr > 5 && Math.abs(ml - mr) < 4;

      const bg = st?.backgroundColor || '';
      const rgbaMatch = bg.match(/rgba\([^,]+,[^,]+,[^,]+,\s*([0-9.]+)\)/);
      const isSemiTransparent = Boolean(rgbaMatch && parseFloat(rgbaMatch[1]) > 0 && parseFloat(rgbaMatch[1]) < 1);

      const checks: ValidationCheck[] = [
        {
          label: 'وجود <div class="box"> بمحتوى نصي',
          passed: Boolean(box && box.textContent?.trim()),
          feedback: 'أضف <div class="box"> واكتب نصاً بداخلها.'
        },
        {
          label: 'تحديد عرض (width بين 200px و 500px)',
          passed: width >= 200 && width <= 500,
          feedback: 'حدد width بين 200px و 500px (مثلاً width: 320px;).'
        },
        {
          label: 'توسيط الصندوق أفقياً بـ margin: auto',
          passed: isCentered,
          feedback: 'أضف margin: 20px auto; (أو margin-left: auto; margin-right: auto;).'
        },
        {
          label: 'استخدام خلفية شفافة rgba(...)',
          passed: isSemiTransparent,
          feedback: 'استخدم rgba(r, g, b, alpha) بقيمة alpha بين 0.1 و 0.9 مثل rgba(12, 120, 55, 0.3).'
        }
      ];
      return buildResult(checks);
    }
  },
  {
    id: 'ch-06-registration-form',
    title: 'نموذج تسجيل بخصائص HTML5 الإجبارية',
    pillar: 'html',
    difficulty: 'امتحاني',
    prompt:
      'ابنِ نموذجاً `<form>` يحتوي على: حقل بريد إلكتروني (`type="email"`) إجباري (`required`) وله خاصية `name`، وحقل كلمة مرور (`type="password"`) إجباري، وزر إرسال (`type="submit"`).',
    requirements: [
      'وجود عنصر `<form>`',
      'حقل `<input type="email" required name="...">`',
      'حقل `<input type="password" required>`',
      'زر إرسال (`<button type="submit">` أو `<input type="submit">`)'
    ],
    hint: 'تذكّر وضع خاصية `required` و`name` على حقول الإدخال داخل `<form>`.',
    htmlPlaceholder: '<!-- Build <form> with email (required + name), password (required), and submit button -->',
    cssPlaceholder: '/* Optional: style form, input, and button */',
    singlePlaceholder: '<!-- Write <form> with inputs and optional <style>...</style> -->',
    htmlSolution: `<form action="/submit" method="post">
  <label for="em">Email:</label>
  <input type="email" id="em" name="email" placeholder="student@uni.edu" required>

  <label for="pw">Password:</label>
  <input type="password" id="pw" name="password" required>

  <button type="submit">Register</button>
</form>`,
    cssSolution: `form {
  max-width: 340px;
  padding: 16px;
  border: 2px solid #0f172a;
  border-radius: 10px;
}

input {
  display: block;
  width: 100%;
  padding: 8px;
  margin: 6px 0 12px;
  box-sizing: border-box;
}`,
    validate: (doc) => {
      const form = doc.querySelector('form');
      const email = form?.querySelector('input[type="email"]') as HTMLInputElement | null;
      const pass = form?.querySelector('input[type="password"]') as HTMLInputElement | null;
      const submit = form?.querySelector('button[type="submit"], input[type="submit"], button:not([type])');

      const checks: ValidationCheck[] = [
        {
          label: 'وجود عنصر <form>',
          passed: Boolean(form),
          feedback: 'ضع الحقول داخل وسم <form>.'
        },
        {
          label: 'حقل email إجباري (required) مع خاصية name',
          passed: Boolean(email && email.required && email.getAttribute('name')?.trim()),
          feedback: 'أضف <input type="email" name="email" required>.'
        },
        {
          label: 'حقل password إجباري (required)',
          passed: Boolean(pass && pass.required),
          feedback: 'أضف <input type="password" name="password" required>.'
        },
        {
          label: 'وجود زر إرسال (submit)',
          passed: Boolean(submit),
          feedback: 'أضف <button type="submit"> أو <input type="submit">.'
        }
      ];
      return buildResult(checks);
    }
  },
  {
    id: 'ch-07-link-button-nav',
    title: 'قائمة روابط أفقية منسقة بدون خطوط تحتية',
    pillar: 'integration',
    difficulty: 'امتحاني',
    prompt:
      'أنشئ قائمة غير مرتبة `<ul>` تحتوي على 3 روابط `<a>` على الأقل. وفي `CSS` أزل النقاط من القائمة (`list-style-type: none`) وأزل الخط السفلي من الروابط (`text-decoration: none`) واجعل القائمة تعرض العناصر أفقياً (`display: flex`).',
    requirements: [
      'قائمة `<ul>` بها 3 عناصر `<li>` تحتوي روابط `<a href="...">`',
      'إزالة النقاط (`list-style-type: none`) من `ul`',
      'عرض القائمة أفقياً (`display: flex`)',
      'إزالة الخط السفلي (`text-decoration: none`) من الروابط `a`'
    ],
    hint: 'نسّق `ul { list-style-type: none; display: flex; gap: 12px; }` و`a { text-decoration: none; }`.',
    htmlPlaceholder: '<!-- Create <ul> containing at least 3 <li><a href="#">...</a></li> items -->',
    cssPlaceholder: '/* Style ul (list-style-type: none; display: flex;) and a (text-decoration: none;) */',
    singlePlaceholder: '<!-- Write <ul> nav links + <style>ul { display: flex; ... }</style> -->',
    htmlSolution: `<ul class="nav">
  <li><a href="#home">Home</a></li>
  <li><a href="#courses">Courses</a></li>
  <li><a href="#contact">Contact</a></li>
</ul>`,
    cssSolution: `ul {
  list-style-type: none;
  display: flex;
  gap: 12px;
  padding: 12px;
  background-color: #0f172a;
  border-radius: 8px;
}

a {
  text-decoration: none;
  color: white;
  font-weight: bold;
}`,
    validate: (doc, win) => {
      const ul = doc.querySelector('ul');
      const links = Array.from(doc.querySelectorAll('ul li a'));
      const ulStyle = ul ? win.getComputedStyle(ul) : null;
      const aStyle = links[0] ? win.getComputedStyle(links[0]) : null;

      const checks: ValidationCheck[] = [
        {
          label: 'وجود قائمة <ul> تحتوي 3 روابط <a> على الأقل',
          passed: Boolean(ul && links.length >= 3),
          feedback: 'أضف <ul> وبداخلها 3 عناصر <li> بداخل كل منها <a href="...">.'
        },
        {
          label: 'إزالة نقاط القائمة (list-style-type: none)',
          passed: Boolean(ulStyle && ulStyle.listStyleType === 'none'),
          feedback: 'أضف list-style-type: none; على ul.'
        },
        {
          label: 'عرض القائمة أفقياً (display: flex)',
          passed: Boolean(ulStyle && ulStyle.display === 'flex'),
          feedback: 'أضف display: flex; على ul.'
        },
        {
          label: 'إزالة الخط السفلي من الروابط (text-decoration: none)',
          passed: Boolean(aStyle && aStyle.textDecorationLine === 'none'),
          feedback: 'أضف text-decoration: none; على الروابط a.'
        }
      ];
      return buildResult(checks);
    }
  },
  {
    id: 'ch-08-dom-getelementbyid',
    title: 'تغيير نص عنصر بـ id و document.getElementById',
    pillar: 'html',
    difficulty: 'امتحاني',
    prompt:
      'أنشئ عنواناً `<h2 id="msg">Before Click</h2>` وزراً `<button>` يغيّر نص العنوان عند الضغط عليه باستخدام `onclick` و`document.getElementById("msg").innerHTML`.',
    requirements: [
      'وجود عنصر يحمل `id="msg"` بنص مبدئي',
      'وجود زر `<button>` يرتبط بحدث `onclick`',
      'عند النقر على الزر يتغير نص العنصر `#msg` فعلياً داخل الصفحة'
    ],
    hint: 'يمكنك كتابة `<button onclick="changeText()">Click</button>` مع `<script>function changeText(){ document.getElementById("msg").innerHTML = "Changed!"; }</script>`.',
    htmlPlaceholder: '<!-- Add <h2 id="msg">Before</h2>, <button onclick="...">, and <script> -->',
    cssPlaceholder: '/* Optional: style the heading and button */',
    singlePlaceholder: '<!-- Write <h2 id="msg">, <button onclick="...">, <script>, and optional <style> -->',
    htmlSolution: `<h2 id="msg">Hello Student!</h2>
<button type="button" onclick="changeMsg()">Update Text</button>

<script>
function changeMsg() {
  document.getElementById("msg").innerHTML = "Have a nice day!";
}
</script>`,
    cssSolution: `button {
  padding: 10px 18px;
  background-color: #4f46e5;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}`,
    validate: (doc) => {
      const msg = doc.getElementById('msg');
      const btn = doc.querySelector('button') as HTMLButtonElement | null;
      const before = msg?.textContent?.trim() || '';
      let changedOnClick = false;

      if (msg && btn && before) {
        try {
          btn.click();
          const after = msg.textContent?.trim() || '';
          changedOnClick = after !== '' && after !== before;
        } catch {
          changedOnClick = false;
        }
      }

      const checks: ValidationCheck[] = [
        {
          label: 'وجود عنصر id="msg" بنص مبدئي',
          passed: Boolean(msg && before.length > 0),
          feedback: 'أضف عنصراً مثل <h2 id="msg">Before</h2>.'
        },
        {
          label: 'وجود زر <button>',
          passed: Boolean(btn),
          feedback: 'أضف زر <button> مع خاصية onclick.'
        },
        {
          label: 'تغيّر نص #msg فعلياً عند الضغط على الزر',
          passed: changedOnClick,
          feedback: 'اربط الزر بـ onclick واستخدم document.getElementById("msg").innerHTML = "..." لتغيير النص.'
        }
      ];
      return buildResult(checks);
    }
  }
];
