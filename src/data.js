// ===== 数据：1990年意大利世界杯四强 =====
// 大名单、号码与位置依据当届官方22人名单；赛程、球场、裁判、真实比分已查证。
// 球员属性为本游戏根据当届表现与声誉估算的游戏数值，非官方数据。
var ATTRS = ['def','pos','ctl','drb','sht','sp','lp','spd','sta','men','fk','ck','pk','str'];
var STR_OFF = {CB:6,FB:-2,DM:3,CM:-4,AM:-12,WM:-14,ST:0};
var BASE_ATTRS = 10; // 前10项由位置模板生成；fk 定位球、ck 角球、pk 点球 由基础属性折算，专家单独覆盖
var ROLE_TPL = {
  CB:[8,7,-8,-14,-22,-4,0,-4,2,4],
  FB:[3,1,-4,-4,-15,0,1,5,6,0],
  DM:[4,5,-2,-8,-12,3,2,-6,6,4],
  CM:[-6,1,3,0,-4,5,4,-3,4,2],
  AM:[-18,0,6,5,1,5,2,0,-2,2],
  WM:[-14,-2,4,6,-2,1,3,7,2,0],
  ST:[-25,4,1,0,8,-4,-10,3,-1,3]
};
var ROLE_FAMILY = {CB:'CB',LB:'FB',RB:'FB',LWB:'FB',RWB:'FB',DM:'DM',CM:'CM',AM:'AM',LM:'WM',RM:'WM',LW:'WM',RW:'WM',ST:'ST'};

// 号码, 中文名, 英文全名, 位置(首位为主位置), 综合, 属性覆盖/标签
// 标签：air=头球强 ps=扑点（门将）；定位球 fk / 角球 ck / 点球 pk 为数值属性
var SQUADS = {
FRG:[
 [1,'伊尔格纳','Bodo Illgner','GK',84,''],
 [2,'罗伊特','Stefan Reuter','RB/RWB/RM',79,''],
 [3,'布雷默','Andreas Brehme','LB/LWB/LM',87,'lp90 sht83 sp84 men89 fk89 ck88 pk91 str78'],
 [4,'科勒','Jürgen Kohler','CB',86,'def92 spd84 men88 str88'],
 [5,'奥根塔勒','Klaus Augenthaler','CB',83,'pos91 lp84 men89 str82'],
 [6,'布赫瓦尔德','Guido Buchwald','CB/DM',84,'sta91 def89 str88'],
 [7,'利特巴尔斯基','Pierre Littbarski','RW/AM/RM',83,'drb89 ctl88 ck82 str58'],
 [8,'赫斯勒','Thomas Häßler','CM/AM/RM',84,'sp87 drb86 sta88 fk88 ck87 pk78 str56'],
 [9,'沃勒尔','Rudi Völler','ST',85,'pos89 air str84'],
 [10,'马特乌斯','Lothar Matthäus','CM/DM/AM',92,'def82 pos88 ctl88 drb87 sht91 sp89 lp88 spd84 sta94 men95 fk86 ck81 pk90 str86'],
 [11,'米尔','Frank Mill','ST',76,''],
 [12,'奥曼','Raimond Aumann','GK',78,''],
 [13,'里德勒','Karl-Heinz Riedle','ST',80,'air str82'],
 [14,'贝特霍尔德','Thomas Berthold','RB/RWB/CB',82,''],
 [15,'拜因','Uwe Bein','AM/CM',80,'sp86'],
 [16,'施泰纳','Paul Steiner','CB',74,''],
 [17,'穆勒','Andreas Möller','AM/CM',79,'spd85'],
 [18,'克林斯曼','Jürgen Klinsmann','ST',87,'spd89 sta89 men88 air str84'],
 [19,'普夫吕格勒','Hans Pflügler','LB/LWB',76,''],
 [20,'托恩','Olaf Thon','CM/AM/DM',80,''],
 [21,'赫尔曼','Günter Hermann','CM/DM',74,''],
 [22,'科普克','Andreas Köpke','GK',80,'']
],
ARG:[
 [1,'蓬皮多','Nery Pumpido','GK',80,''],
 [2,'巴蒂斯塔','Sergio Batista','DM/CM',79,'str80'],
 [3,'巴尔博','Abel Balbo','ST',78,''],
 [4,'巴苏亚尔多','José Basualdo','CM/DM/RM',76,''],
 [5,'包萨','Edgardo Bauza','CB',74,'air'],
 [6,'卡尔德隆','Gabriel Calderón','ST/RW',77,''],
 [7,'布鲁查加','Jorge Burruchaga','AM/CM/RM',83,'sp86 ck80'],
 [8,'卡尼吉亚','Claudio Caniggia','ST/RW/LW',85,'spd96 drb89 men84 str66'],
 [9,'德佐蒂','Gustavo Dezotti','ST',75,'str82'],
 [10,'马拉多纳','Diego Maradona','AM/ST/CM',94,'def48 pos90 ctl98 drb98 sht89 sp92 lp90 spd82 sta80 men96 fk92 ck88 pk86 str80|Diego Armando Maradona'],
 [11,'法布里','Néstor Fabbri','CB/RB',73,''],
 [12,'戈伊科切亚','Sergio Goycochea','GK',81,'ps'],
 [13,'洛伦佐','Néstor Lorenzo','CB',75,''],
 [14,'朱斯蒂','Ricardo Giusti','RB/RWB/DM',77,'sta88'],
 [15,'蒙松','Pedro Monzón','CB',75,'str84'],
 [16,'奥拉蒂科切亚','Julio Olarticoechea','LB/LWB/LM',79,''],
 [17,'森西尼','Roberto Sensini','LB/LWB/CB',79,''],
 [18,'塞里苏埃拉','José Serrizuela','CB',76,'str82'],
 [19,'鲁杰里','Oscar Ruggeri','CB',85,'def90 men89 air str90'],
 [20,'西蒙','Juan Simón','CB',78,'str84'],
 [21,'特罗利奥','Pedro Troglio','CM/RM/AM',77,''],
 [22,'坎切拉里奇','Fabián Cancelarich','GK',70,'']
],
ITA:[
 [1,'曾加','Walter Zenga','GK',88,''],
 [2,'巴雷西','Franco Baresi','CB',92,'def93 pos97 lp85 men94 str76'],
 [3,'贝尔戈米','Giuseppe Bergomi','RB/CB',85,'men89 str82'],
 [4,'德阿戈斯蒂尼','Luigi De Agostini','LB/LWB/LM',79,''],
 [5,'费拉拉','Ciro Ferrara','CB/RB',81,''],
 [6,'费里','Riccardo Ferri','CB',83,'str84'],
 [7,'马尔蒂尼','Paolo Maldini','LB/CB/LWB',88,'spd87 def90'],
 [8,'维尔霍沃德','Pietro Vierchowod','CB',85,'spd89 def90 str88'],
 [9,'安切洛蒂','Carlo Ancelotti','CM/DM',80,'sp85'],
 [10,'贝尔蒂','Nicola Berti','CM/AM',81,'sta89'],
 [11,'德纳波利','Fernando De Napoli','DM/CM',81,'sta88 str80'],
 [12,'塔科尼','Stefano Tacconi','GK',82,''],
 [13,'贾尼尼','Giuseppe Giannini','AM/CM',84,'sp88 fk86 ck85 pk80 str60'],
 [14,'马罗基','Giancarlo Marocchi','CM',76,''],
 [15,'巴乔','Roberto Baggio','AM/ST/RW',89,'def60 ctl96 drb95 sht89 sp93 lp92 sta82 men98 fk94 ck93 pk95 str65'],
 [16,'卡尔内瓦莱','Andrea Carnevale','ST',77,''],
 [17,'多纳多尼','Roberto Donadoni','RM/RW/CM',85,'drb88 str64'],
 [18,'曼奇尼','Roberto Mancini','ST/AM',81,''],
 [19,'斯基拉奇','Salvatore Schillaci','ST',85,'sht89 pos89 men87 pk82 str74'],
 [20,'塞雷纳','Aldo Serena','ST',77,'air str86'],
 [21,'维亚利','Gianluca Vialli','ST',83,'str88'],
 [22,'帕柳卡','Gianluca Pagliuca','GK',80,'']
],
ENG:[
 [1,'希尔顿','Peter Shilton','GK',84,''],
 [2,'史蒂文斯','Gary Stevens','RB',76,''],
 [3,'皮尔斯','Stuart Pearce','LB/LWB',83,'sht78 men88 fk85 ck78 pk80 str86'],
 [4,'韦布','Neil Webb','CM',77,''],
 [5,'沃克','Des Walker','CB',85,'spd91 str80'],
 [6,'布彻','Terry Butcher','CB',82,'men90 air str90'],
 [7,'罗布森','Bryan Robson','CM/DM',82,'men91 str85'],
 [8,'沃德尔','Chris Waddle','RW/LW/RM',84,'drb88 ck80 str70'],
 [9,'比尔兹利','Peter Beardsley','ST/AM',83,'ctl87 str62'],
 [10,'莱因克尔','Gary Lineker','ST',88,'sht91 pos94 men89 pk89 str70'],
 [11,'巴恩斯','John Barnes','LW/LM',84,'drb88 spd87 str74'],
 [12,'帕克','Paul Parker','RB/CB/RWB',79,''],
 [13,'伍兹','Chris Woods','GK',79,''],
 [14,'赖特','Mark Wright','CB',81,'air str86'],
 [15,'多里戈','Tony Dorigo','LB',75,''],
 [16,'麦克马洪','Steve McMahon','DM/CM',77,'str84'],
 [17,'普拉特','David Platt','CM/AM',81,'sta89'],
 [18,'霍奇','Steve Hodge','CM/LM',75,''],
 [19,'加斯科因','Paul Gascoigne','CM/AM',87,'drb89 ctl90 sp87 men80 fk84 ck84 pk77 str82'],
 [20,'史蒂文','Trevor Steven','RM/CM',78,''],
 [21,'布尔','Steve Bull','ST',76,'air str88'],
 [22,'西曼','David Seaman','GK',81,'']
]};

var TEAMS = {
 FRG:{zh:'西德',en:'West Germany',coach:{zh:'弗朗茨·贝肯鲍尔',en:'Franz Beckenbauer'},col:'#f4f1ea',trim:'#111111',shorts:'#151515',alt:'#2f7d4a',altTrim:'#ffffff',altShorts:'#f4f1ea',flag:['#111','#d00','#fc0'],flagDir:'h',
  ai:{f:'352',t:'wing',alt:'short'},expect:0.75,media:'FRG',
  blurb:{zh:'夺冠热门。三中卫加双边翼卫，马特乌斯统领中场。',en:'Favourites. A back three, flying wing-backs and Matthäus running the midfield.'}},
 ARG:{zh:'阿根廷',en:'Argentina',coach:{zh:'卡洛斯·比拉尔多',en:'Carlos Bilardo'},col:'#8cc4ea',trim:'#ffffff',shorts:'#151515',alt:'#1d2a5a',altTrim:'#ffffff',altShorts:'#1d2a5a',flag:['#75aadb','#fff','#75aadb'],flagDir:'h',
  ai:{f:'352',t:'counter',alt:'long'},expect:0.6,media:'ARG',
  blurb:{zh:'卫冕冠军，跌跌撞撞闯进四强。马拉多纳带伤作战，卡尼吉亚是反击利器。',en:'Holders who stumbled through. Maradona plays hurt; Caniggia is the counter-attack weapon.'}},
 ITA:{zh:'意大利',en:'Italy',coach:{zh:'阿泽利奥·维奇尼',en:'Azeglio Vicini'},col:'#2457b3',trim:'#ffffff',shorts:'#f4f1ea',alt:'#f4f1ea',altTrim:'#2457b3',altShorts:'#2457b3',flag:['#009246','#fff','#ce2b37'],flagDir:'v',
  ai:{f:'442',t:'short',alt:'counter'},expect:0.75,media:'ITA',
  blurb:{zh:'东道主，五场一球未失。巴雷西坐镇后防，斯基拉奇状态火热。',en:'Hosts, five games without conceding. Baresi marshals the back; Schillaci is on fire.'}},
 ENG:{zh:'英格兰',en:'England',coach:{zh:'博比·罗布森',en:'Bobby Robson'},col:'#f4f1ea',trim:'#1d2a5a',shorts:'#1d2a5a',alt:'#c8102e',altTrim:'#ffffff',altShorts:'#f4f1ea',flag:['#fff','#ce1124','#fff'],flagDir:'cross',
  ai:{f:'532',t:'long',alt:'wing'},expect:0.5,media:'ENG',
  blurb:{zh:'1966年后首进四强。加斯科因灵气四溢，莱因克尔门前嗅觉一流。',en:'First semi-final since 1966. Gascoigne’s flair and Lineker’s instinct in the box.'}}
};

var MEDIA = {
 FRG:{zh:'《球场纪事报》',en:'Die Spielfeld-Chronik',style:'data'},
 ARG:{zh:'《看台呐喊报》',en:'El Grito de la Tribuna',style:'fervor'},
 ITA:{zh:'《体育鼓声报》',en:'Il Tamburo Sportivo',style:'passion'},
 ENG:{zh:'《狮吼日报》',en:'The Daily Roar',style:'tabloid'},
 INT:{zh:'《环球足球通讯》',en:'Global Football Wire',style:'neutral'}
};

var VENUES = {
 NAP:{zh:'那不勒斯 · 圣保罗球场',en:'Stadio San Paolo, Naples'},
 TUR:{zh:'都灵 · 阿尔卑斯球场',en:'Stadio delle Alpi, Turin'},
 ROM:{zh:'罗马 · 奥林匹克球场',en:'Stadio Olimpico, Rome'}
};

var EDITION_1990 = {
 year:1990, host:{zh:'意大利',en:'Italy'},
 rules:{subs:2, goldenGoal:false, backpass:false},
 semis:[
  {id:'SF1',a:'ITA',b:'ARG',date:'1990-07-03',dow:{zh:'星期二',en:'Tuesday'},ko:'20:00',venue:'NAP',
   ref:{zh:'米歇尔·沃特罗（法国）',en:'Michel Vautrot (France)'},
   real:{score:[1,1],aet:true,pens:[3,4],winner:'ARG',
     goals:{zh:'斯基拉奇 17′；卡尼吉亚 67′',en:'Schillaci 17′; Caniggia 67′'},
     note:{zh:'加时后1比1，阿根廷点球4比3淘汰东道主。戈伊科切亚扑出多纳多尼和塞雷纳的点球。',en:'1–1 after extra time; Argentina beat the hosts 4–3 on penalties, Goycochea saving from Donadoni and Serena.'}}},
  {id:'SF2',a:'FRG',b:'ENG',date:'1990-07-04',dow:{zh:'星期三',en:'Wednesday'},ko:'20:00',venue:'TUR',
   ref:{zh:'何塞·罗伯托·赖特（巴西）',en:'José Roberto Wright (Brazil)'},
   real:{score:[1,1],aet:true,pens:[4,3],winner:'FRG',
     goals:{zh:'布雷默 60′；莱因克尔 80′',en:'Brehme 60′; Lineker 80′'},
     note:{zh:'加时后1比1，西德点球4比3胜出。皮尔斯和沃德尔罚失；加斯科因吃到黄牌，即使晋级也无缘决赛。',en:'1–1 after extra time; West Germany won 4–3 on penalties as Pearce and Waddle missed. Gascoigne’s booking would have ruled him out of the final.'}}}
 ],
 final:{id:'F',date:'1990-07-08',dow:{zh:'星期日',en:'Sunday'},ko:'20:00',venue:'ROM',
   ref:{zh:'埃德加多·科德萨尔（墨西哥）',en:'Edgardo Codesal (Mexico)'},
   real:{a:'FRG',b:'ARG',score:[1,0],aet:false,pens:null,winner:'FRG',
     goals:{zh:'布雷默 85′（点球）',en:'Brehme 85′ (pen.)'},
     note:{zh:'西德1比0击败阿根廷，第三次捧杯。阿根廷两人被罚下。',en:'West Germany beat Argentina 1–0 for a third title; Argentina had two men sent off.'}}}
};

// ---- 生成球员 ----
function hashStr(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
function buildSquad(code){
  return SQUADS[code].map(function(r){
    var spec=r[5].split('|'),ov=spec[0].trim(),legal=spec[1]||null;
    var roles=r[3].split('/');
    var p={id:code+'-'+r[0],team:code,no:r[0],zh:r[1],en:r[2],legal:legal,roles:roles,ovr:r[4],tags:[],a:{}};
    if(roles[0]==='GK'){p.gk=r[4];}
    else{
      var tpl=ROLE_TPL[ROLE_FAMILY[roles[0]]],h=hashStr(r[2]);
      ATTRS.slice(0,BASE_ATTRS).forEach(function(k,i){var j=((h>>(i*3))&7)-3;p.a[k]=Math.max(25,Math.min(98,r[4]+tpl[i]+j));});
    }
    ov.split(/\s+/).forEach(function(tok){
      if(!tok)return;var m=tok.match(/^([a-z]+)(\d+)$/);
      if(m&&ATTRS.indexOf(m[1])>=0)p.a[m[1]]=+m[2];else p.tags.push(tok);
    });
    if(!p.gk){var a=p.a,h2=hashStr(r[2]+'sp'),jj=function(n){return((h2>>(n*3))&7)-3;},cl=function(v){return Math.max(25,Math.min(98,Math.round(v)));};
      if(!/fk\d/.test(ov))a.fk=cl(a.sht*.45+a.lp*.35+a.ctl*.2-12+jj(0));
      if(!/ck\d/.test(ov))a.ck=cl(a.lp*.6+a.sp*.2+a.ctl*.2-12+jj(1));
      if(!/pk\d/.test(ov))a.pk=cl(a.sht*.55+a.men*.45-6+jj(2));
      if(!/str\d/.test(ov))a.str=cl(r[4]+STR_OFF[ROLE_FAMILY[roles[0]]]-4+jj(3));}
    return p;
  });
}
