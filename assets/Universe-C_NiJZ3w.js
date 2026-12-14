import{r as ae,j as at}from"./index-NvO6ULRf.js";import{M as b,O as ot,B as re,F as Ne,S,U as $,V as C,W as J,H as q,N as rt,C as Ve,a as M,b as g,A as Q,c as ne,R as nt,d as lt,e as ht,L as ut,f as ct,g as ft,h as We,i as dt,j as mt,k as pt,l as vt,P as gt,m as wt,D as xt,n as W,o as Mt,p as Be,q as ze,r as Y,s as Tt,I as bt,t as St,G as Fe,T as Ue,u as Ct,v as Le,w as Ie,x as Oe,y as ke,z as oe,E as _t,J as yt,K as Pt}from"./three-YY-CHfMu.js";import"./motion-q7ZNmWpf.js";const Qe={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class L{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Et=new ot(-1,1,1,-1,0,1);class Rt extends re{constructor(){super(),this.setAttribute("position",new Ne([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ne([0,2,0,0,2,0],2))}}const At=new Rt;class he{constructor(e){this._mesh=new b(At,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Et)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Dt extends L{constructor(e,i){super(),this.textureID=i!==void 0?i:"tDiffuse",e instanceof S?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=$.clone(e.uniforms),this.material=new S({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new he(this.material)}render(e,i,s){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=s.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class He extends L{constructor(e,i){super(),this.scene=e,this.camera=i,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,i,s){const o=e.getContext(),t=e.state;t.buffers.color.setMask(!1),t.buffers.depth.setMask(!1),t.buffers.color.setLocked(!0),t.buffers.depth.setLocked(!0);let n,l;this.inverse?(n=0,l=1):(n=1,l=0),t.buffers.stencil.setTest(!0),t.buffers.stencil.setOp(o.REPLACE,o.REPLACE,o.REPLACE),t.buffers.stencil.setFunc(o.ALWAYS,n,4294967295),t.buffers.stencil.setClear(l),t.buffers.stencil.setLocked(!0),e.setRenderTarget(s),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),t.buffers.color.setLocked(!1),t.buffers.depth.setLocked(!1),t.buffers.color.setMask(!0),t.buffers.depth.setMask(!0),t.buffers.stencil.setLocked(!1),t.buffers.stencil.setFunc(o.EQUAL,1,4294967295),t.buffers.stencil.setOp(o.KEEP,o.KEEP,o.KEEP),t.buffers.stencil.setLocked(!0)}}class Nt extends L{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Bt{constructor(e,i){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),i===void 0){const s=e.getSize(new C);this._width=s.width,this._height=s.height,i=new J(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:q}),i.texture.name="EffectComposer.rt1"}else this._width=i.width,this._height=i.height;this.renderTarget1=i,this.renderTarget2=i.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Dt(Qe),this.copyPass.material.blending=rt,this.clock=new Ve}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,i){this.passes.splice(i,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const i=this.passes.indexOf(e);i!==-1&&this.passes.splice(i,1)}isLastEnabledPass(e){for(let i=e+1;i<this.passes.length;i++)if(this.passes[i].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const i=this.renderer.getRenderTarget();let s=!1;for(let o=0,t=this.passes.length;o<t;o++){const n=this.passes[o];if(n.enabled!==!1){if(n.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(o),n.render(this.renderer,this.writeBuffer,this.readBuffer,e,s),n.needsSwap){if(s){const l=this.renderer.getContext(),r=this.renderer.state.buffers.stencil;r.setFunc(l.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),r.setFunc(l.EQUAL,1,4294967295)}this.swapBuffers()}He!==void 0&&(n instanceof He?s=!0:n instanceof Nt&&(s=!1))}}this.renderer.setRenderTarget(i)}reset(e){if(e===void 0){const i=this.renderer.getSize(new C);this._pixelRatio=this.renderer.getPixelRatio(),this._width=i.width,this._height=i.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,i){this._width=e,this._height=i;const s=this._width*this._pixelRatio,o=this._height*this._pixelRatio;this.renderTarget1.setSize(s,o),this.renderTarget2.setSize(s,o);for(let t=0;t<this.passes.length;t++)this.passes[t].setSize(s,o)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class zt extends L{constructor(e,i,s=null,o=null,t=null){super(),this.scene=e,this.camera=i,this.overrideMaterial=s,this.clearColor=o,this.clearAlpha=t,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new M}render(e,i,s){const o=e.autoClear;e.autoClear=!1;let t,n;this.overrideMaterial!==null&&(n=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(t=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:s),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(t),this.overrideMaterial!==null&&(this.scene.overrideMaterial=n),e.autoClear=o}}const Ft={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new M(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class U extends L{constructor(e,i,s,o){super(),this.strength=i!==void 0?i:1,this.radius=s,this.threshold=o,this.resolution=e!==void 0?new C(e.x,e.y):new C(256,256),this.clearColor=new M(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let t=Math.round(this.resolution.x/2),n=Math.round(this.resolution.y/2);this.renderTargetBright=new J(t,n,{type:q}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let p=0;p<this.nMips;p++){const _=new J(t,n,{type:q});_.texture.name="UnrealBloomPass.h"+p,_.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(_);const E=new J(t,n,{type:q});E.texture.name="UnrealBloomPass.v"+p,E.texture.generateMipmaps=!1,this.renderTargetsVertical.push(E),t=Math.round(t/2),n=Math.round(n/2)}const l=Ft;this.highPassUniforms=$.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=o,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new S({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.separableBlurMaterials=[];const r=[3,5,7,9,11];t=Math.round(this.resolution.x/2),n=Math.round(this.resolution.y/2);for(let p=0;p<this.nMips;p++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(r[p])),this.separableBlurMaterials[p].uniforms.invSize.value=new C(1/t,1/n),t=Math.round(t/2),n=Math.round(n/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=i,this.compositeMaterial.uniforms.bloomRadius.value=.1;const w=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=w,this.bloomTintColors=[new g(1,1,1),new g(1,1,1),new g(1,1,1),new g(1,1,1),new g(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const z=Qe;this.copyUniforms=$.clone(z.uniforms),this.blendMaterial=new S({uniforms:this.copyUniforms,vertexShader:z.vertexShader,fragmentShader:z.fragmentShader,blending:Q,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new M,this.oldClearAlpha=1,this.basic=new ne,this.fsQuad=new he(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,i){let s=Math.round(e/2),o=Math.round(i/2);this.renderTargetBright.setSize(s,o);for(let t=0;t<this.nMips;t++)this.renderTargetsHorizontal[t].setSize(s,o),this.renderTargetsVertical[t].setSize(s,o),this.separableBlurMaterials[t].uniforms.invSize.value=new C(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2)}render(e,i,s,o,t){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const n=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),t&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=s.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=s.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let l=this.renderTargetBright;for(let r=0;r<this.nMips;r++)this.fsQuad.material=this.separableBlurMaterials[r],this.separableBlurMaterials[r].uniforms.colorTexture.value=l.texture,this.separableBlurMaterials[r].uniforms.direction.value=U.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[r]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[r].uniforms.colorTexture.value=this.renderTargetsHorizontal[r].texture,this.separableBlurMaterials[r].uniforms.direction.value=U.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[r]),e.clear(),this.fsQuad.render(e),l=this.renderTargetsVertical[r];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,t&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(s),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=n}getSeperableBlurMaterial(e){const i=[];for(let s=0;s<e;s++)i.push(.39894*Math.exp(-.5*s*s/(e*e))/e);return new S({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new C(.5,.5)},direction:{value:new C(.5,.5)},gaussianCoefficients:{value:i}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new S({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}U.BlurDirectionX=new C(1,0);U.BlurDirectionY=new C(0,1);const Ut={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Lt extends L{constructor(){super();const e=Ut;this.uniforms=$.clone(e.uniforms),this.material=new nt({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new he(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,i,s){this.uniforms.tDiffuse.value=s.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},lt.getTransfer(this._outputColorSpace)===ht&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ut?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ct?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ft?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===We?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===dt?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===mt&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const Ge=["HOME ORBIT","ABOUT · LUNA","SKILLS · GIANT","PROJECT 01","PROJECT 02","PROJECT 03","CERTIFICATIONS · BELT","EDUCATION · NEBULA","RESUME · SOL","CONTACT · EVENT HORIZON"],le=`
  float hash(vec3 p){ p = fract(p * 0.3183099 + vec3(0.1,0.17,0.13)); p *= 17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
  float noise(vec3 x){
    vec3 i = floor(x); vec3 f = fract(x); f = f*f*(3.0-2.0*f);
    return mix(mix(mix(hash(i+vec3(0,0,0)), hash(i+vec3(1,0,0)), f.x),
                   mix(hash(i+vec3(0,1,0)), hash(i+vec3(1,1,0)), f.x), f.y),
               mix(mix(hash(i+vec3(0,0,1)), hash(i+vec3(1,0,1)), f.x),
                   mix(hash(i+vec3(0,1,1)), hash(i+vec3(1,1,1)), f.x), f.y), f.z);
  }
  float fbm(vec3 p){
    float v = 0.0; float a = 0.5;
    for(int i=0;i<5;i++){ v += a * noise(p); p = p * 2.03 + vec3(11.3); a *= 0.5; }
    return v;
  }
`,je=`
  varying vec3 vPos; varying vec3 vNormal; varying vec3 vWorld;
  void main(){
    vPos = position;
    vNormal = normalize(normalMatrix * normal);
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorld = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;function B(f){return new S({uniforms:{uTime:{value:0},uDeep:{value:new M(f.deep)},uLand:{value:new M(f.land)},uHigh:{value:new M(f.high)},uAtmo:{value:new M(f.atmo)},uScale:{value:f.scale??2.2},uSea:{value:f.sea??.52},uBands:{value:f.bands?1:0},uSunDir:{value:new g(.65,.35,.7).normalize()}},vertexShader:je,fragmentShader:`
      uniform float uTime, uScale, uSea, uBands;
      uniform vec3 uDeep, uLand, uHigh, uAtmo, uSunDir;
      varying vec3 vPos; varying vec3 vNormal; varying vec3 vWorld;
      ${le}
      void main(){
        vec3 n = normalize(vPos);
        float h;
        if (uBands > 0.5) {
          float bands = sin(n.y * 14.0 + fbm(n * 3.0 + uTime * 0.01) * 3.0);
          h = 0.5 + bands * 0.28 + fbm(n * 5.0) * 0.22;
        } else {
          h = fbm(n * uScale + vec3(4.7));
        }
        vec3 col = mix(uDeep, uLand, smoothstep(uSea - 0.06, uSea + 0.1, h));
        col = mix(col, uHigh, smoothstep(uSea + 0.22, uSea + 0.42, h));
        float clouds = smoothstep(0.58, 0.78, fbm(n * 3.4 + vec3(uTime * 0.008, 0.0, 2.0)));
        col = mix(col, vec3(1.0), clouds * 0.35);
        vec3 N = normalize(vNormal);
        float diff = clamp(dot(N, uSunDir), 0.0, 1.0);
        float night = smoothstep(0.0, -0.25, dot(N, uSunDir));
        vec3 lit = col * (0.07 + diff * 1.15);
        vec3 viewDir = normalize(cameraPosition - vWorld);
        float fres = pow(1.0 - clamp(dot(N, viewDir), 0.0, 1.0), 2.6);
        lit += uAtmo * fres * (0.35 + diff * 1.1);
        lit += uAtmo * night * 0.04;
        gl_FragColor = vec4(lit, 1.0);
      }
    `})}function k(f,e,i=.55){const s=document.createElement("canvas");s.width=s.height=256;const o=s.getContext("2d"),t=o.createRadialGradient(128,128,0,128,128,128);t.addColorStop(0,f),t.addColorStop(.35,f+"55"),t.addColorStop(1,"transparent"),o.fillStyle=t,o.fillRect(0,0,256,256);const n=new _t(s),l=new ke(new yt({map:n,transparent:!0,opacity:i,blending:Q,depthWrite:!1}));return l.scale.setScalar(e),l}function Gt({onFallback:f,onStation:e}){const i=ae.useRef(null),s=ae.useRef(e);return s.current=e,ae.useEffect(()=>{const o=i.current;if(!o)return;const t=window.matchMedia("(prefers-reduced-motion: reduce)").matches,n=window.innerWidth<760;let l;try{l=new pt({antialias:!n,powerPreference:"high-performance"})}catch{f();return}l.setPixelRatio(Math.min(window.devicePixelRatio,n?1.4:1.8)),l.setSize(window.innerWidth,window.innerHeight),l.toneMapping=We,l.toneMappingExposure=1.1,o.appendChild(l.domElement);const r=new vt;r.background=new M(197642);const w=new gt(n?72:55,window.innerWidth/window.innerHeight,.1,900);r.add(new wt(3359846,.7));const z=new xt(16773853,2.2);z.position.set(30,18,20),r.add(z);const p=[],_=[],E=new b(new W(420,32,24),new S({side:Mt,depthWrite:!1,uniforms:{uTime:{value:0}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
          uniform float uTime; varying vec3 vDir;
          ${le}
          void main(){
            vec3 d = normalize(vDir);
            float n1 = fbm(d * 2.6 + vec3(1.7));
            float n2 = fbm(d * 5.2 - vec3(3.1) + uTime * 0.004);
            vec3 col = vec3(0.012, 0.016, 0.045);
            col += vec3(0.10, 0.05, 0.28) * smoothstep(0.45, 0.85, n1);
            col += vec3(0.02, 0.22, 0.30) * smoothstep(0.55, 0.95, n2) * 0.8;
            col += vec3(0.45, 0.16, 0.05) * pow(smoothstep(0.62, 0.98, n1 * n2 * 1.9), 2.0);
            gl_FragColor = vec4(col, 1.0);
          }
        `}));_.push(E.material),r.add(E);function ue(a,h,d,T,P){const c=new Float32Array(a*3),u=new Float32Array(a),m=new Float32Array(a*3),v=[new M(16777215),new M(12572927),new M(16769986),new M(10483176)];for(let N=0;N<a;N++){c[N*3]=(Math.random()-.5)*d,c[N*3+1]=(Math.random()-.5)*d*.62,c[N*3+2]=T-Math.random()*(T-P),u[N]=Math.random()*Math.PI*2;const se=v[Math.floor(Math.random()*v.length)];m.set([se.r,se.g,se.b],N*3)}const D=new re;D.setAttribute("position",new oe(c,3)),D.setAttribute("aPhase",new oe(u,1)),D.setAttribute("aTint",new oe(m,3));const De=new S({transparent:!0,depthWrite:!1,blending:Q,uniforms:{uTime:{value:0},uSize:{value:h}},vertexShader:`
          attribute float aPhase; attribute vec3 aTint;
          uniform float uTime, uSize; varying vec3 vTint; varying float vTw;
          void main(){
            vTint = aTint;
            vTw = 0.65 + 0.35 * sin(uTime * 1.7 + aPhase);
            vec4 mv = modelViewMatrix * vec4(position, 1.0);
            gl_PointSize = uSize * vTw * (140.0 / -mv.z);
            gl_Position = projectionMatrix * mv;
          }
        `,fragmentShader:`
          varying vec3 vTint; varying float vTw;
          void main(){
            float d = length(gl_PointCoord - 0.5);
            float a = smoothstep(0.5, 0.05, d) * vTw;
            gl_FragColor = vec4(vTint, a);
          }
        `});return _.push(De),new Ie(D,De)}r.add(ue(n?2600:6500,2.4,260,30,-380)),r.add(ue(n?500:1300,4.2,180,20,-360));function R(a,h,d,T,P,c,u,m=.02){const v=new b(new W(T,64,48),P);v.position.set(a,h,d),r.add(v);const D=k(c,u,.5);return D.position.copy(v.position),r.add(D),_.push(P),p.push({obj:v,speed:m}),v}R(4.6,.4,-8,3.1,B({deep:"#062a52",land:"#1d7a5f",high:"#e8f2e4",atmo:"#3fa9ff",scale:2.4,sea:.5}),"#2f7fe0",13),R(-5.2,1.2,-42,1.9,B({deep:"#3a3a40",land:"#8b8b93",high:"#e6e6ea",atmo:"#aab4c8",scale:3.4,sea:.42}),"#8d99b5",7.5,.012);const ce=R(5.4,.2,-76,3.5,B({deep:"#7a3b16",land:"#d98e4a",high:"#f7e3bd",atmo:"#ffb36b",bands:!0,sea:.5}),"#e08a3c",15,.014),Xe=new S({transparent:!0,side:Be,depthWrite:!1,uniforms:{uTime:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
        varying vec2 vUv;
        void main(){
          float r = length(vUv - 0.5) * 2.0;
          float bands = 0.55 + 0.45 * sin(r * 90.0);
          float a = smoothstep(0.52, 0.62, r) * smoothstep(1.0, 0.86, r) * (0.25 + bands * 0.5);
          gl_FragColor = vec4(vec3(0.98, 0.82, 0.58), a);
        }
      `}),I=new b(new ze(4.4,7.6,128,1),Xe);I.position.copy(ce.position),I.rotation.x=-Math.PI/2.35,I.rotation.y=.25,r.add(I);for(let a=0;a<5;a++){const h=new b(new W(.32+a%3*.1,24,18),new Y({color:[13621478,15255968,10475724,14209732,12174558][a],roughness:.6}));h.userData.orbit={r:8.6+a*1.15,speed:.14-a*.016,phase:a*1.35,center:ce.position.clone()},r.add(h),p.push({obj:h,speed:0})}R(-4.8,.3,-110,2.7,B({deep:"#04383a",land:"#12836f",high:"#c9f5df",atmo:"#2fe0b8",scale:2.6,sea:.5}),"#17b894",11.5),R(4.9,.5,-144,2.8,B({deep:"#4a1608",land:"#c2501e",high:"#ffd9a8",atmo:"#ff7a3c",scale:2.8,sea:.48}),"#e05a24",12),R(-4.9,.2,-178,2.75,B({deep:"#1c1445",land:"#5b4bc4",high:"#d9d2ff",atmo:"#8f7bff",scale:2.5,sea:.5}),"#6a55e0",11.5);const O=new g(4.9,.4,-212),Ke=new Tt(.32,0),Ye=new Y({color:9076592,roughness:.95,flatShading:!0}),fe=n?260:620,Z=new bt(Ke,Ye,fe),H=new St;for(let a=0;a<fe;a++){const h=Math.random()*Math.PI*2,d=4.2+Math.random()*4.6;H.position.set(O.x+Math.cos(h)*d,O.y+(Math.random()-.5)*2.4,O.z+Math.sin(h)*d*.55),H.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3),H.scale.setScalar(.18+Math.random()*.75),H.updateMatrix(),Z.setMatrixAt(a,H.matrix)}r.add(Z),p.push({obj:Z,speed:.008});const G=new Fe,Je=new b(new Ue(1.7,.14,16,72),new Y({color:13094102,roughness:.3,metalness:.85})),de=new b(new Ct(.3,.3,2.2,20),new Y({color:10134450,roughness:.35,metalness:.85}));de.rotation.z=Math.PI/2,G.add(Je,de),G.position.copy(O),G.rotation.x=.5,r.add(G),p.push({obj:G,speed:.05});const me=k("#d8b98a",13,.32);me.position.copy(O),r.add(me);const F=new g(-4.4,.6,-246);for(let a=0;a<7;a++){const h=k(["#7fd4ff","#ffb36b","#c9b8ff","#8ff5d8"][a%4],3.4+a%3,.75);h.position.set(F.x+(Math.random()-.5)*7,F.y+(Math.random()-.5)*4.4,F.z+(Math.random()-.5)*4),r.add(h)}R(F.x+1.2,F.y-.4,F.z-2,1.7,B({deep:"#0a2e4a",land:"#2a7ab8",high:"#eaf6ff",atmo:"#5cc4ff",scale:3,sea:.55}),"#3d9be0",8,.016);const pe=new S({uniforms:{uTime:{value:0}},vertexShader:je,fragmentShader:`
        uniform float uTime; varying vec3 vPos; varying vec3 vNormal; varying vec3 vWorld;
        ${le}
        void main(){
          vec3 n = normalize(vPos);
          float plasma = fbm(n * 3.2 + vec3(uTime * 0.03));
          float granule = fbm(n * 9.0 - vec3(uTime * 0.05));
          vec3 col = mix(vec3(0.85, 0.28, 0.02), vec3(1.0, 0.62, 0.12), plasma);
          col = mix(col, vec3(1.0, 0.92, 0.62), smoothstep(0.55, 0.85, granule));
          vec3 viewDir = normalize(cameraPosition - vWorld);
          float fres = pow(1.0 - clamp(dot(normalize(vNormal), viewDir), 0.0, 1.0), 1.6);
          col += vec3(1.0, 0.45, 0.1) * fres * 1.6;
          gl_FragColor = vec4(col * 1.7, 1.0);
        }
      `});_.push(pe);const j=new b(new W(3.6,64,48),pe);j.position.set(3.8,1,-282),r.add(j);const ve=k("#ff8a2a",26,.8);ve.position.copy(j.position),r.add(ve),p.push({obj:j,speed:.006});const V=new Fe,qe=new b(new W(1.55,48,36),new ne({color:0})),$e=new b(new Ue(1.72,.045,12,128),new ne({color:16767400})),ge=new S({transparent:!0,side:Be,depthWrite:!1,blending:Q,uniforms:{uTime:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
        uniform float uTime; varying vec2 vUv;
        void main(){
          vec2 c = vUv - 0.5;
          float r = length(c) * 2.0;
          float ang = atan(c.y, c.x);
          float swirl = 0.6 + 0.4 * sin(ang * 3.0 - uTime * 1.4 + r * 9.0);
          float a = smoothstep(0.34, 0.5, r) * smoothstep(1.0, 0.55, r);
          vec3 col = mix(vec3(1.0, 0.85, 0.55), vec3(0.95, 0.32, 0.05), smoothstep(0.4, 1.0, r));
          gl_FragColor = vec4(col * swirl * 1.8, a * 0.95);
        }
      `});_.push(ge);const we=new b(new ze(1.8,4.6,128,1),ge);we.rotation.x=-Math.PI/2.25,V.add(qe,$e,we),V.position.set(0,.6,-318),r.add(V);const xe=k("#ff9a4d",15,.5);xe.position.copy(V.position),r.add(xe),p.push({obj:V,speed:.01});const X=[],Me=[],Te=[],Ze=[0,-34,-68,-102,-136,-170,-204,-238,-272,-304],et=[4.6,-5.2,5.4,-4.8,4.9,-4.9,3.6,-3.2,3.8,0];Ze.forEach((a,h)=>{Me.push(new g(h%2?1.6:-1.6,1.5,a+13)),Te.push(new g(et[h]*.72,.4,a-6))});const tt=new Le(Me,!1,"catmullrom",.12),it=new Le(Te,!1,"catmullrom",.12);let x=null;if(!n)try{x=new Bt(l),x.addPass(new zt(r,w));const a=new U(new C(window.innerWidth,window.innerHeight),.85,.75,.72);x.addPass(a),x.addPass(new Lt)}catch{x=null}let be=0,Se=0,A=0,Ce=0,ee=!0,_e=-1,y=[],ye=-10;const te=new Ve,K=new g,Pe=new g,Ee=a=>{be=(a.clientX/window.innerWidth-.5)*2,Se=(a.clientY/window.innerHeight-.5)*2},Re=()=>{w.aspect=window.innerWidth/window.innerHeight,w.fov=window.innerWidth<760?72:55,w.updateProjectionMatrix(),l.setSize(window.innerWidth,window.innerHeight),x==null||x.setSize(window.innerWidth,window.innerHeight)},Ae=()=>{ee=!document.hidden,ee&&(te.getDelta(),ie())};window.addEventListener("pointermove",Ee,{passive:!0}),window.addEventListener("resize",Re),document.addEventListener("visibilitychange",Ae);function st(){const a=new g(w.position.x+(Math.random()-.5)*40,w.position.y+8+Math.random()*8,w.position.z-30-Math.random()*30),h=new g(-14-Math.random()*8,-6-Math.random()*4,0),d=new re().setFromPoints([a,a.clone().addScaledVector(h,-.14)]),T=new Oe(d,new Pt({color:13625599,transparent:!0,opacity:.9,blending:Q}));r.add(T),X.push({line:T,life:0,vel:h})}function ie(){if(!ee)return;Ce=requestAnimationFrame(ie);const a=te.getDelta(),h=Math.min(a,.05),d=te.elapsedTime;if(!y.length||d-ye>1.5){ye=d;const c=[...document.querySelectorAll("main section")],u=document.documentElement.scrollHeight-window.innerHeight;y=c.map((m,v)=>v===0?0:v===c.length-1?u:Math.min(u,Math.max(0,m.getBoundingClientRect().top+window.scrollY+m.offsetHeight/2-window.innerHeight/2)))}let T=0;if(y.length>1){const c=window.scrollY;let u=0;for(;u<y.length-2&&c>y[u+1];)u++;const m=Math.max(1,y[u+1]-y[u]),v=Math.min(1,Math.max(0,(c-y[u])/m));T=(u+v)/(y.length-1)}A+=(T-A)*(t?1:1-Math.exp(-Math.min(a,.5)*3.4)),tt.getPoint(A,K),it.getPoint(A,Pe),w.position.set(K.x+be*.7,K.y-Se*.45,K.z),w.lookAt(Pe),E.position.copy(w.position);const P=Math.min(Ge.length-1,Math.round(A*(Ge.length-1)));if(P!==_e&&(_e=P),s.current(P,A),!t){_.forEach(c=>{c.uniforms.uTime&&(c.uniforms.uTime.value=d)}),p.forEach(({obj:c,speed:u})=>{c.rotation.y+=u*h*3;const m=c.userData.orbit;if(m){const v=m.phase+d*m.speed;c.position.set(m.center.x+Math.cos(v)*m.r,m.center.y+Math.sin(v*2)*.5,m.center.z+Math.sin(v)*m.r*.42)}}),I.rotation.z=d*.01,Math.random()<h*.22&&st();for(let c=X.length-1;c>=0;c--){const u=X[c];u.life+=h,u.line.position.addScaledVector(u.vel,h),u.line.material.opacity=Math.max(0,.9-u.life*1.1),u.life>.9&&(r.remove(u.line),u.line.geometry.dispose(),X.splice(c,1))}}x?x.render():l.render(r,w)}return ie(),()=>{cancelAnimationFrame(Ce),window.removeEventListener("pointermove",Ee),window.removeEventListener("resize",Re),document.removeEventListener("visibilitychange",Ae),r.traverse(a=>{var h;if(a instanceof b||a instanceof Ie||a instanceof Oe){a.geometry.dispose();const d=a.material;(Array.isArray(d)?d:[d]).forEach(T=>T.dispose())}a instanceof ke&&((h=a.material.map)==null||h.dispose(),a.material.dispose())}),x==null||x.dispose(),l.dispose(),o.removeChild(l.domElement)}},[f]),at.jsx("div",{ref:i,className:"universe","aria-hidden":"true"})}export{Ge as STATIONS,Gt as default};
