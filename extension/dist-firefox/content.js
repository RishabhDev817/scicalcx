"use strict";(()=>{function w(n){let l="scicalcx-quick-calc-bubble-host",p=document.getElementById(l);p&&p.remove();let a=window.getSelection(),m=24,u=24;if(a&&a.rangeCount>0){let e=a.getRangeAt(0).getBoundingClientRect();(e.width>0||e.height>0)&&(m=Math.min(window.innerHeight-160,Math.max(12,e.bottom+8)),u=Math.min(window.innerWidth-296,Math.max(12,e.left)))}let t=document.createElement("div");t.id=l,t.style.position="fixed",t.style.top=`${m}px`,t.style.left=`${u}px`,t.style.zIndex="2147483647";let b=t.attachShadow({mode:"open"}),x=document.createElement("style");x.textContent=`
    .card {
      max-width: 280px;
      width: max-content;
      min-width: 200px;
      background: #0f1319;
      color: #e6eaf0;
      border: 1px solid #2a3140;
      border-radius: 12px;
      padding: 12px;
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.45);
      font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
      font-size: 14px;
      line-height: 1.4;
    }
    @media (prefers-color-scheme: light) {
      .card {
        background: #faf8f5;
        color: #1f2430;
        border-color: #d9d3c7;
      }
      .expr { color: #4a5160; }
      .btn { background: #ece8e0; color: #1f2430; border-color: #d9d3c7; }
    }
    .expr {
      font-family: ui-monospace, monospace;
      font-size: 12px;
      color: #b4bfce;
      word-break: break-word;
      margin-bottom: 4px;
    }
    .res {
      font-family: ui-monospace, monospace;
      font-size: 20px;
      font-weight: 700;
      color: #6aa8f7;
      word-break: break-word;
      margin-bottom: 10px;
    }
    .actions {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }
    .btn {
      border: 1px solid #2a3140;
      background: #1b212b;
      color: #e6eaf0;
      border-radius: 6px;
      padding: 4px 10px;
      font-size: 13px;
      cursor: pointer;
    }
    .link {
      color: #6aa8f7;
      font-size: 13px;
      text-decoration: none;
    }
    .link:hover { text-decoration: underline; }
  `;let r=document.createElement("div");if(r.className="card",n.expr){let e=document.createElement("div");e.className="expr",e.textContent=n.expr,r.appendChild(e)}let s=document.createElement("div");s.className="res",s.textContent=n.result,r.appendChild(s);let i=document.createElement("div");if(i.className="actions",!n.notFound){let e=document.createElement("button");e.type="button",e.className="btn",e.textContent=n.copyLabel,e.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(n.result),e.textContent=n.copiedLabel}catch{}}),i.appendChild(e)}let o=document.createElement("a");o.className="link",o.href=n.siteUrl,o.target="_blank",o.rel="noopener noreferrer",o.textContent=n.openLabel,i.appendChild(o),r.appendChild(i),b.appendChild(x),b.appendChild(r),document.documentElement.appendChild(t);let d=null,c=()=>{d&&clearTimeout(d),document.removeEventListener("keydown",f),document.removeEventListener("mousedown",g),window.removeEventListener("scroll",h,!0),t.remove()},f=e=>{e.key==="Escape"&&c()},g=e=>{e.target!==t&&!t.contains(e.target)&&c()},h=()=>c();document.addEventListener("keydown",f),document.addEventListener("mousedown",g),window.addEventListener("scroll",h,!0),d=setTimeout(c,8e3)}})();
