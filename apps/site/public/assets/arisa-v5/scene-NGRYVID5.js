import{a as Kf,b as ho,c as jf}from"/assets/arisa-v5/chunk-RBTVZWZK.js";async function e0(n,e){if(n instanceof Uint8Array)return n;let t=await fetch(n,{signal:e,credentials:"same-origin"});if(!t.ok)throw new Error("Model unavailable ("+t.status+")");return new Uint8Array(await t.arrayBuffer())}async function t0(n,e){let t=n.getContext();if(!t.fenceSync||e?.aborted||t.isContextLost())return;let i=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0);if(!i)return;t.flush();let s=performance.now()+2e3;try{for(;!e?.aborted&&!t.isContextLost()&&performance.now()<s&&t.clientWaitSync(i,0,0)===t.TIMEOUT_EXPIRED;)await new Promise(a=>setTimeout(a,12))}finally{t.deleteSync(i)}}var n0=n=>Math.min(1,Math.max(0,n));function fn(n,e,t){let i=n0((t-n)/(e-n));return i*i*(3-2*i)}function et(n,e,t,i,s){return fn(e,t,n)-fn(i,s,n)}function i0(n,e){let t=e?.182:.157;if(n<0){let s=n0(1+n/t);return s*s*(1.61-.61*s)}return e?1-fn(.084,.503,n):(1-.15*(1-Math.exp(-n/.045)))*(1-fn(.027,.308,n))}function s0(n,e){let t=e>=-1.24,i=t?e:n,s=et(n,-1.14,-.526,.32,1.95),a=et(e,-1.34,-.524,.4,1.41),r=Math.max(s,a),o=fn(-1.71,-.969,e),f=1-2*o,c=fn(-1.13,-.57,n)-fn(.49,1.47,e),d=et(n,-.694,-.261,-.24,-.022),p=et(e,-1.09,-.343,-.295,-.045),U=d+p,w=i0(n,!1)+i0(e,!0),D=et(n,-.379,-.079,-.028,.366)+et(e,-.514,-.115,.079,.637),g=et(n,-.86,-.376,-.334,-.09)+et(e,-1.198,-.503,-.463,-.112),u=et(n,-.279,.012,.041,.415)+et(e,-.323,.017,.142,.711),h=et(n,-.192,.005,.034,.275)+et(e,-.227,.014,.091,.481),T=et(e,0,.113,.151,.493),b=et(e,0,.13,.144,.38),E=et(n,0,.098,.126,.375),P=et(n,-.327,-.024,.092,.525)+et(e,-.388,-.054,.147,.641),C=et(n,-.675,-.242,.019,.566)+et(e,-1.03,-.307,.073,.697),l=et(n,.11,.39,.445,.963)+et(e,.174,.556,.693,1.286),$=et(e,-1.67,-.95,.526,1.445),x=et(n,.184,.799,.923,1.687),S=i>0?Math.exp(-i*13)*Math.sin(i*39):0,B=et(n,-.157,.062,.127,.559)+et(e,-.186,.09,.228,.733),y=et(n,-.073,.018,.05,.189)+et(e,-.086,.02,.062,.237),M=et(n,-.223,-.01,.049,.37)+et(e,-.266,-.003,.135,.496),O=et(n,-.068,.042,.101,.419)+et(e,-.076,.064,.188,.537),L=et(n,-.986,-.137,.069,.729)+et(e,-1.138,-.179,.115,.878);return{heavy:t,age:i,lift:r,ready:c,wind:U,firstWind:d,secondWind:p,hip:D,coil:g,cross:u,snap:h,hit:w,follow:T,through:b,check:E,brace:P,balance:C,right:s,left:a,sign:f,handover:o,recover:l,second:$,after:x,response:S,trail:B,flinch:y,shoulder:M,exhale:O,dolly:L}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var L0=0,qo=1,N0=2;var Gs=1,H0=2,es=3,ji=0,Wt=1,Xt=2,Tn=0,ts=1,Qi=2,ko=3,Zo=4,G0=5;var mn=100,W0=101,X0=102,z0=103,Y0=104,J0=200,q0=201,k0=202,Z0=203,Ko=204,jo=205,K0=206,j0=207,e3=208,t3=209,i3=210,n3=211,s3=212,a3=213,r3=214,Ia=0,Va=1,Qa=2,Wn=3,La=4,Na=5,Ha=6,Ga=7,ef=0,o3=1,f3=2,$i=0,tf=1,nf=2,sf=3,Ws=4,af=5,rf=6,of=7,Qo="attached",c3="detached",ff=300,Li=301,en=302,gn=303,Xs=304,Xn=1e3,ni=1001,Wa=1002,ut=1003,dr=1004;var cf=1005;var At=1006,l3=1007;var An=1008;var zt=1009,lf=1010,hf=1011,is=1012,ur=1013,Di=1014,Yt=1015,Ei=1016,Ur=1017,pr=1018,$n=1020,df=35902,uf=35899,Uf=1021,pf=1022,oi=1023,gi=1026,_i=1027,wr=1028,Dr=1029,tn=1030,Er=1031;var Cr=1033,zs=33776,Ys=33777,Js=33778,qs=33779,Pr=35840,Tr=35841,mr=35842,gr=35843,Ar=36196,$r=37492,_r=37496,br=37488,Sr=37489,ks=37490,xr=37491,vr=37808,Br=37809,Mr=37810,Rr=37811,yr=37812,Fr=37813,Or=37814,Ir=37815,Vr=37816,Qr=37817,Lr=37818,Nr=37819,Hr=37820,Gr=37821,Wr=36492,Xr=36494,zr=36495,Yr=36283,Jr=36284,Zs=36285,qr=36286;var Es=2300,Xa=2301,Fa=2302,Lo=2303,No=2400,Ho=2401,Go=2402;var h3=3200;var kr=0,d3=1,Ni="",Mt="srgb",Cs="srgb-linear",Ps="linear",st="srgb";var Oa=7680;var u3=519,U3=512,p3=513,w3=514,wf=515,D3=516,E3=517,Df=518,Ef=519,C3=35044;var Cf="300 es",si=2e3,zn=2001;function xc(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var vc={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(vc.Float16Array=Float16Array);function Bc(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ts(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function P3(){let n=Ts("canvas");return n.style.display="block",n}var a0={},Yn=null;function Pf(...n){let e="THREE."+n.shift();Yn?Yn("log",e,...n):console.log(e,...n)}function T3(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Re(...n){n=T3(n);let e="THREE."+n.shift();if(Yn)Yn("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Oe(...n){n=T3(n);let e="THREE."+n.shift();if(Yn)Yn("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function mi(...n){let e=n.join(" ");e in a0||(a0[e]=!0,Re(...n))}function m3(n,e,t){return new Promise(function(i,s){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}var g3={[Ia]:Ia,[Qa]:Ha,[La]:La,[Wn]:Na,[Va]:Va,[Ha]:Qa,[Ga]:Ga,[Na]:Wn},Ai=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}},It=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var uo=Math.PI/180,za=180/Math.PI;function ns(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(It[n&255]+It[n>>8&255]+It[n>>16&255]+It[n>>24&255]+"-"+It[e&255]+It[e>>8&255]+"-"+It[e>>16&15|64]+It[e>>24&255]+"-"+It[t&63|128]+It[t>>8&255]+"-"+It[t>>16&255]+It[t>>24&255]+It[i&255]+It[i>>8&255]+It[i>>16&255]+It[i>>24&255]).toLowerCase()}function Ze(n,e,t){return Math.max(e,Math.min(t,n))}function Mc(n,e){return(n%e+e)%e}function Uo(n,e,t){return(1-t)*n+t*e}function Zr(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Tf(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Rc(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Tf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function yc(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Tf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Ie=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*i-r*s+e.x,this.y=a*s+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ri=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,a,r,o){let f=i[s+0],c=i[s+1],d=i[s+2],p=i[s+3],U=a[r+0],w=a[r+1],D=a[r+2],g=a[r+3];if(p!==g||f!==U||c!==w||d!==D){let u=f*U+c*w+d*D+p*g;u<0&&(U=-U,w=-w,D=-D,g=-g,u=-u);let h=1-o;if(u<.9995){let T=Math.acos(u),b=Math.sin(T);h=Math.sin(h*T)/b,o=Math.sin(o*T)/b,f=f*h+U*o,c=c*h+w*o,d=d*h+D*o,p=p*h+g*o}else{f=f*h+U*o,c=c*h+w*o,d=d*h+D*o,p=p*h+g*o;let T=1/Math.sqrt(f*f+c*c+d*d+p*p);f*=T,c*=T,d*=T,p*=T}}e[t]=f,e[t+1]=c,e[t+2]=d,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,s,a,r){let o=i[s],f=i[s+1],c=i[s+2],d=i[s+3],p=a[r],U=a[r+1],w=a[r+2],D=a[r+3];return e[t]=o*D+d*p+f*w-c*U,e[t+1]=f*D+d*U+c*p-o*w,e[t+2]=c*D+d*w+o*U-f*p,e[t+3]=d*D-o*p-f*U-c*w,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,a=e._z,r=e._order,o=Math.cos,f=Math.sin,c=o(i/2),d=o(s/2),p=o(a/2),U=f(i/2),w=f(s/2),D=f(a/2);switch(r){case"XYZ":this._x=U*d*p+c*w*D,this._y=c*w*p-U*d*D,this._z=c*d*D+U*w*p,this._w=c*d*p-U*w*D;break;case"YXZ":this._x=U*d*p+c*w*D,this._y=c*w*p-U*d*D,this._z=c*d*D-U*w*p,this._w=c*d*p+U*w*D;break;case"ZXY":this._x=U*d*p-c*w*D,this._y=c*w*p+U*d*D,this._z=c*d*D+U*w*p,this._w=c*d*p-U*w*D;break;case"ZYX":this._x=U*d*p-c*w*D,this._y=c*w*p+U*d*D,this._z=c*d*D-U*w*p,this._w=c*d*p+U*w*D;break;case"YZX":this._x=U*d*p+c*w*D,this._y=c*w*p+U*d*D,this._z=c*d*D-U*w*p,this._w=c*d*p-U*w*D;break;case"XZY":this._x=U*d*p-c*w*D,this._y=c*w*p-U*d*D,this._z=c*d*D+U*w*p,this._w=c*d*p+U*w*D;break;default:Re("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],a=t[8],r=t[1],o=t[5],f=t[9],c=t[2],d=t[6],p=t[10],U=i+o+p;if(U>0){let w=.5/Math.sqrt(U+1);this._w=.25/w,this._x=(d-f)*w,this._y=(a-c)*w,this._z=(r-s)*w}else if(i>o&&i>p){let w=2*Math.sqrt(1+i-o-p);this._w=(d-f)/w,this._x=.25*w,this._y=(s+r)/w,this._z=(a+c)/w}else if(o>p){let w=2*Math.sqrt(1+o-i-p);this._w=(a-c)/w,this._x=(s+r)/w,this._y=.25*w,this._z=(f+d)/w}else{let w=2*Math.sqrt(1+p-i-o);this._w=(r-s)/w,this._x=(a+c)/w,this._y=(f+d)/w,this._z=.25*w}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,a=e._z,r=e._w,o=t._x,f=t._y,c=t._z,d=t._w;return this._x=i*d+r*o+s*c-a*f,this._y=s*d+r*f+a*o-i*c,this._z=a*d+r*c+i*f-s*o,this._w=r*d-i*o-s*f-a*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,a=e._z,r=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,a=-a,r=-r,o=-o);let f=1-t;if(o<.9995){let c=Math.acos(o),d=Math.sin(c);f=Math.sin(f*c)/d,t=Math.sin(t*c)/d,this._x=this._x*f+i*t,this._y=this._y*f+s*t,this._z=this._z*f+a*t,this._w=this._w*f+r*t,this._onChangeCallback()}else this._x=this._x*f+i*t,this._y=this._y*f+s*t,this._z=this._z*f+a*t,this._w=this._w*f+r*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(r0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(r0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*s,this.y=a[1]*t+a[4]*i+a[7]*s,this.z=a[2]*t+a[5]*i+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,a=e.x,r=e.y,o=e.z,f=e.w,c=2*(r*s-o*i),d=2*(o*t-a*s),p=2*(a*i-r*t);return this.x=t+f*c+r*p-o*d,this.y=i+f*d+o*c-a*p,this.z=s+f*p+a*d-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s,this.y=a[1]*t+a[5]*i+a[9]*s,this.z=a[2]*t+a[6]*i+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,a=e.z,r=t.x,o=t.y,f=t.z;return this.x=s*f-a*o,this.y=a*r-i*f,this.z=i*o-s*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return po.copy(this).projectOnVector(e),this.sub(po)}reflect(e){return this.sub(po.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},po=new G,r0=new ri,Qe=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,a,r,o,f,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,r,o,f,c)}set(e,t,i,s,a,r,o,f,c){let d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=a,d[5]=f,d[6]=i,d[7]=r,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,a=this.elements,r=i[0],o=i[3],f=i[6],c=i[1],d=i[4],p=i[7],U=i[2],w=i[5],D=i[8],g=s[0],u=s[3],h=s[6],T=s[1],b=s[4],E=s[7],P=s[2],C=s[5],l=s[8];return a[0]=r*g+o*T+f*P,a[3]=r*u+o*b+f*C,a[6]=r*h+o*E+f*l,a[1]=c*g+d*T+p*P,a[4]=c*u+d*b+p*C,a[7]=c*h+d*E+p*l,a[2]=U*g+w*T+D*P,a[5]=U*u+w*b+D*C,a[8]=U*h+w*E+D*l,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],f=e[6],c=e[7],d=e[8];return t*r*d-t*o*c-i*a*d+i*o*f+s*a*c-s*r*f}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],f=e[6],c=e[7],d=e[8],p=d*r-o*c,U=o*f-d*a,w=c*a-r*f,D=t*p+i*U+s*w;if(D===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/D;return e[0]=p*g,e[1]=(s*c-d*i)*g,e[2]=(o*i-s*r)*g,e[3]=U*g,e[4]=(d*t-s*f)*g,e[5]=(s*a-o*t)*g,e[6]=w*g,e[7]=(i*f-c*t)*g,e[8]=(r*t-i*a)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,a,r,o){let f=Math.cos(a),c=Math.sin(a);return this.set(i*f,i*c,-i*(f*r+c*o)+r+e,-s*c,s*f,-s*(-c*r+f*o)+o+t,0,0,1),this}scale(e,t){return mi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(wo.makeScale(e,t)),this}rotate(e){return mi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(wo.makeRotation(-e)),this}translate(e,t){return mi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(wo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},wo=new Qe,o0=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),f0=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fc(){let n={enabled:!0,workingColorSpace:Cs,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===st&&(s.r=yi(s.r),s.g=yi(s.g),s.b=yi(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===st&&(s.r=Gn(s.r),s.g=Gn(s.g),s.b=Gn(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ni?Ps:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Cs]:{primaries:e,whitePoint:i,transfer:Ps,toXYZ:o0,fromXYZ:f0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Mt},outputColorSpaceConfig:{drawingBufferColorSpace:Mt}},[Mt]:{primaries:e,whitePoint:i,transfer:st,toXYZ:o0,fromXYZ:f0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Mt}}}),n}var ke=Fc();function yi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Gn(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var xn,Ya=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{xn===void 0&&(xn=Ts("canvas")),xn.width=e.width,xn.height=e.height;let s=xn.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=xn}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ts("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=yi(a[r]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(yi(t[i]/255)*255):t[i]=yi(t[i]);return{data:t,width:e.width,height:e.height}}else return Re("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Oc=0,Un=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Oc++}),this.uuid=ns(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(Do(s[r].image)):a.push(Do(s[r]))}else a=Do(s);i.url=a}return t||(e.images[this.uuid]=i),i}};function Do(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ya.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Re("Texture: Unable to serialize Texture."),{})}var Ic=0,Eo=new G,Tt=class n extends Ai{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ni,s=ni,a=At,r=An,o=oi,f=zt,c=n.DEFAULT_ANISOTROPY,d=Ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ic++}),this.uuid=ns(),this.name="",this.source=new Un(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=f,this.offset=new Ie(0,0),this.repeat=new Ie(1,1),this.center=new Ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Eo).x}get height(){return this.source.getSize(Eo).y}get depth(){return this.source.getSize(Eo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Re(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Re(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ff)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xn:e.x=e.x-Math.floor(e.x);break;case ni:e.x=e.x<0?0:1;break;case Wa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xn:e.y=e.y-Math.floor(e.y);break;case ni:e.y=e.y<0?0:1;break;case Wa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Tt.DEFAULT_IMAGE=null;Tt.DEFAULT_MAPPING=ff;Tt.DEFAULT_ANISOTROPY=1;var Ke=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*i+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ze(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,a,f=e.elements,c=f[0],d=f[4],p=f[8],U=f[1],w=f[5],D=f[9],g=f[2],u=f[6],h=f[10];if(Math.abs(d-U)<.01&&Math.abs(p-g)<.01&&Math.abs(D-u)<.01){if(Math.abs(d+U)<.1&&Math.abs(p+g)<.1&&Math.abs(D+u)<.1&&Math.abs(c+w+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,E=(w+1)/2,P=(h+1)/2,C=(d+U)/4,l=(p+g)/4,$=(D+u)/4;return b>E&&b>P?b<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(b),s=C/i,a=l/i):E>P?E<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(E),i=C/s,a=$/s):P<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(P),i=l/a,s=$/a),this.set(i,s,a,t),this}let T=Math.sqrt((u-D)*(u-D)+(p-g)*(p-g)+(U-d)*(U-d));return Math.abs(T)<.001&&(T=1),this.x=(u-D)/T,this.y=(p-g)/T,this.z=(U-d)/T,this.w=Math.acos((c+w+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ja=class extends Ai{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:At,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ke(0,0,e,t),this.scissorTest=!1,this.viewport=new Ke(0,0,e,t),this.textures=[];let s=i.count;for(let a=0;a<s;a++)this.textures[a]=new Tt({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:At,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,r=this.textures.length;a<r;a++){let o=this.textures[a],f=o.images?o.images[0]:o.image;f.width=e,f.height=t,f.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=f.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Un(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},kt=class extends Ja{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ms=class extends Tt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ut,this.minFilter=ut,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var qa=class extends Tt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ut,this.minFilter=ut,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Le=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,a,r,o,f,c,d,p,U,w,D,g,u){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,r,o,f,c,d,p,U,w,D,g,u)}set(e,t,i,s,a,r,o,f,c,d,p,U,w,D,g,u){let h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=s,h[1]=a,h[5]=r,h[9]=o,h[13]=f,h[2]=c,h[6]=d,h[10]=p,h[14]=U,h[3]=w,h[7]=D,h[11]=g,h[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/vn.setFromMatrixColumn(e,0).length(),a=1/vn.setFromMatrixColumn(e,1).length(),r=1/vn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,a=e.z,r=Math.cos(i),o=Math.sin(i),f=Math.cos(s),c=Math.sin(s),d=Math.cos(a),p=Math.sin(a);if(e.order==="XYZ"){let U=r*d,w=r*p,D=o*d,g=o*p;t[0]=f*d,t[4]=-f*p,t[8]=c,t[1]=w+D*c,t[5]=U-g*c,t[9]=-o*f,t[2]=g-U*c,t[6]=D+w*c,t[10]=r*f}else if(e.order==="YXZ"){let U=f*d,w=f*p,D=c*d,g=c*p;t[0]=U+g*o,t[4]=D*o-w,t[8]=r*c,t[1]=r*p,t[5]=r*d,t[9]=-o,t[2]=w*o-D,t[6]=g+U*o,t[10]=r*f}else if(e.order==="ZXY"){let U=f*d,w=f*p,D=c*d,g=c*p;t[0]=U-g*o,t[4]=-r*p,t[8]=D+w*o,t[1]=w+D*o,t[5]=r*d,t[9]=g-U*o,t[2]=-r*c,t[6]=o,t[10]=r*f}else if(e.order==="ZYX"){let U=r*d,w=r*p,D=o*d,g=o*p;t[0]=f*d,t[4]=D*c-w,t[8]=U*c+g,t[1]=f*p,t[5]=g*c+U,t[9]=w*c-D,t[2]=-c,t[6]=o*f,t[10]=r*f}else if(e.order==="YZX"){let U=r*f,w=r*c,D=o*f,g=o*c;t[0]=f*d,t[4]=g-U*p,t[8]=D*p+w,t[1]=p,t[5]=r*d,t[9]=-o*d,t[2]=-c*d,t[6]=w*p+D,t[10]=U-g*p}else if(e.order==="XZY"){let U=r*f,w=r*c,D=o*f,g=o*c;t[0]=f*d,t[4]=-p,t[8]=c*d,t[1]=U*p+g,t[5]=r*d,t[9]=w*p-D,t[2]=D*p-w,t[6]=o*d,t[10]=g*p+U}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vc,e,Qc)}lookAt(e,t,i){let s=this.elements;return Jt.subVectors(e,t),Jt.lengthSq()===0&&(Jt.z=1),Jt.normalize(),Wi.crossVectors(i,Jt),Wi.lengthSq()===0&&(Math.abs(i.z)===1?Jt.x+=1e-4:Jt.z+=1e-4,Jt.normalize(),Wi.crossVectors(i,Jt)),Wi.normalize(),ra.crossVectors(Jt,Wi),s[0]=Wi.x,s[4]=ra.x,s[8]=Jt.x,s[1]=Wi.y,s[5]=ra.y,s[9]=Jt.y,s[2]=Wi.z,s[6]=ra.z,s[10]=Jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,a=this.elements,r=i[0],o=i[4],f=i[8],c=i[12],d=i[1],p=i[5],U=i[9],w=i[13],D=i[2],g=i[6],u=i[10],h=i[14],T=i[3],b=i[7],E=i[11],P=i[15],C=s[0],l=s[4],$=s[8],x=s[12],S=s[1],B=s[5],y=s[9],M=s[13],O=s[2],L=s[6],X=s[10],I=s[14],Z=s[3],Y=s[7],ee=s[11],K=s[15];return a[0]=r*C+o*S+f*O+c*Z,a[4]=r*l+o*B+f*L+c*Y,a[8]=r*$+o*y+f*X+c*ee,a[12]=r*x+o*M+f*I+c*K,a[1]=d*C+p*S+U*O+w*Z,a[5]=d*l+p*B+U*L+w*Y,a[9]=d*$+p*y+U*X+w*ee,a[13]=d*x+p*M+U*I+w*K,a[2]=D*C+g*S+u*O+h*Z,a[6]=D*l+g*B+u*L+h*Y,a[10]=D*$+g*y+u*X+h*ee,a[14]=D*x+g*M+u*I+h*K,a[3]=T*C+b*S+E*O+P*Z,a[7]=T*l+b*B+E*L+P*Y,a[11]=T*$+b*y+E*X+P*ee,a[15]=T*x+b*M+E*I+P*K,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],a=e[12],r=e[1],o=e[5],f=e[9],c=e[13],d=e[2],p=e[6],U=e[10],w=e[14],D=e[3],g=e[7],u=e[11],h=e[15],T=f*w-c*U,b=o*w-c*p,E=o*U-f*p,P=r*w-c*d,C=r*U-f*d,l=r*p-o*d;return t*(g*T-u*b+h*E)-i*(D*T-u*P+h*C)+s*(D*b-g*P+h*l)-a*(D*E-g*C+u*l)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],a=e[1],r=e[5],o=e[9],f=e[2],c=e[6],d=e[10];return t*(r*d-o*c)-i*(a*d-o*f)+s*(a*c-r*f)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],f=e[6],c=e[7],d=e[8],p=e[9],U=e[10],w=e[11],D=e[12],g=e[13],u=e[14],h=e[15],T=t*o-i*r,b=t*f-s*r,E=t*c-a*r,P=i*f-s*o,C=i*c-a*o,l=s*c-a*f,$=d*g-p*D,x=d*u-U*D,S=d*h-w*D,B=p*u-U*g,y=p*h-w*g,M=U*h-w*u,O=T*M-b*y+E*B+P*S-C*x+l*$;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/O;return e[0]=(o*M-f*y+c*B)*L,e[1]=(s*y-i*M-a*B)*L,e[2]=(g*l-u*C+h*P)*L,e[3]=(U*C-p*l-w*P)*L,e[4]=(f*S-r*M-c*x)*L,e[5]=(t*M-s*S+a*x)*L,e[6]=(u*E-D*l-h*b)*L,e[7]=(d*l-U*E+w*b)*L,e[8]=(r*y-o*S+c*$)*L,e[9]=(i*S-t*y-a*$)*L,e[10]=(D*C-g*E+h*T)*L,e[11]=(p*E-d*C-w*T)*L,e[12]=(o*x-r*B-f*$)*L,e[13]=(t*B-i*x+s*$)*L,e[14]=(g*b-D*P-u*T)*L,e[15]=(d*P-p*b+U*T)*L,this}scale(e){let t=this.elements,i=e.x,s=e.y,a=e.z;return t[0]*=i,t[4]*=s,t[8]*=a,t[1]*=i,t[5]*=s,t[9]*=a,t[2]*=i,t[6]*=s,t[10]*=a,t[3]*=i,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),a=1-i,r=e.x,o=e.y,f=e.z,c=a*r,d=a*o;return this.set(c*r+i,c*o-s*f,c*f+s*o,0,c*o+s*f,d*o+i,d*f-s*r,0,c*f-s*o,d*f+s*r,a*f*f+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,a,r){return this.set(1,i,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,a=t._x,r=t._y,o=t._z,f=t._w,c=a+a,d=r+r,p=o+o,U=a*c,w=a*d,D=a*p,g=r*d,u=r*p,h=o*p,T=f*c,b=f*d,E=f*p,P=i.x,C=i.y,l=i.z;return s[0]=(1-(g+h))*P,s[1]=(w+E)*P,s[2]=(D-b)*P,s[3]=0,s[4]=(w-E)*C,s[5]=(1-(U+h))*C,s[6]=(u+T)*C,s[7]=0,s[8]=(D+b)*l,s[9]=(u-T)*l,s[10]=(1-(U+g))*l,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let a=this.determinantAffine();if(a===0)return i.set(1,1,1),t.identity(),this;let r=vn.set(s[0],s[1],s[2]).length(),o=vn.set(s[4],s[5],s[6]).length(),f=vn.set(s[8],s[9],s[10]).length();a<0&&(r=-r),li.copy(this);let c=1/r,d=1/o,p=1/f;return li.elements[0]*=c,li.elements[1]*=c,li.elements[2]*=c,li.elements[4]*=d,li.elements[5]*=d,li.elements[6]*=d,li.elements[8]*=p,li.elements[9]*=p,li.elements[10]*=p,t.setFromRotationMatrix(li),i.x=r,i.y=o,i.z=f,this}makePerspective(e,t,i,s,a,r,o=si,f=!1){let c=this.elements,d=2*a/(t-e),p=2*a/(i-s),U=(t+e)/(t-e),w=(i+s)/(i-s),D,g;if(f)D=a/(r-a),g=r*a/(r-a);else if(o===si)D=-(r+a)/(r-a),g=-2*r*a/(r-a);else if(o===zn)D=-r/(r-a),g=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=U,c[12]=0,c[1]=0,c[5]=p,c[9]=w,c[13]=0,c[2]=0,c[6]=0,c[10]=D,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,a,r,o=si,f=!1){let c=this.elements,d=2/(t-e),p=2/(i-s),U=-(t+e)/(t-e),w=-(i+s)/(i-s),D,g;if(f)D=1/(r-a),g=r/(r-a);else if(o===si)D=-2/(r-a),g=-(r+a)/(r-a);else if(o===zn)D=-1/(r-a),g=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=U,c[1]=0,c[5]=p,c[9]=0,c[13]=w,c[2]=0,c[6]=0,c[10]=D,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},vn=new G,li=new Le,Vc=new G(0,0,0),Qc=new G(1,1,1),Wi=new G,ra=new G,Jt=new G,c0=new Le,l0=new ri,pi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,a=s[0],r=s[4],o=s[8],f=s[1],c=s[5],d=s[9],p=s[2],U=s[6],w=s[10];switch(t){case"XYZ":this._y=Math.asin(Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,w),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(U,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,w),this._z=Math.atan2(f,c)):(this._y=Math.atan2(-p,a),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(U,-1,1)),Math.abs(U)<.9999999?(this._y=Math.atan2(-p,w),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(f,a));break;case"ZYX":this._y=Math.asin(-Ze(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(U,w),this._z=Math.atan2(f,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Ze(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-p,a)):(this._x=0,this._y=Math.atan2(o,w));break;case"XZY":this._z=Math.asin(-Ze(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(U,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-d,w),this._y=0);break;default:Re("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return c0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(c0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return l0.setFromEuler(this),this.setFromQuaternion(l0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pi.DEFAULT_ORDER="XYZ";var gs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Lc=0,h0=new G,Bn=new ri,xi=new Le,oa=new G,ls=new G,Nc=new G,Hc=new ri,d0=new G(1,0,0),u0=new G(0,1,0),U0=new G(0,0,1),p0={type:"added"},Gc={type:"removed"},Mn={type:"childadded",child:null},Co={type:"childremoved",child:null},Po=!0,To=!0,Lt=class n extends Ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lc++}),this.uuid=ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new G,t=new pi,i=new ri,s=new G(1,1,1);function a(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Le},normalMatrix:{value:new Qe}}),this.matrix=new Le,this.matrixWorld=new Le,this.matrixAutoUpdate=Po,this.matrixWorldAutoUpdate=To,this.matrixWorldNeedsUpdate=!1,this.layers=new gs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Bn.setFromAxisAngle(e,t),this.quaternion.multiply(Bn),this}rotateOnWorldAxis(e,t){return Bn.setFromAxisAngle(e,t),this.quaternion.premultiply(Bn),this}rotateX(e){return this.rotateOnAxis(d0,e)}rotateY(e){return this.rotateOnAxis(u0,e)}rotateZ(e){return this.rotateOnAxis(U0,e)}translateOnAxis(e,t){return h0.copy(e).applyQuaternion(this.quaternion),this.position.add(h0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(d0,e)}translateY(e){return this.translateOnAxis(u0,e)}translateZ(e){return this.translateOnAxis(U0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?oa.copy(e):oa.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(ls,oa,this.up):xi.lookAt(oa,ls,this.up),this.quaternion.setFromRotationMatrix(xi),s&&(xi.extractRotation(s.matrixWorld),Bn.setFromRotationMatrix(xi),this.quaternion.premultiply(Bn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Oe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(p0),Mn.child=e,this.dispatchEvent(Mn),Mn.child=null):Oe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gc),Co.child=e,this.dispatchEvent(Co),Co.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(p0),Mn.child=e,this.dispatchEvent(Mn),Mn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,e,Nc),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,Hc,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*i-a[8]*s,a[13]+=i-a[1]*t-a[5]*i-a[9]*s,a[14]+=s-a[2]*t-a[6]*i-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,f){return o[f.uuid]===void 0&&(o[f.uuid]=f.toJSON(e)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let f=o.shapes;if(Array.isArray(f))for(let c=0,d=f.length;c<d;c++){let p=f[c];a(e.shapes,p)}else a(e.shapes,f)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let f=0,c=this.material.length;f<c;f++)o.push(a(e.materials,this.material[f]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let f=this.animations[o];s.animations.push(a(e.animations,f))}}if(t){let o=r(e.geometries),f=r(e.materials),c=r(e.textures),d=r(e.images),p=r(e.shapes),U=r(e.skeletons),w=r(e.animations),D=r(e.nodes);o.length>0&&(i.geometries=o),f.length>0&&(i.materials=f),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),p.length>0&&(i.shapes=p),U.length>0&&(i.skeletons=U),w.length>0&&(i.animations=w),D.length>0&&(i.nodes=D)}return i.object=s,i;function r(o){let f=[];for(let c in o){let d=o[c];delete d.metadata,f.push(d)}return f}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Po}static set DEFAULT_MATRIX_AUTO_UPDATE(e){mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Po=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),To}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),To=e}};Lt.DEFAULT_UP=new G(0,1,0);var ai=class extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wc={type:"move"},Jn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ai,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ai,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ai,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,a=null,r=null,o=this._targetRay,f=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(let g of e.hand.values()){let u=t.getJointPose(g,i),h=this._getHandJoint(c,g);u!==null&&(h.matrix.fromArray(u.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=u.radius),h.visible=u!==null}let d=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],U=d.position.distanceTo(p.position),w=.02,D=.005;c.inputState.pinching&&U>w+D?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&U<=w-D&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else f!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(f.matrix.fromArray(a.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,a.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(a.linearVelocity)):f.hasLinearVelocity=!1,a.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(a.angularVelocity)):f.hasAngularVelocity=!1,f.eventsEnabled&&f.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Wc)))}return o!==null&&(o.visible=s!==null),f!==null&&(f.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ai;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},A3={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},cn={h:0,s:0,l:0};function mo(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ye=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ke.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ke.workingColorSpace){return this.r=e,this.g=t,this.b=i,ke.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ke.workingColorSpace){if(e=Mc(e,1),t=Ze(t,0,1),i=Ze(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,r=2*i-a;this.r=mo(r,a,e+1/3),this.g=mo(r,a,e),this.b=mo(r,a,e-1/3)}return ke.colorSpaceToWorking(this,s),this}setStyle(e,t=Mt){function i(a){a!==void 0&&parseFloat(a)<1&&Re("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Re("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);Re("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mt){let i=A3[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Re("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yi(e.r),this.g=yi(e.g),this.b=yi(e.b),this}copyLinearToSRGB(e){return this.r=Gn(e.r),this.g=Gn(e.g),this.b=Gn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mt){return ke.workingToColorSpace(Vt.copy(this),e),Math.round(Ze(Vt.r*255,0,255))*65536+Math.round(Ze(Vt.g*255,0,255))*256+Math.round(Ze(Vt.b*255,0,255))}getHexString(e=Mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ke.workingColorSpace){ke.workingToColorSpace(Vt.copy(this),t);let i=Vt.r,s=Vt.g,a=Vt.b,r=Math.max(i,s,a),o=Math.min(i,s,a),f,c,d=(o+r)/2;if(o===r)f=0,c=0;else{let p=r-o;switch(c=d<=.5?p/(r+o):p/(2-r-o),r){case i:f=(s-a)/p+(s<a?6:0);break;case s:f=(a-i)/p+2;break;case a:f=(i-s)/p+4;break}f/=6}return e.h=f,e.s=c,e.l=d,e}getRGB(e,t=ke.workingColorSpace){return ke.workingToColorSpace(Vt.copy(this),t),e.r=Vt.r,e.g=Vt.g,e.b=Vt.b,e}getStyle(e=Mt){ke.workingToColorSpace(Vt.copy(this),e);let t=Vt.r,i=Vt.g,s=Vt.b;return e!==Mt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(hi),this.setHSL(hi.h+e,hi.s+t,hi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(hi),e.getHSL(cn),hi.s===0&&(hi.h=cn.h),cn.s===0&&(cn.h=hi.h);let i=Uo(hi.h,cn.h,t),s=Uo(hi.s,cn.s,t),a=Uo(hi.l,cn.l,t);return this.setHSL(i,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*s,this.g=a[1]*t+a[4]*i+a[7]*s,this.b=a[2]*t+a[5]*i+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vt=new ye;ye.NAMES=A3;var pn=class extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pi,this.environmentIntensity=1,this.environmentRotation=new pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},di=new G,vi=new G,go=new G,Bi=new G,Rn=new G,yn=new G,w0=new G,Ao=new G,$o=new G,_o=new G,bo=new Ke,So=new Ke,xo=new Ke,As=class n{constructor(e=new G,t=new G,i=new G){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),di.subVectors(e,t),s.cross(di);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,i,s,a){di.subVectors(s,t),vi.subVectors(i,t),go.subVectors(e,t);let r=di.dot(di),o=di.dot(vi),f=di.dot(go),c=vi.dot(vi),d=vi.dot(go),p=r*c-o*o;if(p===0)return a.set(0,0,0),null;let U=1/p,w=(c*f-o*d)*U,D=(r*d-o*f)*U;return a.set(1-w-D,D,w)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(e,t,i,s,a,r,o,f){return this.getBarycoord(e,t,i,s,Bi)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(a,Bi.x),f.addScaledVector(r,Bi.y),f.addScaledVector(o,Bi.z),f)}static getInterpolatedAttribute(e,t,i,s,a,r){return bo.setScalar(0),So.setScalar(0),xo.setScalar(0),bo.fromBufferAttribute(e,t),So.fromBufferAttribute(e,i),xo.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(bo,a.x),r.addScaledVector(So,a.y),r.addScaledVector(xo,a.z),r}static isFrontFacing(e,t,i,s){return di.subVectors(i,t),vi.subVectors(e,t),di.cross(vi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return di.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),di.cross(vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,a=this.c,r,o;Rn.subVectors(s,i),yn.subVectors(a,i),Ao.subVectors(e,i);let f=Rn.dot(Ao),c=yn.dot(Ao);if(f<=0&&c<=0)return t.copy(i);$o.subVectors(e,s);let d=Rn.dot($o),p=yn.dot($o);if(d>=0&&p<=d)return t.copy(s);let U=f*p-d*c;if(U<=0&&f>=0&&d<=0&&f-d>0)return r=f/(f-d),t.copy(i).addScaledVector(Rn,r);_o.subVectors(e,a);let w=Rn.dot(_o),D=yn.dot(_o);if(D>=0&&w<=D)return t.copy(a);let g=w*c-f*D;if(g<=0&&c>=0&&D<=0)return o=c/(c-D),t.copy(i).addScaledVector(yn,o);let u=d*D-w*p;if(u<=0&&p-d>=0&&w-D>=0)return w0.subVectors(a,s),o=(p-d)/(p-d+(w-D)),t.copy(s).addScaledVector(w0,o);let h=1/(u+g+U);return r=g*h,o=U*h,t.copy(i).addScaledVector(Rn,r).addScaledVector(yn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},wi=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,ui):ui.fromBufferAttribute(a,r),ui.applyMatrix4(e.matrixWorld),this.expandByPoint(ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),fa.copy(i.boundingBox)),fa.applyMatrix4(e.matrixWorld),this.union(fa)}let s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ui),ui.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(hs),ca.subVectors(this.max,hs),Fn.subVectors(e.a,hs),On.subVectors(e.b,hs),In.subVectors(e.c,hs),!vo(Xc,Fn,On,In,ca)))return!1;Xi.subVectors(On,Fn),zi.subVectors(In,On),ln.subVectors(Fn,In);let t=[0,-Xi.z,Xi.y,0,-zi.z,zi.y,0,-ln.z,ln.y,Xi.z,0,-Xi.x,zi.z,0,-zi.x,ln.z,0,-ln.x,-Xi.y,Xi.x,0,-zi.y,zi.x,0,-ln.y,ln.x,0];return vo(t,Fn,On,In,ca)?(la.crossVectors(Xi,zi),t=[la.x,la.y,la.z],vo(t,Fn,On,In,ca)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Mi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Mi=[new G,new G,new G,new G,new G,new G,new G,new G],ui=new G,fa=new wi,Fn=new G,On=new G,In=new G,Xi=new G,zi=new G,ln=new G,hs=new G,ca=new G,la=new G,hn=new G,Xc=[1,0,0,0,1,0,0,0,1];function vo(n,e,t,i,s){for(let a=0,r=n.length-3;a<=r;a+=3){hn.fromArray(n,a);let o=s.x*Math.abs(hn.x)+s.y*Math.abs(hn.y)+s.z*Math.abs(hn.z),f=e.dot(hn),c=t.dot(hn),d=i.dot(hn);if(Math.max(-Math.max(f,c,d),Math.min(f,c,d))>o)return!1}return!0}var Pt=new G,ha=new Ie,zc=0,Rt=class extends Ai{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zc++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=C3,this.updateRanges=[],this.gpuType=Yt,this.version=0,this._normalizationScale=e!==void 0?Tf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ha.fromBufferAttribute(this,t),ha.applyMatrix3(e),this.setXY(t,ha.x,ha.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Rc(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):yc(e,this.array)}};var $s=class extends Rt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var _s=class extends Rt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var dt=class extends Rt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Yc=new wi,ds=new G,Bo=new G,Zt=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Yc.setFromPoints(e).getCenter(i);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ds.subVectors(e,this.center);let t=ds.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ds,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ds.copy(e.center).add(Bo)),this.expandByPoint(ds.copy(e.center).sub(Bo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Jc=0,ii=new Le,Mo=new Lt,Vn=new G,qt=new wi,us=new wi,Pi=new G,da=new G,ua=new G,Dt=class n extends Ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jc++}),this.uuid=ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xc(e)?_s:$s)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new Qe().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ii.makeRotationFromQuaternion(e),this.applyMatrix4(ii),this}rotateX(e){return ii.makeRotationX(e),this.applyMatrix4(ii),this}rotateY(e){return ii.makeRotationY(e),this.applyMatrix4(ii),this}rotateZ(e){return ii.makeRotationZ(e),this.applyMatrix4(ii),this}translate(e,t,i){return ii.makeTranslation(e,t,i),this.applyMatrix4(ii),this}scale(e,t,i){return ii.makeScale(e,t,i),this.applyMatrix4(ii),this}lookAt(e){return Mo.lookAt(e),Mo.updateMatrix(),this.applyMatrix4(Mo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vn).negate(),this.translate(Vn.x,Vn.y,Vn.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,a=e.length;s<a;s++){let r=e[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new dt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let a=e[s];t.setXYZ(s,a.x,a.y,a.z||0)}e.length>t.count&&Re("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let a=t[i];qt.setFromBufferAttribute(a),this.morphTargetsRelative?(da.addVectors(this.boundingBox.min,qt.min),ua.addVectors(this.boundingBox.max,qt.max),this.boundingBox.expandByPoint(da),this.boundingBox.expandByPoint(ua)):(this.boundingBox.expandByPoint(qt.min),this.boundingBox.expandByPoint(qt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let i=this.boundingSphere.center;if(qt.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){let o=t[a];us.setFromBufferAttribute(o),this.morphTargetsRelative?(da.addVectors(qt.min,us.min),ua.addVectors(qt.max,us.max),qt.expandByPoint(da),qt.expandByPoint(ua)):(qt.expandByPoint(us.min),qt.expandByPoint(us.max))}qt.getCenter(i);let s=0;for(let a=0,r=e.count;a<r;a++)Pi.fromBufferAttribute(e,a),s=Math.max(s,i.distanceToSquared(Pi));if(t)for(let a=0,r=t.length;a<r;a++){let o=t[a],f=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Pi.fromBufferAttribute(o,c),f&&(Vn.fromBufferAttribute(e,c),Pi.add(Vn)),s=Math.max(s,i.distanceToSquared(Pi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,a=t.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new Rt(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));let o=[],f=[],c=new Uint8Array(i.count);for(let x=0;x<i.count;x++)o[x]=new G,f[x]=new G;let d=new G,p=new G,U=new G,w=new Ie,D=new Ie,g=new Ie,u=new G,h=new G;function T(x,S,B){c[x]=c[S]=c[B]=1,d.fromBufferAttribute(i,x),p.fromBufferAttribute(i,S),U.fromBufferAttribute(i,B),w.fromBufferAttribute(a,x),D.fromBufferAttribute(a,S),g.fromBufferAttribute(a,B),p.sub(d),U.sub(d),D.sub(w),g.sub(w);let y=1/(D.x*g.y-g.x*D.y);isFinite(y)&&(u.copy(p).multiplyScalar(g.y).addScaledVector(U,-D.y).multiplyScalar(y),h.copy(U).multiplyScalar(D.x).addScaledVector(p,-g.x).multiplyScalar(y),o[x].add(u),o[S].add(u),o[B].add(u),f[x].add(h),f[S].add(h),f[B].add(h))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let x=0,S=b.length;x<S;++x){let B=b[x],y=B.start,M=B.count;for(let O=y,L=Math.min(e.count,y+M);O<L;O+=3)T(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let E=new G,P=new G,C=new G,l=new G;function $(x){C.fromBufferAttribute(s,x),l.copy(C);let S=o[x];E.copy(S),E.sub(C.multiplyScalar(C.dot(S))).normalize(),E.lengthSq()===0&&(Math.abs(l.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(l,E).normalize()),P.crossVectors(l,S);let y=P.dot(f[x])<0?-1:1;r.setXYZW(x,E.x,E.y,E.z,y)}for(let x=0,S=i.count;x<S;++x)c[x]&&$(x);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Rt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let U=0,w=i.count;U<w;U++)i.setXYZ(U,0,0,0);let s=new G,a=new G,r=new G,o=new G,f=new G,c=new G,d=new G,p=new G;if(e)for(let U=0,w=e.count;U<w;U+=3){let D=e.getX(U+0),g=e.getX(U+1),u=e.getX(U+2);s.fromBufferAttribute(t,D),a.fromBufferAttribute(t,g),r.fromBufferAttribute(t,u),d.subVectors(r,a),p.subVectors(s,a),d.cross(p),o.fromBufferAttribute(i,D),f.fromBufferAttribute(i,g),c.fromBufferAttribute(i,u),o.add(d),f.add(d),c.add(d),i.setXYZ(D,o.x,o.y,o.z),i.setXYZ(g,f.x,f.y,f.z),i.setXYZ(u,c.x,c.y,c.z)}else for(let U=0,w=t.count;U<w;U+=3)s.fromBufferAttribute(t,U+0),a.fromBufferAttribute(t,U+1),r.fromBufferAttribute(t,U+2),d.subVectors(r,a),p.subVectors(s,a),d.cross(p),i.setXYZ(U+0,d.x,d.y,d.z),i.setXYZ(U+1,d.x,d.y,d.z),i.setXYZ(U+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Pi.fromBufferAttribute(e,t),Pi.normalize(),e.setXYZ(t,Pi.x,Pi.y,Pi.z)}toNonIndexed(){function e(o,f){let c=o.array,d=o.itemSize,p=o.normalized,U=new c.constructor(f.length*d),w=0,D=0;for(let g=0,u=f.length;g<u;g++){o.isInterleavedBufferAttribute?w=f[g]*o.data.stride+o.offset:w=f[g]*d;for(let h=0;h<d;h++)U[D++]=c[w++]}return new Rt(U,d,p)}if(this.index===null)return Re("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let f=s[o],c=e(f,i);t.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let f=[],c=a[o];for(let d=0,p=c.length;d<p;d++){let U=c[d],w=e(U,i);f.push(w)}t.morphAttributes[o]=f}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,f=r.length;o<f;o++){let c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let f=this.parameters;for(let c in f)f[c]!==void 0&&(e[c]=f[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let f in i){let c=i[f];e.data.attributes[f]=c.toJSON(e.data)}let s={},a=!1;for(let f in this.morphAttributes){let c=this.morphAttributes[f],d=[];for(let p=0,U=c.length;p<U;p++){let w=c[p];d.push(w.toJSON(e.data))}d.length>0&&(s[f]=d,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let d=s[c];this.setAttribute(c,d.clone(t))}let a=e.morphAttributes;for(let c in a){let d=[],p=a[c];for(let U=0,w=p.length;U<w;U++)d.push(p[U].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let c=0,d=r.length;c<d;c++){let p=r[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let f=e.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ro=new G,qc=new G,kc=new Qe,Ui=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Ro.subVectors(i,t).cross(qc.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Ro),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(s,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||kc.getNormalMatrix(e),s=this.coplanarPoint(Ro).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Zc=0,Fi=class extends Ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zc++}),this.uuid=ns(),this.name="",this.type="Material",this.blending=ts,this.side=ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ko,this.blendDst=jo,this.blendEquation=mn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ye(0,0,0),this.blendAlpha=0,this.depthFunc=Wn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=u3,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oa,this.stencilZFail=Oa,this.stencilZPass=Oa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Re(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Re(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){let r=[];for(let o in a){let f=a[o];delete f.metadata,r.push(f)}return r}if(t){let a=s(e.textures),r=s(e.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ye().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ui().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ie().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ie().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ri=new G,yo=new G,Ua=new G,pa=new G,qn=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ri.copy(this.origin).addScaledVector(this.direction,t),Ri.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){yo.copy(e).add(t).multiplyScalar(.5),Ua.copy(t).sub(e).normalize(),pa.copy(this.origin).sub(yo);let a=e.distanceTo(t)*.5,r=-this.direction.dot(Ua),o=pa.dot(this.direction),f=-pa.dot(Ua),c=pa.lengthSq(),d=Math.abs(1-r*r),p,U,w,D;if(d>0)if(p=r*f-o,U=r*o-f,D=a*d,p>=0)if(U>=-D)if(U<=D){let g=1/d;p*=g,U*=g,w=p*(p+r*U+2*o)+U*(r*p+U+2*f)+c}else U=a,p=Math.max(0,-(r*U+o)),w=-p*p+U*(U+2*f)+c;else U=-a,p=Math.max(0,-(r*U+o)),w=-p*p+U*(U+2*f)+c;else U<=-D?(p=Math.max(0,-(-r*a+o)),U=p>0?-a:Math.min(Math.max(-a,-f),a),w=-p*p+U*(U+2*f)+c):U<=D?(p=0,U=Math.min(Math.max(-a,-f),a),w=U*(U+2*f)+c):(p=Math.max(0,-(r*a+o)),U=p>0?a:Math.min(Math.max(-a,-f),a),w=-p*p+U*(U+2*f)+c);else U=r>0?-a:a,p=Math.max(0,-(r*U+o)),w=-p*p+U*(U+2*f)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(yo).addScaledVector(Ua,U),w}intersectSphere(e,t){if(e.radius<0)return null;Ri.subVectors(e.center,this.origin);let i=Ri.dot(this.direction),s=Ri.dot(Ri)-i*i,a=e.radius*e.radius;if(s>a)return null;let r=Math.sqrt(a-s),o=i-r,f=i+r;return f<0?null:o<0?this.at(f,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,a,r,o,f,c=1/this.direction.x,d=1/this.direction.y,p=1/this.direction.z,U=this.origin;return c>=0?(i=(e.min.x-U.x)*c,s=(e.max.x-U.x)*c):(i=(e.max.x-U.x)*c,s=(e.min.x-U.x)*c),d>=0?(a=(e.min.y-U.y)*d,r=(e.max.y-U.y)*d):(a=(e.max.y-U.y)*d,r=(e.min.y-U.y)*d),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),p>=0?(o=(e.min.z-U.z)*p,f=(e.max.z-U.z)*p):(o=(e.max.z-U.z)*p,f=(e.min.z-U.z)*p),i>f||o>s)||((o>i||i!==i)&&(i=o),(f<s||s!==s)&&(s=f),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ri)!==null}intersectTriangle(e,t,i,s,a){let r=this.origin,o=this.direction,f=o.x,c=o.y,d=o.z,p=e.x-r.x,U=e.y-r.y,w=e.z-r.z,D=t.x-r.x,g=t.y-r.y,u=t.z-r.z,h=i.x-r.x,T=i.y-r.y,b=i.z-r.z,E=Math.abs(f),P=Math.abs(c),C=Math.abs(d),l,$,x,S,B,y,M,O,L,X,I,Z;if(E>=P&&E>=C?(x=f,y=p,L=D,Z=h,f>=0?(l=c,$=d,S=U,B=w,M=g,O=u,X=T,I=b):(l=d,$=c,S=w,B=U,M=u,O=g,X=b,I=T)):P>=C?(x=c,y=U,L=g,Z=T,c>=0?(l=d,$=f,S=w,B=p,M=u,O=D,X=b,I=h):(l=f,$=d,S=p,B=w,M=D,O=u,X=h,I=b)):(x=d,y=w,L=u,Z=b,d>=0?(l=f,$=c,S=p,B=U,M=D,O=g,X=h,I=T):(l=c,$=f,S=U,B=p,M=g,O=D,X=T,I=h)),x===0)return null;let Y=l/x,ee=$/x,K=1/x,ne=S-Y*y,de=B-ee*y,Q=M-Y*L,se=O-ee*L,ce=X-Y*Z,De=I-ee*Z,ie=ce*se-De*Q,ge=ne*De-de*ce,ze=Q*de-se*ne;if(s){if(ie<0||ge<0||ze<0)return null}else if((ie<0||ge<0||ze<0)&&(ie>0||ge>0||ze>0))return null;let ue=ie+ge+ze;if(ue===0)return null;let $e=K*(ie*y+ge*L+ze*Z);return(ue>0?$e<0:$e>0)?null:this.at($e/ue,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wn=class extends Fi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=ef,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},D0=new Le,dn=new qn,wa=new Zt,E0=new G,Da=new G,Ea=new G,Ca=new G,C0=new G,P0=new G,T0=new G,Pa=new Ie,Ta=new Ie,ma=new Ie,Fo=new Ke,ga=new Ke,m0=new G,Aa=new G,vt=class extends Lt{constructor(e=new Dt,t=new wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,a=s.attributes[e],r=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(a,t);let f=this.morphTargetInfluences;if(r&&f){ga.setScalar(0);for(let c=0,d=r.length;c<d;c++){let p=f[c];p!==0&&(Fo.fromBufferAttribute(r[c],t),o?ga.addScaledVector(Fo,p):ga.addScaledVector(Fo.sub(i),p))}i.add(ga)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),wa.copy(i.boundingSphere),wa.applyMatrix4(a),dn.copy(e.ray).recast(e.near),!(wa.containsPoint(dn.origin)===!1&&(dn.intersectSphere(wa,E0)===null||dn.origin.distanceToSquared(E0)>(e.far-e.near)**2))&&(D0.copy(a).invert(),dn.copy(e.ray).applyMatrix4(D0),!(i.boundingBox!==null&&dn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,dn)))}_computeIntersections(e,t,i){let s,a=this.geometry,r=this.material,o=a.index,f=a.attributes.position,c=a.attributes.uv,d=a.attributes.uv1,p=a.attributes.normal,U=a.groups,w=a.drawRange;if(o!==null)if(Array.isArray(r))for(let D=0,g=U.length;D<g;D++){let u=U[D],h=r[u.materialIndex],T=Math.max(u.start,w.start),b=Math.min(o.count,Math.min(u.start+u.count,w.start+w.count));for(let E=T,P=b;E<P;E+=3){let C=o.getX(E),l=o.getX(E+1),$=o.getX(E+2);s=$a(this,h,e,i,c,d,p,C,l,$),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=u.materialIndex,t.push(s))}}else{let D=Math.max(0,w.start),g=Math.min(o.count,w.start+w.count);for(let u=D,h=g;u<h;u+=3){let T=o.getX(u),b=o.getX(u+1),E=o.getX(u+2);s=$a(this,r,e,i,c,d,p,T,b,E),s&&(s.faceIndex=Math.floor(u/3),t.push(s))}}else if(f!==void 0)if(Array.isArray(r))for(let D=0,g=U.length;D<g;D++){let u=U[D],h=r[u.materialIndex],T=Math.max(u.start,w.start),b=Math.min(f.count,Math.min(u.start+u.count,w.start+w.count));for(let E=T,P=b;E<P;E+=3){let C=E,l=E+1,$=E+2;s=$a(this,h,e,i,c,d,p,C,l,$),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=u.materialIndex,t.push(s))}}else{let D=Math.max(0,w.start),g=Math.min(f.count,w.start+w.count);for(let u=D,h=g;u<h;u+=3){let T=u,b=u+1,E=u+2;s=$a(this,r,e,i,c,d,p,T,b,E),s&&(s.faceIndex=Math.floor(u/3),t.push(s))}}}};function Kc(n,e,t,i,s,a,r,o){let f;if(e.side===Wt?f=i.intersectTriangle(r,a,s,!0,o):f=i.intersectTriangle(s,a,r,e.side===ji,o),f===null)return null;Aa.copy(o),Aa.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Aa);return c<t.near||c>t.far?null:{distance:c,point:Aa.clone(),object:n}}function $a(n,e,t,i,s,a,r,o,f,c){n.getVertexAttribute("position",o,Da),n.getVertexAttribute("position",f,Ea),n.getVertexAttribute("position",c,Ca);let d=Kc(n,e,t,i,Da,Ea,Ca,m0);if(d){let p=new G;As.getBarycoord(m0,Da,Ea,Ca,p),s&&(n.getVertexAttribute("uv",o,Pa),n.getVertexAttribute("uv",f,Ta),n.getVertexAttribute("uv",c,ma),d.uv=new Ie().addScaledVector(Pa,p.x).addScaledVector(Ta,p.y).addScaledVector(ma,p.z)),a&&(n.getVertexAttribute("uv1",o,Pa),n.getVertexAttribute("uv1",f,Ta),n.getVertexAttribute("uv1",c,ma),d.uv1=new Ie().addScaledVector(Pa,p.x).addScaledVector(Ta,p.y).addScaledVector(ma,p.z)),r&&(n.getVertexAttribute("normal",o,C0),n.getVertexAttribute("normal",f,P0),n.getVertexAttribute("normal",c,T0),d.normal=new G().addScaledVector(C0,p.x).addScaledVector(P0,p.y).addScaledVector(T0,p.z),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let U={a:o,b:f,c,normal:new G,materialIndex:0};As.getNormal(Da,Ea,Ca,U.normal),d.face=U,d.barycoord=p}return d}var Us=new Ke,g0=new Ke,A0=new Ke,$0=new Ke,ps=new Ke,_a=new G,Oo=new Zt,_0=new Le,Io=new qn,bs=class extends vt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Qo,this.bindMatrix=new Le,this.bindMatrixInverse=new Le,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new wi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,_a),this.boundingBox.expandByPoint(_a)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Zt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,_a),this.boundingSphere.expandByPoint(_a)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Oo.copy(this.boundingSphere),Oo.applyMatrix4(s),e.ray.intersectsSphere(Oo)!==!1&&(_0.copy(s).invert(),Io.copy(e.ray).applyMatrix4(_0),!(this.boundingBox!==null&&Io.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Io)))}getVertexAttribute(e,t,i){return super.getVertexAttribute(e,t,i),e==="position"?this.applyBoneTransform(t,i):(e==="normal"||e==="tangent")&&(ps.set(i.x,i.y,i.z,0),this.applyBoneTransform(t,ps),i.x=ps.x,i.y=ps.y,i.z=ps.z),i}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ke,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Qo?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===c3?this.bindMatrixInverse.copy(this.bindMatrix).invert():Re("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;g0.fromBufferAttribute(s.attributes.skinIndex,e),A0.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Us.copy(t),t.set(0,0,0,0)):(Us.set(t.x,t.y,t.z,1),t.set(0,0,0)),Us.applyMatrix4(this.bindMatrix);for(let a=0;a<4;a++){let r=A0.getComponent(a);if(r!==0){let o=g0.getComponent(a);$0.copy(Us).applyMatrix4(i.boneInverses[o]).applyMatrix4(i.bones[o].matrixWorld),t.addScaledVector($0,r)}}return t.isVector4&&(t.w=Us.w),t.applyMatrix4(this.bindMatrixInverse)}},kn=class extends Lt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Zn=class extends Tt{constructor(e=null,t=1,i=1,s,a,r,o,f,c=ut,d=ut,p,U){super(null,r,o,f,c,d,s,a,p,U),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},b0=new Le,jc=new Le,Ss=class n{constructor(e=[],t=[]){this.uuid=ns(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Re("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Le)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Le;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let a=0,r=e.length;a<r;a++){let o=e[a]?e[a].matrixWorld:jc;b0.multiplyMatrices(o,t[a]),b0.toArray(i,a*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Zn(t,e,e,oi,Yt);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let a=e.bones[i],r=t[a];r===void 0&&(Re("Skeleton: No bone found with UUID:",a),r=new kn),this.bones.push(r),this.boneInverses.push(new Le().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,a=t.length;s<a;s++){let r=t[s];e.bones.push(r.uuid);let o=i[s];e.boneInverses.push(o.toArray())}return e}},xs=class extends Rt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Qn=new Le,S0=new Le,ba=[],x0=new wi,el=new Le,ws=new vt,Ds=new Zt,vs=class extends vt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new xs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,el)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new wi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Qn),x0.copy(e.boundingBox).applyMatrix4(Qn),this.boundingBox.union(x0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Qn),Ds.copy(e.boundingSphere).applyMatrix4(Qn),this.boundingSphere.union(Ds)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,a=i.length+1,r=e*a+1;for(let o=0;o<i.length;o++)i[o]=s[r+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(ws.geometry=this.geometry,ws.material=this.material,ws.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ds.copy(this.boundingSphere),Ds.applyMatrix4(i),e.ray.intersectsSphere(Ds)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,Qn),S0.multiplyMatrices(i,Qn),ws.matrixWorld=S0,ws.raycast(e,ba);for(let r=0,o=ba.length;r<o;r++){let f=ba[r];f.instanceId=a,f.object=this,t.push(f)}ba.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new xs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Zn(new Float32Array(s*this.count),s,this.count,wr,Yt));let a=this.morphTexture.source.data.data,r=0;for(let c=0;c<i.length;c++)r+=i[c];let o=this.geometry.morphTargetsRelative?1:1-r,f=s*e;return a[f]=o,a.set(i,f+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},un=new Zt,tl=new Ie(.5,.5),Sa=new G,Ji=class{constructor(e=new Ui,t=new Ui,i=new Ui,s=new Ui,a=new Ui,r=new Ui){this.planes=[e,t,i,s,a,r]}set(e,t,i,s,a,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=si,i=!1){let s=this.planes,a=e.elements,r=a[0],o=a[1],f=a[2],c=a[3],d=a[4],p=a[5],U=a[6],w=a[7],D=a[8],g=a[9],u=a[10],h=a[11],T=a[12],b=a[13],E=a[14],P=a[15];if(s[0].setComponents(c-r,w-d,h-D,P-T).normalize(),s[1].setComponents(c+r,w+d,h+D,P+T).normalize(),s[2].setComponents(c+o,w+p,h+g,P+b).normalize(),s[3].setComponents(c-o,w-p,h-g,P-b).normalize(),i)s[4].setComponents(f,U,u,E).normalize(),s[5].setComponents(c-f,w-U,h-u,P-E).normalize();else if(s[4].setComponents(c-f,w-U,h-u,P-E).normalize(),t===si)s[5].setComponents(c+f,w+U,h+u,P+E).normalize();else if(t===zn)s[5].setComponents(f,U,u,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),un.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),un.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(un)}intersectsSprite(e){un.center.set(0,0,0);let t=tl.distanceTo(e.center);return un.radius=.7071067811865476+t,un.applyMatrix4(e.matrixWorld),this.intersectsSphere(un)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Sa.x=s.normal.x>0?e.max.x:e.min.x,Sa.y=s.normal.y>0?e.max.y:e.min.y,Sa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Sa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},v0=new Le,ka=class n{constructor(){this.coordinateSystem=si,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let a=t[s];v0.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ji),i[s].setFromProjectionMatrix(v0,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ji),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Za=class extends Fi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},B0=new Le,Wo=new qn,xa=new Zt,va=new G,Dn=class extends Lt{constructor(e=new Dt,t=new Za){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,a=e.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),xa.copy(i.boundingSphere),xa.applyMatrix4(s),xa.radius+=a,e.ray.intersectsSphere(xa)===!1)return;B0.copy(s).invert(),Wo.copy(e.ray).applyMatrix4(B0);let o=a/s.getMaxScaleOnAxis(),f=o*o,c=i.index,p=i.attributes.position;if(c!==null){let U=Math.max(0,r.start),w=Math.min(c.count,r.start+r.count);for(let D=U,g=w;D<g;D++){let u=c.getX(D);va.fromBufferAttribute(p,u),M0(va,u,f,s,e,t,this)}}else{let U=Math.max(0,r.start),w=Math.min(p.count,r.start+r.count);for(let D=U,g=w;D<g;D++)va.fromBufferAttribute(p,D),M0(va,D,f,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}};function M0(n,e,t,i,s,a,r){let o=Wo.distanceSqToPoint(n);if(o<t){let f=new G;Wo.closestPointToPoint(n,f),f.applyMatrix4(i);let c=s.ray.origin.distanceTo(f);if(c<s.near||c>s.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:f,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}var Bs=class extends Tt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=ut,this.minFilter=ut,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new Un(Object.assign({},e.image)),this}};var Ms=class extends Tt{constructor(e=[],t=Li,i,s,a,r,o,f,c,d){super(e,t,i,s,a,r,o,f,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},En=class extends Tt{constructor(e,t,i,s,a,r,o,f,c){super(e,t,i,s,a,r,o,f,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Oi=class extends Tt{constructor(e,t,i=Di,s,a,r,o=ut,f=ut,c,d=gi,p=1){if(d!==gi&&d!==_i)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let U={width:e,height:t,depth:p};super(U,s,a,r,o,f,d,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Un(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Rs=class extends Oi{constructor(e,t=Di,i=Li,s,a,r=ut,o=ut,f,c=gi){let d={width:e,height:e,depth:1},p=[d,d,d,d,d,d];super(e,e,t,i,s,a,r,o,f,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ys=class extends Tt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},qi=class n extends Dt{constructor(e=1,t=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};let o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);let f=[],c=[],d=[],p=[],U=0,w=0;D("z","y","x",-1,-1,i,t,e,r,a,0),D("z","y","x",1,-1,i,t,-e,r,a,1),D("x","z","y",1,1,e,i,t,s,r,2),D("x","z","y",1,-1,e,i,-t,s,r,3),D("x","y","z",1,-1,e,t,i,s,a,4),D("x","y","z",-1,-1,e,t,-i,s,a,5),this.setIndex(f),this.setAttribute("position",new dt(c,3)),this.setAttribute("normal",new dt(d,3)),this.setAttribute("uv",new dt(p,2));function D(g,u,h,T,b,E,P,C,l,$,x){let S=E/l,B=P/$,y=E/2,M=P/2,O=C/2,L=l+1,X=$+1,I=0,Z=0,Y=new G;for(let ee=0;ee<X;ee++){let K=ee*B-M;for(let ne=0;ne<L;ne++){let de=ne*S-y;Y[g]=de*T,Y[u]=K*b,Y[h]=O,c.push(Y.x,Y.y,Y.z),Y[g]=0,Y[u]=0,Y[h]=C>0?1:-1,d.push(Y.x,Y.y,Y.z),p.push(ne/l),p.push(1-ee/$),I+=1}}for(let ee=0;ee<$;ee++)for(let K=0;K<l;K++){let ne=U+K+L*ee,de=U+K+L*(ee+1),Q=U+(K+1)+L*(ee+1),se=U+(K+1)+L*ee;f.push(ne,de,se),f.push(de,Q,se),Z+=6}o.addGroup(w,Z,x),w+=Z,U+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Fs=class n extends Dt{constructor(e=1,t=1,i=1,s=32,a=1,r=!1,o=0,f=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:f};let c=this;s=Math.floor(s),a=Math.floor(a);let d=[],p=[],U=[],w=[],D=0,g=[],u=i/2,h=0;T(),r===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(d),this.setAttribute("position",new dt(p,3)),this.setAttribute("normal",new dt(U,3)),this.setAttribute("uv",new dt(w,2));function T(){let E=new G,P=new G,C=0,l=(t-e)/i;for(let $=0;$<=a;$++){let x=[],S=$/a,B=S*(t-e)+e;for(let y=0;y<=s;y++){let M=y/s,O=M*f+o,L=Math.sin(O),X=Math.cos(O);P.x=B*L,P.y=-S*i+u,P.z=B*X,p.push(P.x,P.y,P.z),E.set(L,l,X).normalize(),U.push(E.x,E.y,E.z),w.push(M,1-S),x.push(D++)}g.push(x)}for(let $=0;$<s;$++)for(let x=0;x<a;x++){let S=g[x][$],B=g[x+1][$],y=g[x+1][$+1],M=g[x][$+1];(e>0||x!==0)&&(d.push(S,B,M),C+=3),(t>0||x!==a-1)&&(d.push(B,y,M),C+=3)}c.addGroup(h,C,0),h+=C}function b(E){let P=D,C=new Ie,l=new G,$=0,x=E===!0?e:t,S=E===!0?1:-1;for(let y=1;y<=s;y++)p.push(0,u*S,0),U.push(0,S,0),w.push(.5,.5),D++;let B=D;for(let y=0;y<=s;y++){let O=y/s*f+o,L=Math.cos(O),X=Math.sin(O);l.x=x*X,l.y=u*S,l.z=x*L,p.push(l.x,l.y,l.z),U.push(0,S,0),C.x=L*.5+.5,C.y=X*.5*S+.5,w.push(C.x,C.y),D++}for(let y=0;y<s;y++){let M=P+y,O=B+y;E===!0?d.push(O,O+1,M):d.push(O+1,O,M),$+=3}c.addGroup(h,$,E===!0?1:2),h+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ii=class n extends Dt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let a=e/2,r=t/2,o=Math.floor(i),f=Math.floor(s),c=o+1,d=f+1,p=e/o,U=t/f,w=[],D=[],g=[],u=[];for(let h=0;h<d;h++){let T=h*U-r;for(let b=0;b<c;b++){let E=b*p-a;D.push(E,-T,0),g.push(0,0,1),u.push(b/o),u.push(1-h/f)}}for(let h=0;h<f;h++)for(let T=0;T<o;T++){let b=T+c*h,E=T+c*(h+1),P=T+1+c*(h+1),C=T+1+c*h;w.push(b,E,C),w.push(E,P,C)}this.setIndex(w),this.setAttribute("position",new dt(D,3)),this.setAttribute("normal",new dt(g,3)),this.setAttribute("uv",new dt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Os=class n extends Dt{constructor(e=1,t=32,i=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let f=Math.min(r+o,Math.PI),c=0,d=[],p=new G,U=new G,w=[],D=[],g=[],u=[];for(let h=0;h<=i;h++){let T=[],b=h/i,E=r+b*o,P=e*Math.cos(E),C=Math.sqrt(e*e-P*P),l=0;h===0&&r===0?l=.5/t:h===i&&f===Math.PI&&(l=-.5/t);for(let $=0;$<=t;$++){let x=$/t,S=s+x*a;p.x=-C*Math.cos(S),p.y=P,p.z=C*Math.sin(S),D.push(p.x,p.y,p.z),U.copy(p).normalize(),g.push(U.x,U.y,U.z),u.push(x+l,1-b),T.push(c++)}d.push(T)}for(let h=0;h<i;h++)for(let T=0;T<t;T++){let b=d[h][T+1],E=d[h][T],P=d[h+1][T],C=d[h+1][T+1];(h!==0||r>0)&&w.push(b,E,C),(h!==i-1||f<Math.PI)&&w.push(E,P,C)}this.setIndex(w),this.setAttribute("position",new dt(D,3)),this.setAttribute("normal",new dt(g,3)),this.setAttribute("uv",new dt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Is=class n extends Dt{constructor(e=1,t=.4,i=12,s=48,a=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:a,thetaStart:r,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let f=[],c=[],d=[],p=[],U=new G,w=new G,D=new G;for(let g=0;g<=i;g++){let u=r+g/i*o;for(let h=0;h<=s;h++){let T=h/s*a;w.x=(e+t*Math.cos(u))*Math.cos(T),w.y=(e+t*Math.cos(u))*Math.sin(T),w.z=t*Math.sin(u),c.push(w.x,w.y,w.z),U.x=e*Math.cos(T),U.y=e*Math.sin(T),D.subVectors(w,U).normalize(),d.push(D.x,D.y,D.z),p.push(h/s),p.push(g/i)}}for(let g=1;g<=i;g++)for(let u=1;u<=s;u++){let h=(s+1)*g+u-1,T=(s+1)*(g-1)+u-1,b=(s+1)*(g-1)+u,E=(s+1)*g+u;f.push(h,T,E),f.push(T,b,E)}this.setIndex(f),this.setAttribute("position",new dt(c,3)),this.setAttribute("normal",new dt(d,3)),this.setAttribute("uv",new dt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function _n(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(R0(s))s.isRenderTargetTexture?(Re("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(R0(s[0])){let a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();e[t][i]=a}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Nt(n){let e={};for(let t=0;t<n.length;t++){let i=_n(n[t]);for(let s in i)e[s]=i[s]}return e}function R0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function il(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function mf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ke.workingColorSpace}var $3={clone:_n,merge:Nt},nl=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sl=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$t=class extends Fi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nl,this.fragmentShader=sl,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_n(e.uniforms),this.uniformsGroups=il(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new ye().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ie().fromArray(s.value);break;case"v3":this.uniforms[i].value=new G().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ke().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Qe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Le().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ka=class extends $t{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Vi=class extends Fi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kr,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ja=class extends Fi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=h3,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},er=class extends Fi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ln(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ba(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ki=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],a=t[i-1];i:{e:{let r;t:{n:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<a)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=s,s=t[++i],e<s)break e}r=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(i=2,a=o);for(let f=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===f)break;if(s=a,a=t[--i-1],e>=a)break e}r=i,i=0;break t}break i}for(;i<r;){let o=i+r>>>1;e<t[o]?r=o:i=o+1}if(s=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,s)}return this.interpolate_(i,a,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=e*s;for(let r=0;r!==s;++r)t[r]=i[a+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},tr=class extends ki{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:No,endingEnd:No}}intervalChanged_(e,t,i){let s=this.parameterPositions,a=e-2,r=e+1,o=s[a],f=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case Ho:a=e,o=2*t-i;break;case Go:a=s.length-2,o=t+s[a]-s[a+1];break;default:a=e,o=i}if(f===void 0)switch(this.getSettings_().endingEnd){case Ho:r=e,f=2*i-t;break;case Go:r=1,f=i+s[1]-s[0];break;default:r=e-1,f=t}let c=(i-t)*.5,d=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(f-i),this._offsetPrev=a*d,this._offsetNext=r*d}interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,f=e*o,c=f-o,d=this._offsetPrev,p=this._offsetNext,U=this._weightPrev,w=this._weightNext,D=(i-t)/(s-t),g=D*D,u=g*D,h=-U*u+2*U*g-U*D,T=(1+U)*u+(-1.5-2*U)*g+(-.5+U)*D+1,b=(-1-w)*u+(1.5+w)*g+.5*D,E=w*u-w*g;for(let P=0;P!==o;++P)a[P]=h*r[d+P]+T*r[c+P]+b*r[f+P]+E*r[p+P];return a}},ir=class extends ki{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,f=e*o,c=f-o,d=(i-t)/(s-t),p=1-d;for(let U=0;U!==o;++U)a[U]=r[c+U]*p+r[f+U]*d;return a}},nr=class extends ki{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},sr=class extends ki{interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,f=e*o,c=f-o,d=this.inTangents,p=this.outTangents;if(!d||!p){let D=(i-t)/(s-t),g=1-D;for(let u=0;u!==o;++u)a[u]=r[c+u]*g+r[f+u]*D;return a}let U=o*2,w=e-1;for(let D=0;D!==o;++D){let g=r[c+D],u=r[f+D],h=w*U+D*2,T=p[h],b=p[h+1],E=e*U+D*2,P=d[E],C=d[E+1],l=rl(i,t,T,P,s);a[D]=_3(l,g,b,C,u)}return a}};function _3(n,e,t,i,s){let a=1-n;return a*a*a*e+3*a*a*n*t+3*a*n*n*i+n*n*n*s}function al(n,e,t,i,s){let a=1-n;return 3*a*a*(t-e)+6*a*n*(i-t)+3*n*n*(s-i)}function rl(n,e,t,i,s){let a=(n-e)/(s-e);for(let r=0;r<8;r++){let o=_3(a,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let f=al(a,e,t,i,s);if(Math.abs(f)<1e-10)break;a=Math.max(0,Math.min(1,a-o/f))}return a}var Kt=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ln(t,this.TimeBufferType),this.values=Ln(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ln(e.times,Array),values:Ln(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Ba(e.settings)&&(i.settings={inTangents:Ln(e.settings.inTangents,Array),outTangents:Ln(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new nr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ir(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new tr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new sr(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Es:t=this.InterpolantFactoryMethodDiscrete;break;case Xa:t=this.InterpolantFactoryMethodLinear;break;case Fa:t=this.InterpolantFactoryMethodSmooth;break;case Lo:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Re("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Es;case this.InterpolantFactoryMethodLinear:return Xa;case this.InterpolantFactoryMethodSmooth:return Fa;case this.InterpolantFactoryMethodBezier:return Lo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Ba(this.settings)&&(y0(this.settings.inTangents,e),y0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Ba(this.settings)&&(F0(this.settings.inTangents,e),F0(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,a=0,r=s-1;for(;a!==s&&i[a]<e;)++a;for(;r!==-1&&i[r]>t;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);let o=this.getValueSize();this.times=i.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Oe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,a=i.length;a===0&&(Oe("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==a;o++){let f=i[o];if(typeof f=="number"&&isNaN(f)){Oe("KeyframeTrack: Time is not a valid number.",this,o,f),e=!1;break}if(r!==null&&r>f){Oe("KeyframeTrack: Out of order keys.",this,o,f,r),e=!1;break}r=f}if(s!==void 0&&Bc(s))for(let o=0,f=s.length;o!==f;++o){let c=s[o];if(isNaN(c)){Oe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Fa,a=e.length-1,r=1;for(let o=1;o<a;++o){let f=!1,c=e[o],d=e[o+1];if(c!==d&&(o!==1||c!==e[0]))if(s)f=!0;else{let p=o*i,U=p-i,w=p+i;for(let D=0;D!==i;++D){let g=t[p+D];if(g!==t[U+D]||g!==t[w+D]){f=!0;break}}}if(f){if(o!==r){e[r]=e[o];let p=o*i,U=r*i;for(let w=0;w!==i;++w)t[U+w]=t[p+w]}++r}}if(a>0){e[r]=e[a];for(let o=a*i,f=r*i,c=0;c!==i;++c)t[f+c]=t[o+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ba(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function y0(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function F0(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Kt.prototype.ValueTypeName="";Kt.prototype.TimeBufferType=Float32Array;Kt.prototype.ValueBufferType=Float32Array;Kt.prototype.DefaultInterpolation=Xa;var Zi=class extends Kt{constructor(e,t,i){super(e,t,i)}};Zi.prototype.ValueTypeName="bool";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=Es;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var ar=class extends Kt{constructor(e,t,i,s){super(e,t,i,s)}};ar.prototype.ValueTypeName="color";var rr=class extends Kt{constructor(e,t,i,s){super(e,t,i,s)}};rr.prototype.ValueTypeName="number";var or=class extends ki{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,f=(i-t)/(s-t),c=e*o;for(let d=c+o;c!==d;c+=4)ri.slerpFlat(a,0,r,c-o,r,c,f);return a}},Vs=class extends Kt{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new or(this.times,this.values,this.getValueSize(),e)}};Vs.prototype.ValueTypeName="quaternion";Vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ki=class extends Kt{constructor(e,t,i){super(e,t,i)}};Ki.prototype.ValueTypeName="string";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=Es;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var fr=class extends Kt{constructor(e,t,i,s){super(e,t,i,s)}};fr.prototype.ValueTypeName="vector";var cr=class{constructor(e,t,i){let s=this,a=!1,r=0,o=0,f,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(d){o++,a===!1&&s.onStart!==void 0&&s.onStart(d,r,o),a=!0},this.itemEnd=function(d){r++,s.onProgress!==void 0&&s.onProgress(d,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),f?f(d):d},this.setURLModifier=function(d){return f=d,this},this.addHandler=function(d,p){return c.push(d,p),this},this.removeHandler=function(d){let p=c.indexOf(d);return p!==-1&&c.splice(p,2),this},this.getHandler=function(d){for(let p=0,U=c.length;p<U;p+=2){let w=c[p],D=c[p+1];if(w.global&&(w.lastIndex=0),w.test(d))return D}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},b3=new cr,lr=class{constructor(e){this.manager=e!==void 0?e:b3,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,a){i.load(e,s,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};lr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Kn=class extends Lt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ye(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Qs=class extends Kn{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Vo=new Le,O0=new G,I0=new G,Ls=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ie(512,512),this.mapType=zt,this.map=null,this.mapPass=null,this.matrix=new Le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ji,this._frameExtents=new Ie(1,1),this._viewportCount=1,this._viewports=[new Ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;O0.setFromMatrixPosition(e.matrixWorld),t.position.copy(O0),I0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(I0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Vo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Vo,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,r=s?s.z/a.x:1,o=s?s.w/a.y:1,f=s?s.x/a.x:0,c=s?s.y/a.y:0;e.coordinateSystem===zn||e.reversedDepth?t.set(.5*r,0,0,.5*r+f,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+f,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Vo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ma=new G,Ra=new ri,Ti=new G,Cn=class extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Le,this.projectionMatrix=new Le,this.projectionMatrixInverse=new Le,this.coordinateSystem=si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ma,Ra,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ma,Ra,Ti.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Ma,Ra,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ma,Ra,Ti.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Yi=new G,V0=new Ie,Q0=new Ie,Qt=class extends Cn{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=za*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(uo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return za*2*Math.atan(Math.tan(uo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z)}getViewSize(e,t){return this.getViewBounds(e,V0,Q0),t.subVectors(Q0,V0)}setViewOffset(e,t,i,s,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(uo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,a=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let f=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/f,t-=r.offsetY*i/c,s*=r.width/f,i*=r.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Xo=class extends Ls{constructor(){super(new Qt(90,1,.5,500)),this.isPointLightShadow=!0}},Pn=class extends Kn{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Xo}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ns=class extends Cn{constructor(e=-1,t=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=i-e,r=i+e,o=s+t,f=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=d*this.view.offsetY,f=o-d*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,f,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},zo=class extends Ls{constructor(){super(new Ns(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hs=class extends Kn{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new zo}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Nn=-90,Hn=1,jn=class extends Lt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qt(Nn,Hn,e,t);s.layers=this.layers,this.add(s);let a=new Qt(Nn,Hn,e,t);a.layers=this.layers,this.add(a);let r=new Qt(Nn,Hn,e,t);r.layers=this.layers,this.add(r);let o=new Qt(Nn,Hn,e,t);o.layers=this.layers,this.add(o);let f=new Qt(Nn,Hn,e,t);f.layers=this.layers,this.add(f);let c=new Qt(Nn,Hn,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,a,r,o,f]=t;for(let c of t)this.remove(c);if(e===si)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(e===zn)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,r,o,f,c,d]=this.children,p=e.getRenderTarget(),U=e.getActiveCubeFace(),w=e.getActiveMipmapLevel(),D=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let u=!1;e.isWebGLRenderer===!0?u=e.state.buffers.depth.getReversed():u=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,2,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(i,4,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=g,e.setRenderTarget(i,5,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(p,U,w),e.xr.enabled=D,i.texture.needsPMREMUpdate=!0}},hr=class extends Qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var gf="\\[\\]\\.:\\/",ol=new RegExp("["+gf+"]","g"),Af="[^"+gf+"]",fl="[^"+gf.replace("\\.","")+"]",cl=/((?:WC+[\/:])*)/.source.replace("WC",Af),ll=/(WCOD+)?/.source.replace("WCOD",fl),hl=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Af),dl=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Af),ul=new RegExp("^"+cl+ll+hl+dl+"$"),Ul=["material","materials","bones","map"],ya=["__proto__","constructor","prototype"],Yo=class{constructor(e,t,i){let s=i||ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=i.length;s!==a;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},ht=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ol,"")}static parseTrackName(e){let t=ul.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=i.nodeName.substring(s+1);Ul.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let r=0;r<a.length;r++){let o=a[r];if(o.name===t||o.uuid===t)return o;let f=i(o.children);if(f)return f}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Re("PropertyBinding: No target node found for track: "+this.path+".");return}if(ya.includes(i)||ya.includes(t.objectIndex)||ya.includes(s)||ya.includes(a)){Oe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===c){c=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let r=e[s];if(r===void 0){let c=t.nodeName;Oe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let f=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}if(r[a]===void 0){Oe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}f=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(f=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(f=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[f],this.setValue=this.SetterByBindingTypeAndVersioning[f][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ht.Composite=Yo;ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ht.prototype.GetterByBindingType=[ht.prototype._getValue_direct,ht.prototype._getValue_array,ht.prototype._getValue_arrayElement,ht.prototype._getValue_toArray];ht.prototype.SetterByBindingTypeAndVersioning=[[ht.prototype._setValue_direct,ht.prototype._setValue_direct_setNeedsUpdate,ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_array,ht.prototype._setValue_array_setNeedsUpdate,ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_arrayElement,ht.prototype._setValue_arrayElement_setNeedsUpdate,ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_fromArray,ht.prototype._setValue_fromArray_setNeedsUpdate,ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Sp=new Float32Array(1);var Jo=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let a=this.elements;return a[0]=e,a[2]=t,a[1]=i,a[3]=s,this}};function $f(n,e,t,i){let s=pl(i);switch(t){case Uf:return n*e;case wr:return n*e/s.components*s.byteLength;case Dr:return n*e/s.components*s.byteLength;case tn:return n*e*2/s.components*s.byteLength;case Er:return n*e*2/s.components*s.byteLength;case pf:return n*e*3/s.components*s.byteLength;case oi:return n*e*4/s.components*s.byteLength;case Cr:return n*e*4/s.components*s.byteLength;case zs:case Ys:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Js:case qs:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Tr:case gr:return Math.max(n,16)*Math.max(e,8)/4;case Pr:case mr:return Math.max(n,8)*Math.max(e,8)/2;case Ar:case $r:case br:case Sr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case _r:case ks:case xr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case vr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Br:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Mr:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Rr:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case yr:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Fr:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Or:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ir:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Vr:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Qr:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Lr:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Nr:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Hr:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Gr:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Wr:case Xr:case zr:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Yr:case Jr:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Zs:case qr:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function pl(n){switch(n){case zt:case lf:return{byteLength:1,components:1};case is:case hf:case Ei:return{byteLength:2,components:1};case Ur:case pr:return{byteLength:2,components:4};case Di:case ur:case Yt:return{byteLength:4,components:1};case df:case uf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Re("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function q3(){let n=null,e=!1,t=null,i=null;function s(a,r){i=n.requestAnimationFrame(s),t(a,r)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function Dl(n){let e=new WeakMap;function t(f,c){let d=f.array,p=f.usage,U=d.byteLength,w=n.createBuffer();n.bindBuffer(c,w),n.bufferData(c,d,p),f.onUploadCallback();let D;if(d instanceof Float32Array)D=n.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)D=n.HALF_FLOAT;else if(d instanceof Uint16Array)D=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)D=n.SHORT;else if(d instanceof Uint32Array)D=n.UNSIGNED_INT;else if(d instanceof Int32Array)D=n.INT;else if(d instanceof Int8Array)D=n.BYTE;else if(d instanceof Uint8Array)D=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)D=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:w,type:D,bytesPerElement:d.BYTES_PER_ELEMENT,version:f.version,size:U}}function i(f,c,d){let p=c.array,U=c.updateRanges;if(n.bindBuffer(d,f),U.length===0)n.bufferSubData(d,0,p);else{U.sort(s);let w=0;for(let D=1;D<U.length;D++){let g=U[w],u=U[D];u.start<=g.start+g.count+1?g.count=Math.max(g.count,u.start+u.count-g.start):(++w,U[w]=u)}U.length=w+1;for(let D=0,g=U.length;D<g;D++){let u=U[D];n.bufferSubData(d,u.start*p.BYTES_PER_ELEMENT,p,u.start,u.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(f,c){return f.start-c.start}function a(f){return f.isInterleavedBufferAttribute&&(f=f.data),e.get(f)}function r(f){f.isInterleavedBufferAttribute&&(f=f.data);let c=e.get(f);c&&(n.deleteBuffer(c.buffer),e.delete(f))}function o(f,c){if(f.isInterleavedBufferAttribute&&(f=f.data),f.isGLBufferAttribute){let p=e.get(f);(!p||p.version<f.version)&&e.set(f,{buffer:f.buffer,type:f.type,bytesPerElement:f.elementSize,version:f.version});return}let d=e.get(f);if(d===void 0)e.set(f,t(f,c));else if(d.version<f.version){if(d.size!==f.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(d.buffer,f,c),d.version=f.version}}return{get:a,remove:r,update:o}}var El=`#ifdef USE_ALPHAHASH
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
}`,Xe={alphahash_fragment:El,alphahash_pars_fragment:Cl,alphamap_fragment:Pl,alphamap_pars_fragment:Tl,alphatest_fragment:ml,alphatest_pars_fragment:gl,aomap_fragment:Al,aomap_pars_fragment:$l,batching_pars_vertex:_l,batching_vertex:bl,begin_vertex:Sl,beginnormal_vertex:xl,bsdfs:vl,iridescence_fragment:Bl,bumpmap_pars_fragment:Ml,clipping_planes_fragment:Rl,clipping_planes_pars_fragment:yl,clipping_planes_pars_vertex:Fl,clipping_planes_vertex:Ol,color_fragment:Il,color_pars_fragment:Vl,color_pars_vertex:Ql,color_vertex:Ll,common:Nl,defaultnormal_vertex:Hl,displacementmap_pars_vertex:Gl,displacementmap_vertex:Wl,emissivemap_fragment:Xl,emissivemap_pars_fragment:zl,colorspace_fragment:Yl,colorspace_pars_fragment:Jl,envmap_fragment:ql,envmap_common_pars_fragment:kl,envmap_pars_fragment:Zl,envmap_pars_vertex:Kl,envmap_physical_pars_fragment:ch,envmap_vertex:jl,fog_vertex:eh,fog_pars_vertex:th,fog_fragment:ih,fog_pars_fragment:nh,gradientmap_pars_fragment:sh,lightmap_pars_fragment:ah,lights_lambert_fragment:rh,lights_lambert_pars_fragment:oh,lights_pars_begin:fh,lights_toon_fragment:lh,lights_toon_pars_fragment:hh,lights_phong_fragment:dh,lights_phong_pars_fragment:uh,lights_physical_fragment:Uh,lights_physical_pars_fragment:ph,lights_fragment_begin:wh,lights_fragment_maps:Dh,lights_fragment_end:Eh,lightprobes_pars_fragment:Ch,logdepthbuf_fragment:Ph,logdepthbuf_pars_fragment:Th,logdepthbuf_pars_vertex:mh,logdepthbuf_vertex:gh,map_fragment:Ah,map_pars_fragment:$h,map_particle_fragment:_h,map_particle_pars_fragment:bh,metalnessmap_fragment:Sh,metalnessmap_pars_fragment:xh,morphinstance_vertex:vh,morphcolor_vertex:Bh,morphnormal_vertex:Mh,morphtarget_pars_vertex:Rh,morphtarget_vertex:yh,normal_fragment_begin:Fh,normal_fragment_maps:Oh,normal_pars_fragment:Ih,normal_pars_vertex:Vh,normal_vertex:Qh,normalmap_pars_fragment:Lh,clearcoat_normal_fragment_begin:Nh,clearcoat_normal_fragment_maps:Hh,clearcoat_pars_fragment:Gh,iridescence_pars_fragment:Wh,opaque_fragment:Xh,packing:zh,premultiplied_alpha_fragment:Yh,project_vertex:Jh,dithering_fragment:qh,dithering_pars_fragment:kh,roughnessmap_fragment:Zh,roughnessmap_pars_fragment:Kh,shadowmap_pars_fragment:jh,shadowmap_pars_vertex:ed,shadowmap_vertex:td,shadowmask_pars_fragment:id,skinbase_vertex:nd,skinning_pars_vertex:sd,skinning_vertex:ad,skinnormal_vertex:rd,specularmap_fragment:od,specularmap_pars_fragment:fd,tonemapping_fragment:cd,tonemapping_pars_fragment:ld,transmission_fragment:hd,transmission_pars_fragment:dd,uv_pars_fragment:ud,uv_pars_vertex:Ud,uv_vertex:pd,worldpos_vertex:wd,background_vert:Dd,background_frag:Ed,backgroundCube_vert:Cd,backgroundCube_frag:Pd,cube_vert:Td,cube_frag:md,depth_vert:gd,depth_frag:Ad,distance_vert:$d,distance_frag:_d,equirect_vert:bd,equirect_frag:Sd,linedashed_vert:xd,linedashed_frag:vd,meshbasic_vert:Bd,meshbasic_frag:Md,meshlambert_vert:Rd,meshlambert_frag:yd,meshmatcap_vert:Fd,meshmatcap_frag:Od,meshnormal_vert:Id,meshnormal_frag:Vd,meshphong_vert:Qd,meshphong_frag:Ld,meshphysical_vert:Nd,meshphysical_frag:Hd,meshtoon_vert:Gd,meshtoon_frag:Wd,points_vert:Xd,points_frag:zd,shadow_vert:Yd,shadow_frag:Jd,sprite_vert:qd,sprite_frag:kd},ea=class extends kt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Ms(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qi(5,5,5),a=new $t({name:"CubemapFromEquirect",uniforms:_n(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Wt,blending:Tn});a.uniforms.tEquirect.value=t;let r=new vt(s,a),o=t.minFilter;return t.minFilter===An&&(t.minFilter=At),new jn(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,s);e.setRenderTarget(a)}},eo=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new jn(1,10,null),this._boxMesh=new vt(new qi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Li||e.mapping===en?(this._cubemapMaterial===null&&(this._cubemapMaterial=x3(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=S3(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,a=this._cubeCamera;s.material=i,a.renderTarget=e,a.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),a.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=x3(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=S3(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function to(n,e,t){return new ea(n,{minFilter:An,generateMipmaps:e,type:Ei,colorSpace:Cs,depthBuffer:t})}function as(n,e,t){return new $t({name:n,uniforms:e,vertexShader:Xe.cube_vert,fragmentShader:t,side:Wt,blending:Tn,depthTest:!1,depthWrite:!1})}function S3(n){return as(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}var Zd=256,v3=256,Kd=512,Sf=class{constructor(e){this._cubeMapGenerator=new eo(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,a=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,r=Math.min(Math.max(Zr(6/a),16),Zd),o=Math.min(2*r,v3),f=2/o,c=2/r,d=Math.max(Math.sqrt(Math.max(a*a-c*c/3-f*f/6,0)),.25*c);i!==null&&i.width!==r&&(i.dispose(),i=null),i===null&&(i=to(r,!1,!1),i.texture.minFilter=At);let p=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=jd());let U=this._blurMaterial.uniforms;return U.envMap.value=p.texture,U.falloff.value=-.5/(d*d),U.level.value=Math.log2(p.width/o),U.sourceSize.value=o,U.radius.value=r>16?Math.ceil(4*d/f):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Li||e.mapping===en?t[0].width||t[0].image.width:t.width/8,a=Math.min(Math.max(Zr(s),v3),Kd);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=to(a,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function jd(){return as("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Pe={common:{diffuse:{value:new ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new Ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ye(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new ye(16777215)},opacity:{value:1},center:{value:new Ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},Si={basic:{uniforms:Nt([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:Nt([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new ye(0)},envMapIntensity:{value:1}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:Nt([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new ye(0)},specular:{value:new ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:Nt([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:Nt([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new ye(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:Nt([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:Nt([Pe.points,Pe.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:Nt([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:Nt([Pe.common,Pe.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:Nt([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:Nt([Pe.sprite,Pe.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distance:{uniforms:Nt([Pe.common,Pe.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distance_vert,fragmentShader:Xe.distance_frag},shadow:{uniforms:Nt([Pe.lights,Pe.fog,{color:{value:new ye(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};Si.physical={uniforms:Nt([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new Ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new Ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new ye(0)},specularColor:{value:new ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new Ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};var Kr={r:0,b:0,g:0},eu=new Le,k3=new Qe;k3.set(-1,0,0,0,1,0,0,0,1);function tu(n,e,t,i,s,a){let r=new ye(0),o=s===!0?0:1,f,c,d=null,p=0,U=null,w=new WeakMap,D=null;function g(P){let C=P.isScene===!0?P.background:null;if(C&&C.isTexture){let l=C.mapping;(l===Li||l===en||l===gn||l===Xs)&&P.backgroundBlurriness>0&&C.isPMREMTexture===!1?C=u(P):C=e.get(C)}return C}function u(P){let C=P.background,l=w.get(P);l===void 0&&(l={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){l.texture.removeEventListener("dispose",l.onTextureDispose),l.texture=null,l.renderTarget.dispose(),l.renderTarget=null}},w.set(P,l));let $=P.backgroundBlurriness;if(l.texture!==C||l.version!==C.pmremVersion||l.blurriness!==$){let x=C.image;if(!(x&&(C.isCubeTexture===!0?x.length===6&&x.includes(void 0)===!1:x.height>0)))return null;D===null&&(D=new Sf(n)),l.renderTarget=D.fromTexture(C,$,l.renderTarget),l.texture!==C&&(l.texture!==null&&l.texture.removeEventListener("dispose",l.onTextureDispose),C.addEventListener("dispose",l.onTextureDispose),l.texture=C),l.version=C.pmremVersion,l.blurriness=$}return l.renderTarget.texture}function h(P){let C=!1,l=g(P);l===null?b(r,o):l&&l.isColor&&(b(l,1),C=!0);let $=n.xr.getEnvironmentBlendMode();$==="additive"?t.buffers.color.setClear(0,0,0,1,a):$==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(n.autoClear||C)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function T(P,C){let l=g(C);l&&l.isCubeTexture?(c===void 0&&(c=new vt(new qi(1,1,1),new $t({name:"BackgroundCubeMaterial",uniforms:_n(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:Wt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function($,x,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=l,c.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(eu.makeRotationFromEuler(C.backgroundRotation)).transpose(),l.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(k3),c.material.toneMapped=ke.getTransfer(l.colorSpace)!==st,(d!==l||p!==l.version||U!==n.toneMapping)&&(c.material.needsUpdate=!0,d=l,p=l.version,U=n.toneMapping),c.layers.enableAll(),P.unshift(c,c.geometry,c.material,0,0,null)):l&&l.isTexture&&(f===void 0&&(f=new vt(new Ii(2,2),new $t({name:"BackgroundMaterial",uniforms:_n(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(f)),f.material.uniforms.t2D.value=l,f.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,f.material.toneMapped=ke.getTransfer(l.colorSpace)!==st,l.matrixAutoUpdate===!0&&l.updateMatrix(),f.material.uniforms.uvTransform.value.copy(l.matrix),(d!==l||p!==l.version||U!==n.toneMapping)&&(f.material.needsUpdate=!0,d=l,p=l.version,U=n.toneMapping),f.layers.enableAll(),P.unshift(f,f.geometry,f.material,0,0,null))}function b(P,C){P.getRGB(Kr,mf(n)),t.buffers.color.setClear(Kr.r,Kr.g,Kr.b,C,a)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),w=new WeakMap,D!==null&&(D.dispose(),D=null)}return{getClearColor:function(){return r},setClearColor:function(P,C=1){r.set(P),o=C,b(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(P){o=P,b(r,o)},render:h,addToRenderList:T,dispose:E}}function iu(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=U(null),a=s,r=!1;function o(B,y,M,O,L){let X=!1,I=p(B,O,M,y);a!==I&&(a=I,c(a.object)),X=w(B,O,M,L),X&&D(B,O,M,L),L!==null&&e.update(L,n.ELEMENT_ARRAY_BUFFER),(X||r)&&(r=!1,E(B,y,M,O),L!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function f(){return n.createVertexArray()}function c(B){return n.bindVertexArray(B)}function d(B){return n.deleteVertexArray(B)}function p(B,y,M,O){let L=O.wireframe===!0,X=i[y.id];X===void 0&&(X={},i[y.id]=X);let I=B.isInstancedMesh===!0?B.id:0,Z=X[I];Z===void 0&&(Z={},X[I]=Z);let Y=Z[M.id];Y===void 0&&(Y={},Z[M.id]=Y);let ee=Y[L];return ee===void 0&&(ee=U(f()),Y[L]=ee),ee}function U(B){let y=[],M=[],O=[];for(let L=0;L<t;L++)y[L]=0,M[L]=0,O[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:M,attributeDivisors:O,object:B,attributes:{},index:null}}function w(B,y,M,O){let L=a.attributes,X=y.attributes,I=0,Z=M.getAttributes();for(let Y in Z)if(Z[Y].location>=0){let K=L[Y],ne=X[Y];if(ne===void 0&&(Y==="instanceMatrix"&&B.instanceMatrix&&(ne=B.instanceMatrix),Y==="instanceColor"&&B.instanceColor&&(ne=B.instanceColor)),K===void 0||K.attribute!==ne||ne&&K.data!==ne.data)return!0;I++}return a.attributesNum!==I||a.index!==O}function D(B,y,M,O){let L={},X=y.attributes,I=0,Z=M.getAttributes();for(let Y in Z)if(Z[Y].location>=0){let K=X[Y];K===void 0&&(Y==="instanceMatrix"&&B.instanceMatrix&&(K=B.instanceMatrix),Y==="instanceColor"&&B.instanceColor&&(K=B.instanceColor));let ne={};ne.attribute=K,K&&K.data&&(ne.data=K.data),L[Y]=ne,I++}a.attributes=L,a.attributesNum=I,a.index=O}function g(){let B=a.newAttributes;for(let y=0,M=B.length;y<M;y++)B[y]=0}function u(B){h(B,0)}function h(B,y){let M=a.newAttributes,O=a.enabledAttributes,L=a.attributeDivisors;M[B]=1,O[B]===0&&(n.enableVertexAttribArray(B),O[B]=1),L[B]!==y&&(n.vertexAttribDivisor(B,y),L[B]=y)}function T(){let B=a.newAttributes,y=a.enabledAttributes;for(let M=0,O=y.length;M<O;M++)y[M]!==B[M]&&(n.disableVertexAttribArray(M),y[M]=0)}function b(B,y,M,O,L,X,I){I===!0?n.vertexAttribIPointer(B,y,M,L,X):n.vertexAttribPointer(B,y,M,O,L,X)}function E(B,y,M,O){g();let L=O.attributes,X=M.getAttributes(),I=y.defaultAttributeValues;for(let Z in X){let Y=X[Z];if(Y.location>=0){let ee=L[Z];if(ee===void 0&&(Z==="instanceMatrix"&&B.instanceMatrix&&(ee=B.instanceMatrix),Z==="instanceColor"&&B.instanceColor&&(ee=B.instanceColor)),ee!==void 0){let K=ee.normalized,ne=ee.itemSize,de=e.get(ee);if(de===void 0)continue;let Q=de.buffer,se=de.type,ce=de.bytesPerElement,De=se===n.INT||se===n.UNSIGNED_INT||ee.gpuType===ur;if(ee.isInterleavedBufferAttribute){let ie=ee.data,ge=ie.isInterleavedBuffer===!0?ie.stride:ie.itemSize,ze=ee.offset;if(ie.isInstancedInterleavedBuffer||ie.isInstancedBufferAttribute){for(let ue=0;ue<Y.locationSize;ue++)h(Y.location+ue,ie.meshPerAttribute);B.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let ue=0;ue<Y.locationSize;ue++)u(Y.location+ue);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let ue=0;ue<Y.locationSize;ue++)b(Y.location+ue,ne/Y.locationSize,se,K,ge*ce,(ze+ne/Y.locationSize*ue)*ce,De)}else{if(ee.isInstancedBufferAttribute){for(let ie=0;ie<Y.locationSize;ie++)h(Y.location+ie,ee.meshPerAttribute);B.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ie=0;ie<Y.locationSize;ie++)u(Y.location+ie);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let ie=0;ie<Y.locationSize;ie++)b(Y.location+ie,ne/Y.locationSize,se,K,ne*ce,ne/Y.locationSize*ie*ce,De)}}else if(I!==void 0){let K=I[Z];if(K!==void 0)switch(K.length){case 2:n.vertexAttrib2fv(Y.location,K);break;case 3:n.vertexAttrib3fv(Y.location,K);break;case 4:n.vertexAttrib4fv(Y.location,K);break;default:n.vertexAttrib1fv(Y.location,K)}}}}T()}function P(){x();for(let B in i){let y=i[B];for(let M in y){let O=y[M];for(let L in O){let X=O[L];for(let I in X)d(X[I].object),delete X[I];delete O[L]}}delete i[B]}}function C(B){if(i[B.id]===void 0)return;let y=i[B.id];for(let M in y){let O=y[M];for(let L in O){let X=O[L];for(let I in X)d(X[I].object),delete X[I];delete O[L]}}delete i[B.id]}function l(B){for(let y in i){let M=i[y];for(let O in M){let L=M[O];if(L[B.id]===void 0)continue;let X=L[B.id];for(let I in X)d(X[I].object),delete X[I];delete L[B.id]}}}function $(B){for(let y in i){let M=i[y],O=B.isInstancedMesh===!0?B.id:0,L=M[O];if(L!==void 0){for(let X in L){let I=L[X];for(let Z in I)d(I[Z].object),delete I[Z];delete L[X]}delete M[O],Object.keys(M).length===0&&delete i[y]}}}function x(){S(),r=!0,a!==s&&(a=s,c(a.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:x,resetDefaultState:S,dispose:P,releaseStatesOfGeometry:C,releaseStatesOfObject:$,releaseStatesOfProgram:l,initAttributes:g,enableAttribute:u,disableUnusedAttributes:T}}function nu(n,e,t){let i;function s(f){i=f}function a(f,c){n.drawArrays(i,f,c),t.update(c,i,1)}function r(f,c,d){d!==0&&(n.drawArraysInstanced(i,f,c,d),t.update(c,i,d))}function o(f,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,f,0,c,0,d);let U=0;for(let w=0;w<d;w++)U+=c[w];t.update(U,i,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function su(n,e,t,i){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let l=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(l.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(l){return!(l!==oi&&i.convert(l)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(l){let $=l===Ei&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(l!==zt&&l!==Yt&&!$&&i.convert(l)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function f(l){if(l==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";l="mediump"}return l==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",d=f(c);d!==c&&(Re("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),U=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&Re("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&Re("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let w=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),D=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),u=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),T=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=n.getParameter(n.MAX_SAMPLES),C=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:f,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:U,reversedDepthBuffer:p,maxTextures:w,maxVertexTextures:D,maxTextureSize:g,maxCubemapSize:u,maxAttributes:h,maxVertexUniforms:T,maxVaryings:b,maxFragmentUniforms:E,maxSamples:P,samples:C}}function au(n){let e=this,t=null,i=0,s=!1,a=!1,r=new Ui,o=new Qe,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(p,U){let w=p.length!==0||U||i!==0||s;return s=U,i=p.length,w},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(p,U){t=d(p,U,0)},this.setState=function(p,U,w){let D=p.clippingPlanes,g=p.clipIntersection,u=p.clipShadows,h=n.get(p);if(!s||D===null||D.length===0||a&&!u)a?d(null):c();else{let T=a?0:i,b=T*4,E=h.clippingState||null;f.value=E,E=d(D,U,b,w);for(let P=0;P!==b;++P)E[P]=t[P];h.clippingState=E,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=T}};function c(){f.value!==t&&(f.value=t,f.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(p,U,w,D){let g=p!==null?p.length:0,u=null;if(g!==0){if(u=f.value,D!==!0||u===null){let h=w+g*4,T=U.matrixWorldInverse;o.getNormalMatrix(T),(u===null||u.length<h)&&(u=new Float32Array(h));for(let b=0,E=w;b!==g;++b,E+=4)r.copy(p[b]).applyMatrix4(T,o),r.normal.toArray(u,E),u[E+3]=r.constant}f.value=u,f.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,u}}var B3=256,ru=3,ou=20,Z3=256,K3=16,fu=3,cu=new G,lu=new ye,io=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new eo(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,a={}){let{size:r=256,position:o=cu}=a,f=this._renderer;this._setSize(r);let c=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);let p=f.autoClear,U=f.autoClearColor,w=f.autoClearDepth,D=f.autoClearStencil,g=e.background;f.autoClear=!0,f.autoClearColor=!0,f.autoClearDepth=!0,f.autoClearStencil=!0,g===null&&(e.background=f.getClearColor(lu));let u=new jn(i,s,d);return u.position.copy(o),u.update(f,e),f.autoClear=p,f.autoClearColor=U,f.autoClearDepth=w,f.autoClearStencil=D,e.background=g,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(B3,Zr(e))}_fromTexture(e,t){e.mapping===Li||e.mapping===en?this._setSize(e.image.length===0?B3:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=to(e,!1,!1),i=Math.log2(e)-ru;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=to(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=hu(),this._integrationMaterial=du());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/K3);for(let r=0;r<=i;r++){let o=n.lodToRoughness(r,i);if(r>i-fu)a.roughness.value=o,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let f=o>0?Math.log2(t)+.5*Math.log2(6/(Z3*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=f,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=uu());let i=this._blurMaterial,s=i.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(a,0,i)}};function hu(){return as("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function Uu(n){let e=new WeakMap,t=new WeakMap,i=null;function s(U,w=!1){return U==null?null:w?r(U):a(U)}function a(U){if(U&&U.isTexture){let w=U.mapping;if(w===gn||w===Xs)if(e.has(U)){let D=e.get(U).texture;return o(D,U.mapping)}else{let D=U.image;if(D&&D.height>0){let g=new ea(D.height);return g.fromEquirectangularTexture(n,U),e.set(U,g),U.addEventListener("dispose",c),o(g.texture,U.mapping)}else return null}}return U}function r(U){if(U&&U.isTexture&&U.isPMREMTexture!==!0){let w=U.mapping,D=w===gn||w===Xs,g=w===Li||w===en;if(D||g){let u=t.get(U),h=u!==void 0?u.texture.pmremVersion:0;if(U.isRenderTargetTexture&&U.pmremVersion!==h)return i===null&&(i=new io(n)),u=D?i.fromEquirectangular(U,u):i.fromCubemap(U,u),u.texture.pmremVersion=U.pmremVersion,t.set(U,u),u.texture;if(u!==void 0)return u.texture;{let T=U.image;return D&&T&&T.height>0||g&&T&&f(T)?(i===null&&(i=new io(n)),u=D?i.fromEquirectangular(U):i.fromCubemap(U),u.texture.pmremVersion=U.pmremVersion,t.set(U,u),U.addEventListener("dispose",d),u.texture):null}}}return U}function o(U,w){return w===gn?U.mapping=Li:w===Xs&&(U.mapping=en),U}function f(U){let w=0,D=6;for(let g=0;g<D;g++)U[g]!==void 0&&w++;return w===D}function c(U){let w=U.target;w.removeEventListener("dispose",c);let D=e.get(w);D!==void 0&&(e.delete(w),D.dispose())}function d(U){let w=U.target;w.removeEventListener("dispose",d);let D=t.get(w);D!==void 0&&(t.delete(w),D.dispose())}function p(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function pu(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&mi("WebGLRenderer: "+i+" extension not supported."),s}}}function wu(n,e,t,i){let s={},a=new WeakMap,r=new FinalizationRegistry(D=>delete s[D]);function o(D){f(D.target)}function f(D){D.index!==null&&e.remove(D.index);for(let u in D.attributes)e.remove(D.attributes[u]);D.removeEventListener("dispose",o),delete s[D.id],r.unregister(D);let g=a.get(D);g&&(e.remove(g),a.delete(D)),i.releaseStatesOfGeometry(D),D.isInstancedBufferGeometry===!0&&delete D._maxInstanceCount,t.memory.geometries--}function c(D,g){return s[g.id]!==void 0||(g.addEventListener("dispose",o),s[g.id]=new WeakRef(g),r.register(g,g.id,g),t.memory.geometries++),g}function d(D){let g=D.attributes;for(let u in g)e.update(g[u],n.ARRAY_BUFFER)}function p(D){let g=D.index,u=D.attributes.position,h=0;if(u===void 0)return;let T=g!==null?g.count:u.count-1,b=u.count>=65535?_s:$s,E=new b(Math.ceil(T/3)*6,1),P=E.array;if(g!==null){let l=g.array;h=g.version;for(let $=0,x=0;$<T;$+=3){let S=l[$+0],B=l[$+1],y=l[$+2];P[x++]=S,P[x++]=B,P[x++]=B,P[x++]=y,P[x++]=y,P[x++]=S}}else{h=u.version;for(let l=0,$=0;l<T;l+=3){let x=l+0,S=l+1,B=l+2;P[$++]=x,P[$++]=S,P[$++]=S,P[$++]=B,P[$++]=B,P[$++]=x}}E.version=h;let C=a.get(D);C&&e.remove(C),a.set(D,E)}function U(D){let g=a.get(D);if(g){let u=D.index;u!==null&&g.version<u.version&&p(D)}else p(D);return a.get(D)}function w(){for(let D in s){let g=s[D].deref();g!==void 0&&f(g)}}return{get:c,update:d,getWireframeAttribute:U,dispose:w}}function Du(n,e,t){let i;function s(p){i=p}let a,r;function o(p){a=p.type,r=p.bytesPerElement}function f(p,U){n.drawElements(i,U,a,p*r),t.update(U,i,1)}function c(p,U,w){w!==0&&(n.drawElementsInstanced(i,U,a,p*r,w),t.update(U,i,w))}function d(p,U,w){if(w===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,U,0,a,p,0,w);let g=0;for(let u=0;u<w;u++)g+=U[u];t.update(g,i,1)}this.setMode=s,this.setIndex=o,this.render=f,this.renderInstances=c,this.renderMultiDraw=d}function Eu(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=o*(a/3);break;case n.LINES:t.lines+=o*(a/2);break;case n.LINE_STRIP:t.lines+=o*(a-1);break;case n.LINE_LOOP:t.lines+=o*a;break;case n.POINTS:t.points+=o*a;break;default:Oe("WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Cu(n,e,t){let i=new WeakMap,s=new Ke;function a(r,o,f){let c=r.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=d!==void 0?d.length:0,U=i.get(o);if(U===void 0||U.count!==p){let x=function(){l.dispose(),i.delete(o),o.removeEventListener("dispose",x)};U!==void 0&&U.texture.dispose();let w=o.morphAttributes.position!==void 0,D=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],b=0;w===!0&&(b=1),D===!0&&(b=2),g===!0&&(b=3);let E=o.attributes.position.count*b,P=1;E>e.maxTextureSize&&(P=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let C=new Float32Array(E*P*4*p),l=new ms(C,E,P,p);l.type=Yt,l.needsUpdate=!0;let $=b*4;for(let S=0;S<p;S++){let B=u[S],y=h[S],M=T[S],O=E*P*4*S;for(let L=0;L<B.count;L++){let X=L*$;w===!0&&(s.fromBufferAttribute(B,L),C[O+X+0]=s.x,C[O+X+1]=s.y,C[O+X+2]=s.z,C[O+X+3]=0),D===!0&&(s.fromBufferAttribute(y,L),C[O+X+4]=s.x,C[O+X+5]=s.y,C[O+X+6]=s.z,C[O+X+7]=0),g===!0&&(s.fromBufferAttribute(M,L),C[O+X+8]=s.x,C[O+X+9]=s.y,C[O+X+10]=s.z,C[O+X+11]=M.itemSize===4?s.w:1)}}U={count:p,texture:l,size:new Ie(E,P)},i.set(o,U),o.addEventListener("dispose",x)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)f.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let w=0;for(let g=0;g<c.length;g++)w+=c[g];let D=o.morphTargetsRelative?1:1-w;f.getUniforms().setValue(n,"morphTargetBaseInfluence",D),f.getUniforms().setValue(n,"morphTargetInfluences",c)}f.getUniforms().setValue(n,"morphTargetsTexture",U.texture,t),f.getUniforms().setValue(n,"morphTargetsTextureSize",U.size)}return{update:a}}function Pu(n,e,t,i,s){let a=new WeakMap;function r(c){let d=s.render.frame,p=c.geometry,U=e.get(c,p);if(a.get(U)!==d&&(e.update(U),a.set(U,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",f)===!1&&c.addEventListener("dispose",f),a.get(c)!==d&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),a.set(c,d))),c.isSkinnedMesh){let w=c.skeleton;a.get(w)!==d&&(w.update(),a.set(w,d))}return U}function o(){a=new WeakMap}function f(c){let d=c.target;d.removeEventListener("dispose",f),i.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:r,dispose:o}}var Tu={[tf]:"LINEAR_TONE_MAPPING",[nf]:"REINHARD_TONE_MAPPING",[sf]:"CINEON_TONE_MAPPING",[Ws]:"ACES_FILMIC_TONE_MAPPING",[rf]:"AGX_TONE_MAPPING",[of]:"NEUTRAL_TONE_MAPPING",[af]:"CUSTOM_TONE_MAPPING"};function mu(n,e,t,i,s,a){let r=new kt(e,t,{type:n,depthBuffer:s,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,f=null,c=null,d=new Dt;d.setAttribute("position",new dt([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new dt([0,2,0,0,2,0],2));let p=new Ka({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),U=new vt(d,p),w=new Ns(-1,1,1,-1,0,1),D=null,g=null,u=!1,h,T=null,b=[],E=!1,P=performance.now();this.setSize=function(C,l){r.setSize(C,l),o!==null&&o.setSize(C,l),f!==null&&f.setSize(C,l);for(let $=0;$<b.length;$++){let x=b[$];x.setSize&&x.setSize(C,l)}},this.setEffects=function(C){b=C,E=b.length>0&&b[0].isRenderPass===!0;let l=r.width,$=r.height;b.length>0&&o===null&&(o=new kt(l,$,{type:Ei,depthBuffer:!1,stencilBuffer:!1}),f=new kt(l,$,{type:Ei,depthBuffer:!1,stencilBuffer:!1}));let x=s===!0&&b.some(S=>S.needsDepthTexture===!0);x!==(r.depthTexture!==null)&&(x===!0&&c===null&&(c=new Oi(l,$),a===!0&&(c.format=_i,c.type=$n)),r.dispose(),r.depthTexture=x?c:null,r.resolveDepthBuffer=x,r.storeMultisampledDepthBuffer=x);for(let S=0;S<b.length;S++){let B=b[S];B.setSize&&B.setSize(l,$),x&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(c)}},this.begin=function(C,l){if(u||C.toneMapping===$i&&b.length===0)return!1;if(T=l,l!==null){let $=l.width,x=l.height;(r.width!==$||r.height!==x)&&this.setSize($,x)}return E===!1&&C.setRenderTarget(r),h=C.toneMapping,C.toneMapping=$i,!0},this.hasRenderPass=function(){return E},this.end=function(C){C.toneMapping=h,u=!0;let l=performance.now(),$=(l-P)/1e3;P=l;let x=r,S=o;for(let B=0;B<b.length;B++){let y=b[B];y.enabled!==!1&&(y.render(C,S,x,$),y.needsSwap!==!1&&(x=S,S=S===o?f:o))}if(D!==C.outputColorSpace||g!==C.toneMapping){D=C.outputColorSpace,g=C.toneMapping,p.defines={},ke.getTransfer(D)===st&&(p.defines.SRGB_TRANSFER="");let B=Tu[g];B&&(p.defines[B]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=x.texture,C.setRenderTarget(T),C.render(U,w),T=null,u=!1},this.isCompositing=function(){return u},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),f!==null&&f.dispose(),c!==null&&c.dispose(),d.dispose(),p.dispose()}}var j3=new Tt,ec=new Oi(1,1),tc=new Rs(1),ic=new ms,nc=new qa,sc=new Ms,M3=[],R3=[],y3=new Float32Array(16),F3=new Float32Array(9),O3=new Float32Array(4);function rs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,a=M3[s];if(a===void 0&&(a=new Float32Array(s),M3[s]=a),e!==0){i.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,n[r].toArray(a,o)}return a}function _t(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function bt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function so(n,e){let t=R3[e];t===void 0&&(t=new Int32Array(e),R3[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function gu(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Au(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;n.uniform2fv(this.addr,e),bt(t,e)}}function $u(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_t(t,e))return;n.uniform3fv(this.addr,e),bt(t,e)}}function _u(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;n.uniform4fv(this.addr,e),bt(t,e)}}function bu(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(_t(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),bt(t,e)}else{if(_t(t,i))return;O3.set(i),n.uniformMatrix2fv(this.addr,!1,O3),bt(t,i)}}function Su(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(_t(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),bt(t,e)}else{if(_t(t,i))return;F3.set(i),n.uniformMatrix3fv(this.addr,!1,F3),bt(t,i)}}function xu(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(_t(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),bt(t,e)}else{if(_t(t,i))return;y3.set(i),n.uniformMatrix4fv(this.addr,!1,y3),bt(t,i)}}function vu(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Bu(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;n.uniform2iv(this.addr,e),bt(t,e)}}function Mu(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;n.uniform3iv(this.addr,e),bt(t,e)}}function Ru(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;n.uniform4iv(this.addr,e),bt(t,e)}}function yu(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Fu(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;n.uniform2uiv(this.addr,e),bt(t,e)}}function Ou(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;n.uniform3uiv(this.addr,e),bt(t,e)}}function Iu(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;n.uniform4uiv(this.addr,e),bt(t,e)}}function ao(n){return n.version===0&&(n.compareFunction=Ef,n.needsUpdate=!0),n}function Vu(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_2D_SHADOW?a=ao(ec):a=j3,t.setTexture2D(e||a,s)}function Qu(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||nc,s)}function Lu(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_CUBE_SHADOW?a=ao(tc):a=sc,t.setTextureCube(e||a,s)}function Nu(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||ic,s)}function Hu(n){switch(n){case 5126:return gu;case 35664:return Au;case 35665:return $u;case 35666:return _u;case 35674:return bu;case 35675:return Su;case 35676:return xu;case 5124:case 35670:return vu;case 35667:case 35671:return Bu;case 35668:case 35672:return Mu;case 35669:case 35673:return Ru;case 5125:return yu;case 36294:return Fu;case 36295:return Ou;case 36296:return Iu;case 35678:case 36198:case 36298:case 36306:case 35682:return Vu;case 35679:case 36299:case 36307:return Qu;case 35680:case 36300:case 36308:case 36293:return Lu;case 36289:case 36303:case 36311:case 36292:return Nu}}function Gu(n,e){n.uniform1fv(this.addr,e)}function Wu(n,e){let t=rs(e,this.size,2);n.uniform2fv(this.addr,t)}function Xu(n,e){let t=rs(e,this.size,3);n.uniform3fv(this.addr,t)}function zu(n,e){let t=rs(e,this.size,4);n.uniform4fv(this.addr,t)}function Yu(n,e){let t=rs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Ju(n,e){let t=rs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function qu(n,e){let t=rs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function ku(n,e){n.uniform1iv(this.addr,e)}function Zu(n,e){n.uniform2iv(this.addr,e)}function Ku(n,e){n.uniform3iv(this.addr,e)}function ju(n,e){n.uniform4iv(this.addr,e)}function eU(n,e){n.uniform1uiv(this.addr,e)}function tU(n,e){n.uniform2uiv(this.addr,e)}function iU(n,e){n.uniform3uiv(this.addr,e)}function nU(n,e){n.uniform4uiv(this.addr,e)}function sU(n,e,t){let i=this.cache,s=e.length,a=so(t,s);_t(i,a)||(n.uniform1iv(this.addr,a),bt(i,a));let r;this.type===n.SAMPLER_2D_SHADOW?r=ao(ec):r=j3;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||r,a[o])}function aU(n,e,t){let i=this.cache,s=e.length,a=so(t,s);_t(i,a)||(n.uniform1iv(this.addr,a),bt(i,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||nc,a[r])}function rU(n,e,t){let i=this.cache,s=e.length,a=so(t,s);_t(i,a)||(n.uniform1iv(this.addr,a),bt(i,a));let r;this.type===n.SAMPLER_CUBE_SHADOW?r=ao(tc):r=sc;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||r,a[o])}function oU(n,e,t){let i=this.cache,s=e.length,a=so(t,s);_t(i,a)||(n.uniform1iv(this.addr,a),bt(i,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||ic,a[r])}function fU(n){switch(n){case 5126:return Gu;case 35664:return Wu;case 35665:return Xu;case 35666:return zu;case 35674:return Yu;case 35675:return Ju;case 35676:return qu;case 5124:case 35670:return ku;case 35667:case 35671:return Zu;case 35668:case 35672:return Ku;case 35669:case 35673:return ju;case 5125:return eU;case 36294:return tU;case 36295:return iU;case 36296:return nU;case 35678:case 36198:case 36298:case 36306:case 35682:return sU;case 35679:case 36299:case 36307:return aU;case 35680:case 36300:case 36308:case 36293:return rU;case 36289:case 36303:case 36311:case 36292:return oU}}var xf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Hu(t.type)}},vf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=fU(t.type)}},Bf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let a=0,r=s.length;a!==r;++a){let o=s[a];o.setValue(e,t[o.id],i)}}},_f=/(\w+)(\])?(\[|\.)?/g;function I3(n,e){n.seq.push(e),n.map[e.id]=e}function cU(n,e,t){let i=n.name,s=i.length;for(_f.lastIndex=0;;){let a=_f.exec(i),r=_f.lastIndex,o=a[1],f=a[2]==="]",c=a[3];if(f&&(o=o|0),c===void 0||c==="["&&r+2===s){I3(t,c===void 0?new xf(o,n,e):new vf(o,n,e));break}else{let p=t.map[o];p===void 0&&(p=new Bf(o),I3(t,p)),t=p}}}var ss=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let o=e.getActiveUniform(t,r),f=e.getUniformLocation(t,o.name);cU(o,f,this)}let s=[],a=[];for(let r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(e,t,i,s){let a=this.map[t];a!==void 0&&a.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let a=0,r=t.length;a!==r;++a){let o=t[a],f=i[o.id];f.needsUpdate!==!1&&o.setValue(e,f.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,a=e.length;s!==a;++s){let r=e[s];r.id in t&&i.push(r)}return i}};function V3(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var lU=37297,hU=0;function dU(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){let o=r+1;i.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return i.join(`
`)}var Q3=new Qe;function uU(n){ke._getMatrix(Q3,ke.workingColorSpace,n);let e=`mat3( ${Q3.elements.map(t=>t.toFixed(4))} )`;switch(ke.getTransfer(n)){case Ps:return[e,"LinearTransferOETF"];case st:return[e,"sRGBTransferOETF"];default:return Re("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function L3(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),a=(n.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+dU(n.getShaderSource(e),o)}else return a}function UU(n,e){let t=uU(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var pU={[tf]:"Linear",[nf]:"Reinhard",[sf]:"Cineon",[Ws]:"ACESFilmic",[rf]:"AgX",[of]:"Neutral",[af]:"Custom"};function wU(n,e){let t=pU[e];return t===void 0?(Re("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var jr=new G;function DU(){ke.getLuminanceCoefficients(jr);let n=jr.x.toFixed(4),e=jr.y.toFixed(4),t=jr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function EU(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(js).join(`
`)}function CU(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function PU(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let a=n.getActiveAttrib(e,s),r=a.name,o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:n.getAttribLocation(e,r),locationSize:o}}return t}function js(n){return n!==""}function N3(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function H3(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var TU=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mf(n){return n.replace(TU,mU)}function mU(n,e){let t=Xe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Mf(t)}var gU=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function G3(n){return n.replace(gU,AU)}function AU(n,e,t,i){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function W3(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var $U={[Gs]:"SHADOWMAP_TYPE_PCF",[es]:"SHADOWMAP_TYPE_VSM"};function _U(n){return $U[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var bU={[en]:"ENVMAP_MODE_REFRACTION"};function SU(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":bU[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var xU={[ef]:"ENVMAP_BLENDING_MULTIPLY",[o3]:"ENVMAP_BLENDING_MIX",[f3]:"ENVMAP_BLENDING_ADD"};function vU(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":xU[n.combine]||"ENVMAP_BLENDING_NONE"}function BU(n,e,t,i){let s=n.getContext(),a=t.defines,r=t.vertexShader,o=t.fragmentShader,f=_U(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=SU(t),p=vU(t),U=EU(t),w=CU(a),D=s.createProgram(),g,u,h=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w].filter(js).join(`
`),g.length>0&&(g+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w].filter(js).join(`
`),u.length>0&&(u+=`
`)):(g=[W3(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(js).join(`
`),u=[W3(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$i?"#define TONE_MAPPING":"",t.toneMapping!==$i?Xe.tonemapping_pars_fragment:"",t.toneMapping!==$i?wU("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,UU("linearToOutputTexel",t.outputColorSpace),DU(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(js).join(`
`)),r=Mf(r),r=N3(r,t),r=H3(r,t),o=Mf(o),o=N3(o,t),o=H3(o,t),r=G3(r),o=G3(o),t.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,g=[U,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,u=["#define varying in",t.glslVersion===Cf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Cf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let T=h+g+r,b=h+u+o,E=V3(s,s.VERTEX_SHADER,T),P=V3(s,s.FRAGMENT_SHADER,b);s.attachShader(D,E),s.attachShader(D,P),t.index0AttributeName!==void 0?s.bindAttribLocation(D,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(D,0,"position"),s.linkProgram(D);function C(S){if(n.debug.checkShaderErrors){let B=s.getProgramInfoLog(D)||"",y=s.getShaderInfoLog(E)||"",M=s.getShaderInfoLog(P)||"",O=B.trim(),L=y.trim(),X=M.trim(),I=!0,Z=!0;if(s.getProgramParameter(D,s.LINK_STATUS)===!1)if(I=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,D,E,P);else{let Y=L3(s,E,"vertex"),ee=L3(s,P,"fragment");Oe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(D,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+O+`
`+Y+`
`+ee)}else O!==""?Re("WebGLProgram: Program Info Log:",O):(L===""||X==="")&&(Z=!1);Z&&(S.diagnostics={runnable:I,programLog:O,vertexShader:{log:L,prefix:g},fragmentShader:{log:X,prefix:u}})}s.deleteShader(E),s.deleteShader(P),l=new ss(s,D),$=PU(s,D)}let l;this.getUniforms=function(){return l===void 0&&C(this),l};let $;this.getAttributes=function(){return $===void 0&&C(this),$};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(D,lU)),x},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(D),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=hU++,this.cacheKey=e,this.usedTimes=1,this.program=D,this.vertexShader=E,this.fragmentShader=P,this}var MU=0,Rf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new yf(e),t.set(e,i)),i}},yf=class{constructor(e){this.id=MU++,this.code=e,this.usedTimes=0}};function RU(n){return n===tn||n===ks||n===Zs}function yU(n,e,t,i,s,a){let r=new gs,o=new Rf,f=new Set,c=[],d=new Map,p=i.logarithmicDepthBuffer,U={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(l){return f.add(l),l===0?"uv":`uv${l}`}function D(l,$,x,S,B,y){let M=S.fog,O=B.geometry,L=l.isMeshStandardMaterial||l.isMeshLambertMaterial||l.isMeshPhongMaterial?S.environment:null,X=l.isMeshStandardMaterial||l.isMeshLambertMaterial&&!l.envMap||l.isMeshPhongMaterial&&!l.envMap,I=e.get(l.envMap||L,X),Z=U[l.type],Y=i.precision;l.precision!==null&&(Y=i.getMaxPrecision(l.precision),Y!==l.precision&&Re("WebGLProgram.getParameters:",l.precision,"not supported, using",Y,"instead."));let ee=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,K=ee!==void 0?ee.length:0,ne=0;O.morphAttributes.position!==void 0&&(ne=1),O.morphAttributes.normal!==void 0&&(ne=2),O.morphAttributes.color!==void 0&&(ne=3);let de,Q,se,ce;if(Z){let Ce=Si[Z];de=Ce.vertexShader,Q=Ce.fragmentShader}else{de=l.vertexShader,Q=l.fragmentShader;let Ce=o.getVertexShaderStage(l),We=o.getFragmentShaderStage(l);o.update(l,Ce,We),se=Ce.id,ce=We.id}let De=n.getRenderTarget(),ie=n.state.buffers.depth.getReversed(),ge=B.isInstancedMesh===!0,ze=B.isBatchedMesh===!0,ue=!!l.map,$e=!!l.matcap,Ne=!!I,Ae=Ne&&I.isPMREMTexture===!0,Ge=!!l.aoMap,Je=!!l.lightMap,Et=!!l.bumpMap&&l.wireframe===!1,nt=!!l.normalMap,St=!!l.displacementMap,Ut=!!l.emissiveMap,Bt=!!l.metalnessMap,Ht=!!l.roughnessMap,wt=l.anisotropy>0,F=l.clearcoat>0,mt=l.diffuseRoughness>0,tt=l.dispersion>0,rt=l.retroreflectivity>0,he=l.iridescence>0,ft=l.sheen>0,_e=l.transmission>0,Be=wt&&!!l.anisotropyMap,_=F&&!!l.clearcoatMap,m=F&&!!l.clearcoatNormalMap,V=F&&!!l.clearcoatRoughnessMap,N=mt&&!!l.diffuseRoughnessMap,z=he&&!!l.iridescenceMap,te=he&&!!l.iridescenceThicknessMap,ae=ft&&!!l.sheenColorMap,k=ft&&!!l.sheenRoughnessMap,q=!!l.specularMap,fe=!!l.specularColorMap,me=!!l.specularIntensityMap,v=_e&&!!l.transmissionMap,j=_e&&!!l.thicknessMap,re=!!l.gradientMap,le=!!l.alphaMap,Ue=l.alphaTest>0,Ee=!!l.alphaHash,Fe=!!l.extensions,oe=$i;l.toneMapped&&(De===null||De.isXRRenderTarget===!0)&&(oe=n.toneMapping);let He=Ae?I.isCompressedCubeTexture?I.image[0].mipmaps:I.mipmaps:null,ve={shaderID:Z,shaderType:l.type,shaderName:l.name,vertexShader:de,fragmentShader:Q,defines:l.defines,customVertexShaderID:se,customFragmentShaderID:ce,isRawShaderMaterial:l.isRawShaderMaterial===!0,glslVersion:l.glslVersion,precision:Y,batching:ze,batchingColor:ze&&B._colorsTexture!==null,instancing:ge,instancingColor:ge&&B.instanceColor!==null,instancingMorph:ge&&B.morphTexture!==null,outputColorSpace:De===null?n.outputColorSpace:De.isXRRenderTarget===!0?De.texture.colorSpace:ke.workingColorSpace,alphaToCoverage:!!l.alphaToCoverage,map:ue,matcap:$e,envMap:Ne,envMapMode:Ne&&I.mapping,envMapPMREM:Ae,envMapMaxLod:Ae?He.length-1:null,envMapSize:Ae?He[0].width:null,aoMap:Ge,lightMap:Je,bumpMap:Et,normalMap:nt,displacementMap:St,emissiveMap:Ut,normalMapObjectSpace:nt&&l.normalMapType===d3,normalMapTangentSpace:nt&&l.normalMapType===kr,packedNormalMap:nt&&l.normalMapType===kr&&RU(l.normalMap.format),metalnessMap:Bt,roughnessMap:Ht,anisotropy:wt,anisotropyMap:Be,clearcoat:F,clearcoatMap:_,clearcoatNormalMap:m,clearcoatRoughnessMap:V,diffuseRoughness:mt,diffuseRoughnessMap:N,dispersion:tt,retroreflection:rt,iridescence:he,iridescenceMap:z,iridescenceThicknessMap:te,sheen:ft,sheenColorMap:ae,sheenRoughnessMap:k,specularMap:q,specularColorMap:fe,specularIntensityMap:me,transmission:_e,transmissionMap:v,thicknessMap:j,gradientMap:re,opaque:l.transparent===!1&&l.blending===ts&&l.alphaToCoverage===!1,alphaMap:le,alphaTest:Ue,alphaHash:Ee,combine:l.combine,mapUv:ue&&w(l.map.channel),aoMapUv:Ge&&w(l.aoMap.channel),lightMapUv:Je&&w(l.lightMap.channel),bumpMapUv:Et&&w(l.bumpMap.channel),normalMapUv:nt&&w(l.normalMap.channel),displacementMapUv:St&&w(l.displacementMap.channel),emissiveMapUv:Ut&&w(l.emissiveMap.channel),metalnessMapUv:Bt&&w(l.metalnessMap.channel),roughnessMapUv:Ht&&w(l.roughnessMap.channel),anisotropyMapUv:Be&&w(l.anisotropyMap.channel),clearcoatMapUv:_&&w(l.clearcoatMap.channel),clearcoatNormalMapUv:m&&w(l.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&w(l.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:N&&w(l.diffuseRoughnessMap.channel),iridescenceMapUv:z&&w(l.iridescenceMap.channel),iridescenceThicknessMapUv:te&&w(l.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&w(l.sheenColorMap.channel),sheenRoughnessMapUv:k&&w(l.sheenRoughnessMap.channel),specularMapUv:q&&w(l.specularMap.channel),specularColorMapUv:fe&&w(l.specularColorMap.channel),specularIntensityMapUv:me&&w(l.specularIntensityMap.channel),transmissionMapUv:v&&w(l.transmissionMap.channel),thicknessMapUv:j&&w(l.thicknessMap.channel),alphaMapUv:le&&w(l.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(nt||wt),vertexNormals:!!O.attributes.normal,vertexColors:l.vertexColors,vertexAlphas:l.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!O.attributes.uv&&(ue||le),fog:!!M,useFog:l.fog===!0,fogExp2:!!M&&M.isFogExp2,flatShading:l.wireframe===!1&&(l.flatShading===!0||O.attributes.normal===void 0&&nt===!1&&(l.isMeshLambertMaterial||l.isMeshPhongMaterial||l.isMeshStandardMaterial||l.isMeshPhysicalMaterial)),sizeAttenuation:l.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:ie,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:ne,numSunLights:$.sun.length,numDirLights:$.directional.length,numPointLights:$.point.length,numSpotLights:$.spot.length,numSpotLightMaps:$.spotLightMap.length,numRectAreaLights:$.rectArea.length,numHemiLights:$.hemi.length,numSunLightShadows:$.sunShadowMap.length,numDirLightShadows:$.directionalShadowMap.length,numPointLightShadows:$.pointShadowMap.length,numSpotLightShadows:$.spotShadowMap.length,numSpotLightShadowsWithMaps:$.numSpotLightShadowsWithMaps,numLightProbeGrids:y.filter(Ce=>Ce.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:l.dithering,shadowMapEnabled:n.shadowMap.enabled&&x.length>0,shadowMapType:n.shadowMap.type,toneMapping:oe,decodeVideoTexture:ue&&l.map.isVideoTexture===!0&&ke.getTransfer(l.map.colorSpace)===st,decodeVideoTextureEmissive:Ut&&l.emissiveMap.isVideoTexture===!0&&ke.getTransfer(l.emissiveMap.colorSpace)===st,premultipliedAlpha:l.premultipliedAlpha,doubleSided:l.side===Xt,flipSided:l.side===Wt,useDepthPacking:l.depthPacking>=0,depthPacking:l.depthPacking||0,index0AttributeName:l.index0AttributeName,extensionClipCullDistance:Fe&&l.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&l.extensions.multiDraw===!0||ze)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:l.customProgramCacheKey()};return ve.vertexUv1s=f.has(1),ve.vertexUv2s=f.has(2),ve.vertexUv3s=f.has(3),f.clear(),ve}function g(l){let $=[];if(l.shaderID?$.push(l.shaderID):($.push(l.customVertexShaderID),$.push(l.customFragmentShaderID)),l.defines!==void 0)for(let x in l.defines)$.push(x),$.push(l.defines[x]);return l.isRawShaderMaterial===!1&&(u($,l),h($,l)),$.push(l.customProgramCacheKey),$.join()}function u(l,$){l.push($.precision),l.push($.outputColorSpace),l.push($.envMapMode),l.push($.envMapPMREM),l.push($.envMapMaxLod),l.push($.envMapSize),l.push($.mapUv),l.push($.alphaMapUv),l.push($.lightMapUv),l.push($.aoMapUv),l.push($.bumpMapUv),l.push($.normalMapUv),l.push($.displacementMapUv),l.push($.emissiveMapUv),l.push($.metalnessMapUv),l.push($.roughnessMapUv),l.push($.anisotropyMapUv),l.push($.clearcoatMapUv),l.push($.clearcoatNormalMapUv),l.push($.clearcoatRoughnessMapUv),l.push($.diffuseRoughnessMapUv),l.push($.iridescenceMapUv),l.push($.iridescenceThicknessMapUv),l.push($.sheenColorMapUv),l.push($.sheenRoughnessMapUv),l.push($.specularMapUv),l.push($.specularColorMapUv),l.push($.specularIntensityMapUv),l.push($.transmissionMapUv),l.push($.thicknessMapUv),l.push($.combine),l.push($.fogExp2),l.push($.sizeAttenuation),l.push($.morphTargetsCount),l.push($.numSunLights),l.push($.numDirLights),l.push($.numPointLights),l.push($.numSpotLights),l.push($.numSpotLightMaps),l.push($.numHemiLights),l.push($.numRectAreaLights),l.push($.numSunLightShadows),l.push($.numDirLightShadows),l.push($.numPointLightShadows),l.push($.numSpotLightShadows),l.push($.numSpotLightShadowsWithMaps),l.push($.numLightProbeGrids),l.push($.shadowMapType),l.push($.toneMapping),l.push($.numClippingPlanes),l.push($.numClipIntersection),l.push($.depthPacking)}function h(l,$){r.disableAll(),$.instancing&&r.enable(0),$.instancingColor&&r.enable(1),$.instancingMorph&&r.enable(2),$.matcap&&r.enable(3),$.envMap&&r.enable(4),$.normalMapObjectSpace&&r.enable(5),$.normalMapTangentSpace&&r.enable(6),$.clearcoat&&r.enable(7),$.iridescence&&r.enable(8),$.alphaTest&&r.enable(9),$.vertexColors&&r.enable(10),$.vertexAlphas&&r.enable(11),$.vertexUv1s&&r.enable(12),$.vertexUv2s&&r.enable(13),$.vertexUv3s&&r.enable(14),$.vertexTangents&&r.enable(15),$.anisotropy&&r.enable(16),$.alphaHash&&r.enable(17),$.batching&&r.enable(18),$.dispersion&&r.enable(19),$.retroreflection&&r.enable(24),$.diffuseRoughness&&r.enable(25),$.batchingColor&&r.enable(20),$.gradientMap&&r.enable(21),$.packedNormalMap&&r.enable(22),$.vertexNormals&&r.enable(23),l.push(r.mask),r.disableAll(),$.fog&&r.enable(0),$.useFog&&r.enable(1),$.flatShading&&r.enable(2),$.logarithmicDepthBuffer&&r.enable(3),$.reversedDepthBuffer&&r.enable(4),$.skinning&&r.enable(5),$.morphTargets&&r.enable(6),$.morphNormals&&r.enable(7),$.morphColors&&r.enable(8),$.premultipliedAlpha&&r.enable(9),$.shadowMapEnabled&&r.enable(10),$.doubleSided&&r.enable(11),$.flipSided&&r.enable(12),$.useDepthPacking&&r.enable(13),$.dithering&&r.enable(14),$.transmission&&r.enable(15),$.sheen&&r.enable(16),$.opaque&&r.enable(17),$.pointsUvs&&r.enable(18),$.decodeVideoTexture&&r.enable(19),$.decodeVideoTextureEmissive&&r.enable(20),$.alphaToCoverage&&r.enable(21),$.numLightProbeGrids>0&&r.enable(22),$.hasPositionAttribute&&r.enable(23),l.push(r.mask)}function T(l){let $=U[l.type],x;if($){let S=Si[$];x=$3.clone(S.uniforms)}else x=l.uniforms;return x}function b(l,$){let x=d.get($);return x!==void 0?++x.usedTimes:(x=new BU(n,$,l,s),c.push(x),d.set($,x)),x}function E(l){if(--l.usedTimes===0){let $=c.indexOf(l);c[$]=c[c.length-1],c.pop(),d.delete(l.cacheKey),l.destroy()}}function P(l){o.remove(l)}function C(){o.dispose()}return{getParameters:D,getProgramCacheKey:g,getUniforms:T,acquireProgram:b,releaseProgram:E,releaseShaderCache:P,programs:c,dispose:C}}function FU(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function i(r){n.delete(r)}function s(r,o,f){n.get(r)[o]=f}function a(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:a}}function OU(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function X3(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function z3(){let n=[],e=0,t=[],i=[],s=[];function a(){e=0,t.length=0,i.length=0,s.length=0}function r(U){let w=0;return U.isInstancedMesh&&(w+=2),U.isSkinnedMesh&&(w+=1),w}function o(U,w,D,g,u,h){let T=n[e];return T===void 0?(T={id:U.id,object:U,geometry:w,material:D,materialVariant:r(U),groupOrder:g,renderOrder:U.renderOrder,z:u,group:h},n[e]=T):(T.id=U.id,T.object=U,T.geometry=w,T.material=D,T.materialVariant=r(U),T.groupOrder=g,T.renderOrder=U.renderOrder,T.z=u,T.group=h),e++,T}function f(U,w,D,g,u,h,T){T.reversedDepth===!0&&(u=-u);let b=o(U,w,D,g,u,h);D.transmission>0?i.push(b):D.transparent===!0?s.push(b):t.push(b)}function c(U,w,D,g,u,h){let T=o(U,w,D,g,u,h);D.transmission>0?i.unshift(T):D.transparent===!0?s.unshift(T):t.unshift(T)}function d(U,w){t.length>1&&t.sort(U||OU),i.length>1&&i.sort(w||X3),s.length>1&&s.sort(w||X3)}function p(){for(let U=e,w=n.length;U<w;U++){let D=n[U];if(D.id===null)break;D.id=null,D.object=null,D.geometry=null,D.material=null,D.group=null}}return{opaque:t,transmissive:i,transparent:s,init:a,push:f,unshift:c,finish:p,sort:d}}function IU(){let n=new WeakMap;function e(i,s){let a=n.get(i),r;return a===void 0?(r=new z3,n.set(i,[r])):s>=a.length?(r=new z3,a.push(r)):r=a[s],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function VU(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new G,color:new ye};break;case"SpotLight":t={position:new G,direction:new G,color:new ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new ye,groundColor:new ye};break;case"RectAreaLight":t={color:new ye,position:new G,halfWidth:new G,halfHeight:new G};break}return n[e.id]=t,t}}}function QU(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var LU=0;function NU(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function HU(n){let e=new VU,t=QU(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,a=new Le,r=new Le;function o(c){let d=0,p=0,U=0,w=0,D=0,g=0,u=0,h=0,T=0,b=0,E=0,P=0,C=0,l=0,$=0,x=0;c.sort(NU);for(let B=0,y=c.length;B<y;B++){let M=c[B],O=M.color,L=M.intensity,X=M.distance,I=null;if(M.shadow&&M.shadow.map&&(M.shadow.map.texture.format===tn?I=M.shadow.map.texture:I=M.shadow.map.depthTexture||M.shadow.map.texture),M.isAmbientLight)d+=O.r*L,p+=O.g*L,U+=O.b*L;else if(M.isSunLight){let Z=e.get(M);if(Z.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let Y=M.shadow,ee=t.get(M);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[D]=ee,i.sunShadowMap[D]=I;let K=Y.getViewportCount();for(let ne=0;ne<K;ne++)i.sunShadowMatrix[g+ne]=Y.getMatrix(ne),i.sunShadowCascade[g+ne]=Y._cascadeData[ne];g+=K,D++}i.sun[w]=Z,w++}else if(M.isDirectionalLight){let Z=e.get(M);if(Z.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let Y=M.shadow,ee=t.get(M);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize=Y.mapSize,i.directionalShadow[u]=ee,i.directionalShadowMap[u]=I,i.directionalShadowMatrix[u]=M.shadow.matrix,P++}i.directional[u]=Z,u++}else if(M.isSpotLight){let Z=e.get(M);Z.position.setFromMatrixPosition(M.matrixWorld),Z.color.copy(O).multiplyScalar(L),Z.distance=X,Z.coneCos=Math.cos(M.angle),Z.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),Z.decay=M.decay,i.spot[T]=Z;let Y=M.shadow;if(M.map&&(i.spotLightMap[$]=M.map,$++,Y.updateMatrices(M),M.castShadow&&x++),i.spotLightMatrix[T]=Y.matrix,M.castShadow){let ee=t.get(M);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize=Y.mapSize,i.spotShadow[T]=ee,i.spotShadowMap[T]=I,l++}T++}else if(M.isRectAreaLight){let Z=e.get(M);Z.color.copy(O).multiplyScalar(L),Z.halfWidth.set(M.width*.5,0,0),Z.halfHeight.set(0,M.height*.5,0),i.rectArea[b]=Z,b++}else if(M.isPointLight){let Z=e.get(M);if(Z.color.copy(M.color).multiplyScalar(M.intensity),Z.distance=M.distance,Z.decay=M.decay,M.castShadow){let Y=M.shadow,ee=t.get(M);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize=Y.mapSize,ee.shadowCameraNear=Y.camera.near,ee.shadowCameraFar=Y.camera.far,i.pointShadow[h]=ee,i.pointShadowMap[h]=I,i.pointShadowMatrix[h]=M.shadow.matrix,C++}i.point[h]=Z,h++}else if(M.isHemisphereLight){let Z=e.get(M);Z.skyColor.copy(M.color).multiplyScalar(L),Z.groundColor.copy(M.groundColor).multiplyScalar(L),i.hemi[E]=Z,E++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Pe.LTC_FLOAT_1,i.rectAreaLTC2=Pe.LTC_FLOAT_2):(i.rectAreaLTC1=Pe.LTC_HALF_1,i.rectAreaLTC2=Pe.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=p,i.ambient[2]=U;let S=i.hash;(S.sunLength!==w||S.directionalLength!==u||S.pointLength!==h||S.spotLength!==T||S.rectAreaLength!==b||S.hemiLength!==E||S.numSunShadows!==D||S.numDirectionalShadows!==P||S.numPointShadows!==C||S.numSpotShadows!==l||S.numSpotMaps!==$)&&(i.sun.length=w,i.directional.length=u,i.spot.length=T,i.rectArea.length=b,i.point.length=h,i.hemi.length=E,i.sunShadow.length=D,i.sunShadowMap.length=D,i.sunShadowMatrix.length=g,i.sunShadowCascade.length=g,i.directionalShadow.length=P,i.directionalShadowMap.length=P,i.directionalShadowMatrix.length=P,i.pointShadow.length=C,i.pointShadowMap.length=C,i.pointShadowMatrix.length=C,i.spotShadow.length=l,i.spotShadowMap.length=l,i.spotLightMatrix.length=l+$-x,i.spotLightMap.length=$,i.numSpotLightShadowsWithMaps=x,S.sunLength=w,S.directionalLength=u,S.pointLength=h,S.spotLength=T,S.rectAreaLength=b,S.hemiLength=E,S.numSunShadows=D,S.numDirectionalShadows=P,S.numPointShadows=C,S.numSpotShadows=l,S.numSpotMaps=$,i.version=LU++)}function f(c,d){let p=0,U=0,w=0,D=0,g=0,u=0,h=d.matrixWorldInverse;for(let T=0,b=c.length;T<b;T++){let E=c[T];if(E.isSunLight){let P=i.sun[p];P.direction.setFromMatrixPosition(E.matrixWorld),P.direction.transformDirection(h),p++}else if(E.isDirectionalLight){let P=i.directional[U];P.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(h),U++}else if(E.isSpotLight){let P=i.spot[D];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(h),P.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(h),D++}else if(E.isRectAreaLight){let P=i.rectArea[g];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(h),r.identity(),a.copy(E.matrixWorld),a.premultiply(h),r.extractRotation(a),P.halfWidth.set(E.width*.5,0,0),P.halfHeight.set(0,E.height*.5,0),P.halfWidth.applyMatrix4(r),P.halfHeight.applyMatrix4(r),g++}else if(E.isPointLight){let P=i.point[w];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(h),w++}else if(E.isHemisphereLight){let P=i.hemi[u];P.direction.setFromMatrixPosition(E.matrixWorld),P.direction.transformDirection(h),u++}}}return{setup:o,setupView:f,state:i}}function Y3(n){let e=new HU(n),t=[],i=[],s=[];function a(p){d.camera=p,t.length=0,i.length=0,s.length=0}function r(p){p.isLightProbeGrid?s.push(p):t.push(p)}function o(p){i.push(p)}function f(){e.setup(t),s.sort((p,U)=>p.priority-U.priority||p.id-U.id)}function c(p){e.setupView(t,p)}let d={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:f,setupLightsView:c,pushLight:r,pushShadow:o}}function GU(n){let e=new WeakMap;function t(s,a=0){let r=e.get(s),o;return r===void 0?(o=new Y3(n),e.set(s,[o])):a>=r.length?(o=new Y3(n),r.push(o)):o=r[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var WU=`void main() {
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
}`,zU=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],YU=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],J3=new Le,Ks=new G,bf=new G;function JU(n,e,t){let i=new Ji,s=new Ie,a=new Ie,r=new Ke,o=new ja,f=new er,c={},d=t.maxTextureSize,p={[ji]:Wt,[Wt]:ji,[Xt]:Xt},U=new $t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ie},radius:{value:4}},vertexShader:WU,fragmentShader:XU}),w=U.clone();w.defines.HORIZONTAL_PASS=1;let D=new Dt;D.setAttribute("position",new Rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new vt(D,U),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gs;let h=this.type;this.render=function(C,l,$){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||C.length===0)return;this.type===H0&&(Re("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Gs);let x=n.getRenderTarget(),S=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),y=n.state;y.setBlending(Tn),y.buffers.depth.getReversed()===!0?y.buffers.color.setClear(0,0,0,0):y.buffers.color.setClear(1,1,1,1),y.buffers.depth.setTest(!0),y.setScissorTest(!1);let M=h!==this.type;M&&l.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(L=>L.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,L=C.length;O<L;O++){let X=C[O],I=X.shadow;if(I===void 0){Re("WebGLShadowMap:",X,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;s.copy(I.mapSize);let Z=I.getFrameExtents();s.multiply(Z),a.copy(I.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(a.x=Math.floor(d/Z.x),s.x=a.x*Z.x,I.mapSize.x=a.x),s.y>d&&(a.y=Math.floor(d/Z.y),s.y=a.y*Z.y,I.mapSize.y=a.y));let Y=n.state.buffers.depth.getReversed();if(I.camera._reversedDepth=Y,I.map===null||M===!0){if(I.map!==null&&(I.map.depthTexture!==null&&(I.map.depthTexture.dispose(),I.map.depthTexture=null),I.map.dispose()),this.type===es){if(X.isPointLight){Re("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}I.map=new kt(s.x,s.y,{format:tn,type:Ei,minFilter:At,magFilter:At,generateMipmaps:!1}),I.map.texture.name=X.name+".shadowMap",I.map.depthTexture=new Oi(s.x,s.y,Yt),I.map.depthTexture.name=X.name+".shadowMapDepth",I.map.depthTexture.format=gi,I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=ut,I.map.depthTexture.magFilter=ut}else X.isPointLight?(I.map=new ea(s.x),I.map.depthTexture=new Rs(s.x,Di)):(I.map=new kt(s.x,s.y),I.map.depthTexture=new Oi(s.x,s.y,Di)),I.map.depthTexture.name=X.name+".shadowMap",I.map.depthTexture.format=gi,this.type===Gs?(I.map.depthTexture.compareFunction=Y?Df:wf,I.map.depthTexture.minFilter=At,I.map.depthTexture.magFilter=At):(I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=ut,I.map.depthTexture.magFilter=ut);I.camera.updateProjectionMatrix()}I.map.isWebGLCubeRenderTarget!==!0&&(I.map.width!==s.x||I.map.height!==s.y)&&I.map.setSize(s.x,s.y);let ee=I.map.isWebGLCubeRenderTarget?6:I.getViewportCount();X.isPointLight!==!0&&I.updateMatrices(X,$);let K=(I.camera.layers.mask&4294967294)!==0?I.camera.layers:$.layers;for(let ne=0;ne<ee;ne++){let de=I.getCamera(ne);if(X.isPointLight){let Q=I.camera,se=I.matrix,ce=X.distance||Q.far;ce!==Q.far&&(Q.far=ce,Q.updateProjectionMatrix()),Ks.setFromMatrixPosition(X.matrixWorld),Q.position.copy(Ks),bf.copy(Q.position),bf.add(zU[ne]),Q.up.copy(YU[ne]),Q.lookAt(bf),Q.updateMatrixWorld(),se.makeTranslation(-Ks.x,-Ks.y,-Ks.z),J3.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),I._frustum.setFromProjectionMatrix(J3,Q.coordinateSystem,Q.reversedDepth)}if(I.map.isWebGLCubeRenderTarget)n.setRenderTarget(I.map,ne),n.clear();else{ne===0&&(n.setRenderTarget(I.map),n.clear());let Q=I.getViewport(ne);r.set(a.x*Q.x,a.y*Q.y,a.x*Q.z,a.y*Q.w),y.viewport(r)}i=I.getFrustum(ne),E(l,$,de,X,K,this.type)}I.isPointLightShadow!==!0&&this.type===es&&T(I,$),I.needsUpdate=!1}h=this.type,u.needsUpdate=!1,n.setRenderTarget(x,S,B)};function T(C,l){let $=e.update(g);U.defines.VSM_SAMPLES!==C.blurSamples&&(U.defines.VSM_SAMPLES=C.blurSamples,w.defines.VSM_SAMPLES=C.blurSamples,U.needsUpdate=!0,w.needsUpdate=!0),C.mapPass===null?C.mapPass=new kt(s.x,s.y,{format:tn,type:Ei}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),U.uniforms.shadow_pass.value=C.map.depthTexture,U.uniforms.resolution.value.set(C.map.width,C.map.height),U.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(l,null,$,U,g,null),w.uniforms.shadow_pass.value=C.mapPass.texture,w.uniforms.resolution.value.set(C.map.width,C.map.height),w.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(l,null,$,w,g,null)}function b(C,l,$,x){let S=null,B=$.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(B!==void 0)S=B;else if(S=$.isPointLight===!0?f:o,n.localClippingEnabled&&l.clipShadows===!0&&Array.isArray(l.clippingPlanes)&&l.clippingPlanes.length!==0||l.displacementMap&&l.displacementScale!==0||l.alphaMap&&l.alphaTest>0||l.map&&l.alphaTest>0||l.alphaToCoverage===!0){let y=S.uuid,M=l.uuid,O=c[y];O===void 0&&(O={},c[y]=O);let L=O[M];L===void 0&&(L=S.clone(),O[M]=L,l.addEventListener("dispose",P)),S=L}if(S.visible=l.visible,S.wireframe=l.wireframe,x===es?S.side=l.shadowSide!==null?l.shadowSide:l.side:S.side=l.shadowSide!==null?l.shadowSide:p[l.side],S.alphaMap=l.alphaMap,S.alphaTest=l.alphaToCoverage===!0?.5:l.alphaTest,S.map=l.map,S.clipShadows=l.clipShadows,S.clippingPlanes=l.clippingPlanes,S.clipIntersection=l.clipIntersection,S.displacementMap=l.displacementMap,S.displacementScale=l.displacementScale,S.displacementBias=l.displacementBias,S.wireframeLinewidth=l.wireframeLinewidth,S.linewidth=l.linewidth,$.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let y=n.properties.get(S);y.light=$}return S}function E(C,l,$,x,S,B){if(C.visible===!1)return;if(C.layers.test(S)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&B===es)&&(!C.frustumCulled||C.intersectsFrustum(i))){C.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,C.matrixWorld);let O=e.update(C),L=C.material;if(Array.isArray(L)){let X=O.groups;for(let I=0,Z=X.length;I<Z;I++){let Y=X[I],ee=L[Y.materialIndex];if(ee&&ee.visible){let K=b(C,ee,x,B);C.onBeforeShadow(n,C,l,$,O,K,Y),n.renderBufferDirect($,null,O,K,C,Y),C.onAfterShadow(n,C,l,$,O,K,Y)}}}else if(L.visible){let X=b(C,L,x,B);C.onBeforeShadow(n,C,l,$,O,X,null),n.renderBufferDirect($,null,O,X,C,null),C.onAfterShadow(n,C,l,$,O,X,null)}}let M=C.children;for(let O=0,L=M.length;O<L;O++)E(M[O],l,$,x,S,B)}function P(C){C.target.removeEventListener("dispose",P);for(let $ in c){let x=c[$],S=C.target.uuid;S in x&&(x[S].dispose(),delete x[S])}}}function qU(n,e){function t(){let v=!1,j=new Ke,re=null,le=new Ke(0,0,0,0);return{setMask:function(Ue){re!==Ue&&!v&&(n.colorMask(Ue,Ue,Ue,Ue),re=Ue)},setLocked:function(Ue){v=Ue},setClear:function(Ue,Ee,Fe,oe,He){He===!0&&(Ue*=oe,Ee*=oe,Fe*=oe),j.set(Ue,Ee,Fe,oe),le.equals(j)===!1&&(n.clearColor(Ue,Ee,Fe,oe),le.copy(j))},reset:function(){v=!1,re=null,le.set(-1,0,0,0)}}}function i(){let v=!1,j=!1,re=null,le=null,Ue=null;return{setReversed:function(Ee){if(j!==Ee){let Fe=e.get("EXT_clip_control");Ee?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),j=Ee;let oe=Ue;Ue=null,this.setClear(oe)}},getReversed:function(){return j},setTest:function(Ee){Ee?ie(n.DEPTH_TEST):ge(n.DEPTH_TEST)},setMask:function(Ee){re!==Ee&&!v&&(n.depthMask(Ee),re=Ee)},setFunc:function(Ee){if(j&&(Ee=g3[Ee]),le!==Ee){switch(Ee){case Ia:n.depthFunc(n.NEVER);break;case Va:n.depthFunc(n.ALWAYS);break;case Qa:n.depthFunc(n.LESS);break;case Wn:n.depthFunc(n.LEQUAL);break;case La:n.depthFunc(n.EQUAL);break;case Na:n.depthFunc(n.GEQUAL);break;case Ha:n.depthFunc(n.GREATER);break;case Ga:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}le=Ee}},setLocked:function(Ee){v=Ee},setClear:function(Ee){Ue!==Ee&&(Ue=Ee,j&&(Ee=1-Ee),n.clearDepth(Ee))},reset:function(){v=!1,re=null,le=null,Ue=null,j=!1}}}function s(){let v=!1,j=null,re=null,le=null,Ue=null,Ee=null,Fe=null,oe=null,He=null;return{setTest:function(ve){v||(ve?ie(n.STENCIL_TEST):ge(n.STENCIL_TEST))},setMask:function(ve){j!==ve&&!v&&(n.stencilMask(ve),j=ve)},setFunc:function(ve,Ce,We){(re!==ve||le!==Ce||Ue!==We)&&(n.stencilFunc(ve,Ce,We),re=ve,le=Ce,Ue=We)},setOp:function(ve,Ce,We){(Ee!==ve||Fe!==Ce||oe!==We)&&(n.stencilOp(ve,Ce,We),Ee=ve,Fe=Ce,oe=We)},setLocked:function(ve){v=ve},setClear:function(ve){He!==ve&&(n.clearStencil(ve),He=ve)},reset:function(){v=!1,j=null,re=null,le=null,Ue=null,Ee=null,Fe=null,oe=null,He=null}}}let a=new t,r=new i,o=new s,f={},c=new WeakMap,d={},p={},U={},w=new WeakMap,D=[],g=null,u=!1,h=null,T=null,b=null,E=null,P=null,C=null,l=null,$=new ye(0,0,0),x=0,S=!1,B=null,y=null,M=null,O=null,L=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,Z=0,Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(Y)[1]),I=Z>=1):Y.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),I=Z>=2);let ee=null,K={},ne=n.getParameter(n.SCISSOR_BOX),de=n.getParameter(n.VIEWPORT),Q=new Ke().fromArray(ne),se=new Ke().fromArray(de);function ce(v,j,re,le){let Ue=new Uint8Array(4),Ee=n.createTexture();n.bindTexture(v,Ee),n.texParameteri(v,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(v,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Fe=0;Fe<re;Fe++)v===n.TEXTURE_3D||v===n.TEXTURE_2D_ARRAY?n.texImage3D(j,0,n.RGBA,1,1,le,0,n.RGBA,n.UNSIGNED_BYTE,Ue):n.texImage2D(j+Fe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ue);return Ee}let De={};De[n.TEXTURE_2D]=ce(n.TEXTURE_2D,n.TEXTURE_2D,1),De[n.TEXTURE_CUBE_MAP]=ce(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),De[n.TEXTURE_2D_ARRAY]=ce(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),De[n.TEXTURE_3D]=ce(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ie(n.DEPTH_TEST),r.setFunc(Wn),nt(!1),St(qo),ie(n.CULL_FACE),Je(Tn);function ie(v){d[v]!==!0&&(n.enable(v),d[v]=!0)}function ge(v){d[v]!==!1&&(n.disable(v),d[v]=!1)}function ze(v,j){return v===n.FRAMEBUFFER?U[n.DRAW_FRAMEBUFFER]===j&&U[n.READ_FRAMEBUFFER]===j?!1:(n.bindFramebuffer(n.FRAMEBUFFER,j),U[n.DRAW_FRAMEBUFFER]=j,U[n.READ_FRAMEBUFFER]=j,!0):U[v]===j?!1:(n.bindFramebuffer(v,j),U[v]=j,!0)}function ue(v){return v===n.FRAMEBUFFER&&(v=n.DRAW_FRAMEBUFFER),U[v]||null}function $e(v,j){let re=D,le=!1;if(v){re=w.get(j),re===void 0&&(re=[],w.set(j,re));let Ue=v.textures;if(re.length!==Ue.length||re[0]!==n.COLOR_ATTACHMENT0){for(let Ee=0,Fe=Ue.length;Ee<Fe;Ee++)re[Ee]=n.COLOR_ATTACHMENT0+Ee;re.length=Ue.length,le=!0}}else re[0]!==n.BACK&&(re[0]=n.BACK,le=!0);le&&n.drawBuffers(re)}function Ne(v){return g!==v?(n.useProgram(v),g=v,!0):!1}let Ae={[mn]:n.FUNC_ADD,[W0]:n.FUNC_SUBTRACT,[X0]:n.FUNC_REVERSE_SUBTRACT};Ae[z0]=n.MIN,Ae[Y0]=n.MAX;let Ge={[J0]:n.ZERO,[q0]:n.ONE,[k0]:n.SRC_COLOR,[Ko]:n.SRC_ALPHA,[i3]:n.SRC_ALPHA_SATURATE,[e3]:n.DST_COLOR,[K0]:n.DST_ALPHA,[Z0]:n.ONE_MINUS_SRC_COLOR,[jo]:n.ONE_MINUS_SRC_ALPHA,[t3]:n.ONE_MINUS_DST_COLOR,[j0]:n.ONE_MINUS_DST_ALPHA,[n3]:n.CONSTANT_COLOR,[s3]:n.ONE_MINUS_CONSTANT_COLOR,[a3]:n.CONSTANT_ALPHA,[r3]:n.ONE_MINUS_CONSTANT_ALPHA};function Je(v,j,re,le,Ue,Ee,Fe,oe,He,ve){if(v===Tn){u===!0&&(ge(n.BLEND),u=!1);return}if(u===!1&&(ie(n.BLEND),u=!0),v!==G0){if(v!==h||ve!==S){if((T!==mn||P!==mn)&&(n.blendEquation(n.FUNC_ADD),T=mn,P=mn),ve)switch(v){case ts:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qi:n.blendFunc(n.ONE,n.ONE);break;case ko:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Zo:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Oe("WebGLState: Invalid blending: ",v);break}else switch(v){case ts:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ko:Oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zo:Oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Oe("WebGLState: Invalid blending: ",v);break}b=null,E=null,C=null,l=null,$.set(0,0,0),x=0,h=v,S=ve}return}Ue=Ue||j,Ee=Ee||re,Fe=Fe||le,(j!==T||Ue!==P)&&(n.blendEquationSeparate(Ae[j],Ae[Ue]),T=j,P=Ue),(re!==b||le!==E||Ee!==C||Fe!==l)&&(n.blendFuncSeparate(Ge[re],Ge[le],Ge[Ee],Ge[Fe]),b=re,E=le,C=Ee,l=Fe),(oe.equals($)===!1||He!==x)&&(n.blendColor(oe.r,oe.g,oe.b,He),$.copy(oe),x=He),h=v,S=!1}function Et(v,j){v.side===Xt?ge(n.CULL_FACE):ie(n.CULL_FACE);let re=v.side===Wt;j&&(re=!re),nt(re),v.blending===ts&&v.transparent===!1?Je(Tn):Je(v.blending,v.blendEquation,v.blendSrc,v.blendDst,v.blendEquationAlpha,v.blendSrcAlpha,v.blendDstAlpha,v.blendColor,v.blendAlpha,v.premultipliedAlpha),r.setFunc(v.depthFunc),r.setTest(v.depthTest),r.setMask(v.depthWrite),a.setMask(v.colorWrite);let le=v.stencilWrite;o.setTest(le),le&&(o.setMask(v.stencilWriteMask),o.setFunc(v.stencilFunc,v.stencilRef,v.stencilFuncMask),o.setOp(v.stencilFail,v.stencilZFail,v.stencilZPass)),Bt(v.polygonOffset,v.polygonOffsetFactor,v.polygonOffsetUnits),v.alphaToCoverage===!0?ie(n.SAMPLE_ALPHA_TO_COVERAGE):ge(n.SAMPLE_ALPHA_TO_COVERAGE)}function nt(v){B!==v&&(v?n.frontFace(n.CW):n.frontFace(n.CCW),B=v)}function St(v){v!==L0?(ie(n.CULL_FACE),v!==y&&(v===qo?n.cullFace(n.BACK):v===N0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ge(n.CULL_FACE),y=v}function Ut(v){v!==M&&(I&&n.lineWidth(v),M=v)}function Bt(v,j,re){v?(ie(n.POLYGON_OFFSET_FILL),(O!==j||L!==re)&&(O=j,L=re,r.getReversed()&&(j=-j,re=-re),n.polygonOffset(j,re))):ge(n.POLYGON_OFFSET_FILL)}function Ht(v){v?ie(n.SCISSOR_TEST):ge(n.SCISSOR_TEST)}function wt(v){v===void 0&&(v=n.TEXTURE0+X-1),ee!==v&&(n.activeTexture(v),ee=v)}function F(v,j,re){re===void 0&&(ee===null?re=n.TEXTURE0+X-1:re=ee);let le=K[re];le===void 0&&(le={type:void 0,texture:void 0},K[re]=le),(le.type!==v||le.texture!==j)&&(ee!==re&&(n.activeTexture(re),ee=re),n.bindTexture(v,j||De[v]),le.type=v,le.texture=j)}function mt(){let v=K[ee];v!==void 0&&v.type!==void 0&&(n.bindTexture(v.type,null),v.type=void 0,v.texture=void 0)}function tt(){try{n.compressedTexImage2D(...arguments)}catch(v){Oe("WebGLState:",v)}}function rt(){try{n.compressedTexImage3D(...arguments)}catch(v){Oe("WebGLState:",v)}}function he(){try{n.texSubImage2D(...arguments)}catch(v){Oe("WebGLState:",v)}}function ft(){try{n.texSubImage3D(...arguments)}catch(v){Oe("WebGLState:",v)}}function _e(){try{n.compressedTexSubImage2D(...arguments)}catch(v){Oe("WebGLState:",v)}}function Be(){try{n.compressedTexSubImage3D(...arguments)}catch(v){Oe("WebGLState:",v)}}function _(){try{n.texStorage2D(...arguments)}catch(v){Oe("WebGLState:",v)}}function m(){try{n.texStorage3D(...arguments)}catch(v){Oe("WebGLState:",v)}}function V(){try{n.texImage2D(...arguments)}catch(v){Oe("WebGLState:",v)}}function N(){try{n.texImage3D(...arguments)}catch(v){Oe("WebGLState:",v)}}function z(v){return p[v]!==void 0?p[v]:n.getParameter(v)}function te(v,j){p[v]!==j&&(n.pixelStorei(v,j),p[v]=j)}function ae(v){Q.equals(v)===!1&&(n.scissor(v.x,v.y,v.z,v.w),Q.copy(v))}function k(v){se.equals(v)===!1&&(n.viewport(v.x,v.y,v.z,v.w),se.copy(v))}function q(v,j){let re=c.get(j);re===void 0&&(re=new WeakMap,c.set(j,re));let le=re.get(v);le===void 0&&(le=n.getUniformBlockIndex(j,v.name),n.uniformBlockBinding(j,le,le),re.set(v,le))}function fe(v,j,re){let Ue=c.get(j).get(v);f[Ue]!==re&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ue,re),f[Ue]=re)}function me(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},p={},ee=null,K={},U={},f={},w=new WeakMap,D=[],g=null,u=!1,h=null,T=null,b=null,E=null,P=null,C=null,l=null,$=new ye(0,0,0),x=0,S=!1,B=null,y=null,M=null,O=null,L=null,Q.set(0,0,n.canvas.width,n.canvas.height),se.set(0,0,n.canvas.width,n.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:ie,disable:ge,bindFramebuffer:ze,getBoundFramebuffer:ue,drawBuffers:$e,useProgram:Ne,setBlending:Je,setMaterial:Et,setFlipSided:nt,setCullFace:St,setLineWidth:Ut,setPolygonOffset:Bt,setScissorTest:Ht,activeTexture:wt,bindTexture:F,unbindTexture:mt,compressedTexImage2D:tt,compressedTexImage3D:rt,texImage2D:V,texImage3D:N,pixelStorei:te,getParameter:z,updateUBOMapping:q,uniformBlockBinding:fe,texStorage2D:_,texStorage3D:m,texSubImage2D:he,texSubImage3D:ft,compressedTexSubImage2D:_e,compressedTexSubImage3D:Be,scissor:ae,viewport:k,reset:me}}function kU(n,e,t,i,s,a,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ie,d=new WeakMap,p=new Set,U,w=new WeakMap,D=new Set,g=new FinalizationRegistry(_=>D.delete(_)),u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(_,m){return u?new OffscreenCanvas(_,m):Ts("canvas")}function T(_,m,V){let N=1,z=Be(_);if((z.width>V||z.height>V)&&(N=V/Math.max(z.width,z.height)),N<1)if(typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&_ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&_ instanceof ImageBitmap||typeof VideoFrame<"u"&&_ instanceof VideoFrame){let te=Math.floor(N*z.width),ae=Math.floor(N*z.height);U===void 0&&(U=h(te,ae));let k=m?h(te,ae):U;return k.width=te,k.height=ae,k.getContext("2d").drawImage(_,0,0,te,ae),Re("WebGLRenderer: Texture has been resized from ("+z.width+"x"+z.height+") to ("+te+"x"+ae+")."),k}else return"data"in _&&Re("WebGLRenderer: Image in DataTexture is too big ("+z.width+"x"+z.height+")."),_;return _}function b(_){return _.type===Yt&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:_.generateMipmaps}function E(_){n.generateMipmap(_)}function P(_){return _.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:_.isWebGL3DRenderTarget?n.TEXTURE_3D:_.isWebGLArrayRenderTarget||_.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function C(_,m,V,N,z,te=!1){if(_!==null){if(n[_]!==void 0)return n[_];Re("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+_+"'")}let ae;N&&(ae=e.get("EXT_texture_norm16"),ae||Re("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let k=m;if(m===n.RED&&(V===n.FLOAT&&(k=n.R32F),V===n.HALF_FLOAT&&(k=n.R16F),V===n.UNSIGNED_BYTE&&(k=n.R8),V===n.UNSIGNED_SHORT&&ae&&(k=ae.R16_EXT),V===n.SHORT&&ae&&(k=ae.R16_SNORM_EXT)),m===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(k=n.R8UI),V===n.UNSIGNED_SHORT&&(k=n.R16UI),V===n.UNSIGNED_INT&&(k=n.R32UI),V===n.BYTE&&(k=n.R8I),V===n.SHORT&&(k=n.R16I),V===n.INT&&(k=n.R32I)),m===n.RG&&(V===n.FLOAT&&(k=n.RG32F),V===n.HALF_FLOAT&&(k=n.RG16F),V===n.UNSIGNED_BYTE&&(k=n.RG8),V===n.UNSIGNED_SHORT&&ae&&(k=ae.RG16_EXT),V===n.SHORT&&ae&&(k=ae.RG16_SNORM_EXT)),m===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(k=n.RG8UI),V===n.UNSIGNED_SHORT&&(k=n.RG16UI),V===n.UNSIGNED_INT&&(k=n.RG32UI),V===n.BYTE&&(k=n.RG8I),V===n.SHORT&&(k=n.RG16I),V===n.INT&&(k=n.RG32I)),m===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(k=n.RGB8UI),V===n.UNSIGNED_SHORT&&(k=n.RGB16UI),V===n.UNSIGNED_INT&&(k=n.RGB32UI),V===n.BYTE&&(k=n.RGB8I),V===n.SHORT&&(k=n.RGB16I),V===n.INT&&(k=n.RGB32I)),m===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(k=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(k=n.RGBA16UI),V===n.UNSIGNED_INT&&(k=n.RGBA32UI),V===n.BYTE&&(k=n.RGBA8I),V===n.SHORT&&(k=n.RGBA16I),V===n.INT&&(k=n.RGBA32I)),m===n.RGB&&(V===n.UNSIGNED_SHORT&&ae&&(k=ae.RGB16_EXT),V===n.SHORT&&ae&&(k=ae.RGB16_SNORM_EXT),V===n.UNSIGNED_INT_5_9_9_9_REV&&(k=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(k=n.R11F_G11F_B10F)),m===n.RGBA){let q=te?Ps:ke.getTransfer(z);V===n.FLOAT&&(k=n.RGBA32F),V===n.HALF_FLOAT&&(k=n.RGBA16F),V===n.UNSIGNED_BYTE&&(k=q===st?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT&&ae&&(k=ae.RGBA16_EXT),V===n.SHORT&&ae&&(k=ae.RGBA16_SNORM_EXT),V===n.UNSIGNED_SHORT_4_4_4_4&&(k=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(k=n.RGB5_A1)}return(k===n.R16F||k===n.R32F||k===n.RG16F||k===n.RG32F||k===n.RGBA16F||k===n.RGBA32F)&&e.get("EXT_color_buffer_float"),k}function l(_,m){let V;return _?m===null||m===Di||m===$n?V=n.DEPTH24_STENCIL8:m===Yt?V=n.DEPTH32F_STENCIL8:m===is&&(V=n.DEPTH24_STENCIL8,Re("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):m===null||m===Di||m===$n?V=n.DEPTH_COMPONENT24:m===Yt?V=n.DEPTH_COMPONENT32F:m===is&&(V=n.DEPTH_COMPONENT16),V}function $(_,m){return b(_)===!0||_.isFramebufferTexture&&_.minFilter!==ut&&_.minFilter!==At?Math.log2(Math.max(m.width,m.height))+1:_.mipmaps.length>0?_.mipmaps.length:_.isCompressedTexture&&Array.isArray(_.image)?m.mipmaps.length:1}function x(_){let m=new WeakRef(_);i.get(_).__ref=m,D.add(m),g.register(_,m,m)}function S(_){let m=i.get(_).__ref;m!==void 0&&(D.delete(m),g.unregister(m))}function B(_){M(_.target)}function y(_){O(_.target)}function M(_){_.removeEventListener("dispose",B),S(_),X(_),_.isVideoTexture&&d.delete(_),_.isHTMLTexture&&p.delete(_)}function O(_){_.removeEventListener("dispose",y),S(_),Z(_)}function L(){for(let _ of D){let m=_.deref();m!==void 0&&(m.isRenderTarget===!0?O(m):M(m))}D.clear(),p.clear()}function X(_){let m=i.get(_);if(m.__webglInit===void 0)return;let V=_.source,N=w.get(V);if(N){let z=N[m.__cacheKey];z.usedTimes--,z.usedTimes===0&&I(_),Object.keys(N).length===0&&w.delete(V)}i.remove(_)}function I(_){let m=i.get(_);n.deleteTexture(m.__webglTexture);let V=_.source,N=w.get(V);delete N[m.__cacheKey],r.memory.textures--}function Z(_){let m=i.get(_);m.__depthDisposeCallback&&m.__depthDisposeCallback();let V=_.depthTexture;if(V&&V.renderTarget===_&&M(V),_.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(m.__webglFramebuffer[z]))for(let te=0;te<m.__webglFramebuffer[z].length;te++)n.deleteFramebuffer(m.__webglFramebuffer[z][te]);else n.deleteFramebuffer(m.__webglFramebuffer[z]);m.__webglDepthbuffer&&n.deleteRenderbuffer(m.__webglDepthbuffer[z])}else{if(Array.isArray(m.__webglFramebuffer))for(let z=0;z<m.__webglFramebuffer.length;z++)n.deleteFramebuffer(m.__webglFramebuffer[z]);else n.deleteFramebuffer(m.__webglFramebuffer);if(m.__webglDepthbuffer&&n.deleteRenderbuffer(m.__webglDepthbuffer),m.__webglMultisampledFramebuffer&&n.deleteFramebuffer(m.__webglMultisampledFramebuffer),m.__webglColorRenderbuffer)for(let z=0;z<m.__webglColorRenderbuffer.length;z++)m.__webglColorRenderbuffer[z]&&n.deleteRenderbuffer(m.__webglColorRenderbuffer[z]);m.__webglDepthRenderbuffer&&n.deleteRenderbuffer(m.__webglDepthRenderbuffer)}let N=_.textures;for(let z=0,te=N.length;z<te;z++){let ae=i.get(N[z]);ae.__webglTexture&&(n.deleteTexture(ae.__webglTexture),r.memory.textures--),i.remove(N[z])}i.remove(_)}let Y=0;function ee(){Y=0}function K(){return Y}function ne(_){Y=_}function de(){let _=Y;return _>=s.maxTextures&&Re("WebGLTextures: Trying to use "+(_+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,_}function Q(_){let m=[];return m.push(_.wrapS),m.push(_.wrapT),m.push(_.wrapR||0),m.push(_.magFilter),m.push(_.minFilter),m.push(_.anisotropy),m.push(_.internalFormat),m.push(_.format),m.push(_.type),m.push(_.generateMipmaps),m.push(_.mipmapsAutoUpdate),m.push(_.premultiplyAlpha),m.push(_.flipY),m.push(_.unpackAlignment),m.push(_.colorSpace),m.join()}function se(_,m){let V=i.get(_);if(_.isVideoTexture&&ft(_),_.isRenderTargetTexture===!1&&_.isExternalTexture!==!0&&_.version>0&&V.__version!==_.version){let N=_.image;if(N===null)Re("WebGLRenderer: Texture marked for update but no image data found.");else if(N.complete===!1)Re("WebGLRenderer: Texture marked for update but image is incomplete");else{Je(V,_,m);return}}else _.isExternalTexture&&(V.__webglTexture=_.sourceTexture?_.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+m)}function ce(_,m){let V=i.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&V.__version!==_.version){Je(V,_,m);return}else _.isExternalTexture&&(V.__webglTexture=_.sourceTexture?_.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+m)}function De(_,m){let V=i.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&V.__version!==_.version){Je(V,_,m);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+m)}function ie(_,m){let V=i.get(_);if(_.version>0&&V.__version!==_.version){Et(V,_,m);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+m)}let ge={[Xn]:n.REPEAT,[ni]:n.CLAMP_TO_EDGE,[Wa]:n.MIRRORED_REPEAT},ze={[ut]:n.NEAREST,[dr]:n.NEAREST_MIPMAP_NEAREST,[cf]:n.NEAREST_MIPMAP_LINEAR,[At]:n.LINEAR,[l3]:n.LINEAR_MIPMAP_NEAREST,[An]:n.LINEAR_MIPMAP_LINEAR},ue={[U3]:n.NEVER,[Ef]:n.ALWAYS,[p3]:n.LESS,[wf]:n.LEQUAL,[w3]:n.EQUAL,[Df]:n.GEQUAL,[D3]:n.GREATER,[E3]:n.NOTEQUAL};function $e(_,m){let V=m.magFilter,N=m.minFilter;if(m.type===Yt&&m.format!==gi&&m.format!==_i&&e.has("OES_texture_float_linear")===!1&&((V!==ut||N!==ut&&N!==dr)&&mi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=ut,N=N!==ut&&N!==At&&m.mipmaps.length>0?dr:ut),n.texParameteri(_,n.TEXTURE_WRAP_S,ge[m.wrapS]),n.texParameteri(_,n.TEXTURE_WRAP_T,ge[m.wrapT]),(_===n.TEXTURE_3D||_===n.TEXTURE_2D_ARRAY)&&n.texParameteri(_,n.TEXTURE_WRAP_R,ge[m.wrapR]),n.texParameteri(_,n.TEXTURE_MAG_FILTER,ze[V]),n.texParameteri(_,n.TEXTURE_MIN_FILTER,ze[N]),m.compareFunction&&(n.texParameteri(_,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(_,n.TEXTURE_COMPARE_FUNC,ue[m.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(m.magFilter===ut||m.minFilter!==cf&&m.minFilter!==An||m.type===Yt&&e.has("OES_texture_float_linear")===!1)return;if(m.anisotropy>1||i.get(m).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(_,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(m.anisotropy,s.getMaxAnisotropy())),i.get(m).__currentAnisotropy=m.anisotropy}}}function Ne(_,m){let V=!1;_.__webglInit===void 0&&(_.__webglInit=!0,m.addEventListener("dispose",B),x(m));let N=m.source,z=w.get(N);z===void 0&&(z={},w.set(N,z));let te=Q(m);if(te!==_.__cacheKey){z[te]===void 0&&(z[te]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,V=!0),z[te].usedTimes++;let ae=z[_.__cacheKey];ae!==void 0&&(z[_.__cacheKey].usedTimes--,ae.usedTimes===0&&I(m)),_.__cacheKey=te,_.__webglTexture=z[te].texture}return V}function Ae(_,m,V){return Math.floor(Math.floor(_/V)/m)}function Ge(_,m,V,N){let te=_.updateRanges;if(te.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,m.width,m.height,V,N,m.data);else{te.sort((me,v)=>me.start-v.start);let ae=0;for(let me=1;me<te.length;me++){let v=te[ae],j=te[me],re=v.start+v.count,le=Ae(j.start,m.width,4),Ue=Ae(v.start,m.width,4);j.start<=re+1&&le===Ue&&Ae(j.start+j.count-1,m.width,4)===le?v.count=Math.max(v.count,j.start+j.count-v.start):(++ae,te[ae]=j)}te.length=ae+1;let k=t.getParameter(n.UNPACK_ROW_LENGTH),q=t.getParameter(n.UNPACK_SKIP_PIXELS),fe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,m.width);for(let me=0,v=te.length;me<v;me++){let j=te[me],re=Math.floor(j.start/4),le=Math.ceil(j.count/4),Ue=re%m.width,Ee=Math.floor(re/m.width),Fe=le,oe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ue),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ee),t.texSubImage2D(n.TEXTURE_2D,0,Ue,Ee,Fe,oe,V,N,m.data)}_.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,k),t.pixelStorei(n.UNPACK_SKIP_PIXELS,q),t.pixelStorei(n.UNPACK_SKIP_ROWS,fe)}}function Je(_,m,V){let N=n.TEXTURE_2D;(m.isDataArrayTexture||m.isCompressedArrayTexture)&&(N=n.TEXTURE_2D_ARRAY),m.isData3DTexture&&(N=n.TEXTURE_3D);let z=Ne(_,m),te=m.source;t.bindTexture(N,_.__webglTexture,n.TEXTURE0+V);let ae=i.get(te);if(te.version!==ae.__version||z===!0){if(t.activeTexture(n.TEXTURE0+V),(typeof ImageBitmap<"u"&&m.image instanceof ImageBitmap)===!1){let oe=ke.getPrimaries(ke.workingColorSpace),He=m.colorSpace===Ni?null:ke.getPrimaries(m.colorSpace),ve=m.colorSpace===Ni||oe===He?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,m.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve)}t.pixelStorei(n.UNPACK_ALIGNMENT,m.unpackAlignment);let q=T(m.image,!1,s.maxTextureSize);q=_e(m,q);let fe=a.convert(m.format,m.colorSpace),me=a.convert(m.type),v=C(m.internalFormat,fe,me,m.normalized,m.colorSpace,m.isVideoTexture);$e(N,m);let j,re=m.mipmaps,le=m.isVideoTexture!==!0,Ue=ae.__version===void 0||z===!0,Ee=te.dataReady,Fe=$(m,q);if(m.isDepthTexture)v=l(m.format===_i,m.type),Ue&&(le?t.texStorage2D(n.TEXTURE_2D,1,v,q.width,q.height):t.texImage2D(n.TEXTURE_2D,0,v,q.width,q.height,0,fe,me,null));else if(m.isDataTexture)if(re.length>0){le&&Ue&&t.texStorage2D(n.TEXTURE_2D,Fe,v,re[0].width,re[0].height);for(let oe=0,He=re.length;oe<He;oe++)j=re[oe],le?Ee&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,j.width,j.height,fe,me,j.data):t.texImage2D(n.TEXTURE_2D,oe,v,j.width,j.height,0,fe,me,j.data);m.generateMipmaps=!1}else le?(Ue&&t.texStorage2D(n.TEXTURE_2D,Fe,v,q.width,q.height),Ee&&Ge(m,q,fe,me)):t.texImage2D(n.TEXTURE_2D,0,v,q.width,q.height,0,fe,me,q.data);else if(m.isCompressedTexture)if(m.isCompressedArrayTexture){le&&Ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Fe,v,re[0].width,re[0].height,q.depth);for(let oe=0,He=re.length;oe<He;oe++)if(j=re[oe],m.format!==oi)if(fe!==null)if(le){if(Ee)if(m.layerUpdates.size>0){let ve=$f(j.width,j.height,m.format,m.type);for(let Ce of m.layerUpdates){let We=j.data.subarray(Ce*ve/j.data.BYTES_PER_ELEMENT,(Ce+1)*ve/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,Ce,j.width,j.height,1,fe,We)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,j.width,j.height,q.depth,fe,j.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,oe,v,j.width,j.height,q.depth,0,j.data,0,0);else Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?Ee&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,j.width,j.height,q.depth,fe,me,j.data):t.texImage3D(n.TEXTURE_2D_ARRAY,oe,v,j.width,j.height,q.depth,0,fe,me,j.data);m.layerUpdates.size>0&&m.clearLayerUpdates()}else{le&&Ue&&t.texStorage2D(n.TEXTURE_2D,Fe,v,re[0].width,re[0].height);for(let oe=0,He=re.length;oe<He;oe++)j=re[oe],m.format!==oi?fe!==null?le?Ee&&t.compressedTexSubImage2D(n.TEXTURE_2D,oe,0,0,j.width,j.height,fe,j.data):t.compressedTexImage2D(n.TEXTURE_2D,oe,v,j.width,j.height,0,j.data):Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?Ee&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,j.width,j.height,fe,me,j.data):t.texImage2D(n.TEXTURE_2D,oe,v,j.width,j.height,0,fe,me,j.data)}else if(m.isDataArrayTexture)if(le){if(Ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Fe,v,q.width,q.height,q.depth),Ee)if(m.layerUpdates.size>0){let oe=$f(q.width,q.height,m.format,m.type);for(let He of m.layerUpdates){let ve=q.data.subarray(He*oe/q.data.BYTES_PER_ELEMENT,(He+1)*oe/q.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,He,q.width,q.height,1,fe,me,ve)}m.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,q.width,q.height,q.depth,fe,me,q.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,v,q.width,q.height,q.depth,0,fe,me,q.data);else if(m.isData3DTexture)le?(Ue&&t.texStorage3D(n.TEXTURE_3D,Fe,v,q.width,q.height,q.depth),Ee&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,q.width,q.height,q.depth,fe,me,q.data)):t.texImage3D(n.TEXTURE_3D,0,v,q.width,q.height,q.depth,0,fe,me,q.data);else if(m.isFramebufferTexture){if(Ue)if(le)t.texStorage2D(n.TEXTURE_2D,Fe,v,q.width,q.height);else{let oe=q.width,He=q.height;for(let ve=0;ve<Fe;ve++)t.texImage2D(n.TEXTURE_2D,ve,v,oe,He,0,fe,me,null),oe>>=1,He>>=1}}else if(m.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let oe=n.canvas;if(oe.getAttribute("content")!=="drawable"&&oe.setAttribute("content","drawable"),q.hasAttribute("drawable")||q.setAttribute("drawable",""),q.parentNode!==oe){oe.appendChild(q),p.add(m),oe.onpaint=We=>{let Ct=We.changedElements;for(let fi of p)Ct.includes(fi.image)&&(fi.needsUpdate=!0)},oe.requestPaint();return}let He;try{He=oe.getElementImageDefaultSize(q)}catch(We){if(We.name!=="InvalidStateError")throw We;oe.requestPaint();return}let ve=Math.ceil(He.width),Ce=Math.ceil(He.height);if(ve===0||Ce===0)return;(Ue||_.__width!==ve||_.__height!==Ce)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,ve,Ce,0,n.RGBA,n.UNSIGNED_BYTE,null),_.__width=ve,_.__height=Ce),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,q,{width:ve,height:Ce}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(re.length>0){if(le&&Ue){let oe=Be(re[0]);t.texStorage2D(n.TEXTURE_2D,Fe,v,oe.width,oe.height)}for(let oe=0,He=re.length;oe<He;oe++)j=re[oe],le?Ee&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,fe,me,j):t.texImage2D(n.TEXTURE_2D,oe,v,fe,me,j);m.generateMipmaps=!1}else if(le){if(Ue){let oe=Be(q);t.texStorage2D(n.TEXTURE_2D,Fe,v,oe.width,oe.height)}Ee&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,fe,me,q)}else t.texImage2D(n.TEXTURE_2D,0,v,fe,me,q);b(m)&&m.mipmapsAutoUpdate===!0&&E(N),ae.__version=te.version,m.onUpdate&&m.onUpdate(m)}_.__version=m.version}function Et(_,m,V){if(m.image.length!==6)return;let N=Ne(_,m),z=m.source;t.bindTexture(n.TEXTURE_CUBE_MAP,_.__webglTexture,n.TEXTURE0+V);let te=i.get(z);if(z.version!==te.__version||N===!0){t.activeTexture(n.TEXTURE0+V);let ae=ke.getPrimaries(ke.workingColorSpace),k=m.colorSpace===Ni?null:ke.getPrimaries(m.colorSpace),q=m.colorSpace===Ni||ae===k?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,m.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,m.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,q);let fe=m.isCompressedTexture||m.image[0].isCompressedTexture,me=m.image[0]&&m.image[0].isDataTexture,v=[];for(let Ce=0;Ce<6;Ce++)!fe&&!me?v[Ce]=T(m.image[Ce],!0,s.maxCubemapSize):v[Ce]=me?m.image[Ce].image:m.image[Ce],v[Ce]=_e(m,v[Ce]);let j=v[0],re=a.convert(m.format,m.colorSpace),le=a.convert(m.type),Ue=C(m.internalFormat,re,le,m.normalized,m.colorSpace),Ee=m.isVideoTexture!==!0,Fe=te.__version===void 0||N===!0,oe=z.dataReady,He=$(m,j);$e(n.TEXTURE_CUBE_MAP,m);let ve;if(m.isDepthTexture){if(Ue=l(m.format===_i,m.type),Fe)if(Ee)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ue,j.width,j.height);else for(let Ce=0;Ce<6;Ce++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Ue,j.width,j.height,0,re,le,null)}else if(fe){Ee&&Fe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,He,Ue,j.width,j.height);for(let Ce=0;Ce<6;Ce++){ve=v[Ce].mipmaps;for(let We=0;We<ve.length;We++){let Ct=ve[We];m.format!==oi?re!==null?Ee?oe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,We,0,0,Ct.width,Ct.height,re,Ct.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,We,Ue,Ct.width,Ct.height,0,Ct.data):Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ee?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,We,0,0,Ct.width,Ct.height,re,le,Ct.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,We,Ue,Ct.width,Ct.height,0,re,le,Ct.data)}}}else{if(ve=m.mipmaps,Ee&&Fe){ve.length>0&&He++;let Ce=Be(v[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,He,Ue,Ce.width,Ce.height)}for(let Ce=0;Ce<6;Ce++)if(me){Ee?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,v[Ce].width,v[Ce].height,re,le,v[Ce].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Ue,v[Ce].width,v[Ce].height,0,re,le,v[Ce].data);for(let We=0;We<ve.length;We++){let fi=ve[We].image[Ce].image;Ee?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,We+1,0,0,fi.width,fi.height,re,le,fi.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,We+1,Ue,fi.width,fi.height,0,re,le,fi.data)}}else{Ee?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,re,le,v[Ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Ue,re,le,v[Ce]);for(let We=0;We<ve.length;We++){let Ct=ve[We];Ee?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,We+1,0,0,re,le,Ct.image[Ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,We+1,Ue,re,le,Ct.image[Ce])}}}b(m)&&m.mipmapsAutoUpdate===!0&&E(n.TEXTURE_CUBE_MAP),te.__version=z.version,m.onUpdate&&m.onUpdate(m)}_.__version=m.version}function nt(_,m,V,N,z,te){let ae=a.convert(V.format,V.colorSpace),k=a.convert(V.type),q=C(V.internalFormat,ae,k,V.normalized,V.colorSpace),fe=i.get(m),me=i.get(V);if(me.__renderTarget=m,!fe.__hasExternalTextures){let v=Math.max(1,m.width>>te),j=Math.max(1,m.height>>te);z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?t.texImage3D(z,te,q,v,j,m.depth,0,ae,k,null):t.texImage2D(z,te,q,v,j,0,ae,k,null)}t.bindFramebuffer(n.FRAMEBUFFER,_),he(m)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,N,z,me.__webglTexture,0,rt(m)):(z===n.TEXTURE_2D||z>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&z<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,N,z,me.__webglTexture,te),t.bindFramebuffer(n.FRAMEBUFFER,null)}function St(_,m,V){if(n.bindRenderbuffer(n.RENDERBUFFER,_),m.depthBuffer){let N=m.depthTexture,z=N&&N.isDepthTexture?N.type:null,te=l(m.stencilBuffer,z),ae=m.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;he(m)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,rt(m),te,m.width,m.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,rt(m),te,m.width,m.height):n.renderbufferStorage(n.RENDERBUFFER,te,m.width,m.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,_)}else{let N=m.textures;for(let z=0;z<N.length;z++){let te=N[z],ae=a.convert(te.format,te.colorSpace),k=a.convert(te.type),q=C(te.internalFormat,ae,k,te.normalized,te.colorSpace);he(m)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,rt(m),q,m.width,m.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,rt(m),q,m.width,m.height):n.renderbufferStorage(n.RENDERBUFFER,q,m.width,m.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ut(_,m,V){let N=m.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,_),!(m.depthTexture&&m.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let z=i.get(m.depthTexture);z.__renderTarget=m;let te=N?m.depthTexture.image[0]:m.depthTexture.image;(!z.__webglTexture||te.width!==m.width||te.height!==m.height)&&(te.width=m.width,te.height=m.height,m.depthTexture.needsUpdate=!0),N?ie(m.depthTexture,0):se(m.depthTexture,0);let ae=z.__webglTexture,k=rt(m),q=N?n.TEXTURE_CUBE_MAP_POSITIVE_X+V:n.TEXTURE_2D,fe=m.depthTexture.format===_i?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(m.depthTexture.format===gi)he(m)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,q,ae,0,k):n.framebufferTexture2D(n.FRAMEBUFFER,fe,q,ae,0);else if(m.depthTexture.format===_i)he(m)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,q,ae,0,k):n.framebufferTexture2D(n.FRAMEBUFFER,fe,q,ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Bt(_){let m=i.get(_),V=_.isWebGLCubeRenderTarget===!0;if(m.__boundDepthTexture!==_.depthTexture){let N=_.depthTexture;if(m.__depthDisposeCallback&&m.__depthDisposeCallback(),N){let z=()=>{delete m.__boundDepthTexture,delete m.__depthDisposeCallback,N.removeEventListener("dispose",z)};N.addEventListener("dispose",z),m.__depthDisposeCallback=z}m.__boundDepthTexture=N}if(_.depthTexture&&!m.__autoAllocateDepthBuffer)if(V)for(let N=0;N<6;N++)Ut(m.__webglFramebuffer[N],_,N);else _.texture.mipmaps.length>0?Ut(m.__webglFramebuffer[0],_,0):Ut(m.__webglFramebuffer,_,0);else if(V){m.__webglDepthbuffer=[];for(let N=0;N<6;N++)if(t.bindFramebuffer(n.FRAMEBUFFER,m.__webglFramebuffer[N]),m.__webglDepthbuffer[N]===void 0)m.__webglDepthbuffer[N]=n.createRenderbuffer(),St(m.__webglDepthbuffer[N],_,!1);else{let z=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=m.__webglDepthbuffer[N];n.bindRenderbuffer(n.RENDERBUFFER,te),n.framebufferRenderbuffer(n.FRAMEBUFFER,z,n.RENDERBUFFER,te)}}else if(_.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,m.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,m.__webglFramebuffer),m.__webglDepthbuffer===void 0)m.__webglDepthbuffer=n.createRenderbuffer(),St(m.__webglDepthbuffer,_,!1);else{let z=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=m.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,te),n.framebufferRenderbuffer(n.FRAMEBUFFER,z,n.RENDERBUFFER,te)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ht(_,m,V){let N=i.get(_);m!==void 0&&nt(N.__webglFramebuffer,_,_.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&Bt(_)}function wt(_){let m=_.texture,V=i.get(_),N=i.get(m);_.addEventListener("dispose",y),x(_);let z=_.textures,te=_.isWebGLCubeRenderTarget===!0,ae=z.length>1;if(ae||(N.__webglTexture===void 0&&(N.__webglTexture=n.createTexture()),N.__version=m.version,r.memory.textures++),te){V.__webglFramebuffer=[];for(let k=0;k<6;k++)if(m.mipmaps.length>0){V.__webglFramebuffer[k]=[];for(let q=0;q<m.mipmaps.length;q++)V.__webglFramebuffer[k][q]=n.createFramebuffer()}else V.__webglFramebuffer[k]=n.createFramebuffer()}else{if(m.mipmaps.length>0){V.__webglFramebuffer=[];for(let k=0;k<m.mipmaps.length;k++)V.__webglFramebuffer[k]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(ae)for(let k=0,q=z.length;k<q;k++){let fe=i.get(z[k]);fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture(),r.memory.textures++)}if(_.samples>0&&he(_)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let k=0;k<z.length;k++){let q=z[k];V.__webglColorRenderbuffer[k]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[k]);let fe=a.convert(q.format,q.colorSpace),me=a.convert(q.type),v=C(q.internalFormat,fe,me,q.normalized,q.colorSpace,_.isXRRenderTarget===!0),j=rt(_);n.renderbufferStorageMultisample(n.RENDERBUFFER,j,v,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+k,n.RENDERBUFFER,V.__webglColorRenderbuffer[k])}n.bindRenderbuffer(n.RENDERBUFFER,null),_.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),St(V.__webglDepthRenderbuffer,_,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(te){t.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture),$e(n.TEXTURE_CUBE_MAP,m);for(let k=0;k<6;k++)if(m.mipmaps.length>0)for(let q=0;q<m.mipmaps.length;q++)nt(V.__webglFramebuffer[k][q],_,m,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+k,q);else nt(V.__webglFramebuffer[k],_,m,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+k,0);b(m)?E(n.TEXTURE_CUBE_MAP):m.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,m.mipmaps.length-1),t.unbindTexture()}else if(ae){for(let k=0,q=z.length;k<q;k++){let fe=z[k],me=i.get(fe),v=n.TEXTURE_2D;(_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(v=_.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(v,me.__webglTexture),$e(v,fe),nt(V.__webglFramebuffer,_,fe,n.COLOR_ATTACHMENT0+k,v,0),b(fe)&&E(v)}t.unbindTexture()}else{let k=n.TEXTURE_2D;if((_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(k=_.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(k,N.__webglTexture),$e(k,m),m.mipmaps.length>0)for(let q=0;q<m.mipmaps.length;q++)nt(V.__webglFramebuffer[q],_,m,n.COLOR_ATTACHMENT0,k,q);else nt(V.__webglFramebuffer,_,m,n.COLOR_ATTACHMENT0,k,0);b(m)?E(k):m.mipmaps.length>0&&n.texParameteri(k,n.TEXTURE_MAX_LEVEL,m.mipmaps.length-1),t.unbindTexture()}_.depthBuffer&&Bt(_)}function F(_){let m=_.textures;for(let V=0,N=m.length;V<N;V++){let z=m[V];if(b(z)&&z.mipmapsAutoUpdate===!0){let te=P(_),ae=i.get(z).__webglTexture;t.bindTexture(te,ae),E(te),t.unbindTexture()}}}let mt=[];function tt(_){if(_.samples>0){if(he(_)===!1){let m=_.textures,V=_.width,N=_.height,z=n.COLOR_BUFFER_BIT,te=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=i.get(_),k=m.length>1;if(k)for(let fe=0;fe<m.length;fe++)t.bindFramebuffer(n.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ae.__webglMultisampledFramebuffer),_.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ae.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let fe=0;fe<m.length;fe++){if(_.resolveDepthBuffer&&(_.depthBuffer&&(z|=n.DEPTH_BUFFER_BIT),_.stencilBuffer&&_.resolveStencilBuffer&&(z|=n.STENCIL_BUFFER_BIT)),k){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ae.__webglColorRenderbuffer[fe]);let me=i.get(m[fe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,me,0)}n.blitFramebuffer(0,0,V,N,0,0,V,N,z,n.NEAREST),f===!0&&(mt.length=0,mt.push(n.COLOR_ATTACHMENT0+fe),_.depthBuffer&&_.storeMultisampledDepthBuffer===!1&&mt.push(te),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,mt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),k)for(let fe=0;fe<m.length;fe++){t.bindFramebuffer(n.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,ae.__webglColorRenderbuffer[fe]);let me=i.get(m[fe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,me,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ae.__webglMultisampledFramebuffer)}else if(_.depthBuffer&&_.storeMultisampledDepthBuffer===!1&&f){let m=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[m])}}}function rt(_){return Math.min(s.maxSamples,_.samples)}function he(_){let m=i.get(_);return _.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&m.__useRenderToTexture!==!1}function ft(_){let m=r.render.frame;d.get(_)!==m&&(d.set(_,m),_.update())}function _e(_,m){let V=_.colorSpace,N=_.format,z=_.type;return _.isCompressedTexture===!0||_.isVideoTexture===!0||V!==Cs&&V!==Ni&&(ke.getTransfer(V)===st?(N!==oi||z!==zt)&&Re("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Oe("WebGLTextures: Unsupported texture color space:",V)),m}function Be(_){return typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement?(c.width=_.naturalWidth||_.width,c.height=_.naturalHeight||_.height):typeof VideoFrame<"u"&&_ instanceof VideoFrame?(c.width=_.displayWidth,c.height=_.displayHeight):(c.width=_.width,c.height=_.height),c}this.allocateTextureUnit=de,this.resetTextureUnits=ee,this.getTextureUnits=K,this.setTextureUnits=ne,this.setTexture2D=se,this.setTexture2DArray=ce,this.setTexture3D=De,this.setTextureCube=ie,this.rebindTextures=Ht,this.setupRenderTarget=wt,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=he,this.dispose=L}function ZU(n,e){function t(i,s=Ni){let a,r=ke.getTransfer(s);if(i===zt)return n.UNSIGNED_BYTE;if(i===Ur)return n.UNSIGNED_SHORT_4_4_4_4;if(i===pr)return n.UNSIGNED_SHORT_5_5_5_1;if(i===df)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===uf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===lf)return n.BYTE;if(i===hf)return n.SHORT;if(i===is)return n.UNSIGNED_SHORT;if(i===ur)return n.INT;if(i===Di)return n.UNSIGNED_INT;if(i===Yt)return n.FLOAT;if(i===Ei)return n.HALF_FLOAT;if(i===Uf)return n.ALPHA;if(i===pf)return n.RGB;if(i===oi)return n.RGBA;if(i===gi)return n.DEPTH_COMPONENT;if(i===_i)return n.DEPTH_STENCIL;if(i===wr)return n.RED;if(i===Dr)return n.RED_INTEGER;if(i===tn)return n.RG;if(i===Er)return n.RG_INTEGER;if(i===Cr)return n.RGBA_INTEGER;if(i===zs||i===Ys||i===Js||i===qs)if(r===st)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===zs)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ys)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Js)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===qs)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===zs)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ys)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Js)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===qs)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Pr||i===Tr||i===mr||i===gr)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Pr)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Tr)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===mr)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===gr)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ar||i===$r||i===_r||i===br||i===Sr||i===ks||i===xr)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Ar||i===$r)return r===st?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===_r)return r===st?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===br)return a.COMPRESSED_R11_EAC;if(i===Sr)return a.COMPRESSED_SIGNED_R11_EAC;if(i===ks)return a.COMPRESSED_RG11_EAC;if(i===xr)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===vr||i===Br||i===Mr||i===Rr||i===yr||i===Fr||i===Or||i===Ir||i===Vr||i===Qr||i===Lr||i===Nr||i===Hr||i===Gr)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===vr)return r===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Br)return r===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Mr)return r===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Rr)return r===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===yr)return r===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Fr)return r===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Or)return r===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ir)return r===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Vr)return r===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Qr)return r===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Lr)return r===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Nr)return r===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Hr)return r===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Gr)return r===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Wr||i===Xr||i===zr)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===Wr)return r===st?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Xr)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===zr)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Yr||i===Jr||i===Zs||i===qr)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===Yr)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Jr)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Zs)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===qr)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===$n?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var KU=`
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

}`,Ff=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ys(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new $t({vertexShader:KU,fragmentShader:jU,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vt(new Ii(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Of=class extends Ai{constructor(e,t){super();let i=this,s=null,a=1,r=null,o="local-floor",f=1,c=null,d=null,p=null,U=null,w=null,D=null,g=typeof XRWebGLBinding<"u",u=new Ff,h={},T=t.getContextAttributes(),b=null,E=null,P=[],C=[],l=new Ie,$=null,x=null,S=new Qt;S.viewport=new Ke;let B=new Qt;B.viewport=new Ke;let y=[S,B],M=new hr,O=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let se=P[Q];return se===void 0&&(se=new Jn,P[Q]=se),se.getTargetRaySpace()},this.getControllerGrip=function(Q){let se=P[Q];return se===void 0&&(se=new Jn,P[Q]=se),se.getGripSpace()},this.getHand=function(Q){let se=P[Q];return se===void 0&&(se=new Jn,P[Q]=se),se.getHandSpace()};function X(Q){let se=C.indexOf(Q.inputSource);if(se===-1)return;let ce=P[se];ce!==void 0&&(ce.update(Q.inputSource,Q.frame,c||r),ce.dispatchEvent({type:Q.type,data:Q.inputSource}))}function I(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",Z);for(let Q=0;Q<P.length;Q++){let se=C[Q];se!==null&&(C[Q]=null,P[Q].disconnect(se))}O=null,L=null,u.reset();for(let Q in h)delete h[Q];if(e.setRenderTarget(b),w=null,U=null,p=null,s=null,E=null,de.stop(),i.isPresenting=!1,e.setPixelRatio($),e.setSize(l.width,l.height,!1),x!==null){let Q=x.camera;Q.fov=x.fov,Q.zoom=x.zoom,Q.updateProjectionMatrix(),x=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){a=Q,i.isPresenting===!0&&Re("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,i.isPresenting===!0&&Re("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return U!==null?U:w},this.getBinding=function(){return p===null&&g&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return D},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",I),s.addEventListener("inputsourceschange",Z),T.xrCompatible!==!0&&await t.makeXRCompatible(),$=e.getPixelRatio(),e.getSize(l),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,De=null,ie=null;T.depth&&(ie=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=T.stencil?_i:gi,De=T.stencil?$n:Di);let ge={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:a};p=this.getBinding(),U=p.createProjectionLayer(ge),s.updateRenderState({layers:[U]}),e.setPixelRatio(1),e.setSize(U.textureWidth,U.textureHeight,!1),E=new kt(U.textureWidth,U.textureHeight,{format:oi,type:zt,depthTexture:new Oi(U.textureWidth,U.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:U.ignoreDepthValues===!1,resolveStencilBuffer:U.ignoreDepthValues===!1,storeMultisampledDepthBuffer:U.ignoreDepthValues===!1,storeMultisampledStencilBuffer:U.ignoreDepthValues===!1})}else{let ce={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:a};w=new XRWebGLLayer(s,t,ce),s.updateRenderState({baseLayer:w}),e.setPixelRatio(1),e.setSize(w.framebufferWidth,w.framebufferHeight,!1),E=new kt(w.framebufferWidth,w.framebufferHeight,{format:oi,type:zt,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:w.ignoreDepthValues===!1,resolveStencilBuffer:w.ignoreDepthValues===!1,storeMultisampledDepthBuffer:w.ignoreDepthValues===!1,storeMultisampledStencilBuffer:w.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(f),c=null,r=await s.requestReferenceSpace(o),de.setContext(s),de.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return u.getDepthTexture()};function Z(Q){for(let se=0;se<Q.removed.length;se++){let ce=Q.removed[se],De=C.indexOf(ce);De>=0&&(C[De]=null,P[De].disconnect(ce))}for(let se=0;se<Q.added.length;se++){let ce=Q.added[se],De=C.indexOf(ce);if(De===-1){for(let ge=0;ge<P.length;ge++)if(ge>=C.length){C.push(ce),De=ge;break}else if(C[ge]===null){C[ge]=ce,De=ge;break}if(De===-1)break}let ie=P[De];ie&&ie.connect(ce)}}function Y(Q,se){se===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(se.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let se=Q.near,ce=Q.far;u.texture!==null&&(u.depthNear>0&&(se=u.depthNear),u.depthFar>0&&(ce=u.depthFar)),M.near=B.near=S.near=se,M.far=B.far=S.far=ce,(O!==M.near||L!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),O=M.near,L=M.far),M.layers.mask=Q.layers.mask|6,S.layers.mask=M.layers.mask&-5,B.layers.mask=M.layers.mask&-3;let De=Q.parent,ie=M.cameras;Y(M,De);for(let ge=0;ge<ie.length;ge++)Y(ie[ge],De);M.projectionMatrix.copy(S.projectionMatrix),M.projectionMatrixInverse.copy(S.projectionMatrixInverse),x===null&&Q.isPerspectiveCamera&&(x={camera:Q,fov:Q.fov,zoom:Q.zoom}),ee(Q,M,De)};function ee(Q,se,ce){ce===null?Q.matrix.copy(se.matrixWorld):(Q.matrix.copy(ce.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(se.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(se.projectionMatrix),Q.projectionMatrixInverse.copy(se.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=za*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(U===null&&w===null))return f},this.setFoveation=function(Q){f=Q,U!==null&&(U.fixedFoveation=Q),w!==null&&w.fixedFoveation!==void 0&&(w.fixedFoveation=Q)},this.hasDepthSensing=function(){return u.texture!==null},this.getDepthSensingMesh=function(){return u.getMesh(M)},this.getCameraTexture=function(Q){return h[Q]};let K=null;function ne(Q,se){if(d=se.getViewerPose(c||r),D=se,d!==null){let ce=d.views;w!==null&&(e.setRenderTargetFramebuffer(E,w.framebuffer),e.setRenderTarget(E));let De=!1;ce.length!==M.cameras.length&&(M.cameras.length=0,De=!0);for(let ue=0;ue<ce.length;ue++){let $e=ce[ue],Ne=null;if(w!==null)Ne=w.getViewport($e);else{let Ge=p.getViewSubImage(U,$e);Ne=Ge.viewport,ue===0&&(e.setRenderTargetTextures(E,Ge.colorTexture,Ge.depthStencilTexture),e.setRenderTarget(E))}let Ae=y[ue];Ae===void 0&&(Ae=new Qt,Ae.layers.enable(ue),Ae.viewport=new Ke,y[ue]=Ae),Ae.matrix.fromArray($e.transform.matrix),Ae.matrix.decompose(Ae.position,Ae.quaternion,Ae.scale),Ae.projectionMatrix.fromArray($e.projectionMatrix),Ae.projectionMatrixInverse.copy(Ae.projectionMatrix).invert(),Ae.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),ue===0&&(M.matrix.copy(Ae.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),De===!0&&M.cameras.push(Ae)}let ie=s.enabledFeatures;if(ie&&ie.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){p=i.getBinding();let ue=p.getDepthInformation(ce[0]);ue&&ue.isValid&&ue.texture&&u.init(ue,s.renderState)}if(ie&&ie.includes("camera-access")&&g){e.state.unbindTexture(),p=i.getBinding();for(let ue=0;ue<ce.length;ue++){let $e=ce[ue].camera;if($e){let Ne=h[$e];Ne||(Ne=new ys,h[$e]=Ne);let Ae=p.getCameraImage($e);Ne.sourceTexture=Ae}}}}for(let ce=0;ce<P.length;ce++){let De=C[ce],ie=P[ce];De!==null&&ie!==void 0&&ie.update(De,se,c||r)}K&&K(Q,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),D=null}let de=new q3;de.setAnimationLoop(ne),this.setAnimationLoop=function(Q){K=Q},this.dispose=function(){}}},ep=new Le,ac=new Qe;ac.set(-1,0,0,0,1,0,0,0,1);function tp(n,e){function t(u,h){u.matrixAutoUpdate===!0&&u.updateMatrix(),h.value.copy(u.matrix)}function i(u,h){h.color.getRGB(u.fogColor.value,mf(n)),h.isFog?(u.fogNear.value=h.near,u.fogFar.value=h.far):h.isFogExp2&&(u.fogDensity.value=h.density)}function s(u,h,T,b,E){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?a(u,h):h.isMeshLambertMaterial?(a(u,h),h.envMap&&(u.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(a(u,h),p(u,h)):h.isMeshPhongMaterial?(a(u,h),d(u,h),h.envMap&&(u.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(a(u,h),U(u,h),h.isMeshPhysicalMaterial&&w(u,h,E)):h.isMeshMatcapMaterial?(a(u,h),D(u,h)):h.isMeshDepthMaterial?a(u,h):h.isMeshDistanceMaterial?(a(u,h),g(u,h)):h.isMeshNormalMaterial?a(u,h):h.isLineBasicMaterial?(r(u,h),h.isLineDashedMaterial&&o(u,h)):h.isPointsMaterial?f(u,h,T,b):h.isSpriteMaterial?c(u,h):h.isShadowMaterial?(u.color.value.copy(h.color),u.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function a(u,h){u.opacity.value=h.opacity,h.color&&u.diffuse.value.copy(h.color),h.emissive&&u.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(u.map.value=h.map,t(h.map,u.mapTransform)),h.alphaMap&&(u.alphaMap.value=h.alphaMap,t(h.alphaMap,u.alphaMapTransform)),h.bumpMap&&(u.bumpMap.value=h.bumpMap,t(h.bumpMap,u.bumpMapTransform),u.bumpScale.value=h.bumpScale,h.side===Wt&&(u.bumpScale.value*=-1)),h.normalMap&&(u.normalMap.value=h.normalMap,t(h.normalMap,u.normalMapTransform),u.normalScale.value.copy(h.normalScale),h.side===Wt&&u.normalScale.value.negate()),h.displacementMap&&(u.displacementMap.value=h.displacementMap,t(h.displacementMap,u.displacementMapTransform),u.displacementScale.value=h.displacementScale,u.displacementBias.value=h.displacementBias),h.emissiveMap&&(u.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,u.emissiveMapTransform)),h.specularMap&&(u.specularMap.value=h.specularMap,t(h.specularMap,u.specularMapTransform)),h.alphaTest>0&&(u.alphaTest.value=h.alphaTest);let T=e.get(h),b=T.envMap,E=T.envMapRotation;b&&(u.envMap.value=b,u.envMapRotation.value.setFromMatrix4(ep.makeRotationFromEuler(E)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&u.envMapRotation.value.premultiply(ac),u.reflectivity.value=h.reflectivity,u.ior.value=h.ior,u.refractionRatio.value=h.refractionRatio),h.lightMap&&(u.lightMap.value=h.lightMap,u.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,u.lightMapTransform)),h.aoMap&&(u.aoMap.value=h.aoMap,u.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,u.aoMapTransform))}function r(u,h){u.diffuse.value.copy(h.color),u.opacity.value=h.opacity,h.map&&(u.map.value=h.map,t(h.map,u.mapTransform))}function o(u,h){u.dashSize.value=h.dashSize,u.totalSize.value=h.dashSize+h.gapSize,u.scale.value=h.scale}function f(u,h,T,b){u.diffuse.value.copy(h.color),u.opacity.value=h.opacity,u.size.value=h.size*T,u.scale.value=b*.5,h.map&&(u.map.value=h.map,t(h.map,u.uvTransform)),h.alphaMap&&(u.alphaMap.value=h.alphaMap,t(h.alphaMap,u.alphaMapTransform)),h.alphaTest>0&&(u.alphaTest.value=h.alphaTest)}function c(u,h){u.diffuse.value.copy(h.color),u.opacity.value=h.opacity,u.rotation.value=h.rotation,h.map&&(u.map.value=h.map,t(h.map,u.mapTransform)),h.alphaMap&&(u.alphaMap.value=h.alphaMap,t(h.alphaMap,u.alphaMapTransform)),h.alphaTest>0&&(u.alphaTest.value=h.alphaTest)}function d(u,h){u.specular.value.copy(h.specular),u.shininess.value=Math.max(h.shininess,1e-4)}function p(u,h){h.gradientMap&&(u.gradientMap.value=h.gradientMap)}function U(u,h){u.metalness.value=h.metalness,h.metalnessMap&&(u.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,u.metalnessMapTransform)),u.roughness.value=h.roughness,h.roughnessMap&&(u.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,u.roughnessMapTransform)),h.envMap&&(u.envMapIntensity.value=h.envMapIntensity)}function w(u,h,T){u.ior.value=h.ior,h.diffuseRoughness>0&&(u.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(u.diffuseRoughnessMap.value=h.diffuseRoughnessMap,t(h.diffuseRoughnessMap,u.diffuseRoughnessMapTransform))),h.sheen>0&&(u.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),u.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(u.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,u.sheenColorMapTransform)),h.sheenRoughnessMap&&(u.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,u.sheenRoughnessMapTransform))),h.clearcoat>0&&(u.clearcoat.value=h.clearcoat,u.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(u.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,u.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(u.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Wt&&u.clearcoatNormalScale.value.negate())),h.dispersion>0&&(u.dispersion.value=h.dispersion),h.retroreflectivity>0&&(u.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(u.iridescence.value=h.iridescence,u.iridescenceIOR.value=h.iridescenceIOR,u.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,u.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(u.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,u.iridescenceMapTransform)),h.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),h.transmission>0&&(u.transmission.value=h.transmission,u.transmissionSamplerMap.value=T.texture,u.transmissionSamplerSize.value.set(T.width,T.height),h.transmissionMap&&(u.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,u.transmissionMapTransform)),u.thickness.value=h.thickness,h.thicknessMap&&(u.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=h.attenuationDistance,u.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(u.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(u.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=h.specularIntensity,u.specularColor.value.copy(h.specularColor),h.specularColorMap&&(u.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,u.specularColorMapTransform)),h.specularIntensityMap&&(u.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,u.specularIntensityMapTransform))}function D(u,h){h.matcap&&(u.matcap.value=h.matcap)}function g(u,h){let T=e.get(h).light;u.referencePosition.value.setFromMatrixPosition(T.matrixWorld),u.nearDistance.value=T.shadow.camera.near,u.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ip(n,e,t,i){let s={},a={};function r(T,b){let E=b.program;i.uniformBlockBinding(T,E,s[T.id])}function o(T,b){let E=s[T.id];E===void 0&&(D(T),E=f(T),s[T.id]=E,T.addEventListener("dispose",u));let P=b.program;i.updateUBOMapping(T,P);let C=e.render.frame;a[T.id]!==C&&(c(T),a[T.id]=C)}function f(T){let b=n.createBuffer(),E=T.__size,P=T.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,E,P),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function c(T){let b=s[T.id],E=T.uniforms,P=T.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let C=0,l=E.length;C<l;C++){let $=E[C];if(Array.isArray($))for(let x=0,S=$.length;x<S;x++)d($[x],C,x,P);else d($,C,0,P)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(T,b,E,P){if(U(T,b,E,P)===!0){let C=T.__offset,l=T.value;if(Array.isArray(l)){let $=0;for(let x=0;x<l.length;x++){let S=l[x],B=g(S,!0);p(S,T.__data,$),$+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else p(l,T.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,C,T.__data)}}function p(T,b,E){typeof T=="number"||typeof T=="boolean"?b[E]=T:T.isMatrix3?(b[E]=T.elements[0],b[E+1]=T.elements[1],b[E+2]=T.elements[2],b[E+3]=0,b[E+4]=T.elements[3],b[E+5]=T.elements[4],b[E+6]=T.elements[5],b[E+7]=0,b[E+8]=T.elements[6],b[E+9]=T.elements[7],b[E+10]=T.elements[8],b[E+11]=0):ArrayBuffer.isView(T)?b.set(T.subarray(0,b.length-E),E):T.toArray(b,E)}function U(T,b,E,P){let C=T.value,l=b+"_"+E;if(Array.isArray(C)){P[l]===void 0&&(P[l]=[]);let $=P[l],x=!1;for(let S=0;S<C.length;S++)w(C[S],$,S)===!0&&(x=!0);return x}return w(C,P,l)}function w(T,b,E){if(b[E]===void 0)return typeof T=="number"||typeof T=="boolean"?b[E]=T:ArrayBuffer.isView(T)?b[E]=T.slice():b[E]=T.clone(),!0;{let P=b[E];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return b[E]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(P.equals(T)===!1)return P.copy(T),!0}}return!1}function D(T){let b=T.uniforms,E=0,P=16;for(let l=0,$=b.length;l<$;l++){let x=Array.isArray(b[l])?b[l]:[b[l]];for(let S=0,B=x.length;S<B;S++){let y=x[S],M=Array.isArray(y.value)?y.value:[y.value],O=Array.isArray(b[l])||Array.isArray(y.value),L=E;for(let I=0,Z=M.length;I<Z;I++){let Y=M[I],ee=g(Y,O),K=E%P,ne=K%ee.boundary,de=K+ne;E+=ne,de!==0&&P-de<ee.storage&&(E+=P-de),I===0&&(L=E),E+=ee.storage}let X=y.type==="int"?Int32Array:y.type==="uint"?Uint32Array:Float32Array;y.__data=new X((E-L)/Float32Array.BYTES_PER_ELEMENT),y.__offset=L}}let C=E%P;return C>0&&(E+=P-C),T.__size=E,T.__cache={},this}function g(T,b){let E={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(E.boundary=4,E.storage=4):T.isVector2?(E.boundary=8,E.storage=8):T.isVector3||T.isColor?(E.boundary=16,E.storage=12):T.isVector4?(E.boundary=16,E.storage=16):T.isMatrix3?(E.boundary=16,E.storage=48):T.isMatrix4?(E.boundary=16,E.storage=64):T.isTexture?Re("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(E.boundary=16,E.storage=T.byteLength):Re("WebGLRenderer: Unsupported uniform value type.",T),b===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function u(T){let b=T.target;b.removeEventListener("dispose",u),n.deleteBuffer(s[b.id]),delete s[b.id],delete a[b.id]}function h(){for(let T in s)n.deleteBuffer(s[T]);s={},a={}}return{bind:r,update:o,dispose:h}}var np=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),bi=null;function sp(){return bi===null&&(bi=new Zn(np,16,16,tn,Ei),bi.name="DFG_LUT",bi.minFilter=At,bi.magFilter=At,bi.wrapS=ni,bi.wrapT=ni,bi.generateMipmaps=!1,bi.needsUpdate=!0),bi}var no=class{constructor(e={}){let{canvas:t=P3(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:U=!1,outputBufferType:w=zt}=e;this.isWebGLRenderer=!0;let D;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");D=i.getContextAttributes().alpha}else D=r;let g=w,u=new Set([Cr,Er,Dr]),h=new Set([zt,Di,is,$n,Ur,pr]),T=new Uint32Array(4),b=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},P=null,C=null,l=[],$=[],x=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,B=!1,y=null,M=null,O=null,L=null;this._outputColorSpace=Mt;let X=0,I=0,Z=null,Y=-1,ee=null,K=new Ke,ne=new Ke,de=null,Q=new ye(0),se=0,ce=t.width,De=t.height,ie=1,ge=null,ze=null,ue=new Ke(0,0,ce,De),$e=new Ke(0,0,ce,De),Ne=!1,Ae=new Ji,Ge=new ka,Je=!1,Et=!1,nt=new Le,St=new G,Ut=new Ke,Bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ht=!1;function wt(){return Z===null?ie:1}let F=i;function mt(A,R){return t.getContext(A,R)}let tt,rt,he,ft,_e,Be,_,m,V,N,z,te,ae,k,q,fe,me,v,j,re,le,Ue,Ee;try{let A={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:f,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",He,!1),t.addEventListener("webglcontextrestored",ve,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),F===null){let R="webgl2";if(F=mt(R,A),F===null)throw mt(R)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Fe()}catch(A){throw t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",ve,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),Oe("WebGLRenderer: "+A.message),A}function Fe(){tt=new pu(F),tt.init(),le=new ZU(F,tt),rt=new su(F,tt,e,le),he=new qU(F,tt),rt.reversedDepthBuffer&&U&&he.buffers.depth.setReversed(!0),M=F.createFramebuffer(),O=F.createFramebuffer(),L=F.createFramebuffer(),ft=new Eu(F),_e=new FU,Be=new kU(F,tt,he,_e,rt,le,ft),_=new Uu(S),m=new Dl(F),Ue=new iu(F,m),V=new wu(F,m,ft,Ue),N=new Pu(F,V,m,Ue,ft),v=new Cu(F,rt,Be),q=new au(_e),z=new yU(S,_,tt,rt,Ue,q),te=new tp(S,_e),ae=new IU,k=new GU(tt),me=new tu(S,_,he,N,D,f),fe=new JU(S,N,rt),Ee=new ip(F,ft,rt,he),j=new nu(F,tt,ft),re=new Du(F,tt,ft),ft.programs=z.programs,S.capabilities=rt,S.extensions=tt,S.properties=_e,S.renderLists=ae,S.shadowMap=fe,S.state=he,S.info=ft}g!==zt&&(x=new mu(g,t.width,t.height,o,s,a));let oe=new Of(S,F);this.xr=oe,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let A=tt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=tt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(A){A===void 0||A===ie||(ie=A,this.setSize(ce,De,!1))},this.getSize=function(A){return A.set(ce,De)},this.setSize=function(A,R,J=!0){if(oe.isPresenting){Re("WebGLRenderer: Can't change size while VR device is presenting.");return}ce=A,De=R,t.width=Math.floor(A*ie),t.height=Math.floor(R*ie),J===!0&&(t.style.width=A+"px",t.style.height=R+"px"),x!==null&&x.setSize(t.width,t.height),this.setViewport(0,0,A,R)},this.getDrawingBufferSize=function(A){return A.set(ce*ie,De*ie).floor()},this.setDrawingBufferSize=function(A,R,J){ce=A,De=R,ie=J,t.width=Math.floor(A*J),t.height=Math.floor(R*J),x!==null&&x.setSize(t.width,t.height),this.setViewport(0,0,A,R)},this.setEffects=function(A){if(g===zt){Oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let R=0;R<A.length;R++)if(A[R].isOutputPass===!0){Re("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}x.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(K)},this.getViewport=function(A){return A.copy(ue)},this.setViewport=function(A,R,J,H){A.isVector4?ue.set(A.x,A.y,A.z,A.w):ue.set(A,R,J,H),he.viewport(K.copy(ue).multiplyScalar(wt()).round())},this.getScissor=function(A){return A.copy($e)},this.setScissor=function(A,R,J,H){A.isVector4?$e.set(A.x,A.y,A.z,A.w):$e.set(A,R,J,H),he.scissor(ne.copy($e).multiplyScalar(wt()).round())},this.getScissorTest=function(){return Ne},this.setScissorTest=function(A){he.setScissorTest(Ne=A)},this.setOpaqueSort=function(A){ge=A},this.setTransparentSort=function(A){ze=A},this.getClearColor=function(A){return A.copy(me.getClearColor())},this.setClearColor=function(){me.setClearColor(...arguments)},this.getClearAlpha=function(){return me.getClearAlpha()},this.setClearAlpha=function(){me.setClearAlpha(...arguments)},this.clear=function(A=!0,R=!0,J=!0){let H=0;if(A){let W=!1;if(Z!==null){let pe=Z.texture.format;W=u.has(pe)}if(W){let pe=Z.texture.type,be=h.has(pe),we=me.getClearColor(),Te=me.getClearAlpha(),Me=we.r,Ve=we.g,qe=we.b;be?(T[0]=Me,T[1]=Ve,T[2]=qe,T[3]=Te,F.clearBufferuiv(F.COLOR,0,T)):(b[0]=Me,b[1]=Ve,b[2]=qe,b[3]=Te,F.clearBufferiv(F.COLOR,0,b))}else H|=F.COLOR_BUFFER_BIT}R&&(H|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(H|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&F.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),y=A},this.dispose=function(){t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",ve,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),x!==null&&x.dispose(),me.dispose(),ae.dispose(),k.dispose(),Be.dispose(),_e.dispose(),_.dispose(),N.dispose(),V.dispose(),Ue.dispose(),Ee.dispose(),z.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",Hf),oe.removeEventListener("sessionend",Gf),an.stop()};function He(A){A.preventDefault(),Pf("WebGLRenderer: Context Lost."),B=!0}function ve(){Pf("WebGLRenderer: Context Restored."),B=!1;let A=ft.autoReset,R=fe.enabled,J=fe.autoUpdate,H=fe.needsUpdate,W=fe.type;Fe(),ft.autoReset=A,fe.enabled=R,fe.autoUpdate=J,fe.needsUpdate=H,fe.type=W}function Ce(A){Oe("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function We(A){let R=A.target;R.removeEventListener("dispose",We),Ct(R)}function Ct(A){fi(A),_e.remove(A)}function fi(A){let R=_e.get(A).programs;R!==void 0&&(R.forEach(function(J){z.releaseProgram(J)}),(A.isShaderMaterial||A.isNodeMaterial)&&z.releaseShaderCache(A))}this.renderBufferDirect=function(A,R,J,H,W,pe){R===null&&(R=Bt);let be=W.isMesh&&W.matrixWorld.determinantAffine()<0,we=_c(A,R,J,H,W);he.setMaterial(H,be);let Te=J.index,Me=1;if(H.wireframe===!0){if(Te=V.getWireframeAttribute(J),Te===void 0)return;Me=2}let Ve=J.drawRange,qe=J.attributes.position,xe=Ve.start*Me,Ye=(Ve.start+Ve.count)*Me;pe!==null&&(xe=Math.max(xe,pe.start*Me),Ye=Math.min(Ye,(pe.start+pe.count)*Me)),Te!==null?(xe=Math.max(xe,0),Ye=Math.min(Ye,Te.count)):qe!=null&&(xe=Math.max(xe,0),Ye=Math.min(Ye,qe.count));let pt=Ye-xe;if(pt<0||pt===1/0)return;Ue.setup(W,H,we,J,Te);let ct,ot=j;if(Te!==null&&(ct=m.get(Te),ot=re,ot.setIndex(ct)),W.isMesh)H.wireframe===!0?(he.setLineWidth(H.wireframeLinewidth*wt()),ot.setMode(F.LINES)):ot.setMode(F.TRIANGLES);else if(W.isLine){let Ft=H.linewidth;Ft===void 0&&(Ft=1),he.setLineWidth(Ft*wt()),W.isLineSegments?ot.setMode(F.LINES):W.isLineLoop?ot.setMode(F.LINE_LOOP):ot.setMode(F.LINE_STRIP)}else W.isPoints?ot.setMode(F.POINTS):W.isSprite&&ot.setMode(F.TRIANGLES);if(W.isBatchedMesh)if(tt.get("WEBGL_multi_draw"))ot.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Ft=W._multiDrawStarts,Se=W._multiDrawCounts,Gt=W._multiDrawCount,it=Te?m.get(Te).bytesPerElement:1,rn=_e.get(H).currentProgram.getUniforms();for(let Ot=0;Ot<Gt;Ot++)rn.setValue(F,"_gl_DrawID",Ot),ot.render(Ft[Ot]/it,Se[Ot])}else if(W.isInstancedMesh)ot.renderInstances(xe,pt,W.count);else if(J.isInstancedBufferGeometry){let Ft=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Se=Math.min(J.instanceCount,Ft);ot.renderInstances(xe,pt,Se)}else ot.render(xe,pt)};function Nf(A,R,J,H){y!==null&&A.isNodeMaterial&&y.setObject(H,A),Je===!0&&q.setState(A,J,!1),A.transparent===!0&&A.side===Xt&&A.forceSinglePass===!1?(A.side=Wt,A.needsUpdate=!0,cs(A,R,H),A.side=ji,A.needsUpdate=!0,cs(A,R,H),A.side=Xt):cs(A,R,H)}this.compile=function(A,R,J=null){J===null&&(J=A),y!==null&&y.renderStart(A,R,J),C=k.get(J),C.init(R),$.push(C),J.traverseVisible(function(W){W.isLight&&W.layers.test(R.layers)&&(C.pushLight(W),W.castShadow&&C.pushShadow(W))}),A!==J&&A.traverseVisible(function(W){W.isLight&&W.layers.test(R.layers)&&(C.pushLight(W),W.castShadow&&C.pushShadow(W))}),C.setupLights(),y!==null&&y.updateLights(C.state.lightsArray),Et=this.localClippingEnabled,Je=q.init(this.clippingPlanes,Et),Je===!0&&q.setGlobalState(this.clippingPlanes,R),y!==null&&fe.render(C.state.shadowsArray,J,R);let H=new Set;return A.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let pe=W.material;if(pe)if(Array.isArray(pe))for(let be=0;be<pe.length;be++){let we=pe[be];Nf(we,J,R,W),H.add(we)}else Nf(pe,J,R,W),H.add(pe)}),C=$.pop(),y!==null&&y.renderEnd(),H},this.compileAsync=function(A,R,J=null){let H=this.compile(A,R,J);return new Promise(W=>{function pe(){if(H.forEach(function(be){let Te=_e.get(be).currentProgram;(Te===void 0||Te.isReady())&&H.delete(be)}),H.size===0){W(A);return}setTimeout(pe,10)}tt.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let co=null;function Ac(A){co&&co(A)}function Hf(){an.stop()}function Gf(){an.start()}let an=new q3;an.setAnimationLoop(Ac),typeof self<"u"&&an.setContext(self),this.setAnimationLoop=function(A){co=A,oe.setAnimationLoop(A),A===null?an.stop():an.start()},oe.addEventListener("sessionstart",Hf),oe.addEventListener("sessionend",Gf),this.render=function(A,R){if(R!==void 0&&R.isCamera!==!0){Oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;y!==null&&y.renderStart(A,R);let J=oe.enabled===!0&&oe.isPresenting===!0,H=x!==null&&(Z===null||J)&&x.begin(S,Z);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),R.parent===null&&R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(x===null||x.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(R),R=oe.getCamera()),A.isScene===!0&&A.onBeforeRender(S,A,R,Z),C=k.get(A,$.length),C.init(R),C.state.textureUnits=Be.getTextureUnits(),$.push(C),nt.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),R.isArrayCamera?Ge.setFromArrayCamera(R):Ae.setFromProjectionMatrix(nt,si,R.reversedDepth),Et=this.localClippingEnabled,Je=q.init(this.clippingPlanes,Et),P=ae.get(A,l.length),P.init(),l.push(P),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let be=S.xr.getDepthSensingMesh();be!==null&&lo(be,R,-1/0,S.sortObjects)}lo(A,R,0,S.sortObjects),P.finish(),y!==null&&y.updateLights(C.state.lightsArray),S.sortObjects===!0&&P.sort(ge,ze),Ht=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,Ht&&me.addToRenderList(P,A),this.info.autoReset===!0&&this.info.reset(),Je===!0&&q.beginShadows();let W=C.state.shadowsArray;if(fe.render(W,A,R),Je===!0&&q.endShadows(),(H&&x.hasRenderPass())===!1){let be=P.opaque,we=P.transmissive;if(C.setupLights(),R.isArrayCamera){let Te=R.cameras;if(we.length>0)for(let Me=0,Ve=Te.length;Me<Ve;Me++){let qe=Te[Me];Xf(be,we,A,qe)}Ht&&me.render(A);for(let Me=0,Ve=Te.length;Me<Ve;Me++){let qe=Te[Me];Wf(P,A,qe,qe.viewport)}}else we.length>0&&Xf(be,we,A,R),Ht&&me.render(A),Wf(P,A,R)}Z!==null&&I===0&&(Be.updateMultisampleRenderTarget(Z),Be.updateRenderTargetMipmap(Z)),H&&x.end(S),A.isScene===!0&&A.onAfterRender(S,A,R),Ue.resetDefaultState(),Y=-1,ee=null,$.pop(),$.length>0?(C=$[$.length-1],Be.setTextureUnits(C.state.textureUnits),Je===!0&&q.setGlobalState(S.clippingPlanes,C.state.camera)):C=null,l.pop(),l.length>0?P=l[l.length-1]:P=null,y!==null&&y.renderEnd()};function lo(A,R,J,H){if(A.visible===!1)return;if(A.layers.test(R.layers)){if(A.isGroup)J=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(R);else if(A.isLight)C.pushLight(A),A.castShadow&&C.pushShadow(A);else if(A.isSprite){let be=R.isArrayCamera?Ge:Ae;if(!A.frustumCulled||A.intersectsFrustum(be)){H&&Ut.setFromMatrixPosition(A.matrixWorld).applyMatrix4(nt);let we=N.update(A),Te=A.material;Te.visible&&P.push(A,we,Te,J,Ut.z,null,R)}}else if(A.isMesh||A.isLine||A.isPoints){let be=R.isArrayCamera?Ge:Ae;if(!A.frustumCulled||A.intersectsFrustum(be)){let we=N.update(A),Te=A.material;if(H&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ut.copy(A.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Ut.copy(we.boundingSphere.center)),Ut.applyMatrix4(A.matrixWorld).applyMatrix4(nt)),Array.isArray(Te)){let Me=we.groups;for(let Ve=0,qe=Me.length;Ve<qe;Ve++){let xe=Me[Ve],Ye=Te[xe.materialIndex];Ye&&Ye.visible&&P.push(A,we,Ye,J,Ut.z,xe,R)}}else Te.visible&&P.push(A,we,Te,J,Ut.z,null,R)}}}let pe=A.children;for(let be=0,we=pe.length;be<we;be++)lo(pe[be],R,J,H)}function Wf(A,R,J,H){let{opaque:W,transmissive:pe,transparent:be}=A;C.setupLightsView(J),Je===!0&&q.setGlobalState(S.clippingPlanes,J),H&&he.viewport(K.copy(H)),W.length>0&&sa(W,R,J),pe.length>0&&sa(pe,R,J),be.length>0&&sa(be,R,J),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function Xf(A,R,J,H){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[H.id]===void 0){let xe=tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[H.id]=new kt(1,1,{generateMipmaps:!0,type:xe?Ei:zt,minFilter:An,samples:Math.max(4,rt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ke.workingColorSpace})}let pe=C.state.transmissionRenderTarget[H.id],be=H.viewport||K;pe.setSize(be.z*S.transmissionResolutionScale,be.w*S.transmissionResolutionScale);let we=S.getRenderTarget(),Te=S.getActiveCubeFace(),Me=S.getActiveMipmapLevel();S.setRenderTarget(pe),S.getClearColor(Q),se=S.getClearAlpha(),se<1&&S.setClearColor(16777215,.5),S.clear(),Ht&&me.render(J);let Ve=S.toneMapping;S.toneMapping=$i;let qe=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),C.setupLightsView(H),Je===!0&&q.setGlobalState(S.clippingPlanes,H),sa(A,J,H),Be.updateMultisampleRenderTarget(pe),Be.updateRenderTargetMipmap(pe),tt.has("WEBGL_multisampled_render_to_texture")===!1){let xe=!1;for(let Ye=0,pt=R.length;Ye<pt;Ye++){let ct=R[Ye],{object:ot,geometry:Ft,material:Se,group:Gt}=ct;if(Se.side===Xt&&ot.layers.test(H.layers)){let it=Se.side;Se.side=Wt,Se.needsUpdate=!0,zf(ot,J,H,Ft,Se,Gt),Se.side=it,Se.needsUpdate=!0,xe=!0}}xe===!0&&(Be.updateMultisampleRenderTarget(pe),Be.updateRenderTargetMipmap(pe))}S.setRenderTarget(we,Te,Me),S.setClearColor(Q,se),qe!==void 0&&(H.viewport=qe),S.toneMapping=Ve}function sa(A,R,J){let H=R.isScene===!0?R.overrideMaterial:null;for(let W=0,pe=A.length;W<pe;W++){let be=A[W],{object:we,geometry:Te,group:Me}=be,Ve=be.material;Ve.allowOverride===!0&&H!==null&&(Ve=H),we.layers.test(J.layers)&&zf(we,R,J,Te,Ve,Me)}}function zf(A,R,J,H,W,pe){y!==null&&W.isNodeMaterial&&y.setObject(A,W),A.onBeforeRender(S,R,J,H,W,pe),A.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),W.onBeforeRender(S,R,J,H,A,pe),W.transparent===!0&&W.side===Xt&&W.forceSinglePass===!1?(W.side=Wt,W.needsUpdate=!0,S.renderBufferDirect(J,R,H,W,A,pe),W.side=ji,W.needsUpdate=!0,S.renderBufferDirect(J,R,H,W,A,pe),W.side=Xt):S.renderBufferDirect(J,R,H,W,A,pe),A.onAfterRender(S,R,J,H,W,pe)}function Yf(A){let R=0;for(let J of A)J.texture!==null&&R++;return R}function cs(A,R,J){R.isScene!==!0&&(R=Bt);let H=_e.get(A),W=C.state.lights,pe=C.state.shadowsArray,be=W.state.version,we=z.getParameters(A,W.state,pe,R,J,C.state.lightProbeGridArray),Te=z.getProgramCacheKey(we),Me=H.programs;H.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?R.environment:null,H.fog=R.fog;let Ve=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;H.envMap=_.get(A.envMap||H.environment,Ve),H.envMapRotation=H.environment!==null&&A.envMap===null?R.environmentRotation:A.envMapRotation,Me===void 0&&(A.addEventListener("dispose",We),Me=new Map,H.programs=Me,H.programVariants=new Map);let qe=Me.get(Te);if(qe!==void 0){if(H.currentProgram===qe&&H.lightsStateVersion===be)return qf(A,we),qe}else we.uniforms=z.getUniforms(A),y!==null&&A.isNodeMaterial&&y.build(A,J,we),A.onBeforeCompile(we,S),qe=z.acquireProgram(we,Te),Me.set(Te,qe),H.uniforms=we.uniforms;let xe=H.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(xe.clippingPlanes=q.uniform),qf(A,we),H.needsLights=Sc(A),H.lightsStateVersion=be,H.needsLights&&(xe.ambientLightColor.value=W.state.ambient,xe.sunLights.value=W.state.sun,xe.sunLightShadows.value=W.state.sunShadow,xe.directionalLights.value=W.state.directional,xe.directionalLightShadows.value=W.state.directionalShadow,xe.spotLights.value=W.state.spot,xe.spotLightShadows.value=W.state.spotShadow,xe.rectAreaLights.value=W.state.rectArea,xe.ltc_1.value=W.state.rectAreaLTC1,xe.ltc_2.value=W.state.rectAreaLTC2,xe.pointLights.value=W.state.point,xe.pointLightShadows.value=W.state.pointShadow,xe.hemisphereLights.value=W.state.hemi,xe.sunShadowMatrix.value=W.state.sunShadowMatrix,xe.sunShadowCascade.value=W.state.sunShadowCascade,xe.directionalShadowMatrix.value=W.state.directionalShadowMatrix,xe.spotLightMatrix.value=W.state.spotLightMatrix,xe.spotLightMap.value=W.state.spotLightMap,xe.pointShadowMatrix.value=W.state.pointShadowMatrix),H.numLightProbeGrids=Yf(C.state.lightProbeGridArray),H.currentProgram=qe,H.uniformsList=null,qe}function $c(A,R,J,H,W){let pe=_e.get(A),be=pe.currentProgram.id+","+H+","+W,we=pe.programVariants.get(be);return we===void 0?(we=cs(A,R,J),pe.programVariants.set(be,we)):(pe.currentProgram=we,pe.uniformsList=null,pe.outputColorSpace=H,pe.toneMapping=W),we}function Jf(A){if(A.uniformsList===null){let R=A.currentProgram.getUniforms();A.uniformsList=ss.seqWithValue(R.seq,A.uniforms)}return A.uniformsList}function qf(A,R){let J=_e.get(A);J.outputColorSpace=R.outputColorSpace,J.batching=R.batching,J.batchingColor=R.batchingColor,J.instancing=R.instancing,J.instancingColor=R.instancingColor,J.instancingMorph=R.instancingMorph,J.skinning=R.skinning,J.morphTargets=R.morphTargets,J.morphNormals=R.morphNormals,J.morphColors=R.morphColors,J.morphTargetsCount=R.morphTargetsCount,J.numClippingPlanes=R.numClippingPlanes,J.numIntersection=R.numClipIntersection,J.vertexAlphas=R.vertexAlphas,J.vertexTangents=R.vertexTangents,J.toneMapping=R.toneMapping}function _c(A,R,J,H,W){R.isScene!==!0&&(R=Bt),Be.resetTextureUnits();let pe=R.fog,be=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?R.environment:null,we=Z===null?S.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:ke.workingColorSpace,Te=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Me=_.get(H.envMap||be,Te),Ve=H.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,qe=!!J.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),xe=!!J.morphAttributes.position,Ye=!!J.morphAttributes.normal,pt=!!J.morphAttributes.color,ct=$i;H.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(ct=S.toneMapping);let ot=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Ft=ot!==void 0?ot.length:0,Se=_e.get(H),Gt=C.state.lights;if(Je===!0&&(Et===!0||A!==ee)){let lt=A===ee&&H.id===Y;q.setState(H,A,lt)}let it=!1,rn=!1;H.version===Se.__version?Se.needsLights&&Se.lightsStateVersion!==Gt.state.version||W.isBatchedMesh&&Se.batching===!1||!W.isBatchedMesh&&Se.batching===!0||W.isBatchedMesh&&Se.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Se.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Se.instancing===!1||!W.isInstancedMesh&&Se.instancing===!0||W.isSkinnedMesh&&Se.skinning===!1||!W.isSkinnedMesh&&Se.skinning===!0||W.isInstancedMesh&&Se.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Se.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Se.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Se.instancingMorph===!1&&W.morphTexture!==null||Se.envMap!==Me||H.fog===!0&&Se.fog!==pe||Se.numClippingPlanes!==void 0&&(Se.numClippingPlanes!==q.numPlanes||Se.numIntersection!==q.numIntersection)||Se.vertexAlphas!==Ve||Se.vertexTangents!==qe||Se.morphTargets!==xe||Se.morphNormals!==Ye||Se.morphColors!==pt||Se.morphTargetsCount!==Ft||Se.numLightProbeGrids!==Yf(C.state.lightProbeGridArray)?it=!0:(Se.outputColorSpace!==we||Se.toneMapping!==ct)&&(rn=!0):(it=!0,Se.__version=H.version);let Ot=Se.currentProgram;(it===!0||rn===!0)&&(Ot=rn===!0?$c(H,R,W,we,ct):cs(H,R,W),y&&H.isNodeMaterial&&y.onUpdateProgram(H,Ot,Se));let aa=!1,Gi=!1,on=!1,je=Ot.getUniforms(),xt=Se.uniforms;if(he.useProgram(Ot.program)&&(aa=!0,Gi=!0,on=!0),H.id!==Y&&(Y=H.id,Gi=!0),aa||ee!==A){he.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),je.setValue(F,"projectionMatrix",A.projectionMatrix),je.setValue(F,"viewMatrix",A.matrixWorldInverse);let gt=je.map.cameraPosition;gt!==void 0&&gt.setValue(F,St.setFromMatrixPosition(A.matrixWorld)),rt.logarithmicDepthBuffer&&je.setValue(F,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&je.setValue(F,"isOrthographic",A.isOrthographicCamera===!0),ee!==A&&(ee=A,Gi=!0,on=!0)}if(Se.needsLights&&(Gt.state.sunShadowMap.length>0&&je.setValue(F,"sunShadowMap",Gt.state.sunShadowMap,Be),Gt.state.directionalShadowMap.length>0&&je.setValue(F,"directionalShadowMap",Gt.state.directionalShadowMap,Be),Gt.state.spotShadowMap.length>0&&je.setValue(F,"spotShadowMap",Gt.state.spotShadowMap,Be),Gt.state.pointShadowMap.length>0&&je.setValue(F,"pointShadowMap",Gt.state.pointShadowMap,Be)),W.isSkinnedMesh){je.setOptional(F,W,"bindMatrix"),je.setOptional(F,W,"bindMatrixInverse");let lt=W.skeleton;lt&&(lt.boneTexture===null&&lt.computeBoneTexture(),je.setValue(F,"boneTexture",lt.boneTexture,Be))}W.isBatchedMesh&&(je.setOptional(F,W,"batchingTexture"),je.setValue(F,"batchingTexture",W._matricesTexture,Be),je.setOptional(F,W,"batchingIdTexture"),je.setValue(F,"batchingIdTexture",W._indirectTexture,Be),je.setOptional(F,W,"batchingColorTexture"),W._colorsTexture!==null&&je.setValue(F,"batchingColorTexture",W._colorsTexture,Be));let ci=J.morphAttributes;if((ci.position!==void 0||ci.normal!==void 0||ci.color!==void 0)&&v.update(W,J,Ot),(Gi||Se.receiveShadow!==W.receiveShadow)&&(Se.receiveShadow=W.receiveShadow,je.setValue(F,"receiveShadow",W.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&R.environment!==null&&(xt.envMapIntensity.value=R.environmentIntensity),xt.dfgLUT!==void 0&&(xt.dfgLUT.value=sp()),Gi){if(je.setValue(F,"toneMappingExposure",S.toneMappingExposure),Se.needsLights&&bc(xt,on),pe&&H.fog===!0&&te.refreshFogUniforms(xt,pe),te.refreshMaterialUniforms(xt,H,ie,De,C.state.transmissionRenderTarget[A.id]),Se.needsLights&&Se.numLightProbeGrids>0){let lt=E,gt=0;for(let Ci of C.state.lightProbeGridArray)Ci.texture!==null&&(lt.textures[gt]=Ci.texture,lt.min[gt]=Ci.boundingBox.min,lt.max[gt]=Ci.boundingBox.max,lt.resolution[gt]=Ci.resolution,lt.intensity[gt]=Ci.intensity,gt++);for(let Ci in lt)lt[Ci].length=gt;xt.probesSH.value=lt.textures,xt.probesMin.value=lt.min,xt.probesMax.value=lt.max,xt.probesResolution.value=lt.resolution,xt.probesIntensity.value=lt.intensity}ss.upload(F,Jf(Se),xt,Be)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(ss.upload(F,Jf(Se),xt,Be),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&je.setValue(F,"center",W.center),je.setValue(F,"modelViewMatrix",W.modelViewMatrix),je.setValue(F,"normalMatrix",W.normalMatrix),je.setValue(F,"modelMatrix",W.matrixWorld),H.uniformsGroups!==void 0){let lt=H.uniformsGroups;for(let gt=0,Ci=lt.length;gt<Ci;gt++){let Zf=lt[gt];Ee.update(Zf,Ot),Ee.bind(Zf,Ot)}}return Ot}function bc(A,R){A.ambientLightColor.needsUpdate=R,A.sunLights.needsUpdate=R,A.sunLightShadows.needsUpdate=R,A.directionalLights.needsUpdate=R,A.directionalLightShadows.needsUpdate=R,A.pointLights.needsUpdate=R,A.pointLightShadows.needsUpdate=R,A.spotLights.needsUpdate=R,A.spotLightShadows.needsUpdate=R,A.rectAreaLights.needsUpdate=R,A.hemisphereLights.needsUpdate=R}function Sc(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(A,R,J){let H=_e.get(A);H.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),_e.get(A.texture).__webglTexture=R,_e.get(A.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:J,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,R){let J=_e.get(A);J.__webglFramebuffer=R,J.__useDefaultFramebuffer=R===void 0},this.setRenderTarget=function(A,R=0,J=0){Z=A,X=R,I=J;let H=null,W=!1,pe=!1;if(A){let we=_e.get(A);if(we.__useDefaultFramebuffer!==void 0){he.bindFramebuffer(F.FRAMEBUFFER,we.__webglFramebuffer),K.copy(A.viewport),ne.copy(A.scissor),de=A.scissorTest,he.viewport(K),he.scissor(ne),he.setScissorTest(de),Y=-1;return}else if(we.__webglFramebuffer===void 0)Be.setupRenderTarget(A);else if(we.__hasExternalTextures)Be.rebindTextures(A,_e.get(A.texture).__webglTexture,_e.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ve=A.depthTexture;if(we.__boundDepthTexture!==Ve){if(Ve!==null&&_e.has(Ve)&&(A.width!==Ve.image.width||A.height!==Ve.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(A)}}let Te=A.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(pe=!0);let Me=_e.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Me[R])?H=Me[R][J]:H=Me[R],W=!0):A.samples>0&&Be.useMultisampledRTT(A)===!1?H=_e.get(A).__webglMultisampledFramebuffer:Array.isArray(Me)?H=Me[J]:H=Me,K.copy(A.viewport),ne.copy(A.scissor),de=A.scissorTest}else K.copy(ue).multiplyScalar(ie).round(),ne.copy($e).multiplyScalar(ie).round(),de=Ne;if(J!==0&&(H=M),he.bindFramebuffer(F.FRAMEBUFFER,H)&&he.drawBuffers(A,H),he.viewport(K),he.scissor(ne),he.setScissorTest(de),W){let we=_e.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+R,we.__webglTexture,J)}else if(pe){let we=R;for(let Te=0;Te<A.textures.length;Te++){let Me=_e.get(A.textures[Te]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Te,Me.__webglTexture,J,we)}}else if(A!==null&&J!==0){let we=_e.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,we.__webglTexture,J)}Y=-1};function kf(A){let R=_e.get(A);return(R.__readFormat!==A.format||R.__readType!==A.type)&&(R.__readFormat=A.format,R.__readType=A.type,R.__formatReadable=rt.textureFormatReadable(A.format),R.__typeReadable=rt.textureTypeReadable(A.type)),R}this.readRenderTargetPixels=function(A,R,J,H,W,pe,be,we=0){if(!(A&&A.isWebGLRenderTarget)){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=_e.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&be!==void 0&&(Te=Te[be]),Array.isArray(Te)&&(Te=Te[0]),Te){let Me=he.getBoundFramebuffer(F.READ_FRAMEBUFFER);he.bindFramebuffer(F.READ_FRAMEBUFFER,Te);try{let Ve=A.textures[we],qe=Ve.format,xe=Ve.type;A.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+we);let Ye=kf(Ve);if(Ye.__formatReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ye.__typeReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}R>=0&&R<=A.width-H&&J>=0&&J<=A.height-W&&F.readPixels(R,J,H,W,le.convert(qe),le.convert(xe),pe)}finally{he.bindFramebuffer(F.READ_FRAMEBUFFER,Me)}}},this.readRenderTargetPixelsAsync=async function(A,R,J,H,W,pe,be,we=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=_e.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&be!==void 0&&(Te=Te[be]),Array.isArray(Te)&&(Te=Te[0]),Te)if(R>=0&&R<=A.width-H&&J>=0&&J<=A.height-W){let Me=he.getBoundFramebuffer(F.READ_FRAMEBUFFER);he.bindFramebuffer(F.READ_FRAMEBUFFER,Te);let Ve=A.textures[we],qe=Ve.format,xe=Ve.type;A.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+we);let Ye=kf(Ve);if(Ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,pt),F.bufferData(F.PIXEL_PACK_BUFFER,pe.byteLength,F.STREAM_READ),F.readPixels(R,J,H,W,le.convert(qe),le.convert(xe),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),he.bindFramebuffer(F.READ_FRAMEBUFFER,Me);let ct=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await m3(F,ct,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,pt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,pe),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(pt),F.deleteSync(ct),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,R=null,J=0){let H=Math.pow(2,-J),W=Math.floor(A.image.width*H),pe=Math.floor(A.image.height*H),be=R!==null?R.x:0,we=R!==null?R.y:0;Be.setTexture2D(A,0),he.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,J,0,0,be,we,W,pe),he.unbindTexture()},this.copyTextureToTexture=function(A,R,J=null,H=null,W=0,pe=0){let be,we,Te,Me,Ve,qe,xe,Ye,pt,ct=A.isCompressedTexture?A.mipmaps[pe]:A.image;if(J!==null)be=J.max.x-J.min.x,we=J.max.y-J.min.y,Te=J.isBox3?J.max.z-J.min.z:1,Me=J.min.x,Ve=J.min.y,qe=J.isBox3?J.min.z:0;else{let je=Math.pow(2,-W);be=Math.floor(A.width*je),we=Math.floor(A.height*je),A.isDataArrayTexture?Te=ct.depth:A.isData3DTexture?Te=Math.floor(ct.depth*je):Te=1,Me=0,Ve=0,qe=0}H!==null?(xe=H.x,Ye=H.y,pt=H.z):(xe=0,Ye=0,pt=0);let ot=le.convert(R.format),Ft=le.convert(R.type),Se;R.isData3DTexture?(Be.setTexture3D(R,0),Se=F.TEXTURE_3D):R.isDataArrayTexture||R.isCompressedArrayTexture?(Be.setTexture2DArray(R,0),Se=F.TEXTURE_2D_ARRAY):(Be.setTexture2D(R,0),Se=F.TEXTURE_2D),he.activeTexture(F.TEXTURE0),he.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,R.flipY),he.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),he.pixelStorei(F.UNPACK_ALIGNMENT,R.unpackAlignment);let Gt=he.getParameter(F.UNPACK_ROW_LENGTH),it=he.getParameter(F.UNPACK_IMAGE_HEIGHT),rn=he.getParameter(F.UNPACK_SKIP_PIXELS),Ot=he.getParameter(F.UNPACK_SKIP_ROWS),aa=he.getParameter(F.UNPACK_SKIP_IMAGES);he.pixelStorei(F.UNPACK_ROW_LENGTH,ct.width),he.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ct.height),he.pixelStorei(F.UNPACK_SKIP_PIXELS,Me),he.pixelStorei(F.UNPACK_SKIP_ROWS,Ve),he.pixelStorei(F.UNPACK_SKIP_IMAGES,qe);let Gi=A.isDataArrayTexture||A.isData3DTexture,on=R.isDataArrayTexture||R.isData3DTexture;if(A.isDepthTexture){let je=_e.get(A),xt=_e.get(R),ci=_e.get(je.__renderTarget),lt=_e.get(xt.__renderTarget);he.bindFramebuffer(F.READ_FRAMEBUFFER,ci.__webglFramebuffer),he.bindFramebuffer(F.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let gt=0;gt<Te;gt++)Gi&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,_e.get(A).__webglTexture,W,qe+gt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,_e.get(R).__webglTexture,pe,pt+gt)),F.blitFramebuffer(Me,Ve,Me+be,Ve+we,xe,Ye,xe+be,Ye+we,F.DEPTH_BUFFER_BIT,F.NEAREST);he.bindFramebuffer(F.READ_FRAMEBUFFER,null),he.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(W!==0||A.isRenderTargetTexture||_e.has(A)){let je=_e.get(A),xt=_e.get(R);he.bindFramebuffer(F.READ_FRAMEBUFFER,O),he.bindFramebuffer(F.DRAW_FRAMEBUFFER,L);for(let ci=0;ci<Te;ci++)Gi?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,je.__webglTexture,W,qe+ci):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,je.__webglTexture,W),on?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,xt.__webglTexture,pe,pt+ci):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,xt.__webglTexture,pe),W!==0?F.blitFramebuffer(Me,Ve,Me+be,Ve+we,xe,Ye,xe+be,Ye+we,F.COLOR_BUFFER_BIT,F.NEAREST):on?F.copyTexSubImage3D(Se,pe,xe,Ye,pt+ci,Me,Ve,be,we):F.copyTexSubImage2D(Se,pe,xe,Ye,Me,Ve,be,we);he.bindFramebuffer(F.READ_FRAMEBUFFER,null),he.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else on?A.isDataTexture||A.isData3DTexture?F.texSubImage3D(Se,pe,xe,Ye,pt,be,we,Te,ot,Ft,ct.data):R.isCompressedArrayTexture?F.compressedTexSubImage3D(Se,pe,xe,Ye,pt,ct.width,ct.height,Te,ot,ct.data):F.texSubImage3D(Se,pe,xe,Ye,pt,be,we,Te,ot,Ft,ct):A.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,pe,xe,Ye,be,we,ot,Ft,ct.data):A.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,pe,xe,Ye,ct.width,ct.height,ot,ct.data):F.texSubImage2D(F.TEXTURE_2D,pe,xe,Ye,be,we,ot,Ft,ct);he.pixelStorei(F.UNPACK_ROW_LENGTH,Gt),he.pixelStorei(F.UNPACK_IMAGE_HEIGHT,it),he.pixelStorei(F.UNPACK_SKIP_PIXELS,rn),he.pixelStorei(F.UNPACK_SKIP_ROWS,Ot),he.pixelStorei(F.UNPACK_SKIP_IMAGES,aa),pe===0&&R.generateMipmaps===!0&&R.mipmapsAutoUpdate===!0&&F.generateMipmap(Se),he.unbindTexture()},this.initRenderTarget=function(A){_e.get(A).__webglFramebuffer===void 0&&Be.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Be.setTextureCube(A,0):A.isData3DTexture?Be.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Be.setTexture2DArray(A,0):Be.setTexture2D(A,0),he.unbindTexture()},this.resetState=function(){X=0,I=0,Z=null,he.reset(),Ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=ke._getUnpackColorSpace()}};async function ap(n,e,t,i){let s=new Blob([n],{type:"image/webp"}),a;if(typeof createImageBitmap=="function")try{a=await createImageBitmap(s,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"})}catch{}if(!a){a=new Image;let c=URL.createObjectURL(s);try{a.src=c,await a.decode()}finally{URL.revokeObjectURL(c)}}let r=a,o=typeof a.close=="function";if(i&&Math.max(a.width,a.height)>1400){let c=document.createElement("canvas");c.width=a.width>>1,c.height=a.height>>1;let d=c.getContext("2d");d.imageSmoothingQuality="high",d.drawImage(a,0,0,c.width,c.height),r=c,o&&a.close()}let f=new Tt(r);if(f.flipY=!o,o&&r===a){let c=()=>{f.onUpdate=null,f.removeEventListener("dispose",c),a.close()};f.onUpdate=c,f.addEventListener("dispose",c)}return e&&(f.colorSpace=Mt),t?(f.wrapS=f.wrapT=ni,f.repeat.set(t[0],t[1]),f.offset.set(t[2],t[3])):f.wrapS=f.wrapT=Xn,f.anisotropy=i?2:4,f.needsUpdate=!0,f}var rp=`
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
`;async function rc(n,e,t,i){let[s,a,r]=await Promise.all(["albedo","normal","rgh"].map((c,d)=>n[c]?ap(e(n[c]),!d,n.atlas,i&&n.name!=="Body"&&n.name!=="Eyes"):null)),o={Top:{roughness:.9,metalness:.14},Pants:{roughness:1,metalness:.08},Body:{color:16774638,roughness:.95,metalness:0},Eyes:{roughness:.185,metalness:.045},Mouth:{roughness:.66},Hair:{alphaTest:.265,side:Xt,roughness:.98,metalness:.075},Eyelashes:{alphaTest:.31,side:Xt,roughness:.86}}[n.name],f=new Vi({map:s,normalMap:a,roughnessMap:r,...o});return a&&f.normalScale.setScalar({Body:.516,Hair:.38,Top:.77,Eyes:.18}[n.name]??.69),(n.name==="Hair"||n.name==="Eyelashes")&&(f.alphaToCoverage=!0),f.customProgramCacheKey=()=>n.name,f.onBeforeCompile=c=>{c.uniforms.drift=t,c.uniforms.signal=t.eye,c.uniforms.passion=t.passion,c.uniforms.closeLids=t.blink,c.uniforms.headSpace=t.head;let d=c.vertexShader,p=c.fragmentShader,U=w=>{d="varying vec3 "+w+`;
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
       transformed=mix(transformed,(headSpace*vec4(target,1.)).xyz,smoothstep(.32,.98,closeLids));`)),n.name==="Eyes"&&(U("localEye"),p=`uniform float signal,passion;
`+p.replace("#include <emissivemap_fragment>",rp)),n.name==="Body"&&(U("restPoint"),p=p.replace("#include <map_fragment>",op).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor+=hand*(.32+.21*seam);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(clamp(.089+.82*roughnessFactor,.417,.8),.29+.15*roughnessFactor,hand);`).replace("#include <opaque_fragment>",`float edge=pow(max(0.,1.-dot(normal,normalize(vViewPosition))),3.);
      outgoingLight+=vec3(.12,.032,.025)*diffuseColor.rgb*(.22+edge)*(1.-hand);
      #include <opaque_fragment>`)),(n.name==="Top"||n.name==="Pants")&&(p=p.replace("#include <map_fragment>",fp).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=clamp(.16+.74*roughnessFactor,.23,.89);`)),n.shading&&(d=`attribute float ambient; varying float ao;
`+d.replace("#include <begin_vertex>",`#include <begin_vertex>
ao=ambient;`),p=`varying float ao;
`+p.replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.rgb*=mix(0.16,1.,ao*ao);`)),c.vertexShader=d,c.fragmentShader=p},f}function oc(){let n=new ai;n.matrixAutoUpdate=!1;let e=new Vi({color:9218999,metalness:.91,roughness:.28}),t=new Vi({color:1450805,metalness:.74,roughness:.34}),i=new Vi({color:4413290,metalness:.85,roughness:.4}),s=new wn({color:15656447,toneMapped:!1}),a=new wn({color:9204668,toneMapped:!1}),r=new ai,o=(g,u,h,T=r)=>{let b=new vt(g,u);return b.position.z=h,T.add(b),b};function f(g,u,h,T){o(new Is(g,u,6,64),T,h)}let c=(g,u,h)=>{let T=o(new Fs(g,g*.96,.0035,64),h,u);T.rotation.x=Math.PI/2};c(.032,2e-4,t),f(.031,.00136,.001,i),c(.0288,.002,e),f(.0265,.00165,.004,t),f(.0248,47e-5,.005,a),c(.023,.0039,i),f(.021,.001,.0058,e),c(.0175,.0052,t),f(.0161,6e-4,.007,a),f(.0132,9e-4,.007,e),f(.011,38e-5,.0075,s),c(.009,.0061,i);let d=o(new Os(.0076,32,16),s,.007);d.scale.z=.4;for(let[g,u,h,T,b]of[[.028,18,.003,.006,e],[.0188,38,.0022,.0065,t],[.0181,9,.0016,.007,a]]){let E=new vs(new qi(.0015,h,.0014),b,u);for(let P=0;P<u;P++){let C=P/u*2*Math.PI;E.setMatrixAt(P,new Le().makeRotationZ(-C).setPosition(g*Math.sin(C),g*Math.cos(C),T))}r.add(E)}let p=o(new Ii(.153,.153),new $t({uniforms:{power:{value:1}},transparent:!0,depthWrite:!1,blending:Qi,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform float power;void main(){float d=distance(v,vec2(.5));gl_FragColor=vec4(.41,.22,1.,.55*power*pow(max(0.,1.-d*2.),4.));}"}),.014);n.add(r),r.position.set(.061,-.021,5e-4),r.rotation.set(Math.PI/2,0,0);let U=new ye(9131775),w=new ye(16177151);function D(g,u){n.visible=u.strike.left<.53,n.matrix.copy(g),n.matrixWorldNeedsUpdate=!0,p.material.uniforms.power.value=.72+u.charge*.67+u.flash,d.scale.set(.8+u.charge*.15,.8+u.charge*.15,.45),r.rotation.y=.115,a.color.setHex(9204668).lerp(U,u.colour),s.color.setHex(15656447).lerp(w,u.colour),r.rotation.z=u.t*.17}return{hub:n,frame:D}}var ro=(function(){var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(n),a,r=WebAssembly.instantiate(s,{}).then(function(h){a=h.instance,a.exports.__wasm_call_ctors()});function o(h){for(var T=new Uint8Array(h.length),b=0;b<h.length;++b){var E=h.charCodeAt(b);T[b]=E>96?E-97:E>64?E-39:E+4}for(var P=0,b=0;b<h.length;++b)T[P++]=T[b]<60?i[T[b]]:(T[b]-60)*64+T[++b];return T.buffer.slice(0,P)}function f(h,T,b,E,P,C,l){var $=h.exports.sbrk,x=E+3&-4,S=$(x*P),B=$(C.length),y=new Uint8Array(h.exports.memory.buffer);y.set(C,B);var M=T(S,E,P,B,C.length);if(M==0&&l&&l(S,x,P),b.set(y.subarray(S,S+E*P)),$(S-$(0)),M!=0)throw new Error("Malformed buffer data: "+M)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},d={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},p=[],U=0;function w(h){var T={object:new Worker(h),pending:0,requests:{}};return T.object.onmessage=function(b){var E=b.data;T.pending-=E.count,T.requests[E.id][E.action](E.value),delete T.requests[E.id]},T}function D(h){for(var T="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+u.name+";"+f.toString()+u.toString(),b=new Blob([T],{type:"text/javascript"}),E=URL.createObjectURL(b),P=p.length;P<h;++P)p[P]=w(E);for(var P=h;P<p.length;++P)p[P].object.postMessage({});p.length=h,URL.revokeObjectURL(E)}function g(h,T,b,E,P){for(var C=p[0],l=1;l<p.length;++l)p[l].pending<C.pending&&(C=p[l]);return new Promise(function($,x){var S=new Uint8Array(b),B=++U;C.pending+=h,C.requests[B]={resolve:$,reject:x},C.object.postMessage({id:B,count:h,size:T,source:S,mode:E,filter:P},[S.buffer])})}function u(h){var T=h.data;self.ready.then(function(b){if(!T.id)return self.close();try{var E=new Uint8Array(T.count*T.size);f(b,b.exports[T.mode],E,T.count,T.size,T.source,b.exports[T.filter]),self.postMessage({id:T.id,count:T.count,action:"resolve",value:E},[E.buffer])}catch(P){self.postMessage({id:T.id,count:T.count,action:"reject",value:P})}})}return{ready:r,supported:!0,useWorkers:function(h){D(h)},decodeVertexBuffer:function(h,T,b,E,P){f(a,a.exports.meshopt_decodeVertexBuffer,h,T,b,E,a.exports[c[P]])},decodeIndexBuffer:function(h,T,b,E){f(a,a.exports.meshopt_decodeIndexBuffer,h,T,b,E)},decodeIndexSequence:function(h,T,b,E){f(a,a.exports.meshopt_decodeIndexSequence,h,T,b,E)},decodeGltfBuffer:function(h,T,b,E,P,C){f(a,a.exports[d[P]],h,T,b,E,a.exports[c[C]])},decodeGltfBufferAsync:function(h,T,b,E,P){return p.length>0?g(h,T,b,d[E],c[P]):r.then(function(){var C=new Uint8Array(h*T);return f(a,a.exports[d[E]],C,h,T,b,a.exports[c[P]]),C})}}})();var fc="/assets/arisa-v5/arisa-EXCIYRCJ.bin";var at=(...n)=>new G(...n),bn=()=>new ri,Sn=()=>new Le,lp=at(1,0,0),cc=at(0,1,0),oE=at(0,0,1),jt=(n,e,t)=>bn().setFromEuler(new pi(n,e,t,"YXZ")),Vf=(n,e=0,t=1)=>Math.max(e,Math.min(n,t)),Hi=(n,e,t)=>{let i=Vf((t-n)/(e-n));return i*i*(3-2*i)};function ta(n,e){n.normalize();let t=n.clone().cross(e).normalize();return bn().setFromRotationMatrix(Sn().makeBasis(n,t.clone().cross(n).normalize(),t))}function ei(n,e,t=at()){return Sn().makeRotationFromQuaternion(e).setPosition(t.clone().add(n).sub(n.clone().applyQuaternion(e)))}var If=(n,e)=>n.clone().applyMatrix4(e);function hp(n,e,t,i,s){if(!["Top","Body","Pants"].includes(n))return;let a=["spine.001","spine.002","spine.003"].map(r=>s.findIndex(o=>o.id===r));for(let r=0;r<e.length;r+=3){let o=-e[r+1];if(o<.362||o>.635||Math.abs(e[r])>.245)continue;let f=r/3*4,c=Hi(.402,.603,o),d=1-Hi(.326,.465,o),p=Hi(.362,.389,o)*(1-Hi(.56,.635,o)),U=[0,0,0];for(let g=0;g<4;g++){let u=s[t[f+g]].id,h=u==="spine.002"?1:/^(breast|spine\.003|shoulder)/.test(u)?2:0;U[h]+=i[f+g]}let w=Math.round(U[0]*(1-p)+255*c*p),D=Math.min(255-w,Math.round(U[2]*(1-p)+255*d*p));if(t.set(a,f),i.set([w,255-w-D,D,0],f),n==="Top"){let g=Hi(.388,.447,o);e[r]*=1+.019*g,e[r+2]*=1+.028*g}}}function dp(n,e,t){let{name:i,vb:s,ib:a,count:r,stride:o,tri:f}=n,c=new Uint8Array(r*o),d=r<=65535?new Uint16Array(f*3):new Uint32Array(f*3);ro.decodeVertexBuffer(c,r,o,e(s)),ro.decodeIndexBuffer(new Uint8Array(d.buffer),f*3,d.BYTES_PER_ELEMENT,e(a));let p=new DataView(c.buffer),U=i==="Hair"?t.findIndex(E=>E.id==="spine.006"):-1,w=U>=0,D=new Float32Array(r*3),g=new Int16Array(r*3),u=new Float32Array(r*2),h=new Uint8Array(r*4),T=new Uint8Array(r*4);for(let E=0,P=0;E<r;++E,P+=o){for(let C=0;C<3;C++)D[E*3+C]=n.min[C]+n.extent[C]*(p.getUint16(P+C*2,!0)/65535),g[E*3+C]=p.getInt16(P+6+C*2,!0);u[E*2]=p.getInt16(P+12,!0)/32e3,u[E*2+1]=p.getInt16(P+14,!0)/32e3;for(let C=0;C<4;C++)h[E*4+C]=c[P+16+C],T[E*4+C]=c[P+20+C];w&&(c[P+16]!==U||c[P+20]!==255||c[P+21]||c[P+22]||c[P+23])&&(w=!1)}hp(i,D,h,T,t);let b=new Dt;b.setIndex(new Rt(d,1));for(let[E,P,C]of[["position",D,3],["normal",g,3],["uv",u,2],["skinIndex",h,4],["skinWeight",T,4]])b.setAttribute(E,new Rt(P,C,E==="skinWeight"||E==="normal"));return n.shading&&b.setAttribute("ambient",new Rt(e(n.shading),1,!0)),b.userData.headBound=w,b.computeBoundingBox(),b}async function lc(n=!1,e){let[t]=await Promise.all([e0(fc,e),ro.ready]);if(e?.aborted)throw e.reason;let i=new DataView(t.buffer,t.byteOffset).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(t.subarray(4,i+4))),a=([E,P])=>t.subarray(i+4+E,i+4+E+P),r=new ai,o={},f=s.bones.map(E=>{let P=new kn;return P.matrixAutoUpdate=!1,P.name=E.id,r.add(P),o[E.id]={bone:P,p:at(...E.p),q:at(...E.q),parent:E.parent},P}),c=new Ss(f),d={value:0};d.eye={value:.55},d.passion={value:0},d.blink={value:0},d.head={value:Sn()};let p={};await Promise.all(s.groups.map(async E=>{let P=await rc(E,a,d,n),C=dp(E,a,s.bones);P.userData.headBound=C.userData.headBound;let l=new bs(C,P);l.name=E.name,l.frustumCulled=!1,l.boundingSphere=C.boundingBox.getBoundingSphere(new Zt),l.bind(c,new Le),r.add(l),p[l.name]=l}));let U=oc();r.add(U.hub);let w=Object.keys(o).filter(E=>!E.startsWith("gaze.")),D=(E,P)=>{let C=o[E].bone;C.matrix.copy(P),C.matrixWorldNeedsUpdate=!0},g=E=>o[E].p,u={};for(let E of[-1,1]){let P=E<0?".R":".L",C=g("f_index.01"+P).clone().lerp(g("f_middle.01"+P),.5);C.add(at(E*.011,.002,0));let l=C.clone().sub(g("hand"+P));u[P]={knuckle:C,leverLength:l.length(),fistBasis:ta(l.multiplyScalar(E),cc).invert()}}let h={};for(let E of[1,-1]){let P=E===1?".L":".R";for(let[C,l]of["f_index","f_middle","f_ring","f_pinky"].entries()){let $=bn(),x=[at(E*(.058-C*.043),-1,[-.094,-.021,-.007,-.017][C]),at(-E,-.106,.003*(C-1.4)),at(-E*.364,1,.018*(1.5-C))];for(let S=0;S<3;S++){let B=l+".0"+(S+1)+P,{p:y,q:M}=o[B],O=jt(0,0,-E*[1.49,3.13,4.26][S]),L=M.clone().sub(y).normalize().applyQuaternion(O),X=bn().setFromUnitVectors(L,x[S].normalize()).multiply(O);h[B]=$.invert().multiply(X),$=X}}}function T(E,P,C){let l=E===1?".L":".R",$="upper_arm"+l,x="forearm"+l,S="hand"+l,{target:B,curl:y,tip:M,engaged:O}=C,{knuckle:L,leverLength:X,fistBasis:I}=u[l],Z=g($),Y=g(x),ee=g(S),K=If(Z,P),ne=Z.distanceTo(Y),de=Y.distanceTo(ee),Q=de+M*X,se=ne+Q,ce=C.punch;if(O&&ce.hit>0){let{rayOrigin:_e,ray:Be,hit:_,strike:m}=ce,V=K.clone().sub(_e),N=V.dot(Be),z=se-(m.heavy?.009:.015)+.004*m.follow,te=z*z-(V.lengthSq()-N*N),ae=_e.clone().addScaledVector(Be,N-Math.sqrt(Math.max(0,te)));if(m.through>0){let q=ae.sub(K);q.x-=E*.026*m.through*(1-.39*ce.slim),q.y-=.014*m.through,q.setLength(z).add(K)}B.lerp(ae,_);let k=4*_*(1-_);B.x+=E*k*(m.heavy?.057:.013)*(1-.67*ce.slim),B.y+=k*(m.age>0?-.042:m.heavy?.042:.014)}let De=B.clone().sub(K),ie=Vf(De.length(),.121,se-.0016),ge=De.normalize(),ze=C.pole;ze.addScaledVector(ge,-ze.dot(ge)).normalize();let ue=(ne*ne-Q*Q+ie*ie)/(2*ie),$e=K.clone().addScaledVector(ge,ue).addScaledVector(ze,Math.sqrt(Math.max(0,ne*ne-ue*ue))),Ne=$e.clone().sub(K).normalize(),Ae=K.clone().addScaledVector(ge,ie).sub($e).normalize(),Ge=$e.clone().addScaledVector(Ae,de),Je=Ne.clone().cross(Ae).normalize().multiplyScalar(-E),Et=(_e,Be)=>ta(_e.clone().multiplyScalar(E),Je).multiply(ta(Be.multiplyScalar(E),cc).invert()),nt=Et(Ne,Y.clone().sub(Z)),St=Et(Ae,ee.clone().sub(Y)),Ut=ta(Ae.clone().multiplyScalar(E),C.dorsal).multiply(I),Bt=Ae.clone().lerp(at(-E*.125,-.97,.206),.32),wt=ta(Bt.multiplyScalar(E),at(E,.16,-.13)).multiply(I).slerp(Ut,M);function F(_e,Be,_){return ei(_e,_,Be.clone().sub(_e))}let mt=F(Z,K,nt);D($,mt),D($+".001",mt);let tt=F(Y,$e,St);D(x,tt);let he=bn().setFromUnitVectors(lp.clone().multiplyScalar(E).applyQuaternion(wt),Ae).multiply(wt.clone());D(x+".001",F(Y,$e,St.clone().slerp(he,.76)));let ft=F(ee,Ge,wt);D(S,ft);for(let[_e,Be]of["f_index","f_middle","f_ring","f_pinky","thumb"].entries()){let _=ft.clone(),m=[-.084,-.009,.032,.072,-.037][_e],V=Vf(y+m*(1-M));if(_e!==4){let N="palm.0"+(_e+1)+l,z=Hi(.49,1,V)*[0,0,.34,1][_e];z>0&&_.multiply(ei(g(N),jt(-.086*z,-E*.041*z,-E*.236*z))),D(N,_)}for(let N=0;N<3;N++){let z=Be+".0"+(N+1)+l;if(_e===4){let{p:ae,q:k}=o[z],q=[at(E*.021,-.026,.009),at(E*.022,-.008,-.024),at(E*.016,.004,-.027)][N],fe=bn().slerp(bn().setFromUnitVectors(k.clone().sub(ae).normalize(),q.normalize()),V),me=If(ae,_);_=F(ae,me,wt.clone().multiply(fe)),D(z,_);continue}let te=jt(0,N===0?E*(_e-1.34)*(.157*(1-V)+.014):0,-E*([1.485,1.71,1.23][N]*V));te.slerp(h[z],Hi(.41,1,V)),_.multiply(ei(g(z),te)),D(z,_)}}return If(L,ft)}function b(E){let{t:P,gx:C,gy:l,gazeX:$,gazeY:x,breathe:S,wind:B,hit:y,lift:M,blink:O,slim:L,free:X,turn:I,drift:Z,colour:Y,handX:ee,handY:K}=E,ne=E.strike,{coil:de,cross:Q,snap:se,brace:ce,trail:De,follow:ie,check:ge,response:ze,second:ue,ready:$e,recover:Ne,after:Ae}=ne,{sign:Ge,hip:Je}=ne,Et=.015*Math.sin(P*.88)-.057*C-.021*I+Ge*(.079*B-.066*Q+.018*ze),nt=.0065*Math.sin(P*.99)+.014*X*C,St=(.021+.015*ue)*de+.012*$e+.012*ie,Ut=Ge*((.016+.016*ue)*Je-.015*de),Bt=ei(g("spine.001"),jt(.018+.026*de+.027*Je,-.158+.133*ue+.034*C+Ge*(-.108*de+(.156+.118*ue)*Je),-.018-Ge*.025*Je),at(-.008+nt+Ut,.001*S-.58*St,.017*Je-.011*de+.02*ie)),Ht=ei(g("spine.002"),jt(.012+.071*B+.095*Je,-.143+.146*ue+Ge*(-.179*de+(.266+.159*ue)*Je)+.057*C,-.003+.004*S-Ge*(.05*Je+.016*ie)),at(-.005+nt*.9+Ut,.0021*S-.77*St,.031*Je-.024*de+.022*ie)),wt=-(.324+.183*ue)*B+(.526+.196*ue)*Q+.133*ie-.037*ge,F=ei(g("spine.003"),jt(-.012+.071*B+.126*Q+.053*ie+.031*l,-.121+.15*ue+Ge*wt+(.083+.058*X)*C-.049*I,Ge*(.067*B-.097*Q-.05*ie)+Et*.25),at(nt+Ge*(-.03*B+.026*Q+.023*ie),.0035*S-St+.006*Q,.005*S-.042*B+.056*Q+.038*ie-.014*ge+.018*X)),mt=F.clone().multiply(ei(g("spine.004"),jt(.018+.046*l+.038*Q+.019*ie,.077-.064*ue-.452*Ge*wt+.084*C-.057*I,Et*.31+.059*Ge*Q))),tt=mt.clone().multiply(ei(g("spine.006"),jt(.152+l*(.124+.044*X)+.013*S+.058*$e-.028*B-.055*Q-.028*ze-.023*I,(.208+.077*X)*C+.028-.057*ue+.022*Math.cos(.85*P)-.413*Ge*wt-.12*I,Et*.52+Ge*.066*Q))),rt=mt.clone().multiply(ei(g("spine.006"),jt(.036+l*.05,.1*C+Ge*(.045*B-.043*y),Et*.34)));d.eye.value=.355+.105*S+.64*y+.28*B+.126*X+.94*Y,d.passion.value=Y,d.head.value.copy(tt),d.blink.value=O,d.value=.0034*Math.sin(1.93*P)+Ge*.033*B-Ge*.049*De+.013*Ne-.031*Z;let he=ce*(.83+.17*ue),ft=ne.exhale*(.64+.36*ue),_e=tt.clone().multiply(ei(at(0,-.018,.02),jt(.053*ft+.014*B,0,0)));for(let N of w){let z=tt;if(N==="spine"||N==="spine.001"||/^(pelvis|thigh|shin|foot|toe)/.test(N)?z=Bt:N==="spine.002"?z=Ht:N==="spine.003"||/^(shoulder|breast)/.test(N)?z=F:N==="spine.004"?z=mt:N==="spine.005"&&(z=rt),/^(jaw|chin|tongue|lip\.B)/.test(N)&&(z=_e),N.startsWith("cheek.")||N.startsWith("lip.T.")){let te=N.startsWith("cheek.T."),ae=(N.includes(".L")?1:-1)*.00112*he;z=tt.clone().multiply(Sn().makeTranslation(ae,he*(te?.00235:79e-5),8e-4*ft))}if(N.startsWith("lid.")||N.startsWith("brow."))if(N.startsWith("brow.")){let te=-68e-5-.00162*M-he*(N.endsWith(".003")?.00348:48e-5)-.001*l+64e-5*C*(N.includes(".L")?1:-1),ae=(N.includes(".L")?-1:1)*.00155*he;D(N,z.clone().multiply(Sn().makeTranslation(ae,te,0)))}else{let te=N.includes(".T."),ae=N.endsWith(".001")?1:N.endsWith(".002")?2:N.endsWith(".003")?3:0,k=(te?[.38,.91,1,.87]:[.365,.98,.95,.61])[ae],q=te?.158+.552*O+.055*B:-.087-.132*O-.023*B,fe=g(N.includes(".L")?"gaze.L":"gaze.R");D(N,z.clone().multiply(ei(fe,jt(k*(q+x*.074),0,0),at(0,0,(te?83e-5:41e-5)*k*O))))}else D(N,z)}for(let[N,z]of[["gaze.L",1],["gaze.R",-1]]){let te=ei(g(N),jt(.098+x*.159,.196*$-z*.012,0),at(0,-11e-5,-.002*O));D(N,tt.clone().multiply(te))}function Be(N){let z=N<0?"shoulder.R":"shoulder.L",te=ne.shoulder*(1+.19*ue),ae=(1-N*Ge)*.5,k=ae*(te-.38*B)+(1-ae)*(.29*B-.41*te),q=ae*(te-.33*B)+(1-ae)*(.16*B-.269*te),fe=F.clone().multiply(ei(g(z),jt(.027*q,-N*.146*k,N*.14*q),at(-N*.012*k,.007*q,.016*k)));return D(z,fe),fe}function _(N,z){let te=N>0,ae=(1-N*Ge)*.5,k=(1-ae)*Q,q=(1-ae)*ne.balance,fe=ae*B,me=ae*se,v=(te?.212:.199)-.04*L,j=at(N*(v+.017*q-.018*k-.021*Ae)+.006*S,(te?-.606:-.564)+.006*S+.112*q-.054*k+.031*Ae,(te?.067:.126)+.104*q-.079*k+.036*Ae+.01*Math.cos(P*1.56));j.x+=X*(.02*ee-N*.005)+N*.014*Math.sin(1.913*P)*$e,j.y+=X*(.009*N*Math.sin(P*1.39)-.024*K+(te?.062:-.016)),j.z+=X*((te?.083:.012)+.018*Math.abs(ee)),te&&j.lerp(at(.127,-.438,.17),I);let re=.152-.05*L,le=at(N*(re+(.079+.08*ue)*(1-.632*L)*fe-.015*Ae),-.119-.047*fe+(.052-.018*L)*ue*fe-.079*Ae+.032*Ne,.232-(.074-.024*ue)*fe+.028*Ae-.011*Ne),Ue=j.lerp(le,z),Ee=Hi(.073,.808,z);return T(N,Be(N),{target:Ue,tip:Ee,engaged:ae>.5,punch:E,curl:.258+.742*Hi(.018,.746,z)+.522*q+.02*S*(1-z),pole:at(N*(.33+z*(.34+.206*fe+.322*me)+.123*q),-1-.055*ue*fe,-.28-.28*fe),dorsal:at(N*(.94-.681*me),.19+.827*me,.124-.228*me)})}let m=_(-1,ne.right),V=_(1,ne.left);return U.frame(Sn().copy(o["hand.L"].bone.matrix).multiply(Sn().makeTranslation(...g("hand.L").toArray())),E),ne.heavy?V:m}return{root:r,pose:b,rig:c,models:p,get emitter(){return at(.061,-.027,5e-4).applyMatrix4(U.hub.matrix)}}}var hc="/assets/arisa-v5/vapor-H7URIBEI.webp";function dc(n){let e=new no({canvas:n,alpha:!0,antialias:!0,powerPreference:"high-performance",premultipliedAlpha:!0});return e.toneMapping=Ws,e.toneMappingExposure=1.08,e}function uc(n,e=!1){let t=document.createElement("canvas");t.width=512,t.height=256;let i=t.getContext("2d"),s=i.createLinearGradient(0,0,0,256);for(let[U,w]of[[0,"#95a6ca"],[.28,"#152638"],[.5,"#050918"],[.65,"#232438"],[1,"#000000"]])s.addColorStop(U,w);i.fillStyle=s,i.fillRect(0,0,512,256);for(let[U,w,D,g,u]of[[0,80,33,60,"#c2e0ff"],[40,95,12,28,"#9ef"],[97,84,20,20,"#fff"],[180,84,17,62,"#fff"],[202,95,10,45,"#79edff"],[300,38,86,35,"#a7abcb"],[401,129,22,86,"#b4aaff"],[434,77,52,31,"#ffffff"]])i.fillStyle=u,i.fillRect(U,w,D,g);let a=new En(t);a.mapping=gn,a.colorSpace=Mt,n.environment=a,n.environmentIntensity=e?2.5:.54;function r(U,w,D,g,u){let h=new Hs(U,w);return h.position.set(D,g,u),n.add(h),h}let o=r(16774121,1.68,-.65,1.3,1.05),f=r(3532031,5.3,-.75,.44,-.79),c=r(11706623,6.6,1.1,.67,-.73),d=r(10084351,.32,.95,-.3,.5);n.add(new Qs(12771324,5582933,.23));let p=new Pn(13813247,0,1.7,1.85);return n.add(p),{key:o,rim:f,other:c,bounce:d,impact:p,tex:a}}function Uc(n,e){let t=new Set,i=new Set,s=new Set,a=new Set;n.traverse(r=>{r.geometry&&i.add(r.geometry),r.skeleton&&a.add(r.skeleton),r.material&&(Array.isArray(r.material)?r.material:[r.material]).forEach(o=>t.add(o))});for(let r of t){for(let o of Object.values(r))o?.isTexture&&s.add(o);r.dispose()}for(let r of[...i,...s,...a])r.dispose();n.environment?.dispose(),e.dispose()}async function pc(){let n=new Image;n.src=hc,await n.decode();let e=new Tt(n);return e.needsUpdate=!0,e}var Up=`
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
}`,pp=`
varying vec4 sparkle;
void main(){
 vec2 p=gl_PointCoord-.5;
 gl_FragColor=vec4(sparkle.rgb,sparkle.a*exp(-9.*dot(p,p)));
}`;function wc(n){let e=[],t=new Dt,i=839;for(let r of[-1,1])for(let o=1;o<=8;o++)for(let f=0;f<442;f++)i=Math.imul(i,1664525)+1013904223>>>0,e.push(f/442,r*(o/8),i/4294967296);t.setAttribute("position",new dt(e,3));let s=new $t({vertexShader:Up,fragmentShader:pp,uniforms:n,blending:Qi,depthTest:!1,depthWrite:!1,transparent:!0}),a=new Dn(t,s);return a.frustumCulled=!1,a.renderOrder=12,a}var oo=Kf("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");var Qf=`
uniform sampler2D capture,mist,web;
uniform vec2 strike,firstMark,scale,look,origin;
uniform vec4 shutter;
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
vec3 studio(vec2 p){
 vec4 front=exposeActor(p,texture2D(capture,vec2(p.x,1.-p.y)));
 return studioExposure(p,front,atriumWall(p,front.a==1.));
}`,Lf=`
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
}`,Dc=`
 varying vec2 imagePoint;
 void main(){
   imagePoint=vec2(uv.x,1.-uv.y);
   gl_Position=vec4(position.xy,.96,1.);
 }`,Ec=Qf+Lf+`
varying vec2 imagePoint;
void main(){
 vec2 p=imagePoint;
 // Reuse the same wall and alpha sample across both sides of the dissolve.
 vec4 plate=texture2D(capture,vec2(p.x,1.-p.y));
 vec4 front=exposeActor(p,plate);
 vec3 wall=atriumWall(p,transfer<=.001 && front.a==1.);
 vec3 col=studioExposure(p,front,wall);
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
}`;var Dp=`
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
`+Lf+`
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
}`,Ep=`
varying vec4 shine;
void main(){
 vec2 p=gl_PointCoord-.5;
 float r=length(p);
 float g=(1.-smoothstep(.09,.5,r))*.81+.19*exp(-14.*r*r);
 gl_FragColor=vec4(shine.rgb,g*shine.a);
}`;function Cc(n,e,t){let i=new Int8Array(oo.buffer,oo.byteOffset,oo.byteLength),s=i.length/4,a=new Float32Array(s*3),r=new Float32Array(s*4),o=new Float32Array(s*3),f=new Uint8Array(s*4),c=new Uint8Array(s*4),d=141720,p=()=>(d=Math.imul(d,1664525)+1013904223>>>0)/4294967296,U=["Body","Body","Body","Hair","Hair","Top","Top","Top","Pants","Eyelashes"];for(let h=0;h<s;++h){let T=U[p()*U.length|0],b=n.models[T].geometry.attributes,E=0;for(let P=0;P<22&&(E=p()*b.position.count|0,!(!(b.normal.getZ(E)<-.09||b.position.getY(E)<-.72)&&!(T==="Body"&&b.position.getY(E)<-.07)));++P);for(let P=0;P<3;P++)a[3*h+P]=b.position.array[E*3+P],r[4*h+P]=i[4*h+P]/5e3,o[3*h+P]=p();r[4*h+3]=i[4*h+3];for(let P=0;P<4;P++)f[h*4+P]=b.skinIndex.array[E*4+P],c[h*4+P]=b.skinWeight.array[E*4+P]}let w=new Dt;for(let[h,T,b]of[["position",a,3],["goal",r,4],["influences",f,4],["weights",c,4],["choice",o,3]])w.setAttribute(h,new Rt(T,b,h==="weights"));let D={transfer:e.transfer,scale:e.scale,screenH:e.screenH,joints:{value:null},projectionFromWorld:{value:new Le},embedded:{value:Number(t)}},g=new $t({uniforms:D,vertexShader:Dp,fragmentShader:Ep,depthTest:!1,transparent:!0,depthWrite:!1,blending:Qi}),u=new Dn(w,g);return u.frustumCulled=!1,u.renderOrder=10,{field:u,bind(h,T){u.visible=T>.12&&T<.998,u.visible&&(D.joints.value=n.rig.boneTexture,D.projectionFromWorld.value.multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse),w.setDrawRange(0,Math.min(s,Math.floor(e.screenH.value*17))))},dispose(){w.dispose(),g.dispose()}}}var ia=Math.PI*2,Cp=n=>Math.max(0,Math.min(1,n));function Pp(n){let e=2166136261;for(let t of String(n))e=Math.imul(e^t.charCodeAt(0),16777619);return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}function Pc(n,e,t){let i=Pp(n),s=(E,P)=>E+i()*(P-E),a=e*s(.22,.275),r=Math.min(1.24,Math.max(.76,Math.sqrt(a/197))),o=Math.ceil((a*1.14+3)*t),f=document.createElement("canvas");f.width=f.height=2*o;let c=f.getContext("2d");c.setTransform(t,0,0,t,o,o),c.lineJoin="bevel",c.lineCap="round";let d=(E,P)=>[Math.cos(P)*E,Math.sin(P)*E],p=(E,P,C)=>[E[0]+(P[0]-E[0])*C,E[1]+(P[1]-E[1])*C];function U(E,P,C=1){let l=Math.atan2(E[1][1]-E[0][1],E[1][0]-E[0][0]),$=-Math.sin(l)*r*.74,x=Math.cos(l)*r*.74,S=(B,y,M,O,L)=>{c.beginPath(),c.moveTo(E[0][0]+B,E[0][1]+y);for(let X=1;X<E.length;++X)c.lineTo(E[X][0]+B,E[X][1]+y);c.globalAlpha=Cp(O),c.strokeStyle=M,c.lineWidth=L*r*C,c.stroke()};S($,x,"#0a0219",P*.91,1.22),S(0,0,i()<.1?"#d7c8ff":"#f6f3ff",P*1.12,.852),C>.8&&i()<.2&&S(-$,-x,"#b8cfff",P*.31,.46)}function w(E,P){for(let C=1;C<E.length;++C){let l=E[C-1],$=E[C];if($[2]>=P)return p(l,$,(P-l[2])/($[2]-l[2]))}return E[E.length-1]}let D=[],g=12+Math.floor(i()*5),u=i()*ia,h=i()*ia;for(let E=0;E<g;++E){let P=u+(E+s(-.34,.34))*ia/g,C=a*(E===0?1:s(.42,1.04))*(1+.08*Math.cos(h-P)),l=0,$=0,x=[[0,0,0]];for(;l<C;){l=Math.min(C,l+a*s(.017,.077)*(l<.16*a?.55:1)),$=$*.75+s(-.03,.03);let y=d(l,P+$+s(-.006,.006));x.push([y[0],y[1],l])}D.push({ray:x,limit:C,angle:P});let S=s(.51,.95);for(let y=1;y<x.length;++y){let M=x[y][2]/C,O=S*(1-.78*M**1.8)*s(.62,1.12);U([x[y-1],x[y]],O,1.13-.46*M)}let B=1+Math.floor(i()*3);for(let y=0;y<B;++y){let M=s(.13,.84)*C,O=w(x,M),L=P+(i()<.5?-1:1)*s(.28,1.13),X=s(.055,.29)*a,I=O;for(let Z=1;Z<=5;Z++){let Y=d(X*Z/5,L+s(-.091,.091)),ee=[O[0]+Y[0],O[1]+Y[1]];U([I,ee],s(.28,.62)*(1-Z*.14),.77),I=ee}}}for(let E=0;E<g;++E){let P=D[E],C=D[(E+1)%g];for(let l=0;l<5;l++){if(i()>[.87,.75,.54,.31,.18][l])continue;let $=a*[.054,.137,.256,.43,.63][l],x=$*s(.74,1.18),S=$*s(.72,1.26);if(x>P.limit||S>C.limit)continue;let B=w(P.ray,x),y=w(C.ray,S),M=p(B,y,s(.29,.71)),O=s(.91,1.048),L=[M[0]*O,M[1]*O];if(U([B,L,y],s(.38,.8)*(1-l*.107),s(.62,.94)),i()<.23){let X=w(P.ray,x*s(.7,.935));U([X,L],.36,.65),c.globalAlpha=s(.029,.106),c.fillStyle="#aef5ff",c.beginPath(),c.moveTo(...X),c.lineTo(...L),c.lineTo(...B),c.fill()}}}for(let E=0;E<44;E++){let[P,C]=d(i()**2*a*.112,i()*ia),l=s(.45,2.45)*r;c.globalAlpha=s(.22,.8),c.fillStyle=E%3?"#eefcff":"#86dce8",c.beginPath(),c.moveTo(P-l*.6,C),c.lineTo(P+l*s(-1,1),C-l),c.lineTo(P+l*.34,C+l*.43),c.fill()}let T=Array.from({length:10},(E,P)=>{let C=i()*ia,l=s(30,149)*r;return{delay:s(0,55),duration:s(385,755),x:Math.cos(C)*s(2,12)*r,y:Math.sin(C)*s(2,12)*r,vx:l*Math.cos(C),vy:l*Math.sin(C)-42*r,spin:s(-11,12),turn:s(6,19),angle:C,size:s(1.2,P<3?6.4:3.24)*r,tint:P%4===0?"#82f7ff":"#e9fbff"}}),b=D.map(({ray:E,limit:P})=>{let[C,l]=w(E,P*.41);return{angle:Math.atan2(l,C),reach:P/a}});return{image:f,half:o,radius:a,spokes:b,flakes:T,gravity:670*r}}function Tp(n,e,t,i,s){let a=ho(s+379),r=[],o=t.filter((f,c)=>c%2===0).map(({angle:f,reach:c})=>[Math.cos(f),Math.sin(f),c*i]);for(let f of n){let c=f.cx-e.x,d=f.cy-e.y,p=Math.max(...f.p.map(([D,g])=>Math.hypot(D-f.cx,g-f.cy)));if(Math.hypot(c,d)>p+i){r.push(f);continue}let U=[f.p];for(let[D,g,u]of o){if(Math.hypot(c,d)>u+p)continue;let h=[];for(let T of U){let b=T.map(([l,$])=>D*($-e.y)-g*(l-e.x));if(Math.max(...b)<16e-5||Math.min(...b)>-16e-5){h.push(T);continue}let E=[],P=[],C=1/0;for(let l=0;l<T.length;l++){let $=(l+1)%T.length,x=T[l],S=T[$],B=b[l],y=b[$];if(B>=-1e-8&&E.push(x),B<=1e-8&&P.push(x),Math.abs(B)<=1e-8&&(C=Math.min(C,Math.hypot(x[0]-e.x,x[1]-e.y))),B*y<0&&Math.min(Math.abs(B),Math.abs(y))>1e-8){let M=B/(B-y),O=[x[0]+(S[0]-x[0])*M,x[1]+(S[1]-x[1])*M];E.push(O),P.push(O),C=Math.min(C,Math.hypot(O[0]-e.x,O[1]-e.y))}}C>u||E.length<3||P.length<3?h.push(T):h.push(E,P)}U=h}if(U.length===1){r.push(f);continue}let w=D=>{let g=D.reduce((h,T)=>h+T[0],0)/D.length,u=D.reduce((h,T)=>h+T[1],0)/D.length;r.push({p:D,cx:g,cy:u,n:a(),group:a(),speed:a()})};for(let D of U)if(D.length<=4)w(D);else for(let g=1;g<D.length-1;g++)w([D[0],D[g],D[g+1]])}return r}function mp(n,e,t,i,s,a,r){let o=[],f=[],c=[],d=[],p=[];function U(u,h,T,b,E){o.push(u[0],u[1],h),f.push(T.cx,T.cy,T.n),c.push(T.speed,T.group),d.push(...b),p.push(...E)}let w=Tp(jf(n,e,t,i),s,a,r,i),D=ho(i+78);for(let u of w){let h=u.p,T=E=>{let P=h.map(([C,l],$)=>{let[x,S]=h[($+1)%h.length];return Math.abs((S-l)*(E[0]-C)-(x-C)*(E[1]-l))/Math.max(1e-6,Math.hypot(S-l,x-C))});return h.length===3?[...P,2]:P},b=7e-4+55e-5*D();for(let E=1;E<h.length-1;E++)for(let P of[h[0],h[E],h[E+1]])U(P,0,u,T(P),[0,0,1]);for(let E=0;E<h.length;E++){let P=h[E],C=h[(E+1)%h.length],l=Math.hypot(P[0]-C[0],P[1]-C[1]),$=[(C[1]-P[1])/l,(P[0]-C[0])/l,0];for(let[x,S]of[[P,0],[C,0],[C,-b],[P,0],[C,-b],[P,-b]])U(x,S,u,[1,1,1,1],$)}}let g=new Dt;for(let[u,h,T]of[["position",o,3],["centre",f,3],["tune",c,2],["boundary",d,4],["faceNormal",p,3]])g.setAttribute(u,new dt(h,T));return g}var gp=`
attribute vec3 centre,faceNormal;
attribute vec2 tune;
attribute vec4 boundary;
varying vec4 edges;
varying vec2 surface;
varying vec3 N, params;
varying float wall;
uniform vec2 strike,scale,firstMark;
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
 gl_Position=vec4(p.xy*vec2(2.,-2.)/scale,.32*horizon-.068,horizon);
 surface=position.xy/scale;
 N=spin*faceNormal;wall=1.-faceNormal.z;
 edges=boundary;params=vec3(r,g,t);
}`,Ap=Qf+`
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
  uv+=N.xy*.032*shattered/scale;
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
  through=mix(uv,screen+nn.xy*.019/scale,smoothstep(.0,.14,t));
 }
 vec3 base=studio(clamp(through,vec2(.0001),vec2(.9999)));
 if(elapsed>=0.){
  float caught=smoothstep(-.012,.006,elapsed-r1*.224);
  vec4 cracks=texture2D(web,vec2(surface.x,1.-surface.y));
  float rimPulse=exp(-abs(elapsed-.28*r1)*25.);
  if(broken)rimPulse+=exp(-abs(rupture-r2*.19)*32.);
  vec3 glint=cracks.rgb+vec3(.134,.081,.192)*rimPulse;
  glint=mix(glint,glint*.46+vec3(.08,.07,.14),daylight*.94*smoothstep(.44,.89,base.g));
  base=mix(base,glint,min(1.,cracks.a*1.55)*caught);
 }
 float reflection=pow(sat(1.-abs(uv.x-uv.y*.44-.563-look.x*.14)),12.);
 base+=vec3(.062,.093,.116)*reflection*(.4+.43*uv.y);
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
  if(wall>.5)base=glare+.16+vec3(.47,.75,.82)*(.31+r*.47);
 }
 base+=vec3(.493,.426,.682)*flash*exp(-radius*12.5);
 base+=.019*(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5);
 gl_FragColor=vec4(base,1.);
}`;function Tc(n,e,t,i){let s=new Ie,a=new Ie,r=new Ie,o=new Ie,f=new Ie,c=document.createElement("canvas"),d=new En(c);d.minFilter=At,d.generateMipmaps=!1;let p=null,U,w,D,g={scale:a,look:r,strike:o,firstMark:f,daylight:0,clock:0,elapsed:-1,rupture:-1,screenH:1,flash:0,transfer:0,violet:0,origin:new Ie,shutter:new Ke,opening:0,web:d,capture:p,mist:null},u=Object.fromEntries(Object.entries(g).map(([I,Z])=>[I,{value:Z}])),h=new $t({vertexShader:gp,fragmentShader:Ap,side:Xt,uniforms:u}),T=new vt(new Dt,h);T.frustumCulled=!1;let b=new Cn,E=new pn,P=new vt(new Ii(2,2),new $t({vertexShader:Dc,fragmentShader:Ec,uniforms:u,depthWrite:!1,depthTest:!1}));P.frustumCulled=!1,P.renderOrder=-1;let C=Cc(t,u,e),l=wc(u);E.add(P,T,C.field,l);let $=!1,x=-1,S=0,B=0,y=0,M=new G;function O(I,Z,Y,ee,K){let ne=u.shutter.value,de=i.projectionMatrix.elements[5]/(i.position.z-I.z),Q=M.copy(I).project(i),se=.5+.5*Q.x,ce=.5-.5*Q.y,De=Z-x,ge=!K&&$===ee.heavy&&ee.ready>0&&De>0&&De<.094&&Y>0&&Math.abs(ee.age)>.016?Math.min(1.35,7.2/Y):0,ze=(S-se)*ge,ue=(B-ce)*ge,$e=ge*(y/de-1),Ne=Math.hypot(ze*a.x,ue,.08*$e),Ae=Ne<.0015?0:Math.min(1,.012/Ne);ne.set(se,ce,ze*Ae,ue*Ae),u.opening.value=$e*Ae,$=ee.heavy,x=Z,S=se,B=ce,y=de}function L(I,Z,Y,ee,K){let{x:ne,y:de}=Y;x=-1,n.getDrawingBufferSize(s);let Q=I/Z;(!p||p.image.width!==s.x||p.image.height!==s.y)&&(p?.dispose(),p=new Bs(s.x,s.y),p.minFilter=At,p.magFilter=At,u.capture.value=p),a.set(Q,1),o.set(Q*ee.x,ee.y),f.set(Q*ne,de),u.screenH.value=s.y;let se=Math.min(2,devicePixelRatio,Math.sqrt(35e5/(I*Z))),ce=[K,ne,de,I,Z,se].join("/");if(ce!==U){U=ce,d.dispose(),c.width=I*se,c.height=Z*se;let ie=c.getContext("2d"),ge=Pc(K,Math.min(I*2.34,Z*2.21),se);ie.drawImage(ge.image,ne*c.width-ge.half,de*c.height-ge.half),D={spokes:ge.spokes,radius:ge.radius},d.needsUpdate=!0}let De=ce+"/"+ee.x+"/"+ee.y;w!==De&&(w=De,T.geometry.dispose(),T.geometry=mp(Q,ee.x,ee.y,K,f,D.spokes,Math.min(.255,D.radius/Z*.58)))}function X(I,Z,Y,ee,K,ne,de,Q=0,se=0,ce=0){if(n.copyFramebufferToTexture(p),u.transfer.value=Q,C.bind(i,Q),l.visible=Q>.05&&Q<.763,Q>0){let De=t.emitter.project(i);u.origin.value.set(.5+.5*De.x,.5-.5*De.y)}u.violet.value=se,u.daylight.value=ce,T.visible=ne<1.93,P.visible=ne>=0,r.set(Z,Y),Object.assign(u.mist,{value:I}),u.elapsed.value=K,u.rupture.value=ne,u.clock.value=ee,u.flash.value=de,n.render(E,b)}return{resize:L,expose:O,show:X,preheat(){return n.compileAsync(E,b)},dispose(){C.dispose(),l.material.dispose(),l.geometry.dispose(),P.material.dispose(),P.geometry.dispose(),p?.dispose(),d.dispose(),T.geometry.dispose(),h.dispose()}}}var na=class{velocity=0;constructor(e=0,t=1e3){this.value=e,this.settleMs=t}snap(e){return this.value=e,this.velocity=0,e}update(e,t){let i=Math.min(100,Math.max(0,t))/1e3,s=7/(this.settleMs/1e3),a=this.value-e,r=this.velocity+s*a,o=Math.exp(-s*i);return this.value=e+(a+r*i)*o,this.velocity=(this.velocity-s*r*i)*o,Math.abs(this.value-e)<1e-5&&Math.abs(this.velocity)<1e-5&&this.snap(e),this.value}};var sn=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),yt=(n,e,t)=>{let i=sn((t-n)/(e-n));return i*i*(3-2*i)},gc=(...n)=>new G(...n),fs=(n,e,t)=>n+(e-n)*t;function $p(n,e,t,i,s,a=n,r=t,o=i,f=t,c=i){let d=n-2.48,p=n-5.06,U=s0(d,p),{age:w,wind:D,hit:g,lift:u,flinch:h,brace:T,cross:b,heavy:E}=U,P=yt(.19,1.53,p),C=fs(sn((n-9.34)/(11.82-9.34)),yt(9.34,11.82,n),.31),l=yt(9.34,9.34+1.21,n),$=w<0?0:(E?1:.81)*Math.exp(-w*(E?18:22)),x=Z=>yt(-.087,0,Z)-yt(.017,.155,Z),S=P*(x((a+1.936)%4.17-1.49)+x((a+2.33)%7.51-2.1)),B=sn(x(n-.974)+(.345+.175*E)*h+.128*T+S)*(1-l),y=a%6.8,O=(yt(1.055,1.138,y)-yt(1.405,1.525,y)-.68*(yt(4.33,4.395,y)-yt(4.537,4.664,y)))*P*(1-l),L=.64+.187*Math.sin(a*2.05)+D*.3+l*.36,X=(1-.78*U.ready-.22*T)*(1-l),I=s?sn(s.x*2-1,-1,1):0;return{t:a,strike:U,gx:t*X+U.sign*(-.102*D+.058*b),gy:i*X+.146*D+.088*T,gazeX:r*X+.29*I*U.ready-U.sign*(.096*D+.115*b)+.091*O,gazeY:o*X+.047*O-.102*T,handX:f*X,handY:c*X,drift:(f-t)*X,breathe:Math.sin(a*2.3+.46),wind:D,hit:g,lift:u,charge:L,blink:B,slim:e,flash:$,free:P,turn:l,morph:C,colour:yt(9.34+.06,9.34+1.69,n)}}async function FE(n,{embedded:e=!1,signal:t}={}){let i=(navigator.deviceMemory||8)<4||(navigator.hardwareConcurrency||8)<4,[s,a]=await Promise.all([lc(i,t),pc()]),r=dc(n),o=new pn,f=new Qt(28,1,.012,12);o.add(s.root);let c=uc(o),d=Tc(r,e,s,f),p=new na(0,965),U=[.375,.345,.109,.105,.692,.601].map(K=>new na(0,K*1e3)),w=new Pn(6610175,.028,.72);o.add(w);let D=new ye(16769985),g=new ye(12569343),u=new ye(12557311),h=new ye(11630847),T=new ye(11127551),b=new ye(8951295),E=new ye(12297983),P=new ye(11233279),C,l,$,x,S,B,y=937,M,O=i?.85:1,L;function X(K){let ne=K.elapsed,{age:de,dolly:Q,heavy:se,follow:ce}=K.strike,De=de<0?0:Math.exp(-de*(se?15:21))*(se?1:.63),ie=yt(9.34,9.34+1.58,ne),ge=yt(.22,2.48+.2,ne),ze=fs(x-.045*ge+K.free*.186+.071*Q+$*.035*K.strike.second+$*(.112*K.strike.ready+.068*K.wind),.466+.143*$,K.focus||0),ue=fs(ze,.699+.068*$,ie),$e=fs($*(K.strike.sign*(.015*K.strike.cross-.019*K.wind)-.024*ce)+(.012+.017*K.free+.033*(K.focus||0))*K.gx,-.006+.017*Number(e),ie),Ne=fs(.136-ue*(.407-.037*$)+.013*K.gy-.009*(K.focus||0),0+.019*Number(e),ie),Ae=1.56-(.441-.146*$+.045*K.strike.second)*Q-.074*K.free-.05*ie;f.position.set($e+K.strike.sign*De*Math.sin(de*78)*.0105,Ne+De*Math.sin(de*116)*.006,Ae+.033*De*Math.sin(de*51)),f.rotation.z=K.strike.sign*De*Math.sin(de*62)*.014,f.fov=2*Math.atan(ue/(2*Ae))*180/Math.PI,f.zoom=1-.012*K.wind+.03*ce*+(de>=0)*yt(0,.094,de),f.updateProjectionMatrix(),f.updateMatrixWorld(!0),K.hit>0&&(K.rayOrigin=gc($e,Ne,Ae),K.ray=gc((M.x-.5)*ue*f.aspect/Ae,(.5-M.y)*ue/Ae,-1).normalize())}function I(K=.325,ne=.422,de=.621+.05*$,Q=.425){if(!C||!l)return;let se=C/l,ce=Math.min(.351-.123*$,.395/se),De=Math.min(.065,.09/se);S=new Ie(sn(K,.5-ce,.5+.012),sn(ne,.291,.599));let ie=Math.min(.175+.014*$,.213/se),ge=Math.min(.5+.92*ce,Math.max(.5+De,S.x+ie));B=new Ie(sn(de,ge,.5+ce),sn(Q,.299,.605)),M=S,d.resize(C,l,S,B,y)}function Z(K,ne,de=y,Q,se,ce,De){y=de,C=K,l=ne;let ie=C/l;$=1-yt(.45,1.19,ie);let ge=!i&&C>=930?1.38:1,ze=Math.min(Math.max(ge,devicePixelRatio||1),2.5,Math.sqrt((i?166e4:395e4)/(C*l)))*O;(r.getPixelRatio()!==ze||r.domElement.width!==Math.floor(C*ze)||r.domElement.height!==Math.floor(l*ze))&&r.setDrawingBufferSize(C,l,ze),x=.865+.094*$+Math.max(0,.45-ie)*.94,f.aspect=ie,I(Q,se,ce,De)}function Y(K,ne,de,Q=K){let[se,ce,De,ie,ge,ze]=U.map((Ge,Je)=>Ge.update(Je%2?de.y:de.x,ne));M=K<5.06-1.24?S:B;let ue=fs(S.x,B.x,yt(5.06-1.701,5.06-1.092,K)),$e=$p(K,$,se,ce,{x:ue},Q,De,ie,ge,ze);$e.elapsed=K,$e.focus=de.still?p.snap(+!!de.focus):p.update(+!!de.focus,ne),X($e);let Ne=s.pose($e);c.impact.position.copy(Ne),c.impact.position.z+=.118,c.impact.intensity=.044*$e.flash,c.key.intensity=2.04-.24*$e.colour,c.key.position.x=-.57+.146*se,c.rim.color.copy(u).lerp(h,$e.colour),c.rim.intensity=3.87+.52*Math.sin(Q*1.8)+2*$e.wind+.6*$e.free+1.96*$e.turn,c.other.color.copy(T).lerp(b,$e.colour),c.other.intensity=4.9+2.5*$e.hit+.508*$e.free,c.bounce.intensity=.43+.055*ce;let Ae=de.daylight||0;c.key.intensity+=.55*Ae,c.rim.color.lerp(D,.82*Ae),c.other.color.lerp(g,.88*Ae),c.bounce.intensity+=.32*Ae,o.environmentIntensity=.54+.26*Ae,w.position.copy(s.emitter),w.position.z+=.067,w.color.copy(E).lerp(P,$e.colour),w.intensity=8e-4+8e-4*$e.charge+9e-4*$e.free+.032*(yt(9.34+.09,9.34+.52,K)-yt(9.34+.58,9.34+1.18,K)),d.expose(Ne,K,ne,$e.strike,de.still),r.render(o,f),L=Ne.project(f),d.show(a,se,ce,Q,K-2.48,K-5.06,$e.flash,$e.morph,$e.colour,Ae)}async function ee(){let K=performance.now(),ne=async()=>{globalThis.scheduler?.yield?await globalThis.scheduler.yield():await new Promise(de=>setTimeout(de,0)),K=performance.now()};await ne();for(let de of Object.values(s.models)){let{map:Q,normalMap:se,roughnessMap:ce}=de.material;for(let De of[Q,se,ce])if(De){if(t?.aborted||r.getContext().isContextLost())return;r.initTexture(De),performance.now()-K>7&&await ne()}}t?.aborted||(await ne(),await Promise.all([r.compileAsync(o,f),d.preheat()]),!t?.aborted&&(await ne(),Y(0,0,{x:0,y:0}),d.show(a,0,0,0,0,.44,0,.44,.55),d.show(a,0,0,0,-2.48,-5.06,0,0,0),await t0(r,t)))}return{preheat:ee,resize:Z,frame:Y,aimAt:I,get point(){return M},get fist(){return L},lower(){O=Math.max(.64,O*.82)},dispose(){d.dispose(),a.dispose(),Uc(o,r);let K=r.getContext();K.isContextLost()||K.getExtension("WEBGL_lose_context")?.loseContext()}}}export{FE as build,$p as motion};
