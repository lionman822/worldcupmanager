// ===== 赛前预测、媒体文案、解说词 =====
function bestOut(code,ids){return ids.map(P).filter(function(p){return !p.gk;}).sort(function(a,b){return b.ovr-a.ovr;})[0];}
function userCritic(){
  var lu=S.lu,sq=squad(S.team),zh=S.lang==='zh';
  var oop=lu.xi.map(function(id,i){return {p:P(id),r:FORMATIONS[lu.formation][i][0]};}).filter(function(o){return fit(o.p,o.r)<.85;});
  var bench=sq.filter(function(p){return !p.gk&&lu.xi.indexOf(p.id)<0;}).sort(function(a,b){return b.ovr-a.ovr;})[0];
  var gks=sq.filter(function(p){return p.gk;}).sort(function(a,b){return b.gk-a.gk;});
  if(bench&&bench.ovr>=86)return zh?(bench.zh+'竟然坐在替补席'):(bench.en+' left on the bench');
  if(oop.length)return zh?('让'+oop[0].p.zh+'去踢'+ROLE_NAME.zh[oop[0].r]):(oop[0].p.en+' played at '+ROLE_NAME.en[oop[0].r]);
  if(P(lu.xi[0]).gk&&P(lu.xi[0]).gk<gks[0].gk-4)return zh?('首发门将不是'+gks[0].zh):(gks[0].en+' not in goal');
  return null;
}
function tacNote(){
  var u=S.lu.tactic,o=S.oppLu.tactic,c=cbonus(u,o),zh=S.lang==='zh',s='';
  if(c>0)s=zh?(tn(S.team)+'的'+t('tac_'+u)+'恰好克制'+tn(S.fix.opp)+'的'+t('tac_'+o)+'。'):(tn(S.team)+'’s '+t('tac_'+u).toLowerCase()+' is exactly the answer to '+tn(S.fix.opp)+'’s '+t('tac_'+o).toLowerCase()+'.');
  else if(c<0)s=zh?(tn(S.fix.opp)+'的'+t('tac_'+o)+'正好克制'+tn(S.team)+'的'+t('tac_'+u)+'，这是隐患。'):(tn(S.fix.opp)+'’s '+t('tac_'+o).toLowerCase()+' cuts straight through '+tn(S.team)+'’s '+t('tac_'+u).toLowerCase()+'. A worry.');
  else s=zh?('双方战术没有明显的克制关系，比拼的是球员个人能力。'):('Neither tactic has the edge on the other; this comes down to the players.');
  if(S.lu.free)s+=zh?(' '+pn(S.lu.free)+'获准不回防，'+tn(S.team)+'的反击会更锋利，但防线也会更单薄。'):(' '+pn(S.lu.free)+' has a free role: sharper on the break, thinner at the back.');
  if(u==='wing'&&S.oppLu.formation==='532')s+=zh?' 对手摆出五后卫，边路传中会很吃力。':' Against a back five, crossing will be hard work.';
  return s;
}
function pct(x){return Math.round(x*100)+'%';}
function previewArticle(style,own,other,pOwn,ownStar,otherStar,critic,pred,isFinal){
  var zh=S.lang==='zh',h,b,O=tn(own),X=tn(other),os=ownStar[S.lang],xs=otherStar[S.lang];
  if(style==='data'){
    h=zh?(pOwn>=.5?'模型推演：'+O+'胜面'+pct(pOwn):'数字不会说谎：'+O+'只有'+pct(pOwn)+'胜算'):(pOwn>=.5?'The numbers favour '+O+' ('+pct(pOwn)+')':'The numbers say '+O+' are underdogs ('+pct(pOwn)+')');
    b=zh?('本报模型逐分钟推演了这场'+(isFinal?'决赛':'半决赛')+'。'+os+'是'+O+'最稳定的输出点，但'+X+'的'+xs+'同样需要重点盯防。'):('Our model ran this '+(isFinal?'final':'semi-final')+' minute by minute. '+os+' is '+O+'’s most reliable source of danger, but '+X+'’s '+xs+' needs close marking.');
    if(critic)b+=zh?(' 存疑之处：'+critic+'。'):(' A question mark: '+critic+'.');
  }else if(style==='fervor'){
    h=zh?(os+'，'+(isFinal?'把奖杯带回家！':'带我们杀进决赛！')):(os+', '+(isFinal?'bring the cup home!':'take us to the final!'));
    b=zh?('整个国家都在为'+O+'祈祷。'+X+'再强大，也挡不住'+os+'的魔法。'):('A whole nation is praying for '+O+'. However strong '+X+' are, they cannot stop the magic of '+os+'.');
    if(critic)b+=zh?(' 只是我们不明白：为什么'+critic+'？'):(' But we do not understand: why '+critic+'?');
  }else if(style==='passion'){
    h=zh?(O+'的夏夜，'+os+'的舞台'):('A summer night for '+O+', a stage for '+os);
    b=zh?('看台将被点燃。'+O+'必须用激情压倒'+X+'，'+os+'已经准备好了。小心'+xs+'。'):('The stands will be on fire. '+O+' must overwhelm '+X+' with passion, and '+os+' is ready. Beware '+xs+'.');
    if(critic)b+=zh?(' 不过，'+critic+'，这让人担心。'):(' Still, '+critic+' — that is a worry.');
  }else if(style==='tabloid'){
    if(critic&&own===S.team){h=zh?'主教练疯了吗？':'HAS THE GAFFER LOST IT?';b=zh?(critic+'——本报读者已经炸锅。'):(critic.charAt(0).toUpperCase()+critic.slice(1)+'. Our readers are fuming.');}
    else{h=zh?(pOwn>=.42?O+'，冲啊！':'醒醒吧，'+O+'！'):(pOwn>=.42?'GO ON, '+O.toUpperCase()+'!':'WAKE UP, '+O.toUpperCase()+'!');
      b=zh?(X+'？我们怕过谁！'+os+'会让他们好看。'):(X+'? We fear nobody! '+os+' will show them.');}
  }
  return {h:h,b:b,pred:pred};
}
function buildPreview(){
  var fc=S.forecast,u=S.team,o=S.fix.opp,isF=S.fix.stage==='F';
  var pU=fc.winA+fc.pens*.5,pO=fc.winB+fc.pens*.5;
  var us=bestOut(u,S.lu.xi),os=bestOut(o,S.oppLu.xi),crit=userCritic();
  var lk=fc.likely;
  var homePred=crit&&TEAMS[u].media==='ENG'?[lk[0],lk[0]]:[Math.max(lk[0],lk[1]+1),lk[1]];
  var oppPred=[lk[0],Math.max(lk[1],lk[0]+1)];
  var A=previewArticle(med(u).style,u,o,pU,us,os,crit,homePred,isF);
  var B=previewArticle(med(o).style,o,u,pO,os,us,null,[oppPred[1],oppPred[0]],isF);
  var zh=S.lang==='zh',fav=pU>=pO?u:o;
  var N={h:zh?(tn(u)+' 对 '+tn(o)+'：'+(Math.abs(pU-pO)<.08?'五五开':tn(fav)+'略占上风')):(tn(u)+' v '+tn(o)+': '+(Math.abs(pU-pO)<.08?'too close to call':tn(fav)+' slight favourites')),
    b:(zh?('在200次模拟中，'+tn(u)+'常规时间或加时取胜'+pct(fc.winA)+'，'+tn(o)+'取胜'+pct(fc.winB)+'，'+pct(fc.pens)+'进入点球大战。'):('Across 200 simulations '+tn(u)+' win in normal or extra time '+pct(fc.winA)+' of the time, '+tn(o)+' '+pct(fc.winB)+', with '+pct(fc.pens)+' going to penalties.'))+' '+tacNote(),pred:lk};
  return {home:A,opp:B,neu:N,us:us,os:os};
}
function renderPreview(){
  if(!S.forecast){S.forecast=forecast(S.team,S.lu,S.fix.opp,S.oppLu,curEd().rules,200);}
  var fc=S.forecast,pv=buildPreview(),u=S.team,o=S.fix.opp;
  function art(outlet,a,l,r){return '<article><div class="outlet">'+esc(lx(outlet))+'</div><h3>'+esc(a.h)+'</h3><div class="predsc">'+esc(tn(l))+' '+a.pred[0]+'–'+a.pred[1]+' '+esc(tn(r))+'</div><p>'+esc(a.b)+'</p></article>';}
  var oT=TEAMS[o],uT=TEAMS[u];
  function xi(lu,code){return '<ol class="xilist">'+lu.xi.map(function(id,i){var p=P(id);return '<li>'+p.no+' '+esc(p[S.lang])+' <span class="muted small">'+esc(ROLE_NAME[S.lang][FORMATIONS[lu.formation][i][0]])+(lu.captain===id?(S.lang==='zh'?' · 队长':' · capt.'):'')+(lu.free===id?' · '+t('freeTag'):'')+'</span></li>';}).join('')+'</ol>';}
  var c1=uT.col,c2=oT.col===c1||(oT.col==='#f4f1ea'&&c1==='#f4f1ea')?oT.alt:oT.col;
  $('#app').innerHTML=briefHtml()+'<section><div class="kicker">'+esc(t('predTitle'))+'</div>'+
   '<div class="paper" style="margin-top:8px">'+art(med(u),pv.home,u,o)+art(med(o),{h:pv.opp.h,b:pv.opp.b,pred:pv.opp.pred},o,u)+art(MEDIA.INT,pv.neu,u,o)+'</div>'+
   '<div style="margin-top:16px"><div class="lab">'+esc(t('winProb',{n:200}))+'</div><div class="prob">'+
    '<div style="width:'+pct(fc.winA)+';background:'+(c1==='#f4f1ea'?'#444':c1)+'">'+esc(t('winA',{t:tn(u)}))+' '+pct(fc.winA)+'</div>'+
    '<div style="width:'+pct(fc.pens)+';background:#777">'+(fc.pens>.08?esc(t('winPens'))+' '+pct(fc.pens):'')+'</div>'+
    '<div style="width:'+pct(fc.winB)+';background:'+(c2==='#f4f1ea'?'#444':c2)+'">'+esc(t('winA',{t:tn(o)}))+' '+pct(fc.winB)+'</div></div></div>'+
   '<div class="scout ruled"><div><h3>'+esc(t('yourXI'))+' · '+S.lu.formation+' · '+esc(t('tac_'+S.lu.tactic))+'</h3>'+xi(S.lu,u)+'</div>'+
    '<div><h3>'+esc(t('oppXI'))+' · '+S.oppLu.formation+' · '+esc(t('tac_'+S.oppLu.tactic))+'</h3>'+xi(S.oppLu,o)+'</div></div></section>'+
   '<div class="sticky-go"><button type="button" class="btn ghost" id="backB">'+esc(t('back'))+'</button><button type="button" class="btn red" id="koB">'+esc(t('kickoff'))+'</button></div>';
  $('#backB').onclick=function(){go('setup');};
  $('#koB').onclick=function(){startMatch();};
}

// ---- 解说词 ----
var CT={
kickoff:{zh:['裁判一声哨响，比赛开始！','{venue}灯火通明，比赛开球了！'],en:['The referee blows and we are under way!','Under the lights at {venue}, we kick off!']},
build:{
 through:{zh:['{p}一脚直塞，找到了{q}！','{p}和队友连续短传撞墙，球到了{q}脚下！'],en:['{p} threads it through for {q}!','Quick one-twos and {p} finds {q}!']},
 long:{zh:['{p}后场长传，{q}抢到落点！','一记长传越过中场，{q}拿到球了！'],en:['{p} goes long and {q} wins it!','A long ball over the top and {q} is on to it!']},
 counter:{zh:['{t}断球反击！{p}带球推进，交给{q}！','闪电反击！{p}一传找到插上的{q}！'],en:['{t} break! {p} drives on and feeds {q}!','Lightning counter! {p} slips in {q}!']},
 press:{zh:['{t}前场逼抢得手！{p}抢断后分给{q}！'],en:['{t} win it high up the pitch! {p} steals and squares to {q}!']},
 cross:{zh:['{p}边路突破，起脚传中，{q}在禁区里等着！','{p}下底传中！{q}冲向前点！'],en:['{p} beats his man and crosses for {q}!','{p} gets to the byline and swings it in for {q}!']},
 move:{zh:['{p}中路持球，分给{q}。','{t}耐心组织，{p}找到{q}。'],en:['{p} carries it through the middle and finds {q}.','Patient build-up from {t}; {p} picks out {q}.']},
 shot_far:{zh:['{p}把球回敲给{q}，后者准备远射！'],en:['{p} lays it back for {q}, who lines one up from distance!']}},
goal:{
 def:{zh:['球进啦！{p}破门！比分{s}！','进了！{p}冷静推射得手！{s}！','{p}！球应声入网！{t}{s}！'],en:['GOAL! {p} scores! {s}!','In! {p} finishes coolly! {s}!','{p}! The net bulges! {t} {s}!']},
 header:{zh:['{p}高高跃起头球攻门——球进了！{s}！'],en:['{p} rises highest and heads it in! {s}!']},
 fk:{zh:['{p}的任意球绕过人墙直挂死角！{s}！'],en:['{p} curls the free kick over the wall and into the top corner! {s}!']},
 pen:{zh:['{p}罚出点球——稳稳命中！{s}！'],en:['{p} steps up… and scores the penalty! {s}!']},
 counter:{zh:['{p}单刀面对门将，冷静推射！球进了！{s}！'],en:['{p} is clean through… and slots it home! {s}!']},
 shot_far:{zh:['{p}远射！球像炮弹一样钻进球门！{s}！'],en:['{p} lets fly from distance — what a strike! {s}!']}},
assist:{zh:['（助攻：{q}）'],en:[' (assist: {q})']},
save:{zh:['{p}射门！被{q}扑出！','{p}起脚打门，{q}稳稳抱住。','{q}神勇！飞身扑出{p}的射门！'],en:['{p} shoots — saved by {q}!','{p} tries his luck; {q} gathers comfortably.','Brilliant from {q}! He flies to keep out {p}!']},
miss:{zh:['{p}射门偏出！','{p}起脚太高，球飞上看台。','可惜！{p}的射门擦着立柱偏出。'],en:['{p} shoots wide!','{p} blazes it over the bar.','So close! {p}’s effort shaves the post.']},
post:{zh:['砰！{p}的射门击中门柱！','{p}一脚劲射打在横梁上弹出！'],en:['Off the post! {p} is denied by the woodwork!','{p} smashes it against the crossbar!']},
block:{zh:['{p}准备射门，被{q}关键封堵！','{q}及时上抢，破坏了{p}的射门。'],en:['{p} pulls the trigger but {q} blocks!','{q} gets across to stop {p} shooting.']},
corner:{zh:['{t}获得角球，{p}主罚。','{p}走向角旗区，准备开出角球。'],en:['Corner to {t}; {p} takes it.','{p} jogs over to take the corner.']},
foul:{zh:['{p}放倒了{q}，裁判鸣哨。','{p}对{q}犯规。'],en:['{p} brings down {q}. Free kick.','Foul by {p} on {q}.']},
foulS:{zh:['{p}对{q}凶狠铲球！'],en:['A wild lunge from {p} on {q}!']},
yellow:{zh:['{p}吃到黄牌。','裁判向{p}出示黄牌。'],en:['{p} is booked.','Yellow card for {p}.']},
red:{zh:['红牌！{p}被直接罚下！{t}少一人作战！'],en:['Red card! {p} is sent off! {t} are down to ten!']},
red2:{zh:['{p}两黄变一红，被罚下场！'],en:['A second yellow for {p} — he is off!']},
penalty:{zh:['点球！{q}在禁区内被放倒！{p}站上罚球点。'],en:['Penalty! {q} is brought down in the box! {p} will take it.']},
pensave:{zh:['{p}的点球被{q}扑出！'],en:['{q} saves {p}’s penalty!']},
penmiss:{zh:['{p}罚丢了点球！球打偏了！'],en:['{p} misses the penalty! Wide!']},
fk:{zh:['{t}获得前场任意球，{p}准备直接攻门。'],en:['Free kick in a dangerous spot for {t}; {p} stands over it.']},
fksave:{zh:['{p}的任意球被{q}扑出。'],en:['{p}’s free kick is pushed away by {q}.']},
fkmiss:{zh:['{p}的任意球打在人墙上。','{p}的任意球高出横梁。'],en:['{p}’s free kick hits the wall.','{p} sends the free kick over.']},
offside:{zh:['{p}越位了，进攻被吹停。'],en:['{p} is flagged offside.']},
injury:{zh:['{p}倒地不起，看起来受伤了。'],en:['{p} is down and looks hurt.']},
sub_tired:{zh:['{t}换人：{q}换下体能透支的{p}。'],en:['{t} change: {q} on for the tiring {p}.']},
sub_attack:{zh:['{t}加强进攻：{q}替换{p}登场。'],en:['{t} go for it: {q} replaces {p}.']},
sub_defend:{zh:['{t}巩固防守：{q}换下{p}。'],en:['{t} shore things up: {q} on for {p}.']},
sub_injury:{zh:['{t}被迫换人：{q}替换受伤的{p}。'],en:['Forced change for {t}: {q} replaces the injured {p}.']},
backpass:{zh:['{t}开始拖延时间：后卫回传，门将{p}直接用手抱住——1990年这完全合法。'],en:['{t} slow it down: a back-pass, and {p} simply picks it up — perfectly legal in 1990.']},
flow:{short:{zh:['{t}在中场来回倒脚，耐心寻找机会。'],en:['{t} keep it in midfield, probing patiently.']},long:{zh:['{t}又是一脚长传找前锋。'],en:['Another long ball forward from {t}.']},counter:{zh:['{t}收缩防守，等待反击的机会。'],en:['{t} sit deep and wait to break.']},press:{zh:['{t}全线压上，逼抢对手出球。'],en:['{t} press high and squeeze the space.']},wing:{zh:['{t}在边路反复冲击。'],en:['{t} keep going down the flanks.']}},
half:{zh:['上半场结束，比分{s}。'],en:['Half-time: {s}.']},
ft90:{zh:['90分钟结束，比分{s}。'],en:['Ninety minutes played: {s}.']},
ft90lv:{zh:['90分钟战成{s}，比赛将进入加时赛！'],en:['{s} after ninety minutes — we are going to extra time!']},
etstart:{zh:['加时赛开始！'],en:['Extra time is under way!']},
ethalf:{zh:['加时赛上半场结束，比分{s}。'],en:['End of the first period of extra time: {s}.']},
shootout:{zh:['120分钟战罢仍未分出胜负——点球大战！'],en:['Still level after 120 minutes — it’s a penalty shoot-out!']},
end:{zh:['全场比赛结束！最终比分{s}。'],en:['Full-time! It finishes {s}.']},
golden:{zh:['金球！比赛立即结束！'],en:['Golden goal! It’s all over!']},
freerole:{zh:['回放显示，{p}在丢球时没有回防，{t}的防线少了一个人。'],en:['The replay shows {p} never tracked back; {t} were a man short at the back.']},
so_goal:{zh:['{p}罚进！'],en:['{p} scores!']},so_saved:{zh:['{q}扑出了{p}的点球！'],en:['{q} saves from {p}!']},so_miss:{zh:['{p}罚丢了！'],en:['{p} misses!']}
};
function pickT(arr,v){return arr[v%arr.length];}
function evText(e,res){
  var lang=S.lang,T=res.teams[e.side],tname=tn(T.code),sc=e.score?e.score[0]+'–'+e.score[1]:'';
  var ctx={p:e.pid?pn(e.pid):'',q:e.pid2?pn(e.pid2):'',t:tname,s:sc,venue:lx(VENUES[S.fix.meta.venue])};
  var tpl;
  switch(e.type){
    case 'build':tpl=pickT((CT.build[e.kind]||CT.build.move)[lang],e.v);break;
    case 'goal':tpl=pickT((CT.goal[e.kind]||CT.goal.def)[lang],e.v);if(e.pid2&&e.kind!=='pen'&&e.kind!=='fk')tpl+=CT.assist[lang][0];break;
    case 'foul':tpl=pickT((e.serious?CT.foulS:CT.foul)[lang],e.v);break;
    case 'sub':tpl=pickT(CT['sub_'+e.reason][lang],e.v);break;
    case 'flow':tpl=pickT(CT.flow[e.kind][lang],e.v);break;
    case 'ft90':tpl=pickT((e.score[0]===e.score[1]?CT.ft90lv:CT.ft90)[lang],e.v);break;
    case 'half':case 'ethalf':case 'end':ctx.s=tn(res.teams[0].code)+' '+e.score[0]+'–'+e.score[1]+' '+tn(res.teams[1].code);if(e.type==='end'&&res.pens)ctx.s+=(lang==='zh'?'（点球 ':' (pens ')+res.pens.score[0]+'–'+res.pens.score[1]+(lang==='zh'?'）':')');tpl=pickT(CT[e.type][lang],e.v);break;
    case 'so':tpl=pickT(CT['so_'+e.res][lang],e.v);break;
    default:tpl=CT[e.type]?pickT(CT[e.type][lang],e.v):e.type;
  }
  for(var k in ctx)tpl=tpl.split('{'+k+'}').join(ctx[k]);
  return tpl;
}
