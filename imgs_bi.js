// Biology/Geology lesson diagrams (inspected, public domain).
(function(){const P=window.NBS_PACK=window.NBS_PACK||{};
const ph=(f,c)=>'<figure class="nbs-ph"><img loading="lazy" src="'+f+'" alt="" style="background:#fff"><figcaption>'+c+'</figcaption></figure>';
const M={
bi_c1l2:[['img/bi_skeleton.jpg','الهيكل العظمي: الهيكل الطرفي (الحزامان الصدري والحوضي والأطراف)']],
bi_c2l2:[['img/bi_endocrine.jpg','أهم الغدد الصماء في جسم الإنسان (ذكر وأنثى)']],
bi_c5l3:[['img/bi_replic.jpg','تضاعف DNA: السلسلة القائدة والمتأخرة وإنزيماته']],
bi_c7l2:[['img/bi_folds.jpg','طية محدبة (Anticline) وطية مقعرة (Syncline)']]
};
Object.keys(M).forEach(k=>{const p=P[k]=P[k]||{top:'',after:{}};p.top=(p.top||'')+M[k].map(x=>ph(x[0],x[1])).join('');});
})();

