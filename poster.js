// AL1 Cloze Hunter — 海报图片生成（管理员每日导出用）
// 画成一张浅色底的图片，可以直接发微信。用 canvas 画，不依赖别的库。
//   Poster.checkin({date, items:[{name, cloze, sets, pet}]})        → canvas
//   Poster.top20({date, rows:[{rank,name,score,level,petName,pet}]}) → canvas
// pet = {species, colour, style} 或 null（没选宠物）
(function(){
  const W=1080, SCALE=2;
  const PURPLE='#5b41ec', TEAL='#00a7aa', INK='#26264a', DIM='#6b6b8a';
  const FONT="'Outfit','PingFang SC','Microsoft YaHei','Noto Sans SC',sans-serif";

  // ── 小工具 ────────────────────────────────────────────────
  function rr(ctx,x,y,w,h,r){ ctx.beginPath(); ctx.moveTo(x+r,y); ctx.arcTo(x+w,y,x+w,y+h,r); ctx.arcTo(x+w,y+h,x,y+h,r); ctx.arcTo(x,y+h,x,y,r); ctx.arcTo(x,y,x+w,y,r); ctx.closePath(); }
  function font(ctx,size,weight){ ctx.font=`${weight||700} ${size}px ${FONT}`; }
  function fit(ctx,text,maxW){
    text=String(text==null?'':text); if(ctx.measureText(text).width<=maxW) return text;
    while(text.length>1 && ctx.measureText(text+'…').width>maxW) text=text.slice(0,-1);
    return text+'…';
  }
  function text(ctx,t,x,y,size,color,opt){
    opt=opt||{}; font(ctx,size,opt.weight); ctx.fillStyle=color; ctx.textAlign=opt.align||'left'; ctx.textBaseline=opt.base||'alphabetic';
    ctx.fillText(opt.maxW?fit(ctx,t,opt.maxW):t,x,y);
  }
  function pill(ctx,label,x,y,h,bg,fg,size){
    font(ctx,size,700); const w=ctx.measureText(label).width+h*0.9;
    rr(ctx,x,y,w,h,h/2); ctx.fillStyle=bg; ctx.fill();
    ctx.fillStyle=fg; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText(label,x+w/2,y+h/2+1);
    return w;
  }
  function check(ctx,cx,cy,r,bg){
    ctx.beginPath(); ctx.arc(cx,cy,r,0,Math.PI*2); ctx.fillStyle=bg; ctx.fill();
    ctx.strokeStyle='#fff'; ctx.lineWidth=r*0.24; ctx.lineCap='round'; ctx.lineJoin='round';
    ctx.beginPath(); ctx.moveTo(cx-r*0.42,cy+r*0.02); ctx.lineTo(cx-r*0.1,cy+r*0.34); ctx.lineTo(cx+r*0.46,cy-r*0.3); ctx.stroke();
  }

  // ── 宠物图：PET_ART 里是 svg 字符串（魔鬼鱼是 <img>），转成能画的图片 ──
  const imgCache={};
  function petSource(p){
    if(!p||!p.species||!window.PET_META||!PET_META[p.species]) return null;
    const meta=PET_META[p.species], s=(meta.styles&&meta.styles.length)?(p.style||0):0;
    let h=PET_ART[p.species+'-'+p.colour+'-'+s]||PET_ART[p.species+'-0-0']||'';
    if(!h) return null;
    const m=h.match(/<img[^>]*src="([^"]+)"/); if(m) return m[1];
    if(h.indexOf('xmlns=')<0) h=h.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" ');
    return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(h);
  }
  function loadPet(p){
    const src=petSource(p); if(!src) return Promise.resolve(null);
    if(imgCache[src]) return imgCache[src];
    return imgCache[src]=new Promise(res=>{ const im=new Image(); im.onload=()=>res(im); im.onerror=()=>res(null); im.src=src; });
  }
  function drawPet(ctx,im,x,y,w,h,initial){
    const g=ctx.createLinearGradient(0,y,0,y+h); g.addColorStop(0,'#d6f1ff'); g.addColorStop(1,'#93d8f5');
    rr(ctx,x,y,w,h,Math.min(w,h)*0.22); ctx.fillStyle=g; ctx.fill();
    if(!im){ text(ctx,initial||'?',x+w/2,y+h/2+1,h*0.46,PURPLE,{align:'center',base:'middle'}); return; }
    const pad=Math.min(w,h)*0.1, bw=w-pad*2, bh=h-pad*2, k=Math.min(bw/im.width,bh/im.height), dw=im.width*k, dh=im.height*k;
    ctx.drawImage(im,x+(w-dw)/2,y+(h-dh)/2,dw,dh);
  }

  // ── 背景、页头、页脚 ─────────────────────────────────────────
  function background(ctx,H){
    const g=ctx.createLinearGradient(0,0,W*0.6,H); g.addColorStop(0,'#f5f2ff'); g.addColorStop(0.55,'#f3f8ff'); g.addColorStop(1,'#e9f8fa');
    ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
    ctx.fillStyle='rgba(91,65,236,0.06)'; ctx.beginPath(); ctx.arc(W-60,60,230,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='rgba(0,199,202,0.08)'; ctx.beginPath(); ctx.arc(W-250,210,110,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='rgba(0,199,202,0.07)'; ctx.beginPath(); ctx.arc(70,H*0.55,170,0,Math.PI*2); ctx.fill();
  }
  function waves(ctx,y,H){
    [['rgba(0,199,202,0.16)',0],['rgba(91,65,236,0.12)',18],['rgba(0,199,202,0.12)',36]].forEach(([c,off],i)=>{
      ctx.fillStyle=c; ctx.beginPath(); ctx.moveTo(0,H);
      for(let x=0;x<=W;x+=10) ctx.lineTo(x,y+off+Math.sin(x/70+i*1.7)*12);
      ctx.lineTo(W,H); ctx.closePath(); ctx.fill();
    });
  }
  async function header(ctx,kind,title,sub){
    // 品牌：AL1 Cloze Hunter（紫 + 青绿，配海洋小鲨鱼），跟蓝色的 Vocab Hunter 一眼区分
    rr(ctx,60,58,118,66,18); ctx.fillStyle=PURPLE; ctx.fill();
    text(ctx,'AL1',119,92,40,'#ffffff',{align:'center',base:'middle'});
    font(ctx,78,700); const t='Cloze Hunter', tw=ctx.measureText(t).width;
    const g=ctx.createLinearGradient(200,0,200+tw,0); g.addColorStop(0,PURPLE); g.addColorStop(1,TEAL);
    ctx.fillStyle=g; ctx.textAlign='left'; ctx.textBaseline='alphabetic'; ctx.fillText(t,200,124);
    text(ctx,'Comprehension Cloze  ·  Synthesis & Transformation  ·  PSLE English',62,172,25,DIM);
    // 吉祥物：小鲨鱼
    const mascot=await loadPet({species:'reefshark',colour:0,style:0})||await loadPet({species:'fish',colour:0,style:0});
    if(mascot){ const w=210,h=w*mascot.height/mascot.width; ctx.drawImage(mascot,W-w-70,36,w,h); }
    ctx.fillStyle='rgba(255,255,255,0.8)'; [[W-34,142,8],[W-46,186,5],[W-30,228,6]].forEach(b=>{ctx.beginPath();ctx.arc(b[0],b[1],b[2],0,Math.PI*2);ctx.fill();ctx.strokeStyle='rgba(0,199,202,0.5)';ctx.lineWidth=2;ctx.stroke();});
    // 标题条
    rr(ctx,60,214,W-120,118,28); ctx.fillStyle='rgba(255,255,255,0.92)'; ctx.fill(); ctx.strokeStyle='rgba(91,65,236,0.16)'; ctx.lineWidth=2; ctx.stroke();
    text(ctx,title,92,276,50,INK);
    text(ctx,sub,92,314,26,DIM);
    return 372;   // 内容从这里开始
  }
  function footer(ctx,y,H){
    waves(ctx,y,H);
    text(ctx,'AL1 Cloze Hunter  ·  Keep hunting, keep growing',W/2,H-34,26,PURPLE,{align:'center'});
  }
  function newCanvas(H){
    const c=document.createElement('canvas'); c.width=W*SCALE; c.height=H*SCALE;
    const ctx=c.getContext('2d'); ctx.scale(SCALE,SCALE); background(ctx,H); return [c,ctx];
  }
  async function ready(){ try{ await document.fonts.load("700 30px Outfit"); await document.fonts.ready; }catch(e){} }

  // ── 今日打卡名单 ─────────────────────────────────────────────
  async function checkin(data){
    await ready();
    const items=data.items||[], rows=Math.max(1,Math.ceil(items.length/2)), colW=(W-120-24)/2, cardH=112, gap=20;
    const headH=372, listH=items.length?rows*(cardH+gap):150, H=headH+70+listH+190;
    const [c,ctx]=newCanvas(H);
    await header(ctx,'checkin','Daily Check-in',`${data.dateLabel||data.date}  ·  1 Cloze passage + 1 S&T set done`);
    let y=headH;
    text(ctx,items.length?`${items.length} ${items.length===1?'student':'students'} checked in today`:'No one has checked in yet today',62,y+30,34,PURPLE);
    y+=70;
    const pets=await Promise.all(items.map(i=>loadPet(i.pet)));
    items.forEach((it,i)=>{
      const x=60+(i%2)*(colW+24), cy=y+Math.floor(i/2)*(cardH+gap);
      ctx.save(); ctx.shadowColor='rgba(91,65,236,0.10)'; ctx.shadowBlur=18; ctx.shadowOffsetY=6;
      rr(ctx,x,cy,colW,cardH,24); ctx.fillStyle='#ffffff'; ctx.fill(); ctx.restore();
      ctx.strokeStyle='rgba(91,65,236,0.14)'; ctx.lineWidth=2; rr(ctx,x,cy,colW,cardH,24); ctx.stroke();
      drawPet(ctx,pets[i],x+16,cy+16,112,80,(it.name||'?').trim().charAt(0).toUpperCase());
      text(ctx,it.name,x+146,cy+54,34,INK,{maxW:colW-146-84});
      const sub=`Cloze ${it.cloze}  ·  S&T ${it.sets}`;
      text(ctx,sub,x+146,cy+90,24,DIM,{maxW:colW-146-84});
      check(ctx,x+colW-44,cy+cardH/2,24,TEAL);
    });
    footer(ctx,H-150,H);
    return c;
  }

  // ── Top 20 ──────────────────────────────────────────────────
  async function top20(data){
    await ready();
    const rows=data.rows||[], top=rows.slice(0,3), rest=rows.slice(3), bigH=132, bigGap=16, smH=92, smGap=14, colW=(W-120-20)/2;
    const restRows=Math.ceil(rest.length/2);
    const headH=372, H=headH+top.length*(bigH+bigGap)+(rest.length?30+restRows*(smH+smGap):0)+190;
    const [c,ctx]=newCanvas(H);
    await header(ctx,'top20','Top 20 Rankings',`${data.dateLabel||data.date}  ·  Cloze blank = 1 pt  ·  S&T answer = 2 pts`);
    const pets=await Promise.all(rows.map(r=>loadPet(r.pet)));
    const tint=[['#fff8dc','#f0c94d','#d9a514'],['#f4f6fa','#c5ccd8','#8e98aa'],['#fff1e6','#e3b48d','#b9772f']];
    let y=headH;
    top.forEach((r,i)=>{
      const [bg,bd,medal]=tint[i];
      ctx.save(); ctx.shadowColor='rgba(91,65,236,0.10)'; ctx.shadowBlur=18; ctx.shadowOffsetY=6; rr(ctx,60,y,W-120,bigH,30); ctx.fillStyle=bg; ctx.fill(); ctx.restore();
      ctx.strokeStyle=bd; ctx.lineWidth=3; rr(ctx,60,y,W-120,bigH,30); ctx.stroke();
      ctx.beginPath(); ctx.arc(120,y+bigH/2,38,0,Math.PI*2); ctx.fillStyle=medal; ctx.fill();
      text(ctx,String(r.rank),120,y+bigH/2+2,44,'#ffffff',{align:'center',base:'middle'});
      drawPet(ctx,pets[i],178,y+14,170,bigH-28,(r.name||'?').trim().charAt(0).toUpperCase());
      text(ctx,r.name,374,y+62,46,INK,{maxW:400});
      let sx=374; if(r.level){ sx+=pill(ctx,'Lv '+r.level,sx,y+78,36,PURPLE,'#ffffff',22)+12; }
      if(r.petName) text(ctx,r.petName,sx,y+104,24,DIM,{maxW:W-60-sx-250});
      text(ctx,String(r.score),W-60-120,y+bigH/2+16,58,PURPLE,{align:'right'});
      text(ctx,'pts',W-60-104,y+bigH/2+14,26,DIM);
      y+=bigH+bigGap;
    });
    if(rest.length){
      y+=14;
      rest.forEach((r,i)=>{
        const x=60+(i%2)*(colW+20), cy=y+Math.floor(i/2)*(smH+smGap), k=i+3;
        ctx.save(); ctx.shadowColor='rgba(91,65,236,0.08)'; ctx.shadowBlur=14; ctx.shadowOffsetY=4; rr(ctx,x,cy,colW,smH,24); ctx.fillStyle='#ffffff'; ctx.fill(); ctx.restore();
        ctx.strokeStyle='rgba(91,65,236,0.13)'; ctx.lineWidth=2; rr(ctx,x,cy,colW,smH,24); ctx.stroke();
        text(ctx,String(r.rank),x+38,cy+smH/2+2,32,DIM,{align:'center',base:'middle'});
        drawPet(ctx,pets[k],x+68,cy+12,96,smH-24,(r.name||'?').trim().charAt(0).toUpperCase());
        text(ctx,r.name,x+182,cy+42,28,INK,{maxW:colW-182-120});
        if(r.level) pill(ctx,'Lv '+r.level,x+182,cy+52,28,PURPLE,'#ffffff',19);
        text(ctx,String(r.score),x+colW-22,cy+smH/2+11,34,PURPLE,{align:'right'});
      });
    }
    footer(ctx,H-150,H);
    return c;
  }

  window.Poster={checkin,top20,_petSource:petSource};
})();
