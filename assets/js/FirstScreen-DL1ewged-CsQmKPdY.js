import{R as v,A as c,B as ft}from"./index-BS33OT2M.js";import{j as dt,A as He,b as j}from"./vendor-framer-BcXroMkM-DqFanUI1.js";import{e as mt,i as ht}from"./performanceOptimization-xggZkz5X-TQesra-X.js";var xt=Object.defineProperty,vt=(a,u,l)=>u in a?xt(a,u,{enumerable:!0,configurable:!0,writable:!0,value:l}):a[u]=l,ce=(a,u,l)=>vt(a,typeof u!="symbol"?u+"":u,l);function gt(){return{id:-1,texcoordX:0,texcoordY:0,prevTexcoordX:0,prevTexcoordY:0,deltaX:0,deltaY:0,down:!1,moved:!1,color:{r:0,g:0,b:0}}}function pt({SIM_RESOLUTION:a=128,DYE_RESOLUTION:u=1440,CAPTURE_RESOLUTION:l=512,DENSITY_DISSIPATION:h=3.5,VELOCITY_DISSIPATION:f=2,PRESSURE:s=.1,PRESSURE_ITERATIONS:b=20,CURL:S=3,SPLAT_RADIUS:A=.2,SPLAT_FORCE:g=6e3,SHADING:D=!0,COLOR_UPDATE_SPEED:w=10,BACK_COLOR:V={r:.5,g:0,b:0},TRANSPARENT:Z=!0}){const ie=v.useRef(null),Q=v.useRef(null),[C,_]=v.useState(!1);v.useEffect(()=>{const y=new IntersectionObserver(([G])=>{_(G.isIntersecting)},{threshold:.1});return Q.current&&y.observe(Q.current),()=>y.disconnect()},[]);const F=ht(),J=mt(),ee=F?64:a,Ee=F?512:u,ne=F?10:b,oe=F?!1:D;return v.useEffect(()=>{if(!C||F||J)return;const y=ie.current;if(!y)return;const G=[gt()],N={SIM_RESOLUTION:ee,DYE_RESOLUTION:Ee,DENSITY_DISSIPATION:h,VELOCITY_DISSIPATION:f,PRESSURE:s,PRESSURE_ITERATIONS:ne,CURL:S,SPLAT_RADIUS:A,SPLAT_FORCE:g,SHADING:oe,COLOR_UPDATE_SPEED:w},{gl:t,ext:z}=we(y);if(!t||!z)return;z.supportLinearFiltering||(N.DYE_RESOLUTION=256,N.SHADING=!1);function we(e){const i={alpha:!0,depth:!1,stencil:!1,antialias:!1,preserveDrawingBuffer:!1};let r=e.getContext("webgl2",i);if(r||(r=e.getContext("webgl",i)||e.getContext("experimental-webgl",i)),!r)throw new Error("Unable to initialize WebGL.");const n="drawBuffers"in r;let o=!1,x=null;n?(r.getExtension("EXT_color_buffer_float"),o=!!r.getExtension("OES_texture_float_linear")):(x=r.getExtension("OES_texture_half_float"),o=!!r.getExtension("OES_texture_half_float_linear")),r.clearColor(0,0,0,1);const T=n?r.HALF_FLOAT:x&&x.HALF_FLOAT_OES||0;let O,X,q;return n?(O=K(r,r.RGBA16F,r.RGBA,T),X=K(r,r.RG16F,r.RG,T),q=K(r,r.R16F,r.RED,T)):(O=K(r,r.RGBA,r.RGBA,T),X=K(r,r.RGBA,r.RGBA,T),q=K(r,r.RGBA,r.RGBA,T)),{gl:r,ext:{formatRGBA:O,formatRG:X,formatR:q,halfFloatTexType:T,supportLinearFiltering:o}}}function K(e,i,r,n){if(!Ae(e,i,r,n)){if("drawBuffers"in e){const o=e;switch(i){case o.R16F:return K(o,o.RG16F,o.RG,n);case o.RG16F:return K(o,o.RGBA16F,o.RGBA,n);default:return null}}return null}return{internalFormat:i,format:r}}function Ae(e,i,r,n){const o=e.createTexture();if(!o)return!1;e.bindTexture(e.TEXTURE_2D,o),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,i,4,4,0,r,n,null);const x=e.createFramebuffer();return x?(e.bindFramebuffer(e.FRAMEBUFFER,x),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,o,0),e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE):!1}function De(e){if(!e.length)return 0;let i=0;for(let r=0;r<e.length;r++)i=(i<<5)-i+e.charCodeAt(r),i|=0;return i}function he(e,i){if(!i)return e;let r="";for(const n of i)r+=`#define ${n}
`;return r+e}function U(e,i,r=null){const n=he(i,r),o=t.createShader(e);return o?(t.shaderSource(o,n),t.compileShader(o),t.getShaderParameter(o,t.COMPILE_STATUS),o):null}function ye(e,i){if(!e||!i)return null;const r=t.createProgram();return r?(t.attachShader(r,e),t.attachShader(r,i),t.linkProgram(r),t.getProgramParameter(r,t.LINK_STATUS),r):null}function Re(e){const i={},r=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<r;n++){const o=t.getActiveUniform(e,n);o&&(i[o.name]=t.getUniformLocation(e,o.name))}return i}class Y{constructor(i,r){ce(this,"program"),ce(this,"uniforms"),this.program=ye(i,r),this.uniforms=this.program?Re(this.program):{}}bind(){this.program&&t.useProgram(this.program)}}class _e{constructor(i,r){ce(this,"vertexShader"),ce(this,"fragmentShaderSource"),ce(this,"programs"),ce(this,"activeProgram"),ce(this,"uniforms"),this.vertexShader=i,this.fragmentShaderSource=r,this.programs={},this.activeProgram=null,this.uniforms={}}setKeywords(i){let r=0;for(const o of i)r+=De(o);let n=this.programs[r];if(n==null){const o=U(t.FRAGMENT_SHADER,this.fragmentShaderSource,i);n=ye(this.vertexShader,o),this.programs[r]=n}n!==this.activeProgram&&(n&&(this.uniforms=Re(n)),this.activeProgram=n)}bind(){this.activeProgram&&t.useProgram(this.activeProgram)}}const H=U(t.VERTEX_SHADER,`
      precision highp float;
      attribute vec2 aPosition;
      varying vec2 vUv;
      varying vec2 vL;
      varying vec2 vR;
      varying vec2 vT;
      varying vec2 vB;
      uniform vec2 texelSize;

      void main () {
        vUv = aPosition * 0.5 + 0.5;
        vL = vUv - vec2(texelSize.x, 0.0);
        vR = vUv + vec2(texelSize.x, 0.0);
        vT = vUv + vec2(0.0, texelSize.y);
        vB = vUv - vec2(0.0, texelSize.y);
        gl_Position = vec4(aPosition, 0.0, 1.0);
      }
    `),Fe=U(t.FRAGMENT_SHADER,`
      precision mediump float;
      precision mediump sampler2D;
      varying highp vec2 vUv;
      uniform sampler2D uTexture;

      void main () {
          gl_FragColor = texture2D(uTexture, vUv);
      }
    `),Le=U(t.FRAGMENT_SHADER,`
      precision mediump float;
      precision mediump sampler2D;
      varying highp vec2 vUv;
      uniform sampler2D uTexture;
      uniform float value;

      void main () {
          gl_FragColor = value * texture2D(uTexture, vUv);
      }
    `),m=`
      precision highp float;
      precision highp sampler2D;
      varying vec2 vUv;
      varying vec2 vL;
      varying vec2 vR;
      varying vec2 vT;
      varying vec2 vB;
      uniform sampler2D uTexture;
      uniform sampler2D uDithering;
      uniform vec2 ditherScale;
      uniform vec2 texelSize;

      vec3 linearToGamma (vec3 color) {
          color = max(color, vec3(0));
          return max(1.055 * pow(color, vec3(0.416666667)) - 0.055, vec3(0));
      }

      void main () {
          vec3 c = texture2D(uTexture, vUv).rgb;
          #ifdef SHADING
              vec3 lc = texture2D(uTexture, vL).rgb;
              vec3 rc = texture2D(uTexture, vR).rgb;
              vec3 tc = texture2D(uTexture, vT).rgb;
              vec3 bc = texture2D(uTexture, vB).rgb;

              float dx = length(rc) - length(lc);
              float dy = length(tc) - length(bc);

              vec3 n = normalize(vec3(dx, dy, length(texelSize)));
              vec3 l = vec3(0.0, 0.0, 1.0);

              float diffuse = clamp(dot(n, l) + 0.7, 0.7, 1.0);
              c *= diffuse;
          #endif

          float a = max(c.r, max(c.g, c.b));
          gl_FragColor = vec4(c, a);
      }
    `,E=U(t.FRAGMENT_SHADER,`
      precision highp float;
      precision highp sampler2D;
      varying vec2 vUv;
      uniform sampler2D uTarget;
      uniform float aspectRatio;
      uniform vec3 color;
      uniform vec2 point;
      uniform float radius;

      void main () {
          vec2 p = vUv - point.xy;
          p.x *= aspectRatio;
          vec3 splat = exp(-dot(p, p) / radius) * color;
          vec3 base = texture2D(uTarget, vUv).xyz;
          gl_FragColor = vec4(base + splat, 1.0);
      }
    `),d=U(t.FRAGMENT_SHADER,`
      precision highp float;
      precision highp sampler2D;
      varying vec2 vUv;
      uniform sampler2D uVelocity;
      uniform sampler2D uSource;
      uniform vec2 texelSize;
      uniform vec2 dyeTexelSize;
      uniform float dt;
      uniform float dissipation;

      vec4 bilerp (sampler2D sam, vec2 uv, vec2 tsize) {
          vec2 st = uv / tsize - 0.5;
          vec2 iuv = floor(st);
          vec2 fuv = fract(st);

          vec4 a = texture2D(sam, (iuv + vec2(0.5, 0.5)) * tsize);
          vec4 b = texture2D(sam, (iuv + vec2(1.5, 0.5)) * tsize);
          vec4 c = texture2D(sam, (iuv + vec2(0.5, 1.5)) * tsize);
          vec4 d = texture2D(sam, (iuv + vec2(1.5, 1.5)) * tsize);

          return mix(mix(a, b, fuv.x), mix(c, d, fuv.x), fuv.y);
      }

      void main () {
          #ifdef MANUAL_FILTERING
              vec2 coord = vUv - dt * bilerp(uVelocity, vUv, texelSize).xy * texelSize;
              vec4 result = bilerp(uSource, coord, dyeTexelSize);
          #else
              vec2 coord = vUv - dt * texture2D(uVelocity, vUv).xy * texelSize;
              vec4 result = texture2D(uSource, coord);
          #endif
          float decay = 1.0 + dissipation * dt;
          gl_FragColor = result / decay;
      }
    `,z.supportLinearFiltering?null:["MANUAL_FILTERING"]),R=U(t.FRAGMENT_SHADER,`
      precision mediump float;
      precision mediump sampler2D;
      varying highp vec2 vUv;
      varying highp vec2 vL;
      varying highp vec2 vR;
      varying highp vec2 vT;
      varying highp vec2 vB;
      uniform sampler2D uVelocity;

      void main () {
          float L = texture2D(uVelocity, vL).x;
          float R = texture2D(uVelocity, vR).x;
          float T = texture2D(uVelocity, vT).y;
          float B = texture2D(uVelocity, vB).y;

          vec2 C = texture2D(uVelocity, vUv).xy;
          if (vL.x < 0.0) { L = -C.x; }
          if (vR.x > 1.0) { R = -C.x; }
          if (vT.y > 1.0) { T = -C.y; }
          if (vB.y < 0.0) { B = -C.y; }

          float div = 0.5 * (R - L + T - B);
          gl_FragColor = vec4(div, 0.0, 0.0, 1.0);
      }
    `),I=U(t.FRAGMENT_SHADER,`
      precision mediump float;
      precision mediump sampler2D;
      varying highp vec2 vUv;
      varying highp vec2 vL;
      varying highp vec2 vR;
      varying highp vec2 vT;
      varying highp vec2 vB;
      uniform sampler2D uVelocity;

      void main () {
          float L = texture2D(uVelocity, vL).y;
          float R = texture2D(uVelocity, vR).y;
          float T = texture2D(uVelocity, vT).x;
          float B = texture2D(uVelocity, vB).x;
          float vorticity = R - L - T + B;
          gl_FragColor = vec4(0.5 * vorticity, 0.0, 0.0, 1.0);
      }
    `),P=U(t.FRAGMENT_SHADER,`
      precision highp float;
      precision highp sampler2D;
      varying vec2 vUv;
      varying vec2 vL;
      varying vec2 vR;
      varying vec2 vT;
      varying vec2 vB;
      uniform sampler2D uVelocity;
      uniform sampler2D uCurl;
      uniform float curl;
      uniform float dt;

      void main () {
          float L = texture2D(uCurl, vL).x;
          float R = texture2D(uCurl, vR).x;
          float T = texture2D(uCurl, vT).x;
          float B = texture2D(uCurl, vB).x;
          float C = texture2D(uCurl, vUv).x;

          vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
          force /= length(force) + 0.0001;
          force *= curl * C;
          force.y *= -1.0;

          vec2 velocity = texture2D(uVelocity, vUv).xy;
          velocity += force * dt;
          velocity = min(max(velocity, -1000.0), 1000.0);
          gl_FragColor = vec4(velocity, 0.0, 1.0);
      }
    `),ae=U(t.FRAGMENT_SHADER,`
      precision mediump float;
      precision mediump sampler2D;
      varying highp vec2 vUv;
      varying highp vec2 vL;
      varying highp vec2 vR;
      varying highp vec2 vT;
      varying highp vec2 vB;
      uniform sampler2D uPressure;
      uniform sampler2D uDivergence;

      void main () {
          float L = texture2D(uPressure, vL).x;
          float R = texture2D(uPressure, vR).x;
          float T = texture2D(uPressure, vT).x;
          float B = texture2D(uPressure, vB).x;
          float C = texture2D(uPressure, vUv).x;
          float divergence = texture2D(uDivergence, vUv).x;
          float pressure = (L + R + B + T - divergence) * 0.25;
          gl_FragColor = vec4(pressure, 0.0, 0.0, 1.0);
      }
    `),Ne=U(t.FRAGMENT_SHADER,`
      precision mediump float;
      precision mediump sampler2D;
      varying highp vec2 vUv;
      varying highp vec2 vL;
      varying highp vec2 vR;
      varying highp vec2 vT;
      varying highp vec2 vB;
      uniform sampler2D uPressure;
      uniform sampler2D uVelocity;

      void main () {
          float L = texture2D(uPressure, vL).x;
          float R = texture2D(uPressure, vR).x;
          float T = texture2D(uPressure, vT).x;
          float B = texture2D(uPressure, vB).x;
          vec2 velocity = texture2D(uVelocity, vUv).xy;
          velocity.xy -= vec2(R - L, T - B);
          gl_FragColor = vec4(velocity, 0.0, 1.0);
      }
    `),$=(()=>{const e=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,e),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),t.STATIC_DRAW);const i=t.createBuffer();return t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,i),t.bufferData(t.ELEMENT_ARRAY_BUFFER,new Uint16Array([0,1,2,0,2,3]),t.STATIC_DRAW),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0),t.enableVertexAttribArray(0),(r,n=!1)=>{t&&(r?(t.viewport(0,0,r.width,r.height),t.bindFramebuffer(t.FRAMEBUFFER,r.fbo)):(t.viewport(0,0,t.drawingBufferWidth,t.drawingBufferHeight),t.bindFramebuffer(t.FRAMEBUFFER,null)),n&&(t.clearColor(0,0,0,1),t.clear(t.COLOR_BUFFER_BIT)),t.drawElements(t.TRIANGLES,6,t.UNSIGNED_SHORT,0))}})();let k,p,Ie,Ue,te;const Pe=new Y(H,Fe),xe=new Y(H,Le),M=new Y(H,E),L=new Y(H,d),ve=new Y(H,R),ge=new Y(H,I),W=new Y(H,P),se=new Y(H,ae),le=new Y(H,Ne),fe=new _e(H,m);function de(e,i,r,n,o,x){t.activeTexture(t.TEXTURE0);const T=t.createTexture();t.bindTexture(t.TEXTURE_2D,T),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,x),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,x),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texImage2D(t.TEXTURE_2D,0,r,e,i,0,n,o,null);const O=t.createFramebuffer();t.bindFramebuffer(t.FRAMEBUFFER,O),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,T,0),t.viewport(0,0,e,i),t.clear(t.COLOR_BUFFER_BIT);const X=1/e,q=1/i;return{texture:T,fbo:O,width:e,height:i,texelSizeX:X,texelSizeY:q,attach(me){return t.activeTexture(t.TEXTURE0+me),t.bindTexture(t.TEXTURE_2D,T),me}}}function Me(e,i,r,n,o,x){const T=de(e,i,r,n,o,x),O=de(e,i,r,n,o,x);return{width:e,height:i,texelSizeX:T.texelSizeX,texelSizeY:T.texelSizeY,read:T,write:O,swap(){const X=this.read;this.read=this.write,this.write=X}}}function We(e,i,r,n,o,x,T){const O=de(i,r,n,o,x,T);return Pe.bind(),Pe.uniforms.uTexture&&t.uniform1i(Pe.uniforms.uTexture,e.attach(0)),$(O,!1),O}function Oe(e,i,r,n,o,x,T){return e.width===i&&e.height===r||(e.read=We(e.read,i,r,n,o,x,T),e.write=de(i,r,n,o,x,T),e.width=i,e.height=r,e.texelSizeX=1/i,e.texelSizeY=1/r),e}function Xe(){const e=je(N.SIM_RESOLUTION),i=je(N.DYE_RESOLUTION),r=z.halfFloatTexType,n=z.formatRGBA,o=z.formatRG,x=z.formatR,T=z.supportLinearFiltering?t.LINEAR:t.NEAREST;t.disable(t.BLEND),k?k=Oe(k,i.width,i.height,n.internalFormat,n.format,r,T):k=Me(i.width,i.height,n.internalFormat,n.format,r,T),p?p=Oe(p,e.width,e.height,o.internalFormat,o.format,r,T):p=Me(e.width,e.height,o.internalFormat,o.format,r,T),Ie=de(e.width,e.height,x.internalFormat,x.format,r,t.NEAREST),Ue=de(e.width,e.height,x.internalFormat,x.format,r,t.NEAREST),te=Me(e.width,e.height,x.internalFormat,x.format,r,t.NEAREST)}function Ke(){const e=[];N.SHADING&&e.push("SHADING"),fe.setKeywords(e)}function je(e){const i=t.drawingBufferWidth,r=t.drawingBufferHeight,n=i/r,o=n<1?1/n:n,x=Math.round(e),T=Math.round(e*o);return i>r?{width:T,height:x}:{width:x,height:T}}function B(e){const i=window.devicePixelRatio||1;return Math.floor(e*i)}Ke(),Xe();let Ge=Date.now(),be=0;function Ce(){const e=Ze();Je()&&Xe(),qe(e),Qe(),et(e),tt(null),requestAnimationFrame(Ce)}function Ze(){const e=Date.now();let i=(e-Ge)/1e3;return i=Math.min(i,.016666),Ge=e,i}function Je(){const e=B(y.clientWidth),i=B(y.clientHeight);return y.width!==e||y.height!==i?(y.width=e,y.height=i,!0):!1}function qe(e){be+=e*N.COLOR_UPDATE_SPEED,be>=1&&(be=ut(be,0,1),G.forEach(i=>{i.color=Se()}))}function Qe(){for(const e of G)e.moved&&(e.moved=!1,it(e))}function et(e){t.disable(t.BLEND),ge.bind(),ge.uniforms.texelSize&&t.uniform2f(ge.uniforms.texelSize,p.texelSizeX,p.texelSizeY),ge.uniforms.uVelocity&&t.uniform1i(ge.uniforms.uVelocity,p.read.attach(0)),$(Ue),W.bind(),W.uniforms.texelSize&&t.uniform2f(W.uniforms.texelSize,p.texelSizeX,p.texelSizeY),W.uniforms.uVelocity&&t.uniform1i(W.uniforms.uVelocity,p.read.attach(0)),W.uniforms.uCurl&&t.uniform1i(W.uniforms.uCurl,Ue.attach(1)),W.uniforms.curl&&t.uniform1f(W.uniforms.curl,N.CURL),W.uniforms.dt&&t.uniform1f(W.uniforms.dt,e),$(p.write),p.swap(),ve.bind(),ve.uniforms.texelSize&&t.uniform2f(ve.uniforms.texelSize,p.texelSizeX,p.texelSizeY),ve.uniforms.uVelocity&&t.uniform1i(ve.uniforms.uVelocity,p.read.attach(0)),$(Ie),xe.bind(),xe.uniforms.uTexture&&t.uniform1i(xe.uniforms.uTexture,te.read.attach(0)),xe.uniforms.value&&t.uniform1f(xe.uniforms.value,N.PRESSURE),$(te.write),te.swap(),se.bind(),se.uniforms.texelSize&&t.uniform2f(se.uniforms.texelSize,p.texelSizeX,p.texelSizeY),se.uniforms.uDivergence&&t.uniform1i(se.uniforms.uDivergence,Ie.attach(0));for(let r=0;r<N.PRESSURE_ITERATIONS;r++)se.uniforms.uPressure&&t.uniform1i(se.uniforms.uPressure,te.read.attach(1)),$(te.write),te.swap();le.bind(),le.uniforms.texelSize&&t.uniform2f(le.uniforms.texelSize,p.texelSizeX,p.texelSizeY),le.uniforms.uPressure&&t.uniform1i(le.uniforms.uPressure,te.read.attach(0)),le.uniforms.uVelocity&&t.uniform1i(le.uniforms.uVelocity,p.read.attach(1)),$(p.write),p.swap(),L.bind(),L.uniforms.texelSize&&t.uniform2f(L.uniforms.texelSize,p.texelSizeX,p.texelSizeY),!z.supportLinearFiltering&&L.uniforms.dyeTexelSize&&t.uniform2f(L.uniforms.dyeTexelSize,p.texelSizeX,p.texelSizeY);const i=p.read.attach(0);L.uniforms.uVelocity&&t.uniform1i(L.uniforms.uVelocity,i),L.uniforms.uSource&&t.uniform1i(L.uniforms.uSource,i),L.uniforms.dt&&t.uniform1f(L.uniforms.dt,e),L.uniforms.dissipation&&t.uniform1f(L.uniforms.dissipation,N.VELOCITY_DISSIPATION),$(p.write),p.swap(),!z.supportLinearFiltering&&L.uniforms.dyeTexelSize&&t.uniform2f(L.uniforms.dyeTexelSize,k.texelSizeX,k.texelSizeY),L.uniforms.uVelocity&&t.uniform1i(L.uniforms.uVelocity,p.read.attach(0)),L.uniforms.uSource&&t.uniform1i(L.uniforms.uSource,k.read.attach(1)),L.uniforms.dissipation&&t.uniform1f(L.uniforms.dissipation,N.DENSITY_DISSIPATION),$(k.write),k.swap()}function tt(e){t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),t.enable(t.BLEND),rt(e)}function rt(e){const i=t.drawingBufferWidth,r=t.drawingBufferHeight;fe.bind(),N.SHADING&&fe.uniforms.texelSize&&t.uniform2f(fe.uniforms.texelSize,1/i,1/r),fe.uniforms.uTexture&&t.uniform1i(fe.uniforms.uTexture,k.read.attach(0)),$(e,!1)}function it(e){const i=e.deltaX*N.SPLAT_FORCE,r=e.deltaY*N.SPLAT_FORCE;Ye(e.texcoordX,e.texcoordY,i,r,e.color)}function nt(e){const i=Se();i.r*=10,i.g*=10,i.b*=10;const r=10*(Math.random()-.5),n=30*(Math.random()-.5);Ye(e.texcoordX,e.texcoordY,r,n,i)}function Ye(e,i,r,n,o){M.bind(),M.uniforms.uTarget&&t.uniform1i(M.uniforms.uTarget,p.read.attach(0)),M.uniforms.aspectRatio&&t.uniform1f(M.uniforms.aspectRatio,y.width/y.height),M.uniforms.point&&t.uniform2f(M.uniforms.point,e,i),M.uniforms.color&&t.uniform3f(M.uniforms.color,r,n,0),M.uniforms.radius&&t.uniform1f(M.uniforms.radius,ot(N.SPLAT_RADIUS/100)),$(p.write),p.swap(),M.uniforms.uTarget&&t.uniform1i(M.uniforms.uTarget,k.read.attach(0)),M.uniforms.color&&t.uniform3f(M.uniforms.color,o.r,o.g,o.b),$(k.write),k.swap()}function ot(e){const i=y.width/y.height;return i>1&&(e*=i),e}function ze(e,i,r,n){e.id=i,e.down=!0,e.moved=!1,e.texcoordX=r/y.width,e.texcoordY=1-n/y.height,e.prevTexcoordX=e.texcoordX,e.prevTexcoordY=e.texcoordY,e.deltaX=0,e.deltaY=0,e.color=Se()}function Be(e,i,r,n){e.prevTexcoordX=e.texcoordX,e.prevTexcoordY=e.texcoordY,e.texcoordX=i/y.width,e.texcoordY=1-r/y.height,e.deltaX=st(e.texcoordX-e.prevTexcoordX),e.deltaY=lt(e.texcoordY-e.prevTexcoordY),e.moved=Math.abs(e.deltaX)>0||Math.abs(e.deltaY)>0,e.color=n}function at(e){e.down=!1}function st(e){const i=y.width/y.height;return i<1&&(e*=i),e}function lt(e){const i=y.width/y.height;return i>1&&(e/=i),e}function Se(){const e=ct(Math.random(),1,1);return e.r*=.15,e.g*=.15,e.b*=.15,e}function ct(e,i,r){let n=0,o=0,x=0;const T=Math.floor(e*6),O=e*6-T,X=r*(1-i),q=r*(1-O*i),me=r*(1-(1-O)*i);switch(T%6){case 0:n=r,o=me,x=X;break;case 1:n=q,o=r,x=X;break;case 2:n=X,o=r,x=me;break;case 3:n=X,o=q,x=r;break;case 4:n=me,o=X,x=r;break;case 5:n=r,o=X,x=q;break}return{r:n,g:o,b:x}}function ut(e,i,r){const n=r-i;return(e-i)%n+i}window.addEventListener("mousedown",e=>{const i=G[0],r=B(e.clientX),n=B(e.clientY);ze(i,-1,r,n),nt(i)});function ke(e){const i=G[0],r=B(e.clientX),n=B(e.clientY),o=Se();Ce(),Be(i,r,n,o),document.body.removeEventListener("mousemove",ke)}document.body.addEventListener("mousemove",ke),window.addEventListener("mousemove",e=>{const i=G[0],r=B(e.clientX),n=B(e.clientY),o=i.color;Be(i,r,n,o)});function Ve(e){const i=e.targetTouches,r=G[0];for(let n=0;n<i.length;n++){const o=B(i[n].clientX),x=B(i[n].clientY);Ce(),ze(r,i[n].identifier,o,x)}document.body.removeEventListener("touchstart",Ve)}document.body.addEventListener("touchstart",Ve),window.addEventListener("touchstart",e=>{const i=e.targetTouches,r=G[0];for(let n=0;n<i.length;n++){const o=B(i[n].clientX),x=B(i[n].clientY);ze(r,i[n].identifier,o,x)}},!1),window.addEventListener("touchmove",e=>{const i=e.targetTouches,r=G[0];for(let n=0;n<i.length;n++){const o=B(i[n].clientX),x=B(i[n].clientY);Be(r,o,x,r.color)}},!1),window.addEventListener("touchend",e=>{const i=e.changedTouches,r=G[0];for(let n=0;n<i.length;n++)at(r)})},[C,F,J,ee,Ee,l,h,f,s,ne,S,A,g,oe,w,V,Z]),F||J?null:c.jsx("div",{ref:Q,className:"fixed top-0 left-0 z-50 pointer-events-none w-full h-full",children:c.jsx("canvas",{ref:ie,id:"fluid",className:"w-screen h-screen block"})})}const Tt=ft.memo(pt),pe={xs:320,sm:640,md:768,lg:1024,xl:1280,"2xl":1536,"3xl":1920,"4xl":2560};function Et(a){const[u,l]=v.useState(!1),h=v.useRef(null);return v.useEffect(()=>{if(typeof window>"u")return;const f=window.matchMedia(a);h.current=f,l(f.matches);const s=b=>{l(b.matches)};return f.addEventListener?f.addEventListener("change",s):f.addListener(s),()=>{f.removeEventListener?f.removeEventListener("change",s):f.removeListener(s)}},[a]),u}function Te(){const[a,u]=v.useState(()=>{if(typeof window>"u")return{category:"desktop",breakpoint:"lg",width:1024,height:768,orientation:"landscape",pixelRatio:1,isTouch:!1,isRetina:!1,isMobile:!1,isTablet:!1,isDesktop:!0,hasHover:!0,prefersReducedMotion:!1,colorScheme:"dark",canHover:!0,pointerAccuracy:"fine"};const h=window.innerWidth,f=window.innerHeight;return $e(h,f)}),l=v.useCallback(()=>{if(typeof window>"u")return;const h=window.innerWidth,f=window.innerHeight;u($e(h,f))},[]);return v.useEffect(()=>{if(typeof window>"u")return;let h;const f=()=>{clearTimeout(h),h=setTimeout(l,16)};window.addEventListener("resize",f,{passive:!0}),window.addEventListener("orientationchange",f,{passive:!0});const s=window.matchMedia("(prefers-color-scheme: dark)");return s.addEventListener("change",f),()=>{clearTimeout(h),window.removeEventListener("resize",f),window.removeEventListener("orientationchange",f),s.removeEventListener("change",f)}},[l]),a}function ue(a){const{breakpoint:u}=Te();return v.useMemo(()=>{if(typeof a!="object"||a===null)return a;const l=a,h=Object.keys(pe),f=h.indexOf(u);for(let s=f;s>=0;s--){const b=h[s];if(l[b]!==void 0)return l[b]}for(const s of h)if(l[s]!==void 0)return l[s]},[a,u])}function wt(){return Et("(prefers-reduced-motion: reduce)")}function $e(a,u){const l=typeof window<"u"&&window.devicePixelRatio||1,h=a>u?"landscape":"portrait",f=yt(a),s=Rt(a),b=typeof window<"u"&&("ontouchstart"in window||navigator.maxTouchPoints>0),S=l>=2,A=typeof window<"u"&&window.matchMedia("(hover: hover)").matches,g=typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,D=typeof window<"u"&&window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light",w=typeof window<"u"&&window.matchMedia("(hover: hover) and (pointer: fine)").matches,V=typeof window<"u"&&window.matchMedia("(pointer: coarse)").matches?"coarse":"fine";return{category:s,breakpoint:f,width:a,height:u,orientation:h,pixelRatio:l,isTouch:b,isRetina:S,isMobile:s==="mobile",isTablet:s==="tablet",isDesktop:s==="desktop"||s==="ultrawide",hasHover:A,prefersReducedMotion:g,colorScheme:D,canHover:w,pointerAccuracy:V}}function yt(a){const u=Object.entries(pe).reverse();for(const[l,h]of u)if(a>=h)return l;return"xs"}function Rt(a){return a>=pe["3xl"]?"ultrawide":a>=pe.lg?"desktop":a>=pe.sm?"tablet":"mobile"}const bt=({glitchColors:a=["#2b4539","#61dca3","#61b3dc"],glitchSpeed:u=40,centerVignette:l=!1,outerVignette:h=!0,smooth:f=!0,onComplete:s,duration:b=0,className:S=""})=>{const A=v.useRef(null),g=v.useRef(null),D=v.useRef(null),w=v.useRef([]),V=v.useRef({columns:0,rows:0}),Z=v.useRef(null),ie=v.useRef(Date.now()),Q=v.useRef(Date.now()),C=v.useRef(!1),{isMobile:_,isTablet:F,prefersReducedMotion:J}=Te(),ee=wt(),Ee=_?12:F?14:16,ne=_?8:F?9:10,oe=_?16:F?18:20,y=J||ee?u*3:_?u*1.2:u,G=_?.05:F?.06:.07,N=["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","!","@","#","$","&","*","(",")","-","_","+","=","/","[","]","{","}",";",":","<",">",",","0","1","2","3","4","5","6","7","8","9"],t=()=>N[Math.floor(Math.random()*N.length)],z=()=>a[Math.floor(Math.random()*a.length)],we=m=>{const E=/^#?([a-f\d])([a-f\d])([a-f\d])$/i;m=m.replace(E,(R,I,P)=>R+R+I+I+P+P);const d=/^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(m);return d?{r:parseInt(d[1],16),g:parseInt(d[2],16),b:parseInt(d[3],16)}:null},K=(m,E,d)=>{const R={r:Math.round(m.r+(E.r-m.r)*d),g:Math.round(m.g+(E.g-m.g)*d),b:Math.round(m.b+(E.b-m.b)*d)};return`rgb(${R.r}, ${R.g}, ${R.b})`},Ae=(m,E)=>{const d=Math.ceil(m/ne),R=Math.ceil(E/oe);return{columns:d,rows:R}},De=(m,E)=>{V.current={columns:m,rows:E};const d=m*E;w.current=Array.from({length:d},()=>({char:t(),color:z(),targetColor:z(),colorProgress:1}))},he=()=>{const m=A.current,E=g.current;if(!m||!E||C.current)return;E.parentElement&&(E.style.width="100%",E.style.height="100%");const d=E.getBoundingClientRect(),R=d.width,I=d.height;if(R===0||I===0){setTimeout(()=>{C.current||he()},50);return}const P=_?Math.min(window.devicePixelRatio||1,2):window.devicePixelRatio||1;m.width=R*P,m.height=I*P,m.style.width=`${R}px`,m.style.height=`${I}px`,Z.current&&Z.current.setTransform(P,0,0,P,0,0);const{columns:ae,rows:Ne}=Ae(R,I);De(ae,Ne),U()},U=()=>{if(!Z.current||w.current.length===0||C.current)return;const m=Z.current;if(!A.current)return;const E=g.current;if(!E)return;const d=E.getBoundingClientRect();m.fillStyle="#000000",m.fillRect(0,0,d.width,d.height),m.font=`${Ee}px monospace`,m.textBaseline="top",w.current.forEach((R,I)=>{const P=I%V.current.columns*ne,ae=Math.floor(I/V.current.columns)*oe;P>=-ne&&P<=d.width+ne&&ae>=-oe&&ae<=d.height+oe&&(m.fillStyle=R.color,m.fillText(R.char,P,ae))})},ye=()=>{if(!w.current||w.current.length===0||C.current)return;const m=Math.max(1,Math.floor(w.current.length*G));for(let E=0;E<m;E++){const d=Math.floor(Math.random()*w.current.length);w.current[d]&&(Math.random()>.4&&(w.current[d].char=t()),Math.random()>.5&&(w.current[d].targetColor=z()),!f||J||ee?(w.current[d].color=w.current[d].targetColor,w.current[d].colorProgress=1):w.current[d].colorProgress=0)}},Re=()=>{if(J||ee)return;let m=!1;const E=_?.15:.12;w.current.forEach(d=>{if(d.colorProgress<1){d.colorProgress+=E,d.colorProgress>1&&(d.colorProgress=1);const R=we(d.color),I=we(d.targetColor);R&&I&&(d.color=K(R,I,d.colorProgress),m=!0)}}),m&&U()},Y=()=>{if(C.current)return;const m=Date.now();if(b>0&&m-Q.current>=b){D.current&&cancelAnimationFrame(D.current),s?.();return}m-ie.current>=y&&(ye(),U(),ie.current=m),f&&!J&&!ee&&Re(),D.current=requestAnimationFrame(Y)};v.useEffect(()=>{const m=A.current;if(!m)return;C.current=!1,Z.current=m.getContext("2d",{alpha:!1,willReadFrequently:!1,desynchronized:!_}),Q.current=Date.now(),setTimeout(()=>{C.current||(he(),Y())},10);let E;const d=()=>{clearTimeout(E),E=setTimeout(()=>{C.current||(D.current&&cancelAnimationFrame(D.current),he(),Y())},100)};let R=null;return"ResizeObserver"in window&&g.current&&(R=new ResizeObserver(I=>{for(const P of I)if(P.target===g.current){d();break}}),R.observe(g.current)),window.addEventListener("resize",d),()=>{C.current=!0,D.current&&cancelAnimationFrame(D.current),window.removeEventListener("resize",d),R&&R.disconnect(),clearTimeout(E)}},[y,f,b,s,_,J,ee]);const _e={position:"absolute",top:0,left:0,width:"100%",height:"100%",backgroundColor:"#000000",overflow:"hidden",willChange:"transform",transform:"translateZ(0)",backfaceVisibility:"hidden"},H={position:"absolute",top:0,left:0,width:"100%",height:"100%",display:"block",backgroundColor:"#000000",willChange:"transform",transform:"translateZ(0)",imageRendering:"auto"},Fe={position:"absolute",top:0,left:0,width:"100%",height:"100%",pointerEvents:"none",background:"radial-gradient(circle, rgba(0,0,0,0) 60%, rgba(0,0,0,1) 100%)",opacity:_?.7:1},Le={position:"absolute",top:0,left:0,width:"100%",height:"100%",pointerEvents:"none",background:"radial-gradient(circle, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 60%)",opacity:_?.6:.8};return c.jsxs("div",{ref:g,style:_e,className:S,children:[c.jsx("canvas",{ref:A,style:H}),h&&c.jsx("div",{style:Fe}),l&&c.jsx("div",{style:Le})]})},re={particleCounts:{xs:15,sm:20,md:25,lg:30,xl:35,"2xl":40,"3xl":45,"4xl":50},animationSpeeds:{xs:120,sm:100,md:90,lg:80,xl:70,"2xl":60,"3xl":50,"4xl":40},buttonSizes:{normal:{xs:{width:"280px",height:"50px"},sm:{width:"320px",height:"55px"},md:{width:"360px",height:"60px"},lg:{width:"400px",height:"60px"},xl:{width:"420px",height:"65px"},"2xl":{width:"450px",height:"70px"},"3xl":{width:"480px",height:"75px"},"4xl":{width:"520px",height:"80px"}},expanded:{xs:{width:"300px",height:"120px"},sm:{width:"380px",height:"140px"},md:{width:"450px",height:"160px"},lg:{width:"550px",height:"220px"},xl:{width:"600px",height:"240px"},"2xl":{width:"650px",height:"260px"},"3xl":{width:"700px",height:"280px"},"4xl":{width:"750px",height:"300px"}}},textSizes:{title:{xs:"text-5xl",sm:"text-4xl",md:"text-5xl",lg:"text-6xl",xl:"text-7xl","2xl":"text-8xl","3xl":"text-9xl","4xl":"text-[8rem]"},subtitle:{xs:"text-sm",sm:"text-base",md:"text-lg",lg:"text-xl",xl:"text-2xl","2xl":"text-3xl","3xl":"text-4xl","4xl":"text-5xl"},button:{xs:"text-xl",sm:"text-base",md:"text-lg",lg:"text-xl",xl:"text-xl","2xl":"text-2xl","3xl":"text-3xl","4xl":"text-4xl"}},spacing:{xs:{container:16,elements:24},sm:{container:20,elements:32},md:{container:24,elements:40},lg:{container:32,elements:48},xl:{container:40,elements:56},"2xl":{container:48,elements:64},"3xl":{container:56,elements:72},"4xl":{container:64,elements:80}}},St=({text:a,delay:u=0,className:l=""})=>{const[h,f]=v.useState(0),s=Te()?.prefersReducedMotion,b=ue(re.animationSpeeds),S=ue(re.textSizes.title);return v.useEffect(()=>{const A=s?b*2:b,g=setInterval(()=>{f(D=>D<a.length?D+1:(clearInterval(g),D))},A);return()=>clearInterval(g)},[a,b,s]),c.jsx(j.h1,{className:`${S} font-bold tracking-tight ${l}`,initial:{opacity:0},animate:{opacity:1},transition:{duration:s?.3:.5,delay:s?0:u},children:a.split("").map((A,g)=>c.jsx(j.span,{className:"bg-gradient-to-r from-emerald-200 via-teal-200 to-cyan-200 bg-clip-text text-transparent inline-block",initial:{opacity:0,y:s?0:50,scale:s?1:.3,filter:"blur(5px)",rotateX:s?0:-90},animate:g<h?{opacity:1,y:0,scale:1,filter:"blur(0px)",rotateX:0}:{},transition:{duration:s?.3:.8,ease:s?"easeOut":[.23,1,.32,1],type:"tween",filter:{type:"tween"}},style:{textShadow:g<h?"0 0 20px rgba(16,185,129,0.5)":"none"},children:A===" "?" ":A},g))})},At=({onComplete:a})=>{const[u,l]=v.useState(""),h="ACCESS GRANTED",f=ue(re.textSizes.button);return v.useEffect(()=>{let s=0;const b=60;let S=!1;const A=setInterval(()=>{s<=h.length?(l(h.slice(0,s)),s++):(clearInterval(A),!S&&a&&(S=!0,setTimeout(()=>{a()},800)))},b);return()=>{clearInterval(A)}},[a,h]),c.jsx("div",{className:"flex items-center justify-center w-full h-full bg-black/70 backdrop-blur-sm rounded-3xl border border-blue-500/30",children:c.jsx("div",{className:`font-mono ${f} font-bold text-center`,children:c.jsxs("span",{className:"text-blue-400 access-granted-glow",children:[u,c.jsx("span",{className:"inline-block w-0.5 h-6 bg-blue-400 ml-1 animate-pulse"})]})})})},Dt=({text:a,delay:u=0,speed:l=50,className:h=""})=>{const[f,s]=v.useState(""),[b,S]=v.useState(!0),{prefersReducedMotion:A}=Te();return v.useEffect(()=>{const g=A?l/2:l,D=setTimeout(()=>{let w=0;const V=setInterval(()=>{w<=a.length?(s(a.slice(0,w)),w++):(clearInterval(V),S(!1))},g);return()=>clearInterval(V)},u);return()=>clearTimeout(D)},[a,u,l,A]),c.jsxs("span",{className:h,children:[f,b&&c.jsx("span",{className:"animate-pulse",children:"|"})]})},_t=()=>{const a=v.useRef(null);return v.useEffect(()=>{const u=a.current;if(!u)return;const l=u.getContext("2d");if(!l)return;const h=()=>{u.width=window.innerWidth,u.height=window.innerHeight};h(),window.addEventListener("resize",h);const f="ABCDEFGHIJKLMNOPQRSTUVWXYZ123456789@#$%^&*()*&^%+-/~{[|`]}".split(""),s=14,b=u.width/s,S=[];for(let g=0;g<b;g++)S[g]=1;const A=setInterval(()=>{l.fillStyle="rgba(0, 0, 0, 0.04)",l.fillRect(0,0,u.width,u.height),l.fillStyle="#0F4",l.font=s+"px monospace";for(let g=0;g<S.length;g++){const D=f[Math.floor(Math.random()*f.length)];l.fillStyle=`rgba(0, 255, 70, ${Math.random()*.5+.5})`,l.fillText(D,g*s,S[g]*s),S[g]*s>u.height&&Math.random()>.975&&(S[g]=0),S[g]++}},35);return()=>{clearInterval(A),window.removeEventListener("resize",h)}},[]),c.jsx("canvas",{ref:a,className:"absolute inset-0 opacity-20 pointer-events-none"})},Ft=({isActive:a=!0})=>{const u=ue(re.particleCounts);return c.jsx("div",{className:"absolute inset-0 overflow-hidden pointer-events-none",children:Array.from({length:u}).map((l,h)=>c.jsx(j.div,{className:"absolute w-1 h-1 bg-emerald-400/30 rounded-full",style:{left:`${Math.random()*100}%`,top:`${Math.random()*100}%`},animate:a?{x:[0,Math.random()*200-100],y:[0,Math.random()*200-100],opacity:[0,1,0],scale:[0,1,0]}:{},transition:{duration:Math.random()*4+2,repeat:Number.POSITIVE_INFINITY,ease:"easeInOut",delay:Math.random()*2}},h))})},Ut=()=>{const[a,u]=v.useState(!1),[l,h]=v.useState("normal"),[f,s]=v.useState(!1),b=dt(),S=v.useRef([]),{isTablet:A}=Te(),g=ue(re.textSizes.subtitle),D=ue(re.textSizes.button),w=ue(re.spacing);v.useEffect(()=>{document.body.style.backgroundColor="#0f172a",document.body.style.overflow="hidden",document.body.style.height="100vh",document.documentElement.style.setProperty("--container-padding",`${w.container}px`);const _=setTimeout(()=>{u(!0)},500);return S.current.push(_),()=>{S.current.forEach(F=>clearTimeout(F)),S.current=[],document.body.style.overflow="unset",document.body.style.height="auto",document.documentElement.style.removeProperty("--container-padding")}},[w.container]);const V=v.useCallback(()=>{if(f)return;s(!0),h("expanded");const _=setTimeout(()=>h("glitch"),800);S.current.push(_)},[f]),Z=v.useCallback(()=>{h("access")},[]),ie=v.useCallback(()=>{sessionStorage.setItem("hasVisitedSite","true"),b("/home")},[b]),Q=()=>{const _=A?"md":"lg",F=re.buttonSizes;switch(l){case"expanded":case"glitch":case"access":return F.expanded[_]||F.expanded.lg;default:return F.normal[_]||F.normal.lg}},C=()=>{switch(l){case"expanded":case"glitch":case"access":return 1;default:return 1}};return c.jsxs("div",{className:"relative min-h-screen bg-slate-900",children:[c.jsx(Tt,{}),c.jsx("div",{className:"fixed inset-0 bg-slate-900 z-0"}),c.jsx(He,{mode:"wait",children:c.jsxs(j.div,{className:"min-h-screen relative overflow-hidden z-10",initial:{opacity:0},animate:{opacity:1},exit:{opacity:0,scale:.9,filter:"blur(5px)"},transition:{duration:1,ease:[.23,1,.32,1]},children:[c.jsx("div",{className:"absolute inset-0 bg-gradient-to-br from-slate-900 via-emerald-900 to-slate-900"}),c.jsx(_t,{}),!A&&c.jsx(Ft,{isActive:!0}),c.jsx("div",{className:"relative z-20 flex flex-col items-center justify-center min-h-screen dynamic-container-padding",children:a&&c.jsxs(c.Fragment,{children:[c.jsx(j.div,{className:"text-center mb-8",initial:{opacity:0,y:50},animate:{opacity:1,y:0},transition:{duration:.8,delay:.2},children:c.jsx(St,{text:"WISHANT BHAJAN",delay:0})}),c.jsx(j.div,{className:"text-center mb-12",initial:{opacity:0,y:40},animate:{opacity:1,y:0},transition:{duration:.8,delay:.6},children:c.jsx("div",{className:`${g} font-normal tracking-wide`,children:c.jsx(Dt,{text:"Full Stack Developer",delay:1200,speed:100,className:"text-emerald-200/90 font-sans typing-text-container"})})}),c.jsx(j.div,{className:"text-center",initial:{opacity:0,y:60},animate:{opacity:1,y:0},transition:{duration:.8,delay:1},children:c.jsxs(j.button,{onClick:V,className:`relative overflow-hidden group bg-gradient-to-r from-emerald-500/30 via-teal-500/25 to-cyan-500/30 backdrop-blur-xl border-2 border-emerald-400/50 rounded-3xl font-bold transition-all duration-500 shadow-2xl ${D} px-8 py-4`,animate:{...Q(),scale:C()},transition:{duration:.8,ease:[.23,1,.32,1]},whileHover:f?{}:{scale:1.1,y:-10,boxShadow:"0 25px 50px rgba(16,185,129,0.4)",borderColor:"rgba(16,185,129,0.8)"},whileTap:f?{}:{scale:.95},disabled:f,children:[c.jsxs(He,{children:[l==="normal"&&c.jsx(j.div,{className:"relative z-10 flex items-center justify-center w-full h-full",exit:{opacity:0},children:c.jsx("span",{className:"bg-gradient-to-r from-emerald-200 via-teal-200 to-cyan-200 bg-clip-text text-transparent font-bold tracking-wide",children:"Hack Website"})},"normal"),l==="expanded"&&c.jsx(j.div,{className:"relative z-10 flex items-center justify-center w-full h-full",initial:{opacity:0,scale:.8},animate:{opacity:1,scale:1},exit:{opacity:0},children:c.jsx("span",{className:"bg-gradient-to-r from-emerald-200 via-teal-200 to-cyan-200 bg-clip-text text-transparent font-bold tracking-wide",children:"Initiating Hack..."})},"expanded"),l==="glitch"&&c.jsx(j.div,{className:"absolute inset-0",initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},children:c.jsx(bt,{onComplete:Z,duration:3e3,glitchColors:["#10b981","#06d6a0","#118ab2","#3b82f6","#8b5cf6","#f59e0b"],glitchSpeed:50,smooth:!1,className:"rounded-3xl"})},"glitch"),l==="access"&&c.jsx(j.div,{className:"absolute inset-0",initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},children:c.jsx(At,{onComplete:ie})},"access")]}),l==="normal"&&c.jsxs(c.Fragment,{children:[c.jsx(j.div,{className:"absolute inset-0 bg-gradient-to-r from-emerald-400/20 to-cyan-400/20 rounded-3xl",animate:{scale:[1,1.15,1],opacity:[.4,.7,.4],rotate:[0,1,-1,0]},transition:{duration:2.5,repeat:Number.POSITIVE_INFINITY,ease:"easeInOut"}}),c.jsx("div",{className:"absolute inset-0 overflow-hidden rounded-3xl opacity-20",children:Array.from({length:15}).map((_,F)=>c.jsx(j.div,{className:"absolute text-emerald-300 font-mono text-xs",style:{left:`${Math.random()*100}%`,top:"-10px"},animate:{y:[0,80],opacity:[0,1,0]},transition:{duration:Math.random()*2+1,repeat:Number.POSITIVE_INFINITY,delay:Math.random()*3,ease:"linear"},children:Math.random()>.5?"1":"0"},F))})]})]})})]})})]},"homepage")})]})};export{Ut as default};
