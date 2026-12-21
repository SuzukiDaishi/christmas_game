import{$ as e,$r as t,$t as n,A as r,An as i,Ar as a,At as o,B as s,Bt as c,C as l,Cn as u,Ct as d,D as f,Dr as p,Dt as m,E as h,En as g,Er as _,Et as v,F as y,Fr as b,Ft as x,G as S,Gr as C,Gt as w,Hr as T,Ht as E,I as D,Ir as O,It as k,J as A,Jr as j,Jt as M,K as N,Kr as P,Kt as ee,L as te,Lr as ne,Lt as re,M as ie,Mr as ae,Mt as F,N as I,Nr as oe,Nt as se,O as ce,Or as le,Ot as ue,P as de,Pr as fe,Q as pe,Qr as me,Qt as he,R as ge,Rt as _e,S as ve,Sn as ye,Sr as be,St as xe,T as Se,Tr as Ce,Tt as we,U as Te,Ur as Ee,Ut as et,V as L,Vr as tt,Vt as nt,W as rt,Wr as it,Wt as at,Xr as ot,Xt as R,Y as st,Yr as ct,Yt as lt,Z as ut,Zr as z,Zt as dt,_ as B,_n as V,_t as ft,a as pt,ai as mt,an as ht,at as gt,b as _t,bn as vt,br as yt,bt,c as xt,ci as H,cn as U,cr as St,ct as Ct,d as wt,dn as Tt,dr as Et,dt as en,ei as tn,en as W,et as nn,f as rn,fn as an,fr as G,ft as on,g as sn,gn as cn,gt as ln,hn as un,ht as dn,i as fn,ii as pn,in as mn,it as hn,j as gn,jn as _n,jr as vn,jt as yn,k as bn,kr as xn,kt as Sn,l as Cn,li as wn,ln as Tn,lr as En,lt as er,m as tr,mn as nr,mt as rr,n as ir,ni as ar,nn as K,nt as or,o as sr,oi as cr,on as lr,ot as ur,p as dr,pn as fr,pr,pt as mr,q as hr,qr as gr,qt as _r,r as vr,ri as yr,rn as br,rt as xr,s as Sr,si as Cr,sn as wr,sr as Tr,st as Er,t as ei,ti,tn as ni,tt as ri,u as ii,ui as ai,un as oi,ut as si,v as ci,vn as li,vr as ui,vt as di,w as fi,wn as pi,wr as mi,x as hi,xn as gi,xr as _i,xt as vi,y as yi,yn as bi,yr as xi,yt as Si,z as Ci,zr as wi,zt as Ti}from"./index-Dj8j4R27.js";function Ei(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function ea(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var q={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},J={common:{diffuse:{value:new e(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new W}},envmap:{envMap:{value:null},envMapRotation:{value:new W},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new W}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new W}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new W},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new W},normalScale:{value:new C(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new W},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new W}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new W}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new W}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new e(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new e(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0},uvTransform:{value:new W}},sprite:{diffuse:{value:new e(0xffffff)},opacity:{value:1},center:{value:new C(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}}},ta={basic:{uniforms:cr([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:q.meshbasic_vert,fragmentShader:q.meshbasic_frag},lambert:{uniforms:cr([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new e(0)},envMapIntensity:{value:1}}]),vertexShader:q.meshlambert_vert,fragmentShader:q.meshlambert_frag},phong:{uniforms:cr([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new e(0)},specular:{value:new e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:q.meshphong_vert,fragmentShader:q.meshphong_frag},standard:{uniforms:cr([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag},toon:{uniforms:cr([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new e(0)}}]),vertexShader:q.meshtoon_vert,fragmentShader:q.meshtoon_frag},matcap:{uniforms:cr([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:q.meshmatcap_vert,fragmentShader:q.meshmatcap_frag},points:{uniforms:cr([J.points,J.fog]),vertexShader:q.points_vert,fragmentShader:q.points_frag},dashed:{uniforms:cr([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:q.linedashed_vert,fragmentShader:q.linedashed_frag},depth:{uniforms:cr([J.common,J.displacementmap]),vertexShader:q.depth_vert,fragmentShader:q.depth_frag},normal:{uniforms:cr([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:q.meshnormal_vert,fragmentShader:q.meshnormal_frag},sprite:{uniforms:cr([J.sprite,J.fog]),vertexShader:q.sprite_vert,fragmentShader:q.sprite_frag},background:{uniforms:{uvTransform:{value:new W},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:q.background_vert,fragmentShader:q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new W}},vertexShader:q.backgroundCube_vert,fragmentShader:q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:q.cube_vert,fragmentShader:q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:q.equirect_vert,fragmentShader:q.equirect_frag},distance:{uniforms:cr([J.common,J.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:q.distance_vert,fragmentShader:q.distance_frag},shadow:{uniforms:cr([J.lights,J.fog,{color:{value:new e(0)},opacity:{value:1}}]),vertexShader:q.shadow_vert,fragmentShader:q.shadow_frag}};ta.physical={uniforms:cr([ta.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new W},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new W},clearcoatNormalScale:{value:new C(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new W},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new W},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new W},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new W},sheen:{value:0},sheenColor:{value:new e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new W},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new W},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new W},transmissionSamplerSize:{value:new C},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new W},attenuationDistance:{value:0},attenuationColor:{value:new e(0)},specularColor:{value:new e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new W},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new W},anisotropyVector:{value:new C},anisotropyMap:{value:null},anisotropyMapTransform:{value:new W}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag};var na={r:0,b:0,g:0},ra=new ni,ia=new W;ia.set(-1,0,0,0,1,0,0,0,1);function aa(t,n,r,i,a,o){let s=new e(0),c=a===!0?0:1,l,u,d=null,f=0,p=null;function m(e){let t=e.isScene===!0?e.background:null;if(t&&t.isTexture){let r=e.backgroundBlurriness>0;t=n.get(t,r)}return t}function h(e,n){e.getRGB(na,pn(t)),r.buffers.color.setClear(na.r,na.g,na.b,n,o)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,h(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,h(s,c)},render:function(e){let n=!1,i=m(e);i===null?h(s,c):i&&i.isColor&&(h(i,1),n=!0);let a=t.xr.getEnvironmentBlendMode();a===`additive`?r.buffers.color.setClear(0,0,0,1,o):a===`alpha-blend`&&r.buffers.color.setClear(0,0,0,0,o),(t.autoClear||n)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))},addToRenderList:function(e,n){let r=m(n);r&&r.isCubeTexture?(u===void 0&&(u=new K(new hr(1,1,1),new _i({name:`BackgroundCubeMaterial`,uniforms:me(ta.backgroundCube.uniforms),vertexShader:ta.backgroundCube.vertexShader,fragmentShader:ta.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=r,u.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(ra.makeRotationFromEuler(n.backgroundRotation)).transpose(),r.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(ia),u.material.toneMapped=nn.getTransfer(r.colorSpace)!==xi,(d!==r||f!==r.version||p!==t.toneMapping)&&(u.material.needsUpdate=!0,d=r,f=r.version,p=t.toneMapping),u.layers.enableAll(),e.unshift(u,u.geometry,u.material,0,0,null)):r&&r.isTexture&&(l===void 0&&(l=new K(new li(2,2),new _i({name:`BackgroundMaterial`,uniforms:me(ta.background.uniforms),vertexShader:ta.background.vertexShader,fragmentShader:ta.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=r,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.toneMapped=nn.getTransfer(r.colorSpace)!==xi,r.matrixAutoUpdate===!0&&r.updateMatrix(),l.material.uniforms.uvTransform.value.copy(r.matrix),(d!==r||f!==r.version||p!==t.toneMapping)&&(l.material.needsUpdate=!0,d=r,f=r.version,p=t.toneMapping),l.layers.enableAll(),e.unshift(l,l.geometry,l.material,0,0,null))},dispose:function(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}}}function oa(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function sa(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function ca(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(H(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&H(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&H(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function la(e){let t=this,n=null,r=0,i=!1,a=!1,o=new V,s=new W,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var ua=class extends ot{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new xr(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new hr(5,5,5),i=new _i({name:`CubemapFromEquirect`,uniforms:me(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new K(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=w),new ri(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},da=256,fa=3,pa=20,ma=256,ha=16,ga=3,_a=new P,va=new e,ya=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ri(1,10,null),this._boxMesh=new K(new hr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=_a}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(va));let h=new ri(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ea(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ta(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(da,ar(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?da:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ba(e,!1,!1),n=Math.log2(e)-fa;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ba(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ea()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ta()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Sa(),this._integrationMaterial=Ca());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/ha);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-ga)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(ma*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=wa());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function ba(e,t,n){return new ua(e,{minFilter:ee,generateMipmaps:t,type:v,colorSpace:M,depthBuffer:n})}function xa(e,t,n){return new _i({name:e,uniforms:t,vertexShader:q.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Sa(){return xa(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ma}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ca(){return xa(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ha}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function wa(){return xa(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${pa}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Ta(){return xa(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Ea(){return xa(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function eo(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new ua(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new ya(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new ya(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function to(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&wn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function no(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?b:fe)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function ro(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function io(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:ti(`WebGLInfo: Unknown draw mode:`,r)}}}}function ao(e,t,n){let r=new WeakMap,i=new gr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new ur(h,p,m,u);g.type=Si,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new C(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function oo(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var so={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function co(e,t,n,r,i,a){let o=new ot(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new st;u.setAttribute(`position`,new di([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new di([0,2,0,0,2,0],2));let d=new En({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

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
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new K(u,d),p=new un(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,y=null,b=[],x=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<b.length;n++){let r=b[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){b=e,x=b.length>0&&b[0].isRenderPass===!0;let t=o.width,n=o.height;b.length>0&&s===null&&(s=new ot(t,n,{type:v,depthBuffer:!1,stencilBuffer:!1}),c=new ot(t,n,{type:v,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&b.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new si(t,n),a===!0&&(l.format=er,l.type=wi)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<b.length;e++){let i=b[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&b.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return x===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return x},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<b.length;i++){let a=b[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},nn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=so[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var lo=new vn,uo=new si(1,1),fo=new or(1),po=new ur,mo=new gt,ho=new xr,go=[],_o=[],vo=new Float32Array(16),yo=new Float32Array(9),bo=new Float32Array(4);function xo(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=go[i];if(a===void 0&&(a=new Float32Array(i),go[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function So(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Co(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function wo(e,t){let n=_o[t];n===void 0&&(n=new Int32Array(t),_o[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function To(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Eo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(So(n,t))return;e.uniform2fv(this.addr,t),Co(n,t)}}function es(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(So(n,t))return;e.uniform3fv(this.addr,t),Co(n,t)}}function ts(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(So(n,t))return;e.uniform4fv(this.addr,t),Co(n,t)}}function ns(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(So(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Co(n,t)}else{if(So(n,r))return;bo.set(r),e.uniformMatrix2fv(this.addr,!1,bo),Co(n,r)}}function rs(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(So(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Co(n,t)}else{if(So(n,r))return;yo.set(r),e.uniformMatrix3fv(this.addr,!1,yo),Co(n,r)}}function is(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(So(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Co(n,t)}else{if(So(n,r))return;vo.set(r),e.uniformMatrix4fv(this.addr,!1,vo),Co(n,r)}}function as(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function os(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(So(n,t))return;e.uniform2iv(this.addr,t),Co(n,t)}}function ss(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(So(n,t))return;e.uniform3iv(this.addr,t),Co(n,t)}}function cs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(So(n,t))return;e.uniform4iv(this.addr,t),Co(n,t)}}function ls(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function us(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(So(n,t))return;e.uniform2uiv(this.addr,t),Co(n,t)}}function ds(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(So(n,t))return;e.uniform3uiv(this.addr,t),Co(n,t)}}function fs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(So(n,t))return;e.uniform4uiv(this.addr,t),Co(n,t)}}function ps(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function ms(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?ps(uo):lo,n.setTexture2D(t||a,i)}function hs(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||mo,i)}function gs(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?ps(fo):ho,n.setTextureCube(t||a,i)}function _s(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||po,i)}function vs(e){switch(e){case 5126:return To;case 35664:return Eo;case 35665:return es;case 35666:return ts;case 35674:return ns;case 35675:return rs;case 35676:return is;case 5124:case 35670:return as;case 35667:case 35671:return os;case 35668:case 35672:return ss;case 35669:case 35673:return cs;case 5125:return ls;case 36294:return us;case 36295:return ds;case 36296:return fs;case 35678:case 36198:case 36298:case 36306:case 35682:return ms;case 35679:case 36299:case 36307:return hs;case 35680:case 36300:case 36308:case 36293:return gs;case 36289:case 36303:case 36311:case 36292:return _s}}function ys(e,t){e.uniform1fv(this.addr,t)}function bs(e,t){let n=xo(t,this.size,2);e.uniform2fv(this.addr,n)}function xs(e,t){let n=xo(t,this.size,3);e.uniform3fv(this.addr,n)}function Ss(e,t){let n=xo(t,this.size,4);e.uniform4fv(this.addr,n)}function Cs(e,t){let n=xo(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ws(e,t){let n=xo(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Ts(e,t){let n=xo(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Es(e,t){e.uniform1iv(this.addr,t)}function ec(e,t){e.uniform2iv(this.addr,t)}function tc(e,t){e.uniform3iv(this.addr,t)}function nc(e,t){e.uniform4iv(this.addr,t)}function rc(e,t){e.uniform1uiv(this.addr,t)}function ic(e,t){e.uniform2uiv(this.addr,t)}function ac(e,t){e.uniform3uiv(this.addr,t)}function oc(e,t){e.uniform4uiv(this.addr,t)}function sc(e,t,n){let r=this.cache,i=t.length,a=wo(n,i),o;So(r,a)||(e.uniform1iv(this.addr,a),Co(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?ps(uo):lo;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function cc(e,t,n){let r=this.cache,i=t.length,a=wo(n,i);So(r,a)||(e.uniform1iv(this.addr,a),Co(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||mo,a[e])}function lc(e,t,n){let r=this.cache,i=t.length,a=wo(n,i),o;So(r,a)||(e.uniform1iv(this.addr,a),Co(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?ps(fo):ho;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function uc(e,t,n){let r=this.cache,i=t.length,a=wo(n,i);So(r,a)||(e.uniform1iv(this.addr,a),Co(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||po,a[e])}function dc(e){switch(e){case 5126:return ys;case 35664:return bs;case 35665:return xs;case 35666:return Ss;case 35674:return Cs;case 35675:return ws;case 35676:return Ts;case 5124:case 35670:return Es;case 35667:case 35671:return ec;case 35668:case 35672:return tc;case 35669:case 35673:return nc;case 5125:return rc;case 36294:return ic;case 36295:return ac;case 36296:return oc;case 35678:case 36198:case 36298:case 36306:case 35682:return sc;case 35679:case 36299:case 36307:return cc;case 35680:case 36300:case 36308:case 36293:return lc;case 36289:case 36303:case 36311:case 36292:return uc}}var fc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=vs(t.type)}},pc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=dc(t.type)}},mc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},hc=/(\w+)(\])?(\[|\.)?/g;function gc(e,t){e.seq.push(t),e.map[t.id]=t}function _c(e,t,n){let r=e.name,i=r.length;for(hc.lastIndex=0;;){let a=hc.exec(r),o=hc.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){gc(n,l===void 0?new fc(s,e,t):new pc(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new mc(s),gc(n,e)),n=e}}}var vc=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);_c(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function yc(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var bc=37297,xc=0;function Sc(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Cc=new W;function wc(e){nn._getMatrix(Cc,nn.workingColorSpace,e);let t=`mat3( ${Cc.elements.map(e=>e.toFixed(4))} )`;switch(nn.getTransfer(e)){case lt:return[t,`LinearTransferOETF`];case xi:return[t,`sRGBTransferOETF`];default:return H(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Tc(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Sc(e.getShaderSource(t),r)}return i}var Ec={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},el=new P;function tl(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function nl(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function rl(e){return e!==``}function il(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function al(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ol=/^[ \t]*#include +<([\w\d./]+)>/gm;function sl(e){return e.replace(ol,cl)}function cl(e,t){let n=q[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return sl(n)}var ll=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ul(e){return e.replace(ll,dl)}function dl(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function fl(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var pl={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},ml={302:`ENVMAP_MODE_REFRACTION`},hl={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function gl(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return pl[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:ml[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:hl[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(rl).join(`
`),p=tl(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(rl).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(rl).join(`
`)).length>0&&(g+=`
`)):(h=[fl(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(rl).join(`
`),g=[fl(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:q.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=Ec[t];return n===void 0?(H(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,q.colorspace_pars_fragment,function(e,t){let n=wc(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(nn.getLuminanceCoefficients(el),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${el.x.toFixed(4)}, ${el.y.toFixed(4)}, ${el.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(rl).join(`
`)),o=sl(o),o=il(o,n),o=al(o,n),s=sl(s),s=il(s,n),s=al(s,n),o=ul(o),s=ul(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=yc(i,i.VERTEX_SHADER,v),x=yc(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Tc(i,b,`vertex`),n=Tc(i,x,`fragment`);ti(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):H(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new vc(i,m),w=nl(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,bc)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=xc++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var _l=0,vl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new yl(e),t.set(e,n)),n}},yl=class{constructor(e){this.id=_l++,this.code=e,this.usedTimes=0}};function bl(e,t,n,r,i,a){let o=new c,s=new vl,l=new Set,u=[],d=new Map,f=r.logarithmicDepthBuffer,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return l.add(e),e===0?`uv`:`uv${e}`}function h(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function g(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,c,u,d,h){var g;let _=u.fog,v=d.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=p[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&H(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=ta[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=d.isInstancedMesh===!0,P=d.isBatchedMesh===!0,ee=!!i.map,te=!!i.matcap,ne=!!x,re=ne&&x.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,F=!!i.bumpMap&&i.wireframe===!1,I=!!i.normalMap,oe=!!i.displacementMap,se=!!i.emissiveMap,ce=!!i.metalnessMap,le=!!i.roughnessMap,ue=i.anisotropy>0,de=i.clearcoat>0,fe=i.diffuseRoughness>0,pe=i.dispersion>0,me=i.retroreflectivity>0,he=i.iridescence>0,ge=i.sheen>0,_e=i.transmission>0,ve=ue&&!!i.anisotropyMap,ye=de&&!!i.clearcoatMap,be=de&&!!i.clearcoatNormalMap,xe=de&&!!i.clearcoatRoughnessMap,Se=fe&&!!i.diffuseRoughnessMap,Ce=he&&!!i.iridescenceMap,we=he&&!!i.iridescenceThicknessMap,Te=ge&&!!i.sheenColorMap,Ee=ge&&!!i.sheenRoughnessMap,et=!!i.specularMap,L=!!i.specularColorMap,tt=!!i.specularIntensityMap,nt=_e&&!!i.transmissionMap,rt=_e&&!!i.thicknessMap,it=!!i.gradientMap,at=!!i.alphaMap,ot=i.alphaTest>0,R=!!i.alphaHash,st=!!i.extensions,ct=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ct=e.toneMapping);let lt=re?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ut={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&d._colorsTexture!==null,instancing:N,instancingColor:N&&d.instanceColor!==null,instancingMorph:N&&d.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:nn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ee,matcap:te,envMap:ne,envMapMode:ne&&x.mapping,envMapPMREM:re,envMapMaxLod:re?lt.length-1:null,envMapSize:re?lt[0].width:null,aoMap:ie,lightMap:ae,bumpMap:F,normalMap:I,displacementMap:oe,emissiveMap:se,normalMapObjectSpace:I&&i.normalMapType===1,normalMapTangentSpace:I&&i.normalMapType===0,packedNormalMap:I&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ce,roughnessMap:le,anisotropy:ue,anisotropyMap:ve,clearcoat:de,clearcoatMap:ye,clearcoatNormalMap:be,clearcoatRoughnessMap:xe,diffuseRoughness:fe,diffuseRoughnessMap:Se,dispersion:pe,retroreflection:me,iridescence:he,iridescenceMap:Ce,iridescenceThicknessMap:we,sheen:ge,sheenColorMap:Te,sheenRoughnessMap:Ee,specularMap:et,specularColorMap:L,specularIntensityMap:tt,transmission:_e,transmissionMap:nt,thicknessMap:rt,gradientMap:it,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:at,alphaTest:ot,alphaHash:R,combine:i.combine,mapUv:ee&&m(i.map.channel),aoMapUv:ie&&m(i.aoMap.channel),lightMapUv:ae&&m(i.lightMap.channel),bumpMapUv:F&&m(i.bumpMap.channel),normalMapUv:I&&m(i.normalMap.channel),displacementMapUv:oe&&m(i.displacementMap.channel),emissiveMapUv:se&&m(i.emissiveMap.channel),metalnessMapUv:ce&&m(i.metalnessMap.channel),roughnessMapUv:le&&m(i.roughnessMap.channel),anisotropyMapUv:ve&&m(i.anisotropyMap.channel),clearcoatMapUv:ye&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:be&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&m(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&m(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ce&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&m(i.sheenRoughnessMap.channel),specularMapUv:et&&m(i.specularMap.channel),specularColorMapUv:L&&m(i.specularColorMap.channel),specularIntensityMapUv:tt&&m(i.specularIntensityMap.channel),transmissionMapUv:nt&&m(i.transmissionMap.channel),thicknessMapUv:rt&&m(i.thicknessMap.channel),alphaMapUv:at&&m(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(I||ue),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:d.isPoints===!0&&!!v.attributes.uv&&(ee||at),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&I===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:M,skinning:d.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&c.length>0,shadowMapType:e.shadowMap.type,toneMapping:ct,decodeVideoTexture:ee&&i.map.isVideoTexture===!0&&nn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:se&&i.emissiveMap.isVideoTexture===!0&&nn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:st&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(st&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ut.vertexUv1s=l.has(1),ut.vertexUv2s=l.has(2),ut.vertexUv3s=l.has(3),l.clear(),ut},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(h(n,t),g(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=p[e.type],n;if(t){let e=ta[t];n=O.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=d.get(n);return r===void 0?(r=new gl(e,n,t,i),u.push(r),d.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),d.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:u,dispose:function(){s.dispose()}}}function xl(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function Sl(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Cl(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function wl(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||Sl),r.length>1&&r.sort(t||Cl),i.length>1&&i.sort(t||Cl)}}}function Tl(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new wl,e.set(t,[i])):n>=r.length?(i=new wl,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function El(){let t={};return{get:function(n){if(t[n.id]!==void 0)return t[n.id];let r;switch(n.type){case`SunLight`:case`DirectionalLight`:r={direction:new P,color:new e};break;case`SpotLight`:r={position:new P,direction:new P,color:new e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:r={position:new P,color:new e,distance:0,decay:0};break;case`HemisphereLight`:r={direction:new P,skyColor:new e,groundColor:new e};break;case`RectAreaLight`:r={color:new e,position:new P,halfWidth:new P,halfHeight:new P}}return t[n.id]=r,r}}}function eu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new C};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new C,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var tu=0;function nu(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function ru(e){let t=new El,n=eu(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new P);let i=new P,a=new ni,o=new ni;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(nu);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=tu++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function iu(e){let t=new ru(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function au(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new iu(e),t.set(n,[a])):r>=i.length?(a=new iu(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var ou=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,su=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,cu=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],lu=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],uu=new ni,du=new P,fu=new P;function pu(e,t,n){let r=new xe,i=new C,a=new C,o=new gr,s=new mn,c=new ht,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new _i({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new C},radius:{value:4}},vertexShader:ou,fragmentShader:su}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new st;m.setAttribute(`position`,new A(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new K(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(H(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){H(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){H(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new ot(i.x,i.y,{format:Tr,type:v,minFilter:w,magFilter:w,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new si(i.x,i.y,Si),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=Ct,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=oi,d.map.depthTexture.magFilter=oi}else l.isPointLight?(d.map=new ua(i.x),d.map.depthTexture=new or(i.x,tt)):(d.map=new ot(i.x,i.y),d.map.depthTexture=new si(i.x,i.y,tt)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=Ct,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=w,d.map.depthTexture.magFilter=w):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=oi,d.map.depthTexture.magFilter=oi);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),du.setFromMatrixPosition(l.matrixWorld),e.position.copy(du),fu.copy(e.position),fu.add(cu[t]),e.up.copy(lu[t]),e.lookAt(fu),e.updateMatrixWorld(),n.makeTranslation(-du.x,-du.y,-du.z),uu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(uu,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),x(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&y(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function y(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new ot(i.x,i.y,{format:Tr,type:v}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function b(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,S)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function x(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=b(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=b(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)x(l[e],i,a,o,s,c)}function S(e){e.target.removeEventListener(`dispose`,S);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function mu(t,n){let r=new function(){let e=!1,n=new gr,r=null,i=new gr(0,0,0,0);return{setMask:function(n){r!==n&&!e&&(t.colorMask(n,n,n,n),r=n)},setLocked:function(t){e=t},setClear:function(e,r,a,o,s){s===!0&&(e*=o,r*=o,a*=o),n.set(e,r,a,o),i.equals(n)===!1&&(t.clearColor(e,r,a,o),i.copy(n))},reset:function(){e=!1,r=null,i.set(-1,0,0,0)}}},i=new function(){let e=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let t=n.get(`EXT_clip_control`);e?t.clipControlEXT(t.LOWER_LEFT_EXT,t.ZERO_TO_ONE_EXT):t.clipControlEXT(t.LOWER_LEFT_EXT,t.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(e){e?I(t.DEPTH_TEST):oe(t.DEPTH_TEST)},setMask:function(n){i!==n&&!e&&(t.depthMask(n),i=n)},setFunc:function(e){if(r&&(e=pr[e]),a!==e){switch(e){case 0:t.depthFunc(t.NEVER);break;case 1:t.depthFunc(t.ALWAYS);break;case 2:t.depthFunc(t.LESS);break;case 3:t.depthFunc(t.LEQUAL);break;case 4:t.depthFunc(t.EQUAL);break;case 5:t.depthFunc(t.GEQUAL);break;case 6:t.depthFunc(t.GREATER);break;case 7:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}a=e}},setLocked:function(t){e=t},setClear:function(e){o!==e&&(o=e,r&&(e=1-e),t.clearDepth(e))},reset:function(){e=!1,i=null,a=null,o=null,r=!1}}},a=new function(){let e=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){e||(n?I(t.STENCIL_TEST):oe(t.STENCIL_TEST))},setMask:function(r){n!==r&&!e&&(t.stencilMask(r),n=r)},setFunc:function(e,n,o){(r!==e||i!==n||a!==o)&&(t.stencilFunc(e,n,o),r=e,i=n,a=o)},setOp:function(e,n,r){(o!==e||s!==n||c!==r)&&(t.stencilOp(e,n,r),o=e,s=n,c=r)},setLocked:function(t){e=t},setClear:function(e){l!==e&&(t.clearStencil(e),l=e)},reset:function(){e=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},o={},s=new WeakMap,c={},l={},u={},d=new WeakMap,f=[],p=null,m=!1,h=null,g=null,_=null,v=null,y=null,b=null,x=null,S=new e(0,0,0),C=0,w=!1,T=null,E=null,D=null,O=null,k=null,A=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,M=0,N=t.getParameter(t.VERSION);N.indexOf(`WebGL`)===-1?N.indexOf(`OpenGL ES`)!==-1&&(M=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),j=M>=2):(M=parseFloat(/^WebGL (\d)/.exec(N)[1]),j=M>=1);let P=null,ee={},te=t.getParameter(t.SCISSOR_BOX),ne=t.getParameter(t.VIEWPORT),re=new gr().fromArray(te),ie=new gr().fromArray(ne);function ae(e,n,r,i){let a=new Uint8Array(4),o=t.createTexture();t.bindTexture(e,o),t.texParameteri(e,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(e,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let o=0;o<r;o++)e===t.TEXTURE_3D||e===t.TEXTURE_2D_ARRAY?t.texImage3D(n,0,t.RGBA,1,1,i,0,t.RGBA,t.UNSIGNED_BYTE,a):t.texImage2D(n+o,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,a);return o}let F={};F[t.TEXTURE_2D]=ae(t.TEXTURE_2D,t.TEXTURE_2D,1),F[t.TEXTURE_CUBE_MAP]=ae(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),F[t.TEXTURE_2D_ARRAY]=ae(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),F[t.TEXTURE_3D]=ae(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),i.setClear(1),a.setClear(0),I(t.DEPTH_TEST),i.setFunc(3),ue(!1),de(1),I(t.CULL_FACE),le(0);function I(e){c[e]!==!0&&(t.enable(e),c[e]=!0)}function oe(e){c[e]!==!1&&(t.disable(e),c[e]=!1)}let se={100:t.FUNC_ADD,101:t.FUNC_SUBTRACT,102:t.FUNC_REVERSE_SUBTRACT};se[103]=t.MIN,se[104]=t.MAX;let ce={200:t.ZERO,201:t.ONE,202:t.SRC_COLOR,204:t.SRC_ALPHA,210:t.SRC_ALPHA_SATURATE,208:t.DST_COLOR,206:t.DST_ALPHA,203:t.ONE_MINUS_SRC_COLOR,205:t.ONE_MINUS_SRC_ALPHA,209:t.ONE_MINUS_DST_COLOR,207:t.ONE_MINUS_DST_ALPHA,211:t.CONSTANT_COLOR,212:t.ONE_MINUS_CONSTANT_COLOR,213:t.CONSTANT_ALPHA,214:t.ONE_MINUS_CONSTANT_ALPHA};function le(e,n,r,i,a,o,s,c,l,u){if(e===0)m===!0&&(oe(t.BLEND),m=!1);else if(m===!1&&(I(t.BLEND),m=!0),e!==5){if(e!==h||u!==w){if((g!==100||y!==100)&&(t.blendEquation(t.FUNC_ADD),g=100,y=100),u)switch(e){case 1:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case 2:t.blendFunc(t.ONE,t.ONE);break;case 3:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case 4:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:ti(`WebGLState: Invalid blending: `,e)}else switch(e){case 1:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case 2:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case 3:ti(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:ti(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:ti(`WebGLState: Invalid blending: `,e)}_=null,v=null,b=null,x=null,S.set(0,0,0),C=0,h=e,w=u}}else a||=n,o||=r,s||=i,(n!==g||a!==y)&&(t.blendEquationSeparate(se[n],se[a]),g=n,y=a),(r!==_||i!==v||o!==b||s!==x)&&(t.blendFuncSeparate(ce[r],ce[i],ce[o],ce[s]),_=r,v=i,b=o,x=s),(c.equals(S)===!1||l!==C)&&(t.blendColor(c.r,c.g,c.b,l),S.copy(c),C=l),h=e,w=!1}function ue(e){T!==e&&(e?t.frontFace(t.CW):t.frontFace(t.CCW),T=e)}function de(e){e===0?oe(t.CULL_FACE):(I(t.CULL_FACE),e!==E&&(e===1?t.cullFace(t.BACK):e===2?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))),E=e}function fe(e,n,r){e?(I(t.POLYGON_OFFSET_FILL),(O!==n||k!==r)&&(O=n,k=r,i.getReversed()&&(n=-n,r=-r),t.polygonOffset(n,r))):oe(t.POLYGON_OFFSET_FILL)}return{buffers:{color:r,depth:i,stencil:a},enable:I,disable:oe,bindFramebuffer:function(e,n){return u[e]!==n&&(t.bindFramebuffer(e,n),u[e]=n,e===t.DRAW_FRAMEBUFFER&&(u[t.FRAMEBUFFER]=n),e===t.FRAMEBUFFER&&(u[t.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(e,n){let r=f,i=!1;if(e){(r=d.get(n))===void 0&&(r=[],d.set(n,r));let a=e.textures;if(r.length!==a.length||r[0]!==t.COLOR_ATTACHMENT0){for(let e=0,n=a.length;e<n;e++)r[e]=t.COLOR_ATTACHMENT0+e;r.length=a.length,i=!0}}else r[0]!==t.BACK&&(r[0]=t.BACK,i=!0);i&&t.drawBuffers(r)},useProgram:function(e){return p!==e&&(t.useProgram(e),p=e,!0)},setBlending:le,setMaterial:function(e,n){e.side===2?oe(t.CULL_FACE):I(t.CULL_FACE);let o=e.side===1;n&&(o=!o),ue(o),e.blending===1&&e.transparent===!1?le(0):le(e.blending,e.blendEquation,e.blendSrc,e.blendDst,e.blendEquationAlpha,e.blendSrcAlpha,e.blendDstAlpha,e.blendColor,e.blendAlpha,e.premultipliedAlpha),i.setFunc(e.depthFunc),i.setTest(e.depthTest),i.setMask(e.depthWrite),r.setMask(e.colorWrite);let s=e.stencilWrite;a.setTest(s),s&&(a.setMask(e.stencilWriteMask),a.setFunc(e.stencilFunc,e.stencilRef,e.stencilFuncMask),a.setOp(e.stencilFail,e.stencilZFail,e.stencilZPass)),fe(e.polygonOffset,e.polygonOffsetFactor,e.polygonOffsetUnits),e.alphaToCoverage===!0?I(t.SAMPLE_ALPHA_TO_COVERAGE):oe(t.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ue,setCullFace:de,setLineWidth:function(e){e!==D&&(j&&t.lineWidth(e),D=e)},setPolygonOffset:fe,setScissorTest:function(e){e?I(t.SCISSOR_TEST):oe(t.SCISSOR_TEST)},activeTexture:function(e){e===void 0&&(e=t.TEXTURE0+A-1),P!==e&&(t.activeTexture(e),P=e)},bindTexture:function(e,n,r){r===void 0&&(r=P===null?t.TEXTURE0+A-1:P);let i=ee[r];i===void 0&&(i={type:void 0,texture:void 0},ee[r]=i),(i.type!==e||i.texture!==n)&&(P!==r&&(t.activeTexture(r),P=r),t.bindTexture(e,n||F[e]),i.type=e,i.texture=n)},unbindTexture:function(){let e=ee[P];e!==void 0&&e.type!==void 0&&(t.bindTexture(e.type,null),e.type=void 0,e.texture=void 0)},compressedTexImage2D:function(){try{t.compressedTexImage2D(...arguments)}catch(e){ti(`WebGLState:`,e)}},compressedTexImage3D:function(){try{t.compressedTexImage3D(...arguments)}catch(e){ti(`WebGLState:`,e)}},texImage2D:function(){try{t.texImage2D(...arguments)}catch(e){ti(`WebGLState:`,e)}},texImage3D:function(){try{t.texImage3D(...arguments)}catch(e){ti(`WebGLState:`,e)}},pixelStorei:function(e,n){l[e]!==n&&(t.pixelStorei(e,n),l[e]=n)},getParameter:function(e){return l[e]===void 0?t.getParameter(e):l[e]},updateUBOMapping:function(e,n){let r=s.get(n);r===void 0&&(r=new WeakMap,s.set(n,r));let i=r.get(e);i===void 0&&(i=t.getUniformBlockIndex(n,e.name),t.uniformBlockBinding(n,i,i),r.set(e,i))},uniformBlockBinding:function(e,n,r){let i=s.get(n).get(e);o[i]!==r&&(t.bindBufferBase(t.UNIFORM_BUFFER,i,r),o[i]=r)},texStorage2D:function(){try{t.texStorage2D(...arguments)}catch(e){ti(`WebGLState:`,e)}},texStorage3D:function(){try{t.texStorage3D(...arguments)}catch(e){ti(`WebGLState:`,e)}},texSubImage2D:function(){try{t.texSubImage2D(...arguments)}catch(e){ti(`WebGLState:`,e)}},texSubImage3D:function(){try{t.texSubImage3D(...arguments)}catch(e){ti(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{t.compressedTexSubImage2D(...arguments)}catch(e){ti(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{t.compressedTexSubImage3D(...arguments)}catch(e){ti(`WebGLState:`,e)}},scissor:function(e){re.equals(e)===!1&&(t.scissor(e.x,e.y,e.z,e.w),re.copy(e))},viewport:function(e){ie.equals(e)===!1&&(t.viewport(e.x,e.y,e.z,e.w),ie.copy(e))},reset:function(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),i.setReversed(!1),t.clearDepth(1),t.stencilMask(0xffffffff),t.stencilFunc(t.ALWAYS,0,0xffffffff),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),c={},l={},P=null,ee={},u={},o={},d=new WeakMap,f=[],p=null,m=!1,h=null,g=null,_=null,v=null,y=null,b=null,x=null,S=new e(0,0,0),C=0,w=!1,T=null,E=null,D=null,O=null,k=null,re.set(0,0,t.canvas.width,t.canvas.height),ie.set(0,0,t.canvas.width,t.canvas.height),r.reset(),i.reset(),a.reset()}}}function hu(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new C,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):tn(`canvas`)}function v(e,t,n){let r=1,i=Se(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),H(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&H(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];H(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||H(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?lt:nn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function T(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,H(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function E(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function D(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function O(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function k(e){j(e.target)}function A(e){M(e.target)}function j(e){e.removeEventListener(`dispose`,k),O(e),N(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function M(e){e.removeEventListener(`dispose`,A),O(e),te(e)}function N(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&P(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function P(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function te(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&j(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let ne=0;function re(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ie(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)H(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)H(`WebGLRenderer: Texture marked for update but image is incomplete`);else{de(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ae(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?fe(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let F={[G]:e.REPEAT,[pe]:e.CLAMP_TO_EDGE,[Tn]:e.MIRRORED_REPEAT},I={[oi]:e.NEAREST,[an]:e.NEAREST_MIPMAP_NEAREST,[Tt]:e.NEAREST_MIPMAP_LINEAR,[w]:e.LINEAR,[_r]:e.LINEAR_MIPMAP_NEAREST,[ee]:e.LINEAR_MIPMAP_LINEAR},oe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function se(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&H(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,F[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,F[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,F[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,I[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,I[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,oe[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ce(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,k),D(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=re(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&P(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function le(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ue(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=le(n.start,r.width,4),c=le(t.start,r.width,4);n.start<=i+1&&a===c&&le(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function de(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ce(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=nn.getPrimaries(nn.workingColorSpace),r=o.colorSpace===``?null:nn.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=xe(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);se(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,C=u.dataReady,w=E(o,t);if(o.isDepthTexture)m=T(o.format===er,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,w,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?C&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,w,m,t.width,t.height),C&&ue(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,w,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(C){if(o.layerUpdates.size>0){let t=yr(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?C&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,w,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?C&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?C&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,w,m,t.width,t.height,t.depth),C){if(o.layerUpdates.size>0){let i=yr(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,w,m,t.width,t.height,t.depth),C&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,w,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<w;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=Se(g[0]);n.texStorage2D(e.TEXTURE_2D,w,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?C&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=Se(t);n.texStorage2D(e.TEXTURE_2D,w,m,r.width,r.height)}C&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function fe(t,o,s){if(o.image.length!==6)return;let c=ce(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=nn.getPrimaries(nn.workingColorSpace),r=o.colorSpace===``?null:nn.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=xe(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),C=o.isVideoTexture!==!0,w=u.__version===void 0||c===!0,D=l.dataReady,O=E(o,h),k;if(se(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=T(o.format===er,o.type),w){if(C)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){C&&w&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?C?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):C?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,C&&w){k.length>0&&O++;let t=Se(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){C?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;C?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{C?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];C?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function me(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),be(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ye(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function he(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=T(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;be(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);be(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ge(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ae(i.depthTexture,0):ie(i.depthTexture,0);let u=c.__webglTexture,d=ye(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)be(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)be(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function _e(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ge(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ge(i.__webglFramebuffer[0],t,0):ge(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),he(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),he(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ve=[];function ye(e){return Math.min(i.maxSamples,e.samples)}function be(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function xe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(nn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&H(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):ti(`WebGLTextures: Unsupported texture color space:`,n)),t}function Se(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ne;return e>=i.maxTextures&&H(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ne+=1,e},this.resetTextureUnits=function(){ne=0},this.getTextureUnits=function(){return ne},this.setTextureUnits=function(e){ne=e},this.setTexture2D=ie,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?de(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?de(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ae,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&me(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&_e(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,A),D(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&be(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ye(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),he(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),se(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)me(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else me(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),se(c,a),me(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),se(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)me(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else me(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&_e(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(be(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ve.length=0,ve.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ve.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ve))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=me,this.useMultisampledRTT=be,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?M(t):j(t))}m.clear(),d.clear()}}function gu(e,t){return{convert:function(n,r=``){let i,a=nn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var _u=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vu=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,yu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new dn(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new _i({vertexShader:_u,fragmentShader:vu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new K(new li(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bu=class extends rr{constructor(e,t){super();let n=this,r=null,a=1,o=null,s=`local-floor`,c=1,l=null,u=null,d=null,f=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,_=new yu,v={},y=t.getContextAttributes(),b=null,x=null,S=[],w=[],T=new C,E=null,D=null,O=new cn;O.viewport=new gr;let k=new cn;k.viewport=new gr;let A=[O,k],j=new rt,M=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=S[e];return t===void 0&&(t=new z,S[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=S[e];return t===void 0&&(t=new z,S[e]=t),t.getGripSpace()},this.getHand=function(e){let t=S[e];return t===void 0&&(t=new z,S[e]=t),t.getHandSpace()};function P(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=S[t];n!==void 0&&(n.update(e.inputSource,e.frame,l||o),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,P),r.removeEventListener(`selectstart`,P),r.removeEventListener(`selectend`,P),r.removeEventListener(`squeeze`,P),r.removeEventListener(`squeezestart`,P),r.removeEventListener(`squeezeend`,P),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,te);for(let e=0;e<S.length;e++){let t=w[e];t!==null&&(w[e]=null,S[e].disconnect(t))}M=null,N=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(b),p=null,f=null,d=null,r=null,x=null,F.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(T.width,T.height,!1),D!==null){let e=D.camera;e.fov=D.fov,e.zoom=D.zoom,e.updateProjectionMatrix(),D=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){a=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){s=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(e){l=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&h&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,P),r.addEventListener(`selectstart`,P),r.addEventListener(`selectend`,P),r.addEventListener(`squeeze`,P),r.addEventListener(`squeezestart`,P),r.addEventListener(`squeezeend`,P),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,te),y.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(T),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,o=null,s=null;y.depth&&(s=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?er:Ct,o=y.stencil?wi:tt);let c={colorFormat:t.RGBA8,depthFormat:s,scaleFactor:a};d=this.getBinding(),f=d.createProjectionLayer(c),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new ot(f.textureWidth,f.textureHeight,{format:i,type:ne,depthTexture:new si(f.textureWidth,f.textureHeight,o,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new ot(p.framebufferWidth,p.framebufferHeight,{format:i,type:ne,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(s),F.setContext(r),F.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function te(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,S[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<S.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=S[r];i&&i.connect(n)}}function re(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),j.near=k.near=O.near=t,j.far=k.far=O.far=n,(M!==j.near||N!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),M=j.near,N=j.far),j.layers.mask=e.layers.mask|6,O.layers.mask=j.layers.mask&-5,k.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;re(j,i);for(let e=0;e<a.length;e++)re(a[e],i);j.projectionMatrix.copy(O.projectionMatrix),j.projectionMatrixInverse.copy(O.projectionMatrixInverse),D===null&&e.isPerspectiveCamera&&(D={camera:e,fov:e.fov,zoom:e.zoom}),ie(e,j,i)};function ie(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=g*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(f!==null||p!==null)return c},this.setFoveation=function(e){c=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(j)},this.getCameraTexture=function(e){return v[e]};let ae=null,F=new Ei;F.setAnimationLoop(function(t,i){if(u=i.getViewerPose(l||o),m=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(x,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(x))}let o=A[n];o===void 0&&(o=new cn,o.layers.enable(n),o.viewport=new gr,A[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new dn,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<S.length;e++){let t=w[e],n=S[e];t!==null&&n!==void 0&&n.update(t,i,l||o)}ae&&ae(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){ae=e},this.dispose=function(){}}},xu=new ni,Su=new W;Su.set(-1,0,0,0,1,0,0,0,1);function Cu(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(xu.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Su),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,pn(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function wu(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?H(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):H(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var Tu=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Eu=null;function ed(){return Eu===null&&(Eu=new Er(Tu,16,16,Tr,v),Eu.name=`DFG_LUT`,Eu.minFilter=w,Eu.magFilter=w,Eu.wrapS=pe,Eu.wrapT=pe,Eu.generateMipmaps=!1,Eu.needsUpdate=!0),Eu}var td=class{constructor(n={}){let{canvas:r=t(),context:i=null,depth:a=!0,stencil:o=!1,alpha:s=!1,antialias:c=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:m=!1,outputBufferType:h=ne}=n;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<`u`&&i instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);g=i.getContextAttributes().alpha}else g=s;let _=h,y=new Set([_n,St,Et]),b=new Set([ne,tt,it,wi,T,Ee]),x=new Uint32Array(4),S=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[]},w=null,E=null,D=[],O=[],k=null;this.domElement=r,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,j=!1,M=null,N=null,te=null,re=null;this._outputColorSpace=ui;let ie=0,ae=0,F=null,I=-1,oe=null,se=new gr,ce=new gr,le=null,ue=new e(0),de=0,fe=r.width,pe=r.height,me=1,he=null,ge=null,_e=new gr(0,0,fe,pe),ve=new gr(0,0,fe,pe),ye=!1,be=new xe,Se=new d,Ce=!1,we=!1,Te=new ni,et=new P,L=new gr,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rt=!1;function at(){return F===null?me:1}let R=i;function st(e,t){return r.getContext(e,t)}let lt,ut,z,dt,B,V,ft,pt,ht,gt,_t,vt,yt,bt,xt,U,Ct,wt,Tt,en,tn,W,rn;try{let e={alpha:!0,depth:a,stencil:o,antialias:c,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:p};if(`setAttribute`in r&&r.setAttribute(`data-engine`,`three.js r187`),r.addEventListener(`webglcontextlost`,on,!1),r.addEventListener(`webglcontextrestored`,sn,!1),r.addEventListener(`webglcontextcreationerror`,cn,!1),R===null){let t=`webgl2`;if((R=st(t,e))===null)throw st(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}an()}catch(e){throw r.removeEventListener(`webglcontextlost`,on,!1),r.removeEventListener(`webglcontextrestored`,sn,!1),r.removeEventListener(`webglcontextcreationerror`,cn,!1),ti(`WebGLRenderer: `+e.message),e}function an(){lt=new to(R),lt.init(),tn=new gu(R,lt),ut=new ca(R,lt,n,tn),z=new mu(R,lt),ut.reversedDepthBuffer&&m&&z.buffers.depth.setReversed(!0),N=R.createFramebuffer(),te=R.createFramebuffer(),re=R.createFramebuffer(),dt=new io(R),B=new xl,V=new hu(R,lt,z,B,ut,tn,dt),ft=new eo(A),pt=new ea(R),W=new oa(R,pt),ht=new no(R,pt,dt,W),gt=new oo(R,ht,pt,W,dt),wt=new ao(R,ut,V),xt=new la(B),_t=new bl(A,ft,lt,ut,W,xt),vt=new Cu(A,B),yt=new Tl,bt=new au(lt),Ct=new aa(A,ft,z,gt,g,l),U=new pu(A,gt,ut),rn=new wu(R,dt,ut,z),Tt=new sa(R,lt,dt),en=new ro(R,lt,dt),dt.programs=_t.programs,A.capabilities=ut,A.extensions=lt,A.properties=B,A.renderLists=yt,A.shadowMap=U,A.state=z,A.info=dt}_!==1009&&(k=new co(_,r.width,r.height,c,a,o));let G=new bu(A,R);this.xr=G,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=lt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=lt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(e){e!==void 0&&(me=e,this.setSize(fe,pe,!1))},this.getSize=function(e){return e.set(fe,pe)},this.setSize=function(e,t,n=!0){G.isPresenting?H(`WebGLRenderer: Can't change size while VR device is presenting.`):(fe=e,pe=t,r.width=Math.floor(e*me),r.height=Math.floor(t*me),n===!0&&(r.style.width=e+`px`,r.style.height=t+`px`),k!==null&&k.setSize(r.width,r.height),this.setViewport(0,0,e,t))},this.getDrawingBufferSize=function(e){return e.set(fe*me,pe*me).floor()},this.setDrawingBufferSize=function(e,t,n){fe=e,pe=t,me=n,r.width=Math.floor(e*n),r.height=Math.floor(t*n),this.setViewport(0,0,e,t)},this.setEffects=function(e){if(_===1009)ti(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){H(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}k.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(se)},this.getViewport=function(e){return e.copy(_e)},this.setViewport=function(e,t,n,r){e.isVector4?_e.set(e.x,e.y,e.z,e.w):_e.set(e,t,n,r),z.viewport(se.copy(_e).multiplyScalar(at()).round())},this.getScissor=function(e){return e.copy(ve)},this.setScissor=function(e,t,n,r){e.isVector4?ve.set(e.x,e.y,e.z,e.w):ve.set(e,t,n,r),z.scissor(ce.copy(ve).multiplyScalar(at()).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(e){z.setScissorTest(ye=e)},this.setOpaqueSort=function(e){he=e},this.setTransparentSort=function(e){ge=e},this.getClearColor=function(e){return e.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(F!==null){let t=F.texture.format;e=y.has(t)}if(e){let e=F.texture.type,t=b.has(e),n=Ct.getClearColor(),r=Ct.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(x[0]=i,x[1]=a,x[2]=o,x[3]=r,R.clearBufferuiv(R.COLOR,0,x)):(S[0]=i,S[1]=a,S[2]=o,S[3]=r,R.clearBufferiv(R.COLOR,0,S))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),M=e},this.dispose=function(){r.removeEventListener(`webglcontextlost`,on,!1),r.removeEventListener(`webglcontextrestored`,sn,!1),r.removeEventListener(`webglcontextcreationerror`,cn,!1),Ct.dispose(),yt.dispose(),bt.dispose(),V.dispose(),B.dispose(),ft.dispose(),gt.dispose(),ht.dispose(),W.dispose(),rn.dispose(),_t.dispose(),G.dispose(),G.removeEventListener(`sessionstart`,fn),G.removeEventListener(`sessionend`,pn),mn.stop()};function on(e){e.preventDefault(),mt(`WebGLRenderer: Context Lost.`),j=!0}function sn(){mt(`WebGLRenderer: Context Restored.`),j=!1;let e=dt.autoReset,t=U.enabled,n=U.autoUpdate,r=U.needsUpdate,i=U.type;an(),dt.autoReset=e,U.enabled=t,U.autoUpdate=n,U.needsUpdate=r,U.type=i}function cn(e){ti(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ln(e){let t=e.target;t.removeEventListener(`dispose`,ln),function(e){(function(e){let t=B.get(e).programs;t!==void 0&&(t.forEach(function(e){_t.releaseProgram(e)}),e.isShaderMaterial&&_t.releaseShaderCache(e))})(e),B.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=nt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=En(e,t,n,r,i);z.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=ht.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;W.setup(i,r,s,n,c);let h,g=Tt;if(c!==null&&(h=pt.get(c),(g=en).setIndex(h)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*at()),g.setMode(R.LINES)):g.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*at()),i.isLineSegments?g.setMode(R.LINES):i.isLineLoop?g.setMode(R.LINE_LOOP):g.setMode(R.LINE_STRIP)}else i.isPoints?g.setMode(R.POINTS):i.isSprite&&g.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(lt.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?pt.get(c).bytesPerElement:1,o=B.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function un(e,t,n,r){M!==null&&e.isNodeMaterial&&M.setObject(r,e),Ce===!0&&xt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Sn(e,t,r),e.side=0,e.needsUpdate=!0,Sn(e,t,r),e.side=2):Sn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),M!==null&&M.renderStart(e,t,n),E=bt.get(n),E.init(t),O.push(E),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(E.pushLight(e),e.castShadow&&E.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(E.pushLight(e),e.castShadow&&E.pushShadow(e))}),E.setupLights(),M!==null&&M.updateLights(E.state.lightsArray),we=this.localClippingEnabled,(Ce=xt.init(this.clippingPlanes,we))===!0&&xt.setGlobalState(this.clippingPlanes,t),M!==null&&U.render(E.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];un(o,n,t,e),r.add(o)}else un(i,n,t,e),r.add(i)}}),E=O.pop(),M!==null&&M.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=B.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}lt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let dn=null;function fn(){mn.stop()}function pn(){mn.start()}let mn=new Ei;mn.setAnimationLoop(function(e){dn&&dn(e)}),typeof self<`u`&&mn.setContext(self),this.setAnimationLoop=function(e){dn=e,G.setAnimationLoop(e),e===null?mn.stop():mn.start()},G.addEventListener(`sessionstart`,fn),G.addEventListener(`sessionend`,pn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){ti(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(j===!0)return;M!==null&&M.renderStart(e,t);let n=G.enabled===!0&&G.isPresenting===!0,r=k!==null&&(F===null||n)&&k.begin(A,F);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),G.enabled===!0&&G.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(G.cameraAutoUpdate===!0&&G.updateCamera(t),t=G.getCamera()),e.isScene===!0&&e.onBeforeRender(A,e,t,F),E=bt.get(e,O.length),E.init(t),E.state.textureUnits=V.getTextureUnits(),O.push(E),Te.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Se.setFromArrayCamera(t):be.setFromProjectionMatrix(Te,ct,t.reversedDepth),we=this.localClippingEnabled,Ce=xt.init(this.clippingPlanes,we),w=yt.get(e,D.length),w.init(),D.push(w),this.info.render.frame++,G.enabled===!0&&G.isPresenting===!0){let e=A.xr.getDepthSensingMesh();e!==null&&hn(e,t,-1/0,A.sortObjects)}hn(e,t,0,A.sortObjects),w.finish(),M!==null&&M.updateLights(E.state.lightsArray),A.sortObjects===!0&&w.sort(he,ge),(rt=G.enabled===!1||G.isPresenting===!1||G.hasDepthSensing()===!1)&&Ct.addToRenderList(w,e),this.info.autoReset===!0&&this.info.reset(),Ce===!0&&xt.beginShadows();let i=E.state.shadowsArray;if(U.render(i,e,t),Ce===!0&&xt.endShadows(),(r&&k.hasRenderPass())===!1){let n=w.opaque,r=w.transmissive;if(E.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)vn(n,r,e,i[t]);rt&&Ct.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];gn(w,e,n,n.viewport)}}else r.length>0&&vn(n,r,e,t),rt&&Ct.render(e),gn(w,e,t)}F!==null&&ae===0&&(V.updateMultisampleRenderTarget(F),V.updateRenderTargetMipmap(F)),r&&k.end(A),e.isScene===!0&&e.onAfterRender(A,e,t),W.resetDefaultState(),I=-1,oe=null,O.pop(),O.length>0?(E=O[O.length-1],V.setTextureUnits(E.state.textureUnits),Ce===!0&&xt.setGlobalState(A.clippingPlanes,E.state.camera)):E=null,D.pop(),w=D.length>0?D[D.length-1]:null,M!==null&&M.renderEnd()};function hn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)E.pushLight(e),e.castShadow&&E.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Se:be;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&L.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Te);let i=gt.update(e),a=e.material;a.visible&&w.push(e,i,a,n,L.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Se:be;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=gt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),L.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),L.copy(e.boundingSphere.center)),L.applyMatrix4(e.matrixWorld).applyMatrix4(Te)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&w.push(e,i,c,n,L.z,s,t)}}else a.visible&&w.push(e,i,a,n,L.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)hn(i[e],t,n,r)}function gn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;E.setupLightsView(n),Ce===!0&&xt.setGlobalState(A.clippingPlanes,n),r&&z.viewport(se.copy(r)),i.length>0&&yn(i,t,n),a.length>0&&yn(a,t,n),o.length>0&&yn(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function vn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[r.id]===void 0){let e=lt.has(`EXT_color_buffer_half_float`)||lt.has(`EXT_color_buffer_float`);E.state.transmissionRenderTarget[r.id]=new ot(1,1,{generateMipmaps:!0,type:e?v:ne,minFilter:ee,samples:Math.max(4,ut.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:nn.workingColorSpace})}let i=E.state.transmissionRenderTarget[r.id],a=r.viewport||se;i.setSize(a.z*A.transmissionResolutionScale,a.w*A.transmissionResolutionScale);let s=A.getRenderTarget(),c=A.getActiveCubeFace(),l=A.getActiveMipmapLevel();A.setRenderTarget(i),A.getClearColor(ue),(de=A.getClearAlpha())<1&&A.setClearColor(0xffffff,.5),A.clear(),rt&&Ct.render(n);let u=A.toneMapping;A.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),E.setupLightsView(r),Ce===!0&&xt.setGlobalState(A.clippingPlanes,r),yn(e,n,r),V.updateMultisampleRenderTarget(i),V.updateRenderTargetMipmap(i),lt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,bn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(V.updateMultisampleRenderTarget(i),V.updateRenderTargetMipmap(i))}A.setRenderTarget(s,c,l),A.setClearColor(ue,de),d!==void 0&&(r.viewport=d),A.toneMapping=u}function yn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&bn(o,t,n,s,l,c)}}function bn(e,t,n,r,i,a){M!==null&&i.isNodeMaterial&&M.setObject(e,i),e.onBeforeRender(A,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(A,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,A.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,A.renderBufferDirect(n,t,r,i,e,a),i.side=2):A.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(A,t,n,r,i,a)}function xn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Sn(e,t,n){t.isScene!==!0&&(t=nt);let r=B.get(e),i=E.state.lights,a=E.state.shadowsArray,o=i.state.version,s=_t.getParameters(e,i.state,a,t,n,E.state.lightProbeGridArray),c=_t.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ft.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ln),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Tn(e,s),d}else s.uniforms=_t.getUniforms(e),M!==null&&e.isNodeMaterial&&M.build(e,n,s),e.onBeforeCompile(s,A),d=_t.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=xt.uniform),Tn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=xn(E.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Cn(e,t,n,r,i){let a=B.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Sn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function wn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=vc.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Tn(e,t){let n=B.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function En(e,t,n,r,i){t.isScene!==!0&&(t=nt),V.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=F===null?A.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:nn.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ft.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(h=A.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=B.get(r),y=E.state.lights;if(Ce===!0&&(we===!0||e!==oe)){let t=e===oe&&r.id===I;xt.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==xt.numPlanes||v.numIntersection!==xt.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===xn(E.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?Cn(r,t,i,s,h):Sn(r,t,i),M&&r.isNodeMaterial&&M.onUpdateProgram(r,S,v));let w=!1,T=!1,D=!1,O=S.getUniforms(),k=v.uniforms;if(z.useProgram(S.program)&&(D=T=w=!0),r.id!==I&&(I=r.id,T=!0),w||oe!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(R,`projectionMatrix`,e.projectionMatrix),O.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(R,et.setFromMatrixPosition(e.matrixWorld)),ut.logarithmicDepthBuffer&&O.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),oe!==e&&(oe=e,D=T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&O.setValue(R,`sunShadowMap`,y.state.sunShadowMap,V),y.state.directionalShadowMap.length>0&&O.setValue(R,`directionalShadowMap`,y.state.directionalShadowMap,V),y.state.spotShadowMap.length>0&&O.setValue(R,`spotShadowMap`,y.state.spotShadowMap,V),y.state.pointShadowMap.length>0&&O.setValue(R,`pointShadowMap`,y.state.pointShadowMap,V)),i.isSkinnedMesh){O.setOptional(R,i,`bindMatrix`),O.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(R,`boneTexture`,e.boneTexture,V))}i.isBatchedMesh&&(O.setOptional(R,i,`batchingTexture`),O.setValue(R,`batchingTexture`,i._matricesTexture,V),O.setOptional(R,i,`batchingIdTexture`),O.setValue(R,`batchingIdTexture`,i._indirectTexture,V),O.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(R,`batchingColorTexture`,i._colorsTexture,V));let j=n.morphAttributes;if((j.position!==void 0||j.normal!==void 0||j.color!==void 0)&&wt.update(i,n,S),(T||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,O.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=ed()),T){if(O.setValue(R,`toneMappingExposure`,A.toneMappingExposure),v.needsLights&&er(k,D),a&&r.fog===!0&&vt.refreshFogUniforms(k,a),vt.refreshMaterialUniforms(k,r,me,pe,E.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=C,t=0;for(let n of E.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution}vc.upload(R,wn(v),k,V)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(vc.upload(R,wn(v),k,V),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(R,`center`,i.center),O.setValue(R,`modelViewMatrix`,i.modelViewMatrix),O.setValue(R,`normalMatrix`,i.normalMatrix),O.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];rn.update(n,S),rn.bind(n,S)}}return S}function er(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return ie},this.getActiveMipmapLevel=function(){return ae},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(e,t,n){let r=B.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),B.get(e.texture).__webglTexture=t,B.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=B.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){F=e,ie=t,ae=n;let r=null,i=!1,a=!1;if(e){let o=B.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),se.copy(e.viewport),ce.copy(e.scissor),le=e.scissorTest,z.viewport(se),z.scissor(ce),z.setScissorTest(le),I=-1;return}if(o.__webglFramebuffer===void 0)V.setupRenderTarget(e);else if(o.__hasExternalTextures)V.rebindTextures(e,B.get(e.texture).__webglTexture,B.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&B.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);V.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=B.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&V.useMultisampledRTT(e)===!1?B.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,se.copy(e.viewport),ce.copy(e.scissor),le=e.scissorTest}else se.copy(_e).multiplyScalar(me).floor(),ce.copy(ve).multiplyScalar(me).floor(),le=ye;if(n!==0&&(r=N),z.bindFramebuffer(R.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(se),z.scissor(ce),z.setScissorTest(le),i){let r=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=B.get(e.textures[t]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}I=-1};function tr(e){let t=B.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ut.textureFormatReadable(e.format),t.__typeReadable=ut.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){ti(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){z.bindFramebuffer(R.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=tr(o);if(u.__formatReadable===!1){ti(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){ti(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,tn.convert(c),tn.convert(l),a)}finally{let e=F===null?null:B.get(F).__webglFramebuffer;z.bindFramebuffer(R.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){z.bindFramebuffer(R.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let d=tr(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,f),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,tn.convert(l),tn.convert(u),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null);let p=F===null?null:B.get(F).__webglFramebuffer;z.bindFramebuffer(R.FRAMEBUFFER,p);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Cr(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,f),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(f),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;V.setTexture2D(e,0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=tn.convert(t.format),_=tn.convert(t.type),v;t.isData3DTexture?(V.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(V.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(V.setTexture2D(t,0),v=R.TEXTURE_2D),z.activeTexture(R.TEXTURE0),z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(R.UNPACK_ROW_LENGTH),b=z.getParameter(R.UNPACK_IMAGE_HEIGHT),x=z.getParameter(R.UNPACK_SKIP_PIXELS),S=z.getParameter(R.UNPACK_SKIP_ROWS),C=z.getParameter(R.UNPACK_SKIP_IMAGES);z.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(R.UNPACK_SKIP_PIXELS,l),z.pixelStorei(R.UNPACK_SKIP_ROWS,u),z.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=B.get(e),r=B.get(t),h=B.get(n.__renderTarget),g=B.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||B.has(e)){let n=B.get(e),r=B.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,te),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,re);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(R.UNPACK_ROW_LENGTH,y),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(R.UNPACK_SKIP_PIXELS,x),z.pixelStorei(R.UNPACK_SKIP_ROWS,S),z.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){B.get(e).__webglFramebuffer===void 0&&V.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?V.setTextureCube(e,0):e.isData3DTexture?V.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?V.setTexture2DArray(e,0):V.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){ie=0,ae=0,F=null,z.reset(),W.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ct}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nn._getDrawingBufferColorSpace(e),t.unpackColorSpace=nn._getUnpackColorSpace()}};function nd(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function rd(e){let t=new Map,n=new Map,r=e.clone();return id(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function id(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)id(e.children[r],t.children[r],n)}var ad=class extends R{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new dd(e)}),this.register(function(e){return new fd(e)}),this.register(function(e){return new pd(e)}),this.register(function(e){return new Sd(e)}),this.register(function(e){return new Cd(e)}),this.register(function(e){return new wd(e)}),this.register(function(e){return new hd(e)}),this.register(function(e){return new gd(e)}),this.register(function(e){return new _d(e)}),this.register(function(e){return new vd(e)}),this.register(function(e){return new ud(e)}),this.register(function(e){return new yd(e)}),this.register(function(e){return new md(e)}),this.register(function(e){return new xd(e)}),this.register(function(e){return new bd(e)}),this.register(function(e){return new cd(e)}),this.register(function(e){return new Td(e,Y.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new Td(e,Y.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new Ed(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=dt.extractUrlBase(e);a=dt.resolveURL(t,this.path)}else a=dt.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new ft(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===ef){try{a[Y.KHR_BINARY_GLTF]=new rf(e)}catch(e){r&&r(e);return}i=JSON.parse(a[Y.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new rp(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case Y.KHR_MATERIALS_UNLIT:a[t]=new ld;break;case Y.KHR_DRACO_MESH_COMPRESSION:a[t]=new af(i,this.dracoLoader);break;case Y.KHR_TEXTURE_TRANSFORM:a[t]=new of;break;case Y.KHR_MESH_QUANTIZATION:a[t]=new sf;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function od(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function sd(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var Y={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},cd=class{constructor(e){this.parser=e,this.name=Y.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){let n=this.parser,r=`light:`+t,i=n.cache.get(r);if(i)return i;let a=n.json,o=((a.extensions&&a.extensions[this.name]||{}).lights||[])[t],s,c=new e(0xffffff);o.color!==void 0&&c.setRGB(o.color[0],o.color[1],o.color[2],M);let l=o.range===void 0?0:o.range;switch(o.type){case`directional`:(s=new en(c)).target.position.set(0,0,-1),s.add(s.target);break;case`point`:s=new bi(c),s.distance=l;break;case`spot`:s=new le(c),s.distance=l,o.spot=o.spot||{},o.spot.innerConeAngle=o.spot.innerConeAngle===void 0?0:o.spot.innerConeAngle,o.spot.outerConeAngle=o.spot.outerConeAngle===void 0?Math.PI/4:o.spot.outerConeAngle,s.angle=o.spot.outerConeAngle,s.penumbra=1-o.spot.innerConeAngle/o.spot.outerConeAngle,s.target.position.set(0,0,-1),s.add(s.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+o.type)}return s.position.set(0,0,0),Sf(s,o),o.intensity!==void 0&&(s.intensity=o.intensity),s.name=n.createUniqueName(o.name||`light_`+t),i=Promise.resolve(s),n.cache.add(r,i),i}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},ld=class{constructor(){this.name=Y.KHR_MATERIALS_UNLIT}getMaterialType(){return br}extendParams(t,n,r){let i=[];t.color=new e(1,1,1),t.opacity=1;let a=n.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){let e=a.baseColorFactor;t.color.setRGB(e[0],e[1],e[2],M),t.opacity=e[3]}a.baseColorTexture!==void 0&&i.push(r.assignTexture(t,`map`,a.baseColorTexture,ui))}return Promise.all(i)}},ud=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=sd(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},dd=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return sd(this.parser,e,this.name)===null?null:wr}extendMaterialParams(e,t){let n=sd(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new C(e,e)}return Promise.all(r)}},fd=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return sd(this.parser,e,this.name)===null?null:wr}extendMaterialParams(e,t){let n=sd(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},pd=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_DISPERSION}getMaterialType(e){return sd(this.parser,e,this.name)===null?null:wr}extendMaterialParams(e,t){let n=sd(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},md=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return sd(this.parser,e,this.name)===null?null:wr}extendMaterialParams(e,t){let n=sd(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},hd=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_SHEEN}getMaterialType(e){return sd(this.parser,e,this.name)===null?null:wr}extendMaterialParams(t,n){let r=sd(this.parser,t,this.name);if(r===null)return Promise.resolve();let i=[];if(n.sheenColor=new e(0,0,0),n.sheenRoughness=0,n.sheen=1,r.sheenColorFactor!==void 0){let e=r.sheenColorFactor;n.sheenColor.setRGB(e[0],e[1],e[2],M)}return r.sheenRoughnessFactor!==void 0&&(n.sheenRoughness=r.sheenRoughnessFactor),r.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(n,`sheenColorMap`,r.sheenColorTexture,ui)),r.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(n,`sheenRoughnessMap`,r.sheenRoughnessTexture)),Promise.all(i)}},gd=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return sd(this.parser,e,this.name)===null?null:wr}extendMaterialParams(e,t){let n=sd(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},_d=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_VOLUME}getMaterialType(e){return sd(this.parser,e,this.name)===null?null:wr}extendMaterialParams(t,n){let r=sd(this.parser,t,this.name);if(r===null)return Promise.resolve();let i=[];n.thickness=r.thicknessFactor===void 0?0:r.thicknessFactor,r.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(n,`thicknessMap`,r.thicknessTexture)),n.attenuationDistance=r.attenuationDistance||1/0;let a=r.attenuationColor||[1,1,1];return n.attenuationColor=new e().setRGB(a[0],a[1],a[2],M),Promise.all(i)}},vd=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_IOR}getMaterialType(e){return sd(this.parser,e,this.name)===null?null:wr}extendMaterialParams(e,t){let n=sd(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},yd=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_SPECULAR}getMaterialType(e){return sd(this.parser,e,this.name)===null?null:wr}extendMaterialParams(t,n){let r=sd(this.parser,t,this.name);if(r===null)return Promise.resolve();let i=[];n.specularIntensity=r.specularFactor===void 0?1:r.specularFactor,r.specularTexture!==void 0&&i.push(this.parser.assignTexture(n,`specularIntensityMap`,r.specularTexture));let a=r.specularColorFactor||[1,1,1];return n.specularColor=new e().setRGB(a[0],a[1],a[2],M),r.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(n,`specularColorMap`,r.specularColorTexture,ui)),Promise.all(i)}},bd=class{constructor(e){this.parser=e,this.name=Y.EXT_MATERIALS_BUMP}getMaterialType(e){return sd(this.parser,e,this.name)===null?null:wr}extendMaterialParams(e,t){let n=sd(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},xd=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return sd(this.parser,e,this.name)===null?null:wr}extendMaterialParams(e,t){let n=sd(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},Sd=class{constructor(e){this.parser=e,this.name=Y.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},Cd=class{constructor(e){this.parser=e,this.name=Y.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},wd=class{constructor(e){this.parser=e,this.name=Y.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},Td=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},Ed=class{constructor(e){this.name=Y.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==df.TRIANGLES&&e.mode!==df.TRIANGLE_STRIP&&e.mode!==df.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new ni,n=new P,a=new u,s=new P(1,1,1),c=new se(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new yn(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new st,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new yn(t.array,t.itemSize,t.normalized))}nr.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},ef=`glTF`,tf=12,nf={JSON:0x4e4f534a,BIN:5130562},rf=class{constructor(e){this.name=Y.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,tf),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ef)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-tf,i=new DataView(e,tf),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===nf.JSON){let r=new Uint8Array(e,tf+a,t);this.content=n.decode(r)}else if(r===nf.BIN){let n=tf+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},af=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=Y.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=gf[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=gf[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=ff[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,M,n)})})}},of=class{constructor(){this.name=Y.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},sf=class{constructor(){this.name=Y.KHR_MESH_QUANTIZATION}},cf=class extends re{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},lf=new u,uf=class extends cf{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return lf.fromArray(i).normalize().toArray(i),i}},df={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ff={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},pf={9728:oi,9729:w,9984:an,9985:_r,9986:Tt,9987:ee},mf={33071:pe,33648:Tn,10497:G},hf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},gf={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},_f={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},vf={CUBICSPLINE:void 0,LINEAR:Ti,STEP:_e},yf={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function bf(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new U({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function xf(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function Sf(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function Cf(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function wf(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function Tf(e){let t,n=e.extensions&&e.extensions[Y.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+Ef(n.attributes):e.indices+`:`+Ef(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+Ef(e.targets[n]);return t}function Ef(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function ep(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function tp(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var np=new ni,rp=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new od,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>`u`||n&&r<17||i&&a<98?(this.textureLoader=new ae(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Sn(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ft(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return xf(i,a,r),Sf(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(!(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)})))throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Y.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(dt.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=hf[r.type],t=ff[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new A(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=hf[r.type],o=ff[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new x(f,u/s),t.cache.add(n,c)),p=new k(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new A(f,a,d);if(r.sparse!==void 0){let t=hf.SCALAR,n=ff[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new A(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=pf[n.magFilter]||1006,t.minFilter=pf[n.minFilter]||1008,t.wrapS=mf[n.wrapS]||1e3,t.wrapT=mf[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new vn(e);t.needsUpdate=!0,n(t)}),t.load(dt.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){return c===!0&&o.revokeObjectURL(s),Sf(e,a),e.userData.mimeType=a.mimeType||tp(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[Y.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[Y.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[Y.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new gi,he.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new E,he.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return U}loadMaterial(t){let n=this,r=this.json,i=this.extensions,a=r.materials[t],o,s={},c=a.extensions||{},l=[];if(c[Y.KHR_MATERIALS_UNLIT]){let e=i[Y.KHR_MATERIALS_UNLIT];o=e.getMaterialType(),l.push(e.extendParams(s,a,n))}else{let r=a.pbrMetallicRoughness||{};if(s.color=new e(1,1,1),s.opacity=1,Array.isArray(r.baseColorFactor)){let e=r.baseColorFactor;s.color.setRGB(e[0],e[1],e[2],M),s.opacity=e[3]}r.baseColorTexture!==void 0&&l.push(n.assignTexture(s,`map`,r.baseColorTexture,ui)),s.metalness=r.metallicFactor===void 0?1:r.metallicFactor,s.roughness=r.roughnessFactor===void 0?1:r.roughnessFactor,r.metallicRoughnessTexture!==void 0&&(l.push(n.assignTexture(s,`metalnessMap`,r.metallicRoughnessTexture)),l.push(n.assignTexture(s,`roughnessMap`,r.metallicRoughnessTexture))),o=this._invokeOne(function(e){return e.getMaterialType&&e.getMaterialType(t)}),l.push(Promise.all(this._invokeAll(function(e){return e.extendMaterialParams&&e.extendMaterialParams(t,s)})))}a.doubleSided===!0&&(s.side=2);let u=a.alphaMode||yf.OPAQUE;if(u===yf.BLEND?(s.transparent=!0,s.depthWrite=!1):(s.transparent=!1,u===yf.MASK&&(s.alphaTest=a.alphaCutoff===void 0?.5:a.alphaCutoff)),a.normalTexture!==void 0&&o!==br&&(l.push(n.assignTexture(s,`normalMap`,a.normalTexture)),s.normalScale=new C(1,1),a.normalTexture.scale!==void 0)){let e=a.normalTexture.scale;s.normalScale.set(e,e)}if(a.occlusionTexture!==void 0&&o!==br&&(l.push(n.assignTexture(s,`aoMap`,a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(s.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&o!==br){let t=a.emissiveFactor;s.emissive=new e().setRGB(t[0],t[1],t[2],M)}return a.emissiveTexture!==void 0&&o!==br&&l.push(n.assignTexture(s,`emissiveMap`,a.emissiveTexture,ui)),Promise.all(l).then(function(){let e=new o(s);return a.name&&(e.name=a.name),Sf(e,a),n.associations.set(e,{materials:t}),a.extensions&&xf(i,e,a),e})}createUniqueName(e){let t=ye.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[Y.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return ap(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=Tf(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[Y.KHR_DRACO_MESH_COMPRESSION]?i(o):ap(new st,o,t),o.mode===df.TRIANGLE_STRIP?e=e.then(e=>nd(e,1)):o.mode===df.TRIANGLE_FAN&&(e=e.then(e=>nd(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?bf(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===df.TRIANGLES||u.mode===df.TRIANGLE_STRIP||u.mode===df.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new Ce(l,f):new K(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===df.LINES)d=new at(l,f);else if(u.mode===df.LINE_STRIP)d=new nt(l,f);else if(u.mode===df.LINE_LOOP)d=new et(l,f);else if(u.mode===df.POINTS)d=new vt(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&wf(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),Sf(d,i),u.extensions&&xf(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&xf(r,c[0],i),c[0];let l=new we;i.extensions&&xf(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,r=this.json.cameras[e],i=r[r.type];if(!i)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return r.type===`perspective`?t=new cn(n.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):r.type===`orthographic`&&(t=new un(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),r.name&&(t.name=this.createUniqueName(r.name)),Sf(t,r),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new ni;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new mi(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new Te(i,void 0,l);return Sf(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,np)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new P().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if((o=i.isBone===!0?new S:t.length>1?new we:t.length===1?t[0]:new nr)!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),Sf(o,i),i.extensions&&xf(n,o,i),i.matrix!==void 0){let e=new ni;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new we;n.name&&(i.name=r.createUniqueName(n.name)),Sf(i,n),n.extensions&&xf(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(rd(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof he||e instanceof vn)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[],c;function l(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}switch(_f[i.path]===_f.weights?(l(e),e.isGroup&&e.children.forEach(l)):s.push(o),_f[i.path]){case _f.weights:c=fr;break;case _f.rotation:c=pi;break;case _f.translation:case _f.scale:c=j;break;default:c=n.itemSize===1?fr:j}let u=r.interpolation===void 0?Ti:vf[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+_f[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=ep(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof pi?uf:cf)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function ip(e,t,n){let r=t.attributes,i=new N;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new P(t[0],t[1],t[2]),new P(a[0],a[1],a[2])),e.normalized){let t=ep(ff[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new P,t=new P;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=ep(ff[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new _;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function ap(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=gf[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return nn.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${nn.workingColorSpace}" not supported.`),Sf(e,t),ip(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:Cf(e,t.targets,n)})}var op=new URL(`salmon fish 3d model-CIqQtwE4.glb`,import.meta.url).href,sp=new URL(`salmon fish 3d model (1)-DFAUmi0Y.glb`,import.meta.url).href,cp=new URL(`salmon fillet 3d model-DiQQmOCg.glb`,import.meta.url).href,lp=new URL(`実写のヒグマ3dモデル-7Vxc2Hfo.glb`,import.meta.url).href,up=new URL(`bald eagle 3d model-DHGaUDii.glb`,import.meta.url).href,dp=new URL(`black raven 3d model-ynwWajvH.glb`,import.meta.url).href,fp=[46,101,157],pp=1.9,mp=1.2199999999999998,hp=1.38,gp=1.38,{clamp:_p,lerp:vp,smoothstep:yp}=n;function bp(e=Math.random){return Sp(215,[15,47,130,165,201,289,322,356],mp,e)}function xp(e=Math.random){return Sp(615,[12,38,63,114,140,191],1.3599999999999999,e)}function Sp(e,t,n,r){return t.map((t,i)=>{let a=i%2==0,o=r()<.5?-1:1;return{kind:a?`crow`:`hawk`,phase:`waiting`,trigger:e+t,lock:n,age:0,x:0,s:0,y:0,yaw:0,side:o,target:null,choice:r(),lethal:!a&&r()<.25,reactions:[.16,.38,.52,.32].map(e=>e+r()*.21),wingmen:a?Array.from({length:3},()=>({})):[]}})}function Cp(e=Math.random){let t=fp[Math.floor(e()*(fp.length+1))];return{kind:`eagle`,lock:mp,phase:t==null?`away`:`waiting`,trigger:t,age:0,x:0,s:0,y:0,yaw:0,target:null,side:e()<.5?-1:1,choice:e(),lethal:e()<.25}}function wp(e,t){return(t.kind===`eagle`?e.s<215:t.trigger<615?e.s>=215&&e.s<615:e.s>=615&&e.s<843)&&!Ci(e.s)&&!e.dead&&!e.thrown&&!e.carried&&e.grace<=0&&e.finishTime==null}function Tp(e,t){if(t?.phase!==`locked`||!wp(e,t))return!1;if(t.target===e)return!0;if(t.kind!==`crow`)return!1;let n=e.s+e.speed*(pp-t.age),r=e.x+y(n)-y(e.s);return Math.abs(n-t.hitS)<1.3&&Math.abs(r-t.hitX)<2.1}function Ep(e,t){let{player:n,opponents:r}=t,i=r.filter(t=>wp(t,e)&&t.s>=n.s-3&&t.s<=n.s+5&&Math.abs(t.x-n.x)<7),a=wp(n,e)&&(!i.length||e.choice<.55),o=wp(n,e)?(e.choice-.55)/.45:e.choice,s=a?n:i[Math.floor(o*i.length)];s&&(e.phase=`dive`,e.target=s,e.age=0,e.fromS=s.s+29,e.fromX=y(e.fromS)+s.x-y(s.s)+e.side*6,e.x=e.fromX,e.s=e.fromS,e.base=L(s.s),e.y=e.base+6.4)}function em(e){let t=e.target,n=pp-e.age;e.hitS=t.s+_p(t.speed,0,8.4)*n;let r=Math.min(1,D(e.hitS)/D(t.s));e.hitX=y(e.hitS)+(t.x-y(t.s))*r+t.vx*.26}function tm(e){e.phase=`leave`,e.age=0,e.target=null,e.fromX=e.x,e.fromS=e.s,e.fromY=e.y,e.fromYaw=e.yaw}function nm(e,t,n){if(e.kind===`crow`){for(let n of t)!wp(n,e)||n.dive>=.4||n.breaching||Math.abs(n.y-e.y)>.65||Math.hypot((n.x-e.x)*.55,n.s-e.s)<1.14&&(n.slowed=1.55);for(let t of[e,...e.wingmen])t.y<e.base+.32&&n?.(t.x,e.base,t.s,.47,28);return tm(e)}e.y<e.base+.32&&n?.(e.x,e.base,e.s,1.15);let r=.65,i=null;for(let n of t){if(!wp(n,e)||n.dive>=.4||n.breaching||n.y>e.y+.48)continue;let t=Math.hypot(e.x-n.x,(e.s-n.s)*.8,n.y-(e.y-.035));t<r&&(r=t,i=n)}if(!i)return tm(e);i.vx=i.vy=i.speed=i.jumpBuffer=0,i.dive=0,e.lethal&&r<.45?(i.dead=!0,i.airborne=!1,i.deathYaw=e.yaw,n?.(i.x,e.base,i.s,1.5),tm(e)):(e.target=i,e.age=0,e.phase=`carry`,e.grabX=e.x=i.x,e.grabS=e.s=i.s,e.grabY=i.y,i.airborne=i.carried=!0)}function rm(e){let t=Math.min(1,e.age/hp),n=e.target,r=5*(1-(1-t)**1.34);e.s=e.grabS-r,e.x=e.grabX+y(e.s)-y(e.grabS)+.38*e.side*Math.sin(Math.PI*t),e.y=.1+vp(e.grabY,e.base+gp,t)+1.19*Math.sin(Math.PI*t),n.x=e.x,n.s=e.s,n.y=e.y-.1,n.jumpBuffer=0,t>=1&&(n.carried=!1,n.dropping=!0,n.grace=2.5,n.vy=-1.55,tm(e))}function im(e){let t=yp(e.y-e.base,0,4);e.wingmen.forEach((n,r)=>{let i=[-1,1,-2][r]*e.side,a=i*(1.03+t*.77),o=(r===1?-1:1)*(.49+t*1.35)*Math.abs(i);n.x=e.x+Math.cos(e.yaw)*a+Math.sin(e.yaw)*o,n.s=e.s+Math.sin(e.yaw)*a-Math.cos(e.yaw)*o,n.y=e.y+.025+(.12+.39*t)*(1+Math.sin(e.age*5+r*2+(e.phase===`leave`?pp*5:0))),n.yaw=e.yaw+.12*Math.sign(i)*t})}function am(e,t,n,r){if(!e||e.phase===`away`)return;if(e.phase===`waiting`){if(t.player.s<e.trigger)return;if(t.player.s>e.trigger+4){e.phase=`away`;return}if(Ep(e,t),e.phase===`waiting`)return}let i=e.x,a=e.s;if(e.age+=n,e.phase===`leave`){let t=e.age,r=e.fromYaw+e.side*Math.min(1,t)*.68;e.x+=Math.sin(r)*n*(6+4*t),e.s-=Math.cos(r)*n*(6+4*t),e.y=e.fromY+4.9*t+t*t,t>2&&(e.phase=`away`)}else if(e.phase===`carry`)rm(e);else{e.phase===`dive`&&(em(e),e.age>=e.lock&&(e.phase=`locked`));let t=Math.min(1,e.age/pp),n=t+.28*t*(1-t);e.x=vp(e.fromX,e.hitX,n),e.s=vp(e.fromS,e.hitS,n),e.y=e.base+.035+6.365*(1-t)**1.65,e.kind!==`eagle`&&(e.y+=Math.max(0,e.target.y-e.base)*yp(e.age,e.lock,pp))}if(Math.hypot(e.x-i,e.s-a)>.001&&e.phase!==`away`){let t=Math.atan2(e.x-i,a-e.s)-e.yaw;e.yaw+=Math.atan2(Math.sin(t),Math.cos(t))*(1-Math.exp(-n*12))}e.kind===`crow`&&im(e),e.phase===`locked`&&e.age>=1.9&&nm(e,t.racers,r)}function om(e){return!e||e.phase===`away`||e.phase===`waiting`?0:e.phase===`leave`?1-yp(e.age,.13,1.16):e.phase===`dive`?yp(e.age,0,.55):1}function sm(e,t,n){let r=lm(e,t),i=Array.from({length:4},(t,r)=>lm(e,n,!0,r));return(e,t)=>{let n=e.kind===`crow`;r(n?null:e,t);for(let r of i)r(n?e:null,t)}}function cm(e,t){let r=e.getAttribute(`position`),{smoothstep:i}=n,a=[],o=[],s=[];for(let e=0;e<r.count;e++){let n=r.getX(e),c=Math.abs(n),l=r.getY(e),u=r.getZ(e),d=i(c,.052,.12)*i(l,.118,.188)*i(u,-.155,-.11),f=d*i(c,.224,.35),p=(1-d)*(1-i(l,.078,.155))*i(u,-.11,-.063),m=(1-d)*(1-i(u,-.166,-.11));if(!t){let e=i(u,.053,.105)*(1-i(u,.176,.201))*(1-i(c,.055,.092))*i(l,.16,.23),t=Math.max(e,m);a.push(1-.78*t,1-.87*t,1-.93*t)}let h=n>0?2:0;o.push(0,1+h,2+h,p>0?5:6),s.push(1-d-p-m,d-f,f,p+m)}t||e.setAttribute(`color`,new di(a,3)),e.setAttribute(`skinIndex`,new fe(o,4)),e.setAttribute(`skinWeight`,new di(s,4))}function lm(e,t,r=!1,i=0){let a=t.getObjectByProperty(`isMesh`,!0),{geometry:o}=a,{smoothstep:s}=n;o.hasAttribute(`skinWeight`)||cm(o,r);let c=new Ce(o,a.material);c.material.roughness=.77,c.material.side=2;let l=r?null:a.material.clone();l&&(l.vertexColors=!0);let u=new S,d=(e,t,n,r)=>{let i=new S;return i.position.set(t,n,r),e.add(i),i},f=[-1,1].map(e=>{let t=d(u,.069*e,r?.27:.222,.014);return{arm:t,tip:d(t,.194*e,.055,-.016),sign:e}}),p=d(u,0,.132,-.03),m=d(u,0,.184,-.092);return c.add(u),c.bind(new mi([u,...f.flatMap(({arm:e,tip:t})=>[e,t]),p,m])),c.scale.setScalar(2.55),c.frustumCulled=!1,c.visible=!1,e.add(c),function(e,t){if(c.visible=!!e&&![`waiting`,`away`].includes(e.phase),!c.visible)return;let{phase:n,age:o,side:u}=e,{x:d,y:h,s:g,yaw:_}=i?e.wingmen[i-1]:e,v=e.kind===`hawk`;c.material=v?l:a.material,c.scale.setScalar(r?1.08-i*.035:v?1.86:2.55);let y=n===`dive`||n===`locked`,b=n===`leave`,x=y?s(o,pp-.77,pp-.24):b?1-s(o,0,.48):1,S=y?(r?.46:.09)+.28*x:.72,C=t*(r?25.2+i*.63:v?18.4:13.1)+i*2.3,w=s(h-e.base,.12,1.1),T=r?1.14*(1-s(h-e.base,0,.52)):0,E=y?.35*(1-x)+T:-.115*w+T,D=u*(y?.19*(1-x):b?.31*w:.1*w);c.position.set(d,h+T*.05,-g),c.rotation.set(E,_,D,`YXZ`);for(let{sign:e,arm:t,tip:n}of f){let r=S*Math.sin(C);t.rotation.z=e*(.04+r*(r<0?w:1)),t.rotation.y=e*(.12+.27*(1-x)),n.rotation.z=e*(-.13+S*.56*Math.sin(C-1.03)*w),n.rotation.y=e*(.17+.19*Math.cos(C))}p.rotation.x=.94*(1-x),m.rotation.x=.12+x*.34,m.rotation.y=-D}}var um=new URL(`keepsakes-1-BadXlxUY.mp3`,import.meta.url).href,dm=new URL(`keepsakes-2-yso67i1o.mp3`,import.meta.url).href,fm=new URL(`keepsakes-3-WQpIulaO.mp3`,import.meta.url).href,pm=new URL(`keepsakes-4-BK5jhhq-.mp3`,import.meta.url).href,mm=new URL(`keepsakes-5-DGgoglWN.mp3`,import.meta.url).href;function hm(e,t){let n=t?.42:.94,r=e.sampleRate,i=e.createBuffer(1,Math.floor(r*n),r),a=i.getChannelData(0),o=0,s=0;for(let e=0;e<a.length;e++){let i=e/r,c=i/n;s+=(Math.random()*2-1-s)*.32;let l=t?395+81*Math.sin(c*4.4)+46*s+17*Math.sin(270*i):2310-1180*c+270*Math.sin(c*4.8)+56*Math.sin(75*i)+34*s;o+=2*Math.PI*l/r;let u=Math.min(1,c*11)*(1-c)**.77,d=t?(.29*Math.sin(o)+.32*Math.sin(2*o)+.17*Math.sin(3*o)+.13*Math.sin(5*o)+.23*s)*(.78+.22*Math.sin(201*i)):.44*Math.sin(o)+.13*Math.sin(2*o)+.14*s;a[e]=u*d}return i}function gm(e){return{raptor:hm(e,!1),crow:hm(e,!0)}}function _m(e,t,n){let r={ref:16,range:70};n.kind===`crow`?[n,...n.wingmen].forEach((n,i)=>{let a=t[[`crow-a`,`crow-b`,`crow-c`,`crow-a`][i]];e.play(a??t.crow,n,{...r,level:a?1.45:.34,rate:[1,.9,1.1,.83][i],delay:[0,.14,.45,.64][i]})}):e.play(t.raptor,n,{...r,level:.34,rate:n.kind===`hawk`?1.08:.86})}var{clamp:vm,smoothstep:ym}=n,bm=.78,xm=.58;function Sm(e,{ref:t=2,range:n=32,width:r=0}={}){let{x:i,y:a,z:o}=e,s=Math.hypot(i,a,o),c=Math.max(.7,s),l=ym(o/c,0,1),u=1-ym(s,n*.72,n),d=t/Math.max(t,s);return{pan:.94*(1-r)*i/c,gain:d*u*(1-.52*l),cutoff:19500*Math.exp(-.019*Math.max(0,s-t))*(1-.81*l)}}function Cm(e){let t=ym(e,0,1);return{cutoff:19500*(720/19500)**t,surface:1-.5*t,underwater:t}}function wm(e,t,n,r,i=.035){r?e.setValueAtTime(t,n):e.setTargetAtTime(t,n,i)}function Tm(e){let t=e.createBiquadFilter();return t.type=`lowpass`,t.Q.value=-3,t.frequency.value=Math.min(19500,e.sampleRate*.47),t}function Em(e){let t=e.sampleRate,n=e.createBuffer(2,3*t,t);for(let e=0;e<2;e++){let t=n.getChannelData(e),r=0;for(let e=0;e<t.length;e++){let n=1-e/t.length;r+=(2*Math.random()-1-r)*(.1+.4*n*n),t[e]=r*n**2.7}}return n}var eh=class{constructor(e,t=e.destination){this.context=e,this.voices=new Set,this.timeScale=1,this.ramp=null,this.fresh=!0,this.local=new P,this.master=e.createGain(),this.master.gain.value=0,this.surface=Tm(e),this.surfaceGain=e.createGain(),this.underwater=e.createGain(),this.underwater.gain.value=0,this.surface.connect(this.surfaceGain).connect(this.master),this.underwater.connect(this.master);let n=e.createDynamicsCompressor();n.threshold.value=-8,n.knee.value=5,n.ratio.value=12,n.attack.value=.003,n.release.value=.15,this.master.connect(n).connect(t)}scaleAt(e){if(!this.ramp||e>=this.ramp.end)return this.timeScale;let{from:t,start:n,end:r}=this.ramp;return t*(this.timeScale/t)**((e-n)/(r-n))}scheduleRate(e,t){if(e.options.music)return;let n=e.source.playbackRate,r=e.options.rate??1;n.cancelScheduledValues(t),n.setValueAtTime(r*this.scaleAt(t),t),this.ramp&&t<this.ramp.end&&n.exponentialRampToValueAtTime(r*this.timeScale,this.ramp.end)}setTimeScale(e){if(e===this.timeScale)return;let t=this.context.currentTime,n=this.scaleAt(t);this.ramp={from:n,start:t,end:t+(e<n?bm:xm)},this.timeScale=e;for(let e of this.voices)this.scheduleRate(e,t)}musicReverb(e){let{context:t}=this,n=t.createBiquadFilter();n.type=`highpass`,n.frequency.value=150;let r=t.createConvolver();this.impulse??=Em(t),r.buffer=this.impulse;let i=Tm(t),a=t.createGain();return a.gain.value=0,e.connect(n).connect(r).connect(i).connect(a).connect(this.master),{tone:i,level:a}}play(e,t,n={}){if(!e)return null;let{context:r}=this,i=r.createBufferSource(),a=r.createGain(),o=r.createStereoPanner(),s=t?Tm(r):null;i.buffer=e,i.loop=!!n.loop;let{sampleRate:c}=r;n.loopStart!=null&&(i.loopStart=Math.round(n.loopStart*c)/c),n.loopEnd!=null&&(i.loopEnd=Math.round(n.loopEnd*c)/c),a.gain.value=0,o.pan.value=n.pan??0;let l=s?i.connect(s):i,u=n.bypassWater?this.master:n.submerged?this.underwater:this.surface;l.connect(a).connect(o).connect(u);let d={source:i,point:t,options:n,filter:s,panner:o,volume:a,level:n.level??1,fresh:!0};return n.reverb&&(d.reverb=this.musicReverb(a)),this.scheduleRate(d,r.currentTime),this.voices.add(d),i.onended=()=>{this.voices.delete(d),i.disconnect(),s?.disconnect(),a.disconnect(),o.disconnect()},i.start(r.currentTime+(n.delay??0),n.offset??i.loopStart??0),d}stop(e,{immediate:t=!1,ringOut:n=!1}={}){if(!this.voices.delete(e))return;if(t){e.panner.disconnect(),e.source.stop();return}let r=this.context.currentTime;if(n&&e.reverb){let{tone:t,level:n}=e.reverb;t.frequency.value=Math.min(6500,this.surface.frequency.value),n.gain.setTargetAtTime(1.15*this.surfaceGain.gain.value,r,.018),this.tail=n}e.volume.gain.cancelScheduledValues(r),e.volume.gain.setTargetAtTime(0,r,n?.02:.008),e.source.stop(r+(n?.08:.05))}clear(e=!1){for(let t of this.voices)this.stop(t,{immediate:e});this.tail&&=(e?this.tail.disconnect():this.tail.gain.setTargetAtTime(0,this.context.currentTime,.005),null),this.timeScale=1,this.ramp=null,this.fresh=!0}update(e,t,n=1,r=1){let i=this.context.currentTime,a=this.context.sampleRate*.47,o=Cm(t);wm(this.master.gain,n,i,!1,.055),wm(this.surface.frequency,Math.min(o.cutoff,a),i,this.fresh,.045),wm(this.surfaceGain.gain,o.surface*r,i,this.fresh),wm(this.underwater.gain,o.underwater*r,i,this.fresh),this.fresh=!1,e.updateWorldMatrix(!0,!1);for(let t of this.voices){let{point:n,options:r,filter:o,panner:s,volume:c,fresh:l}=t,u=t.level;if(n){let t=Sm(this.local.set(n.x,n.y,-n.s).applyMatrix4(e.matrixWorldInverse),r);wm(s.pan,t.pan,i,l),wm(o.frequency,Math.min(t.cutoff,a),i,l),u*=t.gain}wm(c.gain,u,i,l),t.fresh=!1}}},th=[`river-left`,`river-right`,`bubbles`,`wake`,`cascade`,`splash-a`,`splash-b`,`splash-c`,`bear`,`crow-a`,`crow-b`,`crow-c`],nh={music:!0,reverb:!0,loopStart:.125,loopEnd:78.93097014925372};async function rh(e,t){let n=th.map(e=>[e,new URL(`sfx/`+e+`.wav`,document.baseURI)]);n.push([`race`,new URL(new URL(`lace-game-pulse-clean-BJ9xjJ3M.mp3`,import.meta.url).href,``+import.meta.url)]),n.push([`piano`,new URL(new URL(`headwaters-Cvr8bsp_.wav`,import.meta.url).href,``+import.meta.url)]),n.push([`awards`,new URL(new URL(`riverlight-OyBMbhmT.wav`,import.meta.url).href,``+import.meta.url)]);for(let e=1;e<=pt;e++)n.push([`album`+e,new URL(Object.assign({"./album/keepsakes-1.mp3":um,"./album/keepsakes-2.mp3":dm,"./album/keepsakes-3.mp3":fm,"./album/keepsakes-4.mp3":pm,"./album/keepsakes-5.mp3":mm})[`./album/keepsakes-${e}.mp3`],import.meta.url)]);await Promise.all(n.map(async([n,r])=>{try{let i=await fetch(r);if(!i.ok)throw Error(String(i.status));t[n]=await e.decodeAudioData(await i.arrayBuffer())}catch(e){console.warn(`音声を読み込めませんでした`,n,e)}}))}var ih=[...sn.flatMap(e=>[-1,1].map(t=>({s:e,x:y(e)+t*B/2,y:L(e-1)+.5,ref:7,range:54,level:1.85,rate:t===1?.83:.91}))),...tr.map(e=>({...e,y:L(e.s)+.35,ref:3.5,range:29,level:.88+e.height*.052,rate:1.05+e.width*.08}))];function ah(e,t){let{x:n,y:r,z:i}=t.position;return Math.hypot(e.x-n,e.y-r,e.s+i)}var oh=class{constructor(e,t,n){this.context=e,this.mixer=new eh(e,n),this.clips=t??gm(e),t||(this.ready=rh(e,this.clips)),this.loops=new Map,this.pending=[],this.bears=new Set,this.muted=!1,this.reset()}reset({immediate:e=!1}={}){this.mixer.clear(e),this.take=0,this.pending.length=0,this.loops.clear(),this.bears.clear(),this.bird=null,this.piano=null,this.awards=null,this.album=null,this.wet=!1}pause(e){(this.paused!==e||!e&&this.context.state!==`running`)&&(this.paused=e,(e?this.context.suspend():this.context.resume()).catch(()=>{}))}splash(e,t,n,r=1){this.pending.push({x:e,y:t,s:n,scale:r})}playSplashes(e){let t=0;for(let r of this.pending){if(t>=8)break;if(ah(r,e)>=24)continue;let i=r.scale,a=this.take++%3,o=this.clips[[`splash-a`,`splash-b`,`splash-c`][a]];this.mixer.play(o,r,{ref:3.2,range:24,level:[1.06,.81,.92][a]*i,rate:n.clamp(1.65-i*.48+.07*a,.84,1.7)}),t++}this.pending.length=0}loop(e,t,n,r,i){let a=this.clips[t];if(!a)return;let o=this.loops.get(e);if(!o){if(!r)return;o=this.mixer.play(a,n,{...i,loop:!0,level:r}),this.loops.set(e,o)}o.level=r}stopLoop(e,t){let n=this.loops.get(e);n&&(this.mixer.stop(n,t),this.loops.delete(e))}water(e,t,r){let{player:i}=e,a=.56-n.smoothstep(i.s,849,905)*.15;this.loop(`left`,`river-left`,null,a,{pan:-.68}),this.loop(`right`,`river-right`,null,a,{pan:.68,rate:.967}),this.loop(`deep`,`bubbles`,null,1.45+i.speed*.045,{submerged:!0});for(let[e,n]of ih.entries())ah(n,t)<n.range?this.loop(n,`cascade`,n,n.level,{ref:n.ref,range:n.range,rate:n.rate,width:.18,offset:e*1.79%6}):this.stopLoop(n);e.racers.forEach((e,r)=>{if(e.dead||e.spawn||ah(e,t)>=16){this.stopLoop(e);return}let a=(e.airborne||e.carried?0:n.smoothstep(e.speed,.3,7.5)*(1-e.dive))*(e===i?1.02:.54);this.loop(e,`wake`,e,a,{ref:2.4,range:16,rate:1.05+.053*r,offset:r*1.29})}),r>.52&&!this.wet?(this.wet=!0,i.dive>0&&this.splash(i.x,L(i.s),i.s,.72)):r<.28&&this.wet&&(this.wet=!1,!i.airborne&&!i.spawn&&this.splash(i.x,L(i.s),i.s,.5))}predators(e){let t=e.eagle;t?.phase===`dive`&&this.bird!==t&&(this.bird=t,_m(this.mixer,this.clips,t));for(let t of e.bears)t.phase!==`chase`&&t.phase!==`swipe`||this.bears.has(t)||(this.bears.add(t),Math.abs(t.s-e.player.s)<32&&this.mixer.play(this.clips.bear,{get x(){return t.x},get s(){return t.s},get y(){return L(t.s)+1.1}},{level:2.35,ref:6,range:32,rate:.94})),t.phase!==`chase`&&t.phase!==`swipe`&&this.bears.delete(t)}updateUnlocks(e,t,n){if(this.paused)return;let r=this.clips[`album`+t];!this.album&&r&&n<ii(t)&&(this.album=this.mixer.play(r,null,{music:!0,bypassWater:!0,level:.42,offset:n})),this.mixer.update(e,0,+!this.muted)}update(e,t,n,r=0){if(this.paused)return;this.mixer.setTimeScale(de(e.player)),this.water(e,t,n),this.predators(e),this.playSplashes(t);let i=e.phase===`dead`;e.phase===`racing`?this.loop(`race`,`race`,null,.36,nh):this.stopLoop(`race`,{ringOut:i&&!this.muted});let a=e.phase===`spawning`;a&&!this.piano&&this.clips.piano&&(this.piano=this.mixer.play(this.clips.piano,null,{music:!0,bypassWater:!0,level:.5,offset:e.player.spawn.age}));let o=e.phase===`finished`;o&&!this.awards&&this.clips.awards&&(this.awards=this.mixer.play(this.clips.awards,null,{music:!0,bypassWater:!0,level:.42,offset:r}));let s=i||o?.19:a&&this.piano?.45:1;this.mixer.update(t,n,+!this.muted,s)}},sh=24,{smoothstep:ch,lerp:lh,clamp:uh}=n,{sin:dh,cos:fh,exp:ph}=Math,mh=()=>Array.from({length:25},()=>new P);function hh(e){let{position:t,normal:n}=e.attributes,r=new N().setFromBufferAttribute(t),i=r.max.z-r.min.z,a=(r.max.y+r.min.y)/2,o=new Float64Array(25).fill(1/0),s=new Float64Array(25).fill(-1/0),c=e=>(t.getZ(e)-r.min.z)*sh/i;for(let e=0;e<t.count;e++){if(Math.abs(t.getY(e)-a+i*.02)>i*.045)continue;let n=Math.round(c(e));o[n]=Math.min(o[n],t.getX(e)),s[n]=Math.max(s[n],t.getX(e))}let l=o.map((e,t)=>isFinite(e)?(e+s[t])/2:0),u=e=>e.map((t,n)=>((e[n-1]??t)+2*t+(e[n+1]??t))/4),d=u(u(l)),f=d.map((e,t)=>((d[t+1]??e)-(d[t-1]??e))*sh/(2*i)),p=new P;for(let e=0;e<t.count;e++){let r=c(e),i=Math.min(Math.floor(r),23);t.setX(e,t.getX(e)-lh(d[i],d[i+1],r-i)),p.fromBufferAttribute(n,e),p.z+=p.x*lh(f[i],f[i+1],r-i),p.normalize(),n.setXYZ(e,p.x,p.y,p.z)}e.computeBoundingBox(),e.computeBoundingSphere()}function gh(e){let t=mh(),n=mh(),r=mh(),i=mh(),a=e.children[0],o=a.getObjectByProperty(`isMesh`,!0).geometry.attributes.position,s=new N().setFromBufferAttribute(o),c=s.getCenter(new P),l=s.max.z-s.min.z,u=!!e.userData.fillet,d={value:0},f=new gr,p=new P,m=new P,h=new P;function g(e,a,o=0,s=!1,g={}){let{turn:_=0,arch:v=0,roll:y=0,load:b=0,beat:x=e,recoil:S=0}=g,C=s?ph(-1.65*o):0;d.value=s?ch(o,0,.14):0,u?f.set(e,b,C,S):f.set(x,e,b,_),t[0].set(0,0,0);for(let n=0;n<sh;n++){let r=(n+.5)/sh,s=ch(r,.79,1),c=e-(r-.5)*6.35-.47*s,d,f;if(u){let t=.16+.84*r*r;d=a*(.3+4.2*r*r)*dh(c)+_*(r-.42)*.44,f=v*(r-.45)+t*((.035+.165*b)*dh(e-4.6*r)+.49*C*dh(o*33-4.85*r)+.38*S*fh(r*3.6))}else d=a*(.29+6.1*r*r)*dh(c)+_*(r-.42),f=v*(r-.43)+(.019*b+.28*C)*r*r*dh(c-1.1);let p=i[n].set(dh(d)*fh(f),dh(f),fh(d)*fh(f));t[n+1].copy(t[n]).addScaledVector(p,l/sh)}p.copy(c).sub(t[10]),p.z-=l*(.5-10/sh);for(let s=sh;s>=0;s--){let c=s/sh,l=i[s];s===sh?l.copy(i[s-1]):s>0&&l.add(i[s-1]).normalize(),m.set(l.z,0,-l.x).normalize(),h.crossVectors(l,m);let d=u?(c-.36)*(y+(.075+b*.21)*dh(e-5*c)+.44*C*dh(o*39-4*c)+.34*S):(c-.36)*y+ch(c,.63,1)*a*1.28*fh(e-3.3);if(n[s].copy(m).multiplyScalar(fh(d)).addScaledVector(h,dh(d)),r[s].copy(h).multiplyScalar(fh(d)).addScaledVector(m,-dh(d)),u){let t=1+(.009*b+.064*C+.046*Math.abs(S))*dh(e*1.9-5.4*c);r[s].multiplyScalar(t),n[s].multiplyScalar(1/t)}t[s].add(p)}}let _=new N,v=new P;for(let e=0;e<o.count;e++)v.fromBufferAttribute(o,e),v.z>s.max.z-l*.05&&_.expandByPoint(v);let y=_.getCenter(new P),b=u?`x`:`y`,x=y.clone(),S=y.clone();x[b]=_.min[b],S[b]=_.max[b];function C(i,o){let u=uh((i.z-s.min.z)*sh/l,0,sh),d=Math.min(Math.floor(u),23);o.copy(t[d]).lerp(t[d+1],u-d),o.addScaledVector(m.copy(n[d]).lerp(n[d+1],u-d),i.x-c.x),o.addScaledVector(h.copy(r[d]).lerp(r[d+1],u-d),i.y-c.y),o.add(a.position).multiply(e.scale).applyQuaternion(e.quaternion).add(e.position)}return g(0,.01),{bend:g,bind(e){e.uniforms.spineCenter={value:t},e.uniforms.spineAcross={value:n},e.uniforms.spineUp={value:r},e.uniforms.muscles={value:f},e.uniforms.sprayLight=d,e.vertexShader=`
        uniform vec3 spineCenter[25], spineAcross[25], spineUp[25];
        uniform vec4 muscles;
        uniform vec3 bodyOrigin;
        uniform float bodyLength;
      `+e.vertexShader.replace(`#include <beginnormal_vertex>`,`
          #include <beginnormal_vertex>
          vec3 rest = (position - bodyOrigin) / bodyLength;
          float snoutToTail = clamp(rest.z + 0.5, 0., 1.);
          ${u?_h:vh}
          float station = clamp(rest.z + 0.5, 0., 1.) * ${sh}.0;
          int j = min(int(station), 23);
          float blend = station - float(j);
          vec3 axisX = mix(spineAcross[j], spineAcross[j+1], blend);
          vec3 axisY = mix(spineUp[j], spineUp[j+1], blend);
          vec3 axisZ = normalize(cross(axisX, axisY));
          mat3 frame = mat3(axisX, axisY, axisZ);
          vec3 anchor = mix(spineCenter[j], spineCenter[j+1], blend);
          objectNormal = mat3(cross(axisY,axisZ), cross(axisZ,axisX), axisZ) * objectNormal;
          #ifdef USE_TANGENT
            objectTangent = frame * objectTangent;
          #endif
        `).replace(`#include <begin_vertex>`,`vec3 transformed = anchor + (frame * vec3(rest.xy, 0.)) * bodyLength;`),e.uniforms.bodyOrigin={value:c},e.uniforms.bodyLength={value:l}},sample(e,t){if(t<=0)return;let n=!e.tail,r=e.tail??={tip:new P,velocity:new P,a:new P,b:new P,fillet:u},{tip:i,velocity:a}=r;a.copy(i),C(y,i),C(x,r.a),C(S,r.b),n?a.set(0,0,0):a.subVectors(i,a).multiplyScalar(1/t).clampLength(0,16)}}}var _h=`
  float soft = (1. - smoothstep(-.12,.11,rest.x))
    * smoothstep(.0,.12,snoutToTail) * (1. - smoothstep(.86,.94,snoutToTail));
  float ripple = sin(1.83 * muscles.x - 7.8 * snoutToTail + 3. * rest.y);
  rest.y += soft * ((.002 + .011 * muscles.y + .023 * muscles.z) * ripple + .018 * muscles.w);
`,vh=`
  float u = snoutToTail;
  float breath = muscles.x, cycle = muscles.y, effort = muscles.z, steer = muscles.w;
  float flank = abs(rest.x);
  float jaw = (1. - smoothstep(.035,.145,u)) * (1. - smoothstep(-.05,-.023,rest.y));
  rest.y += jaw * (.011 + .011 * sin(breath));
  float cover = smoothstep(.105,.175,u) * (1. - smoothstep(.185,.24,u))
    * smoothstep(.036,.07,flank) * (1. - smoothstep(.04,.093,abs(rest.y+.016)));
  rest.x += sign(rest.x) * cover * (.0038 + .0038 * sin(breath - 1.42));
  float blade = smoothstep(.068,.149,flank) * (1. - smoothstep(-.074,-.036,rest.y))
    * smoothstep(.19,.26,u) * (1. - smoothstep(.365,.435,u));
  float paddle = sin(breath * 1.54 + sign(rest.x) * .42);
  float sweep = clamp(.14 + .68 * effort + .26 * paddle + sign(rest.x) * steer * .34, -.24, 1.);
  rest.x -= sign(rest.x) * .038 * sweep * blade;
  rest.z += .036 * sweep * blade;
  rest.y += blade * (.021 * paddle - .022 * abs(steer) + .009 * sin(cycle));
  float dorsal = smoothstep(.093,.166,rest.y) * smoothstep(.33,.45,u) * (1. - smoothstep(.55,.66,u));
  rest.x += dorsal * (.009 + .012 * effort) * sin(cycle - 1.2);
  rest.y -= dorsal * effort * .012;
  rest.z += dorsal * effort * .012;
`,{clamp:yh,damp:bh,smoothstep:xh}=n,{sin:Sh,cos:Ch,exp:wh,abs:Th,atan2:Eh}=Math,eg=new WeakMap;function tg(e,t,n,i,a,o,s=0){let c=eg.get(n)??function(e,t){let n={phase:t,time:t*.61,beat:t,speed:e.speed,dive:e.dive,load:0,turn:0,plunge:0,surge:0,arch:0,roll:0,airborne:!1,impactAge:5,pitch:0,bank:0,yaw:-r(e.s)};return eg.set(e,n),n}(n,o),l=e.userData.fillet,u=Math.max(0,n.speed),d=n.airborne&&!n.carried,f=n.jumpAge,p=d?wh(-f*2.8):0,m=Eh(n.vx,Math.max(2.6,u)),h=-r(n.s)-m,g=yh((c.yaw-h)*2.75+.19*m,-1,1),_=xh(Math.hypot(u,n.vx),.12,7.7);if(i>0){let e=d?0:yh((u-c.speed)/(i*18),-1,1),t=d?0:yh((n.dive-c.dive)/(i*4.5),-1,1);c.surge=bh(c.surge,e,10,i),c.plunge=bh(c.plunge,t,17,i),c.load=bh(c.load,d?p:Math.max(_,s),8,i),c.turn=bh(c.turn,g,12,i),c.yaw=bh(c.yaw,h,l?5.5:8,i),c.impactAge=c.airborne&&!d?0:c.impactAge+i,c.airborne=d,c.speed=u,c.dive=n.dive,c.time+=i}let v=c.time,y=wh(-6.8*c.impactAge)*Ch(26*c.impactAge);c.recoil=y;let b=xh(Sh(v*2.7)+.47*Sh(v*4.13),.32,1.18)*(1-c.load),x=yh(c.load+.39*Math.max(0,c.surge)+.25*Th(c.turn),0,1),S=(3.7+16.9*x+1.6*Th(c.plunge))*(1-.56*b),C=n.spawn?3.8+19*s:n.carried?16:d?10+18*p:S;c.phase+=i*C*(1+.048*Sh(3.26*v)+.026*Ch(5.83*v))*(l?.79:1),c.beat+=i*(4.9+3.7*c.load+.38*Sh(1.55*v));let w=c.phase+.09*Sh(c.phase*2+.36),T=Sh(w),E=(.036+x*.096)*(1-b*.64)*(1+.086*Sh(3.05*v)),D=d?.061+.136*p:E+.025*Th(y);n.spawn&&(D=.027+.147*s),n.carried&&(D=.075+.048*Sh(v*6.7)),c.arch=d?-.48+.38*Sh(w-.8)*p:-.26*c.surge-.56*c.plunge+.34*y,c.roll=.38*c.turn+.086*T+.13*c.plunge,t.bend(w,D*(l?.13:1),f,d,c);let O,k,A=.013*Sh(v*2.42)+.005*Ch(w*2),j=d?0:A-.082*wh(-6*c.impactAge)*Sh(14*c.impactAge);if(n.spawn)O=-.18*Sh(Math.min(1,n.spawn.age/1.6)*Math.PI)+.06*s*T,k=.04*T+s*(l?.29*T:.89+.16*T),c.yaw=bh(c.yaw,.038*T,6,i);else if(n.carried)O=-.16+.22*T,k=.66+.24*Sh(w*.6),j=0;else{let e=-.014-.51*c.plunge+.075*c.surge-.22*y;O=d?Eh(n.vy,Math.max(4.5,u))*.89-.09:e+A,k=-.54*c.turn-.23*m,l?(k+=-.18+.095*Sh(w*.59)-.24*y,d&&(k-=.52*Sh(Math.min(f,1)*Math.PI)),O+=.052*Ch(w)+.12*p-.09*y,j+=.013*T*(1-p)):k+=(.037+.048*x+.24*p)*Sh(w-.74),j+=.073*(1-xh(a,0,1.2))}c.pitch=bh(c.pitch,O,d?19:13,i);let M=Eh(Sh(k-c.bank),Ch(k-c.bank));c.bank=n.thrown?(5.65-n.vy)*.56:bh(c.bank,c.bank+M,13,i),e.rotation.set(c.pitch,c.yaw,c.bank),e.position.set(n.x,n.y+j,-n.s),t.sample(n,i)}var ng=.52,rg=1.04,ig=.36,ag=.6,og=Math.hypot(rg,ig),sg=yi.length;function cg(){return yi.map(({x:e,s:t,paw:n},r)=>({x:e,s:t,homeX:e,homeS:t,chaseSpeed:t<215?3.85:t<615?4.1:4.55,recovery:t<215?2.1:t<615?1.95:1.8,yaw:-n*.85,paw:n,phase:`idle`,age:0,stride:r*2.1,speed:0,target:null}))}function lg(e){return!e.dead&&!e.carried&&!e.thrown&&!Ci(e.s)&&e.finishTime==null&&e.grace<=0&&e.y<L(e.s)+.65}function ug(e,t,n,r){let i=null;for(let a of e){if(!lg(a))continue;let e=Math.hypot(a.x-t,a.s-n);e<r&&(i=a,r=e)}return i}function dg(e,t,r,i,a){let o=t-e.x,s=r-e.s,c=Math.hypot(o,s);if(c<.02)return;let l=Math.atan2(o,-s)-e.yaw;e.yaw+=n.clamp(Math.atan2(Math.sin(l),Math.cos(l)),-a*5,a*5);let u=Math.min(i*a,c);e.x+=o*u/c,e.s+=s*u/c,e.stride+=u*3.6,e.speed=u/a}function fg(e,t,n){var r=Math.sin(e.yaw),i=Math.cos(e.yaw);let a={x:e.x+rg*r+e.paw*ig*i,s:e.s-rg*i+e.paw*ig*r};n?.(a.x,L(a.s),a.s,1.45);let o=ug(t,a.x,a.s,1.04);if(!o)return;let s=Math.hypot(o.x-a.x,.8*(o.s-a.s),Math.max(0,o.y-L(o.s)));s>.91||(o.jumpBuffer=0,o.dive=0,o.vx=o.speed=o.vy=0,s<.4?(o.dead=!0,o.airborne=!1,o.deathYaw=e.yaw,n?.(o.x,L(o.s),o.s,1.55)):(o.thrown=o.airborne=!0,o.vy=5.65,o.vx=(o.x<e.x?-1:1)*4.9,o.speed=-3.3,o.grace=2.55))}function pg(e,t,r,i){for(let a of e){if(a.age+=r,a.speed=0,a.phase===`swipe`){let e=n.smoothstep(a.age,.24,ng);a.x=a.startX+a.dx*e,a.s=a.startS+a.ds*e,a.age>=.52&&(fg(a,t,i),a.phase=`recover`,a.age=0,a.target=null);continue}if(a.phase===`recover`&&a.age<a.recovery)continue;let e=Math.hypot(a.x-a.homeX,a.s-a.homeS),o=e>=6.8||a.phase===`return`&&e>1.25,s=!o&&ug(t,a.x,a.s,12.5);if(a.target=s||null,!s){if(a.phase=o?`return`:`idle`,e>.08)dg(a,a.homeX,a.homeS,1.45,r);else{let e=-a.paw*.85-a.yaw;a.yaw+=Math.atan2(Math.sin(e),Math.cos(e))*(1-Math.exp(-3*r))}continue}a.phase=`chase`;let c=s.s+s.speed*ng,l=s.x+y(c)-y(s.s)+s.vx*.26,u=l-a.x,d=c-a.s,f=Math.hypot(u,d);if(f>og+ag+.24){dg(a,l,c,a.chaseSpeed,r);continue}let p=Math.atan2(u,-d),m=n.clamp(f-og,0,ag);a.startX=a.x,a.startS=a.s,a.dx=Math.sin(p)*m,a.ds=-Math.cos(p)*m,a.yaw=p-Math.atan2(a.paw*ig,rg),a.phase=`swipe`,a.age=0}}function mg(e){let t=e.clone(),r=t.getAttribute(`position`),i=[],a=[],{smoothstep:o}=n;for(let e=0;e<r.count;e++){let t=r.getX(e),n=r.getY(e),s=r.getZ(e),c=o(s,.155,.32)*o(n,.32,.52),l=o(s,-.176,-.052),u=(1-o(n,.21,.49))*o(Math.abs(t),.008,.09)*(1-c),d=+(t>0),f=l*u*(1-o(n,.049,.132));i.push(0,f>0?6+d:1,2+d,4+d),a.push(1-c-u,c+f,l*u-f,(1-l)*u)}return t.setAttribute(`skinIndex`,new fe(i,4)),t.setAttribute(`skinWeight`,new di(a,4)),t}function hg(e,t){let n=new Ce(e,t),r=new S,i=(e,t,n)=>{let i=new S;return i.position.set(e,t,n),r.add(i),i},a=i(0,.55,.19),o=[-1,1].map(e=>i(e*.136,.385,.044)),s=[-1,1].map(e=>i(e*.137,.38,-.345)),c=o.map(e=>{let t=new S;return t.position.set(0,-.29,0),e.add(t),t});return n.add(r),n.bind(new mi([r,a,...o,...s,...c])),n.scale.setScalar(2.65),n.receiveShadow=!0,{body:n,head:a,arms:o,legs:s,wrists:c}}function gg(e,t,r){let i;t.traverse(e=>{e.isMesh&&(i=e)});let a=mg(i.geometry),o=i.material;o.roughness=.93;let s=Array.from({length:r},()=>{let t=hg(a,o);return e.add(t.body),t});return function(e,t,r,i){e.forEach((e,a)=>{let{body:o,head:c,arms:l,legs:u,wrists:d}=s[a],f=e.phase===`swipe`,p=e.phase===`recover`,m=e.age,{smoothstep:h}=n,g=f?h(m,0,.31)*(1-h(m,.33,ng)):0,_=f?h(m,.32,ng):p?1-h(m,.02,.65):0,v=p?Math.sin(Math.PI*Math.min(m/.46,1)):0,y=Math.min(1,e.speed/2.1),b=Math.sin(e.stride)*y,x=Math.sin(t*2.2+a*.62);o.position.set(e.x,te(e.x,e.s)-.035+.012*x+Math.abs(b)*.024-_*.072,-e.s),o.rotation.set(.115*_-.12*g,e.yaw,.046*b-e.paw*.05*g,`YXZ`),c.rotation.set(.4+.29*_-.18*g+x*.046,.065*Math.sin(t*1.55+a),-.05*b);for(let t=0;t<2;t++){let n=t===0?-1:1,r=n===e.paw,i=r?-1.52*g-1.04*_:-.12*g;l[t].rotation.set(n*b*.47+i,0,r?n*(.74*g-.56*v):0),d[t].rotation.x=r?1.69*g+.9*_+.54*v:0,u[t].rotation.x=-.38*n*b+.09*_}y&&r>0&&Math.floor(e.stride/Math.PI)!==Math.floor((e.stride-r*e.speed*3.6)/Math.PI)&&i(e.x,L(e.s),e.s,.43,18)})}}function _g(e,t){let n=e.clone();return n.visible=!0,n.position.set(0,0,0),n.rotation.set(0,0,0),n.traverse(e=>{if(!e.isMesh)return;let n=e.material.clone();e.material=n,n.side=2;let r=e.geometry.boundingBox;n.onBeforeCompile=e=>{e.uniforms.section={value:t},e.uniforms.depthRange={value:new C(r.min.z,r.max.z-r.min.z)},e.vertexShader=`varying vec3 cutPoint;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
cutPoint=position;`),e.fragmentShader=`varying vec3 cutPoint; uniform float section; uniform vec2 depthRange;
`+e.fragmentShader.replace(`#include <map_fragment>`,`
          #include <map_fragment>
          float cut=(cutPoint.z-depthRange.x)/depthRange.y+.029*sin(cutPoint.y*91.)+.016*cos(cutPoint.x*175.+cutPoint.y*118.);
          if(floor(clamp(cut,0.,.999)*3.)!=section) discard;
          if(!gl_FrontFacing || abs(fract(cut*3.)-.5)>.436)
            diffuseColor.rgb=vec3(.49,.018,.012);
        `)}}),n}function vg(e){let t=new Map,n=new p(1,5,4),r=new U({color:9570566,roughness:.28}),i=new nr;function a(t,i){let a=new we;a.position.set(t.x,L(t.s),-t.s),a.rotation.y=i.rotation.y;let o=[-1,0,1].map(e=>{let t=_g(i,e+1),n=new we;return t.position.z=-e*.405,n.add(t),a.add(n),n}),s=new se(n,r,96);return s.frustumCulled=!1,a.add(s),e.add(a),{group:a,chunks:o,spray:s}}function o(t){e.remove(t.group),t.spray.dispose();for(let e of t.chunks)e.traverse(e=>{e.isMesh&&e.material.dispose()})}return{reset(){t.forEach(o),t.clear()},update(e,n,r){if(n.visible=!e.dead,!e.dead)return;e.deathAge??(e.deathAge=0,t.set(e,a(e,n)));let s=e.deathAge+=r,c=t.get(e);if(!c)return;if(s>2.35){o(c),t.delete(e);return}let l=Math.sign(Math.sin(e.deathYaw))||1;c.chunks.forEach((e,t)=>{let n=[3.25,4.4,2.5][t],r=n/4.905,i=Math.min(s,r),a=s-i,o=n*i-4.905*i*i;e.position.set(l*[1.3,-.78,1.74][t]*i,o-.06-.8*a,(t-1)*(.405+i*1.59)+.76*s),e.rotation.set((t-1.28)*i*5.6,i*l*(t+1.1),i*7.8)});for(let e=0;e<c.spray.count;e++){let t=e*2.4,n=1.2+2.75*(e*17%41)/41;i.position.set(s*n*Math.cos(t),.08+s*(1.7+e%11*3.1/11)-4.905*s*s,s*n*Math.sin(t)+s*.5);let r=.009+e%7*.033/7;i.scale.set(r,r*1.53,r),i.rotation.z=t+s,i.updateMatrix(),c.spray.setMatrixAt(e,i.matrix)}c.spray.instanceMatrix.needsUpdate=!0,c.spray.visible=s<1.1}}}function yg(e,t){let r=new yt,i=new un(-.76,.76,.323,-.323,.1,10);i.position.z=4;let a=new we,o=new en(0xfff5df,2.35);o.position.set(2,4,3);let s=new en(9758463,3.6);s.position.set(-1.5,3,-2),r.add(a,o,s,new m(0xd4f6ff,9414832,1.65));let c=document.getElementById(`lineup`),l=document.getElementById(`rotate`),u=matchMedia(`(prefers-reduced-motion: reduce)`),d=0,f=0,p=0,h=0,g=0,_=null,v=0;function y(e){e.position.set(0,0,0),e.rotation.set(0,0,e.userData.previewRoll),a.add(e)}let b=t.map((t,n)=>{let o=document.createElement(`button`);o.className=`choice`,o.innerHTML=`<small aria-hidden="true"></small><canvas width="376" height="160" aria-hidden="true"></canvas><strong></strong>`,o.querySelector(`small`).textContent=String(n+1).padStart(2,`0`),o.querySelector(`strong`).textContent=t.name;let s=o.querySelector(`canvas`);return y(t),a.rotation.set(t.userData.fillet?.24:.06,-Math.PI/2,0),e.render(r,i),s.getContext(`2d`).drawImage(e.domElement,0,0,s.width,s.height),a.remove(t),c.append(o),o.addEventListener(`click`,()=>C(n)),o}),x=function(){let e=new _i({uniforms:{time:{value:0},aspect:{value:1}},depthWrite:!1,vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, .999, 1.);
      }
    `,fragmentShader:`
      varying vec2 vUv;
      uniform float time, aspect;
      float hash(vec2 p) {
        vec3 v = fract(p.xyx * vec3(.1031, .1030, .0973));
        v += dot(v, v.yzx + 33.33);
        return fract((v.x + v.y) * v.z);
      }
      float noise(vec2 p) {
        vec2 i = floor(p), u = fract(p);
        u = u*u*(3.-2.*u);
        return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),
                   mix(hash(i+vec2(0,1)),hash(i+1.),u.x),u.y);
      }
      float motes(vec2 p, float scale, float t) {
        vec2 cell = p * scale + vec2(-.19, -.11) * t;
        vec2 id = floor(cell);
        float rnd = hash(id);
        vec2 center = .17+.66*vec2(hash(id+1.5),hash(id+.75));
        center.x += .08*sin(t*.33+13.*rnd);
        float dist = length(fract(cell) - center);
        return pow(rnd, 4.)*(1.-smoothstep(.0,.055,dist));
      }
      void main() {
        float d = 1. - vUv.y;
        float x = (vUv.x-.5)*aspect;
        float t = time * .15;
        vec2 p = vec2(x, d);
        float light = exp(-1.6*x*x - 3.*d*d);
        float ray = (x+.36) / (.7+d) - .49;
        float bands = noise(vec2(ray*11.,t))*.48 +
                      noise(vec2(ray*30.,t+.7))*.32 +
                      noise(vec2(ray*79.,t*1.2))*.2;
        float lightShafts = smoothstep(.26,.92,bands) * exp(-3.8*d);
        float haze = noise(p*4. + t*.09)*.6 + noise(p*9.-t*.13)*.4;
        vec3 col = vec3(.012,.055,.091) + vec3(.018,.189,.235)*light;
        col += vec3(.04,.22,.23) * (lightShafts * 1.52 + haze * .32) * light;
        if(d < .24) {
          vec2 sheet = vec2(x,.8)/(.26-d*.84);
          vec2 q = sheet*4.;
          float waves = noise(q + t);
          q += waves+noise(q*2.1-t)*.5;
          float caustic = noise(q*3.2-t)*.57 + noise(q*6.8+t)*.29 + noise(q*13.1)*.14;
          float ripple = smoothstep(.37,.8, caustic)*(.3+waves);
          col += vec3(.27,.50,.54) * ripple * pow(1.-d/.24, 3.) * light;
        }
        col += vec3(.43,.78,.86) * (motes(p,22.,time)*.62+motes(p,57.,time*.8)*.51
               +motes(p,10.,time*.7)*.18) * (.18 + light);
        col *= 1.-.40*pow(2.*abs(vUv.x-.5),2.);
        col += (hash(gl_FragCoord.xy)-.5)*.012;
        gl_FragColor = vec4(col,1.);
      }
    `}),t=new K(new li(2,2),e);return t.frustumCulled=!1,t.renderOrder=1,t}();r.add(x);function S(){let e=l.getBoundingClientRect();if(!e.width||!e.height)return;let t=Math.min(e.width*.9,e.height*2.45)/1.28;v=.93*e.height/(t*1.28),i.left=-innerWidth/(2*t),i.right=-i.left,i.top=(e.top+e.height/2)/t,i.bottom=i.top-innerHeight/t,i.updateProjectionMatrix(),x.material.uniforms.aspect.value=innerWidth/innerHeight}new ResizeObserver(S).observe(l);function C(e){a.clear(),d=(e+t.length)%t.length;let n=t[d];y(n),f=p=0,h=+!u.matches,_=null,b.forEach((e,t)=>e.setAttribute(`aria-pressed`,String(t===d))),l.setAttribute(`aria-label`,n.name+`、ドラッグで回転`)}return document.getElementById(`selection-hint`).textContent=`ドラッグで回転`,document.getElementById(`previous`).addEventListener(`click`,()=>C(d-1)),document.getElementById(`next`).addEventListener(`click`,()=>C(d+1)),l.addEventListener(`pointerdown`,e=>{e.button!==0||_||(l.setPointerCapture(e.pointerId),_={id:e.pointerId,x:e.clientX,y:e.clientY,yaw:f,tilt:p})}),l.addEventListener(`pointermove`,e=>{_?.id===e.pointerId&&(f=_.yaw+(e.clientX-_.x)*6/l.clientWidth,p=n.clamp(_.tilt+(e.clientY-_.y)*.006,-1.25,1.25))}),l.addEventListener(`lostpointercapture`,()=>{_=null}),{open(){C(d),S()},cycle(e){C(d+e),b[d].focus({preventScroll:!0})},take(){let e=t[d];return e.rotation.set(0,0,0),e},render(n){u.matches||(g+=n),x.material.uniforms.time.value=g,h*=Math.exp(-9*n);let o=-Math.PI/2-.19+f+.085*Math.sin(g*.75)-.42*h,s=(t[d].userData.fillet?.28:.05)+p+.025*Math.sin(g*1.12);a.rotation.set(s,o,.038,`ZXY`),a.position.y=.012*Math.sin(g*1.37);let c=.32+.92*Math.abs(Math.cos(o)*Math.sin(s));a.scale.setScalar((1-.12*h)*Math.min(1,v/c)),e.render(r,i)}}}var bg=new URL(`03-asahibashi-daisetsuzan-C6OToglh.jpg`,import.meta.url).href,xg=new URL(`13-brooks-falls-stage-CqAAiis8.jpg`,import.meta.url).href;function Sg(e){return()=>{e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return(((t^=t+Math.imul(t^t>>>7,61|t))^t>>>14)>>>0)/4294967296}}function Cg(e,t,n,r={}){let i=document.createElement(`canvas`);i.width=e,i.height=t,n(i.getContext(`2d`),e,t);let a=new ut(i);return r.color!==!1&&(a.colorSpace=ui),a.wrapS=a.wrapT=G,a.anisotropy=8,a}function wg(e,t,n,r=!1){let i=[],a=[],o=[],s=[];for(let c=0;c<=e;c+=1)for(let l=0;l<t;l+=1){let{x:u,y:d,z:f,u:p=u,v:m=-f,color:h}=n(c/e,l);if(i.push(u,d,f),a.push(p,m),h&&o.push(h.r,h.g,h.b),c===e||l===t-1)continue;let g=c*t+l,_=g+1,v=g+t,y=v+1;r?s.push(g,v,_,_,v,y):s.push(g,_,v,_,y,v)}let c=new st;return c.setAttribute(`position`,new di(i,3)),c.setAttribute(`uv`,new di(a,2)),o.length&&c.setAttribute(`color`,new di(o,3)),c.setIndex(s),c.computeVertexNormals(),c}var Tg=new ni,Eg=new mr,e_=new u,t_=new P,n_=new P;function r_(e,t,n,r,{cast:i=!1,receive:a=!1}={}){let o=new se(t,n,r.length);for(let[e,t]of r.entries())t_.fromArray(t.at),n_.fromArray(t.size),t.quaternion?e_.copy(t.quaternion):e_.setFromEuler(Eg.fromArray(t.rotation??[0,0,0])),Tg.compose(t_,e_,n_),o.setMatrixAt(e,Tg),t.color&&o.setColorAt(e,t.color);return o.castShadow=i,o.receiveShadow=a,e.add(o),o}function X(e,t,n,r=n){let i=new P(...e),a=new P(...t),o=a.clone().sub(i);return{at:i.lerp(a,.5).toArray(),size:[n,o.length(),r],quaternion:new u().setFromUnitVectors(new P(0,1,0),o.normalize())}}function i_(e,t,n){let r=new ue(e,t),i=r.attributes.position;for(let e=0;e<i.count;e+=1){let t=i.getX(e),r=i.getY(e),a=i.getZ(e),o=1+n*(Math.sin(12.83*t+4.61*r-7.1*a)*Math.cos(4.5*t-9.9*r+17.1*a));i.setXYZ(e,t*o,r*o,a*o)}r.computeVertexNormals();let a=r.attributes.normal,o=new P,s=new P;for(let e=0;e<i.count;e++)s.fromBufferAttribute(i,e).normalize(),o.fromBufferAttribute(a,e).lerp(s,.65).normalize(),a.setXYZ(e,o.x,o.y,o.z);return r}var a_={value:function(){let e=Sg(457),t=new Float32Array(147456),r=new Float32Array(147456),i=new Float32Array(384);for(let n=0;n<23;n++){let a=e()*Math.PI,o=2+n*.4,s=Math.round(Math.cos(a)*o),c=Math.round(Math.sin(a)*o),l=e()*6.28;for(let e=0;e<384;e++)i[e]=Math.cos(e*2*Math.PI/384+l)*9/o**1.55;for(let e=0,n=0;e<384;e++)for(let a=0;a<384;a++,n++){let o=i[(a*s+e*c+9216)%384];t[n]+=s*o,r[n]+=c*o}}let a=new Float32Array(147456);for(let e=0;e<a.length;e++){let n=e%384+t[e]+384,i=Math.floor(e/384)+r[e]+384,o=Math.floor(n),s=Math.floor(i),c=n-o,l=i-s;a[o%384+s%384*384]+=(1-c)*(1-l),a[(o+1)%384+s%384*384]+=c*(1-l),a[o%384+384*((s+1)%384)]+=(1-c)*l,a[(o+1)%384+384*((s+1)%384)]+=c*l}let o=new Uint8Array(589824);for(let e=0;e<a.length;e++){let i=(a[e]*4+a[(e+1)%a.length]+a[(e+a.length-1)%a.length]+a[(e+384)%a.length]+a[(e+a.length-384)%a.length])*.125;o[e*4]=Math.min(255,i*46),o[e*4+1]=128+n.clamp(t[e]*6,-127,127),o[e*4+2]=128+n.clamp(r[e]*6,-127,127),o[e*4+3]=255}let s=new Er(o,384,384);return s.wrapS=s.wrapT=G,s.magFilter=w,s.minFilter=ee,s.generateMipmaps=!0,s.needsUpdate=!0,s}()},o_=`
  uniform sampler2D causticMap;
  uniform float riverTime;
  float riverLevel(float s){
    return ${ci} * (${sn.map(e=>`step(`+e.toFixed(1)+`,s)`).join(` + `)});
  }
  float openSky(float s) {
    float light = smoothstep(${dr/2-1},${dr/2+2},abs(s+11.4-68.0));
    float forest=smoothstep(615.0,634.0,s);
    forest *= 1.-smoothstep(853.0,889.0,s);
    return light*mix(1.,.24+.68*smoothstep(-.6,.84,sin(s*.28)+.5*cos(s*.7)),forest);
  }
  float focusLight(vec3 p) {
    vec2 uv = p.xz * mat2(.37,.09,-.07,.32) + vec2(.19,-.14)*p.y;
    vec3 first = texture2D(causticMap,uv + vec2(.027,-.135)*riverTime).rgb;
    vec3 other = texture2D(causticMap,uv.yx*1.54 - vec2(.125,.043)*riverTime + first.gb*.08).rgb;
    return texture2D(causticMap,uv+vec2(.027,-.135)*riverTime + .14*other.gb).r + .53*other.r;
  }
`;function s_(e,t){e.uniforms.causticMap=a_,e.uniforms.riverTime=t,e.vertexShader=`varying vec3 riverPoint;
`+e.vertexShader.replace(`#include <project_vertex>`,`
    #include <project_vertex>
    vec4 riverPos = vec4(transformed,1.);
    #ifdef USE_INSTANCING
      riverPos = instanceMatrix * riverPos;
    #endif
    riverPoint = (modelMatrix * riverPos).xyz;
  `),e.fragmentShader=o_+`
varying vec3 riverPoint;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
    float depthBelow = riverLevel(-riverPoint.z)-riverPoint.y;
    if (depthBelow>0.) {
      float day = openSky(-riverPoint.z);
      float focus = focusLight(riverPoint);
      float beam = day*(.54*focus + 2.35*focus*focus);
      vec3 waterFilter = exp(-vec3(.42,.089,.11)*depthBelow);
      vec3 lit = outgoingLight*(vec3(.67,.91,.96) + vec3(1.17,1.09,.79)*beam)*waterFilter;
      lit += vec3(.007,.041,.04)*(1.-exp(-depthBelow*1.45));
      outgoingLight=mix(outgoingLight,lit,smoothstep(.0,.135,depthBelow));
    }
    #include <opaque_fragment>
  `)}function c_(){let e=Sg(221);return Cg(512,512,t=>{t.fillStyle=`#595959`,t.fillRect(0,0,512,512);for(let n=0;n<5900;n++){let r=e()*512,i=e()*512,a=.49+e()**3.7*(n<1800?12:4.3),o=.34+.61*e();for(let e of[r,r+(r<256?512:-512)])for(let n of[i,i+(i<256?512:-512)])e+a+1<0||e-a-1>512||n+a+1<0||n-a-1>512||(t.beginPath(),t.arc(e,n,a,0,Math.PI*2),t.fillStyle=`rgba(18,18,18,`+o*.86+`)`,t.fill(),t.lineWidth=Math.max(.8,a*.28),t.strokeStyle=`rgba(248,248,248,`+o+`)`,t.stroke(),t.beginPath(),t.arc(e,n,a*.71,3.62,5.48),t.strokeStyle=`rgba(255,255,255,.79)`,t.stroke())}},{color:!1})}function l_(e,t,n){let r={value:0},i={value:0},a={wet:r,height:i,riverTime:t,causticMap:a_},o=new K(new li(2,2),new _i({uniforms:a,transparent:!0,depthTest:!1,depthWrite:!1,blending:2,vertexShader:`
      varying vec3 direction;
      void main(){
        vec2 ray=position.xy/vec2(projectionMatrix[0].x,projectionMatrix[1].y);
        direction=vec3(ray,-1.)*mat3(viewMatrix);
        gl_Position=vec4(position.xy,0.,1.);
      }`,fragmentShader:`
      ${o_}
      uniform float wet,height;
      varying vec3 direction;
      void main(){
        vec3 ray=normalize(direction);
        float depth=height-cameraPosition.y;
        float range=min(6.,ray.y>0.?depth/max(.001,ray.y):(1.78-depth)/max(.001,-ray.y));
        float sum=0.;
        const int N=${n?5:9};
        for(int j=0;j<N;j++){
          float d=(float(j)+.5)*range/float(N);
          vec3 p=cameraPosition+ray*d;
          vec2 pupil=p.xz+vec2(.51,-.54)*(height-p.y);
          vec2 uv=pupil*.156-vec2(.004,.087)*riverTime;
          vec2 beam=texture2D(causticMap,uv,-.6).gb-.5;
          float l=smoothstep(-.19,.46,beam.x+.46*beam.y);
          sum+=l*l*openSky(-p.z)*exp(-.24*d);
        }
        float grazing=pow(max(0.,dot(ray,normalize(vec3(.51,.78,-.54)))),6.);
        vec3 light=vec3(.78,1.,.87)*sum*range/float(N)*(.076+.26*grazing);
        gl_FragColor=vec4(light,wet);
      }`})),s=Sg(738),c=new Float32Array((n?780:2050)*3);for(let e=0;e<c.length;e++)c[e]=s();let l=new st;l.setAttribute(`position`,new A(c,3));let u=new vt(l,new _i({uniforms:a,transparent:!0,depthWrite:!1,vertexShader:`
      uniform float wet,height,riverTime;
      varying float alpha;
      void main(){
        vec2 offset=position.xz*12.+vec2(.031,.48+position.y*.31)*riverTime;
        vec2 loc=cameraPosition.xz+mod(offset-cameraPosition.xz+6.,12.)-6.;
        vec3 p=vec3(loc.x,height-.09-1.47*position.y+.06*sin(offset.y*4.),loc.y);
        vec4 mv=viewMatrix*vec4(p,1.);
        float dist=length(mv.xyz);
        alpha=(1.-smoothstep(2.,5.98,dist))*wet*(.17+.41*position.z)*smoothstep(.1,.36,dist);
        gl_PointSize=clamp((2.24+6.*pow(position.x,5.))/dist,1.,14.);
        gl_Position=projectionMatrix*mv;
      }`,fragmentShader:`
      varying float alpha;
      void main(){
        float d=length(gl_PointCoord-.5);
        gl_FragColor=vec4(.77,.87,.73,alpha*(1.-smoothstep(.12,.5,d)));
      }`}));for(let t of[o,u])t.layers.set(1),t.frustumCulled=!1,t.renderOrder=8,e.add(t);return(e,t)=>{e.layers.enable(1),i.value=L(-e.position.z),r.value=t,o.visible=u.visible=t>.01&&e.position.y<i.value}}var u_=new URL(`river_small_rocks_diff_1k-XgstspDV.jpg`,import.meta.url).href,d_=new URL(`river_small_rocks_nor_gl_1k-DqbKMbIp.jpg`,import.meta.url).href,f_=new URL(`river_small_rocks_ao_1k-BldP-IKd.jpg`,import.meta.url).href,p_=`{
  "asset": {
    "generator": "Khronos glTF Blender I/O v1.7.33",
    "version": "2.0"
  },
  "scene": 0,
  "scenes": [
    {
      "name": "Scene",
      "nodes": [
        0,
        1,
        2,
        3
      ]
    }
  ],
  "nodes": [
    {
      "mesh": 0,
      "name": "fern_02_b"
    },
    {
      "mesh": 1,
      "name": "fern_02_c",
      "translation": [
        1.0000009536743164,
        0,
        0
      ]
    },
    {
      "mesh": 2,
      "name": "fern_02_a",
      "translation": [
        0,
        0,
        1.0000001192092896
      ]
    },
    {
      "mesh": 3,
      "name": "fern_02_d",
      "translation": [
        1,
        0,
        0.9999995827674866
      ]
    }
  ],
  "materials": [
    {
      "alphaCutoff": 0.5,
      "alphaMode": "MASK",
      "doubleSided": true,
      "name": "fern_02",
      "normalTexture": {
        "index": 0
      },
      "pbrMetallicRoughness": {
        "baseColorTexture": {
          "index": 1
        },
        "metallicFactor": 0,
        "metallicRoughnessTexture": {
          "index": 2
        }
      }
    }
  ],
  "meshes": [
    {
      "name": "Plane.024",
      "primitives": [
        {
          "attributes": {
            "POSITION": 0,
            "NORMAL": 1,
            "TEXCOORD_0": 2
          },
          "indices": 3,
          "material": 0
        }
      ]
    },
    {
      "name": "Plane.044",
      "primitives": [
        {
          "attributes": {
            "POSITION": 4,
            "NORMAL": 5,
            "TEXCOORD_0": 6
          },
          "indices": 7,
          "material": 0
        }
      ]
    },
    {
      "name": "Plane.006",
      "primitives": [
        {
          "attributes": {
            "POSITION": 8,
            "NORMAL": 9,
            "TEXCOORD_0": 10
          },
          "indices": 11,
          "material": 0
        }
      ]
    },
    {
      "name": "Plane.059",
      "primitives": [
        {
          "attributes": {
            "POSITION": 12,
            "NORMAL": 13,
            "TEXCOORD_0": 14
          },
          "indices": 15,
          "material": 0
        }
      ]
    }
  ],
  "textures": [
    {
      "sampler": 0,
      "source": 0
    },
    {
      "sampler": 0,
      "source": 1
    },
    {
      "sampler": 0,
      "source": 2
    }
  ],
  "images": [
    {
      "mimeType": "image/jpeg",
      "name": "fern_02_nor_gl",
      "uri": "textures/fern_02_nor_gl_1k.jpg"
    },
    {
      "mimeType": "image/jpeg",
      "name": "fern_02_diff-fern_02_alpha",
      "uri": "textures/fern_02_diff_1k.jpg"
    },
    {
      "mimeType": "image/jpeg",
      "name": "fern_02_rough",
      "uri": "textures/fern_02_arm_1k.jpg"
    }
  ],
  "accessors": [
    {
      "bufferView": 0,
      "componentType": 5126,
      "count": 1660,
      "max": [
        0.4616048336029053,
        0.39718443155288696,
        0.4718152582645416
      ],
      "min": [
        -0.5281425714492798,
        -0.030510280281305313,
        -0.421874463558197
      ],
      "type": "VEC3"
    },
    {
      "bufferView": 1,
      "componentType": 5126,
      "count": 1660,
      "type": "VEC3"
    },
    {
      "bufferView": 2,
      "componentType": 5126,
      "count": 1660,
      "type": "VEC2"
    },
    {
      "bufferView": 3,
      "componentType": 5123,
      "count": 7152,
      "type": "SCALAR"
    },
    {
      "bufferView": 4,
      "componentType": 5126,
      "count": 1568,
      "max": [
        0.44438624382019043,
        0.32024669647216797,
        0.34794387221336365
      ],
      "min": [
        -0.4299395680427551,
        -0.028773672878742218,
        -0.4172818064689636
      ],
      "type": "VEC3"
    },
    {
      "bufferView": 5,
      "componentType": 5126,
      "count": 1568,
      "type": "VEC3"
    },
    {
      "bufferView": 6,
      "componentType": 5126,
      "count": 1568,
      "type": "VEC2"
    },
    {
      "bufferView": 7,
      "componentType": 5123,
      "count": 6744,
      "type": "SCALAR"
    },
    {
      "bufferView": 8,
      "componentType": 5126,
      "count": 544,
      "max": [
        0.25428348779678345,
        0.2580300271511078,
        0.3021530210971832
      ],
      "min": [
        -0.2976571321487427,
        -0.028773518279194832,
        -0.31126806139945984
      ],
      "type": "VEC3"
    },
    {
      "bufferView": 9,
      "componentType": 5126,
      "count": 544,
      "type": "VEC3"
    },
    {
      "bufferView": 10,
      "componentType": 5126,
      "count": 544,
      "type": "VEC2"
    },
    {
      "bufferView": 11,
      "componentType": 5123,
      "count": 2352,
      "type": "SCALAR"
    },
    {
      "bufferView": 12,
      "componentType": 5126,
      "count": 565,
      "max": [
        0.28200197219848633,
        0.19950860738754272,
        0.2411416471004486
      ],
      "min": [
        -0.2907802164554596,
        -0.013578944839537144,
        -0.35213664174079895
      ],
      "type": "VEC3"
    },
    {
      "bufferView": 13,
      "componentType": 5126,
      "count": 565,
      "type": "VEC3"
    },
    {
      "bufferView": 14,
      "componentType": 5126,
      "count": 565,
      "type": "VEC2"
    },
    {
      "bufferView": 15,
      "componentType": 5123,
      "count": 2448,
      "type": "SCALAR"
    }
  ],
  "bufferViews": [
    {
      "buffer": 0,
      "byteLength": 19920,
      "byteOffset": 0
    },
    {
      "buffer": 0,
      "byteLength": 19920,
      "byteOffset": 19920
    },
    {
      "buffer": 0,
      "byteLength": 13280,
      "byteOffset": 39840
    },
    {
      "buffer": 0,
      "byteLength": 14304,
      "byteOffset": 53120
    },
    {
      "buffer": 0,
      "byteLength": 18816,
      "byteOffset": 67424
    },
    {
      "buffer": 0,
      "byteLength": 18816,
      "byteOffset": 86240
    },
    {
      "buffer": 0,
      "byteLength": 12544,
      "byteOffset": 105056
    },
    {
      "buffer": 0,
      "byteLength": 13488,
      "byteOffset": 117600
    },
    {
      "buffer": 0,
      "byteLength": 6528,
      "byteOffset": 131088
    },
    {
      "buffer": 0,
      "byteLength": 6528,
      "byteOffset": 137616
    },
    {
      "buffer": 0,
      "byteLength": 4352,
      "byteOffset": 144144
    },
    {
      "buffer": 0,
      "byteLength": 4704,
      "byteOffset": 148496
    },
    {
      "buffer": 0,
      "byteLength": 6780,
      "byteOffset": 153200
    },
    {
      "buffer": 0,
      "byteLength": 6780,
      "byteOffset": 159980
    },
    {
      "buffer": 0,
      "byteLength": 4520,
      "byteOffset": 166760
    },
    {
      "buffer": 0,
      "byteLength": 4896,
      "byteOffset": 171280
    }
  ],
  "samplers": [
    {
      "magFilter": 9729,
      "minFilter": 9987
    }
  ],
  "buffers": [
    {
      "byteLength": 176176,
      "uri": "fern_02.bin"
    }
  ]
}`,m_=new URL(`fern_02-Dn3mYtiX.bin`,import.meta.url).href,h_=new URL(`fern_02_diff_1k-8lpvDdY4.jpg`,import.meta.url).href,g_=new URL(`fern_02_nor_gl_1k-B4mjies-.jpg`,import.meta.url).href,__=new URL(`fern_02_arm_1k-vOyCoyhX.jpg`,import.meta.url).href,v_=new URL(`fern_02_alpha_1k-B1TVQS4I.jpg`,import.meta.url).href,y_=new URL(`tree_small_02_leaves_diff_1k-T_9fXSDt.jpg`,import.meta.url).href,b_=new URL(`tree_small_02_leaves_alpha_1k-2s2mMnYY.jpg`,import.meta.url).href,x_=new URL(`pine_bark_diff_1k-CBlIx8s0.jpg`,import.meta.url).href,S_=new URL(`mossy_rock_diff_1k-CTA2NkjH.jpg`,import.meta.url).href,C_=new URL(`mossy_rock_nor_gl_1k-Oy0okZHg.jpg`,import.meta.url).href,w_=new URL(`rock_pitted_mossy_diff_1k-Cr9sl_HJ.jpg`,import.meta.url).href,T_=new URL(`rock_pitted_mossy_nor_gl_1k-BKUBwPRW.jpg`,import.meta.url).href,E_=new URL(`forrest_ground_01_diff_1k-GKztnheg.jpg`,import.meta.url).href,e1=`
  float sampleHash(vec2 uv){
    vec3 p=fract(vec3(uv.xyx)*vec3(.1031,.103,.0973));
    p+=dot(p,p.yzx+33.33);
    return fract((p.x+p.y)*p.z);
  }
  float turbulence(vec2 p){
    vec2 q=floor(p);
    vec2 f=fract(p); f=f*f*(3.-2.*f);
    return mix(mix(sampleHash(q),sampleHash(q+vec2(1,0)),f.x),
               mix(sampleHash(q+vec2(0,1)),sampleHash(q+vec2(1,1)),f.x),f.y);
  }`;function t1(e,t){let n=new _i({uniforms:{clock:t,...O.clone(J.fog)},side:2,transparent:!0,depthWrite:!1,forceSinglePass:!0,fog:!0,vertexShader:`
      #include <fog_pars_vertex>
      varying vec2 st;
      uniform float clock;
      void main(){
        st=uv;
        vec3 p=position;
        float flutter=.063*sin(p.y*4.1+clock*15.+uv.x*14.)+.045*cos(uv.x*51.-clock*10.+uv.y*38.);
        p.x+=flutter;
        p.z+=.045*sin(uv.y*26.-clock*15.+uv.x*7.);
        vec4 mvPosition=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*mvPosition;
        #include <fog_vertex>
      }`,fragmentShader:`
      #include <fog_pars_fragment>
      varying vec2 st;
      uniform float clock;
      ${e1}
      void main(){
        float t=sqrt(st.y+.012);
        float eddy=turbulence(vec2(st.x*6.,t*7.-clock*3.8));
        float cords=turbulence(vec2(st.x*28.+eddy*1.47,t*16.-clock*8.));
        float flecks=turbulence(vec2(st.x*57.,t*117.-clock*60.));
        float cut=abs(st.x-.5)*2.;
        float veil=smoothstep(.21,.83,cords*.73+eddy*.52+.17*flecks-pow(cut,3.)*.59);
        float white=smoothstep(.25,.95,cords*.7+flecks*.39+st.y*.16);
        vec3 color=mix(vec3(.09,.204,.205),vec3(.82,1.,1.),white)*(.57+.52*eddy);
        gl_FragColor=vec4(color,veil*(.31+.57*white)*(1.-smoothstep(.8,1.,cut)));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`});for(let{s:t,x:r,side:i,height:a,width:o}of tr)for(let s=0;s<2;s++){let c=wg(58,39,(e,n)=>{let c=n/38,l=(c-.5)*o*(.47+.83*e),u=.085*Math.sin(c*13+e*9)+.041*Math.cos(c*28-e*13);return{x:r+i*(5.8*(1-e**.48)**3+.18*s+.15*Math.sin(e*7)+u),y:L(t)+a*(1-e)-.11,z:-t+l+.2*Math.sin(6*e)+s*.17,u:c,v:e}}),l=new K(c,n);l.renderOrder=3,e.add(l)}}function n1(e,t,n,r){let i=Sg(2428),a=new we;e.add(a);let o=[];for(let e=625;e<951;e+=6+i()*16){let t=y(e)+(i()*2-1)*D(e)*.82;for(let a=0;a<(r?3:6);a++){let r=new P(t+i()*4-2,L(e)-.24,-e+3.6*i()-1.8),a=r.clone().addScaledVector(n,22+i()*13);o.push(X(r.toArray(),a.toArray(),.24+i()**2*2.25))}}let s=new _i({transparent:!0,depthWrite:!1,blending:2,uniforms:{clock:t,sun:{value:n}},vertexShader:`
      varying vec3 p,n;
      varying float height;
      void main(){
        vec4 world=modelMatrix*instanceMatrix*vec4(position,1.);
        p=world.xyz;
        n=normalize(mat3(instanceMatrix)*normal);
        height=uv.y;
        gl_Position=projectionMatrix*viewMatrix*world;
      }`,fragmentShader:`
      uniform float clock;
      uniform vec3 sun;
      varying vec3 p,n;
      varying float height;
      ${e1}
      void main(){
        vec3 ray=normalize(p-cameraPosition);
        vec3 crossView=normalize(ray-dot(ray,sun)*sun);
        float falloff=pow(max(0.,dot(-crossView,normalize(n))),3.4);
        float l=length(p-cameraPosition);
        float distanceFade=smoothstep(1.,7.,l)*(1.-smoothstep(24.,63.,l));
        float soft=smoothstep(0.,.105,height)*(1.-smoothstep(.6,1.,height));
        vec2 uv=p.xz-sun.xz*p.y/sun.y;
        float wind=turbulence(uv*.49+vec2(.1,.04)*clock);
        float scatter=.36+.62*max(0.,dot(ray,sun));
        gl_FragColor=vec4(vec3(.99,.975,.78),falloff*soft*distanceFade*(.033+wind*.175)*scatter);
      }`}),c=r_(a,new hn(.42,1,1,10,1,!0),s,o);c.renderOrder=6;let l=[];for(let e of tr)for(let t=0;t<14;t++)l.push({at:[e.x+(i()-.5)*1.44,L(e.s)+.21+i()*.69,-e.s+2*i()-1],size:[1.4+i()*2,1.4+i()*1.7,1]});for(let e=0;e<45;e++){let t=626+e*7.6;l.push({at:[y(t)+10*i()-5,L(t)+.76+i()*1.5,-t],size:[10+19*i(),1.8+i()*3,1]})}let u=new _i({transparent:!0,depthWrite:!1,uniforms:{clock:t},vertexShader:`
      varying vec2 st;
      varying float depth,seed,w;
      uniform float clock;
      void main(){
        vec4 center=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
        seed=float(gl_InstanceID);
        vec2 scale=vec2(instanceMatrix[0].x,instanceMatrix[1].y);
        center.xy+=(position.xy+vec2(.13*cos(seed+.53*clock),.04*sin(clock+seed)))*scale;
        st=uv;depth=-center.z;w=scale.x;
        gl_Position=projectionMatrix*center;
      }`,fragmentShader:`
      varying vec2 st;
      varying float depth,seed,w;
      uniform float clock;
      ${e1}
      void main(){
        vec2 p=(st-.5)*2.;
        vec2 uv=p*vec2(.74,.54)+seed+vec2(-.11,-.18)*clock;
        float dust=turbulence(uv*2.)*.6+.4*turbulence(uv*4.+.13*clock);
        float rim=1.-smoothstep(.02,.98,dot(p,p));
        float fade=smoothstep(1.,w>5.?19.:3.,depth)*(1.-smoothstep(46.,84.,depth));
        gl_FragColor=vec4(.82,.91,.86,rim*fade*dust*(w>5.?.17:.245));
      }`});return r_(a,new li,u,l).renderOrder=5,a}function r1(e,t){let n=[],r=[],i=[];for(let a=0;a<t;a++){let t=2.4*a,o=Math.cos(t),s=Math.sin(t),c=.37+e()*.68,l=.12+e()*.34,u=n.length/3;for(let e=0;e<=3;e++){let t=e/3,a=.022*(1.01-t*t),d=.065+l*(.5*t+t*t),f=.2+t*1.3;for(let e of[-1,1])n.push(d*o+e*a*s,c*t-l*t**3*.58,d*s-e*a*o),r.push(f,f,f*.86);if(e===3)continue;let p=u+e*2;i.push(p,p+1,p+2,p+2,p+1,p+3)}}let a=new st;return a.setAttribute(`position`,new di(n,3)),a.setAttribute(`color`,new di(r,3)),a.setIndex(i),a.computeVertexNormals(),a}function i1(t,n,r,i){let a=new we;t.add(a);let o=Sg(9101),s=[],c=[],l=[],u=[],d=new e(7836224),p=new e(0xb99f4e);for(let t of[-1,1]){for(let n=0;n<(i?1250:2850);n++){let n=869+o()*106,r=.12+o()**1.75*6,i=y(n)+t*(D(n)+r),a=L(n)+f(r,n,t)-.087,u=(.24+.71*o())*(.85+.26*Math.cos(.87*n-t)),m=Math.sin(n*1.45+r+t)+Math.cos(n*.46-r),h=d.clone().lerp(p,.39+m*.24).multiplyScalar(.65+o());if(s.push({at:[i,a,-n],size:[u,u,u],rotation:[0,o()*6.28,0],color:h}),m<.59||r>2.8)continue;let g=m>1.25;for(let t=0;t<3;t++){let t=u*(.64+o()*.49),r=(o()-.5)*.81,s=Math.sin(r)*t,d=Math.cos(r)*t,f=-n+o()*.15;l.push({at:[i-s/2,a+d/2,f],size:[.004,t,.004],rotation:[0,0,r]}),c.push({at:[i-s,a+d,f],size:g?[.035,.023,.035]:[.011,.072,.011],rotation:[0,0,r],color:new e(g?0xfffbdc:0xffdc88).multiplyScalar(1+o())})}}for(let e=0;e<145;e++){let n=947+o()*20,r=y(n)+t*D(n)*(.16+.9*o()),i=.14+o()**2*.83;u.push({at:[r,L(n)-.2,-n],size:[i,i*.72,i],rotation:[o(),e,0]})}}for(let e of tr.filter(e=>e.s>843))for(let t=0;t<28;t++){let n=.46+o()*1.32,r=1.44+o()*3.2,i=L(e.s)+e.height*Math.min(.77,.28*r)-n;u.push({at:[e.x+e.side*r,i,-e.s+(o()-.5)*3.6],size:[n,1.3*n,n*1.34],rotation:[.28,t,.23]})}let m=new lr({vertexColors:!0,side:2});return m.onBeforeCompile=e=>{e.uniforms.time=r,e.vertexShader=`uniform float time;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
      #include <begin_vertex>
      vec3 root = instanceMatrix[3].xyz;
      transformed.x += .067 * position.y * position.y * sin(2.1*time + root.x*.83 + root.z*.55);
    `)},r_(a,r1(o,i?8:14),m,s,{receive:!0}),r_(a,new hn(.6,1,1,3),new lr({color:0x99a558}),l),r_(a,new ue(1,0),new lr({emissive:5325862}),c),r_(a,n.rockShapes[1],n.moss,u,{cast:!0,receive:!0}),a}var{smoothstep:a1,lerp:o1}=n,s1=Math.PI*2,c1=e=>a1(e,856,893),l1=(e,t,n)=>[y(e)+t*(D(e)+n),L(e)+f(n,e,t),-e];async function u1(e){let t=JSON.parse(p_);t.buffers[0].uri=m_;let n={fern_02_nor_gl:g_,"fern_02_diff-fern_02_alpha":h_,fern_02_rough:__};for(let e of t.images)e.uri=n[e.name];let[r,i]=await Promise.all([new ad().parseAsync(JSON.stringify(t),``),e.loadAsync(v_)]);i.flipY=!1,i.anisotropy=4;for(let{material:e}of r.scene.children)e.alphaMap=i,e.alphaTest=.36,e.emissiveMap=e.map,e.emissive.setHex(2370835);return r.scene.children}function d1(){let e=Sg(18843),t=Cg(512,768,t=>{function n(e,n,r,i,a,o){t.beginPath(),t.moveTo(e,n),t.lineTo(e+r,n+i),t.strokeStyle=o,t.lineWidth=a,t.stroke()}function r(t,r,i,a,o){let s=Math.sin(i)*a,c=-Math.cos(i)*a;n(t,r,s,c,2.4,`#423e26`);for(let l=0;l<a*1.3;l++){let a=e(),l=i+(e()<.5?1:-1)*(.46+e()*.93)*(1-.5*a),u=(5+e()*14)*(1-.6*a*a),d=o*(.63+.68*e()+.42*a);n(t+s*a,r+c*a,Math.sin(l)*u,-Math.cos(l)*u,1.2+e()*1.9,`rgb(`+Math.floor(52*d)+`,`+Math.floor(87*d)+`,`+Math.floor(43*d)+`)`)}}for(let t=0;t<50;t++){let i=t/50;n(256,768-i*737,0,-16,10-9*i,`#544435`);let a=(t%2?1:-1)*(.89+.48*e()-.64*i),o=(.56+.44*e())*(210-141*i),s=Math.sin(a)*o,c=-Math.cos(a)*o,l=742-i*651;n(256,l,s,c,3,`#493b2c`);for(let t=0;t<16;t++){let n=t/16;r(256+n*s,l+n*c,a+(t%2?1:-1)*(.36+.65*e()),(1-n*.53)*(31+e()*61),.71+e()*.38+.23*i)}}r(256,101,0,88,1.32)});return t.wrapS=t.wrapT=pe,t}function f1(e){return wg(e?5:3,3,(t,n)=>{let r=n-1;return e?{x:r*.5,y:.19*t*t-.12*Math.sin(t*Math.PI)-.08*r*r*t,z:t,u:n*.5,v:t}:{x:r*.21,y:t,z:.24*t*t-.06*r*r,u:.54+.157*n,v:.344+.656*t}})}async function p1(e){let t=new ae;async function n(e,n=1,r=!0){let i=await t.loadAsync(e);return r&&(i.colorSpace=ui),i.wrapS=i.wrapT=G,i.anisotropy=4,i.repeat.setScalar(n),i}let[r,i,a,o,s,c,l,u,d]=await Promise.all([u1(t),n(x_),n(y_),n(b_,1,!1),n(S_),n(C_,1,!1),n(w_),n(T_,1,!1),n(E_,.32)]),f=(e,t,n)=>new lr({map:e,alphaMap:t,side:2,alphaTest:n,emissiveMap:e,emissive:2504227}),p=new hn(.13,.56,1,8,4),m=p.attributes.uv;for(let e=0;e<m.count;e++)m.setY(e,m.getY(e)*6.5);let h=new U({map:s,normalMap:c,roughness:.74});return h.onBeforeCompile=t=>{s_(t,e),t.fragmentShader=t.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      float rise=riverPoint.y-riverLevel(-riverPoint.z);
      float wet=1.-smoothstep(.02,.37,rise);
      float carpet=smoothstep(.18,.76,inverseTransformDirection(normalize(vNormal),viewMatrix).y+(.45-diffuseColor.r)*.46)*smoothstep(.07,.44,rise);
      diffuseColor.rgb*=mix(vec3(1.),vec3(.47,.91,.3),carpet)*mix(vec3(1.),vec3(.28,.35,.34),wet);
    `)},{ferns:r,rockShapes:[0,1,2].map(e=>i_(1,2+e,.134+.021*e)),moss:h,cliffs:new U({map:l,normalMap:u,vertexColors:!0,roughness:.91,side:2}),trunk:p,bark:new U({map:i,bumpMap:i,bumpScale:.11,color:9931905}),twigs:new hn(.22,.51,1,6),fir:f1(!0),needles:f(d1(),null,.33),stem:f1(!1),leaves:f(a,o,.4),floor:new U({map:d,vertexColors:!0,roughness:1,bumpMap:d,bumpScale:.22,color:8953449})}}function m1(e,t){let n=e-615,r=a1(n,3,16)*(1-a1(n,81,117)),i=a1(n,132,145)*(1-a1(n,156,174)),a=a1(n,191,216)*(1-a1(n,235,256));return r*(13.7+t*4.5*Math.sin(n*.12)+2.7*Math.cos(.27*n+t))+i*(t<0?7.8:2.3)+a*(7.4+t*3.6)}function h1(t,n,r,i){let a=[];for(let t=620;t<873;){let r=.56+i()*1.54,o=i()*.73,s=i()-.5,c=new e().setRGB(.32+i()*.16,.52+i()*.13,.66+i()*.24),l=.31+i()*.33,u=.44+i()*.42;for(let[e,i,d]of[[0,.6,l],[.07,.22,.64],[.26,-.12,.88],[.76,-u,1],[.97,.15,.7]]){let l=t+r*e;a.push({s:l,off:i+o,lean:s,color:c.clone().multiplyScalar(d),h:m1(l,n)*(1+.09*s)})}t+=r}let o=wg(a.length-1,18,(e,t)=>{let{s:r,off:i,lean:o,color:s,h:c}=a[Math.round(e*(a.length-1))],l=t/17,u=l*(c+1.4)-1.2,d=.094*Math.cos(r*4+u*2.2)+.063*Math.sin(r*5.3-u*3.2),f=.63+i+(.57+.62*Math.sin(r*.51))+l*(1.26+o*1.5)+d,p=y(r)+n*(D(r)+f),m=.34+.56*a1(u,.06,2)+.18*Math.sin(1.67*r+.13*u);return{x:p,y:L(r)+u,z:-r+l*o*.84,u:r*.241+d*.09,v:u*.154,color:s.clone().multiplyScalar(m)}}),s=new K(o,r);s.castShadow=!0,s.receiveShadow=!0,t.add(s)}function g1(t,n,r,i,a,o){let s=[],c=[],l=[],u=[],d=i.rockShapes.map(()=>[]),f=i.ferns.map(()=>[]),p=e=>e[Math.floor(a()*e.length)],m=(t,n=.68,r=.68)=>new e(t).multiplyScalar(n+r*a());function h([e,t,n],r,i=!1){let c=c1(-n);r*=1-c*(i?.65:.79),c>.65&&(i=!0);let d=r*(.017+a()*.019),f=(a()-.5)*.14*r,h=(a()-.5)*.12*r,g=[e,t-.35,n];l.push({...X(g,[e+f,t+r,n+h],d),color:m(0xa89c86)});let _=i?.04:.21+.31*a(),v=Math.ceil((o?.7:1)*(i?24:51+16*a())),y=a()*s1,b=p([0xb4bdc2,0xc0c297,0xc8c695,0xa4adab,0xb5b98a]);for(let o=0;o<v;o++){let l=o/v,u=_+l*(.99-_),d=o*2.39996+y+a()*.34,p=(.6+.52*a())*Math.min(4.95,r*(i?.36:.244))*(1-.89*l**1.6)*(1+c*.75),g=[e+f*u,t-.35+(r+.35)*u,n+h*u],x=m(b,.85+u*.93,.73);s.push({at:g,size:[p*(.84+a()*.58),p,p],rotation:[.45-l*.71+a()*.44,d,(a()-.5)*1.7,`YXZ`],color:x})}if(!i)for(let i=0;i<8;i++){let i=a()*s1,o=.07+_*a(),s=[e+f*o,t-.35+(r+.35)*o,n+h*o],c=r*(.017+.07*a());u.push(X(s,[s[0]+c*Math.cos(i),s[1]+c*(a()-.72),s[2]+c*Math.sin(i)],d*.18))}}function g([e,t,n],r,i){let s=c1(-n);r*=1-.55*s;let l=s>.6&&Math.sin(n*.64+i)+a()>1.1,d=a()*s1;for(let s=0;s<(o?4:7);s++){let o=d+s*2.4,f=(.42+.59*a())*r,h=[e+(.54*Math.sin(o)-.28*i)*f,t+f*(.55+.45*a()),n+.64*f*Math.cos(o)],g=[e,t-.09,n];u.push(X(g,h,.024*r));for(let e=0;e<8;e++){let t=.24+e*.1,n=g.map((e,n)=>o1(e,h[n],t)),i=r*(.24+a()*.275);c.push({at:n,size:[i*1.2,i,i],rotation:[.45+a()*1.06,o+e*2.4,a()-.5,`YXZ`],color:m(p(l?[0xff8c34,0xff541b,0xffb037]:[0xc4e195,0xbcd592,0x9acc76,0xf4d27b]),l?3.8:1.2,1.45)})}}}function _(e,t){let n=l1(e,t,.45+a()*.65),r=l1(e+3.8+a()*3.1,t,2+a()*1.7);n[1]+=.18,r[1]+=.08;let i=.38+.31*a();u.push(X(n,r,i));for(let e=0;e<9;e++){let t=a(),i=n.map((e,n)=>o1(e,r[n],t));e<2?h(i,.95+a()*1.8,!0):u.push(X(i,[i[0]+a()-.48,i[1]+a()*.82,i[2]+.33],.08))}}for(let e of[-1,1]){for(let t=n;t<r;t+=.59+a()*.6){let n=m1(t,e),r=(n>3?4.8+a()*16:1.08+a()**1.32*19)+c1(t)*2.6,i=l1(t,e,r);n>3&&r<7&&(i[1]=L(t)+n-1.86),h(i,9+15*a()),n<4&&a()<.47&&h(l1(t,e,1.32+a()*4),1.6+a()*5.7,!0)}for(let t=n;t<r;t+=1.02+a()*1.84){let n=Math.abs(t-ie(t))<5?3:.16;tr.some(n=>n.side===e&&Math.abs(n.s-t)<2)||g(l1(t,e,n+1.36*a()),.63+2.34*a(),e)}for(let t=n;t<r&&t<875;t+=8+a()*14)m1(t,e)<4&&_(t,e);for(let t=n;t<r;t+=o?.88:.52){let n=l1(t,e,.04+2.3*a()**2.6),r=(1.08+2.04*a())*(1-.48*c1(t));p(f).push({at:n,size:[r,r,r],rotation:[a()*.32,a()*s1,e*.18],color:m(0xb7db83,1.1,1.3)})}for(let t=n;t<r;t+=.24+a()*.36){let n=a()*4.7-.65,r=(.18+a()**1.62*1.69)*(.86+.33*Math.cos(.35*t+e))*(1-.36*c1(t)),i=l1(t,e,n);i[1]-=.15*r+.15;let o=Math.min(r*(.89+a()*.46),n+1.06);p(d).push({at:i,size:[o,r*(.58+a()*.61),r*(.69+a()*.49)],rotation:[a()*.46,a()*.69,a()*.46],color:m(0xb9c5a8,.45,.79)})}for(let t=0;t<165;t++){let t=n+(r-n)*a();if(Math.abs(t-939)<2.4)continue;let i=y(t)+e*D(t)*a(),o=.039+.263*a()**2.6;d[0].push({at:[i,te(i,t)-.041,-t],size:[o*1.3,.72*o,o],rotation:[a()*.4,a()*s1,.2],color:m(0xa09280)})}}function v(e,t,n,r,i,s){let c=e.map((e,n)=>o1(e,t[n],.47)+(a()-.5)*.51),l=c.map((t,n)=>o1(t,e[n],.035));if(u.push({...X(e,c,n),color:s},{...X(l,t,n*.58),color:s}),!r)g(t,.76+a()*1.27,i),o||g(c,.72+a(),-i);else for(let e=0;e<3;e++){let o=e===2?1:a()*.25+e*.42,l=c.map((e,n)=>o1(e,t[n],o));v(l,[l[0]-i*(a()*2.07-.21),l[1]+a()*1.71+.13,l[2]+(e-1)*1.31+a()-.52],n*(.33+.25*a()),r-1,i,s)}}for(let e of[-1,1]){for(let t=n;t<r;t+=1.8+a()*2.7)if(m1(t,e)<4){let n=l1(t,e,4+a()*9);h(n,1.7+a()**1.2*6.4,!0),o||g(n,2+a()*2.65,e)}for(let t=Math.max(n,882);t<r;t+=.74+a()){let n=14+a()*17,r=l1(t,e,n);n>26&&(r[1]+=3*Math.sin(t*.1+n*.057)),h(r,8+a()*10,!0)}for(let t=n+a()*18;t<r&&t<880;t+=12+a()*19){if(Math.abs(t-ie(t))<11||tr.some(n=>n.side===e&&Math.abs(n.s-t)<4))continue;let n=l1(t,e,.42),r=[n[0]-e*(.71+a()*.61),n[1]+1.86+a()*2.13,n[2]+a()-1],i=m(0xe4e1ba,2.1,.92);v(n,r,.32+a()*.16,2,e,i)}}let b={cast:!0,receive:!0};r_(t,i.trunk,i.bark,l,b),r_(t,i.twigs,i.bark,u,{receive:!0}),r_(t,i.fir,i.needles,s,b),r_(t,i.stem,i.leaves,c,b),d.forEach((e,n)=>r_(t,i.rockShapes[n],i.moss,e,b)),f.forEach((e,n)=>r_(t,i.ferns[n].geometry,i.ferns[n].material,e,{receive:!0}))}async function _1(e,t,n,r){let i=new we;i.visible=!1,e.add(i);let a=await p1(t),o=[];for(let e of[-1,1])h1(i,e,a.cliffs,Sg(734+e));for(let e=617;e<_t-5;e+=42){let t=new we;i.add(t);let r=Math.min(e+42,_t-3);g1(t,e,r,a,Sg(559+e),n),o.push({start:e,end:r,section:t})}t1(i,t);let s=i1(i,a,t,n),c=n1(i,t,r,n);return{floor:a.floor,stone:a.cliffs,update(e,t){if(i.visible=e>515,i.visible){for(let{start:t,end:r,section:i}of o)i.visible=e<=r+32&&t<e+(n?89:122);c.visible=t<.3,s.visible=e>808}}}}var v1=[{lane:-2,launch:8.37,pace:8,ruralPace:8.26,forestPace:8.01,kick:8.55,jump:4.3},{lane:-1,launch:8.49,pace:8.17,ruralPace:8.15,forestPace:8.1,kick:8.33,jump:5.2},{lane:1,launch:8.14,pace:7.95,ruralPace:8.05,forestPace:8.21,kick:8.52,jump:3.5},{lane:2,launch:7.93,pace:7.96,ruralPace:8.12,forestPace:8.13,kick:8.46,jump:4.8}],y1=v1.length,b1=1.14,x1=.25;function S1({autumn:e,silver:t,fillet:n},r,i=Math.random){let a=()=>i()<.5?[e,t]:[t,e],o=[...a(),...a()];return r!==n&&i()<x1&&(o[Math.floor(i()*o.length)]=n),o}function C1(e=cg(),t=Cp(),n=t?[...bp(),...xp()]:[]){let r=gn(),i=v1.map((e,t)=>({...gn(),index:t,plan:e,x:r.x+e.lane*b1}));return{player:r,opponents:i,bears:e,eagle:t,flights:n,racers:[...i,r],time:0,phase:`grid`,countdown:3,startOffset:r.x-y(7)}}var w1=623,T1=850,E1=223;function e0(e){let t=C1();t.eagle.phase=`away`,t.flights=t.flights.filter(t=>t.trigger>=e),t.startOffset=0;for(let n of t.racers)n.s=e,n.x=y(n.s)+(n.plan?.lane??0)*b1,n.y+=L(n.s);return t}var t0=()=>e0(w1),n0=()=>e0(T1),r0=()=>e0(E1);function i0(e,t){let{lane:r,launch:i,pace:a,ruralPace:o,forestPace:s,kick:c,jump:l}=e.plan,u=I(e.s),d=u-e.s,f=r===2?n.smoothstep(t.time,.5,3.55):n.smoothstep(t.time,2,8),p=n.lerp(n.lerp(i,a,f),o,ge(e.s)),m=n.lerp(p,s,n.smoothstep(e.s,615,643)),h=n.smoothstep(e.s,843,885),g=n.lerp(7.78,c,n.smoothstep(t.time,0,12)),_=n.lerp(m,g,h)+.27*Math.sin(.77*t.time+r*1.65),v=r===2?n.lerp(_,8.1,1-n.smoothstep(d,10,21)):_,b=y(e.s)+t.startOffset*Math.min(1,D(e.s)/D(7))+r*b1+.17*Math.sin(t.time*1.6+r),x=e.s-t.player.s,S=e.x-t.player.x;Math.abs(x)<1.9&&Math.abs(S)<.9&&(b+=Math.sign(S||r)*(.9-Math.abs(S))*2.4);let C=(r!==-1||e.s>215)&&t.bears.some(t=>t.phase===`swipe`&&t.target===e&&t.age>=.14);!e.airborne&&(C||d<=l&&bn(u,e.s,e.speed))&&(e.jumpBuffer=.12);let w=function(e,t){return!t?.reactions||e.airborne||t.age-t.lock<t.reactions[e.index]?!1:Tp(e,t)}(e,t.eagle),T=r===1&&!e.usedBurst&&!w&&e.dive>.44&&e.s>615&&d>28&&!e.airborne&&!e.jumpBuffer;return T&&(e.usedBurst=!0,e.jumpBuffer=.12),{forward:1,stroke:v,dive:w,allowBurst:T,sideways:n.clamp((b-e.x)*.75,-.8,.8)}}function a0(e,t,r,i){return e+(i>r?n.clamp((939-r)/(i-r),0,1):1)*t}var o0=6.4,s0=2.55,c0=4.35;function l0(e,t){e.spawn={arrival:t,age:0,x:e.x,y:e.y,s:e.s,submerged:e.dive>=fi},e.speed=e.vx=e.dive=e.jumpBuffer=0}function u0(e,t){let r=e.spawn,i=n.clamp(t-r.arrival,0,o0);r.age=i;let a=n.smoothstep(i,0,1.55),o=n.smoothstep(i,c0,o0),s=e.plan?.lane??0;e.x=n.lerp(r.x,y(939)+s*l,a)-.18*o,e.s=n.lerp(r.s,939.58,a)+.57*o,e.y=n.lerp(r.y,L(939)-ve+.245,a)+.12*o,t+1e-8>=r.arrival+6.4&&(e.finishTime=r.arrival+o0)}function d0(e,t,n,r){if(e.dead||e.finishTime!=null)return;if(e.spawn){u0(e,t.time+n);return}let i=e.s,a=e.airborne,o=h(e,i0(e,t),n);(o.splashed||o.breached||!a&&e.airborne&&!e.breaching)&&r?.(e.x,L(e.s),e.s,o.splashed?.85:.65),o.complete&&l0(e,a0(t.time,n,i,e.s))}function f0({player:e,opponents:t}){return 1+t.filter(e=>!e.dead).filter(t=>t.spawn?!e.spawn||t.spawn.arrival<e.spawn.arrival:t.s>e.s&&!e.spawn).length}function p0(e,t,n){let{player:r,opponents:i}=e,a=r.spawn.arrival+o0,o=Math.min(a,e.time+t);for(;e.time<o;){let t=Math.min(1/120,o-e.time);for(let r of i)d0(r,e,t,n);e.time+=t}return u0(r,e.time),r.finishTime!=null&&(e.phase=`finished`,e.time=r.finishTime),{elapsed:t,landed:!1,complete:e.phase===`finished`}}function m0(e,t,n,r){let{player:i,opponents:a}=e,o=0,s={elapsed:n,landed:!1,complete:e.phase===`finished`};if(e.phase===`finished`||e.phase===`dead`)return s;if(e.phase===`spawning`)return p0(e,n,r);if(e.phase===`grid`&&t.forward>0&&(e.phase=`countdown`),e.phase!==`racing`&&(i.jumpBuffer=0,e.phase===`grid`||(o=Math.min(n,e.countdown),e.countdown-=o,e.countdown>1e-8)||(e.phase=`racing`,e.countdown=0,(n-=o)<=1e-8)))return s;let c=Se(i,t,n,r,(t,n,o)=>{for(let n of a)d0(n,e,t,r);pg(e.bears,e.racers,t,r),i.s>=e.flights[0]?.trigger&&(!e.eagle||e.eagle.phase===`away`||e.eagle.phase===`leave`)&&(e.eagle=e.flights.shift()),i.dead||am(e.eagle,e,t,r),Sr(e),i.dead&&(e.phase=`dead`),o&&(l0(i,a0(e.time,t,n,i.s)),e.phase=`spawning`),e.time+=t});if(c.complete){let t=p0(e,Math.max(0,n-c.elapsed),r);c.elapsed+=t.elapsed,c.complete=t.complete}return c.elapsed+=o,c}function h0(e){if(e.phase!==`finished`)return[];let t=e.time,n=1/120,r=()=>e.opponents.some(e=>!e.dead&&e.finishTime==null);for(let t=0;r()&&t<240/n;t++){for(let t of e.opponents)d0(t,e,n);pg(e.bears,e.racers,n),am(e.eagle,e,n),e.time+=n}return e.time=t,[...e.racers].sort((e,t)=>(e.finishTime??1/0)-(t.finishTime??1/0))}function g0(e){let t=Math.floor(e*100),n=e=>String(e).padStart(2,`0`);return n(Math.floor(t/6e3))+`:`+n(Math.floor(t/100)%60)+`.`+n(t%100)}var{lerp:_0,smoothstep:v0}=n,y0=y(939),b0=L(939)-ve,x0=-939.36;function S0({age:e,submerged:t},n,r,i){let a=v0(e,0,1.65),o=v0(e,1.72,c0),s=v0(e,c0,o0),c=n?1.38:1;return r.set(y0+(.92+.34*a-.73*o-.29*s)*c,b0+_0(t?.31:1.38,.39,a)-.15*o-.088*s,x0+(2.36-2.01*a-.2*o-.08*s)*c),i.set(y0,b0+_0(t?.3:.72,.23,a)-.14*o-(n?.145:.074)*s,x0-.19+.19*o+(n?0:.065)*s),(n?68:52)-9*o-6*s}function C0(t,n,r,i){let a=Sg(1036),o=[[],[],[]],s=[],c=[6574915,6839116,4408385,9536112,0xa4997c,5261633,3686474,0xb5a991];for(let t=-2;t<=2;t++){let n=t===0?i?1200:2150:300;for(let r=0;r<n;r++){let n=a()*6.28,r=.7*a()**(t===0?1.22:.67),i=v0(r,.069,.24),u=(.006+a()**2*.021)*(.67+2.35*i+Math.abs(t)*.35),d=r*Math.sin(n),f=r*1.35*Math.cos(n),p=i*.016*(1-v0(r,.4,.68)),m=c[Math.floor(a()*c.length)],h={at:[t*l+d,p-u*a()*.47,f],size:[u*1.16,u*(.44+.38*a()),u],rotation:[a()*.52,n,a()*.38],color:new e(m).multiplyScalar(1.45+a()*3.2)};!t&&r<.14&&s.push(h),o[t?0:r>.24?1:2].push(h)}}let u=new U({roughness:.73,map:n.map,normalMap:n.normalMap,normalScale:new C(.4,.4)});return u.onBeforeCompile=e=>{s_(e,r),e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`
      float rise = riverPoint.y-${b0.toFixed(3)};
      float up = inverseTransformDirection(normalize(vNormal),viewMatrix).y;
      outgoingLight *= (.16+.96*smoothstep(-.01,.036,rise)) * (.48+.52*max(up,0.));
      #include <opaque_fragment>
    `)},o.forEach((e,n)=>{let r=i_(1,+!i+n,.065+.025*n),a=r.attributes.uv;for(let e=0;e<a.count;e++)a.setXY(e,.29*n+a.getX(e)*.26,.21*n+a.getY(e)*.18);r_(t,r,u,e)}),s}function w0(t,n){let r=[];function i(e,n,i){let a=i;for(let{at:r,size:o}of t){let t=1-((e-r[0])/(i+o[0]))**2-((n-r[2])/(i+o[2]))**2;t>0&&(a=Math.max(a,r[1]+(i+o[1])*Math.sqrt(t)))}for(let t of r){let r=(i+t.r)**2-(e-t.dx)**2-(n-t.dz)**2;r>0&&(a=Math.max(a,t.dy+Math.sqrt(r)))}return a}for(let t=0;t<274;t++){let a=.0041+.0011*n(),o=n()*Math.PI*2,s=.069*Math.sqrt(n()),c=.79*s*Math.cos(o),l=s*Math.sin(o)+.007*Math.sin(100*c),u={dy:1/0};for(let e=0;e<7;e++){let e=c+.016*(n()-.5),t=l+.016*(n()-.5),r=i(e,t,a);r<u.dy&&(u={dx:e,dy:r,dz:t})}r.push({...u,r:a,start:_0(s0,c0,t/273),color:new e().setHSL(.022+n()*.035,.995,.43+n()*.07)})}return r}function T0(e,t,n,r){let i=new we;i.position.set(y0,b0,x0),e.add(i);let a=Sg(1007),o=function(e){let t=new U({roughness:.21});return t.onBeforeCompile=t=>{s_(t,e),t.fragmentShader=t.fragmentShader.replace(`#include <opaque_fragment>`,`
      vec3 V = normalize(vViewPosition);
      vec3 R = reflect(-V,normal);
      float edge = 1.-max(0.,dot(normal,V));
      float sheen = pow(max(0.,dot(R,normalize(vec3(.15,.92,.4)))),38.);
      float glint = pow(max(0.,dot(R,normalize(vec3(-.62,.6,.5)))),145.);
      vec2 radial = (normal - V).xy;
      float core = 1.-smoothstep(.21,.55,length(radial-vec2(.07,.12)));
      float lens = 1.-smoothstep(.025,.13,length(radial-vec2(-.06,-.21)));
      float cover = .42+.58*smoothstep(.006,.03,riverPoint.y-${b0.toFixed(3)});
      vec3 amber = diffuseColor.rgb*vec3(1.,.64,.18);
      outgoingLight = (outgoingLight*vec3(.22,.048,.014) + amber*(.24 + .75*edge + .64*max(-normal.y,0.)))
        * (1.-.52*core) * cover;
      outgoingLight += vec3(1.,.32,.018)*lens*.7 + vec3(.65,.81,1.)*(.24*sheen+1.25*glint+.21*edge*edge);
      #include <opaque_fragment>
    `)},t}(n),s=new p(1,r?10:18,r?7:13),c=w0(C0(i,t,n,r),a),u=new Map;for(let e=-2;e<=2;e++){let t=new se(s,o,c.length);t.position.x=e*l,t.frustumCulled=!1,t.instanceMatrix.setUsage(on),c.forEach(({color:e},n)=>t.setColorAt(n,e)),i.add(t),u.set(e,t)}let d=Array.from({length:170},()=>({x:(a()-.5)*.22,z:a()*.32,age:1.2+a(),r:9e-4+a()**2*.0032,speed:.04+.18*a()})),f=new se(new ue(1,0),new lr({color:0xd6c9a4,transparent:!0,opacity:.65}),d.length);f.frustumCulled=!1,i.add(f);let m=new ni;return({player:e,racers:t})=>{if(i.visible=e.s>913,i.visible){for(let e of t){let t=u.get(e.plan?.lane??0),n=e.spawn?.age??0;t.count=0;for(let e of c){if(e.start>=n)break;let{dx:r,dy:i,dz:a,r:o}=e,s=Math.min(1,(n-e.start)/.66),c=v0(s,0,1);m.makeScale(o,o,o).setPosition(r*c+.016*Math.sin(e.start*26)*(1-s),_0(.169,i,s**1.21)+.005*Math.sin(22*s)*s*(1-s),_0(-.04,a,c)),t.setMatrixAt(t.count++,m)}t.instanceMatrix.needsUpdate=!0}f.count=0;for(let t of d){let n=(e.spawn?.age??0)-t.age;if(n<0||n>1.5)continue;let r=t.r*(1-n/1.5);m.makeScale(r,r,r).setPosition(t.x*(1+n),.025+t.speed*n*(1.5-n),t.z+n*.34),f.setMatrixAt(f.count++,m)}f.instanceMatrix.needsUpdate=!0}}}var{lerp:E0,smoothstep:ev}=n,tv=L(215),nv=(e,t,n)=>y(e)+t*(D(e)+n-.14);function rv(t,n,r){let i=Sg(821),a=new U({map:n,bumpMap:n,bumpScale:.1,vertexColors:!0}),o=[];for(let n of[-1,1]){let r=new K(wg(605,21,(t,r)=>{let i=E0(244,580,t),a=(ce(i,n)+.4*Math.sin(i*.92)+.31*Math.cos(i*1.77))*r/20,o=nv(i,n,a),s=tv+f(a,i,n)+.045-.2*(1-ev(t,0,.08)*ev(1-t,0,.08)),c=.53+.76*ev(a,.1,1.6)+.13*Math.sin(.51*i+a);return{x:o,y:s,z:-i,u:.38*o,v:.38*i,color:new e(1.06*c,c,c*.87)}},n<0),a);r.receiveShadow=!0,t.add(r);for(let t=0;t<2688;t++){let t=E0(252,572,i()),r=i()**1.7*ce(t,n),a=.042+.27*i()**4,s=(.38+i()*.65)*(.74+.26*ev(r,0,1.1));o.push({at:[nv(t,n,r),tv+f(r,t,n)+.026,-t],size:[a,a*(.31+i()*.32),a*(.86+.6*i())],rotation:[.25*i(),i()*Math.PI,0],color:new e(s*1.04,s,s*.95)})}}r_(t,i_(1,0,.14),new U({map:r,roughness:.85}),o,{receive:!0})}function iv(t,r,i){let a=Cg(768,80,e=>{let t=Sg(944);e.drawImage(i,523,438,750,57,0,0,768,80),e.globalCompositeOperation=`destination-out`;for(let n=0;n<768;n++)e.fillRect(n,0,1,4+t()*9+Math.sin(.08*n)*3)}),o=new lr({map:r,vertexColors:!0,side:2}),s=new br({map:a,alphaTest:.44,vertexColors:!0,side:2}),c=[0xf8edbe,0xe5e7aa,0xffe2a5,0xfdf1c8,0xd4dd9b];for(let r of[-1,1])for(let i=0;i<10;i++){let a=264+i*29.5+(r===1?2:0),l=a+27.8,u=new e(c[(i+(r>0?2:0))%5]);function d(e,t){let n=ce(e,r)+4.6+t*31,i=nv(e,r,n);return{x:i,y:tv+2.26+.36*t+.038*Math.sin(2.4*e+.47*i)+.019*Math.cos(.61*e+i),z:-e,u:i*.095,v:e*.12,color:u}}let f=new K(wg(65,18,(e,t)=>d(E0(a,l,e),t/17),r<0),o);f.receiveShadow=!0,t.add(f);let p=new K(wg(180,2,(e,t)=>{let r=e*3,i=d(E0(a,l,n.clamp(r-1,0,1)),Math.max(0,1-r,r-2));return{...i,y:i.y-(t===0?1.17:-.16),u:e*10,v:t,color:u.clone().multiplyScalar(t?1.45:.53)}}),s);t.add(p)}}function av(t,n){let r=Cg(1120,410,(e,t,r)=>{e.drawImage(n,142,0,t,r,0,0,t,r);let i=Sg(243),a=e.getImageData(0,0,t,r),o=a.data;for(let e=0;e<r;e++)for(let n=0;n<t;n++){let r=(e*t+n)*4,a=ev(o[r+2],125,187)*ev(o[r+2]-o[r],-8,28),s=Math.min(n,t-1-n),c=48+98*(1-ev(e,55,298))+10*Math.sin(e*.077)+8*Math.sin(e*.26),l=ev(s+26*i(),c-13,c+22)*ev(e,0,9);o[r+3]=e>363&&n<355?0:255*(1-a)*l}e.putImageData(a,0,0)});r.wrapS=r.wrapT=pe;let i=[[85,278,40,14,-1.35],[93,313,51,17,-1.55],[71,367,62,16,-.64],[42,400,46,12,-1.17],[29,424,47,13,-.42],[-47,306,62,14,1.44],[-73,342,57,18,1.05],[-95,386,68,16,1.46],[-84,421,53,15,.52],[-70,437,50,13,.34],[75,454,51,14,-1.26],[91,503,68,16,-1.58],[49,548,53,12,-.84],[29,570,36,11,-.44],[-56,469,49,13,1.21],[-79,510,51,16,1.01],[-97,548,63,17,1.53],[-64,578,43,11,.58]],a=new br({map:r,alphaTest:.51,side:2});r_(t,new li,a,i.map(([t,n,r,i,a],o)=>({at:[t,tv+.44+i/2,-n],size:[r,i,1],rotation:[0,a,0],color:new e(0xdadebe).multiplyScalar(.93+.18*Math.sin(o*2.1))})))}function ov(t){let n=[],r=[],i=tv+1.22;function a(t,r,a,o,s,c,l,u=0){n.push({at:[t,i+r,-a],size:[o,s,c],color:new e(l),rotation:[0,0,u]})}function o(t,n,o,s,c,l,u){a(t,c*.5-.2,n,o,c+.4,s,u),a(t,.18,n,o+.12,.8,s+.12,7499624);let d=.5,f=.5*o*Math.tan(d);r.push({at:[t,i+c,-n],size:[o,f,s],color:new e(u)});for(let e of[-1,1]){let r=o/2+.53,i=t+e*r/2,u=c+f-r*.5*Math.tan(d);a(i,u,n,r/Math.cos(d),.21,s+1.17,l,-e*d);for(let t=0;t<s;t++)a(i,u+.115,n-s*.5+t,r/Math.cos(d),.07,.064,7038041,-e*d);a(t+e*(o/2+.05),c-.18,n,.13,.34,s,5852224),a(t+e*(o/2-.14),c*.5,n-s*.5-.1,.18,c,.2,0xb1aaa0);for(let r=-1;r<=1;r++)a(t+e*(o/2+.05),c*.56,n+r*s*.27,.12,1.37,1.95,3425361),a(t+e*(o/2+.13),c*.56-.68,n+r*s*.27,.18,.12,2.1,9013112),a(t+e*(o/2+.13),c*.56,n+r*s*.27,.08,1.39,.09,0xc6c4ae)}a(t,c*.39,n-s/2-.05,o*.63,c*.78,.17,6448997);for(let e=1;e<10;e++)a(t,c*.078*e,n-s/2-.14,o*.63,.045,.06,4804173);a(t,c*.78+.06,n-s/2-.33,o*.69,.17,.79,5135457),a(t,c*.39,n-s/2-.16,.09,c*.78,.08,0xacada2),a(t,c+f*.39,n-s/2-.06,o*.16,.6,.15,4147273),a(t,c+f,n,.32,.28,s+1.23,l)}o(74,331,10,13,4.7,0x993e2e,0xe2dfca),o(61,351,8,16,3.6,5927806,0xc1b59b),o(-81,403,11,15,5.2,0xa24132,0xede4d4),o(-89,381,9,12,3.8,6124152,0xcacabc),o(27,412,9,15,4.1,6715268,0xe0dfca),o(-51,453,9,13,4.3,8470842,0xe5e4d3),o(64,485,10,17,5.1,4482161,0xe4d8c4),o(52,502,8,11,3.9,9387569,0xebe6ce),o(-84,531,11,13,4.8,9453107,0xd1d3d6);for(let[t,r,o]of[[64,264,4],[-71,324,4],[70,426,5]])for(let s=0;s<o;s++){let o=r+s*31;a(t,5,o,.21,10.6,.21,6840148),a(t,9.7,o,2.16,.13,.14,5262663);for(let r of[-.84,.84]){if(a(t+r,9.89,o,.12,.25,.12,0xd2ccb6),!s)continue;let c=e=>[t+r,i+10-3.7*e*(1-e),-o+31*e];for(let t=0;t<8;t++)n.push({...X(c(t/8),c((t+1)/8),.041),color:new e(4275769)})}}let s=new be;s.moveTo(-.5,0),s.lineTo(.5,0),s.lineTo(0,1);let c=new ln(s,{depth:1,bevelEnabled:!1}).translate(0,0,-.5),l=Cg(128,128,e=>{let t=Sg(108);e.fillStyle=`#ecece9`,e.fillRect(0,0,128,128);for(let n=0;n<128;n+=4)e.fillStyle=`rgba(70,68,57,`+(.07+.22*t())+`)`,e.fillRect(n,0,1,128);let n=e.createLinearGradient(0,0,0,128);n.addColorStop(0,`rgba(39,32,19,.39)`),n.addColorStop(.18,`rgba(39,32,19,0)`),n.addColorStop(.71,`rgba(39,32,19,0)`),n.addColorStop(1,`rgba(39,32,19,.32)`),e.fillStyle=n,e.fillRect(0,0,128,128)}),u=new U({map:l,roughness:.85});r_(t,new hr,u,n,{cast:!0,receive:!0}),r_(t,c,new U({color:0xdbdbd8,roughness:.85}),r,{cast:!0,receive:!0})}var sv=new URL(`10-daisetsu-lake-B5XKTqdw.jpg`,import.meta.url).href,cv=new URL(`12-mount-ishikari-Da3upsy2.jpg`,import.meta.url).href,lv=new URL(`03-ishikari-rice-fields-horizon-YjC6_DUD.jpg`,import.meta.url).href,uv=new URL(`04-ishikari-rice-harvest-D4vIPiQI.jpg`,import.meta.url).href;function dv(){let e=Sg(711);return Cg(1024,1024,t=>{t.fillStyle=`#403d39`,t.fillRect(0,0,1024,1024);for(let n=0;n<16;n++)for(let r=-1;r<8;r++){let i=r*128+n%2*64,a=n*64,o=115+Math.floor(e()*64);t.fillStyle=`rgb(`+[o+8,o,o-10]+`)`,t.fillRect(i+1,a+2,125,60),t.fillStyle=`#fff5db55`,t.fillRect(i+2,a+3,124,3),t.fillStyle=`#1a140c77`,t.fillRect(i+1,a+59,126,4)}for(let n=0;n<53e3;n++)t.fillStyle=e()<.55?`#1f171222`:`#ffffef33`,t.fillRect(e()*1024,e()*1024,e()*10,e()*7);let n=t.createLinearGradient(0,680,0,1e3);n.addColorStop(0,`#312c1e00`),n.addColorStop(.6,`#43362688`),n.addColorStop(.67,`#24281ced`),n.addColorStop(1,`#222219`),t.fillStyle=n,t.fillRect(0,680,1024,344)})}function fv(t){let n=8.6,r=rn/2,i=wt/2,a=dr/2,o=new we;o.position.z=-68,t.add(o);let s=[],c=[],l=[],u=[],d=[],f=[],p=[],m=[],h=[],g=[],_=Sg(642),v=new hr,y=e=>new U({color:e,roughness:.68,metalness:.13}),b=y(8426118),x=y(0xb5bc9f),S=y(3753789),C=y(6386275),w=dv(),T=new U({map:w,bumpMap:w,bumpScale:.32,roughness:.93}),E=y(6775893),D=e=>23.5-16.5*(e/r)**2,O=e=>2.25+1.35*(e/r)**4;l.push({at:[0,8.36,0],size:[2*i,.48,a*2]});for(let e=-8;e<=8;e+=2)l.push({at:[0,7.779999999999999,e],size:[i*2,.92,.22]}),s.push({at:[0,7.3,e],size:[i*2,.08,.53]});for(let e=-29;e<=29;e++){let t=e*rn/24;if(l.push({at:[t,7.39,0],size:[.21,1.15,2*a]}),s.push({at:[t,6.819999999999999,0],size:[.41,.075,a*2]}),e<29)for(let e of[-1,1])l.push(X([t,7.13,-a*e],[t+3.8,7.13,0],.14)),l.push(X([t,7.13,0],[t+3.8,7.13,-a*e],.14))}for(let e of[-1,1]){let t=e*6.8,o=e*(a+.03);s.push({at:[0,7.789999999999999,o],size:[2*i,1.32,.25]});for(let e of[-1.46,-.19,.19,.87,1.1])u.push({at:[0,n+e,o],size:[2*i,.1,.32]});for(let t=-185;t<=185;t++){let n=t*.603,r=t%6==0;if(u.push({at:[n,9.16,o],size:[r?.18:.064,1.09,r?.25:.09]}),r){d.push({at:[n,7.9799999999999995,o+e*.15],size:[.28,1.34,.14]}),c.push(X([n,6.869999999999999,o-e*1.26],[n,7.869999999999999,o],.13));for(let t=0;t<4;t++)f.push({at:[n,8.29-.27*t,o+e*.24],size:[.045,.045,.04]})}}for(let i=0;i<=24;i++){let a=-r+i*rn/24,o=D(a),f=o+O(a),m=t+e*.394;if(s.push({at:[a,(f+o)/2,t],size:[.31,f-o,.67]}),i>0&&i<24){let e=o-n+.75;s.push({at:[a,7.85+e/2,t],size:[.37,e,.6]});for(let n of[-1,1])c.push({at:[a+n*.19,7.85+e/2,t],size:[.055,e,.68]})}d.push({at:[a,o+.15,m],size:[.83,1.12,.07]}),d.push({at:[a,f-.13,m],size:[.61,.64,.07]});for(let t=0;t<6;t++)for(let n of[-.32,.32])g.push({at:[a+n,o-.29+t*.17,m+e*.05],size:[.038,.038,.024]});if(i===24)break;let h=a+rn/24,_=D(h),v=_+O(h);for(let[e,n]of[[o,_],[f,v]])s.push(X([a,e,t],[h,n,t],.5,.78)),c.push(X([a,e+.26,t],[h,n+.26,t],.065,.91)),u.push(X([a,e-.25,t],[h,n-.25,t],.079,.9));let y=(a+h)/2,b=(f+v)*.5;if(s.push(X([a,o,t],[y,b,t],.24,.43),X([y,b,t],[h,_,t],.24,.43)),i>=4&&i<=20&&(e===1&&s.push(X([a,o+.4,-t],[a,o+.4,t],.43,.45)),i<20&&s.push(X([a,f-.2,t],[h,v-.2,-t],.19))),i%4==2){u.push(X([a,n,t],[a,11.78,t],.12)),p.push({at:[a,12.12,t],size:[.37,.7,.37]});for(let e of[3.17,3.86])l.push({at:[a,n+e,t],size:[.49,.12,.49]})}}for(let e of[-1,1]){let a=e=>11.02+2.07*Math.exp(-((e-.2)**2)/.022);for(let o=0;o<16;o++){let c=e*(r+o*(i-r)/16),l=c+e*(i-r)/16,u=a(o/16),d=a((o+1)/16);s.push(X([c,u,t],[l,d,t],.31,.51),X([c,n,t],[c,u,t],.24,.42)),s.push(X([c,o%2?u:n,t],[l,o%2?n:d,t],.18,.29))}}for(let n of[-i+1,-79,-r,r,79,i-1]){let i=Math.abs(n)===r?1.74:1.36;m.push({at:[n,2.3949999999999996,t],size:[i,7.49,i]});for(let[e,r,a]of[[6.159999999999999,1.09,.34],[6.42,1.02,.16],[6.63,.75,.32]])h.push({at:[n,e,t],size:[i*r,a,i*r]});l.push(X([n,1.1,t],[n,5.65,-t],.41)),e===1&&l.push(X([n,5.64,t],[n,5.64,-t],.49))}}for(let t of s)t.color=new e().setScalar(.84+_()*.16);for(let[e,t,n]of[[s,b,!0],[l,S,!0],[u,C,!0],[c,x,!1],[d,b,!1],[f,E,!1],[g,S,!1],[p,new U({color:0xeeddbc,roughness:.4}),!1]])r_(o,v,t,e,{cast:n,receive:!0});r_(o,new hn(.92,1,1,32),T,m,{cast:!0,receive:!0}),r_(o,new hn(1,1,1,24),E,h,{cast:!0,receive:!0})}var pv=new URL(`05-chikabumi-bridge-BtaG_RSu.jpg`,import.meta.url).href,mv=new URL(`06-ishikari-river-summer-BUxwREVp.jpg`,import.meta.url).href,hv=new URL(`06-kamuikotan-wet-rock-CWyFpGgz.jpg`,import.meta.url).href,gv=new P(.66,.5,-.69).normalize(),_v=703,vv=(e,t,n,r=1)=>`rgba(`+[e,t,n,r].join(`,`)+`)`,yv=t=>new e(t);function bv(e,t,n=`none`){let r=document.createElement(`canvas`);r.width=r.height=256;let i=r.getContext(`2d`),[a,o,s,c]=t;return i.filter=n,i.drawImage(e,a*e.width,o*e.height,s*e.width,c*e.height,0,0,256,256),Cg(512,512,e=>{for(let t=0;t<2;t+=1)for(let n=0;n<2;n+=1)e.save(),e.translate(n?512:0,t?512:0),e.scale(n?-1:1,t?-1:1),e.drawImage(r,0,0),e.restore()})}async function xv(){let e=new o,[t,n,r,i,a,s,c,l]=await Promise.all([e.loadAsync(pv),e.loadAsync(hv),e.loadAsync(mv),e.loadAsync(bg),e.loadAsync(xg),e.loadAsync(sv),e.loadAsync(lv),e.loadAsync(uv)]),u=Cg(768,336,e=>{let{width:t,height:n}=r;e.drawImage(r,t*.59,n*.055,t*.405,n*.415,0,0,768,336)});return u.wrapS=u.wrapT=pe,{grass:bv(t,[.48,.67,.34,.29],`saturate(.72)`),rock:bv(n,[.37,.5,.49,.43],`saturate(.42) contrast(.92)`),woodland:a,harvest:l,rice:bv(c,[.01,.61,.16,.18],`saturate(.68) brightness(.97)`),ranges:Cg(960,318,e=>e.drawImage(s,0,65,960,318,0,0,960,318)),sky:u,skyline:i,ridge:Cg(640,125,e=>e.drawImage(i,850,419,640,125,0,0,640,125))}}function Sv(){let e=Sg(330);return Cg(512,512,t=>{t.fillStyle=`#58554c`,t.fillRect(0,0,512,512);for(let n=0;n<8200;n+=1){let n=e()*512,r=e()*512,i=.6+e()**2.1*7.2,a=57+Math.floor(e()*92);t.fillStyle=vv(a+8,a+4,a-4,.87),t.beginPath(),t.ellipse(n,r,i,i*(.54+e()*.41),e()*Math.PI,0,Math.PI*2),t.fill(),i<2.2||(t.strokeStyle=`rgba(232,223,196,.25)`,t.beginPath(),t.arc(n-.3,r-.6,i*.66,3.6,5.1),t.stroke())}})}function Cv({map:e,roughness:t=.91,color:n=0xffffff,vertices:r=!1,bumpScale:i=.19}){return new U({color:n,map:e,roughness:t,vertexColors:r,bumpMap:e,bumpScale:i})}function wv(e,t){let r=88+(t-42)*.45;return(1-n.smoothstep(Math.abs(e-r),6,13))*n.smoothstep(t,36,44)}async function Tv(e){let t=new ae,[n,r,i]=await Promise.all([u_,d_,f_].map(e=>t.loadAsync(e)));for(let e of[n,r,i])e.wrapS=e.wrapT=G,e.repeat.set(.36,.36),e.anisotropy=6;n.colorSpace=ui;let a=new U({map:n,normalMap:r,aoMap:i,roughness:.86,vertexColors:!0,aoMapIntensity:.88,normalScale:new C(.9,.9)});return a.onBeforeCompile=t=>s_(t,e),a}function Ev(t,r,i,a,o){let s=[0,.5,1,1.6,2.4,3.7,5,7,9,12,15,18,22,26,31,35,38,42,46,50,54,58,62,66,72,78,84,90,99,110,128,155,185],c=yv(0xbfb99c),l=yv(0x98aa78),u=yv(7900006),d=r.clone();d.repeat.set(.24,.24);let p=Cv({map:d,vertices:!0,bumpScale:.15}),m=e=>ci*n.smoothstep(e,.7,6.2);for(let[r,i]of hi){let d=L(r),h=new K(wg(Math.ceil((i-r)*1.4),104,(t,a)=>{let o=n.lerp(r,i,t),s=a/103*2-1,c=y(o)+s*(D(o)+.22),l=Math.min(o,i-.01),u=-o,f=r>=615&&(a===0||a===103)?d+.042:te(c,l),p=.64+.15*Math.sin(o*.3+c*.69)+.18*Math.abs(s)+.54*n.smoothstep(o,849,893);return{x:c,y:f,z:u,color:new e(p*.84,p*.96,p*.89)}}),a);h.receiveShadow=!0,t.add(h);for(let e of[-1,1]){let a=new K(wg(Math.ceil((i-r)*1.45),s.length,(t,a)=>{let o=n.lerp(r,i,t),p=s[a],h=y(o)+e*(D(o)-.14+p),g=d-.035+f(p,o,e),_=ie(o);g+=m(p)*(n.smoothstep(o,_-7,_+7)-Number(r===_)),e>0&&(g-=wv(o,h)*Math.min(8.4,Math.max(1.3,g+1))),o>615&&p>26&&(g+=Math.sin(o*.1+p*.057)*3*n.smoothstep(o,615,655));let v=c.clone().lerp(l,n.smoothstep(p,0,2.15)).lerp(u,.2+.19*Math.sin(o*.36+p*.63));return{x:h,y:g,z:-o,color:v}},e<0),r>=615?o:p);a.receiveShadow=!0,t.add(a)}}for(let e of sn)for(let n of[-1,1]){let i=new K(wg(1,s.length,(t,r)=>{let i=y(e)+n*(D(e)-.14+s[r]),a=m(s[r]),o=L(e-1)+f(s[r],e)+.5*a-.11+t*(ci-a+.11);return{x:i,y:o,z:-e,u:i*.36,v:o*.36}}),new U({map:r,color:6643270,side:2}));t.add(i)}let h=new U({map:i,color:0xaaa69c,roughness:.96});for(let e of[-1,1]){let n=new K(wg(130,3,(t,n)=>{let r=-21+t*(e>0?95:150),i=24+(n-1)*1.36,a=y(r)+e*(D(r)+i-.14);return{x:a,y:f(i,r)+.025,z:-r,u:a*.42,v:r*.42}},e<0),h);n.receiveShadow=!0,t.add(n)}}function ey(t,n,r){let i=Sg(1337),a=Cv({map:n,bumpScale:.21,roughness:.82});a.onBeforeCompile=e=>s_(e,r);let o=[[],[],[]],s=e=>o[Math.floor(i()*o.length)].push(e),c=t=>new e(t*.89,t,t*.97);for(let e=0;e<1730;e+=1){let e=-14+i()*(_v+10),t=i()>.5?1:-1,n=i(),r=y(e)+t*(D(e)+(n<.75?i()*3.75-3.9:-i()*7.4)),a=Math.abs(r-y(e))-D(e),o=Math.abs(e-ie(e))<13,l=.1+i()**2.5*(o?.81:.47);s({at:[r,a>0?L(e)+f(a,e,t)-.075:te(r,e)+l*.12,-e],size:[l*(1+i()*.7),l*(.42+i()*.55),l*(1+i()*.65)],rotation:[i()*.7,i()*6.28,i()*.4],color:c(.44+i()*.47)})}for(let e of sn)for(let t of[-1,1]){for(let n=0;n<16;n++){let n=.28+i()*4.7,r=e-1.86+i()*3.3,a=.64+i()*.96;s({at:[y(e)+t*(B+n),L(e-1)+f(n,r)+i()*1.05,-r],size:[a*1.16,a*.94,a*1.14],rotation:[i(),i()*6.28,i()*.41],color:c(.55+i()*.28)})}for(let n=0;n<63;n+=1){let n=e-28+i()*(e===215?48:69),r=i()*5.7+.06,a=y(n)+t*(D(n)+r),o=.49+i()**1.65*1.9;s({at:[a,L(n)+f(r,n,t)-o*.43,-n],size:[o*(1+i()*.9),o*(.56+i()*.67),o*(1+i()*.65)],rotation:[i()*.9,i()*6.28,i()*.5],color:c(.37+i()*.3)})}}for(let e=0;e<1920;e+=1){let e=-15+i()*_v,t=y(e)+(i()*2-1)*D(e)*.72,n=.04+i()**2.3*.3;s({at:[t,te(t,e)-n*.07,-e],size:[n*(1.1+i()*.6),n*(.48+i()*.4),n],rotation:[i()*.6,i()*6.28,i()*.3],color:c(.41+i()*.36)})}for(let e of sn){let a=y(e),o=L(e-1),l=Sg(e);for(let t=0;t<58;t++){let t=a+(l()*2-1)*(B+1),n=.27+.56*l();s({at:[t,o-.65-l()*1.21,-e-.04+l()*.39],size:[n*1.36,n*.85,n*.97],rotation:[l()*.63,l()*6.28,l()*.67],color:c(.49+l()*.43)})}for(let t=0;t<46;t+=1){let t=a+(i()*2-1)*(B+.9),n=.46+i()*.81;s({at:[t,o-.61+i()*.68,-e-1.69-i()*1.02],size:[n*1.85,n*.78,n*.91],rotation:[i()*.45,i()*6.28,i()*.46],color:c(.31+i()*.25)})}let u=Cv({map:n,color:7633779,bumpScale:.27,roughness:.82});u.onBeforeCompile=e=>s_(e,r);let d=new K(wg(15,64,(t,n)=>{let r=n/63*2-1,i=a+r*(B+1.05),s=Math.sin(5.2*i)*.065+Math.sin(1.7*i)*.11;return{x:i,y:o-2.27+t*3.39+s,z:-e+.09-1.26*t*t+s*1.5,u:i*.61,v:t*2.35}}),u);d.material.side=2,d.receiveShadow=!0,t.add(d)}for(let[e,n]of o.entries())r_(t,i_(1,e===0?1:2,.105+.031*e),a,n,{receive:!0})}function ty(e,t){let n=Sg(e);return Cg(192,192,e=>{e.fillStyle=t,e.fillRect(0,0,192,192);for(let t=0;t<1600;t+=1)e.fillStyle=n()>.5?`rgba(36,45,38,.085)`:`rgba(255,253,224,.11)`,e.fillRect(n()*192,n()*192,1+n()*5,1+n()*3);for(let t=0;t<4;t+=1){let r=12+t*48;e.fillStyle=`rgba(40,52,46,.24)`,e.fillRect(0,r+29,192,1);for(let t=0;t<5;t+=1){let i=9+t*38,a=58+Math.floor(n()*32);e.fillStyle=vv(a-11,a+3,a+11),e.fillRect(i,r,22,21),e.fillStyle=`rgba(222,234,227,.48)`,e.fillRect(i+10,r,2,21),e.fillRect(i-1,r+20,24,2),e.fillStyle=`rgba(17,27,30,.16)`,e.fillRect(i,r+4,22,3)}}})}function ny(e){let t=new hr,n=Sg(277),r=[],i=[],a=[],o=[],s=[],c=[`#ece8da`,`#d6d3c3`,`#b6b5aa`,`#af9c84`,`#ebe6db`,`#d4cdc1`],l=c.map(()=>[]);function u(e,t,c,u,d,f,p){let m=c*2.91,h=yv(0xffffff).multiplyScalar(.81+n()*.19);l[p].push({at:[e,f+m/2,-t],size:[u,m,d],color:h}),r.push({at:[e,f+m+.12,-t],size:[u+.52,.32,d+.52]});let g=f+m+.25;if(i.push({at:[e+u*.17,g+.87,-t+1.4],size:[u*.29,1.76,d*.45]}),c>4){for(let n=1;n<c;n++)s.push({at:[e,f+n*2.91,-t+d*.5+.45],size:[u*.84,.73,1.2]}),r.push({at:[e,f+n*2.91-.38,-t+d*.5+.4],size:[u*.85,.17,1.34]});let n=[e+u*.19,g+1.7,-t+1.5];a.push(X(n,[n[0],g+6.8,n[2]],.095)),o.push(X([n[0]-1,g+6,n[2]],[n[0]+1,g+6,n[2]],.053))}}for(let e of[-1,1]){for(let t=0;t<32;t++){let r=-34+t%16*14.1+n()*2.6;Math.abs(r-68)<14||e>0&&Math.abs(r-132)<23||u(e*(123+n()*4+Math.floor(t/16)*21),r,2+Math.floor(n()**3*(e>0?9:4)),10+n()*9,8+n()*4,5,t%6)}let t;for(let n=-23;n<163;n+=17){let r=e*113,i=[r,14.7,-n];if(a.push(X([r,3,-n],i,.19),X([r-1,14,-n],[r+1,14,-n],.13)),t)for(let e of[-.74,.74]){let i=[r+e,13.2,-n+8.5];o.push(X([r+e,14,t[2]],i,.032),X(i,[r+e,14,-n],.032))}t=i}}u(109,174,10,16,15,2,3),u(87,182,7,20,15,2,0),u(-104,146,6,23,14,4,1);for(let e=0;e<19;e++){let t=-128+15*e;t<36&&t>-86||u(t,196+n()*12,2+Math.floor(n()*3),13,11,2,e%6)}for(let n=0;n<c.length;n++){let r=ty(110+n,c[n]);r.repeat.set(1,n===3||n===0?2:1),r_(e,t,new U({map:r,roughness:.87}),l[n],{receive:!0})}for(let[n,c]of[[r,6712423],[i,0xa7a49a],[a,7368549],[o,3750453],[s,0xbdb6a4]])r_(e,t,new U({color:c}),n)}function ry(e,t){let n=Sg(t);return Cg(256,256,r=>{for(let e=0;e<22;e++){let e=n()*Math.PI*2,t=24+n()*57,i=128+t*Math.cos(e),a=128+t*Math.sin(e);r.fillStyle=`#fff`,r.beginPath(),r.arc(i,a,22+n()*11,0,Math.PI*2),r.fill();for(let e=0;e<90;e++){let e=n()*Math.PI*2,t=24+n()*17;r.beginPath(),r.ellipse(i+Math.cos(e)*t,a+Math.sin(e)*t,1+n()*4,1+n()*2,e,0,Math.PI*2),r.fill()}}r.globalCompositeOperation=`source-in`,r.filter=`saturate(.8) brightness(1.22)`,r.drawImage(e,t%2?675:260,149,181,166,0,0,256,256)})}function iy(e,t){let r=Sg(2092),i=[],a=[[],[]],o=[],s=[0x9aad73,0xb7cb85,0xbacf9a,0xa2b26b,0xb7c087].map(yv);function c(e,t,n,o,s=!1){let c=(r()-.5)*o*.19;s||i.push(X([e,t-.35,-n],[e+c,t+o*.71,-n],.027*o));for(let l=0;l<(s?4:7);l++){let u=l*2.4,d=o*(s?.48:.28)*r(),f=t+o*(s?.18+r()*.37:.4+r()*.4),p=e+c+Math.cos(u)*d,m=-n+Math.sin(u)*d;s||i.push(X([e,t+o*.27,-n],[p,f,m],o*.014));let h=o*(s?.77+r()*.62:.38+r()*.28),g=yv(0xb8d9ac).multiplyScalar(.52+.92*(f-t)/o+r()*.36);for(let e=0;e<3;e++){let t=u+e*1.047;a[(l+e)%2].push({at:[p+Math.sin(t)*h*.1,f,m+Math.cos(t)*h*.1],size:[h*(1+r()*.37),h*(.91+r()*.28),1],rotation:[r()*.96-.48,t,r()*1.1-.55],color:g})}}}for(let e of[-1,1]){for(let t=0;t<407;t++){let t=-12+r()*(_v+10),i=t<125;if(i&&(Math.abs(t-68)<12||e<0&&r()<.74))continue;let a=5.2*(1-n.smoothstep(Math.abs(t-ie(t)),7,20)),o=ge(t);if(o>0&&r()<o*(.83+.16*Math.cos(t*.092+e*1.8)))continue;let s=1.6+a+o*ce(t,e)+r()*(i?32:23-20*o),l=y(t)+e*(D(t)+s);if(e>0&&wv(t,l)>.02)continue;let u=i?1.9+r()**1.75*6.6:2.2+r()**1.65*10.4;c(l,L(t)+f(s,t,e)-.24,t,u)}for(let t=0;t<620;t++){let t=-17+r()*(_v+4);if(t<124&&e<0&&r()<.7)continue;let n=ge(t);if(n>0&&r()<n*(.58+.37*Math.sin(t*.13+e)))continue;let i=.9+n*ce(t,e)+r()**1.3*(t<125?16:8-5*n),a=y(t)+e*(D(t)+i);if(e>0&&wv(t,a)>.02)continue;let o=.5+r()**1.65*(t<123?2.1:3.6-n*2.25);c(a,L(t)+f(i,t,e)-.075,t,o,!0)}for(let t=0;t<8700;t++){let t=-22+r()*_v;if(e>0&&t>70&&t<109)continue;let n=.3+ge(t)*ce(t,e)+r()**1.3*6.8,i=y(t)+e*(D(t)+n-.13),a=L(t)+f(n,t,e)-.08,c=.19+r()*.68;o.push({at:[i,a,-t],size:[c,c*(.65+r()*.62),c],rotation:[0,r()*6.28,0],color:s[Math.floor(r()*s.length)]})}}let l=new U({color:0xa8b281,side:2,roughness:1}),u=new U({color:5589306,roughness:1});for(let n=0;n<2;n++){let r=ry(t,227+n),i=new lr({map:r,alphaTest:.47,side:2,emissive:1053960,emissiveMap:r});r_(e,new li,i,a[n].filter(e=>-e.at[2]<617),{cast:!0,receive:!0})}let d=[];for(let e=0;e<7;e+=1){let e=r()*6.28,t=(r()-.5)*.47,n=(r()-.5)*.47,i=.36+r()*.52,a=.029+r()*.018,o=Math.cos(e)*a,s=Math.sin(e)*a,c=t+Math.sin(e)*i*.33,l=n-Math.cos(e)*i*.33;d.push(t-o,0,n-s,t+o,0,n+s,c,i,l)}let p=new st;p.setAttribute(`position`,new di(d,3)),p.computeVertexNormals(),r_(e,p,l,o),r_(e,new hr(1,1,1),u,i.filter(e=>-e.at[2]<617))}function ay(e,t){let n=Cg(384,256,e=>{e.beginPath();for(let[t,n]of[[1485,644],[1485,593],[1499,593],[1499,480],[1512,480],[1512,448],[1548,448],[1548,469],[1617,471],[1617,577],[1654,577],[1654,514],[1675,514],[1675,482],[1717,482],[1717,514],[1769,514],[1769,647]])e.lineTo(t-1440,n-420);e.clip(),e.drawImage(t,-1440,-420)}),r=new K(new li(51,34),new br({map:n,alphaTest:.6,color:0xe8e5de}));r.position.set(56,19,-187),e.add(r)}async function oy(e,t,n){let[{grass:r,rock:i,sky:a,ridge:o,woodland:s,skyline:c,ranges:l,rice:u,harvest:d},f,m,h]=await Promise.all([xv(),Tv(t),_1(e,t,n,gv),new ae().loadAsync(cv)]),g=function(e,t,n,r,i){i.colorSpace=ui,r.wrapS=r.wrapT=pe;let a=new _i({uniforms:{photograph:{value:t},mountains:{value:n},ranges:{value:r},summit:{value:i},submerged:{value:0},sun:{value:gv}},side:1,depthWrite:!1,vertexShader:`
      varying vec3 vSky;
      void main() {
        vSky = position;
        vec4 projected = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.);
        gl_Position = projected.xyww;
      }
    `,fragmentShader:`
      varying vec3 vSky;
      uniform sampler2D photograph, mountains, ranges, summit;
      uniform float submerged;
      uniform vec3 sun;
      void main() {
        vec3 ray = normalize(vSky);
        float h = max(0.,ray.y);
        float az = atan(ray.x,-ray.z);
        float mu = max(dot(ray,sun),0.);
        vec3 horizon = mix(vec3(.54,.72,.89),vec3(1.18,.91,.64),pow(mu,8.));
        vec3 sky = mix(horizon,vec3(.031,.217,.62),1.-exp(-h*5.9));
        vec2 uv = vec2(.5+.49*sin(az*2.+.44),clamp(h*1.75+.10,0.,1.));
        vec3 clouds = texture2D(photograph,uv).rgb;
        float mask = smoothstep(.36,.75,clouds.r-.31*(clouds.b-clouds.r));
        sky = mix(sky,vec3(.98,1.,1.06),mask*.69*smoothstep(.01,.12,h)*(1.-smoothstep(.36,.54,h)));
        sky += vec3(1.,.82,.51)*(.33*pow(mu,14.) + .88*pow(mu,230.) + 14.*pow(mu,4800.));
        // A strip of the actual Daisetsuzan skyline behind Asahibashi.
        vec2 st = vec2(.5+.49*sin(az*3.1-.85),clamp(h*6.6,0.,1.));
        vec3 m = texture2D(mountains,st).rgb;
        float haze = smoothstep(.036,.071,h+.026*(m.b-m.r));
        sky = mix(mix(m*vec3(.69,.78,.85),horizon,.19), sky,haze);
        // Layer the forested hills along the upper Ishikari behind the fields.
        float basin = smoothstep(200.0,242.0,-cameraPosition.z);
        float foothills = h*4.55 + .062 + .025*sin(az*7.5) + .014*sin(az*15.+.27);
        vec2 hillsUV = vec2(.50+.497*sin(az*2.09+.26), clamp(foothills,.01,.99));
        vec3 hills = texture2D(ranges,hillsUV).rgb;
        float ridgeLine = 1.-smoothstep(.52,.65,hills.b);
        vec3 forest = mix(hills*vec3(.73,.91,.88),horizon,.18+.15*pow(mu,5.));
        sky = mix(sky,forest,basin*ridgeLine*(1.-smoothstep(.19,.228,h)));
        // Distant Ishikari-dake stays fixed in world space, including in
        // the planar reflection. Blend the edges into the existing sky.
        float alpine = smoothstep(839.0,867.0,-cameraPosition.z);
        if(alpine > 0.){
          vec2 peakUV = vec2(.545 + az*.62,.495 + asin(h)*.95);
          vec3 slopes = texture2D(summit, peakUV).rgb;
          float side = 1.-smoothstep(.36,.5,abs(peakUV.x-.5));
          float veil = .07+.24*(1.-smoothstep(.0,.3,h))+.16*pow(mu,6.);
          vec3 peak = mix(slopes*vec3(1.19,1.17,.98),horizon,veil);
          sky = mix(sky,peak,alpine*side*(1.-smoothstep(.735,.94,peakUV.y)));
        }
        gl_FragColor=vec4(mix(sky,vec3(.035,.103,.089),submerged),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),o=new K(new p(1,32,16),a);return o.frustumCulled=!1,o.renderOrder=-10,e.add(o),a.uniforms.submerged}(e,a,o,l,h),_=Sv();return ay(e,c),Ev(e,r,_,f,m.floor),ey(e,i,t),function(e,t,n,r,i){rv(e,r,i),iv(e,t,n),av(e,n),ov(e)}(e,u,d,_,i),fv(e),ny(e),iy(e,s),{skySubmerged:g,updateForest:m.update,updateRedd:T0(e,m.stone,t,n)}}var sy=y1+1;function cy(e,t,n){let r=new li(1,1,n?256:160,12),i=new F;i.index=r.index,i.attributes=r.attributes,i.instanceCount=n?8:sy*2;let a=new _i({uniforms:t,side:2,transparent:!0,depthWrite:!1,forceSinglePass:!0,defines:{CROWN:Number(n)},vertexShader:`
      uniform float clock;
      uniform vec4 fish[${sy}], impacts[8];
      uniform float speed[${sy}], level[8];
      varying vec3 patchUV, worldPoint;
      varying float top;
      void main(){
        int i=gl_InstanceID;
        float u=uv.x, v=uv.y;
        top=v;
        float phase=clock*9.4+float(i)*1.76;
        float force;
        vec3 p;
        #if CROWN
          vec4 hit=impacts[i];
          float age=hit.z;
          if(age<0.||age>.62){gl_Position=vec4(2.,2.,2.,1.);return;}
          float theta=u*6.283185;
          float spike=sin(theta*12.+phase*.19)*.21 + sin(theta*21.-phase*.12)*.14 + .11*sin(theta*39.);
          float r=.095+age*1.55+v*(.055+.14*sin(age*5.)+spike*.11);
          float h=max(0.,age*(2.77-4.91*age))*hit.w;
          p=vec3(hit.x+r*cos(theta),level[i]-.038+v*h*(.82+spike),hit.y+age*.73+r*sin(theta)*1.23);
          force=(1.-smoothstep(.26,.55,age))*smoothstep(.0,.052,age);
          patchUV=vec3(u*5.,v-age*.8,force);
        #else
          int lane=i/2;
          vec4 f=fish[lane];
          if(speed[lane]<.05){gl_Position=vec4(2.,2.,2.,1.);return;}
          float side=mod(float(i),2.)*2.-1.;
          float aft=mix(-.46,.99,u);
          float wave=.22*sin(26.*u-phase)+.18*sin(49.*u-phase*1.9)+.092*sin(86.*u-phase*1.6);
          force=speed[lane]*smoothstep(.0,.25,u)*(1.-smoothstep(.51,1.,u));
          float lift=(.069+.023*sin(u*9.-phase*.55)+wave*.062)*force;
          float reach=.062+u*.23+force*(.119*v+.026*v*v+.022*wave);
          vec2 across=vec2(cos(f.w),sin(f.w));
          vec2 at=f.xz+across*side*reach+vec2(-across.y,across.x)*aft;
          p=vec3(at.x,f.y-.032+v*(lift+.036)+.008*sin(13.*u-phase)*force,at.y);
          patchUV=vec3(1.67*u-clock*2.49+float(i),v*.16-clock*.43,force);
        #endif
        worldPoint=p;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,fragmentShader:`
      uniform sampler2D foamMap;
      varying vec3 patchUV,worldPoint;
      varying float top;
      void main(){
        vec3 n=normalize(cross(dFdx(worldPoint),dFdy(worldPoint)));
        vec3 view=normalize(cameraPosition-worldPoint);
        float rim=pow(1.-abs(dot(n,view)),2.);
        float beads=texture2D(foamMap,patchUV.xy).r;
        float fine=texture2D(foamMap,patchUV.yx*2.31).r;
        float density=.72*beads+.54*fine;
        float tear=texture2D(foamMap,patchUV.xy*vec2(.47,.64)).r;
        float coverage=smoothstep(.22,.72,density+.6*tear-.47*top*top);
        coverage*=1.-smoothstep(.68,1.,top);
        coverage*=smoothstep(.0,.3,top);
        float glint=pow(max(0.,dot(reflect(-normalize(vec3(.66,.5,-.69)),n),view)),38.);
        vec3 col=mix(vec3(.024,.131,.155),vec3(.81,.93,.98),.03+.84*density);
        gl_FragColor=vec4(col+vec3(.34*rim+2.*glint),patchUV.z*coverage*(.68+.27*rim));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),o=new K(i,a);o.frustumCulled=!1,o.renderOrder=4,e.add(o)}function ly(e,t,i){let a=Array.from({length:8},()=>new gr(0,0,-1,0)),o=new Float32Array(8),s=Array.from({length:sy},()=>new gr),c=new Float32Array(sy),l={clock:t,foamMap:{value:i},impacts:{value:a},level:{value:o},fish:{value:s},speed:{value:c}};cy(e,l,!1),cy(e,l,!0);let u=0,d;return{impacts:a,splash(e,t,n,r=1){r<.52||(a[u].set(e,-n,0,r),o[u]=t,u=(u+1)%8)},update(e,t,i){for(let e of a)(d!==t||e.z>2.2)&&(e.z=-1),e.z>=0&&(e.z+=i);d=t,e.forEach((e,i)=>{let a=r(e.s)+Math.atan2(e.vx,Math.max(2,e.speed));s[i].set(e.x,L(e.s),-e.s,a),c[i]=e.dead||e.dive>=.4||e.airborne||e.carried||Math.abs(t.s-e.s)>21?0:n.smoothstep(e.speed,1.2,7)*(e===t?1:.82)})}}}function uy(e,t,n){let r=new st,i=new Float32Array(t*3),a=new Float32Array(t),o=new Float32Array(t),s=new Float32Array(t*3);for(let[e,t,n]of[[`position`,i,3],[`opacity`,a,1],[`radius`,o,1],[`velocity`,s,3]])r.setAttribute(e,new A(t,n).setUsage(on));let c={value:550},l=new _i({uniforms:{pixels:c},defines:{MIST:Number(n===`mist`),AIR:Number(n===`bubble`)},transparent:!0,depthWrite:!1,vertexShader:`
      attribute float opacity, radius;
      attribute vec3 velocity;
      uniform float pixels;
      varying float vOpacity, stretch, diameter;
      varying vec2 axis;
      void main() {
        vec4 p = modelViewMatrix * vec4(position,1.);
        if(opacity<=.001 || p.z>-.075) { gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;return; }
        vec2 d=(mat3(viewMatrix)*velocity).xy;
        float speed=length(d);
        axis = speed>.001 ? vec2(d.x,-d.y)/speed : vec2(1.,0.);
        stretch=1.+min(1.47,speed*.193);
        diameter=radius*pixels/max(.12,-p.z);
        gl_PointSize=clamp(diameter*stretch,1.,MIST==1 ? 208.:48.);
        vOpacity=opacity*smoothstep(.09,.34,-p.z)*smoothstep(.12,1.16,diameter);
        #if AIR
          vOpacity*=1.-smoothstep(2.8,8.,-p.z);
        #endif
        gl_Position = projectionMatrix*p;
      }
    `,fragmentShader:`
      varying float vOpacity,stretch,diameter;
      varying vec2 axis;
      void main() {
        vec2 p = gl_PointCoord*2.-1.;
        vec2 uv = vec2(dot(p,axis),dot(p,vec2(-axis.y,axis.x))*stretch);
        float rr=dot(uv,uv);
        if (rr>=1.) discard;
        #if MIST
          gl_FragColor=vec4(.63,.79,.78,vOpacity*pow(1.-rr,3.6));
        #else
          // A translucent core, a dark refractive band and a thin silver rim.
          vec2 xy=axis*uv.x+vec2(-axis.y,axis.x)*uv.y;
          float facing=sqrt(1.-rr);
          float rim=smoothstep(.46,.9,rr);
          float sky=smoothstep(-.26,.18,xy.y-.24*xy.x);
          float spark=pow(max(0.,dot(vec3(xy,facing),vec3(.42,-.55,.721))),65.);
          float gleam=pow(max(0.,dot(vec3(xy,facing),vec3(-.39,.66,.642))),11.);
          float small=1.-smoothstep(1.7,6.,diameter);
          vec3 tint=mix(vec3(.022,.058,.064),vec3(.42,.7,.78),sky);
          vec3 rgb=tint+vec3(.7,.94,1.)*(.52*rim+.47*gleam)+vec3(1.,.96,.89)*spark*7.;
          float alpha=.19+.58*rim+.5*gleam+spark;
          #if AIR
            rgb+=vec3(.22,.47,.51)*rim;
            alpha+=.22*sky;
          #endif
          float edge=1.-smoothstep(.96-.45*small,1.,rr);
          gl_FragColor=vec4(mix(rgb,vec3(1.2,1.56,1.59),small*.86),vOpacity*edge*clamp(alpha+.55*small,0.,1.));
        #endif
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),u=new vt(r,l);return u.frustumCulled=!1,u.renderOrder=n===`mist`?5:n===`bubble`?0:6,e.add(u),{pixels:c,positions:i,opacities:a,sizes:o,motion:s,points:u,update(){for(let e of Object.values(r.attributes))e.needsUpdate=!0}}}function dy(e,t){let r=Sg(3117),i=t?960:2440,a=t?520:1450,o=uy(e,i+a,`bubble`),s=uy(e,t?68:166,`mist`),c=Array.from({length:s.sizes.length},()=>({x:(r()*2-1)*B,depth:.23+.96*r(),phase:r(),speed:.47+r()*.51,size:.48+.88*r()})),l=Array.from({length:i},()=>({age:3})),u=Array.from({length:a},()=>({x:(r()*2-1)*B,phase:r(),depth:.13+1.19*r()**1.75,size:.005+.036*r()**3,life:1.1+r()*2,spread:r()*1.38})),d=0;return{reset(){for(let e of l)e.age=3},inject:function(e,t,n,a){let o=l[d];d=(d+1)%i;let s=r();o.age=0,o.x=e,o.z=t,o.depth=n,o.vx=(r()-.5)*1.28*a,o.push=(.071+.57*r()**1.6)*a,o.vz=.55+r()*.42,o.rise=.089+s*.22,o.size=.0021+.011*s**3,o.phase=r()*6.28},update(e,t,r,d,f,p,m){if(o.points.renderOrder=m?7:0,o.pixels.value=s.pixels.value=r,s.points.renderOrder=o.points.renderOrder,s.points.visible=p>0,p>0){for(let t=0;t<c.length;t++){let n=c[t],r=(n.phase+e*n.speed)%1,i=Math.sin(Math.PI*r**.73),a=n.x+.2*Math.sin(t+r*5);s.positions.set([f+a,L(d-1)-.11-i*n.depth,-d+1.12+1.8*r],t*3),s.sizes[t]=n.size*(.68+r*.91),s.opacities[t]=p*.245*Math.sin(Math.PI*r)**.68}s.update()}for(let e=0;e<i;e++){let r=l[e],i=r.age+=t;if(o.opacities[e]=0,i>=2.4)continue;let a=r.depth+r.push*(1-Math.exp(-i*6))-i*r.rise;if(a<=0)continue;let s=7.3*i+r.phase,c=r.z+i*r.vz+.041*Math.cos(s);o.positions.set([r.x+r.vx*i+.044*Math.sin(s),L(-c)-a,c],e*3),o.sizes[e]=r.size*(1+i*.19),o.opacities[e]=Math.min(a*22,1)*.66*(1-n.smoothstep(i,1.23,2.4))}for(let t=0;t<a;t++){let n=u[t],r=t+i;if(o.opacities[r]=0,p<=0)continue;let a=(e/n.life+n.phase)%1,s=n.depth*Math.sin(Math.PI*a**.65);o.positions.set([f+n.x+.18*Math.sin(t+a*9),L(d-1)-s,-d+.86+n.spread+a*2.65],r*3),o.sizes[r]=n.size,o.opacities[r]=p*.77*Math.min(1,s*12)}o.update()}}}function fy(e,t){let i=Sg(495),a=t?460:1150,o=t?42:70,s=t?780:2050,c=dy(e,t),l=uy(e,a+s,`drop`),u=uy(e,o,`mist`),d=Array.from({length:a},()=>({x:(i()*2-1)*B,phase:i(),life:.41+i()*.71,drift:(i()-.5)*1.2,height:.08+i()**2.18*1.52,size:.0065+i()**2.27*.034,z:i()*1.38})),f=Array.from({length:o},()=>({x:(i()*2-1)*B,phase:i(),life:1.7+i()*1.45,drift:(i()-.5)*1.08,height:.23+i()*1.03,size:.53+i()*1.09,z:i()})),p=Array.from({length:s},()=>({life:0,age:0})),m=0;function h(e,n,r,a=1,o=95){o=Math.round(o*(t?1.1:2.15));for(let t=0;t<o;t+=1){t%2==0&&c.inject(e+(i()-.5)*.68,-r+(i()-.5)*.87,.055+i()*.35*a,a*1.62);let o=i()*Math.PI*2,l=(.35+i()*1.7)*a;Object.assign(p[m],{x:e+(i()-.5)*.29,y:n,z:-r+(i()-.5)*.68,vx:Math.cos(o)*l,vz:Math.sin(o)*l+.54,vy:(.75+i()**1.23*2.83)*a,age:0,life:.45+i()*.54,size:.0045+i()**2.5*.027}),m=(m+1)%s}}let g=new WeakMap,_=null,v=new P;function b(e){if(!e?.a||!e.b)return e?.tip;let t=i()**1.6*.5;return v.lerpVectors(e.a,e.b,i()<.5?t:1-t)}function x(e,a,o){if(e.dead||e.carried)return 0;let l=e.tail,u=n.smoothstep(e.speed,.8,7);if(e.dive>=.4||e.breaching){for(o+=a*(t?105:236)*(.18+u);o>=1;){o--;let t=b(l),n=t?.x??e.x,r=t?.z??-e.s+.54,a=L(e.s)-(t?.y??e.y);c.inject(n+(i()-.5)*.15,r+i()*.18,Math.max(.04,a-.12*i()),.43+.19*u)}return o}if(e.airborne){if(e.vy<-3.2||e.y<L(e.s)+.06)return 0;let n=Math.exp(-3.2*e.jumpAge),r=Math.min(1,Math.abs(l?.velocity.x??0)/4),c=e.attemptingFall;o+=a*(c?t?920:1650:t?320:780)*n*(1+r);let u=Math.atan2(e.vy,Math.max(4.5,e.speed))*.78;for(;o>=1;){o--;let t=.57,n=i()*a,r=b(l),d=l?.velocity,f=r?.x??e.x,h=r?.y??e.y-Math.sin(u)*t,g=r?.z??-e.s+Math.cos(u)*t,_=.45+.47*i();Object.assign(p[m],{x:f-(d?.x??0)*n+(i()-.5)*.048,y:Math.max(L(-g),h-(d?.y??0)*n+(i()-.5)*.06),z:g-(d?.z??0)*n+(i()-.5)*.076,age:n-a,life:.37+i()*.5,vx:(d?.x??e.vx)*_+(i()-.5)*1.28,vy:(d?.y??e.vy)*_+(i()-.5)*1.7,vz:(d?.z??-e.speed)*_+i()*.91,size:c?.006+i()**2.1*.022:.004+i()**2*.018}),m=(m+1)%s}return o}let d=r(e.s)+Math.atan2(e.vx,Math.max(2,e.speed)),f=Math.sin(d),h=Math.cos(d),g=l?h*l.velocity.x+f*l.velocity.z:0,_=Math.min(1,Math.abs(g)/3.6);for(o+=a*u*(t?760:1620)*(.83+.39*_);o>=1;){o--;let t=i()<.5?1:-1,n=(.43+i()*2.14)*t*(.31+.69*u),r=l&&i()<.27+.28*_?b(l):null,d=r?.61+.72*_:1,v=(i()-.43)*.84,y=(.093+.075*i())*t;i()<.38&&c.inject((l?.tip.x??e.x-f*.57)+h*y*.72,(l?.tip.z??-e.s+h*.57)+f*y*.72,.06+i()**1.45*.27,u);let x=r?n*.5+g*.43:n;Object.assign(p[m],{x:r?.x??e.x+h*y-f*v,z:r?.z??-e.s+f*y+h*v,y:L(e.s)+.026,age:-i()*a,life:.22+i()*.39,vx:h*x+f*e.speed*.42,vz:f*x-h*e.speed*.42,vy:(.53+i()**1.84*2.23)*(.26+.74*u)*d,size:.0024+i()**3.8*.013}),m=(m+1)%s}return o}function S(e,t){t>0&&g.set(e,x(e,t,g.get(e)??0))}return{splash:h,update:function(e,t,r,o,s,m){let g=ie(o.s),v=Math.abs(g-o.s),b=L(g-1),x=y(g);if(_!==o){for(let e of p)e.life=0;_=o,c.reset()}if(S(o,t),t>0)for(let e of tr){if(Math.abs(e.s-o.s)>23)continue;let n=e.s+(i()-.5)*e.width;h(e.x+(i()-.5)*.6,L(n),n,.91,230*t)}for(let e of s)Math.abs(e.s-o.s)<16&&S(e,t*.36);l.pixels.value=u.pixels.value=r*.93;let C=1-n.smoothstep(v,42,63);c.update(e,t,r,g,x,C,m);for(let[t,n]of d.entries()){let r=(e/n.life+n.phase)%1;l.positions.set([x+n.x+r*n.drift,b+.019+4*n.height*r*(1-r),-g+n.z+r*(1.1+n.height*.8)],t*3),l.motion.set([n.drift,4*n.height*(1-2*r)/n.life,1.1],t*3),l.sizes[t]=n.size,l.opacities[t]=Math.sin(r*Math.PI)*.8*C}for(let[t,n]of f.entries()){let r=(e/n.life+n.phase)%1;u.positions.set([x+n.x+r*n.drift,b+.05+r*n.height,-g+n.z+r*2.6],t*3),u.sizes[t]=n.size*(1+r*.5),u.opacities[t]=Math.sin(r*Math.PI)*.215*C}for(let[e,r]of p.entries()){let i=a+e;if(r.age+=t,r.age>=r.life){l.opacities[i]=0;continue}let o=r.age;l.motion.set([r.vx,r.vy-9.81*o,r.vz],i*3);let s=r.y+r.vy*o-4.905*o*o,c=r.z+r.vz*o;l.positions.set([r.x+r.vx*o,s,c],i*3),l.sizes[i]=r.size,l.opacities[i]=(1-n.smoothstep(o/r.life,.55,1))*(s>=L(-c)-.015?.89:0)}l.update(),u.update()}}}var py=class extends K{constructor(t,n={}){super(t),this.isWater=!0;let r=this,i=n.textureWidth===void 0?512:n.textureWidth,a=n.textureHeight===void 0?512:n.textureHeight,o=n.clipBias===void 0?0:n.clipBias,s=n.alpha===void 0?1:n.alpha,c=n.time===void 0?0:n.time,l=n.waterNormals===void 0?null:n.waterNormals,u=n.sunDirection===void 0?new P(.70707,.70707,0):n.sunDirection,d=new e(n.sunColor===void 0?0xffffff:n.sunColor),f=new e(n.waterColor===void 0?8355711:n.waterColor),p=n.eye===void 0?new P(0,0,0):n.eye,m=n.distortionScale===void 0?20:n.distortionScale,h=n.side===void 0?0:n.side,g=n.fog!==void 0&&n.fog,_=new V,y=new P,b=new P,x=new P,S=new ni,C=new P(0,0,-1),w=new gr,T=new P,E=new P,D=new gr,k=new ni,A=new cn,j=new ot(i,a,{type:v}),M={name:`MirrorShader`,uniforms:O.merge([J.fog,J.lights,{normalSampler:{value:null},mirrorSampler:{value:null},alpha:{value:1},time:{value:0},size:{value:1},distortionScale:{value:20},textureMatrix:{value:new ni},sunColor:{value:new e(8355711)},sunDirection:{value:new P(.70707,.70707,0)},eye:{value:new P},waterColor:{value:new e(5592405)}}]),vertexShader:`
				uniform mat4 textureMatrix;
				uniform float time;

				varying vec4 mirrorCoord;
				varying vec4 worldPosition;

				#include <common>
				#include <fog_pars_vertex>
				#include <shadowmap_pars_vertex>
				#include <logdepthbuf_pars_vertex>

				void main() {
					mirrorCoord = modelMatrix * vec4( position, 1.0 );
					worldPosition = mirrorCoord.xyzw;
					mirrorCoord = textureMatrix * mirrorCoord;
					vec4 mvPosition =  modelViewMatrix * vec4( position, 1.0 );
					gl_Position = projectionMatrix * mvPosition;

				#include <beginnormal_vertex>
				#include <defaultnormal_vertex>
				#include <logdepthbuf_vertex>
				#include <fog_vertex>
				#include <shadowmap_vertex>
			}`,fragmentShader:`
				uniform sampler2D mirrorSampler;
				uniform float alpha;
				uniform float time;
				uniform float size;
				uniform float distortionScale;
				uniform sampler2D normalSampler;
				uniform vec3 sunColor;
				uniform vec3 sunDirection;
				uniform vec3 eye;
				uniform vec3 waterColor;

				varying vec4 mirrorCoord;
				varying vec4 worldPosition;

				vec4 getNoise( vec2 uv ) {
					vec2 uv0 = ( uv / 103.0 ) + vec2(time / 17.0, time / 29.0);
					vec2 uv1 = uv / 107.0-vec2( time / -19.0, time / 31.0 );
					vec2 uv2 = uv / vec2( 8907.0, 9803.0 ) + vec2( time / 101.0, time / 97.0 );
					vec2 uv3 = uv / vec2( 1091.0, 1027.0 ) - vec2( time / 109.0, time / -113.0 );
					vec4 noise = texture2D( normalSampler, uv0 ) +
						texture2D( normalSampler, uv1 ) +
						texture2D( normalSampler, uv2 ) +
						texture2D( normalSampler, uv3 );
					return noise * 0.5 - 1.0;
				}

				void sunLight( const vec3 surfaceNormal, const vec3 eyeDirection, float shiny, float spec, float diffuse, inout vec3 diffuseColor, inout vec3 specularColor ) {
					vec3 reflection = normalize( reflect( -sunDirection, surfaceNormal ) );
					float direction = max( 0.0, dot( eyeDirection, reflection ) );
					specularColor += pow( direction, shiny ) * sunColor * spec;
					diffuseColor += max( dot( sunDirection, surfaceNormal ), 0.0 ) * sunColor * diffuse;
				}

				#include <common>
				#include <packing>
				#include <bsdfs>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <lights_pars_begin>
				#include <shadowmap_pars_fragment>
				#include <shadowmask_pars_fragment>

				void main() {

					#include <logdepthbuf_fragment>
					vec4 noise = getNoise( worldPosition.xz * size );
					vec3 surfaceNormal = normalize( noise.xzy * vec3( 1.5, 1.0, 1.5 ) );

					vec3 diffuseLight = vec3(0.0);
					vec3 specularLight = vec3(0.0);

					vec3 worldToEye = eye-worldPosition.xyz;
					vec3 eyeDirection = normalize( worldToEye );
					sunLight( surfaceNormal, eyeDirection, 100.0, 2.0, 0.5, diffuseLight, specularLight );

					float distance = length(worldToEye);

					vec2 distortion = surfaceNormal.xz * ( 0.001 + 1.0 / distance ) * distortionScale;
					vec3 reflectionSample = vec3( texture2D( mirrorSampler, mirrorCoord.xy / mirrorCoord.w + distortion ) );

					float theta = max( dot( eyeDirection, surfaceNormal ), 0.0 );
					float rf0 = 0.02;
					float reflectance = rf0 + ( 1.0 - rf0 ) * pow( ( 1.0 - theta ), 5.0 );
					vec3 scatter = max( 0.0, dot( surfaceNormal, eyeDirection ) ) * waterColor;
					vec3 albedo = mix( ( sunColor * diffuseLight * 0.3 + scatter ) * getShadowMask(), reflectionSample + specularLight, reflectance );
					vec3 outgoingLight = albedo;
					gl_FragColor = vec4( outgoingLight, alpha );

					#include <tonemapping_fragment>
					#include <colorspace_fragment>
					#include <fog_fragment>	
				}`},N=new _i({name:M.name,uniforms:O.clone(M.uniforms),vertexShader:M.vertexShader,fragmentShader:M.fragmentShader,lights:!0,side:h,fog:g});N.uniforms.mirrorSampler.value=j.texture,N.uniforms.textureMatrix.value=k,N.uniforms.alpha.value=s,N.uniforms.time.value=c,N.uniforms.normalSampler.value=l,N.uniforms.sunColor.value=d,N.uniforms.waterColor.value=f,N.uniforms.sunDirection.value=u,N.uniforms.distortionScale.value=m,N.uniforms.eye.value=p,r.material=N,r.onBeforeRender=function(e,t,n){if(b.setFromMatrixPosition(r.matrixWorld),x.setFromMatrixPosition(n.matrixWorld),S.extractRotation(r.matrixWorld),y.set(0,0,1),y.applyMatrix4(S),T.subVectors(b,x),T.dot(y)>0)return;T.reflect(y).negate(),T.add(b),S.extractRotation(n.matrixWorld),C.set(0,0,-1),C.applyMatrix4(S),C.add(x),E.subVectors(b,C),E.reflect(y).negate(),E.add(b),A.position.copy(T),A.up.set(0,1,0),A.up.applyMatrix4(S),A.up.reflect(y),A.lookAt(E),A.far=n.far,A.updateMatrixWorld(),A.projectionMatrix.copy(n.projectionMatrix),k.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),k.multiply(A.projectionMatrix),k.multiply(A.matrixWorldInverse),_.setFromNormalAndCoplanarPoint(y,b),_.applyMatrix4(A.matrixWorldInverse),w.set(_.normal.x,_.normal.y,_.normal.z,_.constant);let i=A.projectionMatrix;D.x=(Math.sign(w.x)+i.elements[8])/i.elements[0],D.y=(Math.sign(w.y)+i.elements[9])/i.elements[5],D.z=-1,D.w=(1+i.elements[10])/i.elements[14],w.multiplyScalar(2/w.dot(D)),i.elements[2]=w.x,i.elements[6]=w.y,i.elements[10]=w.z+1-o,i.elements[14]=w.w,p.setFromMatrixPosition(n.matrixWorld);let a=e.getRenderTarget(),s=e.xr.enabled,c=e.shadowMap.autoUpdate;r.visible=!1,e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(j),e.state.buffers.depth.setMask(!0),e.autoClear===!1&&e.clear(),e.render(t,A),r.visible=!0,e.xr.enabled=s,e.shadowMap.autoUpdate=c,e.setRenderTarget(a);let l=n.viewport;l!==void 0&&e.state.viewport(l)}}},my=.64,hy=`
  float closestLip(float s) {
    ${sn.slice(1).map((e,t)=>`if(s < `+((e+sn[t])*.5).toFixed(2)+`) return `+sn[t].toFixed(1)+`;`).join(`
`)}
    return ${sn.at(-1).toFixed(1)};
  }
`,gy=`
  float crestWave(float x, float t) {
    return .031*sin(x*3.4+t*4.7)+.023*sin(x*6.3-t*4.3)+.014*cos(x*9.1+t*8.1);
  }
`,_y=`
float hash21(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}
float flowNoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 b = f * f * (3. - 2. * f);
  return mix(mix(hash21(i), hash21(i + vec2(1.,0.)), b.x),
    mix(hash21(i + vec2(0.,1.)), hash21(i + 1.), b.x), b.y);
}
float foamNoise(vec2 p) {
  return .62 * flowNoise(p) + .26 * flowNoise(p * 2.03 + 1.4) + .12 * flowNoise(p * 4.1);
}
`;function vy(){let e=Sg(947),t=Array.from({length:36},(t,n)=>{let r=1+Math.floor(n/3);return{x:Math.round((e()*2-1)*r),y:Math.round((e()*2-1)*r),strength:.09/(1+r*.47),phase:e()*Math.PI*2}}),r=new Uint8Array(262144);for(let e=0;e<256;e+=1)for(let i=0;i<256;i+=1){let a=0,o=0;for(let n of t){let t=Math.cos(2*Math.PI*(n.x*i+n.y*e)/256+n.phase)*n.strength;a+=t*n.x,o+=t*n.y}let s=(i+e*256)*4;r[s]=127.5+103*n.clamp(a,-1,1),r[s+1]=127.5+103*n.clamp(o,-1,1),r[s+2]=r[s+3]=255}let a=new Er(r,256,256,i);return a.wrapS=a.wrapT=G,a.minFilter=ee,a.magFilter=w,a.generateMipmaps=!0,a.needsUpdate=!0,a}function yy(e,t,n=!1){let r=new li(1,1,n?12:132,Math.ceil((t-e)*5.2)),i=r.attributes.position,a=[];for(let r=0;r<i.count;r++){let o=e+(i.getY(r)+.5)*(t-e),s=y(o),c=D(o),l=n?s+c+.065+(i.getX(r)+.5)*160:s+i.getX(r)*(c*2+.13);a.push(n?.6:Math.abs(i.getX(r)*2)),i.setXYZ(r,l,o,0)}return r.setAttribute(`bank`,new di(a,1)),r.computeBoundingSphere(),r}var by=48,xy=.18,Sy=20,Cy=.28;function wy(e=by,t=xy){let r=[],i=Array.from({length:e},()=>new C),a;return{track:i,update(o,s){a!==o&&(r.length=0),a=o;let c=n.smoothstep(Math.hypot(o.vx,o.speed),.5,7);for(let e of r)e.age+=s,e.s-=s*.94;for(;r.length&&r[0].age>1.5;)r.shift();if(s>0&&o.dive<.4&&!o.airborne&&!o.dead&&!o.carried&&c>0){let e=r.at(-1);e&&e.s>o.s-.035&&r.pop();let t=o.tail?.tip,i=t?n.clamp(t.x-o.x,-.23,.23):0;r.push({x:o.x+i*.34,s:o.s,age:0,force:c})}let l=r.length-1;for(let a=0;a<e;a++){let e=o.s-a*t;for(;l>=0&&r[l].s>e;)l--;let s=r[l],c=r[l+1],u=i[a];if(u.set(o.x,0),!s||!c&&e-s.s>.1)continue;let d=e=>e.force*(1-n.smoothstep(e.age,.18,1.5));if(u.set(s.x,d(s)),c&&c.s-s.s<1.6){let t=(e-s.s)/Math.max(.001,c.s-s.s);u.x+=t*(c.x-u.x),u.y+=t*(d(c)-u.y)}}}}}function Ty(e,t,n,r){let i=wy(),a=Array.from({length:y1},()=>wy(Sy,Cy)),o=new py(yy(-27,214.88),{textureWidth:t?528:1024,textureHeight:t?300:576,clipBias:.004,waterNormals:vy(),sunDirection:gv,sunColor:0xffebc9,side:2,fog:!0}),s=o.material;s.transparent=!0,s.depthWrite=!0,s.forceSinglePass=!0,Object.assign(s.uniforms,{through:{value:null},viewport:{value:new C},foamMap:{value:r},collisions:{value:n.impacts},fishPosition:{value:new P},blood:{value:Array.from({length:y1+1},()=>new P)},birds:{value:Array.from({length:4},()=>new gr)},wingspan:{value:1},bears:{value:Array.from({length:sg},()=>new P)},track:{value:i.track},rivals:{value:a.map(()=>new P)},cpuTrack:{value:a.flatMap(e=>e.track)},streams:{value:tr.map(({x:e,s:t,width:n})=>new P(e,-t,n))},deck:{value:68},halfDeck:{value:dr/2}}),s.vertexShader=`
    attribute float bank;
    uniform mat4 textureMatrix;
    ${hy}
    uniform float time;
    uniform vec4 collisions[8];
    varying vec4 mirrorCoord, worldPosition;
    varying float edge;
    #include <fog_pars_vertex>
    ${gy}
    void main() {
      vec3 p = position;
      edge = bank;
      float s=p.y;
      float lip = closestLip(s);
      float t=abs(s-lip+2.)*.136;
      float chop = .021 + .045*exp(-t*t);
      p.z+=chop*(sin(s*2.7+time*3.1+p.x*1.37)*.58
        + cos(p.x*2.66-s*3.18-time*3.4)*.48+sin(p.x*4.9+s*5.7+time*5.2)*.32);
      // Long rollers break down into smaller cross-currents below a ledge.
      float rough = exp(-abs(s-lip+1.8)*.32);
      p.z += (.008+.065*rough)*sin(p.x*4.2+cos(p.x*1.2-s)+s*4.6+time*7.2)*cos(s*2.2-p.x*2.+time*2.4);
      float woods=smoothstep(618.0,631.0,s);
      float riffle=smoothstep(.31,.91,sin(s*.42+p.x*.27)+.23*cos(s*1.04-p.x));
      p.z+=woods*(.012+.049*riffle)*sin(s*5.74+time*6.9+p.x*2.)*cos(p.x*2.78-s*1.38-time*2.);
      p.z*=1.-.76*smoothstep(851.0,908.0,s);
      for(int j=0;j<8;j++){
        vec4 hit=collisions[j];
        if(hit.z<0. || abs(s+hit.y)>5.) continue;
        vec2 q=vec2(p.x,-s)-hit.xy;
        q.y-=hit.z*.73;
        float d=length(q)-.13-hit.z*1.96;
        p.z+=hit.w*.069*sin(13.*d)*exp(-d*d*5.-1.57*hit.z);
      }
      float seam = abs(s-lip-${my});
      p.z=mix(crestWave(p.x,time),p.z,smoothstep(0.,.94,seam));
      p.z *= sign(modelMatrix[2].y);
      worldPosition=modelMatrix*vec4(p,1.);
      mirrorCoord=textureMatrix*worldPosition;
      vec4 mvPosition=modelViewMatrix*vec4(p,1.);
      gl_Position=projectionMatrix*mvPosition;
      #include <fog_vertex>
    }
  `,s.fragmentShader=`
    uniform sampler2D mirrorSampler, normalSampler, foamMap, through;
    uniform vec2 viewport;
    uniform vec4 collisions[8];
    uniform vec3 sunColor, sunDirection, fishPosition;
    uniform vec2 track[${by}];
    uniform vec3 rivals[${y1}];
    uniform vec3 blood[${y1+1}];
    uniform vec4 birds[4];
    uniform float wingspan;
    uniform vec3 bears[${sg}];
    uniform vec2 cpuTrack[${y1*Sy}];
    uniform vec3 streams[${tr.length}];
    ${hy}
    uniform float time, deck, halfDeck;
    varying vec4 mirrorCoord, worldPosition;
    varying float edge;
    #include <common>
    #include <fog_pars_fragment>
    ${_y}

    // Unpolarized Fresnel response for air / fresh water. The reverse
    // path has a critical angle and reflects the bed outside Snell's window.
    float reflectance(float cosine,float indexRatio) {
      float cosT=sqrt(max(0.,1.-indexRatio*indexRatio*(1.-cosine*cosine)));
      vec2 incident=cosine*vec2(indexRatio,1.);
      vec2 transmitted=cosT*vec2(1.,indexRatio);
      vec2 a=(incident-transmitted)/max(incident+transmitted,vec2(.0001));
      return dot(a,a)*.5;
    }
    vec2 waves(vec2 p) {
      vec2 a = texture2D(normalSampler,p*vec2(.076,.14)+vec2(.013,-.12)*time).xy*2.-1.;
      vec2 b = texture2D(normalSampler,mat2(.185,-.074,.061,.34)*p-vec2(.06,.26)*time+a*.044).xy*2.-1.;
      vec2 c = texture2D(normalSampler,p*vec2(.56,.86)-vec2(-.023,.47)*time+b*.082).xy*2.-1.;
      vec2 d = texture2D(normalSampler,p*vec2(1.9,3.5)-vec2(-.35,.76)*time+c*.16).xy*2.-1.;
      return .60*a+.46*b+.34*c+.24*d;
    }
    void main() {
      vec3 point=worldPosition.xyz;
      vec2 p=point.xz;
      float s=-p.y;
      float travel=p.y-fishPosition.z;
      float side=abs(p.x-fishPosition.x);
      float lip = closestLip(s);
      float fromLip=lip-s;
      float turbulence=exp(-abs(fromLip-1.3)*.23);
      float shallows=smoothstep(.73,1.,edge);
      float bridge=1.-smoothstep(halfDeck-.45,halfDeck+.6,abs(s+8.3*(-sunDirection.z/sunDirection.y)-deck));
      float shade = max(bridge*.76,.31*(1.-smoothstep(halfDeck,halfDeck+7.,abs(s-deck))));
      float woodland=smoothstep(615.0,630.0,s);
      float spring=smoothstep(851.0,898.0,s);
      woodland*=1.-.91*spring;
      float canopy=sin(.29*s+p.x*.51)+.44*sin(p.x*2.4-.74*s)+.31*cos(s*1.63);
      shade=max(shade,woodland*(.09+.59*(1.-smoothstep(-.65,1.16,canopy))));
      float light=1.-shade;
      float k=clamp(travel/${xy},0.,46.99);
      int i=int(k);
      vec2 path=mix(track[i],track[i+1],fract(k));
      float v=abs(p.x-path.x);
      float fan=.102+max(travel,0.)*.29;
      float fade=path.y*smoothstep(-.38,.18,travel)*(1.-smoothstep(3.,8.,travel));
      float crest=(v-fan)/(.074+.095*abs(travel));
      float wake=fade*(exp(-crest*crest)+.38*(1.-smoothstep(0.,fan,v)));
      float rivalMask=0.;
      float rivalWake=0.;
      for (int lane=0; lane<${y1}; lane++) {
        vec3 offset=point-rivals[lane];
        if (offset.z < -1. || offset.z > 5. || abs(offset.x) > 9.) continue;
        float dist=length(offset.xz*vec2(2.78,1.));
        rivalMask=max(rivalMask,(1.-smoothstep(.25,.96,dist))*(1.-smoothstep(.16,.52,abs(offset.y))));
        float u=clamp(offset.z/${Cy},0.,18.99);
        int sampleIndex=lane*${Sy}+int(u);
        vec2 trail=mix(cpuTrack[sampleIndex],cpuTrack[sampleIndex+1],fract(u));
        float spread=.105+max(offset.z,0.)*.28;
        float dx=abs(p.x-trail.x);
        float front=(dx-spread)/(.07+.085*abs(offset.z));
        float weight=trail.y*smoothstep(-.4,.18,offset.z)*(1.-smoothstep(1.5,5.,offset.z));
        rivalWake=max(rivalWake,weight*(exp(-front*front)+.3*(1.-smoothstep(0.,spread,dx))));
      }
      float occlusion=0.;
      for(int b=0;b<${sg};b++){
        float d=length(p-bears[b].xy);
        if (d > 2.8) continue;
        occlusion=max(occlusion,1.-smoothstep(.23,1.27,d));
        float ripple=sin(d*19.-time*10.);
        rivalWake=max(rivalWake,(.32+.27*ripple)*(.52+bears[b].z)*(1.-smoothstep(.47,2.5,d)));
      }
      float rings=0., trapped=0.;
      for(int j=0;j<8;j++){
        vec4 hit=collisions[j];
        if(hit.z<0. || abs(s+hit.y)>5.) continue;
        vec2 q=p-hit.xy-vec2(0.,hit.z*.73);
        float r=length(q);
        float d=r-.13-hit.z*1.96;
        rings=max(rings,hit.w*exp(-d*d*45.-1.85*hit.z));
        float diameter=.24+.62*hit.z;
        trapped=max(trapped,hit.w*exp(-dot(q,q)/(diameter*diameter)-1.45*hit.z));
      }
      float ownWake=wake;
      wake=max(max(wake,rivalWake*.89),rings*.77+trapped*.62);
      float spray=0.;
      float riffle=0.;
      if(woodland>0.){
        for(int i=0;i<${tr.length};i++){
          vec2 q=p-streams[i].xy;
          q.x*=1.21;
          q.y*=q.y>0.?.59:1.05;
          spray=max(spray,1.-smoothstep(.16,streams[i].z*1.24,length(q)));
        }
        riffle=smoothstep(.31,.91,sin(s*.42+p.x*.27)+.23*cos(s*1.04-p.x));
        turbulence+=spray+.21*woodland+.19*shallows+woodland*riffle*.34;
      }
      vec2 bump=waves(p)*(.72-.43*spring+1.12*turbulence+wake*2.1+shallows*.28);
      bump.x+=ownWake*sign(p.x-path.x)*crest*.31;
      vec3 n=normalize(vec3(bump.x*.88,1.,bump.y));
      vec3 eyeRay=normalize(cameraPosition-point);
      float under=1.-step(point.y+.01,cameraPosition.y);
      float facing=clamp(abs(dot(eyeRay,n)),0.,1.);
      float fresnel=reflectance(facing,mix(.7502,1.333,under));
      vec2 uv=mirrorCoord.xy/mirrorCoord.w;
      vec2 distortion=vec2(n.x*.092,n.z*.126)*(.45+fresnel);
      vec3 reflected=texture2D(mirrorSampler,clamp(uv+distortion,.002,.998)).rgb;
      float waveColor=clamp(dot(n,vec3(-.30,.81,-.36)),.24,.99);
      reflected=mix(reflected,reflected*vec3(.93,.93,.78)+vec3(.024,.032,.016),woodland);
      float pool=smoothstep(deck+22.,203.0,s);
      float valley=smoothstep(221.0,266.0,s)*(1.-smoothstep(545.0,605.0,s));
      vec3 deep=mix(vec3(.007,.073,.072),vec3(.004,.049,.057),pool);
      deep=mix(deep,vec3(.014,.075,.072),valley);
      deep=mix(deep,vec3(.006,.068,.059),woodland);
      deep=mix(deep,vec3(.008,.22,.191),spring);
      vec3 body=mix(deep,vec3(.094,.121,.076),shallows)*(.40+.84*waveColor)*(.28+.72*light);
      float glare=max(0.,dot(reflect(-sunDirection,n),eyeRay));
      vec3 sparkle=(pow(glare,640.)*5.5+pow(glare,86.)*.25)*sunColor*light*light;
      vec3 water=mix(body,reflected*vec3(.48,.69,.80)*(1.-shade*.26),fresnel*.86+.046)+sparkle;
      // Stretch the two scales of aeration along the current. The source
      // stays at the rapid or hull while individual white threads drift away.
      vec2 flow=p-vec2(.043,.97)*time;
      vec2 curl=texture2D(normalSampler,flow*.31+vec2(.05,.13)*time).rg-.5;
      vec2 drift=flow+curl*.18+vec2(bump.y,-bump.x)*.026;
      float breakup=foamNoise(drift*vec2(2.18,1.13));
      float threads=foamNoise(drift*vec2(13.8,6.5)+2.2*curl);
      float lace=texture2D(foamMap,drift*vec2(1.09,.74)).r;
      float grain=texture2D(foamMap,drift.yx*3.27+curl*.17).r;
      float plume=exp(-abs(fromLip-1.27)*.31)*smoothstep(-.21,1.03,fromLip);
      float lipLine=1.-smoothstep(.0,1.36,abs(fromLip+${my}));
      float surge=plume*(.68+.62*breakup)+lipLine*.68+shallows*(.13+.32*turbulence);
      float whitecaps=smoothstep(.09,.44,abs(bump.y)+.42*breakup-.16);
      surge+=spray*(.87+.7*breakup)+woodland*(shallows*(.04+.31*breakup)+riffle*whitecaps*(.089+.28*breakup));
      float trailFoam=fade*(1.-smoothstep(.03,fan+.14,v));
      // The converging water beyond the tail churns again before fading.
      trailFoam+=fade*smoothstep(.3,.8,travel)*exp(-v*v/(.041+.036*abs(travel)))*.76;
      float source=clamp(max(surge,max(.79*wake+.28*trailFoam,trapped*1.47)),0.,1.25);
      float mixAir=.64*source+.59*(breakup-.47)+.58*(threads-.5)+.36*(lace-.36)+.46*(grain-.35);
      float foam=smoothstep(.20,.72,mixAir)*smoothstep(.008,.22,source);
      float scattered=smoothstep(.67,.91,lace+threads*.27)*smoothstep(.015,.42,source);
      foam=clamp(foam*.86+scattered*.42+.12*source,0.,1.);
      foam*=.69+.31*smoothstep(.19,.52,threads*.48+grain*.74);
      vec3 froth=vec3(.73,.90,.94)*(.29+.35*threads+.54*grain+.74*lace)*(.34+.66*light);
      water=mix(water,froth,foam);
      float opacity=max(mix(.62-shallows*.14,.998,pow(fresnel,.47)),foam*.95);
      opacity=mix(opacity,max(.24+.75*fresnel,foam*.96),spring);
      float zone=length(vec2(side*3.2,travel));
      float bodyMask=(1.-smoothstep(.25,.93,zone))*(1.-smoothstep(.16,.52,abs(fishPosition.y-point.y)));
      float hull=max(bodyMask,rivalMask);
      opacity=mix(opacity,.13+.7*foam,hull);
      if(under>.5){
        vec3 ceiling=reflected*vec3(.41,.64,.72)+vec3(.002,.036,.04);
        vec3 skyWindow=vec3(.34,.81,.84)*(.43+.92*light);
        float scatter=.011+.75*(1.-fresnel)+.16*max(n.z,0.);
        water=mix(ceiling,skyWindow,scatter)+vec3(.02,.063,.068)*light;
        water=mix(water,froth*vec3(.45,.79,.78),foam*.89);
        opacity=mix(.63,.99,max(foam,fresnel));
      }
      for(int j=0; j<4; ++j){
        vec4 eagle=birds[j];
        if(eagle.z<0. || eagle.z>=6.) break;
        vec2 rel=p-eagle.xy+sunDirection.xz*eagle.z*.48;
        float ca=cos(eagle.w),sa=sin(eagle.w);
        vec2 local=(mat2(ca,sa,-sa,ca)*rel+bump*.08)/wingspan;
        float spread=abs(local.x);
        float wing=length(vec2(spread*.78,(local.y+spread*.15)*4.5));
        float torso=length(local*vec2(5.1,1.84));
        float silhouette=min(wing,torso);
        float shade=(1.-smoothstep(.4,1.19+eagle.z*.22,silhouette))*(1.-smoothstep(.3,6.,eagle.z));
        occlusion=max(occlusion,shade);
      }
      water*=1.-occlusion*.64;
      // A turbulent plume spreads out from each impact and drifts downstream.
      for(int j=0; j<${y1+1}; j++){
        float age=blood[j].z;
        if(age<0. || age>9.) continue;
        vec2 q=p-blood[j].xy-vec2(0.,age*.65);
        float radius=.48+1.92*(1.-exp(-age*2.2))+.17*age;
        q.y/=(1.+.18*age);
        if(dot(q,q)>radius*radius*2.25) continue;
        vec2 eddy=q*1.42+bump*.41;
        float pigment=foamNoise(eddy+foamNoise(eddy*1.27+age*.36)*2.-vec2(.12,.38)*age);
        float ink=(1.-smoothstep(.18,1.08,length(q)/radius+(.51-pigment)*.88))*(1.-smoothstep(2.,9.,age));
        vec3 scarlet=vec3(.095+.36*pigment,.002,.005)*(.44+.64*light)+sparkle*.25+reflected*.043;
        water=mix(water,scarlet,ink*.94);
        opacity=mix(opacity,.95,ink);
      }
      gl_FragColor=vec4(water,opacity);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      #include <fog_fragment>
      // The pre-water framebuffer is already display encoded. Bend the
      // transmission only after converting the reflection to the same space.
      vec2 screen=gl_FragCoord.xy/viewport;
      vec2 refractOffset=(mat3(viewMatrix)*vec3(n.x,0.,n.z)).xy;
      refractOffset.y+=n.z*.46;
      refractOffset*=vec2(viewport.y/viewport.x,1.)*(.047-.036*hull);
      vec3 bed=texture2D(through,clamp(screen+refractOffset,.001,.999)).rgb;
      gl_FragColor=vec4(mix(bed,gl_FragColor.rgb,opacity),1.);
      if(under>.5)gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,smoothstep(3.6,11.8,length(point-cameraPosition)));
    }
  `;let c=hi.slice(1).map(([e,t],n)=>{let r=new K(yy(e+my,t-(n+1<sn.length?.12:0)),s);return r.position.y=L(e),r}),l=new K(yy(68,184,!0),s);o.position.y=l.position.y=.004;let u=[...c,l];for(let t of[o,...u])t.rotation.x=-Math.PI/2,t.renderOrder=t===o?1:2,e.add(t);let d=o.onBeforeRender;return o.onBeforeRender=function(...e){e[0].copyFramebufferToTexture(s.uniforms.through.value);for(let e of u)e.visible=!1;try{d.apply(this,e)}finally{for(let e of u)e.visible=!0}},{uniforms:s.uniforms,trail:i,cpuTrails:a,follow:function(e,t,n){let r=L(e)||.004;o.scale.z=n.position.y<r?-1:1;let{through:i,viewport:a}=s.uniforms;if(t.equals(a.value)||(a.value.copy(t),i.value?.dispose(),i.value=new vi(t.x,t.y),i.value.minFilter=i.value.magFilter=w),o.position.y===r)return;let l=c.find(e=>e.position.y===r);[o.geometry,l.geometry]=[l.geometry,o.geometry],[o.position.y,l.position.y]=[l.position.y,o.position.y]}}}function Ey(e,t,n){let r=y(n),i=L(n-1),a=wg(32,133,(e,t)=>{let a=t/132,o=(a*2-1)*(B+.065)+r,s=Math.sin(o*2.6)*.1+Math.sin(o*7)*.054+Math.sin(o*.83)*.22;return{x:o,y:i+ci*(1-e**1.65)+s*Math.sin(e*Math.PI)*.47,z:-n-my+1.02*e+.73*e**2+s*e,u:a,v:e}}),o=new _i({uniforms:{...O.clone(J.fog),clock:t},fog:!0,transparent:!0,depthWrite:!1,side:2,vertexShader:`
      uniform float clock;
      varying vec2 flowUV;
      #include <fog_pars_vertex>
      ${gy}
      void main() {
        flowUV = uv;
        vec3 p = position;
        float curl = sin(p.x*12.+uv.y*17.-clock*11.) + .7*sin(p.x*6.4-uv.y*11.+clock*7.);
        p.z += curl*.079*sin(uv.y*3.14);
        p.y += mix(crestWave(p.x,clock),.039*curl,smoothstep(0.,.28,uv.y));
        vec4 mvPosition = modelViewMatrix * vec4(p,1.);
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }
    `,fragmentShader:`
      uniform float clock;
      varying vec2 flowUV;
      #include <fog_pars_fragment>
      ${_y}
      void main() {
        vec2 uv = flowUV;
        float ropes = foamNoise(vec2(uv.x*187.,uv.y*3.7-clock*3.6));
        float drops = foamNoise(vec2(uv.x*302.+ropes*1.1,uv.y*25.1-clock*13.9));
        float flow = foamNoise(vec2(uv.x*57.,uv.y*3.1-clock*2.5));
        float opacity = smoothstep(.24,.73, flow*1.13 + uv.y*.29);
        float bubbles = smoothstep(.36,.83,drops*.53+ropes*.47+uv.y*.22+flow*.13);
        float fine=foamNoise(vec2(uv.x*598.+ropes*1.4,uv.y*47.-clock*21.));
        float film=clamp(bubbles*opacity*(.67+.52*fine),0.,1.);
        vec3 hue = mix(vec3(.033,.106,.105),vec3(.67,.82,.82),film)+.13*pow(flow,4.);
        hue=mix(vec3(.09,.21,.21)+vec3(.53,.6,.59)*fine, hue, smoothstep(0.,.27,uv.y));
        float edge = smoothstep(0.,.041,uv.x)*(1.-smoothstep(.959,1.,uv.x));
        float tail = 1.-smoothstep(.84,1.,uv.y)*.62;
        float gaps = mix(.44,1.,smoothstep(.16,.50,flow+ropes*.15+uv.y*.26));
        gl_FragColor = vec4(hue,edge*tail*(.62+bubbles*.38)*gaps);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }
    `}),s=new K(a,o);s.renderOrder=3,e.add(s)}function e2(e,t,n){let r=l_(e,t,n),i=c_(),a=ly(e,t,i),o=Ty(e,n,a,i);for(let n of sn)Ey(e,t,n);let s=fy(e,n);return{splash(e,t,n,r,i){s.splash(e,t,n,r,i),a.splash(e,t,n,r)},update(e,t,{player:n,opponents:i,racers:c,bears:l,eagle:u},d,f,p){r(f,p),o.follow(n.s,d,f),a.update(c,n,t);let m=u.phase!==`away`&&u.phase!==`waiting`;o.uniforms.wingspan.value=u.kind===`crow`?.46:u.kind===`hawk`?.76:1,o.uniforms.birds.value.forEach((e,t)=>{let n=t?u.wingmen?.[t-1]:u;m&&n?e.set(n.x,-n.s,Math.max(0,n.y-u.base),n.yaw):e.z=-1}),c.forEach((e,t)=>o.uniforms.blood.value[t].set(e.x,-e.s,e.deathAge??-1)),l.forEach((e,t)=>o.uniforms.bears.value[t].set(e.x,-e.s,e.speed*.21)),o.uniforms.time.value=e,o.uniforms.fishPosition.value.set(n.x,n.dead?-10:n.y,-n.s),o.trail.update(n,t),i.forEach((e,n)=>{o.uniforms.rivals.value[n].set(e.x,e.dead?-10:e.y,-e.s),o.cpuTrails[n].update(e,t)}),s.update(e,t,d.y,n,i,p>.45)}}}function t2(e,t){let n=document.createElement(`canvas`);n.width=n.height=e;let r=new ut(n);return r.colorSpace=ui,t(n.getContext(`2d`),n,r),r}function n2(e,t,n=!1){let r=new a({map:e,color:t,transparent:!0,depthWrite:!1,toneMapped:!1,blending:n?2:1});return new xn(r)}function r2(e){let t=y(939),r=L(939),i=t2(128,e=>{let t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,`#fff`),t.addColorStop(.28,`rgba(255,255,255,.54)`),t.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=t,e.fillRect(0,0,128,128)}),a=new we;a.position.set(t,r,-939),e.add(a);let o=[];for(let e=-3;e<=3;e++){let t=n2(i,0xffd587,!0);t.position.set(e*1.25,1.6,-1.9),t.scale.set(1.2,7.4,1),a.add(t),o.push(t);let n=n2(i,0xffd796,!0);n.position.set(e*1.24,.1,-1.3),n.scale.set(3,.52,1),n.material.opacity=.6,a.add(n)}let s=new Float32Array(780),c=new st,l=new A(s,3);c.setAttribute(`position`,l);let u=new vt(c,new gi({map:i,size:.095,color:0xffde8c,blending:2,transparent:!0,depthWrite:!1,toneMapped:!1}));u.frustumCulled=!1,a.add(u);let d=new we;e.add(d);let f=new we;a.add(f);let p=[1.04,.68,.44],m=[0,-1.75,1.75],h=p.map((e,t)=>{let n=new we;n.position.x=m[t];let r=[0xffc557,0xc4dbea,0xe68955][t],i=new K(new hn(.81,.85,e+.26,48),new U({color:r,metalness:.32,roughness:.35,emissive:r,emissiveIntensity:.12}));i.position.y=(e-.26)/2;let a=new K(new oe(.8,.025,8,52),new br({color:0xffebc2}));a.position.y=e,a.rotation.x=Math.PI/2;let o=n2(t2(128,e=>{e.fillStyle=`#162531`,e.textAlign=`center`,e.font=`italic 900 110px Arial`,e.fillText(String(t+1),64,101)}),0xffffff);return o.position.set(0,e-.22,.87),o.scale.setScalar(.46),n.add(i,a,o),f.add(n),n});return{reset:function(e){d.traverse(e=>{e.material&&(e.material.map!==i&&e.material.map?.dispose(),e.material.dispose(),e.isMesh&&e.geometry.dispose())}),d.clear();for(let t of e){let e=new we;e.position.set(t.x,L(t.s),-t.s);let n=fn[t.dish.tier],r=n2(i,n,!0);r.scale.setScalar(3.1);let a=n2(t2(384,(e,n,r)=>{ei(n,t.dish).then(()=>{r.needsUpdate=!0}).catch(console.error)}),0xffffff);a.renderOrder=6,a.scale.setScalar(1.46);let o=n2(i,n,!0),s=[1.9,3.4,6.8][t.dish.tier];o.scale.set(.65,s,1),o.position.y=s*.32;let c=new K(new oe(.82,.032,6,48),new br({color:n,toneMapped:!1}));c.rotation.x=Math.PI/2,c.position.y=.15,e.add(o,c,r,a),d.add(e)}},update:function(e,t,n){if(a.visible=e.player.s>874,f.visible=n,d.visible=!n,d.children.forEach((n,r)=>{let i=e.pickups[r],a=i.s-e.player.s;if(n.visible=!i.taken&&a>-2&&a<48,!n.visible)return;let[o,s,c,l]=n.children;c.position.y=l.position.y=.94+.1*Math.sin(t*3+r),c.material.opacity=.55+.15*Math.sin(t*4),o.material.opacity=.65,s.scale.setScalar(.97+.08*Math.cos(4*t))}),a.visible){o.forEach((r,i)=>{r.material.opacity=(.19+.1*Math.sin(t*1.8+i))*(e.player.spawn&&!n?.34:1)});for(let e=0;e<l.count;e++){let n=e*2.39996,r=(e*.181+t*(.06+e%7*.013))%1;l.setXYZ(e,Math.sin(n)*4+.26*Math.sin(t+n),.05+r*3.8,Math.cos(n*1.7)*4.4)}l.needsUpdate=!0}},awards:function(e,i,a){let o=e.aspect<1,s=n.smoothstep(i,1.4,3.3)*(1-n.smoothstep(i,4.4,6)),c=o?53:42,l=Math.max(5.4,(o?3.05:4.1)/(e.aspect*Math.tan(c*Math.PI/360)))*(1-.32*s),u=o?0:l*Math.tan(c*Math.PI/360)*e.aspect*.33;e.fov=c,e.updateProjectionMatrix(),e.position.set(t+Math.sin(i*.92)*.3,r+1.6+l*.106,-939+l),e.lookAt(t-u,r+1.06+(o?-l*.177:.1)+s*.39,-939),h.forEach((e,n)=>{let o=a[n];e.visible=!!o,o&&(o.visible=!0,o.position.set(t+m[n],r+p[n]+.36+.065*Math.sin(i*3+n),-939),o.rotation.set(.05,(n===2?1:-1)*(1.32+.15*Math.sin(i*1.5+n)),(o.userData.previewRoll||0)+.07*Math.cos(i*3+n),`YXZ`))})}}}var i2=e=>document.getElementById(e),Z=Object.fromEntries(`game.river.intro.start.load-error.route.rank.timer.signal.region.grid-guide.swimmer-tags.result-time.place.objective.progress.distance.view.restart.choose.mute.credits-button.credits.play-hud.message.death.finish.finish-title.continue.unlocks`.split(`.`).map(e=>[e,i2(e)])),a2=new Set,o2=new Map,s2=new Set([`KeyW`,`KeyA`,`KeyS`,`KeyD`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`ShiftLeft`,`ShiftRight`,`KeyE`]),c2=new Set([...s2,`Space`,`KeyR`]),l2=n.damp,u2=new e(0xc7d9e0),d2=new e(0xb6c9bd),f2=new e(1593427),p2=new e(3571321),m2=new e(0xffefd0),h2=new P,g2=new P,_2=new P,v2={value:0},y2={value:0},b2=new WeakMap,x2=new C,S2=new URLSearchParams(location.search),C2=S2.get(`quality`),w2=S2.get(`start`)===`forest`,T2=S2.get(`start`)===`rural`,E2=S2.get(`start`)===`source`,[e4,t4]=E2?[n0,T1]:w2?[t0,w1]:T2?[r0,E1]:[C1,7],n4=e=>n.clamp((e-t4)/(939-t4),0,1);E2?(document.querySelector(`.course-info small`).textContent=`北海道・石狩岳　／　9月の朝`,document.querySelector(`.course-info strong`).textContent=`源流エリア練習　石狩沢から産卵床へ`,document.querySelector(`.result-label`).textContent=`SOURCE PRACTICE`):T2?(document.querySelector(`.course-info small`).textContent=`北海道・上川盆地　／　9月の朝`,document.querySelector(`.course-info strong`).textContent=`田舎エリア練習　田園から源流へ`,document.querySelector(`.result-label`).textContent=`RURAL PRACTICE`):w2&&(document.querySelector(`.course-info small`).textContent=`北海道・層雲峡　／　9月の朝`,document.querySelector(`.course-info strong`).textContent=`森エリア練習　大函から源流へ`,document.querySelector(`.result-label`).textContent=`FOREST PRACTICE`);var r4=C2===`low`||C2!==`high`&&matchMedia(`(pointer: coarse)`).matches,i4=matchMedia(`(pointer: coarse)`),a4=()=>({}),o4=!1,s4=!1,c4=!1,l4=0,u4=`loading`,Q=e4(),$=Q.player,d4=Q.racers.map((e,t)=>{let n=document.createElement(`span`);return n.textContent=e===$?`YOU`:`CPU `+(t+1),Z[`swimmer-tags`].append(n),n});for(let e of sn){if(e<=t4)continue;let t=document.createElement(`span`);t.className=`cascade`,t.style.left=n4(e)*100+`%`,i2(`markers`).before(t)}var f4=Q.racers.map(()=>i2(`markers`).appendChild(document.createElement(`i`))),p4=new P,m4=new P,h4=!1,g4=!1,_4=0,v4=0,y4=0,b4=!1,x4=1,S4=0,C4=t4;Z[`credits-button`].addEventListener(`click`,w4);function w4(){a2.clear(),o4=s4=!1;for(let[e]of o2.values())e.classList.remove(`pressed`);o2.clear()}addEventListener(`blur`,w4),document.addEventListener(`visibilitychange`,w4);function T4(e){u4=e,Z.game.dataset.mode=e,Z.game.classList.remove(`spawning`);let t=e===`playing`;if(Z.intro.hidden=e!==`intro`,i2(`back-home`).hidden=e!==`intro`,Z.unlocks.hidden=e!==`unlocks`,Z.death.hidden=e!==`dead`,e===`dead`&&i2(`death-title`).focus(),Z.route.hidden=!t,Z.view.hidden=!t,Z.restart.hidden=!t,Z.choose.hidden=!t,Z[`play-hud`].hidden=!t,Z.finish.hidden=e!==`complete`,e===`complete`){let e=f0(Q);Z[`result-time`].textContent=e+`位 / 5体　　`+g0(Q.time),Z.continue.focus()}}function E4(e){e!==h4&&(h4=e,Z.view.setAttribute(`aria-pressed`,String(e)),Z.view.firstChild.textContent=e?`潜水中 `:`潜水 `)}function e3(){let e=(...e)=>e.some(e=>a2.has(e)||[...o2.values()].some(([,t])=>t===e)),t=a4();$.jumpBuffer<=0&&(s4=!1);let n=i4.matches,r=I($.s)-$.s;(n||t.connected)&&!$.airborne&&r<2&&($.notice>0||$.speed<0)&&(c4=!0),r>=11&&(c4=!1),o4&&$.dive>=.4&&!$.airborne&&($.jumpBuffer=.16,s4=!0,o4=!1);let i=Number(e(`KeyD`,`ArrowRight`))-Number(e(`KeyA`,`ArrowLeft`));return{forward:c4?-1:Number(e(`KeyW`,`ArrowUp`)||n||t.forward)-Number(e(`KeyS`,`ArrowDown`)),sideways:i||t.x||0,boost:e(`ShiftLeft`,`ShiftRight`)||n||!!t.forward,dive:e(`KeyE`)||!!t.dive||o4||s4&&$.jumpBuffer>0}}function t3(e,t){Z.credits.open||!c2.has(e.code)||e.ctrlKey||e.altKey||e.metaKey||u4!==`playing`&&(u4!==`complete`&&u4!==`dead`||e.code!==`KeyR`)||e.code===`Space`&&e.target instanceof HTMLButtonElement||(e.preventDefault(),s2.has(e.code)?(e.target instanceof HTMLButtonElement&&e.target.blur(),a2.add(e.code)):e.repeat||(e.code===`Space`&&($.jumpBuffer=.12),e.code===`KeyR`&&t()))}addEventListener(`keyup`,e=>a2.delete(e.code));for(let[e,t]of[[`touch-left`,`KeyA`],[`touch-dive`,`KeyE`],[`touch-right`,`KeyD`],[`view`,`KeyE`],[`river`,`KeyE`]]){let n=i2(e);n.addEventListener(`pointerdown`,e=>{e.button===0&&u4===`playing`&&(e.preventDefault(),document.activeElement instanceof HTMLButtonElement&&document.activeElement.blur(),n.setPointerCapture(e.pointerId),o2.set(e.pointerId,[n,t]),n.classList.add(`pressed`))}),e===`touch-dive`&&n.addEventListener(`pointermove`,e=>{!o2.has(e.pointerId)||e.clientY>n.getBoundingClientRect().top-3||(o2.delete(e.pointerId),n.classList.remove(`pressed`),$.airborne||(o4=!0))});let r=e=>{o2.delete(e.pointerId),[...o2.values()].some(([e])=>e===n)||n.classList.remove(`pressed`)};n.addEventListener(`pointerup`,r),n.addEventListener(`pointercancel`,r),n.addEventListener(`lostpointercapture`,r)}i2(`touch-jump`).addEventListener(`pointerdown`,e=>{e.button===0&&u4===`playing`&&(e.preventDefault(),$.jumpBuffer=.16)}),Z.start.addEventListener(`click`,()=>{u4===`error`&&location.reload()}),Z.region.addEventListener(`animationend`,()=>{Z.region.hidden=!0});function n3(){let e=68+dr/2,t=$.s<e,n=I($.s),r=n===1/0,i=n4($.s),a=Math.ceil(Math.max(0,(r?939:t?e:n)-$.s));Z.place.textContent=t?`石狩川 · 旭橋下流`:r?`石狩川源流 · 石狩沢`:$.s>=615?$.s<720?`石狩川 · 層雲峡 大函`:`石狩川 · 大雪山の原生林`:$.s>=215?`石狩川 · 上川盆地の田園`:`石狩川 · 旭橋上流`,Z.objective.textContent=u4===`complete`?`到着`:t?`橋をくぐる`:r?`浅瀬の産卵床へ`:n===215?`最初の滝を越える`:sn.indexOf(n)+1+`つ目の滝を越える`;let o=Q.phase===`grid`||Q.phase===`countdown`;Z.rank.textContent=o?`–`:String(f0(Q)),Z.timer.textContent=g0(Q.time),i2(`collected`).textContent=`料理 `+Q.bag.length+`/`+Q.pickups.length;let c=a4();Z.game.classList.toggle(`with-pad`,!!c.connected&&!i4.matches);let l=Q.phase===`racing`&&xt(Q),u=i2(`dish-guide`);if(u.hidden=!l,l){let e=(l.direction<0?`↖`:l.direction>0?`↗`:`↑`)+`　料理まで `+l.distance+` m`;u.textContent!==e&&(u.textContent=e),u.style.color=fn[l.tier]}if(i2(`burst`).hidden=!($.burst>0||$.foodBoost>0),Z.game.classList.toggle(`boosting`,$.burst>0||$.foodBoost>0),Q.bag.length>l4){l4=Q.bag.length;let e=Q.bag.at(-1),t=i2(`found`);t.textContent=`＋ `+e.name,t.style.color=fn[e.tier],t.hidden=!1;let n=t.animate([{opacity:1},{opacity:1,offset:.7},{opacity:0,transform:`translate(-50%,-14px)`}],{duration:1400});n.onfinish=()=>{t.getAnimations().length||(t.hidden=!0)}}Z[`grid-guide`].hidden=Q.phase!==`grid`;let d=Q.phase===`countdown`?String(Math.ceil(Q.countdown)):Q.phase===`racing`&&Q.time<.9?`GO!`:``;d!==Z.signal.textContent&&(Z.signal.textContent=d,Z.signal.hidden=!d,d&&Z.signal.animate([{opacity:.25,scale:1.38},{opacity:1,scale:1}],{duration:210})),Q.racers.forEach((e,t)=>{let n=n4(e.s);f4[t].hidden=e.dead,f4[t].style.left=n*100+`%`}),Z.progress.value=i;let f=n-$.s,p=s(n),m=Ci($.s),h=p&&m?f.toFixed(1):a;Z.distance.textContent=u4===`complete`?`ゴール`:h+` m`;let g=``,_=!$.airborne&&bn(n,$.s,$.speed),v=Q.bears.find(e=>e.target===$),y=!m&&Q.bears.some(e=>e.s>=$.s&&Math.hypot(e.x-$.x,e.s-$.s)<15),b=Q.eagle,x=!h4&&Tp($,b);$.carried?g=b.kind===`hawk`?`鷹に捕まった！`:`鷲に捕まった！`:x?g=(b.kind===`crow`?`カラスの群れ`:b.kind===`hawk`?`鷹`:`鷲`)+`！ 潜れ！`:$.slowed>0?g=`カラスに襲われて減速中`:$.thrown?g=`ヒグマにはたかれた！`:v&&!$.airborne?g=v.phase===`swipe`?`今だ、ジャンプ！`:`ヒグマ接近　左右にかわそう`:y&&!$.airborne?g=`前方にヒグマ`:_?g=h4?`今だ、水中ジャンプ！`:`今だ、ジャンプ！`:p&&!$.airborne&&(f<p.near||$.notice>0&&f<p.far)?g=`少し下がって、もう一度助走しよう`:p&&m&&!$.airborne?g=f<=p.far?`もっと加速して助走しよう`:(i4.matches?`残り`:`加速して、残り`)+Math.ceil(p.near)+`〜`+Math.floor(p.far)+`mでジャンプ`:Q.phase===`countdown`&&(g=i4.matches?`「潜水」から「跳ぶ」へ滑らせて加速`:c.connected?`LT / L2 で潜って A / × で跳ぶと加速`:`E で潜って Space で跳ぶと加速`),c4&&(g=`もう一度助走中…`),Z.message.textContent!==g&&(Z.message.textContent=g),Z.message.classList.toggle(`ready`,_),Z.message.classList.toggle(`danger`,!!v||y||$.thrown||$.carried),Z.message.classList.toggle(`bird-cue`,x),Z.message.hidden=!g}function r3(e){let t=u4===`playing`&&Q.time<1.5&&!h4;Z[`swimmer-tags`].hidden=!t,t&&(Z[`swimmer-tags`].style.opacity=Math.min(1,(1.5-Q.time)*2),e.updateMatrixWorld(),Q.racers.forEach((t,n)=>{p4.set(t.x,L(t.s)+.255,-t.s-.38).project(e),d4[n].style.left=(1+p4.x)*50+`%`,d4[n].style.top=(1-p4.y)*50+`%`}))}function i3(e){e.add(new m(0xc5ddec,0x9e8b6d,1.65));let t=new en(0xffe4ba,2.95);return t.position.copy(gv).multiplyScalar(179).add(new P(0,0,-68)),t.target.position.set(0,0,-68),t.castShadow=!0,t.shadow.mapSize.set(r4?768:2048,r4?768:2048),Object.assign(t.shadow.camera,{left:-98,right:98,top:98,bottom:-98,near:6,far:345}),t.shadow.normalBias=.105,t.shadow.bias=-2e-4,t.shadow.camera.updateProjectionMatrix(),e.add(t,t.target),e=>{let n=68+Math.max(0,Math.floor((e-68+32)/84))*84;return t.target.position.z!==-n&&(t.target.position.set(y(n),L(n),-n),t.position.copy(gv).multiplyScalar(179).add(t.target.position),!0)}}async function a3(e,t){let n=(await new ad().loadAsync(e)).scene,r=e===cp,i=r?1.78:0;r?n.traverse(e=>{e.isMesh&&e.geometry.rotateY(-1.18).rotateZ(-i)}):n.traverse(e=>{e.isMesh&&hh(e.geometry)});let a=new N().setFromObject(n);n.position.sub(a.getCenter(new P)),n.traverse(e=>{if(!e.isMesh)return;e.frustumCulled=!1;let t=Array.isArray(e.material)?e.material:[e.material];for(let n of t){let t=n.map;if(r4&&t?.image.width>2048){let e=document.createElement(`canvas`);e.width=2048,e.height=Math.round(e.width*t.image.height/t.image.width),e.getContext(`2d`).drawImage(t.image,0,0,e.width,e.height),t.image=e,t.needsUpdate=!0}n.bumpMap=t,n.bumpScale=r?.0018:.0011,n.roughness=r?.26:.31,e.receiveShadow=!0}});let o=new we;return o.name=t,o.userData.fillet=r,o.userData.previewRoll=i,o.add(n),o.scale.setScalar(1.28/a.getSize(new P).z),o.rotation.order=`YXZ`,o3(o,1),o}function o3(e,t){let n={value:t},r=gh(e);b2.set(e,r),e.traverse(t=>{if(t.isMesh)for(let i of[t.material].flat())i.customProgramCacheKey=()=>`swim-`+e.userData.fillet,i.onBeforeCompile=t=>{s_(t,v2),r.bind(t),e.userData.fillet&&(t.fragmentShader=t.fragmentShader.replace(`#include <map_fragment>`,`
            #include <map_fragment>
            // Keep the pale fat seams and silvery skin distinct from the meat.
            float fleshMask = smoothstep(.045,.39,diffuseColor.r-diffuseColor.g);
            diffuseColor.rgb *= mix(vec3(.95), vec3(.98,.60,.57), fleshMask);
          `)),t.uniforms.brightness=n,t.fragmentShader=`uniform float brightness, sprayLight;
`+t.fragmentShader.replace(`#include <opaque_fragment>`,`
          vec3 wetRay = reflect(-normalize(vViewPosition), normal);
          float sheen = pow(1.0 - max(0.0, dot(normal, normalize(vViewPosition))), 3.);
          // Diffuse bounce from bright whitewater under the leaping fish.
          outgoingLight += sprayLight * diffuseColor.rgb * vec3(.49,.53,.56) * (.72-.37*normal.y);
          float skyStrip = smoothstep(.58,.92,wetRay.y) * (.42+.58*sheen);
          outgoingLight += vec3(.19,.24,.26) * skyStrip * (.55 + .45 * sprayLight);
          outgoingLight += vec3(.54,.73,.89) * (.026+.21*sheen) * smoothstep(-.14,.68,wetRay.y);
          outgoingLight *= brightness;
          #include <opaque_fragment>
        `)}})}function s3(e,t){let n=e.clone(),r={value:1.9*(t+1)};return n.traverse(e=>{e.isMesh&&(e.material=Array.isArray(e.material)?e.material.map(e=>e.clone()):e.material.clone())}),o3(n,.24),{fish:n,phase:r}}function c3(e,t){let i=e.aspect<.82,a=$.s,o=L(a),s=$.attemptingFall||y4>0,c=n.smoothstep($.speed,4.2,7);v4=l2(v4,c,c>v4?4.4:5.6,t);let l=!h4||$.carried||$.dropping,u=l?v4:0,d=i?66:53;if($.spawn)d=S0($.spawn,i,g2,_2);else if($.dead){let e=$.deathYaw,t=i?4.5:3.6;g2.set($.x+t*Math.sin(e+.55),o+2.55,-a+t*Math.cos(e+.55)),_2.set($.x,o+.2,-a),d=i?62:50}else if(s){let e=ie(a),t=L(e-1),n=Math.max(0,$.y-t);b4||(x4=$.x<=y(e)?1:-1,g4=!1);let r=(i?4.3:3.1)*x4;g2.set($.x+r,t+1.39+n*.43,-a+.95),_2.set($.x,t+.43+n*.69,-a-.3),d=i?58:47}else{l||(d=i?73:66);let t=r(a),s=Math.atan2($.vx,Math.max(2.6,$.speed)),c=Q.opponents.some(e=>!e.dead&&Math.abs(e.s-$.s)<2.8&&Math.abs(e.x-$.x)<3.2),f=l&&c?n.clamp(1.55/e.aspect-.6,.35,1.45):0,p=(l?2.52-u*1.29:2.32)+(i?.56:0)+f,m=l?.62*(1-u)+.08:.54,h=t+.34*s,g=$.x+m*Math.cos(h)-p*Math.sin(h),_=a-p*Math.cos(h)-m*Math.sin(h),v=L(_),y=Math.max(0,$.y-o),b=l?Math.max(v,o)+.94-u*.61+f*.24+y*.53:Math.max($.y+.08,te(g,_)+.19);g2.set(g,b,-_);let x=t+.19*s,S=l?2.05-u*.96:1.5;if(_2.set($.x+S*Math.sin(x)+m*.1,l?o+.41-.115*u+.68*y:$.y+.13,-a-S*Math.cos(x)),l){d+=u*4;let r=1-n.smoothstep(Q.time,1.7,7.5),s=i?67:54,c=Math.max(2.96,3/(e.aspect*Math.tan(n.degToRad(s/2)))),l=t*n.smoothstep(Q.time,1,4),f=c*(i?.64:.42),p=Math.atan(f/c)-(i?.18:.17);g2.lerp(m4.set($.x-c*Math.sin(l),o+f+y*.53,-a+c*Math.cos(l)),r),_2.lerp(m4.set($.x+2*Math.sin(l),o+f-Math.tan(p)*(c+2)+y*.65,-a-2*Math.cos(l)),r),d=n.lerp(d,s,r);let m=n.smoothstep(a,218,240)*(1-n.smoothstep(a,246,270));if(m>0){let e=i?6.5:5.4;g2.lerp(m4.set($.x-e*Math.sin(t),o+2.94+y*.53,-a+e*Math.cos(t)),m),_2.lerp(m4.set($.x+3*Math.sin(t),o+.93+y*.67,-a-3*Math.cos(t)),m)}let h=n.smoothstep(a,851,875);if(h>0){let e=n.smoothstep(a,884,908),r=(i?3.55:2.76)+e*.44;g2.lerp(m4.set($.x-r*Math.sin(t)+.18,o+.83+.52*e+y*.52,-a+r*Math.cos(t)),h),_2.lerp(m4.set($.x+2.2*Math.sin(t),o+.42+.67*y,-a-2.2*Math.cos(t)),h)}let g=Math.min(...Q.bears.map(e=>Math.hypot(e.x-$.x,e.s-a))),_=$.thrown?1:1-n.smoothstep(g,3.8,11);if(_>0){let e=i?5.1:3.85;g2.lerp(m4.set($.x-e*Math.sin(t),o+1.64+y*.43,-a+e*Math.cos(t)),_),_2.lerp(m4.set($.x+Math.sin(t),o+.48+y*.56,-a-Math.cos(t)),_),d=n.lerp(d,i?70:60,_)}let v=Ci(a)?0:om(Q.eagle);if(v>0){let e=t+Q.eagle.side*(.16+.74*($.carried?n.smoothstep(Q.eagle.age,0,.9):+!!$.dropping)),r=i?5:3.83;g2.lerp(m4.set($.x-r*Math.sin(e),o+1.22+.48*y,-a+r*Math.cos(e)),v),_2.lerp(m4.set($.x+.54*Math.sin(t),o+.7+.81*y,-a-.54*Math.cos(t)),v),d=n.lerp(d,i?72:58,v)}}}s!==b4&&(Z.game.classList.toggle(`cinematic`,s),g4=!1,b4=s),$.burst>0&&!s&&(d+=8*Math.min(1,$.burst*7));let f=g4?1-Math.exp(-(s?24:13)*t):1;if(g4){let t=$.x-S4,n=C4-a;e.position.x+=t,e.position.z+=n,h2.x+=t,h2.z+=n}S4=$.x,C4=a,e.position.lerp(g2,f),h2.lerp(_2,f),Math.abs(e.fov-d)>.005&&(e.fov=n.lerp(e.fov,d,f),e.updateProjectionMatrix()),e.lookAt(h2),g4=!0}function l3({fish:e,phase:t},n,r){var i;let a=n.spawn?(i=n.spawn.age,v0(i,1.02,1.38)*(1-v0(i,2.15,s0))):0;tg(e,b2.get(e),n,r,Q.time,t.value,a)}async function u3({audio:e,goHome:t,fail:r,controls:i}){a4=i;let a=new td({canvas:Z.river,alpha:!0,antialias:!r4,powerPreference:`high-performance`});a.setPixelRatio(Math.min(devicePixelRatio,r4?1:1.35)),a.toneMapping=4,a.toneMappingExposure=1.03,a.shadowMap.enabled=!r4,a.shadowMap.type=1,a.shadowMap.autoUpdate=!1;let o=new yt;o.background=u2,o.fog=new bt(u2,.0048);let s=new cn(56,1,.036,730),c=()=>{a.setSize(window.innerWidth,window.innerHeight,!1),s.aspect=window.innerWidth/Math.max(1,window.innerHeight),s.fov=s.aspect<.83?64:56,s.updateProjectionMatrix(),a.getDrawingBufferSize(x2)};c(),addEventListener(`resize`,c);let l=i3(o),[{skySubmerged:u,updateForest:d,updateRedd:f},p,m,h,g,_,v]=await Promise.all([oy(o,v2,r4),a3(op,`秋サケ`),a3(sp,`銀毛のサケ`),a3(cp,`切り身`),new ad().loadAsync(lp),new ad().loadAsync(up),new ad().loadAsync(dp)]),y=e2(o,v2,r4),b=r2(o),x=sm(o,_.scene,v.scene),S=gg(o,g.scene,Q.bears.length),C=vg(o),w={autumn:p,silver:m,fillet:h},T=yg(a,[p,m,h]),E,D=[],O=0,k,A=[],j=[],M=0;function N(){k?.pause(document.hidden||Z.credits.open||![`playing`,`dead`,`complete`,`unlocks`].includes(u4))}document.addEventListener(`visibilitychange`,N),Z[`credits-button`].addEventListener(`click`,N),Z.credits.addEventListener(`close`,N);function P(){k&&!Z.mute.hidden&&(k.muted=!k.muted,Z.mute.setAttribute(`aria-pressed`,String(k.muted)),Z.mute.title=k.muted?`音楽と効果音をオンにする (M)`:`音楽と効果音をミュート (M)`,k.muted||N())}Z.mute.addEventListener(`click`,P),addEventListener(`keydown`,e=>{e.code!==`KeyM`||e.repeat||e.altKey||e.ctrlKey||e.metaKey||Z.credits.open||P()});function ee(e,t,n,r,i){y.splash(e,t,n,r,i),k?.splash(e,t,n,r)}function te(){for(let{fish:e}of D)o.remove(e),e.traverse(e=>{if(e.isMesh)for(let t of[e.material].flat())t.dispose()});D=[]}function ne(){k?.reset(),C.reset(),E.fish.visible=!0,te(),D=S1(w,E.fish).map(s3),o.add(...D.map(e=>e.fish)),O=0,Q=e4(),Cn(Q,ai,ir),b.reset(Q.pickups),c4=!1,i2(`found`).hidden=!0,l4=0,$=Q.player,Z.region.hidden=!0,y4=v4=0,g4=!1,E4(!1),w4(),document.activeElement instanceof HTMLButtonElement&&document.activeElement.blur(),T4(`playing`),Z.mute.hidden=!k,N(),n3()}function re(){C.reset(),E&&(E.fish.visible=!0),w4(),b4=!1,Z.game.classList.remove(`cinematic`),te(),T4(`intro`),Z.start.focus({preventScroll:!0}),Z.mute.hidden=!0,k?.reset({immediate:!0}),N(),T.open()}function ie(){if(u4!==`intro`)return;if(!k&&window.AudioContext)try{k=new oh(e??new AudioContext)}catch(e){console.warn(`音声を開始できませんでした`,e)}let t=T.take();E={fish:t,phase:y2},o.add(t),a.shadowMap.needsUpdate=!r4,ne()}Z.restart.addEventListener(`click`,ne),Z.continue.addEventListener(`click`,I),i2(`death-retry`).addEventListener(`click`,ne),i2(`death-choose`).addEventListener(`click`,re),addEventListener(`keydown`,e=>t3(e,ne)),Z.choose.addEventListener(`click`,re),Z.start.addEventListener(`click`,ie),addEventListener(`keydown`,e=>{u4!==`intro`||Z.credits.open||e.altKey||e.ctrlKey||e.metaKey||([`ArrowLeft`,`KeyA`,`ArrowRight`,`KeyD`].includes(e.code)?(e.preventDefault(),e.repeat||T.cycle(e.code===`ArrowLeft`||e.code===`KeyA`?-1:1)):e.code===`Enter`&&(e.target===document.body||e.target.matches(`.choice[aria-pressed="true"]`))&&(e.preventDefault(),e.repeat||ie()))});let ae=r;Z.river.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),a.setAnimationLoop(null),ae(Error(`WebGL context lost`))});function F(){let e=h0(Q);j=sr(Q,ir),M=0;let t=i2(`standings`);t.replaceChildren(),A=[],e.forEach((e,n)=>{let r=e===$,i=r?E.fish:D[e.index].fish;i.visible=!1,n<3&&e.finishTime!=null&&A.push(i);let a=document.createElement(`li`);r&&a.classList.add(`mine`);let o=r?`YOU`:`CPU `+(e.index+1),s=e.finishTime!=null,c=s?g0(e.finishTime):`DNF`;for(let e of[s?n+1:`—`,o,i.name,c]){let t=document.createElement(`span`);t.textContent=e,a.append(t)}t.append(a)}),Z.continue.textContent=j.length?`図鑑に登録　→`:`ホームへ　→`,T4(`complete`)}function I(){if(u4===`complete`){if(k?.reset({immediate:!0}),!j.length)return t();M=0,T4(`unlocks`),vr(j,Q.storageError),Z.unlocks.querySelector(`button`).focus(),N(),k?.updateUnlocks(s,j.length,M)}}return a.setAnimationLoop(function(e){let r=_4?Math.min(.16,(e-_4)/1e3):1/60;if(_4=e,![`intro`,`playing`,`complete`,`dead`,`unlocks`].includes(u4))return;let i=document.hidden||Z.credits.open;if(u4===`unlocks`){i||(M+=r,k?.updateUnlocks(s,j.length,M),M>ii(j.length)&&!Q.storageError&&t());return}if(u4===`complete`&&!i&&(M+=r)>8.5){I();return}let c=i?0:r;if(u4===`intro`){y2.value+=c*2.45;for(let e of Object.values(w)){let t=y2.value;b2.get(e).bend(t+.24*Math.sin(t),e.userData.fillet?.005:.044,0,!1,{beat:t*1.9,load:.08,roll:.062*Math.sin(.83*t)})}T.render(c);return}if(u4===`playing`&&!i){y4=Math.max(0,y4-r);let e=m0(Q,e3(),r,ee);if(Z.game.classList.toggle(`spawning`,Q.phase===`spawning`),E4($.dive>=fi),c=e.elapsed,e.landed&&(y4=.14,$.s>=$.jumpLip&&sn.includes($.jumpLip))){let e=sn.indexOf($.jumpLip);Z.region.querySelector(`small`).textContent=[`田舎エリア`,`森エリア`,`源流エリア`][e],Z.region.querySelector(`span`).textContent=[`上川盆地`,`層雲峡・大函`,`石狩岳・石狩沢`][e],Z.region.hidden=!1}$.dead?(w4(),E4(!1),T4(`dead`)):e.complete&&(w4(),F()),n3()}if(u4===`dead`){c*=$.deathAge<.7?.55:1;for(let e of Q.bears)e.speed=0,e.phase===`recover`&&(e.age+=c);Q.eagle.phase===`leave`&&am(Q.eagle,Q,c)}v2.value+=c,S(Q.bears,v2.value,c,ee),x(Q.eagle,v2.value);let p=u4===`complete`;b.update(Q,v2.value,p),p?(A.forEach((e,t)=>b2.get(e).bend(v2.value*3+t,.024,0,!1,{beat:v2.value*4,load:.12,roll:0})),b.awards(s,M,A)):(l3(E,$,c),D.forEach((e,t)=>l3(e,Q.opponents[t],c)),C.update($,E.fish,c),D.forEach((e,t)=>C.update(Q.opponents[t],e.fish,c)),c3(s,r),r3(s));let m=s.position.y<L(-s.position.z)-.022;O=b4?0:l2(O,+!!m,10.5,r),i||k?.update(Q,s,O,M),u.value=O,d($.s,O),f(Q);let h=n.smoothstep($.s,602,633),g=n.smoothstep($.s,847,885);o.fog.color.copy(u2).lerp(d2,h).lerp(m2,g*.68).lerp(f2,O).lerp(p2,g*O),o.fog.density=n.lerp(.0048+.0135*h-.007*g,.135-.036*g,O),y.update(v2.value,c,Q,x2,s,O),!r4&&l($.s)&&(a.shadowMap.needsUpdate=!0),a.render(o,s)}),Z.start.querySelector(`span`).textContent=`スタート地点へ`,Z.start.disabled=!1,{jump(){u4===`playing`&&($.jumpBuffer=.12)},menu(e){if(e===`intro`)return re();u4===`unlocks`&&k?.reset({immediate:!0}),w4(),Z.mute.hidden=!0,Z.game.classList.remove(`cinematic`,`boosting`),T4(e),N()}}}export{u3 as boot};