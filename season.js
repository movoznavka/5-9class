/* ============================================================
   СЕЗОННІ КОЛЬОРИ УРОКІВ (5–9 клас)
   Підключення в уроці — один рядок перед </body>:
     <script src="season.js"></script>
   Тема: як на порталі — з бота («🎨 Тема для всіх»), а якщо там «Авто» — за датою.
   Перегляд будь-якої теми: додайте до адреси ?season=winter (autumn, winter, newyear, spring, summer, off)
   ============================================================ */
(function(){
  // Фон для «Зимових свят»: перший — 5–6 клас, другий — 7–9 клас (клас — з назви файлу urokN-… / zavdannyaN-…)
  var CLS = (function(){ var m = (location.pathname.split('/').pop() || '').match(/(?:urok|zavdannya)(\d)/); return m ? +m[1] : 0; })();
  var BG = { newyear: CLS >= 7 ? "bg/newyear-79.jpg" : "bg/newyear-56.jpg" };

  var API = "https://script.google.com/macros/s/AKfycbxWkeJYw7gUdEjM9H2oeMVTMhBLEq1dDa2DcqNS5vSQjJb19aXyR7p7kDz_otyK3sTggw/exec";

  var P = {
    autumn:  { bg:"#FBEAD3", soft:"#FFF4E6", card:"#FFFCF6", ink:"#4A2C12", inkSoft:"#8B5E3C", a:"#F7C58E", b:"#D2651C", sh:"rgba(210,101,28,.42)",
               n1:["#FFB766","#E8772A"], n2:["#D9573B","#A83A20"], ex:"#FFF5E6", exb:"#F3D6AE", fx:"leaf", label:"🍂 Осінь" },
    winter:  { bg:"#E2EDF8", soft:"#F1F6FC", card:"#FBFDFF", ink:"#17324F", inkSoft:"#5A7290", a:"#8DBAEB", b:"#2F6FB5", sh:"rgba(47,111,181,.42)",
               n1:["#8EC1F0","#3D7FC6"], n2:["#5BB6D4","#2A6A9E"], ex:"#F3F8FE", exb:"#C9DDF2", fx:"snow", label:"❄️ Зима" },
    newyear: { bg:"#F8E5DB", soft:"#FFF4EE", card:"#FFFBF7", ink:"#4A1A14", inkSoft:"#8A4E42", a:"#F2A08E", b:"#B8322A", sh:"rgba(184,50,42,.42)",
               n1:["#F7CB55","#DE8E17"], n2:["#E0514A","#A11F22"], ex:"#FFF7EC", exb:"#F1D3B0", fx:"newyear", label:"🎄 Зимові свята" },
    spring:  { bg:"#E8F5DE", soft:"#F6FBF1", card:"#FFFDF7", ink:"#1F4425", inkSoft:"#5B7A5E", a:"#A5D987", b:"#3E9B3A", sh:"rgba(62,155,58,.42)",
               n1:["#F8B3CC","#E06C9C"], n2:["#86CF6E","#3E9B3A"], ex:"#FFF8FA", exb:"#F2D3DF", fx:"petal", label:"🌸 Весна" },
    summer:  { bg:"#FFF2CC", soft:"#FFF9E6", card:"#FFFEF8", ink:"#3B3412", inkSoft:"#7A6A3A", a:"#FFD36B", b:"#1F8FA8", sh:"rgba(31,143,168,.4)",
               n1:["#FFD055","#F2A21C"], n2:["#5CCBE0","#1F8FA8"], ex:"#FFFAE8", exb:"#F2DFA4", fx:"sun", label:"☀️ Літо" }
  };

  function easter(y){ var a=y%4,b=y%7,c=y%19,d=(19*c+15)%30,e=(2*a+4*b-d+34)%7,m=Math.floor((d+e+114)/31),day=((d+e+114)%31)+1; var dt=new Date(y,m-1,day); dt.setDate(dt.getDate()+13); return dt; }
  function byDate(now){
    var m=now.getMonth()+1, d=now.getDate(), md=m*100+d;
    if (md>=1205 || md<=102) return 'newyear';
    if (m===12 || m===1 || m===2) return 'winter';
    if (m>=3 && m<=5) return 'spring';
    if (m>=6 && m<=8) return 'summer';
    return 'autumn';
  }

  function css(t){
    var p=P[t]; if(!p) return '';
    return 'body[data-season="'+t+'"]{--bg:'+p.bg+';--bg-soft:'+p.soft+';--card:'+p.card+';--ink:'+p.ink+';--ink-soft:'+p.inkSoft+';--c1-a:'+p.a+';--c1-b:'+p.b+';--c1-sh:'+p.sh+';background:'+p.bg+';}'+
      'html:has(body[data-season="'+t+'"]){background:'+p.bg+';}'+
      'body[data-season="'+t+'"] .msp-name{background:linear-gradient(180deg,'+p.n1[0]+','+p.n1[1]+');box-shadow:0 8px 14px -8px '+p.n1[1]+'aa, inset 0 0 0 2px rgba(255,255,255,.35);}'+
      'body[data-season="'+t+'"] .msp-row.t .msp-name{background:linear-gradient(180deg,'+p.n2[0]+','+p.n2[1]+');box-shadow:0 8px 14px -8px '+p.n2[1]+'aa, inset 0 0 0 2px rgba(255,255,255,.35);}'+
      'body[data-season="'+t+'"] .msp-ex{background:'+p.ex+';border-color:'+p.exb+';}';
  }

  // ---- частинки ----
  var SVG = {
    leaf: function(c){ return '<svg width="22" height="22" viewBox="0 0 24 24"><path d="M4 20C4 9 11 4 21 3c-1 10-6 17-17 17z" fill="'+c+'"/><path d="M5 19C9 14 13 10 18 6" stroke="rgba(0,0,0,.25)" stroke-width="1.2" fill="none"/></svg>'; },
    snow: function(c){ return '<svg width="18" height="18" viewBox="0 0 24 24" stroke="'+c+'" stroke-width="2" stroke-linecap="round" fill="none"><path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7"/><path d="M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5"/></svg>'; },
    dot:  function(c){ return '<svg width="10" height="10" viewBox="0 0 10 10"><circle cx="5" cy="5" r="4" fill="'+c+'"/></svg>'; },
    spark:function(c){ return '<svg width="16" height="16" viewBox="0 0 24 24"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z" fill="'+c+'"/></svg>'; },
    petal:function(c){ return '<svg width="16" height="16" viewBox="0 0 24 24"><path d="M12 2c5 4 6 10 0 20C6 12 7 6 12 2z" fill="'+c+'"/></svg>'; }
  };
  var FX = {
    leaf:    { n:16, items:[['leaf','#E8772A'],['leaf','#D9573B'],['leaf','#F2B33D'],['leaf','#B5651D']], fall:true },
    snow:    { n:26, items:[['snow','#9CC3EA'],['snow','#C3DBF3'],['dot','#FFFFFF']], fall:true },
    newyear: { n:24, items:[['snow','#B7D3F0'],['spark','#F7C948'],['dot','#FFFFFF'],['spark','#F2A541']], fall:true },
    petal:   { n:16, items:[['petal','#F7B6CD'],['petal','#F9CFDD'],['petal','#FFFFFF']], fall:true },
    sun:     { n:12, items:[['spark','#FFD055'],['dot','#FFE9A3'],['spark','#FFC23D']], fall:false }
  };
  function particles(kind){
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var f=FX[kind]; if(!f) return;
    var box=document.createElement('div'); box.id='season-fx';
    var small = window.innerWidth < 700;
    var n = small ? Math.round(f.n*0.55) : f.n, h='';
    for (var i=0;i<n;i++){
      var it=f.items[i%f.items.length], x=Math.random()*100, dur=(f.fall? 11+Math.random()*12 : 5+Math.random()*5), del=-Math.random()*dur,
          sc=.7+Math.random()*.7, sw=(10+Math.random()*30)|0;
      h+='<span class="sfx '+(f.fall?'fall':'float')+'" style="left:'+x.toFixed(1)+'%;'+(f.fall?'':'top:'+(Math.random()*90).toFixed(1)+'%;')+'animation-duration:'+dur.toFixed(1)+'s;animation-delay:'+del.toFixed(1)+'s;--sw:'+sw+'px;--sc:'+sc.toFixed(2)+'"><i>'+SVG[it[0]](it[1])+'</i></span>';
    }
    box.innerHTML=h;
    document.body.appendChild(box);
  }
  var BASE = '#season-fx{position:fixed;inset:0;pointer-events:none;overflow:hidden;z-index:0;}'+
    '#season-fx .sfx{position:absolute;top:-30px;opacity:.85;}'+
    '#season-fx .sfx i{display:block;transform:scale(var(--sc));animation:sfxSway 3.2s ease-in-out infinite alternate;}'+
    '#season-fx .sfx.fall{animation-name:sfxFall;animation-timing-function:linear;animation-iteration-count:infinite;}'+
    '#season-fx .sfx.float{animation-name:sfxTw;animation-timing-function:ease-in-out;animation-iteration-count:infinite;animation-direction:alternate;}'+
    '@keyframes sfxFall{0%{transform:translateY(-40px) rotate(0)}100%{transform:translateY(calc(100vh + 60px)) rotate(320deg)}}'+
    '@keyframes sfxSway{0%{margin-left:calc(var(--sw)*-1)}100%{margin-left:var(--sw)}}'+
    '@keyframes sfxTw{0%{opacity:.15;transform:scale(.6)}100%{opacity:.8;transform:scale(1.05)}}'+
    'body[data-season] .wrap, body[data-season] main, body[data-season] .page{position:relative;z-index:1;}'+
    '@media print{#season-fx{display:none}}';

  function apply(t){
    if (!P[t]) { document.body.removeAttribute('data-season'); ['season-fx','season-scene'].forEach(function(id){ var o=document.getElementById(id); if(o) o.remove(); }); return; }
    var st=document.getElementById('season-css');
    if(!st){ st=document.createElement('style'); st.id='season-css'; document.head.appendChild(st); }
    st.textContent = BASE + css(t) + (BG[t] ?
      '#season-scene{position:fixed;inset:0;z-index:0;pointer-events:none;background:url("'+BG[t]+'") center / cover no-repeat;}'+
      '#season-scene::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(255,246,236,.28),rgba(255,246,236,.12) 40%,rgba(255,246,236,.28));}'+
      '@media (max-width:700px){#season-scene{background-position:30% center;}}' : '');
    var sc=document.getElementById('season-scene');
    if (BG[t]) { if(!sc){ sc=document.createElement('div'); sc.id='season-scene'; document.body.insertBefore(sc, document.body.firstChild); } }
    else if (sc) sc.remove();
    document.body.setAttribute('data-season', t);
    var old=document.getElementById('season-fx'); if(old) old.remove();
    particles(P[t].fx);
  }

  var qs = new URLSearchParams(location.search);
  var forced = qs.get('season');
  if (forced) { apply(forced); return; }

  var cached = null; try { cached = localStorage.getItem('season_theme'); } catch(e){}
  var now = byDate(new Date());
  apply(cached && cached !== 'auto' ? cached : now);

  // Тема з бота (та сама, що на порталі)
  window.__seasonTheme = function(d){
    var t = d && d.theme;
    var res = (!t || t === 'auto') ? now : t;          // "" / auto → за датою; off → без теми
    try { localStorage.setItem('season_theme', res); } catch(e){}
    if (res !== (document.body.getAttribute('data-season') || 'off')) apply(res);
  };
  var s=document.createElement('script');
  s.src = API + '?mode=theme&callback=__seasonTheme' + (qs.has('vchytel') ? '&teacher=1' : '') + '&_=' + Date.now();
  s.onerror = function(){ s.remove(); };
  document.body.appendChild(s);
})();
