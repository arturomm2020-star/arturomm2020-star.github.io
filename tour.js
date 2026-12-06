(function(){if(window.DIALO_TOUR)return;const u=`
#tr{position:fixed;inset:0;z-index:97;background:#000;color:#fff;font-family:inherit;-webkit-font-smoothing:antialiased;overflow:hidden;--ez:cubic-bezier(.16,1,.3,1);--sp:cubic-bezier(.34,1.5,.5,1);--f2:rgba(255,255,255,.62);--f3:rgba(255,255,255,.38);--ac:#C9B8FF;user-select:none;-webkit-user-select:none;touch-action:pan-y;opacity:0;transition:opacity .6s}
#tr.on{opacity:1}#tr.out{opacity:0;transition:opacity .45s}
#tr *{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
#tr button{font:inherit;color:inherit;background:none;border:0;padding:0;margin:0;cursor:pointer;text-align:inherit}
#tr.pz *,#tr.pz *:before,#tr.pz *:after{animation-play-state:paused!important}
#tr .t-bg{position:absolute;inset:0;pointer-events:none;background:radial-gradient(70% 45% at 100% 0%,rgba(201,184,255,.2),transparent 70%),radial-gradient(60% 40% at 0% 100%,rgba(120,110,160,.14),transparent 70%)}
#tr .t-bg:after{content:"";position:absolute;inset:0;background:radial-gradient(130% 90% at 50% 40%,transparent 55%,rgba(0,0,0,.7))}
#tr .t-col{position:absolute;top:0;bottom:0;left:50%;width:min(100%,460px);transform:translateX(-50%);display:flex;flex-direction:column;padding:calc(env(safe-area-inset-top,0px) + 14px) 20px calc(env(safe-area-inset-bottom,0px) + 18px)}
#tr .t-top{display:flex;align-items:center;gap:12px;z-index:5}
#tr .t-segs{flex:1;display:flex;gap:5px}
#tr .t-seg{flex:1;height:3.5px;border-radius:2px;background:rgba(255,255,255,.14);overflow:hidden}
#tr .t-seg b{display:block;height:100%;width:100%;border-radius:2px;background:#fff;box-shadow:0 0 10px rgba(255,255,255,.6);transform-origin:left;transform:scaleX(0)}
#tr .t-seg.done b{transform:scaleX(1)}
#tr .t-skip{height:34px;padding:0 14px;border-radius:17px;font-size:13px;font-weight:600;color:var(--f2);background:rgba(255,255,255,.08);box-shadow:inset 0 1px 0 rgba(255,255,255,.12);flex:none;transition:transform .25s var(--sp),background .2s}
#tr .t-skip:active{transform:scale(.92)}
#tr .t-hd{margin-top:22px;z-index:3;min-height:92px}
#tr .t-k{font-size:11px;letter-spacing:1.6px;text-transform:uppercase;color:var(--ac);font-weight:700;opacity:0;animation:trUp .7s var(--ez) .1s both}
#tr .t-h{font-size:30px;line-height:1.08;font-weight:700;letter-spacing:-.9px;margin:8px 0 0;text-wrap:balance;opacity:0;animation:trUp .8s var(--ez) .2s both}
#tr .t-s{font-size:15px;line-height:1.4;color:var(--f2);margin:8px 0 0;text-wrap:balance;opacity:0;animation:trUp .8s var(--ez) .35s both}
@keyframes trUp{from{opacity:0;transform:translateY(14px);filter:blur(5px)}to{opacity:1;transform:none;filter:none}}
#tr .t-stage{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;perspective:1100px;z-index:2;pointer-events:none}
#tr .t-ph{position:relative;width:296px;height:392px;border-radius:30px;padding:14px 14px 0;overflow:hidden;background:linear-gradient(180deg,rgba(28,28,32,.94),rgba(10,10,12,.97));box-shadow:inset 0 1px 0 rgba(255,255,255,.16),inset 0 0 0 .5px rgba(255,255,255,.12),0 40px 80px -24px #000,0 30px 90px -40px rgba(201,184,255,.4);transform-origin:50% 50%;animation:trPh .9s var(--ez) .15s both}
#tr .t-ph:before{content:"";position:absolute;left:12%;right:12%;top:0;height:1px;background:linear-gradient(90deg,transparent,rgba(255,255,255,.55),transparent)}
#tr .t-ph:after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;background:linear-gradient(115deg,transparent 40%,rgba(255,255,255,.08) 50%,transparent 60%);transform:translateX(-110%);animation:trShn 1.6s var(--ez) .9s both}
@keyframes trPh{from{opacity:0;transform:translateY(60px) rotateX(24deg) scale(.92)}to{opacity:1;transform:rotateX(6deg)}}
@keyframes trShn{to{transform:translateX(110%)}}
@media(max-height:700px){#tr .t-ph{transform:scale(.86)}#tr .t-h{font-size:26px}}
@media(max-height:620px){#tr .t-ph{transform:scale(.74)}}
#tr .t-bt{display:flex;justify-content:center;z-index:5;padding-top:10px}
#tr .t-nx{height:50px;min-width:170px;padding:0 26px;border-radius:25px;background:#fff;color:#000;font-weight:700;font-size:15.5px;text-align:center;display:flex;align-items:center;justify-content:center;gap:8px;box-shadow:0 10px 30px -10px rgba(255,255,255,.5);transition:transform .25s var(--sp);animation:trUp .7s var(--ez) .5s both}
#tr .t-nx:active{transform:scale(.95)}
/* ---------- piezas comunes ---------- */
#tr .za{opacity:0;animation:trIn .7s var(--sp) var(--dl,0s) both}
@keyframes trIn{from{opacity:0;transform:translateY(14px) scale(.94)}to{opacity:1;transform:none}}
#tr .zlb{font-size:10px;letter-spacing:1.3px;text-transform:uppercase;color:var(--f3);font-weight:700;margin:10px 0 6px}
#tr .zrow{display:flex;align-items:center;gap:10px;padding:10px 11px;border-radius:13px;background:rgba(255,255,255,.05);box-shadow:inset 0 1px 0 rgba(255,255,255,.06);margin-bottom:6px;position:relative;overflow:hidden}
#tr .zrow>i.zbar{width:3px;align-self:stretch;border-radius:2px;background:var(--c,#fff);box-shadow:0 0 8px var(--c,#fff);flex:none}
#tr .zrow b{font-size:13px;font-weight:600;display:block;line-height:1.2}
#tr .zrow small{font-size:11px;color:var(--f3);display:block;margin-top:2px}
#tr .zrow .ztx{flex:1;min-width:0}
#tr .zcap{position:absolute;left:14px;right:14px;bottom:14px;text-align:center;font-size:12px;color:var(--f2);padding:9px 10px;border-radius:12px;background:rgba(255,255,255,.06);box-shadow:inset 0 1px 0 rgba(255,255,255,.08)}
/* calendario */
#tr .zwk{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin-bottom:4px}
#tr .zwk div{display:flex;flex-direction:column;align-items:center;gap:3px;padding:7px 0;border-radius:11px;font-size:10px;color:var(--f3);font-weight:600}
#tr .zwk div b{font-size:14px;color:#fff;font-weight:700}
#tr .zwk div.zhoy{background:#fff;color:#000;box-shadow:0 0 18px rgba(255,255,255,.35);animation:trHoy .8s var(--sp) .7s both}
#tr .zwk div.zhoy b{color:#000}
@keyframes trHoy{from{transform:scale(.8);opacity:.3}}
#tr .zev{border-left:0}
#tr .ztk{display:flex;align-items:center;gap:11px;padding:10px 11px;border-radius:13px;background:rgba(255,255,255,.05);margin-bottom:6px;font-size:13px;font-weight:600;position:relative}
#tr .ztk u{width:20px;height:20px;border-radius:7px;border:1.5px solid rgba(255,255,255,.3);flex:none;position:relative;animation:trBox .5s var(--sp) var(--ck,3s) both}
#tr .ztk u:after{content:"";position:absolute;left:5px;top:2px;width:5px;height:10px;border:solid #000;border-width:0 2px 2px 0;transform:rotate(45deg) scale(0);animation:trTick .35s var(--sp) calc(var(--ck,3s) + .08s) both}
#tr .ztk span{position:relative;animation:trDim .5s ease var(--ck,3s) both}
#tr .ztk span:after{content:"";position:absolute;left:0;right:0;top:50%;height:1.5px;background:var(--f2);transform:scaleX(0);transform-origin:left;animation:trStr .45s var(--ez) calc(var(--ck,3s) + .1s) both}
@keyframes trBox{to{background:#fff;border-color:#fff;box-shadow:0 0 14px rgba(255,255,255,.5)}}
@keyframes trTick{to{transform:rotate(45deg) scale(1)}}
@keyframes trStr{to{transform:scaleX(1)}}
@keyframes trDim{to{color:var(--f3)}}
#tr .zfab{position:absolute;right:14px;bottom:14px;width:46px;height:46px;border-radius:23px;background:#fff;color:#000;display:grid;place-items:center;font-size:26px;font-weight:300;box-shadow:0 8px 24px -8px rgba(255,255,255,.6);animation:trFab .8s var(--sp) var(--dl,0s) both}
@keyframes trFab{0%{opacity:0;transform:scale(.3) rotate(-90deg)}100%{opacity:1;transform:none}}
#tr .zfab:after{content:"";position:absolute;inset:0;border-radius:50%;border:1.5px solid #fff;animation:trPing 2s ease-out calc(var(--dl,0s) + .8s) infinite}
@keyframes trPing{from{transform:scale(1);opacity:.7}to{transform:scale(1.9);opacity:0}}
/* insti */
#tr .ztabs{position:relative;display:grid;grid-template-columns:repeat(4,1fr);padding:3px;border-radius:13px;background:rgba(255,255,255,.06);box-shadow:inset 0 1px 0 rgba(255,255,255,.06);margin-bottom:10px}
#tr .ztabs span{position:relative;z-index:1;text-align:center;font-size:11px;font-weight:600;color:var(--f2);padding:8px 0;white-space:nowrap}
#tr .ztabs i{position:absolute;left:3px;top:3px;bottom:3px;width:calc(25% - 1.5px);border-radius:10px;background:#fff;box-shadow:0 4px 14px -4px rgba(255,255,255,.5);animation:trPill 8s var(--ez) .3s both}
@keyframes trPill{0%,20%{transform:translateX(0)}27%,45%{transform:translateX(100%)}52%,70%{transform:translateX(200%)}77%,100%{transform:translateX(300%)}}
#tr .ztabs span{animation:trTc 8s linear .3s both}
#tr .ztabs span:nth-of-type(1){animation-name:trT1}#tr .ztabs span:nth-of-type(2){animation-name:trT2}#tr .ztabs span:nth-of-type(3){animation-name:trT3}#tr .ztabs span:nth-of-type(4){animation-name:trT4}
@keyframes trT1{0%,22%{color:#000}27%,100%{color:rgba(255,255,255,.62)}}
@keyframes trT2{0%,22%{color:rgba(255,255,255,.62)}27%,47%{color:#000}52%,100%{color:rgba(255,255,255,.62)}}
@keyframes trT3{0%,47%{color:rgba(255,255,255,.62)}52%,72%{color:#000}77%,100%{color:rgba(255,255,255,.62)}}
@keyframes trT4{0%,72%{color:rgba(255,255,255,.62)}77%,100%{color:#000}}
#tr .zpn{position:absolute;left:14px;right:14px;top:62px;bottom:14px;opacity:0}
#tr .zpn.zp1{animation:trPn 2.2s ease .5s both}#tr .zpn.zp2{animation:trPn 2.2s ease 2.5s both}#tr .zpn.zp3{animation:trPn 1.9s ease 4.5s both}#tr .zpn.zp4{animation:trPnL 2.2s ease 6.5s both}
@keyframes trPn{0%{opacity:0;transform:translateY(12px)}12%,86%{opacity:1;transform:none}100%{opacity:0;transform:translateY(-8px)}}
@keyframes trPnL{0%{opacity:0;transform:translateY(12px)}14%,100%{opacity:1;transform:none}}
#tr .zpn .zrow{opacity:0;animation:trIn .6s var(--sp) var(--dl,0s) both}
#tr .zmc{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;align-items:end;height:150px;padding:4px 0}
#tr .zmc div{display:flex;flex-direction:column;gap:3px;justify-content:flex-end;height:100%;border-radius:9px;background:rgba(255,255,255,.04);padding:3px}
#tr .zmc div i{display:block;border-radius:5px;background:var(--c);height:var(--h);transform:scaleY(0);transform-origin:bottom;opacity:.9;animation:trGrow .6s var(--sp) var(--dl,0s) both}
@keyframes trGrow{to{transform:scaleY(1)}}
#tr .zchip{display:inline-block;font-size:9.5px;font-weight:700;letter-spacing:.4px;text-transform:uppercase;padding:3px 7px;border-radius:6px;background:rgba(255,255,255,.1);color:var(--f2);margin-bottom:3px}
#tr .zrow.zrm{animation:trIn .6s var(--sp) var(--dl,0s) both,trRm .6s var(--ez) 1.5s forwards}
@keyframes trRm{to{opacity:0;transform:translateX(40px);max-height:0;padding:0 11px;margin:0;border-width:0}}
#tr .zund{position:absolute;left:0;right:0;bottom:56px;margin:auto;width:max-content;padding:7px 12px;border-radius:12px;background:#fff;color:#000;font-size:11.5px;font-weight:700;opacity:0;animation:trUnd 1.4s var(--ez) 1.6s both}
@keyframes trUnd{0%{opacity:0;transform:translateY(12px) scale(.9)}15%,80%{opacity:1;transform:none}100%{opacity:0}}
#tr .zring{position:relative;width:112px;height:112px;margin:2px auto 12px;display:grid;place-items:center}
#tr .zring svg{position:absolute;inset:0;transform:rotate(-90deg);overflow:visible}
#tr .zring circle{fill:none;stroke-width:6}
#tr .zring .ztk0{stroke:rgba(255,255,255,.09)}
#tr .zring .zpg{stroke:url(#trg);stroke-linecap:round;stroke-dasharray:289;stroke-dashoffset:289;filter:drop-shadow(0 0 7px rgba(201,184,255,.5));animation:trRing 1.4s var(--ez) 6.7s forwards}
@keyframes trRing{to{stroke-dashoffset:63}}
#tr .zring b{position:relative;font-size:30px;font-weight:700;letter-spacing:-1px;font-variant-numeric:tabular-nums}
#tr .zev3{display:grid;grid-template-columns:46px 30px 1fr;gap:8px;align-items:center;font-size:12px;margin-bottom:8px;font-variant-numeric:tabular-nums}
#tr .zev3 small{color:var(--f3)}#tr .zev3>i{height:4px;border-radius:2px;background:rgba(255,255,255,.1);overflow:hidden}
#tr .zev3>i>i{display:block;height:100%;width:var(--w);border-radius:2px;background:linear-gradient(90deg,#fff,#C9B8FF);transform:scaleX(0);transform-origin:left;animation:trBarX 1s var(--ez) var(--dl) forwards}
@keyframes trBarX{to{transform:scaleX(1)}}
/* h\xE1bitos, notas, dinero */
#tr .zcd{border-radius:16px;padding:11px 12px;background:rgba(255,255,255,.05);box-shadow:inset 0 1px 0 rgba(255,255,255,.07);margin-bottom:8px;position:relative;overflow:hidden}
#tr .zcd h4{margin:0 0 8px;font-size:10px;letter-spacing:1.3px;text-transform:uppercase;color:var(--f3);font-weight:700;display:flex;justify-content:space-between;align-items:center}
#tr .zcd h4 em{font-style:normal;color:#fff;font-size:11.5px;letter-spacing:0;text-transform:none}
#tr .zdots{display:flex;gap:6px}
#tr .zdots i{flex:1;height:26px;border-radius:9px;background:rgba(255,255,255,.07);position:relative;animation:trDot .5s var(--sp) var(--dl) both}
@keyframes trDot{to{background:#fff;box-shadow:0 0 12px rgba(255,255,255,.4)}}
#tr .zln{height:7px;border-radius:4px;background:rgba(255,255,255,.14);margin:7px 0 0;width:0;animation:trLn .9s var(--ez) var(--dl) forwards}
@keyframes trLn{to{width:var(--w)}}
#tr .zpin{width:8px;height:8px;border-radius:50%;background:#E8C07A;box-shadow:0 0 10px #E8C07A;opacity:0;animation:trIn .5s var(--sp) var(--dl) both}
#tr .zbars{display:flex;align-items:flex-end;gap:6px;height:48px;margin-top:8px}
#tr .zbars i{flex:1;border-radius:5px 5px 2px 2px;background:linear-gradient(180deg,#fff,rgba(255,255,255,.25));height:var(--h);transform:scaleY(0);transform-origin:bottom;animation:trGrow .7s var(--sp) var(--dl) forwards}
#tr .zbig{font-size:24px;font-weight:700;letter-spacing:-.8px;font-variant-numeric:tabular-nums}
/* voz */
#tr .zmic{position:relative;width:78px;height:78px;margin:14px auto 12px;border-radius:50%;background:#fff;color:#000;display:grid;place-items:center;box-shadow:0 12px 34px -10px rgba(255,255,255,.6);animation:trIn .7s var(--sp) .3s both}
#tr .zmic:before,#tr .zmic:after{content:"";position:absolute;inset:0;border-radius:50%;border:1.5px solid rgba(255,255,255,.6);animation:trPing 1.8s ease-out .8s infinite}
#tr .zmic:after{animation-delay:1.5s}
#tr .zwv{display:flex;align-items:center;justify-content:center;gap:4px;height:34px;opacity:0;animation:trIn .5s ease .7s both,trWvOff .4s ease 3s forwards}
#tr .zwv i{width:4px;border-radius:2px;background:#fff;height:8px;animation:trWv .8s ease-in-out infinite}
#tr .zwv i:nth-child(2n){animation-delay:.15s}#tr .zwv i:nth-child(3n){animation-delay:.3s}#tr .zwv i:nth-child(5n){animation-delay:.05s}
@keyframes trWv{50%{height:30px}}
@keyframes trWvOff{to{opacity:0;height:0}}
#tr .zsay{font-size:14px;line-height:1.4;text-align:center;font-weight:600;min-height:40px;padding:0 6px}
#tr .zsay span{display:inline-block;overflow:hidden;white-space:nowrap;vertical-align:bottom;width:0;animation:trTy 1.8s steps(34) 1s forwards}
@keyframes trTy{to{width:100%}}
#tr .zsay.za2 span{white-space:normal;width:auto;animation:none}
#tr .zres{margin-top:10px;display:flex;align-items:center;gap:11px;padding:12px;border-radius:15px;background:linear-gradient(90deg,rgba(140,170,255,.18),rgba(255,255,255,.04) 70%);box-shadow:inset 0 0 0 1px rgba(140,170,255,.28),0 14px 30px -16px rgba(140,170,255,.6);opacity:0;animation:trIn .7s var(--sp) 3.2s both}
#tr .zres u{width:24px;height:24px;border-radius:50%;background:#fff;flex:none;position:relative}
#tr .zres u:after{content:"";position:absolute;left:8px;top:4px;width:5px;height:10px;border:solid #000;border-width:0 2px 2px 0;transform:rotate(45deg)}
#tr .zshr{position:absolute;left:14px;right:14px;bottom:14px;border-radius:16px;padding:11px 12px;display:flex;align-items:center;gap:11px;background:rgba(255,255,255,.07);box-shadow:inset 0 1px 0 rgba(255,255,255,.1);opacity:0;animation:trIn .8s var(--sp) 4.5s both}
#tr .zshr i{width:30px;height:30px;border-radius:10px;background:rgba(201,184,255,.2);display:grid;place-items:center;flex:none;color:#C9B8FF;font-style:normal}
#tr .zshr b{font-size:12.5px;display:block}#tr .zshr small{font-size:11px;color:var(--f3)}
/* final */
#tr .zfin{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center}
#tr .zfin .zlg{font-size:54px;font-weight:700;letter-spacing:-2px;background:linear-gradient(180deg,#fff,#b8b0d8);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 0 24px rgba(201,184,255,.45));animation:trIn 1s var(--sp) .3s both,trBr 4s ease-in-out 1.4s infinite}
@keyframes trBr{50%{filter:drop-shadow(0 0 34px rgba(201,184,255,.7))}}
#tr .zfin p{margin:0;font-size:13.5px;color:var(--f2);max-width:220px;line-height:1.4;animation:trIn .8s var(--ez) .8s both}
#tr .zfin .zos{display:flex;gap:7px;flex-wrap:wrap;justify-content:center;max-width:250px}
#tr .zfin .zos span{font-size:11.5px;font-weight:600;padding:6px 11px;border-radius:14px;background:rgba(255,255,255,.08);box-shadow:inset 0 1px 0 rgba(255,255,255,.1);animation:trIn .6s var(--sp) var(--dl) both}
#tr .zfn:before,#tr .zfn:after{display:none}
@media(prefers-reduced-motion:reduce){#tr .zwv i,#tr .zfab:after,#tr .zmic:before,#tr .zmic:after,#tr .zfin .zlg{animation-iteration-count:1!important}}
`,y=["L","M","X","J","V","S","D"],w=[7,8,9,10,11,12,13],m={mic:'<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',link:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>'},x=[{k:"Calendario y Tareas",h:"Tu d\xEDa, claro de un vistazo",s:"Eventos, ex\xE1menes y tareas en un solo sitio.",d:6500,m:()=>'<div class="zwk za" style="--dl:.4s">'+y.map((a,i)=>"<div"+(i===3?' class="zhoy"':"")+">"+a+"<b>"+w[i]+"</b></div>").join("")+'</div><div class="zrow zev za" style="--dl:.9s;--c:#8CAAFF"><i class="zbar"></i><div class="ztx"><b>Examen \xB7 Tecnolog\xEDa</b><small>Ma\xF1ana \xB7 10:00</small></div></div><div class="zrow zev za" style="--dl:1.3s;--c:#E8C07A"><i class="zbar"></i><div class="ztx"><b>Dentista</b><small>Hoy \xB7 17:30</small></div></div><p class="zlb za" style="--dl:1.7s">Tareas de hoy</p><div class="ztk za" style="--dl:1.9s;--ck:3.6s"><u></u><span>Comprar folios</span></div><div class="ztk za" style="--dl:2.2s;--ck:4.3s"><u></u><span>Entregar el trabajo</span></div><div class="ztk za" style="--dl:2.5s;--ck:5s"><u></u><span>Llamar a la abuela</span></div><div class="zfab" style="--dl:3s">+</div>'},{k:"Insti",h:"Todo tu instituto, ordenado",s:"Horario, deberes, plan de estudio y notas.",d:8800,m:()=>'<div class="ztabs za" style="--dl:.2s"><i></i><span>Hoy</span><span>Semana</span><span>Por hacer</span><span>Media</span></div><div class="zpn zp1"><div class="zrow" style="--dl:.7s;--c:#8CAAFF"><i class="zbar"></i><div class="ztx"><b>Matem\xE1ticas</b><small>8:30 \u2013 9:25</small></div><span class="zchip">Deberes</span></div><div class="zrow" style="--dl:1s;--c:#E8C07A"><i class="zbar"></i><div class="ztx"><b>Lengua</b><small>9:25 \u2013 10:20</small></div></div><div class="zrow" style="--dl:1.3s;--c:#9AD4AE"><i class="zbar"></i><div class="ztx"><b>Tecnolog\xEDa</b><small>11:00 \u2013 11:55</small></div><span class="zchip">Examen</span></div><div class="zcap">Tu horario y los deberes de cada clase</div></div><div class="zpn zp2"><div class="zmc">'+[["#8CAAFF",58,38],["#E8C07A",44],["#9AD4AE",66,32],["#F08A80",40],["#C9B8FF",52,30],["#8CAAFF",36],["#E8C07A",28]].map((a,i)=>'<div><i style="--c:'+a[0]+";--h:"+a[1]+"px;--dl:"+(2.8+i*.12)+'s"></i>'+(a[2]?'<i style="--c:'+a[0]+";--h:"+a[2]+"px;--dl:"+(3.3+i*.1)+'s;opacity:.55"></i>':"")+"</div>").join("")+'</div><div class="zcap">Un plan de estudio para cada semana</div></div><div class="zpn zp3"><div class="zrow zrm" style="--dl:4.8s;--c:#8CAAFF"><i class="zbar"></i><div class="ztx"><span class="zchip">Pasar a limpio</span><b>Apuntes de Historia</b></div></div><div class="zrow" style="--dl:5.1s;--c:#E8C07A"><i class="zbar"></i><div class="ztx"><span class="zchip">Colocar</span><b>Carpeta de Mates</b></div></div><div class="zrow" style="--dl:5.4s;--c:#9AD4AE"><i class="zbar"></i><div class="ztx"><span class="zchip">Ponerme al d\xEDa</span><b>Lengua \xB7 tema 4</b></div></div><div class="zund">Hecho \xB7 Deshacer</div><div class="zcap">Lo que va aparte, para otro d\xEDa</div></div><div class="zpn zp4"><div class="zring"><svg viewBox="0 0 112 112"><defs><linearGradient id="trg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#C9B8FF"/></linearGradient></defs><circle class="ztk0" cx="56" cy="56" r="46"/><circle class="zpg" cx="56" cy="56" r="46"/></svg><b data-cnt="7.8" data-dl="6600" data-du="1300" data-dec="1">0,0</b></div><div class="zev3"><small>1\xAA ev.</small><b>7,2</b><i><i style="--w:72%;--dl:6.8s"></i></i></div><div class="zev3"><small>2\xAA ev.</small><b>8,1</b><i><i style="--w:81%;--dl:7s"></i></i></div><div class="zev3"><small>3\xAA ev.</small><b>8,0</b><i><i style="--w:80%;--dl:7.2s"></i></i></div><div class="zcap">Tu nota media, siempre al d\xEDa</div></div>'},{k:"H\xE1bitos, Notas y Dinero",h:"Tu vida, no solo las clases",s:"Constancia, ideas y gastos sin complicarte.",d:6500,m:()=>'<div class="zcd za" style="--dl:.4s"><h4>H\xE1bitos <em>\u{1F525} 12 d\xEDas</em></h4><div class="zdots">'+[0,1,2,3,4,5,6].map(a=>'<i style="--dl:'+(1.1+a*.25)+'s"></i>').join("")+'</div></div><div class="zcd za" style="--dl:1s"><h4>Notas <span class="zpin" style="--dl:3.2s"></span></h4><b style="font-size:13px">Ideas para el proyecto</b><div class="zln" style="--w:92%;--dl:2s"></div><div class="zln" style="--w:70%;--dl:2.4s"></div><div class="zln" style="--w:82%;--dl:2.8s"></div></div><div class="zcd za" style="--dl:1.6s"><h4>Dinero <em>Este mes</em></h4><div class="zbig"><span data-cnt="124.5" data-dl="3300" data-du="1500" data-dec="2">0,00</span> \u20AC</div><div class="zbars">'+[18,30,22,40,28,46,34].map((a,i)=>'<i style="--h:'+a+"px;--dl:"+(3.4+i*.12)+'s"></i>').join("")+"</div></div>"},{k:"Voz y compartir",h:"Dilo y ya est\xE1 apuntado",s:"Habla, y d\xEDalo lo coloca donde toca.",d:6500,m:()=>'<div class="zmic">'+m.mic+'</div><div class="zwv">'+new Array(15).fill("<i></i>").join("")+'</div><div class="zsay"><span>\xABMa\xF1ana examen de mates a las 10\xBB</span></div><div class="zres"><u></u><div class="ztx"><b style="font-size:13px">Examen \xB7 Matem\xE1ticas</b><small style="font-size:11px;color:var(--f3);display:block;margin-top:2px">Ma\xF1ana \xB7 10:00 \xB7 a\xF1adido</small></div></div><div class="zshr"><i>'+m.link+"</i><div><b>P\xE1sasela a un amigo</b><small>Comparte el enlace y listo</small></div></div>"},{k:"Listo",h:"Es tu turno",s:"",d:4e3,fin:1,m:()=>'<div class="zfin"><div class="zlg">d\xEDalo</div><p>Todo en un sitio, a tu manera.</p><div class="zos">'+["Calendario","Tareas","Insti","H\xE1bitos","Notas","Dinero","Voz"].map((a,i)=>'<span style="--dl:'+(1+i*.12)+'s">'+a+"</span>").join("")+"</div></div>"}];let t=null;const k=(a,i)=>a.toFixed(i).replace(".",",");function A(a){return t.el.querySelectorAll(".t-seg")[a]}function b(a,i){const r=x[a],s=t.el,d=s.querySelector(".t-col");t.i=a,t.t0=0,t.el.classList.remove("pz"),s.querySelectorAll(".t-seg").forEach((n,e)=>{n.classList.toggle("done",e<a),n.firstChild.style.transform=e<a?"scaleX(1)":"scaleX(0)"});const o=d.querySelector(".t-hd"),l=d.querySelector(".t-stage"),p=d.querySelector(".t-bt");if(o.innerHTML=r.fin?'<div class="t-k">d\xEDalo</div><h2 class="t-h">'+r.h+"</h2>":'<div class="t-k">'+r.k+'</div><h2 class="t-h">'+r.h+'</h2><p class="t-s">'+r.s+"</p>",l.innerHTML='<div class="t-ph">'+r.m()+"</div>",p.innerHTML='<button class="t-nx" data-t="nx">'+(r.fin?"Empezar":"Siguiente")+"</button>",t.cnt=[].slice.call(l.querySelectorAll("[data-cnt]")),r.fin){const n=l.firstChild;n.style.cssText="background:none;box-shadow:none;animation:none;transform:none;width:100%;height:100%;padding:0",n.style.setProperty("--x",0),n.classList.add("zfn")}}function h(a){if(!t)return;t.raf=requestAnimationFrame(h),t.last==null&&(t.last=a);const i=a-t.last;if(t.last=a,t.hold||document.hidden)return;t.t0+=i;const r=x[t.i],s=Math.min(1,t.t0/r.d),d=A(t.i);d&&(d.firstChild.style.transform="scaleX("+s+")"),t.cnt.forEach(o=>{const l=+o.dataset.dl,p=+o.dataset.du,n=Math.max(0,Math.min(1,(t.t0-l)/p)),e=1-Math.pow(1-n,3);o.textContent=k(parseFloat(o.dataset.cnt)*e,+o.dataset.dec)}),s>=1&&!r.fin&&f(1)}function f(a){const i=t.i+a;if(i<0){b(0);return}if(i>=x.length){g(!0);return}t.el.querySelector(".t-stage").offsetWidth,b(i,a)}function g(a){if(!t)return;const i=t.el,r=t.cb;cancelAnimationFrame(t.raf),document.removeEventListener("keydown",t.kd,!0),i.classList.add("out");try{const s=window.__dl;s&&s.d&&s.d.cfg&&!s.d.cfg.tourVisto&&(s.d.cfg.tourVisto=1,s.O())}catch{}t=null,setTimeout(()=>{i.remove(),r&&r()},480)}function C(a,i){if(t)return;if(!document.getElementById("trCss")){const e=document.createElement("style");e.id="trCss",e.textContent=u,document.head.appendChild(e)}const r=document.createElement("div");r.id="tr",r.innerHTML='<div class="t-bg"></div><div class="t-col"><div class="t-top"><div class="t-segs">'+x.map(()=>'<div class="t-seg"><b></b></div>').join("")+'</div><button class="t-skip" data-t="sk">Saltar</button></div><div class="t-hd"></div><div class="t-stage"></div><div class="t-bt"></div></div>',document.body.appendChild(r),t={el:r,i:0,t0:0,last:null,hold:!1,cb:i,cnt:[]},b(0),requestAnimationFrame(()=>r.classList.add("on")),t.raf=requestAnimationFrame(h),t.kd=e=>{e.key==="Escape"?(e.stopPropagation(),g(!0)):e.key==="ArrowRight"?f(1):e.key==="ArrowLeft"&&f(-1)},document.addEventListener("keydown",t.kd,!0);let s=0,d=0,o=0,l=!1,p=!1;r.addEventListener("pointerdown",e=>{e.target.closest("[data-t]")||(p=!0,l=!1,s=e.clientX,d=e.clientY,o=setTimeout(()=>{l=!0,t.hold=!0,r.classList.add("pz")},220))});const n=e=>{if(!p||!t||(p=!1,clearTimeout(o),t.hold=!1,r.classList.remove("pz"),l))return;const c=e.clientX-s,v=e.clientY-d;if(Math.abs(c)>50&&Math.abs(c)>Math.abs(v)){f(c<0?1:-1);return}if(Math.abs(c)<12&&Math.abs(v)<12){const z=r.getBoundingClientRect();f(e.clientX<z.left+z.width*.33?-1:1)}};r.addEventListener("pointerup",n),r.addEventListener("pointercancel",()=>{p=!1,clearTimeout(o),t&&(t.hold=!1,r.classList.remove("pz"))}),r.addEventListener("click",e=>{const c=e.target.closest("[data-t]");c&&(e.stopPropagation(),c.dataset.t==="sk"?g(!0):f(1))})}window.DIALO_TOUR={abre:C,cierra:()=>g(!1)}})();
