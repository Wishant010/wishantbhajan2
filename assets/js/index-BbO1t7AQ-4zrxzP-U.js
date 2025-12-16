import{A as e,B as pe,V as se,R as n,t as le,r as Z,o as ce,c as ke,s as Ee,e as Ce,J as _e,Q as ue}from"./index-BS33OT2M.js";import{h as me,u as I,l as $e}from"./vendor-gsap-Cuefk9xl-HsJ9WAyU.js";import{b as j,D as xe,C as he,j as Ae}from"./vendor-framer-BcXroMkM-DqFanUI1.js";import{k as Te}from"./GlobalNavbar-DrUF2SUQ-DWS83fxW.js";import{H as Me,M as Le}from"./Footer-CdqdHhRZ-CA_R0VCR.js";import"./performanceOptimization-xggZkz5X-TQesra-X.js";I.registerPlugin(me,$e);const Se=({radius:t=100,duration:i=1.2,speed:r=.5,scrambleChars:u=".:",className:a="",style:p={},children:b})=>{const N=n.useRef(null);return n.useEffect(()=>{N.current&&(async()=>{document.fonts&&await document.fonts.ready;const d=me.create(N.current.querySelector("p"),{type:"chars",charsClass:"inline-block will-change-transform"});d.chars.forEach(A=>{const C=A;I.set(C,{attr:{"data-content":C.innerHTML}})});const k=A=>{d.chars.forEach(C=>{const g=C,{left:_,top:S,width:c,height:y}=g.getBoundingClientRect(),v=A.clientX-(_+c/2),T=A.clientY-(S+y/2),s=Math.hypot(v,T);s<t&&I.to(g,{overwrite:!0,duration:i*(1-s/t),scrambleText:{text:g.dataset.content||"",chars:u,speed:r},ease:"none"})})},f=N.current;return f.addEventListener("pointermove",k),()=>{f.removeEventListener("pointermove",k),d.revert()}})()},[t,i,r,u]),e.jsx("div",{ref:N,className:a,style:p,children:e.jsx("p",{children:b})})},Ie=()=>typeof window>"u"?!1:window.innerWidth<768||/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent),Be=(t,i)=>{const r=new Set([...Object.keys(t),...i.flatMap(a=>Object.keys(a))]),u={};return r.forEach(a=>{u[a]=[t[a],...i.map(p=>p[a])]}),u},de=({text:t="",delay:i=200,className:r="",animateBy:u="words",direction:a="top",threshold:p=.1,rootMargin:b="0px",animationFrom:N,animationTo:d,easing:k=C=>C,onAnimationComplete:f,stepDuration:A=.35})=>{const[C,g]=n.useState(!1),_=u==="words"?t.split(" "):t.split(""),[S,c]=n.useState(!1),y=n.useRef(null);n.useEffect(()=>{g(Ie())},[]),n.useEffect(()=>{if(!y.current)return;const M=new IntersectionObserver(([o])=>{o.isIntersecting&&(c(!0),M.unobserve(y.current))},{threshold:p,rootMargin:b});return M.observe(y.current),()=>M.disconnect()},[p,b]);const v=n.useMemo(()=>a==="top"?{opacity:0,y:-50}:{opacity:0,y:50},[a]),T=n.useMemo(()=>[{opacity:.5,y:a==="top"?5:-5},{opacity:1,y:0}],[a]),s=N??v,E=d??T,z=E.length+1,F=A*(z-1),P=Array.from({length:z},(M,o)=>z===1?0:o/(z-1));return C?e.jsx("p",{ref:y,className:`blur-text ${r}`,children:e.jsx(j.span,{initial:{opacity:0},animate:{opacity:S?1:0},transition:{duration:.5},children:t})}):e.jsx("p",{ref:y,className:`blur-text ${r} flex flex-wrap`,children:_.map((M,o)=>{const l=Be(s,E),m={duration:F,times:P,delay:o*i/1e3,ease:k};return e.jsxs(j.span,{initial:s,animate:S?l:s,transition:m,onAnimationComplete:o===_.length-1?f:void 0,style:{display:"inline-block",willChange:"transform, opacity"},children:[M===" "?" ":M,u==="words"&&o<_.length-1&&" "]},o)})})},ze=()=>e.jsx(Re,{children:e.jsxs("div",{className:"tooltip-container",children:[e.jsx("div",{className:"tooltip",children:e.jsxs("div",{className:"profile",children:[e.jsxs("div",{className:"user",children:[e.jsx("div",{className:"img",children:"WB"}),e.jsxs("div",{className:"details",children:[e.jsx("div",{className:"name",children:"Wishant Bhajan"}),e.jsx("div",{className:"username",children:"Co-founder TableTech"})]})]}),e.jsx("div",{className:"about",children:"220+ Connections • Open to Work"})]})}),e.jsx("div",{className:"text",children:e.jsxs("a",{href:"https://www.linkedin.com/in/wishant-bhajan-0a73832a4/",target:"_blank",rel:"noopener noreferrer",className:"icon",children:[e.jsxs("div",{className:"layer",children:[e.jsx("span",{}),e.jsx("span",{}),e.jsx("span",{}),e.jsx("span",{}),e.jsx("span",{className:"fab fa-linkedin",children:e.jsx("svg",{className:"w-6 h-6",fill:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{d:"M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"})})})]}),e.jsx("div",{className:"text",children:"LinkedIn"})]})})]})}),Re=ue.div`
  .tooltip-container {
    position: relative;
    cursor: pointer;
    transition: all 0.2s;
    font-size: 17px;
    border-radius: 10px;
  }

  .tooltip {
    position: absolute;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
    padding: 10px;
    opacity: 0;
    pointer-events: none;
    transition: all 0.3s;
    border-radius: 15px;
    z-index: 1000;
    box-shadow:
      inset 5px 5px 5px rgba(0, 0, 0, 0.2),
      inset -5px -5px 15px rgba(255, 255, 255, 0.1),
      5px 5px 15px rgba(0, 0, 0, 0.3),
      -5px -5px 15px rgba(255, 255, 255, 0.1);
  }

  .profile {
    background: #1a1f2e;
    border-radius: 10px 15px;
    padding: 10px;
    border: 1px solid #0077b5;
    width: 200px;
  }

  .tooltip-container:hover .tooltip {
    top: -160px;
    opacity: 1;
    visibility: visible;
    pointer-events: auto;
  }

  .icon {
    text-decoration: none;
    color: #fff;
    display: block;
    position: relative;
  }

  .layer {
    width: 45px;
    height: 45px;
    transition: transform 0.3s;
  }

  .icon:hover .layer {
    transform: rotate(-35deg) skew(20deg);
  }

  .layer span {
    position: absolute;
    top: 0;
    left: 0;
    height: 100%;
    width: 100%;
    border: 1px solid rgba(255, 255, 255, 0.3);
    border-radius: 5px;
    transition: all 0.3s;
    background: rgba(31, 41, 55, 0.8);
  }

  .layer span.fab {
    display: flex;
    align-items: center;
    justify-content: center;
    color: #0077b5;
  }

  .icon:hover .layer span {
    box-shadow: -1px 1px 3px rgba(0, 119, 181, 0.5);
  }

  .icon .text {
    position: absolute;
    left: 50%;
    bottom: -5px;
    opacity: 0;
    font-weight: 500;
    transform: translateX(-50%);
    transition:
      bottom 0.3s ease,
      opacity 0.3s ease;
    font-size: 12px;
    color: #0077b5;
  }

  .icon:hover .text {
    bottom: -35px;
    opacity: 1;
  }

  .icon:hover .layer span:nth-child(1) {
    opacity: 0.2;
  }
  .icon:hover .layer span:nth-child(2) {
    opacity: 0.4;
    transform: translate(5px, -5px);
  }
  .icon:hover .layer span:nth-child(3) {
    opacity: 0.6;
    transform: translate(10px, -10px);
  }
  .icon:hover .layer span:nth-child(4) {
    opacity: 0.8;
    transform: translate(15px, -15px);
  }
  .icon:hover .layer span:nth-child(5) {
    opacity: 1;
    transform: translate(20px, -20px);
  }

  .user {
    display: flex;
    gap: 10px;
  }

  .img {
    width: 45px;
    height: 45px;
    font-size: 18px;
    font-weight: 700;
    border: 1px solid #0077b5;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(135deg, #0077b5, #0a66c2);
    color: #fff;
  }

  .name {
    font-size: 15px;
    font-weight: 700;
    color: #0077b5;
  }

  .username {
    font-size: 13px;
    color: #9ca3af;
  }

  .details {
    display: flex;
    flex-direction: column;
    gap: 0;
    color: #fff;
    justify-content: center;
  }

  .about {
    color: #9ca3af;
    padding-top: 5px;
    font-size: 12px;
  }`,Fe=()=>e.jsx(Oe,{children:e.jsxs("div",{className:"tooltip-container",children:[e.jsx("div",{className:"tooltip",children:e.jsxs("div",{className:"profile",children:[e.jsxs("div",{className:"user",children:[e.jsx("div",{className:"img",children:"WB"}),e.jsxs("div",{className:"details",children:[e.jsx("div",{className:"name",children:"Wishant Bhajan"}),e.jsx("div",{className:"username",children:"@Wishant010"})]})]}),e.jsx("div",{className:"about",children:"20+ Repositories • Active Developer"})]})}),e.jsx("div",{className:"text",children:e.jsxs("a",{href:"https://github.com/Wishant010",target:"_blank",rel:"noopener noreferrer",className:"icon",children:[e.jsxs("div",{className:"layer",children:[e.jsx("span",{}),e.jsx("span",{}),e.jsx("span",{}),e.jsx("span",{}),e.jsx("span",{className:"fab fa-github",children:e.jsx("svg",{className:"w-6 h-6",fill:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{d:"M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"})})})]}),e.jsx("div",{className:"text",children:"GitHub"})]})})]})}),Oe=ue.div`
  .tooltip-container {
    position: relative;
    cursor: pointer;
    transition: all 0.2s;
    font-size: 17px;
    border-radius: 10px;
  }

  .tooltip {
    position: absolute;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
    padding: 10px;
    opacity: 0;
    pointer-events: none;
    transition: all 0.3s;
    border-radius: 15px;
    z-index: 1000;
    box-shadow:
      inset 5px 5px 5px rgba(0, 0, 0, 0.2),
      inset -5px -5px 15px rgba(255, 255, 255, 0.1),
      5px 5px 15px rgba(0, 0, 0, 0.3),
      -5px -5px 15px rgba(255, 255, 255, 0.1);
  }

  .profile {
    background: #1a1f2e;
    border-radius: 10px 15px;
    padding: 10px;
    border: 1px solid #333;
    width: 200px;
  }

  .tooltip-container:hover .tooltip {
    top: -160px;
    opacity: 1;
    visibility: visible;
    pointer-events: auto;
  }

  .icon {
    text-decoration: none;
    color: #fff;
    display: block;
    position: relative;
  }

  .layer {
    width: 45px;
    height: 45px;
    transition: transform 0.3s;
  }

  .icon:hover .layer {
    transform: rotate(-35deg) skew(20deg);
  }

  .layer span {
    position: absolute;
    top: 0;
    left: 0;
    height: 100%;
    width: 100%;
    border: 1px solid rgba(255, 255, 255, 0.3);
    border-radius: 5px;
    transition: all 0.3s;
    background: rgba(31, 41, 55, 0.8);
  }

  .layer span.fab {
    display: flex;
    align-items: center;
    justify-content: center;
    color: #10b981;
  }

  .icon:hover .layer span {
    box-shadow: -1px 1px 3px rgba(16, 185, 129, 0.5);
  }

  .icon .text {
    position: absolute;
    left: 50%;
    bottom: -5px;
    opacity: 0;
    font-weight: 500;
    transform: translateX(-50%);
    transition:
      bottom 0.3s ease,
      opacity 0.3s ease;
    font-size: 12px;
    color: #10b981;
  }

  .icon:hover .text {
    bottom: -35px;
    opacity: 1;
  }

  .icon:hover .layer span:nth-child(1) {
    opacity: 0.2;
  }
  .icon:hover .layer span:nth-child(2) {
    opacity: 0.4;
    transform: translate(5px, -5px);
  }
  .icon:hover .layer span:nth-child(3) {
    opacity: 0.6;
    transform: translate(10px, -10px);
  }
  .icon:hover .layer span:nth-child(4) {
    opacity: 0.8;
    transform: translate(15px, -15px);
  }
  .icon:hover .layer span:nth-child(5) {
    opacity: 1;
    transform: translate(20px, -20px);
  }

  .user {
    display: flex;
    gap: 10px;
  }

  .img {
    width: 45px;
    height: 45px;
    font-size: 18px;
    font-weight: 700;
    border: 1px solid #10b981;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(135deg, #10b981, #059669);
    color: #fff;
  }

  .name {
    font-size: 15px;
    font-weight: 700;
    color: #10b981;
  }

  .username {
    font-size: 13px;
    color: #9ca3af;
  }

  .details {
    display: flex;
    flex-direction: column;
    gap: 0;
    color: #fff;
    justify-content: center;
  }

  .about {
    color: #9ca3af;
    padding-top: 5px;
    font-size: 12px;
  }`,Pe=()=>{const[t,i]=n.useState(!1);return n.useEffect(()=>{const r=()=>{const u=window.innerWidth<768||/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);i(u)};return r(),window.addEventListener("resize",r),()=>window.removeEventListener("resize",r)},[]),t},Ye=({gridSize:t=10,cubeSize:i,maxAngle:r=45,radius:u=3,easing:a="power3.out",duration:p={enter:.3,leave:.6},cellGap:b,borderStyle:N="1px solid #fff",faceColor:d="#060010",shadow:k=!1,autoAnimate:f=!0,rippleOnClick:A=!0,rippleColor:C="#fff",rippleSpeed:g=2,visibleCells:_})=>{const S=Pe(),c=n.useRef(null),y=n.useRef(null),v=n.useRef(null),T=n.useRef(!1),s=n.useRef({x:0,y:0}),E=n.useRef({x:0,y:0}),z=n.useRef(null),F=typeof b=="number"?`${b}px`:b?.col!==void 0?`${b.col}px`:"5%",P=typeof b=="number"?`${b}px`:b?.row!==void 0?`${b.row}px`:"5%",M=p.enter,o=p.leave,l=n.useCallback((x,$)=>{c.current&&c.current.querySelectorAll(".cube").forEach(L=>{const B=+L.dataset.row,W=+L.dataset.col,H=Math.hypot(B-x,W-$);if(H<=u){const G=(1-H/u)*r;I.to(L,{duration:M,ease:a,overwrite:!0,rotateX:-G,rotateY:G})}else I.to(L,{duration:o,ease:"power3.out",overwrite:!0,rotateX:0,rotateY:0})})},[u,r,M,o,a]),m=n.useCallback(x=>{T.current=!0,v.current&&clearTimeout(v.current);const $=c.current.getBoundingClientRect(),L=$.width/t,B=$.height/t,W=(x.clientX-$.left)/L,H=(x.clientY-$.top)/B;y.current&&cancelAnimationFrame(y.current),y.current=requestAnimationFrame(()=>l(H,W)),v.current=setTimeout(()=>{T.current=!1},3e3)},[t,l]),h=n.useCallback(()=>{c.current&&c.current.querySelectorAll(".cube").forEach(x=>I.to(x,{duration:o,rotateX:0,rotateY:0,ease:"power3.out"}))},[o]),w=n.useCallback(x=>{x.preventDefault(),T.current=!0,v.current&&clearTimeout(v.current);const $=c.current.getBoundingClientRect(),L=$.width/t,B=$.height/t,W=x.touches[0],H=(W.clientX-$.left)/L,G=(W.clientY-$.top)/B;y.current&&cancelAnimationFrame(y.current),y.current=requestAnimationFrame(()=>l(G,H)),v.current=setTimeout(()=>{T.current=!1},3e3)},[t,l]),O=n.useCallback(()=>{T.current=!0},[]),R=n.useCallback(()=>{c.current&&h()},[h]),D=n.useCallback(x=>{if(!A||!c.current)return;const $=c.current.getBoundingClientRect(),L=$.width/t,B=$.height/t,W=x.clientX||x.touches&&x.touches[0].clientX,H=x.clientY||x.touches&&x.touches[0].clientY,G=Math.floor((W-$.left)/L),ge=Math.floor((H-$.top)/B),ye=.15,ve=.3,we=.6,je=ye/g,re=ve/g,Ne=we/g,J={};c.current.querySelectorAll(".cube").forEach(q=>{const U=+q.dataset.row,K=+q.dataset.col,ie=Math.hypot(U-ge,K-G),oe=Math.round(ie);J[oe]||(J[oe]=[]),J[oe].push(q)}),Object.keys(J).map(Number).sort((q,U)=>q-U).forEach(q=>{const U=q*je,K=J[q].flatMap(ie=>Array.from(ie.querySelectorAll(".cube-face")));I.to(K,{backgroundColor:C,duration:re,delay:U,ease:"power3.out"}),I.to(K,{backgroundColor:d,duration:re,delay:U+re+Ne,ease:"power3.out"})})},[A,t,d,C,g]);n.useEffect(()=>{if(!f||!c.current||S)return;s.current={x:Math.random()*t,y:Math.random()*t},E.current={x:Math.random()*t,y:Math.random()*t};const x=.02,$=()=>{if(!T.current){const L=s.current,B=E.current;L.x+=(B.x-L.x)*x,L.y+=(B.y-L.y)*x,l(L.y,L.x),Math.hypot(L.x-B.x,L.y-B.y)<.1&&(E.current={x:Math.random()*t,y:Math.random()*t})}z.current=requestAnimationFrame($)};return z.current=requestAnimationFrame($),()=>{z.current!=null&&cancelAnimationFrame(z.current)}},[f,t,l,S]),n.useEffect(()=>{const x=c.current;if(x&&!S)return x.addEventListener("pointermove",m),x.addEventListener("pointerleave",h),x.addEventListener("click",D),x.addEventListener("touchmove",w,{passive:!1}),x.addEventListener("touchstart",O,{passive:!0}),x.addEventListener("touchend",R,{passive:!0}),()=>{x.removeEventListener("pointermove",m),x.removeEventListener("pointerleave",h),x.removeEventListener("click",D),x.removeEventListener("touchmove",w),x.removeEventListener("touchstart",O),x.removeEventListener("touchend",R),y.current!=null&&cancelAnimationFrame(y.current),v.current&&clearTimeout(v.current)}},[m,h,D,w,O,R,S]);const Y=Array.from({length:t}),X={style:{"--cube-face-border":N,"--cube-face-bg":d,"--cube-face-shadow":k===!0?"0 0 6px rgba(0,0,0,.5)":k||"none","--grid-size":t,"--cube-size":i?`${i}px`:"1fr","--column-gap":F,"--row-gap":P,"--total-width":i?`${t*i}px`:"auto","--total-height":i?`${t*i}px`:"auto"},"data-has-cube-size":i?"true":"false"},V=(x,$)=>!_||_.length===0?!0:_.some(L=>L.row===x&&L.col===$);return e.jsx("div",{className:"cubes-wrapper",...X,children:e.jsx("div",{ref:c,className:"cubes-scene",children:Y.map((x,$)=>Y.map((L,B)=>V($,B)?e.jsxs("div",{className:"cube","data-row":$,"data-col":B,children:[e.jsx("span",{className:"cube-pointer-area"}),e.jsx("div",{className:"cube-face cube-face-top"}),e.jsx("div",{className:"cube-face cube-face-bottom"}),e.jsx("div",{className:"cube-face cube-face-left"}),e.jsx("div",{className:"cube-face cube-face-right"}),e.jsx("div",{className:"cube-face cube-face-front"}),e.jsx("div",{className:"cube-face cube-face-back"})]},`${$}-${B}`):e.jsx("div",{className:"invisible"},`${$}-${B}`)))})})},Xe=()=>{const[t,i]=n.useState(!1);return n.useEffect(()=>{const r=()=>{i(window.innerWidth<768||/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent))};return r(),window.addEventListener("resize",r),()=>window.removeEventListener("resize",r)},[]),t},De=({isVisible:t=!0})=>{const{t:i}=se(),r=Xe();return e.jsxs("div",{className:"min-h-screen max-sm:min-h-fit relative overflow-hidden page-content scroll-snap-section",children:[e.jsx("div",{className:"absolute inset-0 bg-gradient-to-br from-slate-950 via-blue-950/80 to-purple-950/60"}),!r&&e.jsxs(e.Fragment,{children:[e.jsx(j.div,{className:"orb orb-emerald absolute top-1/4 -left-20 w-96 h-96",animate:t?{x:[0,100,0],y:[0,50,0],scale:[1,1.2,1]}:{},transition:{duration:20,repeat:Number.POSITIVE_INFINITY,ease:"easeInOut"}}),e.jsx(j.div,{className:"orb orb-teal absolute top-1/2 right-1/4 w-[500px] h-[500px]",animate:t?{x:[0,-80,0],y:[0,-40,0],scale:[1,1.3,1]}:{},transition:{duration:25,repeat:Number.POSITIVE_INFINITY,ease:"easeInOut"}}),e.jsx(j.div,{className:"orb orb-purple absolute bottom-1/4 -right-20 w-96 h-96",animate:t?{x:[0,-50,0],y:[0,-30,0],scale:[1.1,1.3,1.1]}:{},transition:{duration:30,repeat:Number.POSITIVE_INFINITY,ease:"easeInOut"}}),e.jsx(j.div,{className:"orb orb-cyan absolute bottom-1/3 left-1/3 w-[400px] h-[400px]",animate:t?{x:[0,60,0],y:[0,-60,0],scale:[1,1.15,1]}:{},transition:{duration:22,repeat:Number.POSITIVE_INFINITY,ease:"easeInOut"}})]}),r&&e.jsx("div",{className:"absolute inset-0 bg-gradient-to-br from-emerald-900/20 via-transparent to-purple-900/20 pointer-events-none"}),e.jsx("div",{className:"relative min-h-screen flex items-center z-30 max-sm:items-start",children:e.jsx("div",{className:"max-w-7xl mx-auto px-6 pt-24 pb-32 w-full max-sm:pt-16 max-sm:pb-8",children:e.jsxs("div",{className:"grid lg:grid-cols-2 gap-12 lg:gap-20 items-center",children:[e.jsxs(j.div,{className:"space-y-8",initial:{opacity:0,x:-50},animate:{opacity:t?1:0,x:t?0:-50},transition:{duration:.8,delay:.5},children:[e.jsxs("div",{className:"space-y-2",children:[e.jsx(j.div,{initial:{opacity:0,y:20},animate:{opacity:t?1:0,y:t?0:20},transition:{delay:.6,duration:.6},children:e.jsx(Se,{radius:150,duration:1.5,speed:.6,scrambleChars:"!@#$%^&*()_+-={}[]|:;<>?,./~",className:"text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight whitespace-nowrap",style:{margin:0,maxWidth:"100%"},children:i("hero.welcome")})}),e.jsx(j.h1,{className:"text-5xl md:text-6xl lg:text-7xl font-bold leading-tight whitespace-nowrap",initial:{opacity:0,filter:"blur(10px)",y:20},animate:{opacity:t?1:0,filter:t?"blur(0px)":"blur(10px)",y:t?0:20},transition:{delay:.8,duration:1,ease:[.23,1,.32,1]},children:e.jsx("span",{className:"bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent whitespace-nowrap",children:i("hero.portfolio")})})]}),e.jsx(j.div,{className:"flex flex-wrap gap-3",initial:{opacity:0,y:20},animate:{opacity:t?1:0,y:t?0:20},transition:{delay:.8,duration:.6},children:[{icon:e.jsx("svg",{className:"w-6 h-6",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"})}),text:i("hero.role1"),color:"from-blue-500 to-cyan-500"},{icon:e.jsx("svg",{className:"w-6 h-6",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"})}),text:i("hero.role2"),color:"from-purple-500 to-pink-500"},{icon:e.jsx("svg",{className:"w-6 h-6",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"})}),text:i("hero.role3"),color:"from-emerald-500 to-teal-500"}].map((u,a)=>e.jsxs(j.div,{className:`px-5 py-3 rounded-xl bg-gradient-to-r ${u.color} bg-opacity-10 backdrop-blur-sm border border-white/10 flex items-center gap-3`,initial:{opacity:0,scale:.8},animate:{opacity:t?1:0,scale:t?1:.8},transition:{delay:.9+a*.1,duration:.4},whileHover:{scale:1.05,borderColor:"rgba(255, 255, 255, 0.3)"},children:[e.jsx("span",{className:"text-white",children:u.icon}),e.jsx("span",{className:"text-white text-base font-semibold",children:u.text})]},u.text))}),e.jsxs(j.div,{className:"space-y-3",initial:{opacity:0,y:20},animate:{opacity:t?1:0,y:t?0:20},transition:{delay:1.1,duration:.6},children:[e.jsx(de,{text:`${i("hero.description1")} ${i("hero.description1.highlight")}. ${i("hero.description2")} ${i("hero.description2.highlight")}.`,delay:60,animateBy:"words",direction:"top",className:"text-slate-300 text-lg md:text-xl leading-relaxed",stepDuration:.35}),e.jsx(de,{text:i("hero.description3"),delay:70,animateBy:"words",direction:"top",className:"text-slate-400 text-base md:text-lg",stepDuration:.35})]}),e.jsx(j.div,{className:"flex flex-wrap items-center gap-4",initial:{opacity:0,y:20},animate:{opacity:t?1:0,y:t?0:20},transition:{delay:1.3,duration:.6},children:e.jsxs("div",{className:"inline-flex items-center gap-4 px-6 py-4 rounded-xl bg-slate-800/90 backdrop-blur-md border border-emerald-500/50 shadow-xl",children:[e.jsx("span",{className:"text-white text-base font-bold",children:i("hero.follow")}),e.jsx("div",{className:"h-6 w-px bg-emerald-500/50"}),e.jsxs("div",{className:"flex gap-4 items-center",children:[e.jsx(j.div,{initial:{opacity:0,scale:.8},animate:{opacity:t?1:0,scale:t?1:.8},transition:{delay:1.5,duration:.4},children:e.jsx(ze,{})}),e.jsx(j.div,{initial:{opacity:0,scale:.8},animate:{opacity:t?1:0,scale:t?1:.8},transition:{delay:1.6,duration:.4},children:e.jsx(Fe,{})}),e.jsx("div",{className:"h-6 w-px bg-emerald-500/50"}),e.jsx(j.a,{href:"/Wishant%20Bhajan.pdf",download:"Wishant_Bhajan_CV.pdf",className:"inline-flex items-center justify-center w-[45px] h-[45px] rounded-md bg-slate-800/80 border border-white/30 text-emerald-500 font-bold text-sm cursor-pointer hover:border-emerald-500/50 hover:shadow-[0_0_10px_rgba(16,185,129,0.3)] hover:bg-emerald-500/10 transition-all duration-300",initial:{opacity:0,scale:.8},animate:{opacity:t?1:0,scale:t?1:.8},transition:{delay:1.7,duration:.4},whileTap:{scale:.95},title:"Download CV",children:e.jsx("span",{children:"CV"})})]})]})})]}),e.jsx(j.div,{className:"relative lg:flex items-center justify-center hidden",initial:{opacity:0,x:50},animate:{opacity:t?1:0,x:t?0:50},transition:{duration:.8,delay:.7},children:e.jsx("div",{className:"cube-animation",children:e.jsx(Ye,{gridSize:16,cubeSize:40,maxAngle:45,radius:6,duration:{enter:.3,leave:.6},cellGap:6,borderStyle:"1px solid rgba(100, 116, 139, 0.3)",faceColor:"rgba(30, 41, 59, 0.6)",shadow:!1,autoAnimate:!0,rippleOnClick:!0,rippleColor:"rgba(71, 85, 105, 0.5)",rippleSpeed:2.5,visibleCells:[{row:1,col:4},{row:2,col:4},{row:3,col:4},{row:4,col:4},{row:5,col:4},{row:6,col:4},{row:7,col:4},{row:8,col:4},{row:9,col:5},{row:8,col:6},{row:7,col:7},{row:8,col:8},{row:9,col:9},{row:8,col:10},{row:7,col:10},{row:6,col:10},{row:5,col:10},{row:4,col:10},{row:3,col:10},{row:2,col:10},{row:1,col:10},{row:1,col:13},{row:2,col:13},{row:3,col:13},{row:4,col:13},{row:5,col:13},{row:6,col:13},{row:7,col:13},{row:8,col:13},{row:9,col:13},{row:1,col:14},{row:1,col:15},{row:2,col:15},{row:3,col:15},{row:4,col:14},{row:4,col:15},{row:5,col:14},{row:6,col:14},{row:6,col:15},{row:7,col:15},{row:8,col:15},{row:9,col:14},{row:9,col:15}]})})})]})})}),e.jsx("div",{className:"absolute bottom-0 left-0 right-0 h-[400px] pointer-events-none z-20",children:e.jsx("div",{className:"absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent"})}),e.jsx("style",{children:`
        @keyframes cubeColorPulse {
          0%, 100% {
            filter: hue-rotate(0deg) brightness(1);
          }
          50% {
            filter: hue-rotate(60deg) brightness(1.3);
          }
        }
      `})]})},We="radial-gradient(farthest-side circle at var(--pointer-x) var(--pointer-y),hsla(266,100%,90%,var(--card-opacity)) 4%,hsla(266,50%,80%,calc(var(--card-opacity)*0.75)) 10%,hsla(266,25%,70%,calc(var(--card-opacity)*0.5)) 50%,hsla(266,0%,60%,0) 100%),radial-gradient(35% 52% at 55% 20%,#00ffaac4 0%,#073aff00 100%),radial-gradient(100% 100% at 50% 50%,#00c1ffff 1%,#073aff00 76%),conic-gradient(from 124deg at 50% 50%,#c137ffff 0%,#07c6ffff 40%,#07c6ffff 60%,#c137ffff 100%)",He="linear-gradient(145deg,#60496e8c 0%,#71C4FF44 100%)",Q={SMOOTH_DURATION:600,INITIAL_DURATION:1500,INITIAL_X_OFFSET:70,INITIAL_Y_OFFSET:60,DEVICE_BETA_OFFSET:20},ee=(t,i=0,r=100)=>Math.min(Math.max(t,i),r),ne=(t,i=3)=>parseFloat(t.toFixed(i)),te=(t,i,r,u,a)=>ne(u+(a-u)*(t-i)/(r-i)),qe=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,Ve=({avatarUrl:t="/profile/wish-photo.jpg",iconUrl:i,grainUrl:r,behindGradient:u,innerGradient:a,showBehindGradient:p=!0,className:b="",enableTilt:N=!0,enableMobileTilt:d=!1,mobileTiltSensitivity:k=5,miniAvatarUrl:f,name:A="Wishant Bhajan",title:C="Software Engineer",handle:g="wishant010",status:_="Online",contactText:S="Contact",showUserInfo:c=!0,onContactClick:y})=>{const v=n.useRef(null),T=n.useRef(null),s=n.useMemo(()=>{if(!N)return null;let o=null;const l=(m,h,w,O)=>{const R=w.clientWidth,D=w.clientHeight,Y=ee(100/R*m),X=ee(100/D*h),V=Y-50,x=X-50,$={"--pointer-x":`${Y}%`,"--pointer-y":`${X}%`,"--background-x":`${te(Y,0,100,35,65)}%`,"--background-y":`${te(X,0,100,35,65)}%`,"--pointer-from-center":`${ee(Math.hypot(X-50,Y-50)/50,0,1)}`,"--pointer-from-top":`${X/100}`,"--pointer-from-left":`${Y/100}`,"--rotate-x":`${ne(-(V/5))}deg`,"--rotate-y":`${ne(x/4)}deg`};Object.entries($).forEach(([L,B])=>{O.style.setProperty(L,B)})};return{updateCardTransform:l,createSmoothAnimation:(m,h,w,O,R)=>{const D=performance.now(),Y=R.clientWidth/2,X=R.clientHeight/2,V=x=>{const $=x-D,L=ee($/m),B=qe(L),W=te(B,0,1,h,Y),H=te(B,0,1,w,X);l(W,H,O,R),L<1&&(o=requestAnimationFrame(V))};o=requestAnimationFrame(V)},cancelAnimation:()=>{o&&(cancelAnimationFrame(o),o=null)}}},[N]),E=n.useCallback(o=>{const l=T.current,m=v.current;if(!l||!m||!s)return;const h=l.getBoundingClientRect();s.updateCardTransform(o.clientX-h.left,o.clientY-h.top,l,m)},[s]),z=n.useCallback(()=>{const o=T.current,l=v.current;!o||!l||!s||(s.cancelAnimation(),l.classList.add("active"),o.classList.add("active"))},[s]),F=n.useCallback(o=>{const l=T.current,m=v.current;!l||!m||!s||(s.createSmoothAnimation(Q.SMOOTH_DURATION,o.offsetX,o.offsetY,l,m),m.classList.remove("active"),l.classList.remove("active"))},[s]),P=n.useCallback(o=>{const l=T.current,m=v.current;if(!l||!m||!s)return;const{beta:h,gamma:w}=o;!h||!w||s.updateCardTransform(l.clientHeight/2+w*k,l.clientWidth/2+(h-Q.DEVICE_BETA_OFFSET)*k,l,m)},[s,k]);n.useEffect(()=>{if(!N||!s)return;const o=T.current,l=v.current;if(!o||!l)return;const m=E,h=z,w=F,O=P,R=()=>{!d||location.protocol!=="https:"||(typeof window.DeviceMotionEvent.requestPermission=="function"?window.DeviceMotionEvent.requestPermission?.().then(X=>{X==="granted"&&window.addEventListener("deviceorientation",O)}).catch(X=>{}):window.addEventListener("deviceorientation",O))};o.addEventListener("pointerenter",h),o.addEventListener("pointermove",m),o.addEventListener("pointerleave",w),o.addEventListener("click",R);const D=l.clientWidth-Q.INITIAL_X_OFFSET,Y=Q.INITIAL_Y_OFFSET;return s.updateCardTransform(D,Y,o,l),s.createSmoothAnimation(Q.INITIAL_DURATION,D,Y,o,l),()=>{o.removeEventListener("pointerenter",h),o.removeEventListener("pointermove",m),o.removeEventListener("pointerleave",w),o.removeEventListener("click",R),window.removeEventListener("deviceorientation",O),s.cancelAnimation()}},[N,d,s,E,z,F,P]),n.useEffect(()=>{const o=v.current;if(!o)return;const l={"--icon":i?`url(${i})`:"none","--grain":r?`url(${r})`:"none","--behind-gradient":p?u??We:"none","--inner-gradient":a??He};Object.entries(l).forEach(([m,h])=>{o.style.setProperty(m,h)})},[i,r,p,u,a]);const M=n.useCallback(()=>{y?.()},[y]);return e.jsx("div",{ref:v,className:`pc-card-wrapper ${b}`.trim(),children:e.jsx("section",{ref:T,className:"pc-card",children:e.jsxs("div",{className:"pc-inside",children:[e.jsx("div",{className:"pc-shine"}),e.jsx("div",{className:"pc-glare"}),e.jsxs("div",{className:"pc-content pc-avatar-content",children:[e.jsx("img",{className:"avatar",src:t,alt:`${A||"User"} avatar`,loading:"lazy",decoding:"async",onError:o=>{const l=o.target;l.style.display="none"}}),c&&e.jsxs("div",{className:"pc-user-info",children:[e.jsxs("div",{className:"pc-user-details",children:[e.jsx("div",{className:"pc-mini-avatar",children:e.jsx("img",{src:f||t,alt:`${A||"User"} mini avatar`,loading:"lazy",decoding:"async",onError:o=>{const l=o.target;l.style.opacity="0.5",l.src=t}})}),e.jsxs("div",{className:"pc-user-text",children:[e.jsxs("div",{className:"pc-handle",children:["@",g]}),e.jsx("div",{className:"pc-status",children:_})]})]}),e.jsx("button",{className:"pc-contact-btn",onClick:M,type:"button","aria-label":`Contact ${A||"user"}`,children:S})]})]}),e.jsx("div",{className:"pc-content",children:e.jsxs("div",{className:"pc-details",children:[e.jsx("h3",{children:A}),e.jsx("p",{children:C})]})})]})})})},Ge=pe.memo(Ve),Ue=({startTyping:t,onTypingComplete:i,t:r})=>{const[u,a]=n.useState(""),[p,b]=n.useState(0),[N,d]=n.useState(!0),[k,f]=n.useState(!1),A=[{prompt:">",command:"./about-me.sh",delay:500},{prompt:">",text:r("aboutsection.terminal.name"),delay:100},{prompt:">",text:r("aboutsection.terminal.age"),delay:100},{prompt:">",text:r("aboutsection.terminal.location"),delay:100},{prompt:">",text:r("aboutsection.terminal.role"),delay:100},{prompt:">",text:r("aboutsection.terminal.status"),delay:100},{prompt:">",text:r("aboutsection.terminal.passion"),delay:100},{prompt:">",text:r("aboutsection.terminal.experience"),delay:100}];return n.useEffect(()=>{if(!t||k)return;f(!0),(async()=>{for(let g=0;g<A.length;g++){const _=A[g];await new Promise(y=>setTimeout(y,_.delay));const S=_.command||_.text||"";let c="";for(let y=0;y<=S.length;y++)c=S.slice(0,y),b(g),a(v=>{const T=v.split(`
`);return T[g]=`${_.prompt} ${c}`,T.join(`
`)}),await new Promise(v=>setTimeout(v,30))}i&&i()})();const C=setInterval(()=>{d(g=>!g)},500);return()=>clearInterval(C)},[t,k]),e.jsxs(j.div,{initial:{opacity:0,y:20},animate:{opacity:1,y:0},transition:{delay:.3,duration:.5},className:"group relative bg-black rounded-xl overflow-hidden shadow-2xl border border-cyan-500/20 w-full max-w-2xl transition-all duration-300 before:content-[''] before:absolute before:inset-[-1px] before:bg-gradient-to-r before:from-[#00F5FF] before:to-[#00FFB9] before:opacity-10 before:rounded-lg before:-z-10 before:transition-opacity before:duration-300 hover:before:opacity-20",style:{boxShadow:"0 0 60px rgba(0, 245, 255, 0.15)"},children:[e.jsxs("div",{className:"bg-gray-800 px-6 py-3 flex items-center gap-2 border-b border-[rgba(0,245,255,0.1)]",children:[e.jsxs("div",{className:"flex gap-2",children:[e.jsx("span",{className:"w-3 h-3 rounded-full bg-red-500"}),e.jsx("span",{className:"w-3 h-3 rounded-full bg-yellow-500"}),e.jsx("span",{className:"w-3 h-3 rounded-full bg-green-500"})]}),e.jsx("span",{className:"ml-4 text-gray-500 text-sm font-mono",children:"about-me.sh"})]}),e.jsx("div",{className:"p-8 font-mono text-base lg:text-lg min-h-[200px] relative overflow-hidden",children:u.split(`
`).map((C,g)=>e.jsxs("div",{className:"mb-2 flex items-center animate-terminal-line-fade",children:[C.includes(":")?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"text-teal-500",children:C.split(":")[0]}),e.jsx("span",{className:"text-gray-400",children:":"}),e.jsx("span",{className:"text-cyan-600",children:C.split(":")[1]})]}):e.jsx("span",{className:"text-teal-500",children:C}),g===p&&N&&e.jsx("span",{className:"text-cyan-500 animate-blink",children:"_"})]},g))})]})},Je=()=>{const t=n.useRef(null),i=xe(t,{once:!1,amount:.3}),r=he(),[u,a]=n.useState(!1),{t:p}=se();return n.useEffect(()=>{i&&r.start("visible")},[i,r]),e.jsxs("section",{ref:t,className:"about-section relative min-h-screen py-32 px-6 lg:px-12 overflow-hidden bg-[length:200%_200%] animate-gradient-shift",style:{background:`linear-gradient(180deg,
          #0A0E27 0%,
          #0B1029 8%,
          #0C132B 16%,
          #0D152E 24%,
          #0E1831 32%,
          #0F1A34 40%,
          #101D37 48%,
          #0F1B35 56%,
          #0E1932 64%,
          #0C1630 72%,
          #0A142D 80%,
          #08112A 88%,
          #060E26 94%,
          #050B22 97%,
          #04081E 100%
        )`},children:[e.jsxs("div",{className:"absolute inset-0",children:[e.jsx("div",{className:"absolute inset-0",style:{background:"radial-gradient(ellipse at 30% 0%, rgba(0, 245, 255, 0.05) 0%, transparent 40%)"}}),e.jsx("div",{className:"absolute inset-0",style:{background:"radial-gradient(ellipse at 70% 100%, rgba(0, 255, 185, 0.03) 0%, transparent 40%)"}}),e.jsx("div",{className:"absolute inset-0 opacity-[0.03] mix-blend-soft-light",style:{backgroundImage:`url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.5'/%3E%3C/svg%3E")`}})]}),e.jsx("div",{className:"container mx-auto max-w-[1600px] relative z-10",children:e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32",children:[e.jsxs(j.div,{initial:{opacity:0,x:-50},animate:{opacity:i?1:0,x:i?0:-50},transition:{duration:.6},className:"space-y-10 lg:mt-8",children:[e.jsxs(j.div,{initial:{opacity:0,y:-30},animate:{opacity:i?1:0,y:i?0:-30},transition:{duration:.5},children:[e.jsx("h2",{className:"text-5xl lg:text-7xl font-bold mb-6 text-[#00B8D4]",style:{textShadow:"0 0 25px rgba(0, 184, 212, 0.5), 0 0 8px rgba(0, 150, 168, 0.7)"},children:p("aboutsection.title")}),e.jsx("p",{className:"text-lg lg:text-xl text-gray-300 leading-relaxed max-w-xl",children:p("aboutsection.subtitle")})]}),e.jsx(Ue,{startTyping:i,onTypingComplete:()=>a(!0),t:p}),u&&e.jsx(j.div,{initial:{opacity:0,x:-30},animate:{opacity:1,x:0},transition:{duration:.5},className:"flex justify-start mt-8",children:e.jsxs(j.a,{href:"/about",className:"group relative inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-cyan-500 to-teal-500 text-white font-bold rounded-xl overflow-hidden before:content-[''] before:absolute before:top-1/2 before:left-1/2 before:w-0 before:h-0 before:rounded-full before:bg-white/10 before:-translate-x-1/2 before:-translate-y-1/2 before:transition-all before:duration-[600ms] hover:before:w-[300px] hover:before:h-[300px]",style:{boxShadow:"0 0 30px rgba(0, 184, 212, 0.4)"},whileHover:{scale:1.08,x:10,boxShadow:"0 0 40px rgba(0, 184, 212, 0.6), 0 0 60px rgba(0, 245, 255, 0.3)"},whileTap:{scale:.95},children:[e.jsx("span",{className:"relative z-10 transition-all duration-300 group-hover:tracking-wider",children:p("aboutsection.button")}),e.jsx("svg",{className:"w-5 h-5 relative z-10 transition-transform duration-300 group-hover:translate-x-2 group-hover:scale-110",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M17 8l4 4m0 0l-4 4m4-4H3"})}),e.jsx("div",{className:"absolute inset-0 bg-gradient-to-r from-teal-600 to-cyan-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"})]})})]}),e.jsx(j.div,{className:"relative h-[600px] lg:h-[700px] flex items-center justify-center",initial:{opacity:0,x:50},animate:{opacity:i?1:0,x:i?0:50},transition:{duration:.6,delay:.2},children:e.jsx(Ge,{avatarUrl:"/profile/wish-photo.jpg",miniAvatarUrl:"/site-assets/favicon.svg",name:p("aboutsection.profilecard.name"),title:p("aboutsection.profilecard.title"),handle:"wishant010",status:p("aboutsection.profilecard.status"),contactText:p("aboutsection.profilecard.contact"),showUserInfo:!0,enableTilt:!0,enableMobileTilt:!1,onContactClick:()=>{const b=document.querySelector("#contact");b&&b.scrollIntoView({behavior:"smooth"})}})})]})}),e.jsx("div",{className:"absolute inset-0 pointer-events-none z-[1]",style:{background:`
            radial-gradient(circle at 20% 50%, rgba(15, 26, 52, 0.4) 0%, transparent 50%),
            radial-gradient(circle at 80% 80%, rgba(10, 20, 45, 0.3) 0%, transparent 50%),
            radial-gradient(circle at 40% 20%, rgba(13, 21, 46, 0.3) 0%, transparent 50%)
          `}})]})},fe=12,be=300,ae="0, 245, 255",Qe=768,Ke=(t,i,r=ae)=>{const u=document.createElement("div");return u.className="particle",u.style.cssText=`
    position: absolute;
    width: 4px;
    height: 4px;
    border-radius: 50%;
    background: rgba(${r}, 1);
    box-shadow: 0 0 6px rgba(${r}, 0.6);
    pointer-events: none;
    z-index: 100;
    left: ${t}px;
    top: ${i}px;
  `,u},Ze=t=>({proximity:t*.5,fadeDistance:t*.75}),et=(t,i,r,u,a)=>{const p=t.getBoundingClientRect(),b=(i-p.left)/p.width*100,N=(r-p.top)/p.height*100;t.style.setProperty("--glow-x",`${b}%`),t.style.setProperty("--glow-y",`${N}%`),t.style.setProperty("--glow-intensity",u.toString()),t.style.setProperty("--glow-radius",`${a}px`)},tt=({children:t,className:i="",disableAnimations:r=!1,style:u,particleCount:a=fe,glowColor:p=ae,enableTilt:b=!0,clickEffect:N=!1,enableMagnetism:d=!1,onClick:k})=>{const f=n.useRef(null),A=n.useRef([]),C=n.useRef([]),g=n.useRef(!1),_=n.useRef([]),S=n.useRef(!1),c=n.useRef(null),y=n.useCallback(()=>{if(S.current||!f.current)return;const{width:s,height:E}=f.current.getBoundingClientRect();_.current=Array.from({length:a},()=>Ke(Math.random()*s,Math.random()*E,p)),S.current=!0},[a,p]),v=n.useCallback(()=>{C.current.forEach(clearTimeout),C.current=[],c.current?.kill(),A.current.forEach(s=>{I.to(s,{scale:0,opacity:0,duration:.3,ease:"back.in(1.7)",onComplete:()=>{s.parentNode?.removeChild(s)}})}),A.current=[]},[]),T=n.useCallback(()=>{!f.current||!g.current||(S.current||y(),_.current.forEach((s,E)=>{const z=setTimeout(()=>{if(!g.current||!f.current)return;const F=s.cloneNode(!0);f.current.appendChild(F),A.current.push(F),I.fromTo(F,{scale:0,opacity:0},{scale:1,opacity:1,duration:.3,ease:"back.out(1.7)"}),I.to(F,{x:(Math.random()-.5)*100,y:(Math.random()-.5)*100,rotation:Math.random()*360,duration:2+Math.random()*2,ease:"none",repeat:-1,yoyo:!0}),I.to(F,{opacity:.3,duration:1.5,ease:"power2.inOut",repeat:-1,yoyo:!0})},E*100);C.current.push(z)}))},[y]);return n.useEffect(()=>{if(r||!f.current)return;const s=f.current,E=()=>{g.current=!0,T(),b&&I.to(s,{rotateX:5,rotateY:5,duration:.3,ease:"power2.out",transformPerspective:1e3})},z=()=>{g.current=!1,v(),b&&I.to(s,{rotateX:0,rotateY:0,duration:.3,ease:"power2.out"}),d&&I.to(s,{x:0,y:0,duration:.3,ease:"power2.out"})},F=M=>{if(!b&&!d)return;const o=s.getBoundingClientRect(),l=M.clientX-o.left,m=M.clientY-o.top,h=o.width/2,w=o.height/2;if(b){const O=(m-w)/w*-10,R=(l-h)/h*10;I.to(s,{rotateX:O,rotateY:R,duration:.1,ease:"power2.out",transformPerspective:1e3})}if(d){const O=(l-h)*.05,R=(m-w)*.05;c.current=I.to(s,{x:O,y:R,duration:.3,ease:"power2.out"})}},P=M=>{if(!N)return;const o=s.getBoundingClientRect(),l=M.clientX-o.left,m=M.clientY-o.top,h=Math.max(Math.hypot(l,m),Math.hypot(l-o.width,m),Math.hypot(l,m-o.height),Math.hypot(l-o.width,m-o.height)),w=document.createElement("div");w.style.cssText=`
        position: absolute;
        width: ${h*2}px;
        height: ${h*2}px;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(${p}, 0.4) 0%, rgba(${p}, 0.2) 30%, transparent 70%);
        left: ${l-h}px;
        top: ${m-h}px;
        pointer-events: none;
        z-index: 1000;
      `,s.appendChild(w),I.fromTo(w,{scale:0,opacity:1},{scale:1,opacity:0,duration:.8,ease:"power2.out",onComplete:()=>w.remove()})};return s.addEventListener("mouseenter",E),s.addEventListener("mouseleave",z),s.addEventListener("mousemove",F),s.addEventListener("click",P),k&&s.addEventListener("click",k),()=>{g.current=!1,s.removeEventListener("mouseenter",E),s.removeEventListener("mouseleave",z),s.removeEventListener("mousemove",F),s.removeEventListener("click",P),k&&s.removeEventListener("click",k),v()}},[T,v,r,b,d,N,p,k]),e.jsx("div",{ref:f,className:`${i} relative overflow-hidden`,style:{...u,position:"relative",overflow:"hidden"},children:t})},at=({gridRef:t,disableAnimations:i=!1,enabled:r=!0,spotlightRadius:u=be,glowColor:a=ae})=>{const p=n.useRef(null),b=n.useRef(!1);return n.useEffect(()=>{if(i||!t?.current||!r)return;const N=document.createElement("div");N.className="global-spotlight",N.style.cssText=`
      position: fixed;
      width: 800px;
      height: 800px;
      border-radius: 50%;
      pointer-events: none;
      background: radial-gradient(circle,
        rgba(${a}, 0.15) 0%,
        rgba(${a}, 0.08) 15%,
        rgba(${a}, 0.04) 25%,
        rgba(${a}, 0.02) 40%,
        rgba(${a}, 0.01) 65%,
        transparent 70%
      );
      z-index: 200;
      opacity: 0;
      transform: translate(-50%, -50%);
      mix-blend-mode: screen;
    `,document.body.appendChild(N),p.current=N;const d=f=>{if(!p.current||!t.current)return;const A=t.current.closest(".bento-section")?.getBoundingClientRect(),C=A&&f.clientX>=A.left&&f.clientX<=A.right&&f.clientY>=A.top&&f.clientY<=A.bottom;b.current=C||!1;const g=t.current.querySelectorAll(".card");if(!C){I.to(p.current,{opacity:0,duration:.3,ease:"power2.out"}),g.forEach(v=>{v.style.setProperty("--glow-intensity","0")});return}const{proximity:_,fadeDistance:S}=Ze(u);let c=1/0;g.forEach(v=>{const T=v,s=T.getBoundingClientRect(),E=s.left+s.width/2,z=s.top+s.height/2,F=Math.hypot(f.clientX-E,f.clientY-z)-Math.max(s.width,s.height)/2,P=Math.max(0,F);c=Math.min(c,P);let M=0;P<=_?M=1:P<=S&&(M=(S-P)/(S-_)),et(T,f.clientX,f.clientY,M,u)}),I.to(p.current,{left:f.clientX,top:f.clientY,duration:.1,ease:"power2.out"});const y=c<=_?.8:c<=S?(S-c)/(S-_)*.8:0;I.to(p.current,{opacity:y,duration:y>0?.2:.5,ease:"power2.out"})},k=()=>{b.current=!1,t.current?.querySelectorAll(".card").forEach(f=>{f.style.setProperty("--glow-intensity","0")}),p.current&&I.to(p.current,{opacity:0,duration:.3,ease:"power2.out"})};return document.addEventListener("mousemove",d),document.addEventListener("mouseleave",k),()=>{document.removeEventListener("mousemove",d),document.removeEventListener("mouseleave",k),p.current?.parentNode?.removeChild(p.current)}},[t,i,r,u,a]),null},rt=({children:t,gridRef:i})=>e.jsx("div",{className:"bento-section w-full",style:{fontSize:"clamp(1rem, 0.9rem + 0.5vw, 1.5rem)"},ref:i,children:t}),it=()=>{const[t,i]=n.useState(!1);return n.useEffect(()=>{const r=()=>i(window.innerWidth<=Qe);return r(),window.addEventListener("resize",r),()=>window.removeEventListener("resize",r)},[]),t},ot=({textAutoHide:t=!0,enableStars:i=!0,enableSpotlight:r=!0,enableBorderGlow:u=!0,disableAnimations:a=!1,spotlightRadius:p=be,particleCount:b=fe,enableTilt:N=!1,glowColor:d=ae,clickEffect:k=!0,enableMagnetism:f=!0,cards:A})=>{const C=n.useRef(null),g=it(),_=a||g,S=A||[{color:"#0A0E27",title:"CyberGuard Pro",description:"Advanced network security monitoring system with real-time threat detection",label:"Live Project",featured:!0,image:"/api/placeholder/600/400",span:{cols:2,rows:2}},{color:"#0A0E27",title:"Data Vault",description:"Encrypted cloud storage solution with zero-knowledge architecture",label:"In Development",image:"/api/placeholder/400/300"},{color:"#0A0E27",title:"AI Assistant",description:"Smart automation platform powered by machine learning",label:"Featured",image:"/api/placeholder/400/300"},{color:"#0B1029",title:"Blockchain Wallet",description:"Secure crypto wallet with multi-chain support",label:"Beta",span:{cols:2,rows:1},image:"/api/placeholder/600/300"},{color:"#0C132B",title:"Task Manager",description:"Productivity app with AI",label:"Live",image:"/api/placeholder/400/300"},{color:"#0A0E27",title:"Weather Dashboard",description:"Real-time weather analytics",label:"Live",image:"/api/placeholder/400/300"}];return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
          .bento-section {
            --glow-x: 50%;
            --glow-y: 50%;
            --glow-intensity: 0;
            --glow-radius: 200px;
            --glow-color: ${d};
            --border-color: rgba(0, 245, 255, 0.2);
            --background-dark: #0A0E27;
            --white: hsl(0, 0%, 100%);
            --cyan-primary: rgba(0, 245, 255, 1);
            --cyan-glow: rgba(0, 245, 255, 0.2);
            --cyan-border: rgba(0, 245, 255, 0.8);
          }

          .card-responsive {
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            grid-auto-rows: minmax(200px, auto);
            width: 100%;
            margin: 0;
            padding: 0;
            gap: 1rem;
          }

          @media (min-width: 768px) {
            .card-responsive {
              grid-template-columns: repeat(4, 1fr);
              grid-auto-rows: minmax(180px, auto);
            }
          }

          .card-span-2-cols {
            grid-column: span 2;
          }

          .card-span-2-rows {
            grid-row: span 2;
          }

          .card-image {
            width: 100%;
            height: 100%;
            object-fit: cover;
            position: absolute;
            top: 0;
            left: 0;
            transition: transform 0.5s ease;
          }

          .card:hover .card-image {
            transform: scale(1.1);
          }

          .card-content-overlay {
            position: absolute;
            bottom: 0;
            left: 0;
            right: 0;
            padding: 1.5rem;
            background: linear-gradient(to top, rgba(0, 0, 0, 0.9) 0%, rgba(0, 0, 0, 0.7) 60%, transparent 100%);
          }

          @media (max-width: 767px) {
            .card-span-2-cols,
            .card-span-2-rows {
              grid-column: span 1;
              grid-row: span 1;
            }
          }

          .card--border-glow::after {
            content: '';
            position: absolute;
            inset: 0;
            padding: 6px;
            background: radial-gradient(var(--glow-radius) circle at var(--glow-x) var(--glow-y),
                rgba(${d}, calc(var(--glow-intensity) * 0.8)) 0%,
                rgba(${d}, calc(var(--glow-intensity) * 0.4)) 30%,
                transparent 60%);
            border-radius: inherit;
            mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
            mask-composite: subtract;
            -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
            -webkit-mask-composite: xor;
            pointer-events: none;
            transition: opacity 0.3s ease;
            z-index: 1;
          }

          .card--border-glow:hover::after {
            opacity: 1;
          }

          .card--border-glow:hover {
            box-shadow: 0 4px 20px rgba(0, 245, 255, 0.3), 0 0 30px rgba(${d}, 0.2);
            transform: translateY(-4px);
          }

          .particle::before {
            content: '';
            position: absolute;
            top: -2px;
            left: -2px;
            right: -2px;
            bottom: -2px;
            background: rgba(${d}, 0.2);
            border-radius: 50%;
            z-index: -1;
          }

          .particle-container:hover {
            box-shadow: 0 4px 20px rgba(0, 245, 255, 0.2), 0 0 30px rgba(${d}, 0.2);
          }

          .text-clamp-1 {
            display: -webkit-box;
            -webkit-box-orient: vertical;
            -webkit-line-clamp: 1;
            line-clamp: 1;
            overflow: hidden;
            text-overflow: ellipsis;
          }

          .text-clamp-2 {
            display: -webkit-box;
            -webkit-box-orient: vertical;
            -webkit-line-clamp: 2;
            line-clamp: 2;
            overflow: hidden;
            text-overflow: ellipsis;
          }

          @media (max-width: 599px) {
            .card-responsive {
              grid-template-columns: 1fr;
              width: 100%;
              margin: 0;
              padding: 0;
            }

            .card-responsive .card {
              width: 100%;
              min-height: 180px;
            }
          }
        `}),r&&e.jsx(at,{gridRef:C,disableAnimations:_,enabled:r,spotlightRadius:p,glowColor:d}),e.jsx(rt,{gridRef:C,children:e.jsx("div",{className:"card-responsive grid",children:S.map((c,y)=>{const v=[c.span?.cols===2?"card-span-2-cols":"",c.span?.rows===2?"card-span-2-rows":""].filter(Boolean).join(" "),T=`card relative min-h-[200px] w-full rounded-[20px] border border-solid font-light overflow-hidden transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-[0_8px_25px_rgba(0,245,255,0.15)] ${u?"card--border-glow":""} ${v}`,s={backgroundColor:c.color||"var(--background-dark)",borderColor:"var(--border-color)",color:"var(--white)","--glow-x":"50%","--glow-y":"50%","--glow-intensity":"0","--glow-radius":"200px"};return i?e.jsxs(tt,{className:T,style:s,disableAnimations:_,particleCount:b,glowColor:d,enableTilt:N,clickEffect:k,enableMagnetism:f,onClick:c.onClick,children:[c.image&&e.jsx("img",{src:c.image,alt:c.title,loading:"lazy",decoding:"async",className:"card-image"}),e.jsxs("div",{className:"card-content-overlay",children:[e.jsx("div",{className:"card__header flex justify-between gap-3 mb-2",children:e.jsx("span",{className:"card__label text-xs font-semibold text-cyan-400 uppercase tracking-wider",children:c.label})}),e.jsx("h3",{className:`card__title font-bold ${c.featured?"text-2xl":"text-xl"} mb-2 text-white ${t?"text-clamp-1":""}`,children:c.title}),e.jsx("p",{className:`card__description text-sm leading-6 text-gray-300 ${t?"text-clamp-2":""}`,children:c.description})]})]},y):e.jsxs("div",{className:T,style:s,ref:E=>{if(!E)return;const z=M=>{if(_)return;const o=E.getBoundingClientRect(),l=M.clientX-o.left,m=M.clientY-o.top,h=o.width/2,w=o.height/2;if(N){const O=(m-w)/w*-10,R=(l-h)/h*10;I.to(E,{rotateX:O,rotateY:R,duration:.1,ease:"power2.out",transformPerspective:1e3})}if(f){const O=(l-h)*.05,R=(m-w)*.05;I.to(E,{x:O,y:R,duration:.3,ease:"power2.out"})}},F=()=>{_||(N&&I.to(E,{rotateX:0,rotateY:0,duration:.3,ease:"power2.out"}),f&&I.to(E,{x:0,y:0,duration:.3,ease:"power2.out"}))},P=M=>{if(!k||_)return;const o=E.getBoundingClientRect(),l=M.clientX-o.left,m=M.clientY-o.top,h=Math.max(Math.hypot(l,m),Math.hypot(l-o.width,m),Math.hypot(l,m-o.height),Math.hypot(l-o.width,m-o.height)),w=document.createElement("div");w.style.cssText=`
                      position: absolute;
                      width: ${h*2}px;
                      height: ${h*2}px;
                      border-radius: 50%;
                      background: radial-gradient(circle, rgba(${d}, 0.4) 0%, rgba(${d}, 0.2) 30%, transparent 70%);
                      left: ${l-h}px;
                      top: ${m-h}px;
                      pointer-events: none;
                      z-index: 1000;
                    `,E.appendChild(w),I.fromTo(w,{scale:0,opacity:1},{scale:1,opacity:0,duration:.8,ease:"power2.out",onComplete:()=>w.remove()})};E.addEventListener("mousemove",z),E.addEventListener("mouseleave",F),E.addEventListener("click",P),c.onClick&&E.addEventListener("click",c.onClick)},children:[c.image&&e.jsx("img",{src:c.image,alt:c.title,loading:"lazy",decoding:"async",className:"card-image"}),e.jsxs("div",{className:"card-content-overlay",children:[e.jsx("div",{className:"card__header flex justify-between gap-3 mb-2",children:e.jsx("span",{className:"card__label text-xs font-semibold text-cyan-400 uppercase tracking-wider",children:c.label})}),e.jsx("h3",{className:`card__title font-bold ${c.featured?"text-2xl":"text-xl"} mb-2 text-white ${t?"text-clamp-1":""}`,children:c.title}),e.jsx("p",{className:`card__description text-sm leading-6 text-gray-300 ${t?"text-clamp-2":""}`,children:c.description})]})]},y)})})})]})},nt=()=>{const t=Ae(),i=n.useRef(null),r=xe(i,{once:!1,amount:.2}),u=he(),{t:a}=se();n.useEffect(()=>{r&&u.start("visible")},[r,u]);const p=[{color:"#0A0E27",title:"WishShield",description:a("featured.wishshield.desc"),label:a("featured.label.cybersecurity"),featured:!0,image:"/projects/security/futuristic_cybersecurity_shield_icon_with_hexagonal_shape.jpeg",span:{cols:2,rows:2}},{color:"#0B1029",title:"TableTech",description:a("featured.tabletech.desc"),label:a("featured.label.live"),image:"/projects/business/modern_restaurant_technology_visualization_with_prominent_tabletech.jpeg"},{color:"#0C132B",title:"Calendify",description:a("featured.calendify.desc"),label:a("featured.label.personal"),image:"/projects/business/professional_office_management_dashboard_clean_calendar_interface.jpeg"},{color:"#0D152E",title:"WishGuard",description:a("featured.wishguard.desc"),label:a("featured.label.cybersecurity"),span:{cols:2,rows:1},image:"/projects/security/fix_the_letter_b__so_that.png"},{color:"#0E1831",title:"Crypto Bot",description:a("featured.cryptobot.desc"),label:a("featured.label.comingSoon"),image:"/projects/business/futuristic_cryptocurrency_trading_bot_visualization_wb_logo.jpg"},{color:"#0A0E27",title:"Urban Mobility",description:a("featured.urbanmobility.desc"),label:a("featured.label.personal"),image:"/projects/utilities/professional_terminal_interface_with_urban_mobility_text_v2.png"}],b=[{name:a("featured.skill.ai"),level:85,category:a("featured.category.ai"),icon:e.jsx(le,{}),color:"from-purple-400 to-pink-500",note:a("featured.skill.ai.note")},{name:a("featured.skill.react"),level:80,category:a("featured.category.frontend"),icon:e.jsx(Z,{}),color:"from-cyan-400 to-blue-500"},{name:a("featured.skill.typescript"),level:80,category:a("featured.category.frontend"),icon:e.jsx(Z,{}),color:"from-blue-400 to-purple-500"},{name:a("featured.skill.csharp"),level:75,category:a("featured.category.backend"),icon:e.jsx(Z,{}),color:"from-purple-400 to-indigo-500"},{name:a("featured.skill.nodejs"),level:75,category:a("featured.category.backend"),icon:e.jsx(ce,{}),color:"from-green-400 to-emerald-500"},{name:a("featured.skill.python"),level:70,category:a("featured.category.backend"),icon:e.jsx(ce,{}),color:"from-yellow-400 to-orange-500"},{name:a("featured.skill.cybersecurity"),level:40,category:a("featured.category.security"),icon:e.jsx(ke,{}),color:"from-red-400 to-pink-500",note:a("featured.skill.cybersecurity.note")},{name:a("featured.skill.databases"),level:70,category:a("featured.category.database"),icon:e.jsx(Ee,{}),color:"from-indigo-400 to-blue-500"},{name:a("featured.skill.docker"),level:65,category:a("featured.category.devops"),icon:e.jsx(Ce,{}),color:"from-purple-400 to-pink-500"},{name:a("featured.skill.ml"),level:70,category:a("featured.category.ai"),icon:e.jsx(le,{}),color:"from-pink-400 to-rose-500"},{name:a("featured.skill.other"),level:70,category:a("featured.category.tools"),icon:e.jsx(Z,{}),color:"from-teal-400 to-cyan-500"}],N=[...new Set(b.map(d=>d.category))];return e.jsxs("section",{ref:i,className:"featured-projects-skills-section relative min-h-screen pt-20 pb-24 px-6 lg:px-12 overflow-hidden",style:{background:`linear-gradient(180deg,
          #04081E 0%,
          #050B22 10%,
          #060E26 20%,
          #08112A 30%,
          #0A142D 40%,
          #0C1630 50%,
          #0A142D 60%,
          #08112A 70%,
          #091527 80%,
          #0a1527 85%,
          #0a1628 95%,
          #0a1628 100%
        )`},children:[e.jsxs("div",{className:"absolute inset-0",children:[e.jsx("div",{className:"absolute inset-0 opacity-5",style:{backgroundImage:"linear-gradient(rgba(0, 245, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 245, 255, 0.1) 1px, transparent 1px)",backgroundSize:"50px 50px"}}),e.jsx("div",{className:"absolute left-0 top-0 bottom-0 w-1/2 hidden lg:block",style:{background:"linear-gradient(90deg, rgba(0, 184, 212, 0.02) 0%, transparent 100%)"}}),e.jsx("div",{className:"absolute right-0 top-0 bottom-0 w-1/2 hidden lg:block",style:{background:"linear-gradient(270deg, rgba(0, 255, 185, 0.02) 0%, transparent 100%)"}}),e.jsxs("div",{className:"absolute left-1/2 top-[5%] bottom-[5%] w-px transform -translate-x-1/2 z-10 hidden lg:block",children:[e.jsx("div",{className:"absolute inset-0 w-px bg-gradient-to-b from-transparent via-cyan-500/40 to-transparent"}),e.jsx("div",{className:"absolute inset-0 w-[2px] bg-gradient-to-b from-transparent via-cyan-400/25 to-transparent"}),e.jsx("div",{className:"absolute inset-0 w-[4px] bg-gradient-to-b from-transparent via-cyan-400/20 to-transparent blur-sm"}),e.jsx("div",{className:"absolute inset-0 w-[8px] bg-gradient-to-b from-transparent via-cyan-300/15 to-transparent blur-lg"}),e.jsx("div",{className:"absolute top-0 left-1/2 transform -translate-x-1/2",children:e.jsx("div",{className:"w-3 h-3 bg-cyan-500/60 rounded-full blur-sm"})}),e.jsx("div",{className:"absolute bottom-0 left-1/2 transform -translate-x-1/2",children:e.jsx("div",{className:"w-3 h-3 bg-cyan-500/60 rounded-full blur-sm"})})]})]}),e.jsx("div",{className:"container mx-auto max-w-[1600px] relative z-10",children:e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16",children:[e.jsxs(j.div,{initial:{opacity:0,x:-50},animate:{opacity:r?1:0,x:r?0:-50},transition:{duration:.6},className:"space-y-8",children:[e.jsxs("div",{className:"text-left",children:[e.jsx("h2",{className:"text-4xl lg:text-5xl font-bold mb-4 text-[#00F5FF]",style:{textShadow:"0 0 30px rgba(0, 245, 255, 0.5), 0 0 10px rgba(0, 184, 212, 0.7)"},children:a("featured.projects.title")}),e.jsx("p",{className:"text-lg text-gray-400",children:a("featured.projects.description")})]}),e.jsx("div",{className:"w-full",children:e.jsx(ot,{cards:p,textAutoHide:!1,enableStars:!0,enableSpotlight:!0,enableBorderGlow:!0,enableTilt:!0,clickEffect:!0,enableMagnetism:!0,glowColor:"0, 245, 255"})}),e.jsx(j.div,{initial:{opacity:0,y:20},animate:{opacity:r?1:0,y:r?0:20},transition:{delay:.4,duration:.5},children:e.jsxs("button",{type:"button",onClick:()=>t("/portfolio"),className:"group inline-flex items-center gap-3 px-6 py-3 rounded-full font-semibold bg-[linear-gradient(135deg,rgba(0,245,255,0.1)_0%,rgba(0,184,212,0.1)_100%)] border-2 border-[rgba(0,245,255,0.3)] text-[#00F5FF] transition-all duration-300 hover:-translate-y-0.5",style:{boxShadow:"0 0 20px rgba(0, 245, 255, 0.2)"},onMouseEnter:d=>{d.currentTarget.style.boxShadow="0 0 30px rgba(0, 245, 255, 0.4)"},onMouseLeave:d=>{d.currentTarget.style.boxShadow="0 0 20px rgba(0, 245, 255, 0.2)"},children:[a("featured.viewAllProjects"),e.jsx(_e,{className:"w-5 h-5 transition-transform duration-300 group-hover:translate-x-1"})]})})]}),e.jsxs(j.div,{initial:{opacity:0,x:50},animate:{opacity:r?1:0,x:r?0:50},transition:{duration:.6},className:"space-y-8 lg:pl-12",children:[e.jsxs("div",{className:"text-left",children:[e.jsx("h2",{className:"text-4xl lg:text-5xl font-bold mb-4 text-[#00FFB9]",style:{textShadow:"0 0 30px rgba(0, 255, 185, 0.5), 0 0 10px rgba(0, 235, 175, 0.7)"},children:a("featured.skills.title")}),e.jsx("p",{className:"text-lg text-gray-400",children:a("featured.skills.description")})]}),e.jsxs("div",{className:"space-y-6",children:[e.jsx("div",{className:"flex flex-wrap gap-2 mb-6",children:N.map((d,k)=>e.jsx(j.span,{initial:{opacity:0,scale:.9},animate:{opacity:1,scale:1},transition:{delay:k*.1},className:"px-3 py-1 text-xs font-semibold rounded-full bg-slate-800/50 text-cyan-400 border border-cyan-500/20",children:d},d))}),e.jsx("div",{className:"space-y-4",children:b.map((d,k)=>e.jsxs(j.div,{initial:{opacity:0,x:30},animate:{opacity:r?1:0,x:r?0:30},transition:{delay:.1*k,duration:.5},className:"group",children:[e.jsxs("div",{className:"flex items-center justify-between mb-2",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-cyan-400",children:d.icon}),e.jsx("span",{className:"text-white font-medium",children:d.name})]}),e.jsxs("span",{className:"text-cyan-400 font-bold",children:[d.level,"%"]})]}),e.jsx("div",{className:"relative h-2 bg-slate-800/50 rounded-full overflow-hidden",children:e.jsx(j.div,{initial:{width:0},animate:{width:r?`${d.level}%`:0},transition:{delay:.2+k*.1,duration:1,ease:"easeOut"},className:`absolute h-full bg-gradient-to-r ${d.color} rounded-full`,children:e.jsx("div",{className:"absolute inset-0 opacity-50 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.3),transparent)] animate-shimmer"})})}),d.note&&e.jsx("p",{className:"text-xs text-gray-400 italic mt-1 ml-6",children:d.note})]},d.name))}),e.jsxs("div",{className:"grid grid-cols-3 gap-4 mt-8",children:[e.jsxs(j.div,{initial:{opacity:0,y:20},animate:{opacity:r?1:0,y:r?0:20},transition:{delay:.6},className:"text-center p-4 bg-slate-800/30 rounded-lg border border-cyan-500/20",children:[e.jsx("div",{className:"text-2xl font-bold text-cyan-400",children:"8+"}),e.jsx("div",{className:"text-xs text-gray-400",children:a("featured.stats.technologies")})]}),e.jsxs(j.div,{initial:{opacity:0,y:20},animate:{opacity:r?1:0,y:r?0:20},transition:{delay:.7},className:"text-center p-4 bg-slate-800/30 rounded-lg border border-cyan-500/20",children:[e.jsx("div",{className:"text-2xl font-bold text-cyan-400",children:"3+"}),e.jsx("div",{className:"text-xs text-gray-400",children:a("featured.stats.experience")})]}),e.jsxs(j.div,{initial:{opacity:0,y:20},animate:{opacity:r?1:0,y:r?0:20},transition:{delay:.8},className:"text-center p-4 bg-slate-800/30 rounded-lg border border-cyan-500/20",children:[e.jsx("div",{className:"text-2xl font-bold text-cyan-400",children:"20+"}),e.jsx("div",{className:"text-xs text-gray-400",children:a("featured.stats.projects")})]})]})]})]})]})})]})},mt=({isVisible:t=!0})=>(pe.useEffect(()=>(document.documentElement.style.scrollBehavior="smooth",()=>{document.documentElement.style.scrollBehavior="auto"}),[]),e.jsxs("div",{className:"relative","data-page":"home",children:[e.jsx(Te,{}),e.jsx("section",{id:"home",children:e.jsx(De,{isVisible:t})}),e.jsx("section",{id:"about",children:e.jsx(Je,{})}),e.jsx("section",{id:"portfolio",children:e.jsx(nt,{})}),e.jsx("section",{id:"contact",children:e.jsx(Me,{useHomepageStyle:!0})}),e.jsx(Le,{useHomepageStyle:!0})]}));export{mt as default};
