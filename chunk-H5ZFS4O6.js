import{b as S,d as f,f as a,g as T,h as P,i as M,k as g,l as R,m as l,p as F,r as L,s as C,t as A,v as E}from"./chunk-YWRTXFU3.js";import{e as v}from"./chunk-NOFEPODV.js";import{a as _,b as x}from"./chunk-N7SV64A6.js";import"./chunk-LSIHGRHO.js";var X={windowSize:90,minFps:45,patience:60},p=class{constructor(e=X){this.options=e;this.samples=new Float64Array(e.windowSize)}options;samples;cursor=0;count=0;sum=0;slowStreak=0;push(e){return e<=0||(this.record(e),this.count<this.options.windowSize)?!1:this.evaluate()}get averageFps(){return this.count===0||this.sum===0?0:this.count/this.sum}reset(){this.samples.fill(0),this.cursor=0,this.count=0,this.sum=0,this.slowStreak=0}record(e){this.sum+=e-(this.samples[this.cursor]??0),this.samples[this.cursor]=e,this.cursor=(this.cursor+1)%this.options.windowSize,this.count=Math.min(this.count+1,this.options.windowSize)}evaluate(){return this.slowStreak=this.averageFps<this.options.minFps?this.slowStreak+1:0,this.slowStreak<this.options.patience?!1:(this.reset(),!0)}};var B=Math.PI/180,Y=64,u=class{constructor(e,t){this.camera=t;this.group.name="dom-planes",e.add(this.group)}camera;group=new T;geometry=new F(1,1);planes=new Map;get size(){return this.planes.size}add(e,t){this.planes.get(e)?.removeFromParent();let r=new l(this.geometry,t);return r.frustumCulled=!1,r.visible=!1,this.group.add(r),this.planes.set(e,r),{mesh:r,remove:()=>{r.removeFromParent(),this.planes.get(e)===r&&this.planes.delete(e)}}}sync(e){if(this.planes.size===0)return;let t=Math.tan(this.camera.fov*B/2)*this.camera.position.z;for(let[r,i]of this.planes){let o=r.getBoundingClientRect(),w=x(o,e,Y);if(i.visible=w,w){let n=_(o,e,t);i.position.set(n.x,n.y,i.position.z),i.scale.set(n.width,n.height,1)}}}dispose(){this.group.removeFromParent(),this.group.clear(),this.planes.clear(),this.geometry.dispose()}};var q=new A(-1,1,1,-1,0,1),b=class extends R{constructor(){super(),this.setAttribute("position",new g([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new g([0,2,0,0,2,0],2))}},Q=new b,h=class{constructor(e){this._mesh=new l(Q,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,q)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var I=`// One direction of a separable gaussian: 9 texels for the price of 5 bilinear taps.\r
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
`;var D=`// Scene plus its glow. The canvas is transparent (CSS colours sit behind it), so the glow only adds\r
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
`;var z=`// Shrinks the source with four bilinear taps, so one-pixel lines don't shimmer as they shrink.\r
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
`;var O=`// Full-screen triangle: the geometry is already in clip space.\r
varying vec2 v_uv;\r
\r
void main() {\r
  v_uv = uv;\r
  gl_Position = vec4(position.xy, 0.0, 1.0);\r
}\r
`;var G=4,Z=[1,2],U=.8,y=(s,e)=>new L({vertexShader:O,fragmentShader:s,uniforms:e,blending:S,depthTest:!1,depthWrite:!1}),c=class{constructor(e){this.renderer=e}renderer;sceneTarget=new a(1,1);halfTarget=new a(1,1,{depthBuffer:!1});glowTarget=new a(1,1,{depthBuffer:!1});scratchTarget=new a(1,1,{depthBuffer:!1});quad=new h;downsampleUniforms={u_source:{value:this.sceneTarget.texture},u_texel:{value:new f}};blurUniforms={u_source:{value:this.glowTarget.texture},u_step:{value:new f}};downsample=y(z,this.downsampleUniforms);blur=y(I,this.blurUniforms);compositeUniforms={u_scene:{value:this.sceneTarget.texture},u_glow:{value:this.glowTarget.texture},u_strength:{value:U}};composite=y(D,this.compositeUniforms);setSize(e,t,r){this.sceneTarget.setSize(Math.floor(e*r),Math.floor(t*r)),this.halfTarget.setSize(Math.ceil(e/2),Math.ceil(t/2));let i=Math.ceil(e/G),o=Math.ceil(t/G);this.glowTarget.setSize(i,o),this.scratchTarget.setSize(i,o)}render(e,t,r=1){this.compositeUniforms.u_strength.value=U*r,this.renderer.setRenderTarget(this.sceneTarget),this.renderer.render(e,t),this.shrink(this.sceneTarget,this.halfTarget),this.shrink(this.halfTarget,this.glowTarget);for(let i of Z)this.blurInto(this.glowTarget,this.scratchTarget,[i/this.glowTarget.width,0]),this.blurInto(this.scratchTarget,this.glowTarget,[0,i/this.glowTarget.height]);this.draw(this.composite,null)}dispose(){for(let e of[this.sceneTarget,this.halfTarget,this.glowTarget,this.scratchTarget,this.downsample,this.blur,this.composite,this.quad])e.dispose()}shrink(e,t){this.downsampleUniforms.u_source.value=e.texture,this.downsampleUniforms.u_texel.value.set(1/e.width,1/e.height),this.draw(this.downsample,t)}blurInto(e,t,r){this.blurUniforms.u_source.value=e.texture,this.blurUniforms.u_step.value.set(...r),this.draw(this.blur,t)}draw(e,t){this.renderer.setRenderTarget(t),this.quad.material=e,this.quad.render(this.renderer)}};var k=()=>({time:0,delta:0,scrollProgress:0,scrollVelocity:0,pointerX:0,pointerY:0,pointerEngaged:1,stage:0,inlineSign:1,sideLocked:0});var J={amplitude:.55,follow:2.5},m=class{constructor(e,t=J){this.camera=e;this.options=t}camera;options;x=0;y=0;targetX=0;targetY=0;update(e){let{amplitude:t,follow:r}=this.options;e.pointerEngaged===1&&(this.targetX=e.pointerX*t,this.targetY=e.pointerY*t),this.x=v(this.x,this.targetX,r,e.delta),this.y=v(this.y,this.targetY,r,e.delta),this.camera.position.x=this.x,this.camera.position.y=this.y,this.camera.lookAt(0,0,0)}};var d=class{constructor(e){this.tick=e}tick;frame=0;last=0;running=!1;minIntervalMs=0;get isRunning(){return this.running}setMaxFps(e){this.minIntervalMs=e>0?1e3/e:0}start(){this.running||(this.running=!0,this.last=performance.now(),this.frame=requestAnimationFrame(this.step))}stop(){this.running=!1,cancelAnimationFrame(this.frame)}step=e=>{if(e-this.last<this.minIntervalMs-2){this.frame=requestAnimationFrame(this.step);return}let t=Math.min((e-this.last)/1e3,.1);this.last=e,this.tick(e/1e3,t),this.running&&(this.frame=requestAnimationFrame(this.step))}};var K=328967,$=45,ee=10,te=2,re=30,W=class{constructor(e){this.options=e;this.profile=e.profile,this.loop.setMaxFps(this.profile.maxFps),this.renderer=new E({canvas:e.canvas,antialias:!1,alpha:!0,powerPreference:"high-performance"}),this.renderer.setClearColor(new P(K),0),this.camera.position.z=ee,this.syncBloom()}options;renderer;scene=new M;camera=new C($,1,.1,100);input=k();rig=new m(this.camera);planes=new u(this.scene,this.camera);viewport={width:1,height:1};fps=new p;loop=new d((e,t)=>{this.frame(e,t)});preset=null;bloom=null;disposed=!1;lastActivity=0;prevProgress=-1;prevPointerX=0;prevPointerY=0;prevStage=-1;idle=!1;profile;async setPreset(e){if(this.disposed)return;if(await e.init({renderer:this.renderer,scene:this.scene,camera:this.camera,profile:this.profile}),this.disposed){e.dispose();return}let t=this.preset;this.preset=e,t?.dispose()}resize(e,t,r){this.viewport={width:e,height:t};let i=Math.min(r,this.profile.maxDpr);this.renderer.setPixelRatio(i),this.renderer.setSize(e,t,!1),this.bloom?.setSize(e,t,i),this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix(),this.preset?.resize(e,t,i)}applyQuality(e,t){this.profile=e,this.idle=!1,this.loop.setMaxFps(e.maxFps),this.fps.reset(),this.preset?.setQuality(e),this.syncBloom(),this.resize(t.width,t.height,t.dpr)}start(){this.loop.start()}pause(){this.loop.stop()}dispose(){this.disposed=!0,this.loop.stop(),this.preset?.dispose(),this.preset=null,this.planes.dispose(),this.bloom?.dispose(),this.bloom=null,this.renderer.dispose(),this.renderer.forceContextLoss()}syncBloom(){this.profile.postEffects?this.bloom??=new c(this.renderer):(this.bloom?.dispose(),this.bloom=null)}trackIdle(e){let t=this.input;(t.scrollProgress!==this.prevProgress||t.pointerX!==this.prevPointerX||t.pointerY!==this.prevPointerY||t.stage!==this.prevStage)&&(this.prevProgress=t.scrollProgress,this.prevPointerX=t.pointerX,this.prevPointerY=t.pointerY,this.prevStage=t.stage,this.lastActivity=e);let r=e-this.lastActivity>te;r!==this.idle&&(this.idle=r,this.loop.setMaxFps(r?re:this.profile.maxFps),this.fps.reset())}frame(e,t){this.options.readInput(this.input),this.input.time=e,this.input.delta=t,this.trackIdle(e),this.rig.update(this.input),this.preset?.update(this.input),this.planes.sync(this.viewport),this.bloom?this.bloom.render(this.scene,this.camera,this.preset?.glow):this.renderer.render(this.scene,this.camera),!this.idle&&this.profile.maxFps===0&&this.fps.push(t)&&this.options.onSlow()}};export{W as WebGLEngine};
