// ===== 赛后、评价、成就、生涯 =====
var ACH=[
 ['first','初登教席','First Whistle','完成第一场执教','Manage your first match'],
 ['rewrite','改写历史','Rewrite History','赢下一场你的球队在真实历史中输掉的比赛','Win a match your team lost in real life'],
 ['champ','世界之巅','On Top of the World','赢得世界杯','Win the World Cup'],
 ['echo','复刻历史','Echo of History','带领当届的真实冠军夺冠','Win the title with that year’s real champions'],
 ['host','东道主之夜','Host’s Night','带领东道主夺冠（1990意大利、1998法国、2002韩国、2006德国、2014巴西）','Win it with the hosts (Italy 1990, France 1998, Korea 2002, Germany 2006, Brazil 2014)'],
 ['lions','三狮登顶','Lions on Top','带领英格兰夺冠','Win the World Cup with England'],
 ['b2b','卫冕成功','Back to Back','带领卫冕冠军再次夺冠（1990阿根廷、1998巴西、2022法国、2026阿根廷）','Retain the trophy with the holders (Argentina 1990, Brazil 1998, France 2022, Argentina 2026)'],
 ['underdog','黑马奇迹','Dark Horse','带领一支黑马球队夺冠，例如保加利亚、克罗地亚、土耳其、韩国、乌拉圭、摩洛哥','Win it with an underdog such as Bulgaria, Croatia, Turkey, South Korea, Uruguay or Morocco'],
 ['tour','十届巡礼','Grand Tour','在全部10届世界杯都执教过','Manage at all ten World Cups'],
 ['all10','大满贯教头','Grand Slam','10届世界杯都拿过冠军','Win the trophy at all ten World Cups'],
 ['so3','点球之王','Shoot-out King','生涯连续赢下3场点球大战','Win three shoot-outs in a row'],
 ['clean','铁桶阵','Shut-out Summer','半决赛和决赛都零封对手','Keep clean sheets in the semi-final and final'],
 ['rout','大开杀戒','Rout','单场净胜3球或以上','Win a match by three goals or more'],
 ['comeback','力挽狂澜','Comeback','落后的情况下逆转取胜','Come from behind to win']
];
function achName(id){var a=ACH.filter(function(x){return x[0]===id;})[0];return S.lang==='zh'?a[1]:a[2];}
function passAcc(r,s){var T=r.teams[s],tp=0,tc=0;Object.keys(T.minIn).forEach(function(id){var q=r.raw[id]||{};tp+=(q.sp||0)+(q.lp||0);tc+=(q.sps||0)+(q.lps||0);});if(tp)return Math.round(tc/tp*100);var st=strength(T);var v=70+(st.M-80)*.55+({short:7,long:-9,counter:-4,press:0,wing:-2})[T.lu.tactic]+((hashStr(T.code+r.score.join()+s)%7)-3);return Math.round(clamp(v,55,93));}
function evalMatch(r,lu){
  var zh=S.lang==='zh',u=0,me=r.score[0],op=r.score[1],won=r.winner===0,pens=!!r.pens,isF=S.fix.stage==='F',exp=TEAMS[S.team].expect;
  var fa,room=78,fans,sq=squad(S.team),lines={};
  if(isF)fa=won?96:Math.round(62+(1-exp)*15+(pens?6:0)-(Math.max(0,op-me-1))*5);
  else fa=won?Math.round(72+(1-exp)*25+Math.min(3,me-op)*3):Math.round(50-exp*32+(pens?12:0)-Math.max(0,op-me-1)*6);
  fa=clamp(fa,5,99);
  var stars=sq.filter(function(p){return !p.gk;}).sort(function(a,b){return b.ovr-a.ovr;}).slice(0,5);
  var benched=stars.filter(function(p){return lu.xi.indexOf(p.id)<0;});
  var oop=lu.xi.map(function(id,i){return {p:P(id),r:FORMATIONS[lu.formation][i][0]};}).filter(function(o){return fit(o.p,o.r)<.85;});
  var bestGK=sq.filter(function(p){return p.gk;}).sort(function(a,b){return b.gk-a.gk;})[0];
  room-=benched.length*9+oop.length*5;if(lu.xi[0]!==bestGK.id)room-=5;room+=won?6:-4;
  var capP=P(lu.captain),xiMen=lu.xi.map(P).map(function(p){return p.gk?80:p.a.men;}).sort(function(a,b){return b-a;});
  if((capP.gk?80:capP.a.men)<xiMen[3])room-=4;
  room=clamp(Math.round(room),5,99);
  var att=lu.tactic==='short'||lu.tactic==='press'||lu.tactic==='wing';
  fans=won?(pens?82:74):(pens?46:36);fans+=me*5-op*3;
  var shotsOk=r.stats[0].shots>=r.stats[1].shots;
  if(won&&!att)fans-=5;if(!won&&att&&shotsOk)fans+=6;if(isF&&won)fans=98;
  fans=clamp(Math.round(fans),5,99);
  // 评语
  function pick(v,arr){return v>=80?arr[0]:v>=60?arr[1]:v>=40?arr[2]:arr[3];}
  lines.fa=pick(fa,zh?['目标达成，足协上下非常满意。','基本完成了任务，足协表示认可。','成绩低于预期，你需要给出一个解释。','足协主席脸色铁青，你的位置岌岌可危。']:
    ['Mission accomplished; the federation is delighted.','Job done, more or less. The federation approves.','Below expectations. You will be asked to explain.','The president is furious. Your job is on the line.']);
  if(benched.length)lines.room=zh?(benched[0].zh+'对坐板凳非常不满，更衣室里有怨言。'):(benched[0].en+' is unhappy about being benched; there is grumbling in the dressing room.');
  else if(oop.length)lines.room=zh?(oop[0].p.zh+'私下抱怨：“我从来不踢'+ROLE_NAME.zh[oop[0].r]+'。”'):(oop[0].p.en+' complains in private: “I never play '+ROLE_NAME.en[oop[0].r]+'.”');
  else if(lu.free&&sq.filter(function(p){return !p.gk;}).sort(function(a,b){return b.ovr-a.ovr;}).slice(0,2).map(function(p){return p.id;}).indexOf(lu.free)<0){room=clamp(room-4,5,99);lines.room=zh?('有人私下不满：凭什么'+pn(lu.free)+'可以不回防？'):('Some grumble in private: why does '+pn(lu.free)+' get out of defending?');}
  else lines.room=pick(room,zh?['球员们完全信任你的安排。','大家认可你的用人。','有人对出场安排有些看法。','更衣室气氛紧张。']:['The players trust your every call.','The squad backs your selection.','A few players question your choices.','The dressing room is tense.']);
  if(won&&!att)lines.fans=zh?'踢得太保守了，但赢了就好！':'Too cautious — but a win is a win!';
  else if(!won&&att&&shotsOk)lines.fans=zh?'虽败犹荣，这支球队踢得很好看。':'Beaten but proud. That was football worth watching.';
  else lines.fans=pick(fans,zh?['今晚全城不眠！','球迷满意地离开了球场。','看台上传来了嘘声。','球迷愤怒地要求你下课。']:['Nobody in the city will sleep tonight!','The fans go home happy.','Boos ring round the stadium.','The fans want you out.']);
  return {fa:fa,room:room,fans:fans,lines:lines,coach:Math.round((fa+room+fans)/3)/10};
}
function realForUser(){
  var f=S.fix,R=f.real;
  if(f.stage==='SF'){var m=f.meta,uIsA=m.a===S.team;var s=uIsA?R.score:[R.score[1],R.score[0]],p=R.pens?(uIsA?R.pens:[R.pens[1],R.pens[0]]):null;
    return {s:s,p:p,won:R.winner===S.team,txt:tn(S.team)+' '+s[0]+'–'+s[1]+' '+tn(f.opp)+(R.aet?' ('+t('aet')+')':'')+(p?' · '+t('pso')+' '+p[0]+'–'+p[1]:''),note:lx(R.note),goals:lx(R.goals),same:true};}
  var Rf=curEd().final.real,same=(Rf.a===S.team&&Rf.b===f.opp)||(Rf.b===S.team&&Rf.a===f.opp);
  var lost=Rf.a!==S.team&&Rf.b===S.team;
  return {txt:tn(Rf.a)+' '+Rf.score[0]+'–'+Rf.score[1]+' '+tn(Rf.b),note:lx(Rf.note),goals:lx(Rf.goals),same:same,won:Rf.winner===S.team,lostReal:lost||(Rf.winner!==S.team)};
}
function finishMatch(){
  var r=S.res,lu=S.lu;stopPlayback();
  var ev=evalMatch(r,lu);
  var rec={ts:Date.now(),year:S.camp.year,team:S.team,opp:S.fix.opp,stage:S.fix.stage,score:r.score.slice(),pens:r.pens?r.pens.score.slice():null,won:r.winner===0,coach:ev.coach};
  S.camp.matches.push({rec:rec,res:r,ev:ev,lu:JSON.parse(JSON.stringify(lu)),fix:S.fix,opLu:S.oppLu});
  var C=S.career;C.matches.push(rec);
  if(r.pens){C.soStreak=r.winner===0?(C.soStreak||0)+1:0;}
  // 成就
  var nu=[];function un(id){if(!C.ach[id]){C.ach[id]=Date.now();nu.push(id);}}
  un('first');
  var real=realForUser();
  if(rec.won){
    if(S.fix.stage==='SF'&&!real.won)un('rewrite');
    var Rf=curEd().final.real,rLoser=Rf.winner===Rf.a?Rf.b:Rf.a;if(S.fix.stage==='F'&&S.team===rLoser)un('rewrite');
    if(r.score[0]-r.score[1]>=3)un('rout');
    var trail=false;r.events.forEach(function(e){if(e.type==='goal'&&e.score[0]<e.score[1])trail=true;});if(trail)un('comeback');
  }
  if(C.soStreak>=3)un('so3');
  var yrs={};C.matches.forEach(function(m){yrs[m.year]=1;});if(Object.keys(EDS).every(function(y){return yrs[y];}))un('tour');
  if(S.fix.stage==='F'&&rec.won){var TT=TEAMS[S.team];un('champ');if(S.team===curEd().champion)un('echo');if(TT.host)un('host');if(TT.country==='ENG')un('lions');if(TT.defending)un('b2b');if(TT.underdog)un('underdog');
    var ty={};C.matches.forEach(function(m){if(m.stage==='F'&&m.won)ty[m.year]=1;});if(Object.keys(EDS).every(function(y){return ty[y];}))un('all10');
    if(S.camp.matches.every(function(m){return m.res.score[1]===0;}))un('clean');}
  saveCareer(C);
  S.newAch=nu;
  if(S.fix.stage==='SF'){
    var o=S.otherFix,rg=RNG(S.camp.seed+999);
    S.otherRes={fix:o,res:simulate({codeA:o.a,luA:aiLineup(o.a,rg,false),codeB:o.b,luB:aiLineup(o.b,rg,false),rules:curEd().rules,seed:S.camp.seed+4242,fast:true})};
  }
  go('post');
  nu.forEach(function(id,i){setTimeout(function(){toast(t('unlocked',{a:achName(id)}));},400+i*4000);});
}
function goalsList(r,s){return r.events.filter(function(e){return e.type==='goal'&&e.side===s;}).map(function(e){return pn(e.pid)+' '+e.min+'′'+(e.kind==='pen'?(S.lang==='zh'?'（点球）':' (pen.)'):'');});}
function postArticle(style,own,other,ownSide,r,mvpId,isF){
  var zh=S.lang==='zh',O=tn(own),X=tn(other),won=r.winner===ownSide,gs=r.score[ownSide],gc=r.score[1-ownSide],sc=gs+'–'+gc,pens=r.pens;
  var scorers=goalsList(r,ownSide),fg=r.events.filter(function(e){return e.type==='goal'&&e.side===ownSide;})[0],hero=fg?pn(fg.pid):null,mvp=pn(mvpId),st=r.stats[ownSide],possT=r.stats[0].poss+r.stats[1].poss,poss=Math.round(st.poss/possT*100);
  var isUser=own===S.team,tac=t('tac_'+r.teams[ownSide].lu.tactic);
  var pz=pens?(zh?'（点球'+pens.score[ownSide]+'–'+pens.score[1-ownSide]+'）':' ('+pens.score[ownSide]+'–'+pens.score[1-ownSide]+' on penalties)'):'';
  var nextZ=isF?'捧起大力神杯':'杀进决赛',nextE=isF?'lift the trophy':'reach the final';
  var h,b;
  if(style==='data'){h=zh?(won?O+sc+X+pz+'：数据印证胜利':O+sc+pz+'告负：效率决定一切'):(won?O+' '+sc+' '+X+pz+': the numbers add up':O+' lose '+sc+pz+': efficiency decided it');
    b=zh?('控球率'+poss+'%，射门'+st.shots+'次，射正'+st.on+'次。全场最佳：'+mvp+'。'+(isUser?'主教练选择的'+tac+'得到了'+(won?'验证':'检验')+'。':'')):('Possession '+poss+'%, '+st.shots+' shots, '+st.on+' on target. Man of the match: '+mvp+'.'+(isUser?' The manager’s '+tac.toLowerCase()+' was '+(won?'vindicated.':'put to the test.'):''));}
  else if(style==='fervor'){h=zh?(won?'奇迹！'+O+nextZ+'！':'心碎之夜，'+O+'倒下了'):(won?'A miracle! '+O+' '+(isF?'are champions':'are through')+'!':'Heartbreak: '+O+' fall');
    b=zh?(won?((hero||mvp)+'是整个国家的英雄。'+X+'只能目送我们离开。'):('我们为'+O+'流泪。'+(pens?'点球大战太残酷了。':'这不是我们想要的结局。'))):(won?((hero||mvp)+' is a national hero. '+X+' can only watch us go.'):('We weep for '+O+'. '+(pens?'Penalties are so cruel.':'This is not the ending we dreamed of.')));}
  else if(style==='passion'){h=zh?(won?(isF?O+'，站上世界之巅！':O+'，梦想继续！'):'眼泪洒在了今夜'):(won?(isF?O+' are champions of the world!':O+': the dream goes on!'):'Tears on a summer night');
    b=zh?(won?('看台沸腾了。'+(hero?hero+'的进球让全场疯狂。':'')+mvp+'是今晚最耀眼的人。'):(X+'带走了我们的梦想。'+(pens?'点球决胜，命运弄人。':''))):(won?('The stands erupted. '+(hero?hero+'’s goal sent the place wild. ':'')+mvp+' shone brightest.'):(X+' took our dream away. '+(pens?'Decided by penalties — fate can be cruel.':'')));}
  else if(style==='tabloid'){
    if(won){h=zh?(O+'赢了！'+(hero||mvp)+'是英雄！'):((hero||mvp).toUpperCase()+' THE HERO!');b=zh?('我们早就说过！'+X+'被打得找不着北。'):('We told you so! '+X+' never knew what hit them.');}
    else if(pens){h=zh?'又是点球！又是心碎！':'PENALTIES. AGAIN.';b=zh?('为什么每次都是点球？'+O+'又一次倒在了罚球点前。'):('Why is it always penalties? '+O+' fall from the spot once more.');}
    else{h=zh?(O+'出局，谁来负责？'):('OUT! WHO’S TO BLAME?');b=zh?((isUser?'主教练的'+tac+'被证明是一场灾难。':'')+'回家吧。'):((isUser?'The manager’s '+tac.toLowerCase()+' was a disaster. ':'')+'Pack your bags.');}
  }else{var W=r.winner===ownSide?own:other,Lo=W===own?other:own,ws=r.score[W===own?ownSide:1-ownSide],ls=r.score[W===own?1-ownSide:ownSide];
    h=zh?(tn(W)+' '+ws+'–'+ls+' '+tn(Lo)+(pens?'，点球晋级':'')+(isF?'，夺得'+S.camp.year+'年世界杯':'')):(tn(W)+' '+ws+'–'+ls+' '+tn(Lo)+(pens?' on penalties':'')+(isF?' to win the '+S.camp.year+' World Cup':''));
    var all=goalsList(r,0).concat(goalsList(r,1));
    b=zh?((all.length?'进球：'+all.join('，')+'。':'双方120分钟互交白卷。')+'全场最佳：'+mvp+'。'+tn(S.team)+'采用'+r.teams[0].lu.formation+'阵型和'+t('tac_'+r.teams[0].lu.tactic)+'，'+tn(S.fix.opp)+'采用'+r.teams[1].lu.formation+'和'+t('tac_'+r.teams[1].lu.tactic)+'。'):
      ((all.length?'Goals: '+all.join(', ')+'. ':'No goals in open play. ')+'Man of the match: '+mvp+'. '+tn(S.team)+' set up in a '+r.teams[0].lu.formation+' with '+t('tac_'+r.teams[0].lu.tactic).toLowerCase()+'; '+tn(S.fix.opp)+' went '+r.teams[1].lu.formation+' with '+t('tac_'+r.teams[1].lu.tactic).toLowerCase()+'.');}
  return {h:h,b:b};
}
function fmtRate(n,ok){if(!n)return '–';var pc=Math.round(ok/n*100);return S.lang==='zh'?(n+'次 '+pc+'%'):(n+' · '+pc+'%');}
function statMax(r){var mx={km:0,tk:0,cc:0,as:0,dr:0,sp:0,lp:0};r.teams.forEach(function(T){Object.keys(T.minIn).forEach(function(id){var q=r.raw[id]||{};
  mx.km=Math.max(mx.km,q.km||0);mx.tk=Math.max(mx.tk,(q.tk||0)+(q.blk||0));mx.cc=Math.max(mx.cc,q.cc||0);mx.as=Math.max(mx.as,q.as||0);mx.dr=Math.max(mx.dr,q.dr||0);mx.sp=Math.max(mx.sp,q.sp||0);mx.lp=Math.max(mx.lp,q.lp||0);});});return mx;}
function ratingTable(r,s,mx){var T=r.teams[s],ids=Object.keys(T.minIn),R=r.ratings,zh=S.lang==='zh';
  var st=T.lu.xi,subs=ids.filter(function(id){return st.indexOf(id)<0;});
  function B(v,m,txt){return (m>0&&v===m)?'<b>'+txt+'</b>':txt;}
  function row(id){var p=P(id),q=r.raw[id]||{},ic='',cards='';
    if(q.g)ic+=zh?' 进'+q.g:' G'+q.g;
    if(q.rc)cards=' <span style="display:inline-block;width:9px;height:12px;background:#e0312a;border:1px solid #111"></span>';else if(q.yc)cards=' <span style="display:inline-block;width:9px;height:12px;background:#f4d35e;border:1px solid #111"></span>';
    var rt=R[id],tk=(q.tk||0)+(q.blk||0);
    return '<tr><td>'+p.no+' '+esc(p[S.lang])+'<span class="small muted">'+esc(ic)+'</span>'+cards+'</td><td class="num">'+(q.pm||0)+'′</td><td class="num">'+(rt!==undefined?'<span class="rt" style="background:'+rtColor(rt)+'">'+rt.toFixed(1)+'</span>':'–')+'</td>'+
      '<td class="num">'+B(q.km||0,mx.km,(q.km||0).toFixed(1))+'</td><td class="num">'+B(tk,mx.tk,String(tk))+'</td><td class="num">'+B(q.cc||0,mx.cc,String(q.cc||0))+'</td><td class="num">'+B(q.as||0,mx.as,String(q.as||0))+'</td>'+
      '<td class="num">'+B(q.dr||0,mx.dr,fmtRate(q.dr||0,q.drs||0))+'</td><td class="num">'+B(q.sp||0,mx.sp,fmtRate(q.sp||0,q.sps||0))+'</td><td class="num">'+B(q.lp||0,mx.lp,fmtRate(q.lp||0,q.lps||0))+'</td></tr>';}
  var H=zh?['出场','评分','跑动(公里)','抢断','关键传球','助攻','过人','短传','长传']:['Mins','Rating','Dist. (km)','Tackles','Key passes','Assists','Dribbles','Short passes','Long passes'];
  return '<div class="scroll"><table class="pt"><thead><tr><th>'+esc(tn(T.code))+'</th>'+H.map(function(h){return '<th class="num">'+esc(h)+'</th>';}).join('')+'</tr></thead><tbody>'+st.map(row).join('')+(subs.length?'<tr><td colspan="10" class="small muted">'+esc(t('bench'))+'</td></tr>'+subs.map(row).join(''):'')+'</tbody></table></div>';}
function renderPost(){
  var M=S.camp.matches[S.camp.matches.length-1],r=M.res,ev=M.ev,u=S.team,o=S.fix.opp,isF=S.fix.stage==='F',zh=S.lang==='zh';
  var MX=statMax(r);var R=r.ratings,mvp=Object.keys(R).sort(function(a,b){return R[b]-R[a];})[0];
  var st=r.stats,pt=st[0].poss+st[1].poss;
  var rows=[[t('poss'),Math.round(st[0].poss/pt*100)+'%',Math.round(st[1].poss/pt*100)+'%'],[t('shots'),st[0].shots,st[1].shots],[t('onT'),st[0].on,st[1].on],[t('corners'),st[0].corners,st[1].corners],[t('fouls'),st[0].fouls,st[1].fouls],[t('offs'),st[0].off,st[1].off],[t('yc'),st[0].yel,st[1].yel],[t('rc'),st[0].red,st[1].red],[t('saves'),st[0].saves,st[1].saves],[t('passAcc'),passAcc(r,0)+'%',passAcc(r,1)+'%']];
  var hA=postArticle(med(u).style,u,o,0,r,mvp,isF),hB=postArticle(med(o).style,o,u,1,r,mvp,isF),hN=postArticle('neutral',u,o,0,r,mvp,isF);
  var real=realForUser(),won=r.winner===0;
  var yourTxt=tn(u)+' '+r.score[0]+'–'+r.score[1]+' '+tn(o)+(r.et?' ('+t('aet')+')':'')+(r.pens?' · '+t('pso')+' '+r.pens.score[0]+'–'+r.pens.score[1]:'');
  var head=won?(isF?t('champ'):(zh?tn(u)+'杀进决赛！':tn(u)+' are into the final!')):(isF?(zh?tn(u)+'屈居亚军':tn(u)+' finish runners-up'):(zh?tn(u)+'止步半决赛':tn(u)+' go out in the semi-final'));
  var mp=P(mvp);
  var other='';
  if(S.otherRes){var orr=S.otherRes.res,of=S.otherRes.fix,w=orr.winner===0?of.a:of.b,l=w===of.a?of.b:of.a;
    var os=orr.winner===0?orr.score:[orr.score[1],orr.score[0]],op=orr.pens?(orr.winner===0?orr.pens.score:[orr.pens.score[1],orr.pens.score[0]]):null;
    var realW=of.real.winner,upset=realW!==w;
    other='<div class="voice"><div class="kicker">'+esc(t('otherSF'))+' · '+esc(lx(VENUES[of.venue]))+'</div><h3 style="margin:6px 0">'+esc(zh?(upset?'突发：':'')+tn(w)+' '+os[0]+'–'+os[1]+' '+tn(l)+(op?'（点球'+op[0]+'–'+op[1]+'）':'')+(upset?'，历史被改写！':''):(upset?'Shock: ':'')+tn(w)+' '+os[0]+'–'+os[1]+' '+tn(l)+(op?' ('+op[0]+'–'+op[1]+' pens)':'')+(upset?' — history rewritten!':''))+'</h3><p class="small">'+esc(zh?('真实历史：'+lx(of.real.note)):('In reality: '+lx(of.real.note)))+'</p></div>';}
  var voices=[['fa',ev.fa,ev.lines.fa],['room',ev.room,ev.lines.room],['fans',ev.fans,ev.lines.fans]].map(function(v){return '<div class="voice"><div class="lab">'+esc(t(v[0]))+'</div><div class="pct">'+v[1]+'</div><div class="meter"><b style="width:'+v[1]+'%"></b></div><p>“'+esc(v[2])+'”</p></div>';}).join('');
  var next=won&&!isF?'<button type="button" class="btn red" id="finB">'+esc(t('toFinal'))+'</button>':'<button type="button" class="btn red" id="sumB">'+esc(t('summary'))+'</button>';
  $('#app').innerHTML='<div class="extra"><div class="kicker">'+esc(t(S.fix.stage))+' · '+esc(fmtDate(S.fix.meta.date,S.fix.meta.dow))+' · '+esc(lx(VENUES[S.fix.meta.venue]))+'</div><h1 style="margin-top:6px">'+esc(head)+'</h1>'+
    '<div class="big">'+r.score[0]+' – '+r.score[1]+'</div><div>'+esc(tn(u))+' – '+esc(tn(o))+(r.et?' · '+esc(t('aet')):'')+(r.pens?' · '+esc(t('pso'))+' '+r.pens.score[0]+'–'+r.pens.score[1]:'')+'</div>'+
    '<p class="small">'+esc(goalsList(r,0).join(S.lang==='zh'?'，':', ')||'–')+' &nbsp;|&nbsp; '+esc(goalsList(r,1).join(S.lang==='zh'?'，':', ')||'–')+'</p></div>'+
   '<section class="cols2"><div class="mvp"><span class="rt" style="background:'+rtColor(R[mvp])+'">'+R[mvp].toFixed(1)+'</span><div><div class="kicker">'+esc(t('mvp'))+'</div><h2>'+esc(mp[S.lang])+'</h2><div class="small muted">'+esc(tn(mp.team))+' · '+esc(roleStr(mp))+'</div></div></div>'+
    '<div class="hist"><div class="kicker">'+esc(t('histT'))+'</div><p><b>'+esc(t('yourRes'))+CO()+'</b>'+esc(yourTxt)+'</p><p><b>'+esc(t('realRes'))+CO()+'</b>'+esc(real.txt)+'</p><p class="small">'+esc(real.goals)+SEP()+esc(real.note)+(real.same===false?(zh?' 你的决赛对阵与历史不同。':' Your final is not the one history saw.'):'')+'</p></div></section>'+
   '<section><h2 style="margin-bottom:8px">'+esc(t('mediaT'))+'</h2><div class="paper">'+
    [[med(u),hA],[med(o),hB],[MEDIA.INT,hN]].map(function(x){return '<article><div class="outlet">'+esc(lx(x[0]))+'</div><h3>'+esc(x[1].h)+'</h3><p>'+esc(x[1].b)+'</p></article>';}).join('')+'</div></section>'+
   '<section><h2 style="margin-bottom:8px">'+esc(t('evalT'))+' · '+ev.coach.toFixed(1)+'</h2><div class="cols3">'+voices+'</div></section>'+
   (other?'<section>'+other+'</section>':'')+
   '<section style="max-width:640px"><div><h2 style="margin-bottom:8px">'+esc(t('statsT'))+'</h2><table><thead><tr><th>'+'</th><th class="num">'+esc(tn(u))+'</th><th class="num">'+esc(tn(o))+'</th></tr></thead><tbody>'+rows.map(function(x){return '<tr><td>'+esc(x[0])+'</td><td class="num">'+esc(x[1])+'</td><td class="num">'+esc(x[2])+'</td></tr>';}).join('')+'</tbody></table></div>'+
    '</section><section><h2 style="margin-bottom:8px">'+esc(t('ratingsT'))+'</h2><p class="note">'+esc(t('statNote'))+'</p>'+ratingTable(r,0,MX)+'<div style="margin-top:18px">'+ratingTable(r,1,MX)+'</div></section>'+
   '<div class="sticky-go">'+next+'<button type="button" class="btn ghost" id="homeB">'+esc(t('home'))+'</button></div>';
  var f=$('#finB');if(f)f.onclick=function(){
    var orr=S.otherRes.res,of=S.otherRes.fix,w=orr.winner===0?of.a:of.b;
    S.fix={stage:'F',meta:curEd().final,opp:w,real:curEd().final.real};S.forecast=null;prepareOpponent();S.sel=null;go('setup');};
  var sb=$('#sumB');if(sb)sb.onclick=function(){go('summary');};
  $('#homeB').onclick=function(){go('home');};
}
function renderSummary(){
  var ms=S.camp.matches,last=ms[ms.length-1],zh=S.lang==='zh',champ=last.fix.stage==='F'&&last.rec.won;
  var status=champ?t('champ'):(last.fix.stage==='F'?t('runner'):t('outSF'));
  var avg=function(k){return Math.round(ms.reduce(function(a,m){return a+m.ev[k];},0)/ms.length);};
  var fa=last.ev.fa,room=avg('room'),fans=Math.round((avg('fans')+last.ev.fans)/2),coach=Math.round((fa+room+fans)/3)/10;
  var rows=ms.map(function(m){var r=m.res;return '<tr><td>'+esc(t(m.fix.stage))+'</td><td>'+esc(fmtDate(m.fix.meta.date,m.fix.meta.dow))+'</td><td>'+esc(tn(S.team)+' – '+tn(m.fix.opp))+'</td><td class="num">'+r.score[0]+'–'+r.score[1]+(r.pens?' ('+r.pens.score[0]+'–'+r.pens.score[1]+')':'')+'</td><td class="num">'+m.ev.coach.toFixed(1)+'</td></tr>';}).join('');
  var line=champ?(zh?'你带领'+tn(S.team)+'站上了世界之巅。这个夏天将被永远铭记。':'You took '+tn(S.team)+' to the top of the world. A summer that will never be forgotten.'):
    (last.fix.stage==='F'?(zh?'距离冠军只差一步。罗马之夜留下了遗憾，也留下了骄傲。':'One step short. Rome brought regret, and pride.'):(zh?'半决赛的出局令人遗憾，但这段旅程依然值得回味。':'Going out in the semi-final hurts, but the journey was worth it.'));
  $('#app').innerHTML='<div class="extra"><div class="kicker">'+esc(t('sumTitle'))+' · '+S.camp.year+'</div><h1 style="margin-top:6px">'+esc(tn(S.team))+CO()+esc(status)+'</h1><p class="lede">'+esc(line)+'</p></div>'+
   '<section class="cols3">'+[['fa',fa],['room',room],['fans',fans]].map(function(v){return '<div class="voice"><div class="lab">'+esc(t(v[0]))+'</div><div class="pct">'+v[1]+'</div><div class="meter"><b style="width:'+v[1]+'%"></b></div></div>';}).join('')+'</section>'+
   '<section><h2>'+esc(t('avgEval'))+CO()+coach.toFixed(1)+' / 10</h2><div class="scroll" style="margin-top:10px"><table><thead><tr><th>'+esc(t('stage'))+'</th><th>'+esc(t('date'))+'</th><th>'+esc(t('team'))+'</th><th class="num">'+esc(t('result'))+'</th><th class="num">'+esc(t('coachRt'))+'</th></tr></thead><tbody>'+rows+'</tbody></table></div></section>'+
   '<div class="sticky-go"><button type="button" class="btn red" id="againB">'+esc(t('again'))+'</button><button type="button" class="btn ghost" id="carB">'+esc(t('career'))+'</button></div>';
  $('#againB').onclick=function(){go('home');};$('#carB').onclick=function(){go('career');};
}
function renderCareer(){
  var C=S.career,ms=C.matches,zh=S.lang==='zh';
  var w=ms.filter(function(m){return m.won&&!m.pens;}).length,d=ms.filter(function(m){return !!m.pens;}).length,l=ms.length-w-d;
  var titles=ms.filter(function(m){return m.stage==='F'&&m.won;}).length;
  var rows=ms.slice().reverse().map(function(m){var dt=new Date(m.ts);return '<tr><td>'+dt.getFullYear()+'-'+String(dt.getMonth()+1).padStart(2,'0')+'-'+String(dt.getDate()).padStart(2,'0')+'</td><td>'+esc(tn(m.team))+'</td><td>'+esc(m.year+' '+t(m.stage))+'</td><td>'+esc(tn(m.team)+' – '+tn(m.opp))+'</td><td class="num">'+m.score[0]+'–'+m.score[1]+(m.pens?' ('+m.pens[0]+'–'+m.pens[1]+')':'')+'</td><td class="num">'+m.coach.toFixed(1)+'</td></tr>';}).join('');
  var ach=ACH.map(function(a){var on=!!C.ach[a[0]];return '<div class="'+(on?'':'lock')+'"><b>'+esc(zh?a[1]:a[2])+'</b><span class="small">'+esc(zh?a[3]:a[4])+'</span>'+(on?'':'<div class="small muted">'+esc(t('lockedT'))+'</div>')+'</div>';}).join('');
  $('#app').innerHTML='<div class="extra"><h1>'+esc(t('careerT'))+'</h1></div>'+
   '<section class="cols3"><div class="voice"><div class="lab">'+esc(t('matches'))+'</div><div class="pct">'+ms.length+'</div></div><div class="voice"><div class="lab">'+esc(t('wdl'))+'</div><div class="pct">'+w+' / '+d+' / '+l+'</div><div class="small muted">'+esc(zh?'点球决胜计为平局':'Shoot-outs count as draws')+'</div></div><div class="voice"><div class="lab">'+esc(t('titles'))+'</div><div class="pct">'+titles+'</div></div></section>'+
   '<section><h2 style="margin-bottom:10px">'+esc(t('achT'))+' · '+Object.keys(C.ach).length+'/'+ACH.length+'</h2><div class="ach">'+ach+'</div></section>'+
   '<section><div class="scroll">'+(ms.length?'<table><thead><tr><th>'+esc(t('date'))+'</th><th>'+esc(t('team'))+'</th><th>'+esc(t('stage'))+'</th><th></th><th class="num">'+esc(t('result'))+'</th><th class="num">'+esc(t('coachRt'))+'</th></tr></thead><tbody>'+rows+'</tbody></table>':'<p class="muted">'+esc(t('noMatch'))+'</p>')+'</div></section>'+
   '<div class="sticky-go"><button type="button" class="btn red" id="homeB">'+esc(t('home'))+'</button></div>';
  $('#homeB').onclick=function(){go('home');};
}
// ---- 启动 ----
$('#brand').onclick=function(){if(S.screen==='match'&&!(S.pb&&S.pb.done))return;go('home');};
$('#careerBtn').onclick=function(){if(S.screen==='match'&&!(S.pb&&S.pb.done))return;S.backFrom=S.screen;go('career');};
function setLang(l){S.lang=l;try{localStorage.setItem('wcm-lang',l);}catch(e){}
  if(S.screen==='match'){header();var keep=S.pb;renderMatch();}else render();}
$('#lzh').onclick=function(){setLang('zh');};$('#len').onclick=function(){setLang('en');};
render();
