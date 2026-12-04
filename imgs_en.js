// English lesson images (inspected, public domain).
(function(){const P=window.NBS_PACK=window.NBS_PACK||{};
const ph=(f,c)=>'<figure class="nbs-ph"><img loading="lazy" src="'+f+'" alt=""><figcaption dir="ltr">'+c+'</figcaption></figure>';
const M={
en_c11l1:[['img/en_blackhole.jpg','Artist\'s concept: matter spiralling into a supermassive black hole']],
en_c11l4:[['img/en_blackhole.jpg','Artist\'s concept: matter spiralling into a supermassive black hole']],
en_c5l1:[['img/en_coral.jpg','Staghorn coral and reef fish']],
en_c2l1:[['img/en_steam.jpg','Locomotives in a machine shop']],
en_c14l1:[['img/en_poetry.jpg','William Shakespeare']]
};
Object.keys(M).forEach(k=>{const p=P[k]=P[k]||{top:'',after:{}};p.top=(p.top||'')+M[k].map(x=>ph(x[0],x[1])).join('');});
})();

