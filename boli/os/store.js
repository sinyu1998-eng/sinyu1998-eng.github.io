/* 柏丽家居 · 客户经营系统 共享数据层
   所有页面通过 localStorage 打通：预约→线索→需求→方案→跟进→成交，单一客户ID贯穿。
   仅为浏览器本地演示数据，不含任何真实客户信息；正式商用由云帆接门店/CRM/ERP。 */
(function(){
  "use strict";
  var KEY='boli_os_v1';
  var STAGES=['新线索','已预约','需求已采集','已接待','方案已交付','跟进中','已成交','已流失'];
  var SRC=['官网预约','门店自然到店','设计师转介绍','老客转介绍','异业推荐','线上留资'];

  var SEED={
    v:1, updated:'2026-12-03',
    customers:[
      {id:'BL-2041',name:'王女士',phone:'138****6621',city:'杭州',district:'西湖区',source:'设计师转介绍',stage:'方案已交付',budget:'80万',intent:'高',owner:'顾问·林',created:'11-18',updated:'12-02',
        house:'260㎡ 大平层 / 四房 / 毛坯',family:'夫妻二人，孩子外地，父母偶尔来',scene:'每天做饭、中式为主偶尔烘焙、常待客、需要独处放空角',style:'现代轻奢偏轻法式、浅色系、无拉手',surveyDone:true,visitDone:true,planDone:true,
        tags:['门墙柜一体化','中西厨','岛台','衣帽间'],next:'12-06 带户型图复访，确认电器型号与交付节点',risk:'',
        followups:[{d:'11-22',t:'首次到店',note:'讲了生活场景与可变形餐桌，客户认可「讲生活不讲参数」',by:'顾问·林'},{d:'11-28',t:'方案沟通',note:'80万预算，关注甲醛检测报告与德国原产证明',by:'设计·周'},{d:'12-02',t:'交付方案',note:'交付一页方案+需求记录表，客户要求补厨房电器清单',by:'顾问·林'}]},
      {id:'BL-2052',name:'陈先生',phone:'139****3088',city:'杭州',district:'滨江区',source:'官网预约',stage:'需求已采集',budget:'45万',intent:'中高',owner:'顾问·苏',created:'11-26',updated:'12-01',
        house:'180㎡ 平层 / 三房 / 精装修改造',family:'三口之家，一个上小学的孩子',scene:'周末做饭多、需要孩子作业区、收纳诉求强',style:'意式极简、深灰+木纹',surveyDone:true,visitDone:false,planDone:false,
        tags:['玄关柜','衣帽间','厨房改造'],next:'12-05 邀约到店，带户型图做实时方案',risk:'',
        followups:[{d:'11-26',t:'官网预约',note:'线上提交预约，选择周末到店',by:'系统'},{d:'12-01',t:'需求采集',note:'线上完成大家居需求调研表 34 项中的 26 项',by:'系统'}]},
      {id:'BL-2063',name:'李女士',phone:'137****9142',city:'杭州',district:'拱墅区',source:'老客转介绍',stage:'已接待',budget:'120万',intent:'高',owner:'顾问·林',created:'11-20',updated:'11-30',
        house:'380㎡ 别墅 / 五房 / 毛坯',family:'三代同堂，与长辈同住，有住家保姆',scene:'中西厨分开、长辈房无障碍、需要茶室与佛龛位',style:'新中式、深色木作',surveyDone:true,visitDone:true,planDone:false,
        tags:['别墅全屋','中西厨','适老','茶室'],next:'12-04 出全屋方案初稿，重点长辈房与中西厨动线',risk:'预算高、决策链长，需同时说服长辈与子女',
        followups:[{d:'11-24',t:'需求深访',note:'确认供奉佛像、住家保姆、长辈同住',by:'设计·周'},{d:'11-30',t:'到店接待',note:'实时方案台记录会话，客户关注适老细节',by:'顾问·林'}]},
      {id:'BL-2071',name:'赵先生',phone:'186****5507',city:'杭州',district:'余杭区',source:'线上留资',stage:'跟进中',budget:'30万',intent:'中',owner:'顾问·苏',created:'11-12',updated:'11-29',
        house:'140㎡ 平层 / 三房 / 毛坯',family:'新婚夫妇，暂无孩子',scene:'做饭少、爱咖啡与影音、需要猫爬架位',style:'现代轻奢、浅色',surveyDone:true,visitDone:true,planDone:true,
        tags:['养宠','咖啡机位','影音柜'],next:'12-08 跟进报价，客户在比对另一家',risk:'比价中，7 天未推进，掉单风险',
        followups:[{d:'11-16',t:'首次到店',note:'看了可变形餐桌与岛台',by:'顾问·苏'},{d:'11-22',t:'方案交付',note:'30万方案已发，客户说再比较一下',by:'顾问·苏'},{d:'11-29',t:'电话跟进',note:'未接通，改约周末',by:'顾问·苏'}]},
      {id:'BL-2084',name:'周女士',phone:'135****2270',city:'杭州',district:'上城区',source:'异业推荐',stage:'已预约',budget:'待了解',intent:'待评估',owner:'顾问·林',created:'12-01',updated:'12-01',
        house:'待确认',family:'待确认',scene:'待确认',style:'待确认',surveyDone:false,visitDone:false,planDone:false,
        tags:['精装修改造'],next:'12-06 到店前推送线上需求采集表，减少现场问诊时间',risk:'',
        followups:[{d:'12-01',t:'预约登记',note:'由异业合作方推荐，约 12-06 周末到店',by:'系统'}]},
      {id:'BL-2088',name:'吴先生',phone:'188****7316',city:'杭州',district:'三墩',source:'门店自然到店',stage:'新线索',budget:'待了解',intent:'待评估',owner:'待分配',created:'12-02',updated:'12-02',
        house:'待确认',family:'待确认',scene:'待确认',style:'待确认',surveyDone:false,visitDone:false,planDone:false,
        tags:['自然客流'],next:'24h 内完成首次联系并补建客户档案',risk:'新线索未分配顾问，易漏跟',
        followups:[{d:'12-02',t:'到店登记',note:'红星美凯龙自然客流进店，留了联系方式',by:'门店'}]},
      {id:'BL-2090',name:'郑女士',phone:'133****4488',city:'杭州',district:'西湖区',source:'设计师转介绍',stage:'跟进中',budget:'65万',intent:'高',owner:'顾问·林',created:'11-08',updated:'11-27',
        house:'220㎡ 平层 / 四房 / 毛坯',family:'夫妻+一孩+偶尔老人',scene:'烘焙、聚会、需要酒柜与展示柜',style:'法式、浅色、灯带',surveyDone:true,visitDone:true,planDone:true,
        tags:['门墙柜','酒柜','聚会'],next:'12-05 复访确认门板色与拉手，推进签约',risk:'',
        followups:[{d:'11-14',t:'到店接待',note:'关注玻璃酒柜与灯带',by:'顾问·林'},{d:'11-21',t:'方案交付',note:'65万方案，客户基本认可',by:'设计·周'},{d:'11-27',t:'跟进',note:'约复访看样板',by:'顾问·林'}]},
      {id:'BL-2095',name:'孙先生',phone:'159****8830',city:'杭州',district:'滨江区',source:'官网预约',stage:'已成交',budget:'95万',intent:'高',owner:'顾问·苏',created:'10-09',updated:'11-25',
        house:'300㎡ 大平层 / 四房 / 毛坯',family:'三代，二孩',scene:'中西厨、大量收纳、儿童房成长性',style:'现代轻奢',surveyDone:true,visitDone:true,planDone:true,
        tags:['已签约','门墙柜一体化','中西厨'],next:'进入供货安装 3–4 月排期，纳入交付确定性监测',risk:'',
        followups:[{d:'10-16',t:'到店',note:'',by:'顾问·苏'},{d:'10-30',t:'方案定稿',note:'',by:'设计·周'},{d:'11-25',t:'签约',note:'95万全屋定制签约',by:'顾问·苏'}]}
    ],
    bookings:[
      {id:'BK-3112',name:'周女士',phone:'135****2270',date:'12-06',slot:'周末 14:00',store:'杭州三墩展厅（红星美凯龙）',need:'精装修改造，先看厨房与衣帽间',created:'12-01',status:'待到店'},
      {id:'BK-3115',name:'陈先生',phone:'139****3088',date:'12-05',slot:'工作日晚间',store:'杭州三墩展厅（红星美凯龙）',need:'带户型图，想看玄关柜与厨房改造',created:'11-26',status:'已转需求采集'},
      {id:'BK-3120',name:'何女士',phone:'130****2211',date:'12-07',slot:'周末 10:30',store:'杭州三墩展厅（红星美凯龙）',need:'新房整装，先了解门墙柜一体化',created:'12-02',status:'待到店'}
    ],
    surveys:[
      {id:'SV-1180',cid:'BL-2052',name:'陈先生',done:26,total:34,date:'12-01'},
      {id:'SV-1172',cid:'BL-2041',name:'王女士',done:34,total:34,date:'11-20'},
      {id:'SV-1168',cid:'BL-2063',name:'李女士',done:31,total:34,date:'11-24'},
      {id:'SV-1160',cid:'BL-2071',name:'赵先生',done:28,total:34,date:'11-15'}
    ]
  };

  function load(){
    try{var raw=localStorage.getItem(KEY);if(raw){var o=JSON.parse(raw);if(o&&o.customers)return o;}}catch(e){}
    return JSON.parse(JSON.stringify(SEED));
  }
  function save(db){db.updated='2026-12-03';try{localStorage.setItem(KEY,JSON.stringify(db));}catch(e){}return db;}
  function reset(){try{localStorage.removeItem(KEY);}catch(e){}return load();}
  function addBooking(b){
    var db=load();
    b.id='BK-'+(3200+db.bookings.length);b.created='12-03';b.status='待到店';
    db.bookings.unshift(b);
    // 同步生成/并入客户线索
    var exist=db.customers.filter(function(c){return c.name===b.name&&c.phone===b.phone;})[0];
    if(!exist){
      db.customers.unshift({id:'BL-'+(2100+db.customers.length),name:b.name,phone:b.phone,city:'杭州',district:'待确认',source:'官网预约',stage:'已预约',budget:'待了解',intent:'待评估',owner:'待分配',created:'12-03',updated:'12-03',
        house:'待确认',family:'待确认',scene:'待确认',style:'待确认',surveyDone:false,visitDone:false,planDone:false,
        tags:['新预约'],next:'到店前推送线上需求采集表；24h 内确认到店时间',risk:'',
        followups:[{d:'12-03',t:'官网预约',note:b.need,by:'系统'}]});
    }
    return save(db);
  }
  function addSurvey(sv){
    var db=load();sv.id='SV-'+(1200+db.surveys.length);sv.date='12-03';db.surveys.unshift(sv);
    var c=db.customers.filter(function(x){return x.id===sv.cid;})[0];
    if(c){c.surveyDone=true;if(c.stage==='已预约'||c.stage==='新线索')c.stage='需求已采集';c.updated='12-03';c.next='邀约到店，接待时直接调用已采集需求生成方案';}
    return save(db);
  }
  function setStage(id,stage){
    var db=load();var c=db.customers.filter(function(x){return x.id===id;})[0];
    if(c){c.stage=stage;c.updated='12-03';}return save(db);
  }
  function addFollow(id,item){
    var db=load();var c=db.customers.filter(function(x){return x.id===id;})[0];
    if(c){c.followups=c.followups||[];c.followups.unshift(item);c.stage='跟进中';c.updated='12-03';c.next=item.next||c.next;}
    return save(db);
  }
  function markPlan(id){
    var db=load();var c=db.customers.filter(function(x){return x.id===id;})[0];
    if(c){c.planDone=true;c.visitDone=true;if(c.stage==='需求已采集'||c.stage==='已接待'||c.stage==='已预约')c.stage='方案已交付';c.updated='12-03';}
    return save(db);
  }
  function stats(){
    var db=load(),c=db.customers;
    var cnt=function(s){return c.filter(function(x){return x.stage===s;}).length;};
    return {
      total:c.length,
      newLead:cnt('新线索')+cnt('已预约'),
      surveyed:cnt('需求已采集')+cnt('已接待'),
      planned:cnt('方案已交付')+cnt('跟进中'),
      won:cnt('已成交'),
      risk:c.filter(function(x){return x.risk;}).length,
      bookings:db.bookings.length,
      surveys:db.surveys.length
    };
  }
  window.OS={KEY:KEY,STAGES:STAGES,SRC:SRC,load:load,save:save,reset:reset,addBooking:addBooking,addSurvey:addSurvey,setStage:setStage,addFollow:addFollow,markPlan:markPlan,stats:stats,
    SURVEY_TOTAL:34};
})();
