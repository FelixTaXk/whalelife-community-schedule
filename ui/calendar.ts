/*! 日程 plugin · 日程表页面（周切换、当日时间轴、完成/跳过/增删改）。 */

import { BASE_CSS, escapeHtml } from './theme.ts';

export type CalendarData = { today: string; version: string; weekStart?: number };

export function calendarPage(data: CalendarData): string {
  const startDay = data.weekStart && data.weekStart >= 1 && data.weekStart <= 7 ? data.weekStart : 1;
  const initialWeek = weekStartOf(data.today, startDay);
  return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>日程</title><style>${BASE_CSS}
.tabs{display:flex;gap:8px;overflow-x:auto;padding-bottom:4px}
.tab{flex:1 0 88px;border:1px solid var(--line);border-radius:10px;background:var(--paper);padding:8px 6px;text-align:center;cursor:pointer;line-height:1.3}
.tab b{display:block;font-size:13px}
.tab span{font-size:11px;color:var(--muted)}
.tab.active{border-color:var(--accent);background:var(--accent-soft)}
.tab .dot{display:inline-block;width:6px;height:6px;border-radius:50%;background:var(--accent);margin-top:2px;visibility:hidden}
.tab.has .dot{visibility:visible}
.tab.today b:after{content:' · 今天';font-size:10px;color:var(--accent)}
.timeline{list-style:none;margin:12px 0 0;padding:0}
.item{display:flex;gap:12px;padding:10px 6px;border-bottom:1px solid var(--line);align-items:flex-start}
.item:last-child{border-bottom:0}
.time{flex:0 0 84px;font-size:13px;color:var(--muted);font-variant-numeric:tabular-nums;line-height:1.45}
.bar{flex:0 0 4px;align-self:stretch;border-radius:3px;min-height:34px}
.body{flex:1;min-width:0;display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center}
.body b{font-size:15px;font-weight:600}
.body .meta{font-size:12px;color:var(--muted)}
.ops{display:flex;gap:6px;flex-wrap:wrap;margin-left:auto}
.item.current{background:var(--accent-soft);border-radius:8px}
.item.isdone b{color:var(--muted);text-decoration:line-through}
.item.isskipped b{color:var(--muted);text-decoration:line-through dotted}
.nowbar{font-size:13px;color:var(--accent);background:var(--accent-soft);border-radius:8px;padding:8px 12px;margin:12px 0 0}
.wxbar{display:flex;gap:10px;align-items:center;flex-wrap:wrap;font-size:13px;background:var(--soft);border:1px solid var(--line);border-radius:8px;padding:8px 12px;margin:10px 0 0}
.wxbar .wxicon{font-size:18px;line-height:1}
.wxbar b{font-weight:600}
.wxbar .tip{color:var(--warn);font-size:12px}
.wxnote{font-size:12px;color:var(--warn);background:rgba(162,106,31,.08);border-radius:8px;padding:6px 12px;margin:8px 0 0}
.hourly{display:flex;gap:3px;overflow-x:auto;margin-top:8px;padding-bottom:2px}
.hourly div{flex:0 0 34px;text-align:center;font-size:10px;color:var(--muted);border-radius:6px;background:var(--soft);padding:3px 0}
.hourly div.wet{background:rgba(91,139,184,.18);color:#3d6b96}
.hourly em{display:block;font-style:normal;font-size:12px;color:var(--text)}
.tab .wx{display:block;font-size:13px;line-height:1.2;margin-top:2px}
.editor{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:8px;width:100%}
.editor input{width:auto;flex:1 1 120px}
.adday{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:16px;padding-top:16px;border-top:1px dashed var(--line)}
.adday input{width:auto;flex:1 1 110px}
.empty{padding:26px 4px;color:var(--muted);font-size:14px}
.review{margin-top:14px}
.rvhead{display:flex;justify-content:space-between;align-items:baseline;gap:10px;flex-wrap:wrap}
.rvhead h2{margin:0}
.rvhead span{font-size:12px;color:var(--muted)}
.stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-top:10px}
.stat{background:var(--soft);border:1px solid var(--line);border-radius:8px;padding:8px 10px}
.stat b{display:block;font-size:20px;line-height:1.2;font-variant-numeric:tabular-nums}
.stat span{font-size:11px;color:var(--muted)}
.rvbars{display:flex;gap:6px;align-items:flex-end;margin-top:12px;height:70px}
.rvbar{flex:1;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:4px;height:100%}
.rvbar .fill{width:100%;max-width:26px;background:var(--accent-soft);border-radius:4px 4px 0 0;min-height:2px;position:relative}
.rvbar .fill i{position:absolute;left:0;bottom:0;width:100%;background:var(--accent);border-radius:4px 4px 0 0;display:block}
.rvbar small{font-size:10px;color:var(--muted)}
.rvbar em{font-size:10px;color:var(--muted);font-style:normal}
.rvcols{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:12px}
.rvcol{border:1px solid var(--line);border-radius:8px;padding:8px 10px;font-size:12px}
.rvcol b{display:block;font-size:12px;color:var(--muted);font-weight:600;margin-bottom:4px}
.rvcol p{margin:2px 0}
.exbar{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:10px;padding-top:10px;border-top:1px dashed var(--line)}
.exbar span{font-size:12px;color:var(--muted)}
.todohead{display:flex;justify-content:space-between;align-items:baseline;gap:10px;flex-wrap:wrap}
.todohead h2{margin:0}
.todohead span{font-size:12px;color:var(--muted)}
.todolist{list-style:none;margin:10px 0 0;padding:0}
.todolist li{display:flex;gap:8px;align-items:center;padding:7px 0;border-bottom:1px solid var(--line);font-size:13px}
.todolist li:last-child{border-bottom:0}
.todolist li b{font-weight:600}
.todolist li .grow{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.todolist li .must{color:var(--warn);font-size:11px;border:1px solid var(--line);border-radius:6px;padding:1px 6px}
.todolist li.done b{color:var(--muted);text-decoration:line-through}
.todoadd{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:10px;padding-top:10px;border-top:1px dashed var(--line)}
.todoadd input{width:auto;flex:1 1 120px}
.todoadd .small{flex:0 0 88px}
.itin{margin-top:10px;border:1px solid var(--line);border-radius:10px;padding:10px 12px;background:var(--soft);font-size:13px}
.itin h3{margin:0 0 6px;font-size:14px}
.itin p{margin:4px 0;line-height:1.5}
.itin ul{margin:4px 0 0;padding-left:18px}
.itin li{margin:2px 0}
.itin .budget{color:var(--accent)}
.itin .backup{color:var(--warn)}
.diary{margin-top:12px;border:1px solid var(--line);border-radius:12px;padding:12px 14px;background:linear-gradient(180deg,rgba(255,255,255,.5),var(--soft))}
.diary + .diary{margin-top:10px}
.diaryhead{display:flex;justify-content:space-between;align-items:baseline;gap:10px;flex-wrap:wrap}
.diaryhead h3{margin:0;font-size:16px}
.diaryhead span{font-size:12px;color:var(--muted)}
.diary p{white-space:pre-wrap;line-height:1.75;margin:8px 0 0;font-size:14px}
.diary .meta{font-size:12px;color:var(--muted);margin-top:6px}
.diary .draftnote{font-size:12px;color:#8a5a3b;background:rgba(255,208,158,.35);border-radius:8px;padding:6px 9px;margin-top:8px}
.diary .ops{display:flex;gap:6px;margin-top:8px}
.diaryempty{color:var(--muted);font-size:13px;padding:6px 0}
.diaryedit{display:flex;flex-direction:column;gap:8px;margin-top:8px}
.diaryedit textarea{min-height:120px;width:100%}
.diaryedit .row{margin:0}
.diaryedit input{max-width:80px}
@media(max-width:560px){.stats{grid-template-columns:repeat(2,minmax(0,1fr))}.rvcols{grid-template-columns:1fr}}
</style></head><body><main>
<header>
  <div><h1>日程</h1><p class="sub" id="sub">v${escapeHtml(data.version)} · 按作息自动排</p></div>
  <div class="row" style="margin:0">
    <button type="button" id="prev">← 上一周</button>
    <button type="button" id="home">回到今天</button>
    <button type="button" id="next">下一周 →</button>
    <button type="button" class="primary" id="regen">重排这天</button>
  </div>
</header>
<div id="banner"></div>
<div class="tabs" id="tabs"></div>
<section class="card review" id="review"></section>
<section class="card" id="todos"></section>
<section class="card" id="day"></section></main>
<script>
var API='/plugins/schedule/';
var state={today:${JSON.stringify(data.today)},weekStart:${JSON.stringify(initialWeek)},regionWeek:${JSON.stringify(startDay)},selected:${JSON.stringify(data.today)},plans:{},exceptions:{},review:null,todos:[],journals:[],editing:null,diaryEditing:null,config:null,status:null,weather:null,busy:false};
var COLORS={routine:'#8fa5a3',meal:'#d78b4a',commute:'#5b8bb8',work:'#17906f',study:'#2f8f8f',exercise:'#c25b5b',free:'#7a6fbf',chore:'#9a7d55',rest:'#6f8f9a',social:'#b0709a',fixed:'#b39431',travel:'#c07a3e',sleep:'#3f4f55',todo:'#a8682a',surf:'#8b5fbf'};
var KIND={routine:'日常',meal:'用餐',commute:'路上',work:'正事',study:'学习',exercise:'运动',free:'自由',chore:'家务',rest:'休息',social:'社交',fixed:'固定',travel:'旅行',sleep:'睡觉',todo:'待办',surf:'冲浪'};
var WEEK=['一','二','三','四','五','六','日'];
function esc(v){return String(v==null?'':v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function pad(n){return String(n).padStart(2,'0')}
function addDays(key,n){var p=key.split('-').map(Number);var d=new Date(p[0],p[1]-1,p[2]+n);return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())}
function weekStartOf(key,startDay){var p=key.split('-').map(Number);var d=new Date(p[0],p[1]-1,p[2]);var w=d.getDay()||7;var s=((Number(startDay||1)-1+7)%7)+1;return addDays(key,-((w-s+7)%7))}
function toMin(v){var p=String(v).split(':');return Number(p[0])*60+Number(p[1])}
function weekdayOf(key){var p=key.split('-').map(Number);var d=new Date(p[0],p[1]-1,p[2]);return d.getDay()||7}
function dayTitle(key){var p=key.split('-').map(Number);return (p[1])+'月'+p[2]+'日 周'+WEEK[weekdayOf(key)-1]}
async function post(path,body){
  var res=await fetch(API+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
  var data=await res.json().catch(function(){return {}});
  if(!res.ok)throw new Error(data.error||('HTTP '+res.status));
  return data;
}
async function load(){
  if(state.busy)return;state.busy=true;
  try{
    var r=await post('data',{from:state.weekStart,days:7});
    state.plans={};r.plans.forEach(function(entry){if(entry.plan)state.plans[entry.date]=entry.plan});
    state.exceptions={};(r.exceptions||[]).forEach(function(ex){state.exceptions[ex.date]=ex});
    state.todos=r.todos||[];
    state.journals=r.journals||[];
    state.config=r.config;state.status=r.status;state.today=r.today||state.today;state.weather=r.weather||null;
    try{state.review=await post('review',{date:state.selected})}catch(e){state.review=null}
    render();
  }catch(e){document.getElementById('banner').innerHTML='<div class="alert bad">读取失败：'+esc(e.message)+'</div>'}
  finally{state.busy=false}
}
function render(){
  document.getElementById('sub').textContent='v'+${JSON.stringify(data.version)}+' · '+dayTitle(state.today)+' · 按作息自动排';
  renderBanner();renderTabs();renderReview();renderTodos();renderDay();
}
function hours(minutes){return (Math.round(minutes/6)/10).toFixed(1)}
function delta(v,unit){var n=Number(v)||0;return (n>0?'+':'')+n+(unit||'')}
function renderReview(){
  var el=document.getElementById('review'),rv=state.review;
  if(!rv||!rv.current){el.innerHTML='';return}
  var c=rv.current,p=rv.previous;
  var head='<div class="rvhead"><h2>周复盘</h2><span>'+esc(c.label)+'</span></div>';
  if(!c.daysWithPlan){
    el.innerHTML=head+'<div class="empty">这周还没有落盘的日程，先让插件跑几天再来复盘。</div>';return;
  }
  var cmp=p.total?('比上周 '+delta(rv.rateDelta,'%')+' · 多完成 '+delta(rv.doneDelta,' 项')):'上周没有记录，从这周开始攒趋势';
  var html=head+'<div class="stats">'
    +'<div class="stat"><b>'+c.rate+'%</b><span>完成率 · '+cmp+'</span></div>'
    +'<div class="stat"><b>'+c.done+'/'+c.total+'</b><span>完成 / 计划项</span></div>'
    +'<div class="stat"><b>'+hours(c.doneMinutes)+'h</b><span>完成时长 · 计划 '+hours(c.plannedMinutes)+'h</span></div>'
    +'<div class="stat"><b>'+c.exceptionDays+'</b><span>异常日 · 已处理 '+c.handledRate+'%</span></div>'
    +'</div>';
  var max=1;c.rows.forEach(function(row){if(row.total>max)max=row.total});
  var bars=c.rows.map(function(row){
    var h=row.total?Math.max(6,Math.round(row.total/max*52)):2;
    return '<div class="rvbar"><em>'+row.done+'/'+row.total+'</em><div class="fill" style="height:'+h+'px"><i style="height:'+row.rate+'%"></i></div><small>'+row.weekday+'</small></div>';
  }).join('');
  var skip=c.skippedTop.length?c.skippedTop.map(function(entry){return '<p>'+esc(entry.title)+' × '+entry.count+'</p>'}).join(''):'<p class="muted">没有跳过记录</p>';
  var sleep=c.sleepAverage?('<p>平均入睡 '+c.sleepAverage+'</p><p class="muted">最早 '+c.sleepEarliest+' · 最晚 '+c.sleepLatest+'</p>'):'<p class="muted">没有睡眠记录</p>';
  var out='<p>旅行 '+c.travelDays+' 天 · 运动 '+c.exerciseDone+'/'+c.exercisePlanned+' 次</p>';
  html+='<div class="rvbars">'+bars+'</div>'
    +'<div class="rvcols"><div class="rvcol"><b>最常跳过</b>'+skip+'</div>'
    +'<div class="rvcol"><b>睡眠趋势</b>'+sleep+'</div>'
    +'<div class="rvcol"><b>旅行与运动</b>'+out+'</div></div>';
  el.innerHTML=html;
}
function renderTodos(){
  var el=document.getElementById('todos'),list=state.todos||[];
  var open=list.filter(function(t){return t.status!=='done'}),pool=open.filter(function(t){return t.status==='pool'});
  var rows=list.slice(0,12).map(function(t){
    var label=t.status==='done'?'已完成':(t.status==='scheduled'?('已排 '+(t.scheduledDate||'').slice(5)):'池中');
    var ops=t.status==='done'
      ? '<button type="button" class="small" data-todo="unschedule" data-id="'+esc(t.id)+'">恢复</button>'
      : (t.status==='scheduled'
        ? '<button type="button" class="small" data-todo="unschedule" data-id="'+esc(t.id)+'">放回池</button>'
        : '<button type="button" class="small" data-todo="schedule" data-id="'+esc(t.id)+'">排到这天</button>');
    return '<li class="'+(t.status==='done'?'done':'')+'"><b class="grow">'+esc(t.title)+'</b>'
      +(t.priority==='must'?'<span class="must">必须</span>':'')
      +'<span class="meta">'+t.minutes+' 分钟 · '+label+'</span>'+ops
      +'<button type="button" class="small" data-todo="remove" data-id="'+esc(t.id)+'">删</button></li>';
  }).join('');
  el.innerHTML='<div class="todohead"><h2>待办池</h2><span>池中 '+pool.length+' 条 · 未完成 '+open.length+' 条 · 生成日程时会先填今天的空档（普通待办最多 2 条，「必须」优先）</span></div>'
    +(rows?'<ul class="todolist">'+rows+'</ul>':'<div class="empty">还没有待办。加一条，今天的空档就会自动排进去。</div>')
    +'<div class="todoadd"><input id="todoTitle" placeholder="要做什么，例如：整理报销单"><input id="todoMinutes" class="small" type="number" min="10" max="480" value="30"><select id="todoPriority"><option value="normal">普通</option><option value="must">今天必须做</option></select><button type="button" id="todoAdd">加进池子</button></div>';
  document.getElementById('todoAdd').onclick=async function(){
    var title=document.getElementById('todoTitle').value.trim();
    if(!title){alert('先写个标题');return}
    await todoPost('add',{title:title,minutes:Number(document.getElementById('todoMinutes').value),priority:document.getElementById('todoPriority').value});
  };
  [].forEach.call(el.querySelectorAll('[data-todo]'),function(btn){
    btn.onclick=function(){
      var action=btn.getAttribute('data-todo'),id=btn.getAttribute('data-id');
      if(action==='remove'&&!confirm('删掉这条待办？'))return;
      if(action==='schedule')todoPost('schedule',{id:id,date:state.selected});
      else todoPost(action,{id:id});
    };
  });
}
async function todoPost(action,body){
  try{
    var r=await post('todos',Object.assign({action:action},body));
    state.todos=r.todos||state.todos;
    if(r.plan)state.plans[r.plan.date]=r.plan;
    renderTodos();renderDay();
  }catch(e){alert('没成功：'+e.message)}
}
function renderBanner(){
  var html='';
  if(state.config&&!state.config.enabled)html+='<div class="alert">自动生成已关闭：只能手动点「重排这天」或「生成这天」。</div>';
  if(state.config&&state.config.aiEnabled&&!state.config.aiModel)html+='<div class="alert">AI 润色开着但没选模型，目前只会用规则骨架。</div>';
  if(state.config&&state.config.journalEnabled&&!state.config.journalPersonaName)html+='<div class="alert">人格日记开着，但还没确定写日记的人格：到设置里选一个，或只保留一个角色。</div>';
  if(state.config&&state.config.journalEnabled&&state.config.journalPersonaName&&!state.config.journalModel)html+='<div class="alert">人格日记开着，但没找到可用模型：到设置里给日记选一个模型。</div>';
  if(state.status&&state.status.lastError)html+='<div class="alert bad">上次生成出错：'+esc(state.status.lastError)+'</div>';
  document.getElementById('banner').innerHTML=html;
}
function wxDay(key){
  if(!state.weather||!state.weather.days)return null;
  for(var i=0;i<state.weather.days.length;i++)if(state.weather.days[i].date===key)return state.weather.days[i];
  return null;
}
function weatherBar(key,plan){
  var wd=wxDay(key)||(plan&&plan.weather&&plan.weather.date===key?plan.weather:null);
  var html='';
  if(wd){
    html+='<div class="wxbar"><span class="wxicon">'+esc(wd.icon)+'</span><b>'+esc(wd.text)+' '+wd.min+'° / '+wd.max+'°</b>';
    if(key===state.today&&state.weather&&state.weather.now)html+='<span class="muted">现在 '+state.weather.now.temperature+'°</span>';
    if(wd.precipitationProbability>0)html+='<span class="muted">降水 '+wd.precipitationProbability+'%</span>';
    if(wd.tip)html+='<span class="tip">'+esc(wd.tip)+'</span>';
    html+='</div>';
  }
  if(plan&&plan.hourly&&plan.hourly.length){
    html+='<div class="hourly">'+plan.hourly.filter(function(h){return h.hour>=6&&h.hour<=23}).map(function(h){
      var wet=h.precipitationProbability>=30;
      return '<div'+(wet?' class="wet"':'')+' title="降水 '+h.precipitationProbability+'% · '+esc(h.text)+'"><em>'+h.temperature+'°</em>'+pad(h.hour)+':00<br>'+(wet?h.precipitationProbability+'%':'')+'</div>';
    }).join('')+'</div>';
  }
  return html;
}
function renderTabs(){
  var tabs=[],i,key;
  for(i=0;i<7;i++){
    key=addDays(state.weekStart,i);
    var has=state.plans[key]?' has':'';
    var active=key===state.selected?' active':'';
    var today=key===state.today?' today':'';
    var wd=wxDay(key);
    tabs.push('<div class="tab'+has+active+today+'" data-date="'+key+'"><b>周'+WEEK[weekdayOf(key)-1]+'</b><span>'+dayTitle(key).replace(' 周'+WEEK[weekdayOf(key)-1],'')+'</span>'+(wd?'<span class="wx">'+esc(wd.icon)+'</span>':'<span class="wx"> </span>')+'<span class="dot"></span></div>');
  }
  var el=document.getElementById('tabs');el.innerHTML=tabs.join('');
  [].forEach.call(el.querySelectorAll('.tab'),function(tab){tab.onclick=function(){state.selected=tab.getAttribute('data-date');state.editing=null;state.diaryEditing=null;renderTabs();renderDay()}});
}
function nowLine(plan){
  if(!plan||plan.date!==state.today)return '';
  var d=new Date(),m=d.getHours()*60+d.getMinutes(),cur=null,next=null;
  plan.items.forEach(function(item){
    var s=toMin(item.start),e=toMin(item.end);
    if(s<=m&&m<e&&!cur)cur=item;
    if(s>m&&!next)next=item;
  });
  if(cur)return '现在 '+pad(d.getHours())+':'+pad(d.getMinutes())+' · 正在进行「'+cur.title+'」，还剩 '+(toMin(cur.end)-m)+' 分钟';
  if(next)return '现在 '+pad(d.getHours())+':'+pad(d.getMinutes())+' · 空着，下一项 '+next.start+'「'+next.title+'」';
  return '现在 '+pad(d.getHours())+':'+pad(d.getMinutes())+' · 今天的安排都结束了';
}
function exLabel(kind){return {sick:'生病',leave:'请假',overtime:'加班',half:'休息半天',rest:'休息'}[kind]||kind}
function itineraryBlock(plan){
  var t=plan.travel;if(!t||!t.itinerary)return '';
  var it=t.itinerary;
  return '<div class="itin"><h3>旅行行程单 · '+esc(t.destination)+' 第 '+(t.dayIndex+1)+'/'+t.days+' 天</h3>'
    +'<p>🚆 '+esc(it.transport)+'</p>'
    +'<p>🛏 '+esc(it.lodging)+'</p>'
    +'<p class="budget">💰 '+esc(it.budget)+'</p>'
    +'<p>🧳 行前清单</p><ul>'+it.checklist.map(function(item){return '<li>'+esc(item)+'</li>'}).join('')+'</ul>'
    +'<p class="backup">☔ '+esc(it.backup)+'</p></div>';
}
function exBar(key,exception){
  var html='<div class="exbar"><span>异常日模式</span>';
  if(exception)html+='<span class="pill warn">'+esc(exLabel(exception.kind))+'</span><span>'+esc(exception.note||'')+'</span><button type="button" class="small" data-act="exClear">取消异常日</button>';
  else ['sick','leave','overtime','half','rest'].forEach(function(kind){html+='<button type="button" class="small" data-act="exception" data-kind="'+kind+'">'+exLabel(kind)+'</button>'});
  return html+'</div>';
}
function diaryEntries(key){
  return (state.journals||[]).filter(function(entry){return entry.date===key});
}
function diaryEditor(entry){
  return '<div class="diaryedit">'
    +'<input id="dTitle" maxlength="30" value="'+esc(entry.title)+'" placeholder="标题">'
    +'<input id="dMood" maxlength="12" value="'+esc(entry.mood||'')+'" placeholder="心情，可空">'
    +'<input id="dTags" maxlength="80" value="'+esc((entry.tags||[]).join('、'))+'" placeholder="标签，用、分开，可空">'
    +'<textarea id="dBody" maxlength="1200" placeholder="写点什么">'+esc(entry.body)+'</textarea>'
    +'<div class="row"><button type="button" class="small primary" data-diary="save" data-persona="'+esc(entry.personaId)+'">保存</button><button type="button" class="small" data-diary="cancel">取消</button></div></div>';
}
function diaryBlock(key){
  var entries=diaryEntries(key);
  var editable=key<=state.today;
  var drafts=entries.filter(function(entry){return entry.draft}).length;
  var head='<div class="diaryhead"><h3>人格日记</h3><span>'+(entries.length?entries.length+' 篇'+(drafts?' · '+drafts+' 篇草稿未确认':'')+' · 只有写它的人格能读':'还没有')+'</span></div>';
  if(!entries.length){
    return '<section class="diary">'+head+'<div class="diaryempty">'+(editable?'这天还没有日记。让当前人格根据当天日程、天气和穿搭写一篇。':'未来日期不能写日记。')+'</div>'
      +(editable?'<div class="ops"><button type="button" class="small primary" data-diary="generate">让当前人格写一篇</button></div>':'')+'</section>';
  }
  var cards=entries.map(function(entry){
    var editing=state.diaryEditing&&state.diaryEditing.date===key&&state.diaryEditing.personaId===entry.personaId;
    var meta=[entry.personaName,entry.styleName,entry.mood?('心情 '+entry.mood):'',(entry.tags||[]).length?('#'+entry.tags.join(' #')):''].filter(Boolean).join(' · ');
    var ops='';
    if(!editing)ops='<div class="ops">'+(entry.draft?'<button type="button" class="small primary" data-diary="confirm" data-persona="'+esc(entry.personaId)+'">确认这篇</button>':'')
      +'<button type="button" class="small" data-diary="generate" data-persona="'+esc(entry.personaId)+'">重写</button>'
      +'<button type="button" class="small" data-diary="edit" data-persona="'+esc(entry.personaId)+'">编辑</button>'
      +'<button type="button" class="small" data-diary="delete" data-persona="'+esc(entry.personaId)+'">删除</button></div>';
    return '<div class="diary"><div class="diaryhead"><h3>'+esc(entry.title)+(entry.draft?' <span class="pill warn">草稿</span>':'')+'</h3><span>'+esc(meta)+'</span></div>'
      +(entry.draft?'<div class="draftnote">还没确认：草稿不进人格的上下文，也不能被 schedule_diary 读到，确认后才算正式日记。</div>':'')
      +(editing?diaryEditor(entry):'<p>'+esc(entry.body)+'</p>')+ops+'</div>';
  }).join('');
  return '<section class="diary">'+head+cards+'</section>';
}
function renderDay(){
  var el=document.getElementById('day'),key=state.selected,plan=state.plans[key],exception=state.exceptions[key];
  if(!plan){
    el.innerHTML='<h2>'+esc(dayTitle(key))+(exception?'<span class="pill warn">异常日 · '+esc(exLabel(exception.kind))+'</span>':'')+'</h2>'+weatherBar(key)+'<div class="empty">这天还没有日程。</div>'+diaryBlock(key)+exBar(key,exception)+'<div class="row"><button type="button" data-act="generate">按作息生成这天</button></div>';
    bindDay();return;
  }
  var srcLabel=plan.source==='ai'?'模型润色':(plan.source==='manual'?'手动':'自动');
  var head='<h2>'+esc(dayTitle(key))+' <span class="pill">'+esc(plan.tone)+'</span><span class="pill">'+srcLabel+'</span>'+(plan.edited?'<span class="pill warn">改过</span>':'')+(plan.date===state.today?'<span class="pill good">今天</span>':'')+(exception?'<span class="pill warn">异常日 · '+esc(exLabel(exception.kind))+'</span>':'')+'</h2>';
  if(plan.holiday)head+='<div class="row" style="margin:-6px 0 0"><span class="pill good">'+esc(plan.holiday.name)+' · 第 '+(plan.holiday.dayIndex+1)+'/'+plan.holiday.days+' 天</span>'+(plan.travel?'<span class="pill">旅行 · '+esc(plan.travel.destination)+'</span>':'')+'</div>';
  else if(plan.workday)head+='<div class="row" style="margin:-6px 0 0"><span class="pill warn">'+esc(plan.workday)+'</span></div>';
  else if(plan.travel)head+='<div class="row" style="margin:-6px 0 0"><span class="pill">周末短途 · '+esc(plan.travel.destination)+'</span></div>';
  if(plan.note)head+='<p class="muted" style="margin:-6px 0 0">'+esc(plan.note)+'</p>';
  if(exception)head+='<p class="muted" style="margin:-6px 0 0">异常日：'+esc(exception.note||exLabel(exception.kind))+'。恢复常规排程点下面的「取消异常日」。</p>';
  else if(plan.exception)head+='<p class="muted" style="margin:-6px 0 0">异常日：'+esc(plan.exception.note)+'。</p>';
  head+=weatherBar(key,plan);
  head+=itineraryBlock(plan);
  if(plan.weatherAdjusted&&plan.weatherAdjusted.length)head+='<div class="wxnote">按天气调整：'+esc(plan.weatherAdjusted.join('；'))+'</div>';
  var now=nowLine(plan);
  if(now)head+='<div class="nowbar">'+esc(now)+'</div>';
  if(plan.aiError)head+='<div class="alert">模型润色没成功，用的是自动骨架：'+esc(plan.aiError)+'</div>';
  var list=plan.items.map(function(item){
    var m=nowMin();
    var current=plan.date===state.today&&toMin(item.start)<=m&&m<toMin(item.end);
    var editing=state.editing===item.id;
    var meta=[item.start+'-'+item.end,KIND[item.kind]||item.kind,item.place||'',item.status==='done'?'已完成':(item.status==='skipped'?'跳过':'')].filter(Boolean).join(' · ');
    var ops='';
    if(!editing){
      if(item.status==='done')ops+='<button type="button" class="small" data-act="status" data-id="'+item.id+'" data-status="pending">撤销</button>';
      else if(item.status==='skipped')ops+='<button type="button" class="small" data-act="status" data-id="'+item.id+'" data-status="pending">恢复</button>';
      else ops+='<button type="button" class="small" data-act="status" data-id="'+item.id+'" data-status="done">完成</button><button type="button" class="small" data-act="status" data-id="'+item.id+'" data-status="skipped">跳过</button><button type="button" class="small" data-act="snooze" data-id="'+item.id+'">稍后</button>';
      ops+='<button type="button" class="small" data-act="edit" data-id="'+item.id+'">改</button><button type="button" class="small" data-act="remove" data-id="'+item.id+'">删除</button>';
    }
    var editor='';
    if(editing){
      editor='<div class="editor"><input type="time" id="eStart" value="'+esc(item.start)+'"><input type="time" id="eEnd" value="'+esc(item.end)+'">'
        +'<input type="text" id="eTitle" maxlength="24" value="'+esc(item.title)+'"><input type="text" id="eNote" maxlength="60" placeholder="备注" value="'+esc(item.note||'')+'">'
        +'<button type="button" class="small primary" data-act="saveEdit" data-id="'+item.id+'">保存</button><button type="button" class="small" data-act="cancelEdit">取消</button></div>';
    }
    var cls='item'+(current?' current':'')+(item.status==='done'?' isdone':'')+(item.status==='skipped'?' isskipped':'');
    return '<li class="'+cls+'"><span class="time">'+item.start+'<br>'+item.end+'</span>'
      +'<span class="bar" style="background:'+(COLORS[item.kind]||'#8fa5a3')+'"></span>'
      +'<div class="body"><b>'+esc(item.title)+'</b><span class="meta">'+esc(meta)+'</span>'+(item.note?'<span class="meta">'+esc(item.note)+'</span>':'')
      +(ops?'<span class="ops">'+ops+'</span>':'')+editor+'</div></li>';
  }).join('');
  el.innerHTML=head+'<ul class="timeline">'+list+'</ul>'+diaryBlock(key)+exBar(key,exception)
    +'<div class="adday"><input type="time" id="fStart" value="09:00"><input type="time" id="fEnd" value="10:00">'
    +'<input type="text" id="fTitle" maxlength="24" placeholder="加一件事，例如 取快递">'
    +'<button type="button" class="primary" data-act="add">加上</button></div>';
  bindDay();
}
function nowMin(){var d=new Date();return d.getHours()*60+d.getMinutes()}
function bindDay(){
  var el=document.getElementById('day');
  [].forEach.call(el.querySelectorAll('[data-act]'),function(button){
    button.onclick=function(){act(button.getAttribute('data-act'),button.getAttribute('data-id'),button.getAttribute('data-status'),button.getAttribute('data-kind'))};
  });
  [].forEach.call(el.querySelectorAll('[data-diary]'),function(button){
    button.onclick=function(){diaryAct(button.getAttribute('data-diary'),button.getAttribute('data-persona'))};
  });
}
async function diaryAct(action,personaId){
  var key=state.selected;
  try{
    if(action==='generate'){
      var entries=diaryEntries(key);
      var existing=personaId?entries.filter(function(entry){return entry.personaId===personaId})[0]:entries[0];
      if(existing&&!confirm('重写 '+existing.personaName+' 的这篇日记？原文会被覆盖。'))return;
      await post('journal',{action:'generate',date:key,force:!!existing,personaId:personaId||undefined});
      await load();
    }else if(action==='confirm'){
      await post('journal',{action:'confirm',date:key,personaId:personaId||undefined});
      await load();
    }else if(action==='edit'){
      state.diaryEditing={date:key,personaId:personaId};
      renderDay();
    }else if(action==='cancel'){
      state.diaryEditing=null;renderDay();
    }else if(action==='save'){
      var tags=document.getElementById('dTags').value.split(/[、,，]/).map(function(tag){return tag.trim()}).filter(Boolean);
      await post('journal',{action:'edit',date:key,personaId:personaId,title:document.getElementById('dTitle').value,
        mood:document.getElementById('dMood').value,tags:tags,body:document.getElementById('dBody').value});
      state.diaryEditing=null;await load();
    }else if(action==='delete'){
      if(!confirm('删掉这篇日记？'))return;
      await post('journal',{action:'delete',date:key,personaId:personaId});
      await load();
    }
  }catch(error){alert('日记操作失败：'+error.message)}
}
async function act(name,id,status,kind){
  var key=state.selected;
  try{
    if(name==='generate'){
      await post('generate',{date:key,force:false});
    }else if(name==='status'){
      await post('item',{date:key,action:'status',id:id,status:status});
    }else if(name==='snooze'){
      var r=await post('reminder/snooze',{date:key,id:id});
      var due=new Date(r.dueAt),hh=pad(due.getHours())+':'+pad(due.getMinutes());
      alert('已安排 '+hh+' 再提醒一次。完成后会自动取消。');
    }else if(name==='edit'){
      state.editing=id;renderDay();return;
    }else if(name==='cancelEdit'){
      state.editing=null;renderDay();return;
    }else if(name==='saveEdit'){
      var start=document.getElementById('eStart').value,end=document.getElementById('eEnd').value;
      var title=document.getElementById('eTitle').value,note=document.getElementById('eNote').value;
      await post('item',{date:key,action:'update',id:id,start:start,end:end,title:title,note:note});
      state.editing=null;
    }else if(name==='remove'){
      if(!confirm('删掉这一项？'))return;
      await post('item',{date:key,action:'remove',id:id});
    }else if(name==='add'){
      var s=document.getElementById('fStart').value,e=document.getElementById('fEnd').value,t=document.getElementById('fTitle').value;
      if(!t.trim()){alert('先写一下要加什么');return}
      await post('item',{date:key,action:'add',start:s,end:e,title:t});
    }else if(name==='exception'){
      var plan=state.plans[key];
      if(plan&&plan.edited&&!confirm('这天有手动改过的地方，设为异常日会重排覆盖。继续？'))return;
      if(!confirm('把这天设为「'+exLabel(kind)+'」并重排？长期作息不会改。'))return;
      await post('exception',{date:key,action:'set',kind:kind});
    }else if(name==='exClear'){
      if(!confirm('取消异常日，恢复常规排程？'))return;
      await post('exception',{date:key,action:'clear'});
    }
    await load();
  }catch(error){alert(error.message)}
}
document.getElementById('prev').onclick=function(){state.weekStart=addDays(state.weekStart,-7);state.selected=addDays(state.selected,-7);state.editing=null;state.diaryEditing=null;load()};
document.getElementById('next').onclick=function(){state.weekStart=addDays(state.weekStart,7);state.selected=addDays(state.selected,7);state.editing=null;state.diaryEditing=null;load()};
document.getElementById('home').onclick=function(){state.weekStart=weekStartOf(state.today,state.regionWeek);state.selected=state.today;state.editing=null;state.diaryEditing=null;load()};
document.getElementById('regen').onclick=async function(){
  var plan=state.plans[state.selected];
  var warn=plan&&plan.edited?'这天有手动改过的地方，重排会覆盖。继续？':'按当前作息重排这天？';
  if(!confirm(warn))return;
  try{await post('generate',{date:state.selected,force:true});await load()}catch(error){alert(error.message)}
};
load();
</script></body></html>`;
}

function weekStartOf(key: string, startDay = 1): string {
  const [y, m, d] = key.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  const weekday = date.getDay() || 7;
  const start = ((startDay - 1) % 7 + 7) % 7 + 1;
  const offset = (weekday - start + 7) % 7;
  date.setDate(date.getDate() - offset);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}
