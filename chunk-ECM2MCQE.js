import{a as x}from"./chunk-OSPM5X7H.js";import{a as w}from"./chunk-6HD6MXOM.js";import{c,d as v,j as h,l as _,o as g,r as y}from"./chunk-YWRTXFU3.js";import{a as f,b as l,e as p}from"./chunk-NOFEPODV.js";import"./chunk-LSIHGRHO.js";var m={x:9,y:7},S=777,q=5,P=2.4,u=6,n=[{amp:.35,freq:.9,speed:.6},{amp:1.1,freq:1.5,speed:1.4},{amp:.25,freq:2.2,speed:.5},{amp:.7,freq:1.3,speed:.7},{amp:.9,freq:1.1,speed:.9},{amp:.6,freq:.5,speed:.4},{amp:.8,freq:1.8,speed:1.1},{amp:.35,freq:.9,speed:.6}],d=n.length-1;var G=`precision highp float;\r
\r
varying float v_height;\r
varying float v_alpha;\r
\r
void main() {\r
  vec2 uv = gl_PointCoord - 0.5;\r
  float disc = 1.0 - smoothstep(0.25, 0.5, length(uv));\r
  vec3 low = vec3(0.48, 0.30, 1.0);    // accent\r
  vec3 high = vec3(0.96, 0.72, 0.19);  // highlight\r
  vec3 color = mix(low, high, smoothstep(-0.6, 1.2, v_height));\r
  gl_FragColor = vec4(color, disc * v_alpha);\r
}\r
`;var A=`// Point-grid terrain. All motion is computed here (GPU): CPU cost per frame is O(1).\r
attribute float a_rand;       // per-point random 0..1 (quality culling + sparkle)\r
\r
uniform float u_time;\r
uniform float u_amp;          // wave height\r
uniform float u_freq;         // wave frequency\r
uniform float u_speed;        // wave speed\r
uniform float u_size;\r
uniform float u_pixelRatio;\r
uniform float u_ratio;        // fraction of points drawn (quality tier)\r
uniform vec2 u_pointer;       // pointer in world units (xy)\r
uniform float u_pointerGain;  // 0..1: fades the pointer ripple out over content cards\r
\r
varying float v_height;\r
varying float v_alpha;\r
\r
const float TILT = -1.05;     // lay the grid down like a landscape\r
\r
void main() {\r
  if (a_rand > u_ratio) {     // culled by quality tier: park outside the clip volume\r
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);\r
    gl_PointSize = 0.0;\r
    return;\r
  }\r
\r
  vec2 p = position.xy;\r
  float wave = sin(p.x * u_freq + u_time * u_speed) * cos(p.y * u_freq * 0.8 - u_time * u_speed * 0.7);\r
\r
  // pointer ripple\r
  float d = distance(p, u_pointer);\r
  wave += 0.7 * u_pointerGain * exp(-d * d * 0.5) * sin(d * 5.0 - u_time * 4.0);\r
\r
  vec3 pos = vec3(p.x, p.y, wave * u_amp);\r
  float c = cos(TILT);\r
  float s = sin(TILT);\r
  pos = vec3(pos.x, pos.y * c - pos.z * s, pos.y * s + pos.z * c);\r
  pos.y -= 1.2;\r
\r
  vec4 mv = modelViewMatrix * vec4(pos, 1.0);\r
  gl_Position = projectionMatrix * mv;\r
  gl_PointSize = u_size * u_pixelRatio * (0.6 + a_rand * 0.8) * (10.0 / -mv.z);\r
\r
  v_height = wave;\r
  v_alpha = 0.35 + 0.65 * a_rand;\r
}\r
`;var O=Math.PI/180,E=class extends w{id="waves";points=null;morph=0;halfWidth=1;halfHeight=1;pointerGain=1;pointer=new v;uniforms={u_time:{value:0},u_amp:{value:n[0]?.amp??0},u_freq:{value:n[0]?.freq??1},u_speed:{value:n[0]?.speed??1},u_size:{value:q},u_pixelRatio:{value:1},u_ratio:{value:1},u_pointer:{value:this.pointer},u_pointerGain:{value:1}};build(e){let i=this.track(this.createGeometry()),t=this.track(new y({vertexShader:A,fragmentShader:G,transparent:!0,depthTest:!1,depthWrite:!1,blending:c,uniforms:this.uniforms}));this.points=new g(i,t),this.points.frustumCulled=!1,e.scene.add(this.points),this.onQualityChange(e.profile),this.onResize(0,0,e.renderer.getPixelRatio())}onUpdate(e){this.morph=p(this.morph,f(e.stage,0,d),P,e.delta);let i=Math.floor(this.morph),t=n[i],o=n[Math.min(i+1,d)];if(t&&o){let r=this.morph-i;this.uniforms.u_amp.value=l(t.amp,o.amp,r),this.uniforms.u_freq.value=l(t.freq,o.freq,r),this.uniforms.u_speed.value=l(t.speed,o.speed,r)}this.followPointer(e),this.uniforms.u_time.value=e.time}followPointer(e){this.pointerGain=p(this.pointerGain,e.pointerEngaged,u,e.delta),this.uniforms.u_pointerGain.value=this.pointerGain,this.pointer.x=p(this.pointer.x,e.pointerX*this.halfWidth,u,e.delta),this.pointer.y=p(this.pointer.y,e.pointerY*this.halfHeight,u,e.delta)}onResize(e,i,t){let o=this.ctx.camera;this.halfHeight=Math.tan(o.fov*O/2)*o.position.z,this.halfWidth=this.halfHeight*o.aspect,this.uniforms.u_pixelRatio.value=t}onQualityChange(e){this.uniforms.u_ratio.value=e.particleRatio}dispose(){this.points?.removeFromParent(),this.points=null,super.dispose()}createGeometry(){let e=x(S),i=19600,t=new Float32Array(i*3),o=new Float32Array(i);for(let a=0;a<i;a++){let T=a%140/139,R=Math.floor(a/140)/139;t[a*3]=(T*2-1)*m.x,t[a*3+1]=(R*2-1)*m.y,o[a]=e()}let r=new _;return r.setAttribute("position",new h(t,3)),r.setAttribute("a_rand",new h(o,1)),r}};export{E as WavesScenePreset};
