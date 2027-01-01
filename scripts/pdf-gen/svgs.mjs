// Custom crisp inline SVG diagrams for IT 201 (HTML, CSS, Integration, ASP.NET)
// All SVGs enforce LTR coordinates with clean spacing and zero overlapping labels.

export const SVG_HTML_DOM_TREE = `
<svg viewBox="0 0 700 142" width="680" xmlns="http://www.w3.org/2000/svg" style="font-family:'Segoe UI',sans-serif">
  <defs>
    <marker id="arrD" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L10,5 L0,9 z" fill="#0b3b5b"/></marker>
  </defs>
  <!-- Left: HTML Document Anatomy -->
  <rect x="4" y="4" width="265" height="134" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="136" y="19" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0b3b5b">HTML5 Document Anatomy</text>
  <rect x="16" y="26" width="241" height="17" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
  <text x="136" y="38" text-anchor="middle" font-size="8.6" font-family="Consolas,monospace" font-weight="800" fill="#92400e">&lt;!DOCTYPE html&gt; (Declaration)</text>
  <rect x="16" y="47" width="241" height="84" rx="6" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/>
  <text x="24" y="59" font-size="8.5" font-family="Consolas,monospace" font-weight="800" fill="#1e3a8a">&lt;html lang="en"&gt;</text>
  <rect x="26" y="64" width="221" height="24" rx="5" fill="#ccfbf1" stroke="#0f766e" stroke-width="1.2"/>
  <text x="136" y="79" text-anchor="middle" font-size="8.3" font-family="Consolas,monospace" font-weight="800" fill="#115e59">&lt;head&gt; &lt;meta&gt; &lt;title&gt; &lt;link&gt; &lt;/head&gt;</text>
  <rect x="26" y="93" width="221" height="32" rx="5" fill="#ffe4e6" stroke="#be123c" stroke-width="1.2"/>
  <text x="136" y="106" text-anchor="middle" font-size="8.3" font-family="Consolas,monospace" font-weight="800" fill="#881337">&lt;body&gt; Visible Content &lt;/body&gt;</text>
  <text x="136" y="119" text-anchor="middle" font-size="7.6" fill="#9f1239">Headings, Paragraphs, Links, Tables, Forms</text>

  <!-- Right: DOM Tree -->
  <rect x="280" y="4" width="416" height="134" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="488" y="19" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0b3b5b">HTML DOM Tree Structure</text>

  <!-- Root: Document -->
  <rect x="444" y="25" width="88" height="20" rx="5" fill="#0f2942"/>
  <text x="488" y="38.5" text-anchor="middle" font-size="8.6" font-weight="800" fill="#fde047">Document</text>
  <line x1="488" y1="45" x2="488" y2="55" stroke="#0b3b5b" stroke-width="1.5" marker-end="url(#arrD)"/>

  <!-- <html> -->
  <rect x="453" y="56" width="70" height="19" rx="5" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.3"/>
  <text x="488" y="69" text-anchor="middle" font-size="8.5" font-family="Consolas,monospace" font-weight="800" fill="#1e3a8a">&lt;html&gt;</text>

  <!-- Branches to <head> and <body> -->
  <line x1="468" y1="75" x2="365" y2="88" stroke="#0b3b5b" stroke-width="1.4" marker-end="url(#arrD)"/>
  <line x1="508" y1="75" x2="585" y2="88" stroke="#0b3b5b" stroke-width="1.4" marker-end="url(#arrD)"/>

  <!-- <head> -->
  <rect x="330" y="89" width="70" height="19" rx="5" fill="#ccfbf1" stroke="#0f766e" stroke-width="1.3"/>
  <text x="365" y="102" text-anchor="middle" font-size="8.5" font-family="Consolas,monospace" font-weight="800" fill="#115e59">&lt;head&gt;</text>
  <line x1="348" y1="108" x2="322" y2="117" stroke="#0f766e" stroke-width="1.2"/>
  <line x1="382" y1="108" x2="405" y2="117" stroke="#0f766e" stroke-width="1.2"/>
  <rect x="290" y="117" width="62" height="16" rx="4" fill="#f0fdfa" stroke="#0d9488"/>
  <text x="321" y="128" text-anchor="middle" font-size="7.8" font-family="Consolas,monospace" font-weight="700" fill="#0f766e">&lt;title&gt;</text>
  <rect x="374" y="117" width="62" height="16" rx="4" fill="#f0fdfa" stroke="#0d9488"/>
  <text x="405" y="128" text-anchor="middle" font-size="7.8" font-family="Consolas,monospace" font-weight="700" fill="#0f766e">&lt;meta&gt;</text>

  <!-- <body> -->
  <rect x="550" y="89" width="70" height="19" rx="5" fill="#ffe4e6" stroke="#be123c" stroke-width="1.3"/>
  <text x="585" y="102" text-anchor="middle" font-size="8.5" font-family="Consolas,monospace" font-weight="800" fill="#881337">&lt;body&gt;</text>
  <line x1="560" y1="108" x2="488" y2="117" stroke="#be123c" stroke-width="1.2"/>
  <line x1="585" y1="108" x2="585" y2="117" stroke="#be123c" stroke-width="1.2"/>
  <line x1="610" y1="108" x2="658" y2="117" stroke="#be123c" stroke-width="1.2"/>
  <rect x="450" y="117" width="78" height="16" rx="4" fill="#fef3c7" stroke="#d97706"/>
  <text x="489" y="128" text-anchor="middle" font-size="7.5" font-family="Consolas,monospace" font-weight="700" fill="#92400e">&lt;h1 id=".."&gt;</text>
  <rect x="540" y="117" width="78" height="16" rx="4" fill="#fff1f2" stroke="#e11d48"/>
  <text x="579" y="128" text-anchor="middle" font-size="7.5" font-family="Consolas,monospace" font-weight="700" fill="#9f1239">&lt;p&gt; / &lt;a&gt;</text>
  <rect x="626" y="117" width="62" height="16" rx="4" fill="#fff1f2" stroke="#e11d48"/>
  <text x="657" y="128" text-anchor="middle" font-size="7.5" font-family="Consolas,monospace" font-weight="700" fill="#9f1239">&lt;form&gt;</text>
</svg>`;

export const SVG_HTML_BLOCK_INLINE = `
<svg viewBox="0 0 700 112" width="680" xmlns="http://www.w3.org/2000/svg" style="font-family:'Segoe UI',sans-serif">
  <!-- Left: Block-level -->
  <rect x="4" y="4" width="338" height="104" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="173" y="19" text-anchor="middle" font-size="10" font-weight="800" fill="#0b3b5b">Block-Level Elements (Full Width, New Line)</text>
  <rect x="18" y="27" width="310" height="22" rx="5" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.3"/>
  <text x="173" y="41.5" text-anchor="middle" font-size="8.6" font-family="Consolas,monospace" font-weight="800" fill="#1e3a8a">&lt;div&gt; / &lt;h1&gt; — takes 100% width</text>
  <rect x="18" y="54" width="310" height="22" rx="5" fill="#ccfbf1" stroke="#0f766e" stroke-width="1.3"/>
  <text x="173" y="68.5" text-anchor="middle" font-size="8.6" font-family="Consolas,monospace" font-weight="800" fill="#115e59">&lt;p&gt; / &lt;table&gt; / &lt;ul&gt; — starts on a new line</text>
  <text x="173" y="96" text-anchor="middle" font-size="8" font-weight="700" fill="#475569">Examples: &lt;div&gt;, &lt;p&gt;, &lt;h1&gt;–&lt;h6&gt;, &lt;table&gt;, &lt;ul&gt;, &lt;ol&gt;, &lt;form&gt;</text>

  <!-- Right: Inline -->
  <rect x="358" y="4" width="338" height="104" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="527" y="19" text-anchor="middle" font-size="10" font-weight="800" fill="#be123c">Inline Elements (Content Width, Same Line)</text>
  <rect x="372" y="34" width="310" height="36" rx="5" fill="#f8fafc" stroke="#94a3b8" stroke-dasharray="4 3"/>
  <rect x="380" y="41" width="76" height="22" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="1.3"/>
  <text x="418" y="55.5" text-anchor="middle" font-size="8.4" font-family="Consolas,monospace" font-weight="800" fill="#92400e">&lt;span&gt;</text>
  <rect x="464" y="41" width="66" height="22" rx="4" fill="#ffe4e6" stroke="#be123c" stroke-width="1.3"/>
  <text x="497" y="55.5" text-anchor="middle" font-size="8.4" font-family="Consolas,monospace" font-weight="800" fill="#881337">&lt;a&gt;</text>
  <rect x="538" y="41" width="68" height="22" rx="4" fill="#dcfce7" stroke="#15803d" stroke-width="1.3"/>
  <text x="572" y="55.5" text-anchor="middle" font-size="8.4" font-family="Consolas,monospace" font-weight="800" fill="#14532d">&lt;img&gt;</text>
  <rect x="614" y="41" width="60" height="22" rx="4" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.3"/>
  <text x="644" y="55.5" text-anchor="middle" font-size="8.4" font-family="Consolas,monospace" font-weight="800" fill="#0c4a6e">&lt;b&gt;</text>
  <text x="527" y="96" text-anchor="middle" font-size="8" font-weight="700" fill="#475569">Examples: &lt;span&gt;, &lt;a&gt;, &lt;img&gt;, &lt;b&gt;, &lt;strong&gt;, &lt;input&gt;, &lt;label&gt;</text>
</svg>`;

export const SVG_CSS_BOX_MODEL = `
<svg viewBox="0 0 700 150" width="680" xmlns="http://www.w3.org/2000/svg" style="font-family:'Segoe UI',sans-serif">
  <!-- Left: 4 Concentric Layers -->
  <rect x="4" y="4" width="388" height="142" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="198" y="18" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0b3b5b">CSS Box Model (Outer → Inner)</text>

  <!-- Margin -->
  <rect x="24" y="24" width="348" height="114" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5" stroke-dasharray="5 3"/>
  <text x="198" y="36" text-anchor="middle" font-size="8.6" font-weight="800" fill="#92400e">MARGIN (Transparent outer space between elements)</text>

  <!-- Border -->
  <rect x="52" y="42" width="292" height="84" rx="7" fill="#ffe4e6" stroke="#be123c" stroke-width="2.2"/>
  <text x="198" y="54" text-anchor="middle" font-size="8.5" font-weight="800" fill="#881337">BORDER (width + style + color)</text>

  <!-- Padding -->
  <rect x="82" y="60" width="232" height="54" rx="6" fill="#ccfbf1" stroke="#0f766e" stroke-width="1.5"/>
  <text x="198" y="72" text-anchor="middle" font-size="8.4" font-weight="800" fill="#115e59">PADDING (Inner space — shares background-color)</text>

  <!-- Content -->
  <rect x="118" y="78" width="160" height="28" rx="5" fill="#0f2942"/>
  <text x="198" y="95.5" text-anchor="middle" font-size="9" font-weight="800" fill="#fde047">CONTENT (width × height)</text>

  <!-- Right: box-sizing comparison -->
  <rect x="404" y="4" width="292" height="142" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="550" y="19" text-anchor="middle" font-size="10" font-weight="800" fill="#0b3b5b">box-sizing &amp; Centering Rule</text>

  <rect x="418" y="28" width="264" height="36" rx="6" fill="#fff1f2" stroke="#e11d48" stroke-width="1.2"/>
  <text x="550" y="42" text-anchor="middle" font-size="8.5" font-family="Consolas,monospace" font-weight="800" fill="#9f1239">content-box (default)</text>
  <text x="550" y="56" text-anchor="middle" font-size="8" font-weight="700" fill="#475569">Total W = width + 2×padding + 2×border</text>

  <rect x="418" y="70" width="264" height="36" rx="6" fill="#dcfce7" stroke="#15803d" stroke-width="1.3"/>
  <text x="550" y="84" text-anchor="middle" font-size="8.5" font-family="Consolas,monospace" font-weight="800" fill="#14532d">border-box (recommended)</text>
  <text x="550" y="98" text-anchor="middle" font-size="8" font-weight="700" fill="#14532d">Total W = width (includes padding + border)</text>

  <rect x="418" y="112" width="264" height="26" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.2"/>
  <text x="550" y="128.5" text-anchor="middle" font-size="8.3" font-family="Consolas,monospace" font-weight="800" fill="#0c4a6e">Center Block: width: 500px; margin: 0 auto;</text>
</svg>`;

export const SVG_CSS_FLEXBOX = `
<svg viewBox="0 0 700 124" width="680" xmlns="http://www.w3.org/2000/svg" style="font-family:'Segoe UI',sans-serif">
  <defs>
    <marker id="arF" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L10,5 L0,9 z" fill="#be123c"/></marker>
    <marker id="arF2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L10,5 L0,9 z" fill="#0f766e"/></marker>
  </defs>
  <!-- Left: Flex Axes -->
  <rect x="4" y="4" width="336" height="116" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="172" y="18" text-anchor="middle" font-size="9.8" font-weight="800" fill="#0b3b5b">Flex Container: Main Axis vs Cross Axis</text>
  <rect x="34" y="28" width="286" height="72" rx="7" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/>
  <!-- Main axis arrow -->
  <line x1="46" y1="38" x2="306" y2="38" stroke="#be123c" stroke-width="1.6" marker-end="url(#arF)"/>
  <text x="176" y="34" text-anchor="middle" font-size="7.8" font-weight="800" fill="#be123c">Main Axis → justify-content</text>
  <!-- Cross axis arrow -->
  <line x1="22" y1="32" x2="22" y2="96" stroke="#0f766e" stroke-width="1.6" marker-end="url(#arF2)"/>
  <text x="15" y="66" text-anchor="middle" font-size="7.6" font-weight="800" fill="#0f766e" transform="rotate(-90 15 66)">align-items</text>
  <!-- 3 Flex items -->
  <rect x="54" y="50" width="66" height="38" rx="5" fill="#0f2942"/>
  <text x="87" y="73" text-anchor="middle" font-size="9" font-weight="800" fill="#fde047">Item 1</text>
  <rect x="144" y="50" width="66" height="38" rx="5" fill="#0f766e"/>
  <text x="177" y="73" text-anchor="middle" font-size="9" font-weight="800" fill="#ffffff">Item 2</text>
  <rect x="234" y="50" width="66" height="38" rx="5" fill="#be123c"/>
  <text x="267" y="73" text-anchor="middle" font-size="9" font-weight="800" fill="#ffffff">Item 3</text>
  <text x="172" y="113" text-anchor="middle" font-size="7.8" font-family="Consolas,monospace" font-weight="700" fill="#1e293b">display: flex; flex-direction: row; gap: 12px;</text>

  <!-- Right: justify-content modes -->
  <rect x="352" y="4" width="344" height="116" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="524" y="18" text-anchor="middle" font-size="9.8" font-weight="800" fill="#0b3b5b">Common justify-content Patterns</text>

  <text x="364" y="38" font-size="8" font-family="Consolas,monospace" font-weight="800" fill="#1d4ed8">center:</text>
  <rect x="468" y="26" width="214" height="18" rx="4" fill="#f1f5f9" stroke="#cbd5e1"/>
  <rect x="530" y="29" width="26" height="12" rx="3" fill="#0284c7"/>
  <rect x="562" y="29" width="26" height="12" rx="3" fill="#0284c7"/>
  <rect x="594" y="29" width="26" height="12" rx="3" fill="#0284c7"/>

  <text x="364" y="64" font-size="8" font-family="Consolas,monospace" font-weight="800" fill="#0f766e">space-between:</text>
  <rect x="468" y="52" width="214" height="18" rx="4" fill="#f1f5f9" stroke="#cbd5e1"/>
  <rect x="472" y="55" width="26" height="12" rx="3" fill="#0f766e"/>
  <rect x="562" y="55" width="26" height="12" rx="3" fill="#0f766e"/>
  <rect x="652" y="55" width="26" height="12" rx="3" fill="#0f766e"/>

  <text x="364" y="90" font-size="8" font-family="Consolas,monospace" font-weight="800" fill="#be123c">space-around:</text>
  <rect x="468" y="78" width="214" height="18" rx="4" fill="#f1f5f9" stroke="#cbd5e1"/>
  <rect x="492" y="81" width="26" height="12" rx="3" fill="#be123c"/>
  <rect x="562" y="81" width="26" height="12" rx="3" fill="#be123c"/>
  <rect x="632" y="81" width="26" height="12" rx="3" fill="#be123c"/>

  <text x="524" y="113" text-anchor="middle" font-size="7.8" font-weight="700" fill="#475569">Perfect Centering: display: flex; justify-content: center; align-items: center;</text>
</svg>`;

export const SVG_INTEGRATION_LINKING = `
<svg viewBox="0 0 700 144" width="680" xmlns="http://www.w3.org/2000/svg" style="font-family:'Segoe UI',sans-serif">
  <defs>
    <marker id="arI" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L10,5 L0,9 z" fill="#0f766e"/></marker>
  </defs>
  <!-- Left: Linking Architecture -->
  <rect x="4" y="4" width="388" height="136" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="198" y="19" text-anchor="middle" font-size="10" font-weight="800" fill="#0b3b5b">HTML + CSS Linking Architecture (3 Methods)</text>

  <!-- External CSS file -->
  <rect x="16" y="34" width="112" height="58" rx="7" fill="#dcfce7" stroke="#15803d" stroke-width="1.6"/>
  <text x="72" y="52" text-anchor="middle" font-size="9.2" font-family="Consolas,monospace" font-weight="800" fill="#14532d">styles.css</text>
  <text x="72" y="66" text-anchor="middle" font-size="7.8" font-weight="700" fill="#166534">3. External CSS</text>
  <text x="72" y="79" text-anchor="middle" font-size="7.5" font-weight="800" fill="#0f766e">(Best for Multi-Page)</text>

  <!-- Arrows to multiple HTML pages -->
  <line x1="128" y1="50" x2="188" y2="42" stroke="#0f766e" stroke-width="1.6" marker-end="url(#arI)"/>
  <line x1="128" y1="68" x2="188" y2="86" stroke="#0f766e" stroke-width="1.6" marker-end="url(#arI)"/>
  <text x="158" y="40" text-anchor="middle" font-size="7.2" font-family="Consolas,monospace" font-weight="800" fill="#0f766e">&lt;link&gt;</text>

  <!-- HTML Page 1 -->
  <rect x="192" y="27" width="188" height="48" rx="6" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.3"/>
  <text x="286" y="40" text-anchor="middle" font-size="8.6" font-family="Consolas,monospace" font-weight="800" fill="#1e3a8a">index.html</text>
  <text x="286" y="53" text-anchor="middle" font-size="7.4" font-family="Consolas,monospace" fill="#0369a1">2. Internal: &lt;style&gt; in &lt;head&gt;</text>
  <text x="286" y="66" text-anchor="middle" font-size="7.4" font-family="Consolas,monospace" fill="#be123c">1. Inline: &lt;p style="..."&gt;</text>

  <!-- HTML Page 2 -->
  <rect x="192" y="82" width="188" height="28" rx="6" fill="#f8fafc" stroke="#64748b" stroke-width="1.2"/>
  <text x="286" y="99" text-anchor="middle" font-size="8.2" font-family="Consolas,monospace" font-weight="700" fill="#334155">about.html (reuses styles.css)</text>

  <text x="198" y="128" text-anchor="middle" font-size="7.9" font-family="Consolas,monospace" font-weight="800" fill="#0f2942">&lt;link rel="stylesheet" href="styles.css"&gt;</text>

  <!-- Right: Priority / Specificity Pyramid -->
  <rect x="404" y="4" width="292" height="136" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="550" y="19" text-anchor="middle" font-size="10" font-weight="800" fill="#be123c">CSS Cascade &amp; Specificity Priority</text>

  <rect x="458" y="27" width="184" height="22" rx="5" fill="#be123c"/>
  <text x="550" y="41" text-anchor="middle" font-size="8.5" font-weight="800" fill="#ffffff">1. Inline CSS  style="..." (Highest)</text>

  <rect x="442" y="53" width="216" height="22" rx="5" fill="#d97706"/>
  <text x="550" y="67" text-anchor="middle" font-size="8.5" font-weight="800" fill="#ffffff">2. ID Selector  #myHeader</text>

  <rect x="426" y="79" width="248" height="22" rx="5" fill="#0f766e"/>
  <text x="550" y="93" text-anchor="middle" font-size="8.5" font-weight="800" fill="#ffffff">3. Class Selector  .city  /  Pseudo :hover</text>

  <rect x="414" y="105" width="272" height="22" rx="5" fill="#1d4ed8"/>
  <text x="550" y="119" text-anchor="middle" font-size="8.5" font-weight="800" fill="#ffffff">4. Element Selector  p, h1  →  Browser Default</text>
</svg>`;

export const SVG_ASPNET_LIFECYCLE = `
<svg viewBox="0 0 700 138" width="680" xmlns="http://www.w3.org/2000/svg" style="font-family:'Segoe UI',sans-serif">
  <defs>
    <marker id="arA" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L10,5 L0,9 z" fill="#1d4ed8"/></marker>
    <marker id="arG" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L10,5 L0,9 z" fill="#0f766e"/></marker>
  </defs>
  <rect x="4" y="4" width="692" height="130" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="350" y="19" text-anchor="middle" font-size="10.4" font-weight="800" fill="#0b3b5b">ASP.NET Client–Server Request / Response Lifecycle (.aspx → Pure HTML)</text>

  <!-- Client Browser -->
  <rect x="16" y="34" width="126" height="68" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
  <text x="79" y="54" text-anchor="middle" font-size="9.5" font-weight="800" fill="#92400e">Client Browser</text>
  <text x="79" y="69" text-anchor="middle" font-size="7.8" fill="#78350f">Understands ONLY:</text>
  <text x="79" y="83" text-anchor="middle" font-size="8" font-family="Consolas,monospace" font-weight="800" fill="#b45309">HTML / CSS / JS</text>

  <!-- Request Arrow -->
  <line x1="142" y1="52" x2="232" y2="52" stroke="#1d4ed8" stroke-width="2" marker-end="url(#arA)"/>
  <text x="187" y="46" text-anchor="middle" font-size="7.8" font-weight="800" fill="#1d4ed8">HTTP Request</text>
  <text x="187" y="63" text-anchor="middle" font-size="7.3" font-family="Consolas,monospace" fill="#1e3a8a">Default.aspx</text>

  <!-- Response Arrow -->
  <line x1="232" y1="86" x2="144" y2="86" stroke="#0f766e" stroke-width="2" marker-end="url(#arG)"/>
  <text x="187" y="80" text-anchor="middle" font-size="7.8" font-weight="800" fill="#0f766e">HTTP Response</text>
  <text x="187" y="98" text-anchor="middle" font-size="7.5" font-family="Consolas,monospace" font-weight="800" fill="#0f766e">Pure HTML</text>

  <!-- Server Box -->
  <rect x="236" y="27" width="448" height="84" rx="8" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.5"/>
  <text x="460" y="40" text-anchor="middle" font-size="8.6" font-weight="800" fill="#1e3a8a">Web Server (Windows / .NET Framework)</text>

  <!-- IIS -->
  <rect x="248" y="48" width="112" height="52" rx="6" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.4"/>
  <text x="304" y="68" text-anchor="middle" font-size="10" font-weight="900" fill="#1e3a8a">IIS Server</text>
  <text x="304" y="82" text-anchor="middle" font-size="7.6" fill="#1d4ed8">Receives Request</text>
  <text x="304" y="93" text-anchor="middle" font-size="7.4" fill="#1d4ed8">Port 80 (HTTP)</text>

  <line x1="360" y1="74" x2="386" y2="74" stroke="#1d4ed8" stroke-width="1.8" marker-end="url(#arA)"/>

  <!-- ISAPI Filter -->
  <rect x="388" y="48" width="122" height="52" rx="6" fill="#ccfbf1" stroke="#0f766e" stroke-width="1.4"/>
  <text x="449" y="67" text-anchor="middle" font-size="9.5" font-weight="900" fill="#115e59">ISAPI Filter</text>
  <text x="449" y="81" text-anchor="middle" font-size="7.6" fill="#0f766e">Routes .aspx files</text>
  <text x="449" y="93" text-anchor="middle" font-size="7.4" fill="#0f766e">to .NET Runtime</text>

  <line x1="510" y1="74" x2="536" y2="74" stroke="#0f766e" stroke-width="1.8" marker-end="url(#arG)"/>

  <!-- CLR -->
  <rect x="538" y="48" width="134" height="52" rx="6" fill="#0f2942" stroke="#0d9488" stroke-width="1.6"/>
  <text x="605" y="66" text-anchor="middle" font-size="10" font-weight="900" fill="#fde047">CLR (.NET)</text>
  <text x="605" y="80" text-anchor="middle" font-size="7.6" fill="#ffffff">Executes C# / VB.NET</text>
  <text x="605" y="93" text-anchor="middle" font-size="7.6" font-weight="700" fill="#5eead4">Renders Pure HTML</text>

  <text x="350" y="125" text-anchor="middle" font-size="8.2" font-weight="800" fill="#be123c">Exam Key: Browser NEVER sees C# code — CLR executes .aspx on Server and returns HTML!</text>
</svg>`;

export const SVG_ASPNET_POSTBACK_MASTER = `
<svg viewBox="0 0 700 128" width="680" xmlns="http://www.w3.org/2000/svg" style="font-family:'Segoe UI',sans-serif">
  <defs>
    <marker id="arP" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L10,5 L0,9 z" fill="#be123c"/></marker>
    <marker id="arM" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L10,5 L0,9 z" fill="#0f766e"/></marker>
  </defs>
  <!-- Left: PostBack Flow -->
  <rect x="4" y="4" width="338" height="120" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="173" y="19" text-anchor="middle" font-size="9.8" font-weight="800" fill="#be123c">PostBack &amp; IsPostBack Decision</text>
  <rect x="20" y="29" width="136" height="32" rx="6" fill="#dcfce7" stroke="#15803d" stroke-width="1.3"/>
  <text x="88" y="43" text-anchor="middle" font-size="8.3" font-family="Consolas,monospace" font-weight="800" fill="#14532d">First Visit (GET)</text>
  <text x="88" y="55" text-anchor="middle" font-size="7.8" font-family="Consolas,monospace" fill="#166534">IsPostBack == false</text>

  <rect x="184" y="29" width="144" height="32" rx="6" fill="#ffe4e6" stroke="#be123c" stroke-width="1.3"/>
  <text x="256" y="43" text-anchor="middle" font-size="8.3" font-family="Consolas,monospace" font-weight="800" fill="#881337">Button Click (POST)</text>
  <text x="256" y="55" text-anchor="middle" font-size="7.8" font-family="Consolas,monospace" fill="#9f1239">IsPostBack == true</text>

  <line x1="88" y1="61" x2="148" y2="78" stroke="#15803d" stroke-width="1.5" marker-end="url(#arM)"/>
  <line x1="256" y1="61" x2="196" y2="78" stroke="#be123c" stroke-width="1.5" marker-end="url(#arP)"/>

  <rect x="46" y="79" width="254" height="35" rx="6" fill="#0f2942"/>
  <text x="173" y="94" text-anchor="middle" font-size="8.4" font-family="Consolas,monospace" font-weight="800" fill="#fde047">Page_Load runs EVERY time!</text>
  <text x="173" y="107" text-anchor="middle" font-size="7.6" font-family="Consolas,monospace" fill="#5eead4">Use if (!IsPostBack) for one-time init</text>

  <!-- Right: Nested Master Page Hierarchy -->
  <rect x="354" y="4" width="342" height="120" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="525" y="19" text-anchor="middle" font-size="9.8" font-weight="800" fill="#0b3b5b">Nested Master Page Hierarchy</text>

  <rect x="372" y="26" width="306" height="24" rx="5" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.4"/>
  <text x="525" y="41.5" text-anchor="middle" font-size="8.3" font-weight="800" fill="#1e3a8a">1. Main Master (Site.master) — Global Header/Footer</text>
  <line x1="525" y1="50" x2="525" y2="60" stroke="#0f766e" stroke-width="1.6" marker-end="url(#arM)"/>

  <rect x="394" y="61" width="262" height="24" rx="5" fill="#ccfbf1" stroke="#0f766e" stroke-width="1.4"/>
  <text x="525" y="76.5" text-anchor="middle" font-size="8.3" font-weight="800" fill="#115e59">2. Nested Master (League.master) — Section Sidebar</text>
  <line x1="525" y1="85" x2="525" y2="95" stroke="#0f766e" stroke-width="1.6" marker-end="url(#arM)"/>

  <rect x="418" y="96" width="214" height="22" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
  <text x="525" y="110.5" text-anchor="middle" font-size="8.3" font-weight="800" fill="#92400e">3. Content Web Form (.aspx) — Page Body</text>
</svg>`;
