// Links each lesson to its own AI video file (videos/<key>.mp4, shipped as a separate folder).
(function(){const K=["ch_c1l1", "ch_c1l2", "ch_c1l3", "ch_c1l4", "ch_c1l5", "ch_c1l6", "ch_c1l7", "ch_c2l1", "ch_c2l2", "ch_c2l3", "ch_c2l4", "ch_c3l1", "ch_c3l2", "ch_c5l10", "en_u1l3", "ph_c1l1", "ph_c1l2", "ph_c1l3", "ph_c1l4", "ph_c2l1", "ph_c2l2", "ph_c2l3", "ph_c2l4", "ph_c2l5", "ph_c2l6", "ph_c3l1", "ph_c3l2", "ph_c3l3", "ph_c3l4", "ph_c3l5", "ph_c3l6", "ph_c4l1", "ph_c4l2", "ph_c4l3", "ph_c4l4", "ph_c5l1", "ph_c5l2", "ph_c5l3", "ph_c5l4", "ph_c6l1", "ph_c6l2", "ph_c6l3", "ph_c7l1", "ph_c7l2", "ph_c7l3", "ph_c8l1", "ph_c8l2", "ph_c8l3", "ph_c8l4"];
const map=(S,p)=>S&&(S.units||[]).forEach((u,i)=>u.lessons.forEach((L,j)=>{const k=p+'_c'+(i+1)+'l'+(j+1);if(K.indexOf(k)>=0)L.vid='videos/'+k+'.mp4'}));
map(window.SUBJ_PH,'ph');map(window.SUBJ_CH,'ch');
const E=window.SUBJ_EN;if(E&&E.units&&E.units[0]&&E.units[0].lessons[2]&&K.indexOf('en_u1l3')>=0)E.units[0].lessons[2].vid='videos/en_u1l3.mp4';
})();
