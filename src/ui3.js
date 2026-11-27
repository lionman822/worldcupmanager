// ===== 比赛：2D 动画（俯视球员、跑位、高球、定位球、回放）与文字直播 =====
var KEY_EV={goal:1,save:1,miss:1,post:1,block:1,corner:1,penalty:1,pensave:1,penmiss:1,fk:1,fksave:1,fkmiss:1,red:1,red2:1,yellow:1,sub:1,injury:1,offside:1,foul:1,backpass:1};
var SHOT_T={goal:1,save:1,miss:1,post:1,block:1,fksave:1,fkmiss:1,pensave:1,penmiss:1};
var M_X=1.05,M_Y=.68; // 1个坐标单位对应的米数
function kitColors(){var a=TEAMS[S.team],b=TEAMS[S.fix.opp];
  var ca={c:a.col,t:a.trim,s:a.shorts},cb={c:b.col,t:b.trim,s:b.shorts};
  function rgb(h){var n=parseInt(h.slice(1),16);return [n>>16,(n>>8)&255,n&255];}function dist(x,y){x=rgb(x);y=rgb(y);return Math.hypot(x[0]-y[0],x[1]-y[1],x[2]-y[2]);}
  if(dist(a.col,b.col)<110)cb={c:b.alt,t:b.altTrim,s:b.altShorts};
  ca.gk='#d9a400';cb.gk='#7a4fbf';return [ca,cb];}
function TF(s,x,y){return s===0?{x:x,y:y}:{x:100-x,y:100-y};}       // 球队坐标 → 球场坐标
function TX(s,x){return s===0?x:100-x;}
function dm(ax,ay,bx,by){return Math.hypot((ax-bx)*M_X,(ay-by)*M_Y);}
function startMatch(){
  var seed=S.camp.seed*7+S.camp.matches.length*101+Math.floor(Math.random()*100000);
  S.res=simulate({codeA:S.team,luA:JSON.parse(JSON.stringify(S.lu)),codeB:S.fix.opp,luB:S.oppLu,rules:curEd().rules,seed:seed});
  var r=S.res;
  var pb=S.pb={t:0,speed:1,paused:false,ei:0,shown:[],score:[0,0],flash:null,badges:[],done:false,so:null,soI:0,soT:0,banner:null,
    live:{sh:[0,0],on:[0,0],co:[0,0],yc:[0,0],rc:[0,0]},kits:kitColors(),last:performance.now(),mode:'flow',script:null,snaps:[],net:null,card:null,board:null,ghosts:[],
    ball:{x:50,y:50,z:0,anim:null,carrier:null,held:null},kickSide:0};
  pb.pl=[0,1].map(function(s){var T=r.teams[s];return T.lu.xi.map(function(id,i){var f=FORMATIONS[T.lu.formation][i];return mkPl(s,id,f[0],f[1],f[2]);});});
  pb.refs=[{k:'ref',X:50,Y:58,vx:0,vy:0,face:0,ph:0,spd:70},{k:'ls',X:75,Y:-2.5,vx:0,vy:0,face:0,ph:0,spd:70},{k:'ls',X:25,Y:102.5,vx:0,vy:0,face:0,ph:0,spd:70}];
  kickoffShape(0,true);
  go('match');
}
function mkPl(s,id,r,bx,by){var p=P(id),q=TF(s,bx,by);return {s:s,id:id,r:r,bx:bx,by:by,X:q.x,Y:q.y,vx:0,vy:0,face:s===0?0:Math.PI,ph:Math.random()*6,off:false,lock:null,pose:null,poseUntil:0,ro:{x:0,y:0,until:0},spd:p.gk?60:p.a.spd,no:p.no};}
function stopPlayback(){if(S.pb){S.pb.stop=true;}}
function allPl(){var pb=S.pb;return pb.pl[0].concat(pb.pl[1]).filter(function(p){return !p.off;});}
function findPl(id){var pb=S.pb;for(var s=0;s<2;s++)for(var i=0;i<pb.pl[s].length;i++)if(pb.pl[s][i].id===id&&!pb.pl[s][i].off)return pb.pl[s][i];return null;}
function gkPl(s){return S.pb.pl[s].filter(function(p){return p.r==='GK'&&!p.off;})[0];}
function teamPl(s,noGK){return S.pb.pl[s].filter(function(p){return !p.off&&(!noGK||p.r!=='GK');});}
function nearest(list,x,y,excl){var b=null,bd=1e9;list.forEach(function(p){if(excl&&excl.indexOf(p)>=0)return;var d=dm(p.X,p.Y,x,y);if(d<bd){bd=d;b=p;}});return b;}
function freeId(s){return S.res.teams[s].lu.free;}
function cut(){var pb=S.pb;allPl().concat(pb.refs).forEach(function(p){if(p.lock){p.X=p.lock.x;p.Y=p.lock.y;p.vx=p.vy=0;}});pb.fade=performance.now();}
function unlockAll(){if(S.pb&&!S.pb.script)S.pb.taker=null;allPl().forEach(function(p){p.lock=null;});S.pb.refs.forEach(function(r){r.lock=null;});}

// ---- 页面 ----
function renderMatch(){
  var r=S.res,pb=S.pb,u=S.team,o=S.fix.opp,k=pb.kits;
  $('#app').innerHTML='<div class="brief" style="border:0;padding-bottom:4px"><span class="kicker">'+esc(t(S.fix.stage))+' · '+esc(lx(VENUES[S.fix.meta.venue]))+' · '+esc(fmtDate(S.fix.meta.date,S.fix.meta.dow))+'</span>'+youCoach()+'</div>'+
   '<div class="match"><div>'+
    '<div class="sb" role="status" aria-live="polite"><div class="tn"><span class="kit" style="background:'+k[0].c+'"></span>'+esc(tn(u))+'</div><div><div class="sc"><span class="dg" id="sc0">'+pb.score[0]+'</span><span class="dg" id="sc1">'+pb.score[1]+'</span></div><div class="clock" id="clk">0′</div></div><div class="tn r">'+esc(tn(o))+'<span class="kit" style="background:'+k[1].c+'"></span></div></div>'+
    '<div class="cv" id="cvw"><canvas id="cv"></canvas></div>'+
    '<div class="ctrl"><span class="lab" style="margin:0 4px 0 0">'+esc(t('speed'))+'</span>'+[1,2,4].map(function(s){return '<button type="button" class="chip" data-sp="'+s+'" aria-pressed="'+(pb.speed===s)+'">'+s+'×</button>';}).join('')+
     '<button type="button" class="chip" id="pauseB">'+esc(pb.paused?t('play'):t('pause'))+'</button><button type="button" class="chip" id="skipB"'+(pb.done||pb.so?' disabled':'')+'>'+esc(t('skip'))+'</button><span class="sp"></span><button type="button" class="btn red" id="repB" '+(pb.done?'':'hidden')+'>'+esc(t('report'))+'</button></div>'+
    '<div class="ministats" id="mst"></div></div>'+
   '<div><div class="feed" id="feed" aria-live="polite"></div><div id="sobox"></div></div></div>';
  $$('[data-sp]').forEach(function(b){b.onclick=function(){pb.speed=+b.dataset.sp;$$('[data-sp]').forEach(function(x){x.setAttribute('aria-pressed',x===b);});};});
  $('#pauseB').onclick=function(){pb.paused=!pb.paused;this.textContent=pb.paused?t('play'):t('pause');};
  $('#skipB').onclick=skipToEnd;
  $('#repB').onclick=function(){finishMatch();};
  drawFeed();drawStats();drawSO();updClock();
  var cv=$('#cv');pb.cv=cv;pb.ctx=cv.getContext('2d');
  function size(){var w=cv.clientWidth,h=cv.clientHeight,d=window.devicePixelRatio||1;cv.width=Math.round(w*d);cv.height=Math.round(h*d);pb.W=w;pb.H=h;pb.dpr=d;}
  size();if(pb.ro)pb.ro.disconnect();pb.ro=new ResizeObserver(size);pb.ro.observe(cv);
  if(!pb.running){pb.running=true;pb.stop=false;pb.last=performance.now();requestAnimationFrame(loop);}
}
function drawFeed(){var pb=S.pb,f=$('#feed');if(!f)return;
  f.innerHTML=pb.shown.slice().reverse().map(function(e){var cls=e.type==='goal'?'goal':(/red|penalty|post|save|yellow|sub/.test(e.type)?'key':(/half|ft90|etstart|ethalf|shootout|end|kickoff/.test(e.type)?'sys':''));
    var m=e.min+'′';if(e.type==='so')m=(S.lang==='zh'?'点球':'Pen');
    return '<div class="ev '+cls+'"><span class="m">'+esc(m)+'</span><span class="t">'+esc(evText(e,S.res))+'</span></div>';}).join('');}
function drawStats(){var pb=S.pb,el=$('#mst');if(!el)return;var r=S.res,m=Math.max(1,Math.floor(pb.t)),p0=0,n=0;
  for(var i=1;i<=Math.min(m,r.endMin);i++){if(r.mins[i]){n++;if(r.mins[i].poss===0)p0++;}}
  var ps=n?Math.round(p0/n*100):50,L=pb.live;
  var rows=[[ps+'%',t('poss'),(100-ps)+'%'],[L.sh[0],t('shots'),L.sh[1]],[L.on[0],t('onT'),L.on[1]],[L.co[0],t('corners'),L.co[1]],[L.yc[0]+' / '+L.rc[0],t('yc')+' / '+t('rc'),L.yc[1]+' / '+L.rc[1]]];
  el.innerHTML=rows.map(function(r){return '<span class="l">'+esc(r[0])+'</span><span class="c">'+esc(r[1])+'</span><span class="r">'+esc(r[2])+'</span>';}).join('');}
function drawSO(){var pb=S.pb,el=$('#sobox');if(!el)return;if(!pb.so){el.innerHTML='';return;}
  var ks=S.res.pens.kicks.slice(0,pb.soI);
  el.innerHTML='<div class="pcard" style="margin-top:12px"><h3>'+esc(t('so'))+'</h3>'+[0,1].map(function(s){var mine=ks.filter(function(k){return k.side===s;});
    return '<div style="display:flex;gap:6px;align-items:center;margin-top:8px;flex-wrap:wrap"><b style="min-width:6em">'+esc(tn(S.res.teams[s].code))+'</b>'+mine.map(function(k){return '<span title="'+esc(pn(k.pid))+'" style="width:22px;height:22px;border-radius:50%;border:2px solid var(--ink);background:'+(k.res==='goal'?'var(--good)':'var(--red)')+'"></span>';}).join('')+'<b style="margin-left:auto;font-family:var(--head);font-size:22px">'+mine.filter(function(k){return k.res==='goal';}).length+'</b></div>';}).join('')+'</div>';}
function updScore(){var pb=S.pb;var a=$('#sc0'),b=$('#sc1');if(a){a.textContent=pb.score[0];b.textContent=pb.score[1];}}
function updClock(){var pb=S.pb,c=$('#clk');if(!c)return;if(pb.done){c.textContent=t('ft');return;}if(pb.so){c.textContent=t('so');return;}var m=Math.max(0,Math.floor(pb.t));c.textContent=Math.min(120,m)+'′';}

// ---- 事件：状态与统计 ----
function applyEvent(e){
  var pb=S.pb,s=e.side,L=pb.live;
  pb.shown.push(e);
  if(SHOT_T[e.type])L.sh[s]++;
  if(/^(goal|save|fksave|pensave)$/.test(e.type))L.on[s]++;
  if(e.type==='corner')L.co[s]++;if(e.type==='yellow')L.yc[s]++;if(e.type==='red'||e.type==='red2')L.rc[s]++;if(e.type==='red2')L.yc[s]++;
  if(e.type==='goal'){pb.score=e.score.slice();updScore();}
  if(e.type==='sub'){var arr=pb.pl[s],i=e.idx,old=arr[i],ns=e.ns;
    var np=mkPl(s,e.pid2,ns?ns[0]:old.r,ns?ns[1]:old.bx,ns?ns[2]:old.by);np.X=50+(s===0?-3:3);np.Y=-3;arr[i]=np;
    if(!old.off){old.leaving=true;old.lock={x:50+(s===0?-5:5),y:-4};pb.ghosts.push(old);}}
  if(e.type==='red'||e.type==='red2'){var pr=findPl(e.pid);if(pr){pr.off=true;pr.leaving=true;pr.lock={x:pr.X,y:pr.Y<50?-4:104};pb.ghosts.push(pr);}}
}
function nextEv(){return S.res.events[S.pb.ei];}

// ---- 脚本系统 ----
// 每一步 {d:毫秒, f:开始时执行, u:每帧执行(k), w:等待球飞行结束}
function runScript(steps){S.pb.mode='script';S.pb.script={steps:steps,i:-1,t0:0};}
function sp(){return S.pb.speed;}
function scriptTick(now){
  var pb=S.pb,sc=pb.script;if(!sc)return;
  var st=sc.steps[sc.i];
  var dur=st?Math.max(80,(st.d||0)/sp()):0;
  if(!st||(now-sc.t0>=dur&&!(st.w&&pb.ball.anim))){
    sc.i++;if(sc.i>=sc.steps.length){pb.script=null;pb.mode='flow';var nx=nextEv(),ce=pb.curEv;
      if(!(nx&&ce&&nx.min===ce.min&&(SHOT_T[nx.type]||/^(yellow|red|red2|penalty|fk)$/.test(nx.type))))unlockAll();return;}
    st=sc.steps[sc.i];sc.t0=now;if(st.f)st.f(now);return;
  }
  if(st.u)st.u(Math.min(1,(now-sc.t0)/dur),now);
}
// 球的飞行：type ground|air|shot；h=弧高（米）；curve=侧向偏移（单位）
function kick(tx,ty,o){o=o||{};var b=S.pb.ball,now=performance.now();
  var d=dm(b.x,b.y,tx,ty),v=o.v||(o.type==='shot'?32:o.type==='air'?17:20);
  var dur=Math.max(180,d/v*1000/1.15)/sp();
  var cx=null,cy=null;if(o.curve){var mx=(b.x+tx)/2,my=(b.y+ty)/2,nx=-(ty-b.y)*M_Y,ny=(tx-b.x)*M_X,nl=Math.hypot(nx,ny)||1;cx=mx+nx/nl*o.curve/M_X;cy=my+ny/nl*o.curve/M_Y;}
  b.anim={fx:b.x,fy:b.y,fz:b.z,tx:tx,ty:ty,tz:o.tz||0,h:o.h!==undefined?o.h:(o.type==='air'?Math.min(14,d*.16):0),t0:now,dur:dur,cx:cx,cy:cy,to:o.to||null,end:o.end||null};
  b.carrier=null;b.held=null;S.pb.taker=null;
  if(o.to){var rp=findPl(o.to);if(rp)rp.lock={x:tx,y:ty};}
}
function ballTick(now){
  var pb=S.pb,b=pb.ball,a=b.anim;
  if(a){var k=clamp((now-a.t0)/a.dur,0,1),e=a.h?k:(1-Math.pow(1-k,1.6));
    if(a.cx!==null){var u=1-e;b.x=u*u*a.fx+2*u*e*a.cx+e*e*a.tx;b.y=u*u*a.fy+2*u*e*a.cy+e*e*a.ty;}else{b.x=a.fx+(a.tx-a.fx)*e;b.y=a.fy+(a.ty-a.fy)*e;}
    b.z=a.fz+(a.tz-a.fz)*e+4*a.h*e*(1-e);
    if(k>=1){b.anim=null;b.z=a.tz;if(a.to){var p=findPl(a.to);if(p){b.carrier=a.to;p.lock=null;}}if(a.end)a.end(now);}
    return;}
  if(b.carrier){var c=findPl(b.carrier);if(!c){b.carrier=null;return;}
    var fx=Math.cos(c.face),fy=Math.sin(c.face),tt=Math.sin(now/140)*.25;b.x=c.X+fx*(1.1+tt)/M_X;b.y=c.Y+fy*(1.1+tt)/M_Y;b.z=Math.max(0,b.z-.2);}
  else if(b.held){var g=findPl(b.held);if(g){b.x=g.X+Math.cos(g.face)*.5/M_X;b.y=g.Y+Math.sin(g.face)*.5/M_Y;b.z=1.1;}}
}

// ---- 阵型与跑位 ----
function kickoffShape(s,instant){var pb=S.pb;
  [0,1].forEach(function(side){pb.pl[side].forEach(function(p){if(p.off)return;var x=p.r==='GK'?3:Math.min(47,4+p.bx*.58),y=p.by;
    if(side===s&&p.r==='ST'){x=49;y=p.by<50?47:53;}
    var q=TF(side,x,y);if(instant){p.X=q.x;p.Y=q.y;p.vx=p.vy=0;}p.lock={x:q.x,y:q.y};});});
  var b=pb.ball;b.anim=null;b.held=null;b.x=50;b.y=50;b.z=0;
  var st=pb.pl[s].filter(function(p){return p.r==='ST'&&!p.off;})[0]||nearest(teamPl(s,true),50,50);
  b.carrier=st?st.id:null;pb.kickSide=s;
}
function lineOf(r){return LINE[r]||'M';}
function shapeTargets(now){
  var pb=S.pb,b=pb.ball,car=b.carrier?findPl(b.carrier):null,ps;
  if(car)ps=car.s;else if(b.held){var hh=findPl(b.held);ps=hh?hh.s:0;}else if(b.anim&&b.anim.to){var rr=findPl(b.anim.to);ps=rr?rr.s:0;}else{var mi=S.res.mins[Math.max(1,Math.ceil(pb.t))];ps=mi?mi.poss:0;}
  [0,1].forEach(function(s){
    var team=teamPl(s),opp=teamPl(1-s,true),bt=TX(s,b.x),byT=s===0?b.y:100-b.y,att=s===ps,fr=freeId(s),tac=S.res.teams[s].lu.tactic;
    var pressers=[];
    if(!att){var cand=team.filter(function(p){return p.r!=='GK'&&p.id!==fr;}).sort(function(a,c){return dm(a.X,a.Y,b.x,b.y)-dm(c.X,c.Y,b.x,b.y);});pressers=cand.slice(0,tac==='press'?2:1);}
    team.forEach(function(p){
      if(p.lock||p.leaving)return;
      if(pb.chaser===p.id&&!b.carrier){p.tgt={x:b.x,y:b.y};return;}
      if(b.carrier===p.id){var q=TF(s,clamp(bt+7,2,97),clamp(byT+(50-byT)*.15+p.ro.y*.3,4,96));p.tgt=q;return;}
      if(p.ro.until<now){p.ro={x:(Math.random()-.5)*9,y:(Math.random()-.5)*12,until:now+1800+Math.random()*2600};}
      var tx,ty,L=lineOf(p.r);
      if(p.r==='GK'){tx=2.2+(bt>55?2.5:bt<22?1.2:1.8);ty=50+(byT-50)*.32;if(!att&&bt<14&&dm(p.X,p.Y,b.x,b.y)<14){tx=Math.max(2,bt-2);ty=byT;}}
      else if(att){
        tx=12+p.bx*.8+(bt-50)*.5;ty=50+(p.by-50)*1.12+(byT-p.by)*.08;
        if(bt>60){if(p.r==='ST'){tx=Math.max(tx,84+p.ro.x*.5);ty=50+(p.by-50)*.6+p.ro.y*.6;}
          else if(/W|M$/.test(p.r)&&p.r!=='CM'&&p.r!=='DM'){tx=Math.max(tx,74+p.ro.x*.5);}
          else if(p.r==='AM'||p.r==='CM'){tx=Math.max(tx,70+p.ro.x*.6);ty+=p.ro.y*.5;}}
        tx+=p.ro.x*.35;ty+=p.ro.y*.25;
      }else{
        tx=10+p.bx*.75+(bt-50)*.5;ty=50+(p.by-50)*.85+(byT-50)*.22;
        if(p.id===fr){tx=Math.max(tx,56);}
        else if(pressers.indexOf(p)>=0){var gq=TF(s,bt-1.5,byT);tx=null;p.tgt=gq;}
        else if(L==='D'||p.r==='DM'){var shp=TF(s,tx,ty),mk=nearest(opp,shp.x,shp.y);
          if(mk&&dm(mk.X,mk.Y,shp.x,shp.y)<16){var mt=TX(s,mk.X),my=s===0?mk.Y:100-mk.Y;tx=tx*.45+(mt-2.2)*.55;ty=ty*.45+my*.55;}}
      }
      if(tx!==null&&tx!==undefined)p.tgt=TF(s,clamp(tx,1,97),clamp(ty,3,97));
    });
  });
  // 裁判与边裁
  var R=pb.refs;if(!R[0].lock)R[0].tgt={x:clamp(b.x+(b.x<50?6:-6),8,92),y:clamp(b.y+14,10,90)};
  if(!R[1].lock)R[1].tgt={x:clamp(b.x,50,99),y:-2.6};if(!R[2].lock)R[2].tgt={x:clamp(b.x,1,50),y:102.6};
}
function moveEnt(p,tg,dt,vmaxM){
  var dx=(tg.x-p.X)*M_X,dy=(tg.y-p.Y)*M_Y,d=Math.hypot(dx,dy),want=d<.25?0:Math.min(vmaxM,d*2.4);
  var wx=d?dx/d*want:0,wy=d?dy/d*want:0,k=Math.min(1,dt*6);
  p.vx+=(wx-p.vx)*k;p.vy+=(wy-p.vy)*k;p.X+=p.vx/M_X*dt;p.Y+=p.vy/M_Y*dt;
  var spd=Math.hypot(p.vx,p.vy);p.ph+=spd*dt*1.9;
  var b=S.pb.ball,want2=spd>.6?Math.atan2(p.vy,p.vx):Math.atan2((b.y-p.Y)*M_Y,(b.x-p.X)*M_X);
  var da=Math.atan2(Math.sin(want2-p.face),Math.cos(want2-p.face));p.face+=da*Math.min(1,dt*8);
  p.mv=spd;
}
function moveAll(dt){
  var pb=S.pb,vis=1.55*sp();
  allPl().concat(pb.ghosts).forEach(function(p){var tg=p.lock||p.tgt||{x:p.X,y:p.Y};if(p.pose==='down'&&p.poseUntil>performance.now())return;
    moveEnt(p,tg,dt,(5.2+p.spd*.034)*vis*(p.leaving?.45:1));});
  pb.ghosts=pb.ghosts.filter(function(g){return g.Y>-3.6&&g.Y<103.6;});
  pb.refs.forEach(function(r){moveEnt(r,r.lock||r.tgt||{x:r.X,y:r.Y},dt,7*vis);});
}

// ---- 常规比赛流 ----
function flowTick(now){
  var pb=S.pb,b=pb.ball,mi=S.res.mins[Math.max(1,Math.ceil(pb.t))],ps=mi?mi.poss:0;
  if(b.anim)return;
  if(b.held){var g=findPl(b.held);if(!g){b.held=null;return;}if(!pb.holdUntil)pb.holdUntil=now+700/sp();if(now>pb.holdUntil){pb.holdUntil=0;distribute(g);}return;}
  var c=b.carrier?findPl(b.carrier):null;
  if(!c){var n=nearest(teamPl(ps,true),b.x,b.y);if(n){if(dm(n.X,n.Y,b.x,b.y)<1.6){b.carrier=n.id;pb.chaser=null;}else pb.chaser=n.id;}return;}
  if(c.s!==ps){var opp=teamPl(1-c.s,true),tk=nearest(opp,c.X,c.Y);
    if(tk&&dm(tk.X,tk.Y,c.X,c.Y)<2.2){b.carrier=tk.id;pb.carT=now;return;}
    if(!pb.turnT)pb.turnT=now;if(now-pb.turnT>1300/sp()&&tk){pb.turnT=0;kick(tk.X,tk.Y,{to:tk.id});}return;}
  pb.turnT=0;
  if(!pb.carT||pb.carId!==c.id){pb.carT=now;pb.carId=c.id;pb.carDur=(500+Math.random()*1100)/sp();}
  if(now-pb.carT>pb.carDur)passOn(c);
}
function passOn(c){
  var s=c.s,mates=teamPl(s).filter(function(p){return p.id!==c.id&&(p.r!=='GK'||Math.random()<.04);}),opp=teamPl(1-s),tac=S.res.teams[s].lu.tactic;
  if(!mates.length)return;
  var best=pickW(Math.random,mates,function(p){var fw=(TX(s,p.X)-TX(s,c.X)),d=dm(p.X,p.Y,c.X,c.Y),op=nearest(opp,p.X,p.Y),open=op?dm(op.X,op.Y,p.X,p.Y):10;
    var w=Math.exp(-Math.max(0,d-14)/14)*(fw>-6?1.5:.55)*(.4+Math.min(open,10)/8);if(tac==='long'&&lineOf(c.r)==='D'&&p.r==='ST')w*=3;if(tac==='wing'&&/W|LM|RM/.test(p.r))w*=1.6;if(tac==='short'&&d<20)w*=1.4;return w;});
  var d=dm(best.X,best.Y,c.X,c.Y),air=d>30||(tac==='long'&&lineOf(c.r)==='D'&&best.r==='ST');
  var lead=TF(s,TX(s,best.X)+Math.min(5,d*.12),s===0?best.Y:100-best.Y);
  kick(clamp(lead.x,1,99),clamp(lead.y,2,98),{type:air?'air':'ground',to:best.id});
}
function distribute(g){var s=g.s,mates=teamPl(s,true),tg=pickW(Math.random,mates,function(p){var x=TX(s,p.X);return x>25&&x<60?2:.5;});if(tg)kick(tg.X,tg.Y,{type:'air',to:tg.id,v:22});}

// ---- 事件脚本 ----
function giveTo(id){var b=S.pb.ball,p=findPl(id);if(!p)return;b.anim=null;b.held=null;b.carrier=id;}
function shotSpot(s,kind,v){var x,y;
  if(kind==='header'||kind==='cross'||kind==='long'){x=90+(v%4);y=44+(v%13);}
  else if(kind==='shot_far'){x=73+(v%5);y=35+(v%30);}
  else if(kind==='counter'||kind==='through'){x=85+(v%5);y=40+(v%20);}
  else{x=82+(v%6);y=36+(v%28);}
  return TF(s,x,y);}
// 射门终点：只有进球才会越过门线进入球网；其余结果都不进入球门区域
function goalPoint(s,res,v,high){var gx=s===0?100:0,dir=s===0?1:-1,side=(v%2?1:-1);
  if(res==='goal')return {x:gx+dir*1.7,y:50+side*(.6+(v%38)/10),z:high?1.5:(v%3)*.5+.2};      // 门柱之间、横梁以下，落进网窝
  if(res==='save')return {x:gx-dir*2.2,y:50+side*(.4+(v%30)/10),z:(v%3)*.5+.4};               // 门线前约2米被门将拦下
  if(res==='post')return {x:gx-dir*.15,y:50+side*5.25,z:.9};                                  // 打中门柱
  if(res==='bar')return {x:gx-dir*.15,y:50+side*(v%40)/10,z:2.44};                           // 打中横梁
  if(res==='over')return {x:gx+dir*7,y:50+side*(3+(v%30)/10),z:5.5};                              // 高出横梁，飞到球门后方
  return {x:gx+dir*.8,y:50+side*(8+(v%8)),z:.5};}                                               // 偏出门柱至少2米
function diveGK(s,tgt,mode){var g=gkPl(1-s);if(!g)return null;var gx=s===0?100:0,dir=s===0?1:-1,y=tgt.y;
  if(mode==='beaten'){y=(Math.random()<.45)?50-(tgt.y-50)*.7:g.Y+(tgt.y-g.Y)*.45;g.lock={x:gx-dir*1,y:y};}
  else if(mode==='save'){g.lock={x:tgt.x,y:tgt.y};}
  else g.lock={x:gx-dir*1,y:g.Y+(tgt.y-g.Y)*.5};
  g.pose='dive';g.poseUntil=performance.now()+1150/sp();g.diveDir=y>g.Y?1:-1;return g;}
function outLabel(s,txt){var pb=S.pb,gx=s===0?100:0;pb.lbl={txt:txt,x:gx-(s===0?9:-9),y:20,until:performance.now()+1500/sp()};}
function celebrate(s,scorerId){
  var pb=S.pb,sc=findPl(scorerId),gx=s===0?96:4,cy=sc&&sc.Y<50?6:94;
  return [{d:2400,f:function(now){pb.flash={txt:S.lang==='zh'?'球进了！':'GOAL!',side:s,until:now+2200/sp(),top:true};
      if(sc){sc.lock={x:gx,y:cy};sc.pose='cele';sc.poseUntil=now+2400/sp();}
      teamPl(s,true).filter(function(p){return p!==sc;}).sort(function(a,c){return dm(a.X,a.Y,gx,cy)-dm(c.X,c.Y,gx,cy);}).slice(0,5).forEach(function(p,i){p.lock={x:gx+(s===0?-1:1)*(2+i%3*1.6),y:cy+(cy<50?1:-1)*(1.5+i*1.8)};});
      teamPl(1-s,true).forEach(function(p){var q=TF(1-s,p.bx*.6,p.by);p.lock={x:q.x,y:q.y};});
      var g=gkPl(1-s);if(g){g.pose='sit';g.poseUntil=now+2400/sp();}}},
    {d:0,f:function(now){startReplay(now);}},
    {d:900,f:function(){kickoffShape(1-s,true);S.pb.fade=performance.now();}}];
}
function shotScript(e,pre){
  var pb=S.pb,s=e.side,sh=findPl(e.pid),steps=pre||[],kind=e.kind||'move',head=kind==='header',fromSpot=e.fromSpot;
  var res=e.type==='goal'?'goal':/save/.test(e.type)?'save':e.type==='post'?'post':e.type==='block'?'block':'miss';
  if(!sh){steps.push({d:400});return steps;}
  if(!fromSpot&&pb.ball.carrier!==sh.id&&!(pb.ball.anim&&pb.ball.anim.to===sh.id)){
    var sp0=shotSpot(s,kind,e.v);
    steps.push({d:500,w:true,f:function(){sh.lock={x:sp0.x,y:sp0.y};var c=pb.ball.carrier?findPl(pb.ball.carrier):null;
      if(c&&c.s===s){kick(sp0.x,sp0.y,{type:head?'air':'ground',to:sh.id,h:head?7:0});}else{pb.ball.carrier=null;pb.ball.anim=null;pb.ball.x=sp0.x;pb.ball.y=sp0.y;giveTo(sh.id);}}});
  }
  if(!head&&!fromSpot)steps.push({d:260,f:function(){if(pb.ball.carrier!==sh.id&&!pb.ball.anim)giveTo(sh.id);}});
  if(res==='block'){
    steps.push({d:350,w:true,f:function(){var d=findPl(e.pid2),gx=s===0?100:0;if(d){d.lock={x:sh.X+(gx-sh.X)*.12,y:sh.Y+(50-sh.Y)*.08};}
      var tx=sh.X+(gx-sh.X)*.13,ty=sh.Y+(50-sh.Y)*.1;kick(tx,ty,{type:'shot',v:24,end:function(){kick(tx-(s===0?6:-6),ty+(Math.random()-.5)*24,{type:'air',h:3});}});}});
    steps.push({d:500,w:true});return steps;}
  var over=res==='miss'&&e.v%3===0,bar=res==='post'&&e.v%3===0;
  var high=head||kind==='fk',tgt=goalPoint(s,res==='post'?(bar?'bar':'post'):res==='miss'?(over?'over':'wide'):res,e.v,high);
  steps.push({d:700,w:true,f:function(now){
    var curve=e.curve||0;
    if(res!=='goal'&&res!=='save')curve=0;
    kick(tgt.x,tgt.y,{type:'shot',tz:tgt.z,h:over?2.2:(e.lift||(head?.4:0)),curve:curve,v:e.lift?24:32,end:function(n2){
      if(res==='goal'){pb.net={s:s,y:tgt.y,t0:n2};pb.ball.z=0;pb.goalAt=n2;}
      if(res==='save'){var g=gkPl(1-s);if(e.v%3===1){var dir=s===0?1:-1;kick(tgt.x-dir*6,tgt.y+(tgt.y>50?16:-16),{type:'air',h:2.5});outLabel(s,(S.lang==='zh'?'扑救！':'SAVED!'));}
        else{if(g){pb.ball.held=g.id;pb.ball.z=1;}outLabel(s,(S.lang==='zh'?'扑住！':'HELD!'));}}
      if(res==='post'){outLabel(s,bar?(S.lang==='zh'?'击中横梁！':'OFF THE BAR!'):(S.lang==='zh'?'击中门柱！':'OFF THE POST!'));pb.woodFlash={x:tgt.x,y:tgt.y,t0:n2};kick(tgt.x-(s===0?8:-8),tgt.y+(tgt.y>50?9:-9),{type:'air',h:2.5});}
      if(res==='miss'){pb.ball.z=0;if(!over){var dr2=s===0?1:-1;kick(tgt.x+dr2*5,tgt.y+(tgt.y>50?3:-3),{v:18});}outLabel(s,over?(S.lang==='zh'?'高出横梁':'OVER THE BAR'):(S.lang==='zh'?'偏出':'WIDE'));}}});
    if(res==='goal')diveGK(s,tgt,'beaten');
    else if(res==='save')diveGK(s,tgt,'save');
    else if(res==='post')diveGK(s,tgt,'beaten');
    else if(e.v%2)diveGK(s,tgt,'late');
    pb.shotStart=now;}});
  if(res==='goal')return steps.concat(celebrate(s,e.pid));
  if(res==='save'){steps.push({d:900,f:function(){var g=gkPl(1-s);if(g){g.lock=null;}}});
    steps.push({d:300,f:function(){var g=gkPl(1-s);if(g&&!pb.ball.anim&&!pb.ball.carrier){pb.ball.held=g.id;pb.holdUntil=0;}}});return steps;}
  if(res==='miss'){steps.push({d:700});steps.push({d:900,w:true,f:function(){var d=1-s,g=gkPl(d);var q=TF(d,5.5,e.v%2?44:56);pb.ball.anim=null;pb.ball.carrier=null;pb.ball.x=q.x;pb.ball.y=q.y;pb.ball.z=0;
      if(g){g.lock={x:q.x-(d===0?1:-1)*1.2,y:q.y};}}});
    steps.push({d:700,w:true,f:function(){var d=1-s,mates=teamPl(d,true),tg=pickW(Math.random,mates,function(p){var x=TX(d,p.X);return x>40?2:.3;});if(tg)kick(tg.X,tg.Y,{type:'air',to:tg.id,h:12});}});return steps;}
  steps.push({d:700,w:true});return steps;
}
function buildScript(e){
  var pb=S.pb,s=e.side,as=findPl(e.pid),sh=findPl(e.pid2),kind=e.kind,steps=[];
  if(!as||!sh)return [{d:300}];
  var asSpot,air=kind==='cross'||kind==='long',dir=s===0?1:-1;
  if(kind==='cross'){asSpot={x:TX(s,86),y:as.Y<50?6:94};}
  else if(kind==='long')asSpot={x:as.X,y:as.Y};
  else if(kind==='counter')asSpot=TF(s,48,s===0?as.Y:100-as.Y);
  else asSpot=TF(s,68,clamp(s===0?as.Y:100-as.Y,25,75));
  var rec=shotSpot(s,air?'header':kind,e.v);
  steps.push({d:450,w:true,f:function(){as.lock={x:asSpot.x,y:asSpot.y};sh.lock={x:rec.x-dir*5,y:rec.y};
    var c=pb.ball.carrier?findPl(pb.ball.carrier):null;if(c&&c.id===as.id)return;
    if(c&&c.s===s)kick(asSpot.x,asSpot.y,{to:as.id});else{pb.ball.anim=null;pb.ball.held=null;giveTo(as.id);}}});
  if(kind==='counter')steps.push({d:900,f:function(){as.lock={x:asSpot.x+dir*14,y:asSpot.y};}});
  else steps.push({d:500});
  steps.push({d:500,w:true,f:function(){sh.lock={x:rec.x,y:rec.y};kick(rec.x,rec.y,{type:air?'air':'ground',to:sh.id,h:air?(kind==='cross'?6:12):0});}});
  return steps;
}
function cornerScript(e){
  var pb=S.pb,s=e.side,tk=findPl(e.pid),gx=s===0?100:0,dir=s===0?1:-1,cy=e.v%2?.8:99.2,nx=nextEv();
  var follow=nx&&nx.min===e.min&&nx.side===s&&SHOT_T[nx.type]&&nx.kind==='header';
  var tgtP=follow?findPl(nx.pid):null,att=teamPl(s,true).filter(function(p){return p!==tk;}),def=teamPl(1-s,true);
  var boxers=att.filter(function(p){return p.r==='CB'||p.r==='ST';}).concat(att.filter(function(p){return lineOf(p.r)==='M';}).slice(0,2));
  if(tgtP&&boxers.indexOf(tgtP)<0)boxers.push(tgtP);
  var spots=[[93,44],[92,55],[89,49],[94,60],[88,40],[90,62],[95,50]];
  var steps=[{d:1100,f:function(){pb.ball.anim=null;pb.ball.carrier=null;pb.ball.held=null;
      var q={x:gx-dir*.6,y:cy};pb.ball.x=q.x;pb.ball.y=q.y;pb.ball.z=0;if(tk)pb.taker=tk.id;if(tk)tk.lock={x:gx-dir*.2,y:cy+(cy<50?-1.6:1.6)};
      boxers.forEach(function(p,i){var sp1=spots[i%spots.length],r=TF(s,sp1[0],sp1[1]);p.lock={x:r.x,y:r.y};});
      att.filter(function(p){return boxers.indexOf(p)<0;}).forEach(function(p){var r=TF(s,62+(p.by%10),p.by);p.lock={x:r.x,y:r.y};});
      var mk=def.filter(function(p){return p.r!=='GK';});mk.forEach(function(p,i){var b2=boxers[i];if(b2){var bl=b2.lock;p.lock={x:bl.x+dir*1.1,y:bl.y+(i%2?.8:-.8)};}else{var r=TF(1-s,18,30+(i*11)%40);p.lock={x:r.x,y:r.y};}});
      var g=gkPl(1-s);if(g)g.lock={x:gx-dir*1.2,y:50+(cy<50?-2:2)};pb.refs[0].lock=TF(s,80,cy<50?70:30);cut();}},
    {d:400,w:true,f:function(){var land=tgtP&&tgtP.lock?tgtP.lock:TF(s,91,47+(e.v%8));kick(land.x,land.y,{type:'air',h:7,tz:tgtP?2:0,to:tgtP?tgtP.id:null});}}];
  if(!follow)steps.push({d:400,w:true,f:function(){var d=nearest(def,pb.ball.x,pb.ball.y);var q=TF(1-s,35+(e.v%15),20+(e.v%60));kick(q.x,q.y,{type:'air',h:9});if(d)d.pose=null;}});
  return steps;
}
function fkScript(e){
  var pb=S.pb,s=e.side,tk=findPl(e.pid),dir=s===0?1:-1,gx=s===0?100:0,spot=TF(s,77,35+e.v%30),def=teamPl(1-s,true).filter(function(p){return p.r!=='GK';});
  var gdx=(gx-spot.x)*M_X,gdy=(50-spot.y)*M_Y,gl=Math.hypot(gdx,gdy),ux=gdx/gl,uy=gdy/gl,wx=spot.x+ux*9.15/M_X,wy=spot.y+uy*9.15/M_Y;
  var wall=def.slice().sort(function(a,c){return dm(a.X,a.Y,wx,wy)-dm(c.X,c.Y,wx,wy);}).slice(0,4);
  pb.fkSpot=spot;
  return [{d:1300,f:function(){pb.ball.anim=null;pb.ball.carrier=null;pb.ball.held=null;pb.ball.x=spot.x;pb.ball.y=spot.y;pb.ball.z=0;
      if(tk){pb.taker=tk.id;tk.lock={x:spot.x-ux*2.4/M_X,y:spot.y-uy*2.4/M_Y};}
      wall.forEach(function(p,i){var o=(i-1.5)*.75;p.lock={x:wx-uy*o/M_X,y:wy+ux*o/M_Y};p.wall=true;});
      def.filter(function(p){return wall.indexOf(p)<0;}).forEach(function(p,i){var r=TF(1-s,7+(i%3)*3,30+(i*9)%42);p.lock={x:r.x,y:r.y};});
      teamPl(s,true).filter(function(p){return p!==tk;}).forEach(function(p,i){var r=TF(s,82+(i%3)*2,30+(i*8)%40);p.lock={x:r.x,y:r.y};});
      var g=gkPl(1-s);if(g)g.lock={x:gx-dir*1,y:50+(spot.y<50?2:-2)};pb.refs[0].lock={x:wx+uy*4/M_X,y:wy-ux*4/M_Y};cut();}},
    {d:250,f:function(){if(tk)tk.lock={x:spot.x,y:spot.y};}}];
}
function penScript(e){
  var pb=S.pb,s=e.side,tk=findPl(e.pid),vic=findPl(e.pid2),dir=s===0?1:-1,gx=s===0?100:0,spot=TF(s,89.5,50);
  pb.penSpot=spot;
  return [{d:800,f:function(now){if(vic){vic.pose='down';vic.poseUntil=now+800/sp();}pb.badges.push({k:'whistle',ref:true,until:now+900/sp()});pb.refs[0].lock={x:spot.x,y:spot.y+6};pb.ball.carrier=null;pb.ball.anim=null;}},
    {d:1300,f:function(){pb.ball.x=spot.x;pb.ball.y=spot.y;pb.ball.z=0;if(tk)pb.taker=tk.id;if(tk)tk.lock={x:spot.x-dir*2.6,y:spot.y+1.2};
      var g=gkPl(1-s);if(g)g.lock={x:gx-dir*.4,y:50};
      var slots=[[82.5,20],[82.5,80],[82.5,26],[82.5,74],[80,33],[80,67],[77.5,41],[77.5,59],[76,50],[74,33],[74,67],[72,44],[72,56],[70,28],[70,72],[83,13],[83,87],[67,50],[66,38],[66,62]];
      var others=allPl().filter(function(p){return p!==tk&&p.r!=='GK';}).sort(function(a,c){return (a.s-c.s)||(c.bx-a.bx);});
      var A0=others.filter(function(p){return p.s===s;}),B0=others.filter(function(p){return p.s!==s;}),mix=[];for(var q=0;q<Math.max(A0.length,B0.length);q++){if(B0[q])mix.push(B0[q]);if(A0[q])mix.push(A0[q]);}
      mix.forEach(function(p,i){var sl=slots[i%slots.length],r=TF(s,sl[0],sl[1]);p.lock={x:r.x,y:r.y};});
      pb.refs[0].lock={x:TX(s,82),y:22};cut();}},
    {d:300,f:function(){if(tk)tk.lock={x:spot.x-dir*.5,y:spot.y};}}];
}
function foulScript(e){
  var pb=S.pb,f=findPl(e.pid),v=findPl(e.pid2),nx=nextEv(),pos=v?{x:v.X,y:v.Y}:{x:pb.ball.x,y:pb.ball.y};
  var card=nx&&nx.min===e.min&&(nx.type==='yellow'||nx.type==='red'||nx.type==='red2')&&nx.pid===e.pid;
  var steps=[{d:card?850:600,f:function(now){pb.ball.anim=null;pb.ball.carrier=null;pb.ball.x=pos.x;pb.ball.y=pos.y;pb.ball.z=0;
      if(v){v.pose='down';v.poseUntil=now+(card?1600:900)/sp();}if(f)f.lock={x:pos.x+(f.X-pos.x)*.3,y:pos.y+(f.Y-pos.y)*.3};
      pb.refs[0].lock={x:pos.x+(pos.x<50?4:-4),y:pos.y+4};pb.badges.push({k:'whistle',ref:true,until:now+800/sp()});}}];
  if(!card&&!(nx&&nx.min===e.min&&(nx.type==='fk'||nx.type==='penalty'||(SHOT_T[nx.type]&&nx.kind==='header'))))steps.push({d:350,f:function(){if(v){var m=nearest(teamPl(v.s,true).filter(function(p){return p!==v;}),pos.x,pos.y);if(m)kick(m.X,m.Y,{to:m.id});else giveTo(v.id);}}});
  return steps;
}
function cardScript(e){
  var pb=S.pb,f=findPl(e.pid),red=e.type!=='yellow';
  return [{d:1500,f:function(now){var R=pb.refs[0];if(f){R.lock={x:f.X+(f.X<50?2.5:-2.5),y:f.Y+2};}pb.card={red:red,until:now+1500/sp()};}},
    {d:300,f:function(){pb.card=null;var v=nearest(teamPl(1-e.side,true),pb.ball.x,pb.ball.y);if(v)giveTo(v.id);}}];
}
function shotWithSetup(e){
  var pb=S.pb,prev=pb.shown[pb.shown.length-2];
  if(prev&&prev.min===e.min&&prev.type==='penalty'){var s=e.side,sp1=pb.penSpot,tk=findPl(e.pid);
    if(tk)giveTo(tk.id);var ee=Object.assign({},e,{fromSpot:true});
    return shotScript(ee,[{d:350,f:function(){pb.ball.carrier=null;pb.ball.x=sp1.x;pb.ball.y=sp1.y;}}]);}
  if(prev&&prev.min===e.min&&prev.type==='fk'){var ee2=Object.assign({},e,{fromSpot:true,curve:(e.v%2?1:-1)*(5+e.v%4),lift:2.4,kind:'fk'});
    return shotScript(ee2,[{d:200,f:function(){pb.ball.carrier=null;pb.ball.x=pb.fkSpot.x;pb.ball.y=pb.fkSpot.y;}}]);}
  if(e.kind==='header'&&!(prev&&prev.min===e.min&&(prev.type==='corner'||prev.type==='build'))){
    var s2=e.side,sh=findPl(e.pid),wide=TF(s2,82,e.v%2?12:88),rec=shotSpot(s2,'header',e.v);
    return shotScript(e,[{d:900,w:true,f:function(){pb.ball.anim=null;pb.ball.carrier=null;pb.ball.x=wide.x;pb.ball.y=wide.y;pb.ball.z=0;if(sh)sh.lock={x:rec.x,y:rec.y};}},
      {d:400,w:true,f:function(){kick(rec.x,rec.y,{type:'air',h:7,tz:2,to:sh?sh.id:null});}}]);}
  return shotScript(e);
}
function subScript(e){var pb=S.pb;return [{d:1700,f:function(now){pb.board={side:e.side,out:P(e.pid).no,inn:P(e.pid2).no,until:now+1700/sp()};pb.banner={txt:(S.lang==='zh'?'换人  ':'SUB  ')+pn(e.pid2)+' ↔ '+pn(e.pid),until:now+1900/sp()};}}];}
function startEventScript(e,now){
  var pb=S.pb,steps=null;
  switch(e.type){
    case 'build':steps=buildScript(e);break;
    case 'goal':case 'save':case 'miss':case 'post':case 'block':case 'fksave':case 'fkmiss':case 'pensave':case 'penmiss':steps=shotWithSetup(e);break;
    case 'corner':steps=cornerScript(e);break;
    case 'fk':steps=fkScript(e);break;
    case 'penalty':steps=penScript(e);break;
    case 'foul':steps=foulScript(e);break;
    case 'yellow':case 'red':case 'red2':steps=cardScript(e);break;
    case 'offside':steps=[{d:1100,f:function(n){pb.flagUp={until:n+1100/sp()};pb.ball.anim=null;var b=pb.ball;b.carrier=null;}},{d:250,f:function(){var d=nearest(teamPl(1-e.side,true),pb.ball.x,pb.ball.y);if(d)giveTo(d.id);}}];break;
    case 'sub':steps=subScript(e);break;
    case 'injury':steps=[{d:1100,f:function(n){var p=findPl(e.pid);if(p){p.pose='down';p.poseUntil=n+1100/sp();pb.badges.push({k:'injury',id:p.id,until:n+1200/sp()});}}}];break;
    case 'backpass':steps=[{d:500,w:true,f:function(){var g=findPl(e.pid)||gkPl(e.side);if(g)kick(g.X+(e.side===0?2:-2),g.Y,{to:g.id});}},{d:1000,f:function(){var g=findPl(e.pid)||gkPl(e.side);if(g){pb.ball.carrier=null;pb.ball.held=g.id;pb.holdUntil=0;}}}];break;
    case 'freerole':steps=[{d:900,f:function(n){var p=findPl(e.pid);if(p)pb.badges.push({k:'free',id:p.id,until:n+1400/sp()});}}];break;
    case 'half':case 'ethalf':steps=[{d:2200*sp(),f:function(n){pb.flash={txt:e.type==='half'?t('half'):t('et'),side:-1,until:n+2200};kickoffShape(e.type==='half'?1:0,true);pb.fade=n;}},{d:700}];break;
    case 'ft90':if(e.score[0]===e.score[1])steps=[{d:2000*sp(),f:function(n){pb.flash={txt:t('et'),side:-1,until:n+2000};kickoffShape(0,true);pb.fade=n;}},{d:700}];break;
    case 'kickoff':kickoffShape(0,false);steps=[{d:600}];break;
  }
  if(steps&&steps.length)runScript(steps);
}

// ---- 回放 ----
function snapshot(now){var pb=S.pb;if(pb.mode==='replay')return;
  pb.snaps.push({t:now,p:allPl().concat(pb.ghosts).map(function(p){return [p.s,p.X,p.Y,p.face,p.ph,p.mv||0,p.pose&&p.poseUntil>now?p.pose:null,p.r,p.no,p.diveDir||1,p.id];}),
    b:[pb.ball.x,pb.ball.y,pb.ball.z],hid:pb.ball.carrier||pb.ball.held||null,refs:pb.refs.map(function(r){return [r.X,r.Y,r.face,r.ph,r.mv||0];}),net:pb.net?{s:pb.net.s,y:pb.net.y,age:now-pb.net.t0}:null});
  while(pb.snaps.length&&now-pb.snaps[0].t>9000)pb.snaps.shift();}
function startReplay(now){var pb=S.pb,end=(pb.goalAt||now)+450,start=(pb.shotStart||end-1500)-1700/Math.sqrt(sp());
  var fr=pb.snaps.filter(function(s){return s.t>=start&&s.t<=end;});pb.shotStart=0;
  if(fr.length<10){return;}
  pb.mode='replay';pb.replay={fr:fr,t0:now,len:(fr[fr.length-1].t-fr[0].t)*2.1,base:fr[0].t,resume:pb.script};}
function replayFrame(now){var R=S.pb.replay,tt=R.base+(now-R.t0)/2.1,fr=R.fr,i=0;while(i<fr.length-1&&fr[i+1].t<tt)i++;return fr[i];}

// ---- 主循环 ----
function loop(now){
  var pb=S.pb;if(!pb||pb.stop){if(pb)pb.running=false;return;}
  var dt=Math.min(80,now-pb.last);pb.last=now;
  if(!pb.paused)step(dt,now);
  draw(now);
  requestAnimationFrame(loop);
}
function step(dtMs,now){
  var pb=S.pb,r=S.res,dt=dtMs/1000;
  if(pb.so){soStep(dtMs,now);return;}
  if(pb.mode==='replay'){if(now-pb.replay.t0>=pb.replay.len){pb.mode='script';pb.replay=null;}return;}
  if(pb.done){shapeTargets(now);moveAll(dt);ballTick(now);return;}
  if(pb.mode==='script'){scriptTick(now);}
  else{
    var e=r.events[pb.ei],due=e?(e.min===0?0:e.min-.45):99999;
    if(e&&pb.t>=due){pb.ei++;
      if(e.type==='shootout'){applyEvent(e);drawFeed();startSO();return;}
      if(e.type==='end'){applyEvent(e);drawFeed();endMatch();return;}
      if(e.type==='flow'||e.type==='etstart'){applyEvent(e);drawFeed();return;}
      var dRev=e.type==='sub'||e.type==='red'||e.type==='red2';
      applyEvent(e);drawFeed();drawStats();pb.curEv=e;startEventScript(e,now);return;}
    var nt=pb.t+dtMs*pb.speed/(Math.ceil(pb.t+.001)>90?1400:2000);
    if(e)nt=Math.min(nt,Math.max(due,pb.t));
    pb.t=Math.min(nt,r.endMin);updClock();
    if(Math.floor(pb.t)!==pb.lastStatMin){pb.lastStatMin=Math.floor(pb.t);drawStats();}
    flowTick(now);
  }
  shapeTargets(now);moveAll(dt);ballTick(now);snapshot(now);
}
function skipToEnd(){
  var pb=S.pb,r=S.res;if(pb.done||pb.so)return;pb.script=null;pb.mode='flow';pb.flash=null;pb.replay=null;unlockAll();
  while(pb.ei<r.events.length){var e=r.events[pb.ei];if(e.type==='shootout'||e.type==='end')break;applyEvent(e);pb.ei++;}
  pb.ghosts=[];pb.t=r.endMin;updClock();drawFeed();drawStats();kickoffShape(0,true);
}
function startSO(){var pb=S.pb;pb.so=true;pb.soI=0;pb.soT=0;pb.script=null;pb.mode='flow';updClock();drawSO();var sk=$('#skipB');if(sk)sk.disabled=true;}
function soStep(dt,now){var pb=S.pb,ks=S.res.pens.kicks;
  pb.soT+=dt;
  if(pb.soT>=2600){pb.soT=0;
    if(pb.soI<ks.length){var k=ks[pb.soI];pb.soI++;var e={min:120,type:'so',side:k.side,pid:k.pid,pid2:k.gk,res:k.res,v:pb.soI*37};pb.shown.push(e);drawFeed();drawSO();}
    else{var end=S.res.events[S.res.events.length-1];pb.shown.push(end);pb.ei=S.res.events.length;drawFeed();endMatch();}
  }
}
function endMatch(){var pb=S.pb;pb.done=true;pb.so=pb.so?'done':null;pb.script=null;pb.mode='flow';unlockAll();pb.flash={txt:t('ft'),side:-1,until:performance.now()+2200};
  updClock();var b=$('#repB');if(b)b.hidden=false;drawStats();var sk=$('#skipB');if(sk)sk.disabled=true;}

// ---- 绘制 ----
function drawPitch(c,W,H,X,Y,pw,ph,pad,now){
  var pb=S.pb;c.fillStyle='#2c6639';c.fillRect(0,0,W,H);
  for(var i=0;i<14;i++){c.fillStyle=i%2?'#357544':'#30703f';c.fillRect(pad+i*pw/14,pad,pw/14+.5,ph);}
  c.strokeStyle='rgba(240,245,235,.88)';c.lineWidth=Math.max(1.2,W/520);
  c.strokeRect(X(0),Y(0),pw,ph);c.beginPath();c.moveTo(X(50),Y(0));c.lineTo(X(50),Y(100));c.stroke();
  var mx=pw/105;c.beginPath();c.arc(X(50),Y(50),9.15*mx,0,7);c.stroke();
  c.fillStyle='rgba(240,245,235,.9)';c.beginPath();c.arc(X(50),Y(50),2,0,7);c.fill();
  [0,1].forEach(function(s){var x0=s?100:0,dr=s?-1:1,bx=X(x0+dr*16.5/1.05);
    c.strokeRect(Math.min(X(x0),bx),Y(50-20.16/.68),Math.abs(bx-X(x0)),40.32/.68/100*ph);
    var sx=X(x0+dr*5.5/1.05);c.strokeRect(Math.min(X(x0),sx),Y(50-9.16/.68),Math.abs(sx-X(x0)),18.32/.68/100*ph);
    var spx=X(x0+dr*11/1.05);c.beginPath();c.arc(spx,Y(50),2,0,7);c.fill();
    c.beginPath();var a0=Math.acos(5.5/9.15);if(s===0)c.arc(spx,Y(50),9.15*mx,-a0,a0);else c.arc(spx,Y(50),9.15*mx,Math.PI-a0,Math.PI+a0);c.stroke();
    // 球门与球网
    var gw=X(x0)+(s?0:-1)*mx*2,gy0=Y(50-3.66/.68),gy1=Y(50+3.66/.68),gx=s?X(100):X(0)-mx*2;
    c.save();c.fillStyle='rgba(255,255,255,.12)';c.fillRect(gx,gy0,mx*2,gy1-gy0);c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=.7;
    var rip=pb.net&&pb.net.s===(s?0:1)&&now-pb.net.t0<900?Math.sin((now-pb.net.t0)/60)*(1-(now-pb.net.t0)/900)*mx*1.2:0;
    for(var j=1;j<8;j++){var yy=gy0+(gy1-gy0)*j/8;c.beginPath();c.moveTo(gx,yy);c.lineTo(gx+mx*2,yy+(rip&&Math.abs(yy-Y(pb.net.y))<mx*4?rip:0));c.stroke();}
    for(j=1;j<3;j++){var xx=gx+mx*2*j/3+(rip?rip*.5:0);c.beginPath();c.moveTo(xx,gy0);c.lineTo(xx,gy1);c.stroke();}
    c.restore();c.lineWidth=Math.max(2,W/300);c.strokeStyle='#fff';c.beginPath();c.moveTo(X(x0),gy0);c.lineTo(gx+(s?mx*2:0),gy0);c.lineTo(gx+(s?mx*2:0),gy1);c.lineTo(X(x0),gy1);c.stroke();c.lineWidth=Math.max(1.2,W/520);c.strokeStyle='rgba(240,245,235,.88)';
  });
  [[0,0],[100,0],[0,100],[100,100]].forEach(function(q){c.strokeStyle='#ddd';c.lineWidth=1;c.beginPath();c.moveTo(X(q[0]),Y(q[1]));c.lineTo(X(q[0]),Y(q[1])-mx*2.2);c.stroke();c.fillStyle='#e8c34a';c.fillRect(X(q[0]),Y(q[1])-mx*2.2,mx*1.1,mx*.8);});
}
function drawMan(c,x,y,r,o){
  // o: {face, ph, mv, shirt, shorts, trim, pose, no, cap, gk, ref, dd}
  var a=o.face,ca=Math.cos(a),sa=Math.sin(a),px=-sa,py=ca,swing=Math.sin(o.ph)*Math.min(1,(o.mv||0)/3);
  c.fillStyle='rgba(0,0,0,.26)';c.beginPath();c.ellipse(x+r*.25,y+r*.45,r*1.05,r*.55,0,0,7);c.fill();
  if(o.pose==='down'||o.pose==='dive'||o.pose==='sit'){
    var ang=o.pose==='dive'?(o.dd>0?Math.PI/2:-Math.PI/2):a+Math.PI/2;var L=o.pose==='sit'?.9:1.5;
    c.save();c.translate(x,y);c.rotate(ang);
    c.fillStyle=o.shorts;c.beginPath();c.ellipse(-r*.65*L,0,r*.5,r*.45,0,0,7);c.fill();
    c.fillStyle=o.shirt;c.beginPath();c.ellipse(0,0,r*.85*L,r*.62,0,0,7);c.fill();c.strokeStyle='rgba(0,0,0,.45)';c.lineWidth=1;c.stroke();
    if(o.pose==='dive'){c.strokeStyle=o.shirt;c.lineWidth=r*.32;c.lineCap='round';c.beginPath();c.moveTo(r*.6,-r*.4);c.lineTo(r*1.7,-r*.55);c.moveTo(r*.6,r*.4);c.lineTo(r*1.7,r*.55);c.stroke();}
    c.fillStyle='#2a1d14';c.beginPath();c.arc(r*.95*L,0,r*.36,0,7);c.fill();c.restore();return;}
  c.lineCap='round';
  // 腿
  c.strokeStyle=o.socks||'#222';c.lineWidth=r*.34;
  [-1,1].forEach(function(sd){var f=sd*swing*r*.8;c.beginPath();c.moveTo(x+px*sd*r*.32,y+py*sd*r*.32);c.lineTo(x+px*sd*r*.32+ca*f,y+py*sd*r*.32+sa*f);c.stroke();});
  // 手臂
  var cele=o.pose==='cele';c.strokeStyle=o.shirt;c.lineWidth=r*.28;
  [-1,1].forEach(function(sd){var f=cele?r*1.1:-sd*swing*r*.6,sx=x+px*sd*r*.78,sy=y+py*sd*r*.78;c.beginPath();c.moveTo(sx,sy);c.lineTo(sx+ca*f+(cele?px*sd*r*.4:0),sy+sa*f+(cele?py*sd*r*.4:0));c.stroke();});
  // 躯干
  c.save();c.translate(x,y);c.rotate(a);
  c.fillStyle=o.shorts;c.beginPath();c.ellipse(-r*.22,0,r*.42,r*.62,0,0,7);c.fill();
  c.fillStyle=o.shirt;c.beginPath();c.ellipse(0,0,r*.5,r*.88,0,0,7);c.fill();c.strokeStyle='rgba(0,0,0,.5)';c.lineWidth=1;c.stroke();
  if(o.trim&&!o.ref){c.strokeStyle=o.trim;c.lineWidth=r*.14;c.beginPath();c.ellipse(0,0,r*.5,r*.88,0,-.5,.5);c.stroke();}
  if(o.cap){c.fillStyle='#f4d35e';c.fillRect(-r*.18,-r*.98,r*.36,r*.2);}
  c.fillStyle='#2a1d14';c.beginPath();c.arc(r*.18,0,r*.36,0,7);c.fill();
  c.restore();
  if(o.no&&r>=6){c.fillStyle=o.trim||'#111';c.font='700 '+Math.round(r*.92)+'px Oswald, sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(o.no,x,y+r*1.55);}
}
function draw(now){
  var pb=S.pb,c=pb.ctx;if(!c||!pb.W)return;var W=pb.W,H=pb.H,d=pb.dpr;c.setTransform(d,0,0,d,0,0);
  var pad=W*.04,pw=W-2*pad,ph=H-2*pad;function X(x){return pad+x/100*pw;}function Y(y){return pad+y/100*ph;}
  var mx=pw/105;
  drawPitch(c,W,H,X,Y,pw,ph,pad,now);
  if(pb.so){drawSOView(c,W,H,now);drawFlash(c,W,H,now);return;}
  var r=Math.max(7,W/64),k=pb.kits;
  var rep=pb.mode==='replay'?replayFrame(now):null;
  var men=rep?rep.p.map(function(q){var p=findPl(q[10])||{};return {s:q[0],X:q[1],Y:q[2],face:q[3],ph:q[4],mv:q[5],pose:q[6],r:q[7],no:q[8],diveDir:q[9],id:q[10]};}):allPl().concat(pb.ghosts).map(function(p){return {s:p.s,X:p.X,Y:p.Y,face:p.face,ph:p.ph,mv:p.mv,pose:p.pose&&p.poseUntil>now?p.pose:null,r:p.r,no:p.no,diveDir:p.diveDir,id:p.id};});
  var refs=rep?rep.refs.map(function(q,i){return {X:q[0],Y:q[1],face:q[2],ph:q[3],mv:q[4],k:i?'ls':'ref'};}):pb.refs;
  var ball=rep?{x:rep.b[0],y:rep.b[1],z:rep.b[2]}:pb.ball;
  if(rep&&rep.net)pb.net={s:rep.net.s,y:rep.net.y,t0:now-rep.net.age};
  // 球影
  c.fillStyle='rgba(0,0,0,.32)';c.beginPath();c.ellipse(X(ball.x)+ball.z*mx*.35,Y(ball.y)+ball.z*mx*.25,r*.42,r*.22,0,0,7);c.fill();
  var draws=men.map(function(m){return {y:m.Y,f:function(){var kit=k[m.s],gk=m.r==='GK',S0=S.res.teams[m.s];
      drawMan(c,X(m.X),Y(m.Y),r,{face:m.face,ph:m.ph,mv:m.mv,shirt:gk?kit.gk:kit.c,shorts:gk?'#222':kit.s,socks:gk?'#222':kit.c,trim:gk?'#111':kit.t,pose:m.pose,no:W>560?m.no:null,cap:S0.lu.captain===m.id,dd:m.diveDir});}};});
  refs.forEach(function(rf,i){draws.push({y:rf.Y,f:function(){drawMan(c,X(rf.X),Y(rf.Y),r*.92,{face:rf.face,ph:rf.ph,mv:rf.mv,shirt:'#141414',shorts:'#141414',socks:'#141414',ref:true});
    if(rf.k==='ls'){var up=pb.flagUp&&pb.flagUp.until>now&&!rep;c.fillStyle='#f4d35e';c.strokeStyle='#ddd';c.lineWidth=1;var fx=X(rf.X)+r*.6,fy=Y(rf.Y)-(up?r*2.4:r*.2);c.beginPath();c.moveTo(fx,Y(rf.Y));c.lineTo(fx,fy);c.stroke();c.fillRect(fx,fy,r*.9,r*.6);}}});});
  draws.sort(function(a,b){return a.y-b.y;}).forEach(function(q){q.f();});
  // 球
  var bx=X(ball.x),by=Y(ball.y)-ball.z*mx*.9,br=r*.42*(1+ball.z*.05);
  c.fillStyle='#fff';c.beginPath();c.arc(bx,by,br,0,7);c.fill();c.strokeStyle='#111';c.lineWidth=1;c.stroke();c.fillStyle='#111';c.beginPath();c.arc(bx,by,br*.38,0,7);c.fill();
  if(!rep){
    // 持球人名字（拿球、门将抱球；传球途中显示接球人）
    var hid=pb.ball.carrier||pb.ball.held||(pb.ball.anim&&pb.ball.anim.to)||(!pb.ball.anim&&pb.taker),cr=hid?findPl(hid):null;
    if(cr)nameTag(c,cr.id,X(cr.X),Y(cr.Y)-r*2.1,W,pb.kits[cr.s],!(pb.ball.carrier||pb.ball.held));
    // 裁判出牌、哨声等标记
    var R0=pb.refs[0];
    if(pb.card&&pb.card.until>now){c.fillStyle=pb.card.red?'#e0312a':'#f4d35e';c.strokeStyle='#111';c.lineWidth=1;var cx=X(R0.X)+r*.3,cy=Y(R0.Y)-r*2.6;c.fillRect(cx,cy,r*.9,r*1.3);c.strokeRect(cx,cy,r*.9,r*1.3);}
    pb.badges=pb.badges.filter(function(g){return g.until>now;});
    pb.badges.forEach(function(g){var p=g.ref?R0:findPl(g.id);if(!p)return;var x=X(p.X),y=Y(p.Y)-r*2.4;
      if(g.k==='whistle'){c.fillStyle='#fff';c.font='700 '+Math.round(r*1.3)+'px Oswald';c.textAlign='center';c.fillText('♪',x+r,y);}
      else if(g.k==='injury'){c.fillStyle='#fff';c.fillRect(x-r*.6,y-r*.6,r*1.2,r*1.2);c.fillStyle='#e0312a';c.fillRect(x-r*.14,y-r*.48,r*.28,r*.96);c.fillRect(x-r*.48,y-r*.14,r*.96,r*.28);}
      else if(g.k==='free'){c.font='500 '+Math.max(11,W/70)+'px Oswald, "Noto Serif SC", sans-serif';var lb=t('freeTag'),w2=c.measureText(lb).width+8;c.fillStyle='rgba(195,38,29,.9)';c.fillRect(x-w2/2,y-r*.8,w2,r*1.6);c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.fillText(lb,x,y);}});
    // 换人牌
    if(pb.board&&pb.board.until>now){var bxx=X(50)+(pb.board.side===0?-mx*4:mx*4),byy=Y(0)-pad*.15;c.fillStyle='#111';c.fillRect(bxx-r*2.2,byy-r*1.4,r*4.4,r*1.6);c.font='700 '+Math.round(r*1.2)+'px Oswald';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#ff5a4e';c.fillText(pb.board.out,bxx-r*1.1,byy-r*.6);c.fillStyle='#6fe08a';c.fillText(pb.board.inn,bxx+r*1.1,byy-r*.6);}
    if(pb.banner&&pb.banner.until>now){c.font='500 '+Math.max(13,W/48)+'px Oswald, "Noto Serif SC", sans-serif';var tw2=c.measureText(pb.banner.txt).width+24,bh=Math.max(24,W/30);
      c.fillStyle='rgba(0,0,0,.72)';c.fillRect(W/2-tw2/2,H-pad-bh-6,tw2,bh);c.fillStyle='#f4d35e';c.textAlign='center';c.textBaseline='middle';c.fillText(pb.banner.txt,W/2,H-pad-bh/2-6);}
  }else{
    if(rep.hid){var hm=men.filter(function(m){return m.id===rep.hid;})[0];if(hm)nameTag(c,hm.id,X(hm.X),Y(hm.Y)-r*2.1,W,pb.kits[hm.s],false);}
    c.fillStyle='rgba(0,0,0,.55)';c.fillRect(0,0,W,pad*.9);c.fillRect(0,H-pad*.9,W,pad*.9);
    c.fillStyle='rgba(60,40,10,.12)';c.fillRect(0,0,W,H);
    var lb2=S.lang==='zh'?'回放':'REPLAY';c.font='700 '+Math.max(14,W/34)+'px Oswald, "Noto Serif SC", sans-serif';var w3=c.measureText(lb2).width+20;
    c.fillStyle='#c3261d';c.fillRect(pad,pad*1.1,w3,Math.max(22,W/26));c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.fillText(lb2,pad+w3/2,pad*1.1+Math.max(22,W/26)/2);
  }
  if(!rep&&pb.lbl&&pb.lbl.until>now){var L=pb.lbl,fs=Math.max(13,Math.min(18,W/40));c.font='700 '+fs+'px Oswald, "Noto Serif SC", sans-serif';var lw=c.measureText(L.txt).width+16,lx2=clamp(X(L.x)-lw/2,4,W-lw-4),ly=Y(L.y);
    c.fillStyle='rgba(20,20,20,.82)';c.fillRect(lx2,ly-fs*.8,lw,fs*1.6);c.fillStyle='#f4f1ea';c.textAlign='center';c.textBaseline='middle';c.fillText(L.txt,lx2+lw/2,ly);}
  if(!rep&&pb.woodFlash&&now-pb.woodFlash.t0<600){var wf=pb.woodFlash,ak=(now-wf.t0)/600;c.strokeStyle='rgba(255,255,255,'+(1-ak).toFixed(2)+')';c.lineWidth=2;c.beginPath();c.arc(X(wf.x),Y(wf.y),r*(1+ak*2.5),0,7);c.stroke();}
  if(pb.fade&&now-pb.fade<380){c.fillStyle='rgba(0,0,0,'+(1-(now-pb.fade)/380).toFixed(2)+')';c.fillRect(0,0,W,H);}
  drawFlash(c,W,H,now);
}
function nameTag(c,id,x,y,W,kit,faded){
  var nm=pn(id);if(S.lang==='en'){var parts=nm.split(' ');nm=parts.length>1?parts.slice(1).join(' '):nm;}
  var fs=Math.max(12,Math.min(16,W/52));c.font='500 '+fs+'px Oswald, "Noto Serif SC", sans-serif';
  var tw=c.measureText(nm).width+12,h=fs+6,x0=clamp(x-tw/2,2,W-tw-2),y0=Math.max(2,y-h);
  c.globalAlpha=faded?.6:1;c.fillStyle='rgba(0,0,0,.72)';c.fillRect(x0,y0,tw,h);
  c.fillStyle=kit.c==='#f4f1ea'?'#ffffff':kit.c;c.fillRect(x0,y0,3,h);
  c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.fillText(nm,x0+tw/2+1,y0+h/2+.5);c.globalAlpha=1;}
function drawFlash(c,W,H,now){var pb=S.pb;if(!pb.flash||pb.flash.until<now||pb.mode==='replay')return;
  var f=pb.flash,sz=Math.max(26,W/(f.top?13:11)),cy=f.top?H*.16:H/2;c.fillStyle='rgba(0,0,0,.45)';c.fillRect(0,cy-sz*.8,W,sz*1.6);
  c.font='700 '+sz+'px Oswald, "Noto Serif SC", sans-serif';c.textAlign='center';c.textBaseline='middle';
  c.fillStyle=f.side>=0?(pb.kits[f.side].c==='#f4f1ea'?'#ffffff':pb.kits[f.side].c):'#f4d35e';c.strokeStyle='#000';c.lineWidth=3;c.strokeText(f.txt,W/2,cy);c.fillText(f.txt,W/2,cy);}
function drawSOView(c,W,H,now){
  var pb=S.pb,ks=S.res.pens.kicks,i=pb.soI-1,k=ks[Math.max(0,i)],T=pb.soT/2600;
  var gx=W*.5,gy=H*.3,gw=W*.42,gh=H*.24;
  c.fillStyle='rgba(0,0,0,.28)';c.fillRect(0,0,W,H);
  c.strokeStyle='rgba(255,255,255,.3)';c.lineWidth=1;for(var j=1;j<12;j++){c.beginPath();c.moveTo(gx-gw/2+j*gw/12,gy-gh/2);c.lineTo(gx-gw/2+j*gw/12,gy+gh/2);c.stroke();}
  for(j=1;j<6;j++){c.beginPath();c.moveTo(gx-gw/2,gy-gh/2+j*gh/6);c.lineTo(gx+gw/2,gy-gh/2+j*gh/6);c.stroke();}
  c.strokeStyle='#fff';c.lineWidth=Math.max(3,W/160);c.strokeRect(gx-gw/2,gy-gh/2,gw,gh);
  var r=Math.max(9,W/48);if(i<0)return;
  var kit=pb.kits[k.side],gkKit=pb.kits[1-k.side];
  var tx=[-.36,.34,-.22,.26,0][(i*7)%5],ty=[-.2,.15,.25,-.25,.1][(i*3)%5],by0=H*.8,tgtX=gx+tx*gw,tgtY=gy+ty*gh;
  if(k.res==='miss'){tgtX=gx+(tx<0?-.62:.62)*gw;tgtY=gy-gh*.75;}
  var kp=Math.min(1,T/.3),bp=clamp((T-.3)/.16,0,1);
  var diveX=gx+(k.res==='saved'?tx*.9:(tx>=0?-.3:.3))*gw,gkx=gx+(diveX-gx)*bp,gky=gy+gh*.25;
  if(k.res==='saved'){tgtX=diveX+(tx>=0?-1:1)*r*.8;tgtY=gky-r*.3;}
  drawMan(c,gkx,gky,r*1.2,{face:Math.PI/2,ph:0,mv:0,shirt:gkKit.gk,shorts:'#222',socks:'#222',trim:'#111',pose:bp>.2?'dive':null,dd:diveX>gx?1:-1});
  var kx=gx-W*.07+W*.06*kp,ky=by0+H*.1-H*.08*kp;
  drawMan(c,kx,ky,r*1.3,{face:-Math.PI/2+.3,ph:T*30,mv:kp<1?4:0,shirt:kit.c,shorts:kit.s,socks:kit.s,trim:kit.t});
  var ballX=gx+(tgtX-gx)*bp,ballY=by0+(tgtY-by0)*bp;if(k.res==='saved'&&bp>=1){var rb=clamp((T-.46)/.2,0,1);ballX=tgtX+(tx>=0?1:-1)*gw*.25*rb;ballY=tgtY+gh*.9*rb;}
  if(k.res==='goal'&&bp>=1){var nk=clamp((T-.46)/.25,0,1);c.strokeStyle='rgba(255,255,255,'+(.8-nk*.8).toFixed(2)+')';c.lineWidth=2;c.beginPath();c.arc(tgtX,tgtY,r*(1+nk*3),0,7);c.stroke();}
  c.fillStyle='#fff';c.beginPath();c.arc(ballX,ballY,r*.6*(1-bp*.3),0,7);c.fill();c.strokeStyle='#111';c.lineWidth=1;c.stroke();
  c.font='500 '+Math.max(14,W/34)+'px Oswald, "Noto Serif SC", sans-serif';c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';
  c.fillText(pn(k.pid)+' · '+tn(S.res.teams[k.side].code),W/2,H*.95);
  if(T>.55){var txt=k.res==='goal'?(S.lang==='zh'?'罚进！':'SCORED!'):k.res==='saved'?(S.lang==='zh'?'扑出！':'SAVED!'):(S.lang==='zh'?'罚失！':'MISSED!');
    c.font='700 '+Math.max(24,W/14)+'px Oswald, "Noto Serif SC", sans-serif';c.fillStyle=k.res==='goal'?'#7fe08c':'#ff6b5d';c.strokeStyle='#000';c.lineWidth=3;c.strokeText(txt,W/2,H*.6);c.fillText(txt,W/2,H*.6);}
}
