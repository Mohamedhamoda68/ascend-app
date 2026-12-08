/* ASCEND · عزل التعبيرات الرياضية (bidi)
   مكان واحد مشترك لكل الشاشات اللي بتعرض سؤال: بنك الأسئلة، اللعبة، الاختبار.
   القاعدة: أي تعبير رياضي/لاتيني جوه نص عربي بيتعرض من الشمال لليمين دايمًا،
   ومعزول كوحدة (unicode-bidi:isolate) فمايقلبش ترتيب النص اللي حواليه.

   الاستخدام:
     MTH(text)        بيرجع HTML آمن للتعبير (بيتعمل له escape وبعدها عزل).
     MTH.iso(html)    لو النص متعمول له escape قبل كده.
     MTH.watch(el)    يراقب عنصر ويعزل كل نص جديد جواه (للّعبة اللي بتكتب textContent).
*/
(function(){
  'use strict';
  if(window.MTH) return;

  var GREEK = '\u0391-\u03c9';                       /* Α-ω */
  var SUB   = '\u2090-\u209c';                       /* ₐ-ₜ */
  var SUP   = '\u2070-\u209f';                       /* ⁰-  superscripts incl ⁻ ⁺ */
  var ARA   = '\u0660-\u0669\u06f0-\u06f9';          /* ٠-٩ ۰-۹ */
  var SYM   = '\\u00b7\\u00b0\\u2212\\u221a\\u00d7\\u00f7\\u221d\\u2248\\u2260\\u2264\\u2265\\u0394\\u03a9%.,\\/+=^_\\-()\\[\\]<>|!?\'"';
  var SUP1  = '\u00b9\u00b2\u00b3\u00b5\u00b1\u2113\u2211\u221e\u2192\u2190\u2194\u222b\u2220'; /* ¹²³ µ ± ℓ ∑ ∞ → ← ↔ ∫ ∠ */
  var START = '[A-Za-z0-9' + GREEK + ARA + SUB + SUP + SUP1 + ']';
  var BODY  = '[A-Za-z0-9' + GREEK + ARA + SUB + SUP + SUP1 + SYM + ' ]*';
  var RUN   = new RegExp(START + BODY + START + '|' + START, 'g');
  var HAS   = new RegExp(START);

  var STYLE_ID = 'mth-style';
  function ensureStyle(){
    if(document.getElementById(STYLE_ID)) return;
    var s = document.createElement('style');
    s.id = STYLE_ID;
    s.textContent = '.mth,[data-mth]{direction:ltr;unicode-bidi:isolate}';
    (document.head || document.documentElement).appendChild(s);
  }

  function esc(t){
    return String(t == null ? '' : t)
      .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  }

  /* عزل جوه HTML معمول له escape بالفعل. الكيانات بتتحفظ في حروف خاصة
     عشان ماتتكسرش (مثال: &lt; أو &nbsp;) وبعدين بترجع زي ما هي. */
  var E0 = 0xE000, E1 = 0xE400;
  function iso(html){
    if(html == null) return '';
    var s = String(html);
    if(!HAS.test(s)) return s;
    return s.split(/(<[^>]*>)/).map(function(seg){
      if(!seg || seg.charAt(0) === '<') return seg;
      var ents = [];
      var t = seg.replace(/&(#\d+|#x[0-9a-fA-F]+|[a-zA-Z]+);/g, function(m){
        ents.push(m);
        return String.fromCharCode(E0 + ents.length - 1);
      });
      t = t.replace(RUN, function(m){
        return '<span class="mth" dir="ltr" data-mth="1">' + m + '</span>';
      });
      t = t.replace(new RegExp('[' + String.fromCharCode(E0) + '-' + String.fromCharCode(E1) + ']', 'g'), function(c){
        var k = c.charCodeAt(0) - E0;
        return ents[k] == null ? '' : ents[k];
      });
      return t;
    }).join('');
  }

  /* ---------- LaTeX: $...$ و $$...$$ يترندروا بـKaTeX المحلي (exam/vendor/katex) ---------- */
  function texHTML(src, disp){
    try{
      return '<span class="mth mthtex" dir="ltr" data-mth="1">' +
        window.katex.renderToString(src, {displayMode: !!disp, throwOnError: false, strict: false}) + '</span>';
    }catch(e){
      return '<span class="mth" dir="ltr" data-mth="1">' + esc('$' + src + '$') + '</span>';
    }
  }
  var TEXSPLIT = /(\$\$[\s\S]+?\$\$|\$[^$\n]+\$)/g;
  function MTH(t){
    var s = String(t == null ? '' : t);
    if(!window.katex || s.indexOf('$') < 0) return iso(esc(s));
    return s.split(TEXSPLIT).map(function(p){
      var m;
      if(!p) return '';
      if((m = /^\$\$([\s\S]+)\$\$$/.exec(p))) return texHTML(m[1], true);
      if((m = /^\$([^$\n]+)\$$/.exec(p))) return texHTML(m[1], false);
      if(p.indexOf('\\ce{') >= 0){
        return p.split(/(\\ce\{[^{}]*\}(?:\s*[\^_]\{[^{}]*\})*)/).map(function(q){
          return /^\\ce\{/.test(q) ? texHTML(q, false) : iso(esc(q));
        }).join('');
      }
      return iso(esc(p));
    }).join('');
  }
  MTH.iso = iso;
  MTH.esc = esc;

  /* ---------- وضع المراقبة: للشاشات اللي بتكتب نص خام (textContent) ---------- */
  function skipNode(n){
    var p = n && n.parentNode;
    if(!p || p.nodeType !== 1) return true;
    if(/^(SCRIPT|STYLE|TEXTAREA)$/.test(p.tagName)) return true;
    if(p.closest && p.closest('[data-mth]')) return true;
    return false;
  }
  function fixNode(n){
    if(!n || n.nodeType !== 3) return;
    if(skipNode(n)) return;
    var raw = n.nodeValue;
    if(!raw || !HAS.test(raw)) return;
    var html = iso(esc(raw));
    if(html === esc(raw)) return;
    var tpl = document.createElement('template');
    tpl.innerHTML = html;
    var frag = tpl.content;
    if(!frag.firstChild) return;
    n.parentNode.replaceChild(frag, n);
  }
  function fixTree(root){
    if(!root || root.nodeType !== 1) return;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var list = [], n;
    while((n = w.nextNode())) list.push(n);
    for(var i = 0; i < list.length; i++) fixNode(list[i]);
  }
  function watch(el){
    if(!el || el.__mthWatched) return null;
    el.__mthWatched = 1;
    ensureStyle();
    fixTree(el);
    var mo = new MutationObserver(function(muts){
      for(var i = 0; i < muts.length; i++){
        var m = muts[i];
        if(m.type === 'characterData'){ fixNode(m.target); continue; }
        for(var j = 0; j < m.addedNodes.length; j++){
          var a = m.addedNodes[j];
          if(a.nodeType === 3) fixNode(a);
          else if(a.nodeType === 1) fixTree(a);
        }
      }
    });
    mo.observe(el, {childList:true, subtree:true, characterData:true});
    el.__mthMO = mo;
    return mo;
  }
  MTH.watch = watch;

  /* شاشات اللعبة بتتحدد بالـ id وبتتبني بعد التحميل */
  function autoWatch(){
    ensureStyle();
    ['gp-q','gp-src','gp-opts','gp-why-t','gp-hint-t'].forEach(function(id){
      var el = document.getElementById(id);
      if(el) watch(el);
    });
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', autoWatch);
  else autoWatch();

  window.MTH = MTH;
})();
