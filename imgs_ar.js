// Arabic lesson images (inspected, public domain). Added after the key-point boxes.
(function(){const P=window.NBS_PACK=window.NBS_PACK||{};
const ph=(f,c)=>'<figure class="nbs-ph"><img loading="lazy" src="'+f+'" alt=""><figcaption>'+c+'</figcaption></figure>';
const M={
ar_c10l1:[['img/ar_barudi.jpg','محمود سامي البارودي، رائد مدرسة الإحياء والبعث'],['img/ar_shawqi.jpg','أحمد شوقي، أمير الشعراء'],['img/ar_hafez.jpg','طابع بريد مصري تذكاري لشوقي وحافظ']],
ar_c10l2:[['img/ar_shawqi.jpg','أحمد شوقي']],
ar_c10l3:[['img/ar_mutran.jpg','خليل مطران']],
ar_c10l4:[['img/ar_mutran.jpg','خليل مطران']],
ar_c10l5:[['img/ar_aqqad.jpg','عباس محمود العقاد']],
ar_c10l6:[['img/ar_aqqad.jpg','عباس محمود العقاد']],
ar_c10l9:[['img/ar_gibran.jpg','جبران خليل جبران، من أعلام أدب المهجر']],
ar_c12l2:[['img/ar_biruni.jpg','رسم تخيلي لأبي الريحان البيروني']],
ar_c15l6:[['img/ar_abduh.jpg','الإمام محمد عبده']]
};
Object.keys(M).forEach(k=>{const p=P[k]=P[k]||{top:'',after:{}};p.top=(p.top||'')+M[k].map(x=>ph(x[0],x[1])).join('');});
})();

