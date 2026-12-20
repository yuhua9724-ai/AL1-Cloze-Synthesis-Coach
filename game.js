// AL1 Ocean Game, step 1: Sea Buddy, pet card, energy and attack cards.
// Energy and cards are calculated by the database function my_game().
(function(){
  const LEVELS=[0,30,80,150,250,400];
  let last=null, lastUser=null, chain=Promise.resolve(), uid=0, pick=null;

  const css=`
  .sea-card{background:#fff;border:2px solid #00c7ca;border-radius:18px;overflow:hidden;margin-bottom:12px}
  .sea-top{display:flex;align-items:center;gap:12px;padding:10px 14px;background:linear-gradient(180deg,#4fc3e8,#1e7fb8);color:#fff}
  .sea-pet{width:120px;height:90px;flex:none;display:flex;align-items:center;justify-content:center;animation:seaSwim 2.6s ease-in-out infinite}
  @keyframes seaSwim{50%{transform:translateY(-5px)}}
  @media (prefers-reduced-motion:reduce){.sea-pet,.sea-toast{animation:none!important}}
  .sea-name{font-size:19px;font-weight:800}
  .sea-choose{padding:12px 10px;background:linear-gradient(180deg,#4fc3e8,#1e7fb8);color:#fff;text-align:center;display:flex;flex-direction:column;gap:10px}
  .sea-shield{display:inline-block;margin-top:6px;font-size:11px;font-weight:700;background:#ffe45c;color:#6b4a00;border-radius:99px;padding:3px 10px}
  .sea-body{padding:12px 14px;display:flex;flex-direction:column;gap:8px}
  .sea-row{display:flex;justify-content:space-between;gap:8px;font-size:14px;font-weight:800}
  .sea-bar{height:18px;border-radius:9px;background:#dcd8f3;overflow:hidden}
  .sea-bar div{height:100%;border-radius:9px;background:linear-gradient(90deg,#5b41ec,#9b7bff)}
  .sea-next{font-size:13px;line-height:1.5}
  .sea-earn-title{font-size:17px;font-weight:800;color:#4a1fc9;margin-top:4px}
  .sea-tiles{display:flex;gap:8px;padding-bottom:4px}
  .sea-tile{position:relative;flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;gap:6px;padding:12px 2px 10px;border:2px solid var(--edge);border-radius:18px;background:var(--bg);box-shadow:0 4px 0 var(--edge);font-family:'Outfit',sans-serif;color:#211747;cursor:pointer}
  .sea-tile:active{transform:translateY(3px);box-shadow:0 1px 0 var(--edge)}
  .sea-tile b{font-size:14px;font-weight:800;white-space:nowrap}
  .sea-pill{font-size:14px;font-weight:800;background:#ffe9a3;border-radius:99px;padding:3px 8px;white-space:nowrap}
  @media (max-width:360px){.sea-tiles{gap:5px}.sea-tile b{font-size:12px}.sea-pill{font-size:12px;padding:3px 5px}.sea-mood{width:64px!important}}
  .sea-count{position:absolute;top:-6px;right:-4px;background:#5b41ec;color:#fff;font-size:12px;font-weight:800;border-radius:99px;padding:2px 8px}
  .sea-btns{display:flex;gap:8px}
  .sea-btn{flex:1;min-height:46px;border:0;border-radius:12px;color:#fff;font:800 15px 'Outfit',sans-serif;cursor:pointer;background:#f47920;box-shadow:0 3px 0 #b9570f}
  .sea-btn.sea-soon{background:#a9a6bd;box-shadow:none;cursor:default}
  .sea-btn:disabled{opacity:.6}
  .sea-modal{position:fixed;inset:0;background:rgba(20,14,55,.6);z-index:400;display:flex;align-items:flex-end;justify-content:center}
  .sea-sheet{width:100%;max-width:430px;max-height:94vh;overflow-y:auto;background:#f6f5fc;border-radius:24px 24px 0 0;padding:16px;display:flex;flex-direction:column;gap:12px}
  .sea-head{display:flex;justify-content:space-between;align-items:center;font-size:20px;font-weight:800}
  .sea-x{width:44px;height:44px;border:0;border-radius:50%;background:#fff;font-size:18px;cursor:pointer}
  .sea-kinds{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
  .sea-kind{flex:1;min-width:0;height:84px;background:#fff;border:3px solid #e8e5f0;border-radius:14px;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font:800 11px 'Outfit',sans-serif;color:#211747;padding:2px}
  .sea-kind span{width:54px;height:44px;display:flex;background:#2a93c9;border-radius:10px;padding:3px}
  .sea-on{border-color:#5b41ec!important}
  .sea-view{height:150px;flex:none;border-radius:20px;background:linear-gradient(180deg,#4fc3e8,#1e7fb8);display:flex;align-items:center;justify-content:center;padding:12px}
  .sea-view>*{max-width:260px;max-height:130px}
  .sea-sw{display:flex;justify-content:space-around}
  .sea-dot{width:44px;height:44px;border-radius:50%;border:4px solid #fff;cursor:pointer;box-shadow:0 0 0 1px #d9d6ea}
  .sea-dot.sea-on{border-color:#211747!important}
  .sea-style{flex:1;min-height:46px;border:3px solid #e8e5f0;border-radius:12px;background:#fff;font:600 13px 'Outfit',sans-serif;color:#211747;cursor:pointer}
  .sea-tip{background:#fff4e8;border:2px solid #f47920;border-radius:14px;padding:12px 14px;margin:0 0 14px;font-size:14px;line-height:1.5;color:#211747;display:flex;flex-direction:column;gap:10px}
  .sea-tip .sea-btn{flex:none}
  .sea-tip{animation:seaBounce .5s ease-out}
  @keyframes seaBounce{0%{opacity:0;transform:scale(.85)}70%{transform:scale(1.03)}}
  .sea-say{display:flex;align-items:center;gap:10px;font-size:17px}
  .sea-say>div{flex:1}
  .sea-mood{position:relative;width:84px;height:66px;flex:none;display:flex;align-items:center;justify-content:center}
  .sea-mood.sad{animation:seaSad 1.2s ease-in-out 2;transform:rotate(-8deg)}
  .sea-mood.happy{animation:seaJump .7s ease-in-out 3}
  .sea-mood i{position:absolute;top:-4px;right:0;font-style:normal;font-size:20px}
  @keyframes seaSad{0%,100%{transform:rotate(-8deg)}30%{transform:rotate(6deg)}60%{transform:rotate(-14deg)}}
  @keyframes seaJump{50%{transform:translateY(-12px) scale(1.08)}}
  .sea-mute{align-self:flex-start;width:40px;height:40px;flex:none;border:0;border-radius:50%;background:#fff;font-size:18px;cursor:pointer}
  .sea-breathe{animation:seaBreathe 1.6s ease-in-out infinite}
  @keyframes seaBreathe{0%,100%{transform:scale(.97);box-shadow:0 3px 0 #b9570f,0 0 0 0 rgba(244,121,32,.6)}50%{transform:scale(1.02);box-shadow:0 3px 0 #b9570f,0 0 0 10px rgba(244,121,32,0)}}
  @media (prefers-reduced-motion:reduce){.sea-tip,.sea-mood{animation:none!important}.sea-breathe{animation:none;box-shadow:0 0 0 5px rgba(244,121,32,.35)}}
  .sea-label{font-size:13px;font-weight:800}
  .sea-nick{min-height:48px;border:3px solid #e8e5f0;border-radius:12px;padding:0 14px;font:700 16px 'Outfit',sans-serif;color:#211747;background:#fff}
  .sea-err{color:#be123c;font-size:13px;text-align:center}
  .sea-toast{position:fixed;left:50%;top:84px;transform:translateX(-50%);z-index:500;background:#f47920;color:#fff;font-weight:800;font-size:17px;border-radius:99px;padding:10px 22px;white-space:nowrap;box-shadow:0 6px 20px rgba(0,0,0,.25);animation:seaPop .35s ease-out}
  @keyframes seaPop{from{opacity:0;transform:translateX(-50%) scale(.6)}}`;
  document.head.insertAdjacentHTML('beforeend','<style>'+css+'</style>');

  // 每张图给不同的 id，避免同一页两张图的裁切互相串用
  function art(species,colour,style){
    const meta=PET_META[species];
    if(!meta)return '';
    const s=meta.styles.length?style:0;
    let h=PET_ART[species+'-'+colour+'-'+s]||PET_ART[species+'-0-0']||'';
    const n=++uid;
    h=h.replace(/id="([^"]+)"/g,'id="$1_'+n+'"').replace(/url\(#([^)]+)\)/g,'url(#$1_'+n+')');
    return h.replace(/width="\d+" height="\d+"/,'width="100%" height="100%"');
  }

  // 音效用浏览器直接合成，不需要音频文件。浏览器规定要先有点击，才能出声
  let ac=null, lastSound=0;
  const muted=()=>{ try{ return localStorage.getItem('sea-mute')==='1'; }catch(e){ return false; } };
  function unlock(){
    try{ ac=ac||new (window.AudioContext||window.webkitAudioContext)(); if(ac.state==='suspended')ac.resume(); }catch(e){}
  }
  document.addEventListener('pointerdown',unlock,true);
  document.addEventListener('keydown',unlock,true);
  function play(kind){
    if(!ac||muted()||Date.now()-lastSound<1200)return;
    lastSound=Date.now();
    const notes={energy:[392,523,659,784,1047,784,1047,1319],win:[523,659,784,1047],soft:[440,370]}[kind];
    const step=kind==='soft'?.18:.09;
    notes.forEach((f,i)=>{
      const o=ac.createOscillator(), g=ac.createGain(), t=ac.currentTime+i*step;
      o.type='sine';o.frequency.value=f;
      g.gain.setValueAtTime(.0001,t);
      g.gain.exponentialRampToValueAtTime(.18,t+.02);
      g.gain.exponentialRampToValueAtTime(.0001,t+.35);
      o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+.4);
    });
  }
  // 攻击音效：低吼和咬合，同样用浏览器合成
  function sfx(kind){
    if(!ac||muted())return;
    const t=ac.currentTime;
    const tone=(type,from,to,at,len,vol)=>{ const o=ac.createOscillator(), g=ac.createGain(); o.type=type; o.frequency.setValueAtTime(from,t+at); o.frequency.exponentialRampToValueAtTime(to,t+at+len); g.gain.setValueAtTime(.0001,t+at); g.gain.exponentialRampToValueAtTime(vol,t+at+.03); g.gain.exponentialRampToValueAtTime(.0001,t+at+len); o.connect(g); g.connect(ac.destination); o.start(t+at); o.stop(t+at+len+.02); return g; };
    const noise=(at,len,vol,freq)=>{ const n=Math.floor(ac.sampleRate*len), buf=ac.createBuffer(1,n,ac.sampleRate), d=buf.getChannelData(0); for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n); const s=ac.createBufferSource(), f=ac.createBiquadFilter(), g=ac.createGain(); s.buffer=buf; f.type='lowpass'; f.frequency.value=freq; g.gain.value=vol; s.connect(f); f.connect(g); g.connect(ac.destination); s.start(t+at); };
    if(kind==='roar'){
      const g=tone('sawtooth',190,75,0,.75,.22); tone('square',97,52,0,.75,.1); noise(0,.7,.18,700);
      const lfo=ac.createOscillator(), amp=ac.createGain(); lfo.frequency.value=26; amp.gain.value=.11; lfo.connect(amp); amp.connect(g.gain); lfo.start(t); lfo.stop(t+.75);
    }else if(kind==='rumble'){
      // 低沉的鲨鱼声：像海底深处传来的闷响，一下一下逼近
      tone('sine',66,34,0,2.6,.5); tone('sawtooth',92,44,0,2.4,.13); noise(0,2.4,.2,150);
      [.1,.85,1.6].forEach((at,i)=>{ tone('sine',74-i*6,30,at,.55,.55); noise(at,.35,.28,240); });
    }else if(kind==='beep'){
      [[880,0],[1320,.09],[660,.18]].forEach(([f,at])=>tone('square',f,f*1.02,at,.08,.07));
    }else if(kind==='boom'){
      noise(0,.7,.8,1400); tone('sine',120,30,0,.7,.6); tone('sawtooth',260,40,0,.45,.2); tone('square',880,440,.08,.2,.08);
    }else if(kind==='zoom'){
      for(let i=0;i<6;i++){ tone('sine',320,980,i*.48,.18,.12); noise(i*.48,.3,.12,1800); }
    }else{ noise(0,.22,.55,2600); tone('sine',150,45,0,.3,.45); tone('square',1250,820,.04,.12,.09); tone('square',930,610,.13,.14,.07); }
  }

  // 海洋背景声：只在海洋页响。海浪（慢慢涨落的低频水声）、偶尔冒出的小气泡、一段很轻的五声音阶小调。
  // 全部用浏览器合成，不用音频文件；静音按钮一关就停；切到别的标签页会暂停
  let amb=null, wantAmb=false;
  function ambStart(){
    if(!ac||muted()||amb||!wantAmb) return;
    if(ac.state==='suspended') ac.resume();
    const t0=ac.currentTime, master=ac.createGain(), nodes=[], timers=[];
    master.gain.setValueAtTime(.0001,t0); master.gain.exponentialRampToValueAtTime(1,t0+3); master.connect(ac.destination);
    const n=ac.sampleRate*6, buf=ac.createBuffer(1,n,ac.sampleRate), data=buf.getChannelData(0); let last=0;
    for(let i=0;i<n;i++){ last=(last+.02*(Math.random()*2-1))/1.02; data[i]=last*3.2; }
    const src=ac.createBufferSource(); src.buffer=buf; src.loop=true;
    const lp=ac.createBiquadFilter(); lp.type='lowpass'; lp.frequency.value=480;
    const wave=ac.createGain(); wave.gain.value=.17;
    const lfo=ac.createOscillator(), la=ac.createGain(); lfo.frequency.value=.1; la.gain.value=.1; lfo.connect(la); la.connect(wave.gain);
    const lfo2=ac.createOscillator(), lb=ac.createGain(); lfo2.frequency.value=.1; lb.gain.value=260; lfo2.connect(lb); lb.connect(lp.frequency);
    src.connect(lp); lp.connect(wave); wave.connect(master);
    [src,lfo,lfo2].forEach(x=>{ x.start(t0); nodes.push(x); });
    const note=(f,at,len,vol,type)=>{ const t=ac.currentTime+at, o=ac.createOscillator(), g2=ac.createGain(); o.type=type||'sine'; o.frequency.value=f; g2.gain.setValueAtTime(.0001,t); g2.gain.exponentialRampToValueAtTime(vol,t+Math.min(.08,len/4)); g2.gain.exponentialRampToValueAtTime(.0001,t+len); o.connect(g2); g2.connect(master); o.start(t); o.stop(t+len+.05); };
    const PENT=[261.63,293.66,329.63,392,440,523.25], PADS=[[130.81,196],[110,164.81],[98,146.83],[130.81,196]];
    let pad=0, bar=0;
    const tune=()=>{
      if(!amb) return;
      if(bar%5===0){ PADS[pad%PADS.length].forEach(f=>note(f,0,9,.022,'triangle')); pad++; }
      bar++;
      note(PENT[Math.floor(Math.random()*PENT.length)],0,2.4,.04);
      if(Math.random()<.35) note(PENT[Math.floor(Math.random()*PENT.length)]*2,.9,1.8,.018);
      timers.push(setTimeout(tune,1900+Math.random()*1500));
    };
    const bubbles=()=>{
      if(!amb) return;
      const k=1+Math.floor(Math.random()*3);
      for(let i=0;i<k;i++){ const f=520+Math.random()*500; const t=ac.currentTime+i*.14, o=ac.createOscillator(), g2=ac.createGain(); o.frequency.setValueAtTime(f,t); o.frequency.exponentialRampToValueAtTime(f*1.7,t+.11); g2.gain.setValueAtTime(.0001,t); g2.gain.exponentialRampToValueAtTime(.035,t+.02); g2.gain.exponentialRampToValueAtTime(.0001,t+.14); o.connect(g2); g2.connect(master); o.start(t); o.stop(t+.18); }
      timers.push(setTimeout(bubbles,3500+Math.random()*5000));
    };
    amb={master,nodes,timers};
    timers.push(setTimeout(tune,1200)); timers.push(setTimeout(bubbles,2500));
  }
  function ambStop(){
    const a=amb; if(!a) return; amb=null;
    a.timers.forEach(clearTimeout);
    try{ const t=ac.currentTime; a.master.gain.cancelScheduledValues(t); a.master.gain.setValueAtTime(Math.max(a.master.gain.value,.0001),t); a.master.gain.exponentialRampToValueAtTime(.0001,t+.8); }catch(e){}
    setTimeout(()=>{ a.nodes.forEach(x=>{ try{x.stop();}catch(e){} }); try{a.master.disconnect();}catch(e){} },1000);
  }
  function ambient(on){ wantAmb=!!on; if(on) ambStart(); else ambStop(); }
  document.addEventListener('visibilitychange',()=>{ if(document.hidden) ambStop(); else if(wantAmb) ambStart(); });
  // 第一次点击才解锁声音：页面是点进去的，但保险起见，解锁后补开
  document.addEventListener('pointerdown',()=>{ if(wantAmb&&!amb) setTimeout(ambStart,50); },true);
  function toggleMute(btn){
    const m=!muted();
    try{ localStorage.setItem('sea-mute',m?'1':'0'); }catch(e){}
    if(m) ambStop(); else if(wantAmb) ambStart();
    document.querySelectorAll('.sea-mute').forEach(b=>{b.textContent=m?'\u{1F507}':'\u{1F50A}';b.setAttribute('aria-label',m?'Turn sound on':'Turn sound off');});
  }

  const svg='<svg width="50" height="50" viewBox="0 0 48 48" aria-hidden="true">';
  const ICON={
    cloze:svg+'<path d="M4 11 C12 8 19 9 24 14 C29 9 36 8 44 11 V38 C36 35 29 36 24 41 C19 36 12 35 4 38 Z" fill="#fff" stroke="#5b41ec" stroke-width="3" stroke-linejoin="round"/><path d="M24 14 V41 M9 18 h10 M9 24 h10 M9 30 h10 M29 18 h10 M29 24 h10" stroke="#8f7cf5" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>',
    st:svg+'<rect x="7" y="9" width="23" height="32" rx="5" transform="rotate(-12 18 25)" fill="#8f7cf5"/><rect x="17" y="7" width="23" height="33" rx="5" transform="rotate(8 28 23)" fill="#5b41ec"/><path d="M31 13 L23 26 h6 L27 35 L36 21 h-6 Z" fill="#ffd23f"/></svg>',
    fix:svg+'<rect x="8" y="5" width="28" height="36" rx="6" fill="#fff" stroke="#0f8a6a" stroke-width="3"/><path d="M15 15 h14 M15 23 h10" stroke="#0f8a6a" stroke-width="3" stroke-linecap="round"/><circle cx="33" cy="34" r="11" fill="#1faa7f"/><path d="M28 34 l4 4 l7 -8" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };
  function tile(go,bg,edge,icon,name,pill,label,extra){
    return `<button type="button" class="sea-tile" data-go="${go}" aria-label="${label}" style="--bg:${bg};--edge:${edge}">${icon}<b>${name}</b><span class="sea-pill">${pill}</span>${extra||''}</button>`;
  }

  function toast(text,sound){
      play(sound||'win');
      const t=document.createElement('div');
      t.className='sea-toast';t.setAttribute('role','status');t.textContent=text;
      document.body.appendChild(t);setTimeout(()=>t.remove(),2800);
  }

  function levelOf(e){ let l=1; for(let i=1;i<LEVELS.length;i++) if(e>=LEVELS[i]) l=i+1; return l; }

  // 普通鲨鱼要等数据库升级后才能选
  const kinds=()=>['fish','shark'].concat(last&&last.ocean&&PET_META.reefshark?['reefshark']:[],['octopus','jellyfish','manta']);
  const kindName=k=>k==='shark'?'Hammer':PET_META[k].name;
  function render(){
    const el=document.getElementById('pet-card');
    if(!el)return;
    if(!last){el.innerHTML='';return;}
    const e=last.energy, lv=levelOf(e), next=LEVELS[lv], prev=LEVELS[lv-1], pet=last.pet;
    const pct=next?Math.round((e-prev)/(next-prev)*100):100;
    const name=pet?stEscapeHtml(pet.nickname||PET_META[pet.species].name):'';
    const picks=kinds().map(k=>`<button type="button" class="sea-kind" data-pick="${k}"><span>${art(k,k==='shark'?1:0,0)}</span>${kindName(k)}</button>`).join('');
    el.innerHTML=`<div class="sea-card">
      ${pet?`<div class="sea-top">
        <div class="sea-pet">${art(pet.species,pet.colour,pet.style)}</div>
        <div><div class="sea-name">${name}</div>
          <div style="font-size:13px;font-weight:700">${pet.nickname?PET_META[pet.species].name+' \u00B7 ':''}Level ${lv}</div>
          ${lv<3?'<span class="sea-shield">New player: protected until Level 3</span>':''}</div>
      </div>`:`<div class="sea-choose"><div class="sea-name">Tap to choose your Sea Buddy</div><div class="sea-kinds">${picks}</div></div>`}
      <div class="sea-body">
        ${last.hurt?`<div class="sea-tip" style="margin:0"><div><b>${last.hurt.by_species==='octopus'?'Yuck! '+stEscapeHtml(last.hurt.by)+' squirted ink on you.':'Ouch! '+stEscapeHtml(last.hurt.by)+' bit you.'}</b>${(last.hurt.note!=null&&(window.OceanNotes||[])[last.hurt.note])?' \u{1F4AC} \u201C'+window.OceanNotes[last.hurt.note]+'\u201D \u2014':''} Get 5 right to heal: ${last.hurt.done} / 5</div><button type="button" class="sea-btn sea-breathe" id="sea-repair" style="width:100%">\u{1F527} Repair at the pump</button><div id="sea-repair-pick" style="display:none"><div style="font-size:13px;text-align:center;margin:2px 0 6px"><b>Pick a pump:</b></div><div style="display:flex;gap:8px"><button type="button" class="sea-btn" data-go="cloze" style="flex:1">Cloze</button><button type="button" class="sea-btn" data-go="synthesis" style="flex:1">S&amp;T</button></div></div></div>`:''}
        <div class="sea-row"><span>⚡ Energy</span><span style="color:#5b41ec">${next?e+' / '+next+' to Level '+(lv+1):e+' (top level)'}</span></div>
        <div class="sea-bar" role="progressbar" aria-label="Energy" aria-valuenow="${e}" aria-valuemin="${prev}" aria-valuemax="${next||e}"><div style="width:${pct}%"></div></div>
        <div class="sea-earn-title">Earn Rewards</div>
        <div class="sea-tiles">
          ${tile('cloze','#f1edff','#cfc4fb',ICON.cloze,'Cloze','\u26A1+5\u201310','Cloze: earn 5 to 10 energy')}
          ${tile('synthesis','#e6f2ff','#bcdcfb',ICON.st,'S&amp;T','\u{1F0CF} +1 Card','Synthesis: earn 1 attack card, you have '+last.cards,last.cards?`<span class="sea-count">\u00D7${last.cards}</span>`:'')}
          ${tile('mistakes','#e3f7ef','#b4e6d3',ICON.fix,'Fix Mistakes','\u26A1+5','Fix mistakes: earn 5 energy')}
        </div>
        <div class="sea-btns">
          ${pet?'<button type="button" class="sea-btn" id="sea-open">My Sea Buddy</button>':''}
          ${pet&&last.ocean?'<button type="button" class="sea-btn" id="sea-ocean" style="background:#1e7fb8;box-shadow:0 3px 0 #135a85">\u{1F30A} Visit my ocean</button>':''}
        </div>
      </div></div>`;
    const open=document.getElementById('sea-open'); if(open)open.onclick=()=>openChooser();
    const sea=document.getElementById('sea-ocean'); if(sea)sea.onclick=()=>Ocean.open();
    el.querySelectorAll('[data-go]').forEach(btn=>btn.onclick=()=>{
      const to=btn.dataset.go;
      if(to==='mistakes') showTab('mistakes'); else selectTopicById(to);
    });
    const rp=el.querySelector('#sea-repair'); if(rp) rp.onclick=()=>{ const pick=el.querySelector('#sea-repair-pick'); pick.style.display='block'; rp.classList.remove('sea-breathe'); };
    el.querySelectorAll('[data-pick]').forEach(btn=>btn.onclick=()=>openChooser(btn.dataset.pick));
  }

  // quiet：S&T 练习交卷时用。S&T 首次作答不给能量，之前攒下的分数不能在这时播报，不然做错也像得了分
  async function refreshNow(quiet){
    if(!currentUser){last=null;lastUser=null;render();return null;}
    const user=currentUser.id;
    if(user!==lastUser){last=null;lastUser=user;render();}
    try{
      let d=null;
      try{ try{ d=await sbFetch('rpc/ocean_state_v2',{method:'POST',body:{}}); }catch(e2){ d=await sbFetch('rpc/ocean_state',{method:'POST',body:{}}); } if(d) d.ocean=true; }
      catch(e){ console.warn('ocean not ready',e); d=await sbFetch('rpc/my_game',{method:'POST',body:{}}); }
      if(!currentUser||currentUser.id!==user||!d)return null;
      if(last){
        const gains=[];
        const tell=d.energy>last.energy && (!quiet || (!!last.hurt&&!d.hurt));
        if(tell) gains.push('\u26A1 +'+(d.energy-last.energy)+' energy arrived!');
        if(d.cards>last.cards) gains.push('\u{1F988} +'+(d.cards-last.cards)+' attack card!');
        if(gains.length) toast(gains.join('  '), tell?'energy':'win');
      }
      if(d.pet){
        try{
          const r=await sbFetch('game_pets?select=nickname&user_id=eq.'+user);
          d.pet.nickname=(r&&r[0]&&r[0].nickname)||'';
        }catch(e){ console.warn('buddy name failed',e); }
        if(!currentUser||currentUser.id!==user)return null;
      }
      last=d;render();
      return d;
    }catch(e){ console.warn('game failed',e); return null; }
  }
  // 排队执行，避免同时刷新两次弹出两次提示
  function refresh(quiet){ const run=()=>refreshNow(quiet===true); chain=chain.then(run,run); return chain; }

  function openChooser(kind){
    const p=last&&last.pet;
    pick={species:p?p.species:(kind||'shark'),colour:p?p.colour:((kind||'shark')==='shark'?1:0),style:p?p.style:0,name:(p&&p.nickname)||''};
    const m=document.createElement('div');
    m.className='sea-modal';m.id='sea-modal';
    document.body.appendChild(m);
    drawChooser();
  }
  function closeChooser(){ const m=document.getElementById('sea-modal'); if(m)m.remove(); }
  function drawChooser(){
    const m=document.getElementById('sea-modal'); if(!m)return;
    const meta=PET_META[pick.species];
    const old=m.querySelector('.sea-sheet'), top=old?old.scrollTop:0;
    m.innerHTML=`<div class="sea-sheet" role="dialog" aria-label="My Sea Buddy">
      <div class="sea-head"><span>My Sea Buddy</span><button type="button" class="sea-x" aria-label="Close">✕</button></div>
      <div class="sea-kinds">${kinds().map(k=>`<button type="button" class="sea-kind${k===pick.species?' sea-on':''}" data-k="${k}"><span>${art(k,k==='shark'?1:0,0)}</span>${kindName(k)}</button>`).join('')}</div>
      <div class="sea-view">${art(pick.species,pick.colour,pick.style)}</div>
      <label class="sea-label" for="sea-nick">Name your buddy</label>
      <input id="sea-nick" class="sea-nick" maxlength="12" autocomplete="off" placeholder="${meta.name}" value="${stEscapeHtml(pick.name)}">
      <div class="sea-sw">${meta.colours.map((c,i)=>`<button type="button" class="sea-dot${i===pick.colour?' sea-on':''}" data-c="${i}" aria-label="${c[0]}" style="background:${c[1]}"></button>`).join('')}</div>
      ${meta.styles.length?`<div class="sea-btns">${meta.styles.map((s,i)=>`<button type="button" class="sea-style${i===pick.style?' sea-on':''}" data-s="${i}">${s}</button>`).join('')}</div>`:''}
      <div class="sea-err" id="sea-err" role="alert"></div>
      <div class="sea-btns"><button type="button" class="sea-btn" id="sea-save" style="background:#5b41ec;box-shadow:0 3px 0 #3d28b8">This is my Sea Buddy</button></div>
    </div>`;
    m.querySelector('.sea-sheet').scrollTop=top;
    m.querySelector('.sea-x').onclick=closeChooser;
    m.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{pick={species:b.dataset.k,colour:pick.colour,style:0,name:pick.name};drawChooser();});
    m.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{pick.colour=+b.dataset.c;drawChooser();});
    m.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{pick.style=+b.dataset.s;drawChooser();});
    document.getElementById('sea-nick').oninput=e=>{pick.name=e.target.value;};
    document.getElementById('sea-save').onclick=save;
  }
  async function save(){
    const btn=document.getElementById('sea-save');
    const nick=pick.name.trim().replace(/\s+/g,' ');
    if(nick && !/^[\p{L}\p{N} '_-]{1,12}$/u.test(nick)){
      document.getElementById('sea-err').textContent='Use letters and numbers only, up to 12.';
      return;
    }
    btn.disabled=true;
    try{
      await sbFetch('game_pets?on_conflict=user_id',{method:'POST',prefer:'resolution=merge-duplicates,return=minimal',
        body:{user_id:currentUser.id,species:pick.species,colour:pick.colour,style:pick.style,nickname:nick||null,updated_at:new Date().toISOString()}});
      closeChooser();
      await refresh();
    }catch(e){
      console.warn('save buddy failed',e);
      btn.disabled=false;
      document.getElementById('sea-err').textContent='Could not save. Please try again.';
    }
  }

  // 这些题是不是第一次做（交卷前查 cloze；S&T 做完后查，应该刚好每题一条）
  async function attemptsFor(type,ids){
    return sbFetch('attempts?select=source_id&user_id=eq.'+currentUser.id+'&question_type=eq.'+type+'&source_id=in.('+ids.join(',')+')');
  }
  async function firstTry(type,ids){
    try{ return (await attemptsFor(type,ids)).length===0; }catch(e){ console.warn('first try check failed',e); return false; }
  }

  function box(mood,text,button){
    play(mood==='happy'?'win':'soft');
    const p=last&&last.pet, m=muted();
    const buddy=p?`<div class="sea-mood ${mood}" aria-hidden="true">${art(p.species,p.colour,p.style)}<i>${mood==='happy'?'\u2728':'\u{1F4A7}'}</i></div>`:'';
    return `<div class="sea-tip"><div class="sea-say">${buddy}<div>${text}</div><button type="button" class="sea-mute" aria-label="${m?'Turn sound on':'Turn sound off'}" onclick="Game.toggleMute()">${m?'\u{1F507}':'\u{1F50A}'}</button></div>`
      +(button?`<button type="button" class="sea-btn sea-breathe" onclick="showTab('mistakes')">${button} \u2192</button>`:'')+'</div>';
  }

  async function clozeTip(before,r){
    if(!before) return '';
    const after=await refresh();
    if(!after) return '';
    const got=after.energy-before.energy, wrong=r.total-r.correct;
    if(r.redo){
      if(r.correct*15<12*r.total) return box('sad','<b>Not fixed yet.</b> Get 12 of 15 to clear it.','Try again');
      return got>0 ? box('happy','<b>\u26A1 +'+got+' energy arrived! Well done!</b>') : '';
    }
    if(got>0) return box('happy','<b>\u26A1 +'+got+' energy!</b>', wrong&&r.firstTry?'Fix it for +5 more':'');
    if(r.firstTry) return box('sad','<b>Oops! '+r.correct+' of '+r.total+'.</b> Get 12 in My Mistakes for +5!','Fix it and earn +5');
    return box('sad','<b>No energy this time.</b> Try a new passage!');
  }

  async function setTip(ids,correct){
    const total=ids.length;
    if(total!==5) return '';
    await refresh(true);
    if(correct===total) return '';
    let first=false;
    try{ first=(await attemptsFor('synthesis',ids)).length===total; }catch(e){ console.warn('first try check failed',e); }
    if(!first) return '';
    return correct>=4
      ? box('happy','<b>\u{1F0CF} You got an attack card!</b>','Fix it and earn +5')
      : box('sad','<b>Oops! '+correct+' of 5.</b> You need 4 for a card.','Fix it and earn +5');
  }

  // 给海洋页面用的工具
  const kit={ambient,sfx,muted,art,play,toast,levelOf,LEVELS,refresh,tile,ICON,data:()=>last,
    set(state){ const nick=last&&last.pet&&last.pet.nickname; state.ocean=true; if(state.pet)state.pet.nickname=nick||state.pet.nickname||''; last=state; render(); }};
  window.Game={firstTry, clozeTip, setTip, refresh, toggleMute, kit, reset(){ last=null;lastUser=null;closeChooser();if(window.Ocean)Ocean.close();render(); }};
})();
