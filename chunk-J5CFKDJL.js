import{b as T,d as g,f as a,g as M,h as R,i as L,k as b,l as C,m as p,p as F,r as E,s as A,t as z,v as D}from"./chunk-YWRTXFU3.js";import{e as f}from"./chunk-NOFEPODV.js";import{a as x,b as S}from"./chunk-N7SV64A6.js";import{a as P}from"./chunk-C5TAGJEW.js";import"./chunk-LSIHGRHO.js";var X={windowSize:90,minFps:45,patience:60},l=class{constructor(e=X){this.options=e;this.samples=new Float64Array(e.windowSize)}options;samples;cursor=0;count=0;sum=0;slowStreak=0;push(e){return e<=0||(this.record(e),this.count<this.options.windowSize)?!1:this.evaluate()}get averageFps(){return this.count===0||this.sum===0?0:this.count/this.sum}reset(){this.samples.fill(0),this.cursor=0,this.count=0,this.sum=0,this.slowStreak=0}record(e){this.sum+=e-(this.samples[this.cursor]??0),this.samples[this.cursor]=e,this.cursor=(this.cursor+1)%this.options.windowSize,this.count=Math.min(this.count+1,this.options.windowSize)}evaluate(){return this.slowStreak=this.averageFps<this.options.minFps?this.slowStreak+1:0,this.slowStreak<this.options.patience?!1:(this.reset(),!0)}};var q=Math.PI/180,Y=64,h=class{constructor(e,t){this.camera=t;this.group.name="dom-planes",e.add(this.group)}camera;group=new M;geometry=new F(1,1);planes=new Map;get size(){return this.planes.size}add(e,t){this.planes.get(e)?.removeFromParent();let r=new p(this.geometry,t);return r.frustumCulled=!1,r.visible=!1,this.group.add(r),this.planes.set(e,r),{mesh:r,remove:()=>{r.removeFromParent(),this.planes.get(e)===r&&this.planes.delete(e)}}}sync(e){if(this.planes.size===0)return;let t=Math.tan(this.camera.fov*q/2)*this.camera.position.z;for(let[r,s]of this.planes){let o=r.getBoundingClientRect(),_=S(o,e,Y);if(s.visible=_,_){let n=x(o,e,t);s.position.set(n.x,n.y,s.position.z),s.scale.set(n.width,n.height,1)}}}dispose(){this.group.removeFromParent(),this.group.clear(),this.planes.clear(),this.geometry.dispose()}};var Q=new z(-1,1,1,-1,0,1),y=class extends C{constructor(){super(),this.setAttribute("position",new b([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new b([0,2,0,0,2,0],2))}},H=new y,u=class{constructor(e){this._mesh=new p(H,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Q)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var I=`// One direction of a separable gaussian: 9 texels for the price of 5 bilinear taps.\r
precision highp float;\r
\r
uniform sampler2D u_source;\r
uniform vec2 u_step; // blur direction, in texture coordinates\r
\r
varying vec2 v_uv;\r
\r
void main() {\r
  vec4 sum = texture2D(u_source, v_uv) * 0.227027;\r
  sum += texture2D(u_source, v_uv + u_step * 1.384615) * 0.316216;\r
  sum += texture2D(u_source, v_uv - u_step * 1.384615) * 0.316216;\r
  sum += texture2D(u_source, v_uv + u_step * 3.230769) * 0.070270;\r
  sum += texture2D(u_source, v_uv - u_step * 3.230769) * 0.070270;\r
  gl_FragColor = sum;\r
}\r
`;var O=`// Scene plus its glow. The canvas is transparent (CSS colours sit behind it), so the glow only adds\r
// light: where it is zero the output is exactly the scene.\r
precision highp float;\r
\r
uniform sampler2D u_scene;\r
uniform sampler2D u_glow;\r
uniform float u_strength;\r
\r
varying vec2 v_uv;\r
\r
void main() {\r
  vec4 scene = texture2D(u_scene, v_uv);\r
  vec3 glow = texture2D(u_glow, v_uv).rgb * u_strength;\r
  float alpha = min(scene.a + max(glow.r, max(glow.g, glow.b)), 1.0);\r
  gl_FragColor = vec4(scene.rgb + glow, alpha);\r
}\r
`;var k=`// Shrinks the source with four bilinear taps, so one-pixel lines don't shimmer as they shrink.\r
precision highp float;\r
\r
uniform sampler2D u_source;\r
uniform vec2 u_texel; // size of one source texel\r
\r
varying vec2 v_uv;\r
\r
void main() {\r
  vec4 sum = texture2D(u_source, v_uv + u_texel * vec2(-1.0, -1.0));\r
  sum += texture2D(u_source, v_uv + u_texel * vec2(1.0, -1.0));\r
  sum += texture2D(u_source, v_uv + u_texel * vec2(-1.0, 1.0));\r
  sum += texture2D(u_source, v_uv + u_texel * vec2(1.0, 1.0));\r
  gl_FragColor = sum * 0.25;\r
}\r
`;var G=`// Full-screen triangle: the geometry is already in clip space.\r
varying vec2 v_uv;\r
\r
void main() {\r
  v_uv = uv;\r
  gl_Position = vec4(position.xy, 0.0, 1.0);\r
}\r
`;var U=4,J=[1,2],W=.8,w=(i,e)=>new E({vertexShader:G,fragmentShader:i,uniforms:e,blending:T,depthTest:!1,depthWrite:!1}),c=class{constructor(e){this.renderer=e}renderer;sceneTarget=new a(1,1);halfTarget=new a(1,1,{depthBuffer:!1});glowTarget=new a(1,1,{depthBuffer:!1});scratchTarget=new a(1,1,{depthBuffer:!1});quad=new u;downsampleUniforms={u_source:{value:this.sceneTarget.texture},u_texel:{value:new g}};blurUniforms={u_source:{value:this.glowTarget.texture},u_step:{value:new g}};downsample=w(k,this.downsampleUniforms);blur=w(I,this.blurUniforms);compositeUniforms={u_scene:{value:this.sceneTarget.texture},u_glow:{value:this.glowTarget.texture},u_strength:{value:W}};composite=w(O,this.compositeUniforms);setSize(e,t,r){this.sceneTarget.setSize(Math.floor(e*r),Math.floor(t*r)),this.halfTarget.setSize(Math.ceil(e/2),Math.ceil(t/2));let s=Math.ceil(e/U),o=Math.ceil(t/U);this.glowTarget.setSize(s,o),this.scratchTarget.setSize(s,o)}render(e,t,r=1){this.compositeUniforms.u_strength.value=W*r,this.renderer.setRenderTarget(this.sceneTarget),this.renderer.render(e,t),this.shrink(this.sceneTarget,this.halfTarget),this.shrink(this.halfTarget,this.glowTarget);for(let s of J)this.blurInto(this.glowTarget,this.scratchTarget,[s/this.glowTarget.width,0]),this.blurInto(this.scratchTarget,this.glowTarget,[0,s/this.glowTarget.height]);this.draw(this.composite,null)}dispose(){for(let e of[this.sceneTarget,this.halfTarget,this.glowTarget,this.scratchTarget,this.downsample,this.blur,this.composite,this.quad])e.dispose()}shrink(e,t){this.downsampleUniforms.u_source.value=e.texture,this.downsampleUniforms.u_texel.value.set(1/e.width,1/e.height),this.draw(this.downsample,t)}blurInto(e,t,r){this.blurUniforms.u_source.value=e.texture,this.blurUniforms.u_step.value.set(...r),this.draw(this.blur,t)}draw(e,t){this.renderer.setRenderTarget(t),this.quad.material=e,this.quad.render(this.renderer)}};var K={amplitude:.55,follow:2.5},m=class{constructor(e,t=K){this.camera=e;this.options=t}camera;options;x=0;y=0;targetX=0;targetY=0;update(e){let{amplitude:t,follow:r}=this.options;e.pointerEngaged===1&&(this.targetX=e.pointerX*t,this.targetY=e.pointerY*t),this.x=f(this.x,this.targetX,r,e.delta),this.y=f(this.y,this.targetY,r,e.delta),this.camera.position.x=this.x,this.camera.position.y=this.y,this.camera.lookAt(0,0,0)}};var d=class{constructor(e){this.tick=e}tick;frame=0;last=0;running=!1;minIntervalMs=0;get isRunning(){return this.running}setMaxFps(e){this.minIntervalMs=e>0?1e3/e:0}start(){this.running||(this.running=!0,this.last=performance.now(),this.frame=requestAnimationFrame(this.step))}stop(){this.running=!1,cancelAnimationFrame(this.frame)}step=e=>{if(e-this.last<this.minIntervalMs-2){this.frame=requestAnimationFrame(this.step);return}let t=Math.min((e-this.last)/1e3,.1);this.last=e,this.tick(e/1e3,t),this.running&&(this.frame=requestAnimationFrame(this.step))}};var $=328967,ee=45,te=10,re=2,se=30,v=class{constructor(e){this.options=e;this.profile=e.profile,this.loop.setMaxFps(this.profile.maxFps),this.renderer=new D({canvas:e.canvas,antialias:!1,alpha:!0,powerPreference:"high-performance"}),this.renderer.setClearColor(new R($),0),this.camera.position.z=te,this.syncBloom()}options;renderer;scene=new L;camera=new A(ee,1,.1,100);input=P();rig=new m(this.camera);planes=new h(this.scene,this.camera);viewport={width:1,height:1};fps=new l;loop=new d((e,t)=>{this.frame(e,t)});preset=null;bloom=null;disposed=!1;lastActivity=0;prevProgress=-1;prevPointerX=0;prevPointerY=0;prevStage=-1;idle=!1;drawn=0;countedSince=0;profile;async setPreset(e){if(this.disposed)return;if(await e.init({renderer:this.renderer,scene:this.scene,camera:this.camera,profile:this.profile}),this.disposed){e.dispose();return}let t=this.preset;this.preset=e,t?.dispose()}resize(e,t,r){this.viewport={width:e,height:t};let s=Math.min(r,this.profile.maxDpr);this.renderer.setPixelRatio(s),this.renderer.setSize(e,t,!1),this.bloom?.setSize(e,t,s),this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix(),this.preset?.resize(e,t,s)}applyQuality(e,t){this.profile=e,this.idle=!1,this.loop.setMaxFps(e.maxFps),this.fps.reset(),this.preset?.setQuality(e),this.syncBloom(),this.resize(t.width,t.height,t.dpr)}start(){this.loop.start()}pause(){this.loop.stop()}dispose(){this.disposed=!0,this.loop.stop(),this.preset?.dispose(),this.preset=null,this.planes.dispose(),this.bloom?.dispose(),this.bloom=null,this.renderer.dispose(),this.renderer.forceContextLoss()}syncBloom(){this.profile.postEffects?this.bloom??=new c(this.renderer):(this.bloom?.dispose(),this.bloom=null)}trackIdle(e){let t=this.input;(t.scrollProgress!==this.prevProgress||t.pointerX!==this.prevPointerX||t.pointerY!==this.prevPointerY||t.stage!==this.prevStage)&&(this.prevProgress=t.scrollProgress,this.prevPointerX=t.pointerX,this.prevPointerY=t.pointerY,this.prevStage=t.stage,this.lastActivity=e);let r=e-this.lastActivity>re;r!==this.idle&&(this.idle=r,this.loop.setMaxFps(r?se:this.profile.maxFps),this.fps.reset())}count(e){this.drawn++;let t=e-this.countedSince;t<1||(this.options.onStats?.(Math.round(this.drawn/t)),this.drawn=0,this.countedSince=e)}frame(e,t){this.options.readInput(this.input),this.input.time=e,this.input.delta=t,this.trackIdle(e),this.rig.update(this.input),this.preset?.update(this.input),this.planes.sync(this.viewport),this.bloom?this.bloom.render(this.scene,this.camera,this.preset?.glow):this.renderer.render(this.scene,this.camera),this.count(e),!this.idle&&this.profile.maxFps===0&&this.fps.push(t)&&this.options.onSlow()}};var B=class{constructor(e,t){this.hooks=e;this.createPreset=t;this.engine=new v(e),e.canvas.addEventListener("webglcontextlost",this.onContextLost)}hooks;createPreset;kind="main";engine;wanted="";disposed=!1;async setPreset(e){this.wanted=e;let t=await this.createPreset(e);if(this.disposed||this.wanted!==e){t.dispose();return}await this.engine.setPreset(t)}resize({width:e,height:t,dpr:r}){this.engine.resize(e,t,r)}applyQuality(e,t){this.engine.applyQuality(e,t)}start(){this.engine.start()}pause(){this.engine.pause()}dispose(){this.disposed=!0,this.hooks.canvas.removeEventListener("webglcontextlost",this.onContextLost),this.engine.dispose()}onContextLost=e=>{e.preventDefault(),this.hooks.onLost()}};export{B as LocalStageRenderer};
