'use strict';
const showcase = (() => {
  const root = 'assets/tour/';
  const catalog = {
    todo: {
      version: '1.5.0', size: '2.91',
      subtitle: tr('A quiet to-do list at the edge of your screen, so you can focus on the task at hand.','一张留在桌面边缘的“无声”Todo List，让你聚焦于你的事情。'),
      tip: tr('What makes Just Todo different?','你可能好奇，Just Todo 和别的待办工具有什么不同？'),
      intro: tr('Start with two lists, Today and Tomorrow. Jot down what matters, then tuck the list against the edge of your screen. No ads or project setup.','没有广告，也不用先建项目。打开清单，想想今天要做什么，哪些事明天再做。写完就把它推到屏幕边缘。'),
      previews: [
        ['film',tr('Sure, I’ll take a look.','好，我看一下。'),tr('One last task before heading home.','一场临时会，几条新消息，还有下班前的最后一件事。')],
        ['today',tr('Today · Liu Guo','今天 · 刘过'),tr('The first time you open Just Todo, Today contains a poem by Liu Guo about returning to a familiar riverbank twenty years later.','《唐多令·芦叶满汀洲》是首次打开 Just Todo 时「今天」里的默认内容。')],
        ['top',tr('At the top of your screen','顶部胶囊'),tr('The top edge shows your highest-priority task and how many more remain. Hover for a peek or click to keep the list open.','收起后，最重要的一件事和剩余数量留在顶部。悬停预览，单击保持展开。')],
        ['rail',tr('A quiet pulse on the right','右侧胶囊与呼吸灯'),tr('See today’s count by priority. With reminders on, the edge pulses in the color of your highest priority until you open the list.','右侧显示今天的总数和优先级分布。启用提醒后，边缘按最高优先级亮起，展开即停。')],
        ['tomorrow',tr('Tomorrow · Ouyang Xiu','明天 · 欧阳修'),tr('Tomorrow opens with Waves Sifting Sand, a poem about spring, friendship, and the next time we might meet.','切换到明天，读到的是《浪淘沙》。两首词都来自应用首次启动时的默认清单。')],
        ['find',tr('Search by a single word','只记得「桂花」两个字'),tr('Search for osmanthus to find the closing line of Liu Guo’s poem. Each result shows which list it belongs to.','搜一下，就能找到「欲买桂花同载酒，终不似，少年游。」结果还会标出它在哪一天。')],
        ['night',tr('Dark mode','深色模式'),tr('Switch to a darker list for late evenings at your desk.','晚上写东西时，清单也可以换成深色。')],
        ['settings-reminder',tr('Reminders and quiet hours','呼吸灯与免打扰'),tr('This example uses a gentle pulse every 30 minutes. Reminders pause from 7 PM until 9 AM the next morning.','开启提醒后，选择「仅呼吸灯」。这里设为每 30 分钟提醒一次，晚上 7 点到次日早上 9 点暂停。')],
        ['settings-expiry',tr('When does your day end?','一天从几点开始？'),tr('Working past midnight? Move the cutoff to 8 AM, 9 AM, or a time of your choice.','如果经常熬夜，可以把任务过期时间从次日零点改到早上 8 点、9 点，或自定时间。')],
        ['settings-hotKey',tr('Choose a shortcut','自定义唤出快捷键'),tr('Press ⌃⌥T in any app to add a task. If you already use that shortcut, pick another here.','在任何应用里按 ⌃⌥T 就能新建任务。和其他快捷键冲突时，在这里换一组按键。')],
        ['settings-data',tr('Take your lists with you','带走你的清单'),tr('Export tasks, subtasks, and archives to a JSON file. Import it on another Mac without replacing existing tasks.','把任务、归档和子任务导出为 JSON。在另一台 Mac 上导入时，已有任务会保留。')]
      ],
      groups: [
        [tr('Lists','清单'),'today','tomorrow','find','night'],
        [tr('Edges','胶囊'),'top','rail'],
        [tr('Settings','个性设置'),'settings-reminder','settings-expiry','settings-hotKey','settings-data']
      ],
      highlights: [
        ['key',tr('Capture a thought','想到就记，记完就走'),tr('Press ⌃⌥T to start a task. Press it again to get back to the app you were using.','按 ⌃⌥T 唤出输入框，写完再按一次，回到刚才的应用。')],
        ['glow',tr('A reminder without a sound','提醒可以很安静'),tr('Choose the light-only reminder. The edge pulses red, green, or gray to reflect the highest remaining priority.','在设置里开启「仅呼吸灯」。清单收起时，红、绿、灰三色分别对应重要、普通、一般。')],
        ['layers',tr('Break a task into steps','大事拆小，明天再接着做'),tr('Add subtasks, then drag several items to Tomorrow together when plans change.','用子任务拆分步骤。选中几条一起拖到「明天」，不用逐个改日期。')],
        ['key',tr('Set your own cutoff','自己决定一天何时结束'),tr('If you work late, move the cutoff to the next morning. Today’s tasks stay put after midnight.','常常忙到凌晨？把过期时间调到次日早上，过了零点也能接着做。')],
        ['layers',tr('Move to another Mac','换台 Mac，清单也能带走'),tr('A single JSON backup includes both your subtasks and your archive.','导出一份 JSON 备份，子任务和已归档的事项都会一起保存。')],
        ['check',tr('Bring back a completed task','做完的事，自动让位'),tr('You have five seconds to undo a checkmark. After that, you can still restore the task from the archive.','勾选后有 5 秒可以撤销。清单自动归档后，仍能从「已归档」恢复。')]
      ],
      privacy:tr('Your tasks stay on your Mac. Export a JSON backup from Settings whenever you like.','待办保存在你的 Mac 上，可在设置中导出 JSON 备份。')
    },
    shot: {
      version: '1.2.2', size: '2.37',
      subtitle: tr('Annotate screenshots and record a demo as a GIF or MP4.','截图画重点，把操作录成 GIF 或 MP4。'),
      tip: tr('How do I record a GIF with Just Shot?','怎么用 Just Shot 把操作录成 GIF？'),
      intro: tr('A button jumps when you hover over it. Press ⌃⌥R and drag around the button. Start recording, listen for the three-second countdown, then move the pointer. Pause while you reload the page and resume to show it again.','“鼠标一移上去，按钮就跳了一下。”按 ⌃⌥R 框住按钮，点击「开始录制」。听完 3 秒倒计时提示音，再把鼠标移过去。想再演示一次，先暂停，刷新页面后继续录制。'),
      previews: [
        ['film',tr('Now it looks right.','这回顺眼了。'),tr('Can you spot the four-pixel difference?','两张截图一拼，小眼睛低了 4 像素。你看出来了吗？')],
        ['recording',tr('Save a GIF or MP4','保存 GIF 或 MP4'),tr('Select Clipboard to copy without a file dialog. Select Folder to choose a name and location. With both checked, click Save & Copy.','只勾选「剪贴板」可直接复制。勾选「文件夹」时，可选择位置和文件名。像图中这样勾选两项，点击「保存并复制」即可。')],
        ['pins',tr('Pin three shots side by side','把三张图贴在屏幕顶部'),tr('Press A after each selection and drag each image to the top of the screen. The chart, log, and timing breakdown stay visible as you switch apps.','每次框选后按 A，把贴图拖到屏幕顶部。并排对照图表、日志和耗时明细，切换应用也能看到。')],
        ['markup',tr('Mark up the whole image','拼好后，在整图上标注'),tr('Combine at least two shots and press T. Draw a box around the 372 ms request and add an arrow. Press Esc to return to the layout.','拼好两张或更多图片后按 T。用红框圈出 372 ms 的请求，再画箭头。按 Esc 回到排版。')],
        ['select',tr('Select an area, then a tool','先选区域，再选工具'),tr('Press ⌃⌥S and drag to select an area. Keys 1 through 4 switch between rectangle, arrow, pixelation, and text.','按 ⌃⌥S 框选区域，按 1、2、3、4 切换矩形、箭头、马赛克和文字工具。')],
        ['mark',tr('Point out the spike','让同事一眼看到峰值'),tr('Use a box, arrow, and note to mark the spike. Press Return to copy or ⌘S to save. Choose compressed JPEG or lossless PNG in Settings.','用矩形、箭头和文字标出问题。按回车复制，按 ⌘S 保存。可在设置里选择压缩的 JPEG 或无损的 PNG。')],
        ['result',tr('Copy just the selection','复制干净的选区'),tr('Keep the selected area and your annotations. The toolbar and the rest of the desktop stay out of the picture.','留下框内的内容和标注，工具栏和桌面不会出现在结果里。')],
        ['scroll',tr('Capture a long page','滚动截取整页'),tr('Select the scrollable area and press S before adding marks. Watch the height in the preview. Press C to copy or Return to annotate.','先框选滚动区域，在标注前按 S。预览显示当前高度。按 C 复制完整长图，按回车继续标注。')],
        ['references',tr('Pins on the left, shots on the right','左边看贴图，右边看连截'),tr('Your existing pins appear on the left and new captures on the right. Neither set of thumbnails appears in the final shot.','再次截图时，之前的贴图排在左侧，连截的图片排在右侧。两边的缩略图都不会出现在截图里。')],
        ['horizontal',tr('Compare side by side','横排对照两张图'),tr('After selecting an area, press ~ to take another shot. Press Return on the last one and choose the horizontal layout.','框选后按 ~ 继续截图，最后一次按回车进入拼图。选「横排」并列查看图表和日志。')],
        ['compose',tr('Stack or arrange freely','竖排与自由编辑'),tr('Stack the chart above the log, or drag individual images. Hold ⌥ to bypass snapping. Press R to retake the selected shot.','点「竖排」把图表放在日志上方。拖动单张图片调整位置，按住 ⌥ 可暂时关闭吸附，按 R 可重截选中的图。')],
        ['shortcut',tr('Customize your shortcuts','自定义快捷键'),tr('Open Settings → Shortcuts to change capture and recording keys. Set an alternate key to capture menus that close when you use the main shortcut.','在「设置 → 快捷键」中更改截图和录制快捷键。主快捷键会让菜单消失时，可以用备用键截图。')],
        ['type',tr('Text size and weight','调字号和粗细'),tr('Pick a preset or fine-tune the size with the plus and minus buttons. This example uses 20-point bold text.','选中文字工具，选择预设字号或用加减号微调。图中使用 20 磅粗体，方便突出结论。')],
        ['mosaic',tr('Pixelation options','自选马赛克颗粒'),tr('Press 3 to pixelate a rectangle or brush over scattered details. Choose from three block sizes.','按 3 切换到马赛克。大块内容用框选，零散内容用涂抹，颗粒大小有三档。')]
      ],
      groups: [
        [tr('Record','录制'),'recording'],
        [tr('Capture','截图'),'select','mark','result','scroll'],
        [tr('Pin','贴图'),'pins','references'],
        [tr('Combine','拼图'),'horizontal','compose','markup'],
        [tr('Settings','个性设置'),'shortcut','type','mosaic']
      ],
      highlights: [
        ['record',tr('Take a screenshot while recording','录制时也能截图'),tr('Use ⌃⌥S to capture and annotate an area, or take a full-screen screenshot. To keep the markup steps out of your demo, pause the recording first.','录制中按 ⌃⌥S 就能框选、标注，也可以直接截取全屏。想跳过标注过程，先暂停录制即可。')],
        ['check',tr('Preview before sharing','先看回放，再决定怎么发'),tr('Stop to watch the loop. Choose GIF or MP4, adjust resolution, quality and frame rate, and check the estimated file size. Copy to the clipboard, save to a folder, or do both.','结束后循环预览，选 GIF 或 MP4，调整分辨率、画质和帧率，查看预计文件大小。可以复制到剪贴板、保存到文件夹，也可以同时勾选两项。')],
        ['key',tr('Copy with Return','框选后直接按回车'),tr('Press ⌃⌥S, drag to select, and press Return. Paste into a conversation with ⌘V.','按 ⌃⌥S 截图，按回车复制选区。在聊天窗口按 ⌘V 就能发给同事。')],
        ['pin',tr('Pin and copy in one step','原位贴图，同时复制'),tr('Press A to pin your selection at its original size and position. Press ⌘V in another app to paste it with your annotations. Keep up to five pins.','框选后按 A，截图会按原来的位置和大小置顶，同时复制到剪贴板。切换应用按 ⌘V，就能粘贴带标注的截图。最多保留五张贴图。')],
        ['layers',tr('Combine up to five shots','连截几张，拼成一张'),tr('Press ~ for another shot and Return to arrange them. Five shots line up automatically. Stack them or move them freely. Press R to retake one.','按 ~ 连截，按回车进入拼图。满五张时自动横排，也能改为竖排或自由摆放。选中一张按 R 就能单独重截。')],
        ['pen',tr('Draw across images','在整张拼图上画重点'),tr('With two or more shots, press T to annotate the entire canvas. Draw an arrow from a spike to a log entry. Press Esc to return to the layout.','排好两张以上的图，按 T 进入整图标注。箭头可以跨图指向同一条请求，按 Esc 返回排版。')],
        ['glow',tr('Capture a scrolling page','长页面也能一次截完'),tr('Select an area, press S, and scroll. Press C to copy the long image or Return to annotate it.','框选后按 S，再滚动页面。按 C 复制长图，或按回车继续标注。')],
        ['key',tr('Set up Just Shot','按习惯调整工具'),tr('Switch between English and Simplified Chinese in Settings. Customize shortcuts and choose JPEG or PNG for saved screenshots.','在设置里切换简体中文或英语，自定义快捷键，选择将截图保存为 JPEG 或 PNG。')]
      ],
      privacy:tr('Grant Screen Recording permission in macOS before your first capture. Just Shot processes screenshots, annotations and recordings on your Mac. Recordings include the pointer and have no audio.','首次截图或录制前，请在 macOS 中授予录屏权限。截图、标注和录制都在本机处理。录制会保留鼠标指针，不录声音。')
    },
    mark: {
      version: '1.0.0', size: '0.77',
      subtitle: tr('Draw on your screen. Share a window with live annotations.','直接在屏幕上标注，开会时把重点同步给参会者。'),
      tip: tr('Which window should I share in a meeting?','开会时，应该共享哪个窗口？'),
      intro: tr('“See that spike?” Hold ⌃⌥D and drag to circle it. Release to go back to your app. The ink fades in about three seconds. For notes that stay on screen, tap ⌃⌥D instead.','“看到这个尖峰了吗？”按住 ⌃⌥D，拖动鼠标圈出来。松手就能继续操作原窗口，临时笔迹约 3 秒后淡出。想保留标注，轻按一下 ⌃⌥D 即可。'),
      previews: [
        ['mark-presenter',tr('Presenter view','讲解者视角'),tr('Press S to frame the spike, T to label the peak and D to highlight the metric. The reminder to check the release log is still a draft.','按 S 框出尖峰，按 T 输入「峰值 372 ms」并回车，按 D 划亮「请求耗时」。「核对发布记录」仍是草稿。')],
        ['mark-audience',tr('Audience preview','参会者视角'),tr('The presentation window shows the chart, annotations and submitted label. The toolbar and draft stay with you. Verify the feed with a participant.','演示窗口保留图表、红框、荧光笔和已提交的峰值。工具栏和草稿留在本机。实际会议中请让参会者确认画面。')],
        ['mark-spot',tr('Spotlight the spike','聚光看峰值'),tr('Press F while annotating. Move the pointer to guide attention and scroll to resize the spotlight.','标注时按 F 开启聚光，移动鼠标指向关键数据，滚动调整光圈大小。')],
        ['mark-keys',tr('Left-hand shortcuts','左手快捷键'),tr('Switch tools with your left hand while your right hand stays on the mouse. Customize shortcuts in Settings, with up to two bindings per action.','左手切换工具，右手握住鼠标。在设置里自定义快捷键，每个操作最多可设两组。')]
      ],
      groups: [
        [tr('Drawing','标注'),'mark-presenter','mark-spot'],
        [tr('Sharing','演示'),'mark-presenter','mark-audience'],
        [tr('Keys','按键'),'mark-keys']
      ],
      highlights: [
        ['pen',tr('Mark up the screen','在原窗口上标注'),tr('Press A for pencil, S for rectangle or D for highlighter. Press D again to choose a width. F turns on the spotlight. Scroll to adjust its size.','按 A 用铅笔，按 S 画矩形，按 D 用荧光笔，再按一次 D 选择笔宽。按 F 开启聚光，滚动调整大小。')],
        ['glow',tr('Keep a draft private','文字确认后再分享'),tr('Press T and click to type. Return sends the label to the presentation window. Esc keeps a draft you can click to edit later.','按 T 后点击输入文字，回车确认后才进入演示画面。编辑时按 Esc 留下草稿，稍后点击即可继续写。')],
        ['layers',tr('Share the presentation window','共享演示画面'),tr('In the menu bar, choose 会议共享… and select your source window. In the meeting app, share “Just Mark · 演示画面”. Continue working in the original window.','从菜单栏选择「会议共享…」，选好要讲解的原窗口。在会议软件里共享「Just Mark · 演示画面」，回到原窗口继续操作。')],
        ['key',tr('Clear or pause','清屏与暂停'),tr('X clears annotations without changing tools. Z undoes it. Esc returns to the mouse and keeps the toolbar. Press ⌃⌥F to pause the presentation window and confirm before resuming.','按 X 清屏并保留当前工具，按 Z 撤销。按 Esc 回到鼠标，工具栏仍在。按 ⌃⌥F 暂停演示输出，准备好后确认恢复。')]
      ],
      privacy:tr('The app interface is in Chinese. Drawing needs no Screen Recording permission. Sharing a window requires it. Just Mark processes the selected window on your Mac without audio. Anything inside it may be visible. Sharing your whole screen may also expose drafts, notifications and other windows.','应用为中文界面。直接标注无需录屏权限，共享窗口时需要授权。Just Mark 在本机合成画面，不采集音频。所选窗口内的消息仍可能被看到。共享整块屏幕时，草稿、通知和其他窗口也可能被看到。')
    }
  };
  const symbols={
    record:'M2 7Q2 5 4 5H14Q16 5 16 7V17Q16 19 14 19H4Q2 19 2 17Z M16 10L22 6V18L16 14',
    key:'M4 5H20Q22 5 22 7V17Q22 19 20 19H4Q2 19 2 17V7Q2 5 4 5Z M6 9h.2M10 9h.2M14 9h.2M18 9h.2M6 12h.2M10 12h.2M14 12h.2M18 12h.2M8 15h8',
    glow:'M2 12H7L10 4L14 20L17 12H22',
    layers:'M2 7L12 2L22 7L12 12Z M2 12L12 17L22 12 M2 17L12 22L22 17',
    pen:'M4 16L17 3Q18 2 19 3L21 5Q22 6 21 7L8 20L3 21Z M15 5L19 9 M13 21H21',
    check:'M2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0 M7 12L11 16L17 9',
    pin:'M8 3H16V6L14 8V12L18 16H6L10 12V8L8 6Z M12 16V22'
  };
  function glyph(n){
    return '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+symbols[n]+'"/></svg>';
  }
  const store=document.createElement('dialog'),viewer=document.createElement('dialog');
  store.id='appStore';
  viewer.id='mediaViewer';
  store.setAttribute('aria-labelledby','storeTitle');
  viewer.setAttribute('aria-labelledby','mediaTitle');
  document.body.append(store,viewer);
  let current, slide, gallery, items;
  function createProducts(){
    const products=document.createElement('div');
    products.className='products';
    for(const id of Object.keys(apps)){
      const template=document.createElement('template');
      template.innerHTML=product(id);
      const panel=template.content.firstElementChild;
      panel.dataset.app=id;
      addTip(panel,id);
      products.append(panel);
    }
    // English readings of the two poems in the app’s starter lists.
    const firstRun = tr([
      [
        "Reeds on the Islet",
        "Liu Guo",
        "Reeds on the islet, cold sand in the shallows.",
        "Twenty years on, I climb the southern tower again.",
        "My boat barely moored, mid-autumn is near.",
        "At Yellow Crane Tower, where are my old friends?",
        "The same hills and rivers, a new sorrow.",
        "With wine and osmanthus, still we cannot sail as we did in our youth."
      ],
      [
        "Waves Sifting Sand",
        "Ouyang Xiu",
        "A toast to the east wind. Stay a little longer.",
        "Willows line the road east of Luoyang.",
        "We walked hand in hand among the flowers.",
        "So brief our meetings, so long our regrets.",
        "This year’s blossoms outshine last year’s red.",
        "Next year, finer still. Who will share them with me?"
      ]
    ],[
      [
        "《唐多令·芦叶满汀洲》",
        "刘过",
        "芦叶满汀洲，寒沙带浅流。",
        "二十年重过南楼。",
        "柳下系船犹未稳，能几日，又中秋。",
        "黄鹤断矶头，故人今在否？",
        "旧江山浑是新愁。",
        "欲买桂花同载酒，终不似，少年游。"
      ],
      [
        "《浪淘沙》",
        "欧阳修",
        "把酒祝东风，且共从容。",
        "垂杨紫陌洛城东。",
        "总是当时携手处，游遍芳丛。",
        "聚散苦匆匆，此恨无穷。",
        "今年花胜去年红。",
        "可惜明年花更好，知与谁同？"
      ]
    ]);
    initDemos(products,firstRun);
    return products;
  }
  function addTip(panel,id){
    const tip=document.createElement('div');
    tip.className='discover';
    tip.innerHTML='<span>'+catalog[id].tip+'</span><button>'+tr('View details','查看详情')+' '+ic('arrow',14)+'</button>';
    tip.querySelector('button').onclick=()=>openStore(id);
    panel.querySelector('.actions').before(tip);
  }
  const playIcon='<svg viewBox="0 0 14 14" width="13" height="13" fill="currentColor" aria-hidden="true"><path d="M3 1L13 7 3 13Z"/></svg>';
  function filmArtwork(title,large){
    const base=root+current+'-';
    if(!large){
      const time=current==='shot'?'0:59.6 · 1080p · 60 fps':'1:00';
      return `<img src="${root}thumbs/${current}-wide-cover.webp" alt="" draggable="false" decoding="async"><span class="playTime">${playIcon} ${time}</span>`;
    }
    const layout=matchMedia('(orientation: portrait)').matches?'mobile':'wide';
    return `<button class="filmStart" data-layout="${layout}" aria-label="${tr('Play video','播放视频')} · ${title}">
      <img src="${base+layout}-cover.jpg" alt="">${playIcon}</button>`;
  }
  function playFilm(container,title){
    const layout=matchMedia('(orientation: portrait)').matches?'mobile':'wide';
    const base=root+current+'-',film=base+layout,src=film+'.mp4';
    const video=document.createElement('video');
    const url=typeof previewFilms==='undefined'?src:previewFilms.playbackURL(src);
    if(url!==src){
      // A stale or interrupted buffered stream can always fall back to the original.
      video.addEventListener('error',()=>{
        if(!video.isConnected||!video.hasAttribute('src'))return;
        const position=video.currentTime;
        video.src=src;
        if(position)video.currentTime=position;
        video.play().catch(()=>{});
      },{once:true});
    }
    video.src=url;
    video.controls=true;
    video.playsInline=true;
    video.dataset.layout=layout;
    video.setAttribute('aria-label',apps[current].name+' · '+title);
    if(video.readyState<2)video.poster=film+'-cover.jpg';
    video.innerHTML=`
      <track kind="subtitles" srclang="en" label="English" src="${base}en.vtt" ${tr('default','')}>
      <track kind="captions" srclang="zh" label="中文" src="${base}zh.vtt">`;
    container.append(video);
    // Keep native controls available if playback is interrupted or blocked.
    video.play().catch(()=>{});
  }
  function artwork([type,alt],large=false){
    if(type==='film')return filmArtwork(alt,large);
    const img=(name,label='')=>{
      const source=large||!previewObserver?'src':'data-src';
      const path=(large?name+'.png':'thumbs/'+name+'.webp')+(name.startsWith('mark-')?'?v=mark100':'');
      return `<img ${source}="${root+path}" alt="${label}" draggable="false" decoding="async">`;
    };
    if(type==='top'||type==='rail'){
      return '<div class="edgeShot '+type+'">'+img(type,alt)+(type==='rail'?img('rail-on'):'')+'</div><div class="edgeCopy">'+(type==='top'?tr('Seven more<br>at a glance.','还有 7 项，<br>抬眼就知道。'):tr('A gentle<br>glow.','安静地，<br>亮一下。'))+'</div>';
    }
    if(type==='recording')return img(tr('recording-en','recording'),alt);
    if(type==='pins')return img('dashboard',tr('Service dashboard','服务监控'))+'<span class="pinRow">'+img('pin',tr('Request spike','请求峰值'))+img('pin-log',tr('Request log','请求日志'))+img('pin-time',tr('Timing breakdown','耗时明细'))+'</span>';
    if(type==='scroll')return img('dashboard',tr('Scrolling page','滚动页面'))+img('scroll',tr('Live scrolling preview','长截图实时预览'));
    return img(type,alt);
  }
  // Keep the stable download usable even when the public API is unavailable.
  async function loadRelease(id,facts){
    const repo=releases[id], name=installerName(id);
    try {
      const api=repo.replace('https://github.com/','https://api.github.com/repos/');
      const response=await fetch(api+'/releases/latest',{
        credentials:'omit', referrerPolicy:'no-referrer', signal:AbortSignal.timeout(6000)
      });
      if(!response.ok)return;
      const release=await response.json();
      if(release.draft||release.prerelease||!/^v\d+\.\d+\.\d+$/.test(release.tag_name))return;
      const dmg=release.assets.find(asset=>asset.name===name&&asset.state==='uploaded');
      if(!Number.isSafeInteger(dmg?.size)||dmg.size<=0||
         dmg.browser_download_url!==repo+'/releases/download/'+release.tag_name+'/'+name)return;
      facts.querySelector('[data-version]').textContent=release.tag_name.slice(1);
      facts.querySelector('[data-size]').textContent=tr('','仅 ')+(dmg.size/1e6).toFixed(2)+' MB';
    } catch {
      // Leave the local release details or latest release link in place.
    }
  }
  function openStore(id){
    if(viewer.open)viewer.close();
    current=id;
    const data=catalog[id],app=apps[id];
    store.dataset.app=id;
    store.innerHTML=`
      <div class="storeBar">
        <button data-close aria-label="${tr('Close app details','关闭应用详情')}">${ic('close',17)}</button>
        <strong>${app.name}${tr(' · App details',' · 应用详情')}</strong>
        ${languageButton()}
        <button data-expand aria-label="${tr('Expand window','放大详情窗口')}" aria-pressed="false">${ic('full',16)}</button>
      </div>
      <div class="storeBody">
        <div class="storeHeader">
          ${appIcon(id)}
          <div class="appTitle"><h2 id="storeTitle">${app.name}</h2><p>${data.subtitle}</p>
          <a href="${org}" ${external}>Just Do ${ic('arrow',12)}</a>
          ${id==='mark'?`<button data-try>${tr('Try drawing','在线试画')} ${ic('right',13)}</button>`:''}</div>
          <div class="getApp">${download(id,tr('Download DMG','下载 DMG'))}<span>${tr('Free for Mac','免费下载 · 适用于 Mac')}</span></div>
        </div>
        <dl class="appFacts">
          <div><dt>${tr('Download','安装包')}</dt><dd data-size>${data.size?tr('','仅 ')+data.size+' MB':'DMG'}</dd></div>
          <div><dt>${id==='shot'?tr('Shortcuts','默认快捷键'):tr('Shortcut','默认快捷键')}</dt><dd>${app.shortcut}</dd></div>
          <div><dt>${tr('Requires','系统要求')}</dt><dd>macOS 14+</dd></div>
          <div><dt>${tr('Version','版本')}</dt><dd data-version>${data.version||link(releases[id]+'/releases/latest',tr('Latest','最新版'))}</dd></div>
        </dl>
        <section class="appGallery">
          <div class="sectionTitle"><h3>${tr('Previews','预览')}</h3>
            <div class="filters" role="group" aria-label="${tr('Preview categories','预览分类')}">
              ${[tr('All','全部'),...data.groups.map(group=>group[0])].map((name,i)=>`<button data-group="${i}" aria-pressed="${!i}">${name}</button>`).join('')}
            </div><div>
            <button data-move="-1" aria-label="${tr('Scroll previews left','向左浏览预览')}">${ic('left',16)}</button>
            <button data-move="1" aria-label="${tr('Scroll previews right','向右浏览预览')}">${ic('right',16)}</button>
          </div></div>
          <div class="reel"></div>
        </section>
        <section class="appInfo"><h3>${tr(`Why ${app.name}?`,`为什么用 ${app.name}？`)}</h3><p>${data.intro}</p>
          <div class="featureList">${data.highlights.map(([icon,title,body])=>`
            <div><span>${glyph(icon)}</span><div><h4>${title}</h4><p>${body}</p></div></div>`).join('')}</div>
        </section>
        <section class="appInstall"><h3>${tr('Installation and privacy','安装与隐私')}</h3>
          <p>${tr(`Open the DMG and drag ${app.name} to Applications. `,`打开 DMG，把 ${app.name} 拖入「应用程序」。`)}${data.privacy}</p>
          <p>${installNote(id)}</p>
          ${link(releases[id]+'/releases/latest',tr('Releases & checksums ','版本与校验值 ')+ic('arrow',14))}
        </section>
        <section class="appFamily"><h3>${tr('More from Just Do','Just Do 的其他工具')}</h3>
          <div>${Object.keys(apps).filter(other=>other!==id).map(other=>
            `<a href="#${other}">${appIcon(other)}<span><b>${apps[other].name}</b>${apps[other].desc}</span>${ic('right',16)}</a>`
          ).join('')}</div>
        </section>
      </div>`;
    loadRelease(id,store.querySelector('.appFacts'));
    gallery=store.querySelector('.reel');
    gallery.onscroll=arrows;
    renderGroup(0);
    if(!store.open)store.showModal();
    // Only manual opens add a history entry. Shared links already have this hash.
    if(location.hash!=='#'+id)history.pushState({detail:id},'','#'+id);
    store.querySelector('.storeBody').scrollTop=0;
    arrows();
  }
  // Load gallery screenshots as their cards enter the viewport.
  // Observe cards rather than the images, whose geometry can depend on loading.
  const previewObserver=window.IntersectionObserver&&new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(!entry.isIntersecting||!entry.target.isConnected)continue;
      for(const image of entry.target.querySelectorAll('img[data-src]')){
        image.src=image.dataset.src;
        image.removeAttribute('data-src');
      }
      previewObserver.unobserve(entry.target);
    }
  });
  function renderGroup(index){
    previewObserver?.disconnect();
    const {previews,groups}=catalog[current];
    items=index ? groups[index-1].slice(1).map(key=>previews.find(p=>p[0]===key)) : previews;
    store.querySelectorAll('[data-group]').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
    gallery.innerHTML=items.map(([key,title],i)=>`
      <button data-slide="${i}" aria-label="${key==='film'?tr('Play video','播放视频'):tr('View screenshot','放大截图')} · ${title}">
        <span class="artwork art-${key}">${artwork(items[i])}</span>
        <span class="previewLabel">${title} ${ic(key==='film'?'right':'full',14)}</span>
      </button>`).join('');
    gallery.scrollLeft=0;
    if(previewObserver){
      for(const card of gallery.querySelectorAll('[data-slide]'))previewObserver.observe(card);
    }
    arrows();
  }
  function arrows(){
    if(!store.open)return;
    const [prev,next]=store.querySelectorAll('[data-move]');
    prev.disabled=gallery.scrollLeft<2;
    next.disabled=gallery.scrollWidth-gallery.clientWidth-gallery.scrollLeft<2;
  }
  const observe=new ResizeObserver(arrows);
  observe.observe(store);
  store.onclick=e=>{
    const button=e.target.closest('button');
    if(e.target===store||button?.hasAttribute('data-close')){dismissStore();return}
    if(!button)return;
    if(button.hasAttribute('data-try')){
      dismissStore();
      document.querySelector('.product:not([inert]) .markPaper')?.focus({preventScroll:true});
      return;
    }
    const {slide:idx,move,expand,group}=button.dataset;
    if(group!==undefined)renderGroup(Number(group));
    if(idx!==undefined)showSlide(Number(idx),true);
    if(move&&items.length>1)gallery.scrollBy({left:Number(move)*(gallery.children[1].offsetLeft-gallery.children[0].offsetLeft),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
    if(expand!==undefined){
      const on=store.classList.toggle('maximized');
      button.setAttribute('aria-pressed',String(on));
      button.setAttribute('aria-label',on?tr('Restore window','还原详情窗口'):tr('Expand window','放大详情窗口'));
    }
  };
  // A dialog's close event can run after a rapid Back → Forward.
  // Only an explicit dismissal may change the URL, never a history traversal.
  function closeFromHistory(){
    if(!store.open)return;
    if(viewer.open)viewer.close();
    previewObserver?.disconnect();
    store.close();
    store.classList.remove('maximized');
    store.replaceChildren();
  }
  function dismissStore(){
    closeFromHistory();
    if(location.hash!=='#'+current)return;
    if(history.state?.detail===current)history.back();
    else history.replaceState(history.state,'',location.pathname+location.search);
  }
  store.oncancel=e=>{e.preventDefault();dismissStore()};
  function stopVideo(){
    const video=viewer.querySelector('video');
    if(video){video.pause();video.removeAttribute('src');video.load()}
  }
  function showSlide(index,play=false){
    slide=(index+items.length)%items.length;
    const [type,title,caption]=items[slide];
    stopVideo();
    if(!viewer.open){
      viewer.innerHTML=`<div class="mediaBar"><button data-close aria-label="${tr('Back to app details','返回应用详情')}">${ic('close')}</button><strong id="mediaTitle"></strong><small></small></div>
        <div class="mediaStage"></div>
        <div class="mediaCaption"><button data-step="-1" aria-label="${tr('Previous preview','上一个预览')}">${ic('left')}</button>
        <p aria-live="polite"></p><button data-step="1" aria-label="${tr('Next preview','下一个预览')}">${ic('right')}</button></div>`;
    }
    viewer.querySelector('strong').textContent=title;
    viewer.querySelector('small').textContent=items.length>1?(slide+1)+' / '+items.length:'';
    viewer.querySelectorAll('[data-step]').forEach(button=>button.disabled=items.length===1);
    viewer.querySelector('p').textContent=caption;
    const stage=viewer.querySelector('.mediaStage');
    const tag=type==='film'?'div':'button';
    const startFilm=type==='film'&&play;
    stage.innerHTML=`<${tag} class="artwork art-${type}">${startFilm?'':artwork(items[slide],true)}</${tag}>`;
    if(startFilm)playFilm(stage.firstElementChild,title);
    if(type!=='film'){
      const zoom=stage.firstElementChild;
      zoom.title=tr('Click to zoom. Click again to reset.','点击放大，再次点击还原');
      zoom.setAttribute('aria-label',tr('Zoom in for details','放大查看细节'));
      zoom.setAttribute('aria-pressed','false');
      zoom.onclick=e=>{
        const bounds=zoom.getBoundingClientRect();
        const x=e.detail?(e.clientX-bounds.left)/bounds.width:0.5;
        const y=e.detail?(e.clientY-bounds.top)/bounds.height:0.5;
        const on=zoom.classList.toggle('zoomed');
        zoom.setAttribute('aria-pressed',String(on));
        stage.scrollTo(x*zoom.offsetWidth-stage.clientWidth/2,y*zoom.offsetHeight-stage.clientHeight/2);
      };
    }
    stage.scrollTo(0,0);
    if(!viewer.open)viewer.showModal();
  }
  viewer.onclick=e=>{
    const b=e.target.closest('button');
    if(e.target===viewer||b?.hasAttribute('data-close'))viewer.close();
    if(b?.classList.contains('filmStart'))showSlide(slide,true);
    if(b?.dataset.step)showSlide(slide+Number(b.dataset.step));
  };
  viewer.onkeydown=e=>{
    if(items.length===1||e.target.closest('video'))return;
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault();showSlide(slide+(e.key==='ArrowLeft'?-1:1));
    }
  };
  viewer.onclose=()=>{if(!viewer.open){stopVideo();viewer.replaceChildren()}};
  return {createProducts,addTip,openStore,closeFromHistory};
})();
