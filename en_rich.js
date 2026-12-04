// English: numbered key-point boxes at the top from each lesson's own summary; grammar rule boxes + comparison tables (app-made, standard grammar).
(function(){
const B=window.SUBJ_EN;if(!B||!B.units)return;
const P=window.NBS_PACK=window.NBS_PACK||{};
const ltr=s=>`<bdi style="direction:ltr;unicode-bidi:isolate">${s}</bdi>`;
const iso=t=>/[\u0600-\u06FF]/.test(t)?'<span dir="rtl" style="display:block;text-align:right">'+t.replace(/[A-Za-z][A-Za-z0-9\s'\/+\-.,()%]*[A-Za-z0-9)%]|[A-Za-z]/g,m=>'<bdi style="direction:ltr;unicode-bidi:isolate">'+m+'</bdi>')+'</span>':t;
const law=(i,h,b)=>`<div class="nbs-law"><div class="lh"><i>${i}</i>${h}</div><div class="lb">${b}</div></div>`;
const tbl=(h,rows)=>`<div class="nbs-tbl"><table><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr>${rows.map(r=>`<tr>${r.map((x,i)=>i?`<td>${ltr(x)}</td>`:`<td><b>${ltr(x)}</b></td>`).join('')}</tr>`).join('')}</table></div>`;
// grammar: key = 'en_c<unit>l<lesson>' -> [rules[[head,body]], table]
const G={
en_c2l3:[[['Reported speech','Move the verb one tense back: "I work" becomes he said he worked.'],['Say / tell','tell needs an object: he told me; say does not: he said that.']],[['Direct','Reported'],[['am/is/are','was/were'],['present simple','past simple'],['will','would'],['can','could']]]],
en_c3l3:[[['Certain (must)','Strong deduction: It must be flooding.'],['Possible (may / might / could)','Less certain.'],['Impossible (can\'t)','Strong negative deduction.']],[['Modal','Meaning'],[['must','almost sure it is true'],['may / might / could','possible'],['can\'t','almost sure it is false']]]],
en_c5l3:[[['Compound adjective','Two words joined by a hyphen before a noun: a well-known author.'],['Number + noun','The noun stays singular: a ten-year-old boy.']],[['Pattern','Example'],[['adverb + participle','well-known'],['noun + participle','man-made'],['number + noun','two-hour']]]],
en_c6l3:[[['Causative: have','have + object + past participle: I had my car repaired.'],['Get','get + object + past participle: She got her hair cut.']],[['Active','Causative'],[['The mechanic fixed my car.','I had my car fixed.'],['They cut her hair.','She got her hair cut.']]]],
en_c7l3:[[['Reported questions','No inversion and no question mark: She asked where I lived.'],['Yes/no questions','Use if or whether: He asked if I was ready.']],[['Direct','Reported'],[['Where do you live?','She asked where I lived.'],['Are you ready?','He asked if I was ready.']]]],
en_c9l3:[[['Past perfect','had + past participle: the earlier action in the past.'],['Past perfect continuous','had been + verb-ing: an action in progress up to a past moment.']],[['Tense','Example'],[['past perfect','I had finished before she came.'],['past perfect continuous','I had been waiting for an hour.']]]],
en_c10l3:[[['Active to passive','Object becomes subject: be + past participle.'],['By-agent','Use by only when the doer matters.']],[['Active','Passive'],[['They built the pyramids.','The pyramids were built.'],['People speak English here.','English is spoken here.']]]],
en_c11l3:[[['Verb + to-infinitive','decide, hope, want, plan: I decided to go.'],['Verb + gerund','enjoy, avoid, finish, suggest: I enjoy reading.']],[['Pattern','Examples'],[['verb + to','decide, hope, plan'],['verb + -ing','enjoy, avoid, finish']]]],
en_c13l3:[[['Defining relative clause','Identifies the noun, no commas: The man who helped me is kind.'],['Non-defining','Extra information, with commas: My uncle, who lives in Aswan, is a doctor.']],[['Pronoun','Used for'],[['who','people'],['which','things'],['whose','possession'],['where','places']]]],
en_c14l3:[[['Comparative','Short adjective + er + than; long adjective: more + adjective + than.'],['Superlative','the + adjective + est; the most + long adjective.']],[['Adjective','Forms'],[['tall','taller / the tallest'],['beautiful','more / the most beautiful'],['good','better / the best']]]],
en_c15l3:[[['Question tags','Positive statement takes a negative tag; negative statement takes a positive tag.'],['Auxiliary','Repeat the auxiliary: She can swim, can\'t she?']],[['Statement','Tag'],[['You are a student,','aren\'t you?'],['He doesn\'t like tea,','does he?']]]],
};
B.units.forEach((U,u)=>U.lessons.forEach((L,j)=>{
 const key='en_c'+(u+1)+'l'+(j+1);if(P[key])return;
 const g=G[key];const off=g?g[0].length:0;let top='';let after={};
 if(L.sum&&L.sum.length){top+=`<div class="nbs-laws">${L.sum.map((s,i)=>{s=String(s);const k=s.indexOf(':');let h,b;if(k>0&&k<40){h=s.slice(0,k);b=s.slice(k+1).trim();}else{h='Key point';b=s;}return law(i+1+off,iso(h),iso(b));}).join('')}</div>`;}
 if(g){top=`<div class="nbs-laws">${g[0].map((r,i)=>law(i+1,r[0],ltr(r[1]))).join('')}</div>`+top.replace(/<div class="nbs-laws">/,'<div class="nbs-laws" style="margin-top:10px">');after={0:[tbl(g[1][0],g[1][1])]};}
 if(top)P[key]={top,after};
}));
})();

