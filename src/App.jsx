import { useState, useEffect, useRef } from "react";

const S = `
  @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Bebas+Neue&family=Crimson+Pro:ital,wght@0,300;0,400;1,300&display=swap');
  *,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
  :root{
    --t:#00FFB2;--t2:#00D4FF;--t3:rgba(0,255,178,.12);
    --bg:#020408;--bg2:#060C10;--bg3:#0A1018;--bg4:#0E1620;
    --sur:#081014;--bdr:rgba(0,255,178,.15);--bdr2:rgba(255,255,255,.05);
    --tx:#E8F4F0;--tx2:#7A9E96;--tx3:#3A5E56;
    --amber:#F59E0B;--red:#EF4444;--blue:#3B82F6;--purple:#8B5CF6;
  }
  html{scroll-behavior:smooth;}
  body{background:var(--bg);color:var(--tx);font-family:'Space Grotesk',sans-serif;font-weight:300;overflow-x:hidden;cursor:none;}
  ::-webkit-scrollbar{width:3px;}
  ::-webkit-scrollbar-track{background:var(--bg);}
  ::-webkit-scrollbar-thumb{background:rgba(0,255,178,.3);border-radius:2px;}

  .cur{position:fixed;width:8px;height:8px;background:var(--t);border-radius:50%;pointer-events:none;z-index:9999;transform:translate(-50%,-50%);transition:width .15s,height .15s;}
  .cur-r{position:fixed;width:32px;height:32px;border:1px solid rgba(0,255,178,.4);border-radius:50%;pointer-events:none;z-index:9998;transform:translate(-50%,-50%);transition:all .12s ease;}
  .cur.h{width:16px;height:16px;background:var(--t2);}
  .cur-r.h{width:52px;height:52px;border-color:var(--t);}

  .nav{position:fixed;top:0;left:0;right:0;z-index:1000;display:flex;align-items:center;justify-content:space-between;padding:20px 60px;background:rgba(2,4,8,.9);backdrop-filter:blur(20px);border-bottom:1px solid var(--bdr);transition:padding .3s;}
  .nav.sc{padding:13px 60px;}
  .nlogo{font-family:'Bebas Neue',sans-serif;font-size:26px;letter-spacing:3px;color:var(--t);text-decoration:none;}
  .nlogo span{color:var(--tx2);}
  .nlinks{display:flex;gap:32px;list-style:none;}
  .nlinks a{text-decoration:none;color:var(--tx2);font-size:12px;letter-spacing:1.5px;text-transform:uppercase;transition:color .3s;position:relative;}
  .nlinks a::after{content:'';position:absolute;bottom:-4px;left:0;width:0;height:1px;background:var(--t);transition:width .3s;}
  .nlinks a:hover{color:var(--t);}
  .nlinks a:hover::after{width:100%;}
  .nbtns{display:flex;gap:10px;}
  .nb1{padding:9px 22px;background:transparent;border:1px solid var(--bdr);color:var(--tx2);font-size:11px;letter-spacing:1.5px;text-transform:uppercase;cursor:none;font-family:'Space Grotesk',sans-serif;transition:all .3s;}
  .nb1:hover{border-color:var(--t);color:var(--t);}
  .nb2{padding:9px 22px;background:var(--t);border:none;color:var(--bg);font-size:11px;letter-spacing:1.5px;text-transform:uppercase;cursor:none;font-family:'Space Grotesk',sans-serif;font-weight:600;transition:all .3s;position:relative;overflow:hidden;}
  .nb2::before{content:'';position:absolute;inset:0;background:var(--t2);transform:translateX(-100%);transition:transform .3s;}
  .nb2:hover::before{transform:translateX(0);}
  .nb2 span{position:relative;z-index:1;}

  .hero{min-height:100vh;display:flex;align-items:center;padding:130px 60px 80px;position:relative;overflow:hidden;}
  .hero-scan{position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,transparent,var(--t),transparent);animation:scan 4s ease-in-out infinite;opacity:.6;}
  @keyframes scan{0%,100%{top:0;opacity:0}10%{opacity:.6}90%{opacity:.6}99%{top:100%;opacity:0}}
  .hero-grid{position:absolute;inset:0;opacity:.025;background-image:linear-gradient(var(--t) 1px,transparent 1px),linear-gradient(90deg,var(--t) 1px,transparent 1px);background-size:48px 48px;}
  .hero-glow{position:absolute;width:500px;height:500px;border-radius:50%;background:radial-gradient(circle,rgba(0,255,178,.08),transparent 70%);top:-80px;right:-80px;pointer-events:none;}
  .hero-glow2{position:absolute;width:300px;height:300px;border-radius:50%;background:radial-gradient(circle,rgba(0,212,255,.06),transparent 70%);bottom:80px;left:80px;pointer-events:none;}
  .hero-content{position:relative;z-index:2;max-width:660px;}
  .h-badge{display:inline-flex;align-items:center;gap:10px;border:1px solid var(--bdr);padding:7px 16px;margin-bottom:32px;font-size:10px;letter-spacing:3px;text-transform:uppercase;color:var(--t);background:var(--t3);animation:fu .7s ease both;}
  .h-badge-dot{width:6px;height:6px;background:var(--t);border-radius:50%;animation:bl 1.8s infinite;}
  @keyframes bl{0%,100%{opacity:1;box-shadow:0 0 6px var(--t)}50%{opacity:.2;box-shadow:none}}
  @keyframes fu{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:none}}
  .h-title{font-family:'Bebas Neue',sans-serif;font-size:clamp(56px,8vw,110px);line-height:.95;letter-spacing:2px;margin-bottom:24px;animation:fu .7s .1s ease both;}
  .h-title span{color:var(--t);display:block;}
  .h-sub{font-size:15px;color:var(--tx2);line-height:1.8;max-width:480px;margin-bottom:44px;animation:fu .7s .25s ease both;}
  .h-btns{display:flex;gap:14px;animation:fu .7s .4s ease both;}
  .btn-t{padding:14px 38px;background:var(--t);color:var(--bg);border:none;font-size:12px;letter-spacing:2px;text-transform:uppercase;cursor:none;font-family:'Space Grotesk',sans-serif;font-weight:600;transition:all .3s;position:relative;overflow:hidden;}
  .btn-t::before{content:'';position:absolute;inset:0;background:var(--t2);transform:translateX(-100%);transition:transform .3s;}
  .btn-t:hover::before{transform:translateX(0);}
  .btn-t span{position:relative;z-index:1;}
  .btn-g{padding:14px 38px;background:transparent;color:var(--tx);border:1px solid var(--bdr2);font-size:12px;letter-spacing:2px;text-transform:uppercase;cursor:none;font-family:'Space Grotesk',sans-serif;transition:all .3s;}
  .btn-g:hover{border-color:var(--t);color:var(--t);}
  .h-right{position:absolute;right:60px;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;gap:14px;animation:fu .7s .55s ease both;}
  .h-kpi{background:rgba(6,12,16,.95);border:1px solid var(--bdr);padding:20px 28px;backdrop-filter:blur(12px);position:relative;overflow:hidden;}
  .h-kpi::before{content:'';position:absolute;left:0;top:0;bottom:0;width:2px;background:linear-gradient(to bottom,var(--t),var(--t2));}
  .h-kpi-n{font-family:'Bebas Neue',sans-serif;font-size:38px;color:var(--t);letter-spacing:1px;display:block;}
  .h-kpi-l{font-size:10px;letter-spacing:2px;color:var(--tx3);text-transform:uppercase;margin-top:2px;}

  .mq-wrap{overflow:hidden;padding:14px 0;background:var(--bg2);border-top:1px solid var(--bdr2);border-bottom:1px solid var(--bdr2);}
  .mq{display:flex;gap:56px;width:max-content;animation:mq 28s linear infinite;}
  @keyframes mq{from{transform:translateX(0)}to{transform:translateX(-50%)}}
  .mq-i{display:flex;align-items:center;gap:12px;font-size:10px;letter-spacing:3px;color:var(--tx3);text-transform:uppercase;white-space:nowrap;}
  .mq-d{width:3px;height:3px;border-radius:50%;background:var(--t);}

  section{padding:100px 60px;}
  .sl{font-size:10px;letter-spacing:4px;text-transform:uppercase;color:var(--t);margin-bottom:12px;display:flex;align-items:center;gap:12px;}
  .sl::before{content:'';width:28px;height:1px;background:var(--t);}
  .st{font-family:'Bebas Neue',sans-serif;font-size:clamp(36px,5vw,60px);letter-spacing:2px;line-height:1;margin-bottom:14px;}
  .ss{color:var(--tx2);font-size:15px;line-height:1.8;max-width:460px;}

  /* ---- SEARCH BAR ---- */
  .search-wrap{display:flex;gap:0;margin-bottom:18px;position:relative;}
  .search-input{flex:1;background:var(--bg4);border:1px solid var(--bdr);border-right:none;color:var(--tx);padding:11px 16px;font-size:13px;font-family:'Space Grotesk',sans-serif;outline:none;transition:border-color .3s;cursor:text;letter-spacing:.5px;}
  .search-input:focus{border-color:var(--t);}
  .search-input::placeholder{color:var(--tx3);}
  .search-btn{padding:11px 22px;background:var(--t);color:var(--bg);border:none;font-size:11px;letter-spacing:2px;text-transform:uppercase;cursor:none;font-family:'Space Grotesk',sans-serif;font-weight:600;white-space:nowrap;transition:background .3s;}
  .search-btn:hover{background:var(--t2);}
  .search-clear{padding:11px 14px;background:transparent;border:1px solid var(--bdr);border-left:none;color:var(--tx3);cursor:none;font-size:14px;transition:all .3s;}
  .search-clear:hover{color:var(--t);border-color:var(--t);}
  .search-result-info{font-size:10px;color:var(--t);letter-spacing:1.5px;text-transform:uppercase;margin-bottom:8px;min-height:16px;}

  .demo-wrap{display:grid;grid-template-columns:1fr 1fr;gap:60px;align-items:start;margin-top:60px;}
  .demo-screen{background:var(--bg3);border:1px solid var(--bdr);position:relative;overflow:hidden;box-shadow:0 0 40px rgba(0,255,178,.06),0 40px 80px rgba(0,0,0,.5);}
  .demo-topbar{background:var(--bg4);padding:12px 18px;display:flex;align-items:center;gap:10px;border-bottom:1px solid var(--bdr2);}
  .demo-dots{display:flex;gap:5px;}
  .demo-dot{width:9px;height:9px;border-radius:50%;}
  .demo-url{flex:1;background:var(--sur);padding:4px 12px;font-size:10px;color:var(--tx3);letter-spacing:1px;margin:0 10px;}
  .demo-body{padding:20px;}
  .demo-header-row{display:flex;align-items:center;justify-content:space-between;margin-bottom:18px;}
  .demo-title-t{font-family:'Bebas Neue',sans-serif;font-size:20px;letter-spacing:2px;color:var(--t);}
  .demo-live{display:flex;align-items:center;gap:6px;font-size:9px;letter-spacing:2px;color:var(--t);text-transform:uppercase;}
  .demo-live-dot{width:6px;height:6px;background:var(--t);border-radius:50%;animation:bl 1.5s infinite;}
  .demo-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:16px;}
  .dstat{background:var(--bg4);border:1px solid var(--bdr2);padding:12px;border-radius:4px;}
  .dstat-n{font-family:'Bebas Neue',sans-serif;font-size:28px;letter-spacing:1px;}
  .dstat-l{font-size:9px;letter-spacing:1.5px;color:var(--tx3);text-transform:uppercase;margin-top:2px;}
  .q-list{display:flex;flex-direction:column;gap:6px;margin-bottom:14px;max-height:280px;overflow-y:auto;}
  .q-list::-webkit-scrollbar{width:2px;}
  .q-list::-webkit-scrollbar-thumb{background:rgba(0,255,178,.2);}
  .q-row{display:flex;align-items:center;gap:10px;background:var(--bg4);border:1px solid var(--bdr2);padding:10px 14px;font-size:11px;transition:all .3s;animation:fu .4s ease;}
  .q-row.new-token{border-color:var(--t);background:rgba(0,255,178,.06);}
  .q-row.highlight{border-color:var(--t2);background:rgba(0,212,255,.06);}
  .q-tok{font-family:'Bebas Neue',sans-serif;font-size:18px;color:var(--t);width:44px;}
  .q-nm{flex:1;color:var(--tx2);}
  .q-wt{font-size:10px;color:var(--amber);letter-spacing:1px;}
  .q-st{padding:3px 8px;font-size:9px;letter-spacing:1.5px;text-transform:uppercase;}
  .qs-w{background:rgba(245,158,11,.1);color:var(--amber);border:1px solid rgba(245,158,11,.2);}
  .qs-a{background:rgba(0,255,178,.1);color:var(--t);border:1px solid var(--bdr);}
  .qs-d{background:rgba(255,255,255,.04);color:var(--tx3);border:1px solid var(--bdr2);}
  .ai-pred{background:linear-gradient(135deg,rgba(0,255,178,.08),rgba(0,212,255,.05));border:1px solid var(--bdr);padding:14px;display:flex;align-items:center;gap:14px;}
  .ai-pred-icon{font-size:24px;}
  .ai-pred-text{font-size:11px;color:var(--tx2);line-height:1.5;}
  .ai-pred-text strong{color:var(--t);display:block;margin-bottom:2px;font-size:12px;}
  .no-result{text-align:center;padding:24px;font-size:12px;color:var(--tx3);letter-spacing:1px;}

  /* ---- TOKEN GENERATE MODAL ---- */
  .tgen-modal{position:fixed;inset:0;background:rgba(0,0,0,.92);z-index:2500;display:flex;align-items:center;justify-content:center;padding:24px;backdrop-filter:blur(8px);animation:mof .3s ease;}
  @keyframes mof{from{opacity:0}to{opacity:1}}
  .tgen-box{background:var(--bg2);border:1px solid var(--bdr);width:100%;max-width:480px;animation:mup .3s ease;}
  @keyframes mup{from{transform:translateY(28px);opacity:0}to{transform:translateY(0);opacity:1}}
  .tgen-head{padding:24px 28px;border-bottom:1px solid var(--bdr2);display:flex;justify-content:space-between;align-items:center;}
  .tgen-title{font-family:'Bebas Neue',sans-serif;font-size:22px;letter-spacing:2px;color:var(--t);}
  .tgen-close{width:32px;height:32px;border:1px solid var(--bdr);background:transparent;color:var(--tx2);font-size:16px;cursor:none;display:flex;align-items:center;justify-content:center;transition:all .3s;}
  .tgen-close:hover{border-color:var(--t);color:var(--t);}
  .tgen-body{padding:28px;}
  .tgen-fg{display:flex;flex-direction:column;gap:6px;margin-bottom:14px;}
  .tgen-fg label{font-size:9px;letter-spacing:2px;color:var(--t);text-transform:uppercase;}
  .tgen-fg input,.tgen-fg select{background:var(--bg3);border:1px solid var(--bdr2);color:var(--tx);padding:11px 14px;font-size:13px;font-family:'Space Grotesk',sans-serif;outline:none;transition:border-color .3s;cursor:text;width:100%;}
  .tgen-fg input:focus,.tgen-fg select:focus{border-color:var(--t);}
  .tgen-fg select option{background:var(--bg3);}
  .tgen-submit{width:100%;padding:14px;background:var(--t);color:var(--bg);border:none;font-size:12px;letter-spacing:2px;text-transform:uppercase;cursor:none;font-family:'Space Grotesk',sans-serif;font-weight:600;margin-top:6px;transition:background .3s;position:relative;overflow:hidden;}
  .tgen-submit:hover{background:var(--t2);}
  /* Success screen */
  .tgen-success{padding:36px 28px;text-align:center;}
  .tgen-ticket{background:var(--bg3);border:2px solid var(--t);padding:28px;margin-bottom:20px;position:relative;overflow:hidden;}
  .tgen-ticket::before{content:'';position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,var(--t),var(--t2));}
  .tgen-tok-num{font-family:'Bebas Neue',sans-serif;font-size:72px;color:var(--t);letter-spacing:4px;line-height:1;display:block;}
  .tgen-tok-name{font-size:14px;color:var(--tx);margin:6px 0 2px;font-weight:500;}
  .tgen-tok-service{font-size:10px;color:var(--t);letter-spacing:2px;text-transform:uppercase;}
  .tgen-tok-meta{display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;margin-top:18px;}
  .tgen-tok-m{background:var(--bg4);border:1px solid var(--bdr2);padding:10px;}
  .tgen-tok-m span{display:block;font-size:9px;color:var(--tx3);letter-spacing:1.5px;text-transform:uppercase;margin-bottom:3px;}
  .tgen-tok-m strong{font-size:14px;color:var(--tx);}
  .tgen-done{width:100%;padding:12px;background:transparent;color:var(--t);border:1px solid var(--t);font-size:11px;letter-spacing:2px;text-transform:uppercase;cursor:none;font-family:'Space Grotesk',sans-serif;font-weight:600;transition:all .3s;margin-top:4px;}
  .tgen-done:hover{background:var(--t3);}

  .feat-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:2px;margin-top:60px;}
  .fc{padding:40px 28px;background:var(--bg2);position:relative;overflow:hidden;cursor:none;transition:all .4s;border:1px solid transparent;}
  .fc:hover{background:var(--bg3);border-color:var(--bdr);}
  .fc::after{content:'';position:absolute;bottom:0;left:0;right:0;height:2px;background:linear-gradient(90deg,var(--t),var(--t2));transform:scaleX(0);transition:transform .4s;}
  .fc:hover::after{transform:scaleX(1);}
  .fc-ico{font-size:38px;display:block;margin-bottom:20px;transition:transform .3s;}
  .fc:hover .fc-ico{transform:scale(1.12) rotate(-5deg);}
  .fc-n{position:absolute;top:16px;right:16px;font-family:'Bebas Neue',sans-serif;font-size:52px;color:rgba(0,255,178,.04);letter-spacing:2px;}
  .fc-title{font-size:16px;font-weight:600;margin-bottom:8px;}
  .fc-desc{font-size:13px;color:var(--tx2);line-height:1.7;}

  .modules-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:2px;margin-top:60px;}
  .mod-card{background:var(--bg2);border:1px solid var(--bdr2);padding:40px;cursor:none;transition:all .4s;position:relative;overflow:hidden;}
  .mod-card:hover{border-color:var(--bdr);background:var(--bg3);}
  .mod-card::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,var(--t),var(--t2));transform:scaleX(0);transition:transform .4s;}
  .mod-card:hover::before{transform:scaleX(1);}
  .mod-ico{font-size:44px;margin-bottom:22px;display:block;}
  .mod-tag{display:inline-block;padding:4px 12px;border:1px solid var(--bdr);font-size:9px;letter-spacing:2px;color:var(--t);text-transform:uppercase;margin-bottom:14px;}
  .mod-title{font-family:'Bebas Neue',sans-serif;font-size:28px;letter-spacing:2px;margin-bottom:10px;}
  .mod-desc{font-size:13px;color:var(--tx2);line-height:1.7;margin-bottom:20px;}
  .mod-item{display:flex;align-items:flex-start;gap:10px;font-size:13px;color:var(--tx2);margin-bottom:8px;}
  .mod-item::before{content:'›';color:var(--t);font-size:16px;flex-shrink:0;line-height:1.3;}

  .ai-wrap{display:grid;grid-template-columns:1fr 1fr;gap:70px;align-items:center;}
  .ai-circle{width:280px;height:280px;border-radius:50%;border:1px solid var(--bdr);margin:0 auto;display:flex;align-items:center;justify-content:center;position:relative;animation:rot 12s linear infinite;}
  @keyframes rot{from{transform:rotate(0)}to{transform:rotate(360deg)}}
  .ai-circle::before{content:'';position:absolute;inset:-20px;border-radius:50%;border:1px dashed rgba(0,255,178,.1);}
  .ai-circle::after{content:'';position:absolute;inset:-40px;border-radius:50%;border:1px solid rgba(0,212,255,.06);}
  .ai-inner{width:160px;height:160px;border-radius:50%;background:radial-gradient(circle,rgba(0,255,178,.15),transparent 70%);display:flex;align-items:center;justify-content:center;animation:rot 12s linear infinite reverse;font-size:52px;}
  .ai-dot{position:absolute;width:10px;height:10px;border-radius:50%;background:var(--t);box-shadow:0 0 12px var(--t);}
  .ai-dot1{top:0;left:50%;transform:translateX(-50%);}
  .ai-dot2{bottom:30px;right:20px;}
  .ai-dot3{top:50px;left:10px;}
  .ai-feat{display:flex;gap:16px;align-items:flex-start;margin-bottom:16px;}
  .ai-feat-ico{width:40px;height:40px;border:1px solid var(--bdr);display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0;background:var(--t3);}
  .ai-feat-title{font-size:15px;font-weight:600;margin-bottom:4px;}
  .ai-feat-desc{font-size:13px;color:var(--tx2);line-height:1.6;}

  .sband{background:var(--t);padding:48px 60px;display:grid;grid-template-columns:repeat(4,1fr);position:relative;overflow:hidden;}
  .sband::before{content:'';position:absolute;inset:0;background:repeating-linear-gradient(90deg,rgba(0,0,0,.04) 0,rgba(0,0,0,.04) 1px,transparent 1px,transparent 60px);}
  .sb-i{text-align:center;border-right:1px solid rgba(2,4,8,.15);position:relative;z-index:1;}
  .sb-i:last-child{border-right:none;}
  .sb-n{font-family:'Bebas Neue',sans-serif;font-size:52px;color:var(--bg);letter-spacing:2px;display:block;}
  .sb-l{font-size:11px;letter-spacing:2px;color:rgba(2,4,8,.6);text-transform:uppercase;margin-top:4px;}

  .uc-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:2px;margin-top:60px;}
  .uc-card{background:var(--bg2);border:1px solid var(--bdr2);position:relative;overflow:hidden;cursor:none;transition:all .4s;}
  .uc-card:hover{border-color:var(--bdr);background:var(--bg3);}
  .uc-img{height:190px;display:flex;align-items:center;justify-content:center;font-size:80px;background:var(--bg3);position:relative;overflow:hidden;}
  .uc-img-inner{transition:transform .5s;}
  .uc-card:hover .uc-img-inner{transform:scale(1.1);}
  .uc-overlay{position:absolute;inset:0;background:linear-gradient(to top,rgba(6,12,16,.8),transparent);}
  .uc-tag{position:absolute;top:14px;right:14px;padding:4px 12px;background:var(--t);color:var(--bg);font-size:9px;letter-spacing:2px;text-transform:uppercase;font-weight:600;}
  .uc-body{padding:22px;}
  .uc-sector{font-size:10px;letter-spacing:3px;color:var(--t);text-transform:uppercase;margin-bottom:6px;}
  .uc-title{font-family:'Bebas Neue',sans-serif;font-size:21px;letter-spacing:1px;margin-bottom:8px;}
  .uc-desc{font-size:13px;color:var(--tx2);line-height:1.6;margin-bottom:14px;}
  .uc-impact{display:flex;gap:16px;}
  .uc-imp{font-size:11px;color:var(--t);}
  .uc-imp span{color:var(--tx3);display:block;font-size:10px;margin-top:2px;}

  .proc-steps{display:grid;grid-template-columns:repeat(5,1fr);gap:0;margin-top:64px;position:relative;}
  .proc-steps::before{content:'';position:absolute;top:24px;left:10%;right:10%;height:1px;background:linear-gradient(90deg,var(--t),var(--t2),transparent);}
  .ps{text-align:center;padding:0 12px;position:relative;z-index:1;}
  .ps-num{width:48px;height:48px;border:1px solid var(--t);display:flex;align-items:center;justify-content:center;margin:0 auto 18px;font-family:'Bebas Neue',sans-serif;font-size:20px;color:var(--t);background:var(--bg2);}
  .ps-title{font-size:13px;font-weight:600;margin-bottom:6px;}
  .ps-desc{font-size:11px;color:var(--tx3);line-height:1.6;}

  .admin-screen{background:var(--bg3);border:1px solid var(--bdr);margin-top:60px;overflow:hidden;box-shadow:0 0 60px rgba(0,255,178,.04),0 40px 80px rgba(0,0,0,.5);}
  .admin-topbar{background:var(--bg4);padding:14px 22px;display:flex;align-items:center;gap:14px;border-bottom:1px solid var(--bdr2);}
  .admin-logo{font-family:'Bebas Neue',sans-serif;font-size:18px;letter-spacing:3px;color:var(--t);}
  .admin-pill{padding:6px 16px;font-size:10px;letter-spacing:1.5px;text-transform:uppercase;cursor:none;border:none;background:transparent;color:var(--tx3);font-family:'Space Grotesk',sans-serif;transition:all .3s;}
  .admin-pill.act{background:var(--t3);color:var(--t);border:1px solid var(--bdr);}
  .admin-body{display:grid;grid-template-columns:220px 1fr;min-height:380px;}
  .admin-sidebar{background:var(--bg4);border-right:1px solid var(--bdr2);padding:20px 0;}
  .asb-item{padding:10px 20px;font-size:11px;letter-spacing:1px;color:var(--tx3);cursor:none;transition:all .3s;display:flex;align-items:center;gap:10px;}
  .asb-item:hover,.asb-item.act{background:var(--t3);color:var(--t);}
  .asb-dot{width:5px;height:5px;border-radius:50%;background:var(--tx3);flex-shrink:0;}
  .asb-item.act .asb-dot{background:var(--t);}
  .admin-main{padding:18px;}
  .akpi-row{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:16px;}
  .akpi{background:var(--bg4);border:1px solid var(--bdr2);padding:14px;position:relative;overflow:hidden;}
  .akpi::before{content:'';position:absolute;bottom:0;left:0;right:0;height:2px;background:linear-gradient(90deg,var(--t),transparent);}
  .akpi-n{font-family:'Bebas Neue',sans-serif;font-size:28px;letter-spacing:1px;margin-bottom:2px;}
  .akpi-l{font-size:9px;letter-spacing:1.5px;color:var(--tx3);text-transform:uppercase;}
  .akpi-d{font-size:9px;color:var(--t);margin-top:3px;}
  .arow2{display:grid;grid-template-columns:1fr 1fr;gap:8px;}
  .a-panel{background:var(--bg4);border:1px solid var(--bdr2);padding:14px;}
  .a-panel-title{font-size:9px;letter-spacing:2px;color:var(--t);text-transform:uppercase;margin-bottom:12px;border-bottom:1px solid var(--bdr2);padding-bottom:8px;}
  .ctr-row{display:flex;align-items:center;gap:8px;padding:7px 0;border-bottom:1px solid var(--bdr2);font-size:11px;}
  .ctr-row:last-child{border-bottom:none;}
  .ctr-id{font-family:'Bebas Neue',sans-serif;font-size:16px;color:var(--t);width:32px;}
  .ctr-name{flex:1;color:var(--tx2);}
  .ctr-st{padding:2px 7px;font-size:8px;letter-spacing:1px;text-transform:uppercase;}
  .cs-a{background:rgba(0,255,178,.1);color:var(--t);border:1px solid var(--bdr);}
  .cs-i{background:rgba(255,255,255,.03);color:var(--tx3);border:1px solid var(--bdr2);}
  .ctr-srv{font-size:11px;color:var(--tx3);}
  .bar-chart{display:flex;align-items:flex-end;gap:5px;height:72px;margin-top:8px;}
  .bar{flex:1;background:var(--t3);border:1px solid var(--bdr);transition:height .3s;position:relative;min-height:4px;}
  .bar-lbl{position:absolute;bottom:-14px;left:50%;transform:translateX(-50%);font-size:7px;color:var(--tx3);white-space:nowrap;}

  .testi-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:2px;margin-top:60px;}
  .tc{padding:36px 30px;background:var(--bg2);border:1px solid var(--bdr2);cursor:none;transition:all .4s;position:relative;}
  .tc:hover{border-color:var(--bdr);background:var(--bg3);}
  .tc::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,var(--t),var(--t2));transform:scaleX(0);transition:transform .4s;}
  .tc:hover::before{transform:scaleX(1);}
  .tc-mark{font-family:'Crimson Pro',serif;font-size:64px;color:var(--t);line-height:.4;margin-bottom:16px;opacity:.3;}
  .tc-stars{color:var(--amber);font-size:12px;margin-bottom:14px;}
  .tc-txt{font-family:'Crimson Pro',serif;font-size:17px;font-style:italic;color:var(--tx2);line-height:1.75;margin-bottom:22px;}
  .tc-auth{display:flex;align-items:center;gap:12px;}
  .tc-av{width:42px;height:42px;border-radius:50%;background:var(--bg3);border:1px solid var(--bdr);display:flex;align-items:center;justify-content:center;font-size:18px;}
  .tc-name{font-size:13px;font-weight:500;}
  .tc-role{font-size:10px;color:var(--tx3);letter-spacing:1px;margin-top:2px;}
  .tc-badge{margin-left:auto;padding:3px 8px;border:1px solid rgba(0,255,178,.2);font-size:9px;letter-spacing:1px;color:var(--t);text-transform:uppercase;}

  .price-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:2px;margin-top:60px;}
  .pc{background:var(--bg2);border:1px solid var(--bdr2);padding:40px 32px;position:relative;overflow:hidden;cursor:none;transition:all .4s;}
  .pc.pop{border-color:var(--t);background:var(--bg3);}
  .pc:hover{border-color:var(--bdr);}
  .pc.pop:hover{border-color:rgba(0,255,178,.6);}
  .pc-pop{position:absolute;top:0;right:24px;background:var(--t);color:var(--bg);padding:5px 16px;font-size:9px;letter-spacing:2px;text-transform:uppercase;font-weight:600;border-radius:0 0 8px 8px;}
  .pc-plan{font-size:10px;letter-spacing:3px;text-transform:uppercase;color:var(--t);margin-bottom:14px;}
  .pc-price{font-family:'Bebas Neue',sans-serif;font-size:48px;letter-spacing:2px;margin-bottom:4px;}
  .pc-period{font-size:11px;color:var(--tx3);margin-bottom:26px;}
  .pc-feats{display:flex;flex-direction:column;gap:10px;margin-bottom:30px;}
  .pf{display:flex;align-items:center;gap:10px;font-size:13px;color:var(--tx2);}
  .pf-ok{width:16px;height:16px;border:1px solid var(--t);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:9px;color:var(--t);flex-shrink:0;}
  .pf-no{width:16px;height:16px;border:1px solid var(--bdr2);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:9px;color:var(--tx3);flex-shrink:0;}
  .pf.dis{color:var(--tx3);}
  .pc-btn{width:100%;padding:13px;font-size:11px;letter-spacing:2px;text-transform:uppercase;cursor:none;font-family:'Space Grotesk',sans-serif;font-weight:600;border:none;transition:all .3s;}
  .pc-btn-o{background:transparent;border:1px solid var(--bdr);color:var(--tx2);}
  .pc-btn-o:hover{border-color:var(--t);color:var(--t);}
  .pc-btn-f{background:var(--t);color:var(--bg);}
  .pc-btn-f:hover{background:var(--t2);}

  .faq-wrap{display:grid;grid-template-columns:1fr 1fr;gap:70px;align-items:start;}
  .faq-list{display:flex;flex-direction:column;gap:2px;}
  .fi{background:var(--bg2);border:1px solid var(--bdr2);cursor:none;transition:all .3s;}
  .fi.op{background:var(--bg3);border-color:var(--bdr);}
  .fi-q{padding:18px 22px;display:flex;justify-content:space-between;align-items:center;gap:16px;}
  .fi-qt{font-size:14px;font-weight:500;line-height:1.4;}
  .fi-ico{width:26px;height:26px;border:1px solid var(--bdr);border-radius:50%;display:flex;align-items:center;justify-content:center;color:var(--t);font-size:16px;flex-shrink:0;transition:transform .3s;}
  .fi.op .fi-ico{transform:rotate(45deg);border-color:var(--t);}
  .fi-a{padding:0 22px 18px;font-size:13px;color:var(--tx2);line-height:1.7;display:none;}
  .fi.op .fi-a{display:block;}

  .cform{display:flex;flex-direction:column;gap:12px;margin-top:36px;}
  .fr{display:grid;grid-template-columns:1fr 1fr;gap:12px;}
  .fg{display:flex;flex-direction:column;gap:6px;}
  .fg label{font-size:9px;letter-spacing:2px;color:var(--t);text-transform:uppercase;}
  .fg input,.fg select,.fg textarea{background:var(--bg2);border:1px solid var(--bdr2);color:var(--tx);padding:12px 15px;font-size:13px;font-family:'Space Grotesk',sans-serif;outline:none;transition:border-color .3s;cursor:none;}
  .fg input:focus,.fg select:focus,.fg textarea:focus{border-color:var(--t);}
  .fg textarea{min-height:100px;resize:vertical;}
  .fg select option{background:var(--bg3);}
  .ci{display:flex;gap:14px;align-items:flex-start;margin-bottom:20px;}
  .ci-ico{width:42px;height:42px;border:1px solid var(--bdr);display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0;background:var(--t3);}
  .ci-l{font-size:9px;letter-spacing:2px;color:var(--t);text-transform:uppercase;margin-bottom:4px;}
  .ci-v{font-size:13px;color:var(--tx2);}

  .blog-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:2px;margin-top:60px;}
  .blog-c{background:var(--bg2);cursor:none;transition:all .4s;border:1px solid transparent;}
  .blog-c:hover{border-color:var(--bdr);background:var(--bg3);}
  .blog-thumb{height:160px;background:var(--bg3);display:flex;align-items:center;justify-content:center;font-size:52px;position:relative;}
  .blog-cat{position:absolute;bottom:12px;left:12px;padding:3px 10px;background:var(--t);color:var(--bg);font-size:8px;letter-spacing:2px;text-transform:uppercase;font-weight:600;}
  .blog-body{padding:22px;}
  .blog-date{font-size:9px;letter-spacing:2px;color:var(--tx3);text-transform:uppercase;margin-bottom:8px;}
  .blog-title{font-family:'Bebas Neue',sans-serif;font-size:20px;letter-spacing:1px;margin-bottom:8px;line-height:1.2;}
  .blog-exc{font-size:12px;color:var(--tx2);line-height:1.7;margin-bottom:14px;}
  .blog-read{font-size:10px;color:var(--t);letter-spacing:1.5px;text-transform:uppercase;cursor:pointer;}

  .aw-row{display:flex;gap:0;margin-top:50px;border:1px solid var(--bdr2);}
  .aw-i{flex:1;padding:28px 20px;border-right:1px solid var(--bdr2);text-align:center;cursor:none;transition:background .3s;}
  .aw-i:last-child{border-right:none;}
  .aw-i:hover{background:var(--bg3);}
  .aw-ico{font-size:32px;display:block;margin-bottom:12px;}
  .aw-yr{font-size:9px;letter-spacing:3px;color:var(--t);text-transform:uppercase;margin-bottom:6px;}
  .aw-name{font-size:13px;font-weight:500;margin-bottom:4px;}
  .aw-by{font-size:10px;color:var(--tx3);}

  .nl{background:linear-gradient(135deg,rgba(0,255,178,.07),rgba(0,212,255,.04));border-top:1px solid var(--bdr);border-bottom:1px solid var(--bdr);padding:72px 60px;text-align:center;position:relative;overflow:hidden;}
  .nl::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse 50% 80% at 50% 100%,rgba(0,255,178,.05),transparent 70%);}
  .nl-title{font-family:'Bebas Neue',sans-serif;font-size:clamp(36px,5vw,56px);letter-spacing:3px;margin-bottom:12px;position:relative;}
  .nl-sub{color:var(--tx2);font-size:14px;margin-bottom:32px;position:relative;}
  .nl-form{display:flex;max-width:480px;margin:0 auto;position:relative;}
  .nl-form input{flex:1;padding:14px 20px;background:var(--bg2);border:1px solid var(--bdr);border-right:none;color:var(--tx);font-size:12px;font-family:'Space Grotesk',sans-serif;outline:none;cursor:none;}
  .nl-form input:focus{border-color:var(--t);}
  .nl-form button{padding:14px 28px;background:var(--t);color:var(--bg);border:none;font-size:10px;letter-spacing:2px;text-transform:uppercase;cursor:none;font-family:'Space Grotesk',sans-serif;font-weight:600;white-space:nowrap;}
  .nl-note{font-size:10px;color:var(--tx3);margin-top:12px;position:relative;letter-spacing:1px;}

  .toast{position:fixed;bottom:32px;right:32px;z-index:3000;background:var(--bg2);border:1px solid var(--bdr);padding:14px 22px;display:flex;align-items:center;gap:12px;min-width:260px;animation:tin .4s ease;}
  @keyframes tin{from{transform:translateX(70px);opacity:0}to{transform:translateX(0);opacity:1}}
  .ti{font-size:18px;}
  .tm{font-size:12px;color:var(--tx2);}
  .tc-btn{background:none;border:none;color:var(--tx3);cursor:none;font-size:14px;margin-left:auto;}
  .t-bar{position:absolute;bottom:0;left:0;height:2px;background:linear-gradient(90deg,var(--t),var(--t2));animation:tb 3.5s linear forwards;}
  @keyframes tb{from{width:100%}to{width:0%}}

  .mo{position:fixed;inset:0;background:rgba(0,0,0,.92);z-index:2000;display:flex;align-items:center;justify-content:center;padding:36px;backdrop-filter:blur(8px);animation:mof .3s ease;}
  .mc{background:var(--bg2);border:1px solid var(--bdr);width:100%;max-width:620px;max-height:82vh;overflow-y:auto;animation:mup .3s ease;}
  .mh{padding:28px 36px;border-bottom:1px solid var(--bdr2);display:flex;justify-content:space-between;align-items:flex-start;}
  .mt2{font-family:'Bebas Neue',sans-serif;font-size:24px;letter-spacing:2px;}
  .mx{width:36px;height:36px;border:1px solid var(--bdr);background:transparent;color:var(--tx2);font-size:16px;cursor:none;display:flex;align-items:center;justify-content:center;transition:all .3s;}
  .mx:hover{border-color:var(--t);color:var(--t);}
  .mb{padding:36px;}
  .m-ico{height:160px;background:var(--bg3);display:flex;align-items:center;justify-content:center;font-size:64px;margin-bottom:24px;border:1px solid var(--bdr2);}
  .m-dg{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:24px;}
  .md2{background:var(--bg3);border:1px solid var(--bdr2);padding:14px 16px;}
  .md2 label{font-size:8px;letter-spacing:2px;color:var(--t);text-transform:uppercase;display:block;margin-bottom:4px;}
  .mf{padding:20px 36px;border-top:1px solid var(--bdr2);display:flex;gap:12px;}

  footer{background:var(--bg2);padding:64px 60px 32px;border-top:1px solid var(--bdr2);}
  .fg-grid{display:grid;grid-template-columns:2fr 1fr 1fr 1fr;gap:48px;margin-bottom:48px;}
  .fl{font-family:'Bebas Neue',sans-serif;font-size:22px;letter-spacing:3px;color:var(--t);display:block;margin-bottom:12px;}
  .fd{font-size:12px;color:var(--tx3);line-height:1.8;max-width:280px;margin-bottom:20px;}
  .fsoc{display:flex;gap:8px;}
  .fsc{width:34px;height:34px;border:1px solid var(--bdr2);display:flex;align-items:center;justify-content:center;font-size:14px;cursor:none;transition:all .3s;}
  .fsc:hover{border-color:var(--t);background:var(--t3);}
  .fcol h4{font-size:9px;letter-spacing:3px;color:var(--t);text-transform:uppercase;margin-bottom:18px;}
  .flinks{list-style:none;display:flex;flex-direction:column;gap:9px;}
  .flinks a{text-decoration:none;color:var(--tx3);font-size:12px;transition:color .3s;}
  .flinks a:hover{color:var(--t);}
  .fbot{border-top:1px solid var(--bdr2);padding-top:24px;display:flex;justify-content:space-between;align-items:center;}
  .fcp{font-size:10px;color:var(--tx3);}
  .fbdg{display:flex;gap:10px;}
  .fbg{padding:4px 12px;border:1px solid var(--bdr2);font-size:8px;letter-spacing:2px;color:var(--tx3);text-transform:uppercase;}

  .td-row{display:grid;grid-template-columns:repeat(3,1fr);gap:2px;padding:0 60px;}
  .td-card{background:var(--bg2);border:1px solid var(--bdr2);padding:28px;cursor:none;transition:all .4s;text-align:center;}
  .td-card:hover{border-color:var(--bdr);background:var(--bg3);}
  .td-num{font-family:'Bebas Neue',sans-serif;font-size:72px;letter-spacing:2px;line-height:1;display:block;}
  .td-label{font-size:10px;letter-spacing:3px;color:var(--tx3);text-transform:uppercase;margin-bottom:12px;}
  .td-bar{height:4px;background:var(--bg4);border-radius:2px;overflow:hidden;margin-bottom:12px;}
  .td-fill{height:100%;border-radius:2px;background:linear-gradient(90deg,var(--t),var(--t2));}
  .td-meta{font-size:11px;color:var(--tx2);}

  @media(max-width:1024px){
    .nav,.nav.sc{padding:16px 24px;}
    section{padding:64px 24px;}
    .hero{padding:110px 24px 64px;} .h-right{right:24px;}
    .feat-grid,.modules-grid,.td-row{grid-template-columns:repeat(2,1fr);}
    .testi-grid,.price-grid,.uc-grid,.blog-grid{grid-template-columns:1fr;}
    .demo-wrap,.ai-wrap,.faq-wrap{grid-template-columns:1fr;}
    .admin-body{grid-template-columns:1fr;}
    .fg-grid{grid-template-columns:1fr 1fr;}
    .sband,.proc-steps{grid-template-columns:repeat(2,1fr);}
    .td-row{padding:0 24px;}
  }
`;

// ---- Seed data ----
const seedQueue = [
  { id: 1, tok:"A001", nm:"Ramesh Kumar",    service:"General OPD",  wt:"Now",    st:"a", time:"09:00 AM", isNew:false },
  { id: 2, tok:"A002", nm:"Priya Sharma",    service:"Cardiology",   wt:"8 min",  st:"w", time:"09:04 AM", isNew:false },
  { id: 3, tok:"A003", nm:"Suresh Patel",    service:"General OPD",  wt:"14 min", st:"w", time:"09:08 AM", isNew:false },
  { id: 4, tok:"A004", nm:"Anita Singh",     service:"Pharmacy",     wt:"21 min", st:"w", time:"09:12 AM", isNew:false },
  { id: 5, tok:"A005", nm:"Mohan Das",       service:"Blood Test",   wt:"—",      st:"d", time:"09:16 AM", isNew:false },
];

const SERVICES = ["General OPD","Cardiology","Orthopaedics","Blood Test","Pharmacy","Radiology","ENT","Paediatrics","Gynaecology","Neurology"];

const ucs = [
  { ico:"🏥", sector:"Healthcare", tag:"Live", title:"AIIMS, Apollo & District Hospitals", desc:"Patients generate OPD tokens online, track queue on mobile. AI predicts wait time per speciality.", i1:["68%","Wait Reduced"], i2:["94%","Patient Sat."], i3:["3x","Staff Efficiency"] },
  { ico:"🏦", sector:"Banking", tag:"High Demand", title:"SBI, HDFC & Post Office Branches", desc:"Account holders book tokens from home for DD, loans, or cash deposits. Smart counter allocation.", i1:["72%","Queue Cut"], i2:["4.8★","App Rating"], i3:["40%","Avg Wait Down"] },
  { ico:"🎓", sector:"Education", tag:"Campus Ready", title:"Universities & Exam Centres", desc:"Students get tokens for admissions, fee counters, and exam registration. Zero admission day chaos.", i1:["55%","Footfall"], i2:["Real-Time","Updates"], i3:["Zero","Crowding"] },
  { ico:"🏛️", sector:"Government", tag:"Digital India", title:"RTO, Tehsil, Passport & Aadhaar", desc:"Citizens book tokens for any government service online. Transparent digital queue audit trail.", i1:["80%","Wait Reduced"], i2:["Paperless","Operations"], i3:["Audit","Trail"] },
  { ico:"🛒", sector:"Retail", tag:"Enterprise", title:"Reliance, DMart & Showrooms", desc:"Billing queue management during festive sales. AI predicts peak billing hours, auto-allocates counters.", i1:["50%","Billing Wait"], i2:["↑30%","CSAT"], i3:["SMS","Alerts"] },
  { ico:"⚡", sector:"Utilities", tag:"Smart India", title:"Electricity Boards & Gas Agencies", desc:"Consumers book complaint or connection tokens digitally. Staff see daily targets and analytics.", i1:["60%","Walk-ins"], i2:["Export","Reports"], i3:["Multi","Counter"] },
];

const testis = [
  { txt:"SmartQ AI transformed our OPD workflow at our district hospital. Patient complaints about long waits dropped by 68% in the first month. The AI prediction is remarkably accurate even during peak hours.", nm:"Dr. Rajeev Mishra", role:"Medical Superintendent, Lucknow", emo:"👨‍⚕️", stars:5, badge:"Verified ✓" },
  { txt:"We deployed SmartQ across 12 SBI branches in Pune district. Counter utilization went up, idle time dropped, and customers love the SMS updates. ROI was visible within 45 days of go-live.", nm:"Kavita Desai", role:"Branch Operations Head, SBI Pune", emo:"👩‍💼", stars:5, badge:"Deployed ✓" },
  { txt:"Our admission process was chaotic before SmartQ. With token-based management, we handled 4,000 students in 3 days without a single complaint. Admin team could finally breathe.", nm:"Prof. Arvind Tiwari", role:"Registrar, Nagpur University", emo:"👨‍🏫", stars:5, badge:"4K Students" },
];

const faqs = [
  { q:"Can SmartQ AI work offline in low-internet areas?", a:"Yes. SmartQ has an offline-first mode where the local Node.js server handles token generation and staff operations. Data syncs to cloud when connectivity is restored — ideal for rural hospitals and government offices in India." },
  { q:"How accurate is the AI waiting time prediction?", a:"Our ML model trained on historical token data achieves 91% accuracy for wait time prediction. It factors in counter speed, service type, time of day, and historical patterns for real-time estimates." },
  { q:"Can we integrate with existing hospital or bank systems?", a:"Yes. SmartQ provides REST APIs (Node.js + Express) for integration with HMS, CBS, and ERP systems. We also offer a Python Flask microservice for custom AI pipeline integration with existing infrastructure." },
  { q:"What is the maximum token capacity per day?", a:"A single SmartQ instance handles up to 10,000 tokens per day across unlimited counters. Enterprise plans support multi-branch, multi-city deployments with centralized admin and consolidated analytics." },
  { q:"Does it support SMS and WhatsApp notifications?", a:"Yes — SMS via fast2sms/MSG91 and WhatsApp via official WABA API. Customers receive token confirmation, position updates, and 'Your turn in 2 minutes' alerts automatically at zero extra dev effort." },
  { q:"Is the source code available for project submission?", a:"Yes. The full codebase — React frontend, Node.js backend, MongoDB schema, and Python AI microservice — is available with documentation, ER diagram, DFD, and IEEE-format project report for B.Tech submission." },
];

function FAQ({ q, a }) {
  const [op, setOp] = useState(false);
  return (
    <div className={`fi ${op?"op":""}`} onClick={() => setOp(o=>!o)}>
      <div className="fi-q"><div className="fi-qt">{q}</div><div className="fi-ico">+</div></div>
      <div className="fi-a">{a}</div>
    </div>
  );
}

function PBar({ label, pct, color }) {
  return (
    <div style={{ marginBottom:8 }}>
      <div style={{ display:"flex", justifyContent:"space-between", fontSize:9, color:"var(--tx3)", marginBottom:4, letterSpacing:1 }}><span>{label}</span><span>{pct}%</span></div>
      <div style={{ height:3, background:"var(--bg4)", borderRadius:2, overflow:"hidden" }}>
        <div style={{ width:pct+"%", height:"100%", background:color||"linear-gradient(90deg,var(--t),var(--t2))", borderRadius:2 }} />
      </div>
    </div>
  );
}

// ---- Token Generation Modal ----
function TokenModal({ onClose, onGenerate }) {
  const [form, setForm] = useState({ name:"", phone:"", service:"" });
  const [step, setStep] = useState("form"); // "form" | "success"
  const [generated, setGenerated] = useState(null);

  const handleSubmit = () => {
    if (!form.name.trim() || !form.phone.trim() || !form.service) return;
    const tok = onGenerate(form);
    setGenerated(tok);
    setStep("success");
  };

  return (
    <div className="tgen-modal" onClick={onClose}>
      <div className="tgen-box" onClick={e => e.stopPropagation()}>
        <div className="tgen-head">
          <div className="tgen-title">🎫 Book Your Token</div>
          <button className="tgen-close" onClick={onClose}>✕</button>
        </div>

        {step === "form" ? (
          <div className="tgen-body">
            <div className="tgen-fg">
              <label>Full Name *</label>
              <input placeholder="Anurag Sharma" value={form.name} onChange={e=>setForm(p=>({...p,name:e.target.value}))} style={{cursor:"text"}}/>
            </div>
            <div className="tgen-fg">
              <label>Mobile Number *</label>
              <input placeholder="+91 98765 43210" value={form.phone} onChange={e=>setForm(p=>({...p,phone:e.target.value}))} style={{cursor:"text"}}/>
            </div>
            <div className="tgen-fg">
              <label>Select Service *</label>
              <select value={form.service} onChange={e=>setForm(p=>({...p,service:e.target.value}))}>
                <option value="">-- Choose Service --</option>
                {SERVICES.map(s=><option key={s}>{s}</option>)}
              </select>
            </div>
            <button
              className="tgen-submit"
              onClick={handleSubmit}
              disabled={!form.name.trim()||!form.phone.trim()||!form.service}
              style={{ opacity:(!form.name.trim()||!form.phone.trim()||!form.service)?0.5:1 }}
            >
              ✅ Generate My Token
            </button>
          </div>
        ) : (
          <div className="tgen-success">
            <div style={{fontSize:11,letterSpacing:2,color:"var(--t)",textTransform:"uppercase",marginBottom:12}}>🎉 Token Generated Successfully</div>
            <div className="tgen-ticket">
              <div style={{fontSize:9,letterSpacing:3,color:"var(--tx3)",textTransform:"uppercase",marginBottom:4}}>Apollo Hospital — OPD</div>
              <span className="tgen-tok-num">{generated?.tok}</span>
              <div className="tgen-tok-name">{generated?.nm}</div>
              <div className="tgen-tok-service">{generated?.service}</div>
              <div className="tgen-tok-meta">
                <div className="tgen-tok-m"><span>Position</span><strong>#{generated?.position}</strong></div>
                <div className="tgen-tok-m"><span>Est. Wait</span><strong>{generated?.wt}</strong></div>
                <div className="tgen-tok-m"><span>Time</span><strong>{generated?.time}</strong></div>
              </div>
            </div>
            <div style={{fontSize:11,color:"var(--tx3)",marginBottom:16,lineHeight:1.6}}>
              📱 SMS confirmation sent to {generated?.phone} · You'll receive an alert when 3 tokens ahead of you.
            </div>
            <button className="tgen-done" onClick={onClose}>✓ Done — Track in Queue Below</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function App() {
  const [sc, setSc] = useState(false);
  const [activeUC, setActiveUC] = useState(null);
  const [toast, setToast] = useState(null);
  const [aTab, setATab] = useState("analytics");
  const [aSide, setASide] = useState("Dashboard");
  const [cfm, setCfm] = useState({ name:"", email:"", phone:"", org:"", sector:"", msg:"" });

  // Token queue state
  const [queue, setQueue] = useState(seedQueue);
  const [showTokenModal, setShowTokenModal] = useState(false);
  const [nextId, setNextId] = useState(6);
  const [newTokenId, setNewTokenId] = useState(null); // for highlight animation

  // Search state
  const [searchQ, setSearchQ] = useState("");
  const [searchActive, setSearchActive] = useState(false);
  const [searchInput, setSearchInput] = useState("");

  const curRef = useRef(null);
  const rRef = useRef(null);
  const searchRef = useRef(null);

  const mq = ["Hospital OPD","Bank Branches","Govt Services","College Admissions","RTO Offices","Exam Centres","Passport Seva","Railway Offices","EB Offices","Court Counters","Aadhaar Centres","Post Offices"];

  useEffect(() => {
    const s = () => setSc(window.scrollY > 50);
    window.addEventListener("scroll", s);
    return () => window.removeEventListener("scroll", s);
  }, []);

  useEffect(() => {
    const mv = e => {
      if (curRef.current) { curRef.current.style.left = e.clientX+"px"; curRef.current.style.top = e.clientY+"px"; }
      setTimeout(() => { if (rRef.current) { rRef.current.style.left = e.clientX+"px"; rRef.current.style.top = e.clientY+"px"; } }, 80);
    };
    const ov = e => { if (e.target.closest("button,a,.fc,.mod-card,.uc-card,.tc,.pc,.blog-c,.fi,.td-card,.aw-i,.fsc")) { curRef.current?.classList.add("h"); rRef.current?.classList.add("h"); } };
    const ou = () => { curRef.current?.classList.remove("h"); rRef.current?.classList.remove("h"); };
    window.addEventListener("mousemove", mv);
    window.addEventListener("mouseover", ov);
    window.addEventListener("mouseout", ou);
    return () => { window.removeEventListener("mousemove", mv); window.removeEventListener("mouseover", ov); window.removeEventListener("mouseout", ou); };
  }, []);

  const showToast = (msg, ico="✅") => { setToast({msg,ico}); setTimeout(()=>setToast(null),3500); };

  // ---- Token generation logic ----
  const handleGenerateToken = (form) => {
    const waitingCount = queue.filter(q => q.st === "w").length;
    const tokNum = String(nextId + 5).padStart(3, "0");
    const tokId = `A0${tokNum}`;
    const waitMins = (waitingCount + 1) * 7;
    const now = new Date();
    const timeStr = now.toLocaleTimeString("en-IN", { hour:"2-digit", minute:"2-digit", hour12:true });

    const newTok = {
      id: nextId,
      tok: tokId,
      nm: form.name,
      service: form.service,
      phone: form.phone,
      wt: `${waitMins} min`,
      st: "w",
      time: timeStr,
      isNew: true,
      position: waitingCount + 1,
    };

    setQueue(prev => [...prev, newTok]);
    setNextId(n => n + 1);
    setNewTokenId(newTok.id);
    setTimeout(() => setNewTokenId(null), 4000);

    showToast(`Token ${tokId} generated for ${form.name}!`, "🎫");
    return newTok;
  };

  // ---- Search logic ----
  const filteredQueue = searchActive && searchQ.trim()
    ? queue.filter(q =>
        q.tok.toLowerCase().includes(searchQ.toLowerCase()) ||
        q.nm.toLowerCase().includes(searchQ.toLowerCase()) ||
        (q.service && q.service.toLowerCase().includes(searchQ.toLowerCase()))
      )
    : queue;

  const handleSearch = () => {
    if (searchInput.trim()) {
      setSearchQ(searchInput.trim());
      setSearchActive(true);
    }
  };

  const handleSearchKeyDown = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  const clearSearch = () => {
    setSearchQ("");
    setSearchActive(false);
    setSearchInput("");
  };

  // Stats
  const nowServing = queue.find(q => q.st === "a");
  const waitingCount = queue.filter(q => q.st === "w").length;
  const avgWait = waitingCount > 0 ? `${Math.round(waitingCount * 6.5)} min` : "0 min";

  const bars = [40,65,48,90,72,55,88];
  const days = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
  const sideItems = ["Dashboard","Token Manager","Counter Control","Staff Panel","Analytics","Reports","Alerts","Settings"];
  const gT = { background:"linear-gradient(135deg,var(--t),var(--t2))", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" };

  return (
    <>
      <style>{S}</style>
      <div ref={curRef} className="cur" />
      <div ref={rRef} className="cur-r" />

      {toast && (
        <div className="toast" style={{ position:"fixed", bottom:32, right:32, zIndex:3000 }}>
          <span className="ti">{toast.ico}</span>
          <span className="tm">{toast.msg}</span>
          <button className="tc-btn" onClick={()=>setToast(null)}>✕</button>
          <div className="t-bar" />
        </div>
      )}

      {/* TOKEN GENERATION MODAL */}
      {showTokenModal && (
        <TokenModal
          onClose={() => setShowTokenModal(false)}
          onGenerate={handleGenerateToken}
        />
      )}

      {/* USE CASE MODAL */}
      {activeUC && (
        <div className="mo" onClick={()=>setActiveUC(null)}>
          <div className="mc" onClick={e=>e.stopPropagation()}>
            <div className="mh">
              <div>
                <div style={{fontSize:9,letterSpacing:2,color:"var(--t)",textTransform:"uppercase",marginBottom:6}}>{activeUC.sector}</div>
                <div className="mt2">{activeUC.title}</div>
              </div>
              <button className="mx" onClick={()=>setActiveUC(null)}>✕</button>
            </div>
            <div className="mb">
              <div className="m-ico">{activeUC.ico}</div>
              <div className="m-dg">
                <div className="md2"><label>Sector</label><div>{activeUC.sector}</div></div>
                <div className="md2"><label>Status</label><div style={{color:"var(--t)"}}>{activeUC.tag}</div></div>
                <div className="md2"><label>Impact 1</label><div style={{color:"var(--t)"}}>{activeUC.i1[0]}<br/><span style={{fontSize:11,color:"var(--tx3)"}}>{activeUC.i1[1]}</span></div></div>
                <div className="md2"><label>Impact 2</label><div style={{color:"var(--t2)"}}>{activeUC.i2[0]}<br/><span style={{fontSize:11,color:"var(--tx3)"}}>{activeUC.i2[1]}</span></div></div>
              </div>
              <div style={{fontSize:14,color:"var(--tx2)",lineHeight:1.8,marginBottom:20}}>{activeUC.desc}</div>
              <div style={{fontSize:10,letterSpacing:2,color:"var(--t)",textTransform:"uppercase",marginBottom:12}}>Deployment Checklist</div>
              {["React-based token booking portal setup","Node.js backend + MongoDB deployment","Python AI microservice configuration","SMS/WhatsApp alert integration","Staff training and counter mapping","Admin dashboard and daily reporting"].map((item,i)=>(
                <div key={i} style={{display:"flex",gap:10,padding:"9px 0",borderBottom:"1px solid var(--bdr2)",fontSize:13,color:"var(--tx2)",alignItems:"center"}}>
                  <div style={{width:22,height:22,border:"1px solid var(--t)",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,color:"var(--t)",flexShrink:0}}>✓</div>
                  {item}
                </div>
              ))}
            </div>
            <div className="mf">
              <button className="btn-t" style={{flex:1}} onClick={()=>{setActiveUC(null);showToast("Requesting SmartQ demo for your sector!","📋");}}><span>Request Demo →</span></button>
              <button className="btn-g" style={{flex:1}} onClick={()=>showToast("Case study PDF downloading...","📄")}>Case Study PDF</button>
            </div>
          </div>
        </div>
      )}

      {/* NAV */}
      <nav className={`nav ${sc?"sc":""}`}>
        <a href="#" className="nlogo">SmartQ<span> AI</span></a>
        <ul className="nlinks">
          <li><a href="#demo">Live Demo</a></li>
          <li><a href="#modules">Modules</a></li>
          <li><a href="#ai">AI Engine</a></li>
          <li><a href="#usecases">Use Cases</a></li>
          <li><a href="#pricing">Pricing</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        <div className="nbtns">
          <button className="nb1" onClick={()=>showToast("Opening admin panel demo...","🖥️")}>Admin Login</button>
          <button className="nb2" onClick={()=>setShowTokenModal(true)}><span>Get Token →</span></button>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero" id="hero">
        <div className="hero-scan"/><div className="hero-grid"/><div className="hero-glow"/><div className="hero-glow2"/>
        <div className="hero-content">
          <div className="h-badge"><span className="h-badge-dot"/>India's Most Advanced Queue Intelligence Platform</div>
          <h1 className="h-title">Zero Wait.<br/><span>Infinite</span>Efficiency.</h1>
          <p className="h-sub">AI-powered smart token & queue management for hospitals, banks, government offices, and colleges across India. Real-time prediction. Zero physical queues.</p>
          <div className="h-btns">
            <button className="btn-t" onClick={()=>document.getElementById("demo").scrollIntoView({behavior:"smooth"})}><span>See Live Demo →</span></button>
            <button className="btn-g" onClick={()=>setShowTokenModal(true)}>Book Token Now</button>
          </div>
          <div style={{display:"flex",gap:32,marginTop:44,animation:"fu .7s .6s ease both"}}>
            {[["91%","AI Accuracy"],["₹0","License Fee*"],["5 Min","Setup Time"]].map(([n,l])=>(
              <div key={l}>
                <div style={{fontFamily:"Bebas Neue",fontSize:24,letterSpacing:2,color:"var(--t)"}}>{n}</div>
                <div style={{fontSize:10,color:"var(--tx3)",letterSpacing:2,textTransform:"uppercase",marginTop:2}}>{l}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="h-right">
          {[["50K+","Tokens Daily"],["200+","Centres Live"],["68%","Wait Reduced"]].map(([n,l])=>(
            <div key={l} className="h-kpi"><span className="h-kpi-n">{n}</span><div className="h-kpi-l">{l}</div></div>
          ))}
        </div>
      </section>

      {/* MARQUEE */}
      <div className="mq-wrap">
        <div className="mq">{[...mq,...mq].map((m,i)=><div key={i} className="mq-i"><span className="mq-d"/>{m}</div>)}</div>
      </div>

      {/* ======= LIVE DEMO ======= */}
      <section style={{background:"var(--bg2)"}} id="demo">
        <div className="sl">Live Queue Monitor</div>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end"}}>
          <h2 className="st">See SmartQ<br/><span style={gT}>In Action</span></h2>
          <p className="ss" style={{textAlign:"right"}}>Real-time token tracking, AI-predicted wait times, and staff dashboards — designed for Bharat.</p>
        </div>
        <div className="demo-wrap">
          {/* LEFT — Live Queue Screen */}
          <div className="demo-screen">
            <div className="demo-topbar">
              <div className="demo-dots">
                <div className="demo-dot" style={{background:"#EF4444"}}/>
                <div className="demo-dot" style={{background:"#F59E0B"}}/>
                <div className="demo-dot" style={{background:"#10B981"}}/>
              </div>
              <div className="demo-url">smartqai.in/queue/apollo-hn-opd</div>
              <div style={{fontSize:9,color:"var(--t)",letterSpacing:1}}>LIVE</div>
            </div>
            <div className="demo-body">
              <div className="demo-header-row">
                <div className="demo-title-t">Apollo Hospital — OPD</div>
                <div className="demo-live"><div className="demo-live-dot"/>Live · {queue.length} tokens</div>
              </div>

              {/* Real-time stats */}
              <div className="demo-stats">
                <div className="dstat">
                  <div className="dstat-n" style={{color:"var(--t)"}}>{nowServing?.tok || "—"}</div>
                  <div className="dstat-l">Now Serving</div>
                </div>
                <div className="dstat">
                  <div className="dstat-n" style={{color:"var(--amber)"}}>{waitingCount}</div>
                  <div className="dstat-l">In Queue</div>
                </div>
                <div className="dstat">
                  <div className="dstat-n" style={{color:"var(--t2)"}}>{avgWait}</div>
                  <div className="dstat-l">Avg Wait</div>
                </div>
              </div>

              {/* ---- SEARCH BAR ---- */}
              <div className="search-wrap">
                <input
                  ref={searchRef}
                  className="search-input"
                  placeholder="Search by Token No., Name or Service..."
                  value={searchInput}
                  onChange={e => {
                    setSearchInput(e.target.value);
                    if (!e.target.value.trim()) clearSearch();
                  }}
                  onKeyDown={handleSearchKeyDown}
                  style={{cursor:"text"}}
                />
                {searchActive && (
                  <button className="search-clear" onClick={clearSearch} title="Clear search">✕</button>
                )}
                <button className="search-btn" onClick={handleSearch}>🔍 Search</button>
              </div>

              {/* Search result info */}
              <div className="search-result-info">
                {searchActive
                  ? filteredQueue.length > 0
                    ? `${filteredQueue.length} result${filteredQueue.length>1?"s":""} found for "${searchQ}"`
                    : `No results for "${searchQ}"`
                  : queue.length > 0
                    ? `Showing all ${queue.length} tokens`
                    : ""
                }
              </div>

              {/* Queue list */}
              <div className="q-list">
                {filteredQueue.length === 0 ? (
                  <div className="no-result">❌ No token found — try a different search</div>
                ) : (
                  filteredQueue.map(q => (
                    <div
                      key={q.id}
                      className={`q-row ${q.id === newTokenId ? "new-token" : ""} ${searchActive && (q.tok.toLowerCase().includes(searchQ.toLowerCase())||q.nm.toLowerCase().includes(searchQ.toLowerCase())) ? "highlight" : ""}`}
                    >
                      <div className="q-tok">{q.tok}</div>
                      <div className="q-nm">
                        {q.nm}
                        {q.service && <div style={{fontSize:9,color:"var(--tx3)",letterSpacing:1,marginTop:1}}>{q.service}</div>}
                      </div>
                      <div className="q-wt">{q.wt}</div>
                      <div className={`q-st ${q.st==="a"?"qs-a":q.st==="w"?"qs-w":"qs-d"}`}>
                        {q.st==="a"?"Serving":q.st==="w"?"Waiting":"Done"}
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="ai-pred">
                <div className="ai-pred-icon">🤖</div>
                <div className="ai-pred-text">
                  <strong>AI Prediction — Updated 30s ago</strong>
                  Current queue of {waitingCount} patients clears in ~{Math.round(waitingCount*6.5)} min. Counter 2 is 40% faster — smart routing active.
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT — Features + Generate Button */}
          <div>
            {[
              {ico:"📱",t:"Scan & Get Token",d:"Users scan QR code at entrance or visit website. OTP-verified token generated instantly with estimated wait time."},
              {ico:"🔔",t:"Smart SMS Alerts",d:"Automatic SMS + WhatsApp when your token is 3 positions away. No need to wait physically at the venue."},
              {ico:"🖥️",t:"Display Board Integration",d:"SmartQ drives LED display boards at counters. Token numbers announced via audio system integration."},
              {ico:"📊",t:"Staff Mobile App",d:"Staff call next token, mark skipped, add counters — all from a lightweight Android/PWA app."},
              {ico:"⚡",t:"Instant Counter Scaling",d:"Admin opens new counters live during peak hours. AI auto-redistributes queue. Zero disruption."},
            ].map(f=>(
              <div key={f.t} style={{display:"flex",gap:14,alignItems:"flex-start",marginBottom:18}}>
                <div style={{width:40,height:40,background:"var(--t3)",border:"1px solid var(--bdr)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,flexShrink:0}}>{f.ico}</div>
                <div><div style={{fontSize:14,fontWeight:600,marginBottom:4}}>{f.t}</div><div style={{fontSize:13,color:"var(--tx2)",lineHeight:1.6}}>{f.d}</div></div>
              </div>
            ))}

            {/* CTA buttons */}
            <div style={{display:"flex",gap:12,marginTop:24}}>
              <button
                className="btn-t"
                onClick={() => {
                  setShowTokenModal(true);
                  document.getElementById("demo").scrollIntoView({behavior:"smooth"});
                }}
              >
                <span>🎫 Generate Token</span>
              </button>
              <button className="btn-g" onClick={()=>showToast("Staff APK downloading...","📱")}>Staff App APK</button>
            </div>

            {/* Token count badge */}
            <div style={{marginTop:20,padding:"12px 16px",background:"var(--t3)",border:"1px solid var(--bdr)",fontSize:11,color:"var(--t)",letterSpacing:1}}>
              🟢 {queue.length} total tokens today · {waitingCount} waiting · {queue.filter(q=>q.st==="d").length} served
            </div>
          </div>
        </div>
      </section>

      {/* TOKEN COUNTERS */}
      <div className="td-row">
        {[
          {n:nowServing?.tok||"A001",label:"General OPD",pct:73,meta:"Counter 1 · Dr. Mehta · 6 min avg"},
          {n:"B012",label:"Blood Tests",pct:45,meta:"Counter 2 · Lab Tech A · 4 min avg"},
          {n:"C023",label:"Pharmacy",pct:88,meta:"Counter 3 · Staff Ravi · 3 min avg"},
        ].map(td=>(
          <div key={td.n} className="td-card">
            <div className="td-label">{td.label}</div>
            <span className="td-num" style={{color:"var(--t)"}}>{td.n}</span>
            <div style={{fontSize:10,color:"var(--tx3)",letterSpacing:1,marginBottom:12}}>NOW SERVING</div>
            <div className="td-bar"><div className="td-fill" style={{width:td.pct+"%"}}/></div>
            <div className="td-meta">{td.meta}</div>
          </div>
        ))}
      </div>

      {/* FEATURES */}
      <section id="features" style={{background:"var(--bg)"}}>
        <div className="sl">Platform Features</div>
        <h2 className="st" style={{textAlign:"center"}}>Built for<br/><span style={gT}>Every Indian Service</span></h2>
        <div className="feat-grid">
          {[
            {ico:"🎫",t:"Online Token Generation",d:"Web + mobile token booking with QR code. OTP verification. Multi-language: Hindi, Tamil, Telugu, Marathi.",n:"01"},
            {ico:"🤖",t:"AI Wait Time Prediction",d:"ML model trained on historical service data predicts waiting time with 91% accuracy. Updates every 30 seconds.",n:"02"},
            {ico:"📡",t:"Real-Time Queue Status",d:"Live dashboard for users, staff, and admin. WebSocket-powered instant updates. No manual refresh needed.",n:"03"},
            {ico:"🔔",t:"Multi-Channel Alerts",d:"SMS via MSG91, WhatsApp via WABA API, and in-app push notifications. Customizable alert triggers per org.",n:"04"},
            {ico:"📊",t:"Analytics & Reports",d:"Daily, weekly, monthly token analytics. Peak hour patterns, counter performance. Export to PDF and Excel.",n:"05"},
            {ico:"🖥️",t:"Admin Control Panel",d:"Counter management, staff assignment, token override, queue reset, live monitoring — single React dashboard.",n:"06"},
            {ico:"🔐",t:"JWT Secure Auth",d:"Role-based access for User, Staff, Admin. JWT tokens, bcrypt hashing, rate limiting on all Express APIs.",n:"07"},
            {ico:"🌐",t:"Multi-Branch Support",d:"One SmartQ instance for all your branches. Central admin, branch-wise analytics, independent counter management.",n:"08"},
          ].map(f=>(
            <div key={f.t} className="fc">
              <div className="fc-n">{f.n}</div>
              <span className="fc-ico">{f.ico}</span>
              <div className="fc-title">{f.t}</div>
              <div className="fc-desc">{f.d}</div>
            </div>
          ))}
        </div>
      </section>

      {/* MODULES */}
      <section id="modules" style={{background:"var(--bg2)"}}>
        <div className="sl">System Modules</div>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end"}}>
          <h2 className="st">Four Modules.<br/><span style={gT}>One Smart System.</span></h2>
          <p className="ss" style={{textAlign:"right"}}>Role-based architecture. Each stakeholder gets a purpose-built interface — users, staff, admin, and the AI engine.</p>
        </div>
        <div className="modules-grid">
          {[
            {ico:"👤",tag:"User Module",title:"Customer Portal",desc:"Clean, mobile-first interface for end users to book tokens and track queue from anywhere in India.",items:["OTP-based Registration & Login","Online Token Generation with QR Code","Live Queue Position Tracking","AI Estimated Waiting Time Display","SMS + WhatsApp Notification Settings","Service History & Token Download"]},
            {ico:"👷",tag:"Staff Module",title:"Counter Dashboard",desc:"Lightweight Android PWA for frontline staff to manage counters efficiently without technical training.",items:["Call Next Token (one tap)","Mark Token as Completed or Skipped","No-show Management & Re-queue","Counter Status Toggle (Active/Idle)","View Today's Service Summary","Quick Escalation to Admin"]},
            {ico:"⚙️",tag:"Admin Module",title:"Control Centre",desc:"Full-featured admin panel built in React with real-time graphs, counter control, and exportable analytics.",items:["Counter and Staff Management","Live Queue Overview (All Counters)","Daily, Weekly & Monthly Analytics","Token Override and Manual Queue Edit","Multi-Branch Configuration","PDF / Excel Report Export"]},
            {ico:"🧠",tag:"AI Module",title:"Intelligence Engine",desc:"Python Flask microservice running an ML pipeline for intelligent queue management and predictive analytics.",items:["Historical Token Data Analysis","Wait Time Prediction (91% Accuracy)","Peak Hour Detection & Alert","Counter Load Balancing Suggestions","Service Time Anomaly Detection","Smart Re-routing of Overflow Queue"]},
          ].map(m=>(
            <div key={m.title} className="mod-card">
              <span className="mod-ico">{m.ico}</span>
              <div className="mod-tag">{m.tag}</div>
              <div className="mod-title">{m.title}</div>
              <div className="mod-desc">{m.desc}</div>
              {m.items.map((item,i)=><div key={i} className="mod-item">{item}</div>)}
            </div>
          ))}
        </div>
      </section>

      {/* AI ENGINE */}
      <section id="ai" style={{background:"var(--bg)"}}>
        <div className="ai-wrap">
          <div>
            <div className="sl">Intelligence Layer</div>
            <h2 className="st">Python AI<br/><span style={gT}>Microservice</span></h2>
            <p style={{color:"var(--tx2)",fontSize:15,lineHeight:1.8,marginBottom:40,maxWidth:440}}>A standalone Flask microservice processes historical queue data through an ML pipeline and exposes a prediction API consumed by the Node.js backend in real time.</p>
            {[
              {ico:"📈",t:"Time Series Forecasting",d:"LSTM and ARIMA models trained on token velocity patterns. Predicts service time for next 30 tokens."},
              {ico:"⚖️",t:"Dynamic Load Balancing",d:"AI recommends opening or closing counters based on real-time queue depth and average service time."},
              {ico:"🔍",t:"Anomaly Detection",d:"Flags unusual slowdowns — one counter with 3x service time triggers admin alert. Prevents queue collapse."},
              {ico:"📋",t:"Continuous Learning",d:"Model retrains on new data weekly. Monday OPD patterns differ from Friday — SmartQ learns and adapts."},
            ].map(f=>(
              <div key={f.t} className="ai-feat">
                <div className="ai-feat-ico">{f.ico}</div>
                <div><div className="ai-feat-title">{f.t}</div><div className="ai-feat-desc">{f.d}</div></div>
              </div>
            ))}
          </div>
          <div style={{padding:30}}>
            <div className="ai-circle">
              <div className="ai-dot ai-dot1"/><div className="ai-dot ai-dot2"/><div className="ai-dot ai-dot3"/>
              <div className="ai-inner">🧠</div>
            </div>
            <div style={{marginTop:32,background:"var(--bg2)",border:"1px solid var(--bdr)",padding:24}}>
              <div style={{fontSize:9,letterSpacing:2,color:"var(--t)",textTransform:"uppercase",marginBottom:16}}>Model Performance</div>
              <PBar label="Wait Time Accuracy" pct={91}/>
              <PBar label="Counter Load Prediction" pct={87} color="linear-gradient(90deg,var(--t2),var(--purple))"/>
              <PBar label="Peak Hour Detection" pct={94} color="linear-gradient(90deg,var(--amber),var(--t))"/>
              <PBar label="Anomaly Detection F1" pct={83} color="linear-gradient(90deg,var(--blue),var(--t2))"/>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <div className="sband">
        <div className="sb-i"><span className="sb-n">50K+</span><div className="sb-l">Daily Tokens</div></div>
        <div className="sb-i"><span className="sb-n">200+</span><div className="sb-l">Centres Live</div></div>
        <div className="sb-i"><span className="sb-n">91%</span><div className="sb-l">AI Accuracy</div></div>
        <div className="sb-i"><span className="sb-n">68%</span><div className="sb-l">Wait Reduced</div></div>
      </div>

      {/* USE CASES */}
      <section id="usecases" style={{background:"var(--bg2)"}}>
        <div className="sl">Deployment Sectors</div>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end"}}>
          <h2 className="st">SmartQ Across<br/><span style={gT}>All of India</span></h2>
          <p className="ss" style={{textAlign:"right"}}>From AIIMS OPDs to village Aadhaar centres — SmartQ scales from 10 tokens to 10,000 per day. Click any card.</p>
        </div>
        <div className="uc-grid">
          {ucs.map(uc=>(
            <div key={uc.title} className="uc-card" onClick={()=>setActiveUC(uc)}>
              <div className="uc-img"><div className="uc-img-inner">{uc.ico}</div><div className="uc-overlay"/><div className="uc-tag">{uc.tag}</div></div>
              <div className="uc-body">
                <div className="uc-sector">{uc.sector}</div>
                <div className="uc-title">{uc.title}</div>
                <div className="uc-desc">{uc.desc.slice(0,80)}...</div>
                <div className="uc-impact">
                  {[uc.i1,uc.i2,uc.i3].map((imp,i)=><div key={i} className="uc-imp">{imp[0]}<span>{imp[1]}</span></div>)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section style={{background:"var(--bg)"}}>
        <div className="sl">How It Works</div>
        <h2 className="st" style={{textAlign:"center"}}>Token to Service<br/><span style={gT}>In 5 Steps</span></h2>
        <div className="proc-steps">
          {[
            {n:"1",t:"Scan QR / Open App",d:"User scans QR at entrance or visits SmartQ web portal. Select service type."},
            {n:"2",t:"Token Generated",d:"OTP-verified token issued instantly with position and AI-predicted wait time."},
            {n:"3",t:"Get Alert When Close",d:"SMS + WhatsApp alert when 3 tokens away. User returns on time — no waiting."},
            {n:"4",t:"Serve at Counter",d:"Staff calls token via dashboard. Display board shows number + audio announcement."},
            {n:"5",t:"Analytics Captured",d:"Service time logged. AI model retrains. Admin gets daily performance report."},
          ].map(s=>(
            <div key={s.n} className="ps">
              <div className="ps-num">{s.n}</div>
              <div className="ps-title">{s.t}</div>
              <div className="ps-desc">{s.d}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ADMIN DASHBOARD */}
      <section style={{background:"var(--bg2)"}} id="dashboard">
        <div className="sl">Admin Control Centre</div>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end"}}>
          <h2 className="st">Full Visibility.<br/><span style={gT}>Total Control.</span></h2>
          <p className="ss" style={{textAlign:"right"}}>One dashboard for multi-counter management, live analytics, staff control, and report generation — built in React.</p>
        </div>
        <div className="admin-screen">
          <div className="admin-topbar">
            <div className="admin-logo">SMARTQ AI</div>
            <div style={{display:"flex",gap:2,marginLeft:16}}>
              {["analytics","counters","reports"].map(t=>(
                <button key={t} className={`admin-pill ${aTab===t?"act":""}`} onClick={()=>setATab(t)}>{t.charAt(0).toUpperCase()+t.slice(1)}</button>
              ))}
            </div>
            <div style={{marginLeft:"auto",display:"flex",alignItems:"center",gap:12}}>
              <div style={{fontSize:9,color:"var(--t)",letterSpacing:2,textTransform:"uppercase"}}>Apollo Hospital — Mumbai</div>
              <div style={{width:28,height:28,borderRadius:"50%",background:"var(--t3)",border:"1px solid var(--bdr)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:14}}>👤</div>
            </div>
          </div>
          <div className="admin-body">
            <div className="admin-sidebar">
              {sideItems.map(item=>(
                <div key={item} className={`asb-item ${aSide===item?"act":""}`} onClick={()=>setASide(item)}><div className="asb-dot"/>{item}</div>
              ))}
            </div>
            <div className="admin-main">
              <div className="akpi-row">
                {[
                  {n:queue.length,l:"Tokens Today",d:`+${queue.length - 5} new today`,c:"var(--t)"},
                  {n:"6.2 min",l:"Avg Service Time",d:"↓0.8 min from last week",c:"var(--t2)"},
                  {n:"4",l:"Active Counters",d:"2 idle · 1 on break",c:"var(--amber)"},
                  {n:nowServing?.tok||"A001",l:"Current Token",d:"Counter 1 · Dr. Sharma",c:"var(--t)"},
                ].map(k=>(
                  <div key={k.l} className="akpi">
                    <div className="akpi-n" style={{color:k.c}}>{k.n}</div>
                    <div className="akpi-l">{k.l}</div>
                    <div className="akpi-d">{k.d}</div>
                  </div>
                ))}
              </div>
              <div className="arow2">
                <div className="a-panel">
                  <div className="a-panel-title">Counter Status — Live</div>
                  {[
                    {id:"C1",nm:"Dr. Mehta (Cardiology)",st:"a",srv:"A048"},
                    {id:"C2",nm:"Lab Technician A",st:"a",srv:"B012"},
                    {id:"C3",nm:"Pharmacy Counter",st:"a",srv:"C023"},
                    {id:"C4",nm:"Dr. Sharma (Ortho)",st:"i",srv:"—"},
                  ].map(c=>(
                    <div key={c.id} className="ctr-row">
                      <div className="ctr-id">{c.id}</div>
                      <div className="ctr-name">{c.nm}</div>
                      <div className={`ctr-st ${c.st==="a"?"cs-a":"cs-i"}`}>{c.st==="a"?"Active":"Idle"}</div>
                      <div className="ctr-srv">{c.srv}</div>
                    </div>
                  ))}
                </div>
                <div className="a-panel">
                  <div className="a-panel-title">Token Volume — This Week</div>
                  <div className="bar-chart">
                    {bars.map((h,i)=>(
                      <div key={i} className="bar" style={{height:h+"%"}}>
                        <div className="bar-lbl">{days[i]}</div>
                      </div>
                    ))}
                  </div>
                  <div style={{marginTop:26}}>
                    <PBar label="OPD Capacity Utilization" pct={78}/>
                    <PBar label="Peak Hour (10AM–12PM)" pct={92} color="linear-gradient(90deg,var(--red),var(--amber))"/>
                    <PBar label="AI Model Confidence" pct={91}/>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={{background:"var(--bg)"}}>
        <div className="sl">Client Stories</div>
        <h2 className="st">Trusted by<br/><span style={gT}>Real Institutions</span></h2>
        <div className="testi-grid">
          {testis.map(t=>(
            <div key={t.nm} className="tc">
              <div className="tc-mark">"</div>
              <div className="tc-stars">{"★".repeat(t.stars)}</div>
              <p className="tc-txt">{t.txt}</p>
              <div className="tc-auth">
                <div className="tc-av">{t.emo}</div>
                <div><div className="tc-name">{t.nm}</div><div className="tc-role">{t.role}</div></div>
                <div className="tc-badge">{t.badge}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TECH STACK */}
      <section style={{background:"var(--bg2)"}}>
        <div className="sl">Technology Stack</div>
        <h2 className="st" style={{textAlign:"center"}}>Industry-Grade<br/><span style={gT}>Full Stack Architecture</span></h2>
        <div style={{display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:2,marginTop:56}}>
          {[
            {ico:"⚛️",nm:"React.js",role:"Frontend",desc:"Component-based UI with React Router, Context API, and Tailwind CSS for responsive token booking portal."},
            {ico:"🟢",nm:"Node.js",role:"Backend",desc:"Express.js RESTful APIs with JWT authentication, role-based access, rate limiting, and CORS protection."},
            {ico:"🍃",nm:"MongoDB",role:"Database",desc:"NoSQL document store with Mongoose ODM, schema validation, indexing, and aggregation pipelines."},
            {ico:"🐍",nm:"Python Flask",role:"AI Microservice",desc:"Scikit-learn + Pandas ML pipeline. REST API exposing wait time prediction and anomaly detection endpoints."},
            {ico:"🔐",nm:"JWT + bcrypt",role:"Security",desc:"Role-based access for User, Staff, Admin. Token refresh, hashed passwords, API key protection."},
          ].map(ts=>(
            <div key={ts.nm} style={{background:"var(--bg3)",border:"1px solid var(--bdr2)",padding:"28px 22px",textAlign:"center",cursor:"none",transition:"all .4s"}}
              onMouseEnter={e=>{e.currentTarget.style.borderColor="var(--bdr)";e.currentTarget.style.background="var(--bg4)";}}
              onMouseLeave={e=>{e.currentTarget.style.borderColor="var(--bdr2)";e.currentTarget.style.background="var(--bg3)";}}>
              <div style={{fontSize:36,marginBottom:12}}>{ts.ico}</div>
              <div style={{fontFamily:"Bebas Neue",fontSize:20,letterSpacing:1,marginBottom:4}}>{ts.nm}</div>
              <div style={{fontSize:9,letterSpacing:2,color:"var(--t)",textTransform:"uppercase",marginBottom:10}}>{ts.role}</div>
              <div style={{fontSize:11,color:"var(--tx3)",lineHeight:1.6}}>{ts.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" style={{background:"var(--bg)"}}>
        <div className="sl">Pricing</div>
        <h2 className="st" style={{textAlign:"center"}}>Transparent Pricing.<br/><span style={gT}>No Hidden Costs.</span></h2>
        <p style={{textAlign:"center",color:"var(--tx2)",marginTop:12,fontSize:14}}>*Open-source core. Enterprise SLA and cloud hosting are paid.</p>
        <div className="price-grid">
          {[
            {plan:"Open Source",price:"Free",period:"MIT License — forever",pop:false,features:[[true,"Core Queue Management"],[true,"Token Generation"],[true,"Staff & Admin Panel"],[true,"Basic Analytics"],[true,"Self-hosted Deployment"],[false,"AI Prediction Module"],[false,"SMS/WhatsApp Alerts"],[false,"Multi-Branch Support"],[false,"Priority Support"]],btn:"Download Free",bs:"pc-btn-o"},
            {plan:"Professional",price:"₹4,999",period:"/month per branch",pop:true,features:[[true,"All Open Source Features"],[true,"AI Waiting Time Prediction"],[true,"SMS + WhatsApp Alerts"],[true,"Advanced Analytics + Export"],[true,"LED Board Integration"],[true,"Multi-Counter Management"],[true,"Mobile PWA for Staff"],[false,"Multi-Branch Central Admin"],[false,"Dedicated Account Manager"]],btn:"Start 14-Day Trial",bs:"pc-btn-f"},
            {plan:"Enterprise",price:"Custom",period:"Multi-branch · SLA included",pop:false,features:[[true,"All Professional Features"],[true,"Multi-Branch Central Admin"],[true,"Custom AI Model Training"],[true,"Face Recognition Token (Beta)"],[true,"ERP / HIS / CBS Integration"],[true,"99.9% Uptime SLA"],[true,"Dedicated Account Manager"],[true,"On-site Staff Training"],[true,"White-label Deployment"]],btn:"Request Enterprise Quote",bs:"pc-btn-o"},
          ].map(p=>(
            <div key={p.plan} className={`pc ${p.pop?"pop":""}`}>
              {p.pop&&<div className="pc-pop">Most Popular</div>}
              <div className="pc-plan">{p.plan}</div>
              <div className="pc-price">{p.price}</div>
              <div className="pc-period">{p.period}</div>
              <div className="pc-feats">
                {p.features.map(([ok,label],i)=>(
                  <div key={i} className={`pf ${!ok?"dis":""}`}>
                    <div className={ok?"pf-ok":"pf-no"}>{ok?"✓":"✕"}</div>{label}
                  </div>
                ))}
              </div>
              <button className={`pc-btn ${p.bs}`} onClick={()=>showToast(`Starting ${p.plan} plan!`,p.pop?"🚀":"✅")}>{p.btn}</button>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section style={{background:"var(--bg2)"}}>
        <div className="sl">FAQ</div>
        <div className="faq-wrap">
          <div>
            <h2 className="st">Have<br/><span style={gT}>Questions?</span></h2>
            <p style={{color:"var(--tx2)",fontSize:15,lineHeight:1.8,marginTop:14,marginBottom:32}}>Technical queries about the architecture? Integration doubts? Project submission questions? Answered here.</p>
            <button className="btn-t" onClick={()=>showToast("Opening live support chat...","💬")}><span>Chat with Team</span></button>
          </div>
          <div className="faq-list">
            {faqs.map((f,i)=><FAQ key={i} q={f.q} a={f.a}/>)}
          </div>
        </div>
      </section>

      {/* AWARDS */}
      <section style={{background:"var(--bg)"}}>
        <div className="sl">Recognition</div>
        <h2 className="st" style={{textAlign:"center"}}>Recognised &amp; <span style={gT}>Award-Winning</span></h2>
        <div className="aw-row">
          {[
            {ico:"🏆",yr:"2025",nm:"Best Smart India Hackathon Project",by:"AICTE Smart India Hackathon"},
            {ico:"🥇",yr:"2025",nm:"Best Final Year CS Project",by:"NASSCOM Student Awards"},
            {ico:"⭐",yr:"2024",nm:"Top Healthcare Tech Innovation",by:"IIT Bombay Techfest"},
            {ico:"💎",yr:"2024",nm:"Digital India Champion",by:"MeitY Student Initiative"},
            {ico:"🌟",yr:"2024",nm:"Best Socially Relevant Project",by:"CSI National Student Convention"},
          ].map(a=>(
            <div key={a.nm} className="aw-i">
              <span className="aw-ico">{a.ico}</span>
              <div className="aw-yr">{a.yr}</div>
              <div className="aw-name">{a.nm}</div>
              <div className="aw-by">{a.by}</div>
            </div>
          ))}
        </div>
      </section>

      {/* BLOG */}
      <section style={{background:"var(--bg2)"}}>
        <div className="sl">Knowledge Base</div>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end"}}>
          <h2 className="st">Technical<br/><span style={gT}>Deep Dives</span></h2>
          <button className="btn-g" style={{padding:"11px 32px"}} onClick={()=>showToast("Opening blog...","📰")}>All Articles</button>
        </div>
        <div className="blog-grid">
          {[
            {ico:"🤖",cat:"AI / ML",date:"Apr 12, 2026",title:"LSTM vs ARIMA for Queue Wait Time Prediction",exc:"Benchmarking two approaches on 6-month OPD data from a district hospital. Why LSTM won and by how much."},
            {ico:"⚛️",cat:"React",date:"Apr 8, 2026",title:"Building a Real-Time Token Dashboard with WebSockets in React",exc:"How we built the live counter display with Socket.io, Context API, and optimistic UI for zero-lag updates."},
            {ico:"🔧",cat:"Architecture",date:"Apr 4, 2026",title:"Microservice Design: Node.js + Python Flask in One System",exc:"Practical guide to making Node.js call a Python Flask AI service — async, fault-tolerant, production-ready."},
          ].map(b=>(
            <div key={b.title} className="blog-c">
              <div className="blog-thumb">{b.ico}<div className="blog-cat">{b.cat}</div></div>
              <div className="blog-body">
                <div className="blog-date">{b.date}</div>
                <div className="blog-title">{b.title}</div>
                <div className="blog-exc">{b.exc}</div>
                <div className="blog-read" onClick={()=>showToast("Opening article...","📖")}>Read Article →</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{background:"var(--bg)"}}>
        <div className="sl">Get In Touch</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:70,alignItems:"start"}}>
          <div>
            <h2 className="st">Deploy SmartQ<br/><span style={gT}>At Your Centre</span></h2>
            <p style={{color:"var(--tx2)",fontSize:15,lineHeight:1.8,marginBottom:8}}>Whether you're a final year student presenting this project or a hospital ready to go live — we guide you through the entire process.</p>
            <div style={{marginTop:36}}>
              {[
                {ico:"📞",label:"Call Us",val:"+91 98765 43210 | Toll Free: 1800-SMARTQ"},
                {ico:"✉️",label:"Email",val:"deploy@smartqai.in"},
                {ico:"💬",label:"WhatsApp",val:"+91 98765 43210 (9AM – 9PM, Mon–Sat)"},
                {ico:"📍",label:"Office",val:"STPI Tech Park, Sector 62, Noida, UP 201301"},
              ].map(c=>(
                <div key={c.label} className="ci">
                  <div className="ci-ico">{c.ico}</div>
                  <div><div className="ci-l">{c.label}</div><div className="ci-v">{c.val}</div></div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <form className="cform" onSubmit={e=>{e.preventDefault();showToast("Our team will reach you within 4 hours!","🚀");setCfm({name:"",email:"",phone:"",org:"",sector:"",msg:""});}}>
              <div className="fr">
                <div className="fg"><label>Full Name</label><input placeholder="Anurag Mishra" value={cfm.name} onChange={e=>setCfm(p=>({...p,name:e.target.value}))} required/></div>
                <div className="fg"><label>Mobile</label><input placeholder="+91 98765 43210" value={cfm.phone} onChange={e=>setCfm(p=>({...p,phone:e.target.value}))} required/></div>
              </div>
              <div className="fg"><label>Email</label><input type="email" placeholder="anurag@hospital.in" value={cfm.email} onChange={e=>setCfm(p=>({...p,email:e.target.value}))} required/></div>
              <div className="fg"><label>Organisation</label><input placeholder="Apollo Hospital / SBI Branch / GGSIPU" value={cfm.org} onChange={e=>setCfm(p=>({...p,org:e.target.value}))}/></div>
              <div className="fg"><label>Sector</label>
                <select value={cfm.sector} onChange={e=>setCfm(p=>({...p,sector:e.target.value}))}>
                  <option value="">Select Sector</option>
                  <option>Hospital / Healthcare</option><option>Bank / Finance</option><option>Government Office</option><option>University / College</option><option>Retail / Commerce</option><option>Final Year Project Demo</option>
                </select>
              </div>
              <div className="fg"><label>Message</label><textarea placeholder="Describe your queue management challenge..." value={cfm.msg} onChange={e=>setCfm(p=>({...p,msg:e.target.value}))}/></div>
              <button type="submit" className="btn-t" style={{width:"100%",padding:15}}><span>Request Free Deployment Consultation →</span></button>
            </form>
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <div className="nl">
        <h2 className="nl-title">STAY AHEAD IN<br/><span style={gT}>SMART INFRASTRUCTURE</span></h2>
        <p className="nl-sub">Product updates, case studies, and Bharat tech insights — every two weeks.</p>
        <div className="nl-form">
          <input placeholder="your@institution.in" type="email"/>
          <button onClick={()=>showToast("Subscribed to SmartQ Digest!","📨")}>Subscribe →</button>
        </div>
        <p className="nl-note">Join 12,000+ administrators, developers, and healthcare IT leads. No spam. Unsubscribe anytime.</p>
      </div>

      {/* PARTNER BAND */}
      <div style={{background:"var(--sur)",borderTop:"1px solid var(--bdr2)",padding:"32px 60px",display:"flex",alignItems:"center",justifyContent:"space-between",gap:24,flexWrap:"wrap"}}>
        <div style={{fontSize:9,letterSpacing:3,color:"var(--tx3)",textTransform:"uppercase",whiteSpace:"nowrap"}}>Deployed At</div>
        <div style={{display:"flex",gap:28,flex:1,justifyContent:"center",flexWrap:"wrap"}}>
          {["🏥 AIIMS Rishikesh","🏦 SBI Pune Circle","🎓 Nagpur University","🏛️ RTO Noida","🏥 Apollo Hospitals","🏦 HDFC Branches","🎓 VTU Karnataka"].map(p=>(
            <div key={p} style={{fontSize:11,color:"var(--tx3)",whiteSpace:"nowrap"}}>{p}</div>
          ))}
        </div>
      </div>

      {/* FOOTER */}
      <footer>
        <div className="fg-grid">
          <div>
            <span className="fl">SMARTQ AI</span>
            <p className="fd">India's most advanced AI-powered queue and token management platform. Trusted by hospitals, banks, government offices, and universities across Bharat.</p>
            <div className="fsoc">
              {["📘","📸","🐦","▶️","💼"].map((s,i)=>(
                <div key={i} className="fsc" onClick={()=>showToast("Opening social...",s)}>{s}</div>
              ))}
            </div>
          </div>
          <div className="fcol">
            <h4>Product</h4>
            <ul className="flinks">{["User Portal","Staff Dashboard","Admin Panel","AI Engine","Analytics","Mobile App","LED Board API","API Docs"].map(l=><li key={l}><a href="#">{l}</a></li>)}</ul>
          </div>
          <div className="fcol">
            <h4>Sectors</h4>
            <ul className="flinks">{["Hospitals & OPD","Banks & NBFCs","Govt Offices","Universities","RTO & Passport","Retail Chains","Electricity Boards","Exam Centres"].map(l=><li key={l}><a href="#">{l}</a></li>)}</ul>
          </div>
          <div className="fcol">
            <h4>Company</h4>
            <ul className="flinks">{["About SmartQ AI","Our Team","Careers","Press & Media","Case Studies","Open Source","Privacy Policy","Terms of Service"].map(l=><li key={l}><a href="#">{l}</a></li>)}</ul>
          </div>
        </div>
        <div className="fbot">
          <div className="fcp">© 2026 SmartQ AI Technologies Pvt. Ltd. · Noida, India · All Rights Reserved</div>
          <div className="fbdg">
            <div className="fbg">ISO 27001</div>
            <div className="fbg">STQC Certified</div>
            <div className="fbg">MeitY Empanelled</div>
            <div className="fbg">Digital India</div>
          </div>
        </div>
      </footer>
    </>
  );
}