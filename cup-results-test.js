/* TEST ONLY (pink preview): HerStyleVault Cup Results button + pop-up on the HerStyleSuite page.
   Shows the two finalists only (winner + runner-up); everyone else is tagged on Instagram. Sample names and looks. Not for the live site. */
(function(){
  var P='#D8329A',PD='#8E1B66',WALL='#FFE0F0',INK='#3A1330',SOFT='#7A2C62',GOLD='#FF8CCB';
  var css='.cupbtn-wrap{display:flex;justify-content:center;margin:14px 0 0}'+
  '.tag{position:relative;display:inline-block;border:0;background:'+P+';padding:0;cursor:pointer;font:inherit;clip-path:polygon(15px 0,100% 0,100% 100%,15px 100%,0 50%);filter:drop-shadow(0 6px 8px rgba(120,30,90,.25))}'+
  '.tag .in{display:flex;align-items:center;gap:8px;margin:1.5px;padding:10px 18px 10px 28px;background:#FFFDFB;color:'+P+';font:700 11.5px/1 "Plus Jakarta Sans",system-ui,sans-serif;letter-spacing:.12em;text-transform:uppercase;clip-path:polygon(14px 0,100% 0,100% 100%,14px 100%,0 50%);white-space:nowrap;position:relative}'+
  '.tag .in:before{content:"";position:absolute;left:11px;top:50%;width:7px;height:7px;margin-top:-3.5px;border-radius:50%;border:1.5px solid '+P+';background:'+WALL+'}'+
  '.tag .in img{width:20px;height:auto}.tag.sm .in{padding:8px 14px 8px 24px;font-size:10.5px}'+
  '.cup-ov{position:fixed;inset:0;background:rgba(58,19,48,.55);display:none;align-items:center;justify-content:center;padding:14px;z-index:10000}.cup-ov.on{display:flex}'+
  '.cup-box{background:'+WALL+';background-image:radial-gradient(circle at 16px 16px,rgba(255,255,255,.62) 0 9px,transparent 10px),radial-gradient(circle at 44px 44px,rgba(255,255,255,.62) 0 9px,transparent 10px);background-size:56px 56px;border:2px solid '+P+';border-radius:18px;width:min(560px,100%);max-height:94vh;overflow:auto;padding:18px 16px;position:relative;text-align:center}'+
  '.cup-box .x{position:absolute;right:10px;top:8px;width:34px;height:34px;border-radius:50%;border:1.5px solid '+P+';background:#fff;color:'+P+';font-size:18px;cursor:pointer}'+
  '.cup-box .eyb{font:700 10.5px "Plus Jakarta Sans",sans-serif;letter-spacing:.2em;text-transform:uppercase;color:'+P+'}'+
  '.cup-box h3{font:600 2rem/1.05 "Cormorant Garamond",Georgia,serif;color:'+P+';margin:4px 0 12px}'+
  '.rc{background:#FFFDFB;border:1.5px solid '+P+';border-radius:14px;overflow:hidden;position:relative;text-align:center}.rc img.lk{width:100%;display:block;aspect-ratio:4/5;object-fit:cover}'+
  '.rc .b{padding:10px 12px 14px}.rc .n{font:600 1.3rem "Cormorant Garamond",Georgia,serif;color:'+INK+'}.rc .h{font-size:12px;color:'+SOFT+'}'+
  '.rc.win{max-width:300px;margin:0 auto 12px;box-shadow:inset 0 0 0 4px #fff,inset 0 0 0 5.5px '+GOLD+'}'+
  '.rc .rib{position:absolute;top:10px;left:50%;transform:translateX(-50%);background:'+P+';color:#FFF5FA;border:2px solid '+GOLD+';border-radius:999px;padding:5px 12px;font:700 10px "Plus Jakarta Sans",sans-serif;letter-spacing:.14em;text-transform:uppercase;white-space:nowrap;z-index:2}'+
  '.rc.run{max-width:210px;margin:0 auto}.cup-sub{font:700 10px "Plus Jakarta Sans",sans-serif;letter-spacing:.16em;text-transform:uppercase;color:'+P+';margin:6px 0 8px}.cup-fine{font-size:11px;color:'+SOFT+';margin-top:10px}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  var hand=document.querySelector('.lbk-hand');if(!hand)return;
  var wrap=document.createElement('div');wrap.className='cupbtn-wrap';
  wrap.innerHTML='<button class="tag" id="cupbtn" type="button"><span class="in"><img src="images/brand/icon-header.png" alt="">HerStyleVault Cup Results</span></button>';
  hand.after(wrap);
  var ov=document.createElement('div');ov.className='cup-ov';ov.id='cupov';ov.setAttribute('role','dialog');ov.setAttribute('aria-label','HerStyleVault Cup Results');
  ov.innerHTML='<div class="cup-box"><button class="x" type="button" aria-label="Close">×</button><div class="eyb">Girls Dinner Edition</div><h3>HerStyleVault Cup Results</h3>'+
  '<div class="rc win"><div class="rib">Cup Winner</div><img class="lk" src="images/wars/entry-12.jpg" alt="Sample winning look"><div class="b"><div class="n">Winner Name</div><div class="h">@winnerhandle</div><div style="margin-top:8px"><button class="tag sm" type="button"><span class="in">Shop this look</span></button></div><div class="cup-fine" style="margin-top:6px">Links may earn the stylist a commission.</div></div></div>'+
  '<div class="cup-sub">Runner-up</div><div class="rc run"><img class="lk" src="images/wars/entry-7.jpg" alt="Sample runner-up look"><div class="b"><div class="n">Runner-Up Name</div><div class="h">@handle2</div><div style="margin-top:8px"><button class="tag sm" type="button"><span class="in">Shop this look</span></button></div></div></div>'+
  '<div class="cup-fine">Sample names and looks. Everyone else is tagged on Instagram @herstylevault.official</div></div>';
  document.body.appendChild(ov);
  function close(){ov.classList.remove('on');document.body.style.overflow='';}
  document.getElementById('cupbtn').addEventListener('click',function(){ov.classList.add('on');document.body.style.overflow='hidden';});
  ov.addEventListener('click',function(e){if(e.target===ov||e.target.classList.contains('x'))close();});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});
})();
