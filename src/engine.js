// ===== 比赛引擎 =====
function RNG(seed){var a=seed>>>0;return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function clamp(v,a,b){return v<a?a:v>b?b:v;}

var FORMATIONS = {
 '442':[['GK',5,50],['RB',24,84],['CB',21,61],['CB',21,39],['LB',24,16],['RM',50,84],['CM',46,60],['CM',46,40],['LM',50,16],['ST',74,60],['ST',74,40]],
 '433':[['GK',5,50],['RB',24,84],['CB',21,61],['CB',21,39],['LB',24,16],['CM',47,70],['DM',40,50],['CM',47,30],['RW',70,82],['ST',77,50],['LW',70,18]],
 '451':[['GK',5,50],['RB',24,84],['CB',21,61],['CB',21,39],['LB',24,16],['RM',53,85],['CM',48,66],['DM',41,50],['CM',48,34],['LM',53,15],['ST',77,50]],
 '352':[['GK',5,50],['CB',22,70],['CB',19,50],['CB',22,30],['RWB',46,88],['CM',47,66],['DM',40,50],['CM',47,34],['LWB',46,12],['ST',74,60],['ST',74,40]],
 '4231':[['GK',5,50],['RB',24,84],['CB',21,61],['CB',21,39],['LB',24,16],['DM',40,62],['DM',40,38],['RW',62,82],['AM',61,50],['LW',62,18],['ST',79,50]],
 '532':[['GK',5,50],['RWB',30,88],['CB',22,68],['CB',19,50],['CB',22,32],['LWB',30,12],['CM',48,70],['DM',44,50],['CM',48,30],['ST',74,60],['ST',74,40]]
};
var FORMATION_KEYS=['352','442','451','433','4231','532'];
var TACTICS=['short','long','counter','press','wing'];
// 克制关系（初稿）：key 克制 value 中的战术
var COUNTERS={short:['counter'],long:['press'],counter:['press','long'],press:['short'],wing:[]};
var ROLE_W={GK:[0,0,0],CB:[1,.15,.03],LB:[.85,.35,.2],RB:[.85,.35,.2],LWB:[.6,.5,.35],RWB:[.6,.5,.35],DM:[.6,.8,.1],CM:[.3,1,.35],AM:[.1,.7,.8],LM:[.25,.7,.55],RM:[.25,.7,.55],LW:[.1,.4,.9],RW:[.1,.4,.9],ST:[.05,.2,1]};
var REF_W=[4.9,4.8,4.26];
var LINE={CB:'D',LB:'D',RB:'D',LWB:'D',RWB:'D',DM:'M',CM:'M',AM:'M',LM:'M',RM:'M',LW:'A',RW:'A',ST:'A',GK:'G'};
var NEAR={LWB:['LB','LM'],RWB:['RB','RM'],LB:['LWB'],RB:['RWB'],LM:['LW','LWB'],RM:['RW','RWB'],LW:['LM'],RW:['RM'],DM:['CM'],CM:['DM','AM'],AM:['CM'],ST:[]};

function fit(p,slot){
  if(slot==='GK')return p.roles[0]==='GK'?1:.25;
  if(p.roles[0]==='GK')return .3;
  if(p.roles[0]===slot)return 1;
  if(p.roles.indexOf(slot)>0)return .93;
  for(var i=0;i<p.roles.length;i++){if((NEAR[p.roles[i]]||[]).indexOf(slot)>=0)return i===0?.9:.85;}
  var a=LINE[p.roles[0]],b=LINE[slot];
  if(a===b)return .8;
  if((a==='D'&&b==='M')||(a==='M'&&b==='D')||(a==='M'&&b==='A')||(a==='A'&&b==='M'))return .66;
  return .52;
}
function defVal(a){return a.def*.45+a.pos*.3+a.spd*.15+a.men*.1;}
function midVal(a){return a.sp*.35+a.ctl*.25+a.lp*.15+a.pos*.1+a.sta*.15;}
function attVal(a){return a.sht*.32+a.drb*.22+a.ctl*.14+a.spd*.16+a.pos*.16;}
function penQ(p){return p.gk?20:p.a.pk;}
function fkQ(p){return p.gk?0:p.a.fk;}
function ckQ(p){return p.gk?0:p.a.ck;}
function rateOf(p){return p.gk||p.ovr;}

// ---- 自动选人 ----
function autoPick(squad,formation){
  var slots=FORMATIONS[formation],used={},xi=[];
  function sc(p,r){return fit(p,r)*rateOf(p);}
  slots.forEach(function(s,i){
    var best=null,bv=-1;
    squad.forEach(function(p){if(used[p.id])return;var v=sc(p,s[0]);if(v>bv){bv=v;best=p;}});
    used[best.id]=1;xi[i]=best.id;
  });
  var byId={};squad.forEach(function(p){byId[p.id]=p;});
  for(var pass=0;pass<4;pass++){var imp=false;
    for(var i=1;i<11;i++){
      for(var j=i+1;j<11;j++){var a=byId[xi[i]],b=byId[xi[j]];
        if(sc(a,slots[j][0])+sc(b,slots[i][0])>sc(a,slots[i][0])+sc(b,slots[j][0])+.01){xi[i]=b.id;xi[j]=a.id;imp=true;}}
      squad.forEach(function(p){if(xi.indexOf(p.id)>=0)return;var c=byId[xi[i]];
        if(sc(p,slots[i][0])>sc(c,slots[i][0])+.01){xi[i]=p.id;imp=true;}});
    }
    if(!imp)break;}
  return xi;
}
function autoSetPieces(squad,xi){
  var ps=xi.map(function(id){return squad.filter(function(p){return p.id===id;})[0];});
  var out=ps.filter(function(p){return !p.gk;});
  var cap=ps.slice().sort(function(a,b){return((b.gk?80:b.a.men)+b.ovr*.3)-((a.gk?80:a.a.men)+a.ovr*.3);})[0];
  var fk=out.slice().sort(function(a,b){return fkQ(b)-fkQ(a);})[0];
  var ck=out.slice().sort(function(a,b){return ckQ(b)-ckQ(a);})[0];
  var pens=out.slice().sort(function(a,b){return penQ(b)-penQ(a);}).slice(0,5).map(function(p){return p.id;});
  return {captain:cap.id,fk:fk.id,corner:ck.id,pens:pens};
}
function aiLineup(code,rng,forceMain){
  var T=TEAMS[code],sq=buildSquad(code);
  var useAlt=!forceMain&&rng()<.25;
  var f=T.ai.f,t=useAlt?T.ai.alt:T.ai.t;
  var xi=autoPick(sq,f),sp=autoSetPieces(sq,xi);
  var styles=['conservative','balanced','aggressive'];
  return {formation:f,tactic:t,subStyle:styles[Math.floor(rng()*3)],xi:xi,captain:sp.captain,fk:sp.fk,corner:sp.corner,pens:sp.pens,free:null};
}

// ---- 模拟 ----
function mkTeam(code,lu,side){
  var sq=buildSquad(code),by={};sq.forEach(function(p){by[p.id]=p;});
  var slots=FORMATIONS[lu.formation].map(function(s){return {r:s[0],x:s[1],y:s[2]};});
  var T={code:code,side:side,lu:lu,by:by,squad:sq,slots:slots,on:lu.xi.slice(),bench:sq.filter(function(p){return lu.xi.indexOf(p.id)<0;}).map(function(p){return p.id;}),
    en:{},inj:{},yc:{},off:{},subs:0,subLog:[],cap:lu.captain,minIn:{},minOut:{}};
  lu.xi.forEach(function(id){T.en[id]=100;T.minIn[id]=0;});
  return T;
}
function activeIdx(T){var r=[];T.on.forEach(function(id,i){if(id&&!T.off[id])r.push(i);});return r;}
function eff(T,i){var id=T.on[i],p=T.by[id],f=fit(p,T.slots[i].r);var e=(.3+.7*f)*(.78+.22*T.en[id]/100);if(T.inj[id])e*=.72;return e;}
function isFree(T,i){var id=T.on[i];return !!(T.lu.free&&id===T.lu.free&&LINE[T.slots[i].r]==='A'&&!T.off[id]);}
function hasFree(T){for(var i=0;i<T.on.length;i++)if(isFree(T,i))return true;return false;}
function strOf(p){return p.gk?60:(p.a.str||70);}
function airDef(Y){var v=activeIdx(Y).filter(function(j){return Y.slots[j].r!=='GK';}).map(function(j){return strOf(Y.by[Y.on[j]]);}).sort(function(a,b){return b-a;}).slice(0,3);return v.length?v.reduce(function(a,b){return a+b;},0)/v.length:70;}
function strength(T){
  var s=[0,0,0],w=[0,0,0],gk=50,men=0,n=0;
  activeIdx(T).forEach(function(i){var id=T.on[i],p=T.by[id],r=T.slots[i].r,e=eff(T,i);
    if(r==='GK'){gk=(p.gk||Math.round(p.ovr*.45))*e;return;}
    var W=ROLE_W[r],a=p.a;if(isFree(T,i))W=[0,W[1],W[2]*1.06];
    if(p.gk){a={def:40,pos:40,ctl:35,drb:25,sht:25,sp:35,lp:45,spd:40,sta:60,men:70};}
    var v=[defVal(a),midVal(a),attVal(a)];
    for(var k=0;k<3;k++){s[k]+=W[k]*v[k]*e;w[k]+=W[k];}
    men+=a.men;n++;
  });
  var u=[0,1,2].map(function(k){return w[k]?(s[k]/w[k])*Math.pow(w[k]/REF_W[k],.42):30;});
  var capP=T.by[T.cap];var capB=(capP&&!T.off[T.cap]&&T.on.indexOf(T.cap)>=0)?((capP.gk?80:capP.a.men)-75)/600:0;
  var t=T.lu.tactic,m={short:[1,1.06,1],long:[1,.96,1.03],counter:[1.08,.95,1],press:[.97,1.05,1.01],wing:[1,1,1.03]}[t];
  var fr=hasFree(T)?.97:1;
  return {D:u[0]*m[0]*(1+capB)*fr,M:u[1]*m[1]*(1+capB),A:u[2]*m[2]*(1+capB),GK:gk,men:n?men/n:70};
}
function cbonus(t1,t2){var b=0;if(COUNTERS[t1].indexOf(t2)>=0)b+=.1;if(COUNTERS[t2].indexOf(t1)>=0)b-=.1;return b;}
function pickW(rng,items,wf){var tot=0,ws=items.map(function(x){var w=Math.max(0,wf(x));tot+=w;return w;});if(tot<=0)return items[0];var r=rng()*tot;for(var i=0;i<items.length;i++){r-=ws[i];if(r<=0)return items[i];}return items[items.length-1];}
function hasTag(p,t){return p.tags.indexOf(t)>=0;}

function simulate(opts){
  // opts: {codeA,luA,codeB,luB,rules,seed,fast}
  var rng=RNG(opts.seed||1),rules=opts.rules,fast=opts.fast;
  var TA=mkTeam(opts.codeA,opts.luA,0),TB=mkTeam(opts.codeB,opts.luB,1),TT=[TA,TB];
  var ev=[],mins=[],score=[0,0],st=[0,1].map(function(){return {shots:0,on:0,corners:0,fouls:0,yel:0,red:0,saves:0,off:0,poss:0,wood:0};});
  var R={};function rr(id){return R[id]||(R[id]={g:0,as:0,sh:0,on:0,cc:0,sv:0,yc:0,rc:0,blk:0,fl:0,pm:0,pk:0,so:0,tk:0,dr:0,drs:0,sp:0,sps:0,lp:0,lps:0,km:0});}
  var rng2=RNG((opts.seed||1)*7+13),roleOf={};
  [TA,TB].forEach(function(T){T.on.forEach(function(id,i){roleOf[id]=T.slots[i].r;});});
  var lastMin=0,ended=false,et=false,timeWasteSaid=false;
  function E(o){o.v=Math.floor(rng()*1000);if(!fast)ev.push(o);else if(o.type==='goal')ev.push(o);return o;}
  function P(T,i){return T.by[T.on[i]];}
  function sideOf(T){return T.side;}

  function doSub(T,i,inId,reason,m,newRole){
    var outId=T.on[i];T.minOut[outId]=m;T.on[i]=inId;T.en[inId]=100;T.minIn[inId]=m;roleOf[inId]=newRole?newRole[0]:T.slots[i].r;
    T.bench.splice(T.bench.indexOf(inId),1);T.subs++;
    if(newRole){T.slots[i]={r:newRole[0],x:newRole[1],y:newRole[2]};}
    E({min:m,type:'sub',side:T.side,pid:outId,pid2:inId,reason:reason,idx:i,ns:newRole||null});
  }
  function bestBench(T,role,biasFn){
    var best=null,bv=-1;T.bench.forEach(function(id){var p=T.by[id];if(T.off[id])return;var v=fit(p,role)*rateOf(p)*(biasFn?biasFn(p):1);if(v>bv){bv=v;best=id;}});return best;
  }
  function assistant(T,m){
    if(T.subs>=rules.subs+(m>90?(rules.etExtra||0):0))return;
    var me=score[T.side],op=score[1-T.side],diff=me-op,style=T.lu.subStyle,act=activeIdx(T).filter(function(i){return T.slots[i].r!=='GK';});
    // 伤病优先
    var injI=act.filter(function(i){return T.inj[T.on[i]];})[0];
    if(injI!==undefined){var b=bestBench(T,T.slots[injI].r);if(b){doSub(T,injI,b,'injury',m);return;}}
    function tiredest(filter){var c=act.filter(filter||function(){return true;});c.sort(function(a,b){return T.en[T.on[a]]-T.en[T.on[b]];});return c[0];}
    var isAtt=function(i){return LINE[T.slots[i].r]==='A'||T.slots[i].r==='AM';};
    var isDefM=function(i){var r=T.slots[i].r;return r==='DM'||r==='CB'||LINE[r]==='M';};
    if(style==='aggressive'){
      if(m>=55&&diff<=0&&(diff<0||m>=70)){
        var i=tiredest(function(i){var r=T.slots[i].r;return r==='DM'||r==='CM'||(r==='CB'&&act.filter(function(j){return T.slots[j].r==='CB';}).length>2);});
        if(i!==undefined){var b=bestBench(T,'ST',function(p){return LINE[p.roles[0]]==='A'||p.roles[0]==='AM'?1:.7;});
          if(b){var s=T.slots[i];doSub(T,i,b,'attack',m,['ST',Math.min(80,s.x+24),s.y]);return;}}
      }
      if(m>=60){var i2=tiredest();if(i2!==undefined&&T.en[T.on[i2]]<50){var b2=bestBench(T,T.slots[i2].r);if(b2){doSub(T,i2,b2,'tired',m);return;}}}
    }else if(style==='conservative'){
      if(m>=72&&diff>0){
        var i3=tiredest(isAtt);if(i3!==undefined){var b3=bestBench(T,'CB',function(p){return LINE[p.roles[0]]==='D'||p.roles[0]==='DM'?1:.6;});
          if(b3){var s3=T.slots[i3];var nr=T.by[b3].roles[0]==='DM'?'DM':'CB';doSub(T,i3,b3,'defend',m,[nr,Math.max(20,s3.x-30),s3.y]);return;}}
      }
      if(m>=70){var i4=tiredest();if(i4!==undefined&&T.en[T.on[i4]]<36){var b4=bestBench(T,T.slots[i4].r);if(b4){doSub(T,i4,b4,'tired',m);return;}}}
    }else{
      if(m>=58){var i5=tiredest();var lim=m>=75?58:46;if(i5!==undefined&&T.en[T.on[i5]]<lim){var b5=bestBench(T,T.slots[i5].r);if(b5){doSub(T,i5,b5,'tired',m);return;}}}
      if(m>=78&&diff<0){var i6=tiredest(isDefM);if(i6!==undefined){var b6=bestBench(T,'ST',function(p){return LINE[p.roles[0]]==='A'?1:.7;});if(b6&&T.slots[i6].r!=='CB'){var s6=T.slots[i6];doSub(T,i6,b6,'attack',m,['ST',Math.min(78,s6.x+20),s6.y]);return;}}}
    }
  }
  function card(T,i,m,straight){
    var id=T.on[i];
    if(straight){T.off[id]=1;T.minOut[id]=m;st[T.side].red++;rr(id).rc++;E({min:m,type:'red',side:T.side,pid:id});return;}
    rr(id).yc++;st[T.side].yel++;
    if(T.yc[id]){T.off[id]=1;T.minOut[id]=m;st[T.side].red++;rr(id).rc++;E({min:m,type:'red2',side:T.side,pid:id});}
    else{T.yc[id]=1;E({min:m,type:'yellow',side:T.side,pid:id});}
  }
  function penProb(p,eP,gk,gkP,extra){
    var a=p.gk?{pk:40,men:70}:p.a,k=eP;
    var v=.68+((a.pk*.75+a.men*.25)*k-70)/100*.9-(gk-80)/100*.55-(gkP&&hasTag(gkP,'ps')?.07:0)+(extra||0);
    return clamp(v,.45,.92);
  }
  function gkOf(T){var i=activeIdx(T).filter(function(i){return T.slots[i].r==='GK';})[0];return i===undefined?null:i;}
  function goal(X,m,shId,asId,kind){
    score[X.side]++;rr(shId).g++;if(asId)rr(asId).as++;
    E({min:m,type:'goal',side:X.side,pid:shId,pid2:asId||null,kind:kind,score:score.slice()});
    var Yt=TT[1-X.side];if(!fast&&hasFree(Yt)&&kind!=='pen'&&rng()<.35)E({min:m,type:'freerole',side:Yt.side,pid:Yt.lu.free});
  }
  function shot(X,Y,sx,sy,m,i,asI,kind,q){
    var sh=X.on[i];rr(sh).sh++;st[X.side].shots++;if(asI!==null&&asI!==undefined)rr(X.on[asI]).cc++;
    var gi=gkOf(Y),gk=gi!==null?(P(Y,gi).gk||40)*eff(Y,gi):30,gkId=gi!==null?Y.on[gi]:null;
    var onP=clamp(.3+(q-.7)*1.3,.16,.62);
    var r=rng();
    if(r<.035){st[X.side].wood++;E({min:m,type:'post',side:X.side,pid:sh,kind:kind});return;}
    if(r<.035+onP){
      st[X.side].on++;rr(sh).on++;
      var gp=clamp(.25*Math.pow(q/(gk/100),1.8),.07,.48);
      if(rng()<gp){goal(X,m,sh,asI!==null&&asI!==undefined?X.on[asI]:null,kind);}
      else{st[Y.side].saves++;if(gkId)rr(gkId).sv++;E({min:m,type:'save',side:X.side,pid:sh,pid2:gkId,kind:kind});}
    }else{E({min:m,type:'miss',side:X.side,pid:sh,kind:kind});}
  }
  function chance(X,Y,SX,SY,m){
    var act=activeIdx(X).filter(function(i){return X.slots[i].r!=='GK';}),t=X.lu.tactic;
    var kinds={short:'through',long:'long',counter:'counter',press:'press',wing:'cross'};
    var kind=rng()<.6?kinds[t]:(['move','move','shot_far','cross','through'][Math.floor(rng()*5)]);
    var i=pickW(rng,act,function(i){var p=P(X,i),r=X.slots[i].r,w=ROLE_W[r][2];if(kind==='shot_far')w=ROLE_W[r][1]*.8+.1;
      var v=w*attVal(p.gk?{sht:20,drb:20,ctl:20,spd:20,pos:20}:p.a);if(kind==='cross'||kind==='long'){if(hasTag(p,'air'))v*=1.8;v*=.7+strOf(p)/250;}if(isFree(X,i))v*=kind==='counter'?1.4:1.15;return v*v;});
    var asC=act.filter(function(j){return j!==i;});
    var asI=rng()<.82?pickW(rng,asC,function(j){var p=P(X,j),r=X.slots[j].r;var w=(kind==='cross')?((/W|M/.test(r)&&r!=='CM'&&r!=='DM')?1.6:.4):ROLE_W[r][1];
      var a=p.gk?{sp:30,ctl:30,lp:50,pos:30,sta:50}:p.a;var v=kind==='long'?a.lp:midVal(a);return w*v*v/100;}):null;
    var p=P(X,i),a=p.gk?{sht:30,ctl:30,men:60,pos:30,spd:30}:p.a,e=eff(X,i);
    var q=(a.sht*.55+a.ctl*.15+a.men*.15+a.pos*.15)/100*e;
    if(isFree(X,i))q*=1.03;
    if(kind==='counter')q+=.04+(a.spd-75)/600;
    if(kind==='cross'||kind==='long'){q=(a.sht*.4+a.pos*.3+a.men*.3)/100*e+(hasTag(p,'air')?.03:-.06)-.045+(strOf(p)-airDef(Y))/500;}
    if(kind==='shot_far')q-=.1;
    if(kind==='through'&&asI!==null)q+=(P(X,asI).gk?0:(P(X,asI).a.sp-80)/500);
    // 防守拦截
    var di=pickW(rng,activeIdx(Y).filter(function(j){return Y.slots[j].r!=='GK'&&!isFree(Y,j);}),function(j){var pp=P(Y,j);return ROLE_W[Y.slots[j].r][0]*(pp.gk?30:defVal(pp.a));});
    var bl=clamp(.14*SY.D/SX.A*(1+(strOf(P(Y,di))-strOf(p))/220),.06,.26);
    if(rng()<bl){
      rr(Y.on[di]).blk++;st[X.side].shots++;rr(X.on[i]).sh++;
      E({min:m,type:'block',side:X.side,pid:X.on[i],pid2:Y.on[di],kind:kind});
      if(rng()<.35){cornerKick(X,Y,m);}
      return;
    }
    if(!fast&&asI!==null)E({min:m,type:'build',side:X.side,pid:X.on[asI],pid2:X.on[i],kind:kind});
    shot(X,Y,SX,SY,m,i,asI,kind,q);
  }
  function cornerKick(X,Y,m){
    st[X.side].corners++;
    var act=activeIdx(X).filter(function(i){return X.slots[i].r!=='GK';});
    var tk=act.filter(function(i){return X.on[i]===X.lu.corner;})[0];
    if(tk===undefined)tk=act.slice().sort(function(a,b){return ckQ(P(X,b))-ckQ(P(X,a));})[0];
    var tp=P(X,tk);E({min:m,type:'corner',side:X.side,pid:tp.id});
    var dq=tp.a.ck/100*eff(X,tk);
    if(rng()<.19*dq/.8){
      var hi=pickW(rng,act.filter(function(i){return i!==tk;}),function(i){var p=P(X,i);var r=X.slots[i].r;return (hasTag(p,'air')?3:1)*(r==='CB'||r==='ST'?1.6:.6)*(strOf(p)/75);});
      var hp=P(X,hi);var q=((hp.a.pos*.4+hp.a.sht*.3+hp.a.men*.3)/100)*eff(X,hi)+(hasTag(hp,'air')?.06:-.06)-.06+(strOf(hp)-airDef(Y))/450;
      shot(X,Y,null,null,m,hi,tk,'header',q);
    }
  }
  function foul(X,Y,m){
    // Y 犯规（X 进攻中）
    var actY=activeIdx(Y).filter(function(i){return Y.slots[i].r!=='GK';});
    var fi=pickW(rng,actY,function(i){return isFree(Y,i)?0:ROLE_W[Y.slots[i].r][0]+ROLE_W[Y.slots[i].r][1]*.6;});
    var fid=Y.on[fi];st[Y.side].fouls++;rr(fid).fl++;
    var actX=activeIdx(X).filter(function(i){return X.slots[i].r!=='GK';});
    var vi=pickW(rng,actX,function(i){var p=P(X,i);return ROLE_W[X.slots[i].r][2]+.2+(p.gk?0:p.a.drb/200);});
    var vid=X.on[vi];
    var press=Y.lu.tactic==='press'?1.3:1;
    var r=rng();
    var loc=rng();
    var pen=loc<.009,danger=!pen&&loc<.13;
    if(r<.0035*press){E({min:m,type:'foul',side:Y.side,pid:fid,pid2:vid,serious:1});card(Y,fi,m,true);}
    else if(r<.088*press+(pen?.12:0)){E({min:m,type:'foul',side:Y.side,pid:fid,pid2:vid});card(Y,fi,m,false);}
    else if(!fast&&(pen||danger||rng()<.35))E({min:m,type:'foul',side:Y.side,pid:fid,pid2:vid});
    if(rng()<.0045){X.inj[vid]=1;E({min:m,type:'injury',side:X.side,pid:vid});}
    if(pen){
      var tid=X.lu.pens.filter(function(id){return X.on.indexOf(id)>=0&&!X.off[id];})[0];
      var ti=tid?X.on.indexOf(tid):actX.slice().sort(function(a,b){return penQ(P(X,b))-penQ(P(X,a));})[0];
      var tp=P(X,ti),gi=gkOf(Y),gk=gi!==null?(P(Y,gi).gk||40)*eff(Y,gi):30;
      E({min:m,type:'penalty',side:X.side,pid:tp.id,pid2:vid});
      st[X.side].shots++;rr(tp.id).sh++;
      if(rng()<penProb(tp,eff(X,ti),gk,gi!==null?P(Y,gi):null,.02)){st[X.side].on++;rr(tp.id).pk++;goal(X,m,tp.id,null,'pen');}
      else{var sv=rng()<.62;if(sv){st[X.side].on++;st[Y.side].saves++;if(gi!==null)rr(Y.on[gi]).sv+=2;}E({min:m,type:sv?'pensave':'penmiss',side:X.side,pid:tp.id,pid2:gi!==null?Y.on[gi]:null});}
    }else if(danger){
      var fkId=X.lu.fk,fkI=X.on.indexOf(fkId);if(fkI<0||X.off[fkId])fkI=actX.slice().sort(function(a,b){return fkQ(P(X,b))-fkQ(P(X,a));})[0];
      var fp=P(X,fkI);
      if(rng()<.55){
        E({min:m,type:'fk',side:X.side,pid:fp.id});
        st[X.side].shots++;rr(fp.id).sh++;
        var q=fkQ(fp)/100*eff(X,fkI);var gi2=gkOf(Y),gk2=gi2!==null?(P(Y,gi2).gk||40)*eff(Y,gi2):30;
        var rr2=rng(),gpr=clamp(.04+(q-.75)*.35-(gk2-82)/400,.018,.09);
        if(rr2<gpr){st[X.side].on++;goal(X,m,fp.id,null,'fk');}
        else if(rr2<gpr+.22){st[X.side].on++;st[Y.side].saves++;if(gi2!==null)rr(Y.on[gi2]).sv++;E({min:m,type:'fksave',side:X.side,pid:fp.id,pid2:gi2!==null?Y.on[gi2]:null});}
        else E({min:m,type:'fkmiss',side:X.side,pid:fp.id});
      }else{
        var hi=pickW(rng,actX.filter(function(i){return i!==fkI;}),function(i){var p=P(X,i);return (hasTag(p,'air')?3:1)*(/CB|ST/.test(X.slots[i].r)?1.5:.6);});
        var hp=P(X,hi);if(rng()<.35){var q2=((hp.a.pos*.4+hp.a.sht*.3+hp.a.men*.3)/100)*eff(X,hi)+(hasTag(hp,'air')?.05:-.06)-.05+(strOf(hp)-airDef(Y))/450;shot(X,Y,null,null,m,hi,fkI,'header',q2);}
      }
    }
  }
  function drain(T){activeIdx(T).forEach(function(i){var id=T.on[i],p=T.by[id];
    var d=T.slots[i].r==='GK'?.12:1.02*(1.45-(p.gk?60:p.a.sta)/100)*(T.lu.tactic==='press'?1.32:1)*(T.lu.tactic==='counter'?.92:1)*(isFree(T,i)?.7:1);
    T.en[id]=Math.max(5,T.en[id]-d);});}

  // 个人技术统计（独立随机数，不影响比分）
  function micro(X,Y){
    var t=X.lu.tactic,act=activeIdx(X),dact=activeIdx(Y).filter(function(j){return Y.slots[j].r!=='GK'&&!isFree(Y,j);});
    var nP=({short:7.2,press:6.2,wing:5.8,counter:4.6,long:4.4})[t]+(rng2()-.5)*2,lr=({long:.36,counter:.24,wing:.2,press:.12,short:.08})[t];
    var press=Y.lu.tactic==='press'?.04:0;
    for(var k=0;k<nP;k++){var i=pickW(rng2,act,function(i){var r=X.slots[i].r;return r==='GK'?.35:ROLE_W[r][1]+.25;}),p=P(X,i),r=X.slots[i].r,e=eff(X,i);
      var a=p.gk?{sp:55,lp:62}:p.a,isL=rng2()<lr+(r==='GK'?.4:r==='CB'?.1:0),q=rr(p.id);
      if(isL){q.lp++;if(rng2()<clamp(.46+(a.lp*e-70)/100*.6-press,.3,.85))q.lps++;}else{q.sp++;if(rng2()<clamp(.74+(a.sp*e-70)/100*.5-press,.55,.96))q.sps++;}}
    if(rng2()<.36){var ai=pickW(rng2,act.filter(function(i){return X.slots[i].r!=='GK';}),function(i){var pp=P(X,i);return (ROLE_W[X.slots[i].r][2]+.1)*(pp.gk?20:pp.a.drb)/80;});
      var di=pickW(rng2,dact,function(j){return ROLE_W[Y.slots[j].r][0]+.15;});
      if(ai!==undefined&&di!==undefined){var ap=P(X,ai),dp=P(Y,di),qa=rr(ap.id);qa.dr++;
        if(rng2()<clamp(.5+((ap.gk?30:ap.a.drb)*eff(X,ai)-(dp.gk?30:dp.a.def)*eff(Y,di))/120,.22,.82))qa.drs++;else rr(dp.id).tk++;}}
    if(rng2()<.24){var ti=pickW(rng2,dact,function(j){var pp=P(Y,j);return ROLE_W[Y.slots[j].r][0]*(pp.gk?30:pp.a.def)/80+.05;});if(ti!==undefined)rr(Y.on[ti]).tk++;}
  }
  function minute(m){
    var SA=strength(TA),SB=strength(TB);
    var pt={short:.03,long:-.04,counter:-.05,press:.02,wing:0};
    var pA=Math.pow(SA.M,2)/(Math.pow(SA.M,2)+Math.pow(SB.M,2))+pt[TA.lu.tactic]-pt[TB.lu.tactic]*.6;
    pA=clamp(pA,.25,.75);
    var side=rng()<pA?0:1,X=TT[side],Y=TT[1-side],SX=side?SB:SA,SY=side?SA:SB;
    st[side].poss++;mins[m]={poss:side};
    var t=X.lu.tactic;
    var cp=.215*Math.pow(SX.A/SY.D,1.6)*({short:1,long:1.24,counter:1.3,press:1.04,wing:1.1})[t]*(1+cbonus(t,Y.lu.tactic));
    if(t==='wing'&&Y.lu.formation==='532')cp*=.9;
    if(t==='long'){var tm=activeIdx(X).filter(function(i){return X.slots[i].r==='ST';}).map(function(i){return strOf(P(X,i));});if(tm.length)cp*=1+(Math.max.apply(null,tm)-80)/250;}
    if(t==='wing'&&activeIdx(X).some(function(i){return X.slots[i].r==='ST'&&hasTag(P(X,i),'air');}))cp*=1.05;
    var d=score[side]-score[1-side];
    if(d<0&&m>=75)cp*=(.86+SX.men/100*.3);
    if(!rules.backpass&&d<0&&m>=70){cp*=.9;if(!timeWasteSaid&&rng()<.25){timeWasteSaid=true;E({min:m,type:'backpass',side:Y.side,pid:Y.on[gkOf(Y)||0]});}}
    var r=rng();
    if(r<cp)chance(X,Y,SX,SY,m);
    else if(r<cp+.085*(t==='wing'?1.3:1))cornerKick(X,Y,m);
    else if(r<cp+.12&&(t==='long'||t==='counter')){st[side].off++;if(!fast)E({min:m,type:'offside',side:side,pid:X.on[activeIdx(X).filter(function(i){return X.slots[i].r==='ST';})[0]||activeIdx(X)[activeIdx(X).length-1]]});}
    if(rng()<.27)foul(X,Y,m);
    if(rng()<.06)foul(Y,X,m);
    if(!fast)micro(X,Y);
    drain(TA);drain(TB);
    if(!fast&&rng()<.05&&!ev.some(function(e){return e.min===m;}))E({min:m,type:'flow',side:side,pid:X.on[activeIdx(X)[Math.floor(rng()*activeIdx(X).length)]],kind:t});
  }
  var DEC={46:1,58:1,65:1,72:1,80:1,86:1,91:1,100:1,106:1,114:1};
  E({min:0,type:'kickoff',side:0});
  for(var m=1;m<=90;m++){
    if(DEC[m]){assistant(TA,m);assistant(TB,m);}
    if(m===46)E({min:45,type:'half',side:0,score:score.slice()});
    minute(m);
  }
  if(score[0]===score[1])E({min:90,type:'ft90',side:0,score:score.slice()});
  var pens=null;
  if(score[0]===score[1]){
    et=true;E({min:90,type:'etstart',side:0});
    for(m=91;m<=120;m++){
      if(DEC[m]){assistant(TA,m);assistant(TB,m);}
      if(m===106)E({min:105,type:'ethalf',side:0,score:score.slice()});
      var before=score[0]+score[1];minute(m);
      if(rules.goldenGoal&&score[0]+score[1]>before){E({min:m,type:'golden',side:score[0]>score[1]?0:1});lastMin=m;break;}
      lastMin=m;
    }
    if(score[0]===score[1]){
      E({min:120,type:'shootout',side:0});
      pens={kicks:[],score:[0,0]};
      var orders=[TA,TB].map(function(T){var act=activeIdx(T).map(function(i){return T.on[i];});
        var first=T.lu.pens.filter(function(id){return act.indexOf(id)>=0;});
        var rest=act.filter(function(id){return first.indexOf(id)<0;}).sort(function(a,b){return penQ(T.by[b])-penQ(T.by[a]);});
        return first.concat(rest);});
      var n=[0,0],taken=[0,0],done=false,round=0;
      while(!done){
        for(var s=0;s<2&&!done;s++){
          var T=TT[s],O=TT[1-s],ord=orders[s],pid=ord[taken[s]%ord.length],p=T.by[pid];
          var gi=gkOf(O),gk=gi!==null?(P(O,gi).gk||40)*eff(O,gi):30,gkp=gi!==null?P(O,gi):null;
          var ti=T.on.indexOf(pid),pr=penProb(p,eff(T,ti),gk,gkp,round>=5?-.03:0);
          var res=rng()<pr?'goal':(rng()<.6?'saved':'miss');
          if(res==='goal'){pens.score[s]++;rr(pid).so++;}else{rr(pid).so--;if(res==='saved'&&gi!==null)rr(O.on[gi]).so+=2;}
          taken[s]++;pens.kicks.push({side:s,pid:pid,res:res,gk:gi!==null?O.on[gi]:null});
          var rem=[Math.max(0,5-taken[0]),Math.max(0,5-taken[1])];
          if(round<5){ if(pens.score[0]+rem[0]<pens.score[1]||pens.score[1]+rem[1]<pens.score[0])done=true; }
          else if(s===1&&pens.score[0]!==pens.score[1])done=true;
        }
        round++;
        if(round>=5&&!done&&taken[0]===taken[1]&&pens.score[0]!==pens.score[1])done=true;
        if(round>30)done=true;
      }
    }
  }
  var endMin=et?(lastMin||120):90;
  E({min:endMin,type:'end',side:0,score:score.slice()});
  // 出场时间
  [TA,TB].forEach(function(T){Object.keys(T.minIn).forEach(function(id){var o=T.minOut[id]!==undefined?T.minOut[id]:endMin;var q=rr(id);q.pm=Math.max(0,o-T.minIn[id]);
    var p=T.by[id],ro=roleOf[id]||p.roles[0],base={GK:5,CB:9.4,LB:10.4,RB:10.4,LWB:10.9,RWB:10.9,DM:10.8,CM:11.2,AM:10.4,LM:10.7,RM:10.7,LW:10.2,RW:10.2,ST:9.6}[ro]||10;
    var f=(.9+(p.gk?60:p.a.sta)/1000)*(T.lu.tactic==='press'?1.1:T.lu.tactic==='counter'?.96:1)*(T.lu.free===id&&LINE[ro]==='A'?.7:1)*(.95+rng2()*.1);
    q.km=Math.round(base*f*q.pm/90*10)/10;});});
  var winner=score[0]>score[1]?0:score[1]>score[0]?1:(pens?(pens.score[0]>pens.score[1]?0:1):0);
  var res={score:score,pens:pens,et:et,winner:winner,events:ev,mins:mins,stats:st,raw:R,endMin:endMin,teams:[TA,TB]};
  if(!fast)res.ratings=rateAll(res);
  return res;
}

function rateAll(res){
  var out={};
  res.teams.forEach(function(T){
    var conc=res.score[1-T.side],gf=res.score[T.side],won=res.winner===T.side;
    Object.keys(T.minIn).forEach(function(id){
      var r=res.raw[id]||{},p=T.by[id],pm=r.pm||0;if(pm<1&&T.lu.xi.indexOf(id)<0){return;}
      var i=T.lu.xi.indexOf(id),slot=i>=0?FORMATIONS[T.lu.formation][i][0]:(p.roles[0]);
      var line=LINE[slot]||LINE[p.roles[0]];
      var s=6.2;
      s+=(r.g||0)*1.05+Math.max(0,(r.g||0)-1)*.3+(r.as||0)*.6+(r.cc||0)*.18+(r.on||0)*.12-(Math.max(0,(r.sh||0)-(r.on||0)))*.06+(r.blk||0)*.18;
      s-=(r.yc||0)*.3+(r.rc||0)*1.6+(r.fl||0)*.04;
      s+=(r.tk||0)*.1+(r.drs||0)*.08-Math.max(0,(r.dr||0)-(r.drs||0)-2)*.05;
      var pa=(r.sp||0)+(r.lp||0),pc=(r.sps||0)+(r.lps||0);if(pa>=20){var acc=pc/pa;if(acc<.68)s-=.25;else if(acc>.88)s+=.15;}
      if(line==='G'){s+=(r.sv||0)*.28-conc*.45+(conc===0?.6:0);}
      else if(line==='D'){s+=conc===0?.5:-conc*.25;}
      else if(line==='A'&&!(r.g)&&!(r.as))s-=.25;
      s+=(r.so||0)*.25+(won?.25:-.1)+(gf-conc)*.08;
      if(i>=0&&fit(p,slot)<.85)s-=.35;
      s+=((hashStr(id+res.score.join())%100)/100-.5)*.6;
      if(pm<25)s=6+(s-6)*.5;
      out[id]=Math.round(clamp(s,3,10)*10)/10;
    });
  });
  return out;
}

// 蒙特卡洛：媒体预测用
function forecast(codeA,luA,codeB,luB,rules,n){
  var w=[0,0,0],sc={},gA=0,gB=0;
  for(var k=0;k<n;k++){
    var r=simulate({codeA:codeA,luA:luA,codeB:codeB,luB:luB,rules:rules,seed:9001+k*7919,fast:true});
    var s=r.score;gA+=s[0];gB+=s[1];
    if(r.et&&s[0]===s[1])w[2]++;else if(s[0]>s[1])w[0]++;else w[1]++;
    var key=Math.min(s[0],4)+'-'+Math.min(s[1],4);sc[key]=(sc[key]||0)+1;
  }
  var best=Object.keys(sc).sort(function(a,b){return sc[b]-sc[a];})[0];
  return {winA:w[0]/n,winB:w[1]/n,pens:w[2]/n,avgA:gA/n,avgB:gB/n,likely:best.split('-').map(Number)};
}
