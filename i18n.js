'use strict';
// A language in a shared link takes precedence over the visitor’s saved choice.
const language=(()=>{
 const requested=new URLSearchParams(location.search).get('lang');
 if(requested==='en'||requested==='zh')return requested;
 try{return localStorage.getItem('fancy.language')==='zh'?'zh':'en'}
 catch{return 'en'}
})();
document.documentElement.lang=language==='zh'?'zh-CN':'en';
const tr=(english,chinese)=>language==='en'?english:chinese;
function languageButton(){
 return `<button type="button" class="language" data-language lang="${tr('zh-CN','en')}" title="${tr('切换到中文','Switch to English')}">${tr('中文','English')}</button>`;
}
function switchLanguage(){
 const next=tr('zh','en');
 try{localStorage.setItem('fancy.language',next)}catch{}
 const url=new URL(location.href);
 url.searchParams.set('lang',next);
 history.replaceState(history.state,'',url);
 location.reload();
}
document.addEventListener('click',event=>{
 if(!event.target.closest('[data-language]'))return;
 // The comparison page renders the site inside a same-origin frame.
 if(window.frameElement?.id==='frame'&&typeof parent.switchLanguage==='function')parent.switchLanguage();
 else switchLanguage();
});
