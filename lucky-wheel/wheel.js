/* VV DOUBLE 幸運轉盤 測試版：網址加 ?vvwheel=test 才會出現，不會發券 */
(function(){
  /* 測試開關：網址沒有 vvwheel=test 就什麼都不做 */
  if(!/[?&]vvwheel=test(&|#|$)/.test(location.search)||document.getElementById('vvp-wheel'))return;
  var B='https://yuu7073.github.io/vvdouble_site/lucky-wheel/';
  var CSS='.vvp-wheel,.vvp-wheel *{box-sizing:border-box}'+
'.vvp-wheel{--t:url('+B+'text.webp);--u:min(.23vw,.142vh,1.08px);position:fixed;inset:0;z-index:2147483000;display:none;align-items:center;justify-content:center;background:rgba(20,8,8,.66);font-family:"Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif;color:#fff;line-height:1.5;letter-spacing:0}'+
'.vvp-wheel.vvp-wheel-open{display:flex}'+
'.vvp-wheel-card{position:relative;width:calc(var(--u)*400);height:calc(var(--u)*660);background:#b22222 url('+B+'bg.webp) center 42%/cover no-repeat;border-radius:calc(var(--u)*14);text-align:center;box-shadow:0 12px 50px rgba(0,0,0,.4);overflow:hidden}'+
'.vvp-wheel-x{position:absolute;top:0;right:0;width:48px;height:48px;padding:0;margin:0;border:0;background:transparent;color:#fff;cursor:pointer;z-index:3}'+
'.vvp-wheel-t{margin:calc(var(--u)*24) 0 0;line-height:1}'+
'.vvp-wheel-d{margin:calc(var(--u)*3) 0 calc(var(--u)*7);line-height:1}'+
'.vvp-wheel-h{display:block;width:calc(var(--u)*250);height:auto;margin:0 auto}'+
'.vvp-wheel-w{position:relative;width:calc(var(--u)*366);height:calc(var(--u)*366);margin:calc(var(--u)*8) auto 0}'+
'.vvp-wheel-w img{position:absolute;left:0;top:0;width:100%;height:100%;max-width:none;margin:0;pointer-events:none}'+
'.vvp-wheel-w .vvp-wheel-disc{will-change:transform}'+
'.vvp-wheel-go{position:absolute;left:37%;top:32.9%;width:26.45%;height:31.35%;padding:0;margin:0;border:0;border-radius:45%;background:transparent url('+B+'start.webp) center/100% 100% no-repeat;cursor:pointer;-webkit-tap-highlight-color:transparent}'+
'.vvp-wheel-go:focus-visible,.vvp-wheel-x:focus-visible,.vvp-wheel-b:focus-visible,.vvp-wheel-r:focus-visible{outline:2px solid #fff;outline-offset:2px}'+
'.vvp-wheel-f{height:calc(var(--u)*138);margin-top:calc(var(--u)*2);display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:calc(var(--u)*13)}'+
'.vvp-wheel-f p{margin:0;line-height:1;color:#fff}'+
'.vvp-wheel-b{margin:calc(var(--u)*5) 0 0;height:calc(var(--u)*44);padding:0 calc(var(--u)*30);border:0;border-radius:999px;background:#fff8dc;color:#b22222;font-size:calc(var(--u)*16);font-weight:700;line-height:1;font-family:inherit;cursor:pointer}'+
'.vvp-wheel-r{margin:calc(var(--u)*5) 0 0 calc(var(--u)*6);height:calc(var(--u)*44);padding:0 calc(var(--u)*12);border:0;background:transparent;color:#fff;font-size:calc(var(--u)*13);font-family:inherit;cursor:pointer}'+
'.vvp-wheel-s{display:inline-block;height:1.5em;vertical-align:middle;background:currentColor;-webkit-mask-image:var(--t);mask-image:var(--t);-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat;-webkit-mask-size:23.562em auto;mask-size:23.562em auto}'+
'.vvp-wheel-tab{position:fixed;left:14px;bottom:90px;width:68px;height:68px;padding:0;border:0;border-radius:50%;background:transparent;z-index:2147482000;display:none;cursor:pointer;filter:drop-shadow(0 3px 8px rgba(0,0,0,.35))}'+
'.vvp-wheel-tab.vvp-wheel-open{display:block}'+
'.vvp-wheel-tab img{position:absolute;inset:0;width:100%;height:100%;max-width:none}';
  var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
  var DISC=B+'disc.webp',FRAME=B+'frame.webp',HEAD=B+'head.webp';
  /* 機率照活動排程表，格子大小和機率一樣，從最上面順時針排 */
  var PRIZES=[
    {id:'off15',n:'nNone',name:'整單 85 折',note:'無門檻',p:9},
    {id:'c50',n:'nNone',name:'現折 $50',note:'無門檻',p:28},
    {id:'gaga',n:'nGaga',name:'GAGA 杯贈品',note:'單筆滿 $1,000 可獲得',p:7},
    {id:'ship',n:'nShip',name:'免運券',note:'台灣無門檻，海外滿 $1,500 折 $150',p:24},
    {id:'c200',n:'n200',name:'現折 $200',note:'單筆滿 $2,000 可使用',p:14},
    {id:'c100',n:'nNone',name:'現折 $100',note:'無門檻',p:18}
  ];
  /* 文字圖：Yu Gothic UI Bold 和 Futura Bold Italic，跟設計稿同字體。[第幾列, 寬度] */
  var T={"title":[0,11.812],"won":[1,4.531],"spinning":[2,3.344],"off15":[3,5.125],"c50":[4,5.0],"gaga":[5,11.094],"ship":[6,3.406],"c200":[7,11.125],"c100":[8,5.781],"nNone":[9,3.406],"nGaga":[10,10.594],"nShip":[11,18.625],"n200":[12,10.688],"claim":[13,5.844],"again":[14,9.969],"test":[15,9.406],"date":[16,23.562],"f1":[17,17.656],"f2":[18,21.656],"f3":[19,20.031]};
  var deg=0,busy=false,last=null;
  function ga(name,prize){window.dataLayer=window.dataLayer||[];window.dataLayer.push({event:name,wheel_prize:prize||'',wheel_mode:'test'});}
  function el(tag,cls,parent,text){var n=document.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;if(tag==='button')n.type='button';if(parent)parent.appendChild(n);return n;}
  function txt(key,size,parent,label){var n=el('span','vvp-wheel-s',parent),y='0 '+(-1.5*T[key][0])+'em';n.style.fontSize='calc(var(--u)*'+size+')';n.style.width=T[key][1]+'em';n.style.webkitMaskPosition=y;n.style.maskPosition=y;if(label){n.setAttribute('role','img');n.setAttribute('aria-label',label);}return n;}
  function line(key,size,parent,label){var p=el('p','',parent);txt(key,size,p,label);return p;}
  function img(src,cls,parent,alt){var n=el('img',cls,parent);n.src=src;n.alt=alt||'';return n;}

  var root=el('div','vvp-wheel');root.id='vvp-wheel';root.tabIndex=-1;root.style.outline='none';
  root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');root.setAttribute('aria-label','春節不打烊 幸運轉盤');
  var card=el('div','vvp-wheel-card',root);
  var x=el('button','vvp-wheel-x',card);x.setAttribute('aria-label','關閉');
  x.innerHTML='<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 3 15 15M15 3 3 15"/></svg>';
  txt('title',20,el('p','vvp-wheel-t',card),'春節不打烊｜幸運轉盤');
  txt('date',10,el('p','vvp-wheel-d',card),'2027/02/03 00:00 - 2027/02/10 23:59');
  img(HEAD,'vvp-wheel-h',card,'整單85折');
  var w=el('div','vvp-wheel-w',card);
  var disc=img(DISC,'vvp-wheel-disc',w,'轉盤獎項：整單85折、現折$50、滿$1000送GAGA杯、免運、滿$2000現折$200、現折$100');
  img(FRAME,'',w);
  var go=el('button','vvp-wheel-go',w);go.setAttribute('aria-label','開始轉');
  var foot=el('div','vvp-wheel-f',card);foot.setAttribute('aria-live','polite');
  var tab=el('button','vvp-wheel-tab');tab.setAttribute('aria-label','打開幸運轉盤');img(DISC,'',tab);img(FRAME,'',tab);

  function idle(){foot.textContent='';line('f1',12,foot,'滿$1000即獲得GAGA杯贈品');line('f2',12,foot,'台灣會員免運券，海外滿1500折$150');line('f3',12,foot,'VV DOUBLE保留最終活動解釋權');}
  function open(){root.className='vvp-wheel vvp-wheel-open';tab.className='vvp-wheel-tab';root.focus({preventScroll:true});ga('vv_wheel_open');}
  function close(){root.className='vvp-wheel';tab.className='vvp-wheel-tab vvp-wheel-open';}
  function pick(){var r=Math.random()*100,i=0;while(i<PRIZES.length-1&&r>=PRIZES[i].p){r-=PRIZES[i].p;i++;}return i;}
  function result(p){
    busy=false;go.style.cursor='pointer';foot.textContent='';
    line('won',13,foot,'恭喜抽中');line(p.id,25,foot,p.name);line(p.n,12,foot,p.note);
    var row=el('div','',foot);
    var b=el('button','vvp-wheel-b',row);txt('claim',15,b,'領取優惠券');
    b.addEventListener('click',function(){ga('vv_wheel_claim',p.id);b.textContent='';txt('test',14,b,'測試版，不會發券');});
    var r=el('button','vvp-wheel-r',row);txt('again',12,r,'再轉一次（測試用）');r.addEventListener('click',spin);
    ga('vv_wheel_result',p.id);
  }
  function spin(){
    if(busy)return;busy=true;go.style.cursor='default';
    foot.textContent='';line('spinning',22,foot,'轉動中');
    var i=pick(),k,start=-PRIZES[0].p*1.8;
    for(k=0;k<i;k++)start+=PRIZES[k].p*3.6;
    var a=start+PRIZES[i].p*3.6*(.15+Math.random()*.7);
    var calm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
    var next=Math.ceil(deg/360)*360+(calm?360:2160)-a,ms=calm?10:4800;
    disc.style.transition='transform '+ms+'ms cubic-bezier(.12,.72,.12,1)';
    disc.style.transform='rotate('+next+'deg)';deg=next;last=PRIZES[i];
    root.setAttribute('data-prize',last.id);root.setAttribute('data-deg',next);
    ga('vv_wheel_spin');
    setTimeout(function(){result(last);},ms+150);
  }
  go.addEventListener('click',spin);x.addEventListener('click',close);tab.addEventListener('click',open);
  root.addEventListener('click',function(e){if(e.target===root)close();});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&root.className.indexOf('open')>0)close();});
  document.body.appendChild(root);document.body.appendChild(tab);idle();open();
})();
