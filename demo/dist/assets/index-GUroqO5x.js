(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();const Uo="180",Ih=0,ll=1,Fh=2,Nh=0,zc=1,zh=2,zn=3,ri=0,Ye=1,en=2,ii=0,ns=1,Ei=2,cl=3,hl=4,Oh=5,xi=100,Bh=101,kh=102,Hh=103,Vh=104,Gh=200,Wh=201,Xh=202,qh=203,Na=204,za=205,Yh=206,$h=207,Kh=208,jh=209,Zh=210,Jh=211,Qh=212,tu=213,eu=214,Oa=0,Ba=1,ka=2,ss=3,Ha=4,Va=5,Ga=6,Wa=7,Io=0,nu=1,iu=2,si=0,su=1,ru=2,au=3,ou=4,lu=5,cu=6,hu=7,Oc=300,rs=301,as=302,Xa=303,qa=304,kr=306,Ya=1e3,Mi=1001,$a=1002,me=1003,uu=1004,Ys=1005,bn=1006,Yr=1007,Si=1008,vn=1009,Bc=1010,kc=1011,Us=1012,Fo=1013,wi=1014,Tn=1015,ks=1016,No=1017,zo=1018,Is=1020,Hc=35902,Vc=35899,Gc=1021,Wc=1022,xn=1023,Fs=1026,Ns=1027,Oo=1028,Bo=1029,Xc=1030,ko=1031,Ho=1033,Tr=33776,Ar=33777,Rr=33778,Cr=33779,Ka=35840,ja=35841,Za=35842,Ja=35843,Qa=36196,to=37492,eo=37496,no=37808,io=37809,so=37810,ro=37811,ao=37812,oo=37813,lo=37814,co=37815,ho=37816,uo=37817,fo=37818,po=37819,mo=37820,go=37821,_o=36492,xo=36494,vo=36495,Mo=36283,So=36284,yo=36285,Eo=36286,fu=3200,qc=3201,Yc=0,du=1,wn="",on="srgb",bi="srgb-linear",Lr="linear",re="srgb",Di=7680,ul=519,pu=512,mu=513,gu=514,$c=515,_u=516,xu=517,vu=518,Mu=519,fl=35044,kn=35048,dl="300 es",An=2e3,Ur=2001;class cs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}}const Ie=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let pl=1234567;const Cs=Math.PI/180,zs=180/Math.PI;function hs(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ie[s&255]+Ie[s>>8&255]+Ie[s>>16&255]+Ie[s>>24&255]+"-"+Ie[t&255]+Ie[t>>8&255]+"-"+Ie[t>>16&15|64]+Ie[t>>24&255]+"-"+Ie[e&63|128]+Ie[e>>8&255]+"-"+Ie[e>>16&255]+Ie[e>>24&255]+Ie[n&255]+Ie[n>>8&255]+Ie[n>>16&255]+Ie[n>>24&255]).toLowerCase()}function $t(s,t,e){return Math.max(t,Math.min(e,s))}function Vo(s,t){return(s%t+t)%t}function Su(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function yu(s,t,e){return s!==t?(e-s)/(t-s):0}function Ps(s,t,e){return(1-e)*s+e*t}function Eu(s,t,e,n){return Ps(s,t,1-Math.exp(-e*n))}function wu(s,t=1){return t-Math.abs(Vo(s,t*2)-t)}function bu(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Tu(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Au(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Ru(s,t){return s+Math.random()*(t-s)}function Cu(s){return s*(.5-Math.random())}function Pu(s){s!==void 0&&(pl=s);let t=pl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Du(s){return s*Cs}function Lu(s){return s*zs}function Uu(s){return(s&s-1)===0&&s!==0}function Iu(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Fu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Nu(s,t,e,n,i){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),d=r((n-t)/2),g=a((n-t)/2);switch(i){case"XYX":s.set(o*h,l*u,l*f,o*c);break;case"YZY":s.set(l*f,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*f,o*h,o*c);break;case"XZX":s.set(o*h,l*g,l*d,o*c);break;case"YXY":s.set(l*d,o*h,l*g,o*c);break;case"ZYZ":s.set(l*g,l*d,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Ji(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Oe(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const zu={DEG2RAD:Cs,RAD2DEG:zs,generateUUID:hs,clamp:$t,euclideanModulo:Vo,mapLinear:Su,inverseLerp:yu,lerp:Ps,damp:Eu,pingpong:wu,smoothstep:bu,smootherstep:Tu,randInt:Au,randFloat:Ru,randFloatSpread:Cu,seededRandom:Pu,degToRad:Du,radToDeg:Lu,isPowerOfTwo:Uu,ceilPowerOfTwo:Iu,floorPowerOfTwo:Fu,setQuaternionFromProperEuler:Nu,normalize:Oe,denormalize:Ji};class Kt{constructor(t=0,e=0){Kt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Wn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const f=r[a+0],d=r[a+1],g=r[a+2],_=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==f||c!==d||h!==g){let m=1-o;const p=l*f+c*d+h*g+u*_,w=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){const T=Math.sqrt(b),R=Math.atan2(T,p*w);m=Math.sin(m*R)/T,o=Math.sin(o*R)/T}const v=o*w;if(l=l*m+f*v,c=c*m+d*v,h=h*m+g*v,u=u*m+_*v,m===1-o){const T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-o*d,t[e+2]=c*g+h*d+o*f-l*u,t[e+3]=h*g-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),f=l(n/2),d=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-i)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+c)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,n=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ml.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ml.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return $r.copy(this).projectOnVector(t),this.sub($r)}reflect(t){return this.sub($r.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const $r=new P,ml=new Wn;class Vt{constructor(t,e,n,i,r,a,o,l,c){Vt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],_=i[0],m=i[3],p=i[6],w=i[1],b=i[4],v=i[7],T=i[2],R=i[5],C=i[8];return r[0]=a*_+o*w+l*T,r[3]=a*m+o*b+l*R,r[6]=a*p+o*v+l*C,r[1]=c*_+h*w+u*T,r[4]=c*m+h*b+u*R,r[7]=c*p+h*v+u*C,r[2]=f*_+d*w+g*T,r[5]=f*m+d*b+g*R,r[8]=f*p+d*v+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,g=e*u+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(i*c-h*n)*_,t[2]=(o*n-i*a)*_,t[3]=f*_,t[4]=(h*e-i*l)*_,t[5]=(i*r-o*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Kr.makeScale(t,e)),this}rotate(t){return this.premultiply(Kr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Kr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Kr=new Vt;function Kc(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Os(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Ou(){const s=Os("canvas");return s.style.display="block",s}const gl={};function Bs(s){s in gl||(gl[s]=!0,console.warn(s))}function Bu(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const _l=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xl=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ku(){const s={enabled:!0,workingColorSpace:bi,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===re&&(i.r=Hn(i.r),i.g=Hn(i.g),i.b=Hn(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===re&&(i.r=is(i.r),i.g=is(i.g),i.b=is(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===wn?Lr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Bs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Bs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[bi]:{primaries:t,whitePoint:n,transfer:Lr,toXYZ:_l,fromXYZ:xl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:t,whitePoint:n,transfer:re,toXYZ:_l,fromXYZ:xl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),s}const jt=ku();function Hn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function is(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Li;class Hu{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Li===void 0&&(Li=Os("canvas")),Li.width=t.width,Li.height=t.height;const i=Li.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Li}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Os("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Hn(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Hn(e[n]/255)*255):e[n]=Hn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Vu=0;class Go{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Vu++}),this.uuid=hs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(jr(i[a].image)):r.push(jr(i[a]))}else r=jr(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function jr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Hu.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Gu=0;const Zr=new P;class Ue extends cs{constructor(t=Ue.DEFAULT_IMAGE,e=Ue.DEFAULT_MAPPING,n=Mi,i=Mi,r=bn,a=Si,o=xn,l=vn,c=Ue.DEFAULT_ANISOTROPY,h=wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gu++}),this.uuid=hs(),this.name="",this.source=new Go(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Kt(0,0),this.repeat=new Kt(1,1),this.center=new Kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Zr).x}get height(){return this.source.getSize(Zr).y}get depth(){return this.source.getSize(Zr).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Oc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ya:t.x=t.x-Math.floor(t.x);break;case Mi:t.x=t.x<0?0:1;break;case $a:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ya:t.y=t.y-Math.floor(t.y);break;case Mi:t.y=t.y<0?0:1;break;case $a:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ue.DEFAULT_IMAGE=null;Ue.DEFAULT_MAPPING=Oc;Ue.DEFAULT_ANISOTROPY=1;class ne{constructor(t=0,e=0,n=0,i=1){ne.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(c+1)/2,v=(d+1)/2,T=(p+1)/2,R=(h+f)/4,C=(u+_)/4,U=(g+m)/4;return b>v&&b>T?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=R/n,r=C/n):v>T?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=R/i,r=U/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=C/r,i=U/r),this.set(n,i,r,e),this}let w=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(u-_)/w,this.z=(f-h)/w,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Wu extends cs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ne(0,0,t,e),this.scissorTest=!1,this.viewport=new ne(0,0,t,e);const i={width:t,height:e,depth:n.depth},r=new Ue(i);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:bn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Go(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Rn extends Wu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class jc extends Ue{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=me,this.minFilter=me,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Xu extends Ue{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=me,this.minFilter=me,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ai{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,pn):pn.fromBufferAttribute(r,a),pn.applyMatrix4(t.matrixWorld),this.expandByPoint(pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$s.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$s.copy(n.boundingBox)),$s.applyMatrix4(t.matrixWorld),this.union($s)}const i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,pn),pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ds),Ks.subVectors(this.max,ds),Ui.subVectors(t.a,ds),Ii.subVectors(t.b,ds),Fi.subVectors(t.c,ds),Xn.subVectors(Ii,Ui),qn.subVectors(Fi,Ii),ci.subVectors(Ui,Fi);let e=[0,-Xn.z,Xn.y,0,-qn.z,qn.y,0,-ci.z,ci.y,Xn.z,0,-Xn.x,qn.z,0,-qn.x,ci.z,0,-ci.x,-Xn.y,Xn.x,0,-qn.y,qn.x,0,-ci.y,ci.x,0];return!Jr(e,Ui,Ii,Fi,Ks)||(e=[1,0,0,0,1,0,0,0,1],!Jr(e,Ui,Ii,Fi,Ks))?!1:(js.crossVectors(Xn,qn),e=[js.x,js.y,js.z],Jr(e,Ui,Ii,Fi,Ks))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Dn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Dn=[new P,new P,new P,new P,new P,new P,new P,new P],pn=new P,$s=new Ai,Ui=new P,Ii=new P,Fi=new P,Xn=new P,qn=new P,ci=new P,ds=new P,Ks=new P,js=new P,hi=new P;function Jr(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){hi.fromArray(s,r);const o=i.x*Math.abs(hi.x)+i.y*Math.abs(hi.y)+i.z*Math.abs(hi.z),l=t.dot(hi),c=e.dot(hi),h=n.dot(hi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const qu=new Ai,ps=new P,Qr=new P;class Ri{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):qu.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ps.subVectors(t,this.center);const e=ps.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ps,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Qr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ps.copy(t.center).add(Qr)),this.expandByPoint(ps.copy(t.center).sub(Qr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Ln=new P,ta=new P,Zs=new P,Yn=new P,ea=new P,Js=new P,na=new P;class Wo{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ln)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ln.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ln.copy(this.origin).addScaledVector(this.direction,e),Ln.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){ta.copy(t).add(e).multiplyScalar(.5),Zs.copy(e).sub(t).normalize(),Yn.copy(this.origin).sub(ta);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Zs),o=Yn.dot(this.direction),l=-Yn.dot(Zs),c=Yn.lengthSq(),h=Math.abs(1-a*a);let u,f,d,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){const _=1/h;u*=_,f*=_,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(ta).addScaledVector(Zs,f),d}intersectSphere(t,e){Ln.subVectors(t.center,this.origin);const n=Ln.dot(this.direction),i=Ln.dot(Ln)-n*n,r=t.radius*t.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Ln)!==null}intersectTriangle(t,e,n,i,r){ea.subVectors(e,t),Js.subVectors(n,t),na.crossVectors(ea,Js);let a=this.direction.dot(na),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Yn.subVectors(this.origin,t);const l=o*this.direction.dot(Js.crossVectors(Yn,Js));if(l<0)return null;const c=o*this.direction.dot(ea.cross(Yn));if(c<0||l+c>a)return null;const h=-o*Yn.dot(na);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Dt{constructor(t,e,n,i,r,a,o,l,c,h,u,f,d,g,_,m){Dt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,u,f,d,g,_,m)}set(t,e,n,i,r,a,o,l,c,h,u,f,d,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Dt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Ni.setFromMatrixColumn(t,0).length(),r=1/Ni.setFromMatrixColumn(t,1).length(),a=1/Ni.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=a*h,d=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-_*c,e[9]=-o*l,e[2]=_-f*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,g=c*h,_=c*u;e[0]=f+_*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=_+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,g=c*h,_=c*u;e[0]=f-_*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=_-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*h,d=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+_,e[1]=l*u,e[5]=_*c+f,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,d=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-f*u,e[8]=g*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-_*u}else if(t.order==="XZY"){const f=a*l,d=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=a*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Yu,t,$u)}lookAt(t,e,n){const i=this.elements;return je.subVectors(t,e),je.lengthSq()===0&&(je.z=1),je.normalize(),$n.crossVectors(n,je),$n.lengthSq()===0&&(Math.abs(n.z)===1?je.x+=1e-4:je.z+=1e-4,je.normalize(),$n.crossVectors(n,je)),$n.normalize(),Qs.crossVectors(je,$n),i[0]=$n.x,i[4]=Qs.x,i[8]=je.x,i[1]=$n.y,i[5]=Qs.y,i[9]=je.y,i[2]=$n.z,i[6]=Qs.z,i[10]=je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],_=n[6],m=n[10],p=n[14],w=n[3],b=n[7],v=n[11],T=n[15],R=i[0],C=i[4],U=i[8],S=i[12],y=i[1],D=i[5],z=i[9],k=i[13],K=i[2],X=i[6],$=i[10],J=i[14],G=i[3],at=i[7],lt=i[11],wt=i[15];return r[0]=a*R+o*y+l*K+c*G,r[4]=a*C+o*D+l*X+c*at,r[8]=a*U+o*z+l*$+c*lt,r[12]=a*S+o*k+l*J+c*wt,r[1]=h*R+u*y+f*K+d*G,r[5]=h*C+u*D+f*X+d*at,r[9]=h*U+u*z+f*$+d*lt,r[13]=h*S+u*k+f*J+d*wt,r[2]=g*R+_*y+m*K+p*G,r[6]=g*C+_*D+m*X+p*at,r[10]=g*U+_*z+m*$+p*lt,r[14]=g*S+_*k+m*J+p*wt,r[3]=w*R+b*y+v*K+T*G,r[7]=w*C+b*D+v*X+T*at,r[11]=w*U+b*z+v*$+T*lt,r[15]=w*S+b*k+v*J+T*wt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*l*u-i*c*u-r*o*f+n*c*f+i*o*d-n*l*d)+_*(+e*l*d-e*c*f+r*a*f-i*a*d+i*c*h-r*l*h)+m*(+e*c*u-e*o*d-r*a*u+n*a*d+r*o*h-n*c*h)+p*(-i*o*h-e*l*u+e*o*f+i*a*u-n*a*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],_=t[13],m=t[14],p=t[15],w=u*m*c-_*f*c+_*l*d-o*m*d-u*l*p+o*f*p,b=g*f*c-h*m*c-g*l*d+a*m*d+h*l*p-a*f*p,v=h*_*c-g*u*c+g*o*d-a*_*d-h*o*p+a*u*p,T=g*u*l-h*_*l-g*o*f+a*_*f+h*o*m-a*u*m,R=e*w+n*b+i*v+r*T;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/R;return t[0]=w*C,t[1]=(_*f*r-u*m*r-_*i*d+n*m*d+u*i*p-n*f*p)*C,t[2]=(o*m*r-_*l*r+_*i*c-n*m*c-o*i*p+n*l*p)*C,t[3]=(u*l*r-o*f*r-u*i*c+n*f*c+o*i*d-n*l*d)*C,t[4]=b*C,t[5]=(h*m*r-g*f*r+g*i*d-e*m*d-h*i*p+e*f*p)*C,t[6]=(g*l*r-a*m*r-g*i*c+e*m*c+a*i*p-e*l*p)*C,t[7]=(a*f*r-h*l*r+h*i*c-e*f*c-a*i*d+e*l*d)*C,t[8]=v*C,t[9]=(g*u*r-h*_*r-g*n*d+e*_*d+h*n*p-e*u*p)*C,t[10]=(a*_*r-g*o*r+g*n*c-e*_*c-a*n*p+e*o*p)*C,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*d-e*o*d)*C,t[12]=T*C,t[13]=(h*_*i-g*u*i+g*n*f-e*_*f-h*n*m+e*u*m)*C,t[14]=(g*o*i-a*_*i-g*n*l+e*_*l+a*n*m-e*o*m)*C,t[15]=(a*u*i-h*o*i+h*n*l-e*u*l-a*n*f+e*o*f)*C,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,g=r*u,_=a*h,m=a*u,p=o*u,w=l*c,b=l*h,v=l*u,T=n.x,R=n.y,C=n.z;return i[0]=(1-(_+p))*T,i[1]=(d+v)*T,i[2]=(g-b)*T,i[3]=0,i[4]=(d-v)*R,i[5]=(1-(f+p))*R,i[6]=(m+w)*R,i[7]=0,i[8]=(g+b)*C,i[9]=(m-w)*C,i[10]=(1-(f+_))*C,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=Ni.set(i[0],i[1],i[2]).length();const a=Ni.set(i[4],i[5],i[6]).length(),o=Ni.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],mn.copy(this);const c=1/r,h=1/a,u=1/o;return mn.elements[0]*=c,mn.elements[1]*=c,mn.elements[2]*=c,mn.elements[4]*=h,mn.elements[5]*=h,mn.elements[6]*=h,mn.elements[8]*=u,mn.elements[9]*=u,mn.elements[10]*=u,e.setFromRotationMatrix(mn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=An,l=!1){const c=this.elements,h=2*r/(e-t),u=2*r/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i);let g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===An)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Ur)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=An,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-i),f=-(e+t)/(e-t),d=-(n+i)/(n-i);let g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===An)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===Ur)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ni=new P,mn=new Dt,Yu=new P(0,0,0),$u=new P(1,1,1),$n=new P,Qs=new P,je=new P,vl=new Dt,Ml=new Wn;class fn{constructor(t=0,e=0,n=0,i=fn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin($t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$t(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-$t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return vl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(vl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ml.setFromEuler(this),this.setFromQuaternion(Ml,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}fn.DEFAULT_ORDER="XYZ";class Zc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ku=0;const Sl=new P,zi=new Wn,Un=new Dt,tr=new P,ms=new P,ju=new P,Zu=new Wn,yl=new P(1,0,0),El=new P(0,1,0),wl=new P(0,0,1),bl={type:"added"},Ju={type:"removed"},Oi={type:"childadded",child:null},ia={type:"childremoved",child:null};class Re extends cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ku++}),this.uuid=hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Re.DEFAULT_UP.clone();const t=new P,e=new fn,n=new Wn,i=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Dt},normalMatrix:{value:new Vt}}),this.matrix=new Dt,this.matrixWorld=new Dt,this.matrixAutoUpdate=Re.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zi.setFromAxisAngle(t,e),this.quaternion.multiply(zi),this}rotateOnWorldAxis(t,e){return zi.setFromAxisAngle(t,e),this.quaternion.premultiply(zi),this}rotateX(t){return this.rotateOnAxis(yl,t)}rotateY(t){return this.rotateOnAxis(El,t)}rotateZ(t){return this.rotateOnAxis(wl,t)}translateOnAxis(t,e){return Sl.copy(t).applyQuaternion(this.quaternion),this.position.add(Sl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yl,t)}translateY(t){return this.translateOnAxis(El,t)}translateZ(t){return this.translateOnAxis(wl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Un.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?tr.copy(t):tr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Un.lookAt(ms,tr,this.up):Un.lookAt(tr,ms,this.up),this.quaternion.setFromRotationMatrix(Un),i&&(Un.extractRotation(i.matrixWorld),zi.setFromRotationMatrix(Un),this.quaternion.premultiply(zi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bl),Oi.child=t,this.dispatchEvent(Oi),Oi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ju),ia.child=t,this.dispatchEvent(ia),ia.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Un.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Un.multiply(t.parent.matrixWorld)),t.applyMatrix4(Un),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bl),Oi.child=t,this.dispatchEvent(Oi),Oi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,t,ju),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,Zu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Re.DEFAULT_UP=new P(0,1,0);Re.DEFAULT_MATRIX_AUTO_UPDATE=!0;Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const gn=new P,In=new P,sa=new P,Fn=new P,Bi=new P,ki=new P,Tl=new P,ra=new P,aa=new P,oa=new P,la=new ne,ca=new ne,ha=new ne;class _n{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),gn.subVectors(t,e),i.cross(gn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){gn.subVectors(i,e),In.subVectors(n,e),sa.subVectors(t,e);const a=gn.dot(gn),o=gn.dot(In),l=gn.dot(sa),c=In.dot(In),h=In.dot(sa),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Fn)===null?!1:Fn.x>=0&&Fn.y>=0&&Fn.x+Fn.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,Fn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Fn.x),l.addScaledVector(a,Fn.y),l.addScaledVector(o,Fn.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return la.setScalar(0),ca.setScalar(0),ha.setScalar(0),la.fromBufferAttribute(t,e),ca.fromBufferAttribute(t,n),ha.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(la,r.x),a.addScaledVector(ca,r.y),a.addScaledVector(ha,r.z),a}static isFrontFacing(t,e,n,i){return gn.subVectors(n,e),In.subVectors(t,e),gn.cross(In).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gn.subVectors(this.c,this.b),In.subVectors(this.a,this.b),gn.cross(In).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return _n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return _n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return _n.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return _n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return _n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let a,o;Bi.subVectors(i,n),ki.subVectors(r,n),ra.subVectors(t,n);const l=Bi.dot(ra),c=ki.dot(ra);if(l<=0&&c<=0)return e.copy(n);aa.subVectors(t,i);const h=Bi.dot(aa),u=ki.dot(aa);if(h>=0&&u<=h)return e.copy(i);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Bi,a);oa.subVectors(t,r);const d=Bi.dot(oa),g=ki.dot(oa);if(g>=0&&d<=g)return e.copy(r);const _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(ki,o);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Tl.subVectors(r,i),o=(u-h)/(u-h+(d-g)),e.copy(i).addScaledVector(Tl,o);const p=1/(m+_+f);return a=_*p,o=f*p,e.copy(n).addScaledVector(Bi,a).addScaledVector(ki,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Jc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kn={h:0,s:0,l:0},er={h:0,s:0,l:0};function ua(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class xt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=on){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,jt.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=jt.workingColorSpace){if(t=Vo(t,1),e=$t(e,0,1),n=$t(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ua(a,r,t+1/3),this.g=ua(a,r,t),this.b=ua(a,r,t-1/3)}return jt.colorSpaceToWorking(this,i),this}setStyle(t,e=on){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=on){const n=Jc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hn(t.r),this.g=Hn(t.g),this.b=Hn(t.b),this}copyLinearToSRGB(t){return this.r=is(t.r),this.g=is(t.g),this.b=is(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=on){return jt.workingToColorSpace(Fe.copy(this),t),Math.round($t(Fe.r*255,0,255))*65536+Math.round($t(Fe.g*255,0,255))*256+Math.round($t(Fe.b*255,0,255))}getHexString(t=on){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.workingToColorSpace(Fe.copy(this),e);const n=Fe.r,i=Fe.g,r=Fe.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=jt.workingColorSpace){return jt.workingToColorSpace(Fe.copy(this),e),t.r=Fe.r,t.g=Fe.g,t.b=Fe.b,t}getStyle(t=on){jt.workingToColorSpace(Fe.copy(this),t);const e=Fe.r,n=Fe.g,i=Fe.b;return t!==on?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Kn),this.setHSL(Kn.h+t,Kn.s+e,Kn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Kn),t.getHSL(er);const n=Ps(Kn.h,er.h,e),i=Ps(Kn.s,er.s,e),r=Ps(Kn.l,er.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Fe=new xt;xt.NAMES=Jc;let Qu=0;class Ci extends cs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qu++}),this.uuid=hs(),this.name="",this.type="Material",this.blending=ns,this.side=ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Na,this.blendDst=za,this.blendEquation=xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ul,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Di,this.stencilZFail=Di,this.stencilZPass=Di,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ns&&(n.blending=this.blending),this.side!==ri&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Na&&(n.blendSrc=this.blendSrc),this.blendDst!==za&&(n.blendDst=this.blendDst),this.blendEquation!==xi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ss&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ul&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Di&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Di&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Di&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Xo extends Ci{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=Io,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ee=new P,nr=new Kt;let tf=0;class ae{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=fl,this.updateRanges=[],this.gpuType=Tn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)nr.fromBufferAttribute(this,e),nr.applyMatrix3(t),this.setXY(e,nr.x,nr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix3(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ji(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Oe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ji(e,this.array)),e}setX(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ji(e,this.array)),e}setY(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ji(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ji(e,this.array)),e}setW(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),i=Oe(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),i=Oe(i,this.array),r=Oe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==fl&&(t.usage=this.usage),t}}class Qc extends ae{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class th extends ae{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Vn extends ae{constructor(t,e,n){super(new Float32Array(t),e,n)}}let ef=0;const rn=new Dt,fa=new Re,Hi=new P,Ze=new Ai,gs=new Ai,Ae=new P;class Ve extends cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Kc(t)?th:Qc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Vt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return rn.makeRotationFromQuaternion(t),this.applyMatrix4(rn),this}rotateX(t){return rn.makeRotationX(t),this.applyMatrix4(rn),this}rotateY(t){return rn.makeRotationY(t),this.applyMatrix4(rn),this}rotateZ(t){return rn.makeRotationZ(t),this.applyMatrix4(rn),this}translate(t,e,n){return rn.makeTranslation(t,e,n),this.applyMatrix4(rn),this}scale(t,e,n){return rn.makeScale(t,e,n),this.applyMatrix4(rn),this}lookAt(t){return fa.lookAt(t),fa.updateMatrix(),this.applyMatrix4(fa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hi).negate(),this.translate(Hi.x,Hi.y,Hi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Vn(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];Ze.setFromBufferAttribute(r),this.morphTargetsRelative?(Ae.addVectors(this.boundingBox.min,Ze.min),this.boundingBox.expandByPoint(Ae),Ae.addVectors(this.boundingBox.max,Ze.max),this.boundingBox.expandByPoint(Ae)):(this.boundingBox.expandByPoint(Ze.min),this.boundingBox.expandByPoint(Ze.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ri);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const n=this.boundingSphere.center;if(Ze.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];gs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ae.addVectors(Ze.min,gs.min),Ze.expandByPoint(Ae),Ae.addVectors(Ze.max,gs.max),Ze.expandByPoint(Ae)):(Ze.expandByPoint(gs.min),Ze.expandByPoint(gs.max))}Ze.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Ae.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ae));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ae.fromBufferAttribute(o,c),l&&(Hi.fromBufferAttribute(t,c),Ae.add(Hi)),i=Math.max(i,n.distanceToSquared(Ae))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ae(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let U=0;U<n.count;U++)o[U]=new P,l[U]=new P;const c=new P,h=new P,u=new P,f=new Kt,d=new Kt,g=new Kt,_=new P,m=new P;function p(U,S,y){c.fromBufferAttribute(n,U),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,y),f.fromBufferAttribute(r,U),d.fromBufferAttribute(r,S),g.fromBufferAttribute(r,y),h.sub(c),u.sub(c),d.sub(f),g.sub(f);const D=1/(d.x*g.y-g.x*d.y);isFinite(D)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(D),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(D),o[U].add(_),o[S].add(_),o[y].add(_),l[U].add(m),l[S].add(m),l[y].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let U=0,S=w.length;U<S;++U){const y=w[U],D=y.start,z=y.count;for(let k=D,K=D+z;k<K;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}const b=new P,v=new P,T=new P,R=new P;function C(U){T.fromBufferAttribute(i,U),R.copy(T);const S=o[U];b.copy(S),b.sub(T.multiplyScalar(T.dot(S))).normalize(),v.crossVectors(R,S);const D=v.dot(l[U])<0?-1:1;a.setXYZW(U,b.x,b.y,b.z,D)}for(let U=0,S=w.length;U<S;++U){const y=w[U],D=y.start,z=y.count;for(let k=D,K=D+z;k<K;k+=3)C(t.getX(k+0)),C(t.getX(k+1)),C(t.getX(k+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ae(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,u=new P;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ae.fromBufferAttribute(t,e),Ae.normalize(),t.setXYZ(e,Ae.x,Ae.y,Ae.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let d=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new ae(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ve,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Al=new Dt,ui=new Wo,ir=new Ri,Rl=new P,sr=new P,rr=new P,ar=new P,da=new P,or=new P,Cl=new P,lr=new P;class De extends Re{constructor(t=new Ve,e=new Xo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(r&&o){or.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(da.fromBufferAttribute(u,t),a?or.addScaledVector(da,h):or.addScaledVector(da.sub(e),h))}e.add(or)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ir.copy(n.boundingSphere),ir.applyMatrix4(r),ui.copy(t.ray).recast(t.near),!(ir.containsPoint(ui.origin)===!1&&(ui.intersectSphere(ir,Rl)===null||ui.origin.distanceToSquared(Rl)>(t.far-t.near)**2))&&(Al.copy(r).invert(),ui.copy(t.ray).applyMatrix4(Al),!(n.boundingBox!==null&&ui.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ui)))}_computeIntersections(t,e,n){let i;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const m=f[g],p=a[m.materialIndex],w=Math.max(m.start,d.start),b=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let v=w,T=b;v<T;v+=3){const R=o.getX(v),C=o.getX(v+1),U=o.getX(v+2);i=cr(this,p,t,n,c,h,u,R,C,U),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const w=o.getX(m),b=o.getX(m+1),v=o.getX(m+2);i=cr(this,a,t,n,c,h,u,w,b,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const m=f[g],p=a[m.materialIndex],w=Math.max(m.start,d.start),b=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=w,T=b;v<T;v+=3){const R=v,C=v+1,U=v+2;i=cr(this,p,t,n,c,h,u,R,C,U),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const w=m,b=m+1,v=m+2;i=cr(this,a,t,n,c,h,u,w,b,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function nf(s,t,e,n,i,r,a,o){let l;if(t.side===Ye?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===ri,o),l===null)return null;lr.copy(o),lr.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(lr);return c<e.near||c>e.far?null:{distance:c,point:lr.clone(),object:s}}function cr(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,sr),s.getVertexPosition(l,rr),s.getVertexPosition(c,ar);const h=nf(s,t,e,n,sr,rr,ar,Cl);if(h){const u=new P;_n.getBarycoord(Cl,sr,rr,ar,u),i&&(h.uv=_n.getInterpolatedAttribute(i,o,l,c,u,new Kt)),r&&(h.uv1=_n.getInterpolatedAttribute(r,o,l,c,u,new Kt)),a&&(h.normal=_n.getInterpolatedAttribute(a,o,l,c,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new P,materialIndex:0};_n.getNormal(sr,rr,ar,f.normal),h.face=f,h.barycoord=u}return h}class Hs extends Ve{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Vn(c,3)),this.setAttribute("normal",new Vn(h,3)),this.setAttribute("uv",new Vn(u,2));function g(_,m,p,w,b,v,T,R,C,U,S){const y=v/C,D=T/U,z=v/2,k=T/2,K=R/2,X=C+1,$=U+1;let J=0,G=0;const at=new P;for(let lt=0;lt<$;lt++){const wt=lt*D-k;for(let Gt=0;Gt<X;Gt++){const ie=Gt*y-z;at[_]=ie*w,at[m]=wt*b,at[p]=K,c.push(at.x,at.y,at.z),at[_]=0,at[m]=0,at[p]=R>0?1:-1,h.push(at.x,at.y,at.z),u.push(Gt/C),u.push(1-lt/U),J+=1}}for(let lt=0;lt<U;lt++)for(let wt=0;wt<C;wt++){const Gt=f+wt+X*lt,ie=f+wt+X*(lt+1),ce=f+(wt+1)+X*(lt+1),Zt=f+(wt+1)+X*lt;l.push(Gt,ie,Zt),l.push(ie,ce,Zt),G+=6}o.addGroup(d,G,S),d+=G,f+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hs(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function os(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Be(s){const t={};for(let e=0;e<s.length;e++){const n=os(s[e]);for(const i in n)t[i]=n[i]}return t}function sf(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function eh(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}const rf={clone:os,merge:Be};var af=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,of=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class we extends Ci{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=af,this.fragmentShader=of,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=os(t.uniforms),this.uniformsGroups=sf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Hr extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dt,this.projectionMatrix=new Dt,this.projectionMatrixInverse=new Dt,this.coordinateSystem=An,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const jn=new P,Pl=new Kt,Dl=new Kt;class ln extends Hr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=zs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Cs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zs*2*Math.atan(Math.tan(Cs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(jn.x,jn.y).multiplyScalar(-t/jn.z),jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(jn.x,jn.y).multiplyScalar(-t/jn.z)}getViewSize(t,e){return this.getViewBounds(t,Pl,Dl),e.subVectors(Dl,Pl)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Cs*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Vi=-90,Gi=1;class lf extends Re{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new ln(Vi,Gi,t,e);i.layers=this.layers,this.add(i);const r=new ln(Vi,Gi,t,e);r.layers=this.layers,this.add(r);const a=new ln(Vi,Gi,t,e);a.layers=this.layers,this.add(a);const o=new ln(Vi,Gi,t,e);o.layers=this.layers,this.add(o);const l=new ln(Vi,Gi,t,e);l.layers=this.layers,this.add(l);const c=new ln(Vi,Gi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===An)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ur)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class nh extends Ue{constructor(t=[],e=rs,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class cf extends Rn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new nh(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Hs(5,5,5),r=new we({name:"CubemapFromEquirect",uniforms:os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ye,blending:ii});r.uniforms.tEquirect.value=e;const a=new De(i,r),o=e.minFilter;return e.minFilter===Si&&(e.minFilter=bn),new lf(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}}class Ts extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}}const hf={type:"move"};class pa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ts,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ts,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ts,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hf)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ts;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Vr extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class uf extends Ue{constructor(t=null,e=1,n=1,i,r,a,o,l,c=me,h=me,u,f){super(null,a,o,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ir extends ae{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Wi=new Dt,Ll=new Dt,hr=[],Ul=new Ai,ff=new Dt,_s=new De,xs=new Ri;class ls extends De{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ir(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,ff)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ai),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wi),Ul.copy(t.boundingBox).applyMatrix4(Wi),this.boundingBox.union(Ul)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ri),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wi),xs.copy(t.boundingSphere).applyMatrix4(Wi),this.boundingSphere.union(xs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(_s.geometry=this.geometry,_s.material=this.material,_s.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xs.copy(this.boundingSphere),xs.applyMatrix4(n),t.ray.intersectsSphere(xs)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Wi),Ll.multiplyMatrices(n,Wi),_s.matrixWorld=Ll,_s.raycast(t,hr);for(let a=0,o=hr.length;a<o;a++){const l=hr[a];l.instanceId=r,l.object=this,e.push(l)}hr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ir(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new uf(new Float32Array(i*this.count),i,this.count,Oo,Tn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ma=new P,df=new P,pf=new Vt;class gi{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=ma.subVectors(n,e).cross(df.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ma),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||pf.getNormalMatrix(t),i=this.coplanarPoint(ma).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const fi=new Ri,mf=new Kt(.5,.5),ur=new P;class qo{constructor(t=new gi,e=new gi,n=new gi,i=new gi,r=new gi,a=new gi){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=An,n=!1){const i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],_=r[9],m=r[10],p=r[11],w=r[12],b=r[13],v=r[14],T=r[15];if(i[0].setComponents(c-a,d-h,p-g,T-w).normalize(),i[1].setComponents(c+a,d+h,p+g,T+w).normalize(),i[2].setComponents(c+o,d+u,p+_,T+b).normalize(),i[3].setComponents(c-o,d-u,p-_,T-b).normalize(),n)i[4].setComponents(l,f,m,v).normalize(),i[5].setComponents(c-l,d-f,p-m,T-v).normalize();else if(i[4].setComponents(c-l,d-f,p-m,T-v).normalize(),e===An)i[5].setComponents(c+l,d+f,p+m,T+v).normalize();else if(e===Ur)i[5].setComponents(l,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),fi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fi)}intersectsSprite(t){fi.center.set(0,0,0);const e=mf.distanceTo(t.center);return fi.radius=.7071067811865476+e,fi.applyMatrix4(t.matrixWorld),this.intersectsSphere(fi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(ur.x=i.normal.x>0?t.max.x:t.min.x,ur.y=i.normal.y>0?t.max.y:t.min.y,ur.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(ur)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class gf extends Ci{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Fr=new P,Nr=new P,Il=new Dt,vs=new Wo,fr=new Ri,ga=new P,Fl=new P;class _f extends Re{constructor(t=new Ve,e=new gf){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Fr.fromBufferAttribute(e,i-1),Nr.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Fr.distanceTo(Nr);t.setAttribute("lineDistance",new Vn(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fr.copy(n.boundingSphere),fr.applyMatrix4(i),fr.radius+=r,t.ray.intersectsSphere(fr)===!1)return;Il.copy(i).invert(),vs.copy(t.ray).applyMatrix4(Il);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=d,m=g-1;_<m;_+=c){const p=h.getX(_),w=h.getX(_+1),b=dr(this,t,vs,l,p,w,_);b&&e.push(b)}if(this.isLineLoop){const _=h.getX(g-1),m=h.getX(d),p=dr(this,t,vs,l,_,m,g-1);p&&e.push(p)}}else{const d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let _=d,m=g-1;_<m;_+=c){const p=dr(this,t,vs,l,_,_+1,_);p&&e.push(p)}if(this.isLineLoop){const _=dr(this,t,vs,l,g-1,d,g-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function dr(s,t,e,n,i,r,a){const o=s.geometry.attributes.position;if(Fr.fromBufferAttribute(o,i),Nr.fromBufferAttribute(o,r),e.distanceSqToSegment(Fr,Nr,ga,Fl)>n)return;ga.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(ga);if(!(c<t.near||c>t.far))return{distance:c,point:Fl.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}const Nl=new P,zl=new P;class xf extends _f{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Nl.fromBufferAttribute(e,i),zl.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Nl.distanceTo(zl);t.setAttribute("lineDistance",new Vn(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class vf extends Ci{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Ol=new Dt,wo=new Wo,pr=new Ri,mr=new P;class Vs extends Re{constructor(t=new Ve,e=new vf){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pr.copy(n.boundingSphere),pr.applyMatrix4(i),pr.radius+=r,t.ray.intersectsSphere(pr)===!1)return;Ol.copy(i).invert(),wo.copy(t.ray).applyMatrix4(Ol);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=f,_=d;g<_;g++){const m=c.getX(g);mr.fromBufferAttribute(u,m),Bl(mr,m,l,i,t,e,this)}}else{const f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=f,_=d;g<_;g++)mr.fromBufferAttribute(u,g),Bl(mr,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Bl(s,t,e,n,i,r,a){const o=wo.distanceSqToPoint(s);if(o<e){const l=new P;wo.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Yo extends Ue{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class $o extends Ue{constructor(t,e,n=wi,i,r,a,o=me,l=me,c,h=Fs,u=1){if(h!==Fs&&h!==Ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Go(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class ih extends Ue{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Ge extends Ve{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,f=e/l,d=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const w=p*f-a;for(let b=0;b<c;b++){const v=b*u-r;g.push(v,-w,0),_.push(0,0,1),m.push(b/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<o;w++){const b=w+c*p,v=w+c*(p+1),T=w+1+c*(p+1),R=w+1+c*p;d.push(b,v,R),d.push(v,T,R)}this.setIndex(d),this.setAttribute("position",new Vn(g,3)),this.setAttribute("normal",new Vn(_,3)),this.setAttribute("uv",new Vn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ge(t.width,t.height,t.widthSegments,t.heightSegments)}}class Gs extends Ci{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yc,this.normalScale=new Kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=Io,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class sh extends Ci{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Mf extends Ci{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const _a={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Sf{constructor(t,e,n){const i=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const yf=new Sf;class Ko{constructor(t){this.manager=t!==void 0?t:yf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Ko.DEFAULT_MATERIAL_NAME="__DEFAULT";const Xi=new WeakMap;class Ef extends Ko{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=_a.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=Xi.get(a);u===void 0&&(u=[],Xi.set(a,u)),u.push({onLoad:e,onError:i})}return a}const o=Os("img");function l(){h(),e&&e(this);const u=Xi.get(this)||[];for(let f=0;f<u.length;f++){const d=u[f];d.onLoad&&d.onLoad(this)}Xi.delete(this),r.manager.itemEnd(t)}function c(u){h(),i&&i(u),_a.remove(`image:${t}`);const f=Xi.get(this)||[];for(let d=0;d<f.length;d++){const g=f[d];g.onError&&g.onError(u)}Xi.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),_a.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}}class wf extends Ko{constructor(t){super(t)}load(t,e,n,i){const r=new Ue,a=new Ef(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}}class jo extends Re{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new xt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}const xa=new Dt,kl=new P,Hl=new P;class rh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Kt(512,512),this.mapType=vn,this.map=null,this.mapPass=null,this.matrix=new Dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qo,this._frameExtents=new Kt(1,1),this._viewportCount=1,this._viewports=[new ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;kl.setFromMatrixPosition(t.matrixWorld),e.position.copy(kl),Hl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Hl),e.updateMatrixWorld(),xa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xa,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(xa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Vl=new Dt,Ms=new P,va=new P;class bf extends rh{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Kt(4,2),this._viewportCount=6,this._viewports=[new ne(2,1,1,1),new ne(0,1,1,1),new ne(3,1,1,1),new ne(1,1,1,1),new ne(3,0,1,1),new ne(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ms.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ms),va.copy(n.position),va.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(va),n.updateMatrixWorld(),i.makeTranslation(-Ms.x,-Ms.y,-Ms.z),Vl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vl,n.coordinateSystem,n.reversedDepth)}}class zr extends jo{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new bf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Zo extends Hr{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Tf extends rh{constructor(){super(new Zo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Af extends jo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.shadow=new Tf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Rf extends jo{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class Cf extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class Pf{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Gl(s,t,e,n){const i=Df(n);switch(e){case Gc:return s*t;case Oo:return s*t/i.components*i.byteLength;case Bo:return s*t/i.components*i.byteLength;case Xc:return s*t*2/i.components*i.byteLength;case ko:return s*t*2/i.components*i.byteLength;case Wc:return s*t*3/i.components*i.byteLength;case xn:return s*t*4/i.components*i.byteLength;case Ho:return s*t*4/i.components*i.byteLength;case Tr:case Ar:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Rr:case Cr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ja:case Ja:return Math.max(s,16)*Math.max(t,8)/4;case Ka:case Za:return Math.max(s,8)*Math.max(t,8)/2;case Qa:case to:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case eo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case no:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case io:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case so:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case ro:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case ao:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case oo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case lo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case co:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case ho:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case uo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case fo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case po:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case mo:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case go:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case _o:case xo:case vo:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Mo:case So:return Math.ceil(s/4)*Math.ceil(t/4)*8;case yo:case Eo:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Df(s){switch(s){case vn:case Bc:return{byteLength:1,components:1};case Us:case kc:case ks:return{byteLength:2,components:1};case No:case zo:return{byteLength:2,components:4};case wi:case Fo:case Tn:return{byteLength:4,components:1};case Hc:case Vc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Uo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Uo);function ah(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Lf(s){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],_=u[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const _=u[d];s.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var Uf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,If=`#ifdef USE_ALPHAHASH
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
#endif`,Ff=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Nf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Of=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bf=`#ifdef USE_AOMAP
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
#endif`,kf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hf=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Vf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qf=`#ifdef USE_IRIDESCENCE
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
#endif`,Yf=`#ifdef USE_BUMPMAP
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
#endif`,$f=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Qf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,td=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ed=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,nd=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,id=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,sd=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,rd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ad=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,od=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ld=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cd="gl_FragColor = linearToOutputTexel( gl_FragColor );",hd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ud=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,fd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,dd=`#ifdef USE_ENVMAP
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
#endif`,pd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,md=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,gd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_d=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Md=`#ifdef USE_GRADIENTMAP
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
}`,Sd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ed=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wd=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,bd=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Td=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ad=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pd=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Dd=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ld=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ud=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Id=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Nd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Od=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vd=`#if defined( USE_POINTS_UV )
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
#endif`,Gd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Yd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$d=`#ifdef USE_MORPHTARGETS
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
#endif`,Kd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Zd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Jd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ep=`#ifdef USE_NORMALMAP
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
#endif`,np=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ip=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ap=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,op=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,lp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,up=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,mp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,gp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,_p=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,xp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vp=`#ifdef USE_SKINNING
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
#endif`,Mp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sp=`#ifdef USE_SKINNING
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
#endif`,yp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ep=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tp=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ap=`#ifdef USE_TRANSMISSION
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
#endif`,Rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Lp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Up=`uniform sampler2D t2D;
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
}`,Ip=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Np=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Op=`#include <common>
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
}`,Bp=`#if DEPTH_PACKING == 3200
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
}`,kp=`#define DISTANCE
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
}`,Hp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wp=`uniform float scale;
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
}`,Xp=`uniform vec3 diffuse;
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
}`,qp=`#include <common>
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
}`,Yp=`uniform vec3 diffuse;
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
}`,$p=`#define LAMBERT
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
}`,Kp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,jp=`#define MATCAP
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
}`,Zp=`#define MATCAP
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
}`,Jp=`#define NORMAL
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
}`,Qp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,tm=`#define PHONG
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
}`,em=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,nm=`#define STANDARD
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
}`,im=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,sm=`#define TOON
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
}`,rm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,am=`uniform float size;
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
}`,om=`uniform vec3 diffuse;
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
}`,lm=`#include <common>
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
}`,cm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,hm=`uniform float rotation;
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
}`,um=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:Uf,alphahash_pars_fragment:If,alphamap_fragment:Ff,alphamap_pars_fragment:Nf,alphatest_fragment:zf,alphatest_pars_fragment:Of,aomap_fragment:Bf,aomap_pars_fragment:kf,batching_pars_vertex:Hf,batching_vertex:Vf,begin_vertex:Gf,beginnormal_vertex:Wf,bsdfs:Xf,iridescence_fragment:qf,bumpmap_pars_fragment:Yf,clipping_planes_fragment:$f,clipping_planes_pars_fragment:Kf,clipping_planes_pars_vertex:jf,clipping_planes_vertex:Zf,color_fragment:Jf,color_pars_fragment:Qf,color_pars_vertex:td,color_vertex:ed,common:nd,cube_uv_reflection_fragment:id,defaultnormal_vertex:sd,displacementmap_pars_vertex:rd,displacementmap_vertex:ad,emissivemap_fragment:od,emissivemap_pars_fragment:ld,colorspace_fragment:cd,colorspace_pars_fragment:hd,envmap_fragment:ud,envmap_common_pars_fragment:fd,envmap_pars_fragment:dd,envmap_pars_vertex:pd,envmap_physical_pars_fragment:bd,envmap_vertex:md,fog_vertex:gd,fog_pars_vertex:_d,fog_fragment:xd,fog_pars_fragment:vd,gradientmap_pars_fragment:Md,lightmap_pars_fragment:Sd,lights_lambert_fragment:yd,lights_lambert_pars_fragment:Ed,lights_pars_begin:wd,lights_toon_fragment:Td,lights_toon_pars_fragment:Ad,lights_phong_fragment:Rd,lights_phong_pars_fragment:Cd,lights_physical_fragment:Pd,lights_physical_pars_fragment:Dd,lights_fragment_begin:Ld,lights_fragment_maps:Ud,lights_fragment_end:Id,logdepthbuf_fragment:Fd,logdepthbuf_pars_fragment:Nd,logdepthbuf_pars_vertex:zd,logdepthbuf_vertex:Od,map_fragment:Bd,map_pars_fragment:kd,map_particle_fragment:Hd,map_particle_pars_fragment:Vd,metalnessmap_fragment:Gd,metalnessmap_pars_fragment:Wd,morphinstance_vertex:Xd,morphcolor_vertex:qd,morphnormal_vertex:Yd,morphtarget_pars_vertex:$d,morphtarget_vertex:Kd,normal_fragment_begin:jd,normal_fragment_maps:Zd,normal_pars_fragment:Jd,normal_pars_vertex:Qd,normal_vertex:tp,normalmap_pars_fragment:ep,clearcoat_normal_fragment_begin:np,clearcoat_normal_fragment_maps:ip,clearcoat_pars_fragment:sp,iridescence_pars_fragment:rp,opaque_fragment:ap,packing:op,premultiplied_alpha_fragment:lp,project_vertex:cp,dithering_fragment:hp,dithering_pars_fragment:up,roughnessmap_fragment:fp,roughnessmap_pars_fragment:dp,shadowmap_pars_fragment:pp,shadowmap_pars_vertex:mp,shadowmap_vertex:gp,shadowmask_pars_fragment:_p,skinbase_vertex:xp,skinning_pars_vertex:vp,skinning_vertex:Mp,skinnormal_vertex:Sp,specularmap_fragment:yp,specularmap_pars_fragment:Ep,tonemapping_fragment:wp,tonemapping_pars_fragment:bp,transmission_fragment:Tp,transmission_pars_fragment:Ap,uv_pars_fragment:Rp,uv_pars_vertex:Cp,uv_vertex:Pp,worldpos_vertex:Dp,background_vert:Lp,background_frag:Up,backgroundCube_vert:Ip,backgroundCube_frag:Fp,cube_vert:Np,cube_frag:zp,depth_vert:Op,depth_frag:Bp,distanceRGBA_vert:kp,distanceRGBA_frag:Hp,equirect_vert:Vp,equirect_frag:Gp,linedashed_vert:Wp,linedashed_frag:Xp,meshbasic_vert:qp,meshbasic_frag:Yp,meshlambert_vert:$p,meshlambert_frag:Kp,meshmatcap_vert:jp,meshmatcap_frag:Zp,meshnormal_vert:Jp,meshnormal_frag:Qp,meshphong_vert:tm,meshphong_frag:em,meshphysical_vert:nm,meshphysical_frag:im,meshtoon_vert:sm,meshtoon_frag:rm,points_vert:am,points_frag:om,shadow_vert:lm,shadow_frag:cm,sprite_vert:hm,sprite_frag:um},ot={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new Kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new Kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},yn={basic:{uniforms:Be([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:Be([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new xt(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:Be([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:Be([ot.common,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.roughnessmap,ot.metalnessmap,ot.fog,ot.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:Be([ot.common,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.gradientmap,ot.fog,ot.lights,{emissive:{value:new xt(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:Be([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:Be([ot.points,ot.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:Be([ot.common,ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:Be([ot.common,ot.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:Be([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:Be([ot.sprite,ot.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:Be([ot.common,ot.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:Be([ot.lights,ot.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};yn.physical={uniforms:Be([yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new Kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new Kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new Kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};const gr={r:0,b:0,g:0},di=new fn,fm=new Dt;function dm(s,t,e,n,i,r,a){const o=new xt(0);let l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(b){let v=b.isScene===!0?b.background:null;return v&&v.isTexture&&(v=(b.backgroundBlurriness>0?e:t).get(v)),v}function _(b){let v=!1;const T=g(b);T===null?p(o,l):T&&T.isColor&&(p(T,1),v=!0);const R=s.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(b,v){const T=g(v);T&&(T.isCubeTexture||T.mapping===kr)?(h===void 0&&(h=new De(new Hs(1,1,1),new we({name:"BackgroundCubeMaterial",uniforms:os(yn.backgroundCube.uniforms),vertexShader:yn.backgroundCube.vertexShader,fragmentShader:yn.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,C,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),di.copy(v.backgroundRotation),di.x*=-1,di.y*=-1,di.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(di.y*=-1,di.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(fm.makeRotationFromEuler(di)),h.material.toneMapped=jt.getTransfer(T.colorSpace)!==re,(u!==T||f!==T.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=T,f=T.version,d=s.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new De(new Ge(2,2),new we({name:"BackgroundMaterial",uniforms:os(yn.background.uniforms),vertexShader:yn.background.vertexShader,fragmentShader:yn.background.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=jt.getTransfer(T.colorSpace)!==re,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||f!==T.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=T,f=T.version,d=s.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,v){b.getRGB(gr,eh(s)),n.buffers.color.setClear(gr.r,gr.g,gr.b,v,a)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,v=1){o.set(b),l=v,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(o,l)},render:_,addToRenderList:m,dispose:w}}function pm(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,a=!1;function o(y,D,z,k,K){let X=!1;const $=u(k,z,D);r!==$&&(r=$,c(r.object)),X=d(y,k,z,K),X&&g(y,k,z,K),K!==null&&t.update(K,s.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,v(y,D,z,k),K!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function l(){return s.createVertexArray()}function c(y){return s.bindVertexArray(y)}function h(y){return s.deleteVertexArray(y)}function u(y,D,z){const k=z.wireframe===!0;let K=n[y.id];K===void 0&&(K={},n[y.id]=K);let X=K[D.id];X===void 0&&(X={},K[D.id]=X);let $=X[k];return $===void 0&&($=f(l()),X[k]=$),$}function f(y){const D=[],z=[],k=[];for(let K=0;K<e;K++)D[K]=0,z[K]=0,k[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:z,attributeDivisors:k,object:y,attributes:{},index:null}}function d(y,D,z,k){const K=r.attributes,X=D.attributes;let $=0;const J=z.getAttributes();for(const G in J)if(J[G].location>=0){const lt=K[G];let wt=X[G];if(wt===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(wt=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(wt=y.instanceColor)),lt===void 0||lt.attribute!==wt||wt&&lt.data!==wt.data)return!0;$++}return r.attributesNum!==$||r.index!==k}function g(y,D,z,k){const K={},X=D.attributes;let $=0;const J=z.getAttributes();for(const G in J)if(J[G].location>=0){let lt=X[G];lt===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(lt=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(lt=y.instanceColor));const wt={};wt.attribute=lt,lt&&lt.data&&(wt.data=lt.data),K[G]=wt,$++}r.attributes=K,r.attributesNum=$,r.index=k}function _(){const y=r.newAttributes;for(let D=0,z=y.length;D<z;D++)y[D]=0}function m(y){p(y,0)}function p(y,D){const z=r.newAttributes,k=r.enabledAttributes,K=r.attributeDivisors;z[y]=1,k[y]===0&&(s.enableVertexAttribArray(y),k[y]=1),K[y]!==D&&(s.vertexAttribDivisor(y,D),K[y]=D)}function w(){const y=r.newAttributes,D=r.enabledAttributes;for(let z=0,k=D.length;z<k;z++)D[z]!==y[z]&&(s.disableVertexAttribArray(z),D[z]=0)}function b(y,D,z,k,K,X,$){$===!0?s.vertexAttribIPointer(y,D,z,K,X):s.vertexAttribPointer(y,D,z,k,K,X)}function v(y,D,z,k){_();const K=k.attributes,X=z.getAttributes(),$=D.defaultAttributeValues;for(const J in X){const G=X[J];if(G.location>=0){let at=K[J];if(at===void 0&&(J==="instanceMatrix"&&y.instanceMatrix&&(at=y.instanceMatrix),J==="instanceColor"&&y.instanceColor&&(at=y.instanceColor)),at!==void 0){const lt=at.normalized,wt=at.itemSize,Gt=t.get(at);if(Gt===void 0)continue;const ie=Gt.buffer,ce=Gt.type,Zt=Gt.bytesPerElement,Y=ce===s.INT||ce===s.UNSIGNED_INT||at.gpuType===Fo;if(at.isInterleavedBufferAttribute){const Z=at.data,pt=Z.stride,It=at.offset;if(Z.isInstancedInterleavedBuffer){for(let H=0;H<G.locationSize;H++)p(G.location+H,Z.meshPerAttribute);y.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let H=0;H<G.locationSize;H++)m(G.location+H);s.bindBuffer(s.ARRAY_BUFFER,ie);for(let H=0;H<G.locationSize;H++)b(G.location+H,wt/G.locationSize,ce,lt,pt*Zt,(It+wt/G.locationSize*H)*Zt,Y)}else{if(at.isInstancedBufferAttribute){for(let Z=0;Z<G.locationSize;Z++)p(G.location+Z,at.meshPerAttribute);y.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Z=0;Z<G.locationSize;Z++)m(G.location+Z);s.bindBuffer(s.ARRAY_BUFFER,ie);for(let Z=0;Z<G.locationSize;Z++)b(G.location+Z,wt/G.locationSize,ce,lt,wt*Zt,wt/G.locationSize*Z*Zt,Y)}}else if($!==void 0){const lt=$[J];if(lt!==void 0)switch(lt.length){case 2:s.vertexAttrib2fv(G.location,lt);break;case 3:s.vertexAttrib3fv(G.location,lt);break;case 4:s.vertexAttrib4fv(G.location,lt);break;default:s.vertexAttrib1fv(G.location,lt)}}}}w()}function T(){U();for(const y in n){const D=n[y];for(const z in D){const k=D[z];for(const K in k)h(k[K].object),delete k[K];delete D[z]}delete n[y]}}function R(y){if(n[y.id]===void 0)return;const D=n[y.id];for(const z in D){const k=D[z];for(const K in k)h(k[K].object),delete k[K];delete D[z]}delete n[y.id]}function C(y){for(const D in n){const z=n[D];if(z[y.id]===void 0)continue;const k=z[y.id];for(const K in k)h(k[K].object),delete k[K];delete z[y.id]}}function U(){S(),a=!0,r!==i&&(r=i,c(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:U,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:R,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:m,disableUnusedAttributes:w}}function mm(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*f[_];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function gm(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(C){return!(C!==xn&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const U=C===ks&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==vn&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Tn&&!U)}function l(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),w=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,R=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:w,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:T,maxSamples:R}}function _m(s){const t=this;let e=null,n=0,i=!1,r=!1;const a=new gi,o=new Vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{const w=r?0:n,b=w*4;let v=p.clippingState||null;l.value=v,v=h(g,f,b,d);for(let T=0;T!==b;++T)v[T]=e[T];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=d+_*4,w=f.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,v=d;b!==_;++b,v+=4)a.copy(u[b]).applyMatrix4(w,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function xm(s){let t=new WeakMap;function e(a,o){return o===Xa?a.mapping=rs:o===qa&&(a.mapping=as),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Xa||o===qa)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new cf(l.height);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Qi=4,Wl=[.125,.215,.35,.446,.526,.582],vi=20,Ma=new Zo,Xl=new xt;let Sa=null,ya=0,Ea=0,wa=!1;const _i=(1+Math.sqrt(5))/2,qi=1/_i,ql=[new P(-_i,qi,0),new P(_i,qi,0),new P(-qi,0,_i),new P(qi,0,_i),new P(0,_i,-qi),new P(0,_i,qi),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],vm=new P;class Yl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){const{size:a=256,position:o=vm}=r;Sa=this._renderer.getRenderTarget(),ya=this._renderer.getActiveCubeFace(),Ea=this._renderer.getActiveMipmapLevel(),wa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Sa,ya,Ea),this._renderer.xr.enabled=wa,t.scissorTest=!1,_r(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===rs||t.mapping===as?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Sa=this._renderer.getRenderTarget(),ya=this._renderer.getActiveCubeFace(),Ea=this._renderer.getActiveMipmapLevel(),wa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:bn,minFilter:bn,generateMipmaps:!1,type:ks,format:xn,colorSpace:bi,depthBuffer:!1},i=$l(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$l(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Mm(r)),this._blurMaterial=Sm(r,t,e)}return i}_compileMaterial(t){const e=new De(this._lodPlanes[0],t);this._renderer.compile(e,Ma)}_sceneToCubeUV(t,e,n,i,r){const l=new ln(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Xl),u.toneMapping=si,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));const _=new Xo({name:"PMREM.Background",side:Ye,depthWrite:!1,depthTest:!1}),m=new De(new Hs,_);let p=!1;const w=t.background;w?w.isColor&&(_.color.copy(w),t.background=null,p=!0):(_.color.copy(Xl),p=!0);for(let b=0;b<6;b++){const v=b%3;v===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[b],r.y,r.z)):v===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[b]));const T=this._cubeSize;_r(i,v*T,b>2?T:0,T,T),u.setRenderTarget(i),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=w}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===rs||t.mapping===as;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=jl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kl());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new De(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;_r(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Ma)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=ql[(i-r-1)%ql.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new De(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*vi-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):vi;m>vi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${vi}`);const p=[];let w=0;for(let C=0;C<vi;++C){const U=C/_,S=Math.exp(-U*U/2);p.push(S),C===0?w+=S:C<m&&(w+=2*S)}for(let C=0;C<p.length;C++)p[C]=p[C]/w;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:b}=this;f.dTheta.value=g,f.mipInt.value=b-n;const v=this._sizeLods[i],T=3*v*(i>b-Qi?i-b+Qi:0),R=4*(this._cubeSize-v);_r(e,T,R,3*v,2*v),l.setRenderTarget(e),l.render(u,Ma)}}function Mm(s){const t=[],e=[],n=[];let i=s;const r=s-Qi+1+Wl.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);e.push(o);let l=1/o;a>s-Qi?l=Wl[a-s+Qi-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,_=3,m=2,p=1,w=new Float32Array(_*g*d),b=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let R=0;R<d;R++){const C=R%3*2/3-1,U=R>2?0:-1,S=[C,U,0,C+2/3,U,0,C+2/3,U+1,0,C,U,0,C+2/3,U+1,0,C,U+1,0];w.set(S,_*g*R),b.set(f,m*g*R);const y=[R,R,R,R,R,R];v.set(y,p*g*R)}const T=new Ve;T.setAttribute("position",new ae(w,_)),T.setAttribute("uv",new ae(b,m)),T.setAttribute("faceIndex",new ae(v,p)),t.push(T),i>Qi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function $l(s,t,e){const n=new Rn(s,t,e);return n.texture.mapping=kr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function _r(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Sm(s,t,e){const n=new Float32Array(vi),i=new P(0,1,0);return new we({name:"SphericalGaussianBlur",defines:{n:vi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Jo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ii,depthTest:!1,depthWrite:!1})}function Kl(){return new we({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Jo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ii,depthTest:!1,depthWrite:!1})}function jl(){return new we({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Jo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ii,depthTest:!1,depthWrite:!1})}function Jo(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function ym(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Xa||l===qa,h=l===rs||l===as;if(c||h){let u=t.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Yl(s)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return c&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new Yl(s)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Em(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Bs("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function wm(s,t,e,n){const i={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete i[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return i[f.id]===!0||(f.addEventListener("dispose",a),i[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const d in f)t.update(f[d],s.ARRAY_BUFFER)}function c(u){const f=[],d=u.index,g=u.attributes.position;let _=0;if(d!==null){const w=d.array;_=d.version;for(let b=0,v=w.length;b<v;b+=3){const T=w[b+0],R=w[b+1],C=w[b+2];f.push(T,R,R,C,C,T)}}else if(g!==void 0){const w=g.array;_=g.version;for(let b=0,v=w.length/3-1;b<v;b+=3){const T=b+0,R=b+1,C=b+2;f.push(T,R,R,C,C,T)}}else return;const m=new(Kc(f)?th:Qc)(f,1);m.version=_;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function bm(s,t,e){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){s.drawElements(n,d,r,f*a),e.update(d,n,1)}function c(f,d,g){g!==0&&(s.drawElementsInstanced(n,d,r,f*a,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/a,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,g);let p=0;for(let w=0;w<g;w++)p+=d[w]*_[w];e.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Tm(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Am(s,t,e){const n=new WeakMap,i=new ne;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let y=function(){U.dispose(),n.delete(o),o.removeEventListener("dispose",y)};var d=y;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],w=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),m===!0&&(v=3);let T=o.attributes.position.count*v,R=1;T>t.maxTextureSize&&(R=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const C=new Float32Array(T*R*4*u),U=new jc(C,T,R,u);U.type=Tn,U.needsUpdate=!0;const S=v*4;for(let D=0;D<u;D++){const z=p[D],k=w[D],K=b[D],X=T*R*4*D;for(let $=0;$<z.count;$++){const J=$*S;g===!0&&(i.fromBufferAttribute(z,$),C[X+J+0]=i.x,C[X+J+1]=i.y,C[X+J+2]=i.z,C[X+J+3]=0),_===!0&&(i.fromBufferAttribute(k,$),C[X+J+4]=i.x,C[X+J+5]=i.y,C[X+J+6]=i.z,C[X+J+7]=0),m===!0&&(i.fromBufferAttribute(K,$),C[X+J+8]=i.x,C[X+J+9]=i.y,C[X+J+10]=i.z,C[X+J+11]=K.itemSize===4?i.w:1)}}f={count:u,texture:U,size:new Kt(T,R)},n.set(o,f),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",_),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Rm(s,t,e,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function a(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}const oh=new Ue,Zl=new $o(1,1),lh=new jc,ch=new Xu,hh=new nh,Jl=[],Ql=[],tc=new Float32Array(16),ec=new Float32Array(9),nc=new Float32Array(4);function us(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=Jl[i];if(r===void 0&&(r=new Float32Array(i),Jl[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function be(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Te(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Gr(s,t){let e=Ql[t];e===void 0&&(e=new Int32Array(t),Ql[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Cm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Pm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;s.uniform2fv(this.addr,t),Te(e,t)}}function Dm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(be(e,t))return;s.uniform3fv(this.addr,t),Te(e,t)}}function Lm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;s.uniform4fv(this.addr,t),Te(e,t)}}function Um(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Te(e,t)}else{if(be(e,n))return;nc.set(n),s.uniformMatrix2fv(this.addr,!1,nc),Te(e,n)}}function Im(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Te(e,t)}else{if(be(e,n))return;ec.set(n),s.uniformMatrix3fv(this.addr,!1,ec),Te(e,n)}}function Fm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Te(e,t)}else{if(be(e,n))return;tc.set(n),s.uniformMatrix4fv(this.addr,!1,tc),Te(e,n)}}function Nm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function zm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;s.uniform2iv(this.addr,t),Te(e,t)}}function Om(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;s.uniform3iv(this.addr,t),Te(e,t)}}function Bm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;s.uniform4iv(this.addr,t),Te(e,t)}}function km(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Hm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;s.uniform2uiv(this.addr,t),Te(e,t)}}function Vm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;s.uniform3uiv(this.addr,t),Te(e,t)}}function Gm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;s.uniform4uiv(this.addr,t),Te(e,t)}}function Wm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Zl.compareFunction=$c,r=Zl):r=oh,e.setTexture2D(t||r,i)}function Xm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||ch,i)}function qm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||hh,i)}function Ym(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||lh,i)}function $m(s){switch(s){case 5126:return Cm;case 35664:return Pm;case 35665:return Dm;case 35666:return Lm;case 35674:return Um;case 35675:return Im;case 35676:return Fm;case 5124:case 35670:return Nm;case 35667:case 35671:return zm;case 35668:case 35672:return Om;case 35669:case 35673:return Bm;case 5125:return km;case 36294:return Hm;case 36295:return Vm;case 36296:return Gm;case 35678:case 36198:case 36298:case 36306:case 35682:return Wm;case 35679:case 36299:case 36307:return Xm;case 35680:case 36300:case 36308:case 36293:return qm;case 36289:case 36303:case 36311:case 36292:return Ym}}function Km(s,t){s.uniform1fv(this.addr,t)}function jm(s,t){const e=us(t,this.size,2);s.uniform2fv(this.addr,e)}function Zm(s,t){const e=us(t,this.size,3);s.uniform3fv(this.addr,e)}function Jm(s,t){const e=us(t,this.size,4);s.uniform4fv(this.addr,e)}function Qm(s,t){const e=us(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function t0(s,t){const e=us(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function e0(s,t){const e=us(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function n0(s,t){s.uniform1iv(this.addr,t)}function i0(s,t){s.uniform2iv(this.addr,t)}function s0(s,t){s.uniform3iv(this.addr,t)}function r0(s,t){s.uniform4iv(this.addr,t)}function a0(s,t){s.uniform1uiv(this.addr,t)}function o0(s,t){s.uniform2uiv(this.addr,t)}function l0(s,t){s.uniform3uiv(this.addr,t)}function c0(s,t){s.uniform4uiv(this.addr,t)}function h0(s,t,e){const n=this.cache,i=t.length,r=Gr(e,i);be(n,r)||(s.uniform1iv(this.addr,r),Te(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||oh,r[a])}function u0(s,t,e){const n=this.cache,i=t.length,r=Gr(e,i);be(n,r)||(s.uniform1iv(this.addr,r),Te(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||ch,r[a])}function f0(s,t,e){const n=this.cache,i=t.length,r=Gr(e,i);be(n,r)||(s.uniform1iv(this.addr,r),Te(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||hh,r[a])}function d0(s,t,e){const n=this.cache,i=t.length,r=Gr(e,i);be(n,r)||(s.uniform1iv(this.addr,r),Te(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||lh,r[a])}function p0(s){switch(s){case 5126:return Km;case 35664:return jm;case 35665:return Zm;case 35666:return Jm;case 35674:return Qm;case 35675:return t0;case 35676:return e0;case 5124:case 35670:return n0;case 35667:case 35671:return i0;case 35668:case 35672:return s0;case 35669:case 35673:return r0;case 5125:return a0;case 36294:return o0;case 36295:return l0;case 36296:return c0;case 35678:case 36198:case 36298:case 36306:case 35682:return h0;case 35679:case 36299:case 36307:return u0;case 35680:case 36300:case 36308:case 36293:return f0;case 36289:case 36303:case 36311:case 36292:return d0}}class m0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=$m(e.type)}}class g0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=p0(e.type)}}class _0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(t,e[o.id],n)}}}const ba=/(\w+)(\])?(\[|\.)?/g;function ic(s,t){s.seq.push(t),s.map[t.id]=t}function x0(s,t,e){const n=s.name,i=n.length;for(ba.lastIndex=0;;){const r=ba.exec(n),a=ba.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){ic(e,c===void 0?new m0(o,s,t):new g0(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new _0(o),ic(e,u)),e=u}}}class Pr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);x0(r,a,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function sc(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const v0=37297;let M0=0;function S0(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const rc=new Vt;function y0(s){jt._getMatrix(rc,jt.workingColorSpace,s);const t=`mat3( ${rc.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(s)){case Lr:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function ac(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+S0(s.getShaderSource(t),o)}else return r}function E0(s,t){const e=y0(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function w0(s,t){let e;switch(t){case su:e="Linear";break;case ru:e="Reinhard";break;case au:e="Cineon";break;case ou:e="ACESFilmic";break;case cu:e="AgX";break;case hu:e="Neutral";break;case lu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const xr=new P;function b0(){jt.getLuminanceCoefficients(xr);const s=xr.x.toFixed(4),t=xr.y.toFixed(4),e=xr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function T0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(As).join(`
`)}function A0(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function R0(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function As(s){return s!==""}function oc(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function lc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const C0=/^[ \t]*#include +<([\w\d./]+)>/gm;function bo(s){return s.replace(C0,D0)}const P0=new Map;function D0(s,t){let e=Wt[t];if(e===void 0){const n=P0.get(t);if(n!==void 0)e=Wt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return bo(e)}const L0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cc(s){return s.replace(L0,U0)}function U0(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function hc(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function I0(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===zc?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===zh?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===zn&&(t="SHADOWMAP_TYPE_VSM"),t}function F0(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case rs:case as:t="ENVMAP_TYPE_CUBE";break;case kr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function N0(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===as&&(t="ENVMAP_MODE_REFRACTION"),t}function z0(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Io:t="ENVMAP_BLENDING_MULTIPLY";break;case nu:t="ENVMAP_BLENDING_MIX";break;case iu:t="ENVMAP_BLENDING_ADD";break}return t}function O0(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function B0(s,t,e,n){const i=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=I0(e),c=F0(e),h=N0(e),u=z0(e),f=O0(e),d=T0(e),g=A0(r),_=i.createProgram();let m,p,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(As).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(As).join(`
`),p.length>0&&(p+=`
`)):(m=[hc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(As).join(`
`),p=[hc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==si?"#define TONE_MAPPING":"",e.toneMapping!==si?Wt.tonemapping_pars_fragment:"",e.toneMapping!==si?w0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,E0("linearToOutputTexel",e.outputColorSpace),b0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(As).join(`
`)),a=bo(a),a=oc(a,e),a=lc(a,e),o=bo(o),o=oc(o,e),o=lc(o,e),a=cc(a),o=cc(o),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===dl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===dl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const b=w+m+a,v=w+p+o,T=sc(i,i.VERTEX_SHADER,b),R=sc(i,i.FRAGMENT_SHADER,v);i.attachShader(_,T),i.attachShader(_,R),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function C(D){if(s.debug.checkShaderErrors){const z=i.getProgramInfoLog(_)||"",k=i.getShaderInfoLog(T)||"",K=i.getShaderInfoLog(R)||"",X=z.trim(),$=k.trim(),J=K.trim();let G=!0,at=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,T,R);else{const lt=ac(i,T,"vertex"),wt=ac(i,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+X+`
`+lt+`
`+wt)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):($===""||J==="")&&(at=!1);at&&(D.diagnostics={runnable:G,programLog:X,vertexShader:{log:$,prefix:m},fragmentShader:{log:J,prefix:p}})}i.deleteShader(T),i.deleteShader(R),U=new Pr(i,_),S=R0(i,_)}let U;this.getUniforms=function(){return U===void 0&&C(this),U};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(_,v0)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=M0++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=R,this}let k0=0;class H0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new V0(t),e.set(t,n)),n}}class V0{constructor(t){this.id=k0++,this.code=t,this.usedTimes=0}}function G0(s,t,e,n,i,r,a){const o=new Zc,l=new H0,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures;let d=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,y,D,z,k){const K=z.fog,X=k.geometry,$=S.isMeshStandardMaterial?z.environment:null,J=(S.isMeshStandardMaterial?e:t).get(S.envMap||$),G=J&&J.mapping===kr?J.image.height:null,at=g[S.type];S.precision!==null&&(d=i.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const lt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,wt=lt!==void 0?lt.length:0;let Gt=0;X.morphAttributes.position!==void 0&&(Gt=1),X.morphAttributes.normal!==void 0&&(Gt=2),X.morphAttributes.color!==void 0&&(Gt=3);let ie,ce,Zt,Y;if(at){const ee=yn[at];ie=ee.vertexShader,ce=ee.fragmentShader}else ie=S.vertexShader,ce=S.fragmentShader,l.update(S),Zt=l.getVertexShaderID(S),Y=l.getFragmentShaderID(S);const Z=s.getRenderTarget(),pt=s.state.buffers.depth.getReversed(),It=k.isInstancedMesh===!0,H=k.isBatchedMesh===!0,mt=!!S.map,Xt=!!S.matcap,A=!!J,qt=!!S.aoMap,bt=!!S.lightMap,Et=!!S.bumpMap,it=!!S.normalMap,Ot=!!S.displacementMap,ct=!!S.emissiveMap,Ct=!!S.metalnessMap,he=!!S.roughnessMap,te=S.anisotropy>0,E=S.clearcoat>0,x=S.dispersion>0,N=S.iridescence>0,W=S.sheen>0,q=S.transmission>0,V=te&&!!S.anisotropyMap,vt=E&&!!S.clearcoatMap,st=E&&!!S.clearcoatNormalMap,Tt=E&&!!S.clearcoatRoughnessMap,At=N&&!!S.iridescenceMap,et=N&&!!S.iridescenceThicknessMap,dt=W&&!!S.sheenColorMap,Ft=W&&!!S.sheenRoughnessMap,Rt=!!S.specularMap,ht=!!S.specularColorMap,Ht=!!S.specularIntensityMap,L=q&&!!S.transmissionMap,nt=q&&!!S.thicknessMap,rt=!!S.gradientMap,_t=!!S.alphaMap,Q=S.alphaTest>0,j=!!S.alphaHash,yt=!!S.extensions;let kt=si;S.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(kt=s.toneMapping);const ue={shaderID:at,shaderType:S.type,shaderName:S.name,vertexShader:ie,fragmentShader:ce,defines:S.defines,customVertexShaderID:Zt,customFragmentShaderID:Y,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:H,batchingColor:H&&k._colorsTexture!==null,instancing:It,instancingColor:It&&k.instanceColor!==null,instancingMorph:It&&k.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Z===null?s.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:bi,alphaToCoverage:!!S.alphaToCoverage,map:mt,matcap:Xt,envMap:A,envMapMode:A&&J.mapping,envMapCubeUVHeight:G,aoMap:qt,lightMap:bt,bumpMap:Et,normalMap:it,displacementMap:f&&Ot,emissiveMap:ct,normalMapObjectSpace:it&&S.normalMapType===du,normalMapTangentSpace:it&&S.normalMapType===Yc,metalnessMap:Ct,roughnessMap:he,anisotropy:te,anisotropyMap:V,clearcoat:E,clearcoatMap:vt,clearcoatNormalMap:st,clearcoatRoughnessMap:Tt,dispersion:x,iridescence:N,iridescenceMap:At,iridescenceThicknessMap:et,sheen:W,sheenColorMap:dt,sheenRoughnessMap:Ft,specularMap:Rt,specularColorMap:ht,specularIntensityMap:Ht,transmission:q,transmissionMap:L,thicknessMap:nt,gradientMap:rt,opaque:S.transparent===!1&&S.blending===ns&&S.alphaToCoverage===!1,alphaMap:_t,alphaTest:Q,alphaHash:j,combine:S.combine,mapUv:mt&&_(S.map.channel),aoMapUv:qt&&_(S.aoMap.channel),lightMapUv:bt&&_(S.lightMap.channel),bumpMapUv:Et&&_(S.bumpMap.channel),normalMapUv:it&&_(S.normalMap.channel),displacementMapUv:Ot&&_(S.displacementMap.channel),emissiveMapUv:ct&&_(S.emissiveMap.channel),metalnessMapUv:Ct&&_(S.metalnessMap.channel),roughnessMapUv:he&&_(S.roughnessMap.channel),anisotropyMapUv:V&&_(S.anisotropyMap.channel),clearcoatMapUv:vt&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:st&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Tt&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:At&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:et&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&_(S.sheenRoughnessMap.channel),specularMapUv:Rt&&_(S.specularMap.channel),specularColorMapUv:ht&&_(S.specularColorMap.channel),specularIntensityMapUv:Ht&&_(S.specularIntensityMap.channel),transmissionMapUv:L&&_(S.transmissionMap.channel),thicknessMapUv:nt&&_(S.thicknessMap.channel),alphaMapUv:_t&&_(S.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(it||te),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!X.attributes.uv&&(mt||_t),fog:!!K,useFog:S.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:pt,skinning:k.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:wt,morphTextureStride:Gt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&D.length>0,shadowMapType:s.shadowMap.type,toneMapping:kt,decodeVideoTexture:mt&&S.map.isVideoTexture===!0&&jt.getTransfer(S.map.colorSpace)===re,decodeVideoTextureEmissive:ct&&S.emissiveMap.isVideoTexture===!0&&jt.getTransfer(S.emissiveMap.colorSpace)===re,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===en,flipSided:S.side===Ye,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:yt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(yt&&S.extensions.multiDraw===!0||H)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ue.vertexUv1s=c.has(1),ue.vertexUv2s=c.has(2),ue.vertexUv3s=c.has(3),c.clear(),ue}function p(S){const y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(const D in S.defines)y.push(D),y.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(w(y,S),b(y,S),y.push(s.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function w(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function b(S,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),y.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),S.push(o.mask)}function v(S){const y=g[S.type];let D;if(y){const z=yn[y];D=rf.clone(z.uniforms)}else D=S.uniforms;return D}function T(S,y){let D;for(let z=0,k=h.length;z<k;z++){const K=h[z];if(K.cacheKey===y){D=K,++D.usedTimes;break}}return D===void 0&&(D=new B0(s,y,S,r),h.push(D)),D}function R(S){if(--S.usedTimes===0){const y=h.indexOf(S);h[y]=h[h.length-1],h.pop(),S.destroy()}}function C(S){l.remove(S)}function U(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:T,releaseProgram:R,releaseShaderCache:C,programs:h,dispose:U}}function W0(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function X0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function uc(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function fc(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u,f,d,g,_,m){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},s[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function o(u,f,d,g,_,m){const p=a(u,f,d,g,_,m);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):e.push(p)}function l(u,f,d,g,_,m){const p=a(u,f,d,g,_,m);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||X0),n.length>1&&n.sort(f||uc),i.length>1&&i.sort(f||uc)}function h(){for(let u=t,f=s.length;u<f;u++){const d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function q0(){let s=new WeakMap;function t(n,i){const r=s.get(n);let a;return r===void 0?(a=new fc,s.set(n,[a])):i>=r.length?(a=new fc,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Y0(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new xt};break;case"SpotLight":e={position:new P,direction:new P,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":e={color:new xt,position:new P,halfWidth:new P,halfHeight:new P};break}return s[t.id]=e,e}}}function $0(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let K0=0;function j0(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Z0(s){const t=new Y0,e=$0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);const i=new P,r=new Dt,a=new Dt;function o(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,w=0,b=0,v=0,T=0,R=0,C=0;c.sort(j0);for(let S=0,y=c.length;S<y;S++){const D=c[S],z=D.color,k=D.intensity,K=D.distance,X=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=z.r*k,u+=z.g*k,f+=z.b*k;else if(D.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(D.sh.coefficients[$],k);C++}else if(D.isDirectionalLight){const $=t.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const J=D.shadow,G=e.get(D);G.shadowIntensity=J.intensity,G.shadowBias=J.bias,G.shadowNormalBias=J.normalBias,G.shadowRadius=J.radius,G.shadowMapSize=J.mapSize,n.directionalShadow[d]=G,n.directionalShadowMap[d]=X,n.directionalShadowMatrix[d]=D.shadow.matrix,w++}n.directional[d]=$,d++}else if(D.isSpotLight){const $=t.get(D);$.position.setFromMatrixPosition(D.matrixWorld),$.color.copy(z).multiplyScalar(k),$.distance=K,$.coneCos=Math.cos(D.angle),$.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),$.decay=D.decay,n.spot[_]=$;const J=D.shadow;if(D.map&&(n.spotLightMap[T]=D.map,T++,J.updateMatrices(D),D.castShadow&&R++),n.spotLightMatrix[_]=J.matrix,D.castShadow){const G=e.get(D);G.shadowIntensity=J.intensity,G.shadowBias=J.bias,G.shadowNormalBias=J.normalBias,G.shadowRadius=J.radius,G.shadowMapSize=J.mapSize,n.spotShadow[_]=G,n.spotShadowMap[_]=X,v++}_++}else if(D.isRectAreaLight){const $=t.get(D);$.color.copy(z).multiplyScalar(k),$.halfWidth.set(D.width*.5,0,0),$.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=$,m++}else if(D.isPointLight){const $=t.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity),$.distance=D.distance,$.decay=D.decay,D.castShadow){const J=D.shadow,G=e.get(D);G.shadowIntensity=J.intensity,G.shadowBias=J.bias,G.shadowNormalBias=J.normalBias,G.shadowRadius=J.radius,G.shadowMapSize=J.mapSize,G.shadowCameraNear=J.camera.near,G.shadowCameraFar=J.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=D.shadow.matrix,b++}n.point[g]=$,g++}else if(D.isHemisphereLight){const $=t.get(D);$.skyColor.copy(D.color).multiplyScalar(k),$.groundColor.copy(D.groundColor).multiplyScalar(k),n.hemi[p]=$,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ot.LTC_FLOAT_1,n.rectAreaLTC2=ot.LTC_FLOAT_2):(n.rectAreaLTC1=ot.LTC_HALF_1,n.rectAreaLTC2=ot.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const U=n.hash;(U.directionalLength!==d||U.pointLength!==g||U.spotLength!==_||U.rectAreaLength!==m||U.hemiLength!==p||U.numDirectionalShadows!==w||U.numPointShadows!==b||U.numSpotShadows!==v||U.numSpotMaps!==T||U.numLightProbes!==C)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=v+T-R,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=C,U.directionalLength=d,U.pointLength=g,U.spotLength=_,U.rectAreaLength=m,U.hemiLength=p,U.numDirectionalShadows=w,U.numPointShadows=b,U.numSpotShadows=v,U.numSpotMaps=T,U.numLightProbes=C,n.version=K0++)}function l(c,h){let u=0,f=0,d=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,w=c.length;p<w;p++){const b=c[p];if(b.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),u++}else if(b.isSpotLight){const v=n.spot[d];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),d++}else if(b.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){const v=n.point[f];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function dc(s){const t=new Z0(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function J0(s){let t=new WeakMap;function e(i,r=0){const a=t.get(i);let o;return a===void 0?(o=new dc(s),t.set(i,[o])):r>=a.length?(o=new dc(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const Q0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function eg(s,t,e){let n=new qo;const i=new Kt,r=new Kt,a=new ne,o=new sh({depthPacking:qc}),l=new Mf,c={},h=e.maxTextureSize,u={[ri]:Ye,[Ye]:ri,[en]:en},f=new we({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Kt},radius:{value:4}},vertexShader:Q0,fragmentShader:tg}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new Ve;g.setAttribute("position",new ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new De(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zc;let p=this.type;this.render=function(R,C,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;const S=s.getRenderTarget(),y=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),z=s.state;z.setBlending(ii),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const k=p!==zn&&this.type===zn,K=p===zn&&this.type!==zn;for(let X=0,$=R.length;X<$;X++){const J=R[X],G=J.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);const at=G.getFrameExtents();if(i.multiply(at),r.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/at.x),i.x=r.x*at.x,G.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/at.y),i.y=r.y*at.y,G.mapSize.y=r.y)),G.map===null||k===!0||K===!0){const wt=this.type!==zn?{minFilter:me,magFilter:me}:{};G.map!==null&&G.map.dispose(),G.map=new Rn(i.x,i.y,wt),G.map.texture.name=J.name+".shadowMap",G.camera.updateProjectionMatrix()}s.setRenderTarget(G.map),s.clear();const lt=G.getViewportCount();for(let wt=0;wt<lt;wt++){const Gt=G.getViewport(wt);a.set(r.x*Gt.x,r.y*Gt.y,r.x*Gt.z,r.y*Gt.w),z.viewport(a),G.updateMatrices(J,wt),n=G.getFrustum(),v(C,U,G.camera,J,this.type)}G.isPointLightShadow!==!0&&this.type===zn&&w(G,U),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(S,y,D)};function w(R,C){const U=t.update(_);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,d.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Rn(i.x,i.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,s.setRenderTarget(R.mapPass),s.clear(),s.renderBufferDirect(C,null,U,f,_,null),d.uniforms.shadow_pass.value=R.mapPass.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,s.setRenderTarget(R.map),s.clear(),s.renderBufferDirect(C,null,U,d,_,null)}function b(R,C,U,S){let y=null;const D=U.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(D!==void 0)y=D;else if(y=U.isPointLight===!0?l:o,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const z=y.uuid,k=C.uuid;let K=c[z];K===void 0&&(K={},c[z]=K);let X=K[k];X===void 0&&(X=y.clone(),K[k]=X,C.addEventListener("dispose",T)),y=X}if(y.visible=C.visible,y.wireframe=C.wireframe,S===zn?y.side=C.shadowSide!==null?C.shadowSide:C.side:y.side=C.shadowSide!==null?C.shadowSide:u[C.side],y.alphaMap=C.alphaMap,y.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,y.map=C.map,y.clipShadows=C.clipShadows,y.clippingPlanes=C.clippingPlanes,y.clipIntersection=C.clipIntersection,y.displacementMap=C.displacementMap,y.displacementScale=C.displacementScale,y.displacementBias=C.displacementBias,y.wireframeLinewidth=C.wireframeLinewidth,y.linewidth=C.linewidth,U.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const z=s.properties.get(y);z.light=U}return y}function v(R,C,U,S,y){if(R.visible===!1)return;if(R.layers.test(C.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&y===zn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,R.matrixWorld);const k=t.update(R),K=R.material;if(Array.isArray(K)){const X=k.groups;for(let $=0,J=X.length;$<J;$++){const G=X[$],at=K[G.materialIndex];if(at&&at.visible){const lt=b(R,at,S,y);R.onBeforeShadow(s,R,C,U,k,lt,G),s.renderBufferDirect(U,null,k,lt,R,G),R.onAfterShadow(s,R,C,U,k,lt,G)}}}else if(K.visible){const X=b(R,K,S,y);R.onBeforeShadow(s,R,C,U,k,X,null),s.renderBufferDirect(U,null,k,X,R,null),R.onAfterShadow(s,R,C,U,k,X,null)}}const z=R.children;for(let k=0,K=z.length;k<K;k++)v(z[k],C,U,S,y)}function T(R){R.target.removeEventListener("dispose",T);for(const U in c){const S=c[U],y=R.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}const ng={[Oa]:Ba,[ka]:Ga,[Ha]:Wa,[ss]:Va,[Ba]:Oa,[Ga]:ka,[Wa]:Ha,[Va]:ss};function ig(s,t){function e(){let L=!1;const nt=new ne;let rt=null;const _t=new ne(0,0,0,0);return{setMask:function(Q){rt!==Q&&!L&&(s.colorMask(Q,Q,Q,Q),rt=Q)},setLocked:function(Q){L=Q},setClear:function(Q,j,yt,kt,ue){ue===!0&&(Q*=kt,j*=kt,yt*=kt),nt.set(Q,j,yt,kt),_t.equals(nt)===!1&&(s.clearColor(Q,j,yt,kt),_t.copy(nt))},reset:function(){L=!1,rt=null,_t.set(-1,0,0,0)}}}function n(){let L=!1,nt=!1,rt=null,_t=null,Q=null;return{setReversed:function(j){if(nt!==j){const yt=t.get("EXT_clip_control");j?yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.ZERO_TO_ONE_EXT):yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.NEGATIVE_ONE_TO_ONE_EXT),nt=j;const kt=Q;Q=null,this.setClear(kt)}},getReversed:function(){return nt},setTest:function(j){j?Z(s.DEPTH_TEST):pt(s.DEPTH_TEST)},setMask:function(j){rt!==j&&!L&&(s.depthMask(j),rt=j)},setFunc:function(j){if(nt&&(j=ng[j]),_t!==j){switch(j){case Oa:s.depthFunc(s.NEVER);break;case Ba:s.depthFunc(s.ALWAYS);break;case ka:s.depthFunc(s.LESS);break;case ss:s.depthFunc(s.LEQUAL);break;case Ha:s.depthFunc(s.EQUAL);break;case Va:s.depthFunc(s.GEQUAL);break;case Ga:s.depthFunc(s.GREATER);break;case Wa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}_t=j}},setLocked:function(j){L=j},setClear:function(j){Q!==j&&(nt&&(j=1-j),s.clearDepth(j),Q=j)},reset:function(){L=!1,rt=null,_t=null,Q=null,nt=!1}}}function i(){let L=!1,nt=null,rt=null,_t=null,Q=null,j=null,yt=null,kt=null,ue=null;return{setTest:function(ee){L||(ee?Z(s.STENCIL_TEST):pt(s.STENCIL_TEST))},setMask:function(ee){nt!==ee&&!L&&(s.stencilMask(ee),nt=ee)},setFunc:function(ee,Pn,Mn){(rt!==ee||_t!==Pn||Q!==Mn)&&(s.stencilFunc(ee,Pn,Mn),rt=ee,_t=Pn,Q=Mn)},setOp:function(ee,Pn,Mn){(j!==ee||yt!==Pn||kt!==Mn)&&(s.stencilOp(ee,Pn,Mn),j=ee,yt=Pn,kt=Mn)},setLocked:function(ee){L=ee},setClear:function(ee){ue!==ee&&(s.clearStencil(ee),ue=ee)},reset:function(){L=!1,nt=null,rt=null,_t=null,Q=null,j=null,yt=null,kt=null,ue=null}}}const r=new e,a=new n,o=new i,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,w=null,b=null,v=null,T=null,R=null,C=new xt(0,0,0),U=0,S=!1,y=null,D=null,z=null,k=null,K=null;const X=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,J=0;const G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(G)[1]),$=J>=1):G.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),$=J>=2);let at=null,lt={};const wt=s.getParameter(s.SCISSOR_BOX),Gt=s.getParameter(s.VIEWPORT),ie=new ne().fromArray(wt),ce=new ne().fromArray(Gt);function Zt(L,nt,rt,_t){const Q=new Uint8Array(4),j=s.createTexture();s.bindTexture(L,j),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let yt=0;yt<rt;yt++)L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?s.texImage3D(nt,0,s.RGBA,1,1,_t,0,s.RGBA,s.UNSIGNED_BYTE,Q):s.texImage2D(nt+yt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Q);return j}const Y={};Y[s.TEXTURE_2D]=Zt(s.TEXTURE_2D,s.TEXTURE_2D,1),Y[s.TEXTURE_CUBE_MAP]=Zt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[s.TEXTURE_2D_ARRAY]=Zt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Y[s.TEXTURE_3D]=Zt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Z(s.DEPTH_TEST),a.setFunc(ss),Et(!1),it(ll),Z(s.CULL_FACE),qt(ii);function Z(L){h[L]!==!0&&(s.enable(L),h[L]=!0)}function pt(L){h[L]!==!1&&(s.disable(L),h[L]=!1)}function It(L,nt){return u[L]!==nt?(s.bindFramebuffer(L,nt),u[L]=nt,L===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=nt),L===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=nt),!0):!1}function H(L,nt){let rt=d,_t=!1;if(L){rt=f.get(nt),rt===void 0&&(rt=[],f.set(nt,rt));const Q=L.textures;if(rt.length!==Q.length||rt[0]!==s.COLOR_ATTACHMENT0){for(let j=0,yt=Q.length;j<yt;j++)rt[j]=s.COLOR_ATTACHMENT0+j;rt.length=Q.length,_t=!0}}else rt[0]!==s.BACK&&(rt[0]=s.BACK,_t=!0);_t&&s.drawBuffers(rt)}function mt(L){return g!==L?(s.useProgram(L),g=L,!0):!1}const Xt={[xi]:s.FUNC_ADD,[Bh]:s.FUNC_SUBTRACT,[kh]:s.FUNC_REVERSE_SUBTRACT};Xt[Hh]=s.MIN,Xt[Vh]=s.MAX;const A={[Gh]:s.ZERO,[Wh]:s.ONE,[Xh]:s.SRC_COLOR,[Na]:s.SRC_ALPHA,[Zh]:s.SRC_ALPHA_SATURATE,[Kh]:s.DST_COLOR,[Yh]:s.DST_ALPHA,[qh]:s.ONE_MINUS_SRC_COLOR,[za]:s.ONE_MINUS_SRC_ALPHA,[jh]:s.ONE_MINUS_DST_COLOR,[$h]:s.ONE_MINUS_DST_ALPHA,[Jh]:s.CONSTANT_COLOR,[Qh]:s.ONE_MINUS_CONSTANT_COLOR,[tu]:s.CONSTANT_ALPHA,[eu]:s.ONE_MINUS_CONSTANT_ALPHA};function qt(L,nt,rt,_t,Q,j,yt,kt,ue,ee){if(L===ii){_===!0&&(pt(s.BLEND),_=!1);return}if(_===!1&&(Z(s.BLEND),_=!0),L!==Oh){if(L!==m||ee!==S){if((p!==xi||v!==xi)&&(s.blendEquation(s.FUNC_ADD),p=xi,v=xi),ee)switch(L){case ns:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ei:s.blendFunc(s.ONE,s.ONE);break;case cl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case hl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case ns:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ei:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case cl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}w=null,b=null,T=null,R=null,C.set(0,0,0),U=0,m=L,S=ee}return}Q=Q||nt,j=j||rt,yt=yt||_t,(nt!==p||Q!==v)&&(s.blendEquationSeparate(Xt[nt],Xt[Q]),p=nt,v=Q),(rt!==w||_t!==b||j!==T||yt!==R)&&(s.blendFuncSeparate(A[rt],A[_t],A[j],A[yt]),w=rt,b=_t,T=j,R=yt),(kt.equals(C)===!1||ue!==U)&&(s.blendColor(kt.r,kt.g,kt.b,ue),C.copy(kt),U=ue),m=L,S=!1}function bt(L,nt){L.side===en?pt(s.CULL_FACE):Z(s.CULL_FACE);let rt=L.side===Ye;nt&&(rt=!rt),Et(rt),L.blending===ns&&L.transparent===!1?qt(ii):qt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);const _t=L.stencilWrite;o.setTest(_t),_t&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ct(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Z(s.SAMPLE_ALPHA_TO_COVERAGE):pt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Et(L){y!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),y=L)}function it(L){L!==Ih?(Z(s.CULL_FACE),L!==D&&(L===ll?s.cullFace(s.BACK):L===Fh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):pt(s.CULL_FACE),D=L}function Ot(L){L!==z&&($&&s.lineWidth(L),z=L)}function ct(L,nt,rt){L?(Z(s.POLYGON_OFFSET_FILL),(k!==nt||K!==rt)&&(s.polygonOffset(nt,rt),k=nt,K=rt)):pt(s.POLYGON_OFFSET_FILL)}function Ct(L){L?Z(s.SCISSOR_TEST):pt(s.SCISSOR_TEST)}function he(L){L===void 0&&(L=s.TEXTURE0+X-1),at!==L&&(s.activeTexture(L),at=L)}function te(L,nt,rt){rt===void 0&&(at===null?rt=s.TEXTURE0+X-1:rt=at);let _t=lt[rt];_t===void 0&&(_t={type:void 0,texture:void 0},lt[rt]=_t),(_t.type!==L||_t.texture!==nt)&&(at!==rt&&(s.activeTexture(rt),at=rt),s.bindTexture(L,nt||Y[L]),_t.type=L,_t.texture=nt)}function E(){const L=lt[at];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function x(){try{s.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function N(){try{s.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function W(){try{s.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function q(){try{s.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function V(){try{s.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function vt(){try{s.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function st(){try{s.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Tt(){try{s.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function At(){try{s.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function et(){try{s.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function dt(L){ie.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),ie.copy(L))}function Ft(L){ce.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),ce.copy(L))}function Rt(L,nt){let rt=c.get(nt);rt===void 0&&(rt=new WeakMap,c.set(nt,rt));let _t=rt.get(L);_t===void 0&&(_t=s.getUniformBlockIndex(nt,L.name),rt.set(L,_t))}function ht(L,nt){const _t=c.get(nt).get(L);l.get(nt)!==_t&&(s.uniformBlockBinding(nt,_t,L.__bindingPointIndex),l.set(nt,_t))}function Ht(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},at=null,lt={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,w=null,b=null,v=null,T=null,R=null,C=new xt(0,0,0),U=0,S=!1,y=null,D=null,z=null,k=null,K=null,ie.set(0,0,s.canvas.width,s.canvas.height),ce.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Z,disable:pt,bindFramebuffer:It,drawBuffers:H,useProgram:mt,setBlending:qt,setMaterial:bt,setFlipSided:Et,setCullFace:it,setLineWidth:Ot,setPolygonOffset:ct,setScissorTest:Ct,activeTexture:he,bindTexture:te,unbindTexture:E,compressedTexImage2D:x,compressedTexImage3D:N,texImage2D:At,texImage3D:et,updateUBOMapping:Rt,uniformBlockBinding:ht,texStorage2D:st,texStorage3D:Tt,texSubImage2D:W,texSubImage3D:q,compressedTexSubImage2D:V,compressedTexSubImage3D:vt,scissor:dt,viewport:Ft,reset:Ht}}function sg(s,t,e,n,i,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Kt,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,x){return d?new OffscreenCanvas(E,x):Os("canvas")}function _(E,x,N){let W=1;const q=te(E);if((q.width>N||q.height>N)&&(W=N/Math.max(q.width,q.height)),W<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const V=Math.floor(W*q.width),vt=Math.floor(W*q.height);u===void 0&&(u=g(V,vt));const st=x?g(V,vt):u;return st.width=V,st.height=vt,st.getContext("2d").drawImage(E,0,0,V,vt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+q.width+"x"+q.height+") to ("+V+"x"+vt+")."),st}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+q.width+"x"+q.height+")."),E;return E}function m(E){return E.generateMipmaps}function p(E){s.generateMipmap(E)}function w(E){return E.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?s.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(E,x,N,W,q=!1){if(E!==null){if(s[E]!==void 0)return s[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let V=x;if(x===s.RED&&(N===s.FLOAT&&(V=s.R32F),N===s.HALF_FLOAT&&(V=s.R16F),N===s.UNSIGNED_BYTE&&(V=s.R8)),x===s.RED_INTEGER&&(N===s.UNSIGNED_BYTE&&(V=s.R8UI),N===s.UNSIGNED_SHORT&&(V=s.R16UI),N===s.UNSIGNED_INT&&(V=s.R32UI),N===s.BYTE&&(V=s.R8I),N===s.SHORT&&(V=s.R16I),N===s.INT&&(V=s.R32I)),x===s.RG&&(N===s.FLOAT&&(V=s.RG32F),N===s.HALF_FLOAT&&(V=s.RG16F),N===s.UNSIGNED_BYTE&&(V=s.RG8)),x===s.RG_INTEGER&&(N===s.UNSIGNED_BYTE&&(V=s.RG8UI),N===s.UNSIGNED_SHORT&&(V=s.RG16UI),N===s.UNSIGNED_INT&&(V=s.RG32UI),N===s.BYTE&&(V=s.RG8I),N===s.SHORT&&(V=s.RG16I),N===s.INT&&(V=s.RG32I)),x===s.RGB_INTEGER&&(N===s.UNSIGNED_BYTE&&(V=s.RGB8UI),N===s.UNSIGNED_SHORT&&(V=s.RGB16UI),N===s.UNSIGNED_INT&&(V=s.RGB32UI),N===s.BYTE&&(V=s.RGB8I),N===s.SHORT&&(V=s.RGB16I),N===s.INT&&(V=s.RGB32I)),x===s.RGBA_INTEGER&&(N===s.UNSIGNED_BYTE&&(V=s.RGBA8UI),N===s.UNSIGNED_SHORT&&(V=s.RGBA16UI),N===s.UNSIGNED_INT&&(V=s.RGBA32UI),N===s.BYTE&&(V=s.RGBA8I),N===s.SHORT&&(V=s.RGBA16I),N===s.INT&&(V=s.RGBA32I)),x===s.RGB&&(N===s.UNSIGNED_INT_5_9_9_9_REV&&(V=s.RGB9_E5),N===s.UNSIGNED_INT_10F_11F_11F_REV&&(V=s.R11F_G11F_B10F)),x===s.RGBA){const vt=q?Lr:jt.getTransfer(W);N===s.FLOAT&&(V=s.RGBA32F),N===s.HALF_FLOAT&&(V=s.RGBA16F),N===s.UNSIGNED_BYTE&&(V=vt===re?s.SRGB8_ALPHA8:s.RGBA8),N===s.UNSIGNED_SHORT_4_4_4_4&&(V=s.RGBA4),N===s.UNSIGNED_SHORT_5_5_5_1&&(V=s.RGB5_A1)}return(V===s.R16F||V===s.R32F||V===s.RG16F||V===s.RG32F||V===s.RGBA16F||V===s.RGBA32F)&&t.get("EXT_color_buffer_float"),V}function v(E,x){let N;return E?x===null||x===wi||x===Is?N=s.DEPTH24_STENCIL8:x===Tn?N=s.DEPTH32F_STENCIL8:x===Us&&(N=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===wi||x===Is?N=s.DEPTH_COMPONENT24:x===Tn?N=s.DEPTH_COMPONENT32F:x===Us&&(N=s.DEPTH_COMPONENT16),N}function T(E,x){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==me&&E.minFilter!==bn?Math.log2(Math.max(x.width,x.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?x.mipmaps.length:1}function R(E){const x=E.target;x.removeEventListener("dispose",R),U(x),x.isVideoTexture&&h.delete(x)}function C(E){const x=E.target;x.removeEventListener("dispose",C),y(x)}function U(E){const x=n.get(E);if(x.__webglInit===void 0)return;const N=E.source,W=f.get(N);if(W){const q=W[x.__cacheKey];q.usedTimes--,q.usedTimes===0&&S(E),Object.keys(W).length===0&&f.delete(N)}n.remove(E)}function S(E){const x=n.get(E);s.deleteTexture(x.__webglTexture);const N=E.source,W=f.get(N);delete W[x.__cacheKey],a.memory.textures--}function y(E){const x=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(x.__webglFramebuffer[W]))for(let q=0;q<x.__webglFramebuffer[W].length;q++)s.deleteFramebuffer(x.__webglFramebuffer[W][q]);else s.deleteFramebuffer(x.__webglFramebuffer[W]);x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer[W])}else{if(Array.isArray(x.__webglFramebuffer))for(let W=0;W<x.__webglFramebuffer.length;W++)s.deleteFramebuffer(x.__webglFramebuffer[W]);else s.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&s.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let W=0;W<x.__webglColorRenderbuffer.length;W++)x.__webglColorRenderbuffer[W]&&s.deleteRenderbuffer(x.__webglColorRenderbuffer[W]);x.__webglDepthRenderbuffer&&s.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const N=E.textures;for(let W=0,q=N.length;W<q;W++){const V=n.get(N[W]);V.__webglTexture&&(s.deleteTexture(V.__webglTexture),a.memory.textures--),n.remove(N[W])}n.remove(E)}let D=0;function z(){D=0}function k(){const E=D;return E>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+i.maxTextures),D+=1,E}function K(E){const x=[];return x.push(E.wrapS),x.push(E.wrapT),x.push(E.wrapR||0),x.push(E.magFilter),x.push(E.minFilter),x.push(E.anisotropy),x.push(E.internalFormat),x.push(E.format),x.push(E.type),x.push(E.generateMipmaps),x.push(E.premultiplyAlpha),x.push(E.flipY),x.push(E.unpackAlignment),x.push(E.colorSpace),x.join()}function X(E,x){const N=n.get(E);if(E.isVideoTexture&&Ct(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&N.__version!==E.version){const W=E.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(N,E,x);return}}else E.isExternalTexture&&(N.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,N.__webglTexture,s.TEXTURE0+x)}function $(E,x){const N=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&N.__version!==E.version){Y(N,E,x);return}e.bindTexture(s.TEXTURE_2D_ARRAY,N.__webglTexture,s.TEXTURE0+x)}function J(E,x){const N=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&N.__version!==E.version){Y(N,E,x);return}e.bindTexture(s.TEXTURE_3D,N.__webglTexture,s.TEXTURE0+x)}function G(E,x){const N=n.get(E);if(E.version>0&&N.__version!==E.version){Z(N,E,x);return}e.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+x)}const at={[Ya]:s.REPEAT,[Mi]:s.CLAMP_TO_EDGE,[$a]:s.MIRRORED_REPEAT},lt={[me]:s.NEAREST,[uu]:s.NEAREST_MIPMAP_NEAREST,[Ys]:s.NEAREST_MIPMAP_LINEAR,[bn]:s.LINEAR,[Yr]:s.LINEAR_MIPMAP_NEAREST,[Si]:s.LINEAR_MIPMAP_LINEAR},wt={[pu]:s.NEVER,[Mu]:s.ALWAYS,[mu]:s.LESS,[$c]:s.LEQUAL,[gu]:s.EQUAL,[vu]:s.GEQUAL,[_u]:s.GREATER,[xu]:s.NOTEQUAL};function Gt(E,x){if(x.type===Tn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===bn||x.magFilter===Yr||x.magFilter===Ys||x.magFilter===Si||x.minFilter===bn||x.minFilter===Yr||x.minFilter===Ys||x.minFilter===Si)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(E,s.TEXTURE_WRAP_S,at[x.wrapS]),s.texParameteri(E,s.TEXTURE_WRAP_T,at[x.wrapT]),(E===s.TEXTURE_3D||E===s.TEXTURE_2D_ARRAY)&&s.texParameteri(E,s.TEXTURE_WRAP_R,at[x.wrapR]),s.texParameteri(E,s.TEXTURE_MAG_FILTER,lt[x.magFilter]),s.texParameteri(E,s.TEXTURE_MIN_FILTER,lt[x.minFilter]),x.compareFunction&&(s.texParameteri(E,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(E,s.TEXTURE_COMPARE_FUNC,wt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===me||x.minFilter!==Ys&&x.minFilter!==Si||x.type===Tn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const N=t.get("EXT_texture_filter_anisotropic");s.texParameterf(E,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,i.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function ie(E,x){let N=!1;E.__webglInit===void 0&&(E.__webglInit=!0,x.addEventListener("dispose",R));const W=x.source;let q=f.get(W);q===void 0&&(q={},f.set(W,q));const V=K(x);if(V!==E.__cacheKey){q[V]===void 0&&(q[V]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,N=!0),q[V].usedTimes++;const vt=q[E.__cacheKey];vt!==void 0&&(q[E.__cacheKey].usedTimes--,vt.usedTimes===0&&S(x)),E.__cacheKey=V,E.__webglTexture=q[V].texture}return N}function ce(E,x,N){return Math.floor(Math.floor(E/N)/x)}function Zt(E,x,N,W){const V=E.updateRanges;if(V.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,x.width,x.height,N,W,x.data);else{V.sort((et,dt)=>et.start-dt.start);let vt=0;for(let et=1;et<V.length;et++){const dt=V[vt],Ft=V[et],Rt=dt.start+dt.count,ht=ce(Ft.start,x.width,4),Ht=ce(dt.start,x.width,4);Ft.start<=Rt+1&&ht===Ht&&ce(Ft.start+Ft.count-1,x.width,4)===ht?dt.count=Math.max(dt.count,Ft.start+Ft.count-dt.start):(++vt,V[vt]=Ft)}V.length=vt+1;const st=s.getParameter(s.UNPACK_ROW_LENGTH),Tt=s.getParameter(s.UNPACK_SKIP_PIXELS),At=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,x.width);for(let et=0,dt=V.length;et<dt;et++){const Ft=V[et],Rt=Math.floor(Ft.start/4),ht=Math.ceil(Ft.count/4),Ht=Rt%x.width,L=Math.floor(Rt/x.width),nt=ht,rt=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ht),s.pixelStorei(s.UNPACK_SKIP_ROWS,L),e.texSubImage2D(s.TEXTURE_2D,0,Ht,L,nt,rt,N,W,x.data)}E.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,st),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Tt),s.pixelStorei(s.UNPACK_SKIP_ROWS,At)}}function Y(E,x,N){let W=s.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(W=s.TEXTURE_2D_ARRAY),x.isData3DTexture&&(W=s.TEXTURE_3D);const q=ie(E,x),V=x.source;e.bindTexture(W,E.__webglTexture,s.TEXTURE0+N);const vt=n.get(V);if(V.version!==vt.__version||q===!0){e.activeTexture(s.TEXTURE0+N);const st=jt.getPrimaries(jt.workingColorSpace),Tt=x.colorSpace===wn?null:jt.getPrimaries(x.colorSpace),At=x.colorSpace===wn||st===Tt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let et=_(x.image,!1,i.maxTextureSize);et=he(x,et);const dt=r.convert(x.format,x.colorSpace),Ft=r.convert(x.type);let Rt=b(x.internalFormat,dt,Ft,x.colorSpace,x.isVideoTexture);Gt(W,x);let ht;const Ht=x.mipmaps,L=x.isVideoTexture!==!0,nt=vt.__version===void 0||q===!0,rt=V.dataReady,_t=T(x,et);if(x.isDepthTexture)Rt=v(x.format===Ns,x.type),nt&&(L?e.texStorage2D(s.TEXTURE_2D,1,Rt,et.width,et.height):e.texImage2D(s.TEXTURE_2D,0,Rt,et.width,et.height,0,dt,Ft,null));else if(x.isDataTexture)if(Ht.length>0){L&&nt&&e.texStorage2D(s.TEXTURE_2D,_t,Rt,Ht[0].width,Ht[0].height);for(let Q=0,j=Ht.length;Q<j;Q++)ht=Ht[Q],L?rt&&e.texSubImage2D(s.TEXTURE_2D,Q,0,0,ht.width,ht.height,dt,Ft,ht.data):e.texImage2D(s.TEXTURE_2D,Q,Rt,ht.width,ht.height,0,dt,Ft,ht.data);x.generateMipmaps=!1}else L?(nt&&e.texStorage2D(s.TEXTURE_2D,_t,Rt,et.width,et.height),rt&&Zt(x,et,dt,Ft)):e.texImage2D(s.TEXTURE_2D,0,Rt,et.width,et.height,0,dt,Ft,et.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){L&&nt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,_t,Rt,Ht[0].width,Ht[0].height,et.depth);for(let Q=0,j=Ht.length;Q<j;Q++)if(ht=Ht[Q],x.format!==xn)if(dt!==null)if(L){if(rt)if(x.layerUpdates.size>0){const yt=Gl(ht.width,ht.height,x.format,x.type);for(const kt of x.layerUpdates){const ue=ht.data.subarray(kt*yt/ht.data.BYTES_PER_ELEMENT,(kt+1)*yt/ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,kt,ht.width,ht.height,1,dt,ue)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,ht.width,ht.height,et.depth,dt,ht.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Q,Rt,ht.width,ht.height,et.depth,0,ht.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?rt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,ht.width,ht.height,et.depth,dt,Ft,ht.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Q,Rt,ht.width,ht.height,et.depth,0,dt,Ft,ht.data)}else{L&&nt&&e.texStorage2D(s.TEXTURE_2D,_t,Rt,Ht[0].width,Ht[0].height);for(let Q=0,j=Ht.length;Q<j;Q++)ht=Ht[Q],x.format!==xn?dt!==null?L?rt&&e.compressedTexSubImage2D(s.TEXTURE_2D,Q,0,0,ht.width,ht.height,dt,ht.data):e.compressedTexImage2D(s.TEXTURE_2D,Q,Rt,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?rt&&e.texSubImage2D(s.TEXTURE_2D,Q,0,0,ht.width,ht.height,dt,Ft,ht.data):e.texImage2D(s.TEXTURE_2D,Q,Rt,ht.width,ht.height,0,dt,Ft,ht.data)}else if(x.isDataArrayTexture)if(L){if(nt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,_t,Rt,et.width,et.height,et.depth),rt)if(x.layerUpdates.size>0){const Q=Gl(et.width,et.height,x.format,x.type);for(const j of x.layerUpdates){const yt=et.data.subarray(j*Q/et.data.BYTES_PER_ELEMENT,(j+1)*Q/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,j,et.width,et.height,1,dt,Ft,yt)}x.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,dt,Ft,et.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Rt,et.width,et.height,et.depth,0,dt,Ft,et.data);else if(x.isData3DTexture)L?(nt&&e.texStorage3D(s.TEXTURE_3D,_t,Rt,et.width,et.height,et.depth),rt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,dt,Ft,et.data)):e.texImage3D(s.TEXTURE_3D,0,Rt,et.width,et.height,et.depth,0,dt,Ft,et.data);else if(x.isFramebufferTexture){if(nt)if(L)e.texStorage2D(s.TEXTURE_2D,_t,Rt,et.width,et.height);else{let Q=et.width,j=et.height;for(let yt=0;yt<_t;yt++)e.texImage2D(s.TEXTURE_2D,yt,Rt,Q,j,0,dt,Ft,null),Q>>=1,j>>=1}}else if(Ht.length>0){if(L&&nt){const Q=te(Ht[0]);e.texStorage2D(s.TEXTURE_2D,_t,Rt,Q.width,Q.height)}for(let Q=0,j=Ht.length;Q<j;Q++)ht=Ht[Q],L?rt&&e.texSubImage2D(s.TEXTURE_2D,Q,0,0,dt,Ft,ht):e.texImage2D(s.TEXTURE_2D,Q,Rt,dt,Ft,ht);x.generateMipmaps=!1}else if(L){if(nt){const Q=te(et);e.texStorage2D(s.TEXTURE_2D,_t,Rt,Q.width,Q.height)}rt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,dt,Ft,et)}else e.texImage2D(s.TEXTURE_2D,0,Rt,dt,Ft,et);m(x)&&p(W),vt.__version=V.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function Z(E,x,N){if(x.image.length!==6)return;const W=ie(E,x),q=x.source;e.bindTexture(s.TEXTURE_CUBE_MAP,E.__webglTexture,s.TEXTURE0+N);const V=n.get(q);if(q.version!==V.__version||W===!0){e.activeTexture(s.TEXTURE0+N);const vt=jt.getPrimaries(jt.workingColorSpace),st=x.colorSpace===wn?null:jt.getPrimaries(x.colorSpace),Tt=x.colorSpace===wn||vt===st?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);const At=x.isCompressedTexture||x.image[0].isCompressedTexture,et=x.image[0]&&x.image[0].isDataTexture,dt=[];for(let j=0;j<6;j++)!At&&!et?dt[j]=_(x.image[j],!0,i.maxCubemapSize):dt[j]=et?x.image[j].image:x.image[j],dt[j]=he(x,dt[j]);const Ft=dt[0],Rt=r.convert(x.format,x.colorSpace),ht=r.convert(x.type),Ht=b(x.internalFormat,Rt,ht,x.colorSpace),L=x.isVideoTexture!==!0,nt=V.__version===void 0||W===!0,rt=q.dataReady;let _t=T(x,Ft);Gt(s.TEXTURE_CUBE_MAP,x);let Q;if(At){L&&nt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,_t,Ht,Ft.width,Ft.height);for(let j=0;j<6;j++){Q=dt[j].mipmaps;for(let yt=0;yt<Q.length;yt++){const kt=Q[yt];x.format!==xn?Rt!==null?L?rt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,yt,0,0,kt.width,kt.height,Rt,kt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,yt,Ht,kt.width,kt.height,0,kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,yt,0,0,kt.width,kt.height,Rt,ht,kt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,yt,Ht,kt.width,kt.height,0,Rt,ht,kt.data)}}}else{if(Q=x.mipmaps,L&&nt){Q.length>0&&_t++;const j=te(dt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,_t,Ht,j.width,j.height)}for(let j=0;j<6;j++)if(et){L?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,dt[j].width,dt[j].height,Rt,ht,dt[j].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ht,dt[j].width,dt[j].height,0,Rt,ht,dt[j].data);for(let yt=0;yt<Q.length;yt++){const ue=Q[yt].image[j].image;L?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,yt+1,0,0,ue.width,ue.height,Rt,ht,ue.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,yt+1,Ht,ue.width,ue.height,0,Rt,ht,ue.data)}}else{L?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Rt,ht,dt[j]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ht,Rt,ht,dt[j]);for(let yt=0;yt<Q.length;yt++){const kt=Q[yt];L?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,yt+1,0,0,Rt,ht,kt.image[j]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,yt+1,Ht,Rt,ht,kt.image[j])}}}m(x)&&p(s.TEXTURE_CUBE_MAP),V.__version=q.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function pt(E,x,N,W,q,V){const vt=r.convert(N.format,N.colorSpace),st=r.convert(N.type),Tt=b(N.internalFormat,vt,st,N.colorSpace),At=n.get(x),et=n.get(N);if(et.__renderTarget=x,!At.__hasExternalTextures){const dt=Math.max(1,x.width>>V),Ft=Math.max(1,x.height>>V);q===s.TEXTURE_3D||q===s.TEXTURE_2D_ARRAY?e.texImage3D(q,V,Tt,dt,Ft,x.depth,0,vt,st,null):e.texImage2D(q,V,Tt,dt,Ft,0,vt,st,null)}e.bindFramebuffer(s.FRAMEBUFFER,E),ct(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,W,q,et.__webglTexture,0,Ot(x)):(q===s.TEXTURE_2D||q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,W,q,et.__webglTexture,V),e.bindFramebuffer(s.FRAMEBUFFER,null)}function It(E,x,N){if(s.bindRenderbuffer(s.RENDERBUFFER,E),x.depthBuffer){const W=x.depthTexture,q=W&&W.isDepthTexture?W.type:null,V=v(x.stencilBuffer,q),vt=x.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,st=Ot(x);ct(x)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,st,V,x.width,x.height):N?s.renderbufferStorageMultisample(s.RENDERBUFFER,st,V,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,V,x.width,x.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,vt,s.RENDERBUFFER,E)}else{const W=x.textures;for(let q=0;q<W.length;q++){const V=W[q],vt=r.convert(V.format,V.colorSpace),st=r.convert(V.type),Tt=b(V.internalFormat,vt,st,V.colorSpace),At=Ot(x);N&&ct(x)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,At,Tt,x.width,x.height):ct(x)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,At,Tt,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,Tt,x.width,x.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function H(E,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,E),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const W=n.get(x.depthTexture);W.__renderTarget=x,(!W.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),X(x.depthTexture,0);const q=W.__webglTexture,V=Ot(x);if(x.depthTexture.format===Fs)ct(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,q,0,V):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,q,0);else if(x.depthTexture.format===Ns)ct(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,q,0,V):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,q,0);else throw new Error("Unknown depthTexture format")}function mt(E){const x=n.get(E),N=E.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==E.depthTexture){const W=E.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),W){const q=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,W.removeEventListener("dispose",q)};W.addEventListener("dispose",q),x.__depthDisposeCallback=q}x.__boundDepthTexture=W}if(E.depthTexture&&!x.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");const W=E.texture.mipmaps;W&&W.length>0?H(x.__webglFramebuffer[0],E):H(x.__webglFramebuffer,E)}else if(N){x.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(e.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer[W]),x.__webglDepthbuffer[W]===void 0)x.__webglDepthbuffer[W]=s.createRenderbuffer(),It(x.__webglDepthbuffer[W],E,!1);else{const q=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,V=x.__webglDepthbuffer[W];s.bindRenderbuffer(s.RENDERBUFFER,V),s.framebufferRenderbuffer(s.FRAMEBUFFER,q,s.RENDERBUFFER,V)}}else{const W=E.texture.mipmaps;if(W&&W.length>0?e.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=s.createRenderbuffer(),It(x.__webglDepthbuffer,E,!1);else{const q=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,V=x.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,V),s.framebufferRenderbuffer(s.FRAMEBUFFER,q,s.RENDERBUFFER,V)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Xt(E,x,N){const W=n.get(E);x!==void 0&&pt(W.__webglFramebuffer,E,E.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),N!==void 0&&mt(E)}function A(E){const x=E.texture,N=n.get(E),W=n.get(x);E.addEventListener("dispose",C);const q=E.textures,V=E.isWebGLCubeRenderTarget===!0,vt=q.length>1;if(vt||(W.__webglTexture===void 0&&(W.__webglTexture=s.createTexture()),W.__version=x.version,a.memory.textures++),V){N.__webglFramebuffer=[];for(let st=0;st<6;st++)if(x.mipmaps&&x.mipmaps.length>0){N.__webglFramebuffer[st]=[];for(let Tt=0;Tt<x.mipmaps.length;Tt++)N.__webglFramebuffer[st][Tt]=s.createFramebuffer()}else N.__webglFramebuffer[st]=s.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){N.__webglFramebuffer=[];for(let st=0;st<x.mipmaps.length;st++)N.__webglFramebuffer[st]=s.createFramebuffer()}else N.__webglFramebuffer=s.createFramebuffer();if(vt)for(let st=0,Tt=q.length;st<Tt;st++){const At=n.get(q[st]);At.__webglTexture===void 0&&(At.__webglTexture=s.createTexture(),a.memory.textures++)}if(E.samples>0&&ct(E)===!1){N.__webglMultisampledFramebuffer=s.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let st=0;st<q.length;st++){const Tt=q[st];N.__webglColorRenderbuffer[st]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,N.__webglColorRenderbuffer[st]);const At=r.convert(Tt.format,Tt.colorSpace),et=r.convert(Tt.type),dt=b(Tt.internalFormat,At,et,Tt.colorSpace,E.isXRRenderTarget===!0),Ft=Ot(E);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ft,dt,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+st,s.RENDERBUFFER,N.__webglColorRenderbuffer[st])}s.bindRenderbuffer(s.RENDERBUFFER,null),E.depthBuffer&&(N.__webglDepthRenderbuffer=s.createRenderbuffer(),It(N.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(V){e.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture),Gt(s.TEXTURE_CUBE_MAP,x);for(let st=0;st<6;st++)if(x.mipmaps&&x.mipmaps.length>0)for(let Tt=0;Tt<x.mipmaps.length;Tt++)pt(N.__webglFramebuffer[st][Tt],E,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+st,Tt);else pt(N.__webglFramebuffer[st],E,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);m(x)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(vt){for(let st=0,Tt=q.length;st<Tt;st++){const At=q[st],et=n.get(At);let dt=s.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(dt=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(dt,et.__webglTexture),Gt(dt,At),pt(N.__webglFramebuffer,E,At,s.COLOR_ATTACHMENT0+st,dt,0),m(At)&&p(dt)}e.unbindTexture()}else{let st=s.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(st=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(st,W.__webglTexture),Gt(st,x),x.mipmaps&&x.mipmaps.length>0)for(let Tt=0;Tt<x.mipmaps.length;Tt++)pt(N.__webglFramebuffer[Tt],E,x,s.COLOR_ATTACHMENT0,st,Tt);else pt(N.__webglFramebuffer,E,x,s.COLOR_ATTACHMENT0,st,0);m(x)&&p(st),e.unbindTexture()}E.depthBuffer&&mt(E)}function qt(E){const x=E.textures;for(let N=0,W=x.length;N<W;N++){const q=x[N];if(m(q)){const V=w(E),vt=n.get(q).__webglTexture;e.bindTexture(V,vt),p(V),e.unbindTexture()}}}const bt=[],Et=[];function it(E){if(E.samples>0){if(ct(E)===!1){const x=E.textures,N=E.width,W=E.height;let q=s.COLOR_BUFFER_BIT;const V=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,vt=n.get(E),st=x.length>1;if(st)for(let At=0;At<x.length;At++)e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+At,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+At,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer);const Tt=E.texture.mipmaps;Tt&&Tt.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let At=0;At<x.length;At++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(q|=s.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(q|=s.STENCIL_BUFFER_BIT)),st){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,vt.__webglColorRenderbuffer[At]);const et=n.get(x[At]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,et,0)}s.blitFramebuffer(0,0,N,W,0,0,N,W,q,s.NEAREST),l===!0&&(bt.length=0,Et.length=0,bt.push(s.COLOR_ATTACHMENT0+At),E.depthBuffer&&E.resolveDepthBuffer===!1&&(bt.push(V),Et.push(V),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Et)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,bt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),st)for(let At=0;At<x.length;At++){e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+At,s.RENDERBUFFER,vt.__webglColorRenderbuffer[At]);const et=n.get(x[At]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+At,s.TEXTURE_2D,et,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){const x=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[x])}}}function Ot(E){return Math.min(i.maxSamples,E.samples)}function ct(E){const x=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Ct(E){const x=a.render.frame;h.get(E)!==x&&(h.set(E,x),E.update())}function he(E,x){const N=E.colorSpace,W=E.format,q=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||N!==bi&&N!==wn&&(jt.getTransfer(N)===re?(W!==xn||q!==vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),x}function te(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=z,this.setTexture2D=X,this.setTexture2DArray=$,this.setTexture3D=J,this.setTextureCube=G,this.rebindTextures=Xt,this.setupRenderTarget=A,this.updateRenderTargetMipmap=qt,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=ct}function rg(s,t){function e(n,i=wn){let r;const a=jt.getTransfer(i);if(n===vn)return s.UNSIGNED_BYTE;if(n===No)return s.UNSIGNED_SHORT_4_4_4_4;if(n===zo)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Hc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Vc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bc)return s.BYTE;if(n===kc)return s.SHORT;if(n===Us)return s.UNSIGNED_SHORT;if(n===Fo)return s.INT;if(n===wi)return s.UNSIGNED_INT;if(n===Tn)return s.FLOAT;if(n===ks)return s.HALF_FLOAT;if(n===Gc)return s.ALPHA;if(n===Wc)return s.RGB;if(n===xn)return s.RGBA;if(n===Fs)return s.DEPTH_COMPONENT;if(n===Ns)return s.DEPTH_STENCIL;if(n===Oo)return s.RED;if(n===Bo)return s.RED_INTEGER;if(n===Xc)return s.RG;if(n===ko)return s.RG_INTEGER;if(n===Ho)return s.RGBA_INTEGER;if(n===Tr||n===Ar||n===Rr||n===Cr)if(a===re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Tr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Tr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ar)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Cr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ka||n===ja||n===Za||n===Ja)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ka)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ja)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Za)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ja)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Qa||n===to||n===eo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Qa||n===to)return a===re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===eo)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===no||n===io||n===so||n===ro||n===ao||n===oo||n===lo||n===co||n===ho||n===uo||n===fo||n===po||n===mo||n===go)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===no)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===io)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===so)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ro)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ao)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===oo)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===lo)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===co)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ho)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===uo)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fo)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===po)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===mo)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===go)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_o||n===xo||n===vo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===_o)return a===re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Mo||n===So||n===yo||n===Eo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Mo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===So)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===yo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Eo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Is?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const ag=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,og=`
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

}`;class lg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new ih(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new we({vertexShader:ag,fragmentShader:og,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new De(new Ge(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class cg extends cs{constructor(t,e){super();const n=this;let i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null;const _=typeof XRWebGLBinding<"u",m=new lg,p={},w=e.getContextAttributes();let b=null,v=null;const T=[],R=[],C=new Kt;let U=null;const S=new ln;S.viewport=new ne;const y=new ln;y.viewport=new ne;const D=[S,y],z=new Cf;let k=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let Z=T[Y];return Z===void 0&&(Z=new pa,T[Y]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(Y){let Z=T[Y];return Z===void 0&&(Z=new pa,T[Y]=Z),Z.getGripSpace()},this.getHand=function(Y){let Z=T[Y];return Z===void 0&&(Z=new pa,T[Y]=Z),Z.getHandSpace()};function X(Y){const Z=R.indexOf(Y.inputSource);if(Z===-1)return;const pt=T[Z];pt!==void 0&&(pt.update(Y.inputSource,Y.frame,c||a),pt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function $(){i.removeEventListener("select",X),i.removeEventListener("selectstart",X),i.removeEventListener("selectend",X),i.removeEventListener("squeeze",X),i.removeEventListener("squeezestart",X),i.removeEventListener("squeezeend",X),i.removeEventListener("end",$),i.removeEventListener("inputsourceschange",J);for(let Y=0;Y<T.length;Y++){const Z=R[Y];Z!==null&&(R[Y]=null,T[Y].disconnect(Z))}k=null,K=null,m.reset();for(const Y in p)delete p[Y];t.setRenderTarget(b),d=null,f=null,u=null,i=null,v=null,Zt.stop(),n.isPresenting=!1,t.setPixelRatio(U),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(b=t.getRenderTarget(),i.addEventListener("select",X),i.addEventListener("selectstart",X),i.addEventListener("selectend",X),i.addEventListener("squeeze",X),i.addEventListener("squeezestart",X),i.addEventListener("squeezeend",X),i.addEventListener("end",$),i.addEventListener("inputsourceschange",J),w.xrCompatible!==!0&&await e.makeXRCompatible(),U=t.getPixelRatio(),t.getSize(C),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,It=null,H=null;w.depth&&(H=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=w.stencil?Ns:Fs,It=w.stencil?Is:wi);const mt={colorFormat:e.RGBA8,depthFormat:H,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(mt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Rn(f.textureWidth,f.textureHeight,{format:xn,type:vn,depthTexture:new $o(f.textureWidth,f.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const pt={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,pt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Rn(d.framebufferWidth,d.framebufferHeight,{format:xn,type:vn,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Zt.setContext(i),Zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J(Y){for(let Z=0;Z<Y.removed.length;Z++){const pt=Y.removed[Z],It=R.indexOf(pt);It>=0&&(R[It]=null,T[It].disconnect(pt))}for(let Z=0;Z<Y.added.length;Z++){const pt=Y.added[Z];let It=R.indexOf(pt);if(It===-1){for(let mt=0;mt<T.length;mt++)if(mt>=R.length){R.push(pt),It=mt;break}else if(R[mt]===null){R[mt]=pt,It=mt;break}if(It===-1)break}const H=T[It];H&&H.connect(pt)}}const G=new P,at=new P;function lt(Y,Z,pt){G.setFromMatrixPosition(Z.matrixWorld),at.setFromMatrixPosition(pt.matrixWorld);const It=G.distanceTo(at),H=Z.projectionMatrix.elements,mt=pt.projectionMatrix.elements,Xt=H[14]/(H[10]-1),A=H[14]/(H[10]+1),qt=(H[9]+1)/H[5],bt=(H[9]-1)/H[5],Et=(H[8]-1)/H[0],it=(mt[8]+1)/mt[0],Ot=Xt*Et,ct=Xt*it,Ct=It/(-Et+it),he=Ct*-Et;if(Z.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(he),Y.translateZ(Ct),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),H[10]===-1)Y.projectionMatrix.copy(Z.projectionMatrix),Y.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const te=Xt+Ct,E=A+Ct,x=Ot-he,N=ct+(It-he),W=qt*A/E*te,q=bt*A/E*te;Y.projectionMatrix.makePerspective(x,N,W,q,te,E),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function wt(Y,Z){Z===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(Z.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let Z=Y.near,pt=Y.far;m.texture!==null&&(m.depthNear>0&&(Z=m.depthNear),m.depthFar>0&&(pt=m.depthFar)),z.near=y.near=S.near=Z,z.far=y.far=S.far=pt,(k!==z.near||K!==z.far)&&(i.updateRenderState({depthNear:z.near,depthFar:z.far}),k=z.near,K=z.far),z.layers.mask=Y.layers.mask|6,S.layers.mask=z.layers.mask&3,y.layers.mask=z.layers.mask&5;const It=Y.parent,H=z.cameras;wt(z,It);for(let mt=0;mt<H.length;mt++)wt(H[mt],It);H.length===2?lt(z,S,y):z.projectionMatrix.copy(S.projectionMatrix),Gt(Y,z,It)};function Gt(Y,Z,pt){pt===null?Y.matrix.copy(Z.matrixWorld):(Y.matrix.copy(pt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(Z.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(Z.projectionMatrix),Y.projectionMatrixInverse.copy(Z.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=zs*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(Y){return p[Y]};let ie=null;function ce(Y,Z){if(h=Z.getViewerPose(c||a),g=Z,h!==null){const pt=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let It=!1;pt.length!==z.cameras.length&&(z.cameras.length=0,It=!0);for(let A=0;A<pt.length;A++){const qt=pt[A];let bt=null;if(d!==null)bt=d.getViewport(qt);else{const it=u.getViewSubImage(f,qt);bt=it.viewport,A===0&&(t.setRenderTargetTextures(v,it.colorTexture,it.depthStencilTexture),t.setRenderTarget(v))}let Et=D[A];Et===void 0&&(Et=new ln,Et.layers.enable(A),Et.viewport=new ne,D[A]=Et),Et.matrix.fromArray(qt.transform.matrix),Et.matrix.decompose(Et.position,Et.quaternion,Et.scale),Et.projectionMatrix.fromArray(qt.projectionMatrix),Et.projectionMatrixInverse.copy(Et.projectionMatrix).invert(),Et.viewport.set(bt.x,bt.y,bt.width,bt.height),A===0&&(z.matrix.copy(Et.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),It===!0&&z.cameras.push(Et)}const H=i.enabledFeatures;if(H&&H.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){u=n.getBinding();const A=u.getDepthInformation(pt[0]);A&&A.isValid&&A.texture&&m.init(A,i.renderState)}if(H&&H.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let A=0;A<pt.length;A++){const qt=pt[A].camera;if(qt){let bt=p[qt];bt||(bt=new ih,p[qt]=bt);const Et=u.getCameraImage(qt);bt.sourceTexture=Et}}}}for(let pt=0;pt<T.length;pt++){const It=R[pt],H=T[pt];It!==null&&H!==void 0&&H.update(It,Z,c||a)}ie&&ie(Y,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),g=null}const Zt=new ah;Zt.setAnimationLoop(ce),this.setAnimationLoop=function(Y){ie=Y},this.dispose=function(){}}}const pi=new fn,hg=new Dt;function ug(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,eh(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,w,b,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,w,b):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ye&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ye&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const w=t.get(p),b=w.envMap,v=w.envMapRotation;b&&(m.envMap.value=b,pi.copy(v),pi.x*=-1,pi.y*=-1,pi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(pi.y*=-1,pi.z*=-1),m.envMapRotation.value.setFromMatrix4(hg.makeRotationFromEuler(pi)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,w,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*w,m.scale.value=b*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,w){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ye&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const w=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function fg(s,t,e,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,b){const v=b.program;n.uniformBlockBinding(w,v)}function c(w,b){let v=i[w.id];v===void 0&&(g(w),v=h(w),i[w.id]=v,w.addEventListener("dispose",m));const T=b.program;n.updateUBOMapping(w,T);const R=t.render.frame;r[w.id]!==R&&(f(w),r[w.id]=R)}function h(w){const b=u();w.__bindingPointIndex=b;const v=s.createBuffer(),T=w.__size,R=w.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,T,R),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,v),v}function u(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){const b=i[w.id],v=w.uniforms,T=w.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let R=0,C=v.length;R<C;R++){const U=Array.isArray(v[R])?v[R]:[v[R]];for(let S=0,y=U.length;S<y;S++){const D=U[S];if(d(D,R,S,T)===!0){const z=D.__offset,k=Array.isArray(D.value)?D.value:[D.value];let K=0;for(let X=0;X<k.length;X++){const $=k[X],J=_($);typeof $=="number"||typeof $=="boolean"?(D.__data[0]=$,s.bufferSubData(s.UNIFORM_BUFFER,z+K,D.__data)):$.isMatrix3?(D.__data[0]=$.elements[0],D.__data[1]=$.elements[1],D.__data[2]=$.elements[2],D.__data[3]=0,D.__data[4]=$.elements[3],D.__data[5]=$.elements[4],D.__data[6]=$.elements[5],D.__data[7]=0,D.__data[8]=$.elements[6],D.__data[9]=$.elements[7],D.__data[10]=$.elements[8],D.__data[11]=0):($.toArray(D.__data,K),K+=J.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,z,D.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(w,b,v,T){const R=w.value,C=b+"_"+v;if(T[C]===void 0)return typeof R=="number"||typeof R=="boolean"?T[C]=R:T[C]=R.clone(),!0;{const U=T[C];if(typeof R=="number"||typeof R=="boolean"){if(U!==R)return T[C]=R,!0}else if(U.equals(R)===!1)return U.copy(R),!0}return!1}function g(w){const b=w.uniforms;let v=0;const T=16;for(let C=0,U=b.length;C<U;C++){const S=Array.isArray(b[C])?b[C]:[b[C]];for(let y=0,D=S.length;y<D;y++){const z=S[y],k=Array.isArray(z.value)?z.value:[z.value];for(let K=0,X=k.length;K<X;K++){const $=k[K],J=_($),G=v%T,at=G%J.boundary,lt=G+at;v+=at,lt!==0&&T-lt<J.storage&&(v+=T-lt),z.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=v,v+=J.storage}}}const R=v%T;return R>0&&(v+=T-R),w.__size=v,w.__cache={},this}function _(w){const b={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(b.boundary=4,b.storage=4):w.isVector2?(b.boundary=8,b.storage=8):w.isVector3||w.isColor?(b.boundary=16,b.storage=12):w.isVector4?(b.boundary=16,b.storage=16):w.isMatrix3?(b.boundary=48,b.storage=48):w.isMatrix4?(b.boundary=64,b.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),b}function m(w){const b=w.target;b.removeEventListener("dispose",m);const v=a.indexOf(b.__bindingPointIndex);a.splice(v,1),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function p(){for(const w in i)s.deleteBuffer(i[w]);a=[],i={},r={}}return{bind:l,update:c,dispose:p}}class dg{constructor(t={}){const{canvas:e=Ou(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const w=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let T=!1;this._outputColorSpace=on;let R=0,C=0,U=null,S=-1,y=null;const D=new ne,z=new ne;let k=null;const K=new xt(0);let X=0,$=e.width,J=e.height,G=1,at=null,lt=null;const wt=new ne(0,0,$,J),Gt=new ne(0,0,$,J);let ie=!1;const ce=new qo;let Zt=!1,Y=!1;const Z=new Dt,pt=new P,It=new ne,H={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let mt=!1;function Xt(){return U===null?G:1}let A=n;function qt(M,I){return e.getContext(M,I)}try{const M={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Uo}`),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",Q,!1),A===null){const I="webgl2";if(A=qt(I,M),A===null)throw qt(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let bt,Et,it,Ot,ct,Ct,he,te,E,x,N,W,q,V,vt,st,Tt,At,et,dt,Ft,Rt,ht,Ht;function L(){bt=new Em(A),bt.init(),Rt=new rg(A,bt),Et=new gm(A,bt,t,Rt),it=new ig(A,bt),Et.reversedDepthBuffer&&f&&it.buffers.depth.setReversed(!0),Ot=new Tm(A),ct=new W0,Ct=new sg(A,bt,it,ct,Et,Rt,Ot),he=new xm(v),te=new ym(v),E=new Lf(A),ht=new pm(A,E),x=new wm(A,E,Ot,ht),N=new Rm(A,x,E,Ot),et=new Am(A,Et,Ct),st=new _m(ct),W=new G0(v,he,te,bt,Et,ht,st),q=new ug(v,ct),V=new q0,vt=new J0(bt),At=new dm(v,he,te,it,N,d,l),Tt=new eg(v,N,Et),Ht=new fg(A,Ot,Et,it),dt=new mm(A,bt,Ot),Ft=new bm(A,bt,Ot),Ot.programs=W.programs,v.capabilities=Et,v.extensions=bt,v.properties=ct,v.renderLists=V,v.shadowMap=Tt,v.state=it,v.info=Ot}L();const nt=new cg(v,A);this.xr=nt,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){const M=bt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=bt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(M){M!==void 0&&(G=M,this.setSize($,J,!1))},this.getSize=function(M){return M.set($,J)},this.setSize=function(M,I,O=!0){if(nt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=M,J=I,e.width=Math.floor(M*G),e.height=Math.floor(I*G),O===!0&&(e.style.width=M+"px",e.style.height=I+"px"),this.setViewport(0,0,M,I)},this.getDrawingBufferSize=function(M){return M.set($*G,J*G).floor()},this.setDrawingBufferSize=function(M,I,O){$=M,J=I,G=O,e.width=Math.floor(M*O),e.height=Math.floor(I*O),this.setViewport(0,0,M,I)},this.getCurrentViewport=function(M){return M.copy(D)},this.getViewport=function(M){return M.copy(wt)},this.setViewport=function(M,I,O,B){M.isVector4?wt.set(M.x,M.y,M.z,M.w):wt.set(M,I,O,B),it.viewport(D.copy(wt).multiplyScalar(G).round())},this.getScissor=function(M){return M.copy(Gt)},this.setScissor=function(M,I,O,B){M.isVector4?Gt.set(M.x,M.y,M.z,M.w):Gt.set(M,I,O,B),it.scissor(z.copy(Gt).multiplyScalar(G).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(M){it.setScissorTest(ie=M)},this.setOpaqueSort=function(M){at=M},this.setTransparentSort=function(M){lt=M},this.getClearColor=function(M){return M.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor(...arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha(...arguments)},this.clear=function(M=!0,I=!0,O=!0){let B=0;if(M){let F=!1;if(U!==null){const tt=U.texture.format;F=tt===Ho||tt===ko||tt===Bo}if(F){const tt=U.texture.type,ft=tt===vn||tt===wi||tt===Us||tt===Is||tt===No||tt===zo,Mt=At.getClearColor(),gt=At.getClearAlpha(),Ut=Mt.r,Nt=Mt.g,Pt=Mt.b;ft?(g[0]=Ut,g[1]=Nt,g[2]=Pt,g[3]=gt,A.clearBufferuiv(A.COLOR,0,g)):(_[0]=Ut,_[1]=Nt,_[2]=Pt,_[3]=gt,A.clearBufferiv(A.COLOR,0,_))}else B|=A.COLOR_BUFFER_BIT}I&&(B|=A.DEPTH_BUFFER_BIT),O&&(B|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",Q,!1),At.dispose(),V.dispose(),vt.dispose(),ct.dispose(),he.dispose(),te.dispose(),N.dispose(),ht.dispose(),Ht.dispose(),W.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",Mn),nt.removeEventListener("sessionend",nl),oi.stop()};function rt(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const M=Ot.autoReset,I=Tt.enabled,O=Tt.autoUpdate,B=Tt.needsUpdate,F=Tt.type;L(),Ot.autoReset=M,Tt.enabled=I,Tt.autoUpdate=O,Tt.needsUpdate=B,Tt.type=F}function Q(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function j(M){const I=M.target;I.removeEventListener("dispose",j),yt(I)}function yt(M){kt(M),ct.remove(M)}function kt(M){const I=ct.get(M).programs;I!==void 0&&(I.forEach(function(O){W.releaseProgram(O)}),M.isShaderMaterial&&W.releaseShaderCache(M))}this.renderBufferDirect=function(M,I,O,B,F,tt){I===null&&(I=H);const ft=F.isMesh&&F.matrixWorld.determinant()<0,Mt=Rh(M,I,O,B,F);it.setMaterial(B,ft);let gt=O.index,Ut=1;if(B.wireframe===!0){if(gt=x.getWireframeAttribute(O),gt===void 0)return;Ut=2}const Nt=O.drawRange,Pt=O.attributes.position;let Yt=Nt.start*Ut,se=(Nt.start+Nt.count)*Ut;tt!==null&&(Yt=Math.max(Yt,tt.start*Ut),se=Math.min(se,(tt.start+tt.count)*Ut)),gt!==null?(Yt=Math.max(Yt,0),se=Math.min(se,gt.count)):Pt!=null&&(Yt=Math.max(Yt,0),se=Math.min(se,Pt.count));const Me=se-Yt;if(Me<0||Me===1/0)return;ht.setup(F,B,Mt,O,gt);let fe,oe=dt;if(gt!==null&&(fe=E.get(gt),oe=Ft,oe.setIndex(fe)),F.isMesh)B.wireframe===!0?(it.setLineWidth(B.wireframeLinewidth*Xt()),oe.setMode(A.LINES)):oe.setMode(A.TRIANGLES);else if(F.isLine){let Lt=B.linewidth;Lt===void 0&&(Lt=1),it.setLineWidth(Lt*Xt()),F.isLineSegments?oe.setMode(A.LINES):F.isLineLoop?oe.setMode(A.LINE_LOOP):oe.setMode(A.LINE_STRIP)}else F.isPoints?oe.setMode(A.POINTS):F.isSprite&&oe.setMode(A.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Bs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),oe.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(bt.get("WEBGL_multi_draw"))oe.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Lt=F._multiDrawStarts,_e=F._multiDrawCounts,Jt=F._multiDrawCount,$e=gt?E.get(gt).bytesPerElement:1,Pi=ct.get(B).currentProgram.getUniforms();for(let Ke=0;Ke<Jt;Ke++)Pi.setValue(A,"_gl_DrawID",Ke),oe.render(Lt[Ke]/$e,_e[Ke])}else if(F.isInstancedMesh)oe.renderInstances(Yt,Me,F.count);else if(O.isInstancedBufferGeometry){const Lt=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,_e=Math.min(O.instanceCount,Lt);oe.renderInstances(Yt,Me,_e)}else oe.render(Yt,Me)};function ue(M,I,O){M.transparent===!0&&M.side===en&&M.forceSinglePass===!1?(M.side=Ye,M.needsUpdate=!0,qs(M,I,O),M.side=ri,M.needsUpdate=!0,qs(M,I,O),M.side=en):qs(M,I,O)}this.compile=function(M,I,O=null){O===null&&(O=M),p=vt.get(O),p.init(I),b.push(p),O.traverseVisible(function(F){F.isLight&&F.layers.test(I.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),M!==O&&M.traverseVisible(function(F){F.isLight&&F.layers.test(I.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();const B=new Set;return M.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const tt=F.material;if(tt)if(Array.isArray(tt))for(let ft=0;ft<tt.length;ft++){const Mt=tt[ft];ue(Mt,O,F),B.add(Mt)}else ue(tt,O,F),B.add(tt)}),p=b.pop(),B},this.compileAsync=function(M,I,O=null){const B=this.compile(M,I,O);return new Promise(F=>{function tt(){if(B.forEach(function(ft){ct.get(ft).currentProgram.isReady()&&B.delete(ft)}),B.size===0){F(M);return}setTimeout(tt,10)}bt.get("KHR_parallel_shader_compile")!==null?tt():setTimeout(tt,10)})};let ee=null;function Pn(M){ee&&ee(M)}function Mn(){oi.stop()}function nl(){oi.start()}const oi=new ah;oi.setAnimationLoop(Pn),typeof self<"u"&&oi.setContext(self),this.setAnimationLoop=function(M){ee=M,nt.setAnimationLoop(M),M===null?oi.stop():oi.start()},nt.addEventListener("sessionstart",Mn),nt.addEventListener("sessionend",nl),this.render=function(M,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(I),I=nt.getCamera()),M.isScene===!0&&M.onBeforeRender(v,M,I,U),p=vt.get(M,b.length),p.init(I),b.push(p),Z.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),ce.setFromProjectionMatrix(Z,An,I.reversedDepth),Y=this.localClippingEnabled,Zt=st.init(this.clippingPlanes,Y),m=V.get(M,w.length),m.init(),w.push(m),nt.enabled===!0&&nt.isPresenting===!0){const tt=v.xr.getDepthSensingMesh();tt!==null&&Xr(tt,I,-1/0,v.sortObjects)}Xr(M,I,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(at,lt),mt=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,mt&&At.addToRenderList(m,M),this.info.render.frame++,Zt===!0&&st.beginShadows();const O=p.state.shadowsArray;Tt.render(O,M,I),Zt===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();const B=m.opaque,F=m.transmissive;if(p.setupLights(),I.isArrayCamera){const tt=I.cameras;if(F.length>0)for(let ft=0,Mt=tt.length;ft<Mt;ft++){const gt=tt[ft];sl(B,F,M,gt)}mt&&At.render(M);for(let ft=0,Mt=tt.length;ft<Mt;ft++){const gt=tt[ft];il(m,M,gt,gt.viewport)}}else F.length>0&&sl(B,F,M,I),mt&&At.render(M),il(m,M,I);U!==null&&C===0&&(Ct.updateMultisampleRenderTarget(U),Ct.updateRenderTargetMipmap(U)),M.isScene===!0&&M.onAfterRender(v,M,I),ht.resetDefaultState(),S=-1,y=null,b.pop(),b.length>0?(p=b[b.length-1],Zt===!0&&st.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function Xr(M,I,O,B){if(M.visible===!1)return;if(M.layers.test(I.layers)){if(M.isGroup)O=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(I);else if(M.isLight)p.pushLight(M),M.castShadow&&p.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||ce.intersectsSprite(M)){B&&It.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Z);const ft=N.update(M),Mt=M.material;Mt.visible&&m.push(M,ft,Mt,O,It.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||ce.intersectsObject(M))){const ft=N.update(M),Mt=M.material;if(B&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),It.copy(M.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),It.copy(ft.boundingSphere.center)),It.applyMatrix4(M.matrixWorld).applyMatrix4(Z)),Array.isArray(Mt)){const gt=ft.groups;for(let Ut=0,Nt=gt.length;Ut<Nt;Ut++){const Pt=gt[Ut],Yt=Mt[Pt.materialIndex];Yt&&Yt.visible&&m.push(M,ft,Yt,O,It.z,Pt)}}else Mt.visible&&m.push(M,ft,Mt,O,It.z,null)}}const tt=M.children;for(let ft=0,Mt=tt.length;ft<Mt;ft++)Xr(tt[ft],I,O,B)}function il(M,I,O,B){const F=M.opaque,tt=M.transmissive,ft=M.transparent;p.setupLightsView(O),Zt===!0&&st.setGlobalState(v.clippingPlanes,O),B&&it.viewport(D.copy(B)),F.length>0&&Xs(F,I,O),tt.length>0&&Xs(tt,I,O),ft.length>0&&Xs(ft,I,O),it.buffers.depth.setTest(!0),it.buffers.depth.setMask(!0),it.buffers.color.setMask(!0),it.setPolygonOffset(!1)}function sl(M,I,O,B){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[B.id]===void 0&&(p.state.transmissionRenderTarget[B.id]=new Rn(1,1,{generateMipmaps:!0,type:bt.has("EXT_color_buffer_half_float")||bt.has("EXT_color_buffer_float")?ks:vn,minFilter:Si,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:jt.workingColorSpace}));const tt=p.state.transmissionRenderTarget[B.id],ft=B.viewport||D;tt.setSize(ft.z*v.transmissionResolutionScale,ft.w*v.transmissionResolutionScale);const Mt=v.getRenderTarget(),gt=v.getActiveCubeFace(),Ut=v.getActiveMipmapLevel();v.setRenderTarget(tt),v.getClearColor(K),X=v.getClearAlpha(),X<1&&v.setClearColor(16777215,.5),v.clear(),mt&&At.render(O);const Nt=v.toneMapping;v.toneMapping=si;const Pt=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),p.setupLightsView(B),Zt===!0&&st.setGlobalState(v.clippingPlanes,B),Xs(M,O,B),Ct.updateMultisampleRenderTarget(tt),Ct.updateRenderTargetMipmap(tt),bt.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let se=0,Me=I.length;se<Me;se++){const fe=I[se],oe=fe.object,Lt=fe.geometry,_e=fe.material,Jt=fe.group;if(_e.side===en&&oe.layers.test(B.layers)){const $e=_e.side;_e.side=Ye,_e.needsUpdate=!0,rl(oe,O,B,Lt,_e,Jt),_e.side=$e,_e.needsUpdate=!0,Yt=!0}}Yt===!0&&(Ct.updateMultisampleRenderTarget(tt),Ct.updateRenderTargetMipmap(tt))}v.setRenderTarget(Mt,gt,Ut),v.setClearColor(K,X),Pt!==void 0&&(B.viewport=Pt),v.toneMapping=Nt}function Xs(M,I,O){const B=I.isScene===!0?I.overrideMaterial:null;for(let F=0,tt=M.length;F<tt;F++){const ft=M[F],Mt=ft.object,gt=ft.geometry,Ut=ft.group;let Nt=ft.material;Nt.allowOverride===!0&&B!==null&&(Nt=B),Mt.layers.test(O.layers)&&rl(Mt,I,O,gt,Nt,Ut)}}function rl(M,I,O,B,F,tt){M.onBeforeRender(v,I,O,B,F,tt),M.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),F.onBeforeRender(v,I,O,B,M,tt),F.transparent===!0&&F.side===en&&F.forceSinglePass===!1?(F.side=Ye,F.needsUpdate=!0,v.renderBufferDirect(O,I,B,F,M,tt),F.side=ri,F.needsUpdate=!0,v.renderBufferDirect(O,I,B,F,M,tt),F.side=en):v.renderBufferDirect(O,I,B,F,M,tt),M.onAfterRender(v,I,O,B,F,tt)}function qs(M,I,O){I.isScene!==!0&&(I=H);const B=ct.get(M),F=p.state.lights,tt=p.state.shadowsArray,ft=F.state.version,Mt=W.getParameters(M,F.state,tt,I,O),gt=W.getProgramCacheKey(Mt);let Ut=B.programs;B.environment=M.isMeshStandardMaterial?I.environment:null,B.fog=I.fog,B.envMap=(M.isMeshStandardMaterial?te:he).get(M.envMap||B.environment),B.envMapRotation=B.environment!==null&&M.envMap===null?I.environmentRotation:M.envMapRotation,Ut===void 0&&(M.addEventListener("dispose",j),Ut=new Map,B.programs=Ut);let Nt=Ut.get(gt);if(Nt!==void 0){if(B.currentProgram===Nt&&B.lightsStateVersion===ft)return ol(M,Mt),Nt}else Mt.uniforms=W.getUniforms(M),M.onBeforeCompile(Mt,v),Nt=W.acquireProgram(Mt,gt),Ut.set(gt,Nt),B.uniforms=Mt.uniforms;const Pt=B.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Pt.clippingPlanes=st.uniform),ol(M,Mt),B.needsLights=Ph(M),B.lightsStateVersion=ft,B.needsLights&&(Pt.ambientLightColor.value=F.state.ambient,Pt.lightProbe.value=F.state.probe,Pt.directionalLights.value=F.state.directional,Pt.directionalLightShadows.value=F.state.directionalShadow,Pt.spotLights.value=F.state.spot,Pt.spotLightShadows.value=F.state.spotShadow,Pt.rectAreaLights.value=F.state.rectArea,Pt.ltc_1.value=F.state.rectAreaLTC1,Pt.ltc_2.value=F.state.rectAreaLTC2,Pt.pointLights.value=F.state.point,Pt.pointLightShadows.value=F.state.pointShadow,Pt.hemisphereLights.value=F.state.hemi,Pt.directionalShadowMap.value=F.state.directionalShadowMap,Pt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Pt.spotShadowMap.value=F.state.spotShadowMap,Pt.spotLightMatrix.value=F.state.spotLightMatrix,Pt.spotLightMap.value=F.state.spotLightMap,Pt.pointShadowMap.value=F.state.pointShadowMap,Pt.pointShadowMatrix.value=F.state.pointShadowMatrix),B.currentProgram=Nt,B.uniformsList=null,Nt}function al(M){if(M.uniformsList===null){const I=M.currentProgram.getUniforms();M.uniformsList=Pr.seqWithValue(I.seq,M.uniforms)}return M.uniformsList}function ol(M,I){const O=ct.get(M);O.outputColorSpace=I.outputColorSpace,O.batching=I.batching,O.batchingColor=I.batchingColor,O.instancing=I.instancing,O.instancingColor=I.instancingColor,O.instancingMorph=I.instancingMorph,O.skinning=I.skinning,O.morphTargets=I.morphTargets,O.morphNormals=I.morphNormals,O.morphColors=I.morphColors,O.morphTargetsCount=I.morphTargetsCount,O.numClippingPlanes=I.numClippingPlanes,O.numIntersection=I.numClipIntersection,O.vertexAlphas=I.vertexAlphas,O.vertexTangents=I.vertexTangents,O.toneMapping=I.toneMapping}function Rh(M,I,O,B,F){I.isScene!==!0&&(I=H),Ct.resetTextureUnits();const tt=I.fog,ft=B.isMeshStandardMaterial?I.environment:null,Mt=U===null?v.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:bi,gt=(B.isMeshStandardMaterial?te:he).get(B.envMap||ft),Ut=B.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,Nt=!!O.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Pt=!!O.morphAttributes.position,Yt=!!O.morphAttributes.normal,se=!!O.morphAttributes.color;let Me=si;B.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Me=v.toneMapping);const fe=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,oe=fe!==void 0?fe.length:0,Lt=ct.get(B),_e=p.state.lights;if(Zt===!0&&(Y===!0||M!==y)){const ze=M===y&&B.id===S;st.setState(B,M,ze)}let Jt=!1;B.version===Lt.__version?(Lt.needsLights&&Lt.lightsStateVersion!==_e.state.version||Lt.outputColorSpace!==Mt||F.isBatchedMesh&&Lt.batching===!1||!F.isBatchedMesh&&Lt.batching===!0||F.isBatchedMesh&&Lt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Lt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Lt.instancing===!1||!F.isInstancedMesh&&Lt.instancing===!0||F.isSkinnedMesh&&Lt.skinning===!1||!F.isSkinnedMesh&&Lt.skinning===!0||F.isInstancedMesh&&Lt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Lt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Lt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Lt.instancingMorph===!1&&F.morphTexture!==null||Lt.envMap!==gt||B.fog===!0&&Lt.fog!==tt||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==st.numPlanes||Lt.numIntersection!==st.numIntersection)||Lt.vertexAlphas!==Ut||Lt.vertexTangents!==Nt||Lt.morphTargets!==Pt||Lt.morphNormals!==Yt||Lt.morphColors!==se||Lt.toneMapping!==Me||Lt.morphTargetsCount!==oe)&&(Jt=!0):(Jt=!0,Lt.__version=B.version);let $e=Lt.currentProgram;Jt===!0&&($e=qs(B,I,F));let Pi=!1,Ke=!1,fs=!1;const xe=$e.getUniforms(),nn=Lt.uniforms;if(it.useProgram($e.program)&&(Pi=!0,Ke=!0,fs=!0),B.id!==S&&(S=B.id,Ke=!0),Pi||y!==M){it.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),xe.setValue(A,"projectionMatrix",M.projectionMatrix),xe.setValue(A,"viewMatrix",M.matrixWorldInverse);const We=xe.map.cameraPosition;We!==void 0&&We.setValue(A,pt.setFromMatrixPosition(M.matrixWorld)),Et.logarithmicDepthBuffer&&xe.setValue(A,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&xe.setValue(A,"isOrthographic",M.isOrthographicCamera===!0),y!==M&&(y=M,Ke=!0,fs=!0)}if(F.isSkinnedMesh){xe.setOptional(A,F,"bindMatrix"),xe.setOptional(A,F,"bindMatrixInverse");const ze=F.skeleton;ze&&(ze.boneTexture===null&&ze.computeBoneTexture(),xe.setValue(A,"boneTexture",ze.boneTexture,Ct))}F.isBatchedMesh&&(xe.setOptional(A,F,"batchingTexture"),xe.setValue(A,"batchingTexture",F._matricesTexture,Ct),xe.setOptional(A,F,"batchingIdTexture"),xe.setValue(A,"batchingIdTexture",F._indirectTexture,Ct),xe.setOptional(A,F,"batchingColorTexture"),F._colorsTexture!==null&&xe.setValue(A,"batchingColorTexture",F._colorsTexture,Ct));const sn=O.morphAttributes;if((sn.position!==void 0||sn.normal!==void 0||sn.color!==void 0)&&et.update(F,O,$e),(Ke||Lt.receiveShadow!==F.receiveShadow)&&(Lt.receiveShadow=F.receiveShadow,xe.setValue(A,"receiveShadow",F.receiveShadow)),B.isMeshGouraudMaterial&&B.envMap!==null&&(nn.envMap.value=gt,nn.flipEnvMap.value=gt.isCubeTexture&&gt.isRenderTargetTexture===!1?-1:1),B.isMeshStandardMaterial&&B.envMap===null&&I.environment!==null&&(nn.envMapIntensity.value=I.environmentIntensity),Ke&&(xe.setValue(A,"toneMappingExposure",v.toneMappingExposure),Lt.needsLights&&Ch(nn,fs),tt&&B.fog===!0&&q.refreshFogUniforms(nn,tt),q.refreshMaterialUniforms(nn,B,G,J,p.state.transmissionRenderTarget[M.id]),Pr.upload(A,al(Lt),nn,Ct)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Pr.upload(A,al(Lt),nn,Ct),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&xe.setValue(A,"center",F.center),xe.setValue(A,"modelViewMatrix",F.modelViewMatrix),xe.setValue(A,"normalMatrix",F.normalMatrix),xe.setValue(A,"modelMatrix",F.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){const ze=B.uniformsGroups;for(let We=0,qr=ze.length;We<qr;We++){const li=ze[We];Ht.update(li,$e),Ht.bind(li,$e)}}return $e}function Ch(M,I){M.ambientLightColor.needsUpdate=I,M.lightProbe.needsUpdate=I,M.directionalLights.needsUpdate=I,M.directionalLightShadows.needsUpdate=I,M.pointLights.needsUpdate=I,M.pointLightShadows.needsUpdate=I,M.spotLights.needsUpdate=I,M.spotLightShadows.needsUpdate=I,M.rectAreaLights.needsUpdate=I,M.hemisphereLights.needsUpdate=I}function Ph(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(M,I,O){const B=ct.get(M);B.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),ct.get(M.texture).__webglTexture=I,ct.get(M.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:O,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,I){const O=ct.get(M);O.__webglFramebuffer=I,O.__useDefaultFramebuffer=I===void 0};const Dh=A.createFramebuffer();this.setRenderTarget=function(M,I=0,O=0){U=M,R=I,C=O;let B=!0,F=null,tt=!1,ft=!1;if(M){const gt=ct.get(M);if(gt.__useDefaultFramebuffer!==void 0)it.bindFramebuffer(A.FRAMEBUFFER,null),B=!1;else if(gt.__webglFramebuffer===void 0)Ct.setupRenderTarget(M);else if(gt.__hasExternalTextures)Ct.rebindTextures(M,ct.get(M.texture).__webglTexture,ct.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const Pt=M.depthTexture;if(gt.__boundDepthTexture!==Pt){if(Pt!==null&&ct.has(Pt)&&(M.width!==Pt.image.width||M.height!==Pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ct.setupDepthRenderbuffer(M)}}const Ut=M.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(ft=!0);const Nt=ct.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Nt[I])?F=Nt[I][O]:F=Nt[I],tt=!0):M.samples>0&&Ct.useMultisampledRTT(M)===!1?F=ct.get(M).__webglMultisampledFramebuffer:Array.isArray(Nt)?F=Nt[O]:F=Nt,D.copy(M.viewport),z.copy(M.scissor),k=M.scissorTest}else D.copy(wt).multiplyScalar(G).floor(),z.copy(Gt).multiplyScalar(G).floor(),k=ie;if(O!==0&&(F=Dh),it.bindFramebuffer(A.FRAMEBUFFER,F)&&B&&it.drawBuffers(M,F),it.viewport(D),it.scissor(z),it.setScissorTest(k),tt){const gt=ct.get(M.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+I,gt.__webglTexture,O)}else if(ft){const gt=I;for(let Ut=0;Ut<M.textures.length;Ut++){const Nt=ct.get(M.textures[Ut]);A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+Ut,Nt.__webglTexture,O,gt)}}else if(M!==null&&O!==0){const gt=ct.get(M.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,gt.__webglTexture,O)}S=-1},this.readRenderTargetPixels=function(M,I,O,B,F,tt,ft,Mt=0){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=ct.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ft!==void 0&&(gt=gt[ft]),gt){it.bindFramebuffer(A.FRAMEBUFFER,gt);try{const Ut=M.textures[Mt],Nt=Ut.format,Pt=Ut.type;if(!Et.textureFormatReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Et.textureTypeReadable(Pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=M.width-B&&O>=0&&O<=M.height-F&&(M.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+Mt),A.readPixels(I,O,B,F,Rt.convert(Nt),Rt.convert(Pt),tt))}finally{const Ut=U!==null?ct.get(U).__webglFramebuffer:null;it.bindFramebuffer(A.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(M,I,O,B,F,tt,ft,Mt=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=ct.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ft!==void 0&&(gt=gt[ft]),gt)if(I>=0&&I<=M.width-B&&O>=0&&O<=M.height-F){it.bindFramebuffer(A.FRAMEBUFFER,gt);const Ut=M.textures[Mt],Nt=Ut.format,Pt=Ut.type;if(!Et.textureFormatReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Et.textureTypeReadable(Pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Yt=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,Yt),A.bufferData(A.PIXEL_PACK_BUFFER,tt.byteLength,A.STREAM_READ),M.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+Mt),A.readPixels(I,O,B,F,Rt.convert(Nt),Rt.convert(Pt),0);const se=U!==null?ct.get(U).__webglFramebuffer:null;it.bindFramebuffer(A.FRAMEBUFFER,se);const Me=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await Bu(A,Me,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,Yt),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,tt),A.deleteBuffer(Yt),A.deleteSync(Me),tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,I=null,O=0){const B=Math.pow(2,-O),F=Math.floor(M.image.width*B),tt=Math.floor(M.image.height*B),ft=I!==null?I.x:0,Mt=I!==null?I.y:0;Ct.setTexture2D(M,0),A.copyTexSubImage2D(A.TEXTURE_2D,O,0,0,ft,Mt,F,tt),it.unbindTexture()};const Lh=A.createFramebuffer(),Uh=A.createFramebuffer();this.copyTextureToTexture=function(M,I,O=null,B=null,F=0,tt=null){tt===null&&(F!==0?(Bs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),tt=F,F=0):tt=0);let ft,Mt,gt,Ut,Nt,Pt,Yt,se,Me;const fe=M.isCompressedTexture?M.mipmaps[tt]:M.image;if(O!==null)ft=O.max.x-O.min.x,Mt=O.max.y-O.min.y,gt=O.isBox3?O.max.z-O.min.z:1,Ut=O.min.x,Nt=O.min.y,Pt=O.isBox3?O.min.z:0;else{const sn=Math.pow(2,-F);ft=Math.floor(fe.width*sn),Mt=Math.floor(fe.height*sn),M.isDataArrayTexture?gt=fe.depth:M.isData3DTexture?gt=Math.floor(fe.depth*sn):gt=1,Ut=0,Nt=0,Pt=0}B!==null?(Yt=B.x,se=B.y,Me=B.z):(Yt=0,se=0,Me=0);const oe=Rt.convert(I.format),Lt=Rt.convert(I.type);let _e;I.isData3DTexture?(Ct.setTexture3D(I,0),_e=A.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Ct.setTexture2DArray(I,0),_e=A.TEXTURE_2D_ARRAY):(Ct.setTexture2D(I,0),_e=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,I.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,I.unpackAlignment);const Jt=A.getParameter(A.UNPACK_ROW_LENGTH),$e=A.getParameter(A.UNPACK_IMAGE_HEIGHT),Pi=A.getParameter(A.UNPACK_SKIP_PIXELS),Ke=A.getParameter(A.UNPACK_SKIP_ROWS),fs=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,fe.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,fe.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Ut),A.pixelStorei(A.UNPACK_SKIP_ROWS,Nt),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Pt);const xe=M.isDataArrayTexture||M.isData3DTexture,nn=I.isDataArrayTexture||I.isData3DTexture;if(M.isDepthTexture){const sn=ct.get(M),ze=ct.get(I),We=ct.get(sn.__renderTarget),qr=ct.get(ze.__renderTarget);it.bindFramebuffer(A.READ_FRAMEBUFFER,We.__webglFramebuffer),it.bindFramebuffer(A.DRAW_FRAMEBUFFER,qr.__webglFramebuffer);for(let li=0;li<gt;li++)xe&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,ct.get(M).__webglTexture,F,Pt+li),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,ct.get(I).__webglTexture,tt,Me+li)),A.blitFramebuffer(Ut,Nt,ft,Mt,Yt,se,ft,Mt,A.DEPTH_BUFFER_BIT,A.NEAREST);it.bindFramebuffer(A.READ_FRAMEBUFFER,null),it.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(F!==0||M.isRenderTargetTexture||ct.has(M)){const sn=ct.get(M),ze=ct.get(I);it.bindFramebuffer(A.READ_FRAMEBUFFER,Lh),it.bindFramebuffer(A.DRAW_FRAMEBUFFER,Uh);for(let We=0;We<gt;We++)xe?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,sn.__webglTexture,F,Pt+We):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,sn.__webglTexture,F),nn?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,ze.__webglTexture,tt,Me+We):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,ze.__webglTexture,tt),F!==0?A.blitFramebuffer(Ut,Nt,ft,Mt,Yt,se,ft,Mt,A.COLOR_BUFFER_BIT,A.NEAREST):nn?A.copyTexSubImage3D(_e,tt,Yt,se,Me+We,Ut,Nt,ft,Mt):A.copyTexSubImage2D(_e,tt,Yt,se,Ut,Nt,ft,Mt);it.bindFramebuffer(A.READ_FRAMEBUFFER,null),it.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else nn?M.isDataTexture||M.isData3DTexture?A.texSubImage3D(_e,tt,Yt,se,Me,ft,Mt,gt,oe,Lt,fe.data):I.isCompressedArrayTexture?A.compressedTexSubImage3D(_e,tt,Yt,se,Me,ft,Mt,gt,oe,fe.data):A.texSubImage3D(_e,tt,Yt,se,Me,ft,Mt,gt,oe,Lt,fe):M.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,tt,Yt,se,ft,Mt,oe,Lt,fe.data):M.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,tt,Yt,se,fe.width,fe.height,oe,fe.data):A.texSubImage2D(A.TEXTURE_2D,tt,Yt,se,ft,Mt,oe,Lt,fe);A.pixelStorei(A.UNPACK_ROW_LENGTH,Jt),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,$e),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Pi),A.pixelStorei(A.UNPACK_SKIP_ROWS,Ke),A.pixelStorei(A.UNPACK_SKIP_IMAGES,fs),tt===0&&I.generateMipmaps&&A.generateMipmap(_e),it.unbindTexture()},this.initRenderTarget=function(M){ct.get(M).__webglFramebuffer===void 0&&Ct.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Ct.setTextureCube(M,0):M.isData3DTexture?Ct.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Ct.setTexture2DArray(M,0):Ct.setTexture2D(M,0),it.unbindTexture()},this.resetState=function(){R=0,C=0,U=null,it.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}}function dn(s){let t=s>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function vr(s,t,e){let n=Math.imul(s,374761393)^Math.imul(t,668265263)^Math.imul(e,982451653);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function Ta(s,t,e=1){const n=Math.floor(s),i=Math.floor(t),r=s-n,a=t-i,o=g=>g*g*(3-2*g),l=vr(n,i,e),c=vr(n+1,i,e),h=vr(n,i+1,e),u=vr(n+1,i+1,e),f=o(r),d=o(a);return l+(c-l)*f+(h-l)*d+(l-c-h+u)*f*d}function uh(s,t,e=1){return .55*Ta(s,t,e)+.3*Ta(s*2.1,t*2.1,e+7)+.15*Ta(s*4.3,t*4.3,e+13)}const un=(s,t,e)=>Math.max(t,Math.min(e,s));function ni(s,t=4){const e=[];for(let n=0;n<s.length-1;n++){const i=s[Math.max(0,n-1)],r=s[n],a=s[n+1],o=s[Math.min(s.length-1,n+2)],l=Math.hypot(a.x-r.x,a.z-r.z),c=Math.max(2,Math.ceil(l/t));for(let h=0;h<c;h++){const u=h/c,f=u*u,d=f*u,g=(_,m,p,w)=>.5*(2*m+(-_+p)*u+(2*_-5*m+4*p-w)*f+(-_+3*m-3*p+w)*d);e.push({x:g(i.x,r.x,a.x,o.x),z:g(i.z,r.z,a.z,o.z)})}}return e.push(s[s.length-1]),e}function Bn(s,t,e){let n=1/0;for(let i=0;i<s.length-1;i++){const r=s[i],a=s[i+1],o=a.x-r.x,l=a.z-r.z,c=un(((t-r.x)*o+(e-r.z)*l)/(o*o+l*l||1),0,1);n=Math.min(n,Math.hypot(t-r.x-o*c,e-r.z-l*c))}return n}const Ws={value:1},pg=`
attribute float aSize;
uniform float px;
attribute vec3 aHSF;
uniform float depthBias;
varying vec3 vHSF;
varying float vSeed;
void main() {
  vSeed = float(gl_VertexID);
  vHSF = aHSF;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position.z -= depthBias * gl_Position.w;
  gl_PointSize = max(1.0, floor(aSize * px + 0.5));
}
`,mg=`
uniform sampler2D tDepth;
uniform vec2 res;
uniform float rough;
varying vec3 vHSF;
varying float vSeed;
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
void main() {
  vec2 q = gl_PointCoord - 0.5;
  float r2 = dot(q, q) * 4.0;
  if (r2 > 1.0) discard;
  float scene = texture2D(tDepth, gl_FragCoord.xy / res).x;
  if (gl_FragCoord.z > scene + 0.00002) discard; // hidden behind a stack
  float f = 1.0 - r2 * r2;
  vec3 c = vHSF * f;
  // rich look: every puff is torn by its own noise, so a lone one is a wisp instead of a disc
  if (rough > 0.0) c.g *= mix(1.0, smoothstep(0.22, 0.72, vnoise(gl_PointCoord * 3.6 + vec2(vSeed * 1.37, vSeed * 0.71))) * 1.3, rough);
  gl_FragColor = vec4(c, 1.0);
}
`;function Aa(s,t){const e=Math.min(.9999,Math.max(0,t))*(s.length-1),n=Math.floor(e);return s[n]+(s[Math.min(s.length-1,n+1)]-s[n])*(e-n)}class gg{points;scene=new Vr;cap;pos;vel;life;age;size0;size1;drag;lift;wind;prof;hsf;size;geo=new Ve;mat;next=0;live=0;constructor(t,e){this.cap=t,this.pos=new Float32Array(t*3),this.vel=new Float32Array(t*3),this.life=new Float32Array(t),this.age=new Float32Array(t),this.size0=new Float32Array(t),this.size1=new Float32Array(t),this.drag=new Float32Array(t),this.lift=new Float32Array(t),this.wind=new Float32Array(t),this.prof=new Array(t).fill(null),this.hsf=new Float32Array(t*3),this.size=new Float32Array(t),this.geo.setAttribute("position",new ae(this.pos,3).setUsage(kn)),this.geo.setAttribute("aHSF",new ae(this.hsf,3).setUsage(kn)),this.geo.setAttribute("aSize",new ae(this.size,1).setUsage(kn)),this.mat=new we({vertexShader:pg,fragmentShader:mg,uniforms:{px:Ws,tDepth:{value:e},res:{value:new Kt(1,1)},depthBias:{value:.004},rough:{value:0}},blending:Ei,depthTest:!1,depthWrite:!1,transparent:!0}),this.points=new Vs(this.geo,this.mat),this.points.frustumCulled=!1,this.scene.add(this.points)}set rough(t){this.mat.uniforms.rough.value=t}setResolution(t,e){this.mat.uniforms.res.value.set(t,e)}emit(t,e,n,i,r,a,o,l,c,h,u,f,d=1){const g=this.next;this.next=(this.next+1)%this.cap,this.pos[g*3]=a,this.pos[g*3+1]=o,this.pos[g*3+2]=l,this.vel[g*3]=c,this.vel[g*3+1]=h,this.vel[g*3+2]=u,this.life[g]=f,this.age[g]=0,this.size0[g]=e[0]*d,this.size1[g]=e[1]*d,this.drag[g]=n,this.lift[g]=i,this.wind[g]=r,this.prof[g]=t}repel(t,e,n,i,r,a,o=0,l=0){const c=Math.hypot(o,l),h=Math.min(1,c/120)*.9;for(let u=0;u<this.cap;u++){if(!this.prof[u])continue;const f=this.pos[u*3]-t,d=this.pos[u*3+1]-e,g=this.pos[u*3+2]-n,_=Math.hypot(f,d,g)||1;if(_>=i)continue;const m=r*(1-_/i)*a/_;if(this.vel[u*3]+=f*m,this.vel[u*3+1]+=d*m*.4,this.vel[u*3+2]+=g*m,h>0){const p=Math.sign(f*l-g*o)||1,w=r*(1-_/i)*a*h*p;this.vel[u*3]+=-g/_*w,this.vel[u*3+2]+=f/_*w,this.age[u]+=a*1.6*(1-_/i)}}}clear(){this.age.fill(1e9)}update(t){let e=0;for(let n=0;n<this.cap;n++){const i=this.prof[n];if(!i)continue;const r=(this.age[n]+=t)/this.life[n];if(r>=1){this.prof[n]=null,this.size[n]=0,this.hsf[n*3]=this.hsf[n*3+1]=this.hsf[n*3+2]=0;continue}e++;const a=Math.exp(-this.drag[n]*t);this.vel[n*3]=this.vel[n*3]*a+this.wind[n]*t,this.vel[n*3+1]=this.vel[n*3+1]*a+this.lift[n]*t,this.vel[n*3+2]*=a,this.pos[n*3]+=this.vel[n*3]*t,this.pos[n*3+1]=Math.max(.5,this.pos[n*3+1]+this.vel[n*3+1]*t),this.pos[n*3+2]+=this.vel[n*3+2]*t,this.hsf[n*3]=Aa(i.heat,r),this.hsf[n*3+1]=Aa(i.smoke,r),this.hsf[n*3+2]=i.flash?Aa(i.flash,r):0,this.size[n]=Math.max(1,Math.round(this.size0[n]+(this.size1[n]-this.size0[n])*r))}this.live=e,this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.aHSF.needsUpdate=!0,this.geo.attributes.aSize.needsUpdate=!0}}class _g{constructor(t=5e3){this.cap=t;const e=new Ge(1,1);e.rotateX(-Math.PI/2);const n=new Gs({color:9347261,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});this.mesh=new ls(e,n,t),this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.mesh.count=0}cap;mesh;next=0;m=new Dt;q=new Wn;up=new P(0,1,0);clear(){this.next=this.mesh.count=0}add(t,e,n,i,r){this.m.compose(new P(t,.15,e),this.q.setFromAxisAngle(this.up,n),new P(i,1,r)),this.mesh.setMatrixAt(this.next,this.m),this.mesh.instanceMatrix.needsUpdate=!0,this.next=(this.next+1)%this.cap,this.mesh.count=Math.min(this.cap,this.mesh.count+1)}}const fh=`
attribute float aSize;
uniform float px;
attribute vec4 aColor;
uniform float depthBias;
varying vec4 vColor;
varying float vSize;
void main() {
  vColor = aColor;
  vSize = aSize;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position.z -= depthBias * gl_Position.w;
  gl_PointSize = max(1.0, floor(aSize * px + 0.5));
}
`,dh=`
varying vec4 vColor;
varying float vSize;
void main() {
  if (vColor.a < 0.02) discard;
  // blobs of 4 px and up are round; smaller ones stay square pixels
  if (vSize >= 4.0 && length(gl_PointCoord - 0.5) > 0.5) discard;
  gl_FragColor = vColor;
}
`,ut=s=>new xt(s),xg={ramp:[ut("#ffffff"),ut("#a8f4ff"),ut("#3fd0f2"),ut("#1f7fd6"),ut("#2a4f9e")],size:[4,1],alpha:1,drag:2.5,gravity:0},ph={ramp:[ut("#ffffff"),ut("#eaf3ff"),ut("#c8d8ee")],size:[3,2],alpha:.85,drag:2.2,gravity:-10},pc={ramp:[ut("#ffffff")],size:[30,36],alpha:1,drag:0,gravity:0,vol:{heat:[.35,.2,0],smoke:[0],flash:[1,.6,0]}},mc={ramp:[ut("#ffb020")],size:[15,11],alpha:1,drag:3.2,gravity:16,vol:{heat:[.5,.42,.3,.18,.08,0],smoke:[0,0,.08,.22,.3,0]}},To={ramp:[ut("#ff8a1c")],size:[9,5],alpha:1,drag:1.5,gravity:34,wind:6,vol:{heat:[.6,.45,.26,.08],smoke:[0,.04,.1,.08]}},ti={ramp:[ut("#6c6968")],size:[7,18],alpha:1,drag:.6,gravity:20,wind:16,vol:{heat:[0],smoke:[0,.5,.46,.3,0]}},Qo={ramp:[ut("#ffffff"),ut("#e8f1ff"),ut("#c9d8ee")],size:[3,2],alpha:1,drag:1.8,gravity:-140,fade:.3},Ao={ramp:[ut("#ffffff"),ut("#e3eefc"),ut("#bccde6")],size:[3,4],alpha:.95,drag:4.5,gravity:4,fade:.5},vg={ramp:[ut("#2b2522"),ut("#1c1918")],size:[2,2],alpha:1,drag:.4,gravity:-160,fade:.1},Mg={ramp:[ut("#ffffff"),ut("#ffe27a"),ut("#ff9a2a")],size:[2,1],alpha:1,drag:1.2,gravity:-60,fade:.2};ut("#fffbe8"),ut("#ffd36a");const Sg={ramp:[ut("#ffffff"),ut("#ffe9a8")],size:[3,3],alpha:1,drag:0,gravity:0,fade:0},yg={ramp:[ut("#b9b6b4")],size:[4,9],alpha:1,drag:1.4,gravity:6,wind:8,vol:{heat:[.55,.08,0,0],smoke:[.3,.42,.28,0]}},Ro={ramp:[ut("#ffffff"),ut("#ffe07a"),ut("#ff9a2a")],size:[7,3],alpha:1,drag:6,gravity:0,fade:.2},gc={ramp:[ut("#fff2b0"),ut("#ffb63a"),ut("#ff7a22"),ut("#c23a16")],size:[2,1],alpha:1,drag:.9,gravity:26,wind:22,fade:.25};ut("#ffffff"),ut("#c6ecf7"),ut("#7fc4dc");const Eg={ramp:[ut("#ffffff"),ut("#fbeedd"),ut("#cfdcf2")],size:[1,1],alpha:1,drag:1.7,gravity:-22,wind:6,fade:.35};ut("#ffffff"),ut("#dff3f8"),ut("#a9d8e6");const wg={ramp:[ut("#ffffff"),ut("#fdf1e2"),ut("#d5e0f2")],size:[3,1],alpha:1,drag:.8,gravity:-120,fade:.15},mh={ramp:[ut("#ffffff"),ut("#f3ece8"),ut("#c9d6ec")],size:[1,1],alpha:.9,drag:2.4,gravity:-18,wind:12,fade:.5};ut("#ffffff"),ut("#dce8fa");const bg={ramp:[ut("#e8ffff"),ut("#7fe6fb"),ut("#2fb4ea"),ut("#1c6fcc"),ut("#243f8c")],size:[5,2],alpha:1,drag:2.2,gravity:0,fade:.2};class _c{cap;pos;vel;life;age;sizeMul;kind;color;size;geo=new Ve;points;next=0;live=0;volume=null;constructor(t=4e3,e=0){this.cap=t,this.pos=new Float32Array(t*3),this.vel=new Float32Array(t*3),this.life=new Float32Array(t),this.age=new Float32Array(t).fill(1e9),this.sizeMul=new Float32Array(t).fill(1),this.kind=new Array(t).fill(null),this.color=new Float32Array(t*4),this.size=new Float32Array(t),this.geo.setAttribute("position",new ae(this.pos,3).setUsage(kn)),this.geo.setAttribute("aColor",new ae(this.color,4).setUsage(kn)),this.geo.setAttribute("aSize",new ae(this.size,1).setUsage(kn));const n=new we({vertexShader:fh,fragmentShader:dh,transparent:!0,depthWrite:!1,uniforms:{px:Ws,depthBias:{value:e}}});this.points=new Vs(this.geo,n),this.points.frustumCulled=!1,this.points.renderOrder=2}get count(){return this.live}set bias(t){this.points.material.uniforms.depthBias.value=t}banned=null;emit(t,e,n,i,r,a,o,l,c=1){if(this.banned?.has(t))return;if(t.vol&&this.volume)return this.volume.emit(t.vol,t.size,t.drag,t.gravity,t.wind??0,e,n,i,r,a,o,l,c);const h=this.next;this.next=(this.next+1)%this.cap,this.pos[h*3]=e,this.pos[h*3+1]=n,this.pos[h*3+2]=i,this.vel[h*3]=r,this.vel[h*3+1]=a,this.vel[h*3+2]=o,this.life[h]=l,this.age[h]=0,this.kind[h]=t,this.sizeMul[h]=c}clear(){this.age.fill(1e9)}update(t){let e=0;for(let n=0;n<this.cap;n++){const i=this.kind[n];if(!i)continue;const a=(this.age[n]+=t)/this.life[n];if(a>=1){this.kind[n]=null,this.color[n*4+3]=0,this.size[n]=0;continue}e++;const o=Math.exp(-i.drag*t);this.vel[n*3]=this.vel[n*3]*o+(i.wind??0)*t,this.vel[n*3+1]=this.vel[n*3+1]*o+i.gravity*t,this.vel[n*3+2]*=o,this.pos[n*3]+=this.vel[n*3]*t;let l=this.pos[n*3+1]+this.vel[n*3+1]*t;l<.5&&(l=.5,this.vel[n*3]*=.5,this.vel[n*3+1]=0,this.vel[n*3+2]*=.5),this.pos[n*3+1]=l,this.pos[n*3+2]+=this.vel[n*3+2]*t;const c=i.ramp[Math.min(i.ramp.length-1,Math.floor(a*i.ramp.length))],h=i.fade??.3;let u=h>0&&a>1-h?(1-a)/h:1;i.fadeIn&&a<i.fadeIn&&(u*=a/i.fadeIn),this.color[n*4]=c.r,this.color[n*4+1]=c.g,this.color[n*4+2]=c.b,this.color[n*4+3]=i.alpha*u,this.size[n]=Math.max(1,Math.round((i.size[0]+(i.size[1]-i.size[0])*a)*this.sizeMul[n]))}this.live=e,this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.aColor.needsUpdate=!0,this.geo.attributes.aSize.needsUpdate=!0}}class Tg{constructor(t=900,e={x:420,y:220,z:420}){this.box=e,this.n=t;const n=dn(11);this.pos=new Float32Array(t*3),this.speed=new Float32Array(t);const i=new Float32Array(t*4),r=new Float32Array(t);for(let l=0;l<t;l++)this.pos.set([(n()-.5)*e.x*2,n()*e.y,(n()-.5)*e.z*2],l*3),this.speed[l]=14+n()*16,i.set([1,1,1,.75+n()*.25],l*4),r[l]=n()<.15?2:1;const a=new Ve;a.setAttribute("position",new ae(this.pos,3).setUsage(kn)),a.setAttribute("aColor",new ae(i,4)),a.setAttribute("aSize",new ae(r,1));const o=new we({vertexShader:fh,fragmentShader:dh,transparent:!0,depthWrite:!1,uniforms:{depthBias:{value:0}}});this.points=new Vs(a,o),this.points.frustumCulled=!1,this.points.renderOrder=3}box;points;pos;speed;n;update(t,e,n,i,r=[]){const{x:a,y:o,z:l}=this.box;for(let c=0;c<this.n;c++){const h=this.speed[c];let u=this.pos[c*3]+(9+Math.sin(e*.7+c)*6)*t,f=this.pos[c*3+1]-h*t,d=this.pos[c*3+2]+4*t;f<0&&(f+=o);for(const g of r){const _=u-g.x,m=d-g.z,p=Math.hypot(_,m)||1;if(p>g.r*1.3||f>90)continue;const w=g.s*(1-p/(g.r*1.3))*190*t;u+=_/p*w,d+=m/p*w,f+=w*.25}u=n+((u-n+a)%(2*a)+2*a)%(2*a)-a,d=i+((d-i+l)%(2*l)+2*l)%(2*l)-l,this.pos[c*3]=u,this.pos[c*3+1]=f,this.pos[c*3+2]=d}this.points.geometry.attributes.position.needsUpdate=!0}}class Ag{mesh;next=0;cap;constructor(t=80){this.cap=t;const e=40,n=document.createElement("canvas");n.width=n.height=e;const i=n.getContext("2d"),r=i.createImageData(e,e),a=dn(5),o=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],l=Array.from({length:7},()=>({a:a()*Math.PI*2,s:.15+a()*.25}));for(let f=0;f<e;f++)for(let d=0;d<e;d++){const g=(d-e/2+.5)/(e/2),_=(f-e/2+.5)/(e/2),m=Math.atan2(_,g);let p=.62;for(const U of l)p+=U.s*Math.max(0,Math.cos(m-U.a))**6;const w=Math.hypot(g,_)/p,b=o[f%4*4+d%4]/16;if(w>1-.25*b)continue;const v=(f*e+d)*4,T=w<.45,R=w<.75,C=T?[28,24,24]:R?[52,44,42]:[92,86,92];r.data.set([...C,255],v)}i.putImageData(r,0,0);const c=new Yo(n);c.magFilter=c.minFilter=me,c.generateMipmaps=!1,c.colorSpace=wn;const h=new Ge(1,1);h.rotateX(-Math.PI/2);const u=new Gs({map:c,alphaTest:.5,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});this.mesh=new ls(h,u,t),this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.mesh.count=0}clear(){this.next=this.mesh.count=0}add(t,e,n){const i=new Dt().compose(new P(t,.25,e),new Wn().setFromAxisAngle(new P(0,1,0),Math.random()*Math.PI*2),new P(n,1,n*(.85+Math.random()*.3)));this.mesh.setMatrixAt(this.next,i),this.mesh.instanceMatrix.needsUpdate=!0,this.next=(this.next+1)%this.cap,this.mesh.count=Math.min(this.cap,this.mesh.count+1)}}class gh{lines;cap;pos;col;items=[];constructor(t=1200){this.cap=t,this.pos=new Float32Array(t*6),this.col=new Float32Array(t*8);const e=new Ve;e.setAttribute("position",new ae(this.pos,3).setUsage(kn)),e.setAttribute("color",new ae(this.col,4).setUsage(kn));const n=new we({vertexShader:"attribute vec4 color; varying vec4 vC; void main(){ vC = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_Position.z -= 0.01 * gl_Position.w; }",fragmentShader:"varying vec4 vC; void main(){ if (vC.a < 0.05) discard; gl_FragColor = vC; }",transparent:!0,depthWrite:!1});this.lines=new xf(e,n),this.lines.frustumCulled=!1,this.lines.renderOrder=4}add(t,e,n,i,r,a,o,l=o,c=0){this.items.length<this.cap&&this.items.push({a:[t,e,n],b:[i,r,a],ca:o,cb:l,life:c,age:0})}thick(t,e,n,i,r,a,o,l=o,c=0,h=1.4){this.add(t,e,n,i,r,a,o,l,c),this.add(t,e-h,n,i,r-h,a,o,l,c),this.add(t+h,e,n,i+h,r,a,o,l,c)}update(t){let e=0;for(const n of this.items){const i=n.life>0?1-n.age/n.life:1;this.pos.set(n.a,e*6),this.pos.set(n.b,e*6+3),this.col.set([n.ca.r,n.ca.g,n.ca.b,i,n.cb.r,n.cb.g,n.cb.b,i],e*8),e++,n.age+=t}this.items=this.items.filter(n=>n.life>0&&n.age<n.life),this.lines.geometry.setDrawRange(0,e*2),this.lines.geometry.attributes.position.needsUpdate=!0,this.lines.geometry.attributes.color.needsUpdate=!0}}const Or={ally:{core:ut("#fffbe0"),tail:ut("#ffb02a"),hot:ut("#ffd25a"),spark:[ut("#ffffff"),ut("#ffe27a"),ut("#ff9a2a")]},enemy:{core:ut("#fff0e8"),tail:ut("#ff3a2a"),hot:ut("#ff6a4a"),spark:[ut("#ffffff"),ut("#ff9a7a"),ut("#ff3a2a")]}},Rg={ramp:Or.ally.spark,size:[2,1],alpha:1,drag:7,gravity:0,fade:.4},Cg={ramp:Or.enemy.spark,size:[2,1],alpha:1,drag:7,gravity:0,fade:.4};ut("#fffef0");ut("#fff0ea");const xc={ramp:[ut("#ffffff"),ut("#fff4c0")],size:[6,2],alpha:1,drag:0,gravity:0,fade:.5};class Pg{fx=new _c(7e3,.004);flames=new _c(2e3,.012);scorch=new Ag;tracks=new _g;streaks=new gh;audio=null;sfx(t,e,n,i=1){this.audio?.play(t,e,n,i)}volume;shake=0;rich=!1;frozen=!1;rings=null;rotors=null;mist=null;kit=null;fires=[];washes=[];r2=dn(97);burners=[];glows=[];clock=0;constructor(t,e){t.add(this.fx.points,this.flames.points,this.scorch.mesh,this.tracks.mesh,this.streaks.lines),this.volume=new gg(6e3,e.target.depthTexture),this.volume.setResolution(e.width,e.height),e.onResize=(n,i)=>this.volume.setResolution(n,i),this.fx.volume=this.volume;for(let n=0;n<6;n++){const i=new zr(16751168,0,150,0);t.add(i),this.glows.push({light:i,t:0,dur:0,peak:0,owner:null})}}get fxScene(){return this.volume.scene}glow(t,e,n,i,r,a=150,o=16752712){const l=this.glows.filter(c=>!c.owner).sort((c,h)=>c.light.intensity-h.light.intensity)[0];l&&(l.light.position.set(t,e,n),l.light.distance=a,l.light.color.setHex(o),Object.assign(l,{t:0,dur:r,peak:this.rich?i*.34:i}))}shed(t,e,n,i,r,a){const o=this.r2;for(let l=0;l<a;l++){const c=o()*Math.PI*2,h=o()*9;o()<.3?this.fx.emit(wg,t+Math.cos(c)*h,e-o()*e*.5,n+Math.sin(c)*h+3,i*30+(o()-.5)*14,4+o()*14,r*30+(o()-.5)*14,.5+o()*.5,.7+o()*.4):this.fx.emit(mh,t+Math.cos(c)*h,e-o()*e*.6,n+Math.sin(c)*h+3,i*70+(o()-.5)*24,o()*16,r*70+(o()-.5)*24,.6+o()*.9)}}addFireLights(t){for(let e=0;e<4;e++){const n=new zr(16742954,0,260,0);t.add(n),this.fires.push({light:n,t:0,dur:0,peak:0})}}flare(t,e,n,i,r,a){const o=[...this.fires].sort((l,c)=>l.light.intensity-c.light.intensity)[0];o&&(o.light.position.set(t,e,n),o.light.distance=a,Object.assign(o,{t:0,dur:r,peak:i}))}track(t,e,n){this.tracks.add(t,e,n,7,5)}muzzle(t,e,n,i,r,a="cannon",o="ally",l=1){this.sfx(a,t,n);const c=Or[o],h=16*l,u=-r,f=i;this.streaks.thick(t,e,n,t+i*h,e,n+r*h,c.core,c.tail,.07);for(const d of[-1,1])this.streaks.add(t+i*2,e,n+r*2,t+i*6+u*d*7*l,e,n+r*6+f*d*7*l,c.core,c.tail,.05);this.fx.emit(xc,t+i*3,e,n+r*3,0,0,0,.06,l),this.fx.emit(pc,t+i*4,e,n+r*4,0,0,0,.04,.32*l);for(let d=0;d<5;d++)this.fx.emit(Ro,t,e,n,i*(40+Math.random()*60),Math.random()*10,r*(40+Math.random()*60),.08+Math.random()*.06);for(let d=0;d<4;d++)this.fx.emit(ti,t,e,n,i*20+(Math.random()-.5)*10,6,r*20+(Math.random()-.5)*10,.6+Math.random()*.4,.5);this.glow(t,e+4,n,1.1*Math.PI*.6,.09,70,16765040)}hit(t,e,n,i,r=1){const a=Or[i],o=i==="ally"?Rg:Cg,l=Math.round(14*r);for(let h=0;h<l;h++){const u=h/l*Math.PI*2,f=120*Math.sqrt(r);this.fx.emit(o,t,e,n,Math.cos(u)*f,0,Math.sin(u)*f*.8,.22)}const c=5+Math.random()*3;for(let h=0;h<6;h++){const u=Math.random()*Math.PI*2,f=(10+Math.random()*10)*r;this.streaks.add(t+Math.cos(u)*c*.4,e+2,n+Math.sin(u)*c*.4,t+Math.cos(u)*f,e+2+Math.random()*8*r,n+Math.sin(u)*f*.8,a.core,a.tail,.09)}this.fx.emit(xc,t,e+3,n,0,0,0,.08,1.4*r)}spark(t,e,n,i=!1){i&&this.sfx("clank",t,n);for(let r=0;r<10;r++){const a=Math.random()*Math.PI*2,o=40+Math.random()*90;this.fx.emit(Mg,t,e,n,Math.cos(a)*o,30+Math.random()*60,Math.sin(a)*o,.2+Math.random()*.25)}this.fx.emit(Ro,t,e,n,0,0,0,.08,1.2)}explode(t,e,n,i,r=e<8){this.sfx(i>=2?"bigboom":"boom",t,n,i);const a=this.audio?.listener,o=a?Math.hypot(t-a.x,n-a.z):0;this.shake=Math.max(this.shake,.7*i*Math.max(0,1-o/700)),i>=2&&this.dustRing(t,n,i*.5);for(let c=0;c<10*i;c++)this.fx.emit(ti,t+(Math.random()-.5)*10*i,e+6+Math.random()*8,n-2+(Math.random()-.5)*8*i,(Math.random()-.5)*14,10+Math.random()*20,(Math.random()-.5)*10,1.6+Math.random()*1.6*i,.8+.4*i);for(let c=0;c<10*i;c++){const h=Math.random()*Math.PI*2,u=60+Math.random()*90;this.fx.emit(vg,t,e+4,n,Math.cos(h)*u,60+Math.random()*110,Math.sin(h)*u,.6+Math.random()*.6)}const l=Math.round(8*i*i+8);for(let c=0;c<l;c++){const h=Math.random()*Math.PI*2,u=(20+Math.random()*55)*Math.sqrt(i);this.fx.emit(mc,t+Math.cos(h)*3*i,e+2+Math.random()*4*i,n+Math.sin(h)*3*i,Math.cos(h)*u,10+Math.random()*40*i,Math.sin(h)*u,.35+Math.random()*.35*i,.6+.4*i)}for(let c=0;c<6*i;c++)this.spark(t,e+3,n);if(this.fx.emit(pc,t,e+2,n,0,0,0,.05+.02*i,.45+.35*i),this.glow(t,e+12,n,(1+i*.55)*Math.PI*.6,.25+.2*i,90+45*i),r){this.scorch.add(t,n,14+12*i+Math.random()*8);for(let c=0;c<26*i;c++){const h=Math.random()*Math.PI*2,u=(50+Math.random()*80)*Math.sqrt(i);this.fx.emit(Qo,t+Math.cos(h)*4,2,n+Math.sin(h)*4,Math.cos(h)*u,40+Math.random()*90,Math.sin(h)*u*.9,.5+Math.random()*.6)}}this.rich&&i>=1.8&&this.bloom(t,e,n,i)}wash(t,e,n,i){this.washes.push({x:t,z:e,r:n,s:i,ttl:0})}gust(t,e,n,i,r){this.rich&&this.washes.push({x:t,z:e,r:n,s:i,ttl:r})}tickWash(t){this.washes=this.washes.filter(e=>(e.ttl-=t)>0)}bloom(t,e,n,i){const r=this.r2;for(let a=0;a<7*i;a++)this.fx.emit(ti,t+(r()-.5)*9*i,e+10+r()*14,n-3+(r()-.5)*6*i,(r()-.5)*16,34+r()*46,(r()-.5)*10,1.8+r()*1.7,.8+.35*i);for(let a=0;a<12*i;a++){const o=r()*Math.PI*2,l=r()*26*Math.sqrt(i);this.fx.emit(mc,t+Math.cos(o)*4*i,e+4+r()*8*i,n+Math.sin(o)*3*i,Math.cos(o)*l,50+r()*62*Math.sqrt(i),Math.sin(o)*l,.45+r()*.5,.65+.38*i)}for(let a=0;a<15*i;a++){const o=r()*Math.PI*2,l=20+r()*70;this.fx.emit(gc,t,e+8,n,Math.cos(o)*l,50+r()*90,Math.sin(o)*l,1+r()*1.4)}this.rings?.add(t,n,1.7,150+26*i,.8+.14*i,9),this.flare(t,58,n,.42*i,.7+.35*i,190+60*i),this.gust(t,n,70+28*i,1.1,.12)}dustRing(t,e,n=1){const i=Math.round(36*n+10);for(let r=0;r<i;r++){const a=r/i*Math.PI*2+Math.random()*.1,o=(120+Math.random()*60)*Math.sqrt(n);this.fx.emit(Ao,t+Math.cos(a)*6,1.5,e+Math.sin(a)*5,Math.cos(a)*o,6+Math.random()*10,Math.sin(a)*o*.85,.45+Math.random()*.25)}}blastDust(t,e,n,i){for(let r=0;r<10;r++){const a=Math.atan2(i,n)+(Math.random()-.5)*1.6,o=50+Math.random()*70;this.fx.emit(Ao,t+n*6,1.5,e+i*6,Math.cos(a)*o,4+Math.random()*12,Math.sin(a)*o,.3+Math.random()*.2)}}exhaust(t,e,n){this.fx.emit(ti,t,e,n,(Math.random()-.5)*6,14,(Math.random()-.5)*6,.9+Math.random()*.5,.45)}puff(t,e){this.fx.emit(ph,t,2,e,(Math.random()-.5)*20,8+Math.random()*10,(Math.random()-.5)*20,.4+Math.random()*.4)}smokeWisp(t,e,n,i=.85){this.fx.emit(ti,t+(Math.random()-.5)*8,e,n+(Math.random()-.5)*6,(Math.random()-.5)*6,10+Math.random()*8,(Math.random()-.5)*4,1.2+Math.random(),i)}burn(t,e,n,i,r=1){const a={x:t,y:e,z:n,until:i,size:r,acc:0,acc2:0,light:null},o=this.glows.filter(l=>!l.owner&&l.light.intensity<.01);o.length>2&&(a.light=o[0],a.light.owner=a,a.light.light.position.set(t,e+10,n),a.light.light.distance=85*Math.sqrt(r),a.light.light.color.setHex(16747056)),this.burners.push(a)}clearFires(){for(const t of this.burners)t.until=0;for(const t of this.burners)t.light&&(t.light.owner=null,t.light.light.intensity=0);this.burners=[]}sweep(){this.clearFires();for(const t of[this.fx,this.flames,this.volume,this.scorch,this.tracks])t.clear();for(const t of this.glows)t.t=t.dur;this.shake=0}update(t){if(this.frozen)return;const e=this.r2;if(this.rich){for(const i of this.burners){const r=Math.min(1,i.until/6);for(i.acc2+=t*38*i.size;i.acc2>1;){i.acc2-=1;const a=(e()-.5)*8*i.size,o=(e()-.5)*6*i.size;e()<.7*r&&this.fx.emit(To,i.x+a,i.y+e()*5,i.z+o,(e()-.5)*7,24+e()*26,(e()-.5)*5,.5+e()*.45,.85+.35*i.size),e()<.3&&this.fx.emit(ti,i.x+a*.6,i.y+20+e()*8,i.z-3+o*.5,(e()-.5)*6,26+e()*16,(e()-.5)*4,2.4+e()*1.8,.9+.35*i.size),e()<.14*r&&this.fx.emit(gc,i.x+a,i.y+10,i.z+o,(e()-.5)*26,30+e()*40,(e()-.5)*18,.9+e()*1.3)}}const n=this.audio?.listener;this.rings?.update(t,n?.x??0,n?.z??0),this.mist?.update(t);for(const i of this.fires){i.t+=t;const r=i.dur>0?i.t/i.dur:1;r<1&&this.rings?.mirror(i.light.position.x,20,i.light.position.z,(1-r)*1.2,!0),i.light.intensity=r<1?i.peak*(1-r)**1.6*(r<.12?1:.86+.14*Math.sin(i.t*47)):0}}for(const n of this.burners){n.until-=t;const i=Math.min(1,n.until/6);for(n.acc+=t*40*n.size;n.acc>1;){n.acc-=1;const r=(Math.random()-.5)*10*n.size,a=(Math.random()-.5)*8*n.size;Math.random()<.55*i+.1&&this.fx.emit(To,n.x+r,n.y+Math.random()*3,n.z+a,(Math.random()-.5)*8,8+Math.random()*14,(Math.random()-.5)*6,.35+Math.random()*.4,.7+.3*n.size),Math.random()<.35&&this.fx.emit(ti,n.x+r*.5,n.y+8+Math.random()*6,n.z+a*.5,(Math.random()-.5)*6,12+Math.random()*10,(Math.random()-.5)*4,2.2+Math.random()*2,.8+.3*n.size)}}for(const n of this.burners){if(!n.light)continue;const i=Math.min(1,n.until/6);n.light.light.intensity=i*(.55+Math.sin(this.clock*23+n.x)*.12+Math.random()*.12)*Math.sqrt(n.size),this.rich&&(n.light.light.intensity*=1.7,n.light.light.position.y=n.y+30,n.light.light.distance=150*Math.sqrt(n.size)),n.until<=0&&(n.light.owner=null,n.light.light.intensity=0)}this.burners=this.burners.filter(n=>n.until>0),this.clock+=t;for(const n of this.glows)n.owner||(n.t+=t,n.light.intensity=n.dur>0&&n.t<n.dur?n.peak*(1-n.t/n.dur)**2:0);this.shake=Math.max(0,this.shake-t*3),this.fx.update(t),this.flames.update(t),this.streaks.update(t),this.volume.update(t)}}const ei=new Dt,ts=new Dt;function vc(s){s.onBeforeCompile=t=>{t.vertexShader=`attribute vec2 aSlice;
`+t.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
	vMapUv += aSlice;`)},s.customProgramCacheKey=()=>"stack-slices"}class Dg{name;info;mesh;aSlice;used=0;freeList=[];image;cols;rows;constructor(t,e,n,i){this.name=t,this.info=e;const r=n.userData;this.image=r.strip,this.cols=r.cols,this.rows=r.rows;const a=e.slices,o=new Ge(e.w,e.h);o.rotateX(-Math.PI/2);const l=o.getAttribute("uv"),c=.5/e.w,h=.5/e.h;for(let _=0;_<l.count;_++)l.setXY(_,(c+l.getX(_)*(1-2*c))/this.cols,(h+l.getY(_)*(1-2*h))/this.rows);const u=i*a;this.aSlice=new Ir(new Float32Array(u*2),2),o.setAttribute("aSlice",this.aSlice);const f=new Gs({map:n,alphaTest:.5,side:en});vc(f);const d=new sh({map:n,alphaTest:.5,depthPacking:qc});vc(d),this.mesh=new ls(o,f,u),this.mesh.customDepthMaterial=d,this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.mesh.count=0,this.mesh.name=t;const g=new xt(1,1,1);for(let _=0;_<u;_++)this.mesh.setColorAt(_,g)}alloc(t={x:0,y:0}){const e=this.info.slices,n=this.freeList.pop();if(n!==void 0)return new yc(this,n,t);const i=this.used*e;if(i+e>this.mesh.instanceMatrix.count)throw new Error(`${this.name}: capacity exceeded`);this.used++;for(let r=0;r<e;r++)this.aSlice.setXY(i+r,r%this.cols/this.cols,1-(Math.floor(r/this.cols)+1)/this.rows);return this.aSlice.needsUpdate=!0,this.mesh.count=this.used*e,new yc(this,i,t)}get stripImage(){return this.image}get capacityLeft(){return this.mesh.instanceMatrix.count/this.info.slices-this.used+this.freeList.length}release(t){const e=new Dt().makeScale(0,0,0);for(let n=0;n<this.info.slices;n++)this.mesh.setMatrixAt(t+n,e);this.mesh.instanceMatrix.needsUpdate=!0,this.tint(t,new xt(1,1,1)),this.freeList.push(t)}tint(t,e){for(let n=0;n<this.info.slices;n++)this.mesh.setColorAt(t+n,e);this.mesh.instanceColor.needsUpdate=!0}sliceCentroid(t){const{w:e,h:n}=this.info,i=document.createElement("canvas");i.width=e,i.height=n;const r=i.getContext("2d");r.drawImage(this.image,t*e,0,e,n,0,0,e,n);const a=r.getImageData(0,0,e,n).data;let o=0,l=0,c=0;for(let h=0;h<n;h++)for(let u=0;u<e;u++)a[(h*e+u)*4+3]>128&&(o+=u,l+=h,c++);return c?{x:o/c-(e-1)/2,y:l/c-(n-1)/2}:{x:0,y:0}}writeSlices(t,e,n){const i=this.info.slices;for(let r=0;r<i;r++)ts.makeTranslation(-n.x,r+.5,-n.y),ei.multiplyMatrices(e,ts),this.mesh.setMatrixAt(t+r,ei);this.mesh.instanceMatrix.needsUpdate=!0}}const Je={x:0,y:0,z:0,yaw:0,scale:1},Mc=new Dt,Lg=new P,Sc=new Dt().makeScale(0,0,0);class yc{constructor(t,e,n){this.kind=t,this.start=e,this.pivot=n}kind;start;pivot;last=new Dt;hidden=!1;get height(){return this.kind.info.slices}get pose(){return this.last}setMatrix(t){this.last.copy(t),this.hidden||this.kind.writeSlices(this.start,t,this.pivot)}setBent(t,e){if(this.last.copy(t),this.hidden)return;const n=this.kind.mesh;for(let i=0;i<this.kind.info.slices;i++){ts.makeTranslation(-this.pivot.x,i+.5,-this.pivot.y),ei.multiplyMatrices(t,ts);const r=e(i);ei.elements[12]+=r.x,ei.elements[14]+=r.z,n.setMatrixAt(this.start+i,ei)}n.instanceMatrix.needsUpdate=!0}setShaped(t,e){if(this.last.copy(t),this.hidden)return;const n=this.kind.mesh;for(let i=0;i<this.kind.info.slices;i++){if(Je.x=Je.z=Je.yaw=0,Je.y=i+.5,Je.scale=1,e(i,Je),Je.scale<=.01){n.setMatrixAt(this.start+i,Sc);continue}Mc.makeTranslation(-this.pivot.x,0,-this.pivot.y),ts.makeRotationY(Je.yaw).scale(Lg.set(Je.scale,1,Je.scale)).setPosition(Je.x,Je.y,Je.z).multiply(Mc),ei.multiplyMatrices(t,ts),n.setMatrixAt(this.start+i,ei)}n.instanceMatrix.needsUpdate=!0}setHidden(t){if(t!==this.hidden){if(this.hidden=t,t)for(let e=0;e<this.kind.info.slices;e++)this.kind.mesh.setMatrixAt(this.start+e,Sc);else this.kind.writeSlices(this.start,this.last,this.pivot);this.kind.mesh.instanceMatrix.needsUpdate=!0}}tint(t){this.kind.tint(this.start,t)}release(){this.kind.release(this.start)}}class Ec{constructor(t,e){this.manifest=t,this.textures=e}manifest;textures;kinds=new Map;static async load(t){const e=await(await fetch(`${t}/stacks.json`)).json(),n=new wf,i=new Map;return await Promise.all(Object.entries(e).map(async([r,a])=>{const o=await n.loadAsync(`${t}/${a.file}`);if(o.image.width!==a.w*a.slices)throw new Error(`${r}: strip width does not match ${a.slices} x ${a.w}`);i.set(r,_h(Ug(o,a)))})),{manifest:e,textures:i}}build(t,e){for(const[n,i]of Object.entries(t)){if(!i)continue;const r=this.manifest[n],a=this.textures.get(n);if(!r||!a)throw new Error(`missing stack ${n}`);const o=new Dg(n,r,a,i);this.kinds.set(n,o),e.add(o.mesh)}}get(t){const e=this.kinds.get(t);if(!e)throw new Error(`stack ${t} not built`);return e}}const wc=4096;function Ug(s,t){const e=s.image;if(e.width<=wc)return s.userData={cols:t.slices,rows:1,strip:e},s;const n=Math.floor(wc/t.w),i=Math.ceil(t.slices/n),r=document.createElement("canvas");r.width=n*t.w,r.height=i*t.h;const a=r.getContext("2d");a.imageSmoothingEnabled=!1;for(let l=0;l<t.slices;l++)a.drawImage(e,l*t.w,0,t.w,t.h,l%n*t.w,Math.floor(l/n)*t.h,t.w,t.h);const o=new Yo(r);return o.userData={cols:n,rows:i,strip:e},s.dispose(),o}function _h(s){return s.magFilter=me,s.minFilter=me,s.generateMipmaps=!1,s.colorSpace=wn,s.needsUpdate=!0,s}const ke=3072,He=2304,de=ni([{x:260,z:-1220},{x:170,z:-880},{x:330,z:-540},{x:140,z:-220},{x:-40,z:110},{x:90,z:450},{x:-130,z:800},{x:-70,z:1220}],6),cn=74;function bc(s){return de.reduce((t,e)=>Math.abs(e.z-s)<Math.abs(t.z-s)?e:t,de[0])}const hn=[bc(110),bc(-540)].map(s=>({x:s.x,z:s.z}));hn[0];const Ig=ni([{x:-820,z:580},{x:-600,z:430},{x:-360,z:260},{x:hn[0].x-140,z:hn[0].z+40},hn[0],{x:hn[0].x+150,z:hn[0].z-50},{x:420,z:-150},{x:640,z:-330},{x:760,z:-470}]),Fg=ni([{x:-600,z:430},{x:-560,z:60},{x:-380,z:-300},{x:hn[1].x-160,z:hn[1].z+10},hn[1],{x:hn[1].x+170,z:hn[1].z-10},{x:640,z:-560},{x:760,z:-520}]),Ds=[Ig,Fg],xh=[ni([{x:1480,z:-620},{x:1100,z:-520},{x:820,z:-300},{x:640,z:-120}]),ni([{x:1480,z:-500},{x:1150,z:-380},{x:900,z:-160},{x:760,z:40}]),ni([{x:1480,z:700},{x:1150,z:520},{x:900,z:260},{x:600,z:80}]),ni([{x:1100,z:-1140},{x:1060,z:-880},{x:980,z:-700},{x:900,z:-600}]),ni([{x:1480,z:-120},{x:1250,z:-80},{x:1e3,z:40},{x:700,z:60}])];async function Ra(s){const t=new Image;return t.src=s,await t.decode(),t}const Sn=s=>({x:s.x+ke/2,y:s.z+He/2});function En(s,t){s.beginPath(),t.forEach((e,n)=>{const i=Sn(e);n?s.lineTo(i.x,i.y):s.moveTo(i.x,i.y)}),s.stroke()}async function Ng(s,t){const[e,n,i]=await Promise.all([Ra(`${s}/source/tiles/tile-snow-a.png`),Ra(`${s}/source/tiles/tile-snow-b.png`),Ra(`${s}/source/tiles-adjusted/tile-ice.png`)]),r=document.createElement("canvas");r.width=ke,r.height=He;const a=r.getContext("2d");a.imageSmoothingEnabled=!1;const o=dn(7),l=w=>{const b=document.createElement("canvas");b.width=b.height=128;const v=b.getContext("2d");v.drawImage(w,0,0);const T=v.getImageData(0,0,128,128),R=v.createImageData(128,128);for(let S=0;S<128;S++)for(let y=0;y<128;y++){const D=Math.min(1-Math.abs(y-63.5)/64,1-Math.abs(S-63.5)/64),z=Math.min(1,Math.max(0,(D-.08)/.3)),k=(S*128+y)*4,K=((S+64)%128*128+(y+64)%128)*4;for(let X=0;X<3;X++)R.data[k+X]=T.data[k+X]*z+T.data[K+X]*(1-z);R.data[k+3]=255}v.putImageData(R,0,0);const C=document.createElement("canvas");C.width=ke,C.height=He;const U=C.getContext("2d");return U.fillStyle=U.createPattern(b,"repeat"),U.fillRect(0,0,ke,He),C};a.drawImage(l(e),0,0);const c=l(n),h=document.createElement("canvas");h.width=ke/4,h.height=He/4;const u=h.getContext("2d"),f=u.createImageData(h.width,h.height),d=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];for(let w=0;w<h.height;w++)for(let b=0;b<h.width;b++){const T=(uh(b/70,w/70,5)-.48)*10>d[w%4*4+b%4]/16;f.data[(w*h.width+b)*4+3]=T?255:0}u.putImageData(f,0,0);const g=c.getContext("2d");g.imageSmoothingEnabled=!1,g.globalCompositeOperation="destination-in",g.drawImage(h,0,0,ke,He),a.drawImage(c,0,0);for(let w=0;w<60;w++){const b=o()*ke,v=o()*He,T=40+o()*90;a.fillStyle="rgba(150,175,215,0.10)";for(let R=0;R<3;R++)a.beginPath(),a.ellipse(b+R*6,v+R*3,T*(1-R*.25),T*.55*(1-R*.25),0,0,Math.PI*2),a.fill()}a.lineCap="round";for(const w of xh)for(const b of[-7,7]){const v=w.map((T,R)=>{const C=w[Math.min(R+1,w.length-1)],U=w[Math.max(R-1,0)],S=C.x-U.x,y=C.z-U.z,D=Math.hypot(S,y)||1;return{x:T.x-y/D*b,z:T.z+S/D*b}});a.strokeStyle="rgba(120,140,175,0.55)",a.lineWidth=5,En(a,v),a.strokeStyle="rgba(95,112,150,0.5)",a.lineWidth=2,a.setLineDash([2,3]),En(a,v),a.setLineDash([])}a.lineJoin="round",a.strokeStyle="#a9bdd6",a.lineWidth=cn*2+14,En(a,de),a.strokeStyle="#2f6d86",a.lineWidth=cn*2+4,En(a,de),a.strokeStyle=a.createPattern(i,"repeat"),a.lineWidth=cn*2-2,En(a,de),a.strokeStyle="rgba(230,248,255,0.55)",a.lineWidth=1;for(let w=0;w<7;w++){const b=(o()-.5)*cn*1.4,v=de.slice(Math.floor(o()*60),Math.floor(o()*60)+80+Math.floor(o()*120));a.setLineDash([6+o()*20,8+o()*30]),En(a,v.map(T=>({x:T.x+b,z:T.z})))}a.setLineDash([]);for(let w=0;w<de.length-1;w+=2){const b=de[w],v=de[w+1],T=v.x-b.x,R=v.z-b.z,C=Math.hypot(T,R)||1;for(const U of[-1,1]){if(o()<.2)continue;const S=cn+4+o()*6,y=Sn({x:b.x-R/C*S*U,z:b.z+T/C*S*U}),D=2.5+o()*2.5,z=D*(.6+o()*.2),k=Math.round(y.x),K=Math.round(y.y);a.fillStyle="#8ea3c0",a.beginPath(),a.ellipse(k+1,K+1.5,D,z,0,0,Math.PI*2),a.fill(),a.fillStyle=o()<.5?"#5d6b82":"#6f7d94",a.beginPath(),a.ellipse(k,K,D,z,0,0,Math.PI*2),a.fill(),a.fillStyle="#f2f8ff",a.beginPath(),a.ellipse(k-D*.15,K-z*.45,D*.7,z*.45,0,0,Math.PI*2),a.fill()}}t&&zg(a,t);const _=_h(new Yo(r)),m=new Ge(ke,He);m.rotateX(-Math.PI/2);const p=new De(m,new Gs({map:_}));return p.receiveShadow=!0,p}function Se(s,t,e,n,i,r){s.fillStyle=r,s.fillRect(Math.round(t),Math.round(e),n,i)}function zg(s,t){const e=dn(99),n=(a,o)=>Bn(de,a,o)<cn+8;for(let a=0;a<140;a++){const o=(e()-.5)*ke,l=(e()-.5)*He;if(n(o,l))continue;const c=Sn({x:o,z:l}),h=24+e()*60,u=(e()-.5)*14;s.lineWidth=1,s.strokeStyle="rgba(255,255,255,0.75)",s.beginPath(),s.moveTo(c.x,c.y),s.quadraticCurveTo(c.x+h/2,c.y+u-3,c.x+h,c.y),s.stroke(),s.strokeStyle="rgba(150,172,212,0.45)",s.lineWidth=2,s.beginPath(),s.moveTo(c.x+2,c.y+2),s.quadraticCurveTo(c.x+h/2,c.y+u,c.x+h-2,c.y+2),s.stroke()}s.lineCap="round",s.lineJoin="round";const i=dn(5);for(const a of Ds){s.strokeStyle="rgba(132,150,186,0.7)",s.lineWidth=46,En(s,a),s.strokeStyle="rgba(168,182,210,0.95)",s.lineWidth=36,En(s,a);for(let o=0;o<a.length;o++)for(let l=0;l<4;l++){const c=Sn({x:a[o].x+(i()-.5)*32,z:a[o].z+(i()-.5)*32});Se(s,c.x,c.y,1+Math.floor(i()*2),1,i()<.5?"#9aaac6":"#e6eefa")}for(const o of[-9,9]){const l=a.map((c,h)=>{const u=a[Math.min(h+1,a.length-1)],f=a[Math.max(h-1,0)],d=u.x-f.x,g=u.z-f.z,_=Math.hypot(d,g)||1;return{x:c.x-g/_*o,z:c.z+d/_*o}});s.strokeStyle="rgba(104,118,154,0.8)",s.lineWidth=5,En(s,l),s.strokeStyle="rgba(80,92,126,0.7)",s.lineWidth=1,En(s,l)}}for(const a of t.pads){const o=Sn({x:a.x-a.w/2,z:a.z-a.h/2}),l=Math.round(o.x),c=Math.round(o.y);Se(s,l-2,c+3,a.w+4,a.h+2,"rgba(70,86,118,0.35)"),Se(s,l,c,a.w,a.h,"#9aa3b0");for(let u=0;u<a.h;u+=2)for(let f=u/2%2;f<a.w;f+=2)e()<.18&&Se(s,l+f,c+u,1,1,e()<.5?"#8b94a2":"#a9b1bd");s.fillStyle="#7d8694";for(let u=32;u<a.w;u+=32)s.fillRect(l+u,c,1,a.h);for(let u=32;u<a.h;u+=32)s.fillRect(l,c+u,a.w,1);const h=a.team==="ally"?["#e8642c","#2a2e36"]:["#c9a24a","#3a2a22"];for(let u=0;u<a.w;u++){const f=Math.floor((u+0)/4)%2?h[0]:h[1];Se(s,l+u,c+1,1,3,f),Se(s,l+u,c+a.h-4,1,3,f)}for(let u=0;u<a.h;u++){const f=Math.floor(u/4)%2?h[0]:h[1];Se(s,l+1,c+u,3,1,f),Se(s,l+a.w-4,c+u,3,1,f)}for(let u=0;u<a.w+a.h;u++){const f=e(),d=e()<a.w/(a.w+a.h),g=d?l+f*a.w:l+(e()<.5?0:a.w),_=d?c+(e()<.5?0:a.h):c+f*a.h;Se(s,g-1,_-1,2+Math.floor(e()*3),2,"#f4f8ff")}for(let u=0;u<4;u++)s.fillStyle="rgba(40,44,56,0.25)",s.beginPath(),s.ellipse(l+20+e()*(a.w-40),c+20+e()*(a.h-40),5+e()*8,3+e()*4,e()*3,0,Math.PI*2),s.fill()}for(const a of t.props){const o=Sn({x:a.x+3,z:a.z+3}),l=a.r*(a.building?1.15:1.25),c=l*.8;for(let h=0;h<3;h++)s.fillStyle=`rgba(70,92,140,${.1+h*.06})`,s.beginPath(),s.ellipse(o.x,o.y,l*(1-h*.22),c*(1-h*.22),0,0,Math.PI*2),s.fill()}const r=["#8a7752","#a8915e","#6f6146"];for(let a=0;a<1400;a++){const o=(e()-.5)*ke,l=(e()-.5)*He;if(n(o,l)||Ds.some(h=>Bn(h,o,l)<24))continue;const c=Sn({x:o,z:l});if(e()<.7){const h=2+Math.floor(e()*4);for(let u=0;u<h;u++){const f=2+Math.floor(e()*4),d=c.x+u-h/2+(e()<.3?1:0);Se(s,d,c.y-f,1,f,r[Math.floor(e()*3)])}Se(s,c.x-h/2,c.y,h+1,1,"rgba(120,140,180,0.5)")}else Se(s,c.x,c.y,2,1,"#5d6878"),Se(s,c.x,c.y-1,2,1,"#f2f7ff")}for(let a=0;a<46;a++){const o=de[Math.floor(e()*de.length)];let l=o.x+(e()-.5)*cn*1.4,c=o.z+(e()-.5)*30,h=e()*Math.PI*2;const u=3+Math.floor(e()*5);for(let f=0;f<u;f++){const d=4+e()*9,g=l+Math.cos(h)*d,_=c+Math.sin(h)*d;if(Bn(de,g,_)>cn-4)break;const m=Sn({x:l,z:c}),p=Sn({x:g,z:_});s.lineWidth=1,s.strokeStyle="rgba(30,80,110,0.6)",s.beginPath(),s.moveTo(m.x+.5,m.y+1.5),s.lineTo(p.x+.5,p.y+1.5),s.stroke(),s.strokeStyle="rgba(235,250,255,0.85)",s.beginPath(),s.moveTo(m.x+.5,m.y+.5),s.lineTo(p.x+.5,p.y+.5),s.stroke(),l=g,c=_,h+=(e()-.5)*1.6}}for(const a of hn){const o=de.reduce((g,_,m)=>Math.hypot(_.x-a.x,_.z-a.z)<Math.hypot(de[g].x-a.x,de[g].z-a.z)?m:g,0),l=de[Math.max(0,o-2)],c=de[Math.min(de.length-1,o+2)],h=Math.atan2(c.z-l.z,c.x-l.x),u=Sn(a),f=cn*2+34,d=40;s.save(),s.translate(Math.round(u.x),Math.round(u.y)),s.rotate(h),Se(s,-d/2+3,-f/2+4,d,f,"rgba(20,40,60,0.45)");for(const g of[-f/2+22,-10,14,f/2-30])Se(s,-d/2-4,g,d+8,10,"#59606c"),Se(s,-d/2-4,g,d+8,2,"#8a93a2");for(let g=-f/2;g<f/2;g+=4)Se(s,-d/2,g,d,3,e()<.5?"#7a5638":"#6b4a30"),Se(s,-d/2,g+3,d,1,"#3e2a1c"),e()<.5&&Se(s,-d/2+e()*d,g,2+e()*6,1,"#f2f6ff");for(const g of[-d/2-3,d/2]){Se(s,g,-f/2,3,f,"#2f2a28");for(let _=-f/2;_<f/2;_+=2)e()<.6&&Se(s,g,_,3,1,"#eef4ff");for(let _=-f/2;_<f/2;_+=14)Se(s,g-1,_,5,3,"#1e1a19")}s.restore()}}const Og=new URLSearchParams(location.search).get("lang")??navigator.language,vh=Og.toLowerCase().startsWith("zh"),Pe=(s,t)=>vh?s:t,Tc={exposure:.25,contrast:1.05,saturation:1.08,gamma:1.12,shadows:.08,orangeSat:.15,blueSat:-.08,shadowTint:.55,snowCool:.5,foliageTeal:.6},Bg=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,kg=`
uniform sampler2D tSrc;
uniform vec2 res;         // source size in pixels (= canvas size)
uniform float enabled;
uniform float split;      // pixels left of this x (0..1) stay ungraded (A/B view)
uniform float exposure, contrast, saturation, gamma, shadows, orangeSat, blueSat;
uniform float shadowTint, snowCool, foliageTeal;
varying vec2 vUv;

float luma(vec3 c) { return dot(c, vec3(0.299, 0.587, 0.114)); }
// hue in degrees 0..360 (0 for greys)
float hueOf(vec3 c) {
  float mx = max(c.r, max(c.g, c.b)), mn = min(c.r, min(c.g, c.b)), d = mx - mn;
  if (d < 1e-5) return 0.0;
  float h;
  if (mx == c.r) h = mod((c.g - c.b) / d, 6.0);
  else if (mx == c.g) h = (c.b - c.r) / d + 2.0;
  else h = (c.r - c.g) / d + 4.0;
  return h * 60.0;
}
// 1 inside +-half of centre, fading to 0 over feather degrees (wraps around 360)
float hueWin(float h, float centre, float halfW, float feather) {
  float d = abs(mod(h - centre + 180.0, 360.0) - 180.0);
  return 1.0 - smoothstep(halfW, halfW + feather, d);
}

vec3 grade(vec3 c) {
  // 1. exposure in linear light, with a soft shoulder so highlight steps survive
  vec3 lin = pow(max(c, 0.0), vec3(2.2)) * exp2(exposure);
  vec3 over = max(lin - 0.6, 0.0);
  lin = min(lin, 0.6) + 0.4 * (1.0 - exp(-over / 0.4));
  c = pow(lin, vec3(1.0 / 2.2));
  // 2. shadow lift (by luma, so hue is kept): +shadows at black, fading out by the mids
  float l = luma(c);
  c += shadows * pow(1.0 - l, 3.0);
  // 3. midtone gamma
  c = pow(clamp(c, 0.0, 1.0), vec3(1.0 / gamma));
  // 4. contrast around mid grey
  c = (c - 0.5) * contrast + 0.5;
  c = clamp(c, 0.0, 1.0);
  // 5. shadow tint: grey / black / brownish low-saturation darks -> low-sat blue-violet
  l = luma(c);
  float mx = max(c.r, max(c.g, c.b)), mn = min(c.r, min(c.g, c.b)), sat = mx - mn;
  float dark = 1.0 - smoothstep(0.12, 0.5, l);
  float grey = 1.0 - smoothstep(0.06, 0.26, sat);
  vec3 violet = vec3(l) * vec3(0.96, 0.93, 1.19) / 0.9706;
  c = mix(c, violet, dark * grey * shadowTint);
  // 6. selective saturation: global, plus orange up / blue down
  float h = hueOf(c);
  l = luma(c);
  mx = max(c.r, max(c.g, c.b)); mn = min(c.r, min(c.g, c.b)); sat = mx - mn;
  float chroma = smoothstep(0.02, 0.1, sat); // greys have no meaningful hue
  // blue cut only for light blues (snow shade, ice); dark blue-green is foliage
  float fol = (1.0 - smoothstep(0.3, 0.48, l)) * hueWin(h, 195.0, 35.0, 20.0) * chroma;
  float k = saturation * (1.0 + orangeSat * hueWin(h, 28.0, 16.0, 14.0) * chroma)
                       * (1.0 + blueSat * hueWin(h, 212.0, 26.0, 16.0) * chroma * smoothstep(0.35, 0.5, l))
                       * (1.0 + 0.2 * foliageTeal * fol);
  c = vec3(l) + (c - vec3(l)) * k;
  // 7. colour separation
  //    snow: bright, nearly neutral -> cold white
  float snow = smoothstep(0.62, 0.86, l) * (1.0 - smoothstep(0.08, 0.2, sat));
  c = mix(c, vec3(l) * vec3(0.975, 0.99, 1.06) / 0.9934, snow * snowCool);
  //    foliage: dark blue / blue-green -> deeper teal (green pulled toward blue)
  c.g = mix(c.g, max(c.g, c.b * 0.92), fol * foliageTeal);
  return clamp(c, 0.0, 1.0);
}

void main() {
  // exact 1:1 read: the centre of the source texel under this fragment
  vec2 uv = (floor(gl_FragCoord.xy) + 0.5) / res;
  vec3 c = texture2D(tSrc, uv).rgb;
  if (enabled > 0.5 && uv.x >= split) c = grade(c);
  gl_FragColor = vec4(c, 1.0);
}
`;class Hg{enabled=!0;split=0;params;mat;scene=new Vr;cam=new Hr;constructor(t={}){this.params={...Tc,...t};const e={tSrc:{value:null},enabled:{value:1},split:{value:0},res:{value:new Kt(1,1)}};for(const n of Object.keys(this.params))e[n]={value:0};this.mat=new we({vertexShader:Bg,fragmentShader:kg,uniforms:e,depthTest:!1,depthWrite:!1}),this.scene.add(new De(new Ge(2,2),this.mat))}render(t,e,n,i){const r=this.mat.uniforms;r.tSrc.value=e,r.res.value.set(n,i),r.enabled.value=this.enabled?1:0,r.split.value=this.split;for(const[a,o]of Object.entries(this.params))r[a].value=o;t.setRenderTarget(null),t.render(this.scene,this.cam)}static parse(t){const e={};for(const n of(t??"").split(",")){const[i,r]=n.split(":");i&&i in Tc&&r!==void 0&&!Number.isNaN(Number(r))&&(e[i]=Number(r))}return e}}const Vg=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,Gg=`
uniform sampler2D tColor;
uniform sampler2D tDepth;
uniform sampler2D tFx;
uniform sampler2D tFog;
uniform float fogOn;
uniform mat4 invPV;
uniform vec2 world;
uniform vec2 texel;
uniform float depthRange;
uniform float threshold;
uniform vec3 outline;
uniform float heatSplit;
uniform float vignette;
uniform float spill;
varying vec2 vUv;
float D(vec2 uv) { return texture2D(tDepth, uv).x * depthRange; }
vec3 F(vec2 uv) { return texture2D(tFx, uv).rgb; }
void main() {
  vec3 c = texture2D(tColor, vUv).rgb;
  float d = D(vUv);
  float m = min(min(D(vUv + vec2(texel.x, 0.0)), D(vUv - vec2(texel.x, 0.0))),
                min(D(vUv + vec2(0.0, texel.y)), D(vUv - vec2(0.0, texel.y))));
  if (d - m > threshold) c = mix(c, outline, 0.82);

  // ---- volumetric fx: density -> stepped pixel palette ----
  vec3 fx = F(vUv);
  float heat = fx.r, smoke = fx.g, flash = fx.b;
  // capture-only explainer view (video recording, see __cap): left of heatSplit shows the raw heat
  // density that the fire palette below is built from, over a dimmed scene. 0 = off (the game).
  if (vUv.x < heatSplit) {
    float l = dot(c, vec3(0.299, 0.587, 0.114));
    gl_FragColor = vec4(vec3(l * 0.16) + vec3(clamp(heat, 0.0, 1.0)), 1.0);
    return;
  }
  vec3 n1 = F(vUv + vec2(texel.x, 0.0)), n2 = F(vUv - vec2(texel.x, 0.0));
  vec3 n3 = F(vUv + vec2(0.0, texel.y)), n4 = F(vUv - vec2(0.0, texel.y));
  vec3 nmax = max(max(n1, n2), max(n3, n4));
  // warm light spilled on the snow around fire and flashes
  vec3 g = vec3(0.0);
  for (int i = 0; i < 8; i++) {
    float a = float(i) * 0.785398;
    vec2 o = vec2(cos(a), sin(a)) * texel;
    g += F(vUv + o * 5.0) + F(vUv + o * 11.0);
  }
  g /= 16.0;
  c += vec3(1.0, 0.52, 0.18) * min(g.r * 0.55, 0.4) + vec3(1.0, 0.92, 0.7) * min(g.b * 0.8, 0.5);
  if (spill > 0.0) {
    // rich look: firelight reaches further over the snow, in a few dithered steps
    float wide = 0.0;
    for (int i = 0; i < 8; i++) {
      float a = float(i) * 0.785398 + 0.39;
      vec2 o = vec2(cos(a), sin(a)) * texel;
      wide += dot(F(vUv + o * 19.0).rb, vec2(1.0, 1.4)) + 0.7 * dot(F(vUv + o * 34.0).rb, vec2(1.0, 1.4));
    }
    float b4 = mod(mod(floor(gl_FragCoord.x), 2.0) * 2.0 + mod(floor(gl_FragCoord.y), 2.0) * 3.0, 4.0) / 4.0;
    wide = floor(min(wide / 8.0 * 1.5, 1.0) * 5.0 + b4 * 0.9) / 5.0;
    c *= 1.0 + vec3(0.75, 0.24, -0.16) * wide * spill;
  }
  float chk = mod(floor(gl_FragCoord.x) + floor(gl_FragCoord.y), 2.0);
  // smoke: three greys, lit from above, dithered thin edge, soft rim
  const float TS = 0.16;
  if (smoke > TS) {
    float above = F(vUv + vec2(0.0, texel.y * 2.0)).g;
    vec3 sc = smoke > 0.62 ? vec3(0.27, 0.28, 0.30) : smoke > 0.38 ? vec3(0.41, 0.42, 0.44) : vec3(0.57, 0.58, 0.61);
    if (above < smoke - 0.08) sc += vec3(0.12, 0.12, 0.12);
    float a = smoke > 0.24 || chk > 0.5 ? 0.94 : 0.0;
    c = mix(c, sc, a);
  } else if (nmax.g > TS + 0.12) c = mix(c, vec3(0.2, 0.19, 0.21), 0.45);
  // fire: five bands from white-hot core to deep red, with a dark rim
  const float TH = 0.13;
  if (heat > TH) {
    vec3 fc = heat > 0.93 ? vec3(1.0, 0.98, 0.86) : heat > 0.72 ? vec3(1.0, 0.85, 0.3) :
              heat > 0.46 ? vec3(1.0, 0.6, 0.13) : heat > 0.26 ? vec3(0.93, 0.34, 0.1) : vec3(0.62, 0.18, 0.08);
    c = fc;
  } else if (nmax.r > TH) c = mix(c, vec3(0.2, 0.07, 0.04), 0.88);
  if (flash > 0.3) c = flash > 0.65 ? vec3(1.0) : vec3(1.0, 0.95, 0.72);

  // fog of war: rebuild this pixel's world position, sample the fog grid,
  // quantise to unknown / explored / visible with a 2x2 ordered-dither edge
  if (fogOn > 0.5) {
    vec4 w = invPV * vec4(vUv * 2.0 - 1.0, texture2D(tDepth, vUv).x * 2.0 - 1.0, 1.0);
    w /= w.w;
    float f = texture2D(tFog, vec2(w.x / world.x + 0.5, w.z / world.y + 0.5)).r;
    float b = mod(mod(floor(gl_FragCoord.x), 2.0) * 2.0 + mod(floor(gl_FragCoord.y), 2.0) * 3.0, 4.0) / 4.0;
    float level = floor(f * 2.0 + (b - 0.375) * 0.7);
    if (level < 0.5) c = mix(c, vec3(0.05, 0.07, 0.11), 0.84);
    else if (level < 1.5) c *= vec3(0.6, 0.64, 0.74); // explored: dimmed, hue kept
  }

  // fidelity-first: no tone curve or colour shifts, the art keeps its authored
  // colours; only a very light vignette frames the view
  vec2 q = vUv - 0.5;
  c *= 1.0 - vignette * dot(q, q) * 2.0;
  gl_FragColor = vec4(c, 1.0);
}
`;class Wg{constructor(t,e,n){this.renderer=t,this.canvas=e,this.host=n,this.target=new Rn(4,4,{minFilter:me,magFilter:me,generateMipmaps:!1,depthTexture:new $o(4,4)}),this.target.depthTexture.minFilter=me,this.target.depthTexture.magFilter=me,this.fxTarget=new Rn(4,4,{minFilter:me,magFilter:me,generateMipmaps:!1,depthBuffer:!1}),this.postTarget=new Rn(4,4,{minFilter:me,magFilter:me,generateMipmaps:!1,depthBuffer:!1,type:vn}),this.mat=new we({vertexShader:Vg,fragmentShader:Gg,uniforms:{tColor:{value:this.target.texture},tDepth:{value:this.target.depthTexture},tFx:{value:this.fxTarget.texture},tFog:{value:null},fogOn:{value:0},heatSplit:{value:0},vignette:{value:.08},spill:{value:0},invPV:{value:new Dt},world:{value:new Kt(1,1)},texel:{value:new Kt},depthRange:{value:1},threshold:{value:5},outline:{value:new xt(1317931)}},depthTest:!1,depthWrite:!1}),this.post=new Vr,this.post.add(new De(new Ge(2,2),this.mat))}renderer;canvas;host;scale=3;zoom=1;size=null;width=0;height=0;heatSplit=0;vignette=.08;spill=0;target;fxTarget;post;postCam=new Hr;mat;postTarget;grading=new Hg;resize(t=this.scale){this.scale=Math.max(1,Math.round(t));const e=this.size?.[0]??(this.host?.clientWidth||window.innerWidth),n=this.size?.[1]??(this.host?.clientHeight||window.innerHeight),i=Math.max(64,Math.ceil(e/this.scale/2)*2),r=Math.max(64,Math.ceil(n/this.scale/2)*2);this.width=i,this.height=r,this.target.setSize(i,r),this.fxTarget.setSize(i,r),this.onResize?.(i,r),this.renderer.setPixelRatio(1),this.renderer.setSize(i*this.scale,r*this.scale,!1),this.postTarget.setSize(i*this.scale,r*this.scale),this.canvas.style.width=`${i*this.scale}px`,this.canvas.style.height=`${r*this.scale}px`,this.mat.uniforms.texel.value.set(1/i,1/r)}onResize=null;setFog(t,e=1,n=1){this.mat.uniforms.tFog.value=t,this.mat.uniforms.fogOn.value=t?1:0,this.mat.uniforms.world.value.set(e,n)}clear=new xt(0,0,0);render(t,e,n){this.mat.uniforms.depthRange.value=e.far-e.near,this.mat.uniforms.heatSplit.value=this.heatSplit,this.mat.uniforms.vignette.value=this.vignette,this.mat.uniforms.spill.value=this.spill,e.updateMatrixWorld(),this.mat.uniforms.invPV.value.multiplyMatrices(e.matrixWorld,e.projectionMatrixInverse),this.renderer.setRenderTarget(this.target),this.renderer.render(t,e),this.renderer.setRenderTarget(this.fxTarget);const i=this.renderer.getClearColor(new xt),r=this.renderer.getClearAlpha();if(this.renderer.setClearColor(this.clear,0),this.renderer.clear(!0,!1,!1),n){const a=n.background;n.background=null,this.renderer.render(n,e),n.background=a}this.renderer.setClearColor(i,r),this.grading?(this.renderer.setRenderTarget(this.postTarget),this.renderer.render(this.post,this.postCam),this.grading.render(this.renderer,this.postTarget.texture,this.postTarget.width,this.postTarget.height)):(this.renderer.setRenderTarget(null),this.renderer.render(this.post,this.postCam))}}const Xg=13.4,Mr=28,Br=27,qg=`
attribute vec4 aSpin; // angle, speed 0..1, direction, heading
varying vec2 vUv;
varying vec4 vS;
void main() {
  vUv = uv;
  vS = aSpin;
  gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
}
`,Yg=`
varying vec2 vUv;
varying vec4 vS;
uniform vec3 light;
uniform float sunYaw;
const float TAU = 6.2831853;
void main() {
  // art pixel of the duct slice, seen from above: x right, y to the front
  vec2 q = floor(vec2(vUv.x, 1.0 - vUv.y) * ${Br}.0) + 0.5 - ${Br}.0 * 0.5;
  float r = length(q);
  if (r > 10.6 || (abs(q.x) < 3.1 && abs(q.y) < 2.6)) discard; // the ring and the hub stay as painted
  float a = atan(q.y, q.x) * vS.z;
  float turn = (a - vS.x) / TAU * 5.0 + r * 0.018;
  float behind = 1.0 - fract(turn);              // 0 at a blade's leading edge, 1 at the next blade
  float id = mod(floor(turn) + 1.0, 5.0);
  float len = mix(0.46, 1.02, smoothstep(0.1, 0.9, vS.y)); // the smear grows with the speed
  float v = clamp(1.0 - behind / len, 0.0, 1.0);
  if (id < 0.5) v *= 1.25; else if (id > 1.5 && id < 2.5) v *= 1.08; else v *= 0.84;
  // a glint where the blades face the sun; it stays put while the fan turns under it
  float g = abs(mod(atan(q.x, q.y) + vS.w - sunYaw + TAU * 1.5, TAU) - TAU * 0.5);
  if (g < 0.42 && r > 4.5) v += 0.2 * step(0.25, v);
  vec3 c = v > 0.96 ? vec3(0.84, 0.87, 0.91) : v > 0.74 ? vec3(0.62, 0.65, 0.71) : v > 0.52 ? vec3(0.435, 0.447, 0.482)
         : v > 0.32 ? vec3(0.29, 0.30, 0.335) : v > 0.14 ? vec3(0.16, 0.165, 0.20) : vec3(0.05, 0.04, 0.07);
  if (id < 0.5 && r > 8.0 && v > 0.3) c = v > 0.8 ? vec3(1.0, 0.74, 0.30) : v > 0.52 ? vec3(0.95, 0.57, 0.13) : vec3(0.72, 0.30, 0.05);
  gl_FragColor = vec4(c * light, 1.0);
}
`;class $g{constructor(t){this.slices=t;const e=new Ge(Br,Br);e.rotateX(-Math.PI/2),this.spin=new Ir(new Float32Array(Mr*4),4),e.setAttribute("aSpin",this.spin),this.mat=new we({vertexShader:qg,fragmentShader:Yg,side:en,uniforms:{light:{value:this.light},sunYaw:{value:0}}}),this.mesh=new ls(e,this.mat,Mr),this.mesh.frustumCulled=!1,this.m.makeScale(0,0,0);for(let n=0;n<Mr;n++)this.mesh.setMatrixAt(n,this.m)}slices;mesh;light=new P(1,1,1);spin;mat;m=new Dt;t=new Dt;next=0;set sunYaw(t){this.mat.uniforms.sunYaw.value=t}alloc(){return this.next<Mr?this.next++:null}put(t,e,n,i,r,a){this.m.multiplyMatrices(e,this.t.makeTranslation(0,this.slices-.5+.3,0)),this.mesh.setMatrixAt(t,this.m),this.mesh.instanceMatrix.needsUpdate=!0,this.spin.setXYZW(t,n,i,r,a),this.spin.needsUpdate=!0}hide(t){this.mesh.setMatrixAt(t,this.m.makeScale(0,0,0)),this.mesh.instanceMatrix.needsUpdate=!0}}const Sr=2400,Ss=4,ys=16,ye=s=>new xt(s),Nn=[ye(9278877),ye(6120041),ye(3356221)],yr=[ye(16747038),ye(16083461),ye(11027210)],Zn=ye(1316122),Ca=[ye(16054008),ye(12831700),ye(8358036)],Kg=[ye(16734780),ye(12922910),ye(8133652)],jg=ye(14262858),Er=[ye(2762032),ye(7154204),ye(15229980),ye(16765562),ye(13171711)],Zg=[ye(16777215),ye(12909567)],Yi=[-15,22,8,-14,23,8,-13,23,8,-5,29,8,5,29,8,6,29,8,13,24,8,14,23,8,15,22,8,-15,22,9,-14,23,9,-13,23,9,-7,28,9,-6,28,9,-5,28,9,-4,28,9,4,28,9,5,28,9,6,28,9,7,28,9,13,24,9,14,23,9,15,22,9,-15,22,10,-14,23,10,-13,23,10,-12,28,10,-11,28,10,-7,28,10,-6,28,10,-5,28,10,-4,28,10,4,28,10,5,28,10,6,28,10,7,28,10,8,28,10,11,28,10,12,28,10,13,24,10,14,23,10,15,22,10,-15,22,11,-14,23,11,-13,23,11,-8,28,11,-7,28,11,-6,28,11,-5,28,11,-4,28,11,-3,28,11,-2,28,11,-1,28,11,0,28,11,1,28,11,2,28,11,3,28,11,4,28,11,5,28,11,6,28,11,7,28,11,8,28,11,13,24,11,14,23,11,15,22,11,-14,23,12,-13,23,12,-8,28,12,-7,28,12,-6,28,12,-5,28,12,-4,28,12,-3,28,12,-2,28,12,-1,28,12,0,28,12,1,28,12,2,28,12,3,28,12,4,28,12,5,28,12,6,28,12,7,28,12,8,28,12,13,24,12,14,23,12,15,22,12,-14,23,13,-13,23,13,-8,28,13,-7,28,13,-6,28,13,-5,28,13,-4,28,13,-3,28,13,-2,28,13,-1,28,13,0,28,13,1,28,13,2,28,13,3,28,13,4,28,13,5,28,13,6,28,13,7,28,13,8,28,13,9,28,13,13,24,13,14,23,13,-14,23,14,-13,23,14,-12,27,14,-11,27,14,-8,27,14,-7,27,14,-6,27,14,-5,27,14,-4,27,14,-3,27,14,-2,27,14,-1,27,14,0,27,14,1,27,14,2,27,14,3,27,14,4,27,14,5,27,14,6,27,14,7,27,14,8,27,14,11,27,14,12,27,14,13,24,14,14,23,14,-14,23,15,-13,23,15,-12,27,15,-11,27,15,11,27,15,12,27,15,13,24,15,14,23,15,-13,23,16,-8,27,16,-7,27,16,-6,27,16,-5,27,16,-4,27,16,-3,27,16,-2,27,16,-1,27,16,0,27,16,1,27,16,2,27,16,3,27,16,4,27,16,5,27,16,6,27,16,7,27,16,8,27,16,13,24,16,-12,26,17,-11,26,17,11,26,17,12,26,17,-11,26,18,11,26,18,-10,25,19,-9,25,19,9,25,19,10,25,19,-10,25,20,10,25,20,-9,24,21,-3,24,21,-2,24,21,-1,24,21,0,24,21,1,24,21,2,24,21,3,24,21,4,24,21,10,24,21,-9,23,22,-5,23,22,-4,23,22,-3,23,22,-2,23,22,-1,23,22,0,23,22,1,23,22,2,23,22,3,23,22,4,23,22,5,23,22,9,23,22,-8,22,23,-7,22,23,-6,22,23,-5,22,23,-4,22,23,-3,22,23,-2,22,23,-1,22,23,0,22,23,1,22,23,2,22,23,3,22,23,4,22,23,5,22,23,6,22,23,7,22,23,9,22,23,-8,21,24,-7,21,24,-6,21,24,-5,21,24,-4,21,24,-3,21,24,-2,21,24,-1,21,24,0,21,24,1,21,24,2,21,24,3,21,24,4,21,24,5,21,24,6,21,24,7,21,24,9,21,24,-8,20,25,-7,20,25,-6,20,25,-5,20,25,-4,20,25,-3,20,25,-2,20,25,-1,20,25,0,20,25,1,20,25,2,20,25,3,20,25,4,20,25,5,20,25,6,20,25,7,20,25,8,20,25,-7,18,26,-6,18,26,-5,18,26,-4,18,26,-3,18,26,-2,18,26,-1,18,26,0,18,26,1,18,26,2,18,26,3,18,26,4,18,26,5,18,26,6,18,26,7,18,26,8,18,26,-7,16,27,-6,16,27,-5,16,27,-4,16,27,-3,16,27,-2,16,27,-1,16,27,0,16,27,1,16,27,2,16,27,3,16,27,4,16,27,5,16,27,6,16,27,7,16,27,-5,13,28,-4,13,28,-3,13,28,-2,13,28,-1,13,28,0,13,28,1,13,28,2,13,28,3,13,28,4,13,28,5,13,28],Jn=(()=>{const s=new Map,t=[];for(let e=0;e<Yi.length;e+=3)s.set(Yi[e]+","+Yi[e+2],Yi[e+1]);for(let e=0;e<Yi.length;e+=3){const[n,i,r]=Yi.slice(e,e+3),a=s.get(n+","+(r+1))??i;for(let o=i;o>Math.min(a,i-1);o--)t.push(n,o,r+(o<i?.5:0))}return t})(),Jg=()=>({gear:1,squat:0,rudder:0,door:0,glint:-1,heat:[1,1],spin:0,recoil:0,missiles:[!0,!0,!0,!0],lights:1,strobe:0}),Pa=new Dt,Da=new Dt,$i=new Dt,Ki=new xt;class Qg{group=new Ts;glow;mesh;halo;next=0;free=[];at=0;end=0;hat=0;constructor(){const t=new Ge(1.02,1.02);t.rotateX(-Math.PI/2),this.mesh=new ls(t,new Gs({side:en}),Sr*Ss),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.halo=new ls(t,new Xo({transparent:!0,blending:Ei,depthWrite:!1}),ys*Ss),this.halo.renderOrder=4;const e=new Dt().makeScale(0,0,0);for(const[n,i]of[[this.mesh,Sr*Ss],[this.halo,ys*Ss]]){n.frustumCulled=!1;for(let r=0;r<i;r++)n.setMatrixAt(r,e),n.setColorAt(r,Zn);this.group.add(n)}this.glow=[0,1].map(()=>{const n=new zr(3523839,0,74,0);return this.group.add(n),n})}alloc(){return this.free.pop()??(this.next<Ss?this.next++:null)}hide(t){this.begin(t),this.finish()}release(t){this.hide(t),this.free.push(t)}begin(t){this.at=t*Sr,this.end=this.at+Sr,this.hat=t*ys}put(t,e,n,i){this.at>=this.end||($i.makeTranslation(t,e,n),this.mesh.setMatrixAt(this.at,$i.premultiply(Da)),this.mesh.setColorAt(this.at++,i))}light(t,e,n,i,r){Ki.setHex(i);for(const[a,o]of[[2,1],[5,.34],[9,.15]])$i.makeScale(a,1,a).setPosition(t,e+.2,n),this.halo.setMatrixAt(this.hat,$i.premultiply(Pa)),this.halo.setColorAt(this.hat++,new xt(Ki.r*o*r,Ki.g*o*r,Ki.b*o*r))}part(t=0,e=0,n=0,i=0,r=0){Da.makeRotationY(r).multiply($i.makeRotationX(i)).setPosition(t,e,n).premultiply(Pa)}finish(){const t=$i.makeScale(0,0,0);for(;this.at<this.end;)this.mesh.setMatrixAt(this.at++,t);const e=Math.ceil(this.hat/ys+1e-6)*ys;for(;this.hat<e;this.hat++)this.halo.setMatrixAt(this.hat,t);for(const n of[this.mesh,this.halo])n.instanceMatrix.needsUpdate=!0,n.instanceColor.needsUpdate=!0}place(t,e,n,i){this.begin(t),Pa.copy(e);for(const r of[-1,1]){this.part(r*8.5,0,-39,0,i.rudder);for(let a=22;a<38;a++){const o=a<25?3:a>35?4:6;for(let l=0;l<o;l++)for(const c of[-1,0]){const h=a>28&&a<33;this.put(c+.5,a+.5,-l-.5,l===o-1?Zn:(h?Ca:yr)[a>=36?0:l<2?1:2])}}}if(i.door>.01){this.part();for(let r=-4;r<=4;r++)for(let a=-16;a<=-9;a++)this.put(r,30.9,a,(a+40)%2?Zn:Nn[2]);this.part(0,31.2,-8,i.door*.85);for(let r=-5;r<=5;r++)for(let a=0;a<9;a++)for(const o of[0,1])this.put(r,o,-a-.5,o===0?Zn:Math.abs(r)===5||a===8?yr[2]:a<2?Nn[0]:yr[0])}for(const r of[-1,1]){this.part(r*8,9,23-i.recoil);for(let a=0;a<8;a++)for(let o=-2;o<=2;o++)for(let l=-2;l<=2;l++)Math.abs(l)+Math.abs(o)<4&&(o===2||Math.abs(l)+Math.abs(o)===3||a===7)&&this.put(l,o,a,a===3?jg:Nn[o>0?0:o===0?1:2]);for(let a=0;a<4;a++){const o=i.spin+a*Math.PI/2,l=Math.cos(o)*1.3,c=Math.sin(o)*1.3;for(let h=8;h<19;h++)this.put(l,c,h,h>16?Zn:Nn[c>.6?0:c>-.6?1:2])}}for(const r of[-1,1]){this.part();for(let a=14;a<26;a++)for(let o=13;o<18;o++)this.put(r*a,15.5,o,o===13||o===17?Zn:Nn[a%6===0?2:0]);for(const a of[0,1])if(i.missiles[r<0?1-a:2+a]){this.part(r*(18.5+a*5),12.5,6);for(let o=0;o<18;o++){const l=o>14?Kg:o===11||o===12?yr:Ca,c=o===17?0:1;for(let h=-1;h<=1;h++)for(let u=-1;u<=1;u++)Math.abs(u)<=c&&Math.abs(h)<=c&&(u||h||o===17)&&this.put(u,h,o,l[1-h]);if(o<4)for(const h of[-2,2])this.put(h,0,o,Nn[1])}}}if(i.gear<.98)for(const[r,a]of[[0,21],[-11,-13],[11,-13]]){this.part(r,4,a,i.gear*1.5);const o=11-i.squat;for(let l=0;l<o;l++)for(const c of[-.5,.5])this.put(c,-l,0,l>o-6?Ca[1]:Nn[1]);for(let l=0;l<5;l++)this.put(0,-l,-2-(5-l)*.6,Zn);for(const l of[0,1])for(let c=-2;c<=2;c++)for(let h=-3;h<=3;h++)Math.abs(c)+Math.abs(h)<5&&this.put(c,-o+l,h,l?Nn[Math.abs(h)===3?2:0]:Zn)}if(i.glint>0&&i.glint<1){this.part();const r=-16+i.glint*60;for(let a=0;a<Jn.length;a+=3){const o=Math.abs(Jn[a]*.7+Jn[a+2]-r),l=Math.abs(Jn[a]*.7+Jn[a+2]-r+6);(o<2.4||l<.8)&&this.put(Jn[a],Jn[a+1]+.95,Jn[a+2],Zg[o<1.5?0:1])}}i.lights>0&&(this.light(-9.5,40.6,-36,16724e3,i.lights),this.light(9.5,40.6,-36,3211120,i.lights)),i.strobe>0&&this.light(0,31.4,-27,16777215,i.strobe),n.forEach((r,a)=>{const o=un(i.heat[a],0,1)*(Er.length-1),l=Math.min(Er.length-2,Math.floor(o));Ki.copy(Er[l]).lerp(Er[l+1],o-l);const c=Ki.clone();Da.copy(r);for(let h=0;h<5;h++){const u=h===4,f=u?44:32,d=u?6.8:3.4+h*.55,g=u?4.1:-.1-h*.8;for(let _=0;_<f;_++){const m=_/f*Math.PI*2;this.put(Math.cos(m)*d,g,Math.sin(m)*d,h===0?Nn[2]:c)}}}),this.finish()}}const Xe={x:-950,z:620},qe={x:900,z:-520},t_=[{x:1100,z:-80},{x:980,z:-980},{x:1150,z:640},{x:1250,z:-520}],e_=[{x:Xe.x,z:Xe.z,r:320},{x:qe.x,z:qe.z,r:280},{x:-300,z:90,r:200},{x:520,z:60,r:200},{x:-150,z:-560,r:170},{x:1100,z:200,r:220},{x:900,z:-900,r:160},...t_.map(s=>({x:s.x,z:s.z,r:150}))],Rs={"prop-pine-a":11,"prop-pine-b":10,"prop-pine-c":13,"prop-rock-a":10,"prop-rock-b":16,"prop-rock-c":6,"prop-crates":14,"prop-barrels":10,"prop-barricade":18,"prop-windsock":5,"bld-ally-hq":52,"bld-ally-factory":60,"bld-enemy-outpost":52,"turret-enemy-base":22},n_=Rs;function i_(){const s=dn(2026),t=[],e=[],n=(a,o,l)=>e.every(c=>Math.hypot(c.x-a,c.z-o)>c.r+l+2),i=(a,o,l,c=0,h=!0)=>{t.push({kind:a,x:o,z:l,yaw:c}),h&&e.push({x:o,z:l,r:Rs[a]??10})};i("bld-ally-hq",Xe.x-70,Xe.z-30),i("bld-ally-factory",Xe.x+80,Xe.z-10),i("prop-crates",Xe.x-10,Xe.z+95,.2),i("prop-crates",Xe.x+22,Xe.z+110,-.4),i("prop-barrels",Xe.x-40,Xe.z+105,.5),i("prop-windsock",Xe.x+170,Xe.z-90,0),i("bld-enemy-outpost",qe.x+60,qe.z-60),i("turret-enemy-base",qe.x-90,qe.z+30);for(let a=0;a<4;a++)i("prop-barricade",qe.x-170+a*62,qe.z+120+a%2*8,.12*(a-1.5));i("prop-barrels",qe.x+150,qe.z+10,1.1),i("prop-crates",qe.x+140,qe.z+50,.7),i("prop-windsock",qe.x-200,qe.z-120,0),i("prop-windsock",-260,160,0);for(let a=0;a<de.length;a+=9){if(s()<.45)continue;const o=de[a],l=s()<.5?-1:1,c=de[Math.min(a+1,de.length-1)],h=c.x-o.x,u=c.z-o.z,f=Math.hypot(h,u)||1,d=cn+18+s()*20,g=o.x-u/f*d*l,_=o.z+h/f*d*l,m=["prop-rock-a","prop-rock-b","prop-rock-c"][Math.floor(s()*3)];n(g,_,Rs[m])&&!Ds.some(p=>Bn(p,g,_)<44)&&i(m,g,_,s()*Math.PI*2)}for(let a=0;a<160;a++){const o=(s()-.5)*(ke-120),l=(s()-.5)*(He-120),c=["prop-rock-a","prop-rock-b","prop-rock-c","prop-rock-c"][Math.floor(s()*4)];Bn(de,o,l)<cn+16||Ds.some(h=>Bn(h,o,l)<36)||!n(o,l,Rs[c])||i(c,o,l,s()*Math.PI*2)}const r=22;for(let a=-He/2+30;a<He/2-20;a+=r)for(let o=-ke/2+30;o<ke/2-20;o+=r){const l=o+(s()-.5)*r*.9,c=a+(s()-.5)*r*.9,h=uh(l/260,c/260,3);if(h<.5||s()>(h-.5)*3.2||Bn(de,l,c)<cn+26||e_.some(d=>Math.hypot(d.x-l,d.z-c)<d.r)||xh.some(d=>Bn(d,l,c)<30)||Ds.some(d=>Bn(d,l,c)<42))continue;const u=s(),f=u<.45?"prop-pine-a":u<.75?"prop-pine-c":"prop-pine-b";n(l,c,Rs[f]-4)&&i(f,l,c,s()*Math.PI*2)}return{props:t,obstacles:e}}const Ne=s=>new xt(s),La=Ne("#ffffff"),Ua=Ne("#a8f6ff"),Es=Ne("#1fa2f5"),Ac=Ne("#5a2ce0"),s_=Ne("#ff9a2a"),r_={ramp:[Ne("#ffffff"),Ne("#a8f6ff"),Ne("#2fc4f4"),Ne("#1c6fcc")],size:[3,1],alpha:1,drag:1.6,gravity:-90,fade:.25},a_={ramp:[Ne("#5a2ce0"),Ne("#2a9cf5"),Ne("#a8f6ff"),Ne("#ffffff")],size:[2,2],alpha:1,drag:0,gravity:0,fade:0},o_={ramp:[Ne("#ffffff"),Ne("#ffe27a"),Ne("#ff9a2a")],size:[2,1],alpha:1,drag:1.2,gravity:-120,fade:.2};class l_{constructor(t,e){this.fx=t,this.lines.lines.material.depthTest=!1,this.lines.lines.renderOrder=6,e.add(this.lines.lines)}fx;bolts=[];r=dn(4242);lines=new gh(16e3);strike(t,e,n,i=2,r=1){this.bolts.push({from:t,to:e,life:n,age:0,width:i,jag:r,seed:Math.floor(this.r()*1e6)})}clear(){this.bolts=[]}update(t){for(const e of this.bolts){e.age+=t;const n=1-e.age/e.life;if(n<=0)continue;const i=Math.floor(e.age*20),r=dn(e.seed+i*977);if(i>1&&i%4===3)continue;const a=e.from(),o=e.to(),l=a.distanceTo(o),c=Math.max(4,Math.round(l/13)),h=Math.min(17,l*.09)*e.jag,u=[];for(let d=0;d<=c;d++){const g=d/c,_=Math.min(1,Math.min(g,1-g)*5),m=a.clone().lerp(o,g);d&&d<c&&m.add(new P((r()-.5)*2*h*_,(r()-.5)*2*h*_+Math.sin(g*Math.PI)*l*.05,(r()-.5)*h*_)),u.push(m)}const f=e.width*(.55+.45*n);if(e.width>=2){const d=u.map((g,_)=>_&&_<c?g.clone().add(new P((r()-.5)*26,(r()-.5)*26,0)):g);this.path(d,Ac,1),this.path(d,Ua,0),this.path(u,Ac,f+4)}this.path(u,Es,f+2),this.path(u,Ua,f*.6+.6),this.path(u,La,f*.42);for(let d=0;d<e.width*1.6;d++){const g=u[1+Math.floor(r()*(c-1))],_=g.clone().add(new P((r()-.5)*80,(r()-.6)*60,(r()-.5)*50));_.y=Math.max(1,_.y);const m=g.clone().lerp(_,.5).add(new P((r()-.5)*12,(r()-.5)*12,0));this.path([g,m,_],Es,.6),this.path([g,m],Ua,0)}}this.bolts=this.bolts.filter(e=>e.age<e.life),this.lines.update(t)}path(t,e,n){for(let i=-Math.floor(n);i<=n;i++)for(let r=1;r<t.length;r++){const a=t[r-1],o=t[r],l=Math.abs(o.x-a.x)>Math.abs(o.y-a.y),c=l?0:i,h=l?i*1.41:0;this.lines.add(a.x+c,a.y+h,a.z,o.x+c,o.y+h,o.z,e)}}hoop(t,e,n,i,r){const a=Array.from({length:25},(o,l)=>new P(t+Math.sin(l*.2618)*i,e,n+Math.cos(l*.2618)*i));r>0?(this.path(a,Es,2),this.path(a,La,.5)):this.path(a,Es,0)}beam(t,e,n,i,r,a){this.lines.add(t,e,n,i,r,a,Es)}frame(t,e,n,i,r,a){const o=Math.sin(i),l=Math.cos(i),c=[[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]].map(([h,u])=>new P(t+h*r*l+u*a*o,e,n-h*r*o+u*a*l));this.path(c,s_,2),this.path(c,La,0)}sparks(t,e,n,i,r=90){const a=this.r;for(let o=0;o<i;o++){const l=a()*Math.PI*2,c=r*(.4+a()*.8);this.fx.fx.emit(r_,t,e,n,Math.cos(l)*c,20+a()*r,Math.sin(l)*c,.25+a()*.35)}}}class c_{points;size=new Float32Array(3);pos=new Float32Array(9);constructor(){const t=new Ve;t.setAttribute("position",new ae(this.pos,3)),t.setAttribute("aSize",new ae(this.size,1)),t.setAttribute("aCol",new ae(new Float32Array([.12,.62,.92,.55,.94,1,1,1,1]),3));const e=new we({uniforms:{px:Ws},vertexShader:"uniform float px; attribute float aSize; attribute vec3 aCol; varying vec3 c; void main(){ c = aCol; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_PointSize = max(1.0, floor(aSize * px + 0.5)); }",fragmentShader:"varying vec3 c; void main(){ if (length(gl_PointCoord - 0.5) > 0.5) discard; gl_FragColor = vec4(c, 1.0); }",depthWrite:!1,transparent:!0});this.points=new Vs(t,e),this.points.frustumCulled=!1,this.points.renderOrder=3,this.points.visible=!1}set(t,e,n,i,r){this.points.visible=i>.8;const a=1+.09*Math.sin(r*31)+.05*Math.sin(r*53);[i*2*a,i*1.35*a,i*.75].forEach((o,l)=>{this.size[l]=Math.max(1,Math.round(o)),this.pos.set([t,e,n],l*3)}),this.points.geometry.attributes.position.needsUpdate=!0,this.points.geometry.attributes.aSize.needsUpdate=!0}}class h_{mesh;mat;constructor(){const t=new Ge(49,49);t.rotateX(-Math.PI/2),this.mat=new we({uniforms:{spin:{value:0},speed:{value:1},dim:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`varying vec2 vUv; uniform float spin, speed, dim;
        void main(){
          vec2 q = floor(vUv * 49.0) - 24.0; float r = length(q);
          if (r > 17.5 || r < 5.5) discard;
          float turn = (atan(q.y, q.x) - spin) / 6.2831853 * 5.0 + r * 0.02;
          float behind = 1.0 - fract(turn), id = mod(floor(turn), 5.0);
          float v = clamp(1.0 - behind / mix(0.45, 1.0, speed), 0.0, 1.0);
          v = floor(v * 4.0 + 0.5) / 4.0 * (id < 0.5 ? 1.2 : 0.9);
          vec3 c = mix(vec3(0.10, 0.11, 0.15), vec3(0.56, 0.58, 0.66), v);
          if (id < 0.5 && r > 14.0 && v > 0.5) c = vec3(1.0, 0.66, 0.2);
          gl_FragColor = vec4(c * dim, 1.0);
        }`}),this.mesh=new De(t,this.mat),this.mesh.matrixAutoUpdate=!1,this.mesh.frustumCulled=!1}set(t,e,n,i=1){this.mesh.matrix.copy(t),this.mat.uniforms.spin.value=e%(Math.PI*2),this.mat.uniforms.speed.value=Math.min(1,n),this.mat.uniforms.dim.value=i}}class u_{points;cap=96;pos=new Float32Array(this.cap*3);col=new Float32Array(this.cap*3);size=new Float32Array(this.cap);n=0;fading=[];constructor(){const t=new Ve;t.setAttribute("position",new ae(this.pos,3)),t.setAttribute("aCol",new ae(this.col,3)),t.setAttribute("aSize",new ae(this.size,1)),this.points=new Vs(t,new we({uniforms:{px:Ws},vertexShader:"uniform float px; attribute vec3 aCol; attribute float aSize; varying vec3 c; varying float s; void main(){ c = aCol; s = max(1.0, floor(aSize * px + 0.5)); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_PointSize = max(1.0, floor(aSize * px + 0.5)); }",fragmentShader:`varying vec3 c; varying float s; void main(){
        vec2 q = (floor(gl_PointCoord * s) + 0.5) / s - 0.5;
        float v = max(0.0, 1.0 - length(q) * 2.0); v *= v;
        float d = mod(mod(floor(gl_FragCoord.x), 2.0) * 2.0 + mod(floor(gl_FragCoord.y), 2.0) * 3.0, 4.0) / 4.0;
        v = floor(v * 7.0 + d * 0.8) / 7.0;
        if (v <= 0.0) discard;
        gl_FragColor = vec4(c * v, 1.0); }`,blending:Ei,transparent:!0,depthTest:!1,depthWrite:!1})),this.points.frustumCulled=!1,this.points.renderOrder=5}add(t,e,n,i,r,a=1){if(this.n>=this.cap||i<1||a<=.01)return;const o=this.n++;this.pos.set([t,e,n],o*3),this.col.set([r.r*a,r.g*a,r.b*a],o*3),this.size[o]=Math.round(i)*2}burst(t,e,n,i,r,a,o){this.fading.push({x:t,y:e,z:n,r:i,c:r,k:a,t:0,dur:o})}clear(){this.fading=[],this.n=0}flush(t){for(const n of this.fading){n.t+=t;const i=1-n.t/n.dur;i>0&&this.add(n.x,n.y,n.z,n.r*(.7+.3*i),n.c,n.k*i*i)}this.fading=this.fading.filter(n=>n.t<n.dur);const e=this.points.geometry;for(const n of["position","aCol","aSize"])e.attributes[n].needsUpdate=!0;e.setDrawRange(0,this.n),this.n=0}}const mi=6;class f_{mesh;u;list=[];constructor(t,e){this.u={pulse:{value:Array.from({length:mi},()=>new ne)},tone:{value:new Float32Array(mi)},patch_:{value:new ne},time:{value:0}};const r=new Ge(1100,900);r.rotateX(-Math.PI/2),this.mesh=new De(r,new we({uniforms:this.u,vertexShader:"varying vec2 w; void main(){ vec4 p = modelMatrix * vec4(position,1.0); w = p.xz; gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:`varying vec2 w; uniform vec4 pulse[${mi}]; uniform float tone[${mi}]; uniform vec4 patch_; uniform float time;
        float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        // distance to the nearest edge of a hexagon grid (x) and the cell id (yz)
        vec3 hex(vec2 p){
          const vec2 s = vec2(1.0, 1.7320508);
          vec4 c = floor(vec4(p, p - vec2(0.5, 1.0)) / s.xyxy) + 0.5;
          vec4 h = vec4(p - c.xy * s, p - (c.zw + 0.5) * s);
          vec3 r = dot(h.xy, h.xy) < dot(h.zw, h.zw) ? vec3(h.xy, 0.0) : vec3(h.zw, 1.0);
          vec2 id = r.z < 0.5 ? c.xy : c.zw + 0.5;
          vec2 a = abs(r.xy);
          return vec3(0.5 - max(dot(a, s * 0.5), a.x), id);
        }
        void main(){
          vec2 p = floor(w) + 0.5;
          vec3 h = hex(p / 24.0);
          float line = step(h.x, 0.045);
          vec3 c = vec3(0.0);
          for (int i = 0; i < ${mi}; i++) {
            if (pulse[i].w <= 0.0) continue;
            float d = length(p - pulse[i].xy) - pulse[i].z;
            float edge = step(abs(d), 1.6), trail = d < 0.0 ? max(0.0, 1.0 + d / 80.0) : 0.0;
            float v = edge + trail * (line * 0.4);
            c += mix(vec3(0.16, 0.72, 1.0), vec3(1.0, 0.55, 0.16), tone[i]) * v * pulse[i].w;
          }
          float r = length(p - patch_.xy);
          if (patch_.w > 0.0 && r < patch_.z) {
            float f = 1.0 - r / patch_.z;
            float on = step(0.45, hash(h.yz + floor(time * 14.0)) * (0.5 + f)); // cells flicker, busier near the tower
            c += vec3(0.15, 0.62, 1.0) * line * on * f * patch_.w * 0.8;
          }
          c = floor(c * 6.0 + 0.5) / 6.0;
          if (max(c.r, max(c.g, c.b)) < 0.05) discard;
          gl_FragColor = vec4(c, 1.0);
        }`,blending:Ei,transparent:!0,depthWrite:!1})),this.mesh.position.set(t,.9,e),this.mesh.renderOrder=1}ring(t,e,n,i,r=1,a=0){this.list.length>=mi&&this.list.shift(),this.list.push({x:t,z:e,t:0,dur:i,r:n,k:r,warm:a})}patch(t,e,n,i){this.u.patch_.value.set(t,e,n,i)}clear(){this.list.length=0,this.patch(0,0,0,0)}update(t){this.u.time.value+=t;for(const e of this.list)e.t+=t;for(let e=this.list.length-1;e>=0;e--)this.list[e].t>=this.list[e].dur&&this.list.splice(e,1);for(let e=0;e<mi;e++){const n=this.list[e],i=this.u.pulse.value[e];if(!n){i.set(0,0,0,0);continue}const r=n.t/n.dur;i.set(n.x,n.z,n.r*(1-(1-r)**2.4),n.k*(1-r)**1.2),this.u.tone.value[e]=n.warm}}}class d_{mesh;u={k:{value:0},time:{value:0}};constructor(){const t=new Ge(64,720);t.translate(0,360,0),this.mesh=new De(t,new we({uniforms:this.u,vertexShader:"varying vec2 q; void main(){ q = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`varying vec2 q; uniform float k, time; void main(){
        float x = abs(floor(q.x) + 0.5), w = 3.0 + 11.0 * k;
        float run = 0.8 + 0.2 * step(0.5, fract(q.y / 46.0 - time * 5.0));
        float v = x < w * 0.22 ? 1.0 : x < w * 0.5 ? 0.55 * run : x < w ? 0.24 * run : 0.0;
        v *= k * clamp(1.15 - q.y / 720.0, 0.0, 1.0);
        if (v < 0.03) discard;
        gl_FragColor = vec4(mix(vec3(0.12, 0.5, 1.0), vec3(0.75, 0.97, 1.0), step(x, w * 0.22)) * v, 1.0); }`,blending:Ei,transparent:!0,depthWrite:!1,side:en})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=4,this.mesh.visible=!1}set(t,e,n,i,r){this.mesh.visible=i>.02,this.mesh.position.set(t,e,n),this.u.k.value=i,this.u.time.value=r}}const ve=48e3,Mh=Math.PI*2,pe=s=>new Float32Array(Math.ceil(s*ve)),Gn=(s,t,e)=>s<t?t:s>e?e:s,On=(s,t,e)=>s*(t/s)**Gn(e,0,1),tl=(s,t)=>typeof s=="number"?s:s(t);function zt(s,t,e,n=.7){const i=new Float32Array(s.length);let r=0,a=0,o=0,l=1/n,c=0;for(let h=0;h<s.length;h++){h%16===0&&(o=Math.tan(Math.PI*Gn(tl(e,h/ve),10,ve*.45)/ve),c=1/(1+o*(o+l)));const u=s[h]-a,f=c*r+o*c*u,d=a+o*c*r+o*o*c*u;r=2*f-r,a=2*d-a,i[h]=t==="lp"?d:t==="bp"?f*l:s[h]-l*f-d}return i}function le(s,t){const e=pe(s);for(let n=0;n<e.length;n++)e[n]=t()*2-1;return e}function Le(s,t,e="sin",n=0){const i=pe(s);let r=n;for(let a=0;a<i.length;a++){const o=tl(t,a/ve)/ve;r+=o;const l=r-Math.floor(r);if(e==="sin")i[a]=Math.sin(Mh*l);else{const c=h=>h<o?(h/=o,h+h-h*h-1):h>1-o?(h=(h-1)/o,h*h+h+h+1):0;i[a]=e==="saw"?2*l-1-c(l):(l<.5?1:-1)+c(l)-c((l+.5)%1)}}return i}const Bt=(s,t)=>{for(let e=0;e<s.length;e++)s[e]*=t(e/ve);return s},ge=(s,t)=>e=>e<s?e/s:Math.exp(-(e-s)/t),Qt=(s,t)=>{const e=Math.tanh(t);for(let n=0;n<s.length;n++)s[n]=Math.tanh(s[n]*t)/e;return s};function St(s,t,e=1,n=0){const i=Math.round(n*ve),r=Math.min(t.length,s.length-i);for(let a=0;a<r;a++)s[i+a]+=t[a]*e;return s}function Ti(s,t,e,n,i=[1,1.51,2.27,2.76,3.86,5.4,7.1,8.93]){const r=pe(s);return i.forEach((a,o)=>St(r,Bt(Le(s,t*a*(1+(n()-.5)*.02),"sin",n()),ge(8e-4,e/(1+o*.55))),.6/(1+o*.45))),r}function Wr(s,t,e,n=3600){const i=pe(s);for(let r=0;r<i.length;r++)e()<tl(t,r/ve)/ve&&(i[r]=(e()<.5?-1:1)*(.35+e()*.65)*7);return zt(i,"bp",n,.9)}function p_(s,t,e){const n=zt(s,"lp",130,.7),i=zt(s,"hp",130,.7),r=zt(s,"hp",1600,.6),a=new Float32Array(s.length);let o=1e-9;for(let l=0;l<s.length;l++)o=Math.max(o,Math.abs(a[l]=i[l]-n[l]*t+r[l]*(e-1)));for(let l=0;l<s.length;l++)a[l]/=o;return Qt(a,1.7)}function Sh(s,t,e=.02){s=zt(s,"hp",26,.7);const n=Math.round(e*ve);for(let r=0;r<n;r++)s[s.length-1-r]*=r/n;let i=1e-9;for(const r of s)i=Math.max(i,Math.abs(r));for(let r=0;r<s.length;r++)s[r]*=t/i;return s}const ai=(s,t,e,n,i=.12)=>Bt(Le(s,r=>e+(t-e)*Math.exp(-r/i)),ge(.003,n));function Co(s,t){const e=1.5+t*1.5,n=pe(e);St(n,Bt(zt(le(.05,s),"hp",1800),ge(4e-4,.008)),.9);const i=Bt(zt(le(e,s),"lp",l=>90+(2600+1400*t)*Math.exp(-l/(.09+.07*t)),.8),ge(.002,.2+.2*t));St(n,Qt(i,5),.95),St(n,Qt(ai(e,120,31,.28+.28*t),2.2),1);const r=zt(zt(le(e,s),"lp",190,.8),"hp",38),a=zt(le(e,s),"lp",7);let o=1e-9;for(const l of a)o=Math.max(o,Math.abs(l));for(let l=0;l<r.length;l++)r[l]*=.65+.6*a[l]/o;return St(n,Bt(Qt(r,6),l=>Math.min(1,l/.08)*Math.exp(-l/(.35+.5*t))),.55),St(n,Bt(Wr(e,l=>170*Math.exp(-l/.5),s,2300),l=>l>.12?1:0),.09),Qt(n,1.6)}function yh(s){const e=pe(1.5);St(e,Bt(zt(le(.04,s),"hp",3200),ge(2e-4,.006)),1.2);const n=zt(le(1.5,s),"bp",a=>5200*Math.exp(-a/.35)+700,.6),i=pe(1.5);let r=1;for(let a=0;a<i.length;a++)s()<95/ve&&(r=.1+s()*.9),i[a]=r*(a/ve*100%1<.42?1:.22);for(let a=0;a<n.length;a++)n[a]*=i[a];St(e,Bt(Qt(n,5),ge(.001,.2)),.85);for(const a of[1,1.013,.503])St(e,Bt(zt(Le(1.5,o=>(62+150*Math.exp(-o/.07))*a,"saw"),"lp",o=>300+4200*Math.exp(-o/.11),2.4),ge(.002,.22)),.32);return St(e,Qt(ai(1.5,150,34,.3,.06),2.4),.95),St(e,Bt(Wr(1.5,a=>420*Math.exp(-a/.4),s,5200),ge(.01,.6)),.2),Qt(e,1.8)}function m_(s){const e=pe(1.6),n=h=>h/1.6,i=h=>On(160,5200,n(h)**1.4);for(const h of[1,1.007,1.5,.5])St(e,Bt(zt(Le(1.6,u=>On(41,123,n(u)**1.8)*h,"saw"),"lp",i,3),u=>.15+n(u)**1.6),.24);let r=0;const a=pe(1.6);for(let h=0;h<a.length;h++)r+=On(7,34,n(h/ve))/ve,a[h]=r%1<.55?1:.18;const o=Le(1.6,h=>On(420,2300,n(h)**1.5)),l=Le(1.6,h=>On(97,610,n(h)));for(let h=0;h<o.length;h++)o[h]*=a[h]*(.4+.6*l[h]);St(e,Bt(o,h=>n(h)**2),.2);const c=zt(le(1.6,s),"bp",h=>On(300,7e3,n(h)**1.3),1.4);return St(e,Bt(c,h=>n(h)**2.2),.42),St(e,Bt(Wr(1.6,h=>20+330*n(h)**2,s,4600),h=>.3+.7*n(h)),.2),St(e,Bt(Le(1.6,h=>On(33,55,n(h))),h=>n(h)),.5),Qt(e,2)}function g_(s){const e=pe(2.6);St(e,Qt(ai(2.6,160,36,.6,.1),2.2),1);for(const[n,i]of[[55,1],[82.4,.8],[110.4,.7],[164.6,.4],[55.3,1]])St(e,Bt(zt(Le(2.6,n,"saw",s()),"lp",r=>180+4200*Math.min(1,r/.06)*Math.exp(-r/.5),2),ge(.02,.75)),.2*i);return St(e,yh(s),.5),St(e,Bt(zt(le(2.6,s),"bp",n=>900+5200*Math.exp(-n/.5),1),ge(.03,.4)),.3),St(e,Bt(Wr(2.6,n=>160*Math.exp(-n/.8),s,5e3),()=>1),.12),Qt(e,1.7)}function __(s){const e=pe(1.3),n=.0325;for(let i=0;i*n<1.3-.05;i++){const r=i*n/1.3,a=190*2**(r*1.6)*[1,1.5,2,3][i%4],o=Le(.06,l=>a*(1+.5*Math.exp(-l/.006)),"saw");St(e,Bt(zt(o,"bp",900+2600*r,1.6),ge(.0015,.012)),.4+.3*r,i*n),i%2===0&&St(e,Bt(zt(le(.03,s),"hp",4200),ge(5e-4,.004)),.24,i*n)}return St(e,Bt(zt(Le(1.3,i=>48+34*(i/1.3),"saw"),"lp",i=>220+900*(i/1.3),1.6),i=>Math.min(1,i/.1)),.55),St(e,Bt(zt(le(1.3,s),"bp",i=>400+2600*(i/1.3),1.4),i=>.25+.75*(i/1.3)),.35),Qt(e,1.8)}function x_(s){const e=pe(.75),n=i=>Math.min(1,i/.05)*Gn((.75-i)/.12,0,1);St(e,Bt(zt(Le(.75,i=>62+26*Math.min(1,i/.25),"saw"),"lp",520,1.8),n),.6),St(e,Bt(zt(le(.75,s),"bp",i=>950+500*(i/.75),1.6),n),.35);for(let i=.05;i<.75-.1;i+=.052)St(e,Bt(Ti(.05,420+s()*90,.012,s),ge(5e-4,.012)),.34,i);return St(e,Bt(zt(le(.22,s),"hp",2600),ge(.004,.06)),.3,.75-.24),Qt(e,2)}function el(s){const e=pe(.9);return St(e,Bt(zt(le(.03,s),"bp",2400,.7),ge(3e-4,.006)),1),St(e,Ti(.9,176+s()*40,.16,s),.6),St(e,Qt(ai(.9,130,52,.07,.03),2),.9),Qt(e,2.4)}function Eh(s){const e=pe(1.9);return St(e,Bt(zt(le(.08,s),"lp",5200),ge(4e-4,.014)),1),St(e,Ti(1.9,68,.42,s),.75),St(e,Ti(1.9,143,.22,s),.4),St(e,Qt(ai(1.9,105,33,.38,.05),2.4),1.1),St(e,Bt(Qt(zt(le(1.9,s),"lp",420),4),ge(.004,.16)),.5),St(e,Bt(zt(le(.5,s),"hp",3e3),ge(.03,.12)),.1,.16),Qt(e,2)}function v_(s){const e=pe(.95),n=i=>(i/.95)**1.5*Gn((.95-i)/.03,0,1);return St(e,Bt(zt(le(.95,s),"bp",i=>On(1900,620,i/.95),7),n),1.5),St(e,Bt(zt(le(.95,s),"bp",i=>On(700,260,i/.95),2),n),.8),Qt(e,1.5)}function M_(s){const e=pe(7),n=a=>Math.sin(Math.min(1,a/7)*Math.PI)**.8,i=a=>1.05-.1*Gn((a-2)/3,0,1);for(const a of[36.7,37.4,55.2,73.9])St(e,zt(Le(7,o=>a*i(o),"saw",s()),"lp",o=>130+260*n(o),1.2),.3);const r=zt(le(7,s),"lp",420,.8);for(let a=0;a<r.length;a++){const o=a/ve,l=o*13.5*i(o)%1;r[a]*=.25+1.3*Math.exp(-l*5)}return St(e,r,.75),Qt(Bt(e,n),2)}function S_(s){const e=pe(3.3),n=l=>Math.min(1,l/.4)*Gn((3.3-l)/.7,0,1),i=l=>l<2.4?30:30-9*Gn((l-2.4)/.7,0,1);let r=0;const a=zt(le(3.3,s),"lp",900);for(let l=0;l<e.length;l++)r+=i(l/ve)/ve,e[l]=Math.exp(-(r%1)*6)*(.7+.5*a[l])-.16;let o=Qt(zt(e,"lp",520,1.1),3);St(o,zt(Le(3.3,l=>i(l)*1.5,"saw"),"lp",240,1),.35);for(let l=.1;l<3.3-.5;l+=.071)St(o,Ti(.08,300+s()*160,.014,s),.1+s()*.06,l);return o=Bt(o,n),Qt(o,1.6)}function y_(s){const e=pe(1.2);return St(e,Bt(zt(le(.04,s),"hp",1500),ge(3e-4,.007)),1.1),St(e,Qt(Bt(zt(le(1.2,s),"lp",n=>150+4200*Math.exp(-n/.05),.9),ge(.001,.12)),6),.9),St(e,Qt(ai(1.2,170,40,.16,.04),2.4),1.1),St(e,Ti(.5,210,.08,s),.14,.05),Qt(e,2)}function E_(s){const e=pe(1.7);for(const n of[0,.8]){const i=pe(.66),r=a=>233+118*Gn(a/.3,0,1);for(const a of[1,1.006,1.498])St(i,Le(.66,o=>r(o)*a,"sq",s()),.3);St(e,Bt(i,a=>Math.min(1,a/.03)*Gn((.66-a)/.08,0,1)),1,n)}return zt(zt(Qt(e,4),"bp",850,.8),"lp",2600)}function w_(s){const e=pe(.75);for(let n=0;n<10;n++){const i=n*.042;St(e,Bt(zt(le(.09,s),"bp",1500+s()*900,.8),ge(4e-4,.016)),1,i),St(e,Qt(ai(.09,190,70,.03,.02),2),.55,i)}return St(e,Ti(.6,320,.05,s),.2),Qt(e,2.4)}function b_(s){const e=pe(1.1);return St(e,Bt(zt(le(.06,s),"hp",1200),ge(4e-4,.012)),.9),St(e,Qt(Bt(zt(le(1.1,s),"bp",n=>2600*Math.exp(-n/.5)+380,.8),n=>Math.min(1,n/.03)*Math.exp(-n/.28)),4),.9),St(e,Qt(ai(.3,130,50,.1,.05),2),.6),Qt(e,1.6)}function T_(s){const e=pe(3.4);St(e,Co(s,1),.7);for(let n=0;n<7;n++){const i=.15+n*.36+s()*.16,r=70+s()*90;St(e,Bt(zt(Le(.6,a=>r*(1-.25*a)*(1+.05*Math.sin(a*70)),"saw"),"bp",r*5,3),ge(.05,.16)),.5,i),St(e,n%2?el(s):Eh(s),.32*(1-n/9),i+.1)}return Qt(e,1.5)}function A_(s){return Bt(zt(le(1.1,s),"bp",e=>5200-2600*(e/1.1),.7),e=>Math.min(1,e/.02)*Math.exp(-e/.3))}function R_(s){const e=pe(.9);return[[0,196],[.13,293.7]].forEach(([n,i])=>{const r=Le(.5,i),a=Le(.5,i*2.01),o=pe(.5);let l=0;for(let c=0;c<o.length;c++)l+=i/ve,o[c]=Math.sin(Mh*l+2.4*a[c]*Math.exp(-c/ve*14))*.8+r[c]*.2;St(e,Bt(o,ge(.003,.11)),.7,n)}),St(e,el(s),.35),e}const Po={boom:{f:s=>Co(s,.25),peak:.62,takes:4,wet:.25,eq:[.42,2.2],duck:!0},bigboom:{f:s=>Co(s,1),peak:.95,takes:3,wet:.4,eq:[.42,2.2],duck:!0},zap:{f:yh,peak:.95,takes:3,wet:.45,eq:[.2,2.6],duck:!0},charge:{f:m_,peak:.72,takes:1,wet:.12,eq:[.4,2.2]},online:{f:g_,peak:.95,takes:1,wet:.5,eq:[.34,3],duck:!0},rise:{f:__,peak:.6,takes:1,wet:.22,eq:[.3,2.2]},servo:{f:x_,peak:.42,takes:2,wet:.16,eq:[.35,2]},clank:{f:el,peak:.55,takes:4,wet:.28,eq:[.35,3]},slam:{f:Eh,peak:.92,takes:2,wet:.42,eq:[.2,3.4],duck:!0},whistle:{f:v_,peak:.3,takes:3,wet:.2},drone:{f:M_,peak:.55,takes:1,wet:.12,eq:[.5,1.5],bed:!0},engine:{f:S_,peak:.5,takes:1,wet:.1,eq:[.5,2],bed:!0},cannon:{f:y_,peak:.8,takes:3,wet:.35,eq:[.38,2.2],duck:!0},burst:{f:w_,peak:.6,takes:3,wet:.3,eq:[.35,2]},missile:{f:b_,peak:.62,takes:4,wet:.3,eq:[.35,2]},alarm:{f:E_,peak:.3,takes:1,wet:.55},collapse:{f:T_,peak:.95,takes:1,wet:.4,eq:[.42,2.2],duck:!0},vent:{f:A_,peak:.25,takes:1,wet:.2},ready:{f:R_,peak:.4,takes:1,wet:.3}};function C_(s,t=0){const e=Po[s];let n=t*7919+17;for(const r of s)n=n*31+r.charCodeAt(0)>>>0;const i=e.f(dn(n));return Sh(e.eq?p_(i,...e.eq):i,e.peak)}function Rc(s){const t=dn(s),e=2.6,n=le(e,t);return Bt(n,i=>(i<.012?0:Math.exp(-i/.5)*.5)+(i>.17&&i<.2?.6:0)+(i>.31&&i<.35?.3:0)),Sh(zt(zt(n,"lp",i=>5200*Math.exp(-i/.7)+500),"hp",140),.5)}class P_{listener={x:0,z:0};bank=new Map;ir=null;rig=null;live=null;muted=!1;turn=new Map;recent=new Map;playing=new Set;map=null;log=null;logClock=()=>0;constructor(){const t=()=>{this.live||(this.live=new AudioContext({sampleRate:ve}),this.rig=this.wire(this.live))};addEventListener("pointerdown",t,{once:!0}),addEventListener("keydown",t,{once:!0})}async load(){const t=e=>{const n=new AudioBuffer({length:e[0].length,numberOfChannels:e.length,sampleRate:ve});return e.forEach((i,r)=>n.copyToChannel(i,r)),n};for(const[e,n]of Object.entries(Po))this.bank.set(e,Array.from({length:n.takes},(i,r)=>t([C_(e,r)]))),await new Promise(i=>setTimeout(i,0));this.ir=t([Rc(1),Rc(2)]),this.live&&(this.rig=this.wire(this.live))}wire(t){const e=f=>{const d=t.createGain();return d.gain.value=f,d},n=e(1),i=e(1),r=e(1),a=e(this.muted?0:1),o=(f,d,g)=>{const _=t.createBiquadFilter();return _.type=f,_.frequency.value=d,_.gain.value=g,_.Q.value=.7,_},l=o("lowshelf",150,-5),c=o("highshelf",5500,3),h=t.createDynamicsCompressor();l.connect(o("peaking",2400,4.5)).connect(c).connect(h),Object.entries({threshold:-16,knee:6,ratio:3.5,attack:.012,release:.16}).forEach(([f,d])=>h[f].value=d);const u=t.createDynamicsCompressor();if(Object.entries({threshold:-4,knee:0,ratio:20,attack:.001,release:.08}).forEach(([f,d])=>u[f].value=d),i.connect(l),n.connect(l),this.ir){const f=t.createConvolver();f.buffer=this.ir,r.connect(f).connect(l)}return h.connect(u).connect(e(.82)).connect(a).connect(t.destination),{ctx:t,dry:n,bed:i,wet:r,out:a}}toggle(){return this.muted=!this.muted,this.rig&&(this.rig.out.gain.value=this.muted?0:1),this.muted}stop(){for(const t of this.playing)t.stop();this.playing.clear(),this.recent.clear()}play(t,e,n){this.map&&e!==void 0&&n!==void 0&&([e,n]=this.map(e,n));const i={t:this.logClock(),kind:t,x:e,z:n,lx:this.listener.x,lz:this.listener.z};if(this.log)return void this.log.push(i);!this.rig||!this.live||!this.bank.size||!this.ir||this.fire(this.rig,i,this.live.currentTime+.005)}fire(t,e,n){const i=this.bank.get(e.kind),r=Po[e.kind];if(!i||n-(this.recent.get(e.kind)??-9)<.05)return;this.recent.set(e.kind,n);const a=this.turn.get(e.kind)??0;this.turn.set(e.kind,a+1);const{ctx:o}=t;let l=1,c=0,h=0;if(e.x!==void 0&&e.z!==void 0){const m=e.x-e.lx,p=Math.hypot(m,e.z-e.lz);h=Math.min(1,p/900),l=(1-h)**1.1,c=Math.max(-.75,Math.min(.75,m/480))}if(l<.02)return;const u=o.createBufferSource(),f=o.createBiquadFilter(),d=o.createGain(),g=o.createStereoPanner(),_=o.createGain();if(u.buffer=i[a%i.length],u.playbackRate.value=r.takes>1?.95+a*37%11/100:1,f.type="lowpass",f.frequency.value=18e3*(1-h)**1.5+700,d.gain.value=l,g.pan.value=c,_.gain.value=r.wet*(.7+h),u.connect(f).connect(d).connect(g).connect(r.bed?t.bed:t.dry),g.connect(_).connect(t.wet),u.start(n),this.playing.add(u),u.onended=()=>this.playing.delete(u),r.duck){const m=t.bed.gain;m.cancelScheduledValues(n),m.setTargetAtTime(.25,n,.01),m.setTargetAtTime(1,n+.35,.3)}}async renderOffline(t,e,n=ve){const i=new OfflineAudioContext(2,Math.ceil(e*n),n),r=this.wire(i);this.recent.clear(),this.turn.clear();for(const o of[...t].sort((l,c)=>l.t-c.t))this.fire(r,o,o.t+.005);const a=await i.startRendering();return this.playing.clear(),a}}const ws={x:30,y:8,z:-3.5},Cc=new Wn,Pc=new fn,D_=new P(1,1,1),Dc=new Dt,Lc=new xt(1,.62,.2),Uc=new xt(1,1,.8);class L_{constructor(t){this.w=t,this.body=t.lib.get("gunship-body").alloc(),this.ducts=[0,1].map(()=>t.lib.get("gunship-duct").alloc()),this.discs=this.ducts.map(()=>t.fx.rotors?.alloc()??null),this.slot=t.fx.kit?.alloc()??null,this.reset()}w;x=0;y=46;z=0;yaw=0;pitch=0;roll=0;tilt=0;visible=!1;open=0;gap=21;gun=0;aim=null;kit=Jg();body;ducts;discs;slot;world=new Dt;turn=0;shot=0;missiles=[];reset(){Object.assign(this,{visible:!1,open:0,pitch:0,roll:0,tilt:0,gun:0,aim:null,gap:21}),this.missiles=[],this.kit.missiles=[!0,!0,!0,!0],this.pose(0)}at(t,e,n){return new P(t,e,n).applyMatrix4(this.world)}launch(t,e,n){if(!this.visible||!this.kit.missiles[t])return;this.kit.missiles[t]=!1;const i=this.at([-23.5,-18.5,18.5,23.5][t],12,22),r=this.at([-60,-40,40,60][t],26,190).sub(this.at(0,0,0));this.missiles.push({p:i,v:r,to:e,t:0,hit:n}),this.w.fx.sfx("missile",this.x,this.z)}update(t){const e=this.w.fx;for(const i of this.missiles){i.t+=t;const r=i.to().sub(i.p),a=r.length(),o=260+420*i.t;i.v.lerp(r.multiplyScalar(o/(a||1)),1-Math.exp(-t*(3+14*i.t)));const l=i.v.clone().multiplyScalar(t);for(let h=0;h<4;h++){const u=i.p.clone().addScaledVector(l,h/4);e.fx.emit(yg,u.x,u.y,u.z,(Math.random()-.5)*8,(Math.random()-.5)*8,(Math.random()-.5)*8,.35+Math.random()*.3,.8)}i.p.add(l),e.fx.emit(Sg,i.p.x,i.p.y,i.p.z,0,0,0,.03);const c=i.p.clone().addScaledVector(i.v,-.03);e.streaks.thick(c.x,c.y,c.z,i.p.x,i.p.y,i.p.z,Lc,Uc),(a<l.length()+10||i.t>2)&&(i.t=99,i.hit(i.p))}if(this.missiles=this.missiles.filter(i=>i.t<50),this.pose(t),!this.visible)return;if(this.kit.recoil=Math.max(0,this.kit.recoil-t*20),this.gun>0)for(this.gun-=t,this.kit.spin+=t*34,this.shot+=t*26;this.shot>1;){this.shot--,this.kit.recoil=1;const i=Math.random()<.5?-8:8,r=this.at(i,9,43),a=this.aim?this.aim():this.at(i,9,420);a.add(new P(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(26));const o=a.clone().sub(r),l=Math.random()*.45,c=r.clone().addScaledVector(o,l),h=r.clone().addScaledVector(o,Math.min(1,l+.4));e.streaks.thick(c.x,c.y,c.z,h.x,h.y,h.z,Lc,Uc,.04),o.normalize();for(let u=0;u<4;u++)e.fx.emit(Ro,r.x,r.y,r.z,o.x*70,o.y*70+Math.random()*16,o.z*70,.05+Math.random()*.05,.9);this.aim&&this.w.arcs.sparks(a.x,a.y,a.z,3,70)}if(this.open>0)return;const n=new P(0,-1,-.1-this.tilt*3).normalize().applyQuaternion(Cc.setFromEuler(Pc.set(this.pitch,this.yaw,this.roll,"YXZ")));for(const i of this.ducts){const r=new P(0,1,0).applyMatrix4(i.pose);for(let a=0,o=Math.floor(390*t+Math.random());a<o;a++){const l=Math.random()*6.283,c=Math.random()*4.4,h=90+Math.random()*60,u=a%5>1;e.flames.emit(u?bg:xg,r.x+Math.cos(l)*c,r.y,r.z+Math.sin(l)*c,n.x*h+(Math.random()-.5)*11,n.y*h,n.z*h+(Math.random()-.5)*11,.17+Math.random()*.17,u?1.15:1.25)}}}pose(t){const e=this.visible,{rotors:n,kit:i}=this.w.fx;for(const o of[this.body,...this.ducts])o.setHidden(!e);if(!e){for(const o of this.discs)o!==null&&n?.hide(o);this.slot!==null&&i?.hide(this.slot);return}this.world.compose(new P(this.x,this.y+Math.sin(this.w.time*2.1)*1.5,this.z),Cc.setFromEuler(Pc.set(this.pitch,this.yaw,this.roll,"YXZ")),D_);const r=this.open,a=o=>{const l=Math.min(7,Math.floor(o/5)),c=Math.min(1,Math.max(0,r*1.7-(1-l/7)*.7));return l*this.gap*c*c*(3-2*c)};r<=0?this.body.setMatrix(this.world):this.body.setShaped(this.world,(o,l)=>{l.y+=a(o)}),this.turn=(this.turn+Xg*t)%(Math.PI*2),this.ducts.forEach((o,l)=>{const c=l?1:-1,h=o.height/2,u=this.world.clone().multiply(new Dt().makeTranslation(ws.x*c,ws.y+h,ws.z)).multiply(Dc.makeRotationX(this.tilt)).multiply(new Dt().makeTranslation(0,-h,0));r<=0?o.setMatrix(u):o.setShaped(u,(d,g)=>{g.y+=a(ws.y+d)});const f=this.discs[l];f!==null&&n?.put(f,u.clone().multiply(Dc.makeTranslation(0,a(ws.y+o.height-1),0)),this.turn,1,l?-1:1,this.yaw)}),this.kit.strobe=this.w.time%1.1<.07?1:0,this.kit.glint=this.w.time*.7%1.6,this.kit.rudder=Math.sin(this.w.time*1.9)*.3,this.slot!==null&&(r>.02?i?.hide(this.slot):i?.place(this.slot,this.world,this.ducts.map(o=>o.pose),this.kit))}}const U_=new Dt,Qe=new Dt,wh=new Wn,bh=new fn,Th=new P,Ah=new P(1,1,1),es=new xt(1,1,1),Do=new xt(1.8,1.9,2.1),Lo=new xt(.34,.31,.3),I_=new xt(.5,.44,.4),tn=s=>(s=un(s,0,1),s*s*(3-2*s)),yi=s=>1-(1-un(s,0,1))**3,Ic=s=>(s=un(s,0,1)-1,1+2.6*s**3+1.6*s**2),Cn=(s,t,e,n=0,i=0,r=0)=>U_.compose(Th.set(s,t,e),wh.setFromEuler(bh.set(i,n,r,"YXZ")),Ah),wr=s=>{const t=Math.sin(s*127.1)*43758.5453;return t-Math.floor(t)},br=[[-64,75],[64,75],[-64,-12],[64,-12]],bs=42,F_=22.8;class N_{constructor(t){this.w=t,this.hull=t.lib.get("airship-hull").alloc(),this.ducts=br.map(()=>t.lib.get("airship-duct").alloc()),this.fans=br.map(()=>new h_);for(const e of this.fans)t.scene.add(e.mesh);for(let e=0;e<10;e++){const n=t.lib.get("airship-bomb").alloc();n.setHidden(!0),this.bombs.push({inst:n,on:!1,x:0,y:0,z:0,vx:0,vy:0,vz:0,yaw:0,pitch:0})}this.reset()}w;x=0;y=150;z=0;yaw=0;pitch=0;roll=0;visible=!1;open=0;fan=0;gap=9;slump=0;power=1;state="fly";spin=0;flash=0;fires=[];acc=0;hull;ducts;fans;bombs=[];onBomb=null;reset(){Object.assign(this,{visible:!1,open:0,fan:0,gap:9,slump:0,power:1,state:"fly",pitch:0,roll:0,y:150}),this.fires=[],this.flash=0,this.tint(es);for(const t of this.bombs)t.on=!1,t.inst.setHidden(!0);this.write()}tint(t){this.hull.tint(t);for(const e of this.ducts)e.tint(t)}at(t,e,n){return new P(t,e,n).applyMatrix4(Cn(this.x,this.y,this.z,this.yaw,this.pitch,this.roll))}drop(t,e){const n=this.bombs.find(r=>!r.on);if(!n)return;const i=this.at(this.spin*7%2>1?7:-7,2,14);Object.assign(n,{on:!0,x:i.x,y:i.y,z:i.z,vx:t*.8,vy:-10,vz:e*.8,yaw:this.yaw,pitch:0}),n.inst.setHidden(!1),this.w.fx.sfx("whistle",n.x,n.z)}hit(t){this.flash=.13,this.tint(Do);const e=this.at(t.x,t.y,t.z);this.w.arcs.sparks(e.x,e.y,e.z,60,140),this.w.halos.burst(e.x,e.y,e.z,40,Dr,.5,.3),this.w.fx.explode(e.x,e.y,e.z,1.7,!1),this.fires.push(t.clone())}update(t){const e=this.w.fx;for(const n of this.bombs)n.on&&(n.vy-=210*t,n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t,n.pitch=Math.min(1.15,n.pitch+t*1.5),n.inst.setMatrix(Cn(n.x,n.y,n.z,n.yaw,n.pitch)),n.y<=4&&(n.on=!1,n.inst.setHidden(!0),e.explode(n.x,5,n.z,2.5),e.burn(n.x,3,n.z,5,.8),this.onBomb?.(n.x,n.z)));if(!this.visible)return this.write();for(this.spin+=t*(2+11*this.power),this.flash>0&&(this.flash-=t)<=0&&this.tint(this.state==="fly"?es:I_),this.acc+=t*30;this.acc>1;){this.acc--;for(const n of this.fires){const i=this.at(n.x+(Math.random()-.5)*12,n.y,n.z+(Math.random()-.5)*16);Math.random()<.7&&e.fx.emit(To,i.x,i.y,i.z,(Math.random()-.5)*10,16+Math.random()*22,0,.4+Math.random()*.4,1.1),Math.random()<.55&&e.fx.emit(ti,i.x,i.y+6,i.z-2,(Math.random()-.5)*8,18+Math.random()*14,0,1.6+Math.random()*1.4,1.15)}if(this.state!=="wreck"&&this.y<175){const n=br[Math.floor(Math.random()*4)],i=this.at(n[0],0,n[1]),r=Math.random()*6.283,a=50+Math.random()*60;e.fx.emit(Qo,i.x+Math.cos(r)*14,1.5,i.z+Math.sin(r)*14,Math.cos(r)*a,8+Math.random()*20,Math.sin(r)*a,.5+Math.random()*.5,.7)}}this.write()}crash(){this.state="wreck",this.power=0,this.tint(Lo);const t=this.w.fx;for(let e=0;e<7;e++){const n=this.at((wr(e+3)-.5)*60,20+wr(e)*40,120-e*40);this.w.later(e*.13,()=>{t.explode(n.x,Math.max(6,n.y),n.z,e===2?4.4:2.8,!0),e%2===0&&t.burn(n.x,34,n.z,40,1.5)})}for(const e of[.8,1.3,1.9])this.w.later((e-.8)*.3,()=>t.dustRing(this.x,this.z,e*1.6));t.sfx("collapse",this.x,this.z),this.fires=[new P(0,90,40),new P(0,80,-50)]}write(){for(const c of[this.hull,...this.ducts])c.setHidden(!this.visible);for(const c of this.fans)c.mesh.visible=this.visible;if(!this.visible)return;const t=Cn(this.x,this.y,this.z,this.yaw,this.pitch,this.roll).clone(),e=this.open,n=this.slump,i=this.fan,r=c=>(Math.floor(c/8)-7)*.075*i,a=c=>(i>0?(Math.floor(c/8)-7)*this.gap:(Math.floor(c/20)-2)*30)*e,o=(c,h=!1)=>(u,f)=>{const d=h?c:c+u;if(f.y+=a(d)+(e>0?Math.sin(Math.floor(d/20)*.9+this.w.time*4)*2*e:0),f.yaw=Math.sin(Math.floor(d/20)*.8+this.w.time*1.6)*.07*e*(1-i)+(h?0:r(d)),n>0){const g=wr(Math.floor(u/5)+c)-.5,_=d/117;f.x+=g*34*n*_,f.z+=(wr(Math.floor(u/5)+50)-.5)*40*n*_,f.yaw+=g*.28*n*_,f.y*=1-.3*n*(h?0:1)}},l=e<=0&&n<=0;l?this.hull.setMatrix(t):this.hull.setShaped(t,o(0)),br.forEach(([c,h],u)=>{const f=t.clone().multiply(new Dt().makeRotationY(r(bs)));Qe.makeTranslation(c*(1+e*.35),bs,h);const d=f.clone().multiply(Qe);l?this.ducts[u].setMatrix(d):this.ducts[u].setShaped(d,o(bs,!0));const g=bs+F_;Qe.makeTranslation(c*(1+e*.35),n>0?g*(1-.3*n):g+a(bs),h),this.fans[u].set(f.multiply(Qe),this.spin*(u%2?1:-1),this.power,this.state==="wreck"?.35:1),this.state==="wreck"&&(this.fans[u].mesh.visible=!1)})}}const z_=3,Dr=new xt(.1,.42,.95),O_=new xt(.55,.92,1);class B_{constructor(t){this.w=t,this.tower=t.lib.get("arc-tower").alloc({x:0,y:.5}),this.ringI=Array.from({length:z_},()=>t.lib.get("arc-ring").alloc()),this.crownI=t.lib.get("arc-crown").alloc(),this.H=t.lib.get("arc-tower").info.slices,t.scene.add(this.core.points,this.light,this.pillar.mesh),this.reset()}w;x=0;z=0;body=0;rings=[0,0,0];crown=0;charge=0;open=0;beam=0;spin=0;mote=0;pillar=new d_;tower;ringI;crownI;core=new c_;light=new zr(5232895,0,260,0);acc=0;H;reset(){Object.assign(this,{body:0,rings:[0,0,0],crown:0,charge:0,beam:0,open:0}),this.update(0)}full(){Object.assign(this,{body:1,rings:[1,1,1],crown:1,beam:0,charge:0,open:0})}get ready(){return this.crown>=1}lift(t){return Math.floor(t/6)*3.2*this.open}corePos(){return new P(this.x,this.H+this.lift(this.H)+30+this.charge*12,this.z)}glow(t,e,n){const i=this.w,r=this.charge,a=i.halos,o=.86+.14*Math.sin(i.time*47);if(this.body>0&&this.body<1){const l=Math.min(this.H,this.body*(this.H+12)),c=l<31?44-l*.55:17;i.arcs.hoop(this.x,l,this.z,c,1),i.arcs.hoop(this.x,this.H+4,this.z,17,0),i.arcs.hoop(this.x,2,this.z,50+Math.sin(i.time*20)*2,0);for(let h=0;h<6;h++){const u=h*1.0472+i.time*1.5,f=Math.sin(u),d=Math.cos(u);i.arcs.beam(this.x+f*50,2,this.z+d*50,this.x+f*c,l,this.z+d*c)}a.add(this.x,l,this.z,34,Dr,.3*o),Math.random()<t*50&&i.arcs.sparks(this.x+(Math.random()-.5)*c*1.6,l,this.z+c*.7,2,60)}if(this.pillar.set(n.x,n.y,n.z-2,this.beam,i.time),!!e)if(a.add(n.x,n.y,n.z,20+18*r,Dr,(.3+.25*r)*o),a.add(n.x,n.y,n.z,12+10*r,O_,.25+.35*r),r>.05)for(i.ground.patch(this.x,this.z,60+60*r,r),this.mote+=t*170*r;this.mote>1;){this.mote--;const l=Math.random()*6.283,c=(Math.random()-.35)*1.5,h=70+Math.random()*70,u=.3+Math.random()*.2,f=Math.sin(l)*Math.cos(c)*h,d=Math.max(-n.y+4,Math.sin(c)*h),g=Math.cos(l)*Math.cos(c)*h;i.fx.fx.emit(a_,n.x+f,n.y+d,n.z+g,-f/u,-d/u,-g/u,u)}else i.ground.patch(0,0,0,0)}update(t){const e=this.w;this.spin+=t*(.25+this.charge*11);const n=this.H;if(this.tower.setHidden(this.body<=0),this.body>0){const a=Cn(this.x,0,this.z);this.body>=1&&this.open<=0?this.tower.setMatrix(a):this.body>=1?this.tower.setShaped(a,(o,l)=>{l.y+=this.lift(o),l.yaw=(Math.floor(o/6)-7)*.14*this.open}):this.tower.setShaped(a,(o,l)=>{const c=un((this.body*(n+26)-o)/26,0,1);l.scale=c<=0?0:.55+.45*yi(c),l.y+=(1-yi(c))*46,l.yaw=(1-yi(c))*1.4})}this.ringI.forEach((a,o)=>{const l=this.rings[o];if(a.setHidden(l<=0),l<=0)return;const c=this.charge*Math.max(0,Math.sin(e.time*16-o*1.7));a.tint(new xt(1+c*.35,1+c*.4,1+c*.5)),a.setMatrix(Cn(this.x,this.lift(41+o*19)+35+o*(19+this.charge*3)+this.charge*3*Math.sin(e.time*9+o*2)+(1-l)*(1-l)*150,this.z,this.spin*(o%2?-.8:.8)+(1-l)*4))}),this.crownI.setHidden(this.crown<=0),this.crown>0&&this.crownI.setMatrix(Cn(this.x,n-2+this.lift(n)+this.charge*12+(1-this.crown)**2*170,this.z,this.spin+(1-this.crown)*3));const i=this.crown>=1?1:0,r=this.corePos();for(this.core.set(r.x,r.y,r.z,i*(5+this.charge*13),e.time),this.glow(t,i,r),this.light.position.set(r.x,70,r.z+40),this.light.intensity=i*(.08+this.charge*.17)*(.88+.12*Math.sin(e.time*40)),this.acc+=t*i*(2.5+this.charge*22);this.acc>1;){this.acc--;const a=this.spin+Math.floor(Math.random()*3)*2.094,o=new P(r.x+Math.sin(a)*15,r.y+21,r.z+Math.cos(a)*15);if(e.arcs.strike(()=>r,()=>o,.1,.4,.8),this.charge>.4){const l=Math.random()*6.28,c=35+Math.floor(Math.random()*3)*19+8,h=new P(this.x+Math.sin(l)*26,c,this.z+Math.cos(l)*26),u=h.clone().add(new P((Math.random()-.5)*34,19,(Math.random()-.5)*20));if(e.arcs.strike(()=>h,()=>u,.09,.4,1.2),Math.random()<.2){const f=Math.random()*6.28,d=60+Math.random()*90*this.charge,g=new P(this.x+Math.sin(l)*30,10,this.z+Math.cos(l)*30),_=new P(this.x+Math.sin(f)*d,1,this.z+Math.cos(f)*d);e.arcs.strike(()=>g,()=>_,.14,1,1.5),e.halos.burst(_.x,2,_.z,12,Dr,.5,.2)}}}}}const k_=new xt(1,.5,.12),H_=-28,V_=1;class G_{constructor(t){this.w=t;const e=n=>t.lib.get(n);this.body=e("base-vehicle").alloc(),this.yard=e("base-yard").alloc(),this.low=e("base-crane-low").alloc(e("base-crane-low").sliceCentroid(1)),this.high=e("base-crane-high").alloc(e("base-crane-high").sliceCentroid(1)),this.panel=[0,1].map(()=>e("base-panel").alloc()),this.nV=e("base-vehicle").info.slices,this.nY=e("base-yard").info.slices,this.reset()}w;x=0;z=0;yaw=0;speed=0;visible=!1;walls=0;join=0;open=0;fan=0;gap=11;swap=0;crane=0;craneYaw=0;acc=0;body;yard;low;high;panel;nV;nY;reset(){Object.assign(this,{visible:!1,walls:0,join:0,open:0,swap:0,crane:0,craneYaw:0,speed:0}),this.write()}full(){Object.assign(this,{visible:!0,walls:0,join:1,open:0,fan:0,swap:1,crane:1,craneYaw:.7})}update(t){if(this.speed>0){const e=Math.sin(this.yaw),n=Math.cos(this.yaw);this.x+=e*this.speed*t,this.z+=n*this.speed*t,this.acc+=this.speed*t;const i=this.w.fx;for(;this.acc>3;){this.acc-=3;for(const r of[-1,1]){const a=this.x+n*32*r-e*50,o=this.z-e*32*r-n*50;i.tracks.add(a,o,this.yaw,12,5),Math.random()<.5&&i.puff(a,o)}Math.random()<.14&&i.exhaust(this.x-e*58,58,this.z-n*58)}}this.crane>=1&&(this.craneYaw=.7+Math.sin(this.w.time*.5)*.5),this.write()}write(){const t=this.visible,e=this.swap>0&&this.swap<1;this.body.setHidden(!t||this.swap>=1),this.yard.setHidden(!t||this.swap<=0),this.low.setHidden(!t||this.swap>=1),this.high.setHidden(!t||this.crane<=0);for(const u of this.panel)u.setHidden(!t||this.walls<=0||this.join>=1);if(!t)return;const n=this.speed>5?Math.sin(this.w.time*38)*.3:0,i=Cn(this.x,n,this.z,this.yaw).clone(),r=this.open,a=this.w.time,o=this.nV,l=this.nY,c=u=>un((this.swap*1.35-u)/.35,0,1),h=u=>(Math.floor(u/8)*this.gap+Math.sin(Math.floor(u/8)+a*5)*1.5)*r;if(this.swap<1){r<=0&&!e?this.body.setMatrix(i):this.body.setShaped(i,(d,g)=>{const _=c(d/o);g.y+=h(d),g.scale=1-tn(_),g.yaw=tn(_)*.9});const u=o-2;Qe.makeTranslation(0,u+h(u),H_);const f=c(1);e?this.low.setShaped(i.clone().multiply(Qe),(d,g)=>{g.scale=1-tn(f)}):this.low.setMatrix(i.clone().multiply(Qe))}if(e){const u=h(Math.min(1,this.swap*1.2)*o)+6;this.w.arcs.frame(this.x,u,this.z,this.yaw,66,80),this.w.halos.add(this.x,u,this.z,60,k_,.12)}if(this.swap>0&&(r<=0&&!e?this.yard.setMatrix(i):this.yard.setShaped(i,(u,f)=>{const d=c(u/l);f.y+=h(u*(o/l))+(1-d)*8;const g=(Math.floor(u/6)-l/12)*.085*this.fan;f.scale=d<=0?0:.5+.5*Ic(d),f.yaw=(1-yi(d))*-.9+g})),this.panel.forEach((u,f)=>{const d=f?1:-1,g=37+42*Ic(this.walls)-24*tn(this.join),_=Math.sin(Math.min(1,this.walls)*Math.PI)*.7;Qe.compose(Th.set(d*g,4+(1-yi(this.walls))*20+tn(this.join)*6,0),wh.setFromEuler(bh.set(0,d>0?0:Math.PI,0)),Ah),Qe.multiply(new Dt().makeRotationZ(-_));const m=tn(this.join);u.setShaped(i.clone().multiply(Qe),(p,w)=>{w.scale=un((1-m)*40-p,0,1)>0?1:0})}),this.crane>0){Qe.makeRotationY(this.craneYaw).setPosition(0,l-9+h(o-1),V_),this.fan&&Qe.premultiply(new Dt().makeRotationY((Math.floor((l-1)/6)-l/12)*.085*this.fan));const u=i.clone().multiply(Qe),f=this.high.height;this.crane>=1?this.high.setMatrix(u):this.high.setShaped(u,(d,g)=>{const _=un((this.crane*(f+18)-d)/18,0,1);g.scale=_<=0?0:.6+.4*yi(_),g.y+=(1-yi(_))*30})}}slam(){const t=this.w.fx;t.sfx("slam",this.x,this.z),t.dustRing(this.x,this.z,2.4),this.w.ground.ring(this.x,this.z,200,.8,.4,1),t.shake=Math.max(t.shake,1.3);for(let e=0;e<46;e++){const n=Math.random()*6.283,i=66;t.fx.emit(o_,this.x+Math.cos(n)*i,8+Math.random()*50,this.z+Math.sin(n)*i,Math.cos(n)*60,40+Math.random()*60,Math.sin(n)*60,.3+Math.random()*.4)}}}class Fc{constructor(t,e){this.w=t,this.team=e;const n=t.lib.get(`tank-${e}-hull`),i=t.lib.get(`tank-${e}-turret`),r=i.sliceCentroid(0);this.hull=n.alloc(),this.gun=i.alloc(r),this.ring=n.sliceCentroid(n.info.slices-1),this.barrel=i.info.h/2-r.y,this.reset()}w;team;x=0;z=0;yaw=0;turret=0;speed=0;want=0;visible=!1;dead=!1;recoil=0;flash=0;live=0;acc=0;pop=null;hull;gun;ring;barrel;r=dn(7);reset(){Object.assign(this,{visible:!1,dead:!1,speed:0,want:0,pop:null,recoil:0,flash:0,live:0}),this.hull.tint(es),this.gun.tint(es),this.write()}place(t,e,n,i=0){this.reset(),Object.assign(this,{x:t,z:e,yaw:n,turret:n,speed:i,want:i,visible:!0}),this.write()}centre(){return new P(this.x,this.hull.height*.8,this.z)}aim(t,e){this.turret=Math.atan2(t-this.x,e-this.z)}shoot(t,e,n=.9){if(this.dead||!this.visible)return;this.aim(t,e),this.recoil=1;const i=Math.sin(this.turret),r=Math.cos(this.turret),a=this.hull.height+8,o=this.x+i*this.barrel,l=this.z+r*this.barrel,c=this.w.fx;c.muzzle(o,a,l,i,r,"cannon",this.team),c.blastDust(o,l,i,r);const h=Math.hypot(t-o,e-l),u=h/620;for(let f=0;f<u;f+=1/60)this.w.later(f,()=>{const d=f/u,g=p=>[o+(t-o)*p,a*(1-p)+6*p+Math.sin(p*Math.PI)*14,l+(e-l)*p],_=g(Math.max(0,d-.12)),m=g(d);c.streaks.thick(..._,...m,new xt(1,.55,.2),new xt(1,1,.85))});this.w.later(u,()=>c.explode(t,5,e,n))}crawl(t){if(this.live<=0)return;this.live-=t;const e=this.w,n=this.centre(),i=()=>new P(n.x+(Math.random()-.5)*74,4+Math.random()*42,n.z+(Math.random()-.5)*60);{const r=i(),a=i();e.arcs.strike(()=>r,()=>a,.07,.6,1.4)}}zap(){this.live=.75,this.flash=.12,this.hull.tint(Do),this.gun.tint(Do)}die(){if(this.dead||!this.visible)return;this.dead=!0,this.speed=this.want=0;const t=this.w.fx,e=this.r()*6.283;t.explode(this.x,10,this.z,2.4),t.burn(this.x,this.hull.height,this.z,26,1),this.hull.tint(Lo),this.gun.tint(Lo),this.pop={x:this.x,y:this.hull.height,z:this.z,vx:Math.cos(e)*46,vy:170+this.r()*50,vz:Math.sin(e)*40,r:0,w:6+this.r()*4,down:!1}}update(t){if(!this.visible)return;this.crawl(t),this.speed+=(this.want-this.speed)*Math.min(1,t*3),this.recoil=Math.max(0,this.recoil-t*5),this.flash>0&&(this.flash-=t)<=0&&!this.dead&&(this.hull.tint(es),this.gun.tint(es));const e=Math.sin(this.yaw),n=Math.cos(this.yaw),i=this.w.fx;for(this.x+=e*this.speed*t,this.z+=n*this.speed*t,this.acc+=this.speed*t;this.acc>3;){this.acc-=3;for(const a of[-1,1]){const o=this.x+n*22*a-e*24,l=this.z-e*22*a-n*24;i.track(o,l,this.yaw),Math.random()<.35&&i.puff(o,l)}}const r=this.pop;r&&!r.down&&(r.vy-=280*t,r.x+=r.vx*t,r.y+=r.vy*t,r.z+=r.vz*t,r.r+=r.w*t,r.y<4&&(r.y=4,r.down=!0,r.r=.35,i.dustRing(r.x,r.z,.6),i.sfx("clank",r.x,r.z))),this.write()}write(){if(this.hull.setHidden(!this.visible),this.gun.setHidden(!this.visible),!this.visible)return;const t=Math.sin(this.yaw),e=Math.cos(this.yaw),n=-this.recoil*.05;this.hull.setMatrix(Cn(this.x,0,this.z,this.yaw,n));const i=this.pop,r=this.recoil*4;i?this.gun.setMatrix(Cn(i.x,i.y,i.z,this.turret+i.r*.5,i.r,.2)):this.gun.setMatrix(Cn(this.x+this.ring.x*e+this.ring.y*t-Math.sin(this.turret)*r,this.hull.height-3,this.z-this.ring.x*t+this.ring.y*e-Math.cos(this.turret)*r,this.turret))}}const Ia=[{id:"full",key:"1",label:Pe("完整演出","Full show")},{id:"airship",key:"2",label:Pe("飞艇压境","Airship attack")},{id:"slices",key:"3",label:Pe("拆成纸片","Peel into slices")},{id:"base",key:"4",label:Pe("基地车展开","Base unfolds")},{id:"tower",key:"5",label:Pe("磁暴塔升起","Arc tower rises")},{id:"chain",key:"6",label:Pe("电弧连劈","Chain lightning")},{id:"crash",key:"7",label:Pe("击落飞艇","Airship crash")}],W_=new Set([Qo,Ao,ph,Eg,mh]),Ce={x:-165,z:30,yaw:.62},ji={x:30,z:0},Fa=[{x:172,z:62},{x:262,z:-22},{x:330,z:88}];function X_(s,t){if(t<=s[0][0])return s[0];const e=s.length-1;if(t>=s[e][0])return s[e];const n=s.findIndex(l=>l[0]>t)-1,i=s[n+1][0]-s[n][0],r=(t-s[n][0])/i,a=(l,c)=>(s[l+1][c]-s[l][c])/(s[l+1][0]-s[l][0]),o=(l,c)=>{if(l===0||l===e)return 0;const h=a(l-1,c),u=a(l,c);return h*u<=0?0:2*h*u/(h+u)};return s[n].map((l,c)=>c===0?t:(2*r**3-3*r*r+1)*s[n][c]+(r**3-2*r*r+r)*i*o(n,c)+(3*r*r-2*r**3)*s[n+1][c]+(r**3-r*r)*i*o(n+1,c))}class q_{constructor(t,e,n){this.w=t,this.cx=e,this.cz=n,t.later=(i,r)=>{this.queue.push({at:t.time+i,f:r})},this.ship=new N_(t),this.gunship=new L_(t),this.tower=new B_(t),this.base=new G_(t),this.foes=Fa.map(()=>new Fc(t,"enemy")),this.allies=[0,1,2].map(()=>new Fc(t,"ally")),this.tower.x=e+ji.x,this.tower.z=n+ji.z,this.ship.onBomb=(i,r)=>{for(const a of this.allies)a.visible&&!a.dead&&Math.hypot(a.x-i,a.z-r)<62&&a.die()}}w;cx;cz;ship;gunship;tower;base;foes;allies;look={x:0,z:0,rate:1.6};current=null;caption="";zoom=1;grid=!1;cells=[];solo=0;rail=null;onMark=()=>{};running=[];queue=[];slow=0;alt=150;play(t){this.running=[],this.queue=[],this.w.arcs.clear(),this.w.halos.clear(),this.w.ground.clear(),this.w.dusk=0,this.slow=0,this.current=t,this.caption="",this.zoom=1,this.grid=!1,this.rail=null,this.w.fx.fx.banned=null,this.gunship.reset(),this.base.gap=11,this.alt=150,this.base.fan=0,this.tower.x=this.cx+ji.x,this.w.fx.clearFires(),this.ship.reset();for(const e of[...this.foes,...this.allies])e.reset();t==="chain"||t==="crash"||t==="film"?this.tower.full():this.tower.reset(),t==="base"||t==="full"?this.base.reset():this.homeBase(),(t==="airship"||t==="slices")&&this.base.reset(),this.look.rate=50,this.go(this.script(t)),this.later(.05,()=>this.look.rate=1.6)}script(t){switch(t){case"full":return this.full();case"airship":return this.airship();case"slices":return this.slices();case"base":return this.unfold();case"tower":return this.raise();case"chain":return this.chain();case"crash":return this.crash();case"film":return this.film()}}homeBase(){this.base.x=this.cx+Ce.x,this.base.z=this.cz+Ce.z,this.base.yaw=Ce.yaw,this.base.full()}go(t){this.running.push({r:t,wait:0})}later(t,e){this.w.later(t,e)}view(t,e,n=1.6){Object.assign(this.look,{x:t,z:e,rate:n})}*over(t,e){const n=this.w.time;for(;;){const i=Math.min(1,(this.w.time-n)/t);if(e(i),i>=1)return;yield 0}}update(t){this.slow>0&&(this.slow-=t,t*=.12);const e=this.w;e.time+=t;const n=this.queue.filter(i=>i.at<=e.time).sort((i,r)=>i.at-r.at);this.queue=this.queue.filter(i=>i.at>e.time);for(const i of n)i.f();for(const i of[...this.running])for(i.wait-=t;i.wait<=0;){const r=i.r.next();if(r.done){this.running=this.running.filter(a=>a!==i);break}if(r.value===0){i.wait=0;break}i.wait+=r.value}!this.running.length&&!this.queue.length&&(this.current=null),this.gunship.update(t),this.ship.update(t),this.tower.update(t),this.base.update(t);for(const i of[...this.foes,...this.allies])i.update(t);return e.arcs.update(t),t}*fly(t,e,n,i,r,a){const o=this.ship;o.yaw=Math.atan2(n-t,i-e),o.visible=!0,yield*this.over(r,l=>{const c=a==="through"?l:a==="in"?1-(1-l)**2:l*l;o.x=this.cx+t+(n-t)*c,o.z=this.cz+e+(i-e)*c,o.y=this.alt+Math.sin(this.w.time*1.3)*3,o.roll=Math.sin(this.w.time*.9)*.02})}*hover(t){const e=this.ship,n=e.x,i=e.z;yield*this.over(t,r=>{e.x=n+Math.sin(r*3)*5,e.z=i+Math.sin(r*2)*3,e.y=this.alt+Math.sin(this.w.time*1.3)*3})}*airship(){this.caption=Pe("飞艇压境","Airship attack"),this.view(-10,-45),[[-120,118,1.9],[-20,62,1.7],[86,8,2.1]].forEach(([l,c,h],u)=>this.allies[u].place(this.cx+l,this.cz+c,h,14)),this.w.fx.sfx("alarm"),this.w.fx.sfx("drone",this.cx+200,this.cz-100);const t=560,e=-250,n=-190,i=150,r=6.4,a=(n-t)/r,o=(i-e)/r;for(let l=0;l<7;l++)this.later(2.75+l*.34,()=>this.ship.drop(a,o));this.later(3.1,()=>{for(const l of this.allies)l.want=46}),yield*this.fly(t,e,n,i,r,"through")}*slices(){this.caption=Pe("拆开看：全是一层层纸片","Pulled apart: nothing but flat slices"),this.view(30,-95),this.ship.visible?this.view(this.ship.x-this.cx,this.ship.z-this.cz-150):yield*this.fly(420,-190,30,60,2.6,"in"),this.w.fx.sfx("servo",this.ship.x,this.ship.z),this.go(this.hover(3.9)),yield*this.over(1,t=>this.ship.open=tn(t)),yield 1.7,this.w.fx.sfx("servo",this.ship.x,this.ship.z),yield*this.over(.55,t=>this.ship.open=1-t**3),this.w.fx.sfx("slam",this.ship.x,this.ship.z),this.w.fx.shake=Math.max(this.w.fx.shake,.8),yield .7}*unfold(){this.caption=Pe("基地车展开","Base unfolds");const t=this.base,e=this.w.fx,n=Math.sin(Ce.yaw),i=Math.cos(Ce.yaw),r=this.cx+Ce.x,a=this.cz+Ce.z,o=300,l=3;this.view(Ce.x+30,Ce.z-30,this.look.rate),t.reset(),t.visible=!0,e.sfx("engine",r,a),t.yaw=Ce.yaw,t.x=r-n*o,t.z=a-i*o;const c=o/(l-.5),h=this.w.time;for(let u=0;u<l;u=this.w.time-h)t.speed=c*Math.min(1,Math.max(.02,l-u)),yield 0;t.speed=0,t.x=r,t.z=a,e.sfx("clank",r,a),e.sfx("vent",r,a),e.dustRing(r,a,.8),yield .45,e.sfx("servo",r,a),yield*this.over(.6,u=>t.walls=u),e.sfx("clank",r,a),yield .12,e.sfx("servo",r,a),yield*this.over(.75,u=>t.open=tn(u)),yield .35,e.sfx("rise",r,a);for(let u=0;u<4;u++)this.later(u*.34,()=>e.sfx("clank",r,a));yield*this.over(1.45,u=>t.swap=u),t.swap=1,yield .2,yield*this.over(.34,u=>{t.open=1-u**3,t.join=u}),t.open=0,t.slam(),yield .35,e.sfx("servo",r,a),yield*this.over(.95,u=>{t.crane=Math.min(u,.999),t.craneYaw=.7+Math.sin(this.w.time*.5)*.5-(1-tn(u))*1.6}),t.crane=1,e.sfx("ready"),yield .6}*raise(){this.caption=Pe("磁暴塔升起","Arc tower rises");const t=this.tower,e=this.w.fx;this.view(ji.x,ji.z-40),t.reset(),this.w.dusk=.45,this.w.ground.ring(t.x,t.z,110,.8,.6),yield .4,e.sfx("rise",t.x,t.z),e.dustRing(t.x,t.z,1),yield*this.over(1.25,n=>t.body=Math.max(.01,n));for(let n=0;n<3;n++)yield*this.over(.24,i=>t.rings[n]=Math.max(.01,i)),e.sfx("clank",t.x,t.z),e.shake=Math.max(e.shake,.45),this.w.arcs.sparks(t.x,42+n*19,t.z+24,22,100),this.w.halos.burst(t.x,42+n*19,t.z,34,new xt(.1,.42,.95),.4,.2);yield*this.over(.32,n=>t.crown=Math.min(.999,Math.max(.01,n))),t.crown=1,e.sfx("slam",t.x,t.z),e.shake=Math.max(e.shake,1),this.w.arcs.sparks(t.x,118,t.z,90,170),e.sfx("online",t.x,t.z),this.w.ground.ring(t.x,t.z,300,1.1,.8);for(let n=0;n<3;n++)this.later(n*.07,()=>{const i=n*2.4+.5,r=new P(t.x+Math.sin(i)*135,2,t.z+Math.cos(i)*115);this.w.arcs.strike(()=>t.corePos(),()=>r,.36,2,1.2),this.w.arcs.sparks(r.x,4,r.z,16,90),this.w.halos.burst(r.x,3,r.z,22,new xt(.1,.42,.95),.6,.3)});yield*this.over(.95,n=>{t.beam=.75*(n<.12?n/.12:1-Math.min(1,(n-.12)/.6)**1.5),t.charge=.7*Math.sin(Math.min(1,n*1.1)*Math.PI)}),t.beam=0,t.charge=0,this.w.dusk=0,yield .45}*load(t){const e=this.tower;this.w.dusk=.6,this.w.fx.sfx("charge",e.x,e.z),this.later(t*.8,()=>this.w.ground.ring(e.x,e.z,130,.5,.6)),yield*this.over(t,n=>{e.charge=n**1.6,this.w.fx.shake=Math.max(this.w.fx.shake,n*.6)}),yield .12}zapTank(t,e,n){const i=this.w,r=i.fx;i.arcs.strike(e,n,.85,4,1),r.sfx("zap",t.x,t.z),r.glow(t.x,40,t.z,1.6,.25,130,13954303),r.shake=Math.max(r.shake,1.5),i.ground.ring(t.x,t.z,80,.4,.6),t.zap(),i.arcs.sparks(t.x,30,t.z,34,120),this.later(.2,()=>{t.die(),this.slow=Math.max(this.slow,.07)})}*chain(){this.caption=Pe("电弧连劈","Chain lightning");const t=this.tower,e=this.w,n=e.fx;this.view(130,20),n.sfx("alarm"),this.foes.forEach((r,a)=>{const o=Fa[a];r.place(this.cx+o.x+300,this.cz+o.z+30,Math.atan2(-300,-30),0),r.speed=r.want=100,this.later(3+a*.06,()=>r.want=0)}),yield 2.9,this.foes.forEach((r,a)=>this.later(a*.22,()=>r.shoot(t.x+34+a*12,t.z+40-a*34,1))),yield .6,yield*this.load(1.6);let i=()=>t.corePos();for(const r of this.foes){const a=i,o=()=>r.centre();this.zapTank(r,a,o),i=o,yield .27}yield*this.over(.8,r=>t.charge=1-r),n.sfx("vent",t.x,t.z),e.dusk=0,yield 1.6}*crash(){this.caption=Pe("击落飞艇","Airship crash");const t=this.ship,e=this.tower,n=this.w,i=n.fx;this.view(120,-60),t.reset(),i.sfx("alarm"),i.sfx("drone",this.cx+220,this.cz-60),yield*this.fly(690,-130,250,26,3.6,"in"),this.go(this.hover(3.1)),yield .2,yield*this.load(1.6);const r=[new P(26,62,60),new P(-20,80,4),new P(10,84,-78)];for(const[a,o]of r.entries())n.arcs.strike(()=>e.corePos(),()=>t.at(o.x,o.y,o.z),a===2?.8:.42,a===2?5:3,1),i.sfx("zap",t.x,t.z),i.glow(t.x,120,t.z,1,.25,200,13954303),t.hit(o),i.shake=Math.max(i.shake,1.2),yield a===2?.25:.42;this.slow=.12,this.go(this.over(.8,a=>e.charge=1-a)),this.later(1,()=>n.dusk=.2),this.view(150,60,1.2),yield*this.fall(),yield 2.6}*fall(t=2.3){const e=this.ship,n=this.w,i=n.fx,r=e.x,a=e.z,o=e.y,l=e.yaw;e.state="falling";for(let h=0;h<5;h++)this.later((.11+h*.156)*t,()=>{const u=e.at((h%2?1:-1)*40,60,90-h*42);i.explode(u.x,u.y,u.z,1.5,!1)});yield*this.over(t,h=>{const u=h*h;e.y=o+(4-o)*u,e.x=r+40*h,e.z=a+74*h,e.yaw=l+.5*u,e.pitch=.26*Math.sin(Math.min(1,h*1.25)*Math.PI*.5)*(1-tn((h-.86)/.14)),e.roll=.3*u*(1-tn((h-.86)/.14)*.6),e.power=1-h}),i.shake=2.6,n.dusk=0,n.halos.burst(e.x,30,e.z,110,new xt(1,.5,.12),.35,.4),this.slow=.1,e.crash();const c=e.roll;yield*this.over(1.1,h=>{e.slump=Y_(h),e.roll=c*(1-h),e.open=Math.sin(Math.min(1,h*1.5)*Math.PI)*.55})}bombAt(t,e){const n=this.ship,i=n.at(0,2,14),r=(Math.sqrt(100+420*(i.y-4))-10)/210;n.drop((t-i.x)/r/.8,(e-i.z)/r/.8)}studio(t){const{cx:e,cz:n,w:i,gunship:r,tower:a,base:o,ship:l}=this;this.grid=t,this.solo=0,i.fx.sweep(),i.arcs.clear(),i.halos.clear(),i.ground.clear(),i.dusk=0,i.fx.fx.banned=t?W_:null;for(const h of[...this.foes,...this.allies])h.reset();if(r.reset(),l.reset(),a.full(),!t){this.homeBase(),o.fan=0,o.gap=11,a.x=e+ji.x;return}const c=[0,1,2,3].map(h=>e+(h-1.5)*700);Object.assign(r,{visible:!0,x:c[0],y:40,z:n,yaw:.6}),a.x=c[1],o.full(),Object.assign(o,{x:c[2],z:n,gap:4}),Object.assign(l,{visible:!0,x:c[3],y:430,z:n,yaw:-1.5,gap:4}),this.cells=[{x:c[0]+8,y:54,z:n,scale:3,zoom:1.15},{x:c[1]-14,y:72,z:n,scale:2,zoom:1.4},{x:c[2]+18,y:44,z:n,scale:2,zoom:1.5},{x:c[3]-14,y:484,z:n,scale:2,zoom:1.5}]}*turntable(t,e){const{gunship:n,base:i,ship:r,w:a}=this,o=n.yaw,l=a.time;let c=o,h=l;for(;a.time-l<t&&this.grid;){const u=a.time-l,f=a.time-h,d=-1.12+Math.sin(u*1.3)*.16;h=a.time,this.solo>0?c+=(d-Math.atan2(Math.sin(c),Math.cos(c)))*(1-Math.exp(-f*5)):c+=f*1.15,n.yaw=c,n.roll=Math.sin(u*1.4)*.08*(1-this.solo),i.yaw=e+u*.42,r.yaw=-1.52+Math.sin(u*.8+.4)*.42,r.y=430+Math.sin(u*1.6)*3,r.roll=Math.sin(u*.9)*.03,yield 0}}discharge(t,e=.8){const{tower:n,w:i}=this;i.fx.sfx("zap",n.x,n.z);for(let r=0;r<t;r++)this.later(r*.05,()=>{const a=r*2.4+.5,o=new P(n.x+Math.sin(a)*96,3,n.z+Math.cos(a)*70);i.arcs.strike(()=>n.corePos(),()=>o,.34,2,1),i.arcs.sparks(o.x,4,o.z,14,90)});this.go(this.over(.7,r=>n.charge=e*Math.sin(r*Math.PI)))}burst(t=.42){this.gunship.gun=t,this.w.fx.sfx("burst",this.gunship.x,this.gunship.z)}*film(){const{ship:t,tower:e,base:n,gunship:i,w:r,cx:a,cz:o}=this,l=r.fx;this.studio(!0),Object.assign(n,{swap:0,crane:0,join:0,walls:0}),this.go(this.turntable(9,.15)),this.later(.12,()=>this.burst(.5)),this.later(.62,()=>this.discharge(3)),this.go(this.changeBase()),[1.15,1.32,1.49].forEach(v=>this.later(v,()=>t.drop(-30,10))),[1.5,1.6,1.72,1.82].forEach((v,T)=>this.later(v,()=>i.launch([0,3,1,2][T],()=>i.at(0,30,900),()=>{}))),yield 2.3,this.onMark("name"),l.sfx("slam"),this.burst(.45),this.discharge(5,1),yield .72,this.onMark("solo"),l.sfx("servo");const c=this.cells[0],h={...c};yield*this.over(.5,v=>{const T=tn(v);this.solo=T,c.x=h.x-8*T,c.zoom=h.zoom+(.66-h.zoom)*T,c.y=h.y-2*T}),yield .8,this.onMark("reveal"),l.sfx("rise");const u=v=>{i.open=v;const T=1-(1-v)**2.6;Object.assign(c,{y:h.y-2+80*T,zoom:.66+.26*T,el:Math.PI/4-.42*T})};[.08,.24,.4,.56].forEach(v=>this.later(v,()=>l.sfx("clank"))),yield*this.over(.85,u),yield 1.05,l.sfx("servo"),yield*this.over(.28,v=>u(1-v*v)),i.open=0,this.onMark("closed"),l.sfx("slam"),this.later(.2,()=>this.burst(.4)),yield .67,this.studio(!1),this.onMark("battle");const f=r.time,d=v=>Math.max(.001,f+v-r.time);this.rail={t0:f,keys:[[0,-262,-120,.8,-.5,.7],[1.1,-178,0,.72,-.28,.72],[2.6,-160,-14,.76,.06,.78],[3.3,6,-40,.72,.24,.74],[4.4,30,-62,.8,.45,.68],[4.8,40,-50,.98,.42,.72],[5.6,400,50,.92,.12,.7],[6.6,236,34,.98,-.06,.72],[7.4,330,-170,1.2,-.24,.7],[8.5,130,-56,1.34,-.1,.8],[9.3,-40,-110,1.12,.12,.74],[10.3,110,-96,1.2,.16,.76],[11,-14,-140,.6,.3,.74],[11.9,-40,-132,.5,.48,.74],[12.2,150,-44,1.24,.2,.78],[13.4,176,-76,1.16,0,.78],[14.2,200,-58,1.1,-.14,.76],[15.1,244,14,.98,-.3,.72],[17.2,236,20,1.2,-.42,.76]]},this.alt=150,e.reset(),n.reset();const g=Math.sin(Ce.yaw),_=Math.cos(Ce.yaw),m=a+Ce.x,p=o+Ce.z;Object.assign(n,{visible:!0,yaw:Ce.yaw}),l.sfx("engine",m,p),yield*this.over(1.1,v=>{const T=190*(1-v)**1.7;n.x=m-g*T,n.z=p-_*T,n.speed=v<1?60*(1-v):0}),Object.assign(n,{x:m,z:p,speed:0}),l.sfx("clank",m,p),l.dustRing(m,p,.8),this.later(.45,()=>this.onMark("unfold")),this.go(this.changeBase(0)),yield d(2.75),l.sfx("rise",e.x,e.z),l.dustRing(e.x,e.z,1),r.dusk=.3,yield*this.over(.85,v=>e.body=Math.max(.01,v));for(let v=0;v<3;v++)yield*this.over(.15,T=>e.rings[v]=Math.max(.01,T)),l.sfx("clank",e.x,e.z),r.arcs.sparks(e.x,42+v*19,e.z+24,16,100);yield*this.over(.22,v=>e.crown=Math.min(.999,Math.max(.01,v))),e.crown=1,this.onMark("ignite"),l.sfx("slam",e.x,e.z),l.sfx("online",e.x,e.z),l.shake=Math.max(l.shake,1),r.ground.ring(e.x,e.z,300,1.1,.8),this.discharge(3,.6),this.go(this.over(.7,v=>e.beam=.75*(v<.12?v/.12:1-Math.min(1,(v-.12)/.6)**1.5))),this.later(.7,()=>{e.beam=0,r.dusk=0}),this.foes.forEach((v,T)=>{const R=Fa[T];v.place(a+R.x+345,o+R.z+24,Math.atan2(-345,-24),150),this.later(2+T*.07,()=>v.want=0),[0,1.35].forEach(C=>this.later(2.25+C+T*.17,()=>v.shoot(e.x+40+T*10,e.z+44-T*30,1)))}),yield d(4.95),this.onMark("foes"),l.sfx("alarm"),l.sfx("engine",a+330,o+40),yield d(6.2),l.sfx("drone",a+260,o-60),this.go(this.fly(690,-330,222,4,2.5,"in")),[[-70,118],[-14,132],[44,112]].forEach(([v,T],R)=>this.later(1.75+R*.2,()=>this.bombAt(a+v,o+T))),yield d(8.9),this.onMark("gunship"),this.go(this.sortie()),yield d(10.9),r.dusk=.6,l.sfx("charge",e.x,e.z),yield*this.over(1,v=>{e.charge=v**1.4,l.shake=Math.max(l.shake,v*.5)}),yield .1,this.onMark("strike");let w=()=>e.corePos();for(const v of this.foes){const T=w,R=()=>v.centre();this.zapTank(v,T,R),w=R,yield .21}yield .1;const b=[new P(26,62,60),new P(-20,80,4),new P(10,84,-78)];for(const[v,T]of b.entries())r.arcs.strike(()=>e.corePos(),()=>t.at(T.x,T.y,T.z),v===2?.7:.36,v===2?5:3,1),l.sfx("zap",t.x,t.z),l.glow(t.x,120,t.z,1,.25,200,13954303),t.hit(T),l.shake=Math.max(l.shake,1.2),yield v===2?.2:.24;this.slow=.07,this.go(this.over(.8,v=>e.charge=1-v)),this.later(1,()=>r.dusk=.2),yield*this.fall(1.7),yield .7,this.rail=null,this.studio(!0),this.onMark("outro"),this.go(this.turntable(6.3,.5)),this.later(.25,()=>this.burst(.4)),this.later(.95,()=>this.discharge(4,.9)),this.later(1.9,()=>t.drop(-30,10)),this.later(2.1,()=>t.drop(-30,10)),this.later(2.72,()=>{this.burst(.4),this.discharge(3)}),[3.7,3.82].forEach((v,T)=>this.later(v,()=>i.launch(T*3,()=>i.at(0,30,900),()=>{}))),yield 4.74,l.sfx("slam"),this.burst(.5),this.discharge(5,1),yield 1.6}*changeBase(t=.3){const e=this.base,n=this.w.fx;t&&(yield t),n.sfx("servo",e.x,e.z),yield*this.over(.26,i=>e.walls=i),yield*this.over(.34,i=>e.open=tn(i)),n.sfx("rise",e.x,e.z),yield*this.over(1.02,i=>e.swap=i),e.swap=1,yield .1,yield*this.over(.26,i=>{e.open=1-i**3,e.join=i}),e.open=0,e.slam(),yield*this.over(.6,i=>e.crane=Math.min(i,.999)),e.crane=1}*sortie(){const{gunship:t,ship:e,w:n,cx:i,cz:r}=this,a=n.fx,o=()=>e.at((Math.random()-.5)*40,50,40+Math.random()*50);Object.assign(t,{visible:!0,z:r-60,y:84}),t.aim=o,[0,3,1,2].forEach((u,f)=>this.later(.75+f*.13,()=>{const d=new P((f%2?1:-1)*22,62+f*8,88-f*34);t.launch(u,()=>e.at(d.x,d.y,d.z),g=>{a.explode(g.x,g.y,g.z,1.5,!1),a.shake=Math.max(a.shake,.8)})})),this.later(.35,()=>this.burst(.6)),this.later(1.5,()=>this.burst(.5)),yield*this.over(1.5,u=>{const f=1-(1-u)**2;t.x=i-480+374*f,t.z=r-60-66*f,t.y=84+18*f,t.yaw=Math.atan2(e.x-t.x,e.z-t.z),t.tilt=.4*(1-f),t.pitch=.2*(1-f)-.1*Math.sin(u*Math.PI),t.roll=-.25*Math.sin(u*Math.PI)});const l=t.x,c=t.z,h=n.time;for(;!this.grid;){const u=n.time-h;t.x=l+Math.sin(u*1.1)*7,t.z=c+Math.sin(u*.8)*5,t.roll=Math.sin(u*1.1+1.6)*-.06,yield 0}}*full(){yield*this.airship(),yield*this.fly(this.ship.x-this.cx,this.ship.z-this.cz,this.ship.x-this.cx-34,this.ship.z-this.cz+18,.5,"in"),yield*this.slices(),this.go(this.fly(this.ship.x-this.cx,this.ship.z-this.cz,this.ship.x-this.cx-420,this.ship.z-this.cz+220,3.4,"out")),yield 1.5;for(const t of this.allies)t.reset();this.ship.reset(),this.w.fx.clearFires(),this.running=this.running.slice(0,1),this.view(Ce.x+30,Ce.z-30,50),this.later(.05,()=>this.look.rate=1.4),yield*this.unfold(),yield*this.raise(),yield*this.chain(),yield*this.crash(),this.caption="",this.view(60,40,.8),yield 2.5}}const Y_=s=>1-(1-s)**2;jt.enabled=!1;const Ls=new URLSearchParams(location.search);document.documentElement.lang=vh?"zh-CN":"en";document.title=Pe("纸片像素风 · 经典元素","Paper-slice pixel RTS");document.getElementById("hint").textContent=Pe("1–7 播放动作 · 拖动画面看四周 · 滚轮缩放 · M 静音 · H 隐藏界面","1–7 play · drag to look around · scroll to zoom · M mute · H hide interface");document.getElementById("loading").textContent=Pe("加载素材…","Loading…");const Zi=zu.degToRad(45),Qn=new P(-.55,.95,-.5).normalize(),Nc="./".replace(/\/$/,""),an={x:640,z:300},$_=Math.random;if(Ls.get("seed")){let s=Number(Ls.get("seed"))>>>0;Math.random=()=>{s=s+1831565813>>>0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}async function K_(){const s=document.getElementById("view"),t=new dg({canvas:s,antialias:!1,powerPreference:"high-performance"});t.outputColorSpace=bi,t.shadowMap.enabled=!0,t.shadowMap.type=Nh,t.info.autoReset=!1;const e=new Wg(t,s);e.spill=.7,e.vignette=.14;let n=Number(Ls.get("scale"))||Math.max(1,Math.round(innerWidth/700));e.resize(n);const i=new Vr;i.background=new xt(725016);const r=new Zo(-1,1,1,-1,1,4e3),a=()=>{const H=e.width/2*e.zoom,mt=e.height/2*e.zoom;Ws.value=1/e.zoom,Object.assign(r,{left:-H,right:H,top:mt,bottom:-mt}),r.updateProjectionMatrix()};a();const o=new Rf(new xt(.54,.58,.67),Math.PI);i.add(o);const l=new Af(new xt(1,.913,.717),.584*Math.PI);l.castShadow=!0,Object.assign(l.shadow.camera,{left:-720,right:720,top:720,bottom:-720,near:10,far:2600}),l.shadow.mapSize.set(3072,3072),l.shadow.bias=-6e-4,i.add(l,l.target);const c=i_().props.filter(H=>{const mt=(H.x-an.x)/430,Xt=(H.z-an.z-10)/215;return!H.kind.startsWith("bld")&&!H.kind.startsWith("turret")&&mt*mt+Xt*Xt>1}),h={props:c.map(H=>({x:H.x,z:H.z,r:n_[H.kind]??10})),pads:[]},[{manifest:u,textures:f},d]=await Promise.all([Ec.load(`${Nc}/stacks`),Ng(Nc,h)]);i.add(d);const g=new Ec(u,f),_={"gunship-body":1,"gunship-duct":2,"airship-hull":1,"airship-duct":4,"airship-bomb":10,"arc-tower":1,"arc-ring":3,"arc-crown":1,"base-vehicle":1,"base-yard":1,"base-crane-low":1,"base-crane-high":1,"base-panel":2,"tank-enemy-hull":3,"tank-enemy-turret":3,"tank-ally-hull":3,"tank-ally-turret":3};for(const H of c)_[H.kind]=(_[H.kind]??0)+1;g.build(_,i);const m=new Dt;for(const H of c)g.get(H.kind).alloc().setMatrix(m.makeRotationY(H.yaw).setPosition(H.x,0,H.z));const p=new Pg(i,e);p.rich=!0,p.addFireLights(i),p.rotors=new $g(g.get("gunship-duct").info.slices),p.rotors.sunYaw=Math.atan2(Qn.x,Qn.z),p.kit=new Qg,i.add(p.rotors.mesh,p.kit.group);const w=new P_;p.audio=w,await w.load();const b=new Tg(1400,{x:620,y:260,z:620});i.add(b.points);const v={lib:g,fx:p,arcs:new l_(p,i),scene:i,time:0,later:()=>{},dusk:0,halos:new u_,ground:new f_(an.x,an.z)};i.add(v.halos.points,v.ground.mesh);const T=new xt(.54,.58,.67),R=T.clone().multiplyScalar(.55);let C=0;const U=new q_(v,an.x,an.z),S={x:an.x,z:an.z};let y=!1,D=0,z=1;w.map=(H,mt)=>{if(!U.grid)return[H,mt];const Xt=U.cells.reduce((A,qt,bt)=>Math.abs(qt.x-H)<Math.abs(U.cells[A].x-H)?bt:A,0);return[w.listener.x+(Xt%2?170:-170),w.listener.z]};function k(H){if(H=U.update(H),U.zoom!==z&&(n=Math.max(1,Math.round(n*U.zoom/z)),z=U.zoom,e.resize(n),a()),C+=(v.dusk-C)*(1-Math.exp(-H*(v.dusk>C?5:1.6))),o.color.copy(T).lerp(R,C),l.intensity=.584*Math.PI*(1-.5*C),e.vignette=.14+.2*C,v.halos.flush(H),v.ground.update(H),!y){const Ot=1-Math.exp(-H*U.look.rate);S.x+=(an.x+U.look.x-S.x)*Ot,S.z+=(an.z+U.look.z-S.z)*Ot}const mt=Math.sin(Zi),Xt=e.width/2*e.zoom,A=e.height/2*e.zoom/mt;S.x=un(S.x,-ke/2+Xt,ke/2-Xt),S.z=un(S.z,-He/2+A,He/2-A),D+=H;const qt=p.shake>.05?Math.round(Math.sin(D*57)*Math.min(3,p.shake*1.3)):0,bt=Math.round(S.x)+qt,Et=Math.round(S.z*mt)/mt;r.position.set(bt,Math.sin(Zi)*1500,Et+Math.cos(Zi)*1500),r.lookAt(bt,0,Et);const it=U.rail?X_(U.rail.keys,v.time-U.rail.t0):null;if(e.zoom!==(it?.[3]??1)&&(e.zoom=it?.[3]??1,a()),it){const[,Ot,ct,Ct,he,te]=it,E=Math.sin(he),x=Math.cos(he),N=Math.sin(te),W=Math.round((Ot*x-ct*E)/Ct)*Ct+qt*Ct,q=Math.round((Ot*E+ct*x)*N/Ct)*Ct/N,V=an.x+W*x+q*E,vt=an.z-W*E+q*x;r.position.set(V+E*Math.cos(te)*1500,N*1500,vt+x*Math.cos(te)*1500),r.lookAt(V,0,vt),S.x=V,S.z=vt}l.position.set(bt+Qn.x*1e3,Qn.y*1e3,Et+Qn.z*1e3),l.target.position.set(bt,0,Et),w.listener={x:bt,z:Et},p.update(H),b.update(H,v.time,bt,Et)}const K=document.getElementById("bar"),X=document.getElementById("caption"),$=document.getElementById("stat"),J=H=>{y=!1,w.stop(),U.play(H)},G=Ia.map(H=>{const mt=document.createElement("button");return mt.innerHTML=`<kbd>${H.key}</kbd>${H.label}`,mt.onclick=()=>{J(H.id),mt.blur()},K.append(mt),mt}),at=H=>{X.textContent!==H&&(X.textContent=H,X.classList.toggle("on",!!H))};addEventListener("keydown",H=>{const mt=Ia.find(Xt=>Xt.key===H.key);mt&&J(mt.id),H.code==="KeyH"&&document.body.classList.toggle("clean"),H.code==="KeyM"&&w.toggle()}),addEventListener("wheel",H=>{n=un(n+(H.deltaY<0?1:-1),1,6),e.resize(n),a()}),addEventListener("resize",()=>{e.resize(),a()});let lt=null;s.addEventListener("pointerdown",H=>lt={x:H.clientX,y:H.clientY}),addEventListener("pointerup",()=>lt=null),addEventListener("pointermove",H=>{lt&&(y=!0,S.x-=(H.clientX-lt.x)/e.scale,S.z-=(H.clientY-lt.y)/e.scale/Math.sin(Zi),lt={x:H.clientX,y:H.clientY})}),document.getElementById("loading").remove();const wt=()=>{const H=Math.random;Math.random=$_,t.info.reset(),e.render(i,r,p.fxScene),Math.random=H},Gt=[d,b.points,v.ground.mesh,p.scorch.mesh,p.tracks.mesh,...[...new Set(c.map(H=>H.kind))].map(H=>g.get(H).mesh)],ie=new xt(1382172),ce=i.background,Zt=(H,mt,Xt)=>{const A=n,qt=.5+.5*U.solo,bt=Math.round(mt*qt/2)*2,Et=Math.round(Xt*qt/2)*2;H.fillStyle="#2a2d36",H.fillRect(0,0,mt,Xt);for(const it of Gt)it.visible=!1;i.background=ie,e.vignette=0,U.cells.forEach((it,Ot)=>{const ct=Ot?mt/2:bt,Ct=Ot?Xt/2:Et,he=Ot%2?bt:0,te=Ot>1?Et:0;if(he>=mt||te>=Xt)return;const E=Math.sin(it.el??Zi),x=Math.cos(it.el??Zi);e.size=[ct,Ct],e.zoom=it.zoom,e.resize(Math.floor(it.scale*Xt/720)),a(),r.position.set(it.x,it.y+E*1500,it.z+x*1500),r.lookAt(it.x,it.y,it.z),l.position.set(it.x+Qn.x*1e3,Qn.y*1e3,it.z+Qn.z*1e3),l.target.position.set(it.x,0,it.z),wt(),H.drawImage(s,Math.round((s.width-ct)/2),Math.round((s.height-Ct)/2),ct,Ct,he,te,ct,Ct)}),e.size=null,e.zoom=1,e.resize(A),a(),i.background=ce;for(const it of Gt)it.visible=!0};if(Ls.get("capture")){let H=0;const mt=innerWidth,Xt=innerHeight,A=document.createElement("canvas"),qt=document.createElement("canvas");A.width=qt.width=mt,A.height=qt.height=Xt;const bt=A.getContext("2d"),Et=qt.getContext("2d");let it=!1;bt.imageSmoothingEnabled=!1,w.log=[],w.logClock=()=>H,window.__cap={show:U,fx:p,audio:w,pipe:e,camera:r,cam:S,world:v,out:A,last:qt,play(Ot){H=0,w.log=[],U.play(Ot)},advance(Ot=1/60){k(Ot),H+=Ot},frame(Ot=1/60){if(k(Ot),H+=Ot,it&&!U.grid&&Et.drawImage(A,0,0),it=U.grid,it)return Zt(bt,mt,Xt);wt(),bt.drawImage(s,0,0,mt,Xt)},async wav(Ot){const ct=await w.renderOffline(w.log??[],Ot),Ct=ct.length,he=ct.getChannelData(0),te=ct.getChannelData(1),E=new DataView(new ArrayBuffer(44+Ct*4)),x=(q,V)=>[...V].forEach((vt,st)=>E.setUint8(q+st,vt.charCodeAt(0)));x(0,"RIFF"),E.setUint32(4,36+Ct*4,!0),x(8,"WAVEfmt "),E.setUint32(16,16,!0),E.setUint16(20,1,!0),E.setUint16(22,2,!0),E.setUint32(24,ct.sampleRate,!0),E.setUint32(28,ct.sampleRate*4,!0),E.setUint16(32,4,!0),E.setUint16(34,16,!0),x(36,"data"),E.setUint32(40,Ct*4,!0);for(let q=0;q<Ct;q++)E.setInt16(44+q*4,Math.max(-1,Math.min(1,he[q]))*32767,!0),E.setInt16(46+q*4,Math.max(-1,Math.min(1,te[q]))*32767,!0);const N=new Uint8Array(E.buffer);let W="";for(let q=0;q<N.length;q+=32768)W+=String.fromCharCode(...N.subarray(q,q+32768));return btoa(W)},get done(){return U.current===null}},document.body.classList.add("clean");return}U.play(Ls.get("play")||"full");const Y=new Pf;let Z=0,pt=0;const It=()=>{const H=Math.min(Y.getDelta(),.05);k(H),wt(),at(U.caption),G.forEach((mt,Xt)=>mt.classList.toggle("on",Ia[Xt].id===U.current)),Z++,pt+=H,pt>.5&&($.textContent=`${Math.round(Z/pt)} FPS`,Z=pt=0),requestAnimationFrame(It)};requestAnimationFrame(It)}K_().catch(s=>{console.error(s);const t=document.getElementById("loading");t&&(t.textContent=Pe("加载失败：","Could not load: ")+s.message)});
