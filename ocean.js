// AL1 Ocean Game, step 2: the ocean page, Roby NPCs, biting, healing, shields and skills.
// All rules are checked by the database (ocean_state / ocean_attack).
(function(){
  const NPC={"titan": "<svg width=\"128\" height=\"96\" viewBox=\"14 10 222 166\" style=\"display:block;overflow:visible\" role=\"img\" aria-label=\"Roby Titan\"><g class=\"tp tTail TTail\"><path d=\"M62 100 L18 62 Q30 100 18 138 Z\" fill=\"#525f82\"/></g><g class=\"tp tTop TTop\"><path d=\"M100 52 L126 20 L158 52 Z\" fill=\"#525f82\"/></g><g class=\"tp tBot TBot\"><path d=\"M114 148 L134 176 L156 148 Z\" fill=\"#525f82\"/></g><g class=\"tp tFeel TFeel\"><path d=\"M178 48 V26\" stroke=\"#525f82\" stroke-width=\"5\"/><circle cx=\"178\" cy=\"22\" r=\"10\" fill=\"#ffd23f\"/></g><g class=\"tp tBody TBody\"><rect x=\"52\" y=\"48\" width=\"180\" height=\"104\" rx=\"50\" fill=\"#8a99b8\"/><circle cx=\"92\" cy=\"70\" r=\"5\" fill=\"#525f82\"/><circle cx=\"92\" cy=\"130\" r=\"5\" fill=\"#525f82\"/><rect x=\"160\" y=\"70\" width=\"58\" height=\"40\" rx=\"18\" fill=\"#1f2b47\"/><circle cx=\"178\" cy=\"90\" r=\"9\" fill=\"#7ff6ff\"/><circle cx=\"202\" cy=\"90\" r=\"9\" fill=\"#7ff6ff\"/><path d=\"M172 128 h36\" stroke=\"#1f2b47\" stroke-width=\"5\" stroke-linecap=\"round\"/></g><g class=\"tp tGill TGill\"><path d=\"M108 74 q18 26 0 52\" stroke=\"#ff7a45\" stroke-width=\"8\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M126 74 q18 26 0 52\" stroke=\"#ff7a45\" stroke-width=\"8\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M144 74 q18 26 0 52\" stroke=\"#ff7a45\" stroke-width=\"8\" fill=\"none\" stroke-linecap=\"round\"/></g></svg>", "mini": "<svg width=\"62\" height=\"46\" viewBox=\"14 10 222 166\" style=\"display:block\" role=\"img\" aria-label=\"Robot fish\"><path d=\"M62 100 L18 62 Q30 100 18 138 Z\" fill=\"#7f8ea8\"/><path d=\"M110 52 L132 24 L160 52 Z\" fill=\"#7f8ea8\"/><path d=\"M118 148 L134 172 L152 148 Z\" fill=\"#7f8ea8\"/><rect x=\"52\" y=\"48\" width=\"180\" height=\"104\" rx=\"50\" fill=\"#b8c4d6\"/><path d=\"M108 50 V150\" stroke=\"#7f8ea8\" stroke-width=\"5\"/><circle cx=\"92\" cy=\"70\" r=\"5\" fill=\"#7f8ea8\"/><circle cx=\"92\" cy=\"130\" r=\"5\" fill=\"#7f8ea8\"/><circle cx=\"124\" cy=\"70\" r=\"5\" fill=\"#7f8ea8\"/><circle cx=\"124\" cy=\"130\" r=\"5\" fill=\"#7f8ea8\"/><path d=\"M172 48 V26\" stroke=\"#7f8ea8\" stroke-width=\"5\"/><circle cx=\"172\" cy=\"22\" r=\"10\" fill=\"#ffd23f\"/><rect x=\"160\" y=\"70\" width=\"58\" height=\"40\" rx=\"18\" fill=\"#1f2b47\"/><circle cx=\"178\" cy=\"90\" r=\"9\" fill=\"#7ff6ff\"/><circle cx=\"202\" cy=\"90\" r=\"9\" fill=\"#7ff6ff\"/><path d=\"M172 128 h36\" stroke=\"#1f2b47\" stroke-width=\"5\" stroke-linecap=\"round\"/></svg>", "x": "<svg width=\"94\" height=\"70\" viewBox=\"14 10 222 166\" style=\"display:block\" role=\"img\" aria-label=\"Robot fish\"><path d=\"M62 100 L18 62 Q30 100 18 138 Z\" fill=\"#647a96\"/><path d=\"M110 52 L132 24 L160 52 Z\" fill=\"#647a96\"/><path d=\"M118 148 L134 172 L152 148 Z\" fill=\"#647a96\"/><rect x=\"52\" y=\"48\" width=\"180\" height=\"104\" rx=\"50\" fill=\"#9fb4c9\"/><path d=\"M108 50 V150\" stroke=\"#647a96\" stroke-width=\"5\"/><circle cx=\"92\" cy=\"70\" r=\"5\" fill=\"#647a96\"/><circle cx=\"92\" cy=\"130\" r=\"5\" fill=\"#647a96\"/><circle cx=\"124\" cy=\"70\" r=\"5\" fill=\"#647a96\"/><circle cx=\"124\" cy=\"130\" r=\"5\" fill=\"#647a96\"/><path d=\"M172 48 V26\" stroke=\"#647a96\" stroke-width=\"5\"/><circle cx=\"172\" cy=\"22\" r=\"10\" fill=\"#ffd23f\"/><rect x=\"160\" y=\"70\" width=\"58\" height=\"40\" rx=\"18\" fill=\"#1f2b47\"/><circle cx=\"178\" cy=\"90\" r=\"9\" fill=\"#7ff6ff\"/><circle cx=\"202\" cy=\"90\" r=\"9\" fill=\"#7ff6ff\"/><path d=\"M172 128 h36\" stroke=\"#1f2b47\" stroke-width=\"5\" stroke-linecap=\"round\"/></svg>", "bmini": "<svg width=\"62\" height=\"46\" viewBox=\"14 10 222 166\" style=\"display:block;overflow:visible\" role=\"img\" aria-label=\"Robot fish breaking apart\"><clipPath id=\"L62\"><path d=\"M40 30 H138 L120 76 L146 104 L122 130 L140 170 H40 Z\"/></clipPath><clipPath id=\"R62\"><path d=\"M250 30 H138 L120 76 L146 104 L122 130 L140 170 H250 Z\"/></clipPath><g class=\"pc p1\"><path d=\"M62 100 L18 62 Q30 100 18 138 Z\" fill=\"#7f8ea8\"/></g><g class=\"pc p2\"><path d=\"M110 52 L132 24 L160 52 Z\" fill=\"#7f8ea8\"/></g><g class=\"pc p3\"><path d=\"M118 148 L134 172 L152 148 Z\" fill=\"#7f8ea8\"/></g><g class=\"pc p4\"><g clip-path=\"url(#L62)\"><rect x=\"52\" y=\"48\" width=\"180\" height=\"104\" rx=\"50\" fill=\"#b8c4d6\"/><circle cx=\"92\" cy=\"70\" r=\"5\" fill=\"#7f8ea8\"/><circle cx=\"92\" cy=\"130\" r=\"5\" fill=\"#7f8ea8\"/></g></g><g class=\"pc p5\"><g clip-path=\"url(#R62)\"><rect x=\"52\" y=\"48\" width=\"180\" height=\"104\" rx=\"50\" fill=\"#b8c4d6\"/></g></g><g class=\"pc p6\"><rect x=\"160\" y=\"70\" width=\"58\" height=\"40\" rx=\"18\" fill=\"#1f2b47\"/><circle cx=\"178\" cy=\"90\" r=\"9\" fill=\"#7ff6ff\"/><circle cx=\"202\" cy=\"90\" r=\"9\" fill=\"#7ff6ff\"/></g><g class=\"pc p7\"><path d=\"M172 48 V26\" stroke=\"#7f8ea8\" stroke-width=\"5\"/><circle cx=\"172\" cy=\"22\" r=\"10\" fill=\"#ffd23f\"/></g><g class=\"pc p8\"><circle cx=\"130\" cy=\"100\" r=\"15\" fill=\"none\" stroke=\"#ffd23f\" stroke-width=\"9\" stroke-dasharray=\"8 4\"/></g><g class=\"pc p9\"><circle cx=\"110\" cy=\"100\" r=\"9\" fill=\"#7f8ea8\"/><circle cx=\"110\" cy=\"100\" r=\"3\" fill=\"#fff\"/></g></svg>", "bx": "<svg width=\"94\" height=\"70\" viewBox=\"14 10 222 166\" style=\"display:block;overflow:visible\" role=\"img\" aria-label=\"Robot fish breaking apart\"><clipPath id=\"L94\"><path d=\"M40 30 H138 L120 76 L146 104 L122 130 L140 170 H40 Z\"/></clipPath><clipPath id=\"R94\"><path d=\"M250 30 H138 L120 76 L146 104 L122 130 L140 170 H250 Z\"/></clipPath><g class=\"pc p1\"><path d=\"M62 100 L18 62 Q30 100 18 138 Z\" fill=\"#647a96\"/></g><g class=\"pc p2\"><path d=\"M110 52 L132 24 L160 52 Z\" fill=\"#647a96\"/></g><g class=\"pc p3\"><path d=\"M118 148 L134 172 L152 148 Z\" fill=\"#647a96\"/></g><g class=\"pc p4\"><g clip-path=\"url(#L94)\"><rect x=\"52\" y=\"48\" width=\"180\" height=\"104\" rx=\"50\" fill=\"#9fb4c9\"/><circle cx=\"92\" cy=\"70\" r=\"5\" fill=\"#647a96\"/><circle cx=\"92\" cy=\"130\" r=\"5\" fill=\"#647a96\"/></g></g><g class=\"pc p5\"><g clip-path=\"url(#R94)\"><rect x=\"52\" y=\"48\" width=\"180\" height=\"104\" rx=\"50\" fill=\"#9fb4c9\"/></g></g><g class=\"pc p6\"><rect x=\"160\" y=\"70\" width=\"58\" height=\"40\" rx=\"18\" fill=\"#1f2b47\"/><circle cx=\"178\" cy=\"90\" r=\"9\" fill=\"#7ff6ff\"/><circle cx=\"202\" cy=\"90\" r=\"9\" fill=\"#7ff6ff\"/></g><g class=\"pc p7\"><path d=\"M172 48 V26\" stroke=\"#647a96\" stroke-width=\"5\"/><circle cx=\"172\" cy=\"22\" r=\"10\" fill=\"#ffd23f\"/></g><g class=\"pc p8\"><circle cx=\"130\" cy=\"100\" r=\"15\" fill=\"none\" stroke=\"#ffd23f\" stroke-width=\"9\" stroke-dasharray=\"8 4\"/></g><g class=\"pc p9\"><circle cx=\"110\" cy=\"100\" r=\"9\" fill=\"#647a96\"/><circle cx=\"110\" cy=\"100\" r=\"3\" fill=\"#fff\"/></g></svg>", "shark": "<svg width=\"190\" height=\"104\" viewBox=\"0 0 160 88\" style=\"display:block\" role=\"img\" aria-label=\"Kai the big shark\"><path d=\"M30 48 L4 14 Q22 40 14 50 Q18 60 8 76 Z\" fill=\"#4a5578\"/><path d=\"M66 28 L84 4 Q90 20 102 28 Z\" fill=\"#4a5578\"/><path d=\"M24 48 Q70 16 150 46 Q120 74 70 66 Q40 62 24 48 Z\" fill=\"#4a5578\"/><path d=\"M70 60 L66 84 L94 66 Z\" fill=\"#4a5578\"/><path d=\"M92 58 Q120 62 146 49 Q122 72 92 66 Z\" fill=\"#fff\"/><circle cx=\"124\" cy=\"42\" r=\"4\" fill=\"#211747\"/></svg>", "css": ".pc{transform-box:fill-box;transform-origin:center;animation:1.9s cubic-bezier(.15,.7,.3,1) forwards}.p1{animation-name:p1}@keyframes p1{8%{transform:translate(0,0)}75%{opacity:1}100%{transform:translate(-120px,30px) rotate(-150deg);opacity:.15}}.p2{animation-name:p2}@keyframes p2{8%{transform:translate(0,0)}75%{opacity:1}100%{transform:translate(-30px,-110px) rotate(140deg);opacity:.15}}.p3{animation-name:p3}@keyframes p3{8%{transform:translate(0,0)}75%{opacity:1}100%{transform:translate(10px,110px) rotate(-160deg);opacity:.15}}.p4{animation-name:p4}@keyframes p4{8%{transform:translate(0,0)}75%{opacity:1}100%{transform:translate(-70px,-30px) rotate(-45deg);opacity:.15}}.p5{animation-name:p5}@keyframes p5{8%{transform:translate(0,0)}75%{opacity:1}100%{transform:translate(34px,44px) rotate(40deg);opacity:.15}}.p6{animation-name:p6}@keyframes p6{8%{transform:translate(0,0)}75%{opacity:1}100%{transform:translate(30px,-110px) rotate(200deg);opacity:.15}}.p7{animation-name:p7}@keyframes p7{8%{transform:translate(0,0)}75%{opacity:1}100%{transform:translate(-95px,-95px) rotate(260deg);opacity:.15}}.p8{animation-name:p8}@keyframes p8{8%{transform:translate(0,0)}75%{opacity:1}100%{transform:translate(-20px,-70px) rotate(400deg);opacity:.15}}.p9{animation-name:p9}@keyframes p9{8%{transform:translate(0,0)}75%{opacity:1}100%{transform:translate(-60px,90px) rotate(-300deg);opacity:.15}}.p8,.p9{opacity:0}@keyframes p8{0%{opacity:0}8%{transform:translate(0,0);opacity:0}20%{opacity:1}75%{opacity:1}100%{transform:translate(-20px,-70px) rotate(400deg);opacity:.15}}@keyframes p9{0%{opacity:0}8%{transform:translate(0,0);opacity:0}20%{opacity:1}75%{opacity:1}100%{transform:translate(-60px,90px) rotate(-300deg);opacity:.15}}.tp{transform-box:fill-box;transform-origin:center}.was{opacity:0}.gone{animation-duration:1.4s;animation-fill-mode:forwards;animation-timing-function:cubic-bezier(.15,.7,.3,1)}.tTail.gone{animation-name:fTail}@keyframes fTail{75%{opacity:1}100%{transform:translate(-60px,50px) rotate(-160deg);opacity:0}}.tFeel.gone{animation-name:fFeel}@keyframes fFeel{75%{opacity:1}100%{transform:translate(50px,-60px) rotate(220deg);opacity:0}}.tTop.gone{animation-name:fTop}@keyframes fTop{75%{opacity:1}100%{transform:translate(-30px,-70px) rotate(140deg);opacity:0}}.tBot.gone{animation-name:fBot}@keyframes fBot{75%{opacity:1}100%{transform:translate(20px,80px) rotate(-140deg);opacity:0}}.tGill.gone{animation-name:fGill}@keyframes fGill{75%{opacity:1}100%{transform:translate(-90px,30px) rotate(300deg);opacity:0}}.tBody.gone{animation-name:fBody}@keyframes fBody{75%{opacity:1}100%{transform:translate(40px,60px) rotate(70deg);opacity:0}}"};
  const COLOURS=[['Pink','#ff8fc8'],['Blue','#3d8bfd'],['Yellow','#ffd23f'],['Rose red','#e8246f'],['Black','#2b2b3a']];
  const BODY=['#ff8fc8','#4a7fd0','#f0b92b','#e8246f','#4a5578'];
  PET_META.reefshark={name:'Shark',colours:COLOURS,styles:[]};
  BODY.forEach((c,i)=>{ PET_ART['reefshark-'+i+'-0']=NPC.shark.split('#4a5578').join(c).replace(/aria-label="[^"]*"/,'aria-label="Shark"'); });

  const SKILL={fish:['Turbo Dash','dash'],shark:['Electric Sense','sense'],reefshark:['Shark Patrol','patrol'],octopus:['Bubble Fart','fart'],jellyfish:['Invisible Sneak Attack','vanish'],manta:['Belly Flip','flip']};
  const FRAMES=[['d',-1],['a',-1],['b',-1],['c',1],['b',1],['a',1],['d',1]];
  const SLOTS=[[4,2],[2,27],[68,30],[38,78],[3,54],[71,53],[36,22]];
  let panX=0, panHint=true, dragEat=false, target=null, panel=null, busy=false, chomp='', broke=null, sneak=null, timers=[], repairOpen=false, fierce=null, demo=null, talk=null, talkTimer=0;

  const css=`
  .oc{position:fixed;inset:0;z-index:390;background:#f6f5fc;overflow-y:auto;color:#211747;font-family:'Outfit',sans-serif}
  .oc-in{max-width:430px;margin:0 auto;min-height:100%;display:flex;flex-direction:column;background:#f6f5fc}
  .oc-head{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px 12px;background:#5b41ec;color:#fff}
  .oc-head button{border:0;background:none;color:#fff;font:700 14px 'Outfit',sans-serif;min-height:40px;cursor:pointer}
  .oc-head b{font-size:19px}
  .oc-cards{font-weight:800;font-size:13px;background:#e0245e;border-radius:99px;padding:5px 10px;white-space:nowrap}
  .oc-sea{position:relative;height:clamp(540px,72vh,780px);flex:none;overflow:hidden;background:#1fb3e8;touch-action:pan-y;cursor:grab;user-select:none;-webkit-user-select:none;--px:0px}
  .oc-sea.oc-drag{cursor:grabbing}
  .oc-pano{position:absolute;top:0;bottom:0;left:-100%;width:300%;display:flex;transform:translateX(var(--px));pointer-events:none}
  .oc-pano i{flex:1;background-size:cover;background-position:center bottom;background-repeat:no-repeat}
  .oc-hint{position:absolute;left:50%;bottom:10px;transform:translateX(-50%);z-index:4;background:rgba(255,255,255,.85);color:#211747;font:700 12px 'Outfit',sans-serif;border-radius:99px;padding:5px 12px;pointer-events:none;animation:ocHint 2.4s ease-in-out infinite}
  @keyframes ocHint{0%,100%{opacity:.55}50%{opacity:1}}
  .oc-crab{position:absolute;left:40%;bottom:0;width:34%;pointer-events:none}
  .oc-crab svg{display:block;width:100%;height:auto}
  .oc-crab .cr{animation:ocPeek 22s ease-in-out infinite;transform-box:view-box}
  .oc-crab .ey{animation:ocEye 1.4s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 100%}
  @keyframes ocPeek{0%,48%{transform:translateY(170px)}52%,58%{transform:translateY(112px)}64%,82%{transform:translateY(0)}88%{transform:translateY(112px)}92%,100%{transform:translateY(170px)}}
  @keyframes ocEye{0%,100%{transform:rotate(-8deg)}50%{transform:rotate(8deg)}}
  .oc-world{position:absolute;inset:0;transform:translateX(var(--px))}
  .oc-pet{position:absolute;width:28%;display:flex;flex-direction:column;align-items:center;gap:2px;border:3px solid transparent;border-radius:16px;background:none;padding:2px;cursor:pointer;font-family:'Outfit',sans-serif}
  .oc-pet.on{border-color:#e0245e;background:rgba(255,255,255,.18)}
  .oc-me{left:29%;top:44%;width:42%;z-index:1}
  .oc-art{position:relative;display:flex;align-items:center;justify-content:center;width:100%;height:66px;animation:ocSwim 2.6s ease-in-out infinite}
  .oc-me .oc-art{height:106px}.oc-me .oc-bite{top:calc(50% - 32px);width:28px;height:23px}
  .oc-art>svg,.oc-art>span{max-width:100%;max-height:100%}
  .oc-art img{max-width:100%;max-height:100%;object-fit:contain;pointer-events:none}
  .oc-tag{font-size:11px;font-weight:700;color:#211747;background:#fff;border-radius:99px;padding:3px 8px;white-space:nowrap;max-width:100%;overflow:hidden;text-overflow:ellipsis;box-shadow:0 2px 6px rgba(10,50,110,.3)}
  .oc-me .oc-tag{background:#f47920;color:#fff;font-size:12px}
  .oc-halo{width:40px;height:10px;border:4px solid #ffd23f;border-radius:50%;box-shadow:0 0 6px #fff3a0}
  .oc-npc{font-size:9px;background:#525f82;color:#fff;border-radius:99px;padding:1px 5px;margin-right:3px}
  .oc-bite{position:absolute;left:44%;top:calc(50% - 22px);width:20px;height:16px}
  .oc-badge{position:absolute;right:6px;top:4px;font-size:17px;font-style:normal}
  .oc-chomp{position:absolute;left:50%;top:40%;transform:translateX(-50%);z-index:4;white-space:nowrap;font-weight:800;font-size:19px;color:#fff;background:#e0245e;border-radius:99px;padding:8px 18px;animation:seaPop .35s ease-out}
  .oc-dan{position:absolute;inset:0;z-index:3;overflow:hidden;pointer-events:none}
  .oc-dm{position:absolute;left:100%;white-space:nowrap;font:800 14px 'Outfit',sans-serif;color:#fff;text-shadow:0 0 3px #06466b,0 1px 3px #06466b,1px 0 2px #06466b,-1px 0 2px #06466b;animation:ocDan linear both;background:rgba(6,70,107,.28);border-radius:99px;padding:2px 10px}
  .oc-dm.me{color:#ffe45c}.oc-dm.note{color:#ffd1e8}
  @keyframes ocDan{to{transform:translateX(calc(-1 * var(--w) - 100%))}}
  .oc-dmbtn{position:absolute;right:8px;top:8px;z-index:4;width:38px;height:38px;border-radius:50%;border:2px solid #ffd23f;background:#fff;font-size:15px;cursor:pointer;padding:0}
  .oc-hnote{font-weight:800;color:#a3163f;margin:4px 0}
  .oc-notes{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}.oc-notes .sea-btn{flex:1 1 44%;min-height:44px;font-size:14px}
  .oc-skip{display:block;margin:0 auto;border:0;background:none;color:#5b41ec;font:700 14px 'Outfit',sans-serif;text-decoration:underline;cursor:pointer;min-height:40px}
  .oc-log{position:absolute;left:36%;top:8px;z-index:2;min-height:38px;border:2px solid #ffd23f;border-radius:99px;background:#fff;color:#211747;font:800 12px 'Outfit',sans-serif;padding:0 10px;cursor:pointer}
  .oc-skill{position:absolute;left:50%;transform:translateX(-50%);top:72%;z-index:2;border:0;border-radius:99px;background:#211747;color:#fff;font:700 12px 'Outfit',sans-serif;padding:7px 12px;cursor:pointer;white-space:nowrap}
  .oc-titan{position:absolute;right:2%;top:6px;width:32%;text-align:center}
  .oc-hp{display:flex;gap:2px;justify-content:center;margin-top:3px}
  .oc-hp i{width:11px;height:8px;border-radius:3px;background:#fff}
  .oc-hp i.hit{background:#e0245e}
  .oc-titan .was{opacity:0}
  .oc-head b{white-space:nowrap}
  .oc .oc-sound{position:absolute;left:8px;top:8px;z-index:2;width:38px;height:38px;border-radius:50%;border:2px solid #ffd23f;background:#fff;font-size:17px;cursor:pointer;padding:0}
  .oc-me.oc-angry{z-index:3}
  .oc-angry .oc-art{animation:ocRage .11s linear infinite}
  .oc-angry .oc-art>svg,.oc-angry .oc-art>span,.oc-angry .oc-art>img{scale:1.3;filter:drop-shadow(0 0 4px #ff2d55) drop-shadow(0 0 14px #ff2d55)}
  .oc-face{position:absolute;inset:0;width:100%;height:100%;scale:1.3;pointer-events:none;overflow:visible}
  @keyframes ocRage{25%{transform:translateX(-4px) rotate(-4deg)}75%{transform:translateX(4px) rotate(4deg)}}
  .oc-grr{position:absolute;left:50%;top:-34px;z-index:5;transform:translateX(-50%) rotate(-6deg);white-space:nowrap;font:900 25px 'Outfit',sans-serif;font-style:normal;color:#fff;background:#e0245e;border:3px solid #ffe45c;border-radius:14px;padding:2px 12px;animation:seaPop .25s ease-out;pointer-events:none}
  .oc-mad{position:absolute;right:0;top:-6px;font-size:28px;font-style:normal;animation:ocRage .2s linear infinite;pointer-events:none}
  .oc-me.oc-lunge{transition:transform .22s cubic-bezier(.6,0,.9,.6)!important}
  .oc-lunge .oc-tag,.oc-lunge .oc-halo{opacity:0}
  .oc-talking .oc-art{animation:ocTalk .5s ease-in-out 5}
  .oc-talking .oc-art>svg{filter:drop-shadow(0 0 7px #7ff6ff)}
  @keyframes ocTalk{25%{transform:translateY(-14px) rotate(-10deg) scale(1.15)}50%{transform:translateY(0) rotate(0) scale(1)}75%{transform:translateY(-9px) rotate(10deg) scale(1.12)}}
  .oc-speech{position:absolute;z-index:6;width:168px;box-sizing:border-box;text-align:center;background:#1f2b47;color:#7ff6ff;border:3px solid #7ff6ff;border-radius:14px;padding:7px 10px;font:800 13px/1.35 'Outfit',sans-serif;animation:ocWin .35s cubic-bezier(.2,1.6,.4,1);pointer-events:none}
  .oc-speech:after{content:'';position:absolute;left:var(--tail,50%);bottom:-9px;margin-left:-7px;border:7px solid transparent;border-bottom:0;border-top-color:#7ff6ff}
  .oc-speech.under:after{bottom:auto;top:-9px;border:7px solid transparent;border-top:0;border-bottom-color:#7ff6ff}
  .oc-charge{position:absolute;left:50%;top:45%;width:150px;height:150px;margin:-75px;border-radius:50%;border:5px solid #ffe45c;pointer-events:none;animation:ocCharge .45s ease-in infinite}
  @keyframes ocCharge{from{transform:scale(1.5);opacity:0}to{transform:scale(.35);opacity:1}}
  .oc-word{position:absolute;z-index:7;transform:translate(-50%,-50%);white-space:nowrap;font:900 30px 'Outfit',sans-serif;color:#ffe45c;-webkit-text-stroke:6px #a3163f;paint-order:stroke fill;animation:ocWord .65s ease-out forwards;pointer-events:none}
  @keyframes ocWord{0%{scale:.3;rotate:-18deg}35%{scale:1.3;rotate:6deg}100%{scale:1;rotate:0deg;opacity:0;margin-top:-34px}}
  .oc-bit{position:absolute;z-index:6;font-size:22px;font-style:normal;margin:-11px;pointer-events:none;animation:ocBit .75s cubic-bezier(.2,.7,.4,1) forwards}
  @keyframes ocBit{to{transform:translate(var(--x),var(--y)) rotate(540deg);opacity:0}}
  .oc-quake{animation:ocQuake .3s linear}
  @keyframes ocQuake{20%{transform:translate(-9px,4px)}40%{transform:translate(8px,-5px)}60%{transform:translate(-6px,-3px)}80%{transform:translate(5px,3px)}}
  .oc-flash{position:absolute;inset:0;z-index:5;background:#fff;pointer-events:none;animation:ocFlash .4s ease-out forwards}
  @keyframes ocFlash{from{opacity:.85}to{opacity:0}}
  .oc-combo{position:absolute;left:50%;top:30%;z-index:8;transform:translateX(-50%);white-space:nowrap;font:900 34px 'Outfit',sans-serif;color:#fff;background:linear-gradient(90deg,#e0245e,#f47920);border:4px solid #ffe45c;border-radius:18px;padding:6px 18px;animation:ocWin .5s cubic-bezier(.2,1.6,.4,1);pointer-events:none}
  @keyframes ocWin{from{scale:.2;rotate:-14deg}}
  .oc-pow{position:absolute;z-index:6;font-size:74px;line-height:1;transform:translate(-50%,-50%);animation:ocPow .6s ease-out forwards;pointer-events:none}
  @keyframes ocPow{0%{scale:.2}40%{scale:1.3}100%{scale:1.1;opacity:0}}
  .oc-tour{position:fixed;inset:0;z-index:395;font-family:'Outfit',sans-serif}
  .oc-demoing>*{visibility:hidden}
  .oc-hole{position:absolute;border-radius:18px;border:3px solid #ffe45c;box-shadow:0 0 0 9999px rgba(16,10,48,.74),0 0 18px 4px #ffe45c;transition:all .35s ease;pointer-events:none}
  .oc-finger{position:absolute;font-size:34px;line-height:1;pointer-events:none;animation:ocTap .8s ease-in-out infinite alternate}
  @keyframes ocTap{to{transform:translateY(10px)}}
  .oc-guide{position:absolute;left:50%;transform:translateX(-50%);width:min(360px,calc(100% - 24px));box-sizing:border-box;background:#fff;color:#211747;border:3px solid #5b41ec;border-radius:20px;padding:12px;animation:ocIn .3s ease-out}
  @keyframes ocIn{from{opacity:0;margin-top:14px}}
  .oc-guide .who{display:flex;gap:10px;align-items:center}
  .oc-guide .face{flex:none;width:56px;height:56px;display:flex;align-items:center;justify-content:center;animation:ocSwim 2s ease-in-out infinite}
  .oc-guide .face>*{max-width:100%;max-height:100%}
  .oc-guide b{display:block;font-size:17px}
  .oc-guide p{margin:2px 0 0;font-size:14px;line-height:1.4}
  .oc-guide .act{display:flex;justify-content:space-between;align-items:center;margin-top:10px;gap:8px}
  .oc-guide .dots{display:flex;gap:5px}.oc-guide .dots i{width:8px;height:8px;border-radius:50%;background:#d9d6ea}.oc-guide .dots i.on{background:#f47920}
  .oc-guide button{font:800 15px 'Outfit',sans-serif;border:0;border-radius:99px;min-height:42px;cursor:pointer}
  .oc-guide .skip{background:none;color:#7a749c;padding:0 4px;font-size:13px}
  .oc-guide .next{background:#f47920;color:#fff;padding:0 22px;box-shadow:0 3px 0 #b95a10}
  @media (prefers-reduced-motion:reduce){.oc-hole{transition:none}.oc-finger,.oc-guide,.oc-guide .face{animation:none}}
  .oc-tag{position:relative;z-index:2}
  .oc-broken{width:32%}.oc-broken .oc-art{height:106px;align-items:flex-start;padding-top:4px}.oc-broken .oc-art>svg{overflow:visible;width:100px;height:74px;max-width:88%}
  .oc-hit .oc-art{animation:ocJolt .18s linear 7}
  .oc-hit .oc-art>svg{filter:drop-shadow(0 0 10px #ffe45c)}
  @keyframes ocJolt{25%{transform:translate(-7px,2px) rotate(-7deg)}75%{transform:translate(7px,-2px) rotate(7deg)}}
  .oc-dangle{transform-box:view-box;animation:ocDangle 1.3s ease-in-out infinite alternate}
  @keyframes ocDangle{from{transform:rotate(-11deg)}to{transform:rotate(11deg)}}
  .oc-eye-swing{transform-box:view-box;animation:ocEyeSwing 2.8s cubic-bezier(.45,0,.55,1) infinite}
  @keyframes ocEyeSwing{0%,100%{transform:rotate(-30deg)}30%{transform:rotate(14deg)}48%{transform:rotate(34deg)}75%{transform:rotate(-8deg)}}
  .oc-eye-bob{transform-box:view-box;animation:ocEyeBob 1.3s ease-in-out infinite alternate}
  @keyframes ocEyeBob{from{transform:translate(-5px,-9px) rotate(-7deg)}to{transform:translate(7px,12px) rotate(9deg)}}
  .oc-pupil{animation:ocPupil 1.1s linear infinite}
  @keyframes ocPupil{0%,100%{transform:translate(0,-8px)}25%{transform:translate(8px,0)}50%{transform:translate(0,8px)}75%{transform:translate(-8px,0)}}
  .oc-bub{transform-box:view-box;opacity:0;animation:ocBub 2.4s ease-in infinite}
  @keyframes ocBub{15%{opacity:.95}100%{opacity:0;transform:translate(14px,-120px)}}
  .oc-spark{transform-box:fill-box;transform-origin:center;animation:ocSpark .55s steps(2,end) infinite}
  @keyframes ocSpark{50%{opacity:0;transform:scale(.5) rotate(40deg)}}
  .oc-box{margin:10px 12px 0;background:#fff;border:2px solid #d9d6ea;border-radius:18px;padding:12px}
  .oc-row{display:flex;align-items:center;gap:10px}
  .oc-lv{width:70px;text-align:center;font-size:12px;font-weight:800;flex:none}
  .oc-lv .a{height:46px;display:flex;align-items:center;justify-content:center}
  .oc-next .a{filter:grayscale(1) brightness(.55)}
  .oc-hurt{border-color:#e0245e;background:#fff0f4}
  .oc-info{text-align:center;font-size:14px;margin:8px 12px 0}
  .oc-btns{display:flex;gap:8px;padding:10px 12px 18px}
  .oc .oc-attack{background:#e0245e;box-shadow:0 3px 0 #a3163f}
  .oc .oc-attack:disabled{background:#c9c6d8;box-shadow:none;opacity:1;cursor:default}
  .oc-warn{margin:10px 12px 0;background:#fff6ec;border:2px solid #f47920;border-radius:14px;padding:10px}
  .oc-warn b{display:block;font-size:18px;color:#c2410c}
  .oc-station{margin:12px 12px 20px;border-radius:22px;background:linear-gradient(180deg,#211747,#3a2a80);padding:0 10px 10px;overflow:hidden}
  .oc-sign{margin:0 -10px;padding:10px;text-align:center;font-size:17px;font-weight:800;letter-spacing:1px;color:#ffe45c;background:repeating-linear-gradient(90deg,#e0245e 0 26px,#c2184d 26px 52px);text-shadow:0 2px 0 #7a0c30}
  .oc-pumps{display:flex;gap:10px;padding-top:30px;align-items:flex-end}
  .oc-pump{position:relative;flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;gap:7px;padding:10px 4px 12px;border:0;border-radius:18px 18px 6px 6px;background:var(--c);box-shadow:inset 0 -8px 0 rgba(0,0,0,.18);color:#fff;font-family:'Outfit',sans-serif;cursor:pointer}
  .oc-pump:active{transform:translateY(3px)}
  .oc-p1{--c:#6d52f0}.oc-p2{--c:#2f86e8}.oc-p3{--c:#18a077}
  .oc-screen{width:88%;background:#0f1630;color:#7dffcf;border:2px solid #fff;border-radius:8px;font-size:14px;font-weight:800;padding:4px 0;white-space:nowrap}
  .oc-ico{width:54px;height:54px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center}
  .oc-ico svg{width:38px;height:38px}
  .oc-pump b{font-size:13px;font-weight:800;line-height:1.2;min-height:32px;display:flex;align-items:center;text-align:center}
  .oc-hose{position:absolute;right:-7px;top:36px;width:10px;height:44px;border:4px solid #ffd23f;border-left:0;border-radius:0 12px 12px 0}
  .oc-ground{height:10px;margin:0 -4px;background:#8f86b8;border-radius:4px}
  .oc-need{animation:ocNeed 1.4s ease-in-out infinite}
  @keyframes ocNeed{0%,100%{box-shadow:inset 0 -8px 0 rgba(0,0,0,.18),0 0 0 2px #ffe45c}50%{box-shadow:inset 0 -8px 0 rgba(0,0,0,.18),0 0 0 6px #ffe45c,0 0 22px 8px #ffd23f}}
  .oc-flag{position:absolute;bottom:100%;left:50%;transform:translateX(-50%);margin-bottom:8px;background:#ffe45c;color:#6b4a00;font-size:11px;font-weight:800;border-radius:99px;padding:3px 8px;white-space:nowrap}
  @media (max-width:340px){.oc-pumps{gap:7px}.oc-pump b{font-size:11px}.oc-screen{font-size:12px}}
  @media (prefers-reduced-motion:reduce){.oc-need{animation:none}}
  .oc-list{display:flex;flex-direction:column;gap:8px;font-size:14px;line-height:1.4}
  .oc-list div{background:#fff;border-radius:12px;padding:9px 12px}
  .oc-dash{animation:ocDash 1.2s ease-in-out!important}
  @keyframes ocDash{35%{transform:translateX(90px) scale(1.1)}60%{transform:translateX(-70px)}}
  .oc-me{transition:transform 1.2s ease-in-out}
  .oc-hidden{z-index:3!important}
  .oc-hidden .oc-art{animation:ocSwim 1.6s ease-in-out infinite}
  .oc-hidden .oc-art>svg:not(.oc-eyes),.oc-hidden .oc-art>span{opacity:0}
  .oc-fading .oc-art>svg:not(.oc-eyes),.oc-fading .oc-art>span{animation:ocGo .9s ease-in}
  .oc-hidden .oc-tag,.oc-hidden .oc-halo{opacity:0}
  @keyframes ocGo{from{opacity:1}}
  .oc-eyes{position:absolute;inset:0;width:100%;height:100%;overflow:visible;filter:drop-shadow(0 0 4px #fff)}
  .oc-eyes .look{animation:ocGlance 1.8s ease-in-out infinite}
  @keyframes ocGlance{0%,20%,100%{transform:translate(0,0)}35%,50%{transform:translate(-4px,0)}65%,85%{transform:translate(4px,0)}}
  .oc-trail{position:absolute;width:12px;height:12px;margin:-6px;border-radius:50%;border:2px solid #fff;background:rgba(255,255,255,.45);z-index:2;pointer-events:none;animation:ocTrail .6s ease-out forwards}
  @keyframes ocTrail{to{opacity:0;transform:translateY(-18px) scale(.3)}}
  .oc-burst{position:absolute;left:50%;top:45%;width:16px;height:16px;margin:-8px;border-radius:50%;background:rgba(255,255,255,.55);border:2px solid #fff;pointer-events:none;animation:ocBurst 1.1s ease-out forwards}
  @keyframes ocBurst{to{transform:translate(var(--x),var(--y)) scale(1.7);opacity:0}}
  .oc-say{position:absolute;left:50%;top:36%;transform:translateX(-50%);z-index:4;white-space:nowrap;font-weight:800;font-size:17px;color:#211747;background:#fff;border-radius:99px;padding:7px 16px;animation:seaPop .35s ease-out;pointer-events:none}
  .oc-huh{position:absolute;right:4px;top:-20px;width:26px;height:26px;border-radius:50%;background:#ffe45c;color:#6b4a00;font:800 18px/26px 'Outfit',sans-serif;font-style:normal;animation:ocHuh .7s ease-in-out infinite alternate}
  @keyframes ocHuh{to{transform:translateY(-6px) rotate(12deg)}}
  .oc-look .oc-art{animation:ocLook 1s ease-in-out infinite}
  @keyframes ocLook{25%{transform:rotate(-9deg) translateX(-5px)}75%{transform:rotate(9deg) translateX(5px)}}
  .oc-scared .oc-art{animation:ocJump .6s ease-out 2}
  @keyframes ocJump{40%{transform:translateY(-22px) scale(1.15) rotate(-8deg)}}
  .oc-sneak{position:absolute;left:50%;transform:translateX(-50%);top:45%;z-index:5;min-height:46px;border:3px solid #ffe45c;border-radius:99px;background:#e0245e;color:#fff;font:800 16px 'Outfit',sans-serif;padding:8px 18px;cursor:pointer;white-space:nowrap;animation:ocPulse 1s ease-in-out infinite}
  @keyframes ocPulse{50%{transform:translateX(-50%) scale(1.08)}}
  .oc-ring{position:absolute;left:50%;top:50%;width:70px;height:70px;margin:-35px 0 0 -35px;border-radius:50%;border:3px solid #fff;opacity:0;pointer-events:none;animation:ocRing 1.6s ease-out 2}
  @keyframes ocRing{0%{opacity:.9;transform:scale(.4)}100%{opacity:0;transform:scale(3)}}
  .oc-puff{position:absolute;left:4px;bottom:6px;width:18px;height:18px;border-radius:50%;background:#c7e86b;opacity:0;pointer-events:none;animation:ocPuff 1.4s ease-out}
  @keyframes ocPuff{15%{opacity:.95}100%{opacity:0;transform:translate(-56px,30px) scale(2.6)}}
  @keyframes ocSwim{50%{transform:translateY(-6px)}}
  .oc-ink{position:absolute;z-index:3;pointer-events:none;overflow:visible}
  .oc-ink .dr{animation:ocDrip 2.2s ease-in infinite}
  .oc-ink .dr:nth-of-type(2n){animation-delay:.8s}
  @keyframes ocDrip{50%{transform:translateY(2.2px)}}
  .oc-jet{position:absolute;z-index:6;transform-origin:0 50%;background:linear-gradient(90deg,#2f1a5c,#4a2a8a 70%,#2f1a5c);clip-path:polygon(0 38%,100% 0,100% 100%,0 62%);pointer-events:none;animation:ocJet .62s ease-out forwards}
  @keyframes ocJet{0%{scale:0 1;opacity:1}40%{scale:1 1;opacity:1}100%{scale:1 1;opacity:0}}
  .oc-splat{position:absolute;z-index:6;transform:translate(-50%,-50%);border-radius:58% 42% 55% 45%/48% 58% 42% 52%;background:radial-gradient(circle at 38% 32%,#6a4bb5 0 6%,#2f1a5c 7% 100%);animation:ocSplat .9s ease-out forwards;pointer-events:none}
  @keyframes ocSplat{0%{scale:.2}25%{scale:1.1}80%{scale:1;opacity:1}100%{scale:1;opacity:0}}
  .oc-wrap{position:absolute;z-index:6;width:130px;height:130px;margin:-65px;border-radius:50%;border:8px dashed #a56bff;box-shadow:0 0 18px #c79bff,inset 0 0 18px #c79bff;animation:ocWrap .9s ease-out forwards;pointer-events:none}
  @keyframes ocWrap{0%{scale:1.9;rotate:0deg;opacity:0}30%{opacity:1}100%{scale:.55;rotate:540deg;opacity:.9}}
  .oc-venom .oc-art>svg,.oc-venom .oc-art>img{filter:drop-shadow(0 0 12px #b46bff) hue-rotate(60deg) saturate(1.6)}
  @media (prefers-reduced-motion:reduce){.oc-art,.oc-chomp,.oc-ring,.oc-puff,.oc-burst,.oc-huh,.oc-sneak,.oc-dangle,.oc-spark,.oc-eye-swing,.oc-eye-bob,.oc-pupil,.oc-bub,.oc-mad,.oc-angry .oc-art,.oc-eyes .look,.oc-hidden .oc-art>svg,.oc-charge,.oc-quake,.oc-flash,.oc-talking .oc-art,.oc-speech,.oc-ink .dr,.oc-jet,.oc-wrap,.oc-splat{animation:none!important}.oc-flash{display:none}.oc-me{transition:none}}`;
  document.head.insertAdjacentHTML('beforeend','<style>'+css+NPC.css+'</style>');

  const G=()=>window.Game.kit;
  const el=()=>document.getElementById('ocean');
  const esc=s=>stEscapeHtml(String(s==null?'':s));
  const BITE='<svg class="oc-bite" viewBox="0 0 22 18" aria-hidden="true"><path d="M1 0 L3 10 Q7 9 7 14 Q11 12 12 17 Q17 14 17 9 L21 0 Z" fill="#1fb3e8" stroke="#e8344f" stroke-width="2.5" stroke-linejoin="round"/></svg>';

  // 被八爪鱼喷到：一大团黑墨留在身上（带两只小眼睛），答对题恢复后才消失；其余仍是缺口
  // 墨只盖住身体中间（左、上、宽、高，占整张图的百分比），尾巴、鳍、触手和头型露在外面，还认得出是谁
  const INKBOX={fish:[24,16,56,66],shark:[24,10,44,52],reefshark:[30,30,40,52],octopus:[27,4,46,62],jellyfish:[28,4,44,58],manta:[40,14,48,70]};
  // 溅墨：一块块深紫墨渍散在身体上（形状按物种固定，不会每次重画都变），带滴墨和小墨点，生物原来的样子仍看得见
  const inkSvg=(()=>{
    const rnd=seed=>()=>((seed=(seed*16807)%2147483647)-1)/2147483646;
    const blob=(cx,cy,r,R)=>{ const n=9, pts=[]; for(let i=0;i<n;i++){ const a=i/n*Math.PI*2, k=r*(.72+R()*.5); pts.push([cx+Math.cos(a)*k,cy+Math.sin(a)*k*.85]); }
      let d=''; for(let i=0;i<n;i++){ const p=pts[i], q=pts[(i+1)%n], m=[(p[0]+q[0])/2,(p[1]+q[1])/2]; d+=(i?'Q':'M')+(i?p[0].toFixed(1)+' '+p[1].toFixed(1)+' ':'')+(i?m[0].toFixed(1)+' '+m[1].toFixed(1):((p[0]+pts[n-1][0])/2).toFixed(1)+' '+((p[1]+pts[n-1][1])/2).toFixed(1)); }
      return d+'Z'; };
    const SPOTS=[[20,22,15],[50,30,18],[80,20,14],[32,46,13],[68,46,14],[52,10,9]];
    const DROPS=[[20,34,16],[68,56,6],[50,46,10],[32,56,5],[82,30,10]];
    const DOTS=[[10,38,2.2],[90,36,2],[58,57,2.4],[86,6,1.8],[12,8,2],[44,56,1.6]];
    return sp=>{ const R=rnd([...String(sp)].reduce((h,c)=>h*31+c.charCodeAt(0),7)%2147483000+11), box=INKBOX[sp]||[6,4,88,92];
      let g='';
      SPOTS.forEach(o=>{ g+=`<path d="${blob(o[0],o[1],o[2],R)}" fill="#2f1a5c"/><ellipse cx="${o[0]-o[2]*.3}" cy="${o[1]-o[2]*.35}" rx="${o[2]*.22}" ry="${o[2]*.12}" fill="#6a4bb5" opacity=".7"/>`; });
      DROPS.forEach(o=>{ g+=`<g class="dr"><rect x="${o[0]-1.8}" y="${o[1]}" width="3.6" height="${o[2]}" rx="1.8" fill="#2f1a5c"/><circle cx="${o[0]}" cy="${o[1]+o[2]}" r="2.6" fill="#2f1a5c"/></g>`; });
      DOTS.forEach(o=>{ g+=`<circle cx="${o[0]}" cy="${o[1]}" r="${o[2]}" fill="#2f1a5c"/>`; });
      return `<svg class="oc-ink" aria-hidden="true" viewBox="0 0 100 64" preserveAspectRatio="xMidYMid meet" style="left:${box[0]}%;top:${box[1]}%;width:${box[2]}%;height:${box[3]}%">${g}</svg>`; };
  })();
  const ink=inkSvg;
  // 被八爪鱼喷到时用画好的原画墨渍层（透明PNG，盖在任何颜色上）；每种生物和头型各一张，按原图画布位置对齐
  const INKIMG={fish:[0,0,120,78],shark:[-6,-48,276,250],octopus:[0,0,120,112],jellyfish:[0,0,120,124],reefshark:[0,0,160,88]};
  const inkStyle=(sp,st)=>{ const m=PET_META[sp]; return (m&&m.styles&&m.styles.length)?(st||0):0; };
  const inkImg=(sp,st)=>{ const b=INKIMG[sp]; return b?`<image class="oc-inkimg" href="ocean/ink-${sp}-${inkStyle(sp,st)}.png" x="${b[0]}" y="${b[1]}" width="${b[2]}" height="${b[3]}" preserveAspectRatio="none" style="pointer-events:none"></image>`:''; };
  const withInk=(h,sp,st)=>{ const im=inkImg(sp,st), i=h.lastIndexOf('</svg>'); return (im&&i>0)?h.slice(0,i)+im+h.slice(i):h; };
  const octoHurt=p=>!!p.hurt&&(p.hurt_by||p.hurtBy)==='octopus';
  // 被咬：真的从动物身上咬掉一块（沿轮廓挖出带齿的缺口，露出背景），不再贴一个浮在外面的图标
  // 缺口位置按每种生物每种头型预先算在轮廓边缘上；假同学没人帮它们答题，永远不会恢复，身上有3个缺口
  const BITEPTS={"fish-0":[[67.1,66.0,80],[46.0,62.5,125],[57.6,12.5,-100]],"shark-0":[[109.9,169.6,100],[64.3,4.0,-125],[209.5,129.1,25]],"shark-1":[[109.8,169.7,100],[64.3,4.5,-125],[209.5,129.3,25]],"shark-2":[[109.8,169.7,100],[64.3,4.5,-125],[209.5,129.2,25]],"octopus-0":[[95.5,28.9,-40],[24.6,29.2,-140],[107.7,71.5,15]],"octopus-1":[[89.7,37.8,-40],[30.4,38.1,-140],[108.4,75.7,15]],"octopus-2":[[98.0,25.5,-40],[22.1,25.9,-140],[107.4,70.2,15]],"jellyfish-0":[[95.9,29.9,-40],[24.1,30.3,-140]],"jellyfish-1":[[91.2,37.0,-40],[28.4,37.3,-140]],"reefshark-0":[[84.7,71.9,80],[67.8,65.7,125],[119.4,36.5,-75]]};
  let bmUid=0;
  const hashOf=v=>[...String(v||'')].reduce((h,c)=>(h*31+c.charCodeAt(0))>>>0,7);
  const biteCircles=(x,y,ang,r)=>{ const a=ang*Math.PI/180, ix=-Math.cos(a), iy=-Math.sin(a), tx=-iy, ty=ix, cx=x+ix*r*.3, cy=y+iy*r*.3;
    return `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${(r*.72).toFixed(1)}"/><circle cx="${(cx+tx*r*.78).toFixed(1)}" cy="${(cy+ty*r*.78).toFixed(1)}" r="${(r*.42).toFixed(1)}"/><circle cx="${(cx-tx*r*.78).toFixed(1)}" cy="${(cy-ty*r*.78).toFixed(1)}" r="${(r*.42).toFixed(1)}"/>`; };
  const withBites=(h,p,n)=>{
    const sp=p.species, key=sp+'-'+inkStyle(sp,p.style), pts=BITEPTS[key], vb=INKIMG[sp];
    if(!pts||!vb) return h;
    const k=n>=pts.length?pts:[pts[hashOf(p.id)%pts.length]], r=Math.max(vb[2],vb[3])*.1, id='oc-bm'+(++bmUid);
    const open=h.indexOf('>')+1, close=h.lastIndexOf('</svg>'); if(open<=0||close<=open) return h;
    const circ=k.map(q=>biteCircles(q[0],q[1],q[2],r)).join(''), W=(r*.34).toFixed(1), box=`maskUnits="userSpaceOnUse" x="${vb[0]}" y="${vb[1]}" width="${vb[2]}" height="${vb[3]}"`, rect=`<rect x="${vb[0]}" y="${vb[1]}" width="${vb[2]}" height="${vb[3]}"`;
    // 缺口本身：挖掉；缺口边缘：同一张图染成红色，只留下缺口外面一圈细边（红边）
    const m=`<defs><mask id="${id}" ${box}>${rect} fill="#fff"/><g fill="#000">${circ}</g></mask>`+
      `<mask id="${id}r" ${box}>${rect} fill="#000"/><g fill="#fff" stroke="#fff" stroke-width="${W}" stroke-linejoin="round">${circ}</g><g fill="#000">${circ}</g></mask>`+
      `<filter id="${id}f" x="-5%" y="-5%" width="110%" height="110%" color-interpolation-filters="sRGB"><feFlood flood-color="#e8344f"/><feComposite in2="SourceAlpha" operator="in"/></filter></defs>`;
    const art=h.slice(open,close);
    return h.slice(0,open)+m+`<g mask="url(#${id})">`+art+`</g><g mask="url(#${id}r)" filter="url(#${id}f)">`+art+'</g></svg>';
  };
  // 魔鬼鱼是一张图片，用遮罩挖缺口
  // 缺口位置都在魔鬼鱼身体上（透明处挖了看不出来）；每个缺口由三个圆组成，边缘带齿
  const MANTASPOTS=[[55,55],[40,68],[70,62]];
  const mantaBites=(h,p,n)=>{
    const k=n>=3?MANTASPOTS:[MANTASPOTS[hashOf(p.id)%3]];
    const hole=(x,y,r)=>`radial-gradient(circle at ${x}% ${y}%,transparent 0 ${r}%,#000 ${(r+.6).toFixed(1)}%)`;
    const g=k.map(q=>[hole(q[0],q[1],5.2),hole(q[0]-4,q[1]+1.5,3),hole(q[0]+4,q[1]+1.5,3)].join(',')).join(',');
    return h.replace('<img ',`<img style="-webkit-mask-image:${g};mask-image:${g};-webkit-mask-composite:source-in;mask-composite:intersect" `);
  };
  const woundMark=p=>(p.hurt_by||p.hurtBy)==='octopus'&&p.species==='manta'?ink(p.species):'';

  function picture(p){
    let h;
    if(p.species==='manta') h=`<img alt="Manta ray" data-manta="${p.colour}" src="ocean/manta-${p.colour}-d.png">`;
    else h=G().art(p.species,p.colour,p.style);
    if(!p.hurt) return h;
    if(octoHurt(p)&&p.species!=='manta') return withInk(h,p.species,p.style);   // 被八爪鱼喷：原画墨渍（已带创可贴和抓痕）
    if(octoHurt(p)) return h;
    return p.species==='manta'?mantaBites(h,p,p.bot?3:1):withBites(h,p,p.bot?3:1);
  }
  function lv(e){ return G().levelOf(e); }

  function petButton(p,mine,pos){
    const level=lv(p.energy);
    return `<button type="button" class="oc-pet${mine?' oc-me':''}${!mine&&target===p.id?' on':''}" data-pet="${p.id}"${pos?` style="left:${pos[0]}%;top:${pos[1]}%"`:''}>
      ${level<3?'<span class="oc-halo" title="New player protection"></span>':''}
      <span class="oc-art">${picture(p)}${p.hurt?woundMark(p):''}</span>${!p.hurt&&p.shield?'<i class="oc-badge">\u{1F6E1}\uFE0F</i>':''}
      <span class="oc-tag">${mine?'You \u00B7 ':''}${esc(p.name)} \u00B7 Lv ${level}</span></button>`;
  }

  // 打中后的样子：零件半掉下来，用电线吊着晃
  const wire=(x1,y1,x2,y2)=>`<path d="M${x1} ${y1} q ${(x2-x1)/2-18} ${(y2-y1)/2} ${(x2-x1)/2} ${(y2-y1)/2} t ${(x2-x1)/2} ${(y2-y1)/2}" fill="none" stroke="#211747" stroke-width="9" stroke-linecap="round"/><path d="M${x1} ${y1} q ${(x2-x1)/2-18} ${(y2-y1)/2} ${(x2-x1)/2} ${(y2-y1)/2} t ${(x2-x1)/2} ${(y2-y1)/2}" fill="none" stroke="#ff5a5a" stroke-width="3" stroke-linecap="round"/>`;
  const spark=(x,y)=>`<path class="oc-spark" d="M${x} ${y-20}l6 14 15-6-9 13 11 11-16-2-3 16-8-14-14 7 7-14-11-11 16 3z" fill="#ffe45c" stroke="#f47920" stroke-width="3"/>`;
  const dangle=(x,y,dx,dy,part,delay)=>`<g class="oc-dangle" style="transform-origin:${x}px ${y}px;animation-delay:${delay}s">${wire(x,y,x+dx,y+dy)}${part}</g>`;
  function broken(kind){
    const dark=kind==='x'?'#647a96':'#7f8ea8', body=kind==='x'?'#9fb4c9':'#b8c4d6';
    let art=NPC[kind].replace('style="display:block"','style="display:block;overflow:visible"');
    const open=art.slice(0,art.indexOf('>')+1);
    return `${open}<g transform="rotate(9 142 100)"><path d="M110 52 L132 24 L160 52 Z" fill="${dark}"/><path d="M118 148 L134 172 L152 148 Z" fill="${dark}"/><rect x="52" y="48" width="180" height="104" rx="50" fill="${body}"/><path d="M108 50 l-10 30 16 18 -14 24 8 28" fill="none" stroke="#211747" stroke-width="6"/><circle cx="92" cy="70" r="5" fill="${dark}"/><circle cx="124" cy="130" r="5" fill="${dark}"/><rect x="160" y="70" width="58" height="40" rx="18" fill="#1f2b47"/><circle cx="178" cy="90" r="9" fill="#7ff6ff"/><path d="M196 84l12 12m0-12l-12 12" stroke="#ff5a5a" stroke-width="5" stroke-linecap="round"/><path d="M172 128 q18 -12 36 0" fill="none" stroke="#1f2b47" stroke-width="5" stroke-linecap="round"/></g>
      ${dangle(62,100,-12,66,`<g transform="translate(-12 66) rotate(-70 50 100)"><path d="M62 100 L18 62 Q30 100 18 138 Z" fill="${dark}"/></g>`,0)}
      <g class="oc-eye-swing" style="transform-origin:204px 96px"><g class="oc-eye-bob" style="transform-origin:218px 130px">${wire(204,96,230,166)}<circle cx="230" cy="172" r="30" fill="#fff" stroke="#1f2b47" stroke-width="7"/><g class="oc-pupil"><circle cx="230" cy="172" r="14" fill="#2f86e8"/><circle cx="230" cy="172" r="8" fill="#1f2b47"/><circle cx="225" cy="166" r="4" fill="#fff"/></g></g></g>
      ${[0,1,2].map(i=>`<circle class="oc-bub" cx="${214+i*14}" cy="${150-i*8}" r="${9-i*2}" fill="rgba(255,255,255,.5)" stroke="#fff" stroke-width="3" style="animation-delay:${i*.8}s"/>`).join('')}
      ${dangle(166,52,50,8,`<g transform="translate(216 60) rotate(120)"><path d="M0 0 V-24" stroke="${dark}" stroke-width="7"/><circle cx="0" cy="-30" r="13" fill="#ffd23f"/></g>`,-.3)}
      ${spark(62,92)}${spark(178,42)}</svg>`;
  }
  // Titan：最新打中的那个零件吊在电线上，下一次再打才掉
  const HANG={Tail:[62,100,-22,46],Feel:[178,48,38,22],Top:[129,52,-62,40],Bot:[135,148,14,40],Gill:[108,100,-30,70]};

  function robot(kind,d){
    const done=(d.hit_today||[]).indexOf(kind)>=0||(demo&&demo.hit===kind), name=kind==='x'?'Roby X':'Roby Mini';
    const pic=done?broken(kind):NPC[kind];
    return `<button type="button" class="oc-pet${target===kind?' on':''}${done?' oc-broken':''}${broke===kind?' oc-hit':''}" data-pet="${kind}" style="left:${kind==='x'?65:3}%;top:${done?69:80}%">
      <span class="oc-art">${pic}</span><span class="oc-tag"><b class="oc-npc">NPC</b>${name}</span></button>`;
  }

  function titan(d){
    const hits=d.titan.hits, order=['Tail','Feel','Top','Bot','Gill','Body'];
    let art=NPC.titan;
    let loose='';
    order.forEach((k,i)=>{
      const hang=i===hits-1&&hits<6&&HANG[k];
      if(hang){
        const m=art.match(new RegExp('<g class="tp t'+k+' T'+k+'">(.*?)</g>'));
        if(m){ const [x,y,dx,dy]=hang; art=art.replace(m[0],''); loose=dangle(x,y,dx,dy,`<g transform="translate(${dx} ${dy}) rotate(${dx<0?-28:28} ${x} ${y})">${m[1]}</g>`,0)+spark(x,y); return; }
      }
      art=art.replace('T'+k,i<hits?'was':'');
    });
    art=art.replace('</svg>',loose+'</svg>');
    art=art.replace(/width="\d+" height="\d+"/,'width="100%" height="84"');
    return `<div class="oc-titan"><button type="button" class="oc-pet${target==='titan'?' on':''}${broke==='titan'?' oc-hit':''}" data-pet="titan" style="position:static;width:100%">
      <span class="oc-art" style="height:84px">${hits>=6&&broke!=='titan'?'<span style="font-size:30px">\u{1F4A5}</span>':art}</span>
      <span class="oc-tag"><b class="oc-npc">NPC</b>Roby Titan</span></button>
      <div class="oc-hp" aria-label="${hits} of 6 hits">${[0,1,2,3,4,5].map(i=>`<i class="${i<hits?'hit':''}"></i>`).join('')}</div>
      <div style="font:700 11px 'Outfit';color:#fff;text-shadow:0 1px 3px #06466b">${hits>=6?'Back tomorrow':hits===5?'Only 1 hit left!':(6-hits)+' hits left'}</div></div>`;
  }

  function me(d){ const p=d.pet||{}; return {id:d.me,species:p.species,colour:p.colour,style:p.style,name:p.nickname||PET_META[p.species].name,energy:d.energy,hurt:!!d.hurt,hurtBy:d.hurt&&d.hurt.by_species,shield:d.shield}; }

  function choice(d){
    const cards=d.cards, hurt=!!d.hurt;
    if(!target) return {info:'Tap a Roby or a classmate to choose a target.',btn:'Pick a target',off:true};
    if(target==='mini'||target==='x'){
      const name=target==='x'?'Roby X':'Roby Mini';
      if((d.hit_today||[]).indexOf(target)>=0) return {info:name+' is rebuilding. Come back tomorrow.',btn:'Rebuilding',off:true};
      return cards>0?{info:'Target: '+name+'.',btn:'Attack '+name}:{info:'Get 4 of 5 in S&T to earn an attack card.',btn:'No attack cards',off:true};
    }
    if(target==='titan'){
      if(d.titan.hits>=6) return {info:'Roby Titan is down. It returns tomorrow.',btn:'Defeated',off:true};
      return cards>0?{info:'Target: Roby Titan. The whole class fights it.',btn:'Attack Roby Titan'}:{info:'Get 4 of 5 in S&T to earn an attack card.',btn:'No attack cards',off:true};
    }
    const p=(d.others||[]).find(o=>o.id===target);
    if(!p) return {info:'Tap another target.',btn:'Pick a target',off:true};
    if(lv(p.energy)<3) return {info:esc(p.name)+' is a new player and is protected.',btn:'Protected',off:true};
    if(lv(d.energy)<3) return {info:'Reach Level 3 before you bite classmates.',btn:'Level 3 needed',off:true};
    if(hurt) return {info:'Heal your buddy first.',btn:'Heal first',off:true};
    if(p.bot&&p.bitten_today) return {info:'You already bit '+esc(p.name)+' today. Try another one.',btn:'Bitten today',off:true};
    if(!p.bot&&(p.hurt||p.bitten_today)) return {info:esc(p.name)+' was already bitten. Pick another one.',btn:'Already bitten',off:true};
    return cards>0?{info:'Target: '+esc(p.name)+(p.shield?' (has a shield).':'.'),btn:'Bite '+esc(p.name)}:{info:'Get 4 of 5 in S&T to earn an attack card.',btn:'No attack cards',off:true};
  }

  // 同学之间的留言：只能从这 8 句里选（数据库里也只存 0–7 的编号，所以不会出现别的内容）
  const NOTES=['Boo! Got you!','Nice buddy, sorry!','Catch me if you can!','Good game!','You swim so well!','See you at the top!','I am coming back!','Heal up soon!'];
  window.OceanNotes=NOTES;
  let noteFor=null, dmOff=false, dmFirst=true, dmRow=0; const dmSeen=new Set(), dmItems=[];
  try{ dmOff=localStorage.getItem('oc-dm-off')==='1'; }catch(e){}
  const noteText=n=>(n!=null&&NOTES[n])?NOTES[n]:'';
  async function leaveNote(i){
    noteFor=null; draw();
    try{ const r=await sbFetch('rpc/ocean_leave_note',{method:'POST',body:{p_note:i}}); if(r&&r.ok) G().toast('Message sent!','soft'); await G().refresh(true); }catch(e){ console.warn('note failed',e); }
    draw();
  }
  // 弹幕：把最近的战况（和同学留言）从右往左飘过海面。每次重画后补回，所以不会被打断
  function dmFeed(d){
    const fresh=(d.log||[]).slice().reverse().filter(l=>l.id!=null&&!dmSeen.has(l.id));
    fresh.forEach(l=>dmSeen.add(l.id));
    if(dmOff||matchMedia('(prefers-reduced-motion:reduce)').matches) { dmFirst=false; return; }
    const now=Date.now(), pick=fresh.slice(dmFirst?-6:-4);
    dmFirst=false;
    pick.forEach((l,i)=>dmItems.push({html:logText(l),mine:!!(l.mine||l.me_bitten),note:l.note!=null,row:dmRow++%4,start:now+i*1500}));
  }
  // 同学们在海里悠闲地游来游去：每只一条自己的慢路线，重画后接着游，不会跳回原位
  const T0=performance.now();
  // 同学们在海里悠闲地游：每帧算一次，互相保持距离（不会叠在一起），鲨鱼追小鱼但不会贴上去
  const swim={}; let swimEls={}, swimObst=[], swimBox=null, swimRun=false, swimSea={w:0,h:0}, swimLast=0;
  const SHARKS=/^(shark|reefshark)$/;
  function paintDrift(box){
    if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const sea=box.querySelector('.oc-sea'), world=box.querySelector('.oc-world'); if(!sea||!world) return;
    const W=sea.clientWidth, H=sea.clientHeight; if(!W||!H) return;
    const d=G().data()||{}, sp={}; (d.others||[]).forEach(p=>sp[p.id]=p.species);
    box.querySelectorAll('.oc-decoy').forEach(n=>n.remove());
    if((d.others||[]).some(p=>SHARKS.test(p.species))&&!(d.others||[]).some(p=>p.species==='fish')){
      const f=document.createElement('div'); f.className='oc-pet oc-decoy'; f.dataset.pet='__decoy'; f.style.cssText='left:64%;top:30%;width:16%;pointer-events:none;cursor:default';
      f.innerHTML='<span class="oc-art">'+G().art('fish',1,0)+'</span>'; world.appendChild(f); sp['__decoy']='fish';
    }
    const wr=world.getBoundingClientRect();
    swimObst=[]; box.querySelectorAll('.oc-world .oc-me, .oc-world [data-pet="mini"], .oc-world [data-pet="x"], .oc-world .oc-titan').forEach(n=>{ const r=n.getBoundingClientRect(); swimObst.push({x:r.left-wr.left+r.width/2,y:r.top-wr.top+r.height/2,hw:r.width*.42,hh:r.height*.45}); });
    swimEls={}; swimSea={w:W,h:H}; swimBox=box;
    box.querySelectorAll('.oc-world .oc-pet[data-pet]:not(.oc-me)').forEach(b=>{
      const id=b.dataset.pet; if(/^(mini|x|titan)$/.test(id)) return;
      const w=b.offsetWidth, ht=b.offsetHeight, hx=b.offsetLeft+w/2, hy=b.offsetTop+ht/2;
      let st=swim[id]; if(!st||Math.abs(st.hx-hx)>1||Math.abs(st.hy-hy)>1){ st=swim[id]={x:hx,y:hy,vx:0,vy:0,hx,hy,wx:hx,wy:hy,t:0,face:1}; }
      st.w=w; st.ht=ht; st.sp=sp[id]||''; swimEls[id]=b; apply(id);
    });
    Object.keys(swim).forEach(k=>{ if(!swimEls[k]) delete swim[k]; });
    if(!swimRun){ swimRun=true; swimLast=performance.now(); requestAnimationFrame(swimStep); }
  }
  function apply(id){
    const b=swimEls[id], st=swim[id]; if(!b||!st) return;
    b.style.translate=(st.x-st.hx)+'px '+(st.y-st.hy)+'px';
    const art=b.querySelector('.oc-art'); if(art) art.style.scale=st.face<0?'-1 1':'1 1';
  }
  function swimStep(now){
    const box=swimBox;
    if(!box||!document.body.contains(box)){ swimRun=false; return; }
    const dt=Math.min(.05,(now-swimLast)/1000); swimLast=now;
    const {w:W,h:H}=swimSea, ids=Object.keys(swim).filter(k=>swimEls[k]);
    const fishes=ids.filter(k=>swim[k].sp==='fish'&&k!=='__decoy'), prey=fishes.length?fishes:ids.filter(k=>k==='__decoy');
    const sharks=ids.filter(k=>SHARKS.test(swim[k].sp)&&k!==target);
    const rnd=(a,b)=>a+Math.random()*(b-a);
    ids.forEach(id=>{
      const st=swim[id]; st.t-=dt;
      const frozen=id===target, isPrey=prey.indexOf(id)>=0&&sharks.length, isShark=sharks.indexOf(id)>=0&&prey.length;
      const zx=(isPrey||isShark)?W*.3:W*.1, zy=(isPrey||isShark)?H*.16:H*.06;
      let sx=0, sy=0, spd=16;
      if(isShark){ const p=swim[prey[sharks.indexOf(id)%prey.length]]; const dx=p.x-st.x, dy=p.y-st.y, dist=Math.hypot(dx,dy)||1; spd=26; if(dist>150){ sx=dx/dist; sy=dy/dist; } }
      else if(isPrey){ let fx=0,fy=0,near=false; sharks.forEach(k=>{ const q=swim[k], dx=st.x-q.x, dy=st.y-q.y, dist=Math.hypot(dx,dy)||1; if(dist<230){ near=true; fx+=dx/dist; fy+=dy/dist; } });
        if(near){ const m=Math.hypot(fx,fy)||1; sx=fx/m; sy=fy/m; spd=32; } }
      if(!sx&&!sy){ if(st.t<=0||Math.hypot(st.wx-st.x,st.wy-st.y)<8){ st.wx=st.hx+rnd(-zx,zx); st.wy=st.hy+rnd(-zy,zy); st.t=rnd(5,10); } const dx=st.wx-st.x, dy=st.wy-st.y, dist=Math.hypot(dx,dy)||1; sx=dx/dist; sy=dy/dist; }
      let ax=sx*spd, ay=sy*spd;
      // 互相保持距离：别的同学、我的宠物、Roby 都当作要躲开的东西
      const hw=st.w*.4, hh=st.ht*.45;
      const push=(ox,oy,ohw,ohh)=>{ let dx=st.x-ox, dy=st.y-oy; if(!dx&&!dy){ dx=Math.random()-.5; dy=Math.random()-.5; } const q=Math.hypot(dx/(hw+ohw+10),dy/(hh+ohh+10)); if(q<1.2){ const m=Math.hypot(dx,dy)||1, f=(1.2-q)*420; ax+=dx/m*f; ay+=dy/m*f; } };
      ids.forEach(k=>{ if(k!==id){ const o=swim[k]; push(o.x,o.y,o.w*.4,o.ht*.45); } });
      swimObst.forEach(o=>push(o.x,o.y,o.hw,o.hh));
      if(frozen){ ax=0; ay=0; }
      st.vx+=(ax-st.vx)*Math.min(1,dt*2.2); st.vy+=(ay-st.vy)*Math.min(1,dt*2.2);
      st.x+=st.vx*dt; st.y+=st.vy*dt;
      st.x=Math.max(st.w/2+4,Math.min(W-st.w/2-4,st.x)); st.y=Math.max(st.ht/2+46,Math.min(H-st.ht/2-4,st.y));
      if(st.vx>5) st.face=1; else if(st.vx<-5) st.face=-1;
      apply(id);
    });
    requestAnimationFrame(swimStep);
  }
  function paintDan(box){
    const sea=box&&box.querySelector('.oc-sea'); if(!sea) return;
    const old=sea.querySelector('.oc-dan'); if(old) old.remove();
    const now=Date.now(), DUR=10000;
    for(let i=dmItems.length-1;i>=0;i--) if(now>dmItems[i].start+DUR+500) dmItems.splice(i,1);
    if(dmOff||!dmItems.length) return;
    const layer=document.createElement('div'); layer.className='oc-dan'; layer.style.setProperty('--w',sea.clientWidth+'px');
    dmItems.forEach(it=>{ const n=document.createElement('span'); n.className='oc-dm'+(it.mine?' me':'')+(it.note?' note':''); n.innerHTML=it.html; n.style.top=(13+it.row*8.5)+'%'; n.style.animationDuration=DUR+'ms'; n.style.animationDelay=(it.start-now)+'ms'; layer.appendChild(n); });
    sea.appendChild(layer);
  }

  function logText(l){
    const who=l.mine?'You':esc(l.who);
    if(l.target==='pet'||/^bot/.test(l.target||'')){
      const v=l.me_bitten?'you':esc(l.victim);
      const nt=noteText(l.note), tail=nt?` \u2014 \u201C${nt}\u201D`:'';
      return (l.blocked?`\u{1F6E1}\uFE0F ${v==='you'?'Your':v+'\u2019s'} shield blocked ${l.mine?'your':who+'\u2019s'} bite`:`\u{1F988} ${who} bit ${v}`)+tail;
    }
    const n={mini:'Roby Mini',x:'Roby X',titan:'Roby Titan'}[l.target];
    return `\u2699\uFE0F ${who} hit ${n}`+(l.first?' \u00B7 \u2B50 First Strike':'')+(l.final?' \u00B7 \u{1F3C6} Final Strike':'');
  }

  // 能量加油站：三台加油机，缺攻击卡时 S&T 那台闪起来
  function station(noCards){
    const I=G().ICON;
    const pump=(go,cls,icon,name,reward,label,flag)=>`<button type="button" class="oc-pump ${cls}" data-go="${go}" aria-label="${label}">
      ${flag?'<span class="oc-flag">Get a card here!</span>':''}
      <span class="oc-hose" aria-hidden="true"></span><span class="oc-screen">${reward}</span><span class="oc-ico">${icon}</span><b>${name}</b></button>`;
    return `<div class="oc-station"><div class="oc-sign">\u26A1 POWER-UP STATION</div>
      <div class="oc-pumps">
        ${pump('cloze','oc-p1',I.cloze,'Cloze','\u26A1+5\u201310','Cloze pump: earn 5 to 10 energy')}
        ${pump('synthesis','oc-p2'+(noCards?' oc-need':''),I.st,'S&amp;T','\u{1F0CF}+1','Synthesis pump: win 1 attack card',noCards)}
        ${pump('mistakes','oc-p3',I.fix,'Fix Mistakes','\u26A1+5','Fix mistakes pump: earn 5 energy')}
      </div><div class="oc-ground" aria-hidden="true"></div></div>`;
  }

  function draw(){
    const box=el(), d=G().data(); if(!box||!d||!d.pet) return;
    const top=box.scrollTop, mine=me(d), level=lv(d.energy), L=G().LEVELS, next=L[level], prev=L[level-1];
    const c=choice(d), skill=SKILL[mine.species];
    const small=art=>`<div class="a">${art}</div>`;
    dmFeed(d);
    let lower='';
    if(panel==='log') lower=`<div class="oc-box oc-list"><b>\u{1F4DC} Battle Log</b>${(d.log||[]).length?d.log.map(l=>`<div>${logText(l)}</div>`).join(''):'<div>No battles yet.</div>'}<button type="button" class="sea-btn" data-act="log">Close</button></div>`;
    if(noteFor) lower=`<div class="oc-box oc-note" id="oc-note"><b>\u{1F4AC} Leave a message for ${esc(noteFor)}?</b><div class="oc-notes">${NOTES.map((t,i)=>`<button type="button" class="sea-btn" data-note="${i}">${t}</button>`).join('')}</div><button type="button" class="oc-skip" data-act="noteskip">No message</button></div>`;
    const noCards=d.cards<1;
    box.innerHTML=`<div class="oc-in">
      <div class="oc-head"><button type="button" data-act="close">\u2039 Practice</button><b>My Ocean</b><button type="button" data-act="help" aria-label="How to play">? Help</button><span class="oc-cards">Attack cards: ${d.cards}</span></div>
      <div class="oc-sea" style="--px:${panX}px">
        <div class="oc-pano" aria-hidden="true"><i style="background-image:url(ocean/bg-left.jpg)"></i><i style="background-image:url(ocean/bg.jpg)"></i><i style="background-image:url(ocean/bg-right.jpg)"></i></div>
        ${panHint?'<div class="oc-hint">\u2190 Drag to look around \u2192</div>':''}
        <button type="button" class="sea-mute oc-sound" data-act="sound" aria-label="${G().muted()?'Turn sound on':'Turn sound off'}">${G().muted()?'\u{1F507}':'\u{1F50A}'}</button>
        <button type="button" class="oc-log" data-act="log">\u{1F4DC} Battle Log</button>
        <button type="button" class="oc-dmbtn" data-act="dm" aria-label="${dmOff?'Show live comments':'Hide live comments'}">${dmOff?'\u{1F4AC}\u2715':'\u{1F4AC}'}</button>
        <div class="oc-world"><div class="oc-crab" aria-hidden="true"><svg viewBox="0 0 300 190"><g class="cr" style="animation-delay:-${(((performance.now()-T0)/1000)%22).toFixed(1)}s"><g transform="translate(20 20)" stroke="#7a2418" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M88 150 l-10 28 M112 150 l-10 28 M136 150 l-10 28 M128 150 l10 28" fill="none"/><path d="M110 150 C60 150 40 90 70 58 C100 30 170 40 190 90 C205 130 175 150 140 150Z" fill="#ffb067" stroke="#a24d17"/><path d="M120 100 m-6 0 a8 8 0 1 1 8 8 a18 18 0 1 1 -18 -18 a30 30 0 1 1 30 30" fill="none" stroke="#c76a22"/><path d="M72 62 l12 16 M96 42 l8 20 M152 48 l-4 20" stroke="#fff3d6" stroke-width="5" fill="none"/><path d="M168 150 C205 150 240 140 236 112 C230 90 205 96 190 112Z" fill="#ee5a3e"/><path d="M200 118 C215 100 246 106 246 128 C246 150 220 158 196 150Z" fill="#ee5a3e"/><path d="M238 126 C262 118 276 92 262 76 C256 98 242 104 232 112Z" fill="#ee5a3e"/><path d="M206 140 C236 150 266 144 276 122 C262 128 246 134 220 128Z" fill="#ee5a3e"/><path d="M214 114 V82 M232 116 V88" fill="none"/><g class="ey"><circle cx="214" cy="76" r="11" fill="#fff"/><circle cx="216" cy="76" r="5" fill="#1f2b47" stroke="none"/></g><g class="ey" style="animation-delay:-.6s"><circle cx="232" cy="82" r="11" fill="#fff"/><circle cx="234" cy="82" r="5" fill="#1f2b47" stroke="none"/></g></g></g><path d="M0 190 V150 Q40 112 110 118 Q170 108 220 126 Q270 118 300 150 V190Z" fill="#ecd08f"/><path d="M26 156 Q80 130 130 136 Q190 128 270 154" fill="none" stroke="#cfae68" stroke-width="4" stroke-linecap="round"/></svg></div>${titan(d)}
        ${(d.others||[]).slice(0,7).map((p,i)=>petButton(p,false,SLOTS[i])).join('')}
        ${petButton(mine,true)}
        ${skill?`<button type="button" class="oc-skill" data-act="skill">\u2728 ${skill[0]}</button>`:''}
        ${robot('mini',d)}${robot('x',d)}</div>
        ${chomp?`<div class="oc-chomp" role="status">${chomp}</div>`:''}
      </div>
      ${d.hurt?`<div class="oc-box oc-hurt"><b>${d.hurt.by_species==='octopus'?'Yuck! '+esc(d.hurt.by)+' squirted ink on you.':'Ouch! '+esc(d.hurt.by)+' bit you.'}</b>${noteText(d.hurt.note)?`<div class="oc-hnote">\u{1F4AC} \u201C${noteText(d.hurt.note)}\u201D</div>`:''}<div>Get 5 right in Cloze or S&amp;T to heal: <b>${d.hurt.done} / 5</b></div><div style="font-size:13px">Your level and energy are safe. Heal to get a shield and +10 energy.${d.hurt.by_species==='octopus'?' The ink washes off when you heal.':''}</div><button type="button" class="sea-btn${repairOpen?'':' sea-breathe'}" data-act="repair" style="margin-top:8px;width:100%">\u{1F527} Repair at the pump</button>${repairOpen?`<div style="font-size:13px;margin-top:8px;text-align:center"><b>Pick a pump:</b></div><div style="display:flex;gap:8px;margin-top:6px"><button type="button" class="sea-btn" data-go="cloze" style="flex:1">Cloze</button><button type="button" class="sea-btn" data-go="synthesis" style="flex:1">S&amp;T</button></div>`:''}</div>`:''}
      <div class="oc-box oc-energy"><div class="oc-row">
        <div class="oc-lv">${small(G().art(mine.species,mine.colour,mine.style))}Lv ${level} now</div>
        <div style="flex:1;min-width:0"><div class="sea-row"><span>\u26A1 Energy</span><span style="color:#5b41ec">${d.energy}${next?' / '+next:''}</span></div>
          <div class="sea-bar"><div style="width:${next?Math.round((d.energy-prev)/(next-prev)*100):100}%"></div></div>
          <div style="font-size:13px;margin-top:4px">${next?`<b>${next-d.energy} more</b> to Level ${level+1}`:'Top level!'}</div></div>
        ${next?`<div class="oc-lv oc-next">${small(G().art(mine.species,mine.colour,mine.style))}Lv ${level+1} next</div>`:''}
      </div></div>
      <div class="oc-info${noCards?' oc-warn':''}" role="status">${noCards?'<b>\u{1F0CF} No attack cards!</b> Power up at the S&amp;T pump to win one.':c.info}</div>
      ${noCards?'':`<div class="oc-btns"><button type="button" class="sea-btn oc-attack" data-act="attack"${c.off||busy?' disabled':''}>${c.btn}</button></div>`}
      ${station(noCards)}
      ${lower}</div>`;
    box.scrollTop=top;
    box.querySelectorAll('[data-pet]').forEach(b=>b.onclick=()=>{ const id=b.dataset.pet; if(id===d.me){ useSkill(); return; } if(dragEat) return; target=id; if(LINES[id]&&!busy&&!sneak) speak(id); else hush(); draw(); });
    const seaEl=box.querySelector('.oc-sea');
    if(seaEl){ let down=false, moved=false, sx=0, p0=0;
      seaEl.addEventListener('pointerdown',e=>{ if(e.target.closest('.oc-log,.oc-dmbtn,.oc-sound,.oc-skill')) return; down=true; moved=false; sx=e.clientX; p0=panX; });
      seaEl.addEventListener('pointermove',e=>{ if(!down) return; const dx=e.clientX-sx; if(!moved){ if(Math.abs(dx)<8) return; moved=true; panHint=false; const h=seaEl.querySelector('.oc-hint'); if(h) h.remove(); try{ seaEl.setPointerCapture(e.pointerId); }catch(_){} seaEl.classList.add('oc-drag'); }
        panX=Math.max(-seaEl.clientWidth,Math.min(seaEl.clientWidth,p0+dx)); seaEl.style.setProperty('--px',panX+'px'); });
      const end=()=>{ if(!down) return; down=false; seaEl.classList.remove('oc-drag'); if(moved){ dragEat=true; setTimeout(()=>{ dragEat=false; },80); } };
      seaEl.addEventListener('pointerup',end); seaEl.addEventListener('pointercancel',end);
    }
    box.querySelectorAll('[data-note]').forEach(b=>b.onclick=()=>leaveNote(+b.dataset.note));
    box.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{ const to=b.dataset.go; panel=null; close(); if(to==='mistakes') showTab('mistakes'); else selectTopicById(to); });
    box.querySelectorAll('[data-act]').forEach(b=>b.onclick=()=>{
      const a=b.dataset.act;
      if(a==='close') return close();
      if(a==='noteskip'){ noteFor=null; return draw(); }
      if(a==='dm'){ dmOff=!dmOff; try{ localStorage.setItem('oc-dm-off',dmOff?'1':'0'); }catch(e){} if(!dmOff){ dmItems.length=0; dmSeen.clear(); dmFirst=true; } return draw(); }
      if(a==='attack'){ panX=0; if(!target){ G().toast('Choose your target first: tap a classmate or a Roby in the sea.','soft'); return; } return (mine.species==='jellyfish'&&isClassmate(target))?startSneak():attack(); }
      if(a==='skill'){ panX=0; return useSkill(); }
      if(a==='help') return startTour();
      if(a==='repair'){ repairOpen=!repairOpen; draw(); return; }
      if(a==='sound') return window.Game.toggleMute();
      panel=panel===a?null:a; draw();
      const last=box.querySelector('.oc-list'); if(last) last.scrollIntoView({block:'nearest'});
    });
    if(mine.species==='manta') drag(box.querySelector('.oc-me img'),mine.colour);
    paintDan(box); paintDrift(box);
    if(noteFor){ const nb=box.querySelector('#oc-note'); if(nb) nb.scrollIntoView({block:'nearest'}); }
    paintSneak();
    paintFierce();
    paintTalk();
    paintTour();
  }

  // ── 点 NPC 会说话：气泡 + 跳动 + 机器人嗓音（用浏览器自带的朗读） ──
  const LINES={
    mini:['Beep boop! You can\u2019t catch me!','I am small, but I am fast!','Hee hee! Where is your attack card?'],
    x:['Roby X online. Try me!','My armour is very strong!','Scanning\u2026 one brave buddy found.'],
    titan:['I am Titan! Bring your whole class!','You are too small to beat me alone!','Six hits? Ha! Good luck!'],
    broken:['Ouch\u2026 my eye! My eye!','System error! Come back tomorrow.','Somebody help me find my tail!']};
  const VOICE={mini:[1.7,1.15],x:[.7,1],titan:[.1,.85]};   // [音调, 语速]
  function hush(){ clearTimeout(talkTimer); talk=null; try{ speechSynthesis.cancel(); }catch(e){} }
  function speak(id){
    const d=G().data(); if(!d) return;
    const down=id==='titan'?d.titan.hits>=6:(d.hit_today||[]).indexOf(id)>=0;
    const list=LINES[down?'broken':id], line=list[Math.floor(Math.random()*list.length)];
    hush(); talk={id,line};
    talkTimer=setTimeout(()=>{ talk=null; const b=el(); if(!b) return; b.querySelectorAll('.oc-speech').forEach(n=>n.remove()); b.querySelectorAll('.oc-talking').forEach(n=>n.classList.remove('oc-talking')); },3200);
    if(G().muted()) return;
    G().sfx('beep');
    try{
      const u=new SpeechSynthesisUtterance(line.replace(/\u2026/g,'.'));
      u.lang='en-GB'; u.pitch=VOICE[id][0]; u.rate=VOICE[id][1];
      setTimeout(()=>{ if(talk&&talk.line===line) speechSynthesis.speak(u); },280);
    }catch(e){}
  }
  function paintTalk(){
    const box=el(); if(!box||!talk) return;
    const sea=box.querySelector('.oc-sea'), npc=box.querySelector('[data-pet="'+talk.id+'"]'); if(!npc) return;
    npc.classList.add('oc-talking');
    const s=sea.getBoundingClientRect(), r=npc.getBoundingClientRect(), mid=r.left+r.width/2-s.left;
    const b=document.createElement('div'); b.className='oc-speech'; b.setAttribute('role','status'); b.textContent=talk.line; sea.appendChild(b);
    const left=Math.max(6,Math.min(sea.clientWidth-174,mid-84)), under=r.top-s.top<b.offsetHeight+20;
    if(under) b.classList.add('under');
    b.style.left=left+'px'; b.style.top=(under?r.bottom-s.top+36:r.top-s.top-b.offsetHeight-6)+'px';
    b.style.setProperty('--tail',Math.max(16,Math.min(152,mid-left))+'px');
  }

  // ── 攻击状态：每种宠物单独画一张凶脸（皱眉、瞪眼、龇牙），蓄力后猛扑过去 ──
  const L='#211747';
  const brow=(x1,y1,x2,y2,w)=>`<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${L}" stroke-width="${w}" stroke-linecap="round"/>`;
  // 怒眼：红眼珠缩小盖在原来的眼睛上
  const eye=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/><circle cx="${x}" cy="${y+r*.15}" r="${r*.58}" fill="#e0123f"/><circle cx="${x}" cy="${y+r*.15}" r="${r*.25}" fill="${L}"/>`;
  // 龇牙大嘴：中心 x,y，半宽 a，高 h
  const fangs=(x,y,a,h)=>`<path d="M${x-a} ${y} Q${x} ${y-h*.45} ${x+a} ${y} Q${x} ${y+h*1.7} ${x-a} ${y}Z" fill="#8f1031" stroke="${L}" stroke-width="${a*.13}" stroke-linejoin="round"/><path d="M${x-a*.82} ${y-h*.05} l${a*.27} ${h*.7} l${a*.27} ${-h*.78} l${a*.28} ${h*.45} l${a*.28} ${-h*.45} l${a*.27} ${h*.78} l${a*.27} ${-h*.7}" fill="#fff" stroke="${L}" stroke-width="${a*.06}" stroke-linejoin="round"/>`;
  const FACE={
    jellyfish:eye(45,46,11.5)+eye(75,46,11.5)+brow(30,28,56,41,6)+brow(90,28,64,41,6)+fangs(60,65,16,13),
    octopus:eye(46,46,9)+eye(74,46,9)+brow(33,31,56,43,5.5)+brow(87,31,64,43,5.5)+fangs(60,62,15,12),
    fish:eye(92,33,8)+brow(78,19,103,31,5)+fangs(101,47,11,10),
    shark:eye(54,135,17)+eye(236,93,13)+brow(30,104,80,128,13)+brow(214,86,258,58,13)+fangs(152,122,34,28),
    reefshark:eye(124,42,6)+brow(110,28,138,41,5)+fangs(128,53,15,10),
    manta:eye(420,120,13)+brow(392,92,440,116,10)+fangs(428,142,24,20)};
  function paintFierce(){
    const box=el(); if(!box||!fierce) return;
    const pet=box.querySelector('.oc-me'), art=pet.querySelector('.oc-art'), d=G().data(), sp=d.pet.species;
    pet.classList.add('oc-angry');
    if(sp==='manta'){
      const img=art.querySelector('img'); if(img){ img.src=`ocean/manta-${d.pet.colour}-d.png`; img.style.transform=''; }
      art.insertAdjacentHTML('beforeend','<svg class="oc-face" viewBox="0 0 460 201" aria-hidden="true">'+FACE.manta+'</svg>');
    }else{
      const svg=art.querySelector('svg'); if(svg) svg.insertAdjacentHTML('beforeend','<g class="oc-fierce">'+FACE[sp]+'</g>');
    }
    art.insertAdjacentHTML('beforeend','<i class="oc-mad">\u{1F4A2}</i>'+(fierce==='windup'?'<i class="oc-charge"></i><i class="oc-grr">GRRR!</i>':''));
  }
  const pause=ms=>new Promise(r=>setTimeout(r,ms));
  const STYLE={
    octopus:{words:['SPLAT!','SQUIRT!','INK BOMB!!'],pow:'\u{1F4A5}',bits:['\u{1F7E3}','\u{1F7E3}','\u2728']},
    shark:{words:['BONK!','WHAM!','HAMMER SMASH!!'],pow:'\u{1F4A5}',bits:['\u2B50','\u{1F4AB}','\u2728']},
    manta:{words:['SLAP!','WHAP!','BELLY SLAM!!'],pow:'\u{1F44B}',bits:['\u{1F4A6}','\u{1F4A7}','\u2728']},
    jellyfish:{words:['WRAP!','STING!','VENOM!!'],pow:'\u{1F49C}',bits:['\u{1F49C}','\u{1F52E}','\u2728']},
    other:{words:['CHOMP!','CRUNCH!','SMASH!!'],pow:'\u{1F4A5}',bits:['\u2699\uFE0F','\u{1F529}','\u2728']}};
  // 三连击：从三个方向扑咬，最后一下是大招。算一次攻击
  async function pounce(t,blocked){
    const box=el(); if(!box) return;
    const sea=box.querySelector('.oc-sea'), pet=box.querySelector('.oc-me'), foe=box.querySelector('[data-pet="'+t+'"]');
    if(!pet||!foe) return;
    const s=sea.getBoundingClientRect(), f=foe.getBoundingClientRect(), x=f.left+f.width/2-s.left, y=f.top+f.height/2-s.top;
    const cx=pet.offsetLeft+pet.offsetWidth/2, cy=pet.offsetTop+pet.offsetHeight/2;
    fierce='lunge'; pet.querySelectorAll('.oc-grr,.oc-charge').forEach(n=>n.remove());
    pet.classList.add('oc-lunge');
    const go=(px,py,r,k)=>{ px=Math.max(78,Math.min(sea.clientWidth-78,px)); py=Math.max(70,Math.min(sea.clientHeight-85,py)); pet.style.transform=`translate(${Math.round(px-cx)}px,${Math.round(py-cy)}px) rotate(${r}deg) scale(${k})`; };
    const put=(cls,text,px,py)=>{ const n=document.createElement('div'); n.className=cls; n.textContent=text; n.style.left=Math.round(px)+'px'; n.style.top=Math.round(py)+'px'; sea.appendChild(n); setTimeout(()=>n.remove(),900); return n; };
    const keepIn=v=>Math.max(75,Math.min(sea.clientWidth-75,v));
    // 每种伙伴有自己的攻击动画（只是画面，规则不变）：八爪鱼喷墨、锤头鲨冲撞、魔鬼鱼拍打、水母缠住注毒；其余照旧三连咬
    const sp=(G().data().pet||{}).species;
    const S=STYLE[sp]||STYLE.other;
    const base=sp==='manta'?[[-60,-5,38],[60,-5,-38],[0,-10,0]]:[[-55,-15,28],[55,-40,-32],[0,-10,0]];
    const hits=blocked?[[0,0,0,'CLANG!']]:base.map((h,i)=>[h[0],h[1],h[2],S.words[i]]);
    const squirtInk=async(i,last)=>{
      const dx=x-cx, dy=y-cy, len=Math.max(1,Math.hypot(dx,dy));
      go(cx-dx/len*16,cy-dy/len*16,0,.9); await pause(130);
      const jet=document.createElement('div'); jet.className='oc-jet'; const off=Math.min(44,len*.4), jx=cx+dx/len*off, jy=cy+dy/len*off; jet.style.left=jx+'px'; jet.style.top=(jy-(last?20:12))+'px'; jet.style.width=Math.round(len-off)+'px'; jet.style.height=(last?40:24)+'px'; jet.style.rotate=Math.atan2(dy,dx)+'rad'; sea.appendChild(jet);
      G().sfx('bite');
      await pause(300); jet.remove(); go(cx,cy,0,1.05);
    };
    const ram=async(i,last)=>{
      const side=(x>sea.clientWidth/2?-1:1)*(i%2?-1:1);
      go(keepIn(x+side*210),y,0,1); await pause(i?280:330);
      go(x-side*34,y,0,last?1.4:1.15); await pause(225);
    };
    const wrapFoe=async(i,last)=>{
      go(x,y-38,0,last?1.55:1.3); await pause(260);
      const w=put('oc-wrap','',x,y); if(last){ w.style.width=w.style.height='190px'; w.style.margin='-95px'; }
      foe.classList.add('oc-venom'); setTimeout(()=>foe.classList.remove('oc-venom'),1600);
      await pause(225);
    };
    for(let i=0;i<hits.length;i++){
      if(!pet.isConnected) return;
      const [ox,oy,rot,word]=hits[i], last=i===hits.length-1;
      if(sp==='octopus') await squirtInk(i,last);
      else if(sp==='shark') await ram(i,last);
      else if(sp==='jellyfish') await wrapFoe(i,last);
      else{
        if(i){ go(keepIn(x-ox*1.8),y-150-(last?50:0),last?-360:-rot,last?1.25:1); await pause(last?430:250); }
        go(x+ox,y+oy,rot,last?1.2:1);
        await pause(225);
      }
      G().sfx(last&&!blocked?'boom':'bite');
      sea.classList.remove('oc-quake'); void sea.offsetWidth; sea.classList.add('oc-quake');
      foe.classList.remove('oc-hit'); void foe.offsetWidth; foe.classList.add('oc-hit');
      put('oc-pow',blocked?'\u{1F4A5}':S.pow,x,y).style.fontSize=(last?150:80)+'px';
      put('oc-word',word,Math.max(95,Math.min(sea.clientWidth-95,x+ox*.6)),y-95);
      const bits=last?16:7;
      for(let k=0;k<bits;k++){ const b=put('oc-bit',S.bits[k%3],x,y), a=k/bits*Math.PI*2+i; b.style.setProperty('--x',Math.round(Math.cos(a)*(last?150:85))+'px'); b.style.setProperty('--y',Math.round(Math.sin(a)*(last?130:75))+'px'); }
      if(sp==='octopus'){
        const sp2=put('oc-splat','',x+(i-1)*18,y+(i-1)*10); sp2.style.width=sp2.style.height=(last?130:i?95:70)+'px';
        if(last&&!blocked){ const art=foe.querySelector('.oc-art'); if(art&&!art.querySelector('.oc-ink,.oc-inkimg')){ const fo=(G().data().others||[]).find(o=>o.id===t)||{}, svg=art.querySelector('svg'), im=inkImg(fo.species,fo.style); if(svg&&im) svg.insertAdjacentHTML('beforeend',im); else art.insertAdjacentHTML('beforeend',ink(fo.species)); } }
      }
      if(last&&!blocked) put('oc-flash','',0,0).style.cssText='';
      await pause(last?330:260);
    }
    if(!blocked){
      go(cx,cy,360,1.1);
      put('oc-combo','3-HIT COMBO!',sea.clientWidth/2,sea.clientHeight*.3).style.left='50%';
      G().play('win');
      await pause(850);
    }
  }

  // ── 新手引导：第一次进海洋时一步步带着走；右上角 ? Guide 可以重看 ──
  const TOUR=[
    ['.oc-me','Welcome to your Ocean!','This is your Sea Buddy. Let me show you how to play.'],
    ['.oc-p2','1. Win an attack card','Get 4 of 5 right in S&T and you win one card.'],
    ['[data-pet="mini"]','2. Pick a target','Tap a Roby. It is a robot, so attack as you like!'],
    ['[data-pet="mini"]','3. Attack!','Watch your buddy attack. This is practice, so no card is used.'],
    ['.oc-energy','4. Level up','Cloze and Fix Mistakes give energy. At Level 3 you can bite classmates, and they can bite you.'],
    ['.oc-me','5. Show off','Tap your buddy to use its special skill. Have fun!']];
  let step=-1;
  const seenKey=()=>'al1_ocean_tour_'+((G().data()||{}).me||'');
  function seen(){ try{ return !!localStorage.getItem(seenKey()); }catch(e){ return false; } }
  // 引导只在这个学员第一次进海洋时出现：记在账号上（换设备、换网址、清缓存都不会再弹）
  async function seenOnAccount(){ try{ if(typeof sb==='undefined') return false; const r=await sb.auth.getSession(); const u=r&&r.data&&r.data.session&&r.data.session.user; return !!(u&&u.user_metadata&&u.user_metadata.ocean_tour); }catch(e){ return false; } }
  function markSeenOnAccount(){ try{ if(typeof sb!=='undefined') sb.auth.updateUser({data:{ocean_tour:1}}).catch(()=>{}); }catch(e){} }
  const ATTACK=3;
  function startTour(){ if(busy) return; clearSneak(); demo=null; target=null; panel=null; step=0; draw(); }
  // 引导里的演习攻击：只播画面和声音，不扣卡、不写数据
  async function practice(){
    const box=el(); if(!box||busy||demo) return;
    const run=demo={playing:true,hit:null}, alive=()=>demo===run&&el()===box&&step===ATTACK;
    const t=((G().data().hit_today||[]).indexOf('mini')<0)?'mini':'x';
    busy=true; box.scrollTop=0; fierce='windup'; draw(); G().sfx('roar');
    await pause(900); if(!alive()) return;
    G().sfx('roar'); await pause(900); if(!alive()) return;
    await pounce(t); if(!alive()) return;
    fierce=null; run.hit=t; broke=t; draw();
    await pause(2600); if(!alive()) return;
    run.playing=false; run.hit=null; run.done=true; broke=null; busy=false; draw();
  }
  function stopPractice(){ if(!demo) return; if(demo.playing){ busy=false; fierce=null; broke=null; } demo=null; }
  function endTour(){ stopPractice(); step=-1; const t=document.getElementById('oc-tour'); if(t) t.remove(); try{ localStorage.setItem(seenKey(),'1'); }catch(e){} markSeenOnAccount(); const b=el(); if(b) b.scrollTop=0; }
  function paintTour(){
    const box=el(), d=G().data(); if(step<0||!box||!d) return;
    let t=document.getElementById('oc-tour');
    if(demo&&demo.playing){ if(t) t.classList.add('oc-demoing'); return; }
    if(t) t.classList.remove('oc-demoing');
    const played=step===ATTACK&&demo&&demo.done;
    let [sel,title,text]=TOUR[step];
    if(played){ sel='.oc-cards'; title='Bam! You hit Roby!'; text='A real attack uses 1 card and gives +5 energy. Pick a target, then press the red button.'; }
    const aim=box.querySelector(sel.split(', ')[0])||box.querySelector(sel.split(', ').pop()); if(!aim) return;
    if(!t){ t=document.createElement('div'); t.id='oc-tour'; t.className='oc-tour'; t.setAttribute('role','dialog'); t.setAttribute('aria-label','How to play'); t.innerHTML='<div class="oc-hole"></div><div class="oc-finger" aria-hidden="true">\u{1F446}</div><div class="oc-guide"></div>'; document.body.appendChild(t); }
    aim.scrollIntoView({block:'center'});
    const r=aim.getBoundingClientRect(), hole=t.querySelector('.oc-hole'), tip=t.querySelector('.oc-guide'), hand=t.querySelector('.oc-finger');
    Object.assign(hole.style,{left:r.left-6+'px',top:r.top-6+'px',width:r.width+12+'px',height:r.height+12+'px'});
    const last=step===TOUR.length-1;
    tip.innerHTML=`<div class="who"><div class="face">${G().art(d.pet.species,d.pet.colour,d.pet.style)}</div><div><b>${title}</b><p>${esc(text)}</p></div></div>
      <div class="act"><button type="button" class="skip">${last?'':'Skip'}</button><span class="dots">${TOUR.map((x,i)=>`<i class="${i===step?'on':''}"></i>`).join('')}</span><button type="button" class="next">${last?'Let\u2019s play!':step===ATTACK&&!played?'\u25B6 Try it!':'Next'}</button></div>`;
    const below=innerHeight-r.bottom, h=tip.offsetHeight;
    const under=below>h+60;
    tip.style.top=(under?r.bottom+52:Math.max(8,r.top-h-20))+'px';
    hand.style.display=under?'':'none';
    Object.assign(hand.style,{left:r.left+r.width/2-17+'px',top:r.bottom+6+'px'});
    tip.querySelector('.skip').onclick=endTour;
    tip.querySelector('.next').onclick=()=>{ if(last) return endTour(); if(step===ATTACK&&!played) return practice(); stopPractice(); step++; paintTour(); };
  }

  // 水母隐身：隐身 → 游到 Roby 背后 → 偷袭或 Boo → 游回来
  const later=(ms,fn)=>timers.push(setTimeout(fn,ms));
  const DASH=3000;
  let trail=0;
  function clearSneak(){ timers.forEach(clearTimeout); timers=[]; clearInterval(trail); sneak=null; }
  // 隐身后只剩眼睛，在整片海里高速乱窜，身后拖泡泡
  function dash(sea,pet){
    const W=sea.clientWidth, H=sea.clientHeight, cx=pet.offsetLeft+pet.offsetWidth/2, cy=pet.offsetTop+45;
    if(!sneak.path){
      const rnd=(a,b)=>a+Math.random()*(b-a);
      sneak.path=[[0,0]];
      for(let i=0;i<11;i++) sneak.path.push([Math.round((i%2?rnd(W*.68,W-45):rnd(45,W*.32))-cx), Math.round(rnd(75,H-90)-cy)]);
      sneak.path.push([0,0]); sneak.start=Date.now();
    }
    const frames=sneak.path.map(([x,y],i)=>{ const prev=sneak.path[i-1]||[x,y], tilt=Math.max(-30,Math.min(30,(x-prev[0])/6)); return {transform:`translate(${x}px,${y}px) rotate(${tilt}deg)`,easing:'cubic-bezier(.7,0,.3,1)'}; });
    pet.style.transition='none';
    const run=pet.animate(frames,{duration:DASH,fill:'forwards'});
    run.currentTime=Date.now()-sneak.start;
    clearInterval(trail);
    trail=setInterval(()=>{
      if(!sneak||sneak.phase!=='dash'||!pet.isConnected) return clearInterval(trail);
      const a=pet.querySelector('.oc-art').getBoundingClientRect(), o=sea.getBoundingClientRect();
      const b=document.createElement('div'); b.className='oc-trail'; b.style.left=(a.left+a.width/2-o.left)+'px'; b.style.top=(a.top+a.height*.38-o.top)+'px';
      sea.appendChild(b); setTimeout(()=>b.remove(),600);
    },45);
  }
  const isClassmate=t=>!!t&&!/^(mini|x|titan)$/.test(t); // 同学（包括看起来像同学的假玩家）

  // 鲨鱼巡游：慢悠悠、很威风地绕着整片海游一圈，转身时整条鱼翻面，尾巴微微摆动，身后拖着泡泡，配低沉的鲨鱼声
  // 鲨鱼转身时露出的正面：迎面游来的鲨鱼，颜色跟着自己的鲨鱼走
  const sharkFront=c=>`<svg viewBox="0 0 160 124" width="100%" height="100%" aria-hidden="true" style="display:block;overflow:visible"><path d="M80 4 L63 36 L97 36 Z" fill="${c}"/><path d="M42 72 L4 100 L12 80 L40 62 Z" fill="${c}"/><path d="M118 72 L156 100 L148 80 L120 62 Z" fill="${c}"/><ellipse cx="80" cy="66" rx="48" ry="40" fill="${c}"/><ellipse cx="80" cy="96" rx="34" ry="16" fill="#fff"/><path d="M48 78 Q80 112 112 78 Q80 90 48 78 Z" fill="#3a1d3d"/><path d="M56 82 l5 8 l5 -6 l6 9 l5 -8 l6 9 l5 -8 l5 8 l6 -9 l5 6 l5 -8" fill="none" stroke="#fff" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/><circle cx="60" cy="54" r="9" fill="#fff"/><circle cx="100" cy="54" r="9" fill="#fff"/><circle cx="62" cy="55" r="4.5" fill="#1d1233"/><circle cx="98" cy="55" r="4.5" fill="#1d1233"/><path d="M50 40 L70 46 M110 40 L90 46" stroke="#1d1233" stroke-width="3.5" stroke-linecap="round"/></svg>`;
  let patrol=null, patrolTrail=0;
  const PATROL_LEG=4200, PATROL_TAIL=1400;
  const patrolTotal=()=>(patrol.path.length-1)*PATROL_LEG+PATROL_TAIL;
  function startPatrol(){
    const box=el(), d=G().data(); if(!box||!d||sneak||busy||patrol) return;
    const sea=box.querySelector('.oc-sea'), pet=box.querySelector('.oc-me'); if(!sea||!pet) return;
    const W=sea.clientWidth, H=sea.clientHeight, cx=pet.offsetLeft+pet.offsetWidth/2, cy=pet.offsetTop+pet.offsetHeight/2, rnd=(a,b)=>a+Math.random()*(b-a);
    const spots=[[.84,.28],[.16,.50],[.80,.74]].map(([fx,fy])=>[Math.round(W*fx+rnd(-20,20)-cx),Math.round(H*fy+rnd(-24,24)-cy)]);
    patrol={path:[[0,0]].concat(spots,[[0,0]]),start:Date.now()};
    G().sfx('rumble');
    for(let i=1;i<patrol.path.length-1;i++) setTimeout(()=>{ if(patrol) G().sfx('rumble'); },i*PATROL_LEG-1100);
    paintPatrol();
    setTimeout(()=>{ clearInterval(patrolTrail); patrol=null; draw(); },patrolTotal()+300);
  }
  function paintPatrol(){
    const box=el(), d=G().data()||{}; if(!box||!patrol) return;
    const sea=box.querySelector('.oc-sea'), pet=box.querySelector('.oc-me'), art=pet&&pet.querySelector('.oc-art'); if(!sea||!pet||!art) return;
    if(matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    const path=patrol.path, legs=path.length-1, total=patrolTotal(), el0=Date.now()-patrol.start;
    if(el0>=total) return;
    pet.style.transition='none';
    const o=ms=>Math.max(0,Math.min(1,ms/total));
    // 慢慢游：每一段 4.2 秒，缓入缓出
    const moves=path.map(([x,y],i)=>({offset:o(i*PATROL_LEG),transform:`translate(${x}px,${y}px)`,easing:'ease-in-out'}));
    moves.push({offset:1,transform:'translate(0px,0px)'});
    // 侧面：转身前 0.7 秒收窄，等正面游过来再翻成另一个方向
    const flips=[{offset:0,transform:'scaleX(1) rotate(0deg)'}];
    for(let i=0;i<legs;i++){
      const A=i*PATROL_LEG, B=(i+1)*PATROL_LEG, dir=path[i+1][0]>=path[i][0]?1:-1, sw=i%2?-4:4;
      if(i>0) flips.push({offset:o(A+700),transform:`scaleX(${dir*.02}) rotate(0deg)`});
      flips.push({offset:o(A+1200),transform:`scaleX(${dir}) rotate(${-sw}deg)`,easing:'ease-in-out'});
      flips.push({offset:o(B-1200),transform:`scaleX(${dir}) rotate(${sw}deg)`,easing:'ease-in-out'});
      flips.push({offset:o(B-700),transform:`scaleX(${dir*.02}) rotate(0deg)`});
    }
    flips.push({offset:o(legs*PATROL_LEG+700),transform:'scaleX(.02) rotate(0deg)'},{offset:o(legs*PATROL_LEG+1200),transform:'scaleX(1) rotate(0deg)'},{offset:1,transform:'scaleX(1) rotate(0deg)'});
    const mv=pet.animate(moves,{duration:total,fill:'none'}), fl=art.animate(flips,{duration:total,fill:'none'});
    mv.currentTime=el0; fl.currentTime=el0;
    // 转身时，一条正面的鲨鱼从远处徐徐游过来（越来越大），掠过镜头后缓缓游开，换成另一边
    const oldF=pet.querySelector('.oc-front'); if(oldF) oldF.remove();
    const fr=document.createElement('div'); fr.className='oc-front';
    fr.style.cssText=`position:absolute;pointer-events:none;z-index:3;opacity:0;left:${art.offsetLeft}px;top:${art.offsetTop}px;width:${art.offsetWidth}px;height:${art.offsetHeight}px`;
    fr.innerHTML=sharkFront(BODY[(d.pet&&d.pet.colour)||0]||BODY[0]); pet.appendChild(fr);
    const fk=[{offset:0,opacity:0,transform:'scale(.5)'}];
    for(let i=1;i<=legs;i++){ const B=i*PATROL_LEG;
      fk.push({offset:o(B-1400),opacity:0,transform:'scale(.5)'},{offset:o(B-1000),opacity:1,transform:'scale(.75)',easing:'ease-in'},{offset:o(B),opacity:1,transform:'scale(1.7)',easing:'ease-out'},{offset:o(B+1000),opacity:1,transform:'scale(.75)'},{offset:o(B+1400),opacity:0,transform:'scale(.5)'}); }
    fk.push({offset:1,opacity:0,transform:'scale(.5)'});
    const ff=fr.animate(fk,{duration:total,fill:'none'}); ff.currentTime=el0;
    clearInterval(patrolTrail);
    patrolTrail=setInterval(()=>{
      if(!patrol||!pet.isConnected) return clearInterval(patrolTrail);
      const a=art.getBoundingClientRect(), r=sea.getBoundingClientRect();
      const b=document.createElement('div'); b.className='oc-trail'; b.style.left=(a.left+a.width*.15-r.left)+'px'; b.style.top=(a.top+a.height*.5-r.top)+'px';
      sea.appendChild(b); setTimeout(()=>b.remove(),700);
    },260);
  }
  function sneakTarget(d){
    const free=k=>k==='titan'?d.titan.hits<6:(d.hit_today||[]).indexOf(k)<0;
    if((target==='mini'||target==='x'||target==='titan')&&free(target)) return target;
    // 选了同学：能咬就偷袭同学（隐身 → 绕到身后 → 咬伤）；不能咬就告诉她为什么，再改去练习 Roby
    if(target&&target!==d.me){ const c=choice(d); if(!c.off&&d.cards>0) return target; if(c.off&&c.btn!=='Pick a target') G().toast(c.info.replace(/<[^>]*>/g,''),'soft'); return null; }
    G().toast('Choose your target first: tap a classmate in the sea.','soft'); return null;
  }
  function startSneak(){
    const d=G().data(); if(sneak||busy||!d) return;
    sneak={to:sneakTarget(d),phase:'hide'};
    draw(); G().play('soft');
    const still=matchMedia('(prefers-reduced-motion:reduce)').matches, t=900+(still?0:DASH);
    if(!still) later(900,()=>{ sneak.phase='dash'; draw(); G().sfx('zoom'); });
    later(t,()=>{ sneak.phase='swim'; draw(); });
    later(t+700,()=>{ if(!sneak.to) return boo(); sneak.phase='ready'; draw(); later(7000,boo); });
  }
  function boo(){
    if(!sneak) return;
    timers.forEach(clearTimeout); timers=[];
    sneak.phase='boo'; draw(); G().play('win');
    later(1500,()=>{ clearSneak(); draw(); });
  }
  async function strike(){
    if(!sneak||sneak.phase!=='ready'||busy) return;
    timers.forEach(clearTimeout); timers=[];
    target=sneak.to; sneak.phase='strike';
    await attack(true);
    later(1600,()=>{ clearSneak(); draw(); });
  }
  // 每次重画后把隐身状态补回去
  function paintSneak(){
    const box=el(); if(!box||!sneak) return;
    const sea=box.querySelector('.oc-sea'), pet=box.querySelector('.oc-me'), skillBtn=box.querySelector('.oc-skill'), d=G().data();
    const foe=sneak.to&&box.querySelector('[data-pet="'+sneak.to+'"]');
    const add=(host,cls,text,tag)=>{ const n=document.createElement(tag||'div'); n.className=cls; n.textContent=text; host.appendChild(n); return n; };
    if(skillBtn) skillBtn.remove();
    const hidden=['hide','dash','swim','ready'].includes(sneak.phase);
    if(hidden){
      // 身体完全消失，只剩一双大眼睛
      pet.classList.add('oc-hidden'); if(sneak.phase==='hide') pet.classList.add('oc-fading');
      pet.querySelector('.oc-art').insertAdjacentHTML('beforeend','<svg class="oc-eyes" viewBox="0 0 120 124" aria-label="Invisible jellyfish">'+[45,75].map(x=>`<circle cx="${x}" cy="46" r="11.5" fill="#fff" stroke="#211747" stroke-width="1.5"/><g class="look"><circle cx="${x+2}" cy="47" r="7" fill="#211747"/><circle cx="${x+4.5}" cy="44" r="2.6" fill="#fff"/></g>`).join('')+'</svg>');
    }
    if(sneak.phase==='hide'){
      add(sea,'oc-say','Shh\u2026 you\u2019re hidden!').setAttribute('role','status');
      for(let i=0;i<14;i++){ const b=add(pet,'oc-burst',''), a=i/14*Math.PI*2; b.style.setProperty('--x',Math.round(Math.cos(a)*90)+'px'); b.style.setProperty('--y',Math.round(Math.sin(a)*75)+'px'); b.style.animationDelay=(i%3*.12)+'s'; }
      return;
    }
    if(sneak.phase==='dash'){
      box.querySelectorAll('[data-pet="mini"],[data-pet="x"]').forEach(r=>{ r.classList.add('oc-look'); add(r,'oc-huh','?','i'); });
      return dash(sea,pet);
    }
    if(foe){
      // 停在目标靠近海中央的一侧
      const s=sea.getBoundingClientRect(), f=foe.getBoundingClientRect();
      const left=f.left+f.width/2<s.left+s.width/2, up=f.top+f.height/2>s.top+s.height/2;
      const dx=f.left+f.width/2-s.left+(left?1:-1)*s.width*.2-(pet.offsetLeft+pet.offsetWidth/2);
      const dy=f.top+f.height/2-s.top+(up?-1:1)*55-(pet.offsetTop+pet.offsetHeight/2);
      const move='translate('+Math.round(dx)+'px,'+Math.round(dy)+'px)';
      if(sneak.phase==='swim'&&!sneak.moved){ sneak.moved=true; pet.style.transition='transform .5s ease-in-out'; pet.getBoundingClientRect(); }
      else pet.style.transition='none';
      pet.style.transform=move;
      if(sneak.phase==='swim'||sneak.phase==='ready'){ foe.classList.add('oc-look'); add(foe,'oc-huh','?','i'); }
    }
    if(sneak.phase==='ready'){
      const has=d.cards>0, who=(d.others||[]).find(o=>o.id===sneak.to), b=add(sea,'oc-sneak',has?'\u26A1 Sneak Attack'+(who?' on '+who.name:'')+'!':'\u{1F0CF} Get a card at S&T','button');
      b.type='button'; b.onclick=has?strike:()=>{ close(); selectTopicById('synthesis'); };
    }
    if(sneak.phase==='boo'){ add(sea,'oc-say','Boo! \u{1F47B}').setAttribute('role','status'); if(foe) foe.classList.add('oc-scared'); }
  }

  function frame(img,colour,i){ const f=FRAMES[((i%7)+7)%7]; img.src=`ocean/manta-${colour}-${f[0]}.png`; img.style.transform='scaleX('+f[1]+')'; }
  function drag(img,colour){
    if(!img) return;
    const host=img.closest('button'); let from=null, fr=6;
    host.style.touchAction='none';
    host.onpointerdown=e=>{ from={x:e.clientX,fr}; host.setPointerCapture(e.pointerId); };
    host.onpointermove=e=>{ if(!from) return; fr=Math.max(0,Math.min(6,from.fr+Math.round((e.clientX-from.x)/24))); frame(img,colour,fr); };
    host.onpointerup=host.onpointercancel=()=>{ from=null; };
  }
  function useSkill(){
    const host=el()&&el().querySelector('.oc-me .oc-art'), d=G().data(); if(!host||!d||!d.pet) return;
    const kind=(SKILL[d.pet.species]||[])[1];
    if(kind==='flip'){ const img=host.querySelector('img'); [5,4,3,2,1,0,1,2,3,4,5,6].forEach((n,i)=>setTimeout(()=>frame(img,d.pet.colour,n),i*130)); return; }
    if(kind==='vanish') return startSneak();
    if(kind==='patrol') return startPatrol();
    if(sneak) return;
    if(kind==='dash'){ const c='oc-'+kind; host.classList.remove(c); void host.offsetWidth; host.classList.add(c); setTimeout(()=>host.classList.remove(c),3100); return; }
    const bits=[0,1,2].map(i=>{ const s=document.createElement('span'); s.className=kind==='sense'?'oc-ring':'oc-puff'; s.style.animationDelay=(i*.25)+'s'; host.appendChild(s); return s; });
    setTimeout(()=>bits.forEach(s=>s.remove()),3600);
  }

  async function attack(sneaky){
    if(busy||!target) return;
    hush(); busy=true; fierce='windup'; draw(); G().sfx('roar');
    const windup=pause(1400);
    const d0=G().data()||{}, t=target, npc=t==='mini'||t==='x'||t==='titan'||/^bot\d+$/.test(t);
    try{
      const r=await sbFetch('rpc/ocean_attack',{method:'POST',body:{p_target:npc?t:'pet',p_victim:npc?null:t}});
      await windup;
      if(r&&r.ok) await pounce(t,r.blocked);
      fierce=null;
      if(!r||!r.ok){ G().toast((r&&r.msg)||'That did not work. Please try again.','soft'); await G().refresh(); }
      else{
        let st=r.state; try{ const v=await sbFetch('rpc/ocean_state_v2',{method:'POST',body:{}}); if(v&&v.others) st=v; }catch(e){}
        G().set(st);
        chomp=r.blocked?'\u{1F6E1}\uFE0F Blocked by a shield!':r.defeated?'Titan defeated! +15 energy':sneaky===true?'Sneak hit! +5 energy':'Chomp! +5 energy';
        if(npc) broke=t; else { const v=(d0.others||[]).find(o=>o.id===t); if(v&&!v.bot) noteFor=v.name; }
        if(r.blocked) G().play('soft'); else if(r.defeated) setTimeout(()=>G().play('energy'),600);
        setTimeout(()=>{ chomp=''; broke=null; draw(); },2600);
      }
    }catch(e){ console.warn('attack failed',e); G().toast('Could not attack. Please try again.','soft'); }
    fierce=null; busy=false; draw();
  }

  async function open(){
    if(el()) return;
    const box=document.createElement('div');
    box.className='oc'; box.id='ocean'; box.setAttribute('role','dialog'); box.setAttribute('aria-label','My Ocean');
    document.body.appendChild(box);
    G().ambient(true);
    panX=0; target=null; panel=null; repairOpen=false; chomp=''; broke=null; fierce=null; clearSneak(); noteFor=null; dmSeen.clear(); dmItems.length=0; dmFirst=true;
    draw();
    await G().refresh(true); draw();
    const d=G().data(); if(el()&&d&&d.pet&&!seen()){ if((d.energy||0)>0||await seenOnAccount()){ try{ localStorage.setItem(seenKey(),'1'); }catch(e){} } else if(el()) startTour(); }
  }
  function close(){ patrol=null; G().ambient(false); hush(); stopPractice(); step=-1; const t=document.getElementById('oc-tour'); if(t) t.remove(); clearSneak(); const b=el(); if(b) b.remove(); }
  window.Ocean={open,close,draw};
})();
