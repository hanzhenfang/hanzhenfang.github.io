'use strict';
const github='https://github.com/hanzhenfang', org='https://github.com/just-do-apps';
const releases={todo:org+'/Just-Todo-Releases',shot:org+'/Just-Shot-Releases',mark:org+'/Just-Mark-Releases'};
const apps={
 todo:{name:'Just Todo',desc:tr('One shortcut to jot it down.','一键唤出，记下眼前这件事。'),shortcut:'⌃ ⌥ T',info:tr('Press ⌃⌥T to add a task. Drag the list to the top or right edge to keep today’s tasks in sight.','按快捷键呼出悬浮清单，写完就回到原来的窗口。把面板拖到屏幕顶部或右侧，随时看一眼今天的待办。'),action:tr('Add','记下'),tags:[tr('Subtasks','子任务'),tr('Edge docking','贴边收起'),tr('Reminders','到期提醒')]},
 shot:{name:'Just Shot',desc:tr('Screenshots and recordings.','截图标注，录制操作。'),shortcut:'⌃⌥S / ⌃⌥R',info:tr('Press ⌃⌥S to capture and mark up a screenshot. Press ⌃⌥R to record an area, then preview and share it as a GIF or MP4.','按 ⌃⌥S 截图，框选后可以标注、贴图或拼图。按 ⌃⌥R 录制一段操作，循环预览后导出 GIF 或 MP4。'),action:tr('Select','框选'),tags:[tr('GIF & MP4','GIF 与 MP4'),tr('Scrolling capture','滚动长截图'),tr('Pin','贴图'),tr('Combine','拼图')]},
 mark:{name:'Just Mark',desc:tr('Annotate as you present.','开会时，边讲边标注。'),shortcut:'⌃⌥D',info:tr('Try S to frame the spike or D to highlight 372 ms. Switch to Audience to preview your annotations.','按 S 框出尖峰，按 D 划亮 372 ms。切换到「参会者」，预览演示画面。'),action:tr('Draw','圈画'),tags:[tr('Live drawing','实时标注'),tr('Highlighter','荧光笔'),tr('Presentation window','演示窗口')]}
};
const icons={
 git:'<path fill="currentColor" stroke="none" d="M12 .7A11.5 11.5 0 0 0 8.36 23.1c.57.1.78-.25.78-.56v-2.15c-3.2.7-3.87-1.36-3.87-1.36-.52-1.34-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.47.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.5 3.16-1.18 3.16-1.18.64 1.58.24 2.76.12 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.4-5.26 5.69.42.36.78 1.06.78 2.14v3.15c0 .31.21.67.79.56A11.5 11.5 0 0 0 12 .7Z"/>',
 coffee:'<path d="M3 9h14v5a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6zm14 1h2a3 3 0 0 1 0 6h-2M6 3l1 3m4-3 1 3"/>',
 arrow:'<path d="M5 19 19 5M6 5h13v13"/>',right:'<path d="M3 12h17M13 5l7 7-7 7"/>',left:'<path d="M21 12H4M11 5l-7 7 7 7"/>',
 down:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>', close:'<path d="M6 6l12 12M6 18 18 6"/>',
 plus:'<path d="M5 12h14M12 5v14"/>',check:'<path d="m5 12 4 4L19 6"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1 -1M18 6l1 -1"/>',
 moon:'<path d="M20 15a9 9 0 0 1-11 -11 9 9 0 1 0 11 11Z"/>',pin:'<path d="M8 3h8v3l-1 1v5l4 4H5l4-4V7L8 6ZM12 16v6"/>',
 xhair:'<path d="M2 12h5m10 0h5M12 2v5m0 10v5"/><circle cx="12" cy="12" r="7"/>',
 heart:'<path d="M12 21 4 13A5.6 5.6 0 0 1 12 5 5.6 5.6 0 0 1 20 13Z"/>',
 full:'<path d="M3 10V4h6m6 0h6v6M3 14v6h6m6 0h6v-6"/>',
 wifi:'<path d="M2 8q10-9 20 0M5 12q7-6 14 0m-11 4q4-4 8 0m-4 4h.01"/>'
};
function ic(n,size=18){return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[n]+'</svg>'}
const external=' target="_blank" rel="noopener noreferrer"';
function link(href,txt,cls=''){return '<a class="'+cls+'" href="'+href+'"'+external+'>'+txt+'</a>'}
const profileLinks=link('https://apisix.apache.org/','Apache APISIX')+tr(' and ',' 和 ')+link('https://docs.api7.ai/ai-gateway','AISIX');
const handle=link(github,ic('git')+' @hanzhenfang '+ic('arrow',14),'handle');
function coffee(cls='',label=tr('Buy me a coffee','请我喝咖啡')){return '<button class="coffeeBtn '+cls+'" data-coffee>'+ic('coffee',19)+label+'</button>'}
function iconSrc(file){
 return document.querySelector('img[data-icon="'+file+'"]')?.src||'assets/'+file;
}
function appIcon(id){return '<img class="appicon" src="'+iconSrc(id+'.webp')+'" alt="">'}
function installerName(id){return apps[id].name.replace(' ','')+'.dmg'}
function download(id,txt=tr('Download DMG','下载 DMG')){return '<a class="download" href="'+releases[id]+'/releases/latest/download/'+installerName(id)+'" aria-label="'+tr('Download '+apps[id].name+' for Mac','下载 '+apps[id].name+' 的 Mac 安装包')+'">'+ic('down')+txt+'</a>'}
const signed=tr('macOS 14+ · Apple silicon and Intel Macs','macOS 14+ · Apple 芯片和 Intel Mac');
function installNote(id){
 return tr(
  `Apple hasn’t notarized this download. If macOS blocks ${apps[id].name} on first launch, verify the source and file. In System Settings → Privacy & Security, find ${apps[id].name}, click Open Anyway, then Open.`,
  `当前安装包未经 Apple 公证，首次打开可能被系统拦截。确认来源可信且应用未被篡改后，前往「系统设置」→「隐私与安全性」，找到 ${apps[id].name}，点「仍要打开」，再点「打开」。`
 )
}
function demoTodo(){
 return `<div class="tododemo"><header>${tr('Today','今天')} <small aria-live="polite"></small></header><div class="tasks"></div><form><button title="${tr('Add task','添加待办')}" aria-label="${tr('Add task','添加待办')}">${ic('plus',17)}</button><input maxlength="46" aria-label="${tr('New task','新增一条待办')}" placeholder="${tr('Add a task…','添加一件事…')}" required></form></div>`
}
function demoShot(){
 return `<div class="shotdemo"><div class="landscape"><div class="selection" tabindex="0" role="group" aria-label="${tr('Drag or use the arrow keys to move the selection','拖动或按方向键移动选区')}"><i></i><i></i><i></i><i></i><span></span></div></div><div class="shottools"><span>${tr('Drag to select','拖动选区')}</span><button class="annotate" aria-label="${tr('Circle a detail','圈注')}" aria-pressed="false" title="${tr('Circle a detail','圈注')}"><i></i></button><button class="pin" aria-pressed="false">${ic('pin',15)}<b>${tr('Pin','贴图')}</b></button></div></div>`
}
function demo(id){
 return {todo:demoTodo,shot:demoShot,mark:demoMark}[id]();
}
function demoMark(){
 return `<div class="markdemo">
  <div class="markHead">
   <strong>${tr('Latency','请求耗时')}</strong>
   <div role="group" aria-label="${tr('Preview as','预览视角')}">
    <button data-view="local" aria-pressed="true">${tr('Presenter','讲解者')}</button>
    <button data-view="shared" aria-pressed="false">${tr('Audience','参会者')}</button>
   </div>
  </div>
  <div class="markChart"><svg class="markPaper" viewBox="0 0 340 132" tabindex="0" role="group" aria-label="${tr('A pencil, S rectangle, F spotlight, T text, D highlighter. Enter marks the peak.','A 铅笔，S 矩形，F 聚光，T 文字，D 荧光笔。回车框出峰值。')}">
   <path stroke="#e8ecf5" d="M16 33H324 M16 62H324 M16 91H324"/>
   <path fill="#e1edff" d="M16 96L32 80 46 84 57 77 73 89 92 79 105 85 120 70 134 77 149 65 173 81 191 70 203 71 215 54 223 27 231 63 244 77 259 83 274 74 298 89 312 77 324 81V102H16Z"/>
   <path fill="none" stroke="#2868ee" stroke-width="2.4" stroke-linejoin="round" d="M16 96L32 80 46 84 57 77 73 89 92 79 105 85 120 70 134 77 149 65 173 81 191 70 203 71 215 54 223 27 231 63 244 77 259 83 274 74 298 89 312 77 324 81"/>
   <circle cx="223" cy="27" r="4" fill="white" stroke="#2868ee" stroke-width="2.5"/>
   <g font-size="10" fill="#8491a8"><text x="16" y="119">10:00</text><text x="155" y="119">10:30</text><text x="297" y="119">11:00</text></g>
   <text x="148" y="32" fill="#213758" font-weight="650" font-size="14">372 ms</text>
   <g class="markLines" stroke="#f33841" stroke-linecap="round" stroke-linejoin="round" stroke-width="3" fill="none"></g>
   <path class="markShade" fill="#08132980" fill-rule="evenodd"/>
  </svg>
  <input class="markDraft" hidden maxlength="16" placeholder="${tr('Enter to share','回车提交')}" aria-label="${tr('Private draft. Enter to share.','私有草稿，回车提交。')}"></div>
  <div class="markActions">
   ${[
    ['pen','A',tr('Pencil','铅笔'),'M3 17L3 21L7 21L21 7L17 3Z M14 6L18 10'],
    ['rect','S',tr('Rectangle','矩形'),'M3 5H21V19H3Z'],
    ['spot','F',tr('Spotlight','聚光'),'M4 12A8 8 0 1 1 20 12A8 8 0 1 1 4 12M12 2V6M12 18V22M2 12H6M18 12H22'],
    ['text','T',tr('Text','文字'),'M5 8V4H19V8M12 4V20M9 20H15'],
    ['highlighter','D',tr('Highlighter · press again to resize','荧光笔 · 再按调宽度'),'M6 13L16 3L21 8L11 18ZM8 15L4 19H9L11 17M3 22H20'],
    ['undo','Z',tr('Undo','撤销'),'M9 4L3 10L9 16M3 10H15A5 5 0 0 1 15 20H13'],
    ['clear','X',tr('Clear','清屏'),'M3 6H21M9 6V3H15V6M6 6L7 21H17L18 6M10 10V17M14 10V17']
   ].map(([mode,key,title,path])=>`<button data-key="${key}" ${mode==='clear'||mode==='undo'?'data-'+mode:`data-mode="${mode}" aria-pressed="${mode==='pen'}"`} title="${title} (${key})" aria-label="${title} (${key})"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${path}"/></svg><kbd>${key}</kbd></button>`).join('')}
   <div class="markWidths" hidden>${[8,16,24,36].map(n=>`<button aria-pressed="${n===16}" data-width="${n}">${n}</button>`).join('')}</div>
  </div>
  <div class="markShared" hidden>${tr('Presentation preview · No drafts or controls','演示预览 · 不显示草稿和工具栏')}</div>
 </div>`;
}
function initMark(el){
 el.dataset.init='1';
 const paper=el.querySelector('.markPaper'), lines=el.querySelector('.markLines');
 const shade=el.querySelector('.markShade'), controls=el.querySelector('.markActions');
 const draft=el.querySelector('.markDraft'), widths=el.querySelector('.markWidths');
 let drawing=null, mode='pen', width=16, radius=44, center=[223,27], start;
 const history=[],redo=[];
 function save(){
  history.push([...lines.children]);
  if(history.length>60)history.shift();
  redo.length=0;
 }
 function restore(from,to){
  if(!from.length)return;
  to.push([...lines.children]);
  lines.replaceChildren(...from.pop());
 }
 function shape(tag,attrs){
  const node=document.createElementNS('http://www.w3.org/2000/svg',tag);
  for(const [key,val] of Object.entries(attrs))node.setAttribute(key,val);
  lines.append(node);
  return node;
 }
 function example(){
  shape('path',{d:'M207 12H240V51H207Z'});
 }
 function light(x,y){
  center=[x,y];
  const arc=`a${radius} ${radius} 0 1 0 `;
  shade.setAttribute('d',`M0 0H340V132H0Z M${x-radius} ${y}${arc}${2*radius} 0${arc}${-2*radius} 0Z`);
 }
 function select(tool){
  widths.hidden=!(tool==='highlighter'&&mode===tool&&widths.hidden);
  mode=tool;
  el.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===mode)));
  paper.dataset.mode=mode;
  if(mode==='spot')light(...center);
  else shade.removeAttribute('d');
 }
 function coords(e){
  const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(paper.getScreenCTM().inverse());
  return [Math.round(p.x),Math.round(p.y)];
 }
 function edit(x,y){
  if(draft.hidden){
   draft.style.left=Math.max(1,Math.min(49,x/3.4))+'%';
   draft.style.top=Math.max(0,Math.min(69,(y-12)/1.32))+'%';
  }
  draft.hidden=false;
  draft.focus();
 }
 draft.onblur=()=>draft.hidden=!draft.value.trim();
 draft.onkeydown=e=>{
  e.stopPropagation();
  if(e.isComposing||!['Enter','Escape'].includes(e.key))return;
  e.preventDefault();
  if(e.key==='Enter'&&draft.value.trim()){
   save();
   const x=parseFloat(draft.style.left)*3.4+4,y=parseFloat(draft.style.top)*1.32+18;
   const node=shape('text',{x,y,fill:'#db2033',stroke:'white','stroke-width':3,'paint-order':'stroke','font-size':14,'font-weight':650});
   node.textContent=draft.value.trim();
   if(node.getComputedTextLength()>330-x){
    node.setAttribute('textLength',330-x);
    node.setAttribute('lengthAdjust','spacingAndGlyphs');
   }
   draft.value='';
  }
  paper.focus();
 };
 el.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{
  const shared=b.dataset.view==='shared';
  el.querySelectorAll('[data-view]').forEach(v=>v.setAttribute('aria-pressed',String(v===b)));
  widths.hidden=true;
  controls.hidden=shared;
  draft.hidden=shared||!draft.value.trim();
  el.querySelector('.markShared').hidden=!shared;
  paper.classList.toggle('viewOnly',shared);
  paper.tabIndex=shared?-1:0;
 });
 controls.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>select(b.dataset.mode));
 widths.querySelectorAll('button').forEach(b=>b.onclick=()=>{
  width=Number(b.dataset.width);
  widths.querySelectorAll('button').forEach(v=>v.setAttribute('aria-pressed',String(v===b)));
  widths.hidden=true;
  paper.focus();
 });
 controls.querySelector('[data-clear]').onclick=()=>{
  widths.hidden=true;
  if(lines.childElementCount){save();lines.replaceChildren()}
 };
 controls.querySelector('[data-undo]').onclick=()=>{widths.hidden=true;restore(history,redo)};
 paper.onpointerdown=e=>{
  if(controls.hidden||e.button!==0||!e.isPrimary||!mode)return;
  widths.hidden=true;
  const [x,y]=start=coords(e);
  if(mode==='text'){e.preventDefault();edit(x,y);return}
  paper.focus({preventScroll:true});
  paper.setPointerCapture(e.pointerId);
  if(mode==='spot'){light(x,y);return}
  save();
  drawing=shape('path',{d:`M${x} ${y}l0 .1`,...(mode==='highlighter'?{stroke:'#ffda00','stroke-width':width,opacity:0.47}:{})});
 };
 paper.onpointermove=e=>{
  if(controls.hidden||!e.isPrimary)return;
  const [x,y]=coords(e);
  if(mode==='spot')light(x,y);
  else if(drawing&&paper.hasPointerCapture(e.pointerId)){
   drawing.setAttribute('d',mode==='rect'?`M${start[0]} ${start[1]}H${x}V${y}H${start[0]}Z`:drawing.getAttribute('d')+`L${x} ${y}`);
  }
 };
 paper.onwheel=e=>{
  if(controls.hidden||mode!=='spot'||e.ctrlKey)return;
  e.preventDefault();
  radius=Math.max(15,Math.min(110,radius-Math.sign(e.deltaY)*4));
  light(...center);
 };
 paper.onlostpointercapture=()=>{drawing=null};
 el.onkeydown=e=>{
  if(controls.hidden||e.ctrlKey||e.altKey||e.metaKey||e.repeat)return;
  if(e.key==='Escape'){
   if(!widths.hidden)widths.hidden=true;
   else if(drawing){drawing=null;restore(history,[])}
   else if(mode)select('');
   else return;
   e.stopPropagation();
  }else if(drawing)return;
  else if(e.code==='KeyZ'&&e.shiftKey)restore(redo,history);
  else if(e.target===paper&&e.key==='Enter'){save();example()}
  else{
   const btn=[...controls.querySelectorAll('[data-key]')].find(b=>e.code==='Key'+b.dataset.key);
   if(!btn)return;
   btn.click();
  }
  e.preventDefault();
 };
 save();
 example();
}
function initDemos(root,initialDays){
 root.querySelectorAll('.markdemo:not([data-init])').forEach(initMark);
 root.querySelectorAll('.tododemo:not([data-init])').forEach(el=>{
  el.dataset.init='1';
  const form=el.querySelector('form'),inp=form.querySelector('input');
  let list=el.querySelector('.tasks');
  const update=()=>{el.querySelector('small').textContent=list.querySelectorAll(':checked').length+' / '+list.children.length};
  function add(text,done=false){
   const row=document.createElement('label');
   row.innerHTML='<input type="checkbox"><i>'+ic('check',14)+'</i><span></span>';
   row.querySelector('span').textContent=text;
   row.querySelector('input').checked=done;
   list.append(row);update()
  }
  if(initialDays){
   const tabs=document.createElement('div');
   tabs.className='daySwitch';
   el.querySelector('header').firstChild.replaceWith(tabs);
   const lists=[list,list.cloneNode(false)];
   form.before(lists[1]);
   const choose=day=>{
    list=lists[day];
    lists.forEach((items,i)=>{
     items.hidden=i!==day;
     tabs.children[i].setAttribute('aria-pressed',String(i===day));
    });
    inp.placeholder=day?tr('Add to tomorrow…','添加到明天…'):tr('Add to today…','添加到今天…');
    update();
   };
   [tr('Today','今天'),tr('Tomorrow','明天')].forEach((label,day)=>{
    const button=document.createElement('button');
    button.textContent=label;
    button.onclick=()=>choose(day);
    tabs.append(button);
    list=lists[day];
    initialDays[day].forEach(text=>add(text));
   });
   choose(0);
  }else{
   add(tr('Build a to-do app','做一个待办应用'),true);add(tr('Circle a detail in a screenshot','给截图画个圈'),true);add(tr('Grab a coffee','去喝一杯咖啡'));
  }
  el.addEventListener('change',update);
  form.onsubmit=e=>{e.preventDefault();if(!inp.value.trim()){inp.focus();return}add(inp.value.trim());inp.value='';list.scrollTop=list.scrollHeight;inp.focus()}
 });
 root.querySelectorAll('.shotdemo:not([data-init])').forEach(el=>{
  el.dataset.init='1';
  const area=el.querySelector('.landscape'),box=el.querySelector('.selection'),pin=el.querySelector('.pin'),mark=el.querySelector('.annotate');
  let drag=null,px=0.20,py=0.17,pinned=false;
  function move(x,y){
   if(pinned)return;
   px=Math.max(0,Math.min(x,1-box.offsetWidth/area.clientWidth));py=Math.max(0,Math.min(y,1-box.offsetHeight/area.clientHeight));
   box.style.left=px*100+'%';box.style.top=py*100+'%';
  }
  box.onpointerdown=e=>{if(pinned)return;e.stopPropagation();box.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,px,py]};
  box.onpointermove=e=>{if(!drag)return;let r=area.getBoundingClientRect();move(drag[2]+(e.clientX-drag[0])/r.width,drag[3]+(e.clientY-drag[1])/r.height)};
  box.onlostpointercapture=()=>drag=null;
  box.onkeydown=e=>{const dir={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];if(dir){e.preventDefault();move(px+.04*dir[0],py+.04*dir[1])}};
  mark.onclick=()=>mark.setAttribute('aria-pressed',String(box.classList.toggle('marked')));
  pin.onclick=()=>{
   pinned=!pinned;
   pin.setAttribute('aria-pressed',String(pinned));
   pin.querySelector('b').textContent=pinned?tr('Unpin','还原'):tr('Pin','贴图');
   el.querySelector('.shottools span').textContent=pinned?tr('Pinned on top','已贴在上方'):tr('Drag to select','拖动选区');
   area.style.setProperty('--pos',px/.42*100+'% '+py/.41*100+'%');
   el.classList.toggle('pinned',pinned);
  };
 });
}
function product(id){
 const app=apps[id];
 return '<div class="product"><header>'+appIcon(id)+'<div><h2>'+app.name+'</h2><span>'+app.desc+'</span></div></header><div class="sample">'+demo(id)+'</div><p>'+app.info+'</p><div class="actions">'+download(id)+link(releases[id]+'/releases/latest',tr('Releases & checksums ','版本与校验值 ')+ic('arrow',14))+'</div><small>'+signed+'<br>'+installNote(id)+'</small></div>'
}
function coffeeContent(){
 return `<div class="receipt">
  <img class="mug" src="${iconSrc('cup.svg')}" alt="">
  <h2>${tr('Buy Fancy a coffee','请 Fancy 喝杯咖啡')}</h2>
  <p>${tr('If these little apps helped you, thanks for the coffee!','如果这些小工具帮到了你，谢谢你的支持！')}</p>
  <div class="paymentCodes">
   <figure class="wechat">
    <div class="qr"><img src="assets/wechat-pay.jpg" width="828" height="1124" alt="${tr('WeChat Pay QR code','微信支付收款码')}"></div>
    <figcaption>${tr('WeChat Pay','微信支付')}</figcaption>
   </figure>
   <figure class="alipay">
    <div class="qr"><img src="assets/alipay.jpg" width="1708" height="2560" alt="${tr('Alipay QR code','支付宝收款码')}"></div>
    <figcaption>${tr('Alipay','支付宝')}</figcaption>
   </figure>
  </div>
  <small class="note">${tr('Scan with the matching app and check the recipient before paying.','请用对应的应用扫码，付款前请核对收款人')}</small>
  <div class="endnote">THANK YOU &nbsp; / &nbsp; FANCY</div>
 </div>`
}
function profile(){
 const group=link(org,'Just Do ↗');
 return `<div class="profile"><img class="face" alt="${tr('Fancy’s GitHub avatar','韩振方的 GitHub 头像')}" src="assets/avatar.jpg"><h2>Fancy <span>${tr('Zhenfang Han','韩振方')}</span></h2>${handle}
 <p>${tr(`I work with ${profileLinks} on the API7 Service Support team.`,`我是 API7 服务支持团队的一员，日常和 ${profileLinks} 打交道。`)}</p>
 <p>${tr(`In my spare time I build Mac apps at ${group} to put everyday tasks a shortcut away.`,`工作之外，我在 ${group} 做 macOS 工具。想把每天重复的事，变成一个快捷键。`)}</p>${coffee()}</div>`
}
function createDialog(){
 const dialog=document.createElement('dialog');dialog.id='modal';document.body.append(dialog);
 dialog.onclose=()=>dialog.replaceChildren();
 dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
 function open(kind){
  const content=kind==='coffee'?coffeeContent():kind==='bio'?profile():product(kind);
  dialog.innerHTML='<div class="sheet"><button class="closeModal" aria-label="'+tr('Close','关闭')+'">'+ic('close')+'</button>'+content+'</div>';
  dialog.querySelector('.closeModal').onclick=()=>dialog.close();
  dialog.querySelector('h2').id='dlgTitle';dialog.setAttribute('aria-labelledby','dlgTitle');
  initDemos(dialog);
  if(!dialog.open)dialog.showModal();
  dialog.scrollTop=0;dialog.querySelector('button').focus({preventScroll:true})
 }
 return open;
}
function setup(){
 const open=createDialog();
 document.addEventListener('click',e=>{
  const btn=e.target.closest('[data-coffee],[data-product],[data-bio]');
  if(btn)open(btn.hasAttribute('data-coffee')?'coffee':btn.dataset.product||'bio')
 });
 initDemos(document)
}
