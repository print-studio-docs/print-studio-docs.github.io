const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./editor-page-C7OStgMn.js","./rolldown-runtime-P3Pd_6ND.js","./editor-page-BYQdZh8O.css"])))=>i.map(i=>d[i]);
(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function e(e){let t=Object.create(null);for(let n of e.split(`,`))t[n]=1;return e=>e in t}var t={},n=[],r=()=>{},i=()=>!1,a=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),o=e=>e.startsWith(`onUpdate:`),s=Object.assign,c=(e,t)=>{let n=e.indexOf(t);n>-1&&e.splice(n,1)},l=Object.prototype.hasOwnProperty,u=(e,t)=>l.call(e,t),d=Array.isArray,f=e=>x(e)===`[object Map]`,p=e=>x(e)===`[object Set]`,m=e=>x(e)===`[object Date]`,h=e=>typeof e==`function`,g=e=>typeof e==`string`,_=e=>typeof e==`symbol`,v=e=>typeof e==`object`&&!!e,y=e=>(v(e)||h(e))&&h(e.then)&&h(e.catch),b=Object.prototype.toString,x=e=>b.call(e),S=e=>x(e).slice(8,-1),C=e=>x(e)===`[object Object]`,w=e=>g(e)&&e!==`NaN`&&e[0]!==`-`&&``+parseInt(e,10)===e,ee=e(`,key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted`),te=1e4,ne=e=>{let t=Object.create(null),n=0;return(r=>{let i=t[r];return i===void 0?(++n>te&&(t=Object.create(null),n=1),t[r]=e(r)):i})},re=/-\w/g,T=ne(e=>e.replace(re,e=>e.slice(1).toUpperCase())),ie=/\B([A-Z])/g,E=ne(e=>e.replace(ie,`-$1`).toLowerCase()),ae=ne(e=>e.charAt(0).toUpperCase()+e.slice(1)),oe=ne(e=>e?`on${ae(e)}`:``),D=(e,t)=>!Object.is(e,t),O=(e,...t)=>{for(let n=0;n<e.length;n++)e[n](...t)},se=(e,t,n,r=!1)=>{Object.defineProperty(e,t,{configurable:!0,enumerable:!1,writable:r,value:n})},ce=e=>{let t=parseFloat(e);return isNaN(t)?e:t},le,ue=()=>le||=typeof globalThis<`u`?globalThis:typeof self<`u`?self:typeof window<`u`?window:typeof global<`u`?global:{};function de(e){if(d(e)){let t={};for(let n=0;n<e.length;n++){let r=e[n],i=g(r)?k(r):de(r);if(i)for(let e in i)t[e]=i[e]}return t}if(g(e)||v(e))return e}var fe=/;(?![^(]*\))/g,pe=/:([^]+)/,me=/"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;function k(e){let t={};return e.replace(me,e=>e.startsWith(`/*`)?``:e).split(fe).forEach(e=>{if(e){let n=e.split(pe);n.length>1&&(t[n[0].trim()]=n[1].trim())}}),t}function he(e){let t=``;if(g(e))t=e;else if(d(e))for(let n=0;n<e.length;n++){let r=he(e[n]);r&&(t+=r+` `)}else if(v(e))for(let n in e)e[n]&&(t+=n+` `);return t.trim()}var ge=`itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly`,_e=e(ge);ge+``;function ve(e){return!!e||e===``}function ye(e,t,n){if(e.length!==t.length)return!1;let r=!0;for(let i=0;r&&i<e.length;i++)r=Ce(e[i],t[i],n);return r}function be(e,t,n){if(e.size!==t.size)return!1;let r=Array.from(t),i=new Uint8Array(r.length);for(let t of e){let e=-1;for(let a=0;a<r.length;a++)if(!i[a]&&Ce(t,r[a],n)){e=a;break}if(e<0)return!1;i[e]=1}return!0}function xe(e,t,n){let r=f(e),i=f(t);if(r||i||(r=p(e),i=p(t),r||i))return r&&i?be(e,t,n):!1;if(Object.keys(e).length!==Object.keys(t).length)return!1;for(let r in e){let i=u(e,r),a=u(t,r);if(i&&!a||!i&&a||!Ce(e[r],t[r],n))return!1}return Te(e)===Te(t)}function Se(e,t,n,r){n||=[new Map,new Map];let[i,a]=n;if(i.has(e)||a.has(t))return i.get(e)===t&&a.get(t)===e;i.set(e,t),a.set(t,e);let o=r(e,t,n);return i.delete(e),a.delete(t),o}function Ce(e,t,n){if(e===t)return!0;let r=m(e),i=m(t);return r||i?r&&i?e.getTime()===t.getTime():!1:(r=_(e),i=_(t),r||i?e===t:(r=d(e),i=d(t),r||i?r&&i?Se(e,t,n,ye):!1:(r=v(e),i=v(t),r||i?!r||!i?!1:Se(e,t,n,xe):String(e)===String(t))))}function we(e,t){return e.findIndex(e=>Ce(e,t))}function Te(e){return Object.getPrototypeOf(e)===null&&e[Symbol.toPrimitive]==null&&typeof e.toString!=`function`&&typeof e.valueOf!=`function`?x(e):String(e)}var Ee=e=>!!(e&&e.__v_isRef===!0),De=e=>g(e)?e:e==null?``:d(e)||v(e)&&(e.toString===b||!h(e.toString))?Ee(e)?De(e.value):JSON.stringify(e,Oe,2):String(e),Oe=(e,t)=>Ee(t)?Oe(e,t.value):f(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((e,[t,n],r)=>(e[ke(t,r)+` =>`]=n,e),{})}:p(t)?{[`Set(${t.size})`]:[...t.values()].map(e=>ke(e))}:_(t)?ke(t):v(t)&&!d(t)&&!C(t)?String(t):t,ke=(e,t=``)=>_(e)?`Symbol(${e.description??t})`:e,A,Ae=class{constructor(e=!1){this.detached=e,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!e&&A&&(A.active?(this.parent=A,this.index=(A.scopes||(A.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let e,t;if(this.scopes){let n=this.scopes.slice();for(e=0,t=n.length;e<t;e++)n[e].pause()}for(e=0,t=this.effects.length;e<t;e++)this.effects[e].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let e,t;if(this.scopes){let n=this.scopes.slice();for(e=0,t=n.length;e<t;e++)n[e].resume()}let n=this.effects.slice();for(e=0,t=n.length;e<t;e++)n[e].resume()}}run(e){if(this._active){let t=A;try{return A=this,e()}finally{A=t}}}on(){++this._on===1&&(this.prevScope=A,A=this)}off(){if(this._on>0&&--this._on===0){if(A===this)A=this.prevScope;else{let e=A;for(;e;){if(e.prevScope===this){e.prevScope=this.prevScope;break}e=e.prevScope}}this.prevScope=void 0}}stop(e){if(this._active){this._active=!1;let t,n;for(t=0,n=this.effects.length;t<n;t++)this.effects[t].stop();for(this.effects.length=0,t=0,n=this.cleanups.length;t<n;t++)this.cleanups[t]();if(this.cleanups.length=0,this.scopes){let e=this.scopes.slice();for(t=0,n=e.length;t<n;t++)e[t].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!e){let e=this.parent.scopes.pop();e&&e!==this&&(this.parent.scopes[this.index]=e,e.index=this.index)}this.parent=void 0}}};function je(){return A}function Me(e,t=!1){A&&(A.active?A.cleanups.push(e):e())}var j,Ne=new WeakSet,Pe=class{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,A&&(A.active?A.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,Ne.has(this)&&(Ne.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Re(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Je(this),Ve(this);let e=j,t=M;j=this,M=!0;try{return this.fn()}finally{He(this),j=e,M=t,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)Ge(e);this.deps=this.depsTail=void 0,Je(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?Ne.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){Ue(this)&&this.run()}get dirty(){return Ue(this)}},Fe=0,Ie,Le;function Re(e,t=!1){e.flags|=8,t?(e.next=Le,Le=e):(e.next=Ie,Ie=e)}function ze(){Fe++}function Be(){if(--Fe>0)return;if(Le){let e=Le;for(Le=void 0;e;){let t=e.next;e.next=void 0,e.flags&=-9,e=t}}let e;for(;Ie;){let t=Ie;for(Ie=void 0;t;){let n=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(t){e||=t}t=n}}if(e)throw e}function Ve(e){for(let t=e.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function He(e){let t,n=e.depsTail,r=n;for(;r;){let e=r.prevDep;r.version===-1?(r===n&&(n=e),Ge(r),Ke(r)):t=r,r.dep.activeLink=r.prevActiveLink,r.prevActiveLink=void 0,r=e}e.deps=t,e.depsTail=n}function Ue(e){for(let t=e.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(We(t.dep.computed)||t.dep.version!==t.version))return!0;return!!e._dirty}function We(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===Ye)||(e.globalVersion=Ye,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!Ue(e))))return;e.flags|=2;let t=e.dep,n=j,r=M;j=e,M=!0;try{Ve(e);let n=e.fn(e._value);(t.version===0||D(n,e._value))&&(e.flags|=128,e._value=n,t.version++)}catch(e){throw t.version++,e}finally{j=n,M=r,He(e),e.flags&=-3}}function Ge(e,t=!1){let{dep:n,prevSub:r,nextSub:i}=e;if(r&&(r.nextSub=i,e.prevSub=void 0),i&&(i.prevSub=r,e.nextSub=void 0),n.subs===e&&(n.subs=r,!r&&n.computed)){n.computed.flags&=-5;for(let e=n.computed.deps;e;e=e.nextDep)Ge(e,!0)}!t&&!--n.sc&&n.map&&n.map.delete(n.key)}function Ke(e){let{prevDep:t,nextDep:n}=e;t&&(t.nextDep=n,e.prevDep=void 0),n&&(n.prevDep=t,e.nextDep=void 0)}var M=!0,qe=[];function N(){qe.push(M),M=!1}function P(){let e=qe.pop();M=e===void 0||e}function Je(e){let{cleanup:t}=e;if(e.cleanup=void 0,t){let e=j;j=void 0;try{t()}finally{j=e}}}var Ye=0,Xe=class{constructor(e,t){this.sub=e,this.dep=t,this.version=t.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}},Ze=class{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(e){if(!j||!M||j===this.computed)return;let t=this.activeLink;if(t===void 0||t.sub!==j)t=this.activeLink=new Xe(j,this),j.deps?(t.prevDep=j.depsTail,j.depsTail.nextDep=t,j.depsTail=t):j.deps=j.depsTail=t,Qe(t);else if(t.version===-1&&(t.version=this.version,t.nextDep)){let e=t.nextDep;e.prevDep=t.prevDep,t.prevDep&&(t.prevDep.nextDep=e),t.prevDep=j.depsTail,t.nextDep=void 0,j.depsTail.nextDep=t,j.depsTail=t,j.deps===t&&(j.deps=e)}return t}trigger(e){this.version++,Ye++,this.notify(e)}notify(e){ze();try{for(let e=this.subs;e;e=e.prevSub)e.sub.notify()&&e.sub.dep.notify()}finally{Be()}}};function Qe(e){if(e.dep.sc++,e.sub.flags&4){let t=e.dep.computed;if(t&&!e.dep.subs){t.flags|=20;for(let e=t.deps;e;e=e.nextDep)Qe(e)}let n=e.dep.subs;n!==e&&(e.prevSub=n,n&&(n.nextSub=e)),e.dep.subs=e}}var $e=new WeakMap,et=Symbol(``),tt=Symbol(``),nt=Symbol(``);function F(e,t,n){if(M&&j){let t=$e.get(e);t||$e.set(e,t=new Map);let r=t.get(n);r||(t.set(n,r=new Ze),r.map=t,r.key=n),r.track()}}function rt(e,t,n,r,i,a){let o=$e.get(e);if(!o){Ye++;return}let s=e=>{e&&e.trigger()};if(ze(),t===`clear`)o.forEach(s);else{let i=d(e),a=i&&w(n);if(i&&n===`length`){let e=Number(r);o.forEach((t,n)=>{(n===`length`||n===nt||!_(n)&&n>=e)&&s(t)})}else switch((n!==void 0||o.has(void 0))&&s(o.get(n)),a&&s(o.get(nt)),t){case`add`:i?a&&s(o.get(`length`)):(s(o.get(et)),f(e)&&s(o.get(tt)));break;case`delete`:i||(s(o.get(et)),f(e)&&s(o.get(tt)));break;case`set`:f(e)&&s(o.get(et))}}Be()}function it(e){let t=R(e);return t===e||(F(t,`iterate`,nt),L(e))?t:I(e)?Ht(e)?t.map(e=>Gt(z(e))):t.map(Gt):t.map(z)}function at(e){return F(e=R(e),`iterate`,nt),e}function ot(e,t){return I(e)?Gt(Ht(e)?z(t):t):z(t)}var st={__proto__:null,[Symbol.iterator](){return ct(this,Symbol.iterator,e=>ot(this,e))},concat(...e){return it(this).concat(...e.map(e=>d(e)?it(e):e))},entries(){return ct(this,`entries`,e=>(e[1]=ot(this,e[1]),e))},every(e,t){return dt(this,`every`,e,t,void 0,arguments)},filter(e,t){return dt(this,`filter`,e,t,e=>e.map(e=>ot(this,e)),arguments)},find(e,t){return dt(this,`find`,e,t,e=>ot(this,e),arguments)},findIndex(e,t){return dt(this,`findIndex`,e,t,void 0,arguments)},findLast(e,t){return dt(this,`findLast`,e,t,e=>ot(this,e),arguments)},findLastIndex(e,t){return dt(this,`findLastIndex`,e,t,void 0,arguments)},forEach(e,t){return dt(this,`forEach`,e,t,void 0,arguments)},includes(...e){return pt(this,`includes`,e)},indexOf(...e){return pt(this,`indexOf`,e)},join(e){return it(this).join(e)},lastIndexOf(...e){return pt(this,`lastIndexOf`,e)},map(e,t){return dt(this,`map`,e,t,void 0,arguments)},pop(){return mt(this,`pop`)},push(...e){return mt(this,`push`,e)},reduce(e,...t){return ft(this,`reduce`,e,t)},reduceRight(e,...t){return ft(this,`reduceRight`,e,t)},shift(){return mt(this,`shift`)},some(e,t){return dt(this,`some`,e,t,void 0,arguments)},splice(...e){return mt(this,`splice`,e)},toReversed(){return it(this).toReversed()},toSorted(e){return it(this).toSorted(e)},toSpliced(...e){return it(this).toSpliced(...e)},unshift(...e){return mt(this,`unshift`,e)},values(){return ct(this,`values`,e=>ot(this,e))}};function ct(e,t,n){let r=at(e),i=r[t],a=i.call(r);if(r!==e&&!L(e)){if(a[Symbol.toStringTag]===`Array Iterator`){let e=Object.create(Object.getPrototypeOf(a));return e.next=()=>lt(a.next(),n),i!==ut[t]&&Object.defineProperties(e,{return:{get(){let e=a.return;return typeof e==`function`?e.bind(a):e}},throw:{get(){let e=a.throw;return typeof e==`function`?e.bind(a):e}}}),e}a._next=a.next,a.next=()=>lt(a._next(),n)}return a}function lt(e,t){return e.done||(e.value=t(e.value)),e}var ut=Array.prototype;function dt(e,t,n,r,i,a){let o=at(e),s=o!==e&&!L(e),c=o[t];if(c!==ut[t]){let t=c.apply(e,a);return s?z(t):t}let l=n;o!==e&&(s?l=function(t,r){return n.call(this,ot(e,t),r,e)}:n.length>2&&(l=function(t,r){return n.call(this,t,r,e)}));let u=c.call(o,l,r);return s&&i?i(u):u}function ft(e,t,n,r){let i=at(e),a=i!==e&&!L(e),o=n,s=!1;i!==e&&(a?(s=r.length===0,o=function(t,r,i){return s&&(s=!1,t=ot(e,t)),n.call(this,t,ot(e,r),i,e)}):n.length>3&&(o=function(t,r,i){return n.call(this,t,r,i,e)}));let c=i[t](o,...r);return s?ot(e,c):c}function pt(e,t,n){let r=R(e);F(r,`iterate`,nt);let i=r[t](...n);return(i===-1||i===!1)&&Ut(n[0])?(n[0]=R(n[0]),r[t](...n)):i}function mt(e,t,n=[]){N(),ze();let r=R(e)[t].apply(e,n);return Be(),P(),r}var ht=e(`__proto__,__v_isRef,__isVue`),gt=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!==`arguments`&&e!==`caller`).map(e=>Symbol[e]).filter(_));function _t(e){_(e)||(e=String(e));let t=R(this);return F(t,`has`,e),t.hasOwnProperty(e)}var vt=class{constructor(e=!1,t=!1){this._isReadonly=e,this._isShallow=t}get(e,t,n){if(t===`__v_skip`)return e.__v_skip;let r=this._isReadonly,i=this._isShallow;if(t===`__v_isReactive`)return!r;if(t===`__v_isReadonly`)return r;if(t===`__v_isShallow`)return i;if(t===`__v_raw`)return n===(r?i?It:Ft:i?Pt:Nt).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(n)?e:void 0;let a=d(e);if(!r){let e;if(a&&(e=st[t]))return e;if(t===`hasOwnProperty`)return _t}let o=Reflect.get(e,t,B(e)?e:n);if((_(t)?gt.has(t):ht(t))||(r||F(e,`get`,t),i))return o;if(B(o)){let e=a&&w(t)?o:o.value;return r&&v(e)?Bt(e):e}return v(o)?r?Bt(o):Rt(o):o}},yt=class extends vt{constructor(e=!1){super(!1,e)}set(e,t,n,r){let i=e[t],a=d(e)&&w(t);if(!this._isShallow){let e=I(i);if(!L(n)&&!I(n)&&(i=R(i),n=R(n)),!a&&B(i)&&!B(n))return e||(i.value=n),!0}let o=a?Number(t)<e.length:u(e,t),s=Reflect.set(e,t,n,B(e)?e:r);return e===R(r)&&s&&(o?D(n,i)&&rt(e,`set`,t,n,i):rt(e,`add`,t,n)),s}deleteProperty(e,t){let n=u(e,t),r=e[t],i=Reflect.deleteProperty(e,t);return i&&n&&rt(e,`delete`,t,void 0,r),i}has(e,t){let n=Reflect.has(e,t);return _(t)&&gt.has(t)||F(e,`has`,t),n}ownKeys(e){return F(e,`iterate`,d(e)?`length`:et),Reflect.ownKeys(e)}},bt=class extends vt{constructor(e=!1){super(!0,e)}set(e,t){return!0}deleteProperty(e,t){return!0}},xt=new yt,St=new bt,Ct=new yt(!0),wt=e=>e,Tt=e=>Reflect.getPrototypeOf(e);function Et(e,t,n){return function(...r){let i=this.__v_raw,a=R(i),o=f(a),c=e===`entries`||e===Symbol.iterator&&o,l=e===`keys`&&o,u=i[e](...r),d=n?wt:t?Gt:z;return!t&&F(a,`iterate`,l?tt:et),s(Object.create(u),{next(){let{value:e,done:t}=u.next();return t?{value:e,done:t}:{value:c?[d(e[0]),d(e[1])]:d(e),done:t}}})}}function Dt(e){return function(...t){return e===`delete`?!1:e===`clear`?void 0:this}}function Ot(e,t){let n={get(n){let r=this.__v_raw,i=R(r),a=R(n);e||(D(n,a)&&F(i,`get`,n),F(i,`get`,a));let{has:o}=Tt(i),s=t?wt:e?Gt:z;if(o.call(i,n))return s(r.get(n));if(o.call(i,a))return s(r.get(a));r!==i&&r.get(n)},get size(){let t=this.__v_raw;return!e&&F(R(t),`iterate`,et),t.size},has(t){let n=this.__v_raw,r=R(n),i=R(t);return e||(D(t,i)&&F(r,`has`,t),F(r,`has`,i)),t===i?n.has(t):n.has(t)||n.has(i)},forEach(n,r){let i=this,a=i.__v_raw,o=R(a),s=t?wt:e?Gt:z;return!e&&F(o,`iterate`,et),a.forEach((e,t)=>n.call(r,s(e),s(t),i))}};return s(n,e?{add:Dt(`add`),set:Dt(`set`),delete:Dt(`delete`),clear:Dt(`clear`)}:{add(e){let n=R(this),r=Tt(n),i=R(e),a=!t&&!L(e)&&!I(e)?i:e;return r.has.call(n,a)||D(e,a)&&r.has.call(n,e)||D(i,a)&&r.has.call(n,i)||(n.add(a),rt(n,`add`,a,a)),this},set(e,n){t||L(n)||I(n)||(n=R(n));let r=R(this),{has:i,get:a}=Tt(r),o=i.call(r,e);o||=(e=R(e),i.call(r,e));let s=a.call(r,e);return r.set(e,n),o?D(n,s)&&rt(r,`set`,e,n,s):rt(r,`add`,e,n),this},delete(e){let t=R(this),{has:n,get:r}=Tt(t),i=n.call(t,e);i||=(e=R(e),n.call(t,e));let a=r?r.call(t,e):void 0,o=t.delete(e);return i&&rt(t,`delete`,e,void 0,a),o},clear(){let e=R(this),t=e.size!==0,n=e.clear();return t&&rt(e,`clear`,void 0,void 0,void 0),n}}),[`keys`,`values`,`entries`,Symbol.iterator].forEach(r=>{n[r]=Et(r,e,t)}),n}function kt(e,t){let n=Ot(e,t);return(r,i,a)=>i===`__v_isReactive`?!e:i===`__v_isReadonly`?e:i===`__v_isShallow`?t:i===`__v_raw`?r:Reflect.get(u(n,i)&&i in r?n:r,i,a)}var At={get:kt(!1,!1)},jt={get:kt(!1,!0)},Mt={get:kt(!0,!1)},Nt=new WeakMap,Pt=new WeakMap,Ft=new WeakMap,It=new WeakMap;function Lt(e){switch(e){case`Object`:case`Array`:return 1;case`Map`:case`Set`:case`WeakMap`:case`WeakSet`:return 2;default:return 0}}function Rt(e){return I(e)?e:Vt(e,!1,xt,At,Nt)}function zt(e){return Vt(e,!1,Ct,jt,Pt)}function Bt(e){return Vt(e,!0,St,Mt,Ft)}function Vt(e,t,n,r,i){if(!v(e)||e.__v_raw&&!(t&&e.__v_isReactive)||e.__v_skip||!Object.isExtensible(e))return e;let a=i.get(e);if(a)return a;let o=Lt(S(e));if(o===0)return e;let s=new Proxy(e,o===2?r:n);return i.set(e,s),s}function Ht(e){return I(e)?Ht(e.__v_raw):!!(e&&e.__v_isReactive)}function I(e){return!!(e&&e.__v_isReadonly)}function L(e){return!!(e&&e.__v_isShallow)}function Ut(e){return e?!!e.__v_raw:!1}function R(e){let t=e&&e.__v_raw;return t?R(t):e}function Wt(e){return!u(e,`__v_skip`)&&Object.isExtensible(e)&&se(e,`__v_skip`,!0),e}var z=e=>v(e)?Rt(e):e,Gt=e=>v(e)?Bt(e):e;function B(e){return e?e.__v_isRef===!0:!1}function Kt(e){return qt(e,!1)}function qt(e,t){return B(e)?e:new Jt(e,t)}var Jt=class{constructor(e,t){this.dep=new Ze,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=t?e:R(e),this._value=t?e:z(e),this.__v_isShallow=t}get value(){return this.dep.track(),this._value}set value(e){let t=this._rawValue,n=this.__v_isShallow||L(e)||I(e);e=n?e:R(e),D(e,t)&&(this._rawValue=e,this._value=n?e:z(e),this.dep.trigger())}};function Yt(e){return B(e)?e.value:e}var Xt={get:(e,t,n)=>t===`__v_raw`?e:Yt(Reflect.get(e,t,n)),set:(e,t,n,r)=>{let i=e[t];return B(i)&&!B(n)?(i.value=n,!0):Reflect.set(e,t,n,r)}};function Zt(e){return Ht(e)?e:new Proxy(e,Xt)}var Qt=class{constructor(e,t,n){this.fn=e,this.setter=t,this._value=void 0,this.dep=new Ze(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=Ye-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!t,this.isSSR=n}notify(){if(this.flags|=16,!(this.flags&8)&&j!==this)return Re(this,!0),!0}get value(){let e=this.dep.track();return We(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e)}};function $t(e,t,n=!1){let r,i;return h(e)?r=e:(r=e.get,i=e.set),new Qt(r,i,n)}var en={},tn=new WeakMap,nn=void 0;function rn(e,t=!1,n=nn){if(n){let t=tn.get(n);t||tn.set(n,t=[]),t.push(e)}}function an(e,n,i=t){let{immediate:a,deep:o,once:s,scheduler:l,augmentJob:u,call:f}=i,p=e=>o?e:L(e)||o===!1||o===0?on(e,1):on(e),m,g,_,v,y=!1,b=!1;if(B(e)?(g=()=>e.value,y=L(e)):Ht(e)?(g=()=>p(e),y=!0):d(e)?(b=!0,y=e.some(e=>Ht(e)||L(e)),g=()=>e.map(e=>{if(B(e))return e.value;if(Ht(e))return p(e);if(h(e))return f?f(e,2):e()})):g=h(e)?n?f?()=>f(e,2):e:()=>{if(_){N();try{_()}finally{P()}}let t=nn;nn=m;try{return f?f(e,3,[v]):e(v)}finally{nn=t}}:r,n&&o){let e=g,t=o===!0?1/0:o;g=()=>on(e(),t)}let x=je(),S=()=>{m.stop(),x&&x.active&&c(x.effects,m)};if(s&&n){let e=n;n=(...t)=>{try{return e(...t)}finally{S()}}}let C=b?Array(e.length).fill(en):en,w=e=>{if(m.flags&1&&(m.dirty||e)){if(n){let t=m.run();if(e||o||y||(b?t.some((e,t)=>D(e,C[t])):D(t,C))){let e=nn;N();try{_&&_(),nn=m;let e=[t,C===en?void 0:b&&C[0]===en?[]:C,v];C=t,f?f(n,3,e):n(...e)}finally{nn=e,P()}}}else m.run()}};return u&&u(w),m=new Pe(g),m.scheduler=l?()=>l(w,!1):w,v=e=>rn(e,!1,m),_=m.onStop=()=>{let e=tn.get(m);if(e){if(f)f(e,4);else for(let t of e)t();tn.delete(m)}},n?a?w(!0):C=m.run():l?l(w.bind(null,!0),!0):m.run(),S.pause=m.pause.bind(m),S.resume=m.resume.bind(m),S.stop=S,S}function on(e,t=1/0,n){if(t<=0||!v(e)||e.__v_skip||(n||=new Map,(n.get(e)||0)>=t))return e;if(n.set(e,t),t--,B(e))on(e.value,t,n);else if(d(e))for(let r=0;r<e.length;r++)on(e[r],t,n);else if(p(e)||f(e))e.forEach(e=>{on(e,t,n)});else if(C(e)){for(let r in e)on(e[r],t,n);for(let r of Object.getOwnPropertySymbols(e))Object.prototype.propertyIsEnumerable.call(e,r)&&on(e[r],t,n)}return e}function sn(e,t,n,r){try{return r?e(...r):e()}catch(e){cn(e,t,n)}}function V(e,t,n,r){if(h(e)){let i=sn(e,t,n,r);return i&&y(i)&&i.catch(e=>{cn(e,t,n,void 0,!0)}),i}if(d(e)){let i=[];for(let a=0;a<e.length;a++)i.push(V(e[a],t,n,r));return i}}function cn(e,n,r,i=!0,a=!1){let o=n?n.vnode:null,{errorHandler:s,throwUnhandledErrorInProduction:c}=n&&n.appContext.config||t;if(n){let t=n.parent,i=n.proxy,o=`https://vuejs.org/error-reference/#runtime-${r}`;for(;t;){let n=t.ec;if(n&&!t.isUnmounted&&(!a||t.scope.active)){for(let t=0;t<n.length;t++)if(n[t](e,i,o)===!1)return}t=t.parent}if(s){N(),sn(s,null,10,[e,i,o]),P();return}}ln(e,r,o,i,c)}function ln(e,t,n,r=!0,i=!1){if(i)throw e;console.error(e)}var H=[],U=-1,W=[],un=null,dn=0,fn=Promise.resolve(),pn=null;function mn(e){let t=pn||fn;return e?t.then(this?e.bind(this):e):t}function hn(e){let t=U+1,n=H.length;for(;t<n;){let r=t+n>>>1,i=H[r],a=Cn(i);a<e||a===e&&i.flags&2?t=r+1:n=r}return t}function gn(e){if(!(e.flags&1)){let t=Cn(e),n=H[H.length-1];!n||!(e.flags&2)&&t>=Cn(n)?H.push(e):H.splice(hn(t),0,e),e.flags|=1,_n()}}function _n(){pn||=fn.then(wn)}function vn(e){if(!d(e))un&&e.id===-1?un.splice(dn+1,0,e):e.flags&1||(W.push(e),e.flags|=1);else for(let t=0;t<e.length;t++)W.push(e[t]);_n()}function yn(e,t,n,r=U+1){for(;r<H.length;r++){let n=H[r];if(n&&n.flags&2){if(e&&n.id!==e.uid||t!==void 0&&!(n.id>=t))continue;H.splice(r,1),r=e?r-1:U,n.flags&4&&(n.flags&=-2),n(),n.flags&4||(n.flags&=-2)}}}function bn(e,t,n=0){if(W.length){let e=W,r=0;if(t){e=[];for(let i=0;i<W.length;i++){let a=W[i];(a.i===void 0?t.has(a):!a.i||a.i.uid<n)?W[r++]=a:e.push(a)}}let i=[...new Set(e)].sort((e,t)=>Cn(e)-Cn(t));if(W.length=r,un){for(let e=0;e<i.length;e++)un.push(i[e]);return}for(un=i,dn=0;dn<un.length;dn++){let e=un[dn];e.flags&4&&(e.flags&=-2),e.flags&8||e(),e.flags&=-2}un=null,dn=0}}var xn=!1;function Sn(e,t){if(xn){e();return}let n=t===void 0?void 0:new Set(W);e(),xn=!0;try{yn(void 0,t),bn(void 0,n,t)}finally{xn=!1}}var Cn=e=>e.id==null?e.flags&2?-1:1/0:e.id;function wn(e){try{for(U=0;U<H.length;U++){let e=H[U];e&&!(e.flags&8)&&(e.flags&4&&(e.flags&=-2),sn(e,e.i,e.i?15:14),e.flags&4||(e.flags&=-2))}}finally{for(;U<H.length;U++){let e=H[U];e&&(e.flags&=-2)}U=-1,H.length=0,bn(e),pn=null,(H.length||W.length)&&wn(e)}}var G=null,Tn=null;function En(e){let t=G;return G=e,Tn=e&&e.type.__scopeId||null,t}function Dn(e,t=G,n){if(!t||e._n)return e;let r=(...n)=>{r._d&&Bi(-1);let i=En(t),a=Ii.length,o;try{o=e(...n)}finally{for(let e=Ii.length;e>a;e--)Ri();En(i),r._d&&Bi(1)}return o};return r._n=!0,r._c=!0,r._d=!0,r}function On(e,n){if(G===null)return e;let r=Sa(G),i=e.dirs||=[];for(let e=0;e<n.length;e++){let[a,o,s,c=t]=n[e];a&&(h(a)&&(a={mounted:a,updated:a}),a.deep&&on(o),i.push({dir:a,instance:r,value:o,oldValue:void 0,arg:s,modifiers:c}))}return e}function kn(e,t,n,r){let i=e;if(r===`beforeMount`)e._mount=e;else if(r===`beforeUpdate`){let n=t&&t._mount;n&&(n._latest=e,e._mount=n)}else if(r===`mounted`){let t=e._latest;e._mount=e._latest=void 0,t&&(i=t,t._mount=void 0)}let a=i.dirs,o=t&&t.dirs;for(let c=0;c<a.length;c++){let l=a[c];o?l.oldValue=o[c].value:r===`mounted`&&l.oldValue!==void 0&&(l=s({},l,{oldValue:void 0}));let u=l.dir[r];u&&(N(),V(u,n,8,[e.el,l,i,t]),P())}}function An(e,t){if($){let n=$.provides,r=$.parent&&$.parent.provides;r===n&&(n=$.provides=Object.create(r)),n[e]=t}}function jn(e,t,n=!1){let r=ca();if(r||Ur){let i=Ur?Ur._context.provides:r?r.parent==null||r.ce?r.vnode.appContext&&r.vnode.appContext.provides:r.parent.provides:void 0;if(i&&e in i)return i[e];if(arguments.length>1)return n&&h(t)?t.call(r&&r.proxy):t}}var Mn=Symbol.for(`v-scx`),Nn=()=>jn(Mn);function Pn(e,t,n){return Fn(e,t,n)}function Fn(e,n,i=t){let{immediate:a,deep:o,flush:c,once:l}=i,u=s({},i),d=n&&a||!n&&c!==`post`,f;if(ma){if(c===`sync`){let e=Nn();f=e.__watcherHandles||=[]}else if(!d){let e=()=>{};return e.stop=r,e.resume=r,e.pause=r,e}}let p=$;u.call=(e,t,n)=>V(e,p,t,n);let m=!1;c===`post`?u.scheduler=e=>{e.i=p,q(e,p&&p.suspense)}:c!==`sync`&&(m=!0,u.scheduler=(e,t)=>{t?e():gn(e)}),u.augmentJob=e=>{n&&(e.flags|=4),m&&(e.flags|=2,p&&(e.id=p.uid,e.i=p))};let h=an(e,n,u);return ma&&(f?f.push(h):d&&h()),h}function In(e,t,n){let r=this.proxy,i=g(e)?e.includes(`.`)?Ln(r,e):()=>r[e]:e.bind(r,r),a;h(t)?a=t:(a=t.handler,n=t);let o=da(this),s=Fn(i,a.bind(r),n);return o(),s}function Ln(e,t){let n=t.split(`.`);return()=>{let t=e;for(let e=0;e<n.length&&t;e++)t=t[n[e]];return t}}var Rn=Symbol(`_vte`),zn=e=>e.__isTeleport,Bn=Symbol(`_leaveCb`);function Vn(e){let t=e[0];if(e.length>1){for(let n of e)if(n.type!==Y){t=n;break}}return t}function Hn(e){if(!nr(e))return zn(e.type)&&e.children?Vn(e.children):e;if(e.component)return e.component.subTree;let{shapeFlag:t,children:n}=e;if(n){if(t&16)return n[0];if(t&32&&h(n.default))return n.default()}}function Un(e,t){if(e.shapeFlag&6&&e.component){e.transition=t;let n=e.component.subTree;Un(zn(n.type)&&Hn(n)||n,t)}else if(e.shapeFlag&128){let n=e.suspense;if(n){let e=n.isHydrating?n.pendingBranch:n.activeBranch;e&&Un(e,t.clone(e))}else e.ssContent.transition=t.clone(e.ssContent),e.ssFallback.transition=t.clone(e.ssFallback)}else if(e.transition=t,e.type===J&&d(e.children)){let n=Xr(e.children,!1);n&&Un(n,t)}}function Wn(e){if(e.component)return Wn(e.component.subTree);if(e.type===J){let t=d(e.children)&&Xr(e.children,!1);return t?Wn(t):void 0}if(e.type!==Y)return e}function Gn(e,t){return h(e)?s({name:e.name},t,{setup:e}):e}function Kn(e){e.ids=[e.ids[0]+e.ids[2]+++`-`,0,0]}function qn(e,t){let n;return!!((n=Object.getOwnPropertyDescriptor(e,t))&&!n.configurable)}var Jn=new WeakMap;function Yn(e,n,r,a,o=!1){if(d(e)){e.forEach((e,t)=>Yn(e,n&&(d(n)?n[t]:n),r,a,o));return}if($n(a)&&!o){a.shapeFlag&512&&a.type.__asyncResolved&&a.component.subTree.component&&Yn(e,n,r,a.component.subTree);return}let s=a.shapeFlag&4?Sa(a.component):a.el,l=o?null:s,{i:f,r:p}=e,m=n&&n.r,_=f.refs===t?f.refs={}:f.refs,v=f.setupState,y=R(v),b=v===t?i:e=>!qn(_,e)&&u(y,e),x=(e,t)=>!(t&&qn(_,t));if(m!=null&&m!==p){if(Xn(n),g(m))_[m]=null,b(m)&&(v[m]=null);else if(B(m)){let e=n;x(m,e.k)&&(m.value=null),e.k&&(_[e.k]=null)}}if(h(p))sn(p,f,12,[l,_]);else{let t=g(p),n=B(p);if(t||n){let i=()=>{if(e.f){let n=t?b(p)?v[p]:_[p]:x(p)||!e.k?p.value:_[e.k];if(o)d(n)&&c(n,s);else if(d(n))n.includes(s)||n.push(s);else if(t)_[p]=[s],b(p)&&(v[p]=_[p]);else{let t=[s];x(p,e.k)&&(p.value=t),e.k&&(_[e.k]=t)}}else t?(_[p]=l,b(p)&&(v[p]=l)):n&&(x(p,e.k)&&(p.value=l),e.k&&(_[e.k]=l))};if(l){let t=()=>{i(),Jn.delete(e)};t.id=-1,Jn.set(e,t),q(t,r)}else Xn(e),i()}}}function Xn(e){let t=Jn.get(e);t&&(t.flags|=8,Jn.delete(e))}var Zn=e=>e.nodeType===8;ue().requestIdleCallback,ue().cancelIdleCallback;function Qn(e,t){if(Zn(e)&&e.data===`[`){let n=1,r=e.nextSibling;for(;r;){if(r.nodeType===1){if(t(r)===!1)break}else if(Zn(r)){if(r.data===`]`){if(--n===0)break}else r.data===`[`&&n++}r=r.nextSibling}}else t(e)}var $n=e=>!!e.type.__asyncLoader;function er(e){h(e)&&(e={loader:e});let{loader:t,loadingComponent:n,errorComponent:r,delay:i=200,hydrate:a,timeout:o,suspensible:s=!0,onError:c}=e,l=null,u,d=0,f=()=>(d++,l=null,p()),p=()=>{let e;return l||(e=l=t().catch(e=>{if(e=e instanceof Error?e:Error(String(e)),c)return new Promise((t,n)=>{c(e,()=>t(f()),()=>n(e),d+1)});throw e}).then(t=>e!==l&&l?l:(t&&(t.__esModule||t[Symbol.toStringTag]===`Module`)&&(t=t.default),u=t,t)))};return Gn({name:`AsyncComponentWrapper`,__asyncLoader:p,__asyncHydrate(e,t,n){let r=e.isConnected,i=!1;(t.bu||=[]).push(()=>i=!0);let o=()=>{i||!e.parentNode||r&&!e.isConnected||n()},s=a?()=>{let n=a(o,t=>Qn(e,t));n&&(t.bum||=[]).push(n)}:o;u?s():p().then(()=>!t.isUnmounted&&s())},get __asyncResolved(){return u},setup(){let e=$;if(Kn(e),u)return()=>tr(u,e);let t=t=>{l=null,cn(t,e,13,!r,!0)};if(s&&e.suspense||ma)return p().then(t=>()=>tr(t,e)).catch(e=>(t(e),()=>r?Z(r,{error:e}):null));let a=Kt(!1),c=Kt(),d=Kt(!!i),f,m;return Me(()=>{f!=null&&clearTimeout(f),m!=null&&clearTimeout(m)}),i&&(m=setTimeout(()=>{e.isUnmounted||(d.value=!1)},i)),o!=null&&(f=setTimeout(()=>{if(!e.isUnmounted&&!a.value&&!c.value){let e=Error(`Async component timed out after ${o}ms.`);t(e),c.value=e}},o)),p().then(()=>{e.isUnmounted||(a.value=!0,e.parent&&nr(e.parent.vnode)&&e.parent.update())}).catch(n=>{e.isUnmounted?l=null:(t(n),c.value=n)}),()=>{if(a.value&&u)return tr(u,e);if(c.value&&r)return Z(r,{error:c.value});if(n&&!d.value)return tr(n,e)}}})}function tr(e,t){let{ref:n,props:r,children:i,ce:a}=t.vnode,o=Z(e,r,i);return o.ref=n,o.ce=a,delete t.vnode.ce,o}var nr=e=>e.type.__isKeepAlive;function rr(e,t){ar(e,`a`,t)}function ir(e,t){ar(e,`da`,t)}function ar(e,t,n=$){let r=e.__wdc||=()=>{let t=n;for(;t;){if(t.isDeactivated)return;t=t.parent}return e()};if(sr(t,r,n),n){let e=n.parent;for(;e&&e.parent;)nr(e.parent.vnode)&&or(r,t,n,e),e=e.parent}}function or(e,t,n,r){let i=sr(t,e,r,!0),a=sr(`um`,()=>c(r[t],i),n);a.flags=16}function sr(e,t,n=$,r=!1){if(n){let i=n[e]||(n[e]=[]),a=t.__weh||=(...r)=>{N();let i=da(n),a=V(t,n,e,r);return i(),P(),a};return r?i.unshift(a):i.push(a),a}}var cr=e=>(t,n=$)=>{ma&&e!==`sp`||sr(e,(...e)=>t(...e),n)},lr=cr(`bm`),ur=cr(`m`),dr=cr(`bu`),fr=cr(`u`),pr=cr(`bum`),mr=cr(`um`),hr=cr(`sp`),gr=cr(`rtg`),_r=cr(`rtc`);function vr(e,t=$){sr(`ec`,e,t)}var yr=Symbol.for(`v-ndc`);function br(e,t,n,r){let i,a=n&&n[r],o=d(e);if(o||g(e)){let n=o&&Ht(e),r=!1,s=!1;n&&(r=!L(e),s=I(e),e=at(e)),i=Array(e.length);for(let n=0,o=e.length;n<o;n++)i[n]=t(r?s?Gt(z(e[n])):z(e[n]):e[n],n,void 0,a&&a[n])}else if(typeof e==`number`){if(!Number.isInteger(e)||e<0)i=[];else{i=Array(e);for(let n=0;n<e;n++)i[n]=t(n+1,n,void 0,a&&a[n])}}else if(v(e)){if(e[Symbol.iterator])i=Array.from(e,(e,n)=>t(e,n,void 0,a&&a[n]));else{let n=Object.keys(e);i=Array(n.length);for(let r=0,o=n.length;r<o;r++){let o=n[r];i[r]=t(e[o],o,r,a&&a[r])}}}else i=[];return n&&(n[r]=i),i}var xr=e=>e?pa(e)?Sa(e):xr(e.parent):null,Sr=s(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>xr(e.parent),$root:e=>xr(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>jr(e),$forceUpdate:e=>e.f||=()=>{gn(e.update)},$nextTick:e=>e.n||=mn.bind(e.proxy),$watch:e=>In.bind(e)}),Cr=(e,n)=>e!==t&&!e.__isScriptSetup&&u(e,n),wr={get({_:e},n){if(n===`__v_skip`)return!0;let{ctx:r,setupState:i,data:a,props:o,accessCache:s,type:c,appContext:l}=e;if(n[0]!==`$`){let e=s[n];if(e!==void 0)switch(e){case 1:return i[n];case 2:return a[n];case 4:return r[n];case 3:return o[n]}else if(Cr(i,n))return s[n]=1,i[n];else if(a!==t&&u(a,n))return s[n]=2,a[n];else if(u(o,n))return s[n]=3,o[n];else if(r!==t&&u(r,n))return s[n]=4,r[n];else Er&&(s[n]=0)}let d=Sr[n],f,p;if(d)return n===`$attrs`&&F(e.attrs,`get`,``),d(e);if((f=c.__cssModules)&&(f=f[n]))return f;if(r!==t&&u(r,n))return s[n]=4,r[n];if(p=l.config.globalProperties,u(p,n))return p[n]},set({_:e},n,r){let{data:i,setupState:a,ctx:o}=e;return Cr(a,n)?(a[n]=r,!0):i!==t&&u(i,n)?(i[n]=r,!0):u(e.props,n)||n[0]===`$`&&n.slice(1)in e?!1:(o[n]=r,!0)},has({_:{data:e,setupState:n,accessCache:r,ctx:i,appContext:a,props:o,type:s}},c){let l;return!!(r[c]||e!==t&&c[0]!==`$`&&u(e,c)||Cr(n,c)||u(o,c)||u(i,c)||u(Sr,c)||u(a.config.globalProperties,c)||(l=s.__cssModules)&&l[c])},defineProperty(e,t,n){return n.get==null?u(n,`value`)&&this.set(e,t,n.value,null):e._.accessCache[t]=0,Reflect.defineProperty(e,t,n)}};function Tr(e){return d(e)?e.reduce((e,t)=>(e[t]=null,e),{}):e}var Er=!0;function Dr(e){let t=jr(e),n=e.proxy,i=e.ctx;Er=!1,t.beforeCreate&&kr(t.beforeCreate,e,`bc`);let{data:a,computed:o,methods:s,watch:c,provide:l,inject:u,created:f,beforeMount:p,mounted:m,beforeUpdate:g,updated:_,activated:y,deactivated:b,beforeDestroy:x,beforeUnmount:S,destroyed:C,unmounted:w,render:ee,renderTracked:te,renderTriggered:ne,errorCaptured:re,serverPrefetch:T,expose:ie,inheritAttrs:E,components:ae,directives:oe,filters:D}=t;if(u&&Or(u,i,null),s)for(let e in s){let t=s[e];h(t)&&(i[e]=t.bind(n))}if(a){let t=a.call(n,n);v(t)&&(e.data=Rt(t))}if(Er=!0,o)for(let e in o){let t=o[e],a=wa({get:h(t)?t.bind(n,n):h(t.get)?t.get.bind(n,n):r,set:!h(t)&&h(t.set)?t.set.bind(n):r});Object.defineProperty(i,e,{enumerable:!0,configurable:!0,get:()=>a.value,set:e=>a.value=e})}if(c)for(let e in c)Ar(c[e],i,n,e);if(l){let e=h(l)?l.call(n):l;Reflect.ownKeys(e).forEach(t=>{An(t,e[t])})}f&&kr(f,e,`c`);function O(e,t){d(t)?t.forEach(t=>e(t.bind(n))):t&&e(t.bind(n))}if(O(lr,p),O(ur,m),O(dr,g),O(fr,_),O(rr,y),O(ir,b),O(vr,re),O(_r,te),O(gr,ne),O(pr,S),O(mr,w),O(hr,T),d(ie)){if(ie.length){let t=e.exposed||={};ie.forEach(e=>{Object.defineProperty(t,e,{get:()=>n[e],set:t=>n[e]=t,enumerable:!0})})}else e.exposed||={}}ee&&e.render===r&&(e.render=ee),E!=null&&(e.inheritAttrs=E),ae&&(e.components=ae),oe&&(e.directives=oe),T&&Kn(e)}function Or(e,t,n=r){d(e)&&(e=Ir(e));for(let n in e){let r=e[n],i;i=v(r)?`default`in r?jn(r.from||n,r.default,!0):jn(r.from||n):jn(r),B(i)?Object.defineProperty(t,n,{enumerable:!0,configurable:!0,get:()=>i.value,set:e=>i.value=e}):t[n]=i}}function kr(e,t,n){V(d(e)?e.map(e=>e.bind(t.proxy)):e.bind(t.proxy),t,n)}function Ar(e,t,n,r){let i=r.includes(`.`)?Ln(n,r):()=>n[r];if(g(e)){let n=t[e];h(n)&&Pn(i,n)}else if(h(e))Pn(i,e.bind(n));else if(v(e)){if(d(e))e.forEach(e=>Ar(e,t,n,r));else{let r=h(e.handler)?e.handler.bind(n):t[e.handler];h(r)&&Pn(i,r,e)}}}function jr(e){let t=e.type,{mixins:n,extends:r}=t,{mixins:i,optionsCache:a,config:{optionMergeStrategies:o}}=e.appContext,s=a.get(t),c;return s?c=s:!i.length&&!n&&!r?c=t:(c={},i.length&&i.forEach(e=>Mr(c,e,o,!0)),Mr(c,t,o)),v(t)&&a.set(t,c),c}function Mr(e,t,n,r=!1){let{mixins:i,extends:a}=t;a&&Mr(e,a,n,!0),i&&i.forEach(t=>Mr(e,t,n,!0));for(let i in t)if(!(r&&i===`expose`)){let r=Nr[i]||n&&n[i];e[i]=r?r(e[i],t[i]):t[i]}return e}var Nr={data:Pr,props:Rr,emits:Rr,methods:Lr,computed:Lr,beforeCreate:K,created:K,beforeMount:K,mounted:K,beforeUpdate:K,updated:K,beforeDestroy:K,beforeUnmount:K,destroyed:K,unmounted:K,activated:K,deactivated:K,errorCaptured:K,serverPrefetch:K,components:Lr,directives:Lr,watch:zr,provide:Pr,inject:Fr};function Pr(e,t){return t?e?function(){return s(h(e)?e.call(this,this):e,h(t)?t.call(this,this):t)}:t:e}function Fr(e,t){return Lr(Ir(e),Ir(t))}function Ir(e){if(d(e)){let t={};for(let n=0;n<e.length;n++)t[e[n]]=e[n];return t}return e}function K(e,t){return e?[...new Set([].concat(e,t))]:t}function Lr(e,t){return e?s(Object.create(null),e,t):t}function Rr(e,t){return e?d(e)&&d(t)?[...new Set([...e,...t])]:s(Object.create(null),Tr(e),Tr(t??{})):t}function zr(e,t){if(!e)return t;if(!t)return e;let n=s(Object.create(null),e);for(let r in t)n[r]=K(e[r],t[r]);return n}function Br(){return{app:null,config:{isNativeTag:i,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}var Vr=0;function Hr(e,t){return function(n,r=null){h(n)||(n=s({},n)),r!=null&&!v(r)&&(r=null);let i=Br(),a=new WeakSet,o=[],c=!1,l=i.app={_uid:Vr++,_component:n,_props:r,_container:null,_context:i,_instance:null,version:Ea,get config(){return i.config},set config(e){},use(e,...t){return a.has(e)||(e&&h(e.install)?(a.add(e),e.install(l,...t)):h(e)&&(a.add(e),e(l,...t))),l},mixin(e){return i.mixins.includes(e)||i.mixins.push(e),l},component(e,t){return t?(i.components[e]=t,l):i.components[e]},directive(e,t){return t?(i.directives[e]=t,l):i.directives[e]},mount(a,o,s){if(!c){let u=l._ceVNode||Z(n,r);return u.appContext=i,s===!0?s=`svg`:s===!1&&(s=void 0),o&&t?t(u,a):e(u,a,s),c=!0,l._container=a,a.__vue_app__=l,Sa(u.component)}},onUnmount(e){o.push(e)},unmount(){c&&(V(o,l._instance,16),e(null,l._container),delete l._container.__vue_app__)},provide(e,t){return i.provides[e]=t,l},runWithContext(e){let t=Ur;Ur=l;try{return e()}finally{Ur=t}}};return l}}var Ur=null,Wr=(e,t)=>t===`modelValue`||t===`model-value`?e.modelModifiers:e[`${t}Modifiers`]||e[`${T(t)}Modifiers`]||e[`${E(t)}Modifiers`];function Gr(e,n,...r){if(e.isUnmounted)return;let i=e.vnode.props||t,a=r,o=n.startsWith(`update:`),s=o&&Wr(i,n.slice(7));s&&(s.trim&&(a=r.map(e=>g(e)?e.trim():e)),s.number&&(a=a.map(ce)));let c,l=i[c=oe(n)]||i[c=oe(T(n))];!l&&o&&(l=i[c=oe(E(n))]),l&&V(l,e,6,a);let u=i[c+`Once`];if(u){if(!e.emitted)e.emitted={};else if(e.emitted[c])return;e.emitted[c]=!0,V(u,e,6,a)}}var Kr=new WeakMap;function qr(e,t,n=!1){let r=n?Kr:t.emitsCache,i=r.get(e);if(i!==void 0)return i;let a=e.emits,o={},c=!1;if(!h(e)){let r=e=>{let n=qr(e,t,!0);n&&(c=!0,s(o,n))};!n&&t.mixins.length&&t.mixins.forEach(r),e.extends&&r(e.extends),e.mixins&&e.mixins.forEach(r)}return!a&&!c?(v(e)&&r.set(e,null),null):(d(a)?a.forEach(e=>o[e]=null):s(o,a),v(e)&&r.set(e,o),o)}function Jr(e,t){return!e||!a(t)?!1:(t=t.slice(2),t=t===`Once`?t:t.replace(/Once$/,``),u(e,t[0].toLowerCase()+t.slice(1))||u(e,E(t))||u(e,t))}function Yr(e){let{type:t,vnode:n,proxy:r,withProxy:i,propsOptions:[a],slots:s,attrs:c,emit:l,render:u,renderCache:d,props:f,data:p,setupState:m,ctx:h,inheritAttrs:g}=e,_=En(e),v,y;try{if(n.shapeFlag&4){let e=i||r,t=e;v=Q(u.call(t,e,d,f,m,p,h)),y=c}else{let e=t;v=Q(e.length>1?e(f,{attrs:c,slots:s,emit:l}):e(f,null)),y=t.props?c:Zr(c)}}catch(t){Ii.length=0,cn(t,e,1),v=Z(Y)}let b=v;if(y&&g!==!1){let e=Object.keys(y),{shapeFlag:t}=b;e.length&&t&7&&(a&&e.some(o)&&(y=Qr(y,a)),b=Zi(b,y,!1,!0))}return n.dirs&&(b=Zi(b,null,!1,!0),b.dirs=b.dirs?b.dirs.concat(n.dirs):n.dirs),n.transition&&Un(zn(b.type)&&Hn(b)||b,n.transition),v=b,En(_),v}function Xr(e,t=!0){let n;for(let t=0;t<e.length;t++){let r=e[t];if(Wi(r)){if(r.type!==Y||r.children===`v-if`){if(n)return;n=r}}else return}return n}var Zr=e=>{let t;for(let n in e)(n===`class`||n===`style`||a(n))&&((t||={})[n]=e[n]);return t},Qr=(e,t)=>{let n={};for(let r in e)o(r)&&r.slice(9)in t||(n[r]=e[r]);return n};function $r(e,t,n){let{props:r,children:i,component:a}=e,{props:o,children:s,patchFlag:c}=t,l=a.emitsOptions;if(t.dirs||t.transition)return!0;if(n&&c>=0){if(c&1024)return!0;if(c&16)return r?ei(r,o,l):!!o;if(c&8){let e=t.dynamicProps;for(let t=0;t<e.length;t++){let n=e[t];if(ti(o,r,n)&&!Jr(l,n))return!0}}}else return(i||s)&&(!s||!s.$stable)?!0:r===o?!1:r?!o||ei(r,o,l):!!o;return!1}function ei(e,t,n){let r=Object.keys(t);if(r.length!==Object.keys(e).length)return!0;for(let i=0;i<r.length;i++){let a=r[i];if(!u(e,a)||ti(t,e,a)&&!Jr(n,a))return!0}return!1}function ti(e,t,n){let r=e[n],i=t[n];return n===`style`&&v(r)&&v(i)?!Ce(r,i):r!==i}function ni({vnode:e,parent:t,suspense:n},r){for(;t;){let n=t.subTree;if(n.suspense&&n.suspense.activeBranch===e&&(n.suspense.vnode.el=n.el=r,e=n),n===e)(e=t.vnode).el=r,t=t.parent;else break}n&&n.activeBranch===e&&(n.vnode.el=r)}var ri={},ii=()=>Object.create(ri),ai=e=>Object.getPrototypeOf(e)===ri;function oi(e,t,n,r=!1){let i={},a=ii();e.propsDefaults=Object.create(null),ci(e,t,i,a);for(let t in e.propsOptions[0])t in i||(i[t]=void 0);e.props=n?r?i:zt(i):e.type.props?i:a,e.attrs=a}function si(e,t,n,r){let{props:i,attrs:a,vnode:{patchFlag:o}}=e,s=R(i),[c]=e.propsOptions,l=!1;if((r||o>0)&&!(o&16)){if(o&8){let n=e.vnode.dynamicProps;for(let r=0;r<n.length;r++){let o=n[r];if(Jr(e.emitsOptions,o))continue;let d=t[o];if(c){if(u(a,o))d!==a[o]&&(a[o]=d,l=!0);else{let t=T(o);i[t]=li(c,s,t,d,e,!1)}}else d!==a[o]&&(a[o]=d,l=!0)}}}else{ci(e,t,i,a)&&(l=!0);let r;for(let a in s)t&&(u(t,a)||(r=E(a))!==a&&u(t,r))||(c?n&&(n[a]!==void 0||n[r]!==void 0)&&(i[a]=li(c,s,a,void 0,e,!0)):delete i[a]);if(a!==s)for(let e in a)t&&u(t,e)||(delete a[e],l=!0)}l&&rt(e.attrs,`set`,``)}function ci(e,n,r,i){let[a,o]=e.propsOptions,s=!1,c;if(n)for(let t in n){if(ee(t))continue;let l=n[t],d;a&&u(a,d=T(t))?!o||!o.includes(d)?r[d]=l:(c||={})[d]=l:Jr(e.emitsOptions,t)||t in i&&l===i[t]||(i[t]=l,s=!0)}if(o){let n=R(r),i=c||t;for(let t=0;t<o.length;t++){let s=o[t];r[s]=li(a,n,s,i[s],e,!u(i,s))}}return s}function li(e,t,n,r,i,a){let o=e[n];if(o!=null){let e=u(o,`default`);if(e&&r===void 0){let e=o.default;if(o.type!==Function&&!o.skipFactory&&h(e)){let{propsDefaults:a}=i;if(n in a)r=a[n];else{let o=da(i);r=a[n]=e.call(null,t),o()}}else r=e;i.ce&&i.ce._setProp(n,r)}o[0]&&(a&&!e?r=!1:o[1]&&(r===``||r===E(n))&&(r=!0))}return r}var ui=new WeakMap;function di(e,r,i=!1){let a=i?ui:r.propsCache,o=a.get(e);if(o)return o;let c=e.props,l={},f=[],p=!1;if(!h(e)){let t=e=>{p=!0;let[t,n]=di(e,r,!0);s(l,t),n&&f.push(...n)};!i&&r.mixins.length&&r.mixins.forEach(t),e.extends&&t(e.extends),e.mixins&&e.mixins.forEach(t)}if(!c&&!p)return v(e)&&a.set(e,n),n;if(d(c))for(let e=0;e<c.length;e++){let n=T(c[e]);fi(n)&&(l[n]=t)}else if(c)for(let e in c){let t=T(e);if(fi(t)){let n=c[e],r=l[t]=d(n)||h(n)?{type:n}:s({},n),i=r.type,a=!1,o=!0;if(d(i))for(let e=0;e<i.length;++e){let t=i[e],n=h(t)&&t.name;if(n===`Boolean`){a=!0;break}n===`String`&&(o=!1)}else a=h(i)&&i.name===`Boolean`;r[0]=a,r[1]=o,(a||u(r,`default`))&&f.push(t)}}let m=[l,f];return v(e)&&a.set(e,m),m}function fi(e){return e[0]!==`$`&&!ee(e)}var pi=e=>e===`_`||e===`_ctx`||e===`$stable`,mi=e=>d(e)?e.map(Q):[Q(e)],hi=(e,t,n)=>{if(t._n)return t;let r=Dn((...e)=>mi(t(...e)),n);return r._c=!1,r},gi=(e,t,n)=>{let r=e._ctx;for(let n in e){if(pi(n))continue;let i=e[n];if(h(i))t[n]=hi(n,i,r);else if(i!=null){let e=mi(i);t[n]=()=>e}}},_i=(e,t)=>{let n=mi(t);e.slots.default=()=>n},vi=(e,t,n)=>{for(let r in t)(n||!pi(r))&&(e[r]=t[r])},yi=(e,t,n)=>{let r=e.slots=ii();if(e.vnode.shapeFlag&32){let e=t._;e?(vi(r,t,n),n&&se(r,`_`,e,!0)):gi(t,r)}else t&&_i(e,t)},bi=(e,n,r)=>{let{vnode:i,slots:a}=e,o=!0,s=t;if(i.shapeFlag&32){let e=n._;e?r&&e===1?o=!1:vi(a,n,r):(o=!n.$stable,gi(n,a)),s=n}else n&&(_i(e,n),s={default:1});if(o)for(let e in a)!pi(e)&&s[e]==null&&delete a[e]},q=Ni;function xi(e){return Si(e)}function Si(e,i){let a=ue();a.__VUE__=!0;let{insert:o,remove:s,patchProp:c,createElement:l,createText:u,createComment:d,setText:f,setElementText:p,parentNode:m,nextSibling:h,setScopeId:g=r,insertStaticContent:_}=e,v=(e,t,r,i=null,a=null,o=null,s=void 0,c=null,l=!!t.dynamicChildren)=>{if(e===t)return;e&&!Gi(e,t)&&(i=ye(e),k(e,a,o,!0),e=null),t.patchFlag===-2&&(l=!1,t.dynamicChildren=null),t.dynamicChildren&&e&&e.dynamicChildren&&e.dynamicChildren.hasOnce&&(t.dynamicChildren===n&&(t.dynamicChildren=[]),t.dynamicChildren.hasOnce=!0);let{type:u,ref:d,shapeFlag:f}=t;switch(u){case Pi:y(e,t,r,i);break;case Y:b(e,t,r,i);break;case Fi:e??x(t,r,i,s);break;case J:ae(e,t,r,i,a,o,s,c,l);break;default:f&1?w(e,t,r,i,a,o,s,c,l):f&6?oe(e,t,r,i,a,o,s,c,l):(f&64||f&128)&&u.process(e,t,r,i,a,o,s,c,l,xe)}d!=null&&a?Yn(d,e&&e.ref,o,t||e,!t):d==null&&e&&e.ref!=null&&Yn(e.ref,null,o,e,!0)},y=(e,t,n,r)=>{if(e==null)o(t.el=u(t.children),n,r);else{let n=t.el=e.el;t.children!==e.children&&f(n,t.children)}},b=(e,t,n,r)=>{e==null?o(t.el=d(t.children||``),n,r):t.el=e.el},x=(e,t,n,r)=>{[e.el,e.anchor]=_(e.children,t,n,r,e.el,e.anchor)},S=({el:e,anchor:t},n,r)=>{let i;for(;e&&e!==t;)i=h(e),o(e,n,r),e=i;o(t,n,r)},C=({el:e,anchor:t})=>{let n;for(;e&&e!==t;)n=h(e),s(e),e=n;s(t)},w=(e,t,n,r,i,a,o,s,c)=>{if(t.type===`svg`?o=`svg`:t.type===`math`&&(o=`mathml`),e==null)te(t,n,r,i,a,o,s,c);else{let n=e.el&&e.el._isVueCE?e.el:null;try{n&&n._beginPatch(),T(e,t,i,a,o,s,c)}finally{n&&n._endPatch()}}},te=(e,t,n,r,i,a,s,u)=>{let d,f,{props:m,shapeFlag:h,transition:g,dirs:_}=e;if(d=e.el=l(e.type,a,m&&m.is,m),h&8?p(d,e.children):h&16&&re(e.children,d,null,r,i,Ci(e,a),s,u),_&&kn(e,null,r,`created`),ne(d,e,e.scopeId,s,r),m){for(let e in m)e!==`value`&&!ee(e)&&c(d,e,null,m[e],a,r);`value`in m&&c(d,`value`,null,m.value,a),(f=m.onVnodeBeforeMount)&&ra(f,r,e)}_&&kn(e,null,r,`beforeMount`);let v=Ti(i,g);v?g.beforeEnter(d):g&&!g.persisted&&(d[Mi]=!0),o(d,t,n),((f=m&&m.onVnodeMounted)||v||_)&&q(()=>{try{f&&ra(f,r,e),v&&g.enter(d),_&&kn(e,null,r,`mounted`)}finally{}},i)},ne=(e,t,n,r,i)=>{if(n&&g(e,n),r)for(let t=0;t<r.length;t++)g(e,r[t]);if(i){let n=i.subTree;if(t===n||ji(n.type)&&(n.ssContent===t||n.ssFallback===t)){let t=i.vnode;ne(e,t,t.scopeId,t.slotScopeIds,i.parent)}}},re=(e,t,n,r,i,a,o,s,c=0)=>{for(let l=c;l<e.length;l++){let c=e[l]=s?ea(e[l]):Q(e[l]);v(null,c,t,n,r,i,a,o,s)}},T=(e,n,r,i,a,o,s)=>{let l=n.el=e.el,{patchFlag:u,dynamicChildren:d,dirs:f}=n;u|=e.patchFlag&16;let m=e.props||t,h=n.props||t,g;if(r&&wi(r,!1),(g=h.onVnodeBeforeUpdate)&&ra(g,r,n,e),f&&kn(n,e,r,`beforeUpdate`),r&&wi(r,!0),d&&(!e.dynamicChildren||e.dynamicChildren.length!==d.length)&&(u=0,s=!1,d=null),(m.innerHTML&&h.innerHTML==null||m.textContent&&h.textContent==null)&&p(l,``),d?ie(e.dynamicChildren,d,l,r,i,Ci(n,a),o):s||de(e,n,l,null,r,i,Ci(n,a),o,!1),u>0){if(u&16)E(l,m,h,r,a);else if(u&2&&m.class!==h.class&&c(l,`class`,null,h.class,a),u&4&&c(l,`style`,m.style,h.style,a),u&8){let e=n.dynamicProps;for(let t=0;t<e.length;t++){let n=e[t],i=m[n],o=h[n];(o!==i||n===`value`)&&c(l,n,i,o,a,r)}}u&1&&e.children!==n.children&&p(l,n.children)}else!s&&d==null&&E(l,m,h,r,a);((g=h.onVnodeUpdated)||f)&&q(()=>{g&&ra(g,r,n,e),f&&kn(n,e,r,`updated`)},i)},ie=(e,t,n,r,i,a,o)=>{for(let s=0;s<t.length;s++){let c=e[s],l=t[s],u=c.el||Ai(c),d=u&&(c.type===J||!Gi(c,l)||c.shapeFlag&198)?m(u):n;v(c,l,d,null,r,i,a,o,!0)}},E=(e,n,r,i,a)=>{if(n!==r){if(n!==t)for(let t in n)!ee(t)&&!(t in r)&&c(e,t,n[t],null,a,i);for(let t in r){if(ee(t))continue;let o=r[t],s=n[t];o!==s&&t!==`value`&&c(e,t,s,o,a,i)}`value`in r&&c(e,`value`,n.value,r.value,a)}},ae=(e,t,n,r,i,a,s,c,l)=>{let d=t.el=e?e.el:u(``),f=t.anchor=e?e.anchor:u(``),{patchFlag:p,dynamicChildren:m,slotScopeIds:h}=t;h&&(c=c?c.concat(h):h),e==null?(o(d,n,r),o(f,n,r),re(t.children||[],n,f,i,a,s,c,l)):p>0&&p&64&&m&&e.dynamicChildren&&e.dynamicChildren.length===m.length?(ie(e.dynamicChildren,m,n,i,a,s,c),(t.key!=null||i&&t===i.subTree)&&Ei(e,t,!0)):de(e,t,n,f,i,a,s,c,l)},oe=(e,t,n,r,i,a,o,s,c)=>{t.slotScopeIds=s,e==null?t.shapeFlag&512?i.ctx.activate(t,n,r,o,c):D(t,n,r,i,a,o,c):se(e,t,c)},D=(e,t,n,r,i,a,o)=>{let s=e.component=sa(e,r,i);if(nr(e)&&(s.ctx.renderer=xe),ha(s,!1,o),s.asyncDep){if(i&&i.registerDep(s,ce,o,a),!e.el){let r=s.subTree=Z(Y);b(null,r,t,n),e.placeholder=r.el}}else ce(s,e,t,n,i,a,o)},se=(e,t,n)=>{let r=t.component=e.component;if($r(e,t,n)){if(r.asyncDep&&!r.asyncResolved){t.el=e.el,t.placeholder=e.placeholder,le(r,t,n);return}r.next=t,r.update()}else t.el=e.el,t.placeholder=e.placeholder,r.vnode=t},ce=(e,t,n,r,i,a,o)=>{let s=()=>{if(e.isMounted){let{next:t,bu:n,u:r,parent:s,vnode:c}=e;{let n=Oi(e);if(n){t&&(t.el=c.el,le(e,t,o)),n.asyncDep.then(()=>{let t=()=>{e.job.flags&8||(i&&i.pendingBranch?q(t,i):l())};t.flags=48,q(t,i)});return}}let u=t,d;wi(e,!1),t?(t.el=c.el,le(e,t,o)):t=c,n&&O(n),(d=t.props&&t.props.onVnodeBeforeUpdate)&&ra(d,s,t,c),wi(e,!0);let f=Yr(e),p=e.subTree;e.subTree=f,v(p,f,m(p.el||Ai(p)),ye(p),e,i,a),t.el=f.el,u===null&&ni(e,f.el),r&&q(r,i),(d=t.props&&t.props.onVnodeUpdated)&&q(()=>ra(d,s,t,c),i)}else{let o,{el:s,props:c}=t,{bm:l,m:u,parent:d,root:f,type:p}=e,m=$n(t);if(wi(e,!1),l&&O(l),!m&&(o=c&&c.onVnodeBeforeMount)&&ra(o,d,t),wi(e,!0),s&&Ce){let t=()=>{e.subTree=Yr(e),Ce(s,e.subTree,e,i,null)};m&&p.__asyncHydrate?p.__asyncHydrate(s,e,t):t()}else{f.ce&&f.ce._hasShadowRoot()&&f.ce._injectChildStyle(p,e.parent?e.parent.type:void 0);let o=e.subTree=Yr(e);v(null,o,n,r,e,i,a),t.el=o.el}if(u&&q(u,i),!m&&(o=c&&c.onVnodeMounted)){let e=t;q(()=>ra(o,d,e),i)}(t.shapeFlag&256||d&&$n(d.vnode)&&d.vnode.shapeFlag&256)&&e.a&&q(e.a,i),e.isMounted=!0,t=n=r=null}};e.scope.on();let c=e.effect=new Pe(s);e.scope.off();let l=e.update=c.run.bind(c),u=e.job=c.runIfDirty.bind(c);u.i=e,u.id=e.uid,c.scheduler=()=>gn(u),wi(e,!0),l()},le=(e,t,n)=>{t.component=e;let r=e.vnode.props;e.vnode=t,e.next=null,si(e,t.props,r,n),bi(e,t.children,n),N(),yn(e),P()},de=(e,t,n,r,i,a,o,s,c=!1)=>{let l=e&&e.children,u=e?e.shapeFlag:0,d=t.children,{patchFlag:f,shapeFlag:m}=t;if(f>0){if(f&128){pe(l,d,n,r,i,a,o,s,c);return}if(f&256){fe(l,d,n,r,i,a,o,s,c);return}}m&8?(u&16&&ve(l,i,a),d!==l&&p(n,d)):u&16?m&16?pe(l,d,n,r,i,a,o,s,c):ve(l,i,a,!0):(u&8&&p(n,``),m&16&&re(d,n,r,i,a,o,s,c))},fe=(e,t,r,i,a,o,s,c,l)=>{e||=n,t||=n;let u=e.length,d=t.length,f=Math.min(u,d),p=0;for(;p<f;p++){let n=t[p]=l?ea(t[p]):Q(t[p]);v(e[p],n,r,null,a,o,s,c,l)}u>d?ve(e,a,o,!0,!1,f):re(t,r,i,a,o,s,c,l,f)},pe=(e,t,r,i,a,o,s,c,l)=>{let u=0,d=t.length,f=e.length-1,p=d-1;for(;u<=f&&u<=p;){let n=e[u],i=t[u]=l?ea(t[u]):Q(t[u]);if(Gi(n,i))v(n,i,r,null,a,o,s,c,l);else break;u++}for(;u<=f&&u<=p;){let n=e[f],i=t[p]=l?ea(t[p]):Q(t[p]);if(Gi(n,i))v(n,i,r,null,a,o,s,c,l);else break;f--,p--}if(u>f){if(u<=p){let e=p+1,n=e<d?t[e].el:i;for(;u<=p;)v(null,t[u]=l?ea(t[u]):Q(t[u]),r,n,a,o,s,c,l),u++}}else if(u>p)for(;u<=f;)k(e[u],a,o,!0),u++;else{let m=u,h=u,g=new Map;for(u=h;u<=p;u++){let e=t[u]=l?ea(t[u]):Q(t[u]);e.key!=null&&g.set(e.key,u)}let _,y=0,b=p-h+1,x=!1,S=0,C=Array(b);for(u=0;u<b;u++)C[u]=0;for(u=m;u<=f;u++){let n=e[u];if(y>=b){k(n,a,o,!0);continue}let i;if(n.key!=null)i=g.get(n.key);else for(_=h;_<=p;_++)if(C[_-h]===0&&Gi(n,t[_])){i=_;break}i===void 0?k(n,a,o,!0):(C[i-h]=u+1,i>=S?S=i:x=!0,v(n,t[i],r,null,a,o,s,c,l),y++)}let w=x?Di(C):n;for(_=w.length-1,u=b-1;u>=0;u--){let e=h+u,n=t[e],f=t[e+1],p=e+1<d?f.el||Ai(f):i;C[u]===0?v(null,n,r,p,a,o,s,c,l):x&&(_<0||u!==w[_]?me(n,r,p,2):_--)}}},me=(e,t,n,r,i=null)=>{let{el:a,type:c,transition:l,children:u,shapeFlag:d}=e;if(d&6)me(e.component.subTree,t,n,r);else if(d&128)e.suspense.move(t,n,r);else if(d&64)c.move(e,t,n,xe);else if(c===J){o(a,t,n);for(let e=0;e<u.length;e++)me(u[e],t,n,r);o(e.anchor,t,n)}else if(c===Fi)S(e,t,n);else if(r!==2&&d&1&&l){if(r===0)l.persisted&&!a[Bn]?o(a,t,n):(l.beforeEnter(a),o(a,t,n),q(()=>l.enter(a),i));else{let{leave:r,delayLeave:i,afterLeave:c}=l,u=()=>{e.ctx.isUnmounted?s(a):o(a,t,n)},d=()=>{let e=a._isLeaving||!!a[Bn];a._isLeaving&&a[Bn](!0),l.persisted&&!e?u():r(a,()=>{u(),c&&c()})};i?i(a,u,d):d()}}else o(a,t,n)},k=(e,t,n,r=!1,i=!1)=>{let{type:a,props:o,ref:s,children:c,dynamicChildren:l,shapeFlag:u,patchFlag:d,dirs:f,cacheIndex:p,memo:m}=e;if((d===-2||l&&l.hasOnce)&&(i=!1),s!=null&&(N(),Yn(s,null,n,e,!0),P()),p==null||e.ctx&&e.ctx!==t||(t.renderCache[p]=void 0),u&256&&t.ctx.deactivate(e))return;let h=u&1&&f,g=!$n(e),_;if(g&&(_=o&&o.onVnodeBeforeUnmount)&&ra(_,t,e),u&6)_e(e.component,n,r);else{if(u&128){e.suspense.unmount(n,r);return}h&&kn(e,null,t,`beforeUnmount`),u&64?e.type.remove(e,t,n,xe,r):l&&!l.hasOnce&&(a!==J||d>0&&d&64)?ve(l,t,n,!1,!0):(a===J&&d&384||!i&&u&16)&&ve(c,t,n),r&&he(e)}let v=m!=null&&p==null;(g&&(_=o&&o.onVnodeUnmounted)||h||v)&&q(()=>{_&&ra(_,t,e),h&&kn(e,null,t,`unmounted`),v&&(e.el=null)},n)},he=e=>{let{type:t,el:n,anchor:r,transition:i}=e,a=t===J;if(a&&!i){ge(n,r);return}if(t===Fi){C(e),i&&!i.persisted&&i.afterLeave&&i.afterLeave();return}let o=a?Wn(e):e,c=()=>{a?m(n)&&ge(n,r):s(n),i&&!i.persisted&&i.afterLeave&&i.afterLeave()};if(o&&o.shapeFlag&1&&i&&!i.persisted){let{leave:e,delayLeave:t}=i,n=o.el,r=()=>e(n,c);t?t(n,c,r):r()}else c()},ge=(e,t)=>{let n;for(;e!==t;)n=h(e),s(e),e=n;s(t)},_e=(e,t,n)=>{let{bum:r,scope:i,job:a,subTree:o,um:s,m:c,a:l}=e;ki(c),ki(l),r&&O(r),i.stop(),a?(a.flags|=8,k(o,e,t,n)):o&&(o.transition=e.vnode.transition,k(o,e,t,n)),s&&q(s,t);let u=()=>{e.isUnmounted=!0};u.flags=16,q(u,t)},ve=(e,t,n,r=!1,i=!1,a=0)=>{for(let o=a;o<e.length;o++)k(e[o],t,n,r,i)},ye=e=>{if(e.shapeFlag&6)return ye(e.component.subTree);if(e.shapeFlag&128)return e.suspense.next();let t=h(e.anchor||e.el),n=t&&t[Rn];return n?h(n):t},be=(e,t,n)=>{Sn(()=>{e==null?t._vnode&&k(t._vnode,null,null,!0):v(t._vnode||null,e,t,null,null,null,n),t._vnode=e},e&&t._vnode?void 0:e&&e.component?e.component.uid:oa())},xe={p:v,um:k,m:me,r:he,mt:D,mc:re,pc:de,pbc:ie,n:ye,o:e},Se,Ce;return i&&([Se,Ce]=i(xe)),{render:be,hydrate:Se,createApp:Hr(be,Se)}}function Ci({type:e,props:t},n){return n===`svg`&&e===`foreignObject`||n===`mathml`&&e===`annotation-xml`&&t&&t.encoding&&t.encoding.includes(`html`)?void 0:n}function wi({effect:e,job:t},n){n?(e.flags|=32,t.flags|=4):(e.flags&=-33,t.flags&=-5)}function Ti(e,t){return(!e||e&&!e.pendingBranch)&&t&&!t.persisted}function Ei(e,t,n=!1){let r=e.children,i=t.children;if(d(r)&&d(i))for(let e=0;e<r.length;e++){let t=r[e],a=i[e];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=i[e]=ea(i[e]),a.el=t.el),!n&&a.patchFlag!==-2&&Ei(t,a)),a.type===Pi&&(a.patchFlag===-1&&(a=i[e]=ea(a)),a.el=t.el),a.type===Y&&!a.el&&(a.el=t.el)}}function Di(e){let t=e.slice(),n=[0],r,i,a,o,s,c=e.length;for(r=0;r<c;r++){let c=e[r];if(c!==0){if(i=n[n.length-1],e[i]<c){t[r]=i,n.push(r);continue}for(a=0,o=n.length-1;a<o;)s=a+o>>1,e[n[s]]<c?a=s+1:o=s;c<e[n[a]]&&(a>0&&(t[r]=n[a-1]),n[a]=r)}}for(a=n.length,o=n[a-1];a-->0;)n[a]=o,o=t[o];return n}function Oi(e){let t=e.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:Oi(t)}function ki(e){if(e)for(let t=0;t<e.length;t++)e[t].flags|=8}function Ai(e){if(e.placeholder)return e.placeholder;let t=e.component;if(t)return Ai(t.subTree);let n=e.suspense;return n&&n.activeBranch?Ai(n.activeBranch):null}var ji=e=>e.__isSuspense,Mi=Symbol(`_deferredEnter`);function Ni(e,t){t&&t.pendingBranch?d(e)?t.effects.push(...e):t.effects.push(e):vn(e)}var J=Symbol.for(`v-fgt`),Pi=Symbol.for(`v-txt`),Y=Symbol.for(`v-cmt`),Fi=Symbol.for(`v-stc`),Ii=[],X=null;function Li(e=!1){Ii.push(X=e?null:[])}function Ri(){Ii.pop(),X=Ii[Ii.length-1]||null}var zi=1;function Bi(e,t=!1){zi+=e,e<0&&X&&t&&(X.hasOnce=!0)}function Vi(e){return e.dynamicChildren=zi>0?X||n:null,Ri(),zi>0&&X&&X.push(e),e}function Hi(e,t,n,r,i,a){return Vi(Ji(e,t,n,r,i,a,!0))}function Ui(e,t,n,r,i){return Vi(Z(e,t,n,r,i,!0))}function Wi(e){return e?e.__v_isVNode===!0:!1}function Gi(e,t){return e.type===t.type&&e.key===t.key}var Ki=({key:e})=>e??null,qi=({ref:e,ref_key:t,ref_for:n})=>(typeof e==`number`&&(e=``+e),e==null?null:g(e)||B(e)||h(e)?{i:G,r:e,k:t,f:!!n}:e);function Ji(e,t=null,n=null,r=0,i=null,a=e===J?0:1,o=!1,s=!1){let c={__v_isVNode:!0,__v_skip:!0,type:e,props:t,key:t&&Ki(t),ref:t&&qi(t),scopeId:Tn,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:a,patchFlag:r,dynamicProps:i,dynamicChildren:null,appContext:null,ctx:G};return s?(ta(c,n),a&128&&e.normalize(c)):n&&(c.shapeFlag|=g(n)?8:16),zi>0&&!o&&X&&(c.patchFlag>0||a&6)&&c.patchFlag!==32&&X.push(c),c}var Z=Yi;function Yi(e,t=null,n=null,r=0,i=null,a=!1){if(e&&e!==yr||(e=Y),Wi(e)){let r=Zi(e,t,!0);return n&&ta(r,n),zi>0&&!a&&X&&(r.shapeFlag&6?X[X.indexOf(e)]=r:X.push(r)),r.patchFlag=-2,r}if(Ca(e)&&(e=e.__vccOpts),t){t=Xi(t);let{class:e,style:n}=t;e&&!g(e)&&(t.class=he(e)),v(n)&&(Ut(n)&&!d(n)&&(n=s({},n)),t.style=de(n))}let o=g(e)?1:ji(e)?128:zn(e)?64:v(e)?4:h(e)?2:0;return Ji(e,t,n,r,i,o,a,!0)}function Xi(e){return e?Ut(e)?s({},e):ai(e)?s({},e[ya]||e):e:null}function Zi(e,t,n=!1,r=!1){let{props:i,ref:a,patchFlag:o,children:s,transition:c}=e,l=t?na(i||{},t):i,u={__v_isVNode:!0,__v_skip:!0,type:e.type,props:l,key:l&&Ki(l),ref:t&&t.ref?n&&a?d(a)?a.concat(qi(t)):[a,qi(t)]:qi(t):a,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:s,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:t&&e.type!==J?o===-1?16:o|16:o,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:c,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&Zi(e.ssContent),ssFallback:e.ssFallback&&Zi(e.ssFallback),placeholder:e.placeholder,el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce,cacheIndex:e.cacheIndex};return c&&r&&Un(u,c.clone(u)),u}function Qi(e=` `,t=0){return Z(Pi,null,e,t)}function $i(e=``,t=!1){return t?(Li(),Ui(Y,null,e)):Z(Y,null,e)}function Q(e){return e==null||typeof e==`boolean`?Z(Y):d(e)?Z(J,null,e.slice()):Wi(e)?ea(e):Z(Pi,null,String(e))}function ea(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:Zi(e)}function ta(e,t){let n=0,{shapeFlag:r}=e;if(t==null)t=null;else if(d(t))n=16;else if(typeof t==`object`){if(r&65){let n=t.default;n&&(n._c&&(n._d=!1),ta(e,n()),n._c&&(n._d=!0));return}{n=32;let r=t._;!r&&!ai(t)?t._ctx=G:r===3&&G&&(G.slots._===1?t._=1:(t._=2,e.patchFlag|=1024))}}else if(h(t)){if(r&65){ta(e,{default:t});return}t={default:t,_ctx:G},n=32}else t=String(t),r&64?(n=16,t=[Qi(t)]):n=8;e.children=t,e.shapeFlag|=n}function na(...e){let t={};for(let n=0;n<e.length;n++){let r=e[n];for(let e in r)if(e===`class`)t.class!==r.class&&(t.class=he([t.class,r.class]));else if(e===`style`)t.style=de([t.style,r.style]);else if(a(e)){let n=t[e],i=r[e];i&&n!==i&&!(d(n)&&n.includes(i))?t[e]=n?[].concat(n,i):i:i==null&&n==null&&!o(e)&&(t[e]=i)}else e!==``&&(t[e]=r[e])}return t}function ra(e,t,n,r=null){V(e,t,7,[n,r])}var ia=Br(),aa=0;function oa(){return aa}function sa(e,n,r){let i=e.type,a=(n?n.appContext:e.appContext)||ia,o={uid:aa++,vnode:e,type:i,parent:n,appContext:a,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new Ae(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:n?n.provides:Object.create(a.provides),ids:n?n.ids:[``,0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:di(i,a),emitsOptions:qr(i,a),emit:null,emitted:null,propsDefaults:t,inheritAttrs:i.inheritAttrs,ctx:t,data:t,props:t,attrs:t,slots:t,refs:t,setupState:t,setupContext:null,suspense:r,suspenseId:r?r.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return o.ctx={_:o},o.root=n?n.root:o,o.emit=Gr.bind(null,o),e.ce&&e.ce(o),o}var $=null,ca=()=>$||G,la,ua;{let e=ue(),t=(t,n)=>{let r;return(r=e[t])||(r=e[t]=[]),r.push(n),e=>{r.length>1?r.forEach(t=>t(e)):r[0](e)}};la=t(`__VUE_INSTANCE_SETTERS__`,e=>$=e),ua=t(`__VUE_SSR_SETTERS__`,e=>ma=e)}var da=e=>{let t=$;return la(e),e.scope.on(),()=>{e.scope.off(),la(t)}},fa=()=>{$&&$.scope.off(),la(null)};function pa(e){return e.vnode.shapeFlag&4}var ma=!1;function ha(e,t=!1,n=!1){t&&ua(t);let{props:r,children:i}=e.vnode,a=pa(e);oi(e,r,a,t),yi(e,i,n||t);let o=a?ga(e,t):void 0;return t&&ua(!1),o}function ga(e,t){let n=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,wr);let{setup:r}=n;if(r){N();let n=e.setupContext=r.length>1?xa(e):null,i=da(e),a=sn(r,e,0,[e.props,n]),o=y(a);if(P(),i(),(o||e.sp)&&!$n(e)&&Kn(e),o){if(a.then(fa,fa),t)return a.then(n=>{ua(!0);try{_a(e,n,t)}finally{ua(!1)}}).catch(t=>{cn(t,e,0,void 0,!0),e.ssrRender=(e,t)=>t(`<!---->`)});e.asyncDep=a}else _a(e,a,t)}else va(e,t)}function _a(e,t,n){h(t)?e.type.__ssrInlineRender?e.ssrRender=t:e.render=t:v(t)&&(e.setupState=Zt(t)),va(e,n)}function va(e,t,n){let i=e.type;e.render||=i.render||r;{let t=da(e);N();try{Dr(e)}finally{P(),t()}}}var ya=Symbol(),ba={get(e,t){return F(e,`get`,``),t===ya?e:e[t]}};function xa(e){return{attrs:new Proxy(e.attrs,ba),slots:e.slots,emit:e.emit,expose:t=>{e.exposed=t||{}}}}function Sa(e){return e.exposed?e.exposeProxy||=new Proxy(Zt(Wt(e.exposed)),{get(t,n){if(n in t)return t[n];if(n in Sr)return Sr[n](e)},has(e,t){return t in e||t in Sr}}):e.proxy}function Ca(e){return h(e)&&`__vccOpts`in e}var wa=(e,t)=>$t(e,t,ma);function Ta(e,t,n){try{Bi(-1);let r=arguments.length;return r===2?v(t)&&!d(t)?Wi(t)?Z(e,null,[t]):Z(e,t):Z(e,null,t):(r>3?n=Array.prototype.slice.call(arguments,2):r===3&&Wi(n)&&(n=[n]),Z(e,t,n))}finally{Bi(1)}}var Ea=`3.5.46`,Da=void 0,Oa=typeof window<`u`&&window.trustedTypes;if(Oa)try{Da=Oa.createPolicy(`vue`,{createHTML:e=>e})}catch{}var ka=Da?e=>Da.createHTML(e):e=>e,Aa=`http://www.w3.org/2000/svg`,ja=`http://www.w3.org/1998/Math/MathML`,Ma=typeof document<`u`?document:null,Na=Ma&&Ma.createElement(`template`),Pa={insert:(e,t,n)=>{t.insertBefore(e,n||null)},remove:e=>{let t=e.parentNode;t&&t.removeChild(e)},createElement:(e,t,n,r)=>{let i=t===`svg`?Ma.createElementNS(Aa,e):t===`mathml`?Ma.createElementNS(ja,e):n?Ma.createElement(e,{is:n}):Ma.createElement(e);return e===`select`&&r&&r.multiple!=null&&i.setAttribute(`multiple`,r.multiple),i},createText:e=>Ma.createTextNode(e),createComment:e=>Ma.createComment(e),setText:(e,t)=>{e.nodeValue=t},setElementText:(e,t)=>{e.textContent=t},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>Ma.querySelector(e),setScopeId(e,t){e.setAttribute(t,``)},insertStaticContent(e,t,n,r,i,a){let o=n?n.previousSibling:t.lastChild;if(i&&(i===a||i.nextSibling))for(;t.insertBefore(i.cloneNode(!0),n),i!==a&&(i=i.nextSibling););else{Na.innerHTML=ka(r===`svg`?`<svg>${e}</svg>`:r===`mathml`?`<math>${e}</math>`:e);let i=Na.content;if(r===`svg`||r===`mathml`){let e=i.firstChild;for(;e.firstChild;)i.appendChild(e.firstChild);i.removeChild(e)}t.insertBefore(i,n)}return[o?o.nextSibling:t.firstChild,n?n.previousSibling:t.lastChild]}},Fa=Symbol(`_vtc`);function Ia(e,t,n){let r=e[Fa];r&&(t=(t?[t,...r]:[...r]).join(` `)),t==null?e.removeAttribute(`class`):n?e.setAttribute(`class`,t):e.className=t}var La=Symbol(`_vod`),Ra=Symbol(`_vsh`),za={name:`show`,beforeMount(e,{value:t},{transition:n}){e[La]=e.style.display===`none`?``:e.style.display,n&&t?n.beforeEnter(e):Ba(e,t)},mounted(e,{value:t},{transition:n}){n&&t&&n.enter(e)},updated(e,{value:t,oldValue:n},{transition:r}){!t!=!n&&(r?t?(r.beforeEnter(e),Ba(e,!0),r.enter(e)):r.leave(e,()=>{Ba(e,!1)}):Ba(e,t))},beforeUnmount(e,{value:t}){Ba(e,t)}};function Ba(e,t){e.style.display=t?e[La]:`none`,e[Ra]=!t}var Va=Symbol(``),Ha=/(?:^|;)\s*display\s*:/;function Ua(e,t,n){let r=e.style,i=g(n),a=!1;if(n&&!i){if(t){if(g(t))for(let e of t.split(`;`)){let t=e.slice(0,e.indexOf(`:`)).trim();n[t]??Ga(r,t,``)}else for(let e in t)n[e]??Ga(r,e,``)}for(let i in n){i===`display`&&(a=!0);let o=n[i];o==null?Ga(r,i,``):Ya(e,i,!g(t)&&t?t[i]:void 0,o)||Ga(r,i,o)}}else if(i){if(t!==n){let e=r[Va];e&&(n+=`;`+e),r.cssText=n,a=Ha.test(n)}}else t&&e.removeAttribute(`style`);La in e&&(i&&t===n||(e[La]=a?r.display:``),e[Ra]&&(r.display=`none`))}var Wa=/\s*!important$/;function Ga(e,t,n){if(d(n))n.forEach(n=>Ga(e,t,n));else if(n??=``,t.startsWith(`--`))Wa.test(n)?e.setProperty(t,n.replace(Wa,``),`important`):e.setProperty(t,n);else{let r=Ja(e,t);Wa.test(n)?e.setProperty(E(r),n.replace(Wa,``),`important`):e[r]=n}}var Ka=[`Webkit`,`Moz`,`ms`],qa={};function Ja(e,t){let n=qa[t];if(n)return n;let r=T(t);if(r!==`filter`&&r in e)return qa[t]=r;r=ae(r);for(let n=0;n<Ka.length;n++){let i=Ka[n]+r;if(i in e)return qa[t]=i}return t}function Ya(e,t,n,r){return e.tagName===`TEXTAREA`&&(t===`width`||t===`height`)&&g(r)&&n===r}var Xa=`http://www.w3.org/1999/xlink`;function Za(e,t,n,r,i,a=_e(t)){r&&t.startsWith(`xlink:`)?n==null?e.removeAttributeNS(Xa,t.slice(6,t.length)):e.setAttributeNS(Xa,t,n):n==null||a&&!ve(n)?e.removeAttribute(t):e.setAttribute(t,a?``:_(n)?String(n):n)}function Qa(e,t,n,r,i){if(t===`innerHTML`||t===`textContent`){n!=null&&(e[t]=t===`innerHTML`?ka(n):n);return}let a=e.tagName;if(t===`value`&&a!==`PROGRESS`&&!a.includes(`-`)){let r=a===`OPTION`?e.getAttribute(`value`)||``:e.value,i=n==null?e.type===`checkbox`?`on`:``:String(n);r===i&&`_value`in e||(e.value=i),n??e.removeAttribute(t),e._value=n;return}let o=!1;if(n===``||n==null){let r=typeof e[t];r===`boolean`?n=ve(n):n==null&&r===`string`?(n=``,o=!0):r===`number`&&(n=0,o=!0)}try{e[t]=n}catch{}o&&e.removeAttribute(i||t)}function $a(e,t,n,r){e.addEventListener(t,n,r)}function eo(e,t,n,r){e.removeEventListener(t,n,r)}var to=Symbol(`_vei`);function no(e,t,n,r,i=null){let a=e[to]||(e[to]={}),o=a[t];if(r&&o)o.value=r;else{let[n,s]=ao(t);r?$a(e,n,a[t]=lo(r,i),s):o&&(eo(e,n,o,s),a[t]=void 0)}}var ro=/(Once|Passive|Capture)$/,io=/^on:?(?:Once|Passive|Capture)$/;function ao(e){let t,n;for(;(n=e.match(ro))&&!io.test(e);)t||={},e=e.slice(0,e.length-n[1].length),t[n[1].toLowerCase()]=!0;return[e[2]===`:`?e.slice(3):E(e.slice(2)),t]}var oo=0,so=Promise.resolve(),co=()=>oo||=(so.then(()=>oo=0),Date.now());function lo(e,t){let n=e=>{if(!e._vts)e._vts=Date.now();else if(e._vts<=n.attached)return;let r=n.value;if(d(r)){let n=e.stopImmediatePropagation;e.stopImmediatePropagation=()=>{n.call(e),e._stopped=!0};let i=r.slice(),a=[e];for(let n=0;n<i.length&&!e._stopped;n++){let e=i[n];e&&V(e,t,5,a)}}else V(r,t,5,[e])};return n.value=e,n.attached=co(),n}var uo=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,fo=(e,t,n,r,i,s)=>{let c=i===`svg`;t===`class`?Ia(e,r,c):t===`style`?Ua(e,n,r):a(t)?o(t)||no(e,t,n,r,s):(t[0]===`.`?(t=t.slice(1),1):t[0]===`^`?(t=t.slice(1),0):po(e,t,r,c))?(Qa(e,t,r),e.tagName.includes(`-`)||t!==`value`&&t!==`checked`&&t!==`selected`||Za(e,t,r,c,s,t!==`value`)):e._isVueCE&&(mo(e,t)||e._def.__asyncLoader&&(/[A-Z]/.test(t)||!g(r)))?Qa(e,T(t),r,s,t):(t===`true-value`?e._trueValue=r:t===`false-value`&&(e._falseValue=r),Za(e,t,r,c))};function po(e,t,n,r){if(r)return!!(t===`innerHTML`||t===`textContent`||t in e&&uo(t)&&h(n));if(t===`spellcheck`||t===`draggable`||t===`translate`||t===`autocorrect`||t===`sandbox`&&e.tagName===`IFRAME`||t===`form`||t===`list`&&e.tagName===`INPUT`||t===`type`&&e.tagName===`TEXTAREA`)return!1;if(t===`width`||t===`height`){let t=e.tagName;if(t===`IMG`||t===`VIDEO`||t===`CANVAS`||t===`SOURCE`)return!1}return uo(t)&&g(n)?!1:t in e}function mo(e,t){let n=e._def.props;if(!n)return!1;let r=T(t);return Array.isArray(n)?n.some(e=>T(e)===r):Object.keys(n).some(e=>T(e)===r)}var ho=e=>{let t=e.props[`onUpdate:modelValue`]||!1;return d(t)?e=>O(t,e):t},go=Symbol(`_assign`),_o={deep:!0,created(e,t,n){e[go]=ho(n),$a(e,`change`,()=>{let t=e._modelValue,n=yo(e),r=e.checked,i=e[go];if(d(t)){let e=we(t,n),a=e!==-1;if(r&&!a)i(t.concat(n));else if(!r&&a){let n=[...t];n.splice(e,1),i(n)}}else if(p(t)){let e=new Set(t);r?e.add(n):e.delete(n),i(e)}else i(bo(e,r))})},mounted:vo,beforeUpdate(e,t,n){e[go]=ho(n),vo(e,t,n)}};function vo(e,{value:t,oldValue:n},r){e._modelValue=t;let i;if(d(t))i=we(t,r.props.value)>-1;else if(p(t))i=t.has(r.props.value);else{if(t===n)return;i=Ce(t,bo(e,!0))}e.checked!==i&&(e.checked=i)}function yo(e){return`_value`in e?e._value:e.value}function bo(e,t){let n=t?`_trueValue`:`_falseValue`;return n in e?e[n]:t}var xo=s({patchProp:fo},Pa),So;function Co(){return So||=xi(xo)}var wo=((...e)=>{let t=Co().createApp(...e),{mount:n}=t;return t.mount=e=>{let r=Eo(e);if(!r)return;let i=t._component;h(i)||i.render||i.template||(i.template=r.innerHTML),r.nodeType===1&&(r.textContent=``);let a=n(r,!1,To(r));return r instanceof Element&&(r.removeAttribute(`v-cloak`),r.setAttribute(`data-v-app`,``)),a},t});function To(e){if(e instanceof SVGElement)return`svg`;if(typeof MathMLElement==`function`&&e instanceof MathMLElement)return`mathml`}function Eo(e){return g(e)?document.querySelector(e):e}var Do=`const departments = ['采购部', '运营部', '财务部', '研发中心'] as const

const devices = [
  '办公笔记本',
  '办公显示器',
  '会议平板',
  '网络机柜',
  '激光打印机',
  '门禁一体机',
] as const

export const input = {
  items: Array.from({ length: 36 }, (_, index) => ({
    name: devices[index % devices.length],
    department: departments[index % departments.length],
    serial: \`AS-\${1180 + index}\`,
    assetKey: \`ASSET:\${1180 + index}\`,
  })),
}
`,Oo=`import { input } from './data'
import { renderTemplate } from '../render'
import template from './template.json'

await renderTemplate(template, input)
`,ko=`{
  "version": "1.0",
  "name": "资产盘点标签",
  "pages": [
    {
      "id": "main",
      "name": "打印页",
      "width": 210,
      "height": 297,
      "background": "#ffffff",
      "guides": [],
      "elements": [
        {
          "type": "rect",
          "id": "资产边框",
          "name": "资产边框",
          "x": 10,
          "y": 10,
          "width": 91,
          "height": 40,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "fill": "#ffffff",
            "stroke": "#b9c9d6",
            "strokeWidth": 0.3,
            "radius": 1.5
          }
        },
        {
          "type": "rect",
          "id": "资产头带",
          "name": "资产头带",
          "x": 10,
          "y": 10,
          "width": 91,
          "height": 8,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "fill": "#12324f",
            "stroke": "#12324f",
            "strokeWidth": 0.3,
            "radius": 1.5
          }
        },
        {
          "type": "text",
          "id": "资产标题",
          "name": "资产标题",
          "x": 14,
          "y": 10.5,
          "width": 60,
          "height": 7,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "资产盘点 · {{ department }}",
            "fontSize": 9,
            "fontWeight": "700",
            "color": "#ffffff",
            "verticalAlign": "middle"
          }
        },
        {
          "type": "text",
          "id": "品牌角标",
          "name": "品牌角标",
          "x": 74,
          "y": 11,
          "width": 24,
          "height": 5.5,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "PANSHI",
            "fontSize": 6,
            "color": "#9fd4d4",
            "textAlign": "right",
            "verticalAlign": "middle"
          }
        },
        {
          "type": "text",
          "id": "资产名称",
          "name": "资产名称",
          "x": 14,
          "y": 20.5,
          "width": 60,
          "height": 5.5,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "{{ name }}",
            "fontSize": 9,
            "color": "#33475e"
          }
        },
        {
          "type": "barcode",
          "id": "条码",
          "name": "条码",
          "x": 14,
          "y": 27,
          "width": 58,
          "height": 16,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "value": "{{ serial }}",
            "format": "CODE128",
            "displayValue": true,
            "fontSize": 6.5
          }
        },
        {
          "type": "qrcode",
          "id": "二维码",
          "name": "二维码",
          "x": 80,
          "y": 22.5,
          "width": 18,
          "height": 18,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "value": "{{ assetKey }}",
            "level": "M"
          }
        }
      ]
    }
  ],
  "repeatGroups": [
    {
      "id": "labels",
      "pageId": "main",
      "name": "标签排版",
      "elementIds": [
        "资产边框",
        "资产头带",
        "资产标题",
        "品牌角标",
        "资产名称",
        "条码",
        "二维码"
      ],
      "collection": "items",
      "direction": "grid",
      "columns": 2,
      "gapX": 8,
      "gapY": 5
    }
  ]
}
`,Ao=`const first = {
  shipment: {
    tracking: 'SF102600118',
    service: '次晨达 · 保价 ¥2,000',
    route: 'GBA-SZ → CTU-WL07 → CD-GX3B',
    orderNo: 'SO-81207645',
    parcelCount: 6,
  },
  recipient: {
    name: '林晚晴',
    phone: '138 0214 6690',
    address: '四川省成都市武侯区天府三街 199 号 A 座 12 层 1206 室',
  },
  sender: {
    name: '风行速运华南仓',
    city: '深圳',
  },
  rows: [
    { parcel: '01/06', item: '无线降噪耳机（星空白）', weight: 0.86 },
    { parcel: '02/06', item: '全棉四件套（莫兰迪灰）', weight: 1.94 },
    { parcel: '03/06', item: '机械键盘 87 键', weight: 0.72 },
    { parcel: '04/06', item: '保温杯 500ml', weight: 0.38 },
    { parcel: '05/06', item: '儿童绘本套装（全 8 册）', weight: 1.05 },
    { parcel: '06/06', item: '羽绒服（男款 L）', weight: 0.68 },
  ],
}

const second = {
  ...first,
  shipment: {
    ...first.shipment,
    tracking: 'SF102600119',
    route: 'GBA-SZ → HGH-02 → 西溪园区站',
    orderNo: 'SO-81207651',
    parcelCount: 4,
  },
  recipient: {
    name: '王砚舟',
    phone: '139 6802 4417',
    address: '浙江省杭州市西湖区文一西路 42 号 紫金广场 B 座 8 层',
  },
  rows: [
    { parcel: '01/04', item: '珐琅锅 24cm', weight: 2.35 },
    { parcel: '02/04', item: '咖啡豆 1kg（深烘）', weight: 1.02 },
    { parcel: '03/04', item: '桌面升降支架', weight: 1.48 },
    { parcel: '04/04', item: '羊毛围巾（藏青）', weight: 0.31 },
  ],
}

export const input = first
export const batch = [first, second].map((record) => ({
  input: record,
  name: \`label-\${record.shipment.tracking}.pdf\`,
}))
`,jo=`import { batch, input } from './data'
import { renderTemplate } from '../render'
import template from './template.json'

await renderTemplate(template, input, batch)
`,Mo=`{
  "version": "1.0",
  "name": "快递面单",
  "pages": [
    {
      "id": "main",
      "name": "打印页",
      "width": 100,
      "height": 150,
      "background": "#ffffff",
      "guides": [],
      "elements": [
        {
          "type": "rect",
          "id": "品牌头带",
          "name": "品牌头带",
          "x": 0,
          "y": 0,
          "width": 100,
          "height": 16,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "fill": "#0b2e59",
            "stroke": "#0b2e59",
            "strokeWidth": 0.3
          }
        },
        {
          "type": "image",
          "id": "品牌LOGO",
          "name": "品牌LOGO",
          "x": 5,
          "y": 3,
          "width": 26,
          "height": 10,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "src": "data:image/svg+xml,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20width%3D'240'%20height%3D'44'%3E%3Cpath%20d%3D'M4%2032L16%2010l6%2010%208-14'%20fill%3D'none'%20stroke%3D'%23ff7a1a'%20stroke-width%3D'5.5'%20stroke-linecap%3D'round'%20stroke-linejoin%3D'round'%2F%3E%3Ctext%20x%3D'38'%20y%3D'28'%20font-family%3D'Arial%2Csans-serif'%20font-size%3D'20'%20font-weight%3D'bold'%20fill%3D'%23ffffff'%3EFE-SWIFT%3C%2Ftext%3E%3Ctext%20x%3D'39'%20y%3D'42'%20font-family%3D'sans-serif'%20font-size%3D'11'%20fill%3D'%239fc3e8'%3E%E9%A3%8E%E8%A1%8C%E9%80%9F%E8%BF%90%20EXPRESS%3C%2Ftext%3E%3C%2Fsvg%3E",
            "fit": "contain"
          }
        },
        {
          "type": "text",
          "id": "服务信息",
          "name": "服务信息",
          "x": 54,
          "y": 5.5,
          "width": 41,
          "height": 5.5,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "标准快递 · {{ shipment.service }}",
            "fontSize": 7,
            "color": "#cfe0f2",
            "textAlign": "right",
            "verticalAlign": "middle"
          }
        },
        {
          "type": "text",
          "id": "运单大号",
          "name": "运单大号",
          "x": 5,
          "y": 18.5,
          "width": 66,
          "height": 8,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "{{ shipment.tracking }}",
            "fontSize": 14,
            "fontWeight": "700",
            "color": "#0b2e59"
          }
        },
        {
          "type": "text",
          "id": "安检标识",
          "name": "安检标识",
          "x": 70,
          "y": 20.5,
          "width": 25,
          "height": 5.5,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "电子面单 · 已安检",
            "fontSize": 6.5,
            "color": "#8aa3bd",
            "textAlign": "right",
            "verticalAlign": "middle"
          }
        },
        {
          "type": "rect",
          "id": "收件卡片",
          "name": "收件卡片",
          "x": 5,
          "y": 29.5,
          "width": 90,
          "height": 24,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "fill": "#eef4fb",
            "stroke": "#c9d9ea",
            "strokeWidth": 0.3,
            "radius": 1.5
          }
        },
        {
          "type": "rect",
          "id": "收件角标",
          "name": "收件角标",
          "x": 5,
          "y": 29.5,
          "width": 13,
          "height": 7,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "fill": "#ff7a1a",
            "stroke": "#ff7a1a",
            "strokeWidth": 0.3,
            "radius": 1.5
          }
        },
        {
          "type": "text",
          "id": "收件角标文字",
          "name": "收件角标文字",
          "x": 5,
          "y": 29.5,
          "width": 13,
          "height": 7,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "收 件",
            "fontSize": 7,
            "color": "#ffffff",
            "textAlign": "center",
            "verticalAlign": "middle"
          }
        },
        {
          "type": "text",
          "id": "收件人",
          "name": "收件人",
          "x": 20,
          "y": 30,
          "width": 73,
          "height": 6.5,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "{{ recipient.name }}   {{ recipient.phone }}",
            "fontSize": 9.5,
            "fontWeight": "700"
          }
        },
        {
          "type": "text",
          "id": "收件地址",
          "name": "收件地址",
          "x": 9,
          "y": 37,
          "width": 82,
          "height": 15.5,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "{{ recipient.address }}",
            "fontSize": 8.5,
            "color": "#33475e",
            "lineHeight": 1.5,
            "autoHeight": true
          }
        },
        {
          "type": "text",
          "id": "寄件信息",
          "name": "寄件信息",
          "x": 5,
          "y": 56.5,
          "width": 55,
          "height": 5.5,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "寄件 {{ sender.name }} · {{ sender.city }}",
            "fontSize": 8.5,
            "color": "#5a6b7f"
          }
        },
        {
          "type": "text",
          "id": "订单信息",
          "name": "订单信息",
          "x": 60,
          "y": 56.5,
          "width": 35,
          "height": 5.5,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "订单 {{ shipment.orderNo }}",
            "fontSize": 8.5,
            "color": "#5a6b7f",
            "textAlign": "right"
          }
        },
        {
          "type": "rect",
          "id": "分隔线",
          "name": "分隔线",
          "x": 5,
          "y": 63.5,
          "width": 90,
          "height": 0.3,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "fill": "#d8e2ec",
            "stroke": "#d8e2ec",
            "strokeWidth": 0
          }
        },
        {
          "type": "text",
          "id": "明细标题",
          "name": "明细标题",
          "x": 5,
          "y": 65.5,
          "width": 40,
          "height": 5.5,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "包裹明细",
            "fontSize": 9,
            "fontWeight": "700",
            "color": "#0b2e59"
          }
        },
        {
          "type": "text",
          "id": "明细计数",
          "name": "明细计数",
          "x": 60,
          "y": 65.7,
          "width": 35,
          "height": 5.5,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "共 {{ shipment.parcelCount }} 件",
            "fontSize": 8,
            "color": "#5a6b7f",
            "textAlign": "right"
          }
        },
        {
          "type": "table",
          "id": "业务明细",
          "name": "业务明细",
          "x": 5,
          "y": 72,
          "width": 90,
          "height": 44,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "columns": [
              {
                "title": "包裹",
                "bind": "parcel",
                "width": 1,
                "align": "left"
              },
              {
                "title": "内件",
                "bind": "item",
                "width": 2,
                "align": "left"
              },
              {
                "title": "重量（kg）",
                "bind": "weight",
                "width": 1,
                "align": "right",
                "format": {
                  "type": "number",
                  "digits": 2
                }
              }
            ],
            "rows": [],
            "fontSize": 8.5,
            "heightMode": "auto",
            "padding": 1,
            "stripe": true,
            "stripeColor": "#eef4fb",
            "headerBackground": "#dce8f5",
            "headerColor": "#0b2e59",
            "headerFontSize": 8,
            "pagination": {
              "crossPage": false,
              "repeatHeader": true,
              "fixedRows": false,
              "rowsPerPage": 10,
              "fillEmptyRows": false,
              "positionMode": "fixed"
            }
          },
          "bindings": {
            "rows": "rows"
          }
        },
        {
          "type": "rect",
          "id": "路由色块",
          "name": "路由色块",
          "x": 5,
          "y": 117,
          "width": 90,
          "height": 13,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "fill": "#0b2e59",
            "stroke": "#0b2e59",
            "strokeWidth": 0.3,
            "radius": 1.5
          }
        },
        {
          "type": "text",
          "id": "路由标签",
          "name": "路由标签",
          "x": 9,
          "y": 118.2,
          "width": 40,
          "height": 4,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "分拣路由",
            "fontSize": 6.5,
            "color": "#9fc3e8"
          }
        },
        {
          "type": "text",
          "id": "路由代码",
          "name": "路由代码",
          "x": 9,
          "y": 122.3,
          "width": 82,
          "height": 6.5,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "{{ shipment.route }}",
            "fontSize": 11,
            "fontWeight": "700",
            "color": "#ffffff"
          }
        },
        {
          "type": "barcode",
          "id": "条码",
          "name": "条码",
          "x": 5,
          "y": 132.5,
          "width": 58,
          "height": 13,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "value": "{{ shipment.tracking }}",
            "format": "CODE128",
            "displayValue": true,
            "fontSize": 6.5
          }
        },
        {
          "type": "qrcode",
          "id": "二维码",
          "name": "二维码",
          "x": 76,
          "y": 132,
          "width": 13,
          "height": 13,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "value": "{{ shipment.tracking }}",
            "level": "M"
          }
        },
        {
          "type": "rect",
          "id": "页脚色条",
          "name": "页脚色条",
          "x": 0,
          "y": 147,
          "width": 100,
          "height": 3,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "fill": "#ff7a1a",
            "stroke": "#ff7a1a",
            "strokeWidth": 0
          }
        },
        {
          "type": "text",
          "id": "页脚文字",
          "name": "页脚文字",
          "x": 5,
          "y": 147.7,
          "width": 90,
          "height": 2.6,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "FE-SWIFT 风行速运 · 客服热线 95338 · www.feswift.cn",
            "fontSize": 5,
            "color": "#ffffff",
            "textAlign": "center",
            "verticalAlign": "middle"
          }
        }
      ],
      "templateId": "template-none"
    }
  ]
}
`,No=`import { createDesigner } from '@printstack/print-studio'

export function openTemplate(template: unknown) {
  const studio = createDesigner({ storage: false })
  window.addEventListener('pagehide', () => studio.dispose(), { once: true })
  studio.document.loadJson(JSON.stringify(template))
  return studio
}
`,Po=`const kinds = [
  '销售回款',
  '采购付款',
  '运费结算',
  '仓储服务费',
  '佣金结算',
  '售后退款',
  '暂扣押金',
] as const

const rows = Array.from({ length: 96 }, (_, index) => {
  const kind = kinds[index % kinds.length]
  const number = \`TX-\${4200 + index}\`
  if (kind === '售后退款') {
    return {
      number,
      kind,
      amount: -Number((38.5 + (index % 5) * 6.2).toFixed(2)),
    }
  }
  if (kind === '暂扣押金') {
    return { number, kind, amount: 200 + (index % 3) * 50 }
  }
  const amount = Number(
    (120 + ((index * 37) % 560) + (index % 9) * 1.7).toFixed(2),
  )
  return { number, kind, amount }
})

export const input = {
  rows,
  statement: {
    period: '2026-11',
    partner: '区域经销商结算中心',
    total: rows.reduce((total, row) => total + row.amount, 0),
  },
}
`,Fo=`import { input } from './data'
import { renderTemplate } from '../render'
import template from './template.json'

await renderTemplate(template, input)
`,Io=`{
  "version": "1.0",
  "name": "跨页对账单",
  "pages": [
    {
      "id": "main",
      "name": "打印页",
      "width": 210,
      "height": 297,
      "background": "#ffffff",
      "guides": [],
      "elements": [
        {
          "type": "table",
          "id": "业务明细",
          "name": "业务明细",
          "x": 12,
          "y": 36,
          "width": 186,
          "height": 175,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "columns": [
              {
                "title": "流水号",
                "bind": "number",
                "width": 2,
                "align": "left"
              },
              {
                "title": "业务类型",
                "bind": "kind",
                "width": 2,
                "align": "left"
              },
              {
                "title": "金额（元）",
                "bind": "amount",
                "width": 2,
                "align": "right",
                "format": {
                  "type": "thousand",
                  "digits": 2
                }
              }
            ],
            "rows": [],
            "fontSize": 9,
            "heightMode": "auto",
            "stripe": true,
            "stripeColor": "#f2f6f4",
            "headerBackground": "#14453d",
            "headerColor": "#ffffff",
            "headerFontSize": 9,
            "pagination": {
              "crossPage": true,
              "repeatHeader": true,
              "fixedRows": true,
              "rowsPerPage": 24,
              "fillEmptyRows": false,
              "positionMode": "fixed"
            },
            "summary": {
              "enabled": true,
              "position": "bottom",
              "scope": "eachPage",
              "columns": {
                "0": {
                  "type": "text",
                  "text": "本页小计"
                },
                "2": {
                  "type": "sum"
                }
              },
              "style": {
                "bold": true,
                "background": "#f4ecd4"
              }
            }
          },
          "bindings": {
            "rows": "rows"
          }
        },
        {
          "type": "text",
          "id": "期内合计",
          "name": "期内合计",
          "x": 12,
          "y": 250,
          "width": 186,
          "height": 9,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "期内合计 ¥{{ statement.total | thousand:2 }}",
            "fontSize": 12,
            "fontWeight": "700",
            "color": "#14453d"
          }
        }
      ],
      "templateId": "header",
      "margins": {
        "top": 34,
        "right": 12,
        "bottom": 17,
        "left": 12
      }
    }
  ],
  "templates": [
    {
      "id": "header",
      "name": "账期页眉与页码",
      "page": {
        "id": "header",
        "name": "打印页",
        "width": 210,
        "height": 297,
        "background": "#ffffff",
        "guides": [],
        "elements": [
          {
            "type": "rect",
            "id": "品牌头带",
            "name": "品牌头带",
            "x": 0,
            "y": 0,
            "width": 210,
            "height": 18,
            "locked": false,
            "visible": true,
            "rotation": 0,
            "opacity": 1,
            "props": {
              "fill": "#14453d",
              "stroke": "#14453d",
              "strokeWidth": 0.3
            }
          },
          {
            "type": "image",
            "id": "品牌LOGO",
            "name": "品牌LOGO",
            "x": 12,
            "y": 3,
            "width": 28,
            "height": 11.5,
            "locked": false,
            "visible": true,
            "rotation": 0,
            "opacity": 1,
            "props": {
              "src": "data:image/svg+xml,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20width%3D'250'%20height%3D'44'%3E%3Crect%20x%3D'4'%20y%3D'8'%20width%3D'28'%20height%3D'28'%20rx%3D'4'%20fill%3D'none'%20stroke%3D'%23c9a23f'%20stroke-width%3D'3.5'%2F%3E%3Cpath%20d%3D'M11%2028l7-12%207%2012'%20fill%3D'none'%20stroke%3D'%23c9a23f'%20stroke-width%3D'3.5'%20stroke-linecap%3D'round'%20stroke-linejoin%3D'round'%2F%3E%3Ctext%20x%3D'40'%20y%3D'28'%20font-family%3D'Arial%2Csans-serif'%20font-size%3D'20'%20font-weight%3D'bold'%20fill%3D'%23ffffff'%3EHENGXIN%3C%2Ftext%3E%3Ctext%20x%3D'41'%20y%3D'42'%20font-family%3D'sans-serif'%20font-size%3D'11'%20fill%3D'%23c9a23f'%3E%E6%81%92%E4%BF%A1%E5%AF%B9%E8%B4%A6%20FINANCE%3C%2Ftext%3E%3C%2Fsvg%3E",
              "fit": "contain"
            }
          },
          {
            "type": "text",
            "id": "标题",
            "name": "标题",
            "x": 52,
            "y": 5,
            "width": 60,
            "height": 8.5,
            "locked": false,
            "visible": true,
            "rotation": 0,
            "opacity": 1,
            "props": {
              "text": "月度对账单",
              "fontSize": 14,
              "fontWeight": "700",
              "color": "#ffffff"
            }
          },
          {
            "type": "text",
            "id": "账期信息",
            "name": "账期信息",
            "x": 110,
            "y": 5.5,
            "width": 88,
            "height": 7,
            "locked": false,
            "visible": true,
            "rotation": 0,
            "opacity": 1,
            "props": {
              "text": "账期 {{ statement.period }} · {{ statement.partner }}",
              "fontSize": 7.5,
              "color": "#e8d9ad",
              "textAlign": "right",
              "verticalAlign": "middle"
            }
          },
          {
            "type": "rect",
            "id": "品牌色条",
            "name": "品牌色条",
            "x": 0,
            "y": 18,
            "width": 210,
            "height": 1.3,
            "locked": false,
            "visible": true,
            "rotation": 0,
            "opacity": 1,
            "props": {
              "fill": "#c9a23f",
              "stroke": "#c9a23f",
              "strokeWidth": 0
            }
          },
          {
            "type": "text",
            "id": "页码",
            "name": "页码",
            "x": 12,
            "y": 284,
            "width": 186,
            "height": 6.5,
            "locked": false,
            "visible": true,
            "rotation": 0,
            "opacity": 1,
            "props": {
              "text": "恒信对账 · 第 {{ $document.pageNumber }} / {{ $document.pageCount }} 页",
              "fontSize": 8,
              "textAlign": "center",
              "color": "#6b7f77"
            }
          }
        ],
        "margins": {
          "top": 34,
          "right": 12,
          "bottom": 17,
          "left": 12
        }
      }
    }
  ],
  "followBlocks": [
    {
      "id": "totals",
      "name": "末页期内合计",
      "pageId": "main",
      "gap": 6,
      "elementIds": ["期内合计"],
      "target": {
        "kind": "element",
        "id": "业务明细"
      }
    }
  ]
}
`,Lo=`const tasks = [
  { bin: 'A-03', sku: 'S203', name: '标签盒', qty: 4, tote: 'T02' },
  { bin: 'A-01', sku: 'S005', name: '封箱胶带', qty: 8, tote: 'T01' },
  { bin: 'A-01', sku: 'S073', name: '塑封袋', qty: 12, tote: 'T01' },
  { bin: 'A-02', sku: 'S114', name: '气泡膜 50m', qty: 6, tote: 'T01' },
  { bin: 'A-03', sku: 'S256', name: '缠绕膜', qty: 9, tote: 'T02' },
  { bin: 'A-04', sku: 'S301', name: '托盘标签纸', qty: 15, tote: 'T03' },
  { bin: 'A-04', sku: 'S178', name: '警示胶带', qty: 7, tote: 'T03' },
  { bin: 'B-01', sku: 'B442', name: '钢制周转箱', qty: 3, tote: 'T04' },
  { bin: 'B-02', sku: 'B415', name: '树脂托盘', qty: 2, tote: 'T04' },
  { bin: 'B-03', sku: 'B508', name: '防静电周转筐', qty: 11, tote: 'T05' },
  { bin: 'B-04', sku: 'B233', name: '库房理货车', qty: 1, tote: 'T05' },
  { bin: 'C-01', sku: 'C062', name: '电动堆高车充电器', qty: 4, tote: 'T05' },
  { bin: 'C-02', sku: 'C118', name: '安全防护手套', qty: 24, tote: 'T05' },
  { bin: 'C-03', sku: 'C190', name: '库房巡检记录本', qty: 10, tote: 'T05' },
]

const totalQty = tasks.reduce((total, task) => total + task.qty, 0)
const routes = new Set(tasks.map((task) => task.bin.slice(0, 1))).size

export const input = {
  wave: {
    id: 'W-2026-042',
    zone: 'A/B/C 区',
    picker: '周工',
    routes,
    taskCount: tasks.length,
    totalQty,
  },
  rows: tasks.sort((left, right) => left.bin.localeCompare(right.bin)),
}
`,Ro=`import { input } from './data'
import { renderTemplate } from '../render'
import template from './template.json'

await renderTemplate(template, input)
`,zo=`{
  "version": "1.0",
  "name": "仓库拣货单",
  "pages": [
    {
      "id": "main",
      "name": "打印页",
      "width": 210,
      "height": 297,
      "background": "#ffffff",
      "guides": [],
      "elements": [
        {
          "type": "rect",
          "id": "品牌头带",
          "name": "品牌头带",
          "x": 0,
          "y": 0,
          "width": 210,
          "height": 20,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "fill": "#12324f",
            "stroke": "#12324f",
            "strokeWidth": 0.3
          }
        },
        {
          "type": "image",
          "id": "品牌LOGO",
          "name": "品牌LOGO",
          "x": 12,
          "y": 3.5,
          "width": 30,
          "height": 12,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "src": "data:image/svg+xml,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20width%3D'240'%20height%3D'44'%3E%3Crect%20x%3D'4'%20y%3D'8'%20width%3D'28'%20height%3D'28'%20rx%3D'5'%20fill%3D'%2300a6a6'%2F%3E%3Cpath%20d%3D'M10%2028h16M12%2021h12'%20stroke%3D'%230d2b45'%20stroke-width%3D'4'%20stroke-linecap%3D'round'%2F%3E%3Ctext%20x%3D'40'%20y%3D'28'%20font-family%3D'Arial%2Csans-serif'%20font-size%3D'20'%20font-weight%3D'bold'%20fill%3D'%23ffffff'%3EPANSHI%3C%2Ftext%3E%3Ctext%20x%3D'41'%20y%3D'42'%20font-family%3D'sans-serif'%20font-size%3D'11'%20fill%3D'%239fd4d4'%3E%E7%A3%90%E7%9F%B3%E4%BE%9B%E5%BA%94%E9%93%BE%20PANSHI%20SUPPLY%3C%2Ftext%3E%3C%2Fsvg%3E",
            "fit": "contain"
          }
        },
        {
          "type": "text",
          "id": "标题",
          "name": "标题",
          "x": 52,
          "y": 6,
          "width": 60,
          "height": 9,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "仓库拣货单",
            "fontSize": 15,
            "fontWeight": "700",
            "color": "#ffffff"
          }
        },
        {
          "type": "text",
          "id": "波次信息",
          "name": "波次信息",
          "x": 100,
          "y": 6.5,
          "width": 74,
          "height": 7,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "波次 {{ wave.id }} · {{ wave.zone }} · 拣货员 {{ wave.picker }}",
            "fontSize": 7.5,
            "color": "#bfe3e2",
            "textAlign": "right",
            "verticalAlign": "middle"
          }
        },
        {
          "type": "qrcode",
          "id": "复核二维码",
          "name": "复核二维码",
          "x": 185,
          "y": 2.5,
          "width": 15,
          "height": 15,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "value": "{{ wave.id }}",
            "level": "M",
            "background": "#ffffff",
            "color": "#12324f"
          }
        },
        {
          "type": "rect",
          "id": "品牌色条",
          "name": "品牌色条",
          "x": 0,
          "y": 20,
          "width": 210,
          "height": 1.4,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "fill": "#00a6a6",
            "stroke": "#00a6a6",
            "strokeWidth": 0
          }
        },
        {
          "type": "rect",
          "id": "汇总条底色",
          "name": "汇总条底色",
          "x": 12,
          "y": 36,
          "width": 186,
          "height": 8,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "fill": "#e6f2f2",
            "stroke": "#e6f2f2",
            "strokeWidth": 0,
            "radius": 1
          }
        },
        {
          "type": "text",
          "id": "汇总条",
          "name": "汇总条",
          "x": 16,
          "y": 36,
          "width": 178,
          "height": 8,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "本波次 {{ wave.routes }} 条路线 · {{ wave.taskCount }} 个任务 · 共 {{ wave.totalQty }} 件，按库位升序执行",
            "fontSize": 8.5,
            "color": "#12324f",
            "verticalAlign": "middle"
          }
        },
        {
          "type": "table",
          "id": "业务明细",
          "name": "业务明细",
          "x": 12,
          "y": 48,
          "width": 186,
          "height": 170,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "columns": [
              {
                "title": "库位",
                "bind": "bin",
                "width": 2,
                "align": "left"
              },
              {
                "title": "SKU",
                "bind": "sku",
                "width": 2,
                "align": "left"
              },
              {
                "title": "品名",
                "bind": "name",
                "width": 3,
                "align": "left"
              },
              {
                "title": "拣件数",
                "bind": "qty",
                "width": 1,
                "align": "right"
              },
              {
                "title": "周转箱",
                "bind": "tote",
                "width": 2,
                "align": "left"
              }
            ],
            "rows": [],
            "fontSize": 9,
            "heightMode": "auto",
            "stripe": true,
            "stripeColor": "#eef4f5",
            "headerBackground": "#12324f",
            "headerColor": "#ffffff",
            "headerFontSize": 9,
            "pagination": {
              "crossPage": true,
              "repeatHeader": true,
              "fixedRows": true,
              "rowsPerPage": 12,
              "fillEmptyRows": false,
              "positionMode": "fixed"
            }
          },
          "bindings": {
            "rows": "rows"
          }
        },
        {
          "type": "text",
          "id": "要求",
          "name": "要求",
          "x": 12,
          "y": 216,
          "width": 186,
          "height": 10,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "按周转箱号分拣，短拣在 SKU 旁标记，复核时扫描波次二维码。",
            "fontSize": 10,
            "color": "#33475e"
          }
        },
        {
          "type": "rect",
          "id": "交接区框",
          "name": "交接区框",
          "x": 12,
          "y": 230,
          "width": 186,
          "height": 24,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "fill": "#eef4f5",
            "stroke": "#12324f",
            "strokeWidth": 0.4,
            "radius": 1.5
          }
        },
        {
          "type": "text",
          "id": "交接拣货员",
          "name": "交接拣货员",
          "x": 12,
          "y": 230,
          "width": 62,
          "height": 24,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "拣货员签字：____________",
            "fontSize": 9,
            "color": "#33475e",
            "textAlign": "center",
            "verticalAlign": "middle"
          }
        },
        {
          "type": "rect",
          "id": "交接分隔一",
          "name": "交接分隔一",
          "x": 74,
          "y": 230,
          "width": 0.3,
          "height": 24,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "fill": "#9fb6c9",
            "stroke": "#9fb6c9",
            "strokeWidth": 0
          }
        },
        {
          "type": "text",
          "id": "交接复核",
          "name": "交接复核",
          "x": 74,
          "y": 230,
          "width": 62,
          "height": 24,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "复核签字：____________",
            "fontSize": 9,
            "color": "#33475e",
            "textAlign": "center",
            "verticalAlign": "middle"
          }
        },
        {
          "type": "rect",
          "id": "交接分隔二",
          "name": "交接分隔二",
          "x": 136,
          "y": 230,
          "width": 0.3,
          "height": 24,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "fill": "#9fb6c9",
            "stroke": "#9fb6c9",
            "strokeWidth": 0
          }
        },
        {
          "type": "text",
          "id": "交接时间",
          "name": "交接时间",
          "x": 136,
          "y": 230,
          "width": 62,
          "height": 24,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "交接时间：____________",
            "fontSize": 9,
            "color": "#33475e",
            "textAlign": "center",
            "verticalAlign": "middle"
          }
        }
      ]
    }
  ],
  "followBlocks": [
    {
      "id": "note",
      "name": "跟随作业要求与交接区",
      "pageId": "main",
      "gap": 6,
      "elementIds": [
        "要求",
        "交接区框",
        "交接拣货员",
        "交接分隔一",
        "交接复核",
        "交接分隔二",
        "交接时间"
      ],
      "target": {
        "kind": "element",
        "id": "业务明细"
      }
    }
  ]
}
`,Bo=`const products: [
  name: string,
  spec: string,
  price: number,
  memberPrice: number,
][] = [
  ['精品咖啡豆·耶加雪菲', '浅烘 250g', 68, 62],
  ['精品咖啡豆·曼特宁', '深烘 250g', 58, 52],
  ['挂耳咖啡 10 包装', '中度烘培', 42, 38],
  ['冷萃咖啡液 5 袋装', '冷萃原液', 49, 45],
  ['精品咖啡豆·瑰夏', '水洗 100g', 128, 118],
  ['桂花风味咖啡豆', '特调 250g', 55, 49],
]

export const input = {
  items: Array.from({ length: 48 }, (_, index) => {
    const [name, spec, price, memberPrice] = products[index % products.length]
    return {
      name,
      spec,
      price,
      memberPrice,
      sku: \`69\${String(482100000 + index * 13).padStart(10, '0')}\`,
    }
  }),
}
`,Vo=`import { input } from './data'
import { renderTemplate } from '../render'
import template from './template.json'

await renderTemplate(template, input)
`,Ho=`{
  "version": "1.0",
  "name": "商品价签",
  "pages": [
    {
      "id": "main",
      "name": "打印页",
      "width": 210,
      "height": 297,
      "background": "#ffffff",
      "guides": [],
      "elements": [
        {
          "type": "rect",
          "id": "价签边框",
          "name": "价签边框",
          "x": 8,
          "y": 8,
          "width": 60,
          "height": 43,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "fill": "#ffffff",
            "stroke": "#e2cdbd",
            "strokeWidth": 0.3,
            "radius": 1.5
          }
        },
        {
          "type": "rect",
          "id": "品牌条",
          "name": "品牌条",
          "x": 8,
          "y": 8,
          "width": 60,
          "height": 8.5,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "fill": "#c2571b",
            "stroke": "#c2571b",
            "strokeWidth": 0.3,
            "radius": 1.5
          }
        },
        {
          "type": "image",
          "id": "品牌LOGO",
          "name": "品牌LOGO",
          "x": 10.5,
          "y": 9.5,
          "width": 12,
          "height": 5.5,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "src": "data:image/svg+xml,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20width%3D'240'%20height%3D'44'%3E%3Ccircle%20cx%3D'18'%20cy%3D'22'%20r%3D'13'%20fill%3D'none'%20stroke%3D'%23ffe0c2'%20stroke-width%3D'4'%2F%3E%3Ccircle%20cx%3D'18'%20cy%3D'22'%20r%3D'5.5'%20fill%3D'%23ffe0c2'%2F%3E%3Ctext%20x%3D'40'%20y%3D'28'%20font-family%3D'Arial%2Csans-serif'%20font-size%3D'21'%20font-weight%3D'bold'%20fill%3D'%23ffffff'%3EOLLY%3C%2Ftext%3E%3Ctext%20x%3D'41'%20y%3D'42'%20font-family%3D'sans-serif'%20font-size%3D'11'%20fill%3D'%23ffe0c2'%3E%E7%B2%BE%E5%93%81%E7%94%9F%E6%B4%BB%20BOUTIQUE%3C%2Ftext%3E%3C%2Fsvg%3E",
            "fit": "contain"
          }
        },
        {
          "type": "text",
          "id": "商品名",
          "name": "商品名",
          "x": 23.5,
          "y": 9,
          "width": 43,
          "height": 6.5,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "{{ name }}",
            "fontSize": 8.5,
            "fontWeight": "700",
            "color": "#ffffff",
            "verticalAlign": "middle"
          }
        },
        {
          "type": "text",
          "id": "规格",
          "name": "规格",
          "x": 10.5,
          "y": 18.5,
          "width": 40,
          "height": 5,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "规格 {{ spec }}",
            "fontSize": 8,
            "color": "#5a4638"
          }
        },
        {
          "type": "text",
          "id": "商品编号",
          "name": "商品编号",
          "x": 10.5,
          "y": 24,
          "width": 40,
          "height": 4.5,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "{{ sku }}",
            "fontSize": 7,
            "color": "#9c8577"
          }
        },
        {
          "type": "text",
          "id": "售价",
          "name": "售价",
          "x": 10.5,
          "y": 29.5,
          "width": 30,
          "height": 9,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "¥{{ price | number:2 }}",
            "fontSize": 15,
            "fontWeight": "700",
            "color": "#b4500f"
          }
        },
        {
          "type": "text",
          "id": "会员价",
          "name": "会员价",
          "x": 10.5,
          "y": 40.5,
          "width": 30,
          "height": 4.5,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "会员 ¥{{ memberPrice | number:2 }}",
            "fontSize": 7.5,
            "color": "#9c8577"
          }
        },
        {
          "type": "barcode",
          "id": "条码",
          "name": "条码",
          "x": 40,
          "y": 38,
          "width": 26,
          "height": 12,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "value": "{{ sku }}",
            "format": "CODE128",
            "displayValue": false,
            "fontSize": 5.5
          }
        }
      ]
    }
  ],
  "repeatGroups": [
    {
      "id": "labels",
      "pageId": "main",
      "name": "标签排版",
      "elementIds": [
        "价签边框",
        "品牌条",
        "品牌LOGO",
        "商品名",
        "规格",
        "商品编号",
        "售价",
        "会员价",
        "条码"
      ],
      "collection": "items",
      "direction": "grid",
      "columns": 3,
      "gapX": 5,
      "gapY": 4
    }
  ]
}
`,Uo=`import { createDesigner } from '@printstack/print-studio'

import { renderTemplate } from '../render'

function createQualityLabel() {
  const studio = createDesigner({ storage: false })
  try {
    studio.document.rename('工厂质检标签')
    const page = studio.page.active
    studio.template.detach(page)
    page.update({ height: 40, name: '质检标签', width: 60 })
    page.elements.add({
      height: 10,
      props: {
        fill: '#14453d',
        stroke: '#14453d',
        strokeWidth: 0.3,
        radius: 1,
      },
      type: 'rect',
      width: 60,
      x: 0,
      y: 0,
    })
    page.elements.add({
      height: 10,
      props: {
        fontSize: 11,
        fontWeight: '700',
        color: '#ffffff',
        text: '质检标签 · {{ inspection.result }}',
        verticalAlign: 'middle',
      },
      type: 'text',
      width: 54,
      x: 3,
      y: 0,
    })
    page.elements.add({
      height: 22,
      props: {
        fontSize: 9,
        lineHeight: 1.5,
        text: '工单 {{ inspection.order }}\\n批次 {{ inspection.lot }}\\n{{ inspection.inspector }}',
      },
      type: 'text',
      width: 38,
      x: 3,
      y: 14,
    })
    page.elements.add({
      height: 12,
      props: {
        level: 'M',
        value: 'QC:{{ inspection.order }}:{{ inspection.lot }}',
      },
      type: 'qrcode',
      width: 12,
      x: 44,
      y: 22,
    })
    page.elements.add({
      height: 1.4,
      props: { fill: '#c9a23f', stroke: '#c9a23f', strokeWidth: 0 },
      type: 'rect',
      width: 60,
      x: 0,
      y: 38.6,
    })
    return studio.document.data
  } finally {
    studio.dispose()
  }
}

await renderTemplate(createQualityLabel(), {
  inspection: {
    order: 'WO-0842',
    lot: 'L-1204-A',
    result: '合格',
    inspector: '质检员 韩工',
  },
})
`,Wo=`import { createPrinter } from '@printstack/print-studio'

export interface PdfFile {
  blob: Blob
  name: string
}

declare global {
  interface Window {
    __pgOutput?: {
      pdf?: () => Promise<Blob | PdfFile[]>
      print?: () => Promise<void>
    }
  }
}

export function showPrintPreview(html: string) {
  const preview = document.createElement('iframe')
  preview.title = '打印成品'
  preview.style.cssText = 'display:block;width:100%;height:100dvh;border:0'
  preview.srcdoc = html
  document.body.replaceChildren(preview)
}

export async function renderTemplate(
  template: unknown,
  input: Record<string, unknown>,
  batch?: { input: Record<string, unknown>; name: string }[],
) {
  const printer = createPrinter()
  window.addEventListener('pagehide', () => printer.dispose(), { once: true })
  const { document: printDocument, skippedTypes } =
    printer.document.normalize(template)
  if (skippedTypes.length) console.warn('未注册的元素：', skippedTypes)

  const { html, warnings } = await printer.toHTML(printDocument, input)
  showPrintPreview(html)
  for (const warning of warnings) console.warn(warning)

  window.__pgOutput = {
    print: async () => {
      await printer.print(printDocument, input)
    },
    pdf: async () => {
      if (!batch) return (await printer.toPDF(printDocument, input)).blob
      const files: PdfFile[] = []
      for (const job of batch) {
        const { blob, warnings } = await printer.toPDF(printDocument, job.input)
        for (const warning of warnings) console.warn(job.name, warning)
        files.push({ blob, name: job.name })
      }
      return files
    },
  }
}
`,Go=`const rows = [
  { name: '燕麦奶咖（大杯）', qty: 2, amount: 46 },
  { name: '全麦三明治', qty: 1, amount: 22 },
  { name: '桂花拿铁', qty: 1, amount: 32 },
  { name: '黄油可颂', qty: 1, amount: 15 },
  { name: '提拉米苏切块', qty: 1, amount: 28 },
  { name: '冷萃瓶装 450ml', qty: 1, amount: 26 },
  { name: '手冲耶加雪菲', qty: 1, amount: 38 },
  { name: '伴手礼曲奇盒', qty: 1, amount: 42 },
]

const subtotal = rows.reduce((total, row) => total + row.amount, 0)
const discount = 25
const paid = subtotal - discount

export const input = {
  rows,
  sale: {
    shop: 'OLLY 烘焙 · 静安嘉里店',
    number: 'R-2026-041',
    cashier: '07',
    time: '14:31',
    member: '黄金会员 G-10824',
    subtotal,
    discount,
    paid,
    points: paid,
    lookup: 'RECEIPT:R-2026-041',
  },
}
`,Ko=`import { input } from './data'
import { renderTemplate } from '../render'
import template from './template.json'

await renderTemplate(template, input)
`,qo=`{
  "version": "1.0",
  "name": "零售小票",
  "pages": [
    {
      "id": "main",
      "name": "打印页",
      "width": 80,
      "height": 144,
      "background": "#ffffff",
      "guides": [],
      "elements": [
        {
          "type": "rect",
          "id": "品牌头带",
          "name": "品牌头带",
          "x": 0,
          "y": 0,
          "width": 80,
          "height": 18,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "fill": "#c2571b",
            "stroke": "#c2571b",
            "strokeWidth": 0.3
          }
        },
        {
          "type": "image",
          "id": "品牌LOGO",
          "name": "品牌LOGO",
          "x": 28,
          "y": 3.5,
          "width": 24,
          "height": 11,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "src": "data:image/svg+xml,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20width%3D'240'%20height%3D'44'%3E%3Ccircle%20cx%3D'18'%20cy%3D'22'%20r%3D'13'%20fill%3D'none'%20stroke%3D'%23ffe0c2'%20stroke-width%3D'4'%2F%3E%3Ccircle%20cx%3D'18'%20cy%3D'22'%20r%3D'5.5'%20fill%3D'%23ffe0c2'%2F%3E%3Ctext%20x%3D'40'%20y%3D'28'%20font-family%3D'Arial%2Csans-serif'%20font-size%3D'21'%20font-weight%3D'bold'%20fill%3D'%23ffffff'%3EOLLY%3C%2Ftext%3E%3Ctext%20x%3D'41'%20y%3D'42'%20font-family%3D'sans-serif'%20font-size%3D'11'%20fill%3D'%23ffe0c2'%3E%E7%B2%BE%E5%93%81%E7%94%9F%E6%B4%BB%20BOUTIQUE%3C%2Ftext%3E%3C%2Fsvg%3E",
            "fit": "contain"
          }
        },
        {
          "type": "text",
          "id": "门店信息",
          "name": "门店信息",
          "x": 5,
          "y": 20,
          "width": 70,
          "height": 5.5,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "{{ sale.shop }}",
            "fontSize": 8.5,
            "textAlign": "center",
            "color": "#5a4638"
          }
        },
        {
          "type": "text",
          "id": "交易信息",
          "name": "交易信息",
          "x": 5,
          "y": 26.5,
          "width": 70,
          "height": 9,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "单号 {{ sale.number }}  收银 {{ sale.cashier }} · {{ sale.time }}\\n会员 {{ sale.member }}",
            "fontSize": 8,
            "lineHeight": 1.4,
            "color": "#7a6a5e"
          }
        },
        {
          "type": "table",
          "id": "业务明细",
          "name": "业务明细",
          "x": 5,
          "y": 37,
          "width": 70,
          "height": 56,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "columns": [
              {
                "title": "商品",
                "bind": "name",
                "width": 3,
                "align": "left"
              },
              {
                "title": "数量",
                "bind": "qty",
                "width": 1,
                "align": "left"
              },
              {
                "title": "小计",
                "bind": "amount",
                "width": 2,
                "align": "right",
                "format": {
                  "type": "number",
                  "digits": 2
                }
              }
            ],
            "rows": [],
            "fontSize": 8.5,
            "heightMode": "auto",
            "padding": 1,
            "stripe": true,
            "stripeColor": "#fdf3ea",
            "headerBackground": "#c2571b",
            "headerColor": "#ffffff",
            "headerFontSize": 8,
            "pagination": {
              "crossPage": false,
              "repeatHeader": true,
              "fixedRows": false,
              "rowsPerPage": 10,
              "fillEmptyRows": false,
              "positionMode": "fixed"
            }
          },
          "bindings": {
            "rows": "rows"
          }
        },
        {
          "type": "rect",
          "id": "结算底色",
          "name": "结算底色",
          "x": 5,
          "y": 93.5,
          "width": 70,
          "height": 26,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "fill": "#fdf3ea",
            "stroke": "#e8cdb2",
            "strokeWidth": 0.3,
            "radius": 1.5
          }
        },
        {
          "type": "text",
          "id": "应收",
          "name": "应收",
          "x": 8,
          "y": 95.5,
          "width": 64,
          "height": 5.5,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "原价 ¥{{ sale.subtotal | number:2 }}  优惠 ¥{{ sale.discount | number:2 }}",
            "fontSize": 8,
            "color": "#5a4638"
          }
        },
        {
          "type": "text",
          "id": "实收",
          "name": "实收",
          "x": 8,
          "y": 101.5,
          "width": 64,
          "height": 8,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "实收 ¥{{ sale.paid | number:2 }}",
            "fontSize": 12.5,
            "fontWeight": "700",
            "color": "#b4500f"
          }
        },
        {
          "type": "text",
          "id": "积分",
          "name": "积分",
          "x": 8,
          "y": 110.5,
          "width": 64,
          "height": 5,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "本单积分 +{{ sale.points }} · 会员日双倍",
            "fontSize": 7.5,
            "color": "#9c8577"
          }
        },
        {
          "type": "text",
          "id": "售后",
          "name": "售后",
          "x": 5,
          "y": 121.5,
          "width": 70,
          "height": 4.5,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "扫码查询电子凭证 · olly.cn",
            "fontSize": 7.5,
            "textAlign": "center",
            "color": "#9c8577"
          }
        },
        {
          "type": "qrcode",
          "id": "二维码",
          "name": "二维码",
          "x": 32.5,
          "y": 126.5,
          "width": 15,
          "height": 15,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "value": "{{ sale.lookup }}",
            "level": "M"
          }
        }
      ],
      "templateId": "template-none"
    }
  ]
}
`,Jo=`const catalog: [name: string, unit: number][] = [
  ['重型纸箱 40×30×25', 3.8],
  ['缓冲气柱卷 50m', 12.5],
  ['封箱胶带 48mm×150m', 4.2],
  ['缠绕膜 50cm 500g', 6.8],
  ['托盘标签纸 100×150', 9.6],
  ['钢制周转箱 600×400×280', 145.0],
  ['防静电周转筐 400×300', 22.4],
  ['电动堆高车充电器', 386.0],
  ['树脂托盘 1200×1000', 96.5],
  ['库房安全警示带 200m', 15.2],
]

const RMB_DIGITS = '零壹贰叁肆伍陆柒捌玖'

function upperFour(section: string): string {
  const units = ['', '拾', '佰', '仟']
  let text = ''
  let pendingZero = false
  for (let i = 0; i < section.length; i += 1) {
    const digit = Number(section[i])
    if (digit === 0) {
      pendingZero = text.length > 0
    } else {
      if (pendingZero) text += '零'
      text += RMB_DIGITS[digit] + units[section.length - 1 - i]
      pendingZero = false
    }
  }
  return text
}

function toRMBUpper(amount: number): string {
  const bigUnits = ['', '万', '亿']
  const [yuan, fen = '00'] = amount.toFixed(2).split('.')
  const groups: string[] = []
  for (let end = yuan.length; end > 0; end -= 4) {
    groups.unshift(yuan.slice(Math.max(0, end - 4), end))
  }
  let intText = ''
  groups.forEach((group, index) => {
    const text = upperFour(group)
    if (!text) return
    if (intText && group[0] === '0') intText += '零'
    intText += text + bigUnits[groups.length - 1 - index]
  })
  let decText = ''
  const jiao = Number(fen[0])
  const cent = Number(fen[1])
  if (jiao > 0) decText += RMB_DIGITS[jiao] + '角'
  else if (cent > 0) decText += '零'
  if (cent > 0) decText += RMB_DIGITS[cent] + '分'
  return (intText || '零') + '元' + (decText || '整')
}

const rows = Array.from({ length: 60 }, (_, index) => {
  const [name, unit] = catalog[index % catalog.length]
  const qty = (index % 4) + 2
  return {
    name,
    qty,
    amount: Number((qty * unit).toFixed(2)),
  }
})

const total = Number(rows.reduce((sum, row) => sum + row.amount, 0).toFixed(2))

export const input = {
  order: {
    no: 'SO-2026-0261',
    date: '2026-11-25',
    customer: '华东设备服务中心',
    delivery: '仓库自提 · 苏南干线',
    contact: '赵砚青 137 5566 8890',
    total,
    totalUpper: toRMBUpper(total),
    supplier: {
      name: '磐石供应链有限公司',
      contact: '赵砚青',
      phone: '137 5566 8890',
      address: '苏州市工业园区磐石智造园 8 号栋',
    },
    buyer: {
      name: '华东设备服务中心',
      contact: '钱书瑶',
      phone: '139 0155 2276',
      address: '南京市建邺区江东中路 108 号 16 层',
    },
  },
  rows,
}
`,Yo=`import { input } from './data'
import { renderTemplate } from '../render'
import template from './template.json'

await renderTemplate(template, input)
`,Xo=`{
  "version": "1.0",
  "name": "销售订单",
  "pages": [
    {
      "id": "main",
      "name": "打印页",
      "width": 210,
      "height": 297,
      "background": "#ffffff",
      "guides": [],
      "elements": [
        {
          "type": "table",
          "id": "业务明细",
          "name": "业务明细",
          "x": 12,
          "y": 49,
          "width": 186,
          "height": 170,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "columns": [
              {
                "title": "商品",
                "bind": "name",
                "width": 3,
                "align": "left"
              },
              {
                "title": "数量",
                "bind": "qty",
                "width": 1,
                "align": "right"
              },
              {
                "title": "金额（元）",
                "bind": "amount",
                "width": 2,
                "align": "right",
                "format": {
                  "type": "number",
                  "digits": 2
                }
              }
            ],
            "rows": [],
            "fontSize": 9,
            "heightMode": "auto",
            "stripe": true,
            "stripeColor": "#eef4f5",
            "headerBackground": "#12324f",
            "headerColor": "#ffffff",
            "headerFontSize": 9,
            "pagination": {
              "crossPage": true,
              "repeatHeader": true,
              "fixedRows": true,
              "rowsPerPage": 16,
              "fillEmptyRows": false,
              "positionMode": "fixed"
            },
            "summary": {
              "enabled": true,
              "position": "bottom",
              "scope": "lastPage",
              "columns": {
                "0": {
                  "type": "text",
                  "text": "订单合计"
                },
                "2": {
                  "type": "sum"
                }
              },
              "style": {
                "bold": true,
                "background": "#d9efee"
              }
            }
          },
          "bindings": {
            "rows": "rows"
          }
        },
        {
          "type": "rect",
          "id": "合计框",
          "name": "合计框",
          "x": 12,
          "y": 224,
          "width": 186,
          "height": 14,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "fill": "#f2f7f7",
            "stroke": "#12324f",
            "strokeWidth": 0.4,
            "radius": 1.5
          }
        },
        {
          "type": "text",
          "id": "合计大写",
          "name": "合计大写",
          "x": 16,
          "y": 224,
          "width": 124,
          "height": 14,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "合计金额（大写）：{{ order.totalUpper }}",
            "fontSize": 9.5,
            "fontWeight": "700",
            "color": "#12324f",
            "verticalAlign": "middle"
          }
        },
        {
          "type": "text",
          "id": "合计金额",
          "name": "合计金额",
          "x": 142,
          "y": 224,
          "width": 52,
          "height": 14,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "¥{{ order.total | number:2 }}",
            "fontSize": 11,
            "fontWeight": "700",
            "color": "#12324f",
            "textAlign": "right",
            "verticalAlign": "middle"
          }
        },
        {
          "type": "rect",
          "id": "供应商框",
          "name": "供应商框",
          "x": 12,
          "y": 241,
          "width": 91,
          "height": 24,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "fill": "#ffffff",
            "stroke": "#b9c9d6",
            "strokeWidth": 0.3,
            "radius": 1.5
          }
        },
        {
          "type": "text",
          "id": "供应商标题",
          "name": "供应商标题",
          "x": 16,
          "y": 242.5,
          "width": 83,
          "height": 4.5,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "供应商（卖方）",
            "fontSize": 7,
            "color": "#5a7d8c"
          }
        },
        {
          "type": "text",
          "id": "供应商名称",
          "name": "供应商名称",
          "x": 16,
          "y": 247.5,
          "width": 83,
          "height": 6,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "{{ order.supplier.name }}",
            "fontSize": 9,
            "fontWeight": "700",
            "color": "#12324f"
          }
        },
        {
          "type": "text",
          "id": "供应商联系",
          "name": "供应商联系",
          "x": 16,
          "y": 254.5,
          "width": 83,
          "height": 4.5,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "联系人：{{ order.supplier.contact }}    电话：{{ order.supplier.phone }}",
            "fontSize": 8,
            "color": "#33475e"
          }
        },
        {
          "type": "text",
          "id": "供应商地址",
          "name": "供应商地址",
          "x": 16,
          "y": 259.5,
          "width": 83,
          "height": 4.5,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "{{ order.supplier.address }}",
            "fontSize": 7.5,
            "color": "#5a6b7f"
          }
        },
        {
          "type": "rect",
          "id": "采购方框",
          "name": "采购方框",
          "x": 107,
          "y": 241,
          "width": 91,
          "height": 24,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "fill": "#ffffff",
            "stroke": "#b9c9d6",
            "strokeWidth": 0.3,
            "radius": 1.5
          }
        },
        {
          "type": "text",
          "id": "采购方标题",
          "name": "采购方标题",
          "x": 111,
          "y": 242.5,
          "width": 83,
          "height": 4.5,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "采购方（买方）",
            "fontSize": 7,
            "color": "#5a7d8c"
          }
        },
        {
          "type": "text",
          "id": "采购方名称",
          "name": "采购方名称",
          "x": 111,
          "y": 247.5,
          "width": 83,
          "height": 6,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "{{ order.buyer.name }}",
            "fontSize": 9,
            "fontWeight": "700",
            "color": "#12324f"
          }
        },
        {
          "type": "text",
          "id": "采购方联系",
          "name": "采购方联系",
          "x": 111,
          "y": 254.5,
          "width": 83,
          "height": 4.5,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "联系人：{{ order.buyer.contact }}    电话：{{ order.buyer.phone }}",
            "fontSize": 8,
            "color": "#33475e"
          }
        },
        {
          "type": "text",
          "id": "采购方地址",
          "name": "采购方地址",
          "x": 111,
          "y": 259.5,
          "width": 83,
          "height": 4.5,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "{{ order.buyer.address }}",
            "fontSize": 7.5,
            "color": "#5a6b7f"
          }
        },
        {
          "type": "rect",
          "id": "签收区框",
          "name": "签收区框",
          "x": 12,
          "y": 268,
          "width": 186,
          "height": 28,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "fill": "#f2f7f7",
            "stroke": "#12324f",
            "strokeWidth": 0.4,
            "radius": 1.5
          }
        },
        {
          "type": "text",
          "id": "签收制单",
          "name": "签收制单",
          "x": 12,
          "y": 268,
          "width": 62,
          "height": 28,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "制单：____________",
            "fontSize": 9,
            "color": "#33475e",
            "textAlign": "center",
            "verticalAlign": "middle"
          }
        },
        {
          "type": "rect",
          "id": "签收分隔一",
          "name": "签收分隔一",
          "x": 74,
          "y": 268,
          "width": 0.3,
          "height": 28,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "fill": "#9fb6c9",
            "stroke": "#9fb6c9",
            "strokeWidth": 0
          }
        },
        {
          "type": "text",
          "id": "签收审核",
          "name": "签收审核",
          "x": 74,
          "y": 268,
          "width": 62,
          "height": 28,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "审核：____________",
            "fontSize": 9,
            "color": "#33475e",
            "textAlign": "center",
            "verticalAlign": "middle"
          }
        },
        {
          "type": "rect",
          "id": "签收分隔二",
          "name": "签收分隔二",
          "x": 136,
          "y": 268,
          "width": 0.3,
          "height": 28,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "fill": "#9fb6c9",
            "stroke": "#9fb6c9",
            "strokeWidth": 0
          }
        },
        {
          "type": "text",
          "id": "签收批准",
          "name": "签收批准",
          "x": 136,
          "y": 268,
          "width": 62,
          "height": 28,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "批准：____________",
            "fontSize": 9,
            "color": "#33475e",
            "textAlign": "center",
            "verticalAlign": "middle"
          }
        },
        {
          "type": "ellipse",
          "id": "印章圆环",
          "name": "印章圆环",
          "x": 152,
          "y": 269,
          "width": 24,
          "height": 24,
          "locked": false,
          "visible": true,
          "rotation": -10,
          "opacity": 1,
          "props": {
            "fill": "transparent",
            "stroke": "#d0342c",
            "strokeWidth": 0.7
          }
        },
        {
          "type": "text",
          "id": "印章单位",
          "name": "印章单位",
          "x": 152,
          "y": 271,
          "width": 24,
          "height": 4,
          "locked": false,
          "visible": true,
          "rotation": -10,
          "opacity": 1,
          "props": {
            "text": "磐石供应链",
            "fontSize": 5.5,
            "color": "#d0342c",
            "textAlign": "center"
          }
        },
        {
          "type": "text",
          "id": "印章星标",
          "name": "印章星标",
          "x": 152,
          "y": 275.5,
          "width": 24,
          "height": 6,
          "locked": false,
          "visible": true,
          "rotation": -10,
          "opacity": 1,
          "props": {
            "text": "★",
            "fontSize": 11,
            "color": "#d0342c",
            "textAlign": "center"
          }
        },
        {
          "type": "text",
          "id": "印章文字",
          "name": "印章文字",
          "x": 152,
          "y": 281.5,
          "width": 24,
          "height": 4,
          "locked": false,
          "visible": true,
          "rotation": -10,
          "opacity": 1,
          "props": {
            "text": "合同专用章",
            "fontSize": 5.5,
            "color": "#d0342c",
            "textAlign": "center"
          }
        }
      ],
      "templateId": "order-heading",
      "margins": {
        "top": 48,
        "right": 12,
        "bottom": 15,
        "left": 12
      }
    }
  ],
  "templates": [
    {
      "id": "order-heading",
      "name": "订单页眉",
      "page": {
        "id": "order-heading",
        "name": "打印页",
        "width": 210,
        "height": 297,
        "background": "#ffffff",
        "guides": [],
        "elements": [
          {
            "type": "rect",
            "id": "品牌头带",
            "name": "品牌头带",
            "x": 0,
            "y": 0,
            "width": 210,
            "height": 20,
            "locked": false,
            "visible": true,
            "rotation": 0,
            "opacity": 1,
            "props": {
              "fill": "#12324f",
              "stroke": "#12324f",
              "strokeWidth": 0.3
            }
          },
          {
            "type": "image",
            "id": "品牌LOGO",
            "name": "品牌LOGO",
            "x": 12,
            "y": 3.5,
            "width": 30,
            "height": 12,
            "locked": false,
            "visible": true,
            "rotation": 0,
            "opacity": 1,
            "props": {
              "src": "data:image/svg+xml,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20width%3D'240'%20height%3D'44'%3E%3Crect%20x%3D'4'%20y%3D'8'%20width%3D'28'%20height%3D'28'%20rx%3D'5'%20fill%3D'%2300a6a6'%2F%3E%3Cpath%20d%3D'M10%2028h16M12%2021h12'%20stroke%3D'%230d2b45'%20stroke-width%3D'4'%20stroke-linecap%3D'round'%2F%3E%3Ctext%20x%3D'40'%20y%3D'28'%20font-family%3D'Arial%2Csans-serif'%20font-size%3D'20'%20font-weight%3D'bold'%20fill%3D'%23ffffff'%3EPANSHI%3C%2Ftext%3E%3Ctext%20x%3D'41'%20y%3D'42'%20font-family%3D'sans-serif'%20font-size%3D'11'%20fill%3D'%239fd4d4'%3E%E7%A3%90%E7%9F%B3%E4%BE%9B%E5%BA%94%E9%93%BE%20PANSHI%20SUPPLY%3C%2Ftext%3E%3C%2Fsvg%3E",
              "fit": "contain"
            }
          },
          {
            "type": "text",
            "id": "标题",
            "name": "标题",
            "x": 52,
            "y": 6,
            "width": 60,
            "height": 9,
            "locked": false,
            "visible": true,
            "rotation": 0,
            "opacity": 1,
            "props": {
              "text": "销售订单",
              "fontSize": 15,
              "fontWeight": "700",
              "color": "#ffffff"
            }
          },
          {
            "type": "text",
            "id": "单据信息",
            "name": "单据信息",
            "x": 120,
            "y": 6.5,
            "width": 78,
            "height": 7,
            "locked": false,
            "visible": true,
            "rotation": 0,
            "opacity": 1,
            "props": {
              "text": "订单 {{ order.no }} · {{ order.date }}",
              "fontSize": 7.5,
              "color": "#bfe3e2",
              "textAlign": "right",
              "verticalAlign": "middle"
            }
          },
          {
            "type": "rect",
            "id": "品牌色条",
            "name": "品牌色条",
            "x": 0,
            "y": 20,
            "width": 210,
            "height": 1.4,
            "locked": false,
            "visible": true,
            "rotation": 0,
            "opacity": 1,
            "props": {
              "fill": "#00a6a6",
              "stroke": "#00a6a6",
              "strokeWidth": 0
            }
          },
          {
            "type": "text",
            "id": "客户信息",
            "name": "客户信息",
            "x": 12,
            "y": 26,
            "width": 186,
            "height": 8,
            "locked": false,
            "visible": true,
            "rotation": 0,
            "opacity": 1,
            "props": {
              "text": "客户：{{ order.customer }}    交付：{{ order.delivery }}    联系人：{{ order.contact }}",
              "fontSize": 9.5,
              "color": "#33475e"
            }
          },
          {
            "type": "rect",
            "id": "条款框",
            "name": "条款框",
            "x": 12,
            "y": 248,
            "width": 186,
            "height": 36,
            "locked": false,
            "visible": true,
            "rotation": 0,
            "opacity": 1,
            "props": {
              "fill": "#f7fafc",
              "stroke": "#b9c9d6",
              "strokeWidth": 0.3,
              "radius": 1.5
            }
          },
          {
            "type": "text",
            "id": "条款标题",
            "name": "条款标题",
            "x": 16,
            "y": 249.5,
            "width": 80,
            "height": 4.5,
            "locked": false,
            "visible": true,
            "rotation": 0,
            "opacity": 1,
            "props": {
              "text": "条款与备注",
              "fontSize": 7.5,
              "fontWeight": "700",
              "color": "#33475e"
            }
          },
          {
            "type": "text",
            "id": "条款一",
            "name": "条款一",
            "x": 16,
            "y": 254.5,
            "width": 178,
            "height": 5,
            "locked": false,
            "visible": true,
            "rotation": 0,
            "opacity": 1,
            "props": {
              "text": "1. 付款条件：月结 30 天，逾期按日 0.05% 支付违约金。",
              "fontSize": 7.5,
              "color": "#5a6b7f"
            }
          },
          {
            "type": "text",
            "id": "条款二",
            "name": "条款二",
            "x": 16,
            "y": 260,
            "width": 178,
            "height": 5,
            "locked": false,
            "visible": true,
            "rotation": 0,
            "opacity": 1,
            "props": {
              "text": "2. 验收标准：到货 7 日内按订单数量与规格验收，逾期视为合格。",
              "fontSize": 7.5,
              "color": "#5a6b7f"
            }
          },
          {
            "type": "text",
            "id": "条款三",
            "name": "条款三",
            "x": 16,
            "y": 265.5,
            "width": 178,
            "height": 5,
            "locked": false,
            "visible": true,
            "rotation": 0,
            "opacity": 1,
            "props": {
              "text": "3. 本订单经双方盖章后生效，传真件与扫描件具有同等法律效力。",
              "fontSize": 7.5,
              "color": "#5a6b7f"
            }
          },
          {
            "type": "text",
            "id": "开户信息",
            "name": "开户信息",
            "x": 12,
            "y": 288.5,
            "width": 186,
            "height": 4.5,
            "locked": false,
            "visible": true,
            "rotation": 0,
            "opacity": 1,
            "props": {
              "text": "磐石供应链有限公司 · 开户行：苏州银行工业园支行 · 账号：3021 8800 6688 2190 · www.panshi-supply.cn",
              "fontSize": 6.5,
              "color": "#8aa3ad",
              "textAlign": "center"
            }
          }
        ],
        "margins": {
          "top": 48,
          "right": 12,
          "bottom": 15,
          "left": 12
        }
      }
    }
  ],
  "followBlocks": [
    {
      "id": "closing",
      "name": "结算签收区",
      "pageId": "main",
      "gap": 10,
      "elementIds": [
        "合计框",
        "合计大写",
        "合计金额",
        "供应商框",
        "供应商标题",
        "供应商名称",
        "供应商联系",
        "供应商地址",
        "采购方框",
        "采购方标题",
        "采购方名称",
        "采购方联系",
        "采购方地址",
        "签收区框",
        "签收制单",
        "签收分隔一",
        "签收审核",
        "签收分隔二",
        "签收批准",
        "印章圆环",
        "印章单位",
        "印章星标",
        "印章文字"
      ],
      "target": {
        "kind": "element",
        "id": "业务明细"
      }
    }
  ]
}
`,Zo=`export const input = {
  items: [
    'A-01-01',
    'A-01-02',
    'A-01-03',
    'A-01-04',
    'A-02-01',
    'A-02-02',
    'A-02-03',
    'A-02-04',
    'B-01-01',
    'B-01-02',
    'B-01-03',
    'B-01-04',
  ].map((location) => ({
    location,
    zone: location.startsWith('A') ? '常温区' : '重货区',
    handling: location.startsWith('A') ? '先进先出' : '底层存放',
    inventory: \`BIN:\${location}:C2026-11\`,
  })),
}
`,Qo=`import { input } from './data'
import { renderTemplate } from '../render'
import template from './template.json'

await renderTemplate(template, input)
`,$o=`{
  "version": "1.0",
  "name": "仓库货架标签",
  "pages": [
    {
      "id": "main",
      "name": "打印页",
      "width": 100,
      "height": 150,
      "background": "#ffffff",
      "guides": [],
      "elements": [
        {
          "type": "rect",
          "id": "货架边框",
          "name": "货架边框",
          "x": 6,
          "y": 6,
          "width": 88,
          "height": 40,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "fill": "#ffffff",
            "stroke": "#b9c9d6",
            "strokeWidth": 0.3,
            "radius": 1
          }
        },
        {
          "type": "rect",
          "id": "分区色条",
          "name": "分区色条",
          "x": 6,
          "y": 6,
          "width": 3,
          "height": 40,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "fill": "#00a6a6",
            "stroke": "#00a6a6",
            "strokeWidth": 0
          }
        },
        {
          "type": "text",
          "id": "库位",
          "name": "库位",
          "x": 12,
          "y": 8.5,
          "width": 50,
          "height": 10,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "{{ location }}",
            "fontSize": 17,
            "fontWeight": "700",
            "color": "#12324f"
          }
        },
        {
          "type": "text",
          "id": "品牌角标",
          "name": "品牌角标",
          "x": 64,
          "y": 9,
          "width": 27,
          "height": 5,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "PANSHI 磐石",
            "fontSize": 6.5,
            "color": "#8aa3ad",
            "textAlign": "right"
          }
        },
        {
          "type": "text",
          "id": "库区",
          "name": "库区",
          "x": 12,
          "y": 20,
          "width": 60,
          "height": 5.5,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "{{ zone }} · {{ handling }}",
            "fontSize": 8,
            "color": "#5a6b7f"
          }
        },
        {
          "type": "barcode",
          "id": "条码",
          "name": "条码",
          "x": 12,
          "y": 27.5,
          "width": 50,
          "height": 13,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "value": "{{ location }}",
            "format": "CODE128",
            "displayValue": true,
            "fontSize": 6.5
          }
        },
        {
          "type": "qrcode",
          "id": "二维码",
          "name": "二维码",
          "x": 70,
          "y": 23,
          "width": 17,
          "height": 17,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "value": "{{ inventory }}",
            "level": "M"
          }
        }
      ],
      "templateId": "template-none"
    }
  ],
  "repeatGroups": [
    {
      "id": "labels",
      "pageId": "main",
      "name": "标签排版",
      "elementIds": [
        "货架边框",
        "分区色条",
        "库位",
        "品牌角标",
        "库区",
        "条码",
        "二维码"
      ],
      "collection": "items",
      "direction": "vertical",
      "columns": 1,
      "gapX": 0,
      "gapY": 5
    }
  ]
}
`,es=`export const input = {
  shipment: {
    tracking: 'SF102600118',
    service: '次晨达 · 保价 ¥2,000',
    route: 'GBA-SZ → CTU-WL07 → CD-GX3B',
    orderNo: 'SO-81207645',
    parcelCount: 6,
  },
  recipient: {
    name: '林晚晴',
    phone: '138 0214 6690',
    address: '四川省成都市武侯区天府三街 199 号 A 座 12 层 1206 室',
  },
  sender: {
    name: '风行速运华南仓',
    city: '深圳',
  },
  rows: [
    {
      parcel: '01/06',
      item: '无线降噪耳机（星空白）',
      weight: 0.86,
    },
    {
      parcel: '02/06',
      item: '全棉四件套（莫兰迪灰）',
      weight: 1.94,
    },
    {
      parcel: '03/06',
      item: '机械键盘 87 键',
      weight: 0.72,
    },
    {
      parcel: '04/06',
      item: '保温杯 500ml',
      weight: 0.38,
    },
    {
      parcel: '05/06',
      item: '儿童绘本套装（全 8 册）',
      weight: 1.05,
    },
    {
      parcel: '06/06',
      item: '羽绒服（男款 L）',
      weight: 0.68,
    },
  ],
}
`,ts=`import { input } from './data'
import { renderTemplate } from '../render'
import template from './template.json'

await renderTemplate(template, input)
`,ns=`{
  "version": "1.0",
  "name": "快递面单",
  "pages": [
    {
      "id": "main",
      "name": "打印页",
      "width": 100,
      "height": 150,
      "background": "#ffffff",
      "guides": [],
      "elements": [
        {
          "type": "rect",
          "id": "品牌头带",
          "name": "品牌头带",
          "x": 0,
          "y": 0,
          "width": 100,
          "height": 16,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "fill": "#0b2e59",
            "stroke": "#0b2e59",
            "strokeWidth": 0.3
          }
        },
        {
          "type": "image",
          "id": "品牌LOGO",
          "name": "品牌LOGO",
          "x": 5,
          "y": 3,
          "width": 26,
          "height": 10,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "src": "data:image/svg+xml,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20width%3D'240'%20height%3D'44'%3E%3Cpath%20d%3D'M4%2032L16%2010l6%2010%208-14'%20fill%3D'none'%20stroke%3D'%23ff7a1a'%20stroke-width%3D'5.5'%20stroke-linecap%3D'round'%20stroke-linejoin%3D'round'%2F%3E%3Ctext%20x%3D'38'%20y%3D'28'%20font-family%3D'Arial%2Csans-serif'%20font-size%3D'20'%20font-weight%3D'bold'%20fill%3D'%23ffffff'%3EFE-SWIFT%3C%2Ftext%3E%3Ctext%20x%3D'39'%20y%3D'42'%20font-family%3D'sans-serif'%20font-size%3D'11'%20fill%3D'%239fc3e8'%3E%E9%A3%8E%E8%A1%8C%E9%80%9F%E8%BF%90%20EXPRESS%3C%2Ftext%3E%3C%2Fsvg%3E",
            "fit": "contain"
          }
        },
        {
          "type": "text",
          "id": "服务信息",
          "name": "服务信息",
          "x": 54,
          "y": 5.5,
          "width": 41,
          "height": 5.5,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "标准快递 · {{ shipment.service }}",
            "fontSize": 7,
            "color": "#cfe0f2",
            "textAlign": "right",
            "verticalAlign": "middle"
          }
        },
        {
          "type": "text",
          "id": "运单大号",
          "name": "运单大号",
          "x": 5,
          "y": 18.5,
          "width": 66,
          "height": 8,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "{{ shipment.tracking }}",
            "fontSize": 14,
            "fontWeight": "700",
            "color": "#0b2e59"
          }
        },
        {
          "type": "text",
          "id": "安检标识",
          "name": "安检标识",
          "x": 70,
          "y": 20.5,
          "width": 25,
          "height": 5.5,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "电子面单 · 已安检",
            "fontSize": 6.5,
            "color": "#8aa3bd",
            "textAlign": "right",
            "verticalAlign": "middle"
          }
        },
        {
          "type": "rect",
          "id": "收件卡片",
          "name": "收件卡片",
          "x": 5,
          "y": 29.5,
          "width": 90,
          "height": 24,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "fill": "#eef4fb",
            "stroke": "#c9d9ea",
            "strokeWidth": 0.3,
            "radius": 1.5
          }
        },
        {
          "type": "rect",
          "id": "收件角标",
          "name": "收件角标",
          "x": 5,
          "y": 29.5,
          "width": 13,
          "height": 7,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "fill": "#ff7a1a",
            "stroke": "#ff7a1a",
            "strokeWidth": 0.3,
            "radius": 1.5
          }
        },
        {
          "type": "text",
          "id": "收件角标文字",
          "name": "收件角标文字",
          "x": 5,
          "y": 29.5,
          "width": 13,
          "height": 7,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "收 件",
            "fontSize": 7,
            "color": "#ffffff",
            "textAlign": "center",
            "verticalAlign": "middle"
          }
        },
        {
          "type": "text",
          "id": "收件人",
          "name": "收件人",
          "x": 20,
          "y": 30,
          "width": 73,
          "height": 6.5,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "{{ recipient.name }}   {{ recipient.phone }}",
            "fontSize": 9.5,
            "fontWeight": "700"
          }
        },
        {
          "type": "text",
          "id": "收件地址",
          "name": "收件地址",
          "x": 9,
          "y": 37,
          "width": 82,
          "height": 15.5,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "{{ recipient.address }}",
            "fontSize": 8.5,
            "color": "#33475e",
            "lineHeight": 1.5,
            "autoHeight": true
          }
        },
        {
          "type": "text",
          "id": "寄件信息",
          "name": "寄件信息",
          "x": 5,
          "y": 56.5,
          "width": 55,
          "height": 5.5,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "寄件 {{ sender.name }} · {{ sender.city }}",
            "fontSize": 8.5,
            "color": "#5a6b7f"
          }
        },
        {
          "type": "text",
          "id": "订单信息",
          "name": "订单信息",
          "x": 60,
          "y": 56.5,
          "width": 35,
          "height": 5.5,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "订单 {{ shipment.orderNo }}",
            "fontSize": 8.5,
            "color": "#5a6b7f",
            "textAlign": "right"
          }
        },
        {
          "type": "rect",
          "id": "分隔线",
          "name": "分隔线",
          "x": 5,
          "y": 63.5,
          "width": 90,
          "height": 0.3,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "fill": "#d8e2ec",
            "stroke": "#d8e2ec",
            "strokeWidth": 0
          }
        },
        {
          "type": "text",
          "id": "明细标题",
          "name": "明细标题",
          "x": 5,
          "y": 65.5,
          "width": 40,
          "height": 5.5,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "包裹明细",
            "fontSize": 9,
            "fontWeight": "700",
            "color": "#0b2e59"
          }
        },
        {
          "type": "text",
          "id": "明细计数",
          "name": "明细计数",
          "x": 60,
          "y": 65.7,
          "width": 35,
          "height": 5.5,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "共 {{ shipment.parcelCount }} 件",
            "fontSize": 8,
            "color": "#5a6b7f",
            "textAlign": "right"
          }
        },
        {
          "type": "table",
          "id": "业务明细",
          "name": "业务明细",
          "x": 5,
          "y": 72,
          "width": 90,
          "height": 44,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "columns": [
              {
                "title": "包裹",
                "bind": "parcel",
                "width": 1,
                "align": "left"
              },
              {
                "title": "内件",
                "bind": "item",
                "width": 2,
                "align": "left"
              },
              {
                "title": "重量（kg）",
                "bind": "weight",
                "width": 1,
                "align": "right",
                "format": {
                  "type": "number",
                  "digits": 2
                }
              }
            ],
            "rows": [],
            "fontSize": 8.5,
            "heightMode": "auto",
            "padding": 1,
            "stripe": true,
            "stripeColor": "#eef4fb",
            "headerBackground": "#dce8f5",
            "headerColor": "#0b2e59",
            "headerFontSize": 8,
            "pagination": {
              "crossPage": false,
              "repeatHeader": true,
              "fixedRows": false,
              "rowsPerPage": 10,
              "fillEmptyRows": false,
              "positionMode": "fixed"
            }
          },
          "bindings": {
            "rows": "rows"
          }
        },
        {
          "type": "rect",
          "id": "路由色块",
          "name": "路由色块",
          "x": 5,
          "y": 117,
          "width": 90,
          "height": 13,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "fill": "#0b2e59",
            "stroke": "#0b2e59",
            "strokeWidth": 0.3,
            "radius": 1.5
          }
        },
        {
          "type": "text",
          "id": "路由标签",
          "name": "路由标签",
          "x": 9,
          "y": 118.2,
          "width": 40,
          "height": 4,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "分拣路由",
            "fontSize": 6.5,
            "color": "#9fc3e8"
          }
        },
        {
          "type": "text",
          "id": "路由代码",
          "name": "路由代码",
          "x": 9,
          "y": 122.3,
          "width": 82,
          "height": 6.5,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "{{ shipment.route }}",
            "fontSize": 11,
            "fontWeight": "700",
            "color": "#ffffff"
          }
        },
        {
          "type": "barcode",
          "id": "条码",
          "name": "条码",
          "x": 5,
          "y": 132.5,
          "width": 58,
          "height": 13,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "value": "{{ shipment.tracking }}",
            "format": "CODE128",
            "displayValue": true,
            "fontSize": 6.5
          }
        },
        {
          "type": "qrcode",
          "id": "二维码",
          "name": "二维码",
          "x": 76,
          "y": 132,
          "width": 13,
          "height": 13,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "value": "{{ shipment.tracking }}",
            "level": "M"
          }
        },
        {
          "type": "rect",
          "id": "页脚色条",
          "name": "页脚色条",
          "x": 0,
          "y": 147,
          "width": 100,
          "height": 3,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "fill": "#ff7a1a",
            "stroke": "#ff7a1a",
            "strokeWidth": 0
          }
        },
        {
          "type": "text",
          "id": "页脚文字",
          "name": "页脚文字",
          "x": 5,
          "y": 147.7,
          "width": 90,
          "height": 2.6,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "FE-SWIFT 风行速运 · 客服热线 95338 · www.feswift.cn",
            "fontSize": 5,
            "color": "#ffffff",
            "textAlign": "center",
            "verticalAlign": "middle"
          }
        }
      ],
      "templateId": "template-none"
    }
  ],
  "dataSources": [
    {
      "key": "shipment",
      "label": "运单",
      "type": "object",
      "schema": [
        {
          "name": "tracking",
          "type": "string"
        },
        {
          "name": "service",
          "type": "string"
        },
        {
          "name": "route",
          "type": "string"
        },
        {
          "name": "orderNo",
          "type": "string"
        },
        {
          "name": "parcelCount",
          "type": "number"
        }
      ]
    },
    {
      "key": "recipient",
      "label": "收件方",
      "type": "object",
      "schema": [
        {
          "name": "name",
          "type": "string"
        },
        {
          "name": "phone",
          "type": "string"
        },
        {
          "name": "address",
          "type": "string"
        }
      ]
    },
    {
      "key": "sender",
      "label": "寄件方",
      "type": "object",
      "schema": [
        {
          "name": "name",
          "type": "string"
        },
        {
          "name": "city",
          "type": "string"
        }
      ]
    },
    {
      "key": "rows",
      "label": "包裹明细",
      "type": "array",
      "schema": [
        {
          "name": "parcel",
          "type": "string"
        },
        {
          "name": "item",
          "type": "string"
        },
        {
          "name": "weight",
          "type": "number"
        }
      ]
    }
  ]
}
`,rs=`import template from '../../batch-pdf/template.json'
import { batch, input } from '../../batch-pdf/data'
import { renderTemplate } from '../../render'

await renderTemplate(template, input, batch)
`,is=`import { createDesigner, defineElement } from '@printstack/print-studio'

import template from './template.json'

const badge = defineElement({
  type: 'guide-badge',
  label: '业务徽章',
  icon: 'app',
  order: 90,
  defaultSize: { width: 60, height: 12 },
  inspectorSections: [],
  createProps: () => ({ label: '复核通过' }),
  toHtml: ({ props }) =>
    \`<strong>\${props.label === '复核通过' ? '复核通过' : '待复核'}</strong>\`,
  async toPdf({ draw, node, props }) {
    await draw.text({
      x: node.x,
      y: node.y,
      width: node.width,
      height: node.height,
      text: String(props.label),
      color: '#18334f',
      fontFamily: 'Microsoft YaHei',
      fontSizePt: 14,
      fontWeight: 700,
      align: 'left',
      verticalAlign: 'top',
      lineHeight: 1.2,
      letterSpacingPt: 0,
    })
  },
})
const studio = createDesigner({
  resources: [{ elements: () => [badge] }],
  storage: false,
})
window.addEventListener('pagehide', () => studio.dispose(), { once: true })
studio.document.loadJson(JSON.stringify(template))
await studio.mount({ el: document.body })
`,as=`{
  "version": "1.0",
  "name": "业务徽章",
  "pages": [
    {
      "id": "main",
      "name": "打印页",
      "width": 100,
      "height": 150,
      "background": "#ffffff",
      "guides": [],
      "elements": [
        {
          "type": "guide-badge",
          "id": "badge",
          "name": "业务徽章",
          "x": 16,
          "y": 12,
          "width": 60,
          "height": 9,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "label": "复核通过"
          }
        }
      ],
      "templateId": "template-none"
    }
  ]
}
`,os=`import template from '../../shipping-label/template.json'
import { input } from '../../shipping-label/data'
import { renderTemplate } from '../../render'

await renderTemplate(template, input)
`,ss=`import template from '../../product-label/template.json'
import { input } from '../../product-label/data'
import { renderTemplate } from '../../render'

await renderTemplate(template, input)
`,cs=`import template from '../../shipping-label/template.json'
import { openTemplate } from '../../designer'

const studio = openTemplate(template)
try {
  studio.document.loadJson('{invalid json')
} catch (error) {
  document.body.textContent = \`已捕获：\${String(error)}\`
}
`,ls=`import template from '../../shipping-label/template.json'
import { openTemplate } from '../../designer'

const studio = openTemplate(template)
const panel = document.createElement('pre')
const documentName = studio.document.data.name
const rename = document.createElement('button')
rename.textContent = '重命名文档'
document.body.append(rename, panel)
const unsubscribe = studio.events.on('document:changed', () => {
  panel.textContent += \`document:changed：\${studio.document.data.name}\\n\`
})
window.addEventListener('pagehide', unsubscribe, { once: true })
let version = 0
rename.onclick = () => studio.document.rename(\`\${documentName} \${++version}\`)
`,us=`import { definePlugin } from '@printstack/print-studio'

import { openTemplate } from '../../designer'
import template from '../../shipping-label/template.json'

const studio = openTemplate(template)
const plugin = definePlugin({
  manifest: {
    apiVersion: '1.0',
    id: 'docs:template-audit',
    version: '1.0.0',
    permissions: ['events', 'commands'],
  },
  setup(context) {
    context.commands.register({
      id: 'docs.audit-template',
      title: '检查当前模板',
      group: 'help',
      run() {
        console.info('当前模板：', studio.document.data.name)
      },
    })
    return context.events.on('selection:changed', ({ ids }) =>
      console.info('已选择：', ids.length),
    )
  },
})
await studio.use(plugin)
await studio.mount({ el: document.body })
`,ds=`import template from '../../sales-order/template.json'
import { input } from '../../sales-order/data'
import { renderTemplate } from '../../render'

await renderTemplate(template, input)
`,fs=`import template from '../../shipping-label/template.json'
import { openTemplate } from '../../designer'

const studio = openTemplate(template)
const toolbar = document.createElement('button')
toolbar.textContent = '卸载设计器'
const host = document.createElement('div')
host.style.cssText = 'height:calc(100% - 36px);min-height:0'
document.body.append(toolbar, host)
await studio.mount({ el: host })
let mounted = true
toolbar.onclick = async () => {
  toolbar.disabled = true
  try {
    if (mounted) studio.unmount()
    else await studio.mount({ el: host })
    mounted = !mounted
    toolbar.textContent = mounted ? '卸载设计器' : '重新挂载设计器'
  } finally {
    toolbar.disabled = false
  }
}
`,ps=`import template from '../../sales-order/template.json'
import { input } from '../../sales-order/data'
import { renderTemplate } from '../../render'

await renderTemplate(template, input)
`,ms=`import template from '../../multi-page-report/template.json'
import { input } from '../../multi-page-report/data'
import { renderTemplate } from '../../render'

await renderTemplate(template, input)
`,hs=`import template from '../../shipping-label/template.json'
import { openTemplate } from '../../designer'
import { input } from '../../shipping-label/data'

const studio = openTemplate(template)
const preview = await studio.preview(input, { container: document.body })
window.addEventListener('pagehide', () => preview.close(), { once: true })
`,gs=`import template from '../../shipping-label/template.json'
import { input } from '../../shipping-label/data'
import { renderTemplate } from '../../render'

await renderTemplate(template, input)
`,_s=`import template from '../../shipping-label/template.json'
import { openTemplate } from '../../designer'

const studio = openTemplate(template)
await studio.mount({ el: document.body })
`,vs=`import template from '../../shipping-label/template.json'
import { input } from '../../shipping-label/data'
import { renderTemplate } from '../../render'

await renderTemplate(template, input)
`,ys=`import template from '../../shipping-label/template.json'
import { openTemplate } from '../../designer'

const studio = openTemplate(template)
const panel = document.createElement('pre')
const rename = document.createElement('button')
rename.textContent = '重命名文档'
document.body.append(rename, panel)
const update = () => {
  panel.textContent = JSON.stringify(studio.state.getSnapshot(), null, 2)
}
const unsubscribe = studio.state.subscribe(update)
window.addEventListener('pagehide', unsubscribe, { once: true })
rename.onclick = () => studio.document.rename('状态已更新')
update()
`,bs=`import template from '../../warehouse-order/template.json'
import { input } from '../../warehouse-order/data'
import { renderTemplate } from '../../render'

await renderTemplate(template, input)
`,xs=`import template from '../../shipping-label/template.json'
import { openTemplate } from '../../designer'

const studio = openTemplate(template)
document.body.textContent = \`\${studio.document.data.name} · \${studio.document.data.dataSources?.length ?? 0} 个数据源\`
`,Ss=`import template from '../../sales-order/template.json'
import { openTemplate } from '../../designer'

const studio = openTemplate(template)
const page = studio.page.active.data
if (!page) throw new Error('模板没有页面')
document.body.textContent = \`\${page.width} × \${page.height} mm · 页边距 \${JSON.stringify(page.margins)}\`
`,Cs=`import template from '../../shipping-label/template.json'
import { openTemplate } from '../../designer'

const studio = openTemplate(template)
const saved = JSON.stringify(studio.document.data)
studio.document.rename('临时名称')
studio.document.loadJson(saved)
document.body.textContent = \`已恢复：\${studio.document.data.name}\`
`,ws=`import template from '../../product-label/template.json'
import { input } from '../../product-label/data'
import { renderTemplate } from '../../render'

await renderTemplate(template, input)
`,Ts=`import { createDesigner } from '@printstack/print-studio'

import template from '../../shipping-label/template.json'
import { input } from '../../shipping-label/data'

const key = 'docs:workspace-template'
const studio = createDesigner({
  storage: false,
  onSave: async (snapshot) =>
    localStorage.setItem(key, JSON.stringify(snapshot)),
})
window.addEventListener('pagehide', () => studio.dispose(), { once: true })
const saved = localStorage.getItem(key)
studio.document.loadJson(saved ?? JSON.stringify(template))
if (!saved) {
  for (const source of studio.dataSource.list) {
    studio.dataSource.upsert({
      ...source,
      sampleData: input[source.key as keyof typeof input],
    })
  }
}
await studio.mount({ el: document.body })
`,Es=`export const input = {
  movement: {
    no: 'WH-2026-0328',
    type: '采购入库',
    date: '2026-11-26',
    site: '东区一号仓 · 收货月台 3',
    operator: '李工',
    supplier: {
      name: '苏州启程工业材料有限公司',
      contact: '徐海峰',
      phone: '0512 6652 3380',
      address: '苏州市相城区黄埭镇潘阳工业园兴业路 22 号',
    },
    buyer: {
      name: '磐石供应链东区一号仓',
      contact: '李工',
      phone: '0512 8866 7021',
      address: '苏州市吴中区东创路 88 号 3 号月台',
    },
  },
  rows: [
    { sku: 'M-104', name: '纸箱 40×30×25', qty: 80, status: '合格' },
    { sku: 'M-109', name: '封箱胶带', qty: 12, status: '复检' },
    { sku: 'M-112', name: '缓冲气泡膜 50m', qty: 60, status: '合格' },
    { sku: 'M-118', name: '缠绕膜 50cm', qty: 45, status: '合格' },
    { sku: 'M-121', name: '托盘标签纸 100×150', qty: 200, status: '合格' },
    { sku: 'M-126', name: '钢制周转箱 600×400', qty: 18, status: '待检' },
    { sku: 'M-133', name: '树脂托盘 1200×1000', qty: 30, status: '合格' },
    { sku: 'M-140', name: '防静电周转筐', qty: 56, status: '合格' },
    { sku: 'M-147', name: '库房警示胶带', qty: 90, status: '合格' },
  ],
}
`,Ds=`import { input } from './data'
import { renderTemplate } from '../render'
import template from './template.json'

await renderTemplate(template, input)
`,Os=`{
  "version": "1.0",
  "name": "出入库单",
  "pages": [
    {
      "id": "main",
      "name": "打印页",
      "width": 210,
      "height": 297,
      "background": "#ffffff",
      "guides": [],
      "elements": [
        {
          "type": "rect",
          "id": "品牌头带",
          "name": "品牌头带",
          "x": 0,
          "y": 0,
          "width": 210,
          "height": 20,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "fill": "#12324f",
            "stroke": "#12324f",
            "strokeWidth": 0.3
          }
        },
        {
          "type": "image",
          "id": "品牌LOGO",
          "name": "品牌LOGO",
          "x": 12,
          "y": 3.5,
          "width": 30,
          "height": 12,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "src": "data:image/svg+xml,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20width%3D'240'%20height%3D'44'%3E%3Crect%20x%3D'4'%20y%3D'8'%20width%3D'28'%20height%3D'28'%20rx%3D'5'%20fill%3D'%2300a6a6'%2F%3E%3Cpath%20d%3D'M10%2028h16M12%2021h12'%20stroke%3D'%230d2b45'%20stroke-width%3D'4'%20stroke-linecap%3D'round'%2F%3E%3Ctext%20x%3D'40'%20y%3D'28'%20font-family%3D'Arial%2Csans-serif'%20font-size%3D'20'%20font-weight%3D'bold'%20fill%3D'%23ffffff'%3EPANSHI%3C%2Ftext%3E%3Ctext%20x%3D'41'%20y%3D'42'%20font-family%3D'sans-serif'%20font-size%3D'11'%20fill%3D'%239fd4d4'%3E%E7%A3%90%E7%9F%B3%E4%BE%9B%E5%BA%94%E9%93%BE%20PANSHI%20SUPPLY%3C%2Ftext%3E%3C%2Fsvg%3E",
            "fit": "contain"
          }
        },
        {
          "type": "text",
          "id": "标题",
          "name": "标题",
          "x": 52,
          "y": 6,
          "width": 60,
          "height": 9,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "出入库单",
            "fontSize": 15,
            "fontWeight": "700",
            "color": "#ffffff"
          }
        },
        {
          "type": "text",
          "id": "单据信息",
          "name": "单据信息",
          "x": 110,
          "y": 6.5,
          "width": 88,
          "height": 7,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "单号 {{ movement.no }} · {{ movement.date }}",
            "fontSize": 7.5,
            "color": "#bfe3e2",
            "textAlign": "right",
            "verticalAlign": "middle"
          }
        },
        {
          "type": "rect",
          "id": "品牌色条",
          "name": "品牌色条",
          "x": 0,
          "y": 20,
          "width": 210,
          "height": 1.4,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "fill": "#00a6a6",
            "stroke": "#00a6a6",
            "strokeWidth": 0
          }
        },
        {
          "type": "text",
          "id": "库区信息",
          "name": "库区信息",
          "x": 12,
          "y": 26,
          "width": 186,
          "height": 8,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "类型 {{ movement.type }}    仓库 {{ movement.site }}    经办 {{ movement.operator }}",
            "fontSize": 9.5,
            "color": "#33475e"
          }
        },
        {
          "type": "table",
          "id": "业务明细",
          "name": "业务明细",
          "x": 12,
          "y": 44,
          "width": 186,
          "height": 170,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "columns": [
              {
                "title": "SKU",
                "bind": "sku",
                "width": 2,
                "align": "left"
              },
              {
                "title": "品名",
                "bind": "name",
                "width": 3,
                "align": "left"
              },
              {
                "title": "实收",
                "bind": "qty",
                "width": 1,
                "align": "right"
              },
              {
                "title": "状态",
                "bind": "status",
                "width": 2,
                "align": "left"
              }
            ],
            "rows": [],
            "fontSize": 9,
            "heightMode": "auto",
            "stripe": true,
            "stripeColor": "#eef4f5",
            "headerBackground": "#12324f",
            "headerColor": "#ffffff",
            "headerFontSize": 9,
            "pagination": {
              "crossPage": false,
              "repeatHeader": true,
              "fixedRows": true,
              "rowsPerPage": 12,
              "fillEmptyRows": true,
              "positionMode": "fixed"
            }
          },
          "bindings": {
            "rows": "rows"
          }
        },
        {
          "type": "rect",
          "id": "供应商框",
          "name": "供应商框",
          "x": 12,
          "y": 158,
          "width": 91,
          "height": 26,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "fill": "#ffffff",
            "stroke": "#b9c9d6",
            "strokeWidth": 0.3,
            "radius": 1.5
          }
        },
        {
          "type": "text",
          "id": "供应商标题",
          "name": "供应商标题",
          "x": 16,
          "y": 159.5,
          "width": 83,
          "height": 4.5,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "供应商（发货方）",
            "fontSize": 7,
            "color": "#5a7d8c"
          }
        },
        {
          "type": "text",
          "id": "供应商名称",
          "name": "供应商名称",
          "x": 16,
          "y": 164.5,
          "width": 83,
          "height": 6,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "{{ movement.supplier.name }}",
            "fontSize": 9,
            "fontWeight": "700",
            "color": "#12324f"
          }
        },
        {
          "type": "text",
          "id": "供应商联系",
          "name": "供应商联系",
          "x": 16,
          "y": 171.5,
          "width": 83,
          "height": 4.5,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "联系人：{{ movement.supplier.contact }}    电话：{{ movement.supplier.phone }}",
            "fontSize": 8,
            "color": "#33475e"
          }
        },
        {
          "type": "text",
          "id": "供应商地址",
          "name": "供应商地址",
          "x": 16,
          "y": 176.5,
          "width": 83,
          "height": 6.5,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "{{ movement.supplier.address }}",
            "fontSize": 7.5,
            "color": "#5a6b7f",
            "autoHeight": true
          }
        },
        {
          "type": "rect",
          "id": "收货方框",
          "name": "收货方框",
          "x": 107,
          "y": 158,
          "width": 91,
          "height": 26,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "fill": "#ffffff",
            "stroke": "#b9c9d6",
            "strokeWidth": 0.3,
            "radius": 1.5
          }
        },
        {
          "type": "text",
          "id": "收货方标题",
          "name": "收货方标题",
          "x": 111,
          "y": 159.5,
          "width": 83,
          "height": 4.5,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "收货方（本仓）",
            "fontSize": 7,
            "color": "#5a7d8c"
          }
        },
        {
          "type": "text",
          "id": "收货方名称",
          "name": "收货方名称",
          "x": 111,
          "y": 164.5,
          "width": 83,
          "height": 6,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "{{ movement.buyer.name }}",
            "fontSize": 9,
            "fontWeight": "700",
            "color": "#12324f"
          }
        },
        {
          "type": "text",
          "id": "收货方联系",
          "name": "收货方联系",
          "x": 111,
          "y": 171.5,
          "width": 83,
          "height": 4.5,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "联系人：{{ movement.buyer.contact }}    电话：{{ movement.buyer.phone }}",
            "fontSize": 8,
            "color": "#33475e"
          }
        },
        {
          "type": "text",
          "id": "收货方地址",
          "name": "收货方地址",
          "x": 111,
          "y": 176.5,
          "width": 83,
          "height": 6.5,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "{{ movement.buyer.address }}",
            "fontSize": 7.5,
            "color": "#5a6b7f",
            "autoHeight": true
          }
        },
        {
          "type": "rect",
          "id": "签收区框",
          "name": "签收区框",
          "x": 12,
          "y": 188,
          "width": 186,
          "height": 30,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "fill": "#f2f7f7",
            "stroke": "#12324f",
            "strokeWidth": 0.4,
            "radius": 1.5
          }
        },
        {
          "type": "text",
          "id": "签收库管",
          "name": "签收库管",
          "x": 12,
          "y": 188,
          "width": 62,
          "height": 30,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "库管确认：____________",
            "fontSize": 9,
            "color": "#33475e",
            "textAlign": "center",
            "verticalAlign": "middle"
          }
        },
        {
          "type": "rect",
          "id": "签收分隔一",
          "name": "签收分隔一",
          "x": 74,
          "y": 188,
          "width": 0.3,
          "height": 30,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "fill": "#9fb6c9",
            "stroke": "#9fb6c9",
            "strokeWidth": 0
          }
        },
        {
          "type": "text",
          "id": "签收主管",
          "name": "签收主管",
          "x": 74,
          "y": 188,
          "width": 62,
          "height": 30,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "主管审批：____________",
            "fontSize": 9,
            "color": "#33475e",
            "textAlign": "center",
            "verticalAlign": "middle"
          }
        },
        {
          "type": "rect",
          "id": "签收分隔二",
          "name": "签收分隔二",
          "x": 136,
          "y": 188,
          "width": 0.3,
          "height": 30,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "fill": "#9fb6c9",
            "stroke": "#9fb6c9",
            "strokeWidth": 0
          }
        },
        {
          "type": "text",
          "id": "签收日期",
          "name": "签收日期",
          "x": 136,
          "y": 188,
          "width": 62,
          "height": 30,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "确认日期：____________",
            "fontSize": 9,
            "color": "#33475e",
            "textAlign": "center",
            "verticalAlign": "middle"
          }
        },
        {
          "type": "ellipse",
          "id": "印章圆环",
          "name": "印章圆环",
          "x": 152,
          "y": 189.5,
          "width": 26,
          "height": 26,
          "locked": false,
          "visible": true,
          "rotation": -8,
          "opacity": 1,
          "props": {
            "fill": "transparent",
            "stroke": "#d0342c",
            "strokeWidth": 0.7
          }
        },
        {
          "type": "text",
          "id": "印章单位",
          "name": "印章单位",
          "x": 152,
          "y": 191.5,
          "width": 26,
          "height": 4,
          "locked": false,
          "visible": true,
          "rotation": -8,
          "opacity": 1,
          "props": {
            "text": "磐石供应链",
            "fontSize": 5.5,
            "color": "#d0342c",
            "textAlign": "center"
          }
        },
        {
          "type": "text",
          "id": "印章星标",
          "name": "印章星标",
          "x": 152,
          "y": 196,
          "width": 26,
          "height": 6.5,
          "locked": false,
          "visible": true,
          "rotation": -8,
          "opacity": 1,
          "props": {
            "text": "★",
            "fontSize": 11,
            "color": "#d0342c",
            "textAlign": "center"
          }
        },
        {
          "type": "text",
          "id": "印章文字",
          "name": "印章文字",
          "x": 152,
          "y": 202.5,
          "width": 26,
          "height": 4,
          "locked": false,
          "visible": true,
          "rotation": -8,
          "opacity": 1,
          "props": {
            "text": "仓储专用章",
            "fontSize": 5.5,
            "color": "#d0342c",
            "textAlign": "center"
          }
        },
        {
          "type": "text",
          "id": "开户信息",
          "name": "开户信息",
          "x": 12,
          "y": 291,
          "width": 186,
          "height": 4.5,
          "locked": false,
          "visible": true,
          "rotation": 0,
          "opacity": 1,
          "props": {
            "text": "磐石供应链有限公司 · 开户行：苏州银行工业园支行 · 账号：3021 8800 6688 2190 · www.panshi-supply.cn",
            "fontSize": 6.5,
            "color": "#8aa3ad",
            "textAlign": "center"
          }
        }
      ]
    }
  ]
}
`,ks=[{id:`shipping-label`,label:`快递面单`},{id:`product-label`,label:`商品价签`},{id:`shelf-label`,label:`仓库货架标签`},{id:`batch-codes`,label:`资产盘点标签`},{id:`sales-order`,label:`销售订单`},{id:`warehouse-order`,label:`出入库单`},{id:`pick-list`,label:`仓库拣货单`},{id:`retail-receipt`,label:`零售小票`},{id:`multi-page-report`,label:`跨页对账单`},{id:`batch-pdf`,label:`批量面单 PDF`}],As=[{id:`workspace`,label:`嵌入设计器与保存`,template:`shipping-label`,helpers:[`data`]},{id:`quick-start`,label:`设计器实例快速体验`,template:`shipping-label`,helpers:[`designer`]},{id:`mount-designer`,label:`命令式挂载与卸载`,template:`shipping-label`,helpers:[`designer`]},{id:`order-full`,label:`从模板到销售订单`,template:`sales-order`,helpers:[`data`,`render`]},{id:`data-binding`,label:`数据源与表达式绑定`,template:`shipping-label`,helpers:[`data`,`render`]},{id:`tutorial-create-template`,label:`加载模板与数据源`,template:`shipping-label`,helpers:[`designer`]},{id:`tutorial-page-size`,label:`纸张尺寸与页边距`,template:`sales-order`,helpers:[`designer`]},{id:`tutorial-save-load`,label:`模板序列化与恢复`,template:`shipping-label`,helpers:[`designer`]},{id:`output`,label:`HTML 与 PDF 导出`,template:`multi-page-report`,helpers:[`data`,`render`]},{id:`batch-export`,label:`批量导出独立 PDF`,template:`batch-pdf`,helpers:[`data`,`render`]},{id:`renderer`,label:`纯输出运行时`,template:`shipping-label`,helpers:[`data`,`render`]},{id:`events`,label:`监听文档事件`,template:`shipping-label`,helpers:[`designer`]},{id:`state`,label:`读取设计器状态`,template:`shipping-label`,helpers:[`designer`]},{id:`elements`,label:`内置打印元素`,template:`product-label`,helpers:[`data`,`render`]},{id:`tutorial-style-layout`,label:`元素样式与图层`,template:`product-label`,helpers:[`data`,`render`]},{id:`layout`,label:`页面母版与跟随区块`,template:`sales-order`,helpers:[`data`,`render`]},{id:`table-fill`,label:`固定行数自动补空行`,template:`warehouse-order`,helpers:[`data`,`render`]},{id:`preview`,label:`查看打印预览`,template:`shipping-label`,helpers:[`designer`,`data`]},{id:`print`,label:`浏览器打印`,template:`shipping-label`,helpers:[`data`,`render`]},{id:`customization`,label:`注册自定义元素插件`,template:`tutorials/customization`},{id:`extension`,label:`注册业务扩展`,template:`shipping-label`,helpers:[`designer`]},{id:`errors`,label:`捕获无效模板错误`,template:`shipping-label`,helpers:[`designer`]}],js=Object.assign({"../examples/batch-codes/data.ts":Do,"../examples/batch-codes/main.ts":Oo,"../examples/batch-codes/template.json":ko,"../examples/batch-pdf/data.ts":Ao,"../examples/batch-pdf/main.ts":jo,"../examples/batch-pdf/template.json":Mo,"../examples/designer.ts":No,"../examples/multi-page-report/data.ts":Po,"../examples/multi-page-report/main.ts":Fo,"../examples/multi-page-report/template.json":Io,"../examples/pick-list/data.ts":Lo,"../examples/pick-list/main.ts":Ro,"../examples/pick-list/template.json":zo,"../examples/product-label/data.ts":Bo,"../examples/product-label/main.ts":Vo,"../examples/product-label/template.json":Ho,"../examples/quality-label/main.ts":Uo,"../examples/render.ts":Wo,"../examples/retail-receipt/data.ts":Go,"../examples/retail-receipt/main.ts":Ko,"../examples/retail-receipt/template.json":qo,"../examples/sales-order/data.ts":Jo,"../examples/sales-order/main.ts":Yo,"../examples/sales-order/template.json":Xo,"../examples/shelf-label/data.ts":Zo,"../examples/shelf-label/main.ts":Qo,"../examples/shelf-label/template.json":$o,"../examples/shipping-label/data.ts":es,"../examples/shipping-label/main.ts":ts,"../examples/shipping-label/template.json":ns,"../examples/tutorials/batch-export/main.ts":rs,"../examples/tutorials/customization/main.ts":is,"../examples/tutorials/customization/template.json":as,"../examples/tutorials/data-binding/main.ts":os,"../examples/tutorials/elements/main.ts":ss,"../examples/tutorials/errors/main.ts":cs,"../examples/tutorials/events/main.ts":ls,"../examples/tutorials/extension/main.ts":us,"../examples/tutorials/layout/main.ts":ds,"../examples/tutorials/mount-designer/main.ts":fs,"../examples/tutorials/order-full/main.ts":ps,"../examples/tutorials/output/main.ts":ms,"../examples/tutorials/preview/main.ts":hs,"../examples/tutorials/print/main.ts":gs,"../examples/tutorials/quick-start/main.ts":_s,"../examples/tutorials/renderer/main.ts":vs,"../examples/tutorials/state/main.ts":ys,"../examples/tutorials/table-fill/main.ts":bs,"../examples/tutorials/tutorial-create-template/main.ts":xs,"../examples/tutorials/tutorial-page-size/main.ts":Ss,"../examples/tutorials/tutorial-save-load/main.ts":Cs,"../examples/tutorials/tutorial-style-layout/main.ts":ws,"../examples/tutorials/workspace/main.ts":Ts,"../examples/warehouse-order/data.ts":Es,"../examples/warehouse-order/main.ts":Ds,"../examples/warehouse-order/template.json":Os});function Ms(e){let t=js[`../examples/${e}`];if(t===void 0)throw Error(`示例缺少文件：${e}`);return t}function Ns(e,t){let n=Ms(`${e}/main.ts`).replaceAll(`'../render'`,`'./render'`);return t&&(n=n.replaceAll(`'../../render'`,`'./render'`).replaceAll(`'../../designer'`,`'./designer'`).replaceAll(`'../../${t}/`,`'./`)),n}var Ps=`shipping-label`,Fs=ks.map(({id:e,label:t})=>({id:e,label:t,scene:!0,files:{"main.ts":Ns(e),"template.json":Ms(`${e}/template.json`),"data.ts":Ms(`${e}/data.ts`),"render.ts":Ms(`render.ts`)}}));function Is({id:e,label:t,template:n,helpers:r=[]}){let i={"main.ts":Ns(`tutorials/${e}`,n),"template.json":Ms(`${n}/template.json`)};for(let e of r)i[`${e}.ts`]=Ms(e===`data`?`${n}/data.ts`:`${e}.ts`);return{id:e,label:t,files:i}}var Ls=[...Fs,...As.map(Is),{id:`quality-label`,label:`代码构造模板 · 工厂质检标签`,files:{"main.ts":Ns(`quality-label`),"render.ts":Ms(`render.ts`)}}];function Rs(e){return Ls.find(t=>t.id===e)}var zs=`modulepreload`,Bs=function(e,t){return new URL(e,t).href},Vs={},Hs={},Us=function(e){return e.pathname.endsWith(`.css`)},Ws=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},Gs=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Bs(t,n);let r=s(t),i=Us(r);return Ws(Vs,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?Hs[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:zs,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete Hs[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(Hs[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},Ks=new URLSearchParams(window.location.search),qs=Rs(Ks.get(`example`)??``),Js=Ks.get(`mode`)===`preview`,Ys=er(()=>Gs(()=>import(`./editor-page-C7OStgMn.js`).then(e=>e.t),__vite__mapDeps([0,1,2]),import.meta.url));wo({render(){return Ta(Ys,{exampleId:qs?.id??`shipping-label`,previewOnly:Js,showPicker:!Js&&(!qs||qs.scene===!0)})}}).mount(`#app`);export{Rt as C,De as D,he as E,Me as S,Yt as T,ur as _,_o as a,Pn as b,wa as c,Hi as d,Qi as f,pr as g,Gn as h,Fs as i,Ji as l,er as m,Ps as n,za as o,Z as p,Rs as r,J as s,Gs as t,$i as u,Li as v,Kt as w,On as x,br as y};