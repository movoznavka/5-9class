/* Сезонний фон для тестів 5–6 класів (файли …5.html / …6.html).
   Пора року — як на порталі: тема з бота («🎨 Тема»), «Авто» — за датою.
   Перегляд: ?season=autumn|winter|newyear|spring|summer
   Картинки: bg/test56-<пора>.jpg */
(function(){
  var file=(location.pathname.split('/').pop()||'');
  var forced=new URLSearchParams(location.search).get('season');
  if(!/[56]\.html$/i.test(file) && !forced) return;           // 7–9 клас не чіпаємо
  var API="https://script.google.com/macros/s/AKfycbxWkeJYw7gUdEjM9H2oeMVTMhBLEq1dDa2DcqNS5vSQjJb19aXyR7p7kDz_otyK3sTggw/exec";
  var OK={autumn:1,winter:1,newyear:1,spring:1,summer:1};
  var TONE={winter:'#DCE3FA',autumn:'#FCE3C8',newyear:'#D6E4FB',spring:'#E7F7EC',summer:'#D8F1FB'};
  function byDate(d){ var m=d.getMonth()+1, day=d.getDate();
    if((m===12&&day>=5)||(m===1&&day<=2)) return 'newyear';
    return (m===12||m<=2)?'winter':(m<=5?'spring':(m<=8?'summer':'autumn')); }
  var css=document.createElement('style');
  css.textContent=
    'html.tbg56 #pgScene{display:none!important}'+
    '#tbg56{position:fixed;inset:0;z-index:-1;background:#DCE3FA center/cover no-repeat;transition:background-image .3s}'+
    'html.tbg56,html.tbg56 body{background:transparent!important}'+
    'html.tbg56 body{position:relative;z-index:0}'+
    'html.tbg56 .topbar,html.tbg56 h1,html.tbg56 .sub{position:relative}'+
    'html.tbg56 .wrap > .topbar,html.tbg56 .wrap > h1,html.tbg56 .wrap > .sub{background:rgba(255,255,255,.72);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);border-radius:18px;padding:10px 16px;width:fit-content;max-width:100%}'+
    'html.tbg56 .wrap > .topbar{width:auto;border-bottom:none}'+
    'html.tbg56 .wrap > .sub{margin-top:6px}'+
    'html.tbg56 .topbar{gap:12px}html.tbg56 .kicker.tag{white-space:nowrap}'+
    'html.tbg56 footer{background:rgba(255,255,255,.72);border-radius:999px;padding:4px 14px;width:fit-content;margin-left:auto;margin-right:auto}';
  document.head.appendChild(css);
  /* page-theme.js (загальна тема сайту) малює свій фон і світлий текст — для 5–6 класу вимикаємо її */
  var obs=null;
  function killPageTheme(){
    var h=document.documentElement;
    if(h.hasAttribute('data-theme')) h.removeAttribute('data-theme');
    var sc=document.getElementById('pgScene'); if(sc) sc.style.display='none';
    if(!obs && window.MutationObserver){
      obs=new MutationObserver(function(){ if(h.hasAttribute('data-theme')) h.removeAttribute('data-theme'); var x=document.getElementById('pgScene'); if(x&&x.style.display!=='none') x.style.display='none'; });
      obs.observe(h,{attributes:true,attributeFilter:['data-theme']});
      if(document.body) obs.observe(document.body,{childList:true});
    }
  }
  function apply(s){
    if(!OK[s]) s=byDate(new Date());
    var el=document.getElementById('tbg56');
    if(!el){ el=document.createElement('div'); el.id='tbg56'; document.body.insertBefore(el, document.body.firstChild); }
    el.style.backgroundColor=TONE[s];
    el.style.backgroundImage='url("bg/test56-'+s+'.jpg")';
    document.documentElement.classList.add('tbg56');
    killPageTheme();
    document.documentElement.setAttribute('data-season', s);
  }
  function start(){
    if(forced){ apply(forced); return; }
    var c=null; try{ c=localStorage.getItem('lesson_season'); }catch(e){}
    apply(c||'');
    window.__testTheme=function(d){ var t=d&&d.theme; var s=OK[t]?t:byDate(new Date()); try{ localStorage.setItem('lesson_season',s); }catch(e){} apply(s); };
    var sc=document.createElement('script'); sc.src=API+'?mode=theme&callback=__testTheme&_='+Date.now();
    sc.onerror=function(){ sc.remove(); }; document.body.appendChild(sc);
  }
  if(document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
