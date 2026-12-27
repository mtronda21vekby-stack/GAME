import{a as Z0,b as ho,c as K0}from"/assets/arisa-v5/chunk-RBTVZWZK.js";async function j0(n,e){if(n instanceof Uint8Array)return n;let t=await fetch(n,{signal:e,credentials:"same-origin"});if(!t.ok)throw new Error("Model unavailable ("+t.status+")");return new Uint8Array(await t.arrayBuffer())}async function ef(n,e){let t=n.getContext();if(!t.fenceSync||e?.aborted||t.isContextLost())return;let i=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0);if(!i)return;t.flush();let s=performance.now()+2e3;try{for(;!e?.aborted&&!t.isContextLost()&&performance.now()<s&&t.clientWaitSync(i,0,0)===t.TIMEOUT_EXPIRED;)await new Promise(a=>setTimeout(a,12))}finally{t.deleteSync(i)}}var nf=n=>Math.min(1,Math.max(0,n));function fn(n,e,t){let i=nf((t-n)/(e-n));return i*i*(3-2*i)}function it(n,e,t,i,s){return fn(e,t,n)-fn(i,s,n)}function tf(n,e){let t=e?.182:.157;if(n<0){let s=nf(1+n/t);return s*s*(1.61-.61*s)}return e?1-fn(.084,.503,n):(1-.15*(1-Math.exp(-n/.045)))*(1-fn(.027,.308,n))}function sf(n,e){let t=e>=-1.24,i=t?e:n,s=it(n,-1.14,-.526,.32,1.95),a=it(e,-1.34,-.524,.4,1.41),r=Math.max(s,a),o=fn(-1.71,-.969,e),f=1-2*o,c=fn(-1.13,-.57,n)-fn(.49,1.47,e),d=it(n,-.694,-.261,-.24,-.022),p=it(e,-1.09,-.343,-.295,-.045),u=d+p,w=tf(n,!1)+tf(e,!0),D=it(n,-.379,-.079,-.028,.366)+it(e,-.514,-.115,.079,.637),g=it(n,-.86,-.376,-.334,-.09)+it(e,-1.198,-.503,-.463,-.112),U=it(n,-.279,.012,.041,.415)+it(e,-.323,.017,.142,.711),l=it(n,-.192,.005,.034,.275)+it(e,-.227,.014,.091,.481),m=it(e,0,.113,.151,.493),b=it(e,0,.13,.144,.38),E=it(n,0,.098,.126,.375),P=it(n,-.327,-.024,.092,.525)+it(e,-.388,-.054,.147,.641),C=it(n,-.675,-.242,.019,.566)+it(e,-1.03,-.307,.073,.697),h=it(n,.11,.39,.445,.963)+it(e,.174,.556,.693,1.286),$=it(e,-1.67,-.95,.526,1.445),x=it(n,.184,.799,.923,1.687),S=i>0?Math.exp(-i*13)*Math.sin(i*39):0,B=it(n,-.157,.062,.127,.559)+it(e,-.186,.09,.228,.733),y=it(n,-.073,.018,.05,.189)+it(e,-.086,.02,.062,.237),M=it(n,-.223,-.01,.049,.37)+it(e,-.266,-.003,.135,.496),O=it(n,-.068,.042,.101,.419)+it(e,-.076,.064,.188,.537),V=it(n,-.986,-.137,.069,.729)+it(e,-1.138,-.179,.115,.878);return{heavy:t,age:i,lift:r,ready:c,wind:u,firstWind:d,secondWind:p,hip:D,coil:g,cross:U,snap:l,hit:w,follow:m,through:b,check:E,brace:P,balance:C,right:s,left:a,sign:f,handover:o,recover:h,second:$,after:x,response:S,trail:B,flinch:y,shoulder:M,exhale:O,dolly:V}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Lf=0,qo=1,Nf=2;var Gs=1,Hf=2,es=3,en=0,Wt=1,Xt=2,Tn=0,ts=1,Li=2,ko=3,Zo=4,Gf=5;var mn=100,Wf=101,Xf=102,zf=103,Yf=104,Jf=200,qf=201,kf=202,Zf=203,Ko=204,jo=205,Kf=206,jf=207,e3=208,t3=209,i3=210,n3=211,s3=212,a3=213,r3=214,Ia=0,Va=1,Qa=2,Wn=3,La=4,Na=5,Ha=6,Ga=7,e0=0,o3=1,f3=2,$i=0,t0=1,i0=2,n0=3,Ws=4,s0=5,a0=6,r0=7,Qo="attached",c3="detached",o0=300,Ni=301,tn=302,gn=303,Xs=304,Xn=1e3,ni=1001,Wa=1002,pt=1003,dr=1004;var f0=1005;var _t=1006,l3=1007;var An=1008;var zt=1009,c0=1010,l0=1011,is=1012,ur=1013,Di=1014,Yt=1015,Ei=1016,Ur=1017,pr=1018,$n=1020,h0=35902,d0=35899,u0=1021,U0=1022,oi=1023,gi=1026,_i=1027,wr=1028,Dr=1029,nn=1030,Er=1031;var Cr=1033,zs=33776,Ys=33777,Js=33778,qs=33779,Pr=35840,Tr=35841,mr=35842,gr=35843,Ar=36196,$r=37492,_r=37496,br=37488,Sr=37489,ks=37490,xr=37491,vr=37808,Br=37809,Mr=37810,Rr=37811,yr=37812,Fr=37813,Or=37814,Ir=37815,Vr=37816,Qr=37817,Lr=37818,Nr=37819,Hr=37820,Gr=37821,Wr=36492,Xr=36494,zr=36495,Yr=36283,Jr=36284,Zs=36285,qr=36286;var Es=2300,Xa=2301,Fa=2302,Lo=2303,No=2400,Ho=2401,Go=2402;var h3=3200;var kr=0,d3=1,Hi="",Rt="srgb",Cs="srgb-linear",Ps="linear",rt="srgb";var Oa=7680;var u3=519,U3=512,p3=513,w3=514,p0=515,D3=516,E3=517,w0=518,D0=519,C3=35044;var E0="300 es",si=2e3,zn=2001;function xc(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var vc={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(vc.Float16Array=Float16Array);function Bc(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ts(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function P3(){let n=Ts("canvas");return n.style.display="block",n}var af={},Yn=null;function C0(...n){let e="THREE."+n.shift();Yn?Yn("log",e,...n):console.log(e,...n)}function T3(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Re(...n){n=T3(n);let e="THREE."+n.shift();if(Yn)Yn("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ie(...n){n=T3(n);let e="THREE."+n.shift();if(Yn)Yn("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function mi(...n){let e=n.join(" ");e in af||(af[e]=!0,Re(...n))}function m3(n,e,t){return new Promise(function(i,s){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}var g3={[Ia]:Ia,[Qa]:Ha,[La]:La,[Wn]:Na,[Va]:Va,[Ha]:Qa,[Ga]:Ga,[Na]:Wn},Ai=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}},Vt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var uo=Math.PI/180,za=180/Math.PI;function ns(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Vt[n&255]+Vt[n>>8&255]+Vt[n>>16&255]+Vt[n>>24&255]+"-"+Vt[e&255]+Vt[e>>8&255]+"-"+Vt[e>>16&15|64]+Vt[e>>24&255]+"-"+Vt[t&63|128]+Vt[t>>8&255]+"-"+Vt[t>>16&255]+Vt[t>>24&255]+Vt[i&255]+Vt[i>>8&255]+Vt[i>>16&255]+Vt[i>>24&255]).toLowerCase()}function je(n,e,t){return Math.max(e,Math.min(t,n))}function Mc(n,e){return(n%e+e)%e}function Uo(n,e,t){return(1-t)*n+t*e}function Zr(n){return Math.pow(2,Math.floor(Math.log2(n)))}function P0(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Rc(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=P0(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function yc(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=P0(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Ve=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*i-r*s+e.x,this.y=a*s+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ri=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,a,r,o){let f=i[s+0],c=i[s+1],d=i[s+2],p=i[s+3],u=a[r+0],w=a[r+1],D=a[r+2],g=a[r+3];if(p!==g||f!==u||c!==w||d!==D){let U=f*u+c*w+d*D+p*g;U<0&&(u=-u,w=-w,D=-D,g=-g,U=-U);let l=1-o;if(U<.9995){let m=Math.acos(U),b=Math.sin(m);l=Math.sin(l*m)/b,o=Math.sin(o*m)/b,f=f*l+u*o,c=c*l+w*o,d=d*l+D*o,p=p*l+g*o}else{f=f*l+u*o,c=c*l+w*o,d=d*l+D*o,p=p*l+g*o;let m=1/Math.sqrt(f*f+c*c+d*d+p*p);f*=m,c*=m,d*=m,p*=m}}e[t]=f,e[t+1]=c,e[t+2]=d,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,s,a,r){let o=i[s],f=i[s+1],c=i[s+2],d=i[s+3],p=a[r],u=a[r+1],w=a[r+2],D=a[r+3];return e[t]=o*D+d*p+f*w-c*u,e[t+1]=f*D+d*u+c*p-o*w,e[t+2]=c*D+d*w+o*u-f*p,e[t+3]=d*D-o*p-f*u-c*w,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,a=e._z,r=e._order,o=Math.cos,f=Math.sin,c=o(i/2),d=o(s/2),p=o(a/2),u=f(i/2),w=f(s/2),D=f(a/2);switch(r){case"XYZ":this._x=u*d*p+c*w*D,this._y=c*w*p-u*d*D,this._z=c*d*D+u*w*p,this._w=c*d*p-u*w*D;break;case"YXZ":this._x=u*d*p+c*w*D,this._y=c*w*p-u*d*D,this._z=c*d*D-u*w*p,this._w=c*d*p+u*w*D;break;case"ZXY":this._x=u*d*p-c*w*D,this._y=c*w*p+u*d*D,this._z=c*d*D+u*w*p,this._w=c*d*p-u*w*D;break;case"ZYX":this._x=u*d*p-c*w*D,this._y=c*w*p+u*d*D,this._z=c*d*D-u*w*p,this._w=c*d*p+u*w*D;break;case"YZX":this._x=u*d*p+c*w*D,this._y=c*w*p+u*d*D,this._z=c*d*D-u*w*p,this._w=c*d*p-u*w*D;break;case"XZY":this._x=u*d*p-c*w*D,this._y=c*w*p-u*d*D,this._z=c*d*D+u*w*p,this._w=c*d*p+u*w*D;break;default:Re("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],a=t[8],r=t[1],o=t[5],f=t[9],c=t[2],d=t[6],p=t[10],u=i+o+p;if(u>0){let w=.5/Math.sqrt(u+1);this._w=.25/w,this._x=(d-f)*w,this._y=(a-c)*w,this._z=(r-s)*w}else if(i>o&&i>p){let w=2*Math.sqrt(1+i-o-p);this._w=(d-f)/w,this._x=.25*w,this._y=(s+r)/w,this._z=(a+c)/w}else if(o>p){let w=2*Math.sqrt(1+o-i-p);this._w=(a-c)/w,this._x=(s+r)/w,this._y=.25*w,this._z=(f+d)/w}else{let w=2*Math.sqrt(1+p-i-o);this._w=(r-s)/w,this._x=(a+c)/w,this._y=(f+d)/w,this._z=.25*w}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,a=e._z,r=e._w,o=t._x,f=t._y,c=t._z,d=t._w;return this._x=i*d+r*o+s*c-a*f,this._y=s*d+r*f+a*o-i*c,this._z=a*d+r*c+i*f-s*o,this._w=r*d-i*o-s*f-a*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,a=e._z,r=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,a=-a,r=-r,o=-o);let f=1-t;if(o<.9995){let c=Math.acos(o),d=Math.sin(c);f=Math.sin(f*c)/d,t=Math.sin(t*c)/d,this._x=this._x*f+i*t,this._y=this._y*f+s*t,this._z=this._z*f+a*t,this._w=this._w*f+r*t,this._onChangeCallback()}else this._x=this._x*f+i*t,this._y=this._y*f+s*t,this._z=this._z*f+a*t,this._w=this._w*f+r*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(rf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(rf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*s,this.y=a[1]*t+a[4]*i+a[7]*s,this.z=a[2]*t+a[5]*i+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,a=e.x,r=e.y,o=e.z,f=e.w,c=2*(r*s-o*i),d=2*(o*t-a*s),p=2*(a*i-r*t);return this.x=t+f*c+r*p-o*d,this.y=i+f*d+o*c-a*p,this.z=s+f*p+a*d-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s,this.y=a[1]*t+a[5]*i+a[9]*s,this.z=a[2]*t+a[6]*i+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,a=e.z,r=t.x,o=t.y,f=t.z;return this.x=s*f-a*o,this.y=a*r-i*f,this.z=i*o-s*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return po.copy(this).projectOnVector(e),this.sub(po)}reflect(e){return this.sub(po.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},po=new H,rf=new ri,Ne=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,a,r,o,f,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,r,o,f,c)}set(e,t,i,s,a,r,o,f,c){let d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=a,d[5]=f,d[6]=i,d[7]=r,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,a=this.elements,r=i[0],o=i[3],f=i[6],c=i[1],d=i[4],p=i[7],u=i[2],w=i[5],D=i[8],g=s[0],U=s[3],l=s[6],m=s[1],b=s[4],E=s[7],P=s[2],C=s[5],h=s[8];return a[0]=r*g+o*m+f*P,a[3]=r*U+o*b+f*C,a[6]=r*l+o*E+f*h,a[1]=c*g+d*m+p*P,a[4]=c*U+d*b+p*C,a[7]=c*l+d*E+p*h,a[2]=u*g+w*m+D*P,a[5]=u*U+w*b+D*C,a[8]=u*l+w*E+D*h,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],f=e[6],c=e[7],d=e[8];return t*r*d-t*o*c-i*a*d+i*o*f+s*a*c-s*r*f}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],f=e[6],c=e[7],d=e[8],p=d*r-o*c,u=o*f-d*a,w=c*a-r*f,D=t*p+i*u+s*w;if(D===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/D;return e[0]=p*g,e[1]=(s*c-d*i)*g,e[2]=(o*i-s*r)*g,e[3]=u*g,e[4]=(d*t-s*f)*g,e[5]=(s*a-o*t)*g,e[6]=w*g,e[7]=(i*f-c*t)*g,e[8]=(r*t-i*a)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,a,r,o){let f=Math.cos(a),c=Math.sin(a);return this.set(i*f,i*c,-i*(f*r+c*o)+r+e,-s*c,s*f,-s*(-c*r+f*o)+o+t,0,0,1),this}scale(e,t){return mi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(wo.makeScale(e,t)),this}rotate(e){return mi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(wo.makeRotation(-e)),this}translate(e,t){return mi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(wo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},wo=new Ne,of=new Ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ff=new Ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fc(){let n={enabled:!0,workingColorSpace:Cs,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===rt&&(s.r=Fi(s.r),s.g=Fi(s.g),s.b=Fi(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===rt&&(s.r=Gn(s.r),s.g=Gn(s.g),s.b=Gn(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hi?Ps:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Cs]:{primaries:e,whitePoint:i,transfer:Ps,toXYZ:of,fromXYZ:ff,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Rt},outputColorSpaceConfig:{drawingBufferColorSpace:Rt}},[Rt]:{primaries:e,whitePoint:i,transfer:rt,toXYZ:of,fromXYZ:ff,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Rt}}}),n}var Ke=Fc();function Fi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Gn(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var xn,Ya=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{xn===void 0&&(xn=Ts("canvas")),xn.width=e.width,xn.height=e.height;let s=xn.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=xn}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ts("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=Fi(a[r]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Fi(t[i]/255)*255):t[i]=Fi(t[i]);return{data:t,width:e.width,height:e.height}}else return Re("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Oc=0,Un=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Oc++}),this.uuid=ns(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(Do(s[r].image)):a.push(Do(s[r]))}else a=Do(s);i.url=a}return t||(e.images[this.uuid]=i),i}};function Do(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ya.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Re("Texture: Unable to serialize Texture."),{})}var Ic=0,Eo=new H,At=class n extends Ai{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ni,s=ni,a=_t,r=An,o=oi,f=zt,c=n.DEFAULT_ANISOTROPY,d=Hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ic++}),this.uuid=ns(),this.name="",this.source=new Un(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=f,this.offset=new Ve(0,0),this.repeat=new Ve(1,1),this.center=new Ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ne,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Eo).x}get height(){return this.source.getSize(Eo).y}get depth(){return this.source.getSize(Eo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Re(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Re(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==o0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xn:e.x=e.x-Math.floor(e.x);break;case ni:e.x=e.x<0?0:1;break;case Wa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xn:e.y=e.y-Math.floor(e.y);break;case ni:e.y=e.y<0?0:1;break;case Wa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};At.DEFAULT_IMAGE=null;At.DEFAULT_MAPPING=o0;At.DEFAULT_ANISOTROPY=1;var et=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*i+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=je(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,a,f=e.elements,c=f[0],d=f[4],p=f[8],u=f[1],w=f[5],D=f[9],g=f[2],U=f[6],l=f[10];if(Math.abs(d-u)<.01&&Math.abs(p-g)<.01&&Math.abs(D-U)<.01){if(Math.abs(d+u)<.1&&Math.abs(p+g)<.1&&Math.abs(D+U)<.1&&Math.abs(c+w+l-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,E=(w+1)/2,P=(l+1)/2,C=(d+u)/4,h=(p+g)/4,$=(D+U)/4;return b>E&&b>P?b<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(b),s=C/i,a=h/i):E>P?E<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(E),i=C/s,a=$/s):P<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(P),i=h/a,s=$/a),this.set(i,s,a,t),this}let m=Math.sqrt((U-D)*(U-D)+(p-g)*(p-g)+(u-d)*(u-d));return Math.abs(m)<.001&&(m=1),this.x=(U-D)/m,this.y=(p-g)/m,this.z=(u-d)/m,this.w=Math.acos((c+w+l-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ja=class extends Ai{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_t,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new et(0,0,e,t),this.scissorTest=!1,this.viewport=new et(0,0,e,t),this.textures=[];let s=i.count;for(let a=0;a<s;a++)this.textures[a]=new At({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:_t,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,r=this.textures.length;a<r;a++){let o=this.textures[a],f=o.images?o.images[0]:o.image;f.width=e,f.height=t,f.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=f.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Un(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},kt=class extends Ja{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ms=class extends At{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=pt,this.minFilter=pt,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var qa=class extends At{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=pt,this.minFilter=pt,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ge=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,a,r,o,f,c,d,p,u,w,D,g,U){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,r,o,f,c,d,p,u,w,D,g,U)}set(e,t,i,s,a,r,o,f,c,d,p,u,w,D,g,U){let l=this.elements;return l[0]=e,l[4]=t,l[8]=i,l[12]=s,l[1]=a,l[5]=r,l[9]=o,l[13]=f,l[2]=c,l[6]=d,l[10]=p,l[14]=u,l[3]=w,l[7]=D,l[11]=g,l[15]=U,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/vn.setFromMatrixColumn(e,0).length(),a=1/vn.setFromMatrixColumn(e,1).length(),r=1/vn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,a=e.z,r=Math.cos(i),o=Math.sin(i),f=Math.cos(s),c=Math.sin(s),d=Math.cos(a),p=Math.sin(a);if(e.order==="XYZ"){let u=r*d,w=r*p,D=o*d,g=o*p;t[0]=f*d,t[4]=-f*p,t[8]=c,t[1]=w+D*c,t[5]=u-g*c,t[9]=-o*f,t[2]=g-u*c,t[6]=D+w*c,t[10]=r*f}else if(e.order==="YXZ"){let u=f*d,w=f*p,D=c*d,g=c*p;t[0]=u+g*o,t[4]=D*o-w,t[8]=r*c,t[1]=r*p,t[5]=r*d,t[9]=-o,t[2]=w*o-D,t[6]=g+u*o,t[10]=r*f}else if(e.order==="ZXY"){let u=f*d,w=f*p,D=c*d,g=c*p;t[0]=u-g*o,t[4]=-r*p,t[8]=D+w*o,t[1]=w+D*o,t[5]=r*d,t[9]=g-u*o,t[2]=-r*c,t[6]=o,t[10]=r*f}else if(e.order==="ZYX"){let u=r*d,w=r*p,D=o*d,g=o*p;t[0]=f*d,t[4]=D*c-w,t[8]=u*c+g,t[1]=f*p,t[5]=g*c+u,t[9]=w*c-D,t[2]=-c,t[6]=o*f,t[10]=r*f}else if(e.order==="YZX"){let u=r*f,w=r*c,D=o*f,g=o*c;t[0]=f*d,t[4]=g-u*p,t[8]=D*p+w,t[1]=p,t[5]=r*d,t[9]=-o*d,t[2]=-c*d,t[6]=w*p+D,t[10]=u-g*p}else if(e.order==="XZY"){let u=r*f,w=r*c,D=o*f,g=o*c;t[0]=f*d,t[4]=-p,t[8]=c*d,t[1]=u*p+g,t[5]=r*d,t[9]=w*p-D,t[2]=D*p-w,t[6]=o*d,t[10]=g*p+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vc,e,Qc)}lookAt(e,t,i){let s=this.elements;return Jt.subVectors(e,t),Jt.lengthSq()===0&&(Jt.z=1),Jt.normalize(),Xi.crossVectors(i,Jt),Xi.lengthSq()===0&&(Math.abs(i.z)===1?Jt.x+=1e-4:Jt.z+=1e-4,Jt.normalize(),Xi.crossVectors(i,Jt)),Xi.normalize(),ra.crossVectors(Jt,Xi),s[0]=Xi.x,s[4]=ra.x,s[8]=Jt.x,s[1]=Xi.y,s[5]=ra.y,s[9]=Jt.y,s[2]=Xi.z,s[6]=ra.z,s[10]=Jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,a=this.elements,r=i[0],o=i[4],f=i[8],c=i[12],d=i[1],p=i[5],u=i[9],w=i[13],D=i[2],g=i[6],U=i[10],l=i[14],m=i[3],b=i[7],E=i[11],P=i[15],C=s[0],h=s[4],$=s[8],x=s[12],S=s[1],B=s[5],y=s[9],M=s[13],O=s[2],V=s[6],z=s[10],L=s[14],K=s[3],G=s[7],ee=s[11],J=s[15];return a[0]=r*C+o*S+f*O+c*K,a[4]=r*h+o*B+f*V+c*G,a[8]=r*$+o*y+f*z+c*ee,a[12]=r*x+o*M+f*L+c*J,a[1]=d*C+p*S+u*O+w*K,a[5]=d*h+p*B+u*V+w*G,a[9]=d*$+p*y+u*z+w*ee,a[13]=d*x+p*M+u*L+w*J,a[2]=D*C+g*S+U*O+l*K,a[6]=D*h+g*B+U*V+l*G,a[10]=D*$+g*y+U*z+l*ee,a[14]=D*x+g*M+U*L+l*J,a[3]=m*C+b*S+E*O+P*K,a[7]=m*h+b*B+E*V+P*G,a[11]=m*$+b*y+E*z+P*ee,a[15]=m*x+b*M+E*L+P*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],a=e[12],r=e[1],o=e[5],f=e[9],c=e[13],d=e[2],p=e[6],u=e[10],w=e[14],D=e[3],g=e[7],U=e[11],l=e[15],m=f*w-c*u,b=o*w-c*p,E=o*u-f*p,P=r*w-c*d,C=r*u-f*d,h=r*p-o*d;return t*(g*m-U*b+l*E)-i*(D*m-U*P+l*C)+s*(D*b-g*P+l*h)-a*(D*E-g*C+U*h)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],a=e[1],r=e[5],o=e[9],f=e[2],c=e[6],d=e[10];return t*(r*d-o*c)-i*(a*d-o*f)+s*(a*c-r*f)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],f=e[6],c=e[7],d=e[8],p=e[9],u=e[10],w=e[11],D=e[12],g=e[13],U=e[14],l=e[15],m=t*o-i*r,b=t*f-s*r,E=t*c-a*r,P=i*f-s*o,C=i*c-a*o,h=s*c-a*f,$=d*g-p*D,x=d*U-u*D,S=d*l-w*D,B=p*U-u*g,y=p*l-w*g,M=u*l-w*U,O=m*M-b*y+E*B+P*S-C*x+h*$;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/O;return e[0]=(o*M-f*y+c*B)*V,e[1]=(s*y-i*M-a*B)*V,e[2]=(g*h-U*C+l*P)*V,e[3]=(u*C-p*h-w*P)*V,e[4]=(f*S-r*M-c*x)*V,e[5]=(t*M-s*S+a*x)*V,e[6]=(U*E-D*h-l*b)*V,e[7]=(d*h-u*E+w*b)*V,e[8]=(r*y-o*S+c*$)*V,e[9]=(i*S-t*y-a*$)*V,e[10]=(D*C-g*E+l*m)*V,e[11]=(p*E-d*C-w*m)*V,e[12]=(o*x-r*B-f*$)*V,e[13]=(t*B-i*x+s*$)*V,e[14]=(g*b-D*P-U*m)*V,e[15]=(d*P-p*b+u*m)*V,this}scale(e){let t=this.elements,i=e.x,s=e.y,a=e.z;return t[0]*=i,t[4]*=s,t[8]*=a,t[1]*=i,t[5]*=s,t[9]*=a,t[2]*=i,t[6]*=s,t[10]*=a,t[3]*=i,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),a=1-i,r=e.x,o=e.y,f=e.z,c=a*r,d=a*o;return this.set(c*r+i,c*o-s*f,c*f+s*o,0,c*o+s*f,d*o+i,d*f-s*r,0,c*f-s*o,d*f+s*r,a*f*f+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,a,r){return this.set(1,i,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,a=t._x,r=t._y,o=t._z,f=t._w,c=a+a,d=r+r,p=o+o,u=a*c,w=a*d,D=a*p,g=r*d,U=r*p,l=o*p,m=f*c,b=f*d,E=f*p,P=i.x,C=i.y,h=i.z;return s[0]=(1-(g+l))*P,s[1]=(w+E)*P,s[2]=(D-b)*P,s[3]=0,s[4]=(w-E)*C,s[5]=(1-(u+l))*C,s[6]=(U+m)*C,s[7]=0,s[8]=(D+b)*h,s[9]=(U-m)*h,s[10]=(1-(u+g))*h,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let a=this.determinantAffine();if(a===0)return i.set(1,1,1),t.identity(),this;let r=vn.set(s[0],s[1],s[2]).length(),o=vn.set(s[4],s[5],s[6]).length(),f=vn.set(s[8],s[9],s[10]).length();a<0&&(r=-r),li.copy(this);let c=1/r,d=1/o,p=1/f;return li.elements[0]*=c,li.elements[1]*=c,li.elements[2]*=c,li.elements[4]*=d,li.elements[5]*=d,li.elements[6]*=d,li.elements[8]*=p,li.elements[9]*=p,li.elements[10]*=p,t.setFromRotationMatrix(li),i.x=r,i.y=o,i.z=f,this}makePerspective(e,t,i,s,a,r,o=si,f=!1){let c=this.elements,d=2*a/(t-e),p=2*a/(i-s),u=(t+e)/(t-e),w=(i+s)/(i-s),D,g;if(f)D=a/(r-a),g=r*a/(r-a);else if(o===si)D=-(r+a)/(r-a),g=-2*r*a/(r-a);else if(o===zn)D=-r/(r-a),g=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=p,c[9]=w,c[13]=0,c[2]=0,c[6]=0,c[10]=D,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,a,r,o=si,f=!1){let c=this.elements,d=2/(t-e),p=2/(i-s),u=-(t+e)/(t-e),w=-(i+s)/(i-s),D,g;if(f)D=1/(r-a),g=r/(r-a);else if(o===si)D=-2/(r-a),g=-(r+a)/(r-a);else if(o===zn)D=-1/(r-a),g=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=p,c[9]=0,c[13]=w,c[2]=0,c[6]=0,c[10]=D,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},vn=new H,li=new Ge,Vc=new H(0,0,0),Qc=new H(1,1,1),Xi=new H,ra=new H,Jt=new H,cf=new Ge,lf=new ri,pi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,a=s[0],r=s[4],o=s[8],f=s[1],c=s[5],d=s[9],p=s[2],u=s[6],w=s[10];switch(t){case"XYZ":this._y=Math.asin(je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,w),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,w),this._z=Math.atan2(f,c)):(this._y=Math.atan2(-p,a),this._z=0);break;case"ZXY":this._x=Math.asin(je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,w),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(f,a));break;case"ZYX":this._y=Math.asin(-je(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,w),this._z=Math.atan2(f,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(je(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-p,a)):(this._x=0,this._y=Math.atan2(o,w));break;case"XZY":this._z=Math.asin(-je(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-d,w),this._y=0);break;default:Re("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return cf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return lf.setFromEuler(this),this.setFromQuaternion(lf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pi.DEFAULT_ORDER="XYZ";var gs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Lc=0,hf=new H,Bn=new ri,vi=new Ge,oa=new H,ls=new H,Nc=new H,Hc=new ri,df=new H(1,0,0),uf=new H(0,1,0),Uf=new H(0,0,1),pf={type:"added"},Gc={type:"removed"},Mn={type:"childadded",child:null},Co={type:"childremoved",child:null},Po=!0,To=!0,Nt=class n extends Ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lc++}),this.uuid=ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new H,t=new pi,i=new ri,s=new H(1,1,1);function a(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ge},normalMatrix:{value:new Ne}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=Po,this.matrixWorldAutoUpdate=To,this.matrixWorldNeedsUpdate=!1,this.layers=new gs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Bn.setFromAxisAngle(e,t),this.quaternion.multiply(Bn),this}rotateOnWorldAxis(e,t){return Bn.setFromAxisAngle(e,t),this.quaternion.premultiply(Bn),this}rotateX(e){return this.rotateOnAxis(df,e)}rotateY(e){return this.rotateOnAxis(uf,e)}rotateZ(e){return this.rotateOnAxis(Uf,e)}translateOnAxis(e,t){return hf.copy(e).applyQuaternion(this.quaternion),this.position.add(hf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(df,e)}translateY(e){return this.translateOnAxis(uf,e)}translateZ(e){return this.translateOnAxis(Uf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?oa.copy(e):oa.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(ls,oa,this.up):vi.lookAt(oa,ls,this.up),this.quaternion.setFromRotationMatrix(vi),s&&(vi.extractRotation(s.matrixWorld),Bn.setFromRotationMatrix(vi),this.quaternion.premultiply(Bn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ie("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pf),Mn.child=e,this.dispatchEvent(Mn),Mn.child=null):Ie("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gc),Co.child=e,this.dispatchEvent(Co),Co.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pf),Mn.child=e,this.dispatchEvent(Mn),Mn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,e,Nc),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,Hc,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*i-a[8]*s,a[13]+=i-a[1]*t-a[5]*i-a[9]*s,a[14]+=s-a[2]*t-a[6]*i-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,f){return o[f.uuid]===void 0&&(o[f.uuid]=f.toJSON(e)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let f=o.shapes;if(Array.isArray(f))for(let c=0,d=f.length;c<d;c++){let p=f[c];a(e.shapes,p)}else a(e.shapes,f)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let f=0,c=this.material.length;f<c;f++)o.push(a(e.materials,this.material[f]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let f=this.animations[o];s.animations.push(a(e.animations,f))}}if(t){let o=r(e.geometries),f=r(e.materials),c=r(e.textures),d=r(e.images),p=r(e.shapes),u=r(e.skeletons),w=r(e.animations),D=r(e.nodes);o.length>0&&(i.geometries=o),f.length>0&&(i.materials=f),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),p.length>0&&(i.shapes=p),u.length>0&&(i.skeletons=u),w.length>0&&(i.animations=w),D.length>0&&(i.nodes=D)}return i.object=s,i;function r(o){let f=[];for(let c in o){let d=o[c];delete d.metadata,f.push(d)}return f}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Po}static set DEFAULT_MATRIX_AUTO_UPDATE(e){mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Po=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),To}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),To=e}};Nt.DEFAULT_UP=new H(0,1,0);var ai=class extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wc={type:"move"},Jn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ai,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ai,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ai,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,a=null,r=null,o=this._targetRay,f=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(let g of e.hand.values()){let U=t.getJointPose(g,i),l=this._getHandJoint(c,g);U!==null&&(l.matrix.fromArray(U.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,l.jointRadius=U.radius),l.visible=U!==null}let d=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],u=d.position.distanceTo(p.position),w=.02,D=.005;c.inputState.pinching&&u>w+D?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=w-D&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else f!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(f.matrix.fromArray(a.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,a.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(a.linearVelocity)):f.hasLinearVelocity=!1,a.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(a.angularVelocity)):f.hasAngularVelocity=!1,f.eventsEnabled&&f.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Wc)))}return o!==null&&(o.visible=s!==null),f!==null&&(f.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ai;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},A3={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},cn={h:0,s:0,l:0};function mo(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Fe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ke.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Ke.workingColorSpace){if(e=Mc(e,1),t=je(t,0,1),i=je(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,r=2*i-a;this.r=mo(r,a,e+1/3),this.g=mo(r,a,e),this.b=mo(r,a,e-1/3)}return Ke.colorSpaceToWorking(this,s),this}setStyle(e,t=Rt){function i(a){a!==void 0&&parseFloat(a)<1&&Re("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Re("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);Re("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rt){let i=A3[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Re("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fi(e.r),this.g=Fi(e.g),this.b=Fi(e.b),this}copyLinearToSRGB(e){return this.r=Gn(e.r),this.g=Gn(e.g),this.b=Gn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rt){return Ke.workingToColorSpace(Qt.copy(this),e),Math.round(je(Qt.r*255,0,255))*65536+Math.round(je(Qt.g*255,0,255))*256+Math.round(je(Qt.b*255,0,255))}getHexString(e=Rt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.workingToColorSpace(Qt.copy(this),t);let i=Qt.r,s=Qt.g,a=Qt.b,r=Math.max(i,s,a),o=Math.min(i,s,a),f,c,d=(o+r)/2;if(o===r)f=0,c=0;else{let p=r-o;switch(c=d<=.5?p/(r+o):p/(2-r-o),r){case i:f=(s-a)/p+(s<a?6:0);break;case s:f=(a-i)/p+2;break;case a:f=(i-s)/p+4;break}f/=6}return e.h=f,e.s=c,e.l=d,e}getRGB(e,t=Ke.workingColorSpace){return Ke.workingToColorSpace(Qt.copy(this),t),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e=Rt){Ke.workingToColorSpace(Qt.copy(this),e);let t=Qt.r,i=Qt.g,s=Qt.b;return e!==Rt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(hi),this.setHSL(hi.h+e,hi.s+t,hi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(hi),e.getHSL(cn),hi.s===0&&(hi.h=cn.h),cn.s===0&&(cn.h=hi.h);let i=Uo(hi.h,cn.h,t),s=Uo(hi.s,cn.s,t),a=Uo(hi.l,cn.l,t);return this.setHSL(i,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*s,this.g=a[1]*t+a[4]*i+a[7]*s,this.b=a[2]*t+a[5]*i+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qt=new Fe;Fe.NAMES=A3;var pn=class extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pi,this.environmentIntensity=1,this.environmentRotation=new pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},di=new H,Bi=new H,go=new H,Mi=new H,Rn=new H,yn=new H,wf=new H,Ao=new H,$o=new H,_o=new H,bo=new et,So=new et,xo=new et,As=class n{constructor(e=new H,t=new H,i=new H){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),di.subVectors(e,t),s.cross(di);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,i,s,a){di.subVectors(s,t),Bi.subVectors(i,t),go.subVectors(e,t);let r=di.dot(di),o=di.dot(Bi),f=di.dot(go),c=Bi.dot(Bi),d=Bi.dot(go),p=r*c-o*o;if(p===0)return a.set(0,0,0),null;let u=1/p,w=(c*f-o*d)*u,D=(r*d-o*f)*u;return a.set(1-w-D,D,w)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(e,t,i,s,a,r,o,f){return this.getBarycoord(e,t,i,s,Mi)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(a,Mi.x),f.addScaledVector(r,Mi.y),f.addScaledVector(o,Mi.z),f)}static getInterpolatedAttribute(e,t,i,s,a,r){return bo.setScalar(0),So.setScalar(0),xo.setScalar(0),bo.fromBufferAttribute(e,t),So.fromBufferAttribute(e,i),xo.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(bo,a.x),r.addScaledVector(So,a.y),r.addScaledVector(xo,a.z),r}static isFrontFacing(e,t,i,s){return di.subVectors(i,t),Bi.subVectors(e,t),di.cross(Bi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return di.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),di.cross(Bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,a=this.c,r,o;Rn.subVectors(s,i),yn.subVectors(a,i),Ao.subVectors(e,i);let f=Rn.dot(Ao),c=yn.dot(Ao);if(f<=0&&c<=0)return t.copy(i);$o.subVectors(e,s);let d=Rn.dot($o),p=yn.dot($o);if(d>=0&&p<=d)return t.copy(s);let u=f*p-d*c;if(u<=0&&f>=0&&d<=0&&f-d>0)return r=f/(f-d),t.copy(i).addScaledVector(Rn,r);_o.subVectors(e,a);let w=Rn.dot(_o),D=yn.dot(_o);if(D>=0&&w<=D)return t.copy(a);let g=w*c-f*D;if(g<=0&&c>=0&&D<=0)return o=c/(c-D),t.copy(i).addScaledVector(yn,o);let U=d*D-w*p;if(U<=0&&p-d>=0&&w-D>=0)return wf.subVectors(a,s),o=(p-d)/(p-d+(w-D)),t.copy(s).addScaledVector(wf,o);let l=1/(U+g+u);return r=g*l,o=u*l,t.copy(i).addScaledVector(Rn,r).addScaledVector(yn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},wi=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,ui):ui.fromBufferAttribute(a,r),ui.applyMatrix4(e.matrixWorld),this.expandByPoint(ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),fa.copy(i.boundingBox)),fa.applyMatrix4(e.matrixWorld),this.union(fa)}let s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ui),ui.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(hs),ca.subVectors(this.max,hs),Fn.subVectors(e.a,hs),On.subVectors(e.b,hs),In.subVectors(e.c,hs),!vo(Xc,Fn,On,In,ca)))return!1;zi.subVectors(On,Fn),Yi.subVectors(In,On),ln.subVectors(Fn,In);let t=[0,-zi.z,zi.y,0,-Yi.z,Yi.y,0,-ln.z,ln.y,zi.z,0,-zi.x,Yi.z,0,-Yi.x,ln.z,0,-ln.x,-zi.y,zi.x,0,-Yi.y,Yi.x,0,-ln.y,ln.x,0];return vo(t,Fn,On,In,ca)?(la.crossVectors(zi,Yi),t=[la.x,la.y,la.z],vo(t,Fn,On,In,ca)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ri=[new H,new H,new H,new H,new H,new H,new H,new H],ui=new H,fa=new wi,Fn=new H,On=new H,In=new H,zi=new H,Yi=new H,ln=new H,hs=new H,ca=new H,la=new H,hn=new H,Xc=[1,0,0,0,1,0,0,0,1];function vo(n,e,t,i,s){for(let a=0,r=n.length-3;a<=r;a+=3){hn.fromArray(n,a);let o=s.x*Math.abs(hn.x)+s.y*Math.abs(hn.y)+s.z*Math.abs(hn.z),f=e.dot(hn),c=t.dot(hn),d=i.dot(hn);if(Math.max(-Math.max(f,c,d),Math.min(f,c,d))>o)return!1}return!0}var gt=new H,ha=new Ve,zc=0,yt=class extends Ai{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zc++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=C3,this.updateRanges=[],this.gpuType=Yt,this.version=0,this._normalizationScale=e!==void 0?P0(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ha.fromBufferAttribute(this,t),ha.applyMatrix3(e),this.setXY(t,ha.x,ha.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)gt.fromBufferAttribute(this,t),gt.applyMatrix3(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)gt.fromBufferAttribute(this,t),gt.applyMatrix4(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)gt.fromBufferAttribute(this,t),gt.applyNormalMatrix(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)gt.fromBufferAttribute(this,t),gt.transformDirection(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Rc(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):yc(e,this.array)}};var $s=class extends yt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var _s=class extends yt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ut=class extends yt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Yc=new wi,ds=new H,Bo=new H,Zt=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Yc.setFromPoints(e).getCenter(i);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ds.subVectors(e,this.center);let t=ds.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ds,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ds.copy(e.center).add(Bo)),this.expandByPoint(ds.copy(e.center).sub(Bo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Jc=0,ii=new Ge,Mo=new Nt,Vn=new H,qt=new wi,us=new wi,Pi=new H,da=new H,ua=new H,Tt=class n extends Ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jc++}),this.uuid=ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xc(e)?_s:$s)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new Ne().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ii.makeRotationFromQuaternion(e),this.applyMatrix4(ii),this}rotateX(e){return ii.makeRotationX(e),this.applyMatrix4(ii),this}rotateY(e){return ii.makeRotationY(e),this.applyMatrix4(ii),this}rotateZ(e){return ii.makeRotationZ(e),this.applyMatrix4(ii),this}translate(e,t,i){return ii.makeTranslation(e,t,i),this.applyMatrix4(ii),this}scale(e,t,i){return ii.makeScale(e,t,i),this.applyMatrix4(ii),this}lookAt(e){return Mo.lookAt(e),Mo.updateMatrix(),this.applyMatrix4(Mo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vn).negate(),this.translate(Vn.x,Vn.y,Vn.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,a=e.length;s<a;s++){let r=e[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Ut(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let a=e[s];t.setXYZ(s,a.x,a.y,a.z||0)}e.length>t.count&&Re("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ie("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let a=t[i];qt.setFromBufferAttribute(a),this.morphTargetsRelative?(da.addVectors(this.boundingBox.min,qt.min),ua.addVectors(this.boundingBox.max,qt.max),this.boundingBox.expandByPoint(da),this.boundingBox.expandByPoint(ua)):(this.boundingBox.expandByPoint(qt.min),this.boundingBox.expandByPoint(qt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ie('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ie("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let i=this.boundingSphere.center;if(qt.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){let o=t[a];us.setFromBufferAttribute(o),this.morphTargetsRelative?(da.addVectors(qt.min,us.min),ua.addVectors(qt.max,us.max),qt.expandByPoint(da),qt.expandByPoint(ua)):(qt.expandByPoint(us.min),qt.expandByPoint(us.max))}qt.getCenter(i);let s=0;for(let a=0,r=e.count;a<r;a++)Pi.fromBufferAttribute(e,a),s=Math.max(s,i.distanceToSquared(Pi));if(t)for(let a=0,r=t.length;a<r;a++){let o=t[a],f=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Pi.fromBufferAttribute(o,c),f&&(Vn.fromBufferAttribute(e,c),Pi.add(Vn)),s=Math.max(s,i.distanceToSquared(Pi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ie('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ie("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,a=t.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new yt(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));let o=[],f=[],c=new Uint8Array(i.count);for(let x=0;x<i.count;x++)o[x]=new H,f[x]=new H;let d=new H,p=new H,u=new H,w=new Ve,D=new Ve,g=new Ve,U=new H,l=new H;function m(x,S,B){c[x]=c[S]=c[B]=1,d.fromBufferAttribute(i,x),p.fromBufferAttribute(i,S),u.fromBufferAttribute(i,B),w.fromBufferAttribute(a,x),D.fromBufferAttribute(a,S),g.fromBufferAttribute(a,B),p.sub(d),u.sub(d),D.sub(w),g.sub(w);let y=1/(D.x*g.y-g.x*D.y);isFinite(y)&&(U.copy(p).multiplyScalar(g.y).addScaledVector(u,-D.y).multiplyScalar(y),l.copy(u).multiplyScalar(D.x).addScaledVector(p,-g.x).multiplyScalar(y),o[x].add(U),o[S].add(U),o[B].add(U),f[x].add(l),f[S].add(l),f[B].add(l))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let x=0,S=b.length;x<S;++x){let B=b[x],y=B.start,M=B.count;for(let O=y,V=Math.min(e.count,y+M);O<V;O+=3)m(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let E=new H,P=new H,C=new H,h=new H;function $(x){C.fromBufferAttribute(s,x),h.copy(C);let S=o[x];E.copy(S),E.sub(C.multiplyScalar(C.dot(S))).normalize(),E.lengthSq()===0&&(Math.abs(h.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(h,E).normalize()),P.crossVectors(h,S);let y=P.dot(f[x])<0?-1:1;r.setXYZW(x,E.x,E.y,E.z,y)}for(let x=0,S=i.count;x<S;++x)c[x]&&$(x);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new yt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,w=i.count;u<w;u++)i.setXYZ(u,0,0,0);let s=new H,a=new H,r=new H,o=new H,f=new H,c=new H,d=new H,p=new H;if(e)for(let u=0,w=e.count;u<w;u+=3){let D=e.getX(u+0),g=e.getX(u+1),U=e.getX(u+2);s.fromBufferAttribute(t,D),a.fromBufferAttribute(t,g),r.fromBufferAttribute(t,U),d.subVectors(r,a),p.subVectors(s,a),d.cross(p),o.fromBufferAttribute(i,D),f.fromBufferAttribute(i,g),c.fromBufferAttribute(i,U),o.add(d),f.add(d),c.add(d),i.setXYZ(D,o.x,o.y,o.z),i.setXYZ(g,f.x,f.y,f.z),i.setXYZ(U,c.x,c.y,c.z)}else for(let u=0,w=t.count;u<w;u+=3)s.fromBufferAttribute(t,u+0),a.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),d.subVectors(r,a),p.subVectors(s,a),d.cross(p),i.setXYZ(u+0,d.x,d.y,d.z),i.setXYZ(u+1,d.x,d.y,d.z),i.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Pi.fromBufferAttribute(e,t),Pi.normalize(),e.setXYZ(t,Pi.x,Pi.y,Pi.z)}toNonIndexed(){function e(o,f){let c=o.array,d=o.itemSize,p=o.normalized,u=new c.constructor(f.length*d),w=0,D=0;for(let g=0,U=f.length;g<U;g++){o.isInterleavedBufferAttribute?w=f[g]*o.data.stride+o.offset:w=f[g]*d;for(let l=0;l<d;l++)u[D++]=c[w++]}return new yt(u,d,p)}if(this.index===null)return Re("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let f=s[o],c=e(f,i);t.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let f=[],c=a[o];for(let d=0,p=c.length;d<p;d++){let u=c[d],w=e(u,i);f.push(w)}t.morphAttributes[o]=f}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,f=r.length;o<f;o++){let c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let f=this.parameters;for(let c in f)f[c]!==void 0&&(e[c]=f[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let f in i){let c=i[f];e.data.attributes[f]=c.toJSON(e.data)}let s={},a=!1;for(let f in this.morphAttributes){let c=this.morphAttributes[f],d=[];for(let p=0,u=c.length;p<u;p++){let w=c[p];d.push(w.toJSON(e.data))}d.length>0&&(s[f]=d,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let d=s[c];this.setAttribute(c,d.clone(t))}let a=e.morphAttributes;for(let c in a){let d=[],p=a[c];for(let u=0,w=p.length;u<w;u++)d.push(p[u].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let c=0,d=r.length;c<d;c++){let p=r[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let f=e.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ro=new H,qc=new H,kc=new Ne,Ui=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Ro.subVectors(i,t).cross(qc.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Ro),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(s,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||kc.getNormalMatrix(e),s=this.coplanarPoint(Ro).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Zc=0,Oi=class extends Ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zc++}),this.uuid=ns(),this.name="",this.type="Material",this.blending=ts,this.side=en,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ko,this.blendDst=jo,this.blendEquation=mn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=Wn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=u3,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oa,this.stencilZFail=Oa,this.stencilZPass=Oa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Re(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Re(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){let r=[];for(let o in a){let f=a[o];delete f.metadata,r.push(f)}return r}if(t){let a=s(e.textures),r=s(e.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Fe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ui().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ve().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ve().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var yi=new H,yo=new H,Ua=new H,pa=new H,qn=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=yi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(yi.copy(this.origin).addScaledVector(this.direction,t),yi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){yo.copy(e).add(t).multiplyScalar(.5),Ua.copy(t).sub(e).normalize(),pa.copy(this.origin).sub(yo);let a=e.distanceTo(t)*.5,r=-this.direction.dot(Ua),o=pa.dot(this.direction),f=-pa.dot(Ua),c=pa.lengthSq(),d=Math.abs(1-r*r),p,u,w,D;if(d>0)if(p=r*f-o,u=r*o-f,D=a*d,p>=0)if(u>=-D)if(u<=D){let g=1/d;p*=g,u*=g,w=p*(p+r*u+2*o)+u*(r*p+u+2*f)+c}else u=a,p=Math.max(0,-(r*u+o)),w=-p*p+u*(u+2*f)+c;else u=-a,p=Math.max(0,-(r*u+o)),w=-p*p+u*(u+2*f)+c;else u<=-D?(p=Math.max(0,-(-r*a+o)),u=p>0?-a:Math.min(Math.max(-a,-f),a),w=-p*p+u*(u+2*f)+c):u<=D?(p=0,u=Math.min(Math.max(-a,-f),a),w=u*(u+2*f)+c):(p=Math.max(0,-(r*a+o)),u=p>0?a:Math.min(Math.max(-a,-f),a),w=-p*p+u*(u+2*f)+c);else u=r>0?-a:a,p=Math.max(0,-(r*u+o)),w=-p*p+u*(u+2*f)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(yo).addScaledVector(Ua,u),w}intersectSphere(e,t){if(e.radius<0)return null;yi.subVectors(e.center,this.origin);let i=yi.dot(this.direction),s=yi.dot(yi)-i*i,a=e.radius*e.radius;if(s>a)return null;let r=Math.sqrt(a-s),o=i-r,f=i+r;return f<0?null:o<0?this.at(f,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,a,r,o,f,c=1/this.direction.x,d=1/this.direction.y,p=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),d>=0?(a=(e.min.y-u.y)*d,r=(e.max.y-u.y)*d):(a=(e.max.y-u.y)*d,r=(e.min.y-u.y)*d),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),p>=0?(o=(e.min.z-u.z)*p,f=(e.max.z-u.z)*p):(o=(e.max.z-u.z)*p,f=(e.min.z-u.z)*p),i>f||o>s)||((o>i||i!==i)&&(i=o),(f<s||s!==s)&&(s=f),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,yi)!==null}intersectTriangle(e,t,i,s,a){let r=this.origin,o=this.direction,f=o.x,c=o.y,d=o.z,p=e.x-r.x,u=e.y-r.y,w=e.z-r.z,D=t.x-r.x,g=t.y-r.y,U=t.z-r.z,l=i.x-r.x,m=i.y-r.y,b=i.z-r.z,E=Math.abs(f),P=Math.abs(c),C=Math.abs(d),h,$,x,S,B,y,M,O,V,z,L,K;if(E>=P&&E>=C?(x=f,y=p,V=D,K=l,f>=0?(h=c,$=d,S=u,B=w,M=g,O=U,z=m,L=b):(h=d,$=c,S=w,B=u,M=U,O=g,z=b,L=m)):P>=C?(x=c,y=u,V=g,K=m,c>=0?(h=d,$=f,S=w,B=p,M=U,O=D,z=b,L=l):(h=f,$=d,S=p,B=w,M=D,O=U,z=l,L=b)):(x=d,y=w,V=U,K=b,d>=0?(h=f,$=c,S=p,B=u,M=D,O=g,z=l,L=m):(h=c,$=f,S=u,B=p,M=g,O=D,z=m,L=l)),x===0)return null;let G=h/x,ee=$/x,J=1/x,re=S-G*y,pe=B-ee*y,W=M-G*V,te=O-ee*V,ce=z-G*K,De=L-ee*K,ne=ce*te-De*W,Ae=re*De-pe*ce,ye=W*pe-te*re;if(s){if(ne<0||Ae<0||ye<0)return null}else if((ne<0||Ae<0||ye<0)&&(ne>0||Ae>0||ye>0))return null;let we=ne+Ae+ye;if(we===0)return null;let $e=J*(ne*y+Ae*V+ye*K);return(we>0?$e<0:$e>0)?null:this.at($e/we,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wn=class extends Oi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=e0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Df=new Ge,dn=new qn,wa=new Zt,Ef=new H,Da=new H,Ea=new H,Ca=new H,Cf=new H,Pf=new H,Tf=new H,Pa=new Ve,Ta=new Ve,ma=new Ve,Fo=new et,ga=new et,mf=new H,Aa=new H,Mt=class extends Nt{constructor(e=new Tt,t=new wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,a=s.attributes[e],r=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(a,t);let f=this.morphTargetInfluences;if(r&&f){ga.setScalar(0);for(let c=0,d=r.length;c<d;c++){let p=f[c];p!==0&&(Fo.fromBufferAttribute(r[c],t),o?ga.addScaledVector(Fo,p):ga.addScaledVector(Fo.sub(i),p))}i.add(ga)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),wa.copy(i.boundingSphere),wa.applyMatrix4(a),dn.copy(e.ray).recast(e.near),!(wa.containsPoint(dn.origin)===!1&&(dn.intersectSphere(wa,Ef)===null||dn.origin.distanceToSquared(Ef)>(e.far-e.near)**2))&&(Df.copy(a).invert(),dn.copy(e.ray).applyMatrix4(Df),!(i.boundingBox!==null&&dn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,dn)))}_computeIntersections(e,t,i){let s,a=this.geometry,r=this.material,o=a.index,f=a.attributes.position,c=a.attributes.uv,d=a.attributes.uv1,p=a.attributes.normal,u=a.groups,w=a.drawRange;if(o!==null)if(Array.isArray(r))for(let D=0,g=u.length;D<g;D++){let U=u[D],l=r[U.materialIndex],m=Math.max(U.start,w.start),b=Math.min(o.count,Math.min(U.start+U.count,w.start+w.count));for(let E=m,P=b;E<P;E+=3){let C=o.getX(E),h=o.getX(E+1),$=o.getX(E+2);s=$a(this,l,e,i,c,d,p,C,h,$),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=U.materialIndex,t.push(s))}}else{let D=Math.max(0,w.start),g=Math.min(o.count,w.start+w.count);for(let U=D,l=g;U<l;U+=3){let m=o.getX(U),b=o.getX(U+1),E=o.getX(U+2);s=$a(this,r,e,i,c,d,p,m,b,E),s&&(s.faceIndex=Math.floor(U/3),t.push(s))}}else if(f!==void 0)if(Array.isArray(r))for(let D=0,g=u.length;D<g;D++){let U=u[D],l=r[U.materialIndex],m=Math.max(U.start,w.start),b=Math.min(f.count,Math.min(U.start+U.count,w.start+w.count));for(let E=m,P=b;E<P;E+=3){let C=E,h=E+1,$=E+2;s=$a(this,l,e,i,c,d,p,C,h,$),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=U.materialIndex,t.push(s))}}else{let D=Math.max(0,w.start),g=Math.min(f.count,w.start+w.count);for(let U=D,l=g;U<l;U+=3){let m=U,b=U+1,E=U+2;s=$a(this,r,e,i,c,d,p,m,b,E),s&&(s.faceIndex=Math.floor(U/3),t.push(s))}}}};function Kc(n,e,t,i,s,a,r,o){let f;if(e.side===Wt?f=i.intersectTriangle(r,a,s,!0,o):f=i.intersectTriangle(s,a,r,e.side===en,o),f===null)return null;Aa.copy(o),Aa.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Aa);return c<t.near||c>t.far?null:{distance:c,point:Aa.clone(),object:n}}function $a(n,e,t,i,s,a,r,o,f,c){n.getVertexAttribute("position",o,Da),n.getVertexAttribute("position",f,Ea),n.getVertexAttribute("position",c,Ca);let d=Kc(n,e,t,i,Da,Ea,Ca,mf);if(d){let p=new H;As.getBarycoord(mf,Da,Ea,Ca,p),s&&(n.getVertexAttribute("uv",o,Pa),n.getVertexAttribute("uv",f,Ta),n.getVertexAttribute("uv",c,ma),d.uv=new Ve().addScaledVector(Pa,p.x).addScaledVector(Ta,p.y).addScaledVector(ma,p.z)),a&&(n.getVertexAttribute("uv1",o,Pa),n.getVertexAttribute("uv1",f,Ta),n.getVertexAttribute("uv1",c,ma),d.uv1=new Ve().addScaledVector(Pa,p.x).addScaledVector(Ta,p.y).addScaledVector(ma,p.z)),r&&(n.getVertexAttribute("normal",o,Cf),n.getVertexAttribute("normal",f,Pf),n.getVertexAttribute("normal",c,Tf),d.normal=new H().addScaledVector(Cf,p.x).addScaledVector(Pf,p.y).addScaledVector(Tf,p.z),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let u={a:o,b:f,c,normal:new H,materialIndex:0};As.getNormal(Da,Ea,Ca,u.normal),d.face=u,d.barycoord=p}return d}var Us=new et,gf=new et,Af=new et,$f=new et,ps=new et,_a=new H,Oo=new Zt,_f=new Ge,Io=new qn,bs=class extends Mt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Qo,this.bindMatrix=new Ge,this.bindMatrixInverse=new Ge,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new wi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,_a),this.boundingBox.expandByPoint(_a)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Zt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,_a),this.boundingSphere.expandByPoint(_a)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Oo.copy(this.boundingSphere),Oo.applyMatrix4(s),e.ray.intersectsSphere(Oo)!==!1&&(_f.copy(s).invert(),Io.copy(e.ray).applyMatrix4(_f),!(this.boundingBox!==null&&Io.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Io)))}getVertexAttribute(e,t,i){return super.getVertexAttribute(e,t,i),e==="position"?this.applyBoneTransform(t,i):(e==="normal"||e==="tangent")&&(ps.set(i.x,i.y,i.z,0),this.applyBoneTransform(t,ps),i.x=ps.x,i.y=ps.y,i.z=ps.z),i}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new et,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Qo?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===c3?this.bindMatrixInverse.copy(this.bindMatrix).invert():Re("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;gf.fromBufferAttribute(s.attributes.skinIndex,e),Af.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Us.copy(t),t.set(0,0,0,0)):(Us.set(t.x,t.y,t.z,1),t.set(0,0,0)),Us.applyMatrix4(this.bindMatrix);for(let a=0;a<4;a++){let r=Af.getComponent(a);if(r!==0){let o=gf.getComponent(a);$f.copy(Us).applyMatrix4(i.boneInverses[o]).applyMatrix4(i.bones[o].matrixWorld),t.addScaledVector($f,r)}}return t.isVector4&&(t.w=Us.w),t.applyMatrix4(this.bindMatrixInverse)}},kn=class extends Nt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Zn=class extends At{constructor(e=null,t=1,i=1,s,a,r,o,f,c=pt,d=pt,p,u){super(null,r,o,f,c,d,s,a,p,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bf=new Ge,jc=new Ge,Ss=class n{constructor(e=[],t=[]){this.uuid=ns(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Re("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Ge)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ge;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let a=0,r=e.length;a<r;a++){let o=e[a]?e[a].matrixWorld:jc;bf.multiplyMatrices(o,t[a]),bf.toArray(i,a*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Zn(t,e,e,oi,Yt);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let a=e.bones[i],r=t[a];r===void 0&&(Re("Skeleton: No bone found with UUID:",a),r=new kn),this.bones.push(r),this.boneInverses.push(new Ge().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,a=t.length;s<a;s++){let r=t[s];e.bones.push(r.uuid);let o=i[s];e.boneInverses.push(o.toArray())}return e}},xs=class extends yt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Qn=new Ge,Sf=new Ge,ba=[],xf=new wi,el=new Ge,ws=new Mt,Ds=new Zt,vs=class extends Mt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new xs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,el)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new wi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Qn),xf.copy(e.boundingBox).applyMatrix4(Qn),this.boundingBox.union(xf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Qn),Ds.copy(e.boundingSphere).applyMatrix4(Qn),this.boundingSphere.union(Ds)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,a=i.length+1,r=e*a+1;for(let o=0;o<i.length;o++)i[o]=s[r+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(ws.geometry=this.geometry,ws.material=this.material,ws.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ds.copy(this.boundingSphere),Ds.applyMatrix4(i),e.ray.intersectsSphere(Ds)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,Qn),Sf.multiplyMatrices(i,Qn),ws.matrixWorld=Sf,ws.raycast(e,ba);for(let r=0,o=ba.length;r<o;r++){let f=ba[r];f.instanceId=a,f.object=this,t.push(f)}ba.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new xs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Zn(new Float32Array(s*this.count),s,this.count,wr,Yt));let a=this.morphTexture.source.data.data,r=0;for(let c=0;c<i.length;c++)r+=i[c];let o=this.geometry.morphTargetsRelative?1:1-r,f=s*e;return a[f]=o,a.set(i,f+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},un=new Zt,tl=new Ve(.5,.5),Sa=new H,qi=class{constructor(e=new Ui,t=new Ui,i=new Ui,s=new Ui,a=new Ui,r=new Ui){this.planes=[e,t,i,s,a,r]}set(e,t,i,s,a,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=si,i=!1){let s=this.planes,a=e.elements,r=a[0],o=a[1],f=a[2],c=a[3],d=a[4],p=a[5],u=a[6],w=a[7],D=a[8],g=a[9],U=a[10],l=a[11],m=a[12],b=a[13],E=a[14],P=a[15];if(s[0].setComponents(c-r,w-d,l-D,P-m).normalize(),s[1].setComponents(c+r,w+d,l+D,P+m).normalize(),s[2].setComponents(c+o,w+p,l+g,P+b).normalize(),s[3].setComponents(c-o,w-p,l-g,P-b).normalize(),i)s[4].setComponents(f,u,U,E).normalize(),s[5].setComponents(c-f,w-u,l-U,P-E).normalize();else if(s[4].setComponents(c-f,w-u,l-U,P-E).normalize(),t===si)s[5].setComponents(c+f,w+u,l+U,P+E).normalize();else if(t===zn)s[5].setComponents(f,u,U,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),un.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),un.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(un)}intersectsSprite(e){un.center.set(0,0,0);let t=tl.distanceTo(e.center);return un.radius=.7071067811865476+t,un.applyMatrix4(e.matrixWorld),this.intersectsSphere(un)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Sa.x=s.normal.x>0?e.max.x:e.min.x,Sa.y=s.normal.y>0?e.max.y:e.min.y,Sa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Sa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},vf=new Ge,ka=class n{constructor(){this.coordinateSystem=si,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let a=t[s];vf.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[s]===void 0&&(i[s]=new qi),i[s].setFromProjectionMatrix(vf,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new qi),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Za=class extends Oi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Bf=new Ge,Wo=new qn,xa=new Zt,va=new H,Dn=class extends Nt{constructor(e=new Tt,t=new Za){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,a=e.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),xa.copy(i.boundingSphere),xa.applyMatrix4(s),xa.radius+=a,e.ray.intersectsSphere(xa)===!1)return;Bf.copy(s).invert(),Wo.copy(e.ray).applyMatrix4(Bf);let o=a/s.getMaxScaleOnAxis(),f=o*o,c=i.index,p=i.attributes.position;if(c!==null){let u=Math.max(0,r.start),w=Math.min(c.count,r.start+r.count);for(let D=u,g=w;D<g;D++){let U=c.getX(D);va.fromBufferAttribute(p,U),Mf(va,U,f,s,e,t,this)}}else{let u=Math.max(0,r.start),w=Math.min(p.count,r.start+r.count);for(let D=u,g=w;D<g;D++)va.fromBufferAttribute(p,D),Mf(va,D,f,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}};function Mf(n,e,t,i,s,a,r){let o=Wo.distanceSqToPoint(n);if(o<t){let f=new H;Wo.closestPointToPoint(n,f),f.applyMatrix4(i);let c=s.ray.origin.distanceTo(f);if(c<s.near||c>s.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:f,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}var Bs=class extends At{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=pt,this.minFilter=pt,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new Un(Object.assign({},e.image)),this}};var Ms=class extends At{constructor(e=[],t=Ni,i,s,a,r,o,f,c,d){super(e,t,i,s,a,r,o,f,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},En=class extends At{constructor(e,t,i,s,a,r,o,f,c){super(e,t,i,s,a,r,o,f,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ii=class extends At{constructor(e,t,i=Di,s,a,r,o=pt,f=pt,c,d=gi,p=1){if(d!==gi&&d!==_i)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:p};super(u,s,a,r,o,f,d,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Un(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Rs=class extends Ii{constructor(e,t=Di,i=Ni,s,a,r=pt,o=pt,f,c=gi){let d={width:e,height:e,depth:1},p=[d,d,d,d,d,d];super(e,e,t,i,s,a,r,o,f,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ys=class extends At{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ki=class n extends Tt{constructor(e=1,t=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};let o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);let f=[],c=[],d=[],p=[],u=0,w=0;D("z","y","x",-1,-1,i,t,e,r,a,0),D("z","y","x",1,-1,i,t,-e,r,a,1),D("x","z","y",1,1,e,i,t,s,r,2),D("x","z","y",1,-1,e,i,-t,s,r,3),D("x","y","z",1,-1,e,t,i,s,a,4),D("x","y","z",-1,-1,e,t,-i,s,a,5),this.setIndex(f),this.setAttribute("position",new Ut(c,3)),this.setAttribute("normal",new Ut(d,3)),this.setAttribute("uv",new Ut(p,2));function D(g,U,l,m,b,E,P,C,h,$,x){let S=E/h,B=P/$,y=E/2,M=P/2,O=C/2,V=h+1,z=$+1,L=0,K=0,G=new H;for(let ee=0;ee<z;ee++){let J=ee*B-M;for(let re=0;re<V;re++){let pe=re*S-y;G[g]=pe*m,G[U]=J*b,G[l]=O,c.push(G.x,G.y,G.z),G[g]=0,G[U]=0,G[l]=C>0?1:-1,d.push(G.x,G.y,G.z),p.push(re/h),p.push(1-ee/$),L+=1}}for(let ee=0;ee<$;ee++)for(let J=0;J<h;J++){let re=u+J+V*ee,pe=u+J+V*(ee+1),W=u+(J+1)+V*(ee+1),te=u+(J+1)+V*ee;f.push(re,pe,te),f.push(pe,W,te),K+=6}o.addGroup(w,K,x),w+=K,u+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Fs=class n extends Tt{constructor(e=1,t=1,i=1,s=32,a=1,r=!1,o=0,f=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:f};let c=this;s=Math.floor(s),a=Math.floor(a);let d=[],p=[],u=[],w=[],D=0,g=[],U=i/2,l=0;m(),r===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(d),this.setAttribute("position",new Ut(p,3)),this.setAttribute("normal",new Ut(u,3)),this.setAttribute("uv",new Ut(w,2));function m(){let E=new H,P=new H,C=0,h=(t-e)/i;for(let $=0;$<=a;$++){let x=[],S=$/a,B=S*(t-e)+e;for(let y=0;y<=s;y++){let M=y/s,O=M*f+o,V=Math.sin(O),z=Math.cos(O);P.x=B*V,P.y=-S*i+U,P.z=B*z,p.push(P.x,P.y,P.z),E.set(V,h,z).normalize(),u.push(E.x,E.y,E.z),w.push(M,1-S),x.push(D++)}g.push(x)}for(let $=0;$<s;$++)for(let x=0;x<a;x++){let S=g[x][$],B=g[x+1][$],y=g[x+1][$+1],M=g[x][$+1];(e>0||x!==0)&&(d.push(S,B,M),C+=3),(t>0||x!==a-1)&&(d.push(B,y,M),C+=3)}c.addGroup(l,C,0),l+=C}function b(E){let P=D,C=new Ve,h=new H,$=0,x=E===!0?e:t,S=E===!0?1:-1;for(let y=1;y<=s;y++)p.push(0,U*S,0),u.push(0,S,0),w.push(.5,.5),D++;let B=D;for(let y=0;y<=s;y++){let O=y/s*f+o,V=Math.cos(O),z=Math.sin(O);h.x=x*z,h.y=U*S,h.z=x*V,p.push(h.x,h.y,h.z),u.push(0,S,0),C.x=V*.5+.5,C.y=z*.5*S+.5,w.push(C.x,C.y),D++}for(let y=0;y<s;y++){let M=P+y,O=B+y;E===!0?d.push(O,O+1,M):d.push(O+1,O,M),$+=3}c.addGroup(l,$,E===!0?1:2),l+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Vi=class n extends Tt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let a=e/2,r=t/2,o=Math.floor(i),f=Math.floor(s),c=o+1,d=f+1,p=e/o,u=t/f,w=[],D=[],g=[],U=[];for(let l=0;l<d;l++){let m=l*u-r;for(let b=0;b<c;b++){let E=b*p-a;D.push(E,-m,0),g.push(0,0,1),U.push(b/o),U.push(1-l/f)}}for(let l=0;l<f;l++)for(let m=0;m<o;m++){let b=m+c*l,E=m+c*(l+1),P=m+1+c*(l+1),C=m+1+c*l;w.push(b,E,C),w.push(E,P,C)}this.setIndex(w),this.setAttribute("position",new Ut(D,3)),this.setAttribute("normal",new Ut(g,3)),this.setAttribute("uv",new Ut(U,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Os=class n extends Tt{constructor(e=1,t=32,i=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let f=Math.min(r+o,Math.PI),c=0,d=[],p=new H,u=new H,w=[],D=[],g=[],U=[];for(let l=0;l<=i;l++){let m=[],b=l/i,E=r+b*o,P=e*Math.cos(E),C=Math.sqrt(e*e-P*P),h=0;l===0&&r===0?h=.5/t:l===i&&f===Math.PI&&(h=-.5/t);for(let $=0;$<=t;$++){let x=$/t,S=s+x*a;p.x=-C*Math.cos(S),p.y=P,p.z=C*Math.sin(S),D.push(p.x,p.y,p.z),u.copy(p).normalize(),g.push(u.x,u.y,u.z),U.push(x+h,1-b),m.push(c++)}d.push(m)}for(let l=0;l<i;l++)for(let m=0;m<t;m++){let b=d[l][m+1],E=d[l][m],P=d[l+1][m],C=d[l+1][m+1];(l!==0||r>0)&&w.push(b,E,C),(l!==i-1||f<Math.PI)&&w.push(E,P,C)}this.setIndex(w),this.setAttribute("position",new Ut(D,3)),this.setAttribute("normal",new Ut(g,3)),this.setAttribute("uv",new Ut(U,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Is=class n extends Tt{constructor(e=1,t=.4,i=12,s=48,a=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:a,thetaStart:r,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let f=[],c=[],d=[],p=[],u=new H,w=new H,D=new H;for(let g=0;g<=i;g++){let U=r+g/i*o;for(let l=0;l<=s;l++){let m=l/s*a;w.x=(e+t*Math.cos(U))*Math.cos(m),w.y=(e+t*Math.cos(U))*Math.sin(m),w.z=t*Math.sin(U),c.push(w.x,w.y,w.z),u.x=e*Math.cos(m),u.y=e*Math.sin(m),D.subVectors(w,u).normalize(),d.push(D.x,D.y,D.z),p.push(l/s),p.push(g/i)}}for(let g=1;g<=i;g++)for(let U=1;U<=s;U++){let l=(s+1)*g+U-1,m=(s+1)*(g-1)+U-1,b=(s+1)*(g-1)+U,E=(s+1)*g+U;f.push(l,m,E),f.push(m,b,E)}this.setIndex(f),this.setAttribute("position",new Ut(c,3)),this.setAttribute("normal",new Ut(d,3)),this.setAttribute("uv",new Ut(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function _n(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Rf(s))s.isRenderTargetTexture?(Re("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Rf(s[0])){let a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();e[t][i]=a}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Ht(n){let e={};for(let t=0;t<n.length;t++){let i=_n(n[t]);for(let s in i)e[s]=i[s]}return e}function Rf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function il(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function T0(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}var $3={clone:_n,merge:Ht},nl=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sl=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bt=class extends Oi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nl,this.fragmentShader=sl,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_n(e.uniforms),this.uniformsGroups=il(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Fe().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ve().fromArray(s.value);break;case"v3":this.uniforms[i].value=new H().fromArray(s.value);break;case"v4":this.uniforms[i].value=new et().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ne().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ge().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ka=class extends bt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Qi=class extends Oi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kr,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ja=class extends Oi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=h3,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},er=class extends Oi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ln(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ba(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Zi=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],a=t[i-1];i:{e:{let r;t:{n:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<a)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=s,s=t[++i],e<s)break e}r=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(i=2,a=o);for(let f=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===f)break;if(s=a,a=t[--i-1],e>=a)break e}r=i,i=0;break t}break i}for(;i<r;){let o=i+r>>>1;e<t[o]?r=o:i=o+1}if(s=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,s)}return this.interpolate_(i,a,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=e*s;for(let r=0;r!==s;++r)t[r]=i[a+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},tr=class extends Zi{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:No,endingEnd:No}}intervalChanged_(e,t,i){let s=this.parameterPositions,a=e-2,r=e+1,o=s[a],f=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case Ho:a=e,o=2*t-i;break;case Go:a=s.length-2,o=t+s[a]-s[a+1];break;default:a=e,o=i}if(f===void 0)switch(this.getSettings_().endingEnd){case Ho:r=e,f=2*i-t;break;case Go:r=1,f=i+s[1]-s[0];break;default:r=e-1,f=t}let c=(i-t)*.5,d=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(f-i),this._offsetPrev=a*d,this._offsetNext=r*d}interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,f=e*o,c=f-o,d=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,w=this._weightNext,D=(i-t)/(s-t),g=D*D,U=g*D,l=-u*U+2*u*g-u*D,m=(1+u)*U+(-1.5-2*u)*g+(-.5+u)*D+1,b=(-1-w)*U+(1.5+w)*g+.5*D,E=w*U-w*g;for(let P=0;P!==o;++P)a[P]=l*r[d+P]+m*r[c+P]+b*r[f+P]+E*r[p+P];return a}},ir=class extends Zi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,f=e*o,c=f-o,d=(i-t)/(s-t),p=1-d;for(let u=0;u!==o;++u)a[u]=r[c+u]*p+r[f+u]*d;return a}},nr=class extends Zi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},sr=class extends Zi{interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,f=e*o,c=f-o,d=this.inTangents,p=this.outTangents;if(!d||!p){let D=(i-t)/(s-t),g=1-D;for(let U=0;U!==o;++U)a[U]=r[c+U]*g+r[f+U]*D;return a}let u=o*2,w=e-1;for(let D=0;D!==o;++D){let g=r[c+D],U=r[f+D],l=w*u+D*2,m=p[l],b=p[l+1],E=e*u+D*2,P=d[E],C=d[E+1],h=rl(i,t,m,P,s);a[D]=_3(h,g,b,C,U)}return a}};function _3(n,e,t,i,s){let a=1-n;return a*a*a*e+3*a*a*n*t+3*a*n*n*i+n*n*n*s}function al(n,e,t,i,s){let a=1-n;return 3*a*a*(t-e)+6*a*n*(i-t)+3*n*n*(s-i)}function rl(n,e,t,i,s){let a=(n-e)/(s-e);for(let r=0;r<8;r++){let o=_3(a,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let f=al(a,e,t,i,s);if(Math.abs(f)<1e-10)break;a=Math.max(0,Math.min(1,a-o/f))}return a}var Kt=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ln(t,this.TimeBufferType),this.values=Ln(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ln(e.times,Array),values:Ln(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Ba(e.settings)&&(i.settings={inTangents:Ln(e.settings.inTangents,Array),outTangents:Ln(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new nr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ir(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new tr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new sr(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Es:t=this.InterpolantFactoryMethodDiscrete;break;case Xa:t=this.InterpolantFactoryMethodLinear;break;case Fa:t=this.InterpolantFactoryMethodSmooth;break;case Lo:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Re("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Es;case this.InterpolantFactoryMethodLinear:return Xa;case this.InterpolantFactoryMethodSmooth:return Fa;case this.InterpolantFactoryMethodBezier:return Lo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Ba(this.settings)&&(yf(this.settings.inTangents,e),yf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Ba(this.settings)&&(Ff(this.settings.inTangents,e),Ff(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,a=0,r=s-1;for(;a!==s&&i[a]<e;)++a;for(;r!==-1&&i[r]>t;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);let o=this.getValueSize();this.times=i.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ie("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,a=i.length;a===0&&(Ie("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==a;o++){let f=i[o];if(typeof f=="number"&&isNaN(f)){Ie("KeyframeTrack: Time is not a valid number.",this,o,f),e=!1;break}if(r!==null&&r>f){Ie("KeyframeTrack: Out of order keys.",this,o,f,r),e=!1;break}r=f}if(s!==void 0&&Bc(s))for(let o=0,f=s.length;o!==f;++o){let c=s[o];if(isNaN(c)){Ie("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Fa,a=e.length-1,r=1;for(let o=1;o<a;++o){let f=!1,c=e[o],d=e[o+1];if(c!==d&&(o!==1||c!==e[0]))if(s)f=!0;else{let p=o*i,u=p-i,w=p+i;for(let D=0;D!==i;++D){let g=t[p+D];if(g!==t[u+D]||g!==t[w+D]){f=!0;break}}}if(f){if(o!==r){e[r]=e[o];let p=o*i,u=r*i;for(let w=0;w!==i;++w)t[u+w]=t[p+w]}++r}}if(a>0){e[r]=e[a];for(let o=a*i,f=r*i,c=0;c!==i;++c)t[f+c]=t[o+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ba(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function yf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Ff(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Kt.prototype.ValueTypeName="";Kt.prototype.TimeBufferType=Float32Array;Kt.prototype.ValueBufferType=Float32Array;Kt.prototype.DefaultInterpolation=Xa;var Ki=class extends Kt{constructor(e,t,i){super(e,t,i)}};Ki.prototype.ValueTypeName="bool";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=Es;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var ar=class extends Kt{constructor(e,t,i,s){super(e,t,i,s)}};ar.prototype.ValueTypeName="color";var rr=class extends Kt{constructor(e,t,i,s){super(e,t,i,s)}};rr.prototype.ValueTypeName="number";var or=class extends Zi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,f=(i-t)/(s-t),c=e*o;for(let d=c+o;c!==d;c+=4)ri.slerpFlat(a,0,r,c-o,r,c,f);return a}},Vs=class extends Kt{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new or(this.times,this.values,this.getValueSize(),e)}};Vs.prototype.ValueTypeName="quaternion";Vs.prototype.InterpolantFactoryMethodSmooth=void 0;var ji=class extends Kt{constructor(e,t,i){super(e,t,i)}};ji.prototype.ValueTypeName="string";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=Es;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var fr=class extends Kt{constructor(e,t,i,s){super(e,t,i,s)}};fr.prototype.ValueTypeName="vector";var cr=class{constructor(e,t,i){let s=this,a=!1,r=0,o=0,f,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(d){o++,a===!1&&s.onStart!==void 0&&s.onStart(d,r,o),a=!0},this.itemEnd=function(d){r++,s.onProgress!==void 0&&s.onProgress(d,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),f?f(d):d},this.setURLModifier=function(d){return f=d,this},this.addHandler=function(d,p){return c.push(d,p),this},this.removeHandler=function(d){let p=c.indexOf(d);return p!==-1&&c.splice(p,2),this},this.getHandler=function(d){for(let p=0,u=c.length;p<u;p+=2){let w=c[p],D=c[p+1];if(w.global&&(w.lastIndex=0),w.test(d))return D}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},b3=new cr,lr=class{constructor(e){this.manager=e!==void 0?e:b3,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,a){i.load(e,s,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};lr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Kn=class extends Nt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Qs=class extends Kn{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Vo=new Ge,Of=new H,If=new H,Ls=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ve(512,512),this.mapType=zt,this.map=null,this.mapPass=null,this.matrix=new Ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qi,this._frameExtents=new Ve(1,1),this._viewportCount=1,this._viewports=[new et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Of.setFromMatrixPosition(e.matrixWorld),t.position.copy(Of),If.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(If),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Vo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Vo,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,r=s?s.z/a.x:1,o=s?s.w/a.y:1,f=s?s.x/a.x:0,c=s?s.y/a.y:0;e.coordinateSystem===zn||e.reversedDepth?t.set(.5*r,0,0,.5*r+f,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+f,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Vo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ma=new H,Ra=new ri,Ti=new H,Cn=class extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ma,Ra,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ma,Ra,Ti.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Ma,Ra,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ma,Ra,Ti.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ji=new H,Vf=new Ve,Qf=new Ve,Lt=class extends Cn{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=za*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(uo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return za*2*Math.atan(Math.tan(uo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ji.x,Ji.y).multiplyScalar(-e/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ji.x,Ji.y).multiplyScalar(-e/Ji.z)}getViewSize(e,t){return this.getViewBounds(e,Vf,Qf),t.subVectors(Qf,Vf)}setViewOffset(e,t,i,s,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(uo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,a=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let f=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/f,t-=r.offsetY*i/c,s*=r.width/f,i*=r.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Xo=class extends Ls{constructor(){super(new Lt(90,1,.5,500)),this.isPointLightShadow=!0}},Pn=class extends Kn{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Xo}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ns=class extends Cn{constructor(e=-1,t=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=i-e,r=i+e,o=s+t,f=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=d*this.view.offsetY,f=o-d*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,f,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},zo=class extends Ls{constructor(){super(new Ns(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hs=class extends Kn{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.shadow=new zo}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Nn=-90,Hn=1,jn=class extends Nt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Lt(Nn,Hn,e,t);s.layers=this.layers,this.add(s);let a=new Lt(Nn,Hn,e,t);a.layers=this.layers,this.add(a);let r=new Lt(Nn,Hn,e,t);r.layers=this.layers,this.add(r);let o=new Lt(Nn,Hn,e,t);o.layers=this.layers,this.add(o);let f=new Lt(Nn,Hn,e,t);f.layers=this.layers,this.add(f);let c=new Lt(Nn,Hn,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,a,r,o,f]=t;for(let c of t)this.remove(c);if(e===si)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(e===zn)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,r,o,f,c,d]=this.children,p=e.getRenderTarget(),u=e.getActiveCubeFace(),w=e.getActiveMipmapLevel(),D=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let U=!1;e.isWebGLRenderer===!0?U=e.state.buffers.depth.getReversed():U=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),U&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,s),U&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,2,s),U&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),U&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(i,4,s),U&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=g,e.setRenderTarget(i,5,s),U&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(p,u,w),e.xr.enabled=D,i.texture.needsPMREMUpdate=!0}},hr=class extends Lt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var m0="\\[\\]\\.:\\/",ol=new RegExp("["+m0+"]","g"),g0="[^"+m0+"]",fl="[^"+m0.replace("\\.","")+"]",cl=/((?:WC+[\/:])*)/.source.replace("WC",g0),ll=/(WCOD+)?/.source.replace("WCOD",fl),hl=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",g0),dl=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",g0),ul=new RegExp("^"+cl+ll+hl+dl+"$"),Ul=["material","materials","bones","map"],ya=["__proto__","constructor","prototype"],Yo=class{constructor(e,t,i){let s=i||ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=i.length;s!==a;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},ut=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ol,"")}static parseTrackName(e){let t=ul.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=i.nodeName.substring(s+1);Ul.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let r=0;r<a.length;r++){let o=a[r];if(o.name===t||o.uuid===t)return o;let f=i(o.children);if(f)return f}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Re("PropertyBinding: No target node found for track: "+this.path+".");return}if(ya.includes(i)||ya.includes(t.objectIndex)||ya.includes(s)||ya.includes(a)){Ie("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ie("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ie("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===c){c=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ie("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ie("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Ie("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let r=e[s];if(r===void 0){let c=t.nodeName;Ie("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let f=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}if(r[a]===void 0){Ie("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}f=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(f=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(f=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[f],this.setValue=this.SetterByBindingTypeAndVersioning[f][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ut.Composite=Yo;ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ut.prototype.GetterByBindingType=[ut.prototype._getValue_direct,ut.prototype._getValue_array,ut.prototype._getValue_arrayElement,ut.prototype._getValue_toArray];ut.prototype.SetterByBindingTypeAndVersioning=[[ut.prototype._setValue_direct,ut.prototype._setValue_direct_setNeedsUpdate,ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_array,ut.prototype._setValue_array_setNeedsUpdate,ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_arrayElement,ut.prototype._setValue_arrayElement_setNeedsUpdate,ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_fromArray,ut.prototype._setValue_fromArray_setNeedsUpdate,ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Sp=new Float32Array(1);var Jo=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let a=this.elements;return a[0]=e,a[2]=t,a[1]=i,a[3]=s,this}};function A0(n,e,t,i){let s=pl(i);switch(t){case u0:return n*e;case wr:return n*e/s.components*s.byteLength;case Dr:return n*e/s.components*s.byteLength;case nn:return n*e*2/s.components*s.byteLength;case Er:return n*e*2/s.components*s.byteLength;case U0:return n*e*3/s.components*s.byteLength;case oi:return n*e*4/s.components*s.byteLength;case Cr:return n*e*4/s.components*s.byteLength;case zs:case Ys:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Js:case qs:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Tr:case gr:return Math.max(n,16)*Math.max(e,8)/4;case Pr:case mr:return Math.max(n,8)*Math.max(e,8)/2;case Ar:case $r:case br:case Sr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case _r:case ks:case xr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case vr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Br:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Mr:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Rr:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case yr:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Fr:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Or:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ir:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Vr:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Qr:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Lr:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Nr:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Hr:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Gr:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Wr:case Xr:case zr:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Yr:case Jr:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Zs:case qr:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function pl(n){switch(n){case zt:case c0:return{byteLength:1,components:1};case is:case l0:case Ei:return{byteLength:2,components:1};case Ur:case pr:return{byteLength:2,components:4};case Di:case ur:case Yt:return{byteLength:4,components:1};case h0:case d0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Re("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function q3(){let n=null,e=!1,t=null,i=null;function s(a,r){i=n.requestAnimationFrame(s),t(a,r)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function Dl(n){let e=new WeakMap;function t(f,c){let d=f.array,p=f.usage,u=d.byteLength,w=n.createBuffer();n.bindBuffer(c,w),n.bufferData(c,d,p),f.onUploadCallback();let D;if(d instanceof Float32Array)D=n.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)D=n.HALF_FLOAT;else if(d instanceof Uint16Array)D=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)D=n.SHORT;else if(d instanceof Uint32Array)D=n.UNSIGNED_INT;else if(d instanceof Int32Array)D=n.INT;else if(d instanceof Int8Array)D=n.BYTE;else if(d instanceof Uint8Array)D=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)D=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:w,type:D,bytesPerElement:d.BYTES_PER_ELEMENT,version:f.version,size:u}}function i(f,c,d){let p=c.array,u=c.updateRanges;if(n.bindBuffer(d,f),u.length===0)n.bufferSubData(d,0,p);else{u.sort(s);let w=0;for(let D=1;D<u.length;D++){let g=u[w],U=u[D];U.start<=g.start+g.count+1?g.count=Math.max(g.count,U.start+U.count-g.start):(++w,u[w]=U)}u.length=w+1;for(let D=0,g=u.length;D<g;D++){let U=u[D];n.bufferSubData(d,U.start*p.BYTES_PER_ELEMENT,p,U.start,U.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(f,c){return f.start-c.start}function a(f){return f.isInterleavedBufferAttribute&&(f=f.data),e.get(f)}function r(f){f.isInterleavedBufferAttribute&&(f=f.data);let c=e.get(f);c&&(n.deleteBuffer(c.buffer),e.delete(f))}function o(f,c){if(f.isInterleavedBufferAttribute&&(f=f.data),f.isGLBufferAttribute){let p=e.get(f);(!p||p.version<f.version)&&e.set(f,{buffer:f.buffer,type:f.type,bytesPerElement:f.elementSize,version:f.version});return}let d=e.get(f);if(d===void 0)e.set(f,t(f,c));else if(d.version<f.version){if(d.size!==f.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(d.buffer,f,c),d.version=f.version}}return{get:a,remove:r,update:o}}var El=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cl=`#ifdef USE_ALPHAHASH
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
#endif`,Pl=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tl=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ml=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gl=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Al=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT )
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN )
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,$l=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_l=`#ifdef USE_BATCHING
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
#endif`,bl=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sl=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xl=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vl=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bl=`#ifdef USE_IRIDESCENCE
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
#endif`,Ml=`#ifdef USE_BUMPMAP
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
#endif`,Rl=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yl=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fl=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ol=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Il=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Vl=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ql=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ll=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Nl=`#define PI 3.141592653589793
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
} // validated`,Hl=`vec3 transformedNormal = objectNormal;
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
#endif`,Gl=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wl=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xl=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zl=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yl="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jl=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ql=`#ifdef USE_ENVMAP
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
#endif`,kl=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Zl=`#ifdef USE_ENVMAP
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
#endif`,Kl=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jl=`#ifdef USE_ENVMAP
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
#endif`,eh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,th=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ih=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sh=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,ah=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,oh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fh=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,ch=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,lh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,uh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Uh=`PhysicalMaterial material;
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
#endif`,ph=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,wh=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Dh=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Eh=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ch=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,Ph=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Th=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ah=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$h=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_h=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bh=`#if defined( USE_POINTS_UV )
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
#endif`,Sh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vh=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bh=`#if defined( USE_MORPHCOLORS )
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
#endif`,Mh=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rh=`#ifdef USE_MORPHTARGETS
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
#endif`,yh=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Oh=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ih=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qh=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Lh=`#ifdef USE_NORMALMAP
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
#endif`,Nh=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hh=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gh=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wh=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zh=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yh=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jh=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qh=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kh=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zh=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kh=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,ed=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,td=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,id=`float getShadowMask() {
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
}`,nd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sd=`#ifdef USE_SKINNING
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
#endif`,ad=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rd=`#ifdef USE_SKINNING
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
#endif`,od=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ld=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hd=`#ifdef USE_TRANSMISSION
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
#endif`,dd=`#ifdef USE_TRANSMISSION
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
#endif`,ud=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ud=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Dd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ed=`uniform sampler2D t2D;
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
}`,Cd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pd=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Td=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,md=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gd=`#include <common>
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
}`,Ad=`#if DEPTH_PACKING == 3200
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
}`,$d=`#define DISTANCE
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
}`,_d=`#define DISTANCE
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
}`,bd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xd=`uniform float scale;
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
}`,vd=`uniform vec3 diffuse;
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
}`,Bd=`#include <common>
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
}`,Md=`uniform vec3 diffuse;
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
}`,Rd=`#define LAMBERT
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
}`,yd=`#define LAMBERT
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
}`,Fd=`#define MATCAP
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
}`,Od=`#define MATCAP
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
}`,Id=`#define NORMAL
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
}`,Vd=`#define NORMAL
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
}`,Qd=`#define PHONG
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
}`,Ld=`#define PHONG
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
}`,Nd=`#define STANDARD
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
}`,Hd=`#define STANDARD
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
}`,Gd=`#define TOON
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
}`,Wd=`#define TOON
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
}`,Xd=`uniform float size;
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
}`,zd=`uniform vec3 diffuse;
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
}`,Yd=`#include <common>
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
}`,Jd=`uniform vec3 color;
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
}`,qd=`uniform float rotation;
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
}`,kd=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:El,alphahash_pars_fragment:Cl,alphamap_fragment:Pl,alphamap_pars_fragment:Tl,alphatest_fragment:ml,alphatest_pars_fragment:gl,aomap_fragment:Al,aomap_pars_fragment:$l,batching_pars_vertex:_l,batching_vertex:bl,begin_vertex:Sl,beginnormal_vertex:xl,bsdfs:vl,iridescence_fragment:Bl,bumpmap_pars_fragment:Ml,clipping_planes_fragment:Rl,clipping_planes_pars_fragment:yl,clipping_planes_pars_vertex:Fl,clipping_planes_vertex:Ol,color_fragment:Il,color_pars_fragment:Vl,color_pars_vertex:Ql,color_vertex:Ll,common:Nl,defaultnormal_vertex:Hl,displacementmap_pars_vertex:Gl,displacementmap_vertex:Wl,emissivemap_fragment:Xl,emissivemap_pars_fragment:zl,colorspace_fragment:Yl,colorspace_pars_fragment:Jl,envmap_fragment:ql,envmap_common_pars_fragment:kl,envmap_pars_fragment:Zl,envmap_pars_vertex:Kl,envmap_physical_pars_fragment:ch,envmap_vertex:jl,fog_vertex:eh,fog_pars_vertex:th,fog_fragment:ih,fog_pars_fragment:nh,gradientmap_pars_fragment:sh,lightmap_pars_fragment:ah,lights_lambert_fragment:rh,lights_lambert_pars_fragment:oh,lights_pars_begin:fh,lights_toon_fragment:lh,lights_toon_pars_fragment:hh,lights_phong_fragment:dh,lights_phong_pars_fragment:uh,lights_physical_fragment:Uh,lights_physical_pars_fragment:ph,lights_fragment_begin:wh,lights_fragment_maps:Dh,lights_fragment_end:Eh,lightprobes_pars_fragment:Ch,logdepthbuf_fragment:Ph,logdepthbuf_pars_fragment:Th,logdepthbuf_pars_vertex:mh,logdepthbuf_vertex:gh,map_fragment:Ah,map_pars_fragment:$h,map_particle_fragment:_h,map_particle_pars_fragment:bh,metalnessmap_fragment:Sh,metalnessmap_pars_fragment:xh,morphinstance_vertex:vh,morphcolor_vertex:Bh,morphnormal_vertex:Mh,morphtarget_pars_vertex:Rh,morphtarget_vertex:yh,normal_fragment_begin:Fh,normal_fragment_maps:Oh,normal_pars_fragment:Ih,normal_pars_vertex:Vh,normal_vertex:Qh,normalmap_pars_fragment:Lh,clearcoat_normal_fragment_begin:Nh,clearcoat_normal_fragment_maps:Hh,clearcoat_pars_fragment:Gh,iridescence_pars_fragment:Wh,opaque_fragment:Xh,packing:zh,premultiplied_alpha_fragment:Yh,project_vertex:Jh,dithering_fragment:qh,dithering_pars_fragment:kh,roughnessmap_fragment:Zh,roughnessmap_pars_fragment:Kh,shadowmap_pars_fragment:jh,shadowmap_pars_vertex:ed,shadowmap_vertex:td,shadowmask_pars_fragment:id,skinbase_vertex:nd,skinning_pars_vertex:sd,skinning_vertex:ad,skinnormal_vertex:rd,specularmap_fragment:od,specularmap_pars_fragment:fd,tonemapping_fragment:cd,tonemapping_pars_fragment:ld,transmission_fragment:hd,transmission_pars_fragment:dd,uv_pars_fragment:ud,uv_pars_vertex:Ud,uv_vertex:pd,worldpos_vertex:wd,background_vert:Dd,background_frag:Ed,backgroundCube_vert:Cd,backgroundCube_frag:Pd,cube_vert:Td,cube_frag:md,depth_vert:gd,depth_frag:Ad,distance_vert:$d,distance_frag:_d,equirect_vert:bd,equirect_frag:Sd,linedashed_vert:xd,linedashed_frag:vd,meshbasic_vert:Bd,meshbasic_frag:Md,meshlambert_vert:Rd,meshlambert_frag:yd,meshmatcap_vert:Fd,meshmatcap_frag:Od,meshnormal_vert:Id,meshnormal_frag:Vd,meshphong_vert:Qd,meshphong_frag:Ld,meshphysical_vert:Nd,meshphysical_frag:Hd,meshtoon_vert:Gd,meshtoon_frag:Wd,points_vert:Xd,points_frag:zd,shadow_vert:Yd,shadow_frag:Jd,sprite_vert:qd,sprite_frag:kd},ea=class extends kt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Ms(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ki(5,5,5),a=new bt({name:"CubemapFromEquirect",uniforms:_n(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Wt,blending:Tn});a.uniforms.tEquirect.value=t;let r=new Mt(s,a),o=t.minFilter;return t.minFilter===An&&(t.minFilter=_t),new jn(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,s);e.setRenderTarget(a)}},eo=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new jn(1,10,null),this._boxMesh=new Mt(new ki(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Ni||e.mapping===tn?(this._cubemapMaterial===null&&(this._cubemapMaterial=x3(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=S3(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,a=this._cubeCamera;s.material=i,a.renderTarget=e,a.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),a.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=x3(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=S3(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function to(n,e,t){return new ea(n,{minFilter:An,generateMipmaps:e,type:Ei,colorSpace:Cs,depthBuffer:t})}function as(n,e,t){return new bt({name:n,uniforms:e,vertexShader:Je.cube_vert,fragmentShader:t,side:Wt,blending:Tn,depthTest:!1,depthWrite:!1})}function S3(n){return as(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function x3(n){return as(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Zd=256,v3=256,Kd=512,b0=class{constructor(e){this._cubeMapGenerator=new eo(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,a=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,r=Math.min(Math.max(Zr(6/a),16),Zd),o=Math.min(2*r,v3),f=2/o,c=2/r,d=Math.max(Math.sqrt(Math.max(a*a-c*c/3-f*f/6,0)),.25*c);i!==null&&i.width!==r&&(i.dispose(),i=null),i===null&&(i=to(r,!1,!1),i.texture.minFilter=_t);let p=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=jd());let u=this._blurMaterial.uniforms;return u.envMap.value=p.texture,u.falloff.value=-.5/(d*d),u.level.value=Math.log2(p.width/o),u.sourceSize.value=o,u.radius.value=r>16?Math.ceil(4*d/f):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ni||e.mapping===tn?t[0].width||t[0].image.width:t.width/8,a=Math.min(Math.max(Zr(s),v3),Kd);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=to(a,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function jd(){return as("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Pe={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ne}},envmap:{envMap:{value:null},envMapRotation:{value:new Ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ne},normalScale:{value:new Ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0},uvTransform:{value:new Ne}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new Ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}}},Si={basic:{uniforms:Ht([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:Ht([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Fe(0)},envMapIntensity:{value:1}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:Ht([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:Ht([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:Ht([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new Fe(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:Ht([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:Ht([Pe.points,Pe.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:Ht([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:Ht([Pe.common,Pe.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:Ht([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:Ht([Pe.sprite,Pe.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ne}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distance:{uniforms:Ht([Pe.common,Pe.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distance_vert,fragmentShader:Je.distance_frag},shadow:{uniforms:Ht([Pe.lights,Pe.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};Si.physical={uniforms:Ht([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ne},clearcoatNormalScale:{value:new Ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ne},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ne},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ne},transmissionSamplerSize:{value:new Ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ne},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ne},anisotropyVector:{value:new Ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ne}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var Kr={r:0,b:0,g:0},eu=new Ge,k3=new Ne;k3.set(-1,0,0,0,1,0,0,0,1);function tu(n,e,t,i,s,a){let r=new Fe(0),o=s===!0?0:1,f,c,d=null,p=0,u=null,w=new WeakMap,D=null;function g(P){let C=P.isScene===!0?P.background:null;if(C&&C.isTexture){let h=C.mapping;(h===Ni||h===tn||h===gn||h===Xs)&&P.backgroundBlurriness>0&&C.isPMREMTexture===!1?C=U(P):C=e.get(C)}return C}function U(P){let C=P.background,h=w.get(P);h===void 0&&(h={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){h.texture.removeEventListener("dispose",h.onTextureDispose),h.texture=null,h.renderTarget.dispose(),h.renderTarget=null}},w.set(P,h));let $=P.backgroundBlurriness;if(h.texture!==C||h.version!==C.pmremVersion||h.blurriness!==$){let x=C.image;if(!(x&&(C.isCubeTexture===!0?x.length===6&&x.includes(void 0)===!1:x.height>0)))return null;D===null&&(D=new b0(n)),h.renderTarget=D.fromTexture(C,$,h.renderTarget),h.texture!==C&&(h.texture!==null&&h.texture.removeEventListener("dispose",h.onTextureDispose),C.addEventListener("dispose",h.onTextureDispose),h.texture=C),h.version=C.pmremVersion,h.blurriness=$}return h.renderTarget.texture}function l(P){let C=!1,h=g(P);h===null?b(r,o):h&&h.isColor&&(b(h,1),C=!0);let $=n.xr.getEnvironmentBlendMode();$==="additive"?t.buffers.color.setClear(0,0,0,1,a):$==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(n.autoClear||C)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(P,C){let h=g(C);h&&h.isCubeTexture?(c===void 0&&(c=new Mt(new ki(1,1,1),new bt({name:"BackgroundCubeMaterial",uniforms:_n(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:Wt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function($,x,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=h,c.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(eu.makeRotationFromEuler(C.backgroundRotation)).transpose(),h.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(k3),c.material.toneMapped=Ke.getTransfer(h.colorSpace)!==rt,(d!==h||p!==h.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,d=h,p=h.version,u=n.toneMapping),c.layers.enableAll(),P.unshift(c,c.geometry,c.material,0,0,null)):h&&h.isTexture&&(f===void 0&&(f=new Mt(new Vi(2,2),new bt({name:"BackgroundMaterial",uniforms:_n(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(f)),f.material.uniforms.t2D.value=h,f.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,f.material.toneMapped=Ke.getTransfer(h.colorSpace)!==rt,h.matrixAutoUpdate===!0&&h.updateMatrix(),f.material.uniforms.uvTransform.value.copy(h.matrix),(d!==h||p!==h.version||u!==n.toneMapping)&&(f.material.needsUpdate=!0,d=h,p=h.version,u=n.toneMapping),f.layers.enableAll(),P.unshift(f,f.geometry,f.material,0,0,null))}function b(P,C){P.getRGB(Kr,T0(n)),t.buffers.color.setClear(Kr.r,Kr.g,Kr.b,C,a)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),w=new WeakMap,D!==null&&(D.dispose(),D=null)}return{getClearColor:function(){return r},setClearColor:function(P,C=1){r.set(P),o=C,b(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(P){o=P,b(r,o)},render:l,addToRenderList:m,dispose:E}}function iu(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),a=s,r=!1;function o(B,y,M,O,V){let z=!1,L=p(B,O,M,y);a!==L&&(a=L,c(a.object)),z=w(B,O,M,V),z&&D(B,O,M,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(z||r)&&(r=!1,E(B,y,M,O),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function f(){return n.createVertexArray()}function c(B){return n.bindVertexArray(B)}function d(B){return n.deleteVertexArray(B)}function p(B,y,M,O){let V=O.wireframe===!0,z=i[y.id];z===void 0&&(z={},i[y.id]=z);let L=B.isInstancedMesh===!0?B.id:0,K=z[L];K===void 0&&(K={},z[L]=K);let G=K[M.id];G===void 0&&(G={},K[M.id]=G);let ee=G[V];return ee===void 0&&(ee=u(f()),G[V]=ee),ee}function u(B){let y=[],M=[],O=[];for(let V=0;V<t;V++)y[V]=0,M[V]=0,O[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:M,attributeDivisors:O,object:B,attributes:{},index:null}}function w(B,y,M,O){let V=a.attributes,z=y.attributes,L=0,K=M.getAttributes();for(let G in K)if(K[G].location>=0){let J=V[G],re=z[G];if(re===void 0&&(G==="instanceMatrix"&&B.instanceMatrix&&(re=B.instanceMatrix),G==="instanceColor"&&B.instanceColor&&(re=B.instanceColor)),J===void 0||J.attribute!==re||re&&J.data!==re.data)return!0;L++}return a.attributesNum!==L||a.index!==O}function D(B,y,M,O){let V={},z=y.attributes,L=0,K=M.getAttributes();for(let G in K)if(K[G].location>=0){let J=z[G];J===void 0&&(G==="instanceMatrix"&&B.instanceMatrix&&(J=B.instanceMatrix),G==="instanceColor"&&B.instanceColor&&(J=B.instanceColor));let re={};re.attribute=J,J&&J.data&&(re.data=J.data),V[G]=re,L++}a.attributes=V,a.attributesNum=L,a.index=O}function g(){let B=a.newAttributes;for(let y=0,M=B.length;y<M;y++)B[y]=0}function U(B){l(B,0)}function l(B,y){let M=a.newAttributes,O=a.enabledAttributes,V=a.attributeDivisors;M[B]=1,O[B]===0&&(n.enableVertexAttribArray(B),O[B]=1),V[B]!==y&&(n.vertexAttribDivisor(B,y),V[B]=y)}function m(){let B=a.newAttributes,y=a.enabledAttributes;for(let M=0,O=y.length;M<O;M++)y[M]!==B[M]&&(n.disableVertexAttribArray(M),y[M]=0)}function b(B,y,M,O,V,z,L){L===!0?n.vertexAttribIPointer(B,y,M,V,z):n.vertexAttribPointer(B,y,M,O,V,z)}function E(B,y,M,O){g();let V=O.attributes,z=M.getAttributes(),L=y.defaultAttributeValues;for(let K in z){let G=z[K];if(G.location>=0){let ee=V[K];if(ee===void 0&&(K==="instanceMatrix"&&B.instanceMatrix&&(ee=B.instanceMatrix),K==="instanceColor"&&B.instanceColor&&(ee=B.instanceColor)),ee!==void 0){let J=ee.normalized,re=ee.itemSize,pe=e.get(ee);if(pe===void 0)continue;let W=pe.buffer,te=pe.type,ce=pe.bytesPerElement,De=te===n.INT||te===n.UNSIGNED_INT||ee.gpuType===ur;if(ee.isInterleavedBufferAttribute){let ne=ee.data,Ae=ne.isInterleavedBuffer===!0?ne.stride:ne.itemSize,ye=ee.offset;if(ne.isInstancedInterleavedBuffer||ne.isInstancedBufferAttribute){for(let we=0;we<G.locationSize;we++)l(G.location+we,ne.meshPerAttribute);B.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let we=0;we<G.locationSize;we++)U(G.location+we);n.bindBuffer(n.ARRAY_BUFFER,W);for(let we=0;we<G.locationSize;we++)b(G.location+we,re/G.locationSize,te,J,Ae*ce,(ye+re/G.locationSize*we)*ce,De)}else{if(ee.isInstancedBufferAttribute){for(let ne=0;ne<G.locationSize;ne++)l(G.location+ne,ee.meshPerAttribute);B.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ne=0;ne<G.locationSize;ne++)U(G.location+ne);n.bindBuffer(n.ARRAY_BUFFER,W);for(let ne=0;ne<G.locationSize;ne++)b(G.location+ne,re/G.locationSize,te,J,re*ce,re/G.locationSize*ne*ce,De)}}else if(L!==void 0){let J=L[K];if(J!==void 0)switch(J.length){case 2:n.vertexAttrib2fv(G.location,J);break;case 3:n.vertexAttrib3fv(G.location,J);break;case 4:n.vertexAttrib4fv(G.location,J);break;default:n.vertexAttrib1fv(G.location,J)}}}}m()}function P(){x();for(let B in i){let y=i[B];for(let M in y){let O=y[M];for(let V in O){let z=O[V];for(let L in z)d(z[L].object),delete z[L];delete O[V]}}delete i[B]}}function C(B){if(i[B.id]===void 0)return;let y=i[B.id];for(let M in y){let O=y[M];for(let V in O){let z=O[V];for(let L in z)d(z[L].object),delete z[L];delete O[V]}}delete i[B.id]}function h(B){for(let y in i){let M=i[y];for(let O in M){let V=M[O];if(V[B.id]===void 0)continue;let z=V[B.id];for(let L in z)d(z[L].object),delete z[L];delete V[B.id]}}}function $(B){for(let y in i){let M=i[y],O=B.isInstancedMesh===!0?B.id:0,V=M[O];if(V!==void 0){for(let z in V){let L=V[z];for(let K in L)d(L[K].object),delete L[K];delete V[z]}delete M[O],Object.keys(M).length===0&&delete i[y]}}}function x(){S(),r=!0,a!==s&&(a=s,c(a.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:x,resetDefaultState:S,dispose:P,releaseStatesOfGeometry:C,releaseStatesOfObject:$,releaseStatesOfProgram:h,initAttributes:g,enableAttribute:U,disableUnusedAttributes:m}}function nu(n,e,t){let i;function s(f){i=f}function a(f,c){n.drawArrays(i,f,c),t.update(c,i,1)}function r(f,c,d){d!==0&&(n.drawArraysInstanced(i,f,c,d),t.update(c,i,d))}function o(f,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,f,0,c,0,d);let u=0;for(let w=0;w<d;w++)u+=c[w];t.update(u,i,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function su(n,e,t,i){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let h=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(h){return!(h!==oi&&i.convert(h)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(h){let $=h===Ei&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(h!==zt&&h!==Yt&&!$&&i.convert(h)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function f(h){if(h==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";h="mediump"}return h==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",d=f(c);d!==c&&(Re("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&Re("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&Re("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let w=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),D=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),U=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),l=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=n.getParameter(n.MAX_SAMPLES),C=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:f,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:w,maxVertexTextures:D,maxTextureSize:g,maxCubemapSize:U,maxAttributes:l,maxVertexUniforms:m,maxVaryings:b,maxFragmentUniforms:E,maxSamples:P,samples:C}}function au(n){let e=this,t=null,i=0,s=!1,a=!1,r=new Ui,o=new Ne,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let w=p.length!==0||u||i!==0||s;return s=u,i=p.length,w},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(p,u){t=d(p,u,0)},this.setState=function(p,u,w){let D=p.clippingPlanes,g=p.clipIntersection,U=p.clipShadows,l=n.get(p);if(!s||D===null||D.length===0||a&&!U)a?d(null):c();else{let m=a?0:i,b=m*4,E=l.clippingState||null;f.value=E,E=d(D,u,b,w);for(let P=0;P!==b;++P)E[P]=t[P];l.clippingState=E,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=m}};function c(){f.value!==t&&(f.value=t,f.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(p,u,w,D){let g=p!==null?p.length:0,U=null;if(g!==0){if(U=f.value,D!==!0||U===null){let l=w+g*4,m=u.matrixWorldInverse;o.getNormalMatrix(m),(U===null||U.length<l)&&(U=new Float32Array(l));for(let b=0,E=w;b!==g;++b,E+=4)r.copy(p[b]).applyMatrix4(m,o),r.normal.toArray(U,E),U[E+3]=r.constant}f.value=U,f.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,U}}var B3=256,ru=3,ou=20,Z3=256,K3=16,fu=3,cu=new H,lu=new Fe,io=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new eo(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,a={}){let{size:r=256,position:o=cu}=a,f=this._renderer;this._setSize(r);let c=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);let p=f.autoClear,u=f.autoClearColor,w=f.autoClearDepth,D=f.autoClearStencil,g=e.background;f.autoClear=!0,f.autoClearColor=!0,f.autoClearDepth=!0,f.autoClearStencil=!0,g===null&&(e.background=f.getClearColor(lu));let U=new jn(i,s,d);return U.position.copy(o),U.update(f,e),f.autoClear=p,f.autoClearColor=u,f.autoClearDepth=w,f.autoClearStencil=D,e.background=g,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(B3,Zr(e))}_fromTexture(e,t){e.mapping===Ni||e.mapping===tn?this._setSize(e.image.length===0?B3:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=to(e,!1,!1),i=Math.log2(e)-ru;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=to(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=hu(),this._integrationMaterial=du());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/K3);for(let r=0;r<=i;r++){let o=n.lodToRoughness(r,i);if(r>i-fu)a.roughness.value=o,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let f=o>0?Math.log2(t)+.5*Math.log2(6/(Z3*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=f,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=uu());let i=this._blurMaterial,s=i.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(a,0,i)}};function hu(){return as("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Z3}u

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
	`)}function du(){return as("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:K3}},`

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
	`)}function uu(){return as("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ou}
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
	`)}function Uu(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,w=!1){return u==null?null:w?r(u):a(u)}function a(u){if(u&&u.isTexture){let w=u.mapping;if(w===gn||w===Xs)if(e.has(u)){let D=e.get(u).texture;return o(D,u.mapping)}else{let D=u.image;if(D&&D.height>0){let g=new ea(D.height);return g.fromEquirectangularTexture(n,u),e.set(u,g),u.addEventListener("dispose",c),o(g.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let w=u.mapping,D=w===gn||w===Xs,g=w===Ni||w===tn;if(D||g){let U=t.get(u),l=U!==void 0?U.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==l)return i===null&&(i=new io(n)),U=D?i.fromEquirectangular(u,U):i.fromCubemap(u,U),U.texture.pmremVersion=u.pmremVersion,t.set(u,U),U.texture;if(U!==void 0)return U.texture;{let m=u.image;return D&&m&&m.height>0||g&&m&&f(m)?(i===null&&(i=new io(n)),U=D?i.fromEquirectangular(u):i.fromCubemap(u),U.texture.pmremVersion=u.pmremVersion,t.set(u,U),u.addEventListener("dispose",d),U.texture):null}}}return u}function o(u,w){return w===gn?u.mapping=Ni:w===Xs&&(u.mapping=tn),u}function f(u){let w=0,D=6;for(let g=0;g<D;g++)u[g]!==void 0&&w++;return w===D}function c(u){let w=u.target;w.removeEventListener("dispose",c);let D=e.get(w);D!==void 0&&(e.delete(w),D.dispose())}function d(u){let w=u.target;w.removeEventListener("dispose",d);let D=t.get(w);D!==void 0&&(t.delete(w),D.dispose())}function p(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function pu(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&mi("WebGLRenderer: "+i+" extension not supported."),s}}}function wu(n,e,t,i){let s={},a=new WeakMap,r=new FinalizationRegistry(D=>delete s[D]);function o(D){f(D.target)}function f(D){D.index!==null&&e.remove(D.index);for(let U in D.attributes)e.remove(D.attributes[U]);D.removeEventListener("dispose",o),delete s[D.id],r.unregister(D);let g=a.get(D);g&&(e.remove(g),a.delete(D)),i.releaseStatesOfGeometry(D),D.isInstancedBufferGeometry===!0&&delete D._maxInstanceCount,t.memory.geometries--}function c(D,g){return s[g.id]!==void 0||(g.addEventListener("dispose",o),s[g.id]=new WeakRef(g),r.register(g,g.id,g),t.memory.geometries++),g}function d(D){let g=D.attributes;for(let U in g)e.update(g[U],n.ARRAY_BUFFER)}function p(D){let g=D.index,U=D.attributes.position,l=0;if(U===void 0)return;let m=g!==null?g.count:U.count-1,b=U.count>=65535?_s:$s,E=new b(Math.ceil(m/3)*6,1),P=E.array;if(g!==null){let h=g.array;l=g.version;for(let $=0,x=0;$<m;$+=3){let S=h[$+0],B=h[$+1],y=h[$+2];P[x++]=S,P[x++]=B,P[x++]=B,P[x++]=y,P[x++]=y,P[x++]=S}}else{l=U.version;for(let h=0,$=0;h<m;h+=3){let x=h+0,S=h+1,B=h+2;P[$++]=x,P[$++]=S,P[$++]=S,P[$++]=B,P[$++]=B,P[$++]=x}}E.version=l;let C=a.get(D);C&&e.remove(C),a.set(D,E)}function u(D){let g=a.get(D);if(g){let U=D.index;U!==null&&g.version<U.version&&p(D)}else p(D);return a.get(D)}function w(){for(let D in s){let g=s[D].deref();g!==void 0&&f(g)}}return{get:c,update:d,getWireframeAttribute:u,dispose:w}}function Du(n,e,t){let i;function s(p){i=p}let a,r;function o(p){a=p.type,r=p.bytesPerElement}function f(p,u){n.drawElements(i,u,a,p*r),t.update(u,i,1)}function c(p,u,w){w!==0&&(n.drawElementsInstanced(i,u,a,p*r,w),t.update(u,i,w))}function d(p,u,w){if(w===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,a,p,0,w);let g=0;for(let U=0;U<w;U++)g+=u[U];t.update(g,i,1)}this.setMode=s,this.setIndex=o,this.render=f,this.renderInstances=c,this.renderMultiDraw=d}function Eu(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=o*(a/3);break;case n.LINES:t.lines+=o*(a/2);break;case n.LINE_STRIP:t.lines+=o*(a-1);break;case n.LINE_LOOP:t.lines+=o*a;break;case n.POINTS:t.points+=o*a;break;default:Ie("WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Cu(n,e,t){let i=new WeakMap,s=new et;function a(r,o,f){let c=r.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=d!==void 0?d.length:0,u=i.get(o);if(u===void 0||u.count!==p){let x=function(){h.dispose(),i.delete(o),o.removeEventListener("dispose",x)};u!==void 0&&u.texture.dispose();let w=o.morphAttributes.position!==void 0,D=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,U=o.morphAttributes.position||[],l=o.morphAttributes.normal||[],m=o.morphAttributes.color||[],b=0;w===!0&&(b=1),D===!0&&(b=2),g===!0&&(b=3);let E=o.attributes.position.count*b,P=1;E>e.maxTextureSize&&(P=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let C=new Float32Array(E*P*4*p),h=new ms(C,E,P,p);h.type=Yt,h.needsUpdate=!0;let $=b*4;for(let S=0;S<p;S++){let B=U[S],y=l[S],M=m[S],O=E*P*4*S;for(let V=0;V<B.count;V++){let z=V*$;w===!0&&(s.fromBufferAttribute(B,V),C[O+z+0]=s.x,C[O+z+1]=s.y,C[O+z+2]=s.z,C[O+z+3]=0),D===!0&&(s.fromBufferAttribute(y,V),C[O+z+4]=s.x,C[O+z+5]=s.y,C[O+z+6]=s.z,C[O+z+7]=0),g===!0&&(s.fromBufferAttribute(M,V),C[O+z+8]=s.x,C[O+z+9]=s.y,C[O+z+10]=s.z,C[O+z+11]=M.itemSize===4?s.w:1)}}u={count:p,texture:h,size:new Ve(E,P)},i.set(o,u),o.addEventListener("dispose",x)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)f.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let w=0;for(let g=0;g<c.length;g++)w+=c[g];let D=o.morphTargetsRelative?1:1-w;f.getUniforms().setValue(n,"morphTargetBaseInfluence",D),f.getUniforms().setValue(n,"morphTargetInfluences",c)}f.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),f.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:a}}function Pu(n,e,t,i,s){let a=new WeakMap;function r(c){let d=s.render.frame,p=c.geometry,u=e.get(c,p);if(a.get(u)!==d&&(e.update(u),a.set(u,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",f)===!1&&c.addEventListener("dispose",f),a.get(c)!==d&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),a.set(c,d))),c.isSkinnedMesh){let w=c.skeleton;a.get(w)!==d&&(w.update(),a.set(w,d))}return u}function o(){a=new WeakMap}function f(c){let d=c.target;d.removeEventListener("dispose",f),i.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:r,dispose:o}}var Tu={[t0]:"LINEAR_TONE_MAPPING",[i0]:"REINHARD_TONE_MAPPING",[n0]:"CINEON_TONE_MAPPING",[Ws]:"ACES_FILMIC_TONE_MAPPING",[a0]:"AGX_TONE_MAPPING",[r0]:"NEUTRAL_TONE_MAPPING",[s0]:"CUSTOM_TONE_MAPPING"};function mu(n,e,t,i,s,a){let r=new kt(e,t,{type:n,depthBuffer:s,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,f=null,c=null,d=new Tt;d.setAttribute("position",new Ut([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Ut([0,2,0,0,2,0],2));let p=new Ka({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Mt(d,p),w=new Ns(-1,1,1,-1,0,1),D=null,g=null,U=!1,l,m=null,b=[],E=!1,P=performance.now();this.setSize=function(C,h){r.setSize(C,h),o!==null&&o.setSize(C,h),f!==null&&f.setSize(C,h);for(let $=0;$<b.length;$++){let x=b[$];x.setSize&&x.setSize(C,h)}},this.setEffects=function(C){b=C,E=b.length>0&&b[0].isRenderPass===!0;let h=r.width,$=r.height;b.length>0&&o===null&&(o=new kt(h,$,{type:Ei,depthBuffer:!1,stencilBuffer:!1}),f=new kt(h,$,{type:Ei,depthBuffer:!1,stencilBuffer:!1}));let x=s===!0&&b.some(S=>S.needsDepthTexture===!0);x!==(r.depthTexture!==null)&&(x===!0&&c===null&&(c=new Ii(h,$),a===!0&&(c.format=_i,c.type=$n)),r.dispose(),r.depthTexture=x?c:null,r.resolveDepthBuffer=x,r.storeMultisampledDepthBuffer=x);for(let S=0;S<b.length;S++){let B=b[S];B.setSize&&B.setSize(h,$),x&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(c)}},this.begin=function(C,h){if(U||C.toneMapping===$i&&b.length===0)return!1;if(m=h,h!==null){let $=h.width,x=h.height;(r.width!==$||r.height!==x)&&this.setSize($,x)}return E===!1&&C.setRenderTarget(r),l=C.toneMapping,C.toneMapping=$i,!0},this.hasRenderPass=function(){return E},this.end=function(C){C.toneMapping=l,U=!0;let h=performance.now(),$=(h-P)/1e3;P=h;let x=r,S=o;for(let B=0;B<b.length;B++){let y=b[B];y.enabled!==!1&&(y.render(C,S,x,$),y.needsSwap!==!1&&(x=S,S=S===o?f:o))}if(D!==C.outputColorSpace||g!==C.toneMapping){D=C.outputColorSpace,g=C.toneMapping,p.defines={},Ke.getTransfer(D)===rt&&(p.defines.SRGB_TRANSFER="");let B=Tu[g];B&&(p.defines[B]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=x.texture,C.setRenderTarget(m),C.render(u,w),m=null,U=!1},this.isCompositing=function(){return U},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),f!==null&&f.dispose(),c!==null&&c.dispose(),d.dispose(),p.dispose()}}var j3=new At,ec=new Ii(1,1),tc=new Rs(1),ic=new ms,nc=new qa,sc=new Ms,M3=[],R3=[],y3=new Float32Array(16),F3=new Float32Array(9),O3=new Float32Array(4);function rs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,a=M3[s];if(a===void 0&&(a=new Float32Array(s),M3[s]=a),e!==0){i.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,n[r].toArray(a,o)}return a}function St(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function xt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function so(n,e){let t=R3[e];t===void 0&&(t=new Int32Array(e),R3[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function gu(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Au(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;n.uniform2fv(this.addr,e),xt(t,e)}}function $u(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(St(t,e))return;n.uniform3fv(this.addr,e),xt(t,e)}}function _u(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;n.uniform4fv(this.addr,e),xt(t,e)}}function bu(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(St(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),xt(t,e)}else{if(St(t,i))return;O3.set(i),n.uniformMatrix2fv(this.addr,!1,O3),xt(t,i)}}function Su(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(St(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),xt(t,e)}else{if(St(t,i))return;F3.set(i),n.uniformMatrix3fv(this.addr,!1,F3),xt(t,i)}}function xu(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(St(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),xt(t,e)}else{if(St(t,i))return;y3.set(i),n.uniformMatrix4fv(this.addr,!1,y3),xt(t,i)}}function vu(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Bu(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;n.uniform2iv(this.addr,e),xt(t,e)}}function Mu(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;n.uniform3iv(this.addr,e),xt(t,e)}}function Ru(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;n.uniform4iv(this.addr,e),xt(t,e)}}function yu(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Fu(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;n.uniform2uiv(this.addr,e),xt(t,e)}}function Ou(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;n.uniform3uiv(this.addr,e),xt(t,e)}}function Iu(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;n.uniform4uiv(this.addr,e),xt(t,e)}}function ao(n){return n.version===0&&(n.compareFunction=D0,n.needsUpdate=!0),n}function Vu(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_2D_SHADOW?a=ao(ec):a=j3,t.setTexture2D(e||a,s)}function Qu(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||nc,s)}function Lu(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_CUBE_SHADOW?a=ao(tc):a=sc,t.setTextureCube(e||a,s)}function Nu(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||ic,s)}function Hu(n){switch(n){case 5126:return gu;case 35664:return Au;case 35665:return $u;case 35666:return _u;case 35674:return bu;case 35675:return Su;case 35676:return xu;case 5124:case 35670:return vu;case 35667:case 35671:return Bu;case 35668:case 35672:return Mu;case 35669:case 35673:return Ru;case 5125:return yu;case 36294:return Fu;case 36295:return Ou;case 36296:return Iu;case 35678:case 36198:case 36298:case 36306:case 35682:return Vu;case 35679:case 36299:case 36307:return Qu;case 35680:case 36300:case 36308:case 36293:return Lu;case 36289:case 36303:case 36311:case 36292:return Nu}}function Gu(n,e){n.uniform1fv(this.addr,e)}function Wu(n,e){let t=rs(e,this.size,2);n.uniform2fv(this.addr,t)}function Xu(n,e){let t=rs(e,this.size,3);n.uniform3fv(this.addr,t)}function zu(n,e){let t=rs(e,this.size,4);n.uniform4fv(this.addr,t)}function Yu(n,e){let t=rs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Ju(n,e){let t=rs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function qu(n,e){let t=rs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function ku(n,e){n.uniform1iv(this.addr,e)}function Zu(n,e){n.uniform2iv(this.addr,e)}function Ku(n,e){n.uniform3iv(this.addr,e)}function ju(n,e){n.uniform4iv(this.addr,e)}function eU(n,e){n.uniform1uiv(this.addr,e)}function tU(n,e){n.uniform2uiv(this.addr,e)}function iU(n,e){n.uniform3uiv(this.addr,e)}function nU(n,e){n.uniform4uiv(this.addr,e)}function sU(n,e,t){let i=this.cache,s=e.length,a=so(t,s);St(i,a)||(n.uniform1iv(this.addr,a),xt(i,a));let r;this.type===n.SAMPLER_2D_SHADOW?r=ao(ec):r=j3;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||r,a[o])}function aU(n,e,t){let i=this.cache,s=e.length,a=so(t,s);St(i,a)||(n.uniform1iv(this.addr,a),xt(i,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||nc,a[r])}function rU(n,e,t){let i=this.cache,s=e.length,a=so(t,s);St(i,a)||(n.uniform1iv(this.addr,a),xt(i,a));let r;this.type===n.SAMPLER_CUBE_SHADOW?r=ao(tc):r=sc;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||r,a[o])}function oU(n,e,t){let i=this.cache,s=e.length,a=so(t,s);St(i,a)||(n.uniform1iv(this.addr,a),xt(i,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||ic,a[r])}function fU(n){switch(n){case 5126:return Gu;case 35664:return Wu;case 35665:return Xu;case 35666:return zu;case 35674:return Yu;case 35675:return Ju;case 35676:return qu;case 5124:case 35670:return ku;case 35667:case 35671:return Zu;case 35668:case 35672:return Ku;case 35669:case 35673:return ju;case 5125:return eU;case 36294:return tU;case 36295:return iU;case 36296:return nU;case 35678:case 36198:case 36298:case 36306:case 35682:return sU;case 35679:case 36299:case 36307:return aU;case 35680:case 36300:case 36308:case 36293:return rU;case 36289:case 36303:case 36311:case 36292:return oU}}var S0=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Hu(t.type)}},x0=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=fU(t.type)}},v0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let a=0,r=s.length;a!==r;++a){let o=s[a];o.setValue(e,t[o.id],i)}}},$0=/(\w+)(\])?(\[|\.)?/g;function I3(n,e){n.seq.push(e),n.map[e.id]=e}function cU(n,e,t){let i=n.name,s=i.length;for($0.lastIndex=0;;){let a=$0.exec(i),r=$0.lastIndex,o=a[1],f=a[2]==="]",c=a[3];if(f&&(o=o|0),c===void 0||c==="["&&r+2===s){I3(t,c===void 0?new S0(o,n,e):new x0(o,n,e));break}else{let p=t.map[o];p===void 0&&(p=new v0(o),I3(t,p)),t=p}}}var ss=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let o=e.getActiveUniform(t,r),f=e.getUniformLocation(t,o.name);cU(o,f,this)}let s=[],a=[];for(let r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(e,t,i,s){let a=this.map[t];a!==void 0&&a.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let a=0,r=t.length;a!==r;++a){let o=t[a],f=i[o.id];f.needsUpdate!==!1&&o.setValue(e,f.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,a=e.length;s!==a;++s){let r=e[s];r.id in t&&i.push(r)}return i}};function V3(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var lU=37297,hU=0;function dU(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){let o=r+1;i.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return i.join(`
`)}var Q3=new Ne;function uU(n){Ke._getMatrix(Q3,Ke.workingColorSpace,n);let e=`mat3( ${Q3.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(n)){case Ps:return[e,"LinearTransferOETF"];case rt:return[e,"sRGBTransferOETF"];default:return Re("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function L3(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),a=(n.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+dU(n.getShaderSource(e),o)}else return a}function UU(n,e){let t=uU(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var pU={[t0]:"Linear",[i0]:"Reinhard",[n0]:"Cineon",[Ws]:"ACESFilmic",[a0]:"AgX",[r0]:"Neutral",[s0]:"Custom"};function wU(n,e){let t=pU[e];return t===void 0?(Re("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var jr=new H;function DU(){Ke.getLuminanceCoefficients(jr);let n=jr.x.toFixed(4),e=jr.y.toFixed(4),t=jr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function EU(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(js).join(`
`)}function CU(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function PU(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let a=n.getActiveAttrib(e,s),r=a.name,o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:n.getAttribLocation(e,r),locationSize:o}}return t}function js(n){return n!==""}function N3(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function H3(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var TU=/^[ \t]*#include +<([\w\d./]+)>/gm;function B0(n){return n.replace(TU,mU)}function mU(n,e){let t=Je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return B0(t)}var gU=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function G3(n){return n.replace(gU,AU)}function AU(n,e,t,i){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function W3(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var $U={[Gs]:"SHADOWMAP_TYPE_PCF",[es]:"SHADOWMAP_TYPE_VSM"};function _U(n){return $U[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var bU={[tn]:"ENVMAP_MODE_REFRACTION"};function SU(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":bU[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var xU={[e0]:"ENVMAP_BLENDING_MULTIPLY",[o3]:"ENVMAP_BLENDING_MIX",[f3]:"ENVMAP_BLENDING_ADD"};function vU(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":xU[n.combine]||"ENVMAP_BLENDING_NONE"}function BU(n,e,t,i){let s=n.getContext(),a=t.defines,r=t.vertexShader,o=t.fragmentShader,f=_U(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=SU(t),p=vU(t),u=EU(t),w=CU(a),D=s.createProgram(),g,U,l=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w].filter(js).join(`
`),g.length>0&&(g+=`
`),U=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w].filter(js).join(`
`),U.length>0&&(U+=`
`)):(g=[W3(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(js).join(`
`),U=[W3(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$i?"#define TONE_MAPPING":"",t.toneMapping!==$i?Je.tonemapping_pars_fragment:"",t.toneMapping!==$i?wU("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,UU("linearToOutputTexel",t.outputColorSpace),DU(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(js).join(`
`)),r=B0(r),r=N3(r,t),r=H3(r,t),o=B0(o),o=N3(o,t),o=H3(o,t),r=G3(r),o=G3(o),t.isRawShaderMaterial!==!0&&(l=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,U=["#define varying in",t.glslVersion===E0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===E0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+U);let m=l+g+r,b=l+U+o,E=V3(s,s.VERTEX_SHADER,m),P=V3(s,s.FRAGMENT_SHADER,b);s.attachShader(D,E),s.attachShader(D,P),t.index0AttributeName!==void 0?s.bindAttribLocation(D,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(D,0,"position"),s.linkProgram(D);function C(S){if(n.debug.checkShaderErrors){let B=s.getProgramInfoLog(D)||"",y=s.getShaderInfoLog(E)||"",M=s.getShaderInfoLog(P)||"",O=B.trim(),V=y.trim(),z=M.trim(),L=!0,K=!0;if(s.getProgramParameter(D,s.LINK_STATUS)===!1)if(L=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,D,E,P);else{let G=L3(s,E,"vertex"),ee=L3(s,P,"fragment");Ie("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(D,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+O+`
`+G+`
`+ee)}else O!==""?Re("WebGLProgram: Program Info Log:",O):(V===""||z==="")&&(K=!1);K&&(S.diagnostics={runnable:L,programLog:O,vertexShader:{log:V,prefix:g},fragmentShader:{log:z,prefix:U}})}s.deleteShader(E),s.deleteShader(P),h=new ss(s,D),$=PU(s,D)}let h;this.getUniforms=function(){return h===void 0&&C(this),h};let $;this.getAttributes=function(){return $===void 0&&C(this),$};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(D,lU)),x},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(D),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=hU++,this.cacheKey=e,this.usedTimes=1,this.program=D,this.vertexShader=E,this.fragmentShader=P,this}var MU=0,M0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new R0(e),t.set(e,i)),i}},R0=class{constructor(e){this.id=MU++,this.code=e,this.usedTimes=0}};function RU(n){return n===nn||n===ks||n===Zs}function yU(n,e,t,i,s,a){let r=new gs,o=new M0,f=new Set,c=[],d=new Map,p=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(h){return f.add(h),h===0?"uv":`uv${h}`}function D(h,$,x,S,B,y){let M=S.fog,O=B.geometry,V=h.isMeshStandardMaterial||h.isMeshLambertMaterial||h.isMeshPhongMaterial?S.environment:null,z=h.isMeshStandardMaterial||h.isMeshLambertMaterial&&!h.envMap||h.isMeshPhongMaterial&&!h.envMap,L=e.get(h.envMap||V,z),K=u[h.type],G=i.precision;h.precision!==null&&(G=i.getMaxPrecision(h.precision),G!==h.precision&&Re("WebGLProgram.getParameters:",h.precision,"not supported, using",G,"instead."));let ee=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,J=ee!==void 0?ee.length:0,re=0;O.morphAttributes.position!==void 0&&(re=1),O.morphAttributes.normal!==void 0&&(re=2),O.morphAttributes.color!==void 0&&(re=3);let pe,W,te,ce;if(K){let Ce=Si[K];pe=Ce.vertexShader,W=Ce.fragmentShader}else{pe=h.vertexShader,W=h.fragmentShader;let Ce=o.getVertexShaderStage(h),Ye=o.getFragmentShaderStage(h);o.update(h,Ce,Ye),te=Ce.id,ce=Ye.id}let De=n.getRenderTarget(),ne=n.state.buffers.depth.getReversed(),Ae=B.isInstancedMesh===!0,ye=B.isBatchedMesh===!0,we=!!h.map,$e=!!h.matcap,He=!!L,_e=He&&L.isPMREMTexture===!0,Le=!!h.aoMap,We=!!h.lightMap,st=!!h.bumpMap&&h.wireframe===!1,ze=!!h.normalMap,Pt=!!h.displacementMap,ot=!!h.emissiveMap,Dt=!!h.metalnessMap,vt=!!h.roughnessMap,wt=h.anisotropy>0,F=h.clearcoat>0,Et=h.diffuseRoughness>0,ke=h.dispersion>0,at=h.retroreflectivity>0,he=h.iridescence>0,lt=h.sheen>0,ge=h.transmission>0,Be=wt&&!!h.anisotropyMap,_=F&&!!h.clearcoatMap,T=F&&!!h.clearcoatNormalMap,I=F&&!!h.clearcoatRoughnessMap,Q=Et&&!!h.diffuseRoughnessMap,Y=he&&!!h.iridescenceMap,ie=he&&!!h.iridescenceThicknessMap,se=lt&&!!h.sheenColorMap,Z=lt&&!!h.sheenRoughnessMap,k=!!h.specularMap,fe=!!h.specularColorMap,me=!!h.specularIntensityMap,v=ge&&!!h.transmissionMap,j=ge&&!!h.thicknessMap,ae=!!h.gradientMap,le=!!h.alphaMap,de=h.alphaTest>0,Ee=!!h.alphaHash,Oe=!!h.extensions,oe=$i;h.toneMapped&&(De===null||De.isXRRenderTarget===!0)&&(oe=n.toneMapping);let Xe=_e?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,ve={shaderID:K,shaderType:h.type,shaderName:h.name,vertexShader:pe,fragmentShader:W,defines:h.defines,customVertexShaderID:te,customFragmentShaderID:ce,isRawShaderMaterial:h.isRawShaderMaterial===!0,glslVersion:h.glslVersion,precision:G,batching:ye,batchingColor:ye&&B._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&B.instanceColor!==null,instancingMorph:Ae&&B.morphTexture!==null,outputColorSpace:De===null?n.outputColorSpace:De.isXRRenderTarget===!0?De.texture.colorSpace:Ke.workingColorSpace,alphaToCoverage:!!h.alphaToCoverage,map:we,matcap:$e,envMap:He,envMapMode:He&&L.mapping,envMapPMREM:_e,envMapMaxLod:_e?Xe.length-1:null,envMapSize:_e?Xe[0].width:null,aoMap:Le,lightMap:We,bumpMap:st,normalMap:ze,displacementMap:Pt,emissiveMap:ot,normalMapObjectSpace:ze&&h.normalMapType===d3,normalMapTangentSpace:ze&&h.normalMapType===kr,packedNormalMap:ze&&h.normalMapType===kr&&RU(h.normalMap.format),metalnessMap:Dt,roughnessMap:vt,anisotropy:wt,anisotropyMap:Be,clearcoat:F,clearcoatMap:_,clearcoatNormalMap:T,clearcoatRoughnessMap:I,diffuseRoughness:Et,diffuseRoughnessMap:Q,dispersion:ke,retroreflection:at,iridescence:he,iridescenceMap:Y,iridescenceThicknessMap:ie,sheen:lt,sheenColorMap:se,sheenRoughnessMap:Z,specularMap:k,specularColorMap:fe,specularIntensityMap:me,transmission:ge,transmissionMap:v,thicknessMap:j,gradientMap:ae,opaque:h.transparent===!1&&h.blending===ts&&h.alphaToCoverage===!1,alphaMap:le,alphaTest:de,alphaHash:Ee,combine:h.combine,mapUv:we&&w(h.map.channel),aoMapUv:Le&&w(h.aoMap.channel),lightMapUv:We&&w(h.lightMap.channel),bumpMapUv:st&&w(h.bumpMap.channel),normalMapUv:ze&&w(h.normalMap.channel),displacementMapUv:Pt&&w(h.displacementMap.channel),emissiveMapUv:ot&&w(h.emissiveMap.channel),metalnessMapUv:Dt&&w(h.metalnessMap.channel),roughnessMapUv:vt&&w(h.roughnessMap.channel),anisotropyMapUv:Be&&w(h.anisotropyMap.channel),clearcoatMapUv:_&&w(h.clearcoatMap.channel),clearcoatNormalMapUv:T&&w(h.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:I&&w(h.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Q&&w(h.diffuseRoughnessMap.channel),iridescenceMapUv:Y&&w(h.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&w(h.iridescenceThicknessMap.channel),sheenColorMapUv:se&&w(h.sheenColorMap.channel),sheenRoughnessMapUv:Z&&w(h.sheenRoughnessMap.channel),specularMapUv:k&&w(h.specularMap.channel),specularColorMapUv:fe&&w(h.specularColorMap.channel),specularIntensityMapUv:me&&w(h.specularIntensityMap.channel),transmissionMapUv:v&&w(h.transmissionMap.channel),thicknessMapUv:j&&w(h.thicknessMap.channel),alphaMapUv:le&&w(h.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ze||wt),vertexNormals:!!O.attributes.normal,vertexColors:h.vertexColors,vertexAlphas:h.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!O.attributes.uv&&(we||le),fog:!!M,useFog:h.fog===!0,fogExp2:!!M&&M.isFogExp2,flatShading:h.wireframe===!1&&(h.flatShading===!0||O.attributes.normal===void 0&&ze===!1&&(h.isMeshLambertMaterial||h.isMeshPhongMaterial||h.isMeshStandardMaterial||h.isMeshPhysicalMaterial)),sizeAttenuation:h.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:ne,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:re,numSunLights:$.sun.length,numDirLights:$.directional.length,numPointLights:$.point.length,numSpotLights:$.spot.length,numSpotLightMaps:$.spotLightMap.length,numRectAreaLights:$.rectArea.length,numHemiLights:$.hemi.length,numSunLightShadows:$.sunShadowMap.length,numDirLightShadows:$.directionalShadowMap.length,numPointLightShadows:$.pointShadowMap.length,numSpotLightShadows:$.spotShadowMap.length,numSpotLightShadowsWithMaps:$.numSpotLightShadowsWithMaps,numLightProbeGrids:y.filter(Ce=>Ce.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:h.dithering,shadowMapEnabled:n.shadowMap.enabled&&x.length>0,shadowMapType:n.shadowMap.type,toneMapping:oe,decodeVideoTexture:we&&h.map.isVideoTexture===!0&&Ke.getTransfer(h.map.colorSpace)===rt,decodeVideoTextureEmissive:ot&&h.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(h.emissiveMap.colorSpace)===rt,premultipliedAlpha:h.premultipliedAlpha,doubleSided:h.side===Xt,flipSided:h.side===Wt,useDepthPacking:h.depthPacking>=0,depthPacking:h.depthPacking||0,index0AttributeName:h.index0AttributeName,extensionClipCullDistance:Oe&&h.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&h.extensions.multiDraw===!0||ye)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:h.customProgramCacheKey()};return ve.vertexUv1s=f.has(1),ve.vertexUv2s=f.has(2),ve.vertexUv3s=f.has(3),f.clear(),ve}function g(h){let $=[];if(h.shaderID?$.push(h.shaderID):($.push(h.customVertexShaderID),$.push(h.customFragmentShaderID)),h.defines!==void 0)for(let x in h.defines)$.push(x),$.push(h.defines[x]);return h.isRawShaderMaterial===!1&&(U($,h),l($,h)),$.push(h.customProgramCacheKey),$.join()}function U(h,$){h.push($.precision),h.push($.outputColorSpace),h.push($.envMapMode),h.push($.envMapPMREM),h.push($.envMapMaxLod),h.push($.envMapSize),h.push($.mapUv),h.push($.alphaMapUv),h.push($.lightMapUv),h.push($.aoMapUv),h.push($.bumpMapUv),h.push($.normalMapUv),h.push($.displacementMapUv),h.push($.emissiveMapUv),h.push($.metalnessMapUv),h.push($.roughnessMapUv),h.push($.anisotropyMapUv),h.push($.clearcoatMapUv),h.push($.clearcoatNormalMapUv),h.push($.clearcoatRoughnessMapUv),h.push($.diffuseRoughnessMapUv),h.push($.iridescenceMapUv),h.push($.iridescenceThicknessMapUv),h.push($.sheenColorMapUv),h.push($.sheenRoughnessMapUv),h.push($.specularMapUv),h.push($.specularColorMapUv),h.push($.specularIntensityMapUv),h.push($.transmissionMapUv),h.push($.thicknessMapUv),h.push($.combine),h.push($.fogExp2),h.push($.sizeAttenuation),h.push($.morphTargetsCount),h.push($.numSunLights),h.push($.numDirLights),h.push($.numPointLights),h.push($.numSpotLights),h.push($.numSpotLightMaps),h.push($.numHemiLights),h.push($.numRectAreaLights),h.push($.numSunLightShadows),h.push($.numDirLightShadows),h.push($.numPointLightShadows),h.push($.numSpotLightShadows),h.push($.numSpotLightShadowsWithMaps),h.push($.numLightProbeGrids),h.push($.shadowMapType),h.push($.toneMapping),h.push($.numClippingPlanes),h.push($.numClipIntersection),h.push($.depthPacking)}function l(h,$){r.disableAll(),$.instancing&&r.enable(0),$.instancingColor&&r.enable(1),$.instancingMorph&&r.enable(2),$.matcap&&r.enable(3),$.envMap&&r.enable(4),$.normalMapObjectSpace&&r.enable(5),$.normalMapTangentSpace&&r.enable(6),$.clearcoat&&r.enable(7),$.iridescence&&r.enable(8),$.alphaTest&&r.enable(9),$.vertexColors&&r.enable(10),$.vertexAlphas&&r.enable(11),$.vertexUv1s&&r.enable(12),$.vertexUv2s&&r.enable(13),$.vertexUv3s&&r.enable(14),$.vertexTangents&&r.enable(15),$.anisotropy&&r.enable(16),$.alphaHash&&r.enable(17),$.batching&&r.enable(18),$.dispersion&&r.enable(19),$.retroreflection&&r.enable(24),$.diffuseRoughness&&r.enable(25),$.batchingColor&&r.enable(20),$.gradientMap&&r.enable(21),$.packedNormalMap&&r.enable(22),$.vertexNormals&&r.enable(23),h.push(r.mask),r.disableAll(),$.fog&&r.enable(0),$.useFog&&r.enable(1),$.flatShading&&r.enable(2),$.logarithmicDepthBuffer&&r.enable(3),$.reversedDepthBuffer&&r.enable(4),$.skinning&&r.enable(5),$.morphTargets&&r.enable(6),$.morphNormals&&r.enable(7),$.morphColors&&r.enable(8),$.premultipliedAlpha&&r.enable(9),$.shadowMapEnabled&&r.enable(10),$.doubleSided&&r.enable(11),$.flipSided&&r.enable(12),$.useDepthPacking&&r.enable(13),$.dithering&&r.enable(14),$.transmission&&r.enable(15),$.sheen&&r.enable(16),$.opaque&&r.enable(17),$.pointsUvs&&r.enable(18),$.decodeVideoTexture&&r.enable(19),$.decodeVideoTextureEmissive&&r.enable(20),$.alphaToCoverage&&r.enable(21),$.numLightProbeGrids>0&&r.enable(22),$.hasPositionAttribute&&r.enable(23),h.push(r.mask)}function m(h){let $=u[h.type],x;if($){let S=Si[$];x=$3.clone(S.uniforms)}else x=h.uniforms;return x}function b(h,$){let x=d.get($);return x!==void 0?++x.usedTimes:(x=new BU(n,$,h,s),c.push(x),d.set($,x)),x}function E(h){if(--h.usedTimes===0){let $=c.indexOf(h);c[$]=c[c.length-1],c.pop(),d.delete(h.cacheKey),h.destroy()}}function P(h){o.remove(h)}function C(){o.dispose()}return{getParameters:D,getProgramCacheKey:g,getUniforms:m,acquireProgram:b,releaseProgram:E,releaseShaderCache:P,programs:c,dispose:C}}function FU(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function i(r){n.delete(r)}function s(r,o,f){n.get(r)[o]=f}function a(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:a}}function OU(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function X3(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function z3(){let n=[],e=0,t=[],i=[],s=[];function a(){e=0,t.length=0,i.length=0,s.length=0}function r(u){let w=0;return u.isInstancedMesh&&(w+=2),u.isSkinnedMesh&&(w+=1),w}function o(u,w,D,g,U,l){let m=n[e];return m===void 0?(m={id:u.id,object:u,geometry:w,material:D,materialVariant:r(u),groupOrder:g,renderOrder:u.renderOrder,z:U,group:l},n[e]=m):(m.id=u.id,m.object=u,m.geometry=w,m.material=D,m.materialVariant=r(u),m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=U,m.group=l),e++,m}function f(u,w,D,g,U,l,m){m.reversedDepth===!0&&(U=-U);let b=o(u,w,D,g,U,l);D.transmission>0?i.push(b):D.transparent===!0?s.push(b):t.push(b)}function c(u,w,D,g,U,l){let m=o(u,w,D,g,U,l);D.transmission>0?i.unshift(m):D.transparent===!0?s.unshift(m):t.unshift(m)}function d(u,w){t.length>1&&t.sort(u||OU),i.length>1&&i.sort(w||X3),s.length>1&&s.sort(w||X3)}function p(){for(let u=e,w=n.length;u<w;u++){let D=n[u];if(D.id===null)break;D.id=null,D.object=null,D.geometry=null,D.material=null,D.group=null}}return{opaque:t,transmissive:i,transparent:s,init:a,push:f,unshift:c,finish:p,sort:d}}function IU(){let n=new WeakMap;function e(i,s){let a=n.get(i),r;return a===void 0?(r=new z3,n.set(i,[r])):s>=a.length?(r=new z3,a.push(r)):r=a[s],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function VU(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new Fe};break;case"SpotLight":t={position:new H,direction:new H,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new H,halfWidth:new H,halfHeight:new H};break}return n[e.id]=t,t}}}function QU(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var LU=0;function NU(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function HU(n){let e=new VU,t=QU(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new H,a=new Ge,r=new Ge;function o(c){let d=0,p=0,u=0,w=0,D=0,g=0,U=0,l=0,m=0,b=0,E=0,P=0,C=0,h=0,$=0,x=0;c.sort(NU);for(let B=0,y=c.length;B<y;B++){let M=c[B],O=M.color,V=M.intensity,z=M.distance,L=null;if(M.shadow&&M.shadow.map&&(M.shadow.map.texture.format===nn?L=M.shadow.map.texture:L=M.shadow.map.depthTexture||M.shadow.map.texture),M.isAmbientLight)d+=O.r*V,p+=O.g*V,u+=O.b*V;else if(M.isSunLight){let K=e.get(M);if(K.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let G=M.shadow,ee=t.get(M);ee.shadowIntensity=G.intensity,ee.shadowBias=G.bias,ee.shadowNormalBias=G.normalBias,ee.shadowRadius=G.radius,ee.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[D]=ee,i.sunShadowMap[D]=L;let J=G.getViewportCount();for(let re=0;re<J;re++)i.sunShadowMatrix[g+re]=G.getMatrix(re),i.sunShadowCascade[g+re]=G._cascadeData[re];g+=J,D++}i.sun[w]=K,w++}else if(M.isDirectionalLight){let K=e.get(M);if(K.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let G=M.shadow,ee=t.get(M);ee.shadowIntensity=G.intensity,ee.shadowBias=G.bias,ee.shadowNormalBias=G.normalBias,ee.shadowRadius=G.radius,ee.shadowMapSize=G.mapSize,i.directionalShadow[U]=ee,i.directionalShadowMap[U]=L,i.directionalShadowMatrix[U]=M.shadow.matrix,P++}i.directional[U]=K,U++}else if(M.isSpotLight){let K=e.get(M);K.position.setFromMatrixPosition(M.matrixWorld),K.color.copy(O).multiplyScalar(V),K.distance=z,K.coneCos=Math.cos(M.angle),K.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),K.decay=M.decay,i.spot[m]=K;let G=M.shadow;if(M.map&&(i.spotLightMap[$]=M.map,$++,G.updateMatrices(M),M.castShadow&&x++),i.spotLightMatrix[m]=G.matrix,M.castShadow){let ee=t.get(M);ee.shadowIntensity=G.intensity,ee.shadowBias=G.bias,ee.shadowNormalBias=G.normalBias,ee.shadowRadius=G.radius,ee.shadowMapSize=G.mapSize,i.spotShadow[m]=ee,i.spotShadowMap[m]=L,h++}m++}else if(M.isRectAreaLight){let K=e.get(M);K.color.copy(O).multiplyScalar(V),K.halfWidth.set(M.width*.5,0,0),K.halfHeight.set(0,M.height*.5,0),i.rectArea[b]=K,b++}else if(M.isPointLight){let K=e.get(M);if(K.color.copy(M.color).multiplyScalar(M.intensity),K.distance=M.distance,K.decay=M.decay,M.castShadow){let G=M.shadow,ee=t.get(M);ee.shadowIntensity=G.intensity,ee.shadowBias=G.bias,ee.shadowNormalBias=G.normalBias,ee.shadowRadius=G.radius,ee.shadowMapSize=G.mapSize,ee.shadowCameraNear=G.camera.near,ee.shadowCameraFar=G.camera.far,i.pointShadow[l]=ee,i.pointShadowMap[l]=L,i.pointShadowMatrix[l]=M.shadow.matrix,C++}i.point[l]=K,l++}else if(M.isHemisphereLight){let K=e.get(M);K.skyColor.copy(M.color).multiplyScalar(V),K.groundColor.copy(M.groundColor).multiplyScalar(V),i.hemi[E]=K,E++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Pe.LTC_FLOAT_1,i.rectAreaLTC2=Pe.LTC_FLOAT_2):(i.rectAreaLTC1=Pe.LTC_HALF_1,i.rectAreaLTC2=Pe.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=p,i.ambient[2]=u;let S=i.hash;(S.sunLength!==w||S.directionalLength!==U||S.pointLength!==l||S.spotLength!==m||S.rectAreaLength!==b||S.hemiLength!==E||S.numSunShadows!==D||S.numDirectionalShadows!==P||S.numPointShadows!==C||S.numSpotShadows!==h||S.numSpotMaps!==$)&&(i.sun.length=w,i.directional.length=U,i.spot.length=m,i.rectArea.length=b,i.point.length=l,i.hemi.length=E,i.sunShadow.length=D,i.sunShadowMap.length=D,i.sunShadowMatrix.length=g,i.sunShadowCascade.length=g,i.directionalShadow.length=P,i.directionalShadowMap.length=P,i.directionalShadowMatrix.length=P,i.pointShadow.length=C,i.pointShadowMap.length=C,i.pointShadowMatrix.length=C,i.spotShadow.length=h,i.spotShadowMap.length=h,i.spotLightMatrix.length=h+$-x,i.spotLightMap.length=$,i.numSpotLightShadowsWithMaps=x,S.sunLength=w,S.directionalLength=U,S.pointLength=l,S.spotLength=m,S.rectAreaLength=b,S.hemiLength=E,S.numSunShadows=D,S.numDirectionalShadows=P,S.numPointShadows=C,S.numSpotShadows=h,S.numSpotMaps=$,i.version=LU++)}function f(c,d){let p=0,u=0,w=0,D=0,g=0,U=0,l=d.matrixWorldInverse;for(let m=0,b=c.length;m<b;m++){let E=c[m];if(E.isSunLight){let P=i.sun[p];P.direction.setFromMatrixPosition(E.matrixWorld),P.direction.transformDirection(l),p++}else if(E.isDirectionalLight){let P=i.directional[u];P.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(l),u++}else if(E.isSpotLight){let P=i.spot[D];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(l),P.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(l),D++}else if(E.isRectAreaLight){let P=i.rectArea[g];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(l),r.identity(),a.copy(E.matrixWorld),a.premultiply(l),r.extractRotation(a),P.halfWidth.set(E.width*.5,0,0),P.halfHeight.set(0,E.height*.5,0),P.halfWidth.applyMatrix4(r),P.halfHeight.applyMatrix4(r),g++}else if(E.isPointLight){let P=i.point[w];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(l),w++}else if(E.isHemisphereLight){let P=i.hemi[U];P.direction.setFromMatrixPosition(E.matrixWorld),P.direction.transformDirection(l),U++}}}return{setup:o,setupView:f,state:i}}function Y3(n){let e=new HU(n),t=[],i=[],s=[];function a(p){d.camera=p,t.length=0,i.length=0,s.length=0}function r(p){p.isLightProbeGrid?s.push(p):t.push(p)}function o(p){i.push(p)}function f(){e.setup(t),s.sort((p,u)=>p.priority-u.priority||p.id-u.id)}function c(p){e.setupView(t,p)}let d={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:f,setupLightsView:c,pushLight:r,pushShadow:o}}function GU(n){let e=new WeakMap;function t(s,a=0){let r=e.get(s),o;return r===void 0?(o=new Y3(n),e.set(s,[o])):a>=r.length?(o=new Y3(n),r.push(o)):o=r[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var WU=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,XU=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,zU=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],YU=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],J3=new Ge,Ks=new H,_0=new H;function JU(n,e,t){let i=new qi,s=new Ve,a=new Ve,r=new et,o=new ja,f=new er,c={},d=t.maxTextureSize,p={[en]:Wt,[Wt]:en,[Xt]:Xt},u=new bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ve},radius:{value:4}},vertexShader:WU,fragmentShader:XU}),w=u.clone();w.defines.HORIZONTAL_PASS=1;let D=new Tt;D.setAttribute("position",new yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Mt(D,u),U=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gs;let l=this.type;this.render=function(C,h,$){if(U.enabled===!1||U.autoUpdate===!1&&U.needsUpdate===!1||C.length===0)return;this.type===Hf&&(Re("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Gs);let x=n.getRenderTarget(),S=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),y=n.state;y.setBlending(Tn),y.buffers.depth.getReversed()===!0?y.buffers.color.setClear(0,0,0,0):y.buffers.color.setClear(1,1,1,1),y.buffers.depth.setTest(!0),y.setScissorTest(!1);let M=l!==this.type;M&&h.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(V=>V.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,V=C.length;O<V;O++){let z=C[O],L=z.shadow;if(L===void 0){Re("WebGLShadowMap:",z,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let K=L.getFrameExtents();s.multiply(K),a.copy(L.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(a.x=Math.floor(d/K.x),s.x=a.x*K.x,L.mapSize.x=a.x),s.y>d&&(a.y=Math.floor(d/K.y),s.y=a.y*K.y,L.mapSize.y=a.y));let G=n.state.buffers.depth.getReversed();if(L.camera._reversedDepth=G,L.map===null||M===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===es){if(z.isPointLight){Re("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new kt(s.x,s.y,{format:nn,type:Ei,minFilter:_t,magFilter:_t,generateMipmaps:!1}),L.map.texture.name=z.name+".shadowMap",L.map.depthTexture=new Ii(s.x,s.y,Yt),L.map.depthTexture.name=z.name+".shadowMapDepth",L.map.depthTexture.format=gi,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=pt,L.map.depthTexture.magFilter=pt}else z.isPointLight?(L.map=new ea(s.x),L.map.depthTexture=new Rs(s.x,Di)):(L.map=new kt(s.x,s.y),L.map.depthTexture=new Ii(s.x,s.y,Di)),L.map.depthTexture.name=z.name+".shadowMap",L.map.depthTexture.format=gi,this.type===Gs?(L.map.depthTexture.compareFunction=G?w0:p0,L.map.depthTexture.minFilter=_t,L.map.depthTexture.magFilter=_t):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=pt,L.map.depthTexture.magFilter=pt);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==s.x||L.map.height!==s.y)&&L.map.setSize(s.x,s.y);let ee=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();z.isPointLight!==!0&&L.updateMatrices(z,$);let J=(L.camera.layers.mask&4294967294)!==0?L.camera.layers:$.layers;for(let re=0;re<ee;re++){let pe=L.getCamera(re);if(z.isPointLight){let W=L.camera,te=L.matrix,ce=z.distance||W.far;ce!==W.far&&(W.far=ce,W.updateProjectionMatrix()),Ks.setFromMatrixPosition(z.matrixWorld),W.position.copy(Ks),_0.copy(W.position),_0.add(zU[re]),W.up.copy(YU[re]),W.lookAt(_0),W.updateMatrixWorld(),te.makeTranslation(-Ks.x,-Ks.y,-Ks.z),J3.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),L._frustum.setFromProjectionMatrix(J3,W.coordinateSystem,W.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)n.setRenderTarget(L.map,re),n.clear();else{re===0&&(n.setRenderTarget(L.map),n.clear());let W=L.getViewport(re);r.set(a.x*W.x,a.y*W.y,a.x*W.z,a.y*W.w),y.viewport(r)}i=L.getFrustum(re),E(h,$,pe,z,J,this.type)}L.isPointLightShadow!==!0&&this.type===es&&m(L,$),L.needsUpdate=!1}l=this.type,U.needsUpdate=!1,n.setRenderTarget(x,S,B)};function m(C,h){let $=e.update(g);u.defines.VSM_SAMPLES!==C.blurSamples&&(u.defines.VSM_SAMPLES=C.blurSamples,w.defines.VSM_SAMPLES=C.blurSamples,u.needsUpdate=!0,w.needsUpdate=!0),C.mapPass===null?C.mapPass=new kt(s.x,s.y,{format:nn,type:Ei}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),u.uniforms.shadow_pass.value=C.map.depthTexture,u.uniforms.resolution.value.set(C.map.width,C.map.height),u.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(h,null,$,u,g,null),w.uniforms.shadow_pass.value=C.mapPass.texture,w.uniforms.resolution.value.set(C.map.width,C.map.height),w.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(h,null,$,w,g,null)}function b(C,h,$,x){let S=null,B=$.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(B!==void 0)S=B;else if(S=$.isPointLight===!0?f:o,n.localClippingEnabled&&h.clipShadows===!0&&Array.isArray(h.clippingPlanes)&&h.clippingPlanes.length!==0||h.displacementMap&&h.displacementScale!==0||h.alphaMap&&h.alphaTest>0||h.map&&h.alphaTest>0||h.alphaToCoverage===!0){let y=S.uuid,M=h.uuid,O=c[y];O===void 0&&(O={},c[y]=O);let V=O[M];V===void 0&&(V=S.clone(),O[M]=V,h.addEventListener("dispose",P)),S=V}if(S.visible=h.visible,S.wireframe=h.wireframe,x===es?S.side=h.shadowSide!==null?h.shadowSide:h.side:S.side=h.shadowSide!==null?h.shadowSide:p[h.side],S.alphaMap=h.alphaMap,S.alphaTest=h.alphaToCoverage===!0?.5:h.alphaTest,S.map=h.map,S.clipShadows=h.clipShadows,S.clippingPlanes=h.clippingPlanes,S.clipIntersection=h.clipIntersection,S.displacementMap=h.displacementMap,S.displacementScale=h.displacementScale,S.displacementBias=h.displacementBias,S.wireframeLinewidth=h.wireframeLinewidth,S.linewidth=h.linewidth,$.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let y=n.properties.get(S);y.light=$}return S}function E(C,h,$,x,S,B){if(C.visible===!1)return;if(C.layers.test(S)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&B===es)&&(!C.frustumCulled||C.intersectsFrustum(i))){C.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,C.matrixWorld);let O=e.update(C),V=C.material;if(Array.isArray(V)){let z=O.groups;for(let L=0,K=z.length;L<K;L++){let G=z[L],ee=V[G.materialIndex];if(ee&&ee.visible){let J=b(C,ee,x,B);C.onBeforeShadow(n,C,h,$,O,J,G),n.renderBufferDirect($,null,O,J,C,G),C.onAfterShadow(n,C,h,$,O,J,G)}}}else if(V.visible){let z=b(C,V,x,B);C.onBeforeShadow(n,C,h,$,O,z,null),n.renderBufferDirect($,null,O,z,C,null),C.onAfterShadow(n,C,h,$,O,z,null)}}let M=C.children;for(let O=0,V=M.length;O<V;O++)E(M[O],h,$,x,S,B)}function P(C){C.target.removeEventListener("dispose",P);for(let $ in c){let x=c[$],S=C.target.uuid;S in x&&(x[S].dispose(),delete x[S])}}}function qU(n,e){function t(){let v=!1,j=new et,ae=null,le=new et(0,0,0,0);return{setMask:function(de){ae!==de&&!v&&(n.colorMask(de,de,de,de),ae=de)},setLocked:function(de){v=de},setClear:function(de,Ee,Oe,oe,Xe){Xe===!0&&(de*=oe,Ee*=oe,Oe*=oe),j.set(de,Ee,Oe,oe),le.equals(j)===!1&&(n.clearColor(de,Ee,Oe,oe),le.copy(j))},reset:function(){v=!1,ae=null,le.set(-1,0,0,0)}}}function i(){let v=!1,j=!1,ae=null,le=null,de=null;return{setReversed:function(Ee){if(j!==Ee){let Oe=e.get("EXT_clip_control");Ee?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),j=Ee;let oe=de;de=null,this.setClear(oe)}},getReversed:function(){return j},setTest:function(Ee){Ee?ne(n.DEPTH_TEST):Ae(n.DEPTH_TEST)},setMask:function(Ee){ae!==Ee&&!v&&(n.depthMask(Ee),ae=Ee)},setFunc:function(Ee){if(j&&(Ee=g3[Ee]),le!==Ee){switch(Ee){case Ia:n.depthFunc(n.NEVER);break;case Va:n.depthFunc(n.ALWAYS);break;case Qa:n.depthFunc(n.LESS);break;case Wn:n.depthFunc(n.LEQUAL);break;case La:n.depthFunc(n.EQUAL);break;case Na:n.depthFunc(n.GEQUAL);break;case Ha:n.depthFunc(n.GREATER);break;case Ga:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}le=Ee}},setLocked:function(Ee){v=Ee},setClear:function(Ee){de!==Ee&&(de=Ee,j&&(Ee=1-Ee),n.clearDepth(Ee))},reset:function(){v=!1,ae=null,le=null,de=null,j=!1}}}function s(){let v=!1,j=null,ae=null,le=null,de=null,Ee=null,Oe=null,oe=null,Xe=null;return{setTest:function(ve){v||(ve?ne(n.STENCIL_TEST):Ae(n.STENCIL_TEST))},setMask:function(ve){j!==ve&&!v&&(n.stencilMask(ve),j=ve)},setFunc:function(ve,Ce,Ye){(ae!==ve||le!==Ce||de!==Ye)&&(n.stencilFunc(ve,Ce,Ye),ae=ve,le=Ce,de=Ye)},setOp:function(ve,Ce,Ye){(Ee!==ve||Oe!==Ce||oe!==Ye)&&(n.stencilOp(ve,Ce,Ye),Ee=ve,Oe=Ce,oe=Ye)},setLocked:function(ve){v=ve},setClear:function(ve){Xe!==ve&&(n.clearStencil(ve),Xe=ve)},reset:function(){v=!1,j=null,ae=null,le=null,de=null,Ee=null,Oe=null,oe=null,Xe=null}}}let a=new t,r=new i,o=new s,f={},c=new WeakMap,d={},p={},u={},w=new WeakMap,D=[],g=null,U=!1,l=null,m=null,b=null,E=null,P=null,C=null,h=null,$=new Fe(0,0,0),x=0,S=!1,B=null,y=null,M=null,O=null,V=null,z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,K=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(G)[1]),L=K>=1):G.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),L=K>=2);let ee=null,J={},re=n.getParameter(n.SCISSOR_BOX),pe=n.getParameter(n.VIEWPORT),W=new et().fromArray(re),te=new et().fromArray(pe);function ce(v,j,ae,le){let de=new Uint8Array(4),Ee=n.createTexture();n.bindTexture(v,Ee),n.texParameteri(v,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(v,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Oe=0;Oe<ae;Oe++)v===n.TEXTURE_3D||v===n.TEXTURE_2D_ARRAY?n.texImage3D(j,0,n.RGBA,1,1,le,0,n.RGBA,n.UNSIGNED_BYTE,de):n.texImage2D(j+Oe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,de);return Ee}let De={};De[n.TEXTURE_2D]=ce(n.TEXTURE_2D,n.TEXTURE_2D,1),De[n.TEXTURE_CUBE_MAP]=ce(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),De[n.TEXTURE_2D_ARRAY]=ce(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),De[n.TEXTURE_3D]=ce(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ne(n.DEPTH_TEST),r.setFunc(Wn),ze(!1),Pt(qo),ne(n.CULL_FACE),We(Tn);function ne(v){d[v]!==!0&&(n.enable(v),d[v]=!0)}function Ae(v){d[v]!==!1&&(n.disable(v),d[v]=!1)}function ye(v,j){return v===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===j&&u[n.READ_FRAMEBUFFER]===j?!1:(n.bindFramebuffer(n.FRAMEBUFFER,j),u[n.DRAW_FRAMEBUFFER]=j,u[n.READ_FRAMEBUFFER]=j,!0):u[v]===j?!1:(n.bindFramebuffer(v,j),u[v]=j,!0)}function we(v){return v===n.FRAMEBUFFER&&(v=n.DRAW_FRAMEBUFFER),u[v]||null}function $e(v,j){let ae=D,le=!1;if(v){ae=w.get(j),ae===void 0&&(ae=[],w.set(j,ae));let de=v.textures;if(ae.length!==de.length||ae[0]!==n.COLOR_ATTACHMENT0){for(let Ee=0,Oe=de.length;Ee<Oe;Ee++)ae[Ee]=n.COLOR_ATTACHMENT0+Ee;ae.length=de.length,le=!0}}else ae[0]!==n.BACK&&(ae[0]=n.BACK,le=!0);le&&n.drawBuffers(ae)}function He(v){return g!==v?(n.useProgram(v),g=v,!0):!1}let _e={[mn]:n.FUNC_ADD,[Wf]:n.FUNC_SUBTRACT,[Xf]:n.FUNC_REVERSE_SUBTRACT};_e[zf]=n.MIN,_e[Yf]=n.MAX;let Le={[Jf]:n.ZERO,[qf]:n.ONE,[kf]:n.SRC_COLOR,[Ko]:n.SRC_ALPHA,[i3]:n.SRC_ALPHA_SATURATE,[e3]:n.DST_COLOR,[Kf]:n.DST_ALPHA,[Zf]:n.ONE_MINUS_SRC_COLOR,[jo]:n.ONE_MINUS_SRC_ALPHA,[t3]:n.ONE_MINUS_DST_COLOR,[jf]:n.ONE_MINUS_DST_ALPHA,[n3]:n.CONSTANT_COLOR,[s3]:n.ONE_MINUS_CONSTANT_COLOR,[a3]:n.CONSTANT_ALPHA,[r3]:n.ONE_MINUS_CONSTANT_ALPHA};function We(v,j,ae,le,de,Ee,Oe,oe,Xe,ve){if(v===Tn){U===!0&&(Ae(n.BLEND),U=!1);return}if(U===!1&&(ne(n.BLEND),U=!0),v!==Gf){if(v!==l||ve!==S){if((m!==mn||P!==mn)&&(n.blendEquation(n.FUNC_ADD),m=mn,P=mn),ve)switch(v){case ts:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Li:n.blendFunc(n.ONE,n.ONE);break;case ko:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Zo:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ie("WebGLState: Invalid blending: ",v);break}else switch(v){case ts:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Li:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ko:Ie("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zo:Ie("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ie("WebGLState: Invalid blending: ",v);break}b=null,E=null,C=null,h=null,$.set(0,0,0),x=0,l=v,S=ve}return}de=de||j,Ee=Ee||ae,Oe=Oe||le,(j!==m||de!==P)&&(n.blendEquationSeparate(_e[j],_e[de]),m=j,P=de),(ae!==b||le!==E||Ee!==C||Oe!==h)&&(n.blendFuncSeparate(Le[ae],Le[le],Le[Ee],Le[Oe]),b=ae,E=le,C=Ee,h=Oe),(oe.equals($)===!1||Xe!==x)&&(n.blendColor(oe.r,oe.g,oe.b,Xe),$.copy(oe),x=Xe),l=v,S=!1}function st(v,j){v.side===Xt?Ae(n.CULL_FACE):ne(n.CULL_FACE);let ae=v.side===Wt;j&&(ae=!ae),ze(ae),v.blending===ts&&v.transparent===!1?We(Tn):We(v.blending,v.blendEquation,v.blendSrc,v.blendDst,v.blendEquationAlpha,v.blendSrcAlpha,v.blendDstAlpha,v.blendColor,v.blendAlpha,v.premultipliedAlpha),r.setFunc(v.depthFunc),r.setTest(v.depthTest),r.setMask(v.depthWrite),a.setMask(v.colorWrite);let le=v.stencilWrite;o.setTest(le),le&&(o.setMask(v.stencilWriteMask),o.setFunc(v.stencilFunc,v.stencilRef,v.stencilFuncMask),o.setOp(v.stencilFail,v.stencilZFail,v.stencilZPass)),Dt(v.polygonOffset,v.polygonOffsetFactor,v.polygonOffsetUnits),v.alphaToCoverage===!0?ne(n.SAMPLE_ALPHA_TO_COVERAGE):Ae(n.SAMPLE_ALPHA_TO_COVERAGE)}function ze(v){B!==v&&(v?n.frontFace(n.CW):n.frontFace(n.CCW),B=v)}function Pt(v){v!==Lf?(ne(n.CULL_FACE),v!==y&&(v===qo?n.cullFace(n.BACK):v===Nf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ae(n.CULL_FACE),y=v}function ot(v){v!==M&&(L&&n.lineWidth(v),M=v)}function Dt(v,j,ae){v?(ne(n.POLYGON_OFFSET_FILL),(O!==j||V!==ae)&&(O=j,V=ae,r.getReversed()&&(j=-j,ae=-ae),n.polygonOffset(j,ae))):Ae(n.POLYGON_OFFSET_FILL)}function vt(v){v?ne(n.SCISSOR_TEST):Ae(n.SCISSOR_TEST)}function wt(v){v===void 0&&(v=n.TEXTURE0+z-1),ee!==v&&(n.activeTexture(v),ee=v)}function F(v,j,ae){ae===void 0&&(ee===null?ae=n.TEXTURE0+z-1:ae=ee);let le=J[ae];le===void 0&&(le={type:void 0,texture:void 0},J[ae]=le),(le.type!==v||le.texture!==j)&&(ee!==ae&&(n.activeTexture(ae),ee=ae),n.bindTexture(v,j||De[v]),le.type=v,le.texture=j)}function Et(){let v=J[ee];v!==void 0&&v.type!==void 0&&(n.bindTexture(v.type,null),v.type=void 0,v.texture=void 0)}function ke(){try{n.compressedTexImage2D(...arguments)}catch(v){Ie("WebGLState:",v)}}function at(){try{n.compressedTexImage3D(...arguments)}catch(v){Ie("WebGLState:",v)}}function he(){try{n.texSubImage2D(...arguments)}catch(v){Ie("WebGLState:",v)}}function lt(){try{n.texSubImage3D(...arguments)}catch(v){Ie("WebGLState:",v)}}function ge(){try{n.compressedTexSubImage2D(...arguments)}catch(v){Ie("WebGLState:",v)}}function Be(){try{n.compressedTexSubImage3D(...arguments)}catch(v){Ie("WebGLState:",v)}}function _(){try{n.texStorage2D(...arguments)}catch(v){Ie("WebGLState:",v)}}function T(){try{n.texStorage3D(...arguments)}catch(v){Ie("WebGLState:",v)}}function I(){try{n.texImage2D(...arguments)}catch(v){Ie("WebGLState:",v)}}function Q(){try{n.texImage3D(...arguments)}catch(v){Ie("WebGLState:",v)}}function Y(v){return p[v]!==void 0?p[v]:n.getParameter(v)}function ie(v,j){p[v]!==j&&(n.pixelStorei(v,j),p[v]=j)}function se(v){W.equals(v)===!1&&(n.scissor(v.x,v.y,v.z,v.w),W.copy(v))}function Z(v){te.equals(v)===!1&&(n.viewport(v.x,v.y,v.z,v.w),te.copy(v))}function k(v,j){let ae=c.get(j);ae===void 0&&(ae=new WeakMap,c.set(j,ae));let le=ae.get(v);le===void 0&&(le=n.getUniformBlockIndex(j,v.name),n.uniformBlockBinding(j,le,le),ae.set(v,le))}function fe(v,j,ae){let de=c.get(j).get(v);f[de]!==ae&&(n.bindBufferBase(n.UNIFORM_BUFFER,de,ae),f[de]=ae)}function me(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},p={},ee=null,J={},u={},f={},w=new WeakMap,D=[],g=null,U=!1,l=null,m=null,b=null,E=null,P=null,C=null,h=null,$=new Fe(0,0,0),x=0,S=!1,B=null,y=null,M=null,O=null,V=null,W.set(0,0,n.canvas.width,n.canvas.height),te.set(0,0,n.canvas.width,n.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:ne,disable:Ae,bindFramebuffer:ye,getBoundFramebuffer:we,drawBuffers:$e,useProgram:He,setBlending:We,setMaterial:st,setFlipSided:ze,setCullFace:Pt,setLineWidth:ot,setPolygonOffset:Dt,setScissorTest:vt,activeTexture:wt,bindTexture:F,unbindTexture:Et,compressedTexImage2D:ke,compressedTexImage3D:at,texImage2D:I,texImage3D:Q,pixelStorei:ie,getParameter:Y,updateUBOMapping:k,uniformBlockBinding:fe,texStorage2D:_,texStorage3D:T,texSubImage2D:he,texSubImage3D:lt,compressedTexSubImage2D:ge,compressedTexSubImage3D:Be,scissor:se,viewport:Z,reset:me}}function kU(n,e,t,i,s,a,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ve,d=new WeakMap,p=new Set,u,w=new WeakMap,D=new Set,g=new FinalizationRegistry(_=>D.delete(_)),U=!1;try{U=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function l(_,T){return U?new OffscreenCanvas(_,T):Ts("canvas")}function m(_,T,I){let Q=1,Y=Be(_);if((Y.width>I||Y.height>I)&&(Q=I/Math.max(Y.width,Y.height)),Q<1)if(typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&_ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&_ instanceof ImageBitmap||typeof VideoFrame<"u"&&_ instanceof VideoFrame){let ie=Math.floor(Q*Y.width),se=Math.floor(Q*Y.height);u===void 0&&(u=l(ie,se));let Z=T?l(ie,se):u;return Z.width=ie,Z.height=se,Z.getContext("2d").drawImage(_,0,0,ie,se),Re("WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+ie+"x"+se+")."),Z}else return"data"in _&&Re("WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),_;return _}function b(_){return _.type===Yt&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:_.generateMipmaps}function E(_){n.generateMipmap(_)}function P(_){return _.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:_.isWebGL3DRenderTarget?n.TEXTURE_3D:_.isWebGLArrayRenderTarget||_.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function C(_,T,I,Q,Y,ie=!1){if(_!==null){if(n[_]!==void 0)return n[_];Re("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+_+"'")}let se;Q&&(se=e.get("EXT_texture_norm16"),se||Re("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=T;if(T===n.RED&&(I===n.FLOAT&&(Z=n.R32F),I===n.HALF_FLOAT&&(Z=n.R16F),I===n.UNSIGNED_BYTE&&(Z=n.R8),I===n.UNSIGNED_SHORT&&se&&(Z=se.R16_EXT),I===n.SHORT&&se&&(Z=se.R16_SNORM_EXT)),T===n.RED_INTEGER&&(I===n.UNSIGNED_BYTE&&(Z=n.R8UI),I===n.UNSIGNED_SHORT&&(Z=n.R16UI),I===n.UNSIGNED_INT&&(Z=n.R32UI),I===n.BYTE&&(Z=n.R8I),I===n.SHORT&&(Z=n.R16I),I===n.INT&&(Z=n.R32I)),T===n.RG&&(I===n.FLOAT&&(Z=n.RG32F),I===n.HALF_FLOAT&&(Z=n.RG16F),I===n.UNSIGNED_BYTE&&(Z=n.RG8),I===n.UNSIGNED_SHORT&&se&&(Z=se.RG16_EXT),I===n.SHORT&&se&&(Z=se.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(I===n.UNSIGNED_BYTE&&(Z=n.RG8UI),I===n.UNSIGNED_SHORT&&(Z=n.RG16UI),I===n.UNSIGNED_INT&&(Z=n.RG32UI),I===n.BYTE&&(Z=n.RG8I),I===n.SHORT&&(Z=n.RG16I),I===n.INT&&(Z=n.RG32I)),T===n.RGB_INTEGER&&(I===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),I===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),I===n.UNSIGNED_INT&&(Z=n.RGB32UI),I===n.BYTE&&(Z=n.RGB8I),I===n.SHORT&&(Z=n.RGB16I),I===n.INT&&(Z=n.RGB32I)),T===n.RGBA_INTEGER&&(I===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),I===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),I===n.UNSIGNED_INT&&(Z=n.RGBA32UI),I===n.BYTE&&(Z=n.RGBA8I),I===n.SHORT&&(Z=n.RGBA16I),I===n.INT&&(Z=n.RGBA32I)),T===n.RGB&&(I===n.UNSIGNED_SHORT&&se&&(Z=se.RGB16_EXT),I===n.SHORT&&se&&(Z=se.RGB16_SNORM_EXT),I===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),I===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),T===n.RGBA){let k=ie?Ps:Ke.getTransfer(Y);I===n.FLOAT&&(Z=n.RGBA32F),I===n.HALF_FLOAT&&(Z=n.RGBA16F),I===n.UNSIGNED_BYTE&&(Z=k===rt?n.SRGB8_ALPHA8:n.RGBA8),I===n.UNSIGNED_SHORT&&se&&(Z=se.RGBA16_EXT),I===n.SHORT&&se&&(Z=se.RGBA16_SNORM_EXT),I===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),I===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function h(_,T){let I;return _?T===null||T===Di||T===$n?I=n.DEPTH24_STENCIL8:T===Yt?I=n.DEPTH32F_STENCIL8:T===is&&(I=n.DEPTH24_STENCIL8,Re("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Di||T===$n?I=n.DEPTH_COMPONENT24:T===Yt?I=n.DEPTH_COMPONENT32F:T===is&&(I=n.DEPTH_COMPONENT16),I}function $(_,T){return b(_)===!0||_.isFramebufferTexture&&_.minFilter!==pt&&_.minFilter!==_t?Math.log2(Math.max(T.width,T.height))+1:_.mipmaps.length>0?_.mipmaps.length:_.isCompressedTexture&&Array.isArray(_.image)?T.mipmaps.length:1}function x(_){let T=new WeakRef(_);i.get(_).__ref=T,D.add(T),g.register(_,T,T)}function S(_){let T=i.get(_).__ref;T!==void 0&&(D.delete(T),g.unregister(T))}function B(_){M(_.target)}function y(_){O(_.target)}function M(_){_.removeEventListener("dispose",B),S(_),z(_),_.isVideoTexture&&d.delete(_),_.isHTMLTexture&&p.delete(_)}function O(_){_.removeEventListener("dispose",y),S(_),K(_)}function V(){for(let _ of D){let T=_.deref();T!==void 0&&(T.isRenderTarget===!0?O(T):M(T))}D.clear(),p.clear()}function z(_){let T=i.get(_);if(T.__webglInit===void 0)return;let I=_.source,Q=w.get(I);if(Q){let Y=Q[T.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&L(_),Object.keys(Q).length===0&&w.delete(I)}i.remove(_)}function L(_){let T=i.get(_);n.deleteTexture(T.__webglTexture);let I=_.source,Q=w.get(I);delete Q[T.__cacheKey],r.memory.textures--}function K(_){let T=i.get(_);T.__depthDisposeCallback&&T.__depthDisposeCallback();let I=_.depthTexture;if(I&&I.renderTarget===_&&M(I),_.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(T.__webglFramebuffer[Y]))for(let ie=0;ie<T.__webglFramebuffer[Y].length;ie++)n.deleteFramebuffer(T.__webglFramebuffer[Y][ie]);else n.deleteFramebuffer(T.__webglFramebuffer[Y]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[Y])}else{if(Array.isArray(T.__webglFramebuffer))for(let Y=0;Y<T.__webglFramebuffer.length;Y++)n.deleteFramebuffer(T.__webglFramebuffer[Y]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Y=0;Y<T.__webglColorRenderbuffer.length;Y++)T.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[Y]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Q=_.textures;for(let Y=0,ie=Q.length;Y<ie;Y++){let se=i.get(Q[Y]);se.__webglTexture&&(n.deleteTexture(se.__webglTexture),r.memory.textures--),i.remove(Q[Y])}i.remove(_)}let G=0;function ee(){G=0}function J(){return G}function re(_){G=_}function pe(){let _=G;return _>=s.maxTextures&&Re("WebGLTextures: Trying to use "+(_+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,_}function W(_){let T=[];return T.push(_.wrapS),T.push(_.wrapT),T.push(_.wrapR||0),T.push(_.magFilter),T.push(_.minFilter),T.push(_.anisotropy),T.push(_.internalFormat),T.push(_.format),T.push(_.type),T.push(_.generateMipmaps),T.push(_.mipmapsAutoUpdate),T.push(_.premultiplyAlpha),T.push(_.flipY),T.push(_.unpackAlignment),T.push(_.colorSpace),T.join()}function te(_,T){let I=i.get(_);if(_.isVideoTexture&&lt(_),_.isRenderTargetTexture===!1&&_.isExternalTexture!==!0&&_.version>0&&I.__version!==_.version){let Q=_.image;if(Q===null)Re("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)Re("WebGLRenderer: Texture marked for update but image is incomplete");else{We(I,_,T);return}}else _.isExternalTexture&&(I.__webglTexture=_.sourceTexture?_.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,I.__webglTexture,n.TEXTURE0+T)}function ce(_,T){let I=i.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&I.__version!==_.version){We(I,_,T);return}else _.isExternalTexture&&(I.__webglTexture=_.sourceTexture?_.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,I.__webglTexture,n.TEXTURE0+T)}function De(_,T){let I=i.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&I.__version!==_.version){We(I,_,T);return}t.bindTexture(n.TEXTURE_3D,I.__webglTexture,n.TEXTURE0+T)}function ne(_,T){let I=i.get(_);if(_.version>0&&I.__version!==_.version){st(I,_,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+T)}let Ae={[Xn]:n.REPEAT,[ni]:n.CLAMP_TO_EDGE,[Wa]:n.MIRRORED_REPEAT},ye={[pt]:n.NEAREST,[dr]:n.NEAREST_MIPMAP_NEAREST,[f0]:n.NEAREST_MIPMAP_LINEAR,[_t]:n.LINEAR,[l3]:n.LINEAR_MIPMAP_NEAREST,[An]:n.LINEAR_MIPMAP_LINEAR},we={[U3]:n.NEVER,[D0]:n.ALWAYS,[p3]:n.LESS,[p0]:n.LEQUAL,[w3]:n.EQUAL,[w0]:n.GEQUAL,[D3]:n.GREATER,[E3]:n.NOTEQUAL};function $e(_,T){let I=T.magFilter,Q=T.minFilter;if(T.type===Yt&&T.format!==gi&&T.format!==_i&&e.has("OES_texture_float_linear")===!1&&((I!==pt||Q!==pt&&Q!==dr)&&mi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),I=pt,Q=Q!==pt&&Q!==_t&&T.mipmaps.length>0?dr:pt),n.texParameteri(_,n.TEXTURE_WRAP_S,Ae[T.wrapS]),n.texParameteri(_,n.TEXTURE_WRAP_T,Ae[T.wrapT]),(_===n.TEXTURE_3D||_===n.TEXTURE_2D_ARRAY)&&n.texParameteri(_,n.TEXTURE_WRAP_R,Ae[T.wrapR]),n.texParameteri(_,n.TEXTURE_MAG_FILTER,ye[I]),n.texParameteri(_,n.TEXTURE_MIN_FILTER,ye[Q]),T.compareFunction&&(n.texParameteri(_,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(_,n.TEXTURE_COMPARE_FUNC,we[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===pt||T.minFilter!==f0&&T.minFilter!==An||T.type===Yt&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");n.texParameterf(_,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function He(_,T){let I=!1;_.__webglInit===void 0&&(_.__webglInit=!0,T.addEventListener("dispose",B),x(T));let Q=T.source,Y=w.get(Q);Y===void 0&&(Y={},w.set(Q,Y));let ie=W(T);if(ie!==_.__cacheKey){Y[ie]===void 0&&(Y[ie]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,I=!0),Y[ie].usedTimes++;let se=Y[_.__cacheKey];se!==void 0&&(Y[_.__cacheKey].usedTimes--,se.usedTimes===0&&L(T)),_.__cacheKey=ie,_.__webglTexture=Y[ie].texture}return I}function _e(_,T,I){return Math.floor(Math.floor(_/I)/T)}function Le(_,T,I,Q){let ie=_.updateRanges;if(ie.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,I,Q,T.data);else{ie.sort((me,v)=>me.start-v.start);let se=0;for(let me=1;me<ie.length;me++){let v=ie[se],j=ie[me],ae=v.start+v.count,le=_e(j.start,T.width,4),de=_e(v.start,T.width,4);j.start<=ae+1&&le===de&&_e(j.start+j.count-1,T.width,4)===le?v.count=Math.max(v.count,j.start+j.count-v.start):(++se,ie[se]=j)}ie.length=se+1;let Z=t.getParameter(n.UNPACK_ROW_LENGTH),k=t.getParameter(n.UNPACK_SKIP_PIXELS),fe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let me=0,v=ie.length;me<v;me++){let j=ie[me],ae=Math.floor(j.start/4),le=Math.ceil(j.count/4),de=ae%T.width,Ee=Math.floor(ae/T.width),Oe=le,oe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,de),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ee),t.texSubImage2D(n.TEXTURE_2D,0,de,Ee,Oe,oe,I,Q,T.data)}_.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Z),t.pixelStorei(n.UNPACK_SKIP_PIXELS,k),t.pixelStorei(n.UNPACK_SKIP_ROWS,fe)}}function We(_,T,I){let Q=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Q=n.TEXTURE_3D);let Y=He(_,T),ie=T.source;t.bindTexture(Q,_.__webglTexture,n.TEXTURE0+I);let se=i.get(ie);if(ie.version!==se.__version||Y===!0){if(t.activeTexture(n.TEXTURE0+I),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let oe=Ke.getPrimaries(Ke.workingColorSpace),Xe=T.colorSpace===Hi?null:Ke.getPrimaries(T.colorSpace),ve=T.colorSpace===Hi||oe===Xe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let k=m(T.image,!1,s.maxTextureSize);k=ge(T,k);let fe=a.convert(T.format,T.colorSpace),me=a.convert(T.type),v=C(T.internalFormat,fe,me,T.normalized,T.colorSpace,T.isVideoTexture);$e(Q,T);let j,ae=T.mipmaps,le=T.isVideoTexture!==!0,de=se.__version===void 0||Y===!0,Ee=ie.dataReady,Oe=$(T,k);if(T.isDepthTexture)v=h(T.format===_i,T.type),de&&(le?t.texStorage2D(n.TEXTURE_2D,1,v,k.width,k.height):t.texImage2D(n.TEXTURE_2D,0,v,k.width,k.height,0,fe,me,null));else if(T.isDataTexture)if(ae.length>0){le&&de&&t.texStorage2D(n.TEXTURE_2D,Oe,v,ae[0].width,ae[0].height);for(let oe=0,Xe=ae.length;oe<Xe;oe++)j=ae[oe],le?Ee&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,j.width,j.height,fe,me,j.data):t.texImage2D(n.TEXTURE_2D,oe,v,j.width,j.height,0,fe,me,j.data);T.generateMipmaps=!1}else le?(de&&t.texStorage2D(n.TEXTURE_2D,Oe,v,k.width,k.height),Ee&&Le(T,k,fe,me)):t.texImage2D(n.TEXTURE_2D,0,v,k.width,k.height,0,fe,me,k.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){le&&de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Oe,v,ae[0].width,ae[0].height,k.depth);for(let oe=0,Xe=ae.length;oe<Xe;oe++)if(j=ae[oe],T.format!==oi)if(fe!==null)if(le){if(Ee)if(T.layerUpdates.size>0){let ve=A0(j.width,j.height,T.format,T.type);for(let Ce of T.layerUpdates){let Ye=j.data.subarray(Ce*ve/j.data.BYTES_PER_ELEMENT,(Ce+1)*ve/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,Ce,j.width,j.height,1,fe,Ye)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,j.width,j.height,k.depth,fe,j.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,oe,v,j.width,j.height,k.depth,0,j.data,0,0);else Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?Ee&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,j.width,j.height,k.depth,fe,me,j.data):t.texImage3D(n.TEXTURE_2D_ARRAY,oe,v,j.width,j.height,k.depth,0,fe,me,j.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{le&&de&&t.texStorage2D(n.TEXTURE_2D,Oe,v,ae[0].width,ae[0].height);for(let oe=0,Xe=ae.length;oe<Xe;oe++)j=ae[oe],T.format!==oi?fe!==null?le?Ee&&t.compressedTexSubImage2D(n.TEXTURE_2D,oe,0,0,j.width,j.height,fe,j.data):t.compressedTexImage2D(n.TEXTURE_2D,oe,v,j.width,j.height,0,j.data):Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?Ee&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,j.width,j.height,fe,me,j.data):t.texImage2D(n.TEXTURE_2D,oe,v,j.width,j.height,0,fe,me,j.data)}else if(T.isDataArrayTexture)if(le){if(de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Oe,v,k.width,k.height,k.depth),Ee)if(T.layerUpdates.size>0){let oe=A0(k.width,k.height,T.format,T.type);for(let Xe of T.layerUpdates){let ve=k.data.subarray(Xe*oe/k.data.BYTES_PER_ELEMENT,(Xe+1)*oe/k.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Xe,k.width,k.height,1,fe,me,ve)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,k.width,k.height,k.depth,fe,me,k.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,v,k.width,k.height,k.depth,0,fe,me,k.data);else if(T.isData3DTexture)le?(de&&t.texStorage3D(n.TEXTURE_3D,Oe,v,k.width,k.height,k.depth),Ee&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,k.width,k.height,k.depth,fe,me,k.data)):t.texImage3D(n.TEXTURE_3D,0,v,k.width,k.height,k.depth,0,fe,me,k.data);else if(T.isFramebufferTexture){if(de)if(le)t.texStorage2D(n.TEXTURE_2D,Oe,v,k.width,k.height);else{let oe=k.width,Xe=k.height;for(let ve=0;ve<Oe;ve++)t.texImage2D(n.TEXTURE_2D,ve,v,oe,Xe,0,fe,me,null),oe>>=1,Xe>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let oe=n.canvas;if(oe.getAttribute("content")!=="drawable"&&oe.setAttribute("content","drawable"),k.hasAttribute("drawable")||k.setAttribute("drawable",""),k.parentNode!==oe){oe.appendChild(k),p.add(T),oe.onpaint=Ye=>{let mt=Ye.changedElements;for(let fi of p)mt.includes(fi.image)&&(fi.needsUpdate=!0)},oe.requestPaint();return}let Xe;try{Xe=oe.getElementImageDefaultSize(k)}catch(Ye){if(Ye.name!=="InvalidStateError")throw Ye;oe.requestPaint();return}let ve=Math.ceil(Xe.width),Ce=Math.ceil(Xe.height);if(ve===0||Ce===0)return;(de||_.__width!==ve||_.__height!==Ce)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,ve,Ce,0,n.RGBA,n.UNSIGNED_BYTE,null),_.__width=ve,_.__height=Ce),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,k,{width:ve,height:Ce}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ae.length>0){if(le&&de){let oe=Be(ae[0]);t.texStorage2D(n.TEXTURE_2D,Oe,v,oe.width,oe.height)}for(let oe=0,Xe=ae.length;oe<Xe;oe++)j=ae[oe],le?Ee&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,fe,me,j):t.texImage2D(n.TEXTURE_2D,oe,v,fe,me,j);T.generateMipmaps=!1}else if(le){if(de){let oe=Be(k);t.texStorage2D(n.TEXTURE_2D,Oe,v,oe.width,oe.height)}Ee&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,fe,me,k)}else t.texImage2D(n.TEXTURE_2D,0,v,fe,me,k);b(T)&&T.mipmapsAutoUpdate===!0&&E(Q),se.__version=ie.version,T.onUpdate&&T.onUpdate(T)}_.__version=T.version}function st(_,T,I){if(T.image.length!==6)return;let Q=He(_,T),Y=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,_.__webglTexture,n.TEXTURE0+I);let ie=i.get(Y);if(Y.version!==ie.__version||Q===!0){t.activeTexture(n.TEXTURE0+I);let se=Ke.getPrimaries(Ke.workingColorSpace),Z=T.colorSpace===Hi?null:Ke.getPrimaries(T.colorSpace),k=T.colorSpace===Hi||se===Z?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,k);let fe=T.isCompressedTexture||T.image[0].isCompressedTexture,me=T.image[0]&&T.image[0].isDataTexture,v=[];for(let Ce=0;Ce<6;Ce++)!fe&&!me?v[Ce]=m(T.image[Ce],!0,s.maxCubemapSize):v[Ce]=me?T.image[Ce].image:T.image[Ce],v[Ce]=ge(T,v[Ce]);let j=v[0],ae=a.convert(T.format,T.colorSpace),le=a.convert(T.type),de=C(T.internalFormat,ae,le,T.normalized,T.colorSpace),Ee=T.isVideoTexture!==!0,Oe=ie.__version===void 0||Q===!0,oe=Y.dataReady,Xe=$(T,j);$e(n.TEXTURE_CUBE_MAP,T);let ve;if(T.isDepthTexture){if(de=h(T.format===_i,T.type),Oe)if(Ee)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,de,j.width,j.height);else for(let Ce=0;Ce<6;Ce++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,de,j.width,j.height,0,ae,le,null)}else if(fe){Ee&&Oe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Xe,de,j.width,j.height);for(let Ce=0;Ce<6;Ce++){ve=v[Ce].mipmaps;for(let Ye=0;Ye<ve.length;Ye++){let mt=ve[Ye];T.format!==oi?ae!==null?Ee?oe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Ye,0,0,mt.width,mt.height,ae,mt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Ye,de,mt.width,mt.height,0,mt.data):Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ee?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Ye,0,0,mt.width,mt.height,ae,le,mt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Ye,de,mt.width,mt.height,0,ae,le,mt.data)}}}else{if(ve=T.mipmaps,Ee&&Oe){ve.length>0&&Xe++;let Ce=Be(v[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Xe,de,Ce.width,Ce.height)}for(let Ce=0;Ce<6;Ce++)if(me){Ee?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,v[Ce].width,v[Ce].height,ae,le,v[Ce].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,de,v[Ce].width,v[Ce].height,0,ae,le,v[Ce].data);for(let Ye=0;Ye<ve.length;Ye++){let fi=ve[Ye].image[Ce].image;Ee?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Ye+1,0,0,fi.width,fi.height,ae,le,fi.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Ye+1,de,fi.width,fi.height,0,ae,le,fi.data)}}else{Ee?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,ae,le,v[Ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,de,ae,le,v[Ce]);for(let Ye=0;Ye<ve.length;Ye++){let mt=ve[Ye];Ee?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Ye+1,0,0,ae,le,mt.image[Ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Ye+1,de,ae,le,mt.image[Ce])}}}b(T)&&T.mipmapsAutoUpdate===!0&&E(n.TEXTURE_CUBE_MAP),ie.__version=Y.version,T.onUpdate&&T.onUpdate(T)}_.__version=T.version}function ze(_,T,I,Q,Y,ie){let se=a.convert(I.format,I.colorSpace),Z=a.convert(I.type),k=C(I.internalFormat,se,Z,I.normalized,I.colorSpace),fe=i.get(T),me=i.get(I);if(me.__renderTarget=T,!fe.__hasExternalTextures){let v=Math.max(1,T.width>>ie),j=Math.max(1,T.height>>ie);Y===n.TEXTURE_3D||Y===n.TEXTURE_2D_ARRAY?t.texImage3D(Y,ie,k,v,j,T.depth,0,se,Z,null):t.texImage2D(Y,ie,k,v,j,0,se,Z,null)}t.bindFramebuffer(n.FRAMEBUFFER,_),he(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,Y,me.__webglTexture,0,at(T)):(Y===n.TEXTURE_2D||Y>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,Y,me.__webglTexture,ie),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Pt(_,T,I){if(n.bindRenderbuffer(n.RENDERBUFFER,_),T.depthBuffer){let Q=T.depthTexture,Y=Q&&Q.isDepthTexture?Q.type:null,ie=h(T.stencilBuffer,Y),se=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;he(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,at(T),ie,T.width,T.height):I?n.renderbufferStorageMultisample(n.RENDERBUFFER,at(T),ie,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ie,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,_)}else{let Q=T.textures;for(let Y=0;Y<Q.length;Y++){let ie=Q[Y],se=a.convert(ie.format,ie.colorSpace),Z=a.convert(ie.type),k=C(ie.internalFormat,se,Z,ie.normalized,ie.colorSpace);he(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,at(T),k,T.width,T.height):I?n.renderbufferStorageMultisample(n.RENDERBUFFER,at(T),k,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,k,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ot(_,T,I){let Q=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,_),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Y=i.get(T.depthTexture);Y.__renderTarget=T;let ie=Q?T.depthTexture.image[0]:T.depthTexture.image;(!Y.__webglTexture||ie.width!==T.width||ie.height!==T.height)&&(ie.width=T.width,ie.height=T.height,T.depthTexture.needsUpdate=!0),Q?ne(T.depthTexture,0):te(T.depthTexture,0);let se=Y.__webglTexture,Z=at(T),k=Q?n.TEXTURE_CUBE_MAP_POSITIVE_X+I:n.TEXTURE_2D,fe=T.depthTexture.format===_i?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===gi)he(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,k,se,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,fe,k,se,0);else if(T.depthTexture.format===_i)he(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,k,se,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,fe,k,se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Dt(_){let T=i.get(_),I=_.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==_.depthTexture){let Q=_.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Q){let Y=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Q.removeEventListener("dispose",Y)};Q.addEventListener("dispose",Y),T.__depthDisposeCallback=Y}T.__boundDepthTexture=Q}if(_.depthTexture&&!T.__autoAllocateDepthBuffer)if(I)for(let Q=0;Q<6;Q++)ot(T.__webglFramebuffer[Q],_,Q);else _.texture.mipmaps.length>0?ot(T.__webglFramebuffer[0],_,0):ot(T.__webglFramebuffer,_,0);else if(I){T.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[Q]),T.__webglDepthbuffer[Q]===void 0)T.__webglDepthbuffer[Q]=n.createRenderbuffer(),Pt(T.__webglDepthbuffer[Q],_,!1);else{let Y=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ie=T.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,ie),n.framebufferRenderbuffer(n.FRAMEBUFFER,Y,n.RENDERBUFFER,ie)}}else if(_.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Pt(T.__webglDepthbuffer,_,!1);else{let Y=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ie=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ie),n.framebufferRenderbuffer(n.FRAMEBUFFER,Y,n.RENDERBUFFER,ie)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function vt(_,T,I){let Q=i.get(_);T!==void 0&&ze(Q.__webglFramebuffer,_,_.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),I!==void 0&&Dt(_)}function wt(_){let T=_.texture,I=i.get(_),Q=i.get(T);_.addEventListener("dispose",y),x(_);let Y=_.textures,ie=_.isWebGLCubeRenderTarget===!0,se=Y.length>1;if(se||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=T.version,r.memory.textures++),ie){I.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(T.mipmaps.length>0){I.__webglFramebuffer[Z]=[];for(let k=0;k<T.mipmaps.length;k++)I.__webglFramebuffer[Z][k]=n.createFramebuffer()}else I.__webglFramebuffer[Z]=n.createFramebuffer()}else{if(T.mipmaps.length>0){I.__webglFramebuffer=[];for(let Z=0;Z<T.mipmaps.length;Z++)I.__webglFramebuffer[Z]=n.createFramebuffer()}else I.__webglFramebuffer=n.createFramebuffer();if(se)for(let Z=0,k=Y.length;Z<k;Z++){let fe=i.get(Y[Z]);fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture(),r.memory.textures++)}if(_.samples>0&&he(_)===!1){I.__webglMultisampledFramebuffer=n.createFramebuffer(),I.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let Z=0;Z<Y.length;Z++){let k=Y[Z];I.__webglColorRenderbuffer[Z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,I.__webglColorRenderbuffer[Z]);let fe=a.convert(k.format,k.colorSpace),me=a.convert(k.type),v=C(k.internalFormat,fe,me,k.normalized,k.colorSpace,_.isXRRenderTarget===!0),j=at(_);n.renderbufferStorageMultisample(n.RENDERBUFFER,j,v,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,I.__webglColorRenderbuffer[Z])}n.bindRenderbuffer(n.RENDERBUFFER,null),_.depthBuffer&&(I.__webglDepthRenderbuffer=n.createRenderbuffer(),Pt(I.__webglDepthRenderbuffer,_,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ie){t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),$e(n.TEXTURE_CUBE_MAP,T);for(let Z=0;Z<6;Z++)if(T.mipmaps.length>0)for(let k=0;k<T.mipmaps.length;k++)ze(I.__webglFramebuffer[Z][k],_,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,k);else ze(I.__webglFramebuffer[Z],_,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);b(T)?E(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(se){for(let Z=0,k=Y.length;Z<k;Z++){let fe=Y[Z],me=i.get(fe),v=n.TEXTURE_2D;(_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(v=_.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(v,me.__webglTexture),$e(v,fe),ze(I.__webglFramebuffer,_,fe,n.COLOR_ATTACHMENT0+Z,v,0),b(fe)&&E(v)}t.unbindTexture()}else{let Z=n.TEXTURE_2D;if((_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(Z=_.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Z,Q.__webglTexture),$e(Z,T),T.mipmaps.length>0)for(let k=0;k<T.mipmaps.length;k++)ze(I.__webglFramebuffer[k],_,T,n.COLOR_ATTACHMENT0,Z,k);else ze(I.__webglFramebuffer,_,T,n.COLOR_ATTACHMENT0,Z,0);b(T)?E(Z):T.mipmaps.length>0&&n.texParameteri(Z,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}_.depthBuffer&&Dt(_)}function F(_){let T=_.textures;for(let I=0,Q=T.length;I<Q;I++){let Y=T[I];if(b(Y)&&Y.mipmapsAutoUpdate===!0){let ie=P(_),se=i.get(Y).__webglTexture;t.bindTexture(ie,se),E(ie),t.unbindTexture()}}}let Et=[];function ke(_){if(_.samples>0){if(he(_)===!1){let T=_.textures,I=_.width,Q=_.height,Y=n.COLOR_BUFFER_BIT,ie=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=i.get(_),Z=T.length>1;if(Z)for(let fe=0;fe<T.length;fe++)t.bindFramebuffer(n.FRAMEBUFFER,se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,se.__webglMultisampledFramebuffer),_.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,se.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,se.__webglFramebuffer);for(let fe=0;fe<T.length;fe++){if(_.resolveDepthBuffer&&(_.depthBuffer&&(Y|=n.DEPTH_BUFFER_BIT),_.stencilBuffer&&_.resolveStencilBuffer&&(Y|=n.STENCIL_BUFFER_BIT)),Z){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,se.__webglColorRenderbuffer[fe]);let me=i.get(T[fe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,me,0)}n.blitFramebuffer(0,0,I,Q,0,0,I,Q,Y,n.NEAREST),f===!0&&(Et.length=0,Et.push(n.COLOR_ATTACHMENT0+fe),_.depthBuffer&&_.storeMultisampledDepthBuffer===!1&&Et.push(ie),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Et))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Z)for(let fe=0;fe<T.length;fe++){t.bindFramebuffer(n.FRAMEBUFFER,se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,se.__webglColorRenderbuffer[fe]);let me=i.get(T[fe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,me,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,se.__webglMultisampledFramebuffer)}else if(_.depthBuffer&&_.storeMultisampledDepthBuffer===!1&&f){let T=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function at(_){return Math.min(s.maxSamples,_.samples)}function he(_){let T=i.get(_);return _.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function lt(_){let T=r.render.frame;d.get(_)!==T&&(d.set(_,T),_.update())}function ge(_,T){let I=_.colorSpace,Q=_.format,Y=_.type;return _.isCompressedTexture===!0||_.isVideoTexture===!0||I!==Cs&&I!==Hi&&(Ke.getTransfer(I)===rt?(Q!==oi||Y!==zt)&&Re("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ie("WebGLTextures: Unsupported texture color space:",I)),T}function Be(_){return typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement?(c.width=_.naturalWidth||_.width,c.height=_.naturalHeight||_.height):typeof VideoFrame<"u"&&_ instanceof VideoFrame?(c.width=_.displayWidth,c.height=_.displayHeight):(c.width=_.width,c.height=_.height),c}this.allocateTextureUnit=pe,this.resetTextureUnits=ee,this.getTextureUnits=J,this.setTextureUnits=re,this.setTexture2D=te,this.setTexture2DArray=ce,this.setTexture3D=De,this.setTextureCube=ne,this.rebindTextures=vt,this.setupRenderTarget=wt,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=ke,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=ze,this.useMultisampledRTT=he,this.dispose=V}function ZU(n,e){function t(i,s=Hi){let a,r=Ke.getTransfer(s);if(i===zt)return n.UNSIGNED_BYTE;if(i===Ur)return n.UNSIGNED_SHORT_4_4_4_4;if(i===pr)return n.UNSIGNED_SHORT_5_5_5_1;if(i===h0)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===d0)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===c0)return n.BYTE;if(i===l0)return n.SHORT;if(i===is)return n.UNSIGNED_SHORT;if(i===ur)return n.INT;if(i===Di)return n.UNSIGNED_INT;if(i===Yt)return n.FLOAT;if(i===Ei)return n.HALF_FLOAT;if(i===u0)return n.ALPHA;if(i===U0)return n.RGB;if(i===oi)return n.RGBA;if(i===gi)return n.DEPTH_COMPONENT;if(i===_i)return n.DEPTH_STENCIL;if(i===wr)return n.RED;if(i===Dr)return n.RED_INTEGER;if(i===nn)return n.RG;if(i===Er)return n.RG_INTEGER;if(i===Cr)return n.RGBA_INTEGER;if(i===zs||i===Ys||i===Js||i===qs)if(r===rt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===zs)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ys)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Js)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===qs)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===zs)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ys)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Js)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===qs)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Pr||i===Tr||i===mr||i===gr)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Pr)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Tr)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===mr)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===gr)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ar||i===$r||i===_r||i===br||i===Sr||i===ks||i===xr)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Ar||i===$r)return r===rt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===_r)return r===rt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===br)return a.COMPRESSED_R11_EAC;if(i===Sr)return a.COMPRESSED_SIGNED_R11_EAC;if(i===ks)return a.COMPRESSED_RG11_EAC;if(i===xr)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===vr||i===Br||i===Mr||i===Rr||i===yr||i===Fr||i===Or||i===Ir||i===Vr||i===Qr||i===Lr||i===Nr||i===Hr||i===Gr)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===vr)return r===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Br)return r===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Mr)return r===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Rr)return r===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===yr)return r===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Fr)return r===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Or)return r===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ir)return r===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Vr)return r===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Qr)return r===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Lr)return r===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Nr)return r===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Hr)return r===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Gr)return r===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Wr||i===Xr||i===zr)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===Wr)return r===rt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Xr)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===zr)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Yr||i===Jr||i===Zs||i===qr)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===Yr)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Jr)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Zs)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===qr)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===$n?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var KU=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jU=`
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

}`,y0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ys(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new bt({vertexShader:KU,fragmentShader:jU,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Mt(new Vi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},F0=class extends Ai{constructor(e,t){super();let i=this,s=null,a=1,r=null,o="local-floor",f=1,c=null,d=null,p=null,u=null,w=null,D=null,g=typeof XRWebGLBinding<"u",U=new y0,l={},m=t.getContextAttributes(),b=null,E=null,P=[],C=[],h=new Ve,$=null,x=null,S=new Lt;S.viewport=new et;let B=new Lt;B.viewport=new et;let y=[S,B],M=new hr,O=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let te=P[W];return te===void 0&&(te=new Jn,P[W]=te),te.getTargetRaySpace()},this.getControllerGrip=function(W){let te=P[W];return te===void 0&&(te=new Jn,P[W]=te),te.getGripSpace()},this.getHand=function(W){let te=P[W];return te===void 0&&(te=new Jn,P[W]=te),te.getHandSpace()};function z(W){let te=C.indexOf(W.inputSource);if(te===-1)return;let ce=P[te];ce!==void 0&&(ce.update(W.inputSource,W.frame,c||r),ce.dispatchEvent({type:W.type,data:W.inputSource}))}function L(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",K);for(let W=0;W<P.length;W++){let te=C[W];te!==null&&(C[W]=null,P[W].disconnect(te))}O=null,V=null,U.reset();for(let W in l)delete l[W];if(e.setRenderTarget(b),w=null,u=null,p=null,s=null,E=null,pe.stop(),i.isPresenting=!1,e.setPixelRatio($),e.setSize(h.width,h.height,!1),x!==null){let W=x.camera;W.fov=x.fov,W.zoom=x.zoom,W.updateProjectionMatrix(),x=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){a=W,i.isPresenting===!0&&Re("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,i.isPresenting===!0&&Re("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return u!==null?u:w},this.getBinding=function(){return p===null&&g&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return D},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",L),s.addEventListener("inputsourceschange",K),m.xrCompatible!==!0&&await t.makeXRCompatible(),$=e.getPixelRatio(),e.getSize(h),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,De=null,ne=null;m.depth&&(ne=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=m.stencil?_i:gi,De=m.stencil?$n:Di);let Ae={colorFormat:t.RGBA8,depthFormat:ne,scaleFactor:a};p=this.getBinding(),u=p.createProjectionLayer(Ae),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),E=new kt(u.textureWidth,u.textureHeight,{format:oi,type:zt,depthTexture:new Ii(u.textureWidth,u.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ce={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};w=new XRWebGLLayer(s,t,ce),s.updateRenderState({baseLayer:w}),e.setPixelRatio(1),e.setSize(w.framebufferWidth,w.framebufferHeight,!1),E=new kt(w.framebufferWidth,w.framebufferHeight,{format:oi,type:zt,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:w.ignoreDepthValues===!1,resolveStencilBuffer:w.ignoreDepthValues===!1,storeMultisampledDepthBuffer:w.ignoreDepthValues===!1,storeMultisampledStencilBuffer:w.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(f),c=null,r=await s.requestReferenceSpace(o),pe.setContext(s),pe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return U.getDepthTexture()};function K(W){for(let te=0;te<W.removed.length;te++){let ce=W.removed[te],De=C.indexOf(ce);De>=0&&(C[De]=null,P[De].disconnect(ce))}for(let te=0;te<W.added.length;te++){let ce=W.added[te],De=C.indexOf(ce);if(De===-1){for(let Ae=0;Ae<P.length;Ae++)if(Ae>=C.length){C.push(ce),De=Ae;break}else if(C[Ae]===null){C[Ae]=ce,De=Ae;break}if(De===-1)break}let ne=P[De];ne&&ne.connect(ce)}}function G(W,te){te===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(te.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let te=W.near,ce=W.far;U.texture!==null&&(U.depthNear>0&&(te=U.depthNear),U.depthFar>0&&(ce=U.depthFar)),M.near=B.near=S.near=te,M.far=B.far=S.far=ce,(O!==M.near||V!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),O=M.near,V=M.far),M.layers.mask=W.layers.mask|6,S.layers.mask=M.layers.mask&-5,B.layers.mask=M.layers.mask&-3;let De=W.parent,ne=M.cameras;G(M,De);for(let Ae=0;Ae<ne.length;Ae++)G(ne[Ae],De);M.projectionMatrix.copy(S.projectionMatrix),M.projectionMatrixInverse.copy(S.projectionMatrixInverse),x===null&&W.isPerspectiveCamera&&(x={camera:W,fov:W.fov,zoom:W.zoom}),ee(W,M,De)};function ee(W,te,ce){ce===null?W.matrix.copy(te.matrixWorld):(W.matrix.copy(ce.matrixWorld),W.matrix.invert(),W.matrix.multiply(te.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(te.projectionMatrix),W.projectionMatrixInverse.copy(te.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=za*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&w===null))return f},this.setFoveation=function(W){f=W,u!==null&&(u.fixedFoveation=W),w!==null&&w.fixedFoveation!==void 0&&(w.fixedFoveation=W)},this.hasDepthSensing=function(){return U.texture!==null},this.getDepthSensingMesh=function(){return U.getMesh(M)},this.getCameraTexture=function(W){return l[W]};let J=null;function re(W,te){if(d=te.getViewerPose(c||r),D=te,d!==null){let ce=d.views;w!==null&&(e.setRenderTargetFramebuffer(E,w.framebuffer),e.setRenderTarget(E));let De=!1;ce.length!==M.cameras.length&&(M.cameras.length=0,De=!0);for(let we=0;we<ce.length;we++){let $e=ce[we],He=null;if(w!==null)He=w.getViewport($e);else{let Le=p.getViewSubImage(u,$e);He=Le.viewport,we===0&&(e.setRenderTargetTextures(E,Le.colorTexture,Le.depthStencilTexture),e.setRenderTarget(E))}let _e=y[we];_e===void 0&&(_e=new Lt,_e.layers.enable(we),_e.viewport=new et,y[we]=_e),_e.matrix.fromArray($e.transform.matrix),_e.matrix.decompose(_e.position,_e.quaternion,_e.scale),_e.projectionMatrix.fromArray($e.projectionMatrix),_e.projectionMatrixInverse.copy(_e.projectionMatrix).invert(),_e.viewport.set(He.x,He.y,He.width,He.height),we===0&&(M.matrix.copy(_e.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),De===!0&&M.cameras.push(_e)}let ne=s.enabledFeatures;if(ne&&ne.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){p=i.getBinding();let we=p.getDepthInformation(ce[0]);we&&we.isValid&&we.texture&&U.init(we,s.renderState)}if(ne&&ne.includes("camera-access")&&g){e.state.unbindTexture(),p=i.getBinding();for(let we=0;we<ce.length;we++){let $e=ce[we].camera;if($e){let He=l[$e];He||(He=new ys,l[$e]=He);let _e=p.getCameraImage($e);He.sourceTexture=_e}}}}for(let ce=0;ce<P.length;ce++){let De=C[ce],ne=P[ce];De!==null&&ne!==void 0&&ne.update(De,te,c||r)}J&&J(W,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),D=null}let pe=new q3;pe.setAnimationLoop(re),this.setAnimationLoop=function(W){J=W},this.dispose=function(){}}},ep=new Ge,ac=new Ne;ac.set(-1,0,0,0,1,0,0,0,1);function tp(n,e){function t(U,l){U.matrixAutoUpdate===!0&&U.updateMatrix(),l.value.copy(U.matrix)}function i(U,l){l.color.getRGB(U.fogColor.value,T0(n)),l.isFog?(U.fogNear.value=l.near,U.fogFar.value=l.far):l.isFogExp2&&(U.fogDensity.value=l.density)}function s(U,l,m,b,E){l.isNodeMaterial?l.uniformsNeedUpdate=!1:l.isMeshBasicMaterial?a(U,l):l.isMeshLambertMaterial?(a(U,l),l.envMap&&(U.envMapIntensity.value=l.envMapIntensity)):l.isMeshToonMaterial?(a(U,l),p(U,l)):l.isMeshPhongMaterial?(a(U,l),d(U,l),l.envMap&&(U.envMapIntensity.value=l.envMapIntensity)):l.isMeshStandardMaterial?(a(U,l),u(U,l),l.isMeshPhysicalMaterial&&w(U,l,E)):l.isMeshMatcapMaterial?(a(U,l),D(U,l)):l.isMeshDepthMaterial?a(U,l):l.isMeshDistanceMaterial?(a(U,l),g(U,l)):l.isMeshNormalMaterial?a(U,l):l.isLineBasicMaterial?(r(U,l),l.isLineDashedMaterial&&o(U,l)):l.isPointsMaterial?f(U,l,m,b):l.isSpriteMaterial?c(U,l):l.isShadowMaterial?(U.color.value.copy(l.color),U.opacity.value=l.opacity):l.isShaderMaterial&&(l.uniformsNeedUpdate=!1)}function a(U,l){U.opacity.value=l.opacity,l.color&&U.diffuse.value.copy(l.color),l.emissive&&U.emissive.value.copy(l.emissive).multiplyScalar(l.emissiveIntensity),l.map&&(U.map.value=l.map,t(l.map,U.mapTransform)),l.alphaMap&&(U.alphaMap.value=l.alphaMap,t(l.alphaMap,U.alphaMapTransform)),l.bumpMap&&(U.bumpMap.value=l.bumpMap,t(l.bumpMap,U.bumpMapTransform),U.bumpScale.value=l.bumpScale,l.side===Wt&&(U.bumpScale.value*=-1)),l.normalMap&&(U.normalMap.value=l.normalMap,t(l.normalMap,U.normalMapTransform),U.normalScale.value.copy(l.normalScale),l.side===Wt&&U.normalScale.value.negate()),l.displacementMap&&(U.displacementMap.value=l.displacementMap,t(l.displacementMap,U.displacementMapTransform),U.displacementScale.value=l.displacementScale,U.displacementBias.value=l.displacementBias),l.emissiveMap&&(U.emissiveMap.value=l.emissiveMap,t(l.emissiveMap,U.emissiveMapTransform)),l.specularMap&&(U.specularMap.value=l.specularMap,t(l.specularMap,U.specularMapTransform)),l.alphaTest>0&&(U.alphaTest.value=l.alphaTest);let m=e.get(l),b=m.envMap,E=m.envMapRotation;b&&(U.envMap.value=b,U.envMapRotation.value.setFromMatrix4(ep.makeRotationFromEuler(E)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&U.envMapRotation.value.premultiply(ac),U.reflectivity.value=l.reflectivity,U.ior.value=l.ior,U.refractionRatio.value=l.refractionRatio),l.lightMap&&(U.lightMap.value=l.lightMap,U.lightMapIntensity.value=l.lightMapIntensity,t(l.lightMap,U.lightMapTransform)),l.aoMap&&(U.aoMap.value=l.aoMap,U.aoMapIntensity.value=l.aoMapIntensity,t(l.aoMap,U.aoMapTransform))}function r(U,l){U.diffuse.value.copy(l.color),U.opacity.value=l.opacity,l.map&&(U.map.value=l.map,t(l.map,U.mapTransform))}function o(U,l){U.dashSize.value=l.dashSize,U.totalSize.value=l.dashSize+l.gapSize,U.scale.value=l.scale}function f(U,l,m,b){U.diffuse.value.copy(l.color),U.opacity.value=l.opacity,U.size.value=l.size*m,U.scale.value=b*.5,l.map&&(U.map.value=l.map,t(l.map,U.uvTransform)),l.alphaMap&&(U.alphaMap.value=l.alphaMap,t(l.alphaMap,U.alphaMapTransform)),l.alphaTest>0&&(U.alphaTest.value=l.alphaTest)}function c(U,l){U.diffuse.value.copy(l.color),U.opacity.value=l.opacity,U.rotation.value=l.rotation,l.map&&(U.map.value=l.map,t(l.map,U.mapTransform)),l.alphaMap&&(U.alphaMap.value=l.alphaMap,t(l.alphaMap,U.alphaMapTransform)),l.alphaTest>0&&(U.alphaTest.value=l.alphaTest)}function d(U,l){U.specular.value.copy(l.specular),U.shininess.value=Math.max(l.shininess,1e-4)}function p(U,l){l.gradientMap&&(U.gradientMap.value=l.gradientMap)}function u(U,l){U.metalness.value=l.metalness,l.metalnessMap&&(U.metalnessMap.value=l.metalnessMap,t(l.metalnessMap,U.metalnessMapTransform)),U.roughness.value=l.roughness,l.roughnessMap&&(U.roughnessMap.value=l.roughnessMap,t(l.roughnessMap,U.roughnessMapTransform)),l.envMap&&(U.envMapIntensity.value=l.envMapIntensity)}function w(U,l,m){U.ior.value=l.ior,l.diffuseRoughness>0&&(U.diffuseRoughness.value=l.diffuseRoughness,l.diffuseRoughnessMap&&(U.diffuseRoughnessMap.value=l.diffuseRoughnessMap,t(l.diffuseRoughnessMap,U.diffuseRoughnessMapTransform))),l.sheen>0&&(U.sheenColor.value.copy(l.sheenColor).multiplyScalar(l.sheen),U.sheenRoughness.value=l.sheenRoughness,l.sheenColorMap&&(U.sheenColorMap.value=l.sheenColorMap,t(l.sheenColorMap,U.sheenColorMapTransform)),l.sheenRoughnessMap&&(U.sheenRoughnessMap.value=l.sheenRoughnessMap,t(l.sheenRoughnessMap,U.sheenRoughnessMapTransform))),l.clearcoat>0&&(U.clearcoat.value=l.clearcoat,U.clearcoatRoughness.value=l.clearcoatRoughness,l.clearcoatMap&&(U.clearcoatMap.value=l.clearcoatMap,t(l.clearcoatMap,U.clearcoatMapTransform)),l.clearcoatRoughnessMap&&(U.clearcoatRoughnessMap.value=l.clearcoatRoughnessMap,t(l.clearcoatRoughnessMap,U.clearcoatRoughnessMapTransform)),l.clearcoatNormalMap&&(U.clearcoatNormalMap.value=l.clearcoatNormalMap,t(l.clearcoatNormalMap,U.clearcoatNormalMapTransform),U.clearcoatNormalScale.value.copy(l.clearcoatNormalScale),l.side===Wt&&U.clearcoatNormalScale.value.negate())),l.dispersion>0&&(U.dispersion.value=l.dispersion),l.retroreflectivity>0&&(U.retroreflectivity.value=l.retroreflectivity),l.iridescence>0&&(U.iridescence.value=l.iridescence,U.iridescenceIOR.value=l.iridescenceIOR,U.iridescenceThicknessMinimum.value=l.iridescenceThicknessMinimum,U.iridescenceThicknessMaximum.value=l.iridescenceThicknessMaximum,l.iridescenceMap&&(U.iridescenceMap.value=l.iridescenceMap,t(l.iridescenceMap,U.iridescenceMapTransform)),l.iridescenceThicknessMap&&(U.iridescenceThicknessMap.value=l.iridescenceThicknessMap,t(l.iridescenceThicknessMap,U.iridescenceThicknessMapTransform))),l.transmission>0&&(U.transmission.value=l.transmission,U.transmissionSamplerMap.value=m.texture,U.transmissionSamplerSize.value.set(m.width,m.height),l.transmissionMap&&(U.transmissionMap.value=l.transmissionMap,t(l.transmissionMap,U.transmissionMapTransform)),U.thickness.value=l.thickness,l.thicknessMap&&(U.thicknessMap.value=l.thicknessMap,t(l.thicknessMap,U.thicknessMapTransform)),U.attenuationDistance.value=l.attenuationDistance,U.attenuationColor.value.copy(l.attenuationColor)),l.anisotropy>0&&(U.anisotropyVector.value.set(l.anisotropy*Math.cos(l.anisotropyRotation),l.anisotropy*Math.sin(l.anisotropyRotation)),l.anisotropyMap&&(U.anisotropyMap.value=l.anisotropyMap,t(l.anisotropyMap,U.anisotropyMapTransform))),U.specularIntensity.value=l.specularIntensity,U.specularColor.value.copy(l.specularColor),l.specularColorMap&&(U.specularColorMap.value=l.specularColorMap,t(l.specularColorMap,U.specularColorMapTransform)),l.specularIntensityMap&&(U.specularIntensityMap.value=l.specularIntensityMap,t(l.specularIntensityMap,U.specularIntensityMapTransform))}function D(U,l){l.matcap&&(U.matcap.value=l.matcap)}function g(U,l){let m=e.get(l).light;U.referencePosition.value.setFromMatrixPosition(m.matrixWorld),U.nearDistance.value=m.shadow.camera.near,U.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ip(n,e,t,i){let s={},a={};function r(m,b){let E=b.program;i.uniformBlockBinding(m,E,s[m.id])}function o(m,b){let E=s[m.id];E===void 0&&(D(m),E=f(m),s[m.id]=E,m.addEventListener("dispose",U));let P=b.program;i.updateUBOMapping(m,P);let C=e.render.frame;a[m.id]!==C&&(c(m),a[m.id]=C)}function f(m){let b=n.createBuffer(),E=m.__size,P=m.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,E,P),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function c(m){let b=s[m.id],E=m.uniforms,P=m.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let C=0,h=E.length;C<h;C++){let $=E[C];if(Array.isArray($))for(let x=0,S=$.length;x<S;x++)d($[x],C,x,P);else d($,C,0,P)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(m,b,E,P){if(u(m,b,E,P)===!0){let C=m.__offset,h=m.value;if(Array.isArray(h)){let $=0;for(let x=0;x<h.length;x++){let S=h[x],B=g(S,!0);p(S,m.__data,$),$+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else p(h,m.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,C,m.__data)}}function p(m,b,E){typeof m=="number"||typeof m=="boolean"?b[E]=m:m.isMatrix3?(b[E]=m.elements[0],b[E+1]=m.elements[1],b[E+2]=m.elements[2],b[E+3]=0,b[E+4]=m.elements[3],b[E+5]=m.elements[4],b[E+6]=m.elements[5],b[E+7]=0,b[E+8]=m.elements[6],b[E+9]=m.elements[7],b[E+10]=m.elements[8],b[E+11]=0):ArrayBuffer.isView(m)?b.set(m.subarray(0,b.length-E),E):m.toArray(b,E)}function u(m,b,E,P){let C=m.value,h=b+"_"+E;if(Array.isArray(C)){P[h]===void 0&&(P[h]=[]);let $=P[h],x=!1;for(let S=0;S<C.length;S++)w(C[S],$,S)===!0&&(x=!0);return x}return w(C,P,h)}function w(m,b,E){if(b[E]===void 0)return typeof m=="number"||typeof m=="boolean"?b[E]=m:ArrayBuffer.isView(m)?b[E]=m.slice():b[E]=m.clone(),!0;{let P=b[E];if(typeof m=="number"||typeof m=="boolean"){if(P!==m)return b[E]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(P.equals(m)===!1)return P.copy(m),!0}}return!1}function D(m){let b=m.uniforms,E=0,P=16;for(let h=0,$=b.length;h<$;h++){let x=Array.isArray(b[h])?b[h]:[b[h]];for(let S=0,B=x.length;S<B;S++){let y=x[S],M=Array.isArray(y.value)?y.value:[y.value],O=Array.isArray(b[h])||Array.isArray(y.value),V=E;for(let L=0,K=M.length;L<K;L++){let G=M[L],ee=g(G,O),J=E%P,re=J%ee.boundary,pe=J+re;E+=re,pe!==0&&P-pe<ee.storage&&(E+=P-pe),L===0&&(V=E),E+=ee.storage}let z=y.type==="int"?Int32Array:y.type==="uint"?Uint32Array:Float32Array;y.__data=new z((E-V)/Float32Array.BYTES_PER_ELEMENT),y.__offset=V}}let C=E%P;return C>0&&(E+=P-C),m.__size=E,m.__cache={},this}function g(m,b){let E={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(E.boundary=4,E.storage=4):m.isVector2?(E.boundary=8,E.storage=8):m.isVector3||m.isColor?(E.boundary=16,E.storage=12):m.isVector4?(E.boundary=16,E.storage=16):m.isMatrix3?(E.boundary=16,E.storage=48):m.isMatrix4?(E.boundary=16,E.storage=64):m.isTexture?Re("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(E.boundary=16,E.storage=m.byteLength):Re("WebGLRenderer: Unsupported uniform value type.",m),b===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function U(m){let b=m.target;b.removeEventListener("dispose",U),n.deleteBuffer(s[b.id]),delete s[b.id],delete a[b.id]}function l(){for(let m in s)n.deleteBuffer(s[m]);s={},a={}}return{bind:r,update:o,dispose:l}}var np=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),bi=null;function sp(){return bi===null&&(bi=new Zn(np,16,16,nn,Ei),bi.name="DFG_LUT",bi.minFilter=_t,bi.magFilter=_t,bi.wrapS=ni,bi.wrapT=ni,bi.generateMipmaps=!1,bi.needsUpdate=!0),bi}var no=class{constructor(e={}){let{canvas:t=P3(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1,outputBufferType:w=zt}=e;this.isWebGLRenderer=!0;let D;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");D=i.getContextAttributes().alpha}else D=r;let g=w,U=new Set([Cr,Er,Dr]),l=new Set([zt,Di,is,$n,Ur,pr]),m=new Uint32Array(4),b=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},P=null,C=null,h=[],$=[],x=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,B=!1,y=null,M=null,O=null,V=null;this._outputColorSpace=Rt;let z=0,L=0,K=null,G=-1,ee=null,J=new et,re=new et,pe=null,W=new Fe(0),te=0,ce=t.width,De=t.height,ne=1,Ae=null,ye=null,we=new et(0,0,ce,De),$e=new et(0,0,ce,De),He=!1,_e=new qi,Le=new ka,We=!1,st=!1,ze=new Ge,Pt=new H,ot=new et,Dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},vt=!1;function wt(){return K===null?ne:1}let F=i;function Et(A,R){return t.getContext(A,R)}let ke,at,he,lt,ge,Be,_,T,I,Q,Y,ie,se,Z,k,fe,me,v,j,ae,le,de,Ee;try{let A={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:f,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Xe,!1),t.addEventListener("webglcontextrestored",ve,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),F===null){let R="webgl2";if(F=Et(R,A),F===null)throw Et(R)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Oe()}catch(A){throw t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",ve,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),Ie("WebGLRenderer: "+A.message),A}function Oe(){ke=new pu(F),ke.init(),le=new ZU(F,ke),at=new su(F,ke,e,le),he=new qU(F,ke),at.reversedDepthBuffer&&u&&he.buffers.depth.setReversed(!0),M=F.createFramebuffer(),O=F.createFramebuffer(),V=F.createFramebuffer(),lt=new Eu(F),ge=new FU,Be=new kU(F,ke,he,ge,at,le,lt),_=new Uu(S),T=new Dl(F),de=new iu(F,T),I=new wu(F,T,lt,de),Q=new Pu(F,I,T,de,lt),v=new Cu(F,at,Be),k=new au(ge),Y=new yU(S,_,ke,at,de,k),ie=new tp(S,ge),se=new IU,Z=new GU(ke),me=new tu(S,_,he,Q,D,f),fe=new JU(S,Q,at),Ee=new ip(F,lt,at,he),j=new nu(F,ke,lt),ae=new Du(F,ke,lt),lt.programs=Y.programs,S.capabilities=at,S.extensions=ke,S.properties=ge,S.renderLists=se,S.shadowMap=fe,S.state=he,S.info=lt}g!==zt&&(x=new mu(g,t.width,t.height,o,s,a));let oe=new F0(S,F);this.xr=oe,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let A=ke.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ke.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(A){A===void 0||A===ne||(ne=A,this.setSize(ce,De,!1))},this.getSize=function(A){return A.set(ce,De)},this.setSize=function(A,R,q=!0){if(oe.isPresenting){Re("WebGLRenderer: Can't change size while VR device is presenting.");return}ce=A,De=R,t.width=Math.floor(A*ne),t.height=Math.floor(R*ne),q===!0&&(t.style.width=A+"px",t.style.height=R+"px"),x!==null&&x.setSize(t.width,t.height),this.setViewport(0,0,A,R)},this.getDrawingBufferSize=function(A){return A.set(ce*ne,De*ne).floor()},this.setDrawingBufferSize=function(A,R,q){ce=A,De=R,ne=q,t.width=Math.floor(A*q),t.height=Math.floor(R*q),x!==null&&x.setSize(t.width,t.height),this.setViewport(0,0,A,R)},this.setEffects=function(A){if(g===zt){Ie("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let R=0;R<A.length;R++)if(A[R].isOutputPass===!0){Re("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}x.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(J)},this.getViewport=function(A){return A.copy(we)},this.setViewport=function(A,R,q,N){A.isVector4?we.set(A.x,A.y,A.z,A.w):we.set(A,R,q,N),he.viewport(J.copy(we).multiplyScalar(wt()).round())},this.getScissor=function(A){return A.copy($e)},this.setScissor=function(A,R,q,N){A.isVector4?$e.set(A.x,A.y,A.z,A.w):$e.set(A,R,q,N),he.scissor(re.copy($e).multiplyScalar(wt()).round())},this.getScissorTest=function(){return He},this.setScissorTest=function(A){he.setScissorTest(He=A)},this.setOpaqueSort=function(A){Ae=A},this.setTransparentSort=function(A){ye=A},this.getClearColor=function(A){return A.copy(me.getClearColor())},this.setClearColor=function(){me.setClearColor(...arguments)},this.getClearAlpha=function(){return me.getClearAlpha()},this.setClearAlpha=function(){me.setClearAlpha(...arguments)},this.clear=function(A=!0,R=!0,q=!0){let N=0;if(A){let X=!1;if(K!==null){let ue=K.texture.format;X=U.has(ue)}if(X){let ue=K.texture.type,be=l.has(ue),Ue=me.getClearColor(),Te=me.getClearAlpha(),Me=Ue.r,Qe=Ue.g,Ze=Ue.b;be?(m[0]=Me,m[1]=Qe,m[2]=Ze,m[3]=Te,F.clearBufferuiv(F.COLOR,0,m)):(b[0]=Me,b[1]=Qe,b[2]=Ze,b[3]=Te,F.clearBufferiv(F.COLOR,0,b))}else N|=F.COLOR_BUFFER_BIT}R&&(N|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(N|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N!==0&&F.clear(N)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),y=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",ve,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),x!==null&&x.dispose(),me.dispose(),se.dispose(),Z.dispose(),Be.dispose(),ge.dispose(),_.dispose(),Q.dispose(),I.dispose(),de.dispose(),Ee.dispose(),Y.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",N0),oe.removeEventListener("sessionend",H0),an.stop()};function Xe(A){A.preventDefault(),C0("WebGLRenderer: Context Lost."),B=!0}function ve(){C0("WebGLRenderer: Context Restored."),B=!1;let A=lt.autoReset,R=fe.enabled,q=fe.autoUpdate,N=fe.needsUpdate,X=fe.type;Oe(),lt.autoReset=A,fe.enabled=R,fe.autoUpdate=q,fe.needsUpdate=N,fe.type=X}function Ce(A){Ie("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ye(A){let R=A.target;R.removeEventListener("dispose",Ye),mt(R)}function mt(A){fi(A),ge.remove(A)}function fi(A){let R=ge.get(A).programs;R!==void 0&&(R.forEach(function(q){Y.releaseProgram(q)}),(A.isShaderMaterial||A.isNodeMaterial)&&Y.releaseShaderCache(A))}this.renderBufferDirect=function(A,R,q,N,X,ue){R===null&&(R=Dt);let be=X.isMesh&&X.matrixWorld.determinantAffine()<0,Ue=_c(A,R,q,N,X);he.setMaterial(N,be);let Te=q.index,Me=1;if(N.wireframe===!0){if(Te=I.getWireframeAttribute(q),Te===void 0)return;Me=2}let Qe=q.drawRange,Ze=q.attributes.position,xe=Qe.start*Me,qe=(Qe.start+Qe.count)*Me;ue!==null&&(xe=Math.max(xe,ue.start*Me),qe=Math.min(qe,(ue.start+ue.count)*Me)),Te!==null?(xe=Math.max(xe,0),qe=Math.min(qe,Te.count)):Ze!=null&&(xe=Math.max(xe,0),qe=Math.min(qe,Ze.count));let Ct=qe-xe;if(Ct<0||Ct===1/0)return;de.setup(X,N,Ue,q,Te);let ht,ct=j;if(Te!==null&&(ht=T.get(Te),ct=ae,ct.setIndex(ht)),X.isMesh)N.wireframe===!0?(he.setLineWidth(N.wireframeLinewidth*wt()),ct.setMode(F.LINES)):ct.setMode(F.TRIANGLES);else if(X.isLine){let Ot=N.linewidth;Ot===void 0&&(Ot=1),he.setLineWidth(Ot*wt()),X.isLineSegments?ct.setMode(F.LINES):X.isLineLoop?ct.setMode(F.LINE_LOOP):ct.setMode(F.LINE_STRIP)}else X.isPoints?ct.setMode(F.POINTS):X.isSprite&&ct.setMode(F.TRIANGLES);if(X.isBatchedMesh)if(ke.get("WEBGL_multi_draw"))ct.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Ot=X._multiDrawStarts,Se=X._multiDrawCounts,Gt=X._multiDrawCount,nt=Te?T.get(Te).bytesPerElement:1,rn=ge.get(N).currentProgram.getUniforms();for(let It=0;It<Gt;It++)rn.setValue(F,"_gl_DrawID",It),ct.render(Ot[It]/nt,Se[It])}else if(X.isInstancedMesh)ct.renderInstances(xe,Ct,X.count);else if(q.isInstancedBufferGeometry){let Ot=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Se=Math.min(q.instanceCount,Ot);ct.renderInstances(xe,Ct,Se)}else ct.render(xe,Ct)};function L0(A,R,q,N){y!==null&&A.isNodeMaterial&&y.setObject(N,A),We===!0&&k.setState(A,q,!1),A.transparent===!0&&A.side===Xt&&A.forceSinglePass===!1?(A.side=Wt,A.needsUpdate=!0,cs(A,R,N),A.side=en,A.needsUpdate=!0,cs(A,R,N),A.side=Xt):cs(A,R,N)}this.compile=function(A,R,q=null){q===null&&(q=A),y!==null&&y.renderStart(A,R,q),C=Z.get(q),C.init(R),$.push(C),q.traverseVisible(function(X){X.isLight&&X.layers.test(R.layers)&&(C.pushLight(X),X.castShadow&&C.pushShadow(X))}),A!==q&&A.traverseVisible(function(X){X.isLight&&X.layers.test(R.layers)&&(C.pushLight(X),X.castShadow&&C.pushShadow(X))}),C.setupLights(),y!==null&&y.updateLights(C.state.lightsArray),st=this.localClippingEnabled,We=k.init(this.clippingPlanes,st),We===!0&&k.setGlobalState(this.clippingPlanes,R),y!==null&&fe.render(C.state.shadowsArray,q,R);let N=new Set;return A.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let ue=X.material;if(ue)if(Array.isArray(ue))for(let be=0;be<ue.length;be++){let Ue=ue[be];L0(Ue,q,R,X),N.add(Ue)}else L0(ue,q,R,X),N.add(ue)}),C=$.pop(),y!==null&&y.renderEnd(),N},this.compileAsync=function(A,R,q=null){let N=this.compile(A,R,q);return new Promise(X=>{function ue(){if(N.forEach(function(be){let Te=ge.get(be).currentProgram;(Te===void 0||Te.isReady())&&N.delete(be)}),N.size===0){X(A);return}setTimeout(ue,10)}ke.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let co=null;function Ac(A){co&&co(A)}function N0(){an.stop()}function H0(){an.start()}let an=new q3;an.setAnimationLoop(Ac),typeof self<"u"&&an.setContext(self),this.setAnimationLoop=function(A){co=A,oe.setAnimationLoop(A),A===null?an.stop():an.start()},oe.addEventListener("sessionstart",N0),oe.addEventListener("sessionend",H0),this.render=function(A,R){if(R!==void 0&&R.isCamera!==!0){Ie("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;y!==null&&y.renderStart(A,R);let q=oe.enabled===!0&&oe.isPresenting===!0,N=x!==null&&(K===null||q)&&x.begin(S,K);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),R.parent===null&&R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(x===null||x.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(R),R=oe.getCamera()),A.isScene===!0&&A.onBeforeRender(S,A,R,K),C=Z.get(A,$.length),C.init(R),C.state.textureUnits=Be.getTextureUnits(),$.push(C),ze.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),R.isArrayCamera?Le.setFromArrayCamera(R):_e.setFromProjectionMatrix(ze,si,R.reversedDepth),st=this.localClippingEnabled,We=k.init(this.clippingPlanes,st),P=se.get(A,h.length),P.init(),h.push(P),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let be=S.xr.getDepthSensingMesh();be!==null&&lo(be,R,-1/0,S.sortObjects)}lo(A,R,0,S.sortObjects),P.finish(),y!==null&&y.updateLights(C.state.lightsArray),S.sortObjects===!0&&P.sort(Ae,ye),vt=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,vt&&me.addToRenderList(P,A),this.info.autoReset===!0&&this.info.reset(),We===!0&&k.beginShadows();let X=C.state.shadowsArray;if(fe.render(X,A,R),We===!0&&k.endShadows(),(N&&x.hasRenderPass())===!1){let be=P.opaque,Ue=P.transmissive;if(C.setupLights(),R.isArrayCamera){let Te=R.cameras;if(Ue.length>0)for(let Me=0,Qe=Te.length;Me<Qe;Me++){let Ze=Te[Me];W0(be,Ue,A,Ze)}vt&&me.render(A);for(let Me=0,Qe=Te.length;Me<Qe;Me++){let Ze=Te[Me];G0(P,A,Ze,Ze.viewport)}}else Ue.length>0&&W0(be,Ue,A,R),vt&&me.render(A),G0(P,A,R)}K!==null&&L===0&&(Be.updateMultisampleRenderTarget(K),Be.updateRenderTargetMipmap(K)),N&&x.end(S),A.isScene===!0&&A.onAfterRender(S,A,R),de.resetDefaultState(),G=-1,ee=null,$.pop(),$.length>0?(C=$[$.length-1],Be.setTextureUnits(C.state.textureUnits),We===!0&&k.setGlobalState(S.clippingPlanes,C.state.camera)):C=null,h.pop(),h.length>0?P=h[h.length-1]:P=null,y!==null&&y.renderEnd()};function lo(A,R,q,N){if(A.visible===!1)return;if(A.layers.test(R.layers)){if(A.isGroup)q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(R);else if(A.isLight)C.pushLight(A),A.castShadow&&C.pushShadow(A);else if(A.isSprite){let be=R.isArrayCamera?Le:_e;if(!A.frustumCulled||A.intersectsFrustum(be)){N&&ot.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ze);let Ue=Q.update(A),Te=A.material;Te.visible&&P.push(A,Ue,Te,q,ot.z,null,R)}}else if(A.isMesh||A.isLine||A.isPoints){let be=R.isArrayCamera?Le:_e;if(!A.frustumCulled||A.intersectsFrustum(be)){let Ue=Q.update(A),Te=A.material;if(N&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ot.copy(A.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),ot.copy(Ue.boundingSphere.center)),ot.applyMatrix4(A.matrixWorld).applyMatrix4(ze)),Array.isArray(Te)){let Me=Ue.groups;for(let Qe=0,Ze=Me.length;Qe<Ze;Qe++){let xe=Me[Qe],qe=Te[xe.materialIndex];qe&&qe.visible&&P.push(A,Ue,qe,q,ot.z,xe,R)}}else Te.visible&&P.push(A,Ue,Te,q,ot.z,null,R)}}}let ue=A.children;for(let be=0,Ue=ue.length;be<Ue;be++)lo(ue[be],R,q,N)}function G0(A,R,q,N){let{opaque:X,transmissive:ue,transparent:be}=A;C.setupLightsView(q),We===!0&&k.setGlobalState(S.clippingPlanes,q),N&&he.viewport(J.copy(N)),X.length>0&&sa(X,R,q),ue.length>0&&sa(ue,R,q),be.length>0&&sa(be,R,q),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function W0(A,R,q,N){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[N.id]===void 0){let xe=ke.has("EXT_color_buffer_half_float")||ke.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[N.id]=new kt(1,1,{generateMipmaps:!0,type:xe?Ei:zt,minFilter:An,samples:Math.max(4,at.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ke.workingColorSpace})}let ue=C.state.transmissionRenderTarget[N.id],be=N.viewport||J;ue.setSize(be.z*S.transmissionResolutionScale,be.w*S.transmissionResolutionScale);let Ue=S.getRenderTarget(),Te=S.getActiveCubeFace(),Me=S.getActiveMipmapLevel();S.setRenderTarget(ue),S.getClearColor(W),te=S.getClearAlpha(),te<1&&S.setClearColor(16777215,.5),S.clear(),vt&&me.render(q);let Qe=S.toneMapping;S.toneMapping=$i;let Ze=N.viewport;if(N.viewport!==void 0&&(N.viewport=void 0),C.setupLightsView(N),We===!0&&k.setGlobalState(S.clippingPlanes,N),sa(A,q,N),Be.updateMultisampleRenderTarget(ue),Be.updateRenderTargetMipmap(ue),ke.has("WEBGL_multisampled_render_to_texture")===!1){let xe=!1;for(let qe=0,Ct=R.length;qe<Ct;qe++){let ht=R[qe],{object:ct,geometry:Ot,material:Se,group:Gt}=ht;if(Se.side===Xt&&ct.layers.test(N.layers)){let nt=Se.side;Se.side=Wt,Se.needsUpdate=!0,X0(ct,q,N,Ot,Se,Gt),Se.side=nt,Se.needsUpdate=!0,xe=!0}}xe===!0&&(Be.updateMultisampleRenderTarget(ue),Be.updateRenderTargetMipmap(ue))}S.setRenderTarget(Ue,Te,Me),S.setClearColor(W,te),Ze!==void 0&&(N.viewport=Ze),S.toneMapping=Qe}function sa(A,R,q){let N=R.isScene===!0?R.overrideMaterial:null;for(let X=0,ue=A.length;X<ue;X++){let be=A[X],{object:Ue,geometry:Te,group:Me}=be,Qe=be.material;Qe.allowOverride===!0&&N!==null&&(Qe=N),Ue.layers.test(q.layers)&&X0(Ue,R,q,Te,Qe,Me)}}function X0(A,R,q,N,X,ue){y!==null&&X.isNodeMaterial&&y.setObject(A,X),A.onBeforeRender(S,R,q,N,X,ue),A.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),X.onBeforeRender(S,R,q,N,A,ue),X.transparent===!0&&X.side===Xt&&X.forceSinglePass===!1?(X.side=Wt,X.needsUpdate=!0,S.renderBufferDirect(q,R,N,X,A,ue),X.side=en,X.needsUpdate=!0,S.renderBufferDirect(q,R,N,X,A,ue),X.side=Xt):S.renderBufferDirect(q,R,N,X,A,ue),A.onAfterRender(S,R,q,N,X,ue)}function z0(A){let R=0;for(let q of A)q.texture!==null&&R++;return R}function cs(A,R,q){R.isScene!==!0&&(R=Dt);let N=ge.get(A),X=C.state.lights,ue=C.state.shadowsArray,be=X.state.version,Ue=Y.getParameters(A,X.state,ue,R,q,C.state.lightProbeGridArray),Te=Y.getProgramCacheKey(Ue),Me=N.programs;N.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?R.environment:null,N.fog=R.fog;let Qe=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;N.envMap=_.get(A.envMap||N.environment,Qe),N.envMapRotation=N.environment!==null&&A.envMap===null?R.environmentRotation:A.envMapRotation,Me===void 0&&(A.addEventListener("dispose",Ye),Me=new Map,N.programs=Me,N.programVariants=new Map);let Ze=Me.get(Te);if(Ze!==void 0){if(N.currentProgram===Ze&&N.lightsStateVersion===be)return J0(A,Ue),Ze}else Ue.uniforms=Y.getUniforms(A),y!==null&&A.isNodeMaterial&&y.build(A,q,Ue),A.onBeforeCompile(Ue,S),Ze=Y.acquireProgram(Ue,Te),Me.set(Te,Ze),N.uniforms=Ue.uniforms;let xe=N.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(xe.clippingPlanes=k.uniform),J0(A,Ue),N.needsLights=Sc(A),N.lightsStateVersion=be,N.needsLights&&(xe.ambientLightColor.value=X.state.ambient,xe.sunLights.value=X.state.sun,xe.sunLightShadows.value=X.state.sunShadow,xe.directionalLights.value=X.state.directional,xe.directionalLightShadows.value=X.state.directionalShadow,xe.spotLights.value=X.state.spot,xe.spotLightShadows.value=X.state.spotShadow,xe.rectAreaLights.value=X.state.rectArea,xe.ltc_1.value=X.state.rectAreaLTC1,xe.ltc_2.value=X.state.rectAreaLTC2,xe.pointLights.value=X.state.point,xe.pointLightShadows.value=X.state.pointShadow,xe.hemisphereLights.value=X.state.hemi,xe.sunShadowMatrix.value=X.state.sunShadowMatrix,xe.sunShadowCascade.value=X.state.sunShadowCascade,xe.directionalShadowMatrix.value=X.state.directionalShadowMatrix,xe.spotLightMatrix.value=X.state.spotLightMatrix,xe.spotLightMap.value=X.state.spotLightMap,xe.pointShadowMatrix.value=X.state.pointShadowMatrix),N.numLightProbeGrids=z0(C.state.lightProbeGridArray),N.currentProgram=Ze,N.uniformsList=null,Ze}function $c(A,R,q,N,X){let ue=ge.get(A),be=ue.currentProgram.id+","+N+","+X,Ue=ue.programVariants.get(be);return Ue===void 0?(Ue=cs(A,R,q),ue.programVariants.set(be,Ue)):(ue.currentProgram=Ue,ue.uniformsList=null,ue.outputColorSpace=N,ue.toneMapping=X),Ue}function Y0(A){if(A.uniformsList===null){let R=A.currentProgram.getUniforms();A.uniformsList=ss.seqWithValue(R.seq,A.uniforms)}return A.uniformsList}function J0(A,R){let q=ge.get(A);q.outputColorSpace=R.outputColorSpace,q.batching=R.batching,q.batchingColor=R.batchingColor,q.instancing=R.instancing,q.instancingColor=R.instancingColor,q.instancingMorph=R.instancingMorph,q.skinning=R.skinning,q.morphTargets=R.morphTargets,q.morphNormals=R.morphNormals,q.morphColors=R.morphColors,q.morphTargetsCount=R.morphTargetsCount,q.numClippingPlanes=R.numClippingPlanes,q.numIntersection=R.numClipIntersection,q.vertexAlphas=R.vertexAlphas,q.vertexTangents=R.vertexTangents,q.toneMapping=R.toneMapping}function _c(A,R,q,N,X){R.isScene!==!0&&(R=Dt),Be.resetTextureUnits();let ue=R.fog,be=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?R.environment:null,Ue=K===null?S.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Ke.workingColorSpace,Te=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap,Me=_.get(N.envMap||be,Te),Qe=N.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Ze=!!q.attributes.tangent&&(!!N.normalMap||N.anisotropy>0),xe=!!q.morphAttributes.position,qe=!!q.morphAttributes.normal,Ct=!!q.morphAttributes.color,ht=$i;N.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(ht=S.toneMapping);let ct=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Ot=ct!==void 0?ct.length:0,Se=ge.get(N),Gt=C.state.lights;if(We===!0&&(st===!0||A!==ee)){let dt=A===ee&&N.id===G;k.setState(N,A,dt)}let nt=!1,rn=!1;N.version===Se.__version?Se.needsLights&&Se.lightsStateVersion!==Gt.state.version||X.isBatchedMesh&&Se.batching===!1||!X.isBatchedMesh&&Se.batching===!0||X.isBatchedMesh&&Se.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Se.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Se.instancing===!1||!X.isInstancedMesh&&Se.instancing===!0||X.isSkinnedMesh&&Se.skinning===!1||!X.isSkinnedMesh&&Se.skinning===!0||X.isInstancedMesh&&Se.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Se.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Se.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Se.instancingMorph===!1&&X.morphTexture!==null||Se.envMap!==Me||N.fog===!0&&Se.fog!==ue||Se.numClippingPlanes!==void 0&&(Se.numClippingPlanes!==k.numPlanes||Se.numIntersection!==k.numIntersection)||Se.vertexAlphas!==Qe||Se.vertexTangents!==Ze||Se.morphTargets!==xe||Se.morphNormals!==qe||Se.morphColors!==Ct||Se.morphTargetsCount!==Ot||Se.numLightProbeGrids!==z0(C.state.lightProbeGridArray)?nt=!0:(Se.outputColorSpace!==Ue||Se.toneMapping!==ht)&&(rn=!0):(nt=!0,Se.__version=N.version);let It=Se.currentProgram;(nt===!0||rn===!0)&&(It=rn===!0?$c(N,R,X,Ue,ht):cs(N,R,X),y&&N.isNodeMaterial&&y.onUpdateProgram(N,It,Se));let aa=!1,Wi=!1,on=!1,tt=It.getUniforms(),Bt=Se.uniforms;if(he.useProgram(It.program)&&(aa=!0,Wi=!0,on=!0),N.id!==G&&(G=N.id,Wi=!0),aa||ee!==A){he.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),tt.setValue(F,"projectionMatrix",A.projectionMatrix),tt.setValue(F,"viewMatrix",A.matrixWorldInverse);let $t=tt.map.cameraPosition;$t!==void 0&&$t.setValue(F,Pt.setFromMatrixPosition(A.matrixWorld)),at.logarithmicDepthBuffer&&tt.setValue(F,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(N.isMeshPhongMaterial||N.isMeshToonMaterial||N.isMeshLambertMaterial||N.isMeshBasicMaterial||N.isMeshStandardMaterial||N.isShaderMaterial)&&tt.setValue(F,"isOrthographic",A.isOrthographicCamera===!0),ee!==A&&(ee=A,Wi=!0,on=!0)}if(Se.needsLights&&(Gt.state.sunShadowMap.length>0&&tt.setValue(F,"sunShadowMap",Gt.state.sunShadowMap,Be),Gt.state.directionalShadowMap.length>0&&tt.setValue(F,"directionalShadowMap",Gt.state.directionalShadowMap,Be),Gt.state.spotShadowMap.length>0&&tt.setValue(F,"spotShadowMap",Gt.state.spotShadowMap,Be),Gt.state.pointShadowMap.length>0&&tt.setValue(F,"pointShadowMap",Gt.state.pointShadowMap,Be)),X.isSkinnedMesh){tt.setOptional(F,X,"bindMatrix"),tt.setOptional(F,X,"bindMatrixInverse");let dt=X.skeleton;dt&&(dt.boneTexture===null&&dt.computeBoneTexture(),tt.setValue(F,"boneTexture",dt.boneTexture,Be))}X.isBatchedMesh&&(tt.setOptional(F,X,"batchingTexture"),tt.setValue(F,"batchingTexture",X._matricesTexture,Be),tt.setOptional(F,X,"batchingIdTexture"),tt.setValue(F,"batchingIdTexture",X._indirectTexture,Be),tt.setOptional(F,X,"batchingColorTexture"),X._colorsTexture!==null&&tt.setValue(F,"batchingColorTexture",X._colorsTexture,Be));let ci=q.morphAttributes;if((ci.position!==void 0||ci.normal!==void 0||ci.color!==void 0)&&v.update(X,q,It),(Wi||Se.receiveShadow!==X.receiveShadow)&&(Se.receiveShadow=X.receiveShadow,tt.setValue(F,"receiveShadow",X.receiveShadow)),(N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial)&&N.envMap===null&&R.environment!==null&&(Bt.envMapIntensity.value=R.environmentIntensity),Bt.dfgLUT!==void 0&&(Bt.dfgLUT.value=sp()),Wi){if(tt.setValue(F,"toneMappingExposure",S.toneMappingExposure),Se.needsLights&&bc(Bt,on),ue&&N.fog===!0&&ie.refreshFogUniforms(Bt,ue),ie.refreshMaterialUniforms(Bt,N,ne,De,C.state.transmissionRenderTarget[A.id]),Se.needsLights&&Se.numLightProbeGrids>0){let dt=E,$t=0;for(let Ci of C.state.lightProbeGridArray)Ci.texture!==null&&(dt.textures[$t]=Ci.texture,dt.min[$t]=Ci.boundingBox.min,dt.max[$t]=Ci.boundingBox.max,dt.resolution[$t]=Ci.resolution,dt.intensity[$t]=Ci.intensity,$t++);for(let Ci in dt)dt[Ci].length=$t;Bt.probesSH.value=dt.textures,Bt.probesMin.value=dt.min,Bt.probesMax.value=dt.max,Bt.probesResolution.value=dt.resolution,Bt.probesIntensity.value=dt.intensity}ss.upload(F,Y0(Se),Bt,Be)}if(N.isShaderMaterial&&N.uniformsNeedUpdate===!0&&(ss.upload(F,Y0(Se),Bt,Be),N.uniformsNeedUpdate=!1),N.isSpriteMaterial&&tt.setValue(F,"center",X.center),tt.setValue(F,"modelViewMatrix",X.modelViewMatrix),tt.setValue(F,"normalMatrix",X.normalMatrix),tt.setValue(F,"modelMatrix",X.matrixWorld),N.uniformsGroups!==void 0){let dt=N.uniformsGroups;for(let $t=0,Ci=dt.length;$t<Ci;$t++){let k0=dt[$t];Ee.update(k0,It),Ee.bind(k0,It)}}return It}function bc(A,R){A.ambientLightColor.needsUpdate=R,A.sunLights.needsUpdate=R,A.sunLightShadows.needsUpdate=R,A.directionalLights.needsUpdate=R,A.directionalLightShadows.needsUpdate=R,A.pointLights.needsUpdate=R,A.pointLightShadows.needsUpdate=R,A.spotLights.needsUpdate=R,A.spotLightShadows.needsUpdate=R,A.rectAreaLights.needsUpdate=R,A.hemisphereLights.needsUpdate=R}function Sc(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(A,R,q){let N=ge.get(A);N.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,N.__autoAllocateDepthBuffer===!1&&(N.__useRenderToTexture=!1),ge.get(A.texture).__webglTexture=R,ge.get(A.depthTexture).__webglTexture=N.__autoAllocateDepthBuffer?void 0:q,N.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,R){let q=ge.get(A);q.__webglFramebuffer=R,q.__useDefaultFramebuffer=R===void 0},this.setRenderTarget=function(A,R=0,q=0){K=A,z=R,L=q;let N=null,X=!1,ue=!1;if(A){let Ue=ge.get(A);if(Ue.__useDefaultFramebuffer!==void 0){he.bindFramebuffer(F.FRAMEBUFFER,Ue.__webglFramebuffer),J.copy(A.viewport),re.copy(A.scissor),pe=A.scissorTest,he.viewport(J),he.scissor(re),he.setScissorTest(pe),G=-1;return}else if(Ue.__webglFramebuffer===void 0)Be.setupRenderTarget(A);else if(Ue.__hasExternalTextures)Be.rebindTextures(A,ge.get(A.texture).__webglTexture,ge.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Qe=A.depthTexture;if(Ue.__boundDepthTexture!==Qe){if(Qe!==null&&ge.has(Qe)&&(A.width!==Qe.image.width||A.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(A)}}let Te=A.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(ue=!0);let Me=ge.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Me[R])?N=Me[R][q]:N=Me[R],X=!0):A.samples>0&&Be.useMultisampledRTT(A)===!1?N=ge.get(A).__webglMultisampledFramebuffer:Array.isArray(Me)?N=Me[q]:N=Me,J.copy(A.viewport),re.copy(A.scissor),pe=A.scissorTest}else J.copy(we).multiplyScalar(ne).round(),re.copy($e).multiplyScalar(ne).round(),pe=He;if(q!==0&&(N=M),he.bindFramebuffer(F.FRAMEBUFFER,N)&&he.drawBuffers(A,N),he.viewport(J),he.scissor(re),he.setScissorTest(pe),X){let Ue=ge.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+R,Ue.__webglTexture,q)}else if(ue){let Ue=R;for(let Te=0;Te<A.textures.length;Te++){let Me=ge.get(A.textures[Te]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Te,Me.__webglTexture,q,Ue)}}else if(A!==null&&q!==0){let Ue=ge.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ue.__webglTexture,q)}G=-1};function q0(A){let R=ge.get(A);return(R.__readFormat!==A.format||R.__readType!==A.type)&&(R.__readFormat=A.format,R.__readType=A.type,R.__formatReadable=at.textureFormatReadable(A.format),R.__typeReadable=at.textureTypeReadable(A.type)),R}this.readRenderTargetPixels=function(A,R,q,N,X,ue,be,Ue=0){if(!(A&&A.isWebGLRenderTarget)){Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=ge.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&be!==void 0&&(Te=Te[be]),Array.isArray(Te)&&(Te=Te[0]),Te){let Me=he.getBoundFramebuffer(F.READ_FRAMEBUFFER);he.bindFramebuffer(F.READ_FRAMEBUFFER,Te);try{let Qe=A.textures[Ue],Ze=Qe.format,xe=Qe.type;A.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ue);let qe=q0(Qe);if(qe.__formatReadable===!1){Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qe.__typeReadable===!1){Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}R>=0&&R<=A.width-N&&q>=0&&q<=A.height-X&&F.readPixels(R,q,N,X,le.convert(Ze),le.convert(xe),ue)}finally{he.bindFramebuffer(F.READ_FRAMEBUFFER,Me)}}},this.readRenderTargetPixelsAsync=async function(A,R,q,N,X,ue,be,Ue=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=ge.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&be!==void 0&&(Te=Te[be]),Array.isArray(Te)&&(Te=Te[0]),Te)if(R>=0&&R<=A.width-N&&q>=0&&q<=A.height-X){let Me=he.getBoundFramebuffer(F.READ_FRAMEBUFFER);he.bindFramebuffer(F.READ_FRAMEBUFFER,Te);let Qe=A.textures[Ue],Ze=Qe.format,xe=Qe.type;A.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ue);let qe=q0(Qe);if(qe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ct=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Ct),F.bufferData(F.PIXEL_PACK_BUFFER,ue.byteLength,F.STREAM_READ),F.readPixels(R,q,N,X,le.convert(Ze),le.convert(xe),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),he.bindFramebuffer(F.READ_FRAMEBUFFER,Me);let ht=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await m3(F,ht,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Ct),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ue),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Ct),F.deleteSync(ht),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,R=null,q=0){let N=Math.pow(2,-q),X=Math.floor(A.image.width*N),ue=Math.floor(A.image.height*N),be=R!==null?R.x:0,Ue=R!==null?R.y:0;Be.setTexture2D(A,0),he.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,q,0,0,be,Ue,X,ue),he.unbindTexture()},this.copyTextureToTexture=function(A,R,q=null,N=null,X=0,ue=0){let be,Ue,Te,Me,Qe,Ze,xe,qe,Ct,ht=A.isCompressedTexture?A.mipmaps[ue]:A.image;if(q!==null)be=q.max.x-q.min.x,Ue=q.max.y-q.min.y,Te=q.isBox3?q.max.z-q.min.z:1,Me=q.min.x,Qe=q.min.y,Ze=q.isBox3?q.min.z:0;else{let tt=Math.pow(2,-X);be=Math.floor(A.width*tt),Ue=Math.floor(A.height*tt),A.isDataArrayTexture?Te=ht.depth:A.isData3DTexture?Te=Math.floor(ht.depth*tt):Te=1,Me=0,Qe=0,Ze=0}N!==null?(xe=N.x,qe=N.y,Ct=N.z):(xe=0,qe=0,Ct=0);let ct=le.convert(R.format),Ot=le.convert(R.type),Se;R.isData3DTexture?(Be.setTexture3D(R,0),Se=F.TEXTURE_3D):R.isDataArrayTexture||R.isCompressedArrayTexture?(Be.setTexture2DArray(R,0),Se=F.TEXTURE_2D_ARRAY):(Be.setTexture2D(R,0),Se=F.TEXTURE_2D),he.activeTexture(F.TEXTURE0),he.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,R.flipY),he.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),he.pixelStorei(F.UNPACK_ALIGNMENT,R.unpackAlignment);let Gt=he.getParameter(F.UNPACK_ROW_LENGTH),nt=he.getParameter(F.UNPACK_IMAGE_HEIGHT),rn=he.getParameter(F.UNPACK_SKIP_PIXELS),It=he.getParameter(F.UNPACK_SKIP_ROWS),aa=he.getParameter(F.UNPACK_SKIP_IMAGES);he.pixelStorei(F.UNPACK_ROW_LENGTH,ht.width),he.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ht.height),he.pixelStorei(F.UNPACK_SKIP_PIXELS,Me),he.pixelStorei(F.UNPACK_SKIP_ROWS,Qe),he.pixelStorei(F.UNPACK_SKIP_IMAGES,Ze);let Wi=A.isDataArrayTexture||A.isData3DTexture,on=R.isDataArrayTexture||R.isData3DTexture;if(A.isDepthTexture){let tt=ge.get(A),Bt=ge.get(R),ci=ge.get(tt.__renderTarget),dt=ge.get(Bt.__renderTarget);he.bindFramebuffer(F.READ_FRAMEBUFFER,ci.__webglFramebuffer),he.bindFramebuffer(F.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let $t=0;$t<Te;$t++)Wi&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ge.get(A).__webglTexture,X,Ze+$t),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ge.get(R).__webglTexture,ue,Ct+$t)),F.blitFramebuffer(Me,Qe,Me+be,Qe+Ue,xe,qe,xe+be,qe+Ue,F.DEPTH_BUFFER_BIT,F.NEAREST);he.bindFramebuffer(F.READ_FRAMEBUFFER,null),he.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(X!==0||A.isRenderTargetTexture||ge.has(A)){let tt=ge.get(A),Bt=ge.get(R);he.bindFramebuffer(F.READ_FRAMEBUFFER,O),he.bindFramebuffer(F.DRAW_FRAMEBUFFER,V);for(let ci=0;ci<Te;ci++)Wi?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,tt.__webglTexture,X,Ze+ci):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,tt.__webglTexture,X),on?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Bt.__webglTexture,ue,Ct+ci):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Bt.__webglTexture,ue),X!==0?F.blitFramebuffer(Me,Qe,Me+be,Qe+Ue,xe,qe,xe+be,qe+Ue,F.COLOR_BUFFER_BIT,F.NEAREST):on?F.copyTexSubImage3D(Se,ue,xe,qe,Ct+ci,Me,Qe,be,Ue):F.copyTexSubImage2D(Se,ue,xe,qe,Me,Qe,be,Ue);he.bindFramebuffer(F.READ_FRAMEBUFFER,null),he.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else on?A.isDataTexture||A.isData3DTexture?F.texSubImage3D(Se,ue,xe,qe,Ct,be,Ue,Te,ct,Ot,ht.data):R.isCompressedArrayTexture?F.compressedTexSubImage3D(Se,ue,xe,qe,Ct,ht.width,ht.height,Te,ct,ht.data):F.texSubImage3D(Se,ue,xe,qe,Ct,be,Ue,Te,ct,Ot,ht):A.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ue,xe,qe,be,Ue,ct,Ot,ht.data):A.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ue,xe,qe,ht.width,ht.height,ct,ht.data):F.texSubImage2D(F.TEXTURE_2D,ue,xe,qe,be,Ue,ct,Ot,ht);he.pixelStorei(F.UNPACK_ROW_LENGTH,Gt),he.pixelStorei(F.UNPACK_IMAGE_HEIGHT,nt),he.pixelStorei(F.UNPACK_SKIP_PIXELS,rn),he.pixelStorei(F.UNPACK_SKIP_ROWS,It),he.pixelStorei(F.UNPACK_SKIP_IMAGES,aa),ue===0&&R.generateMipmaps===!0&&R.mipmapsAutoUpdate===!0&&F.generateMipmap(Se),he.unbindTexture()},this.initRenderTarget=function(A){ge.get(A).__webglFramebuffer===void 0&&Be.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Be.setTextureCube(A,0):A.isData3DTexture?Be.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Be.setTexture2DArray(A,0):Be.setTexture2D(A,0),he.unbindTexture()},this.resetState=function(){z=0,L=0,K=null,he.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}};async function ap(n,e,t,i){let s=new Blob([n],{type:"image/webp"}),a;if(typeof createImageBitmap=="function")try{a=await createImageBitmap(s,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"})}catch{}if(!a){a=new Image;let c=URL.createObjectURL(s);try{a.src=c,await a.decode()}finally{URL.revokeObjectURL(c)}}let r=a,o=typeof a.close=="function";if(i&&Math.max(a.width,a.height)>1400){let c=document.createElement("canvas");c.width=a.width>>1,c.height=a.height>>1;let d=c.getContext("2d");d.imageSmoothingQuality="high",d.drawImage(a,0,0,c.width,c.height),r=c,o&&a.close()}let f=new At(r);if(f.flipY=!o,o&&r===a){let c=()=>{f.onUpdate=null,f.removeEventListener("dispose",c),a.close()};f.onUpdate=c,f.addEventListener("dispose",c)}return e&&(f.colorSpace=Rt),t?(f.wrapS=f.wrapT=ni,f.repeat.set(t[0],t[1]),f.offset.set(t[2],t[3])):f.wrapS=f.wrapT=Xn,f.anisotropy=i?2:4,f.needsUpdate=!0,f}var rp=`
 #include <emissivemap_fragment>
 vec2 eye=vec2(localEye.x-.03087*sign(localEye.x),localEye.y-.00065);
 float rad=length(eye);
 float iris=1.-smoothstep(.00545,.0059,rad);
 float pupil=smoothstep(.00164,.00219,rad);
 float a=atan(eye.y,eye.x);
 float spokes=sin(a*42.+cos(a*8.))*sin(a*23.-rad*430.);
 float outer=exp(-abs(rad-.00442)*2550.);
 float inner=exp(-abs(rad-.00213)*4090.);
 vec3 ice=mix(vec3(.075,.64,.94),vec3(.5,.25,1.),passion);
 vec3 print=ice*(.2+.24*spokes+outer*1.6+inner*.86)*iris*pupil;
 totalEmissiveRadiance+=print*(.26+signal)*smoothstep(.079,.085,localEye.z);
 totalEmissiveRadiance+=vec3(.67,.90,1.)*(.26+signal)*exp(-length(eye-vec2(-.0017,.0021))*2090.);
`,op=`
 #include <map_fragment>
 float hand=smoothstep(.474,.48,abs(restPoint.x));
 float rim=abs(abs(restPoint.x)-.482);
 vec3 baseCoat=diffuseColor.rgb*vec3(.019,.057,.082)+vec3(.005,.009,.017);
 float seam=(1.-smoothstep(.00065,.00165,rim))+(1.-smoothstep(.0002,.0008,abs(rim-.004)));
 baseCoat+=vec3(.054,.106,.143)*seam;
 diffuseColor.rgb=mix(diffuseColor.rgb,baseCoat,hand);
`,fp=`
 #include <map_fragment>
 vec3 cloth=diffuseColor.rgb;
 float print=dot(cloth,vec3(.78,.15,.07));
 diffuseColor.rgb=cloth*.52+print*vec3(.15,.21,.43)+vec3(.003,.003,.005);
`;async function rc(n,e,t,i){let[s,a,r]=await Promise.all(["albedo","normal","rgh"].map((c,d)=>n[c]?ap(e(n[c]),!d,n.atlas,i&&n.name!=="Body"&&n.name!=="Eyes"):null)),o={Top:{roughness:.9,metalness:.14},Pants:{roughness:1,metalness:.08},Body:{color:16774638,roughness:.95,metalness:0},Eyes:{roughness:.185,metalness:.045},Mouth:{roughness:.66},Hair:{alphaTest:.265,side:Xt,roughness:.98,metalness:.075},Eyelashes:{alphaTest:.31,side:Xt,roughness:.86}}[n.name],f=new Qi({map:s,normalMap:a,roughnessMap:r,...o});return a&&f.normalScale.setScalar({Body:.516,Hair:.38,Top:.77,Eyes:.18}[n.name]??.69),(n.name==="Hair"||n.name==="Eyelashes")&&(f.alphaToCoverage=!0),f.customProgramCacheKey=()=>n.name,f.onBeforeCompile=c=>{c.uniforms.drift=t,c.uniforms.signal=t.eye,c.uniforms.passion=t.passion,c.uniforms.closeLids=t.blink,c.uniforms.headSpace=t.head;let d=c.vertexShader,p=c.fragmentShader,u=w=>{d="varying vec3 "+w+`;
`+d.replace("#include <begin_vertex>",`#include <begin_vertex>
`+w+"=position;"),p="varying vec3 "+w+`;
`+p};if(n.name==="Hair"){let w=f.userData.headBound;w&&(d=`uniform mat4 headSpace;
`+d.replace("#include <skinbase_vertex>","").replace("#include <skinnormal_vertex>","objectNormal = (headSpace * vec4(objectNormal, 0.)).xyz;")),d=`uniform float drift;
`+d.replace("#include <skinning_vertex>",(w?"transformed = (headSpace * vec4(transformed, 1.)).xyz;":"#include <skinning_vertex>")+`
     float tail=smoothstep(.025,.29,-position.y)*smoothstep(.02,.18,-position.z);
     transformed.x+=drift*tail;
     transformed.y+=abs(drift)*.26*tail;`),p=p.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=clamp(.24+.58*roughnessFactor,.295,.73);`)}n.name==="Eyelashes"&&(d=`uniform mat4 headSpace; uniform float closeLids;
`+d.replace("#include <skinning_vertex>",`#include <skinning_vertex>
       float u=clamp((abs(position.x)-.0308)/.016,-1.05,1.14);
       float isUpper=step(-.002,position.y);
       float y0=mix(-.006+.0021*u*u,.0059-.0053*u*u,isUpper);
       float shut=-.00459+.00292*u*u+.00098*u+.174*(position.y-y0);
       vec3 target=position;
       target.y=shut;
       target.z=max(position.z,.0881-.006*u*u);
       transformed=mix(transformed,(headSpace*vec4(target,1.)).xyz,smoothstep(.32,.98,closeLids));`)),n.name==="Eyes"&&(u("localEye"),p=`uniform float signal,passion;
`+p.replace("#include <emissivemap_fragment>",rp)),n.name==="Body"&&(u("restPoint"),p=p.replace("#include <map_fragment>",op).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor+=hand*(.32+.21*seam);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(clamp(.089+.82*roughnessFactor,.417,.8),.29+.15*roughnessFactor,hand);`).replace("#include <opaque_fragment>",`float edge=pow(max(0.,1.-dot(normal,normalize(vViewPosition))),3.);
      outgoingLight+=vec3(.145,.049,.031)*diffuseColor.rgb*(.22+edge)*(1.-hand);
      #include <opaque_fragment>`)),(n.name==="Top"||n.name==="Pants")&&(p=p.replace("#include <map_fragment>",fp).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=clamp(.16+.74*roughnessFactor,.23,.89);`)),n.shading&&(d=`attribute float ambient; varying float ao;
`+d.replace("#include <begin_vertex>",`#include <begin_vertex>
ao=ambient;`),p=`varying float ao;
`+p.replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.rgb*=mix(0.16,1.,ao*ao);`)),c.vertexShader=d,c.fragmentShader=p},f}function oc(){let n=new ai;n.matrixAutoUpdate=!1;let e=new Qi({color:9218999,metalness:.91,roughness:.28}),t=new Qi({color:1450805,metalness:.74,roughness:.34}),i=new Qi({color:4413290,metalness:.85,roughness:.4}),s=new wn({color:15656447,toneMapped:!1}),a=new wn({color:9204668,toneMapped:!1}),r=new ai,o=(g,U,l,m=r)=>{let b=new Mt(g,U);return b.position.z=l,m.add(b),b};function f(g,U,l,m){o(new Is(g,U,6,64),m,l)}let c=(g,U,l)=>{let m=o(new Fs(g,g*.96,.0035,64),l,U);m.rotation.x=Math.PI/2};c(.032,2e-4,t),f(.031,.00136,.001,i),c(.0288,.002,e),f(.0265,.00165,.004,t),f(.0248,47e-5,.005,a),c(.023,.0039,i),f(.021,.001,.0058,e),c(.0175,.0052,t),f(.0161,6e-4,.007,a),f(.0132,9e-4,.007,e),f(.011,38e-5,.0075,s),c(.009,.0061,i);let d=o(new Os(.0076,32,16),s,.007);d.scale.z=.4;for(let[g,U,l,m,b]of[[.028,18,.003,.006,e],[.0188,38,.0022,.0065,t],[.0181,9,.0016,.007,a]]){let E=new vs(new ki(.0015,l,.0014),b,U);for(let P=0;P<U;P++){let C=P/U*2*Math.PI;E.setMatrixAt(P,new Ge().makeRotationZ(-C).setPosition(g*Math.sin(C),g*Math.cos(C),m))}r.add(E)}let p=o(new Vi(.153,.153),new bt({uniforms:{power:{value:1}},transparent:!0,depthWrite:!1,blending:Li,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform float power;void main(){float d=distance(v,vec2(.5));gl_FragColor=vec4(.41,.22,1.,.55*power*pow(max(0.,1.-d*2.),4.));}"}),.014);n.add(r),r.position.set(.061,-.021,5e-4),r.rotation.set(Math.PI/2,0,0);let u=new Fe(9131775),w=new Fe(16177151);function D(g,U){n.visible=U.strike.left<.53,n.matrix.copy(g),n.matrixWorldNeedsUpdate=!0,p.material.uniforms.power.value=.72+U.charge*.67+U.flash,d.scale.set(.8+U.charge*.15,.8+U.charge*.15,.45),r.rotation.y=.115,a.color.setHex(9204668).lerp(u,U.colour),s.color.setHex(15656447).lerp(w,U.colour),r.rotation.z=U.t*.17}return{hub:n,frame:D}}var ro=(function(){var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(n),a,r=WebAssembly.instantiate(s,{}).then(function(l){a=l.instance,a.exports.__wasm_call_ctors()});function o(l){for(var m=new Uint8Array(l.length),b=0;b<l.length;++b){var E=l.charCodeAt(b);m[b]=E>96?E-97:E>64?E-39:E+4}for(var P=0,b=0;b<l.length;++b)m[P++]=m[b]<60?i[m[b]]:(m[b]-60)*64+m[++b];return m.buffer.slice(0,P)}function f(l,m,b,E,P,C,h){var $=l.exports.sbrk,x=E+3&-4,S=$(x*P),B=$(C.length),y=new Uint8Array(l.exports.memory.buffer);y.set(C,B);var M=m(S,E,P,B,C.length);if(M==0&&h&&h(S,x,P),b.set(y.subarray(S,S+E*P)),$(S-$(0)),M!=0)throw new Error("Malformed buffer data: "+M)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},d={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},p=[],u=0;function w(l){var m={object:new Worker(l),pending:0,requests:{}};return m.object.onmessage=function(b){var E=b.data;m.pending-=E.count,m.requests[E.id][E.action](E.value),delete m.requests[E.id]},m}function D(l){for(var m="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+U.name+";"+f.toString()+U.toString(),b=new Blob([m],{type:"text/javascript"}),E=URL.createObjectURL(b),P=p.length;P<l;++P)p[P]=w(E);for(var P=l;P<p.length;++P)p[P].object.postMessage({});p.length=l,URL.revokeObjectURL(E)}function g(l,m,b,E,P){for(var C=p[0],h=1;h<p.length;++h)p[h].pending<C.pending&&(C=p[h]);return new Promise(function($,x){var S=new Uint8Array(b),B=++u;C.pending+=l,C.requests[B]={resolve:$,reject:x},C.object.postMessage({id:B,count:l,size:m,source:S,mode:E,filter:P},[S.buffer])})}function U(l){var m=l.data;self.ready.then(function(b){if(!m.id)return self.close();try{var E=new Uint8Array(m.count*m.size);f(b,b.exports[m.mode],E,m.count,m.size,m.source,b.exports[m.filter]),self.postMessage({id:m.id,count:m.count,action:"resolve",value:E},[E.buffer])}catch(P){self.postMessage({id:m.id,count:m.count,action:"reject",value:P})}})}return{ready:r,supported:!0,useWorkers:function(l){D(l)},decodeVertexBuffer:function(l,m,b,E,P){f(a,a.exports.meshopt_decodeVertexBuffer,l,m,b,E,a.exports[c[P]])},decodeIndexBuffer:function(l,m,b,E){f(a,a.exports.meshopt_decodeIndexBuffer,l,m,b,E)},decodeIndexSequence:function(l,m,b,E){f(a,a.exports.meshopt_decodeIndexSequence,l,m,b,E)},decodeGltfBuffer:function(l,m,b,E,P,C){f(a,a.exports[d[P]],l,m,b,E,a.exports[c[C]])},decodeGltfBufferAsync:function(l,m,b,E,P){return p.length>0?g(l,m,b,d[E],c[P]):r.then(function(){var C=new Uint8Array(l*m);return f(a,a.exports[d[E]],C,l,m,b,a.exports[c[P]]),C})}}})();
var fc = "/assets/arisa-v5/arisa-EXCIYRCJ.bin";
var ft = (...n) => new H(...n),
  bn = () => new ri(),
  Sn = () => new Ge(),
  lp = ft(1, 0, 0),
  cc = ft(0, 1, 0),
  oE = ft(0, 0, 1),
  jt = (n, e, t) => bn().setFromEuler(new pi(n, e, t, "YXZ")),
  I0 = (n, e = 0, t = 1) => Math.max(e, Math.min(n, t)),
  Gi = (n, e, t) => {
    let i = I0((t - n) / (e - n));
    return i * i * (3 - 2 * i);
  };
// Unit rig: metres. Both palms point down along -Y in the bind pose.
// The fingers point along -X on .R and +X on .L. Mirror a proper basis
// for orientation (never the skinned geometry) to keep the thumbs inside.
function glassWrist(target, pose, arm) {
  const contact = arm < 0 ? pose.handR : pose.handL;
  if (!contact || !contact.reach) return 0;
  const a = contact.reach, press = contact.press || 0, slide = contact.slide || 0;
  const portrait = pose.slim, tight = pose.focus, pair = pose.pair;
  const edge = I0(pose.aspect / .46, .70, 1);
  const horizontal = .193 - .091 * portrait;
  const near = .116 - .066 * portrait;
  const solo = edge * (horizontal + tight * (near - horizontal));
  const wide = Math.max(.105, horizontal - .043 * tight);
  const x = solo + (wide - solo) * pair;
  const y = -.248 - .02 * portrait + tight * (.06 - .03 * portrait);
  const arc = 4 * a * (1-a);
  const z = .294 + .038 * press - .03 * tight;
  const dy = (arm > 0 ? -.012 : 0) - .026 * tight * portrait * (1 - pair);
  target.lerp(ft(arm * (x - .008 * slide * (1 - .75 * pair)), y + dy - .018 * slide, z), a);
  // Stay on each side of the midline during the wrist rotation.
  target.x -= arm * (.058 - .046 * pair) * arc;
  target.z += .009 * arc;
  return Gi(.025,.96,a);
}

function faceGlass(wrist, arm, focus, press, opening) {
  const axis = ft(.025 - .043 * press - .023 * focus, arm, -arm * (.24 * (1 - press) + .064));
  const back = ft(arm * .21 * (1 - press), 0, -1);
  wrist.slerp(ta(axis,back), opening);
}

// Aim the *palm*, not the wrist, along the touch ray. Solve in the same
// space as the two-bone IK chain. Never stretch a bone for an unreachable
// point. In that case the existing IK limit provides the nearest pose.
function followPalm(wrist, arm, shoulder, bindWrist, length, pose, opening, press) {
  const point = (arm < 0 ? pose.handR : pose.handL)?.target;
  if (!point || !opening) return;
  const orientation = bn();
  faceGlass(orientation, arm, pose.focus, press, 1);
  const pad = ft(.677*arm,-.225,-.041).sub(bindWrist).applyQuaternion(orientation);
  const camera = pose.camera;
  const ray = ft(2*point.x-1, 1-2*point.y, .5).unproject(camera).sub(camera.position).normalize();
  const origin = camera.position.clone().sub(pad);
  const offset = shoulder.clone().sub(origin);
  const along = offset.dot(ray);
  const radius = length-.004;
  const depth = Math.sqrt(Math.max(0, radius*radius-offset.lengthSq()+along*along));
  const preferred = (.32-camera.position.z)/ray.z;
  const distance = Math.max(along-depth, Math.min(preferred, along+depth));
  wrist.lerp(origin.addScaledVector(ray, distance), opening);
}

function reachPose(pose, input, aspect) {
  pose.aspect = aspect;
  pose.handR = input.handR;
  pose.handL = input.handL;
  const R = input.handR?.reach || 0, L = input.handL?.reach || 0;
  const reach = Math.max(R,L);
  pose.reaching = reach;
  pose.pair = Gi(.02,.57,Math.min(R,L));
  if (!reach) return;
  const right = input.handR?.target, left = input.handL?.target;
  if (right || left) {
    const weight = Math.max(.001, R+L);
    const x = ((right?.x || 0)*R + (left?.x || 0)*L)/weight*2-1;
    const y = ((right?.y || 0)*R + (left?.y || 0)*L)/weight*2-1;
    pose.gazeX += (.81*x-pose.gazeX)*reach;
    pose.gazeY += (.68*y-pose.gazeY)*reach;
    pose.gx += (.44*x-pose.gx)*reach;
    pose.gy += (.39*y-pose.gy)*reach;
    pose.follow = reach;
    return;
  }
  const attendR = R * (1 - .82 * (input.handR?.press || 0));
  const attendL = L * (1 - .82 * (input.handL?.press || 0));
  const attend = Math.max(attendR,attendL);
  pose.gazeX = pose.gazeX * (1 - attend) + .5 * (attendL - attendR);
  pose.gazeY += (.32 - pose.gazeY) * attend;
  pose.gx = pose.gx * (1 - reach) + .12 * (attendL - attendR);
  pose.gy = pose.gy * (1 - reach) + .09 * attend;
}

function ta(n, e) {
  n.normalize();
  let t = n.clone().cross(e).normalize();
  return bn().setFromRotationMatrix(Sn().makeBasis(n, t.clone().cross(n).normalize(), t));
}
function ei(n, e, t = ft()) {
  return Sn().makeRotationFromQuaternion(e).setPosition(t.clone().add(n).sub(n.clone().applyQuaternion(e)));
}
var O0 = (n, e) => n.clone().applyMatrix4(e);
function hp(n, e, t, i, s) {
  if (!["Top", "Body", "Pants"].includes(n)) return;
  let a = ["spine.001", "spine.002", "spine.003"].map(r => s.findIndex(o => o.id === r));
  for (let r = 0; r < e.length; r += 3) {
    let o = -e[r + 1];
    if (o < .362 || o > .635 || Math.abs(e[r]) > .245) continue;
    let f = r / 3 * 4,
      c = Gi(.402, .603, o),
      d = 1 - Gi(.326, .465, o),
      p = Gi(.362, .389, o) * (1 - Gi(.56, .635, o)),
      u = [0, 0, 0];
    for (let g = 0; g < 4; g++) {
      let U = s[t[f + g]].id,
        l = U === "spine.002" ? 1 : /^(breast|spine\.003|shoulder)/.test(U) ? 2 : 0;
      u[l] += i[f + g];
    }
    let w = Math.round(u[0] * (1 - p) + 255 * c * p),
      D = Math.min(255 - w, Math.round(u[2] * (1 - p) + 255 * d * p));
    if (t.set(a, f), i.set([w, 255 - w - D, D, 0], f), n === "Top") {
      let g = Gi(.388, .447, o);
      e[r] *= 1 + .019 * g, e[r + 2] *= 1 + .028 * g;
    }
  }
}
function dp(n, e, t) {
  let {
      name: i,
      vb: s,
      ib: a,
      count: r,
      stride: o,
      tri: f
    } = n,
    c = new Uint8Array(r * o),
    d = r <= 65535 ? new Uint16Array(f * 3) : new Uint32Array(f * 3);
  ro.decodeVertexBuffer(c, r, o, e(s)), ro.decodeIndexBuffer(new Uint8Array(d.buffer), f * 3, d.BYTES_PER_ELEMENT, e(a));
  let p = new DataView(c.buffer),
    u = i === "Hair" ? t.findIndex(E => E.id === "spine.006") : -1,
    w = u >= 0,
    D = new Float32Array(r * 3),
    g = new Int16Array(r * 3),
    U = new Float32Array(r * 2),
    l = new Uint8Array(r * 4),
    m = new Uint8Array(r * 4);
  for (let E = 0, P = 0; E < r; ++E, P += o) {
    for (let C = 0; C < 3; C++) D[E * 3 + C] = n.min[C] + n.extent[C] * (p.getUint16(P + C * 2, !0) / 65535), g[E * 3 + C] = p.getInt16(P + 6 + C * 2, !0);
    U[E * 2] = p.getInt16(P + 12, !0) / 32e3, U[E * 2 + 1] = p.getInt16(P + 14, !0) / 32e3;
    for (let C = 0; C < 4; C++) l[E * 4 + C] = c[P + 16 + C], m[E * 4 + C] = c[P + 20 + C];
    w && (c[P + 16] !== u || c[P + 20] !== 255 || c[P + 21] || c[P + 22] || c[P + 23]) && (w = !1);
  }
  hp(i, D, l, m, t);
  let b = new Tt();
  b.setIndex(new yt(d, 1));
  for (let [E, P, C] of [["position", D, 3], ["normal", g, 3], ["uv", U, 2], ["skinIndex", l, 4], ["skinWeight", m, 4]]) b.setAttribute(E, new yt(P, C, E === "skinWeight" || E === "normal"));
  // Retaining a subarray here would keep the entire compressed model alive.
  return n.shading && b.setAttribute("ambient", new yt(e(n.shading).slice(), 1, !0)), b.userData.headBound = w, b.computeBoundingBox(), b;
}
async function lc(n = !1, e) {
  let [t] = await Promise.all([j0(fc, e), ro.ready]);
  if (e?.aborted) throw e.reason;
  let i = new DataView(t.buffer, t.byteOffset).getUint32(0, !0),
    s = JSON.parse(new TextDecoder().decode(t.subarray(4, i + 4))),
    a = ([E, P]) => t.subarray(i + 4 + E, i + 4 + E + P),
    r = new ai(),
    o = {},
    f = s.bones.map(E => {
      let P = new kn();
      return P.matrixAutoUpdate = !1, P.name = E.id, r.add(P), o[E.id] = {
        bone: P,
        p: ft(...E.p),
        q: ft(...E.q),
        parent: E.parent
      }, P;
    }),
    c = new Ss(f),
    d = {
      value: 0
    };
  d.eye = {
    value: .55
  }, d.passion = {
    value: 0
  }, d.blink = {
    value: 0
  }, d.head = {
    value: Sn()
  };
  let p = {};
  await Promise.all(s.groups.map(async E => {
    let P = await rc(E, a, d, n),
      C = dp(E, a, s.bones);
    P.userData.headBound = C.userData.headBound;
    let h = new bs(C, P);
    h.name = E.name, h.frustumCulled = !1, h.boundingSphere = C.boundingBox.getBoundingSphere(new Zt()), h.bind(c, new Ge()), r.add(h), p[h.name] = h;
  }));
  let u = oc();
  r.add(u.hub);
  let w = Object.keys(o).filter(E => !E.startsWith("gaze.")),
    D = (E, P) => {
      let C = o[E].bone;
      C.matrix.copy(P), C.matrixWorldNeedsUpdate = !0;
    },
    g = E => o[E].p,
    U = {};
  for (let E of [-1, 1]) {
    let P = E < 0 ? ".R" : ".L",
      C = g("f_index.01" + P).clone().lerp(g("f_middle.01" + P), .5);
    C.add(ft(E * .011, .002, 0));
    let h = C.clone().sub(g("hand" + P));
    U[P] = {
      knuckle: C,
      leverLength: h.length(),
      fistBasis: ta(h.multiplyScalar(E), cc).invert()
    };
  }
  let l = {};
  for (let E of [1, -1]) {
    let P = E === 1 ? ".L" : ".R";
    for (let [C, h] of ["f_index", "f_middle", "f_ring", "f_pinky"].entries()) {
      let $ = bn(),
        x = [ft(E * (.058 - C * .043), -1, [-.094, -.021, -.007, -.017][C]), ft(-E, -.106, .003 * (C - 1.4)), ft(-E * .364, 1, .018 * (1.5 - C))];
      for (let S = 0; S < 3; S++) {
        let B = h + ".0" + (S + 1) + P,
          {
            p: y,
            q: M
          } = o[B],
          O = jt(0, 0, -E * [1.49, 3.13, 4.26][S]),
          V = M.clone().sub(y).normalize().applyQuaternion(O),
          z = bn().setFromUnitVectors(V, x[S].normalize()).multiply(O);
        l[B] = $.invert().multiply(z), $ = z;
      }
    }
  }
  function m(E, P, C) {
    let h = E === 1 ? ".L" : ".R",
      $ = "upper_arm" + h,
      x = "forearm" + h,
      S = "hand" + h,
      {
        target: B,
        curl: y,
        tip: M,
        engaged: O
      } = C,
      {
        knuckle: V,
        leverLength: z,
        fistBasis: L
      } = U[h],
      K = g($),
      G = g(x),
      ee = g(S),
      J = O0(K, P),
      re = K.distanceTo(G),
      pe = G.distanceTo(ee),
      W = pe + M * z,
      te = re + W,
      ce = C.punch;
    if (O && ce.hit > 0) {
      let {
          rayOrigin: ge,
          ray: Be,
          hit: _,
          strike: T
        } = ce,
        I = J.clone().sub(ge),
        Q = I.dot(Be),
        Y = te - (T.heavy ? .009 : .015) + .004 * T.follow,
        ie = Y * Y - (I.lengthSq() - Q * Q),
        se = ge.clone().addScaledVector(Be, Q - Math.sqrt(Math.max(0, ie)));
      if (T.through > 0) {
        let k = se.sub(J);
        k.x -= E * .026 * T.through * (1 - .39 * ce.slim), k.y -= .014 * T.through, k.setLength(Y).add(J);
      }
      B.lerp(se, _);
      let Z = 4 * _ * (1 - _);
      B.x += E * Z * (T.heavy ? .057 : .013) * (1 - .67 * ce.slim), B.y += Z * (T.age > 0 ? -.042 : T.heavy ? .042 : .014);
    }
    if (ce.follow) followPalm(B, E, J, ee, te, ce, C.opening, C.press);
    let De = B.clone().sub(J),
      ne = I0(De.length(), .121, te - .0016),
      Ae = De.normalize(),
      ye = C.pole;
    ye.addScaledVector(Ae, -ye.dot(Ae)).normalize();
    let we = (re * re - W * W + ne * ne) / (2 * ne),
      $e = J.clone().addScaledVector(Ae, we).addScaledVector(ye, Math.sqrt(Math.max(0, re * re - we * we))),
      He = $e.clone().sub(J).normalize(),
      _e = J.clone().addScaledVector(Ae, ne).sub($e).normalize(),
      Le = $e.clone().addScaledVector(_e, pe),
      We = He.clone().cross(_e).normalize().multiplyScalar(-E),
      st = (ge, Be) => ta(ge.clone().multiplyScalar(E), We).multiply(ta(Be.multiplyScalar(E), cc).invert()),
      ze = st(He, G.clone().sub(K)),
      Pt = st(_e, ee.clone().sub(G)),
      ot = ta(_e.clone().multiplyScalar(E), C.dorsal).multiply(L),
      Dt = _e.clone().lerp(ft(-E * .125, -.97, .206), .32),
      wt = ta(Dt.multiplyScalar(E), ft(E, .16, -.13)).multiply(L).slerp(ot, M);
    if (C.opening) faceGlass(wt, E, ce.focus, C.press, C.opening);
    function F(ge, Be, _) {
      return ei(ge, _, Be.clone().sub(ge));
    }
    let Et = F(K, J, ze);
    D($, Et), D($ + ".001", Et);
    let ke = F(G, $e, Pt);
    D(x, ke);
    let he = bn().setFromUnitVectors(lp.clone().multiplyScalar(E).applyQuaternion(wt), _e).multiply(wt.clone());
    D(x + ".001", F(G, $e, Pt.clone().slerp(he, .76)));
    let lt = F(ee, Le, wt);
    D(S, lt);
    for (let [ge, Be] of ["f_index", "f_middle", "f_ring", "f_pinky", "thumb"].entries()) {
      let _ = lt.clone(),
        T = [-.084, -.009, .032, .072, -.037][ge],
        I = I0(y + T * (1 - M) * (1 - C.opening * C.press));
      if (ge !== 4) {
        let Q = "palm.0" + (ge + 1) + h,
          Y = Gi(.49, 1, I) * [0, 0, .34, 1][ge];
        Y > 0 && _.multiply(ei(g(Q), jt(-.086 * Y, -E * .041 * Y, -E * .236 * Y))), D(Q, _);
      }
      for (let Q = 0; Q < 3; Q++) {
        let Y = Be + ".0" + (Q + 1) + h;
        if (ge === 4) {
          let {
              p: se,
              q: Z
            } = o[Y],
            k = [ft(E * .021, -.026, .009), ft(E * .022, -.008, -.024), ft(E * .016, .004, -.027)][Q],
            fe = bn().slerp(bn().setFromUnitVectors(Z.clone().sub(se).normalize(), k.normalize()), I),
            me = O0(se, _);
          if (C.opening) fe.premultiply(jt(-.54 * C.opening * C.press, 0, 0));
          _ = F(se, me, wt.clone().multiply(fe)), D(Y, _);
          continue;
        }
        let ie = jt(0, Q === 0 ? E * (ge - 1.34) * ((.157 - C.opening * (.060 + .053 * (ce.focus || 0))) * (1 - I) + .014) : 0, -E * ([1.485, 1.71, 1.23][Q] * I));
        ie.slerp(l[Y], Gi(.41, 1, I)), _.multiply(ei(g(Y), ie)), D(Y, _);
      }
    }
    return O0(V, lt);
  }
  function b(E) {
    let {
        t: P,
        gx: C,
        gy: h,
        gazeX: $,
        gazeY: x,
        breathe: S,
        wind: B,
        hit: y,
        lift: M,
        blink: O,
        slim: V,
        free: z,
        turn: L,
        drift: K,
        colour: G,
        handX: ee,
        handY: J
      } = E,
      re = E.strike,
      {
        coil: pe,
        cross: W,
        snap: te,
        brace: ce,
        trail: De,
        follow: ne,
        check: Ae,
        response: ye,
        second: we,
        ready: $e,
        recover: He,
        after: _e
      } = re,
      {
        sign: Le,
        hip: We
      } = re,
      st = .015 * Math.sin(P * .88) - .057 * C - .021 * L + Le * (.079 * B - .066 * W + .018 * ye),
      ze = .0065 * Math.sin(P * .99) + .014 * z * C,
      Pt = (.021 + .015 * we) * pe + .012 * $e + .012 * ne,
      ot = Le * ((.016 + .016 * we) * We - .015 * pe),
      Dt = ei(g("spine.001"), jt(.018 + .026 * pe + .027 * We, -.158 + .133 * we + .034 * C + Le * (-.108 * pe + (.156 + .118 * we) * We), -.018 - Le * .025 * We), ft(-.008 + ze + ot, .001 * S - .58 * Pt, .017 * We - .011 * pe + .02 * ne)),
      vt = ei(g("spine.002"), jt(.012 + .071 * B + .095 * We, -.143 + .146 * we + Le * (-.179 * pe + (.266 + .159 * we) * We) + .057 * C, -.003 + .004 * S - Le * (.05 * We + .016 * ne)), ft(-.005 + ze * .9 + ot, .0021 * S - .77 * Pt, .031 * We - .024 * pe + .022 * ne)),
      wt = -(.324 + .183 * we) * B + (.526 + .196 * we) * W + .133 * ne - .037 * Ae,
      F = ei(g("spine.003"), jt(-.012 + .071 * B + .126 * W + .053 * ne + .031 * h, -.121 + .15 * we + Le * wt + (.083 + .058 * z) * C - .049 * L, Le * (.067 * B - .097 * W - .05 * ne) + st * .25), ft(ze + Le * (-.03 * B + .026 * W + .023 * ne), .0035 * S - Pt + .006 * W, .005 * S - .042 * B + .056 * W + .038 * ne - .014 * Ae + .018 * z)),
      Et = F.clone().multiply(ei(g("spine.004"), jt(.018 + .046 * h + .038 * W + .019 * ne, .077 - .064 * we - .452 * Le * wt + .084 * C - .057 * L, st * .31 + .059 * Le * W))),
      ke = Et.clone().multiply(ei(g("spine.006"), jt(.152 + h * (.124 + .044 * z) + .013 * S + .058 * $e - .028 * B - .055 * W - .028 * ye - .023 * L, (.208 + .077 * z) * C + .028 - .057 * we + .022 * Math.cos(.85 * P) - .413 * Le * wt - .12 * L, st * .52 + Le * .066 * W))),
      at = Et.clone().multiply(ei(g("spine.006"), jt(.036 + h * .05, .1 * C + Le * (.045 * B - .043 * y), st * .34)));
    d.eye.value = .355 + .105 * S + .64 * y + .28 * B + .126 * z + .94 * G, d.passion.value = G, d.head.value.copy(ke), d.blink.value = O, d.value = .0034 * Math.sin(1.93 * P) + Le * .033 * B - Le * .049 * De + .013 * He - .031 * K;
    let he = ce * (.83 + .17 * we),
      lt = re.exhale * (.64 + .36 * we),
      ge = ke.clone().multiply(ei(ft(0, -.018, .02), jt(.053 * lt + .014 * B, 0, 0)));
    for (let Q of w) {
      let Y = ke;
      if (Q === "spine" || Q === "spine.001" || /^(pelvis|thigh|shin|foot|toe)/.test(Q) ? Y = Dt : Q === "spine.002" ? Y = vt : Q === "spine.003" || /^(shoulder|breast)/.test(Q) ? Y = F : Q === "spine.004" ? Y = Et : Q === "spine.005" && (Y = at), /^(jaw|chin|tongue|lip\.B)/.test(Q) && (Y = ge), Q.startsWith("cheek.") || Q.startsWith("lip.T.")) {
        let ie = Q.startsWith("cheek.T."),
          se = (Q.includes(".L") ? 1 : -1) * .00112 * he;
        Y = ke.clone().multiply(Sn().makeTranslation(se, he * (ie ? .00235 : 79e-5), 8e-4 * lt));
      }
      if (Q.startsWith("lid.") || Q.startsWith("brow.")) {
        if (Q.startsWith("brow.")) {
          let ie = -68e-5 - .00162 * M - he * (Q.endsWith(".003") ? .00348 : 48e-5) - .001 * h + 64e-5 * C * (Q.includes(".L") ? 1 : -1),
            se = (Q.includes(".L") ? -1 : 1) * .00155 * he;
          D(Q, Y.clone().multiply(Sn().makeTranslation(se, ie, 0)));
        } else {
          let ie = Q.includes(".T."),
            se = Q.endsWith(".001") ? 1 : Q.endsWith(".002") ? 2 : Q.endsWith(".003") ? 3 : 0,
            Z = (ie ? [.38, .91, 1, .87] : [.365, .98, .95, .61])[se],
            k = ie ? .158 + .552 * O + .055 * B : -.087 - .132 * O - .023 * B,
            fe = g(Q.includes(".L") ? "gaze.L" : "gaze.R");
          D(Q, Y.clone().multiply(ei(fe, jt(Z * (k + x * .074), 0, 0), ft(0, 0, (ie ? 83e-5 : 41e-5) * Z * O))));
        }
      } else D(Q, Y);
    }
    for (let [Q, Y] of [["gaze.L", 1], ["gaze.R", -1]]) {
      let ie = ei(g(Q), jt(.098 + x * .159, .196 * $ - Y * .012, 0), ft(0, -11e-5, -.002 * O));
      D(Q, ke.clone().multiply(ie));
    }
    function Be(Q) {
      let Y = Q < 0 ? "shoulder.R" : "shoulder.L",
        ie = re.shoulder * (1 + .19 * we),
        se = (1 - Q * Le) * .5,
        Z = se * (ie - .38 * B) + (1 - se) * (.29 * B - .41 * ie),
        k = se * (ie - .33 * B) + (1 - se) * (.16 * B - .269 * ie),
        fe = F.clone().multiply(ei(g(Y), jt(.027 * k, -Q * .146 * Z, Q * .14 * k), ft(-Q * .012 * Z, .007 * k, .016 * Z)));
      return D(Y, fe), fe;
    }
    function _(Q, Y) {
      let ie = Q > 0,
        se = (1 - Q * Le) * .5,
        Z = (1 - se) * W,
        k = (1 - se) * re.balance,
        fe = se * B,
        me = se * te,
        v = (ie ? .212 : .199) - .04 * V,
        j = ft(Q * (v + .017 * k - .018 * Z - .021 * _e) + .006 * S, (ie ? -.606 : -.564) + .006 * S + .112 * k - .054 * Z + .031 * _e, (ie ? .067 : .126) + .104 * k - .079 * Z + .036 * _e + .01 * Math.cos(P * 1.56));
      j.x += z * (.02 * ee - Q * .005) + Q * .014 * Math.sin(1.913 * P) * $e, j.y += z * (.009 * Q * Math.sin(P * 1.39) - .024 * J + (ie ? .062 : -.016)), j.z += z * ((ie ? .083 : .012) + .018 * Math.abs(ee)), ie && j.lerp(ft(.127, -.438, .17), L);
      let ae = .152 - .05 * V,
        le = ft(Q * (ae + (.079 + .08 * we) * (1 - .632 * V) * fe - .015 * _e), -.119 - .047 * fe + (.052 - .018 * V) * we * fe - .079 * _e + .032 * He, .232 - (.074 - .024 * we) * fe + .028 * _e - .011 * He),
        de = j.lerp(le, Y),
        Ee = Gi(.073, .808, Y);
      const opening = glassWrist(de, E, Q);
      const press = (ie ? E.handL : E.handR)?.press || 0;
      return m(Q, Be(Q), {
        opening, press,
        target: de,
        tip: Ee,
        engaged: se > .5,
        punch: E,
        curl: (.258 + .742 * Gi(.018, .746, Y) + .522 * k + .02 * S * (1 - Y)) * (1 - opening) + .067 * opening * (1 - press),
        pole: ft(Q * (.33 + Y * (.34 + .206 * fe + .322 * me) + .123 * k), -1 - .055 * we * fe, -.28 - .28 * fe),
        dorsal: ft(Q * (.94 - .681 * me), .19 + .827 * me, .124 - .228 * me)
      });
    }
    let T = _(-1, re.right),
      I = _(1, re.left);
    return u.frame(Sn().copy(o["hand.L"].bone.matrix).multiply(Sn().makeTranslation(...g("hand.L").toArray())), E), re.heavy ? I : T;
  }
  return {
    root: r,
    pose: b,
    rig: c,
    models: p,
    get emitter() {
      return ft(.061, -.027, 5e-4).applyMatrix4(u.hub.matrix);
    }
  };
}
var hc = "/assets/arisa-v5/vapor-H7URIBEI.webp";
function dc(n) {
  let e = new no({
    canvas: n,
    alpha: !0,
    antialias: !0,
    powerPreference: "high-performance",
    premultipliedAlpha: !0
  });
  return e.toneMapping = Ws, e.toneMappingExposure = 1.08, e;
}
function uc(n, e = !1) {
  let t = document.createElement("canvas");
  t.width = 512, t.height = 256;
  let i = t.getContext("2d"),
    s = i.createLinearGradient(0, 0, 0, 256);
  for (let [u, w] of [[0, "#95a6ca"], [.28, "#152638"], [.5, "#050918"], [.65, "#232438"], [1, "#000000"]]) s.addColorStop(u, w);
  i.fillStyle = s, i.fillRect(0, 0, 512, 256);
  for (let [u, w, D, g, U] of [[0, 80, 33, 60, "#c2e0ff"], [40, 95, 12, 28, "#9ef"], [97, 84, 20, 20, "#fff"], [180, 84, 17, 62, "#fff"], [202, 95, 10, 45, "#79edff"], [300, 38, 86, 35, "#a7abcb"], [401, 129, 22, 86, "#b4aaff"], [434, 77, 52, 31, "#ffffff"]]) i.fillStyle = U, i.fillRect(u, w, D, g);
  let a = new En(t);
  a.mapping = gn, a.colorSpace = Rt, n.environment = a, n.environmentIntensity = e ? 2.5 : .54;
  function r(u, w, D, g, U) {
    let l = new Hs(u, w);
    return l.position.set(D, g, U), n.add(l), l;
  }
  let o = r(16774121, 1.68, -.65, 1.3, 1.05),
    f = r(3532031, 5.3, -.75, .44, -.79),
    c = r(11706623, 6.6, 1.1, .67, -.73),
    d = r(10084351, .32, .95, -.3, .5);
  n.add(new Qs(12771324, 5582933, .23));
  let p = new Pn(13813247, 0, 1.7, 1.85);
  return n.add(p), {
    key: o,
    rim: f,
    other: c,
    bounce: d,
    impact: p,
    tex: a
  };
}
function Uc(n, e) {
  let t = new Set(),
    i = new Set(),
    s = new Set(),
    a = new Set();
  n.traverse(r => {
    r.geometry && i.add(r.geometry), r.skeleton && a.add(r.skeleton), r.material && (Array.isArray(r.material) ? r.material : [r.material]).forEach(o => t.add(o));
  });
  for (let r of t) {
    for (let o of Object.values(r)) o?.isTexture && s.add(o);
    r.dispose();
  }
  for (let r of [...i, ...s, ...a]) r.dispose();
  n.environment?.dispose(), e.dispose();
}
async function pc() {
  let n = new Image();
  n.src = hc, await n.decode();
  let e = new At(n);
  return e.needsUpdate = !0, e;
}
var Up = `
uniform vec2 origin,scale;
uniform float screenH,transfer;
varying vec4 sparkle;
vec2 cubic(vec2 a, vec2 b, vec2 c, vec2 d, float t) {
 float v=1.-t;
 return a*v*v*v+3.*t*v*v*b+3.*t*t*v*c+t*t*t*d;
}
void main(){
 float seed=position.z;
 float side=position.y>0.?1.:-1.;
 float rate=abs(position.y);
 float phase=position.x;
 float life=clamp((transfer-.051-.09*rate)/.606,0.,1.);
 float u=clamp(1.51*life-.51*phase,0.,1.);
 float pulse=sin(u*3.14159);
 float r=sin(u*9.289+rate*22.);
 float wave=sin(u*15.46+rate*15.);
 float width=min(1.,scale.x*1.82);
 vec2 src=(origin-.5)*scale;
 vec2 A=vec2(side*(.376+.089*rate)*width,.264+.047*rate);
 vec2 B=vec2(side*(.192-.078*rate)*width,-.226-.065*rate);
 vec2 D=vec2(side*.032*width,-.221-.084*rate);
 vec2 path=cubic(src,A,B,D,u);
 path+=vec2(r*.012,wave*.023)*pulse;
 path+=vec2(cos(seed*236.7),sin(seed*163.3))*pulse*.009*smoothstep(.41,.99,seed);
 float hot=(1.-smoothstep(.0,.42,phase))*.35+.35;
 vec3 tone=mix(vec3(.249,.808,1.),vec3(.64,.38,1.),smoothstep(.0,.73,u));
 sparkle=vec4(mix(tone,vec3(1.),step(.921,seed)*.87),hot*pulse*(.93-.54*phase)*(.43+seed)*1.75);
 gl_PointSize=max(1.25,screenH*(.0011+.00125*seed+step(.96,seed)*.00197));
 gl_Position=vec4(path*vec2(2.,-2.)/scale,0.,1.);
}`,
  pp = `
varying vec4 sparkle;
void main(){
 vec2 p=gl_PointCoord-.5;
 gl_FragColor=vec4(sparkle.rgb,sparkle.a*exp(-9.*dot(p,p)));
}`;
function wc(n) {
  let e = [],
    t = new Tt(),
    i = 839;
  for (let r of [-1, 1]) for (let o = 1; o <= 8; o++) for (let f = 0; f < 442; f++) i = Math.imul(i, 1664525) + 1013904223 >>> 0, e.push(f / 442, r * (o / 8), i / 4294967296);
  t.setAttribute("position", new Ut(e, 3));
  let s = new bt({
      vertexShader: Up,
      fragmentShader: pp,
      uniforms: n,
      blending: Li,
      depthTest: !1,
      depthWrite: !1,
      transparent: !0
    }),
    a = new Dn(t, s);
  return a.frustumCulled = !1, a.renderOrder = 12, a;
}
var oo = Z0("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");
var V0 = `
uniform sampler2D capture,mist,web;
uniform vec2 strike,firstMark,scale,look,origin;
uniform vec4 shutter,parallax,contactR,contactL;
uniform float opening,daylight;
uniform float elapsed,rupture,clock,flash,screenH,transfer,violet;
float sat(float a){return clamp(a,0.,1.);}
float grain(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
// The same vertical violet surfaces seen behind BLACKCROWN's crown.
// Work in units of screen height so that their proportions survive the turn.
float edgeAt(float x,float center,float feather){
 return smoothstep(center-feather,center+feather,x);
}
float span(float x,float a,float b,float feather){
 return edgeAt(x,a,feather)-edgeAt(x,b,feather);
}
vec3 atriumWall(vec2 pos,bool opaque){
 pos-=parallax.xy;
 float width=min(.92*scale.x,.862);
 float rise=smoothstep(.02,.62,rupture);
 vec2 p=vec2(.5+(pos.x-.5)*scale.x/width,pos.y);
 p.x+=look.x*.014*(1.-violet);
 float w=1.3/(screenH*width);
 vec2 uv=vec2(.5+(p.x-.5)*.94,.97-.94*pos.y);
 vec3 grain=texture2D(mist,uv+vec2(.003*sin(clock*.42),.005*cos(clock*.39))).rgb;
 // Keep the texture lookup outside the per-pixel branch for mip gradients.
 if(opaque)return vec3(0.);
 float fog=dot(grain,vec3(.29,.52,.19));
 float side=exp(-pow(abs(p.x-.113)*2.31,2.)-pow(abs(p.y-.397)*2.87,2.));
 float top=exp(-pow(abs(p.x-.76)*2.58,2.)-pow(abs(p.y-.23)*2.62,2.));
 float fill=exp(-length((p-vec2(.58,.454))*vec2(1.23,1.32))*2.5);
 float bar=span(p.x,.144,.199,w)+span(p.x,.811,.863,w);
 float depth=smoothstep(0.,.125,pos.y)*(1.-smoothstep(.535,.923,pos.y));
 vec3 room=vec3(0.);
 if(daylight!=1.){
 vec3 outside=vec3(.003,.004,.013)+vec3(.061,.031,.137)*side+vec3(.013,.025,.045)*top;
 vec3 wall=vec3(.022,.019,.058)+vec3(.512,.387,.754)*side+
           vec3(.213,.113,.317)*top+vec3(.071,.085,.149)*fill;
 wall*=.89+.435*fog+.055*rise;
 wall+=vec3(.049,.066,.127)*exp(-length((p-vec2(.803,.595))*vec2(2.16,1.5))*2.3);
 wall*=1.-.889*bar;
 wall*=1.-.32*span(p.x,.232,.27,w)-.207*span(p.x,.778,.808,w);
 wall+=vec3(.445,.364,.572)*span(p.x,.199,.2019,w)*(.4+side);
 wall+=vec3(.07,.23,.263)*span(p.x,.808,.8109,w)*top;
 wall*=1.-.48*(span(p.x,.519,.521,w)+span(p.x,.563,.565,w)+span(p.x,.598,.603,w)+span(p.x,.68,.682,w));
 wall+=vec3(.168,.15,.31)*span(p.x,.604,.605,w)*top;
 room=mix(outside,wall,span(p.x,0.,1.,w*1.4));
 room*=.19+.81*depth;
 room+=vec3(.004,.007,.011)*(1.-depth);
 }
 if(daylight>0.){
  vec3 pearl=vec3(.95,.944,.968);
  vec3 stone=mix(vec3(.676,.63,.822),vec3(.879,.852,.956),fill+.32*fog);
  stone+=side*vec3(.24,.207,.11)+top*vec3(.153,.163,.209);
  stone*=1.-.56*bar-.12*span(p.x,.232,.27,w)-.145*span(p.x,.778,.808,w);
  stone+=vec3(.17,.15,.1)*(span(p.x,.199,.202,w)+span(p.x,.807,.811,w));
  stone-=.082*(span(p.x,.519,.521,w)+span(p.x,.563,.565,w)+span(p.x,.598,.603,w)+span(p.x,.68,.682,w));
  vec3 sky=pearl-side*vec3(.139,.133,.082)-top*vec3(.061,.064,.029);
  sky+=vec3(.067,.04,.007)*exp(-abs(p.x+.13)*1.7);
  vec3 lit=mix(sky,stone,span(p.x,0.,1.,w*1.4));
  room=mix(room,mix(pearl,lit,depth),daylight);
 }
 return room;
}
vec4 exposeActor(vec2 pos,vec4 front){
 vec2 uv=vec2(pos.x,1.-pos.y);
 if(opening!=0.||any(notEqual(shutter.zw,vec2(0.)))){
  vec2 local=pos-shutter.xy;
  float part=1.-smoothstep(.053,.136,length(local*scale));
  if(part>.001){
   vec2 dir=(shutter.zw+local*opening)*vec2(-.245,.245)*part;
   vec4 streak=texture2D(capture,uv+dir)+texture2D(capture,uv+2.*dir)+texture2D(capture,uv+3.*dir);
   front=front*.4+streak*.2;
  }
 }
 return front;
}
vec3 studioExposure(vec2 pos,vec4 front,vec3 bg){
 float lift=smoothstep(.036,.81,rupture);
 vec3 scene=front.rgb+bg*(1.-front.a);
 float foot=mix(.618,.763,lift);
 vec3 lit=scene;
 if(daylight>0.){
  lit=mix(lit,vec3(.953,.949,.97),smoothstep(foot+.032,.971,pos.y));
  lit=mix(lit,vec3(.953,.949,.97),1.-smoothstep(.017,.128,pos.y));
  if(daylight==1.)return lit;
 }
 scene=pow(max(vec3(0.),scene),vec3(1.108))*vec3(.967,1.007,1.049);
 scene=mix(scene,vec3(dot(scene,vec3(.24,.63,.13))),.121);
 scene*=1.-.958*smoothstep(foot,.985,pos.y);
 scene*=.59+.41*smoothstep(-.04,.214,pos.y);
 scene*=1.-.57*smoothstep(.47,1.04,length((pos-.5)*vec2(1.62,1.13)));
 return mix(scene+vec3(.006,.009,.015),lit,daylight);
}

// Room reflection duplicated at the two air/glass interfaces. Its angle
// follows the observer independently from the distant architecture.
vec3 paneLight(vec2 pos, vec2 slope) {
  vec2 q=(pos-.5)*scale;
  vec2 observer=look*vec2(.052,.028)+parallax.zw*vec2(.42,.28);
  q += observer+slope+vec2(.024*sin(clock*.63),.009*cos(clock*.48));
  float side=abs(pos.x-.5)*2.;
  float grazing=side*side;
  grazing*=grazing;
  float beam=q.x+.397*q.y+.24*scale.x;
  float w=.00135+1.1/screenH;
  float fall=1.-smoothstep(-.36,.35,q.y);
  float bank=.44*span(beam,-.121,-.068,.017)+.24*span(beam,-.061,.002,.008);
  float lip=span(beam,-.0034,0.,w)+.38*span(beam,.004,.006,w);
  float bar=q.x-.165*q.y-.37*scale.x;
  float sideLight=span(bar,-.016,.005,.005)*.24+span(bar,.011,.014,w)*.49;
  float top=q.y-.072*q.x+.355;
  float strip=span(top,-.006,.001,w*1.5)*span(q.x,-.28,.16,.073);
  vec3 soft=vec3(.72,.85,1.)*(bank+.48*lip)*fall;
  soft+=vec3(.77,.62,1.)*sideLight*smoothstep(-.33,.36,q.y);
  soft+=vec3(.8,.9,1.)*strip*.19;
  // Warm reflection of the far jamb on the second surface. The gap between
  // the two reflections opens at grazing angles and under local pressure.
  float returnBeam=bar+.012+.014*grazing-.48*slope.x;
  float bounce=span(returnBeam,-.034,.007,.018)+.48*span(returnBeam,.011,.014,w);
  soft+=vec3(1.,.71,.54)*bounce*.26*smoothstep(-.37,.14,q.y);
  return soft*(.25+.19*grazing)+vec3(.013,.017,.025)*grazing;
}
// The thin intact inner pane flexes only at the contact patch.
vec2 pressureShift(vec2 p,vec4 pad) {
  if(pad.w < .001)return vec2(0.);
  vec2 d=(p-pad.xy)*scale/pad.z;
  float r2=dot(d,d);
  return d*(.0052*pad.w*exp(-r2*1.8))/scale;
}
vec3 studio(vec2 p){
 vec4 front=exposeActor(p,texture2D(capture,vec2(p.x,1.-p.y)));
 return studioExposure(p,front,atriumWall(p,front.a==1.));
}`,
  Q0 = `
float hash21(vec2 p){
 vec3 p3=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
 p3+=dot(p3,p3.yzx+33.33);
 return fract((p3.x+p3.y)*p3.z);
}
float noise2(vec2 p){
 vec2 i=floor(p),f=fract(p);
 f=f*f*(3.-2.*f);
 return mix(mix(hash21(i),hash21(i+vec2(1.,0.)),f.x),
 mix(hash21(i+vec2(0.,1.)),hash21(i+1.),f.x),f.y);
}
float releaseAt(vec2 p){
 vec2 d=(p-.5)*scale;
 float contour=.634-1.051*d.y-.411*abs(d.x+.012)+.126*d.x-.027*cos(22.*d.x+1.)+.021*sin(12.*d.y+20.*d.x);
 float n=noise2(d*vec2(14.,8.))-.5;
 float fine=noise2(d*vec2(45.,33.))-.5;
 // Compress the extrema smoothly. Flat clamps turn entire sleeves and
 // the top of the head white at once and disconnect them from the wave.
 float t=contour+.051*n+.023*fine;
 t=.245+(t-.245)*mix(.46,1.,smoothstep(.028,.245,t));
 t=.724+(t-.724)*mix(1.,.51,smoothstep(.724,1.035,t));
 return clamp(t,.03,.924);
}`,
  Dc = `
 varying vec2 imagePoint;
 void main(){
   imagePoint=vec2(uv.x,1.-uv.y);
   gl_Position=vec4(position.xy,.96,1.);
 }`,
  Ec = V0 + Q0 + `
varying vec2 imagePoint;
void main(){
 vec2 p=imagePoint;
 // Reuse the same wall and alpha sample across both sides of the dissolve.
 vec2 bend=pressureShift(p,contactR)+pressureShift(p,contactL);
 vec2 sampleP=p+bend;
 vec4 plate=texture2D(capture,vec2(sampleP.x,1.-sampleP.y));
 vec4 front=exposeActor(p,plate);
 vec3 wall=atriumWall(p,transfer<=.001 && front.a==1.);
 vec3 col=studioExposure(p,front,wall);
 float inner=smoothstep(.075,1.22,rupture)*(1.-smoothstep(.0,.28,transfer));
 if(inner>.001){
  vec3 reflectance=paneLight(p,bend*scale*24.);
  col+=inner*(reflectance*(1.-.64*col)-.012*col);
 }
 float grit=grain(gl_FragCoord.xy);
 float visibility=1.;
 if(transfer>.001){
  float ink=plate.a;
  float eta=releaseAt(p);
  float tau=transfer-eta;
  float d=tau+.026*(hash21(gl_FragCoord.xy)-.5);
  float signal=1.-smoothstep(0.,.026,abs(d));
  float halo=exp(-abs(tau)*25.);
  float dust=smoothstep(.33,1.,grit);
  float pulse=halo*(.147+.957*signal)+signal*dust;
  vec3 beam=mix(vec3(.26,.41,.95),vec3(.95,.77,1.),signal);
  float dissolve=1.-smoothstep(-.026,.017,d);
  float margin=smoothstep(.62,.845,p.y)+1.-smoothstep(.044,.193,p.y);
  float clear=1.-smoothstep(.121+.135*margin,.567+.179*margin,transfer);
  // Leave only the background behind the receding figure. Keeping the
  // background contribution separate prevents negative silhouettes.
  float remain=ink*dissolve;
  vec3 bg=studioExposure(p,vec4(0.),wall);
  float edgeLight=1.-.96*smoothstep(.77,1.,p.y);
  col=mix(bg*clear,col,remain)+beam*pulse*ink*.77*edgeLight;
  col+=halo*vec3(.035,.016,.092)*smoothstep(.1,.305,transfer)*(1.-smoothstep(.78,.93,transfer))*(1.-smoothstep(.29,.54,abs((p.x-.5)*scale.x)));
  float energy=smoothstep(.01,.137,transfer)*(1.-smoothstep(.171,.357,transfer));
  vec2 delta=(p-origin)*scale;
  float optics=exp(-length(delta)*26.)+.328*exp(-length(delta*vec2(5.,190.)));
  col+=energy*optics*vec3(.51,.435,.921);
  visibility=clear+(1.-clear)*remain;
 }
 col+=(grit-.5)*.016*visibility;
 gl_FragColor=vec4(col,visibility);
}`;
var Dp = `
uniform sampler2D joints;
uniform mat4 projectionFromWorld;
uniform vec2 scale;
uniform float transfer,screenH,embedded;
attribute vec4 influences,weights,goal;
attribute vec3 choice;
varying vec4 shine;
mat4 bone(const float value){
 int width=textureSize(joints,0).x;
 int start=int(value)*4;
 ivec2 pt=ivec2(start%width,start/width);
 return mat4(texelFetch(joints,pt,0),texelFetch(joints,pt+ivec2(1,0),0),
  texelFetch(joints,pt+ivec2(2,0),0),texelFetch(joints,pt+ivec2(3,0),0));
}
` + Q0 + `
vec2 screenPoint(vec3 point){
 vec4 pt=projectionFromWorld*vec4(point,1.);
 return vec2(.5)+vec2(.5,-.5)*pt.xy/pt.w;
}
vec3 yaw(vec3 p,float a){
 float c=cos(a),s=sin(a);return vec3(p.x*c+p.z*s,p.y,p.z*c-p.x*s);
}
void main(){
 mat4 pose=weights.x*bone(influences.x)+weights.y*bone(influences.y)+weights.z*bone(influences.z)+weights.w*bone(influences.w);
 vec3 skinned=(pose*vec4(position,1.)).xyz;
 vec2 start=screenPoint(skinned);
 float shed=releaseAt(start)+.063*(choice.z-.51);
 float t=clamp((transfer-shed)/max(.061,(.979-shed)*(.642+.402*choice.y)),0.,1.);
 float f=t*t*(3.-2.*t);
 float sweep=4.*f*(1.-f);
 float H=max(3.74,1.83/scale.x);
 float a=mix(-.189,-.502,embedded);
 vec3 end=yaw(goal.xyz*48.,a);
 end.y+=.035*end.z;
 float proj=1./(H-.4434*end.z);
 vec2 landing=vec2(.5+(end.x*proj)/scale.x,.474-end.y*proj);
 landing.y+=.027*embedded;
 vec2 spread=vec2(sign(skinned.x)*(.075+.27*choice.y),-.06-.19*choice.z);
 float phase=choice.z*6.283+f*6.5;
 vec2 arc=spread+vec2(cos(phase),sin(phase*1.28))*(.023+.05*choice.x);
 vec2 v=mix(start,landing,f)+sweep*arc/scale;
 float seed=choice.x;
 float near=step(.97,seed);
 float radius=(1.04+1.45*seed+near*2.37)*(1.+sweep*.38);
 float appear=smoothstep(-.04,.026,transfer-shed);
 float assemble=1.-smoothstep(.818+.081*choice.z,.995,transfer);
 float lit=appear*assemble*(.38+.63*choice.z)*(.755+.24*cos(phase*2.51));
 lit*=mix(.75,1.,goal.w);
 vec3 color=mix(vec3(.22,.72,1.),vec3(.7,.414,1.),smoothstep(.18,.69,transfer));
 color=mix(color,vec3(.98,.98,1.),pow(seed,3.));
 shine=vec4(color*(.84+.29*near),lit);
 gl_Position=vec4((v-.5)*vec2(2.,-2.),0.,1.);
 gl_PointSize=max(1.,min(8.,radius*max(.68,screenH/960.)))*step(.003,lit);
}`,
  Ep = `
varying vec4 shine;
void main(){
 vec2 p=gl_PointCoord-.5;
 float r=length(p);
 float g=(1.-smoothstep(.09,.5,r))*.81+.19*exp(-14.*r*r);
 gl_FragColor=vec4(shine.rgb,g*shine.a);
}`;
function Cc(n, e, t) {
  let i = new Int8Array(oo.buffer, oo.byteOffset, oo.byteLength),
    s = i.length / 4,
    a = new Float32Array(s * 3),
    r = new Float32Array(s * 4),
    o = new Float32Array(s * 3),
    f = new Uint8Array(s * 4),
    c = new Uint8Array(s * 4),
    d = 141720,
    p = () => (d = Math.imul(d, 1664525) + 1013904223 >>> 0) / 4294967296,
    u = ["Body", "Body", "Body", "Hair", "Hair", "Top", "Top", "Top", "Pants", "Eyelashes"];
  for (let l = 0; l < s; ++l) {
    let m = u[p() * u.length | 0],
      b = n.models[m].geometry.attributes,
      E = 0;
    for (let P = 0; P < 22 && (E = p() * b.position.count | 0, !(!(b.normal.getZ(E) < -.09 || b.position.getY(E) < -.72) && !(m === "Body" && b.position.getY(E) < -.07))); ++P);
    for (let P = 0; P < 3; P++) a[3 * l + P] = b.position.array[E * 3 + P], r[4 * l + P] = i[4 * l + P] / 5e3, o[3 * l + P] = p();
    r[4 * l + 3] = i[4 * l + 3];
    for (let P = 0; P < 4; P++) f[l * 4 + P] = b.skinIndex.array[E * 4 + P], c[l * 4 + P] = b.skinWeight.array[E * 4 + P];
  }
  let w = new Tt();
  for (let [l, m, b] of [["position", a, 3], ["goal", r, 4], ["influences", f, 4], ["weights", c, 4], ["choice", o, 3]]) w.setAttribute(l, new yt(m, b, l === "weights"));
  let D = {
      transfer: e.transfer,
      scale: e.scale,
      screenH: e.screenH,
      joints: {
        value: null
      },
      projectionFromWorld: {
        value: new Ge()
      },
      embedded: {
        value: Number(t)
      }
    },
    g = new bt({
      uniforms: D,
      vertexShader: Dp,
      fragmentShader: Ep,
      depthTest: !1,
      transparent: !0,
      depthWrite: !1,
      blending: Li
    }),
    U = new Dn(w, g);
  return U.frustumCulled = !1, U.renderOrder = 10, {
    field: U,
    bind(l, m) {
      U.visible = m > .12 && m < .998, U.visible && (D.joints.value = n.rig.boneTexture, D.projectionFromWorld.value.multiplyMatrices(l.projectionMatrix, l.matrixWorldInverse), w.setDrawRange(0, Math.min(s, Math.floor(e.screenH.value * 17))));
    },
    dispose() {
      w.dispose(), g.dispose();
    }
  };
}
var ia = Math.PI * 2,
  Cp = n => Math.max(0, Math.min(1, n));
function Pp(n) {
  let e = 2166136261;
  for (let t of String(n)) e = Math.imul(e ^ t.charCodeAt(0), 16777619);
  return () => (e = Math.imul(e, 1664525) + 1013904223 >>> 0, e / 4294967296);
}
function Pc(n, e, t) {
  let i = Pp(n),
    s = (E, P) => E + i() * (P - E),
    a = e * s(.22, .275),
    r = Math.min(1.24, Math.max(.76, Math.sqrt(a / 197))),
    o = Math.ceil((a * 1.14 + 3) * t),
    f = document.createElement("canvas");
  f.width = f.height = 2 * o;
  let c = f.getContext("2d");
  c.setTransform(t, 0, 0, t, o, o), c.lineJoin = "bevel", c.lineCap = "round";
  let d = (E, P) => [Math.cos(P) * E, Math.sin(P) * E],
    p = (E, P, C) => [E[0] + (P[0] - E[0]) * C, E[1] + (P[1] - E[1]) * C];
  function u(E, P, C = 1) {
    let h = Math.atan2(E[1][1] - E[0][1], E[1][0] - E[0][0]),
      $ = -Math.sin(h) * r * .74,
      x = Math.cos(h) * r * .74,
      S = (B, y, M, O, V) => {
        c.beginPath(), c.moveTo(E[0][0] + B, E[0][1] + y);
        for (let z = 1; z < E.length; ++z) c.lineTo(E[z][0] + B, E[z][1] + y);
        c.globalAlpha = Cp(O), c.strokeStyle = M, c.lineWidth = V * r * C, c.stroke();
      };
    S($, x, "#0a0219", P * .91, 1.22), S(0, 0, i() < .1 ? "#d7c8ff" : "#f6f3ff", P * 1.12, .852), C > .8 && i() < .2 && S(-$, -x, "#b8cfff", P * .31, .46);
  }
  function w(E, P) {
    for (let C = 1; C < E.length; ++C) {
      let h = E[C - 1],
        $ = E[C];
      if ($[2] >= P) return p(h, $, (P - h[2]) / ($[2] - h[2]));
    }
    return E[E.length - 1];
  }
  let D = [],
    g = 12 + Math.floor(i() * 5),
    U = i() * ia,
    l = i() * ia;
  for (let E = 0; E < g; ++E) {
    let P = U + (E + s(-.34, .34)) * ia / g,
      C = a * (E === 0 ? 1 : s(.42, 1.04)) * (1 + .08 * Math.cos(l - P)),
      h = 0,
      $ = 0,
      x = [[0, 0, 0]];
    for (; h < C;) {
      h = Math.min(C, h + a * s(.017, .077) * (h < .16 * a ? .55 : 1)), $ = $ * .75 + s(-.03, .03);
      let y = d(h, P + $ + s(-.006, .006));
      x.push([y[0], y[1], h]);
    }
    D.push({
      ray: x,
      limit: C,
      angle: P
    });
    let S = s(.51, .95);
    for (let y = 1; y < x.length; ++y) {
      let M = x[y][2] / C,
        O = S * (1 - .78 * M ** 1.8) * s(.62, 1.12);
      u([x[y - 1], x[y]], O, 1.13 - .46 * M);
    }
    let B = 1 + Math.floor(i() * 3);
    for (let y = 0; y < B; ++y) {
      let M = s(.13, .84) * C,
        O = w(x, M),
        V = P + (i() < .5 ? -1 : 1) * s(.28, 1.13),
        z = s(.055, .29) * a,
        L = O;
      for (let K = 1; K <= 5; K++) {
        let G = d(z * K / 5, V + s(-.091, .091)),
          ee = [O[0] + G[0], O[1] + G[1]];
        u([L, ee], s(.28, .62) * (1 - K * .14), .77), L = ee;
      }
    }
  }
  for (let E = 0; E < g; ++E) {
    let P = D[E],
      C = D[(E + 1) % g];
    for (let h = 0; h < 5; h++) {
      if (i() > [.87, .75, .54, .31, .18][h]) continue;
      let $ = a * [.054, .137, .256, .43, .63][h],
        x = $ * s(.74, 1.18),
        S = $ * s(.72, 1.26);
      if (x > P.limit || S > C.limit) continue;
      let B = w(P.ray, x),
        y = w(C.ray, S),
        M = p(B, y, s(.29, .71)),
        O = s(.91, 1.048),
        V = [M[0] * O, M[1] * O];
      if (u([B, V, y], s(.38, .8) * (1 - h * .107), s(.62, .94)), i() < .23) {
        let z = w(P.ray, x * s(.7, .935));
        u([z, V], .36, .65), c.globalAlpha = s(.029, .106), c.fillStyle = "#aef5ff", c.beginPath(), c.moveTo(...z), c.lineTo(...V), c.lineTo(...B), c.fill();
      }
    }
  }
  for (let E = 0; E < 44; E++) {
    let [P, C] = d(i() ** 2 * a * .112, i() * ia),
      h = s(.45, 2.45) * r;
    c.globalAlpha = s(.22, .8), c.fillStyle = E % 3 ? "#eefcff" : "#86dce8", c.beginPath(), c.moveTo(P - h * .6, C), c.lineTo(P + h * s(-1, 1), C - h), c.lineTo(P + h * .34, C + h * .43), c.fill();
  }
  let m = Array.from({
      length: 10
    }, (E, P) => {
      let C = i() * ia,
        h = s(30, 149) * r;
      return {
        delay: s(0, 55),
        duration: s(385, 755),
        x: Math.cos(C) * s(2, 12) * r,
        y: Math.sin(C) * s(2, 12) * r,
        vx: h * Math.cos(C),
        vy: h * Math.sin(C) - 42 * r,
        spin: s(-11, 12),
        turn: s(6, 19),
        angle: C,
        size: s(1.2, P < 3 ? 6.4 : 3.24) * r,
        tint: P % 4 === 0 ? "#82f7ff" : "#e9fbff"
      };
    }),
    b = D.map(({
      ray: E,
      limit: P
    }) => {
      let [C, h] = w(E, P * .41);
      return {
        angle: Math.atan2(h, C),
        reach: P / a
      };
    });
  return {
    image: f,
    half: o,
    radius: a,
    spokes: b,
    flakes: m,
    gravity: 670 * r
  };
}
function Tp(n, e, t, i, s) {
  let a = ho(s + 379),
    r = [],
    o = t.filter((f, c) => c % 2 === 0).map(({
      angle: f,
      reach: c
    }) => [Math.cos(f), Math.sin(f), c * i]);
  for (let f of n) {
    let c = f.cx - e.x,
      d = f.cy - e.y,
      p = Math.max(...f.p.map(([D, g]) => Math.hypot(D - f.cx, g - f.cy)));
    if (Math.hypot(c, d) > p + i) {
      r.push(f);
      continue;
    }
    let u = [f.p];
    for (let [D, g, U] of o) {
      if (Math.hypot(c, d) > U + p) continue;
      let l = [];
      for (let m of u) {
        let b = m.map(([h, $]) => D * ($ - e.y) - g * (h - e.x));
        if (Math.max(...b) < 16e-5 || Math.min(...b) > -16e-5) {
          l.push(m);
          continue;
        }
        let E = [],
          P = [],
          C = 1 / 0;
        for (let h = 0; h < m.length; h++) {
          let $ = (h + 1) % m.length,
            x = m[h],
            S = m[$],
            B = b[h],
            y = b[$];
          if (B >= -1e-8 && E.push(x), B <= 1e-8 && P.push(x), Math.abs(B) <= 1e-8 && (C = Math.min(C, Math.hypot(x[0] - e.x, x[1] - e.y))), B * y < 0 && Math.min(Math.abs(B), Math.abs(y)) > 1e-8) {
            let M = B / (B - y),
              O = [x[0] + (S[0] - x[0]) * M, x[1] + (S[1] - x[1]) * M];
            E.push(O), P.push(O), C = Math.min(C, Math.hypot(O[0] - e.x, O[1] - e.y));
          }
        }
        C > U || E.length < 3 || P.length < 3 ? l.push(m) : l.push(E, P);
      }
      u = l;
    }
    if (u.length === 1) {
      r.push(f);
      continue;
    }
    let w = D => {
      let g = D.reduce((l, m) => l + m[0], 0) / D.length,
        U = D.reduce((l, m) => l + m[1], 0) / D.length;
      r.push({
        p: D,
        cx: g,
        cy: U,
        n: a(),
        group: a(),
        speed: a()
      });
    };
    for (let D of u) if (D.length <= 4) w(D);else for (let g = 1; g < D.length - 1; g++) w([D[0], D[g], D[g + 1]]);
  }
  return r;
}
function mp(n, e, t, i, s, a, r) {
  let o = [],
    f = [],
    c = [],
    d = [],
    p = [];
  function u(U, l, m, b, E) {
    o.push(U[0], U[1], l), f.push(m.cx, m.cy, m.n), c.push(m.speed, m.group), d.push(...b), p.push(...E);
  }
  let w = Tp(K0(n, e, t, i), s, a, r, i),
    D = ho(i + 78);
  for (let U of w) {
    let l = U.p,
      m = E => {
        let P = l.map(([C, h], $) => {
          let [x, S] = l[($ + 1) % l.length];
          return Math.abs((S - h) * (E[0] - C) - (x - C) * (E[1] - h)) / Math.max(1e-6, Math.hypot(S - h, x - C));
        });
        return l.length === 3 ? [...P, 2] : P;
      },
      b = .00105 + .00082 * D();
    for (let E = 1; E < l.length - 1; E++) for (let P of [l[0], l[E], l[E + 1]]) u(P, 0, U, m(P), [0, 0, 1]);
    for (let E = 0; E < l.length; E++) {
      let P = l[E],
        C = l[(E + 1) % l.length],
        h = Math.hypot(P[0] - C[0], P[1] - C[1]),
        $ = [(C[1] - P[1]) / h, (P[0] - C[0]) / h, 0];
      for (let [x, S] of [[P, 0], [C, 0], [C, -b], [P, 0], [C, -b], [P, -b]]) u(x, S, U, [1, 1, 1, 1], $);
    }
  }
  let g = new Tt();
  for (let [U, l, m] of [["position", o, 3], ["centre", f, 3], ["tune", c, 2], ["boundary", d, 4], ["faceNormal", p, 3]]) g.setAttribute(U, new Ut(l, m));
  return g;
}
var gp = `
attribute vec3 centre,faceNormal;
attribute vec2 tune;
attribute vec4 boundary;
varying vec4 edges;
varying vec2 surface;
varying vec3 N, params;
varying float wall;
uniform vec2 strike,scale,firstMark;
uniform vec4 parallax;
uniform float rupture;
mat3 turn(vec3 a,float angle){
 float c=cos(angle),s=sin(angle);vec3 p=(1.-c)*a;
 return mat3(p.x*a.x+c,p.x*a.y+s*a.z,p.x*a.z-s*a.y,
             p.y*a.x-s*a.z,p.y*a.y+c,p.y*a.z+s*a.x,
             p.z*a.x+s*a.y,p.z*a.y-s*a.x,p.z*a.z+c);
}
void main(){
 // Until the cross the pane is planar, all spin and travel are zero.
 // Preserve the face positions and clipping of the original triangulation.
 if(rupture<0.){
  vec2 pos=(position.xy-centre.xy)+(centre.xy-scale*.5);
  gl_Position=faceNormal.z==0.?vec4(2.,2.,2.,1.):vec4(pos*vec2(2.,-2.)/scale,.32-.068,1.);
  surface=position.xy/scale;
  N=faceNormal;wall=1.-faceNormal.z;
  edges=boundary;params=vec3(centre.z,tune.y,0.);
  return;
 }
 vec2 R=centre.xy-strike; float len=length(R);
 vec2 v=R/max(.002,len);
 float r=centre.z,g=tune.y;
 float flight=max(0.,rupture-.006-min(.28,len*.208)-(.012+.072*smoothstep(.115,.6,len))*tune.x);
 float t=flight*.904;
 float speed=.45+.75*tune.x+.62*exp(-len*6.);
 float eject=.049*(1.-exp(-flight*43.))*exp(-len*8.);
 vec2 oldOffset=centre.xy-firstMark;
 float split=exp(-length(oldOffset)*13.);
 float delayed=max(0.,rupture-length(firstMark-strike)*.183-.021);
 vec2 scatter=oldOffset/max(length(oldOffset),.004)*split*delayed;
 vec3 axis=normalize(vec3(v.y*.9+r-.5,-v.x*.95+g-.5,r-.4));
 mat3 spin=turn(axis,t*(2.9+5.4*r)*(.56+speed*.45)*(g>.54?1.:-1.));
 vec3 p=spin*(position-vec3(centre.xy,0.));
 p.xy+=centre.xy-scale*.5;
 p+=vec3(v*(.21+speed*.47)+vec2((r-.5)*.29,(g-.66)*.4),speed*.745)*t;
 // Project radial momentum around the hit point, even for an off-axis
 // strike. Otherwise the opening drifts towards the nearest edge.
 p.xy-=(strike-scale*.5)*(speed*.745*t/1.15);
 p.xy+=(v+vec2(-.47,.41))*eject+.58*scatter;
 p.y+=t*t*(1.35+g*.9);p.x+=t*t*(r-.5)*.39;
 float horizon=1.-p.z/1.15;
 // Only pieces which have left the pane shift relative to the fracture.
 p.xy-=parallax.zw*(1.-horizon);
 gl_Position=vec4(p.xy*vec2(2.,-2.)/scale,.32*horizon-.068,horizon);
 surface=position.xy/scale;
 N=spin*faceNormal;wall=1.-faceNormal.z;
 edges=boundary;params=vec3(r,g,t);
}`,
  Ap = V0 + `
varying vec4 edges;
varying vec3 N,params;
varying float wall;
varying vec2 surface;
void main(){
 if(wall>.5 && params.z<.0005)discard;
 if(any(lessThan(surface,vec2(0.)))||any(greaterThan(surface,vec2(1.))))discard;
 bool broken=rupture>=0.;
 vec2 d1=surface*scale-firstMark;
 vec2 d2=surface*scale-strike;
 vec2 delta=broken?d2:d1;
 float radius=length(delta),r1=length(d1),r2=length(d2);
 float r=params.x,g=params.y,t=params.z;
 float breakage=0.,shattered=0.,bend=0.;
 vec2 uv=surface;
 if(broken){
  breakage=smoothstep(-.011,.009,rupture-r2*.155);
  shattered=smoothstep(.006,.26,t);
  bend=breakage*(1.+.55*exp(-r1*6.5));
  uv+=vec2(r-.5,g-.5)*bend*.011/scale;
  // Thin slab refraction increases toward grazing incidence.
  float tilt=1.-abs(N.z);
  uv+=N.xy*(.019+.031*tilt)*shattered/scale;
 }
 // Both branches are uniform across a draw. Before the jab the glass has
 // no shock wave or cracks. Before the cross it has no bevels or glare.
 float age=broken?rupture:elapsed;
 if(age>=0.){
  float delay=age-radius*.23;
  float wave=smoothstep(-.012,.015,delay)*exp(-max(0.,delay)*19.-radius*4.)*(1.-shattered);
  uv-=delta*wave*sin(delay*89.)*(broken?.146:.087)/scale;
 }
 vec2 through=uv;
 vec3 nn=vec3(0.,0.,1.);
 if(broken){
  nn=normalize(N);
  vec2 screen=vec2(gl_FragCoord.x/(screenH*scale.x),1.-gl_FragCoord.y/screenH);
  through=mix(uv,screen+nn.xy*(.013+.025*(1.-abs(nn.z)))/scale,smoothstep(.0,.14,t));
 }
 vec3 base=studio(clamp(through,vec2(.0001),vec2(.9999)));
 if(elapsed>=0.){
  float caught=smoothstep(-.012,.006,elapsed-r1*.224);
  vec4 cracks=texture2D(web,vec2(surface.x,1.-surface.y));
  float rimPulse=exp(-abs(elapsed-.28*r1)*25.);
  if(broken)rimPulse+=exp(-abs(rupture-r2*.19)*32.);
  vec2 stepUV=vec2(.94,.6)/(scale*screenH);
  vec2 uvCrack=vec2(surface.x,1.-surface.y);
  float faceA=texture2D(web,uvCrack+stepUV).a;
  float faceB=texture2D(web,uvCrack-stepUV).a;
  float skim=pow(1.-abs(sin(dot((surface-.5)*scale,vec2(6.8,4.7))-.91*clock+.9*look.x)),4.);
  vec3 glint=cracks.rgb+vec3(.134,.081,.192)*rimPulse;
  base*=1.-.46*faceB*caught;
  base+=vec3(.61,.87,1.)*(.19+.51*skim)*faceA*caught;
  glint+=vec3(.38,.53,.71)*skim;
  glint=mix(glint,glint*.46+vec3(.08,.07,.14),daylight*.94*smoothstep(.44,.89,base.g));
  base=mix(base,glint,min(1.,cracks.a*1.55)*caught);
 }
 vec3 coat=paneLight(surface,.26*nn.xy);
 base+=coat*(1.-.54*base);
 base+=vec3(.074,.057,.108)*flash;
 if(broken){
  float l=min(min(edges.x,edges.y),min(edges.z,edges.w));
  float nearEdge=1.-smoothstep(.00008,.00027+.85/screenH,l);
  float seam=1.-smoothstep(.00011,.00118+1.6/screenH,l);
  float fspec=pow(1.-abs(nn.z),2.);
  float band=dot(nn,vec3(.31,.88,.47))+(surface.x+surface.y*.31)*.064;
  vec3 glare=vec3(.68,.94,1.)*pow(sat(1.-abs(band-.74)),18.)+vec3(.42,.34,.84)*pow(sat(1.-abs(band+.11)),7.);
  base+=(r-.48)*.045*bend;
  base=mix(base,base*(.53+.34*abs(nn.z))+glare*.69+fspec*vec3(.18,.25,.32),shattered);
  base*=1.-seam*breakage*.69;
  base+=vec3(.69,.924,1.)*nearEdge*breakage*(.28+.73*r+flash);
  // Cold reflected key on a bevel opposite a dark absorbed edge.
  float sweep=dot(nn,vec3(-.63,.31,.69))+.087*look.x;
  float facet=pow(sat(1.-abs(sweep-.43)),36.);
  float grazing=pow(sat(1.-abs(nn.z)),4.);
  float bevel=(1.-smoothstep(.0003,.0019+1.9/screenH,l))*breakage;
  vec3 prism=mix(vec3(.43,.86,1.),vec3(1.,.79,.66),smoothstep(.48,.88,g));
  base+=prism*facet*(.24+.43*bevel)*shattered;
  base+=vec3(.046,.124,.17)*grazing*shattered;
  base+=prism*bevel*(.11+.14*r)*(.6+.4*sin(13.*band+clock));
  if(wall>.5) {
    vec3 edge=mix(vec3(.015,.044,.062),vec3(.25,.51,.55),abs(nn.y));
    base=edge+(.37+g*.55)*glare+prism*(.89*facet+.12*grazing);
  }
 }
 base+=vec3(.493,.426,.682)*flash*exp(-radius*12.5);
 base+=.019*(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5);
 gl_FragColor=vec4(base,1.);
}`;
function Tc(n, e, t, i) {
  let s = new Ve(),
    a = new Ve(),
    r = new Ve(),
    o = new et(0, 0, 0, 0),
    f = new Ve(),
    c = new Ve(),
    d = document.createElement("canvas"),
    p = new En(d);
  p.minFilter = _t, p.generateMipmaps = !1;
  let u = null,
    w,
    D,
    g,
    U = {
      scale: a,
      look: r,
      parallax: o,
      strike: f,
      firstMark: c,
      daylight: 0,
      clock: 0,
      elapsed: -1,
      rupture: -1,
      screenH: 1,
      flash: 0,
      transfer: 0,
      violet: 0,
      origin: new Ve(),
      shutter: new et(),
      contactR: new et(), contactL: new et(),
      opening: 0,
      web: p,
      capture: u,
      mist: null
    },
    l = Object.fromEntries(Object.entries(U).map(([K, G]) => [K, {
      value: G
    }])),
    m = new bt({
      vertexShader: gp,
      fragmentShader: Ap,
      side: Xt,
      uniforms: l
    }),
    b = new Mt(new Tt(), m);
  b.frustumCulled = !1;
  let E = new Cn(),
    P = new pn(),
    C = new Mt(new Vi(2, 2), new bt({
      vertexShader: Dc,
      fragmentShader: Ec,
      uniforms: l,
      depthWrite: !1,
      depthTest: !1
    }));
  C.frustumCulled = !1, C.renderOrder = -1;
  let h = Cc(t, l, e),
    $ = wc(l);
  P.add(C, b, h.field, $);
  let x = !1,
    S = -1,
    B = 0,
    y = 0,
    M = 0,
    O = new H();
  function V(K, G, ee, J, re) {
    let pe = l.shutter.value,
      W = i.projectionMatrix.elements[5] / (i.position.z - K.z),
      te = O.copy(K).project(i),
      ce = .5 + .5 * te.x,
      De = .5 - .5 * te.y,
      ne = G - S,
      ye = !re && x === J.heavy && J.ready > 0 && ne > 0 && ne < .094 && ee > 0 && Math.abs(J.age) > .016 ? Math.min(1.35, 7.2 / ee) : 0,
      we = (B - ce) * ye,
      $e = (y - De) * ye,
      He = ye * (M / W - 1),
      _e = Math.hypot(we * a.x, $e, .08 * He),
      Le = _e < .0015 ? 0 : Math.min(1, .012 / _e);
    pe.set(ce, De, we * Le, $e * Le), l.opening.value = He * Le, x = J.heavy, S = G, B = ce, y = De, M = W;
  }
  function z(K, G, ee, J, re) {
    let {
      x: pe,
      y: W
    } = ee;
    S = -1, n.getDrawingBufferSize(s);
    let te = K / G;
    (!u || u.image.width !== s.x || u.image.height !== s.y) && (u?.dispose(), u = new Bs(s.x, s.y), u.minFilter = _t, u.magFilter = _t, l.capture.value = u), a.set(te, 1), f.set(te * J.x, J.y), c.set(te * pe, W), l.screenH.value = s.y;
    let ce = Math.min(2, devicePixelRatio, Math.sqrt(24e5 / (K * G))),
      De = [re, pe, W, K, G, ce].join("/");
    if (De !== w) {
      w = De, p.dispose(), d.width = K * ce, d.height = G * ce;
      let Ae = d.getContext("2d"),
        ye = Pc(re, Math.min(K * 2.34, G * 2.21), ce);
      Ae.drawImage(ye.image, pe * d.width - ye.half, W * d.height - ye.half), g = {
        spokes: ye.spokes,
        radius: ye.radius
      }, p.needsUpdate = !0;
    }
    let ne = De + "/" + J.x + "/" + J.y;
    D !== ne && (D = ne, b.geometry.dispose(), b.geometry = mp(te, J.x, J.y, re, c, g.spokes, Math.min(.255, g.radius / G * .58)));
  }
  function L(K, G, ee, J, re, pe, W, te = 0, ce = 0, De = 0) {
    if (n.copyFramebufferToTexture(u), l.transfer.value = te, h.bind(i, te), $.visible = te > .05 && te < .763, te > 0) {
      let ne = t.emitter.project(i);
      l.origin.value.set(.5 + .5 * ne.x, .5 - .5 * ne.y);
    }
    l.violet.value = ce, l.daylight.value = De, b.visible = pe < 1.93, C.visible = pe >= 0, r.set(G, ee), Object.assign(l.mist, {
      value: K
    }), l.elapsed.value = re, l.rupture.value = pe, l.clock.value = J, l.flash.value = W, n.render(P, E);
  }
  return {
    resize: z,
    parallax: o,
    contact(input) {
      function set(v, pads, hand) {
        if (!pads || !hand?.press) { v.w = 0; return; }
        const radius = Math.hypot((pads[1].x-pads[0].x)*a.x,pads[1].y-pads[0].y);
        v.set(pads[0].x,pads[0].y,Math.max(.045,radius*.75),hand.press);
      }
      set(l.contactR.value,input.padsR,input.handR);
      set(l.contactL.value,input.padsL,input.handL);
    },
    expose: V,
    show: L,
    preheat() {
      return n.compileAsync(P, E);
    },
    dispose() {
      h.dispose(), $.material.dispose(), $.geometry.dispose(), C.material.dispose(), C.geometry.dispose(), u?.dispose(), p.dispose(), b.geometry.dispose(), m.dispose();
    }
  };
}
var na = class {
  velocity = 0;
  constructor(e = 0, t = 1e3) {
    this.value = e, this.settleMs = t;
  }
  snap(e) {
    return this.value = e, this.velocity = 0, e;
  }
  update(e, t) {
    let i = Math.min(100, Math.max(0, t)) / 1e3,
      s = 7 / (this.settleMs / 1e3),
      a = this.value - e,
      r = this.velocity + s * a,
      o = Math.exp(-s * i);
    return this.value = e + (a + r * i) * o, this.velocity = (this.velocity - s * r * i) * o, Math.abs(this.value - e) < 1e-5 && Math.abs(this.velocity) < 1e-5 && this.snap(e), this.value;
  }
};
var xi = (n, e = 0, t = 1) => Math.min(t, Math.max(e, n)),
  Ft = (n, e, t) => {
    let i = xi((t - n) / (e - n));
    return i * i * (3 - 2 * i);
  },
  gc = (...n) => new H(...n),
  fs = (n, e, t) => n + (e - n) * t;
function $p(n, e, t, i, s, a = n, r = t, o = i, f = t, c = i) {
  let d = n - 2.48,
    p = n - 5.06,
    u = sf(d, p),
    {
      age: w,
      wind: D,
      hit: g,
      lift: U,
      flinch: l,
      brace: m,
      cross: b,
      heavy: E
    } = u,
    P = Ft(.19, 1.53, p),
    C = fs(xi((n - 9.34) / (11.82 - 9.34)), Ft(9.34, 11.82, n), .31),
    h = Ft(9.34, 9.34 + 1.21, n),
    $ = w < 0 ? 0 : (E ? 1 : .81) * Math.exp(-w * (E ? 18 : 22)),
    x = K => Ft(-.087, 0, K) - Ft(.017, .155, K),
    S = P * (x((a + 1.936) % 4.17 - 1.49) + x((a + 2.33) % 7.51 - 2.1)),
    B = xi(x(n - .974) + (.345 + .175 * E) * l + .128 * m + S) * (1 - h),
    y = a % 6.8,
    O = (Ft(1.055, 1.138, y) - Ft(1.405, 1.525, y) - .68 * (Ft(4.33, 4.395, y) - Ft(4.537, 4.664, y))) * P * (1 - h),
    V = .64 + .187 * Math.sin(a * 2.05) + D * .3 + h * .36,
    z = (1 - .78 * u.ready - .22 * m) * (1 - h),
    L = s ? xi(s.x * 2 - 1, -1, 1) : 0;
  return {
    t: a,
    strike: u,
    gx: t * z + u.sign * (-.102 * D + .058 * b),
    gy: i * z + .146 * D + .088 * m,
    gazeX: r * z + .29 * L * u.ready - u.sign * (.096 * D + .115 * b) + .091 * O,
    gazeY: o * z + .047 * O - .102 * m,
    handX: f * z,
    handY: c * z,
    drift: (f - t) * z,
    breathe: Math.sin(a * 2.3 + .46),
    wind: D,
    hit: g,
    lift: U,
    charge: V,
    blink: B,
    slim: e,
    flash: $,
    free: P,
    turn: h,
    morph: C,
    colour: Ft(9.34 + .06, 9.34 + 1.69, n)
  };
}
async function FE(n, {
  embedded: e = !1,
  signal: t
} = {}) {
  let i = (navigator.deviceMemory || 8) < 4 || (navigator.hardwareConcurrency || 8) < 4,
    [s, a] = await Promise.all([lc(i, t), pc()]),
    r = dc(n),
    o = new pn(),
    f = new Lt(28, 1, .012, 12);
  o.add(s.root);
  let c = uc(o),
    d = Tc(r, e, s, f),
    p = new na(0, 965),
    u = [.375, .345, .109, .105, .692, .601].map(J => new na(0, J * 1e3)),
    w = new Pn(6610175, .028, .72);
  o.add(w);
  const handPads = arm => ["hand", "f_middle.03", "f_index.03", "f_ring.03", "f_pinky.03", "thumb.03"].map((name,j) => {
    const bone=s.rig.getBoneByName(name+(arm < 0 ? ".R" : ".L"));
    const [x,y,z] = [ [.677,-.225,-.041],[.79702,-.23018,-.04949],[.79013,-.23513,-.02543],[.78584,-.23467,-.07332],[.75315,-.23433,-.09139],[.72185,-.25825,.02694] ][j];
    return {bone,bind:ft(x*arm,y,z),projected:ft()};
  });
  const padsR=handPads(-1),padsL=handPads(1);
  function projectPads(pads) {
    return pads.map(pad => {
      const spot=pad.projected.copy(pad.bind).applyMatrix4(pad.bone.matrixWorld).project(f);
      spot.x=.5+.5*spot.x; spot.y=.5-.5*spot.y;
      return spot;
    });
  }
  let D = new Fe(16769985),
    g = new Fe(12569343),
    U = new Fe(12557311),
    l = new Fe(11630847),
    m = new Fe(11127551),
    b = new Fe(8951295),
    E = new Fe(12297983),
    P = new Fe(11233279),
    C,
    h,
    $,
    x,
    S,
    B,
    y = 937,
    M,
    O = i ? .85 : 1,
    V;
  function z(J, re = 0, pe = 0) {
    let W = J.elapsed,
      {
        age: te,
        dolly: ce,
        heavy: De,
        follow: ne
      } = J.strike,
      Ae = te < 0 ? 0 : Math.exp(-te * (De ? 15 : 21)) * (De ? 1 : .63),
      ye = Ft(9.34, 9.34 + 1.58, W),
      we = Ft(.22, 2.48 + .2, W),
      $e = fs(x - .045 * we + J.free * .186 + .071 * ce + $ * .035 * J.strike.second + $ * (.112 * J.strike.ready + .068 * J.wind), .466 + .143 * $, J.focus || 0),
      soloFrame = $e + Gi(.12,.76,J.reaching) * Math.max(0,.26 / f.aspect - $e),
      glassWidth = (.49 + .16 * (1 - $)) / f.aspect,
      glassFrame = soloFrame + J.pair * Math.max(0, glassWidth - soloFrame),
      // Ease into a reachable field of view without cutting on the second
      // touch. Let the pair frame the old idle cues independently.
      touchFrame = fs(glassFrame, Math.min($e, .76, .96/f.aspect), J.follow || 0),
      He = fs(touchFrame, .699 + .068 * $, ye),
      _e = fs($ * (J.strike.sign * (.015 * J.strike.cross - .019 * J.wind) - .024 * ne) + (.012 + .017 * J.free + .033 * (J.focus || 0)) * J.gx, -.006 + .017 * Number(e), ye),
      Le = fs(.136 - He * (.407 - .037 * $) + .013 * J.gy - .009 * (J.focus || 0), 0 + .019 * Number(e), ye),
      We = 1.56 - (.441 - .146 * $ + .045 * J.strike.second) * ce - .074 * J.free - .05 * ye;
    f.position.set(_e + J.strike.sign * Ae * Math.sin(te * 78) * .0105, Le + Ae * Math.sin(te * 116) * .006, We + .033 * Ae * Math.sin(te * 51)), f.rotation.z = J.strike.sign * Ae * Math.sin(te * 62) * .014, f.fov = 2 * Math.atan(He / (2 * We)) * 180 / Math.PI, f.zoom = 1 - .012 * J.wind + .03 * ne * +(te >= 0) * Ft(0, .094, te), f.updateProjectionMatrix();
    let st = 0,
      ze = 0;
    if (re || pe) {
      let Pt = (1 - ye) * (1 - .68 * ce) * (1 - .27 * (J.focus || 0));
      st = re * .164 * Pt, ze = -pe * .104 * Pt;
      let ot = f.position.z,
        Dt = f.projectionMatrix.elements,
        vt = f.rotation.z,
        wt = Math.cos(vt),
        F = Math.sin(vt);
      f.position.x += wt * st - F * ze, f.position.y += F * st + wt * ze, Dt[8] -= Dt[0] * st / ot, Dt[9] -= Dt[5] * ze / ot, f.projectionMatrixInverse.copy(f.projectionMatrix).invert();
      let Et = (1 - J.strike.ready) / ot;
      J.gazeX = xi(J.gazeX + st * Et / .196, -1.15, 1.15), J.gazeY = xi(J.gazeY - ze * Et / .159, -1.15, 1.15);
      let ke = .5 * Dt[5] / ot,
        at = ke * .48 / (ot + .48);
      d.parallax.set(st * at / f.aspect, -ze * at, st * ke, -ze * ke);
    } else d.parallax.set(0, 0, 0, 0);
    f.updateMatrixWorld(!0), J.hit > 0 && (J.rayOrigin = gc(_e + st, Le + ze, We), J.ray = gc(((M.x - .5) * He * f.aspect - st) / We, ((.5 - M.y) * He - ze) / We, -1).normalize());
  }
  function L(J = .325, re = .422, pe = .621 + .05 * $, W = .425) {
    if (!C || !h) return;
    let te = C / h,
      ce = Math.min(.351 - .123 * $, .395 / te),
      De = Math.min(.065, .09 / te);
    S = new Ve(xi(J, .5 - ce, .5 + .012), xi(re, .291, .599));
    let ne = Math.min(.175 + .014 * $, .213 / te),
      Ae = Math.min(.5 + .92 * ce, Math.max(.5 + De, S.x + ne));
    B = new Ve(xi(pe, Ae, .5 + ce), xi(W, .299, .605)), M = S, d.resize(C, h, S, B, y);
  }
  function K(J, re, pe = y, W, te, ce, De) {
    y = pe, C = J, h = re;
    let ne = C / h;
    $ = 1 - Ft(.45, 1.19, ne);
    // The actor and the inner pane share the same pixel budget.
    let ye = Math.min(Math.max(1, devicePixelRatio || 1), 2, Math.sqrt((i ? 145e4 : 320e4)/(C*h))) * O;
    (r.getPixelRatio() !== ye || r.domElement.width !== Math.floor(C * ye) || r.domElement.height !== Math.floor(h * ye)) && r.setDrawingBufferSize(C, h, ye), x = .865 + .094 * $ + Math.max(0, .45 - ne) * .94, f.aspect = ne, L(W, te, ce, De);
  }
  function G(J, re, pe, W = J) {
    let [te, ce, De, ne, Ae, ye] = u.map((Le, We) => Le.update(We % 2 ? pe.y : pe.x, re));
    M = J < 5.06 - 1.24 ? S : B;
    let we = fs(S.x, B.x, Ft(5.06 - 1.701, 5.06 - 1.092, J)),
      $e = $p(J, $, te, ce, {
        x: we
      }, W, De, ne, Ae, ye);
    $e.elapsed = J, $e.focus = pe.still ? p.snap(+!!pe.focus) : p.update(+!!pe.focus, re), reachPose($e, pe, f.aspect);
    const tiltStrength = 1 - .95 * Gi(.18, .96, $e.reaching);
    z($e, (pe.tiltX || 0) * tiltStrength, (pe.tiltY || 0) * tiltStrength);
    $e.camera = f;
    let He = s.pose($e);
    const pressR = $e.handR?.press || 0, pressL = $e.handL?.press || 0;
    if (pressR) c.impact.position.copy(padsR[0].bind).applyMatrix4(padsR[0].bone.matrix);
    else c.impact.position.copy(He);
    c.impact.position.z += .118;
    c.impact.intensity = .044 * $e.flash + .017 * pressR; c.key.intensity = 2.04 - .24 * $e.colour, c.key.position.x = -.57 + .146 * te, c.rim.color.copy(U).lerp(l, $e.colour), c.rim.intensity = 3.74 + .29 * Math.sin(W * 1.8) + 2 * $e.wind + .6 * $e.free + 1.96 * $e.turn, c.other.color.copy(m).lerp(b, $e.colour), c.other.intensity = 4.9 + 2.5 * $e.hit + .508 * $e.free, c.bounce.intensity = .50 + .055 * ce;
    let _e = pe.daylight || 0;
    c.key.intensity += .55 * _e, c.rim.color.lerp(D, .82 * _e), c.other.color.lerp(g, .88 * _e), c.bounce.intensity += .32 * _e, o.environmentIntensity = .54 + .26 * _e, w.position.copy(s.emitter), w.position.z += .067, w.color.copy(E).lerp(P, $e.colour), w.intensity = 8e-4 + 8e-4 * $e.charge + 9e-4 * $e.free + .032 * (Ft(9.34 + .09, 9.34 + .52, J) - Ft(9.34 + .58, 9.34 + 1.18, J)),
    w.intensity *= 1 - Gi(.07,.58,$e.handL?.reach || 0);
    if (pressL) {
      w.position.copy(padsL[0].bind).applyMatrix4(padsL[0].bone.matrix);
      w.position.z += .118;
      w.intensity += .017 * pressL;
    }
    d.expose(He, J, re, $e.strike, pe.still);
    r.render(o, f);
    pe.padsR = pressR > .002 ? projectPads(padsR) : null;
    pe.padsL = pressL > .002 ? projectPads(padsL) : null;
    V = He.project(f), d.contact(pe), d.show(a, te, ce, W, J - 2.48, J - 5.06, $e.flash, $e.morph, $e.colour, _e);
  }
  async function ee() {
    let J = performance.now(),
      re = async () => {
        globalThis.scheduler?.yield ? await globalThis.scheduler.yield() : await new Promise(pe => setTimeout(pe, 0)), J = performance.now();
      };
    await re();
    for (let pe of Object.values(s.models)) {
      let {
        map: W,
        normalMap: te,
        roughnessMap: ce
      } = pe.material;
      for (let De of [W, te, ce]) if (De) {
        if (t?.aborted || r.getContext().isContextLost()) return;
        r.initTexture(De), performance.now() - J > 7 && (await re());
      }
    }
    t?.aborted || (await re(), await Promise.all([r.compileAsync(o, f), d.preheat()]), !t?.aborted && (await re(), G(0, 0, {
      x: 0,
      y: 0
    }), d.show(a, 0, 0, 0, 0, .44, 0, .44, .55), d.show(a, 0, 0, 0, -2.48, -5.06, 0, 0, 0), await ef(r, t)));
  }
  return {
    preheat: ee,
    resize: K,
    frame: G,
    aimAt: L,
    get point() {
      return M;
    },
    get fist() {
      return V;
    },
    quality(level) {
      O = (i ? .85 : 1) * [1, .84, .70][level];
    },
    dispose() {
      d.dispose(), a.dispose(), Uc(o, r);
      let J = r.getContext();
      J.isContextLost() || J.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
export { FE as build, $p as motion };
