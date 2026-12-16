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
  .sea-earn-title{font-size:13px;font-weight:800;color:#5b41ec}
  .sea-earn{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:54px;width:100%;text-align:left;border:2px solid #5b41ec;border-radius:14px;background:#f3f1ff;color:#211747;padding:8px 14px;font:400 14px 'Outfit',sans-serif;cursor:pointer}
  .sea-earn b,.sea-earn small{display:block}
  .sea-earn small{font-size:12px;margin-top:2px}
  .sea-earn>span:last-child{font-size:26px;font-weight:800;color:#5b41ec}
  .sea-btns{display:flex;gap:8px}
  .sea-btn{flex:1;min-height:46px;border:0;border-radius:12px;color:#fff;font:800 15px 'Outfit',sans-serif;cursor:pointer;background:#f47920;box-shadow:0 3px 0 #b9570f}
  .sea-btn.sea-soon{background:#a9a6bd;box-shadow:none;cursor:default}
  .sea-btn:disabled{opacity:.6}
  .sea-modal{position:fixed;inset:0;background:rgba(20,14,55,.6);z-index:400;display:flex;align-items:flex-end;justify-content:center}
  .sea-sheet{width:100%;max-width:430px;max-height:94vh;overflow-y:auto;background:#f6f5fc;border-radius:24px 24px 0 0;padding:16px;display:flex;flex-direction:column;gap:12px}
  .sea-head{display:flex;justify-content:space-between;align-items:center;font-size:20px;font-weight:800}
  .sea-x{width:44px;height:44px;border:0;border-radius:50%;background:#fff;font-size:18px;cursor:pointer}
  .sea-kinds{display:flex;gap:6px}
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

  function toast(text){
      const t=document.createElement('div');
      t.className='sea-toast';t.setAttribute('role','status');t.textContent=text;
      document.body.appendChild(t);setTimeout(()=>t.remove(),2800);
  }

  function levelOf(e){ let l=1; for(let i=1;i<LEVELS.length;i++) if(e>=LEVELS[i]) l=i+1; return l; }

  function render(){
    const el=document.getElementById('pet-card');
    if(!el)return;
    if(!last){el.innerHTML='';return;}
    const e=last.energy, lv=levelOf(e), next=LEVELS[lv], prev=LEVELS[lv-1], pet=last.pet;
    const pct=next?Math.round((e-prev)/(next-prev)*100):100;
    const name=pet?stEscapeHtml(pet.nickname||PET_META[pet.species].name):'';
    const picks=['fish','shark','octopus','jellyfish','manta'].map(k=>`<button type="button" class="sea-kind" data-pick="${k}"><span>${art(k,k==='shark'?1:0,0)}</span>${PET_META[k].name.replace('Hammerhead','Shark')}</button>`).join('');
    el.innerHTML=`<div class="sea-card">
      ${pet?`<div class="sea-top">
        <div class="sea-pet">${art(pet.species,pet.colour,pet.style)}</div>
        <div><div class="sea-name">${name}</div>
          <div style="font-size:13px;font-weight:700">${pet.nickname?PET_META[pet.species].name+' \u00B7 ':''}Level ${lv}</div>
          ${lv<3?'<span class="sea-shield">New player: protected until Level 3</span>':''}</div>
      </div>`:`<div class="sea-choose"><div class="sea-name">Tap to choose your Sea Buddy</div><div class="sea-kinds">${picks}</div></div>`}
      <div class="sea-body">
        <div class="sea-row"><span>⚡ Energy</span><span style="color:#5b41ec">${next?e+' / '+next+' to Level '+(lv+1):e+' (top level)'}</span></div>
        <div class="sea-bar" role="progressbar" aria-label="Energy" aria-valuenow="${e}" aria-valuemin="${prev}" aria-valuemax="${next||e}"><div style="width:${pct}%"></div></div>
        <div class="sea-earn-title">Earn energy now</div>
        <button type="button" class="sea-earn" data-go="cloze"><span><b>\u{1F4DD} Do a Cloze passage</b><small>New passage: 10 of 15 = +10, 8 of 15 = +5</small></span><span>\u203A</span></button>
        <button type="button" class="sea-earn" data-go="synthesis"><span><b>\u{1F504} Do a Synthesis set</b><small>4 of 5 = +1 attack card (you have ${last.cards})</small></span><span>\u203A</span></button>
        <button type="button" class="sea-earn" data-go="mistakes"><span><b>\u{1F6E0}\uFE0F Fix My Mistakes</b><small>Fix them all for one passage or set = +5</small></span><span>\u203A</span></button>
        <div class="sea-btns">
          ${pet?'<button type="button" class="sea-btn" id="sea-open">My Sea Buddy</button>':''}
        </div>
      </div></div>`;
    const open=document.getElementById('sea-open'); if(open)open.onclick=()=>openChooser();
    el.querySelectorAll('[data-go]').forEach(btn=>btn.onclick=()=>{
      const to=btn.dataset.go;
      if(to==='mistakes') showTab('mistakes'); else selectTopicById(to);
    });
    el.querySelectorAll('[data-pick]').forEach(btn=>btn.onclick=()=>openChooser(btn.dataset.pick));
  }

  async function refreshNow(){
    if(!currentUser){last=null;lastUser=null;render();return null;}
    const user=currentUser.id;
    if(user!==lastUser){last=null;lastUser=user;render();}
    try{
      const d=await sbFetch('rpc/my_game',{method:'POST',body:{}});
      if(!currentUser||currentUser.id!==user||!d)return null;
      if(last){
        const gains=[];
        if(d.energy>last.energy) gains.push('\u26A1 +'+(d.energy-last.energy)+' energy!');
        if(d.cards>last.cards) gains.push('\u{1F988} +'+(d.cards-last.cards)+' attack card!');
        if(gains.length) toast(gains.join('  '));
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
  function refresh(){ chain=chain.then(refreshNow,refreshNow); return chain; }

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
      <div class="sea-kinds">${['fish','shark','octopus','jellyfish','manta'].map(k=>`<button type="button" class="sea-kind${k===pick.species?' sea-on':''}" data-k="${k}"><span>${art(k,k==='shark'?1:0,0)}</span>${PET_META[k].name.replace('Hammerhead','Shark')}</button>`).join('')}</div>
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

  function box(text,button){
    return '<div class="sea-tip"><div>'+text+'</div>'+(button?'<button type="button" class="sea-btn" onclick="showTab(\'mistakes\')">'+button+' \u2192</button>':'')+'</div>';
  }

  async function clozeTip(before,r){
    if(!before) return '';
    const after=await refresh();
    if(!after) return '';
    const got=after.energy-before.energy, wrong=r.total-r.correct;
    if(r.redo){
      if(wrong>=8) return box('<b>Oops! Not fixed yet.</b> Get 8 of 15 to clear this passage. Read the explanations, then try again.','Back to My Mistakes');
      return got>0 ? box('<b>\u26A1 +'+got+' energy for fixing your mistakes!</b>') : '';
    }
    if(got>0) return box('<b>\u26A1 +'+got+' energy for your Sea Buddy!</b>'+(wrong&&r.firstTry?' Fix your mistakes to get <b>+5 more</b>.':''), wrong&&r.firstTry?'Fix my mistakes':'');
    if(r.firstTry) return box('<b>Oops! '+r.correct+' of '+r.total+', no energy yet.</b> You can still get <b>+5</b>: redo this passage in My Mistakes and get 8 of 15.','Fix it and earn +5');
    return box('<b>Oops! No energy this time.</b> You have done this passage before. Try a new one.');
  }

  async function setTip(ids,correct){
    const total=ids.length;
    if(total!==5 || correct===total) return '';
    let first=false;
    try{ first=(await attemptsFor('synthesis',ids)).length===total; }catch(e){ console.warn('first try check failed',e); }
    if(!first) return '';
    return box((correct>=4?'<b>You got an attack card!</b> ':'<b>Oops! No attack card this time</b> (you need 4 of 5). ')+'Fix your mistakes to get <b>+5 energy</b>.','Fix it and earn +5');
  }

  window.Game={firstTry, clozeTip, setTip, refresh, reset(){ last=null;lastUser=null;closeChooser();render(); }};
})();
