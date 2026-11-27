// ===== 界面：通用、首页、布阵 =====
var L={
zh:{brand:'世界杯足球经理',brandSub:'1990–2026 · 十届世界杯',career:'生涯档案',
 mastSub:'执教一支四强球队，从半决赛打到决赛',mastL:'十届世界杯 · 四十支四强',mastR:'{y}年 · {h}',
 heroTitle:'{y}年，四支球队离冠军只差两场比赛',
 heroLede:'挑一支球队，坐上主教练的位置。你决定阵型、战术、首发十一人和定位球人选，然后比赛自动进行。真实的日期，真实的球场，结局由你改写。',
 pickYear:'选择一届世界杯',soon:'即将推出',pickTeam:'选择你的球队',coachOf:'主教练',sfvs:'半决赛对手',
 SF:'半决赛',F:'决赛',ref:'主裁判',ko:'开球',opp:'对手',scout:'球探报告',oppIs:'对手{t}',oppCoach:'（主教练：{c}）',scoutPlan:'预计阵型{f}，战术{t}',youCoach:'你执教：{t}',replaces:'（接替{c}）',likely:'预计阵型与战术',
 formation:'阵型',tactic:'战术',subStyle:'换人风格（助理教练执行）',squad:'当届大名单',auto:'自动推荐阵容',clear:'清空',
 captain:'队长',fk:'任意球',corner:'角球',pens:'点球顺序',penN:'第{n}个',setPieces:'定位球与队长',
 needXI:'还需要选择{n}名首发球员',gkWarn:'门将位置上不是门将',penDup:'点球顺序中有重复球员',fitWarn:'{n}名球员不在熟悉的位置',
 toPreview:'提交名单，查看赛前预测',back:'返回',selSlotHint:'先点一个位置，再点球员；或先点球员，再点位置。',
 inXI:'首发',remove:'移出首发',legal:'法定全名',
 aDef:'防守',aPos:'站位',aCtl:'控球技术',aDrb:'过人',aSht:'射门',aSp:'短传',aLp:'长传',aSpd:'冲刺速度',aSta:'耐力',aMen:'精神属性',aFk:'定位球',aCk:'角球',aPk:'点球',aStr:'冲撞力',free:'不回防球员',freeNone:'不设置',freeNote:'只能从前锋位置（前锋、左边锋、右边锋）上选。他不参与防守：体能消耗减少约三成，射门和组织进攻效果提高约6%，反击时更容易拿球打门；代价是全队防守下降约3%。',freeTag:'不回防',gk:'门将总分',ovr:'综合',
 colNo:'号',colName:'球员',colPos:'位置',
 tac_short:'短传渗透',tac_long:'长传冲吊',tac_counter:'防守反击',tac_press:'高位逼抢',tac_wing:'边路传中',
 td_short:'控球为主，靠短传一点点撕开防线。',td_long:'跳过中场，长传找前锋，控球率会偏低。',td_counter:'收缩防守，断球后快速反击，速度型前锋更致命。',td_press:'在对方半场就开始抢，体能消耗大。',td_wing:'从两翼推进传中，有头球好的中锋时更有威力。',
 beats:'克制',beatenBy:'被克制',none:'无',
 sub_conservative:'保守',sub_balanced:'平衡',sub_aggressive:'激进',
 sd_conservative:'领先时换上防守球员，轻易不冒险。',sd_balanced:'按体能和比分正常轮换。',sd_aggressive:'落后或平局时早早换上进攻球员。',
 rule1990:'1990年规则：每场最多换2人；没有回传球规则，门将可以用手接队友回传；加时赛踢满30分钟，没有金球制。',
 estNote:'球员属性为本游戏根据当届表现与声誉估算的游戏数值，非官方数据。',
 kickoff:'开球！',predTitle:'赛前预测',winProb:'胜率估算（{n}次模拟）',winA:'{t}胜',winPens:'点球决胜',
 oppXI:'对手首发',yourXI:'你的首发',
 speed:'速度',pause:'暂停',play:'继续',skip:'跳到结果',report:'查看赛后报告',half:'中场休息',ft:'全场结束',et:'加时赛',so:'点球大战',
 poss:'控球率',shots:'射门',onT:'射正',corners:'角球',fouls:'犯规',offs:'越位',yc:'黄牌',rc:'红牌',saves:'扑救',passAcc:'传球成功率',
 statsT:'比赛数据',ratingsT:'球员评分与个人数据',statNote:'过人、短传、长传显示为尝试次数和成功率；抢断包含封堵射门；每项数据的全场最高者加粗显示。',mvp:'全场最佳',mediaT:'媒体点评',evalT:'对主教练的评价',fa:'足协主席',room:'更衣室',fans:'球迷',
 histT:'真实历史',yourRes:'你的结果',realRes:'真实结果',otherSF:'另一场半决赛',toFinal:'进入决赛布阵',summary:'查看执教总结',home:'回到首页',again:'再执教一次',
 aet:'加时',pso:'点球',min:'分钟',sub:'换人',goals:'进球',
 sumTitle:'执教总结',champ:'世界冠军！',runner:'屈居亚军',outSF:'止步半决赛',avgEval:'综合评价',
 careerT:'教练生涯档案',achT:'成就',matches:'执教场次',wdl:'胜/平/负',titles:'冠军',noMatch:'还没有执教记录。',date:'日期',team:'球队',stage:'阶段',result:'比分',coachRt:'评价',
 unlocked:'解锁成就：{a}',playedMin:'出场',starter:'首发',bench:'替补',
 ptsFor:'{t} 进球',yourTeam:'你的球队',lockedT:'未解锁'},
en:{brand:'World Cup Football Manager',brandSub:'1990–2026 · ten World Cups',career:'Career',
 mastSub:'Take charge of a semi-finalist and see it through to the final',mastL:'Ten World Cups · forty semi-finalists',mastR:'{h} {y}',
 heroTitle:'{y}: four teams, two matches from the trophy',
 heroLede:'Pick a team and take the manager’s seat. You choose the formation, tactics, starting XI and set-piece takers; then the match plays itself. Real dates, real stadiums, your ending.',
 pickYear:'Choose a World Cup',soon:'Coming soon',pickTeam:'Choose your team',coachOf:'Manager',sfvs:'Semi-final opponent',
 SF:'Semi-final',F:'Final',ref:'Referee',ko:'Kick-off',opp:'Opponent',scout:'Scouting report',oppIs:'Opponent: {t}',oppCoach:' (manager: {c})',scoutPlan:'expected {f}, {t}',youCoach:'You manage: {t}',replaces:' (in place of {c})',likely:'Expected shape and tactic',
 formation:'Formation',tactic:'Tactic',subStyle:'Substitution style (assistant’s call)',squad:'Tournament squad',auto:'Suggest a line-up',clear:'Clear',
 captain:'Captain',fk:'Free kicks',corner:'Corners',pens:'Penalty order',penN:'No. {n}',setPieces:'Captain and set pieces',
 needXI:'Pick {n} more starters',gkWarn:'The goalkeeper slot has no goalkeeper',penDup:'A player appears twice in the penalty order',fitWarn:'{n} players are out of position',
 toPreview:'Submit team sheet, see the preview',back:'Back',selSlotHint:'Tap a position, then a player — or a player, then a position.',
 inXI:'Starting',remove:'Take out of the XI',legal:'Full legal name',
 aDef:'Defending',aPos:'Positioning',aCtl:'Ball control',aDrb:'Dribbling',aSht:'Shooting',aSp:'Short passing',aLp:'Long passing',aSpd:'Sprint speed',aSta:'Stamina',aMen:'Mentality',aFk:'Free kicks',aCk:'Corners',aPk:'Penalties',aStr:'Strength',free:'Free role (no tracking back)',freeNone:'None',freeNote:'Only a player in a forward slot (ST, LW or RW). He skips defensive work: about 30% less stamina used, about 6% more effective in attack and first in line on the counter; the team defends about 3% worse.',freeTag:'free role',gk:'Goalkeeping',ovr:'Overall',
 colNo:'No.',colName:'Player',colPos:'Pos.',
 tac_short:'Short passing',tac_long:'Long ball',tac_counter:'Counter-attack',tac_press:'High press',tac_wing:'Wing play',
 td_short:'Keep the ball and pick the defence apart with short passes.',td_long:'Skip midfield and hit the forwards early; expect less possession.',td_counter:'Sit deep and break fast; quick forwards are deadly.',td_press:'Win the ball in their half; costly on stamina.',td_wing:'Go wide and cross; stronger with a good header of the ball up front.',
 beats:'Beats',beatenBy:'Beaten by',none:'none',
 sub_conservative:'Conservative',sub_balanced:'Balanced',sub_aggressive:'Aggressive',
 sd_conservative:'Brings on defenders when ahead; takes no risks.',sd_balanced:'Rotates by stamina and the scoreline.',sd_aggressive:'Throws on attackers early when level or behind.',
 rule1990:'1990 rules: two substitutions per match; no back-pass rule, so keepers may handle back-passes; extra time runs the full 30 minutes, no golden goal.',
 estNote:'Player attributes are game ratings estimated from tournament form and reputation, not official data.',
 kickoff:'Kick off!',predTitle:'Match preview',winProb:'Win chances ({n} simulations)',winA:'{t} win',winPens:'Penalties',
 oppXI:'Opponent XI',yourXI:'Your XI',
 speed:'Speed',pause:'Pause',play:'Resume',skip:'Skip to result',report:'Match report',half:'Half-time',ft:'Full-time',et:'Extra time',so:'Penalty shoot-out',
 poss:'Possession',shots:'Shots',onT:'On target',corners:'Corners',fouls:'Fouls',offs:'Offsides',yc:'Yellow cards',rc:'Red cards',saves:'Saves',passAcc:'Pass accuracy',
 statsT:'Match stats',ratingsT:'Player ratings and stats',statNote:'Dribbles and passes show attempts and success rate; tackles include blocked shots; the match high in each column is in bold.',mvp:'Man of the match',mediaT:'What the papers say',evalT:'Verdict on the manager',fa:'FA president',room:'Dressing room',fans:'Supporters',
 histT:'What really happened',yourRes:'Your result',realRes:'Real result',otherSF:'Other semi-final',toFinal:'Pick the final XI',summary:'Campaign summary',home:'Home',again:'Manage again',
 aet:'a.e.t.',pso:'pens',min:'min',sub:'Sub',goals:'Goals',
 sumTitle:'Campaign summary',champ:'World champions!',runner:'Runners-up',outSF:'Out in the semi-final',avgEval:'Overall verdict',
 careerT:'Manager career',achT:'Achievements',matches:'Matches',wdl:'W/D/L',titles:'Titles',noMatch:'No matches yet.',date:'Date',team:'Team',stage:'Stage',result:'Score',coachRt:'Verdict',
 unlocked:'Achievement unlocked: {a}',playedMin:'Mins',starter:'Starters',bench:'Substitutes',
 ptsFor:'{t} goals',yourTeam:'Your team',lockedT:'Locked'}};
var ROLE_NAME={zh:{GK:'门将',CB:'中后卫',LB:'左后卫',RB:'右后卫',LWB:'左翼卫',RWB:'右翼卫',DM:'后腰',CM:'中场',AM:'前腰',LM:'左前卫',RM:'右前卫',LW:'左边锋',RW:'右边锋',ST:'前锋'},
 en:{GK:'GK',CB:'CB',LB:'LB',RB:'RB',LWB:'LWB',RWB:'RWB',DM:'DM',CM:'CM',AM:'AM',LM:'LM',RM:'RM',LW:'LW',RW:'RW',ST:'ST'}};
var EDITIONS=[[1990,'意大利','Italy'],[1994,'美国','USA'],[1998,'法国','France'],[2002,'韩国/日本','Korea/Japan'],[2006,'德国','Germany'],[2010,'南非','South Africa'],[2014,'巴西','Brazil'],[2018,'俄罗斯','Russia'],[2022,'卡塔尔','Qatar'],[2026,'美国/加拿大/墨西哥','USA/Canada/Mexico']];

var S={lang:'zh',screen:'home',year:1990};
try{var sy=+localStorage.getItem('wcm-year');if(EDS[sy])S.year=sy;}catch(e){}
function curEd(){return EDS[(S.camp&&S.camp.year)||S.year];}
function med(code){return MEDIA[TEAMS[code].media];}
function eraOf(y){return y<=1998?'print':y<=2006?'tv':'modern';}
try{var sl=localStorage.getItem('wcm-lang');if(sl==='en'||sl==='zh')S.lang=sl;}catch(e){}
function t(k,v){var s=(L[S.lang][k]!==undefined?L[S.lang][k]:k);if(v)for(var x in v)s=s.split('{'+x+'}').join(v[x]);return s;}
function CO(){return S.lang==='zh'?'：':': ';}
function SEP(){return S.lang==='zh'?'。':'. ';}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function tn(code){return TEAMS[code][S.lang];}
function lx(o){return o[S.lang];}
var SQ={};function squad(code){return SQ[code]||(SQ[code]=buildSquad(code));}
function P(id){var c=id.split('-')[0];return squad(c).filter(function(p){return p.id===id;})[0];}
function pn(id){var p=P(id);return p?p[S.lang]:'';}
function $(s){return document.querySelector(s);}
function $$(s){return Array.prototype.slice.call(document.querySelectorAll(s));}
function fmtDate(d){var a=d.split('-'),wd=new Date(Date.UTC(+a[0],+a[1]-1,+a[2])).getUTCDay();
  return S.lang==='zh'?(a[0]+'年'+(+a[1])+'月'+(+a[2])+'日 星期'+'日一二三四五六'[wd]):(['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][wd]+' '+(+a[2])+' '+['','January','February','March','April','May','June','July','August','September','October','November','December'][+a[1]]+' '+a[0]);}
function flagSvg(code,w,h){var F=TEAMS[code].flagSpec||{t:'h',c:TEAMS[code].flag};w=w||54;h=h||34;var o='<svg class="flag" viewBox="0 0 30 20" preserveAspectRatio="none" width="'+w+'" height="'+h+'" aria-hidden="true">',c=F.c;
  switch(F.t){
   case 'h':o+='<rect width="30" height="7" fill="'+c[0]+'"/><rect y="6.66" width="30" height="6.7" fill="'+c[1]+'"/><rect y="13.33" width="30" height="6.7" fill="'+c[2]+'"/>';break;
   case 'v':o+='<rect width="10.1" height="20" fill="'+c[0]+'"/><rect x="10" width="10.1" height="20" fill="'+c[1]+'"/><rect x="20" width="10" height="20" fill="'+c[2]+'"/>';break;
   case 'cross':o+='<rect width="30" height="20" fill="#fff"/><rect x="12.5" width="5" height="20" fill="#ce1124"/><rect y="7.5" width="30" height="5" fill="#ce1124"/>';break;
   case 'nordic':o+='<rect width="30" height="20" fill="'+F.bg+'"/><rect x="9" width="4" height="20" fill="'+F.x+'"/><rect y="8" width="30" height="4" fill="'+F.x+'"/>';break;
   case 'bra':o+='<rect width="30" height="20" fill="#009c3b"/><path d="M15 2.5 L27.5 10 L15 17.5 L2.5 10Z" fill="#ffdf00"/><circle cx="15" cy="10" r="4.6" fill="#002776"/><path d="M10.6 9.2 Q15 7.8 19.4 10.6" stroke="#fff" stroke-width=".7" fill="none"/>';break;
   case 'tur':o+='<rect width="30" height="20" fill="#e30a17"/><circle cx="11" cy="10" r="5" fill="#fff"/><circle cx="12.3" cy="10" r="4" fill="#e30a17"/><path d="M17.2 10 l3.1 -1 -1.9 2.6 0 -3.2 1.9 2.6z" fill="#fff"/>';break;
   case 'kor':o+='<rect width="30" height="20" fill="#fff"/><circle cx="15" cy="10" r="4.6" fill="#cd2e3a"/><path d="M10.4 10 a4.6 4.6 0 0 0 9.2 0 a2.3 2.3 0 0 0 -4.6 0 a2.3 2.3 0 0 1 -4.6 0z" fill="#0047a0"/><g stroke="#000" stroke-width=".8"><path d="M4 4.5l3 -2M4.6 5.4l3 -2M5.2 6.3l3 -2M22.8 13.7l3 2M23.4 12.8l3 2M24 11.9l3 2M4 15.5l3 2M4.6 14.6l3 2M5.2 13.7l3 2M22.8 6.3l3 -2M23.4 7.2l3 -2M24 8.1l3 -2"/></g>';break;
   case 'por':o+='<rect width="30" height="20" fill="#da291c"/><rect width="12" height="20" fill="#046a38"/><circle cx="12" cy="10" r="3.6" fill="#ffe900"/><circle cx="12" cy="10" r="2.2" fill="#da291c"/>';break;
   case 'esp':o+='<rect width="30" height="20" fill="#aa151b"/><rect y="5" width="30" height="10" fill="#f1bf00"/>';break;
   case 'uru':o+='<rect width="30" height="20" fill="#fff"/>'+[2.2,6.6,11,15.4].map(function(y){return '<rect y="'+y+'" width="30" height="2.2" fill="#0038a8"/>';}).join('')+'<rect width="11" height="11" fill="#fff"/><circle cx="5.5" cy="5.5" r="2.6" fill="#fcd116"/>';break;
   case 'mar':o+='<rect width="30" height="20" fill="#c1272d"/><path d="M15 5.5 L16.8 11.3 L11.9 7.7 L18.1 7.7 L13.2 11.3Z" fill="none" stroke="#006233" stroke-width=".9"/>';break;
   case 'cro':o+='<rect width="30" height="7" fill="#ff0000"/><rect y="6.66" width="30" height="6.7" fill="#fff"/><rect y="13.33" width="30" height="6.7" fill="#171796"/><rect x="12" y="5" width="6" height="7" fill="#fff" stroke="#ff0000" stroke-width=".4"/>'+[0,1,2].map(function(r){return [0,1,2].map(function(k){return (r+k)%2?'':'<rect x="'+(12+k*2)+'" y="'+(5+r*2.33)+'" width="2" height="2.33" fill="#ff0000"/>';}).join('');}).join('');break;
  }
  return o+'</svg>';}
function toast(msg){var el=$('#toast');el.textContent=msg;el.hidden=false;clearTimeout(toast._t);toast._t=setTimeout(function(){el.hidden=true;},3800);}
function rtColor(r){return r>=8?'#2f7a3d':r>=7?'#5b8a2f':r>=6?'#8a7a2a':r>=5?'#b8740c':'#c3261d';}

// ---- 生涯存档 ----
function loadCareer(){try{var c=JSON.parse(localStorage.getItem('wcm-career')||'null');if(c&&c.matches)return c;}catch(e){}return {matches:[],ach:{},soStreak:0};}
function saveCareer(c){try{localStorage.setItem('wcm-career',JSON.stringify(c));}catch(e){}}
S.career=loadCareer();

function header(){
  $('#brand').innerHTML=esc(t('brand'))+'<small>'+esc(t('brandSub'))+'</small>';
  $('#careerBtn').textContent=t('career');
  $('#lzh').setAttribute('aria-pressed',S.lang==='zh');$('#len').setAttribute('aria-pressed',S.lang==='en');
  document.documentElement.lang=S.lang==='zh'?'zh':'en';document.title=t('brand');
}
function render(){document.body.className='era-'+eraOf((S.camp&&S.screen!=='home'&&S.screen!=='career')?S.camp.year:S.year);header();var f={home:renderHome,setup:renderSetup,preview:renderPreview,match:renderMatch,post:renderPost,summary:renderSummary,career:renderCareer}[S.screen];f();}
function go(sc){if(S.screen==='match'&&sc!=='match')stopPlayback();S.screen=sc;render();window.scrollTo(0,0);}

// ---- 首页 ----
function heroSvg(){
  var towers=[[70,40],[530,40],[40,150],[560,150]].map(function(p){return '<g><rect x="'+(p[0]-2)+'" y="'+p[1]+'" width="4" height="'+(200-p[1])+'" fill="currentColor"/><rect x="'+(p[0]-16)+'" y="'+(p[1]-16)+'" width="32" height="18" fill="currentColor"/>'+
    [0,1,2].map(function(i){return '<circle cx="'+(p[0]-10+i*10)+'" cy="'+(p[1]-7)+'" r="3.4" fill="#f4d35e"/>';}).join('')+'</g>';}).join('');
  var beams=[[70,40],[530,40]].map(function(p){return '<path d="M'+p[0]+' '+(p[1]-7)+' L'+(p[0]<300?250:350)+' 250 L'+(p[0]<300?360:240)+' 250 Z" fill="url(#beam)"/>';}).join('');
  var crowd='';for(var i=0;i<140;i++){var x=20+(i%35)*16.4+((i/35|0)%2)*8,y=150+(i/35|0)*12;crowd+='<circle cx="'+x.toFixed(1)+'" cy="'+y+'" r="3.2" fill="currentColor" opacity="'+(.35+((i*37)%10)/25).toFixed(2)+'"/>';}
  return '<svg viewBox="0 0 600 380" role="img" aria-label="'+esc(S.lang==='zh'?'夜晚灯光下的球场':'A floodlit stadium at night')+'" style="color:var(--ink)">'+
   '<defs><linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4d35e" stop-opacity=".45"/><stop offset="1" stop-color="#f4d35e" stop-opacity="0"/></linearGradient>'+
   '<linearGradient id="grass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a5f35"/><stop offset="1" stop-color="#3b7a47"/></linearGradient></defs>'+
   '<rect width="600" height="380" fill="var(--paper2)"/>'+crowd+beams+towers+
   '<path d="M120 200 L480 200 L590 372 L10 372 Z" fill="url(#grass)"/>'+
   [0,1,2,3,4,5].map(function(i){var y1=200+i*28.7,y2=y1+14.3,a=function(y){return 120-(y-200)/172*110;};return '<path d="M'+a(y1).toFixed(1)+' '+y1+' L'+(600-a(y1)).toFixed(1)+' '+y1+' L'+(600-a(y2)).toFixed(1)+' '+y2+' L'+a(y2).toFixed(1)+' '+y2+' Z" fill="#fff" opacity=".05"/>';}).join('')+
   '<g fill="none" stroke="#e9efe4" stroke-width="2"><path d="M128 206 L472 206 L578 366 L22 366 Z"/><path d="M300 206 L300 366"/><ellipse cx="300" cy="276" rx="62" ry="22"/><path d="M228 206 L222 226 L378 226 L372 206"/><path d="M180 366 L196 330 L404 330 L420 366"/></g>'+
   '<g transform="translate(330 300)"><ellipse cx="2" cy="10" rx="13" ry="4" fill="#000" opacity=".3"/><circle r="11" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M0 -5 L5 -1 L3 5 L-3 5 L-5 -1 Z" fill="#111"/></g>'+
   '<text x="300" y="120" text-anchor="middle" font-family="Oswald,sans-serif" font-size="56" font-weight="700" fill="currentColor" opacity=".12">'+esc(EDS[S.year].host.en.toUpperCase().split('/')[0]+' '+S.year)+'</text></svg>';
}
function renderHome(){
  var E=EDS[S.year],Y=S.year,H=lx(E.host);
  var yrs=EDITIONS.map(function(e){var on=e[0]===Y;return '<button type="button" class="yr'+(on?' on':'')+' era-'+eraOf(e[0])+'" data-year="'+e[0]+'" aria-pressed="'+on+'"><b>'+e[0]+'</b><span>'+esc(S.lang==='zh'?e[1]:e[2])+'</span></button>';}).join('');
  var keys=[];E.semis.forEach(function(m){keys.push(m.a,m.b);});
  var cards=keys.map(function(c){var T=TEAMS[c],sf=E.semis.filter(function(s){return s.a===c||s.b===c;})[0],o=sf.a===c?sf.b:sf.a;
    return '<button type="button" class="tcard" data-team="'+c+'"><div style="display:flex;gap:10px;align-items:center">'+flagSvg(c)+'<h3>'+esc(tn(c))+'</h3></div>'+
     '<div class="small muted">'+esc(t('coachOf'))+CO()+esc(lx(T.coach))+'</div><p class="small">'+esc(lx(T.blurb))+'</p>'+
     '<div class="fx"><b>'+esc(t('sfvs'))+CO()+esc(tn(o))+'</b><br>'+esc(fmtDate(sf.date))+' '+sf.ko+'<br>'+esc(lx(VENUES[sf.venue]))+'</div></button>';}).join('');
  $('#app').innerHTML='<div class="mast"><div class="kicker">'+esc(t('mastSub'))+'</div><h1>'+esc(t('brand'))+'</h1><div class="date"><span>'+esc(t('mastL'))+'</span><span>'+esc(t('mastR',{y:Y,h:H}))+'</span></div></div>'+
   '<div class="hero"><div><h2>'+esc(t('heroTitle',{y:Y}))+'</h2><p class="lede">'+esc(t('heroLede'))+'</p><p class="note">'+esc(lx(RULE_TXT[Y]))+'</p></div>'+heroSvg()+'</div>'+
   '<section class="ruled"><div class="lab">'+esc(t('pickYear'))+'</div><div class="timeline">'+yrs+'</div></section>'+
   '<section><h2 style="margin-bottom:12px">'+esc(t('pickTeam'))+' · '+Y+' '+esc(H)+'</h2><div class="teams">'+cards+'</div><p class="note" style="margin-top:12px">'+esc(t('estNote'))+'</p></section>';
  $$('.tcard').forEach(function(b){b.onclick=function(){startCampaign(b.dataset.team);};});
  $$('.yr').forEach(function(b){b.onclick=function(){S.year=+b.dataset.year;try{localStorage.setItem('wcm-year',S.year);}catch(e){}render();};});
}

// ---- 战役 ----
function startCampaign(code){
  S.team=code;S.camp={matches:[],year:S.year,seed:(Date.now()%100000)+7};
  var E=EDS[S.year],sf=E.semis.filter(function(s){return s.a===code||s.b===code;})[0];
  var other=E.semis.filter(function(s){return s!==sf;})[0];
  S.fix={stage:'SF',meta:sf,opp:sf.a===code?sf.b:sf.a,real:sf.real};
  S.otherFix=other;
  S.lu=defaultLineup(code,'352');
  prepareOpponent();
  go('setup');
}
function defaultLineup(code,f){var sq=squad(code);return {formation:f,tactic:'short',subStyle:'balanced',xi:new Array(11).fill(null),captain:null,fk:null,corner:null,pens:[null,null,null,null,null],free:null};}
function prepareOpponent(){var r=RNG(S.camp.seed+S.camp.matches.length*31);S.oppLu=aiLineup(S.fix.opp,r,false);S.oppPlan=TEAMS[S.fix.opp].ai;}

// ---- 布阵 ----
S.sel=null;// {slot:i} 或 {pid:id}
function xiPlayers(){return S.lu.xi.filter(Boolean);}
function freeOk(lu){var i=lu.xi.indexOf(lu.free);return i>=0&&LINE[FORMATIONS[lu.formation][i][0]]==='A';}
function refreshSetPieces(){
  var lu=S.lu,xi=xiPlayers();if(lu.free&&!freeOk(lu))lu.free=null;
  if(xi.length<11){return;}
  var sp=autoSetPieces(squad(S.team),lu.xi);
  ['captain','fk','corner'].forEach(function(k){if(!lu[k]||xi.indexOf(lu[k])<0)lu[k]=sp[k];});
  var used={};lu.pens=lu.pens.map(function(id,i){if(id&&xi.indexOf(id)>=0&&!used[id]){used[id]=1;return id;}return null;});
  lu.pens=lu.pens.map(function(id){if(id)return id;var c=sp.pens.concat(xi).filter(function(x){return !used[x]&&!P(x).gk;})[0];used[c]=1;return c;});
}
function assign(slot,pid){
  var lu=S.lu,cur=lu.xi.indexOf(pid);
  if(cur>=0){lu.xi[cur]=lu.xi[slot];}
  lu.xi[slot]=pid;S.sel=null;refreshSetPieces();renderSetup(true);
}
function boardHtml(lu,code,interactive){
  var T=TEAMS[code],slots=FORMATIONS[lu.formation];
  var lines='<svg class="lines" viewBox="0 0 68 100" preserveAspectRatio="none" aria-hidden="true"><g fill="none" stroke="rgba(255,255,255,.75)" stroke-width=".35"><rect x="1.5" y="1.5" width="65" height="97"/><line x1="1.5" y1="50" x2="66.5" y2="50"/><circle cx="34" cy="50" r="8.5"/><rect x="14" y="1.5" width="40" height="15.5"/><rect x="24.8" y="1.5" width="18.4" height="5.2"/><rect x="14" y="83" width="40" height="15.5"/><rect x="24.8" y="93.3" width="18.4" height="5.2"/></g></svg>';
  var html=slots.map(function(s,i){var id=lu.xi[i],p=id?P(id):null,f=p?fit(p,s[0]):1;
    var top=(96-s[1]*.9),left=s[2];
    var fc=f>=.93?'#3fb950':f>=.8?'#e3b341':'#f85149';
    var sel=S.sel&&S.sel.slot===i;
    return '<button type="button" class="slot'+(p?'':' empty')+(sel?' sel':'')+'" data-slot="'+i+'" style="top:'+top+'%;left:'+left+'%" '+(interactive?'':'tabindex="-1"')+' aria-label="'+esc(ROLE_NAME[S.lang][s[0]]+(p?' '+p[S.lang]:''))+'">'+
      '<span class="dot" style="background:'+(p?T.col:'transparent')+';color:'+(p?T.trim:'#fff')+';border-color:'+(T.col==='#f4f1ea'?'#111':'#fff')+'">'+(p?p.no:'+')+'</span>'+
      (p?'<span class="fit" style="background:'+fc+'"></span>':'')+
      '<span class="nm">'+esc(p?p[S.lang].split(' ').slice(-1)[0]:ROLE_NAME[S.lang][s[0]])+'</span>'+(p?'<span class="rl">'+esc(ROLE_NAME[S.lang][s[0]])+(lu.free===id?' · '+esc(t('freeTag')):'')+'</span>':'')+'</button>';}).join('');
  return '<div class="board">'+lines+html+'</div>';
}
function attrBars(p){
  if(p.gk)return '<div class="bars"><div class="bar"><span>'+esc(t('gk'))+'</span><i><b style="width:'+p.gk+'%"></b></i><span class="v">'+p.gk+'</span></div></div>';
  var keys=[['def','aDef'],['pos','aPos'],['ctl','aCtl'],['drb','aDrb'],['sht','aSht'],['sp','aSp'],['lp','aLp'],['spd','aSpd'],['sta','aSta'],['men','aMen'],['fk','aFk'],['ck','aCk'],['pk','aPk'],['str','aStr']];
  return '<div class="bars">'+keys.map(function(k){var v=p.a[k[0]];return '<div class="bar"><span>'+esc(t(k[1]))+'</span><i><b style="width:'+v+'%"></b></i><span class="v">'+v+'</span></div>';}).join('')+'</div>';
}
function roleStr(p){return p.roles.map(function(r){return ROLE_NAME[S.lang][r];}).join(S.lang==='zh'?'/':' / ');}
function pcardHtml(pid){var p=P(pid),inXI=S.lu.xi.indexOf(pid)>=0;
  var tags=[];if(p.tags.indexOf('air')>=0)tags.push(S.lang==='zh'?'头球强':'Strong in the air');if(p.tags.indexOf('ps')>=0)tags.push(S.lang==='zh'?'扑点专家':'Penalty stopper');
  return '<div class="pcard"><div style="display:flex;justify-content:space-between;gap:10px;align-items:baseline;flex-wrap:wrap"><h3>'+p.no+' · '+esc(p[S.lang])+'</h3><span class="kicker">'+esc(t('ovr'))+' '+p.ovr+'</span></div>'+
   '<div class="small muted">'+esc(roleStr(p))+(tags.length?' · '+esc(tags.join(' · ')):'')+'</div>'+
   (p.legal?'<div class="small">'+esc(t('legal'))+CO()+esc(p.legal)+'</div>':'')+attrBars(p)+
   (inXI?'<div style="margin-top:10px"><button type="button" class="chip" id="rmP">'+esc(t('remove'))+'</button></div>':'<p class="small muted" style="margin:8px 0 0">'+esc(t('selSlotHint'))+'</p>')+'</div>';
}
function tacDesc(k){var b=COUNTERS[k].map(function(x){return t('tac_'+x);}),bb=TACTICS.filter(function(x){return COUNTERS[x].indexOf(k)>=0;}).map(function(x){return t('tac_'+x);});
  var extra=k==='wing'?(S.lang==='zh'?'；遇到五后卫（532）效果减弱':'; weaker against a back five (532)'):'';
  return esc(t('td_'+k))+'<br>'+esc(t('beats'))+CO()+esc(b.join('、')||t('none'))+' · '+esc(t('beatenBy'))+CO()+esc(bb.join('、')||t('none'))+esc(extra);}
function validate(){var lu=S.lu,w=[],n=11-xiPlayers().length;
  if(n>0)w.push(t('needXI',{n:n}));
  else{if(!P(lu.xi[0]).gk)w.push(t('gkWarn'));
    var bad=lu.xi.filter(function(id,i){return fit(P(id),FORMATIONS[lu.formation][i][0])<.85;}).length;if(bad)w.push(t('fitWarn',{n:bad}));
    var ps=lu.pens.filter(Boolean);if(ps.length!==5||ps.some(function(x,i){return ps.indexOf(x)!==i;}))w.push(t('penDup'));}
  return {ok:n===0&&!(lu.pens.filter(Boolean).some(function(x,i,a){return a.indexOf(x)!==i;})),warn:w};}
function briefHtml(){var m=S.fix.meta,o=S.fix.opp;
  return '<div class="brief"><span class="kicker">'+esc(t(S.fix.stage))+' · '+S.camp.year+'</span><h2>'+esc(tn(S.team))+' – '+esc(tn(o))+'</h2>'+
   '<span class="small">'+esc(fmtDate(m.date))+' · '+esc(t('ko'))+' '+m.ko+' · '+esc(lx(VENUES[m.venue]))+' · '+esc(t('ref'))+CO()+esc(lx(m.ref))+'</span>'+youCoach()+'</div>';}
function youCoach(){return '<span class="small" style="flex-basis:100%"><b>'+esc(t('youCoach',{t:tn(S.team)}))+'</b>'+esc(t('replaces',{c:lx(TEAMS[S.team].coach)}))+'</span>';}
function renderSetup(keepScroll){
  var y=window.scrollY,lu=S.lu,code=S.team,sq=squad(code),o=S.fix.opp,v=validate();
  var fbtn=FORMATION_KEYS.map(function(f){return '<button type="button" class="chip" data-f="'+f+'" aria-pressed="'+(lu.formation===f)+'">'+f+'</button>';}).join('');
  var tbtn=TACTICS.map(function(k){return '<button type="button" class="chip" data-t="'+k+'" aria-pressed="'+(lu.tactic===k)+'">'+esc(t('tac_'+k))+'</button>';}).join('');
  var sbtn=['conservative','balanced','aggressive'].map(function(k){return '<button type="button" class="chip" data-s="'+k+'" aria-pressed="'+(lu.subStyle===k)+'">'+esc(t('sub_'+k))+'</button>';}).join('');
  var rows=sq.map(function(p){var inx=lu.xi.indexOf(p.id)>=0,pick=S.sel&&S.sel.pid===p.id;var a=p.a;
    var cells=p.gk?'<span class="num">'+p.gk+'</span><span class="num x2">–</span><span class="num x2">–</span><span class="num">–</span><span class="num">–</span>':
      '<span class="num">'+a.def+'</span><span class="num x2">'+a.sp+'</span><span class="num x2">'+a.drb+'</span><span class="num">'+a.sht+'</span><span class="num">'+a.spd+'</span>';
    return '<button type="button" class="prow'+(inx?' in':'')+(pick?' pick':'')+'" data-pid="'+p.id+'"><span class="n">'+p.no+'</span><span>'+esc(p[S.lang])+(inx?' <span class="kicker">· '+esc(t('inXI'))+'</span>':'')+'</span><span class="small">'+esc(ROLE_NAME[S.lang][p.roles[0]])+'</span><span class="num"><b>'+p.ovr+'</b></span>'+cells+'</button>';}).join('');
  var head='<div class="sqhead"><span>'+esc(t('colNo'))+'</span><span>'+esc(t('colName'))+'</span><span>'+esc(t('colPos'))+'</span><span class="num">'+(S.lang==='zh'?'综合':'OVR')+'</span><span class="num">'+(S.lang==='zh'?'防守':'DEF')+'</span><span class="num x2">'+(S.lang==='zh'?'短传':'PAS')+'</span><span class="num x2">'+(S.lang==='zh'?'过人':'DRB')+'</span><span class="num">'+(S.lang==='zh'?'射门':'SHO')+'</span><span class="num">'+(S.lang==='zh'?'速度':'PAC')+'</span></div>';
  var xi=xiPlayers();
  function opt(sel,key){return xi.map(function(id){var p=P(id),v=p.gk?(key==='men'?'':''):(key?' · '+p.a[key]:'');return '<option value="'+id+'"'+(id===sel?' selected':'')+'>'+p.no+' '+esc(p[S.lang])+v+'</option>';}).join('');}
  var sp=xi.length===11?('<div class="sel2"><label><div class="lab">'+esc(t('captain'))+'</div><select data-k="captain">'+opt(lu.captain,'men')+'</select></label>'+
    '<label><div class="lab">'+esc(t('fk'))+'</div><select data-k="fk">'+opt(lu.fk,'fk')+'</select></label>'+
    '<label><div class="lab">'+esc(t('corner'))+'</div><select data-k="corner">'+opt(lu.corner,'ck')+'</select></label>'+
    '<label><div class="lab">'+esc(t('free'))+'</div><select data-k="free"><option value="">'+esc(t('freeNone'))+'</option>'+lu.xi.filter(function(id,i){return LINE[FORMATIONS[lu.formation][i][0]]==='A';}).map(function(id){var p=P(id);return '<option value="'+id+'"'+(id===lu.free?' selected':'')+'>'+p.no+' '+esc(p[S.lang])+'</option>';}).join('')+'</select></label></div><p class="note">'+esc(t('freeNote'))+'</p>'+
    '<div class="lab" style="margin-top:12px">'+esc(t('pens'))+'</div><div class="sel2">'+lu.pens.map(function(id,i){return '<label><div class="small muted">'+esc(t('penN',{n:i+1}))+'</div><select data-pen="'+i+'">'+opt(id,'pk')+'</select></label>';}).join('')+'</div>'):
    '<p class="muted small">'+esc(t('needXI',{n:11-xi.length}))+'</p>';
  var detail=S.sel&&S.sel.pid?pcardHtml(S.sel.pid):(S.sel&&S.sel.slot!==undefined&&lu.xi[S.sel.slot]?pcardHtml(lu.xi[S.sel.slot]):'');
  var plan=S.oppPlan;
  $('#app').innerHTML=briefHtml()+
   '<p class="small" style="margin:10px 0 0"><b>'+esc(t('scout'))+' · '+esc(t('oppIs',{t:tn(o)}))+'</b>'+esc(t('oppCoach',{c:lx(TEAMS[o].coach)}))+CO()+esc(t('scoutPlan',{f:plan.f,t:S.lang==='en'?t('tac_'+plan.t).toLowerCase():t('tac_'+plan.t)}))+'</p>'+
   '<div class="setup"><div>'+boardHtml(lu,code,true)+
    '<div class="opts"><div><div class="lab">'+esc(t('formation'))+'</div><div class="row">'+fbtn+'</div></div>'+
    '<div><div class="lab">'+esc(t('tactic'))+'</div><div class="row">'+tbtn+'</div><div class="tdesc" style="margin-top:6px">'+tacDesc(lu.tactic)+'</div></div>'+
    '<div><div class="lab">'+esc(t('subStyle'))+'</div><div class="row">'+sbtn+'</div><div class="tdesc" style="margin-top:6px">'+esc(t('sd_'+lu.subStyle))+'</div></div>'+
    '<p class="note">'+esc(lx(RULE_TXT[S.camp.year]))+'</p></div></div>'+
   '<div>'+detail+'<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;align-items:center"><h3 style="margin-right:auto">'+esc(t('squad'))+'</h3><button type="button" class="chip" id="autoB">'+esc(t('auto'))+'</button><button type="button" class="chip" id="clrB">'+esc(t('clear'))+'</button></div>'+
    '<div class="sq">'+head+'<div class="sqlist">'+rows+'</div></div><p class="note">'+esc(t('estNote'))+'</p>'+
    '<div class="ruled"><h3 style="margin-bottom:8px">'+esc(t('setPieces'))+'</h3>'+sp+'</div></div></div>'+
   '<div class="sticky-go"><button type="button" class="btn ghost" id="backB">'+esc(t('back'))+'</button><button type="button" class="btn red" id="goB" '+(v.ok?'':'disabled')+'>'+esc(t('toPreview'))+'</button><span class="warn">'+esc(v.warn.join('；'))+'</span></div>';
  $$('[data-f]').forEach(function(b){b.onclick=function(){var old=lu.formation;lu.formation=b.dataset.f;if(xiPlayers().length===11){var cur=lu.xi.slice();var best=autoPick(cur.map(P),lu.formation);lu.xi=best;}refreshSetPieces();renderSetup(true);};});
  $$('[data-t]').forEach(function(b){b.onclick=function(){lu.tactic=b.dataset.t;renderSetup(true);};});
  $$('[data-s]').forEach(function(b){b.onclick=function(){lu.subStyle=b.dataset.s;renderSetup(true);};});
  $$('.slot').forEach(function(b){b.onclick=function(){var i=+b.dataset.slot;
    if(S.sel&&S.sel.pid){assign(i,S.sel.pid);return;}
    if(S.sel&&S.sel.slot===i){S.sel=null;}else if(S.sel&&S.sel.slot!==undefined&&lu.xi[S.sel.slot]){var a=lu.xi[S.sel.slot];lu.xi[S.sel.slot]=lu.xi[i];lu.xi[i]=a;S.sel=null;refreshSetPieces();}else S.sel={slot:i};
    renderSetup(true);};});
  $$('.prow').forEach(function(b){b.onclick=function(){var id=b.dataset.pid;
    if(S.sel&&S.sel.slot!==undefined){assign(S.sel.slot,id);return;}
    S.sel=(S.sel&&S.sel.pid===id)?null:{pid:id};renderSetup(true);};});
  var rm=$('#rmP');if(rm)rm.onclick=function(){var id=S.sel.pid||lu.xi[S.sel.slot];var i=lu.xi.indexOf(id);if(i>=0)lu.xi[i]=null;S.sel=null;renderSetup(true);};
  $('#autoB').onclick=function(){lu.xi=autoPick(sq,lu.formation);lu.captain=lu.fk=lu.corner=null;lu.pens=[null,null,null,null,null];refreshSetPieces();S.sel=null;renderSetup(true);};
  $('#clrB').onclick=function(){lu.xi=new Array(11).fill(null);S.sel=null;renderSetup(true);};
  $$('select[data-k]').forEach(function(s){s.onchange=function(){lu[s.dataset.k]=s.value||null;if(s.dataset.k==='free')renderSetup(true);};});
  $$('select[data-pen]').forEach(function(s){s.onchange=function(){lu.pens[+s.dataset.pen]=s.value;renderSetup(true);};});
  $('#backB').onclick=function(){go('home');};
  $('#goB').onclick=function(){if(validate().ok){S.forecast=null;go('preview');}};
  if(keepScroll===true)window.scrollTo(0,y);
}
