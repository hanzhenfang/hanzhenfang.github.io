'use strict';
const github='https://github.com/hanzhenfang', org='https://github.com/just-do-apps';
const releases={todo:org+'/Just-Todo-Releases',shot:org+'/Just-Shot-Releases'};
const apps={
 todo:{name:'Just Todo',desc:tr('One shortcut to jot it down.','一键唤出，记下眼前这件事。'),shortcut:'⌃ ⌥ T',info:tr('Press ⌃⌥T to add a task. Drag the list to the top or right edge to keep today’s tasks in sight.','按快捷键呼出悬浮清单，写完就回到原来的窗口。把面板拖到屏幕顶部或右侧，随时看一眼今天的待办。'),action:tr('Add','记下'),tags:[tr('Subtasks','子任务'),tr('Edge docking','贴边收起'),tr('Reminders','到期提醒')]},
 shot:{name:'Just Shot',desc:tr('Screenshots and recordings.','截图标注，录制操作。'),shortcut:'⌃⌥S / ⌃⌥R',info:tr('Press ⌃⌥S to capture and mark up a screenshot. Press ⌃⌥R to record an area, then preview and share it as a GIF or MP4.','按 ⌃⌥S 截图，框选后可以标注、贴图或拼图。按 ⌃⌥R 录制一段操作，循环预览后导出 GIF 或 MP4。'),action:tr('Select','框选'),tags:[tr('GIF & MP4','GIF 与 MP4'),tr('Scrolling capture','滚动长截图'),tr('Pin','贴图'),tr('Combine','拼图')]}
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
function initDemos(root,initialDays){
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
 return '<div class="product"><header>'+appIcon(id)+'<div><h2>'+app.name+'</h2><span>'+app.desc+'</span></div></header><div class="sample">'+(id==='todo'?demoTodo():demoShot())+'</div><p>'+app.info+'</p><div class="actions">'+download(id)+link(releases[id]+'/releases/latest',tr('Releases & checksums ','版本与校验值 ')+ic('arrow',14))+'</div><small>'+signed+'<br>'+installNote(id)+'</small></div>'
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
