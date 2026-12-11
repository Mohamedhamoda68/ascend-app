/* ASCEND · بنك اللعبة الكامل (الباب الأول والتاني)
   بياخد أسئلة window.V2BANK كلها ويحطها في ASCEND_RUNNER_BANK.extra قبل game.js،
   فكود اللعبة نفسه مايتلمسش. الأسئلة اللي بتيجي من ملفات bank/physics_ch1_lessonN.json
   اللعبة بتحمّلها بنفسها، والتكرار بيتم فلترته بالـ game.js بنفس تطبيع النص. */
(function(){
  'use strict';
  var V = window.V2BANK || {};
  var seen = {}, out = [];
  function norm(t){
    return String(t || '').replace(/[\s\u0640]+/g,' ').replace(/[؟?.:،,]/g,'').trim();
  }
  function hasD(t){ return /[0-9\u0660-\u0669]/.test(String(t || '')); }

  var QS = (location.search.match(/[?&]subj=([a-z]{2})/) || [])[1] || 'ph';
  var RX = new RegExp('^' + QS + '\\|\\d+\\|\\d+$');
  window.ASCEND_RUNNER_SUBJECT = QS;
  Object.keys(V).forEach(function(k){
    if(!RX.test(k)) return;
    var arr = V[k] || [];
    for(var i = 0; i < arr.length; i++){
      var q = arr[i];
      if(!q || !q.q || !q.o || q.o.length < 3 || typeof q.a !== 'number') continue;
      var nk = norm(q.q);
      if(seen[nk]) continue;
      seen[nk] = 1;
      var text = String(q.q), num = hasD(text), gen = !!q.gen;
      out.push({
        q: text,
        o: q.o.slice(),
        a: q.a,
        why: q.why || '',
        sr: {s: (q.sr && q.sr.s) || q.src || ''},
        lv: gen ? 3 : (num ? 2 : (text.length > 90 ? 2 : 1)),
        num: num,
        hint: ''
      });
    }
  });

  /* بنك المادة المحوّل (exam/bank → شكل اللعبة) لو اتحمّل */
  var G = (window.ASCEND_GAME_BANK && window.ASCEND_GAME_BANK[QS]) || null;
  if(G){
    Object.keys(G).forEach(function(k){
      if(!RX.test(k)) return;
      var arr = G[k] || [];
      for(var i = 0; i < arr.length; i++){
        var q = arr[i];
        if(!q || !q.q || !q.o || q.o.length < 3 || typeof q.a !== 'number') continue;
        var nk = norm(q.q);
        if(seen[nk]) continue;
        seen[nk] = 1;
        out.push(q);
      }
    });
  }

  var B = window.ASCEND_RUNNER_BANK || {};
  B.subject = QS;
  B.extra = (B.extra || []).concat(out);
  window.ASCEND_RUNNER_BANK = B;
  window.ASCEND_GAME_BANK = {count: out.length, subj: QS, keys: Object.keys(V).filter(function(k){ return RX.test(k); })};
})();
