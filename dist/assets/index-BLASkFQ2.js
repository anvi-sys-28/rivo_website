(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))a(l);new MutationObserver(l=>{for(const d of l)if(d.type==="childList")for(const f of d.addedNodes)f.tagName==="LINK"&&f.rel==="modulepreload"&&a(f)}).observe(document,{childList:!0,subtree:!0});function s(l){const d={};return l.integrity&&(d.integrity=l.integrity),l.referrerPolicy&&(d.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?d.credentials="include":l.crossOrigin==="anonymous"?d.credentials="omit":d.credentials="same-origin",d}function a(l){if(l.ep)return;l.ep=!0;const d=s(l);fetch(l.href,d)}})();var Xl={exports:{}},as={},Ql={exports:{}},_e={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var wp;function Wv(){if(wp)return _e;wp=1;var n=Symbol.for("react.element"),r=Symbol.for("react.portal"),s=Symbol.for("react.fragment"),a=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),d=Symbol.for("react.provider"),f=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),g=Symbol.for("react.suspense"),v=Symbol.for("react.memo"),y=Symbol.for("react.lazy"),w=Symbol.iterator;function b(x){return x===null||typeof x!="object"?null:(x=w&&x[w]||x["@@iterator"],typeof x=="function"?x:null)}var R={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},C=Object.assign,A={};function T(x,E,z){this.props=x,this.context=E,this.refs=A,this.updater=z||R}T.prototype.isReactComponent={},T.prototype.setState=function(x,E){if(typeof x!="object"&&typeof x!="function"&&x!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,x,E,"setState")},T.prototype.forceUpdate=function(x){this.updater.enqueueForceUpdate(this,x,"forceUpdate")};function _(){}_.prototype=T.prototype;function G(x,E,z){this.props=x,this.context=E,this.refs=A,this.updater=z||R}var W=G.prototype=new _;W.constructor=G,C(W,T.prototype),W.isPureReactComponent=!0;var Y=Array.isArray,se=Object.prototype.hasOwnProperty,X={current:null},V={key:!0,ref:!0,__self:!0,__source:!0};function D(x,E,z){var L,Z={},q=null,Q=null;if(E!=null)for(L in E.ref!==void 0&&(Q=E.ref),E.key!==void 0&&(q=""+E.key),E)se.call(E,L)&&!V.hasOwnProperty(L)&&(Z[L]=E[L]);var F=arguments.length-2;if(F===1)Z.children=z;else if(1<F){for(var I=Array(F),J=0;J<F;J++)I[J]=arguments[J+2];Z.children=I}if(x&&x.defaultProps)for(L in F=x.defaultProps,F)Z[L]===void 0&&(Z[L]=F[L]);return{$$typeof:n,type:x,key:q,ref:Q,props:Z,_owner:X.current}}function te(x,E){return{$$typeof:n,type:x.type,key:E,ref:x.ref,props:x.props,_owner:x._owner}}function ae(x){return typeof x=="object"&&x!==null&&x.$$typeof===n}function ge(x){var E={"=":"=0",":":"=2"};return"$"+x.replace(/[=:]/g,function(z){return E[z]})}var me=/\/+/g;function he(x,E){return typeof x=="object"&&x!==null&&x.key!=null?ge(""+x.key):E.toString(36)}function pe(x,E,z,L,Z){var q=typeof x;(q==="undefined"||q==="boolean")&&(x=null);var Q=!1;if(x===null)Q=!0;else switch(q){case"string":case"number":Q=!0;break;case"object":switch(x.$$typeof){case n:case r:Q=!0}}if(Q)return Q=x,Z=Z(Q),x=L===""?"."+he(Q,0):L,Y(Z)?(z="",x!=null&&(z=x.replace(me,"$&/")+"/"),pe(Z,E,z,"",function(J){return J})):Z!=null&&(ae(Z)&&(Z=te(Z,z+(!Z.key||Q&&Q.key===Z.key?"":(""+Z.key).replace(me,"$&/")+"/")+x)),E.push(Z)),1;if(Q=0,L=L===""?".":L+":",Y(x))for(var F=0;F<x.length;F++){q=x[F];var I=L+he(q,F);Q+=pe(q,E,z,I,Z)}else if(I=b(x),typeof I=="function")for(x=I.call(x),F=0;!(q=x.next()).done;)q=q.value,I=L+he(q,F++),Q+=pe(q,E,z,I,Z);else if(q==="object")throw E=String(x),Error("Objects are not valid as a React child (found: "+(E==="[object Object]"?"object with keys {"+Object.keys(x).join(", ")+"}":E)+"). If you meant to render a collection of children, use an array instead.");return Q}function Pe(x,E,z){if(x==null)return x;var L=[],Z=0;return pe(x,L,"","",function(q){return E.call(z,q,Z++)}),L}function je(x){if(x._status===-1){var E=x._result;E=E(),E.then(function(z){(x._status===0||x._status===-1)&&(x._status=1,x._result=z)},function(z){(x._status===0||x._status===-1)&&(x._status=2,x._result=z)}),x._status===-1&&(x._status=0,x._result=E)}if(x._status===1)return x._result.default;throw x._result}var de={current:null},K={transition:null},H={ReactCurrentDispatcher:de,ReactCurrentBatchConfig:K,ReactCurrentOwner:X};function N(){throw Error("act(...) is not supported in production builds of React.")}return _e.Children={map:Pe,forEach:function(x,E,z){Pe(x,function(){E.apply(this,arguments)},z)},count:function(x){var E=0;return Pe(x,function(){E++}),E},toArray:function(x){return Pe(x,function(E){return E})||[]},only:function(x){if(!ae(x))throw Error("React.Children.only expected to receive a single React element child.");return x}},_e.Component=T,_e.Fragment=s,_e.Profiler=l,_e.PureComponent=G,_e.StrictMode=a,_e.Suspense=g,_e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=H,_e.act=N,_e.cloneElement=function(x,E,z){if(x==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+x+".");var L=C({},x.props),Z=x.key,q=x.ref,Q=x._owner;if(E!=null){if(E.ref!==void 0&&(q=E.ref,Q=X.current),E.key!==void 0&&(Z=""+E.key),x.type&&x.type.defaultProps)var F=x.type.defaultProps;for(I in E)se.call(E,I)&&!V.hasOwnProperty(I)&&(L[I]=E[I]===void 0&&F!==void 0?F[I]:E[I])}var I=arguments.length-2;if(I===1)L.children=z;else if(1<I){F=Array(I);for(var J=0;J<I;J++)F[J]=arguments[J+2];L.children=F}return{$$typeof:n,type:x.type,key:Z,ref:q,props:L,_owner:Q}},_e.createContext=function(x){return x={$$typeof:f,_currentValue:x,_currentValue2:x,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},x.Provider={$$typeof:d,_context:x},x.Consumer=x},_e.createElement=D,_e.createFactory=function(x){var E=D.bind(null,x);return E.type=x,E},_e.createRef=function(){return{current:null}},_e.forwardRef=function(x){return{$$typeof:h,render:x}},_e.isValidElement=ae,_e.lazy=function(x){return{$$typeof:y,_payload:{_status:-1,_result:x},_init:je}},_e.memo=function(x,E){return{$$typeof:v,type:x,compare:E===void 0?null:E}},_e.startTransition=function(x){var E=K.transition;K.transition={};try{x()}finally{K.transition=E}},_e.unstable_act=N,_e.useCallback=function(x,E){return de.current.useCallback(x,E)},_e.useContext=function(x){return de.current.useContext(x)},_e.useDebugValue=function(){},_e.useDeferredValue=function(x){return de.current.useDeferredValue(x)},_e.useEffect=function(x,E){return de.current.useEffect(x,E)},_e.useId=function(){return de.current.useId()},_e.useImperativeHandle=function(x,E,z){return de.current.useImperativeHandle(x,E,z)},_e.useInsertionEffect=function(x,E){return de.current.useInsertionEffect(x,E)},_e.useLayoutEffect=function(x,E){return de.current.useLayoutEffect(x,E)},_e.useMemo=function(x,E){return de.current.useMemo(x,E)},_e.useReducer=function(x,E,z){return de.current.useReducer(x,E,z)},_e.useRef=function(x){return de.current.useRef(x)},_e.useState=function(x){return de.current.useState(x)},_e.useSyncExternalStore=function(x,E,z){return de.current.useSyncExternalStore(x,E,z)},_e.useTransition=function(){return de.current.useTransition()},_e.version="18.3.1",_e}var kp;function eu(){return kp||(kp=1,Ql.exports=Wv()),Ql.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var bp;function qv(){if(bp)return as;bp=1;var n=eu(),r=Symbol.for("react.element"),s=Symbol.for("react.fragment"),a=Object.prototype.hasOwnProperty,l=n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,d={key:!0,ref:!0,__self:!0,__source:!0};function f(h,g,v){var y,w={},b=null,R=null;v!==void 0&&(b=""+v),g.key!==void 0&&(b=""+g.key),g.ref!==void 0&&(R=g.ref);for(y in g)a.call(g,y)&&!d.hasOwnProperty(y)&&(w[y]=g[y]);if(h&&h.defaultProps)for(y in g=h.defaultProps,g)w[y]===void 0&&(w[y]=g[y]);return{$$typeof:r,type:h,key:b,ref:R,props:w,_owner:l.current}}return as.Fragment=s,as.jsx=f,as.jsxs=f,as}var Sp;function Gv(){return Sp||(Sp=1,Xl.exports=qv()),Xl.exports}var u=Gv(),Vo={},Zl={exports:{}},Vt={},Jl={exports:{}},$l={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Cp;function Hv(){return Cp||(Cp=1,(function(n){function r(K,H){var N=K.length;K.push(H);e:for(;0<N;){var x=N-1>>>1,E=K[x];if(0<l(E,H))K[x]=H,K[N]=E,N=x;else break e}}function s(K){return K.length===0?null:K[0]}function a(K){if(K.length===0)return null;var H=K[0],N=K.pop();if(N!==H){K[0]=N;e:for(var x=0,E=K.length,z=E>>>1;x<z;){var L=2*(x+1)-1,Z=K[L],q=L+1,Q=K[q];if(0>l(Z,N))q<E&&0>l(Q,Z)?(K[x]=Q,K[q]=N,x=q):(K[x]=Z,K[L]=N,x=L);else if(q<E&&0>l(Q,N))K[x]=Q,K[q]=N,x=q;else break e}}return H}function l(K,H){var N=K.sortIndex-H.sortIndex;return N!==0?N:K.id-H.id}if(typeof performance=="object"&&typeof performance.now=="function"){var d=performance;n.unstable_now=function(){return d.now()}}else{var f=Date,h=f.now();n.unstable_now=function(){return f.now()-h}}var g=[],v=[],y=1,w=null,b=3,R=!1,C=!1,A=!1,T=typeof setTimeout=="function"?setTimeout:null,_=typeof clearTimeout=="function"?clearTimeout:null,G=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function W(K){for(var H=s(v);H!==null;){if(H.callback===null)a(v);else if(H.startTime<=K)a(v),H.sortIndex=H.expirationTime,r(g,H);else break;H=s(v)}}function Y(K){if(A=!1,W(K),!C)if(s(g)!==null)C=!0,je(se);else{var H=s(v);H!==null&&de(Y,H.startTime-K)}}function se(K,H){C=!1,A&&(A=!1,_(D),D=-1),R=!0;var N=b;try{for(W(H),w=s(g);w!==null&&(!(w.expirationTime>H)||K&&!ge());){var x=w.callback;if(typeof x=="function"){w.callback=null,b=w.priorityLevel;var E=x(w.expirationTime<=H);H=n.unstable_now(),typeof E=="function"?w.callback=E:w===s(g)&&a(g),W(H)}else a(g);w=s(g)}if(w!==null)var z=!0;else{var L=s(v);L!==null&&de(Y,L.startTime-H),z=!1}return z}finally{w=null,b=N,R=!1}}var X=!1,V=null,D=-1,te=5,ae=-1;function ge(){return!(n.unstable_now()-ae<te)}function me(){if(V!==null){var K=n.unstable_now();ae=K;var H=!0;try{H=V(!0,K)}finally{H?he():(X=!1,V=null)}}else X=!1}var he;if(typeof G=="function")he=function(){G(me)};else if(typeof MessageChannel<"u"){var pe=new MessageChannel,Pe=pe.port2;pe.port1.onmessage=me,he=function(){Pe.postMessage(null)}}else he=function(){T(me,0)};function je(K){V=K,X||(X=!0,he())}function de(K,H){D=T(function(){K(n.unstable_now())},H)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(K){K.callback=null},n.unstable_continueExecution=function(){C||R||(C=!0,je(se))},n.unstable_forceFrameRate=function(K){0>K||125<K?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):te=0<K?Math.floor(1e3/K):5},n.unstable_getCurrentPriorityLevel=function(){return b},n.unstable_getFirstCallbackNode=function(){return s(g)},n.unstable_next=function(K){switch(b){case 1:case 2:case 3:var H=3;break;default:H=b}var N=b;b=H;try{return K()}finally{b=N}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(K,H){switch(K){case 1:case 2:case 3:case 4:case 5:break;default:K=3}var N=b;b=K;try{return H()}finally{b=N}},n.unstable_scheduleCallback=function(K,H,N){var x=n.unstable_now();switch(typeof N=="object"&&N!==null?(N=N.delay,N=typeof N=="number"&&0<N?x+N:x):N=x,K){case 1:var E=-1;break;case 2:E=250;break;case 5:E=1073741823;break;case 4:E=1e4;break;default:E=5e3}return E=N+E,K={id:y++,callback:H,priorityLevel:K,startTime:N,expirationTime:E,sortIndex:-1},N>x?(K.sortIndex=N,r(v,K),s(g)===null&&K===s(v)&&(A?(_(D),D=-1):A=!0,de(Y,N-x))):(K.sortIndex=E,r(g,K),C||R||(C=!0,je(se))),K},n.unstable_shouldYield=ge,n.unstable_wrapCallback=function(K){var H=b;return function(){var N=b;b=H;try{return K.apply(this,arguments)}finally{b=N}}}})($l)),$l}var Ep;function Yv(){return Ep||(Ep=1,Jl.exports=Hv()),Jl.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var jp;function Kv(){if(jp)return Vt;jp=1;var n=eu(),r=Yv();function s(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,i=1;i<arguments.length;i++)t+="&args[]="+encodeURIComponent(arguments[i]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var a=new Set,l={};function d(e,t){f(e,t),f(e+"Capture",t)}function f(e,t){for(l[e]=t,e=0;e<t.length;e++)a.add(t[e])}var h=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),g=Object.prototype.hasOwnProperty,v=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,y={},w={};function b(e){return g.call(w,e)?!0:g.call(y,e)?!1:v.test(e)?w[e]=!0:(y[e]=!0,!1)}function R(e,t,i,o){if(i!==null&&i.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return o?!1:i!==null?!i.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function C(e,t,i,o){if(t===null||typeof t>"u"||R(e,t,i,o))return!0;if(o)return!1;if(i!==null)switch(i.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function A(e,t,i,o,c,p,m){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=o,this.attributeNamespace=c,this.mustUseProperty=i,this.propertyName=e,this.type=t,this.sanitizeURL=p,this.removeEmptyString=m}var T={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){T[e]=new A(e,0,!1,e,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];T[t]=new A(t,1,!1,e[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(e){T[e]=new A(e,2,!1,e.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){T[e]=new A(e,2,!1,e,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){T[e]=new A(e,3,!1,e.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(e){T[e]=new A(e,3,!0,e,null,!1,!1)}),["capture","download"].forEach(function(e){T[e]=new A(e,4,!1,e,null,!1,!1)}),["cols","rows","size","span"].forEach(function(e){T[e]=new A(e,6,!1,e,null,!1,!1)}),["rowSpan","start"].forEach(function(e){T[e]=new A(e,5,!1,e.toLowerCase(),null,!1,!1)});var _=/[\-:]([a-z])/g;function G(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(_,G);T[t]=new A(t,1,!1,e,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(_,G);T[t]=new A(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(_,G);T[t]=new A(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(e){T[e]=new A(e,1,!1,e.toLowerCase(),null,!1,!1)}),T.xlinkHref=new A("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(e){T[e]=new A(e,1,!1,e.toLowerCase(),null,!0,!0)});function W(e,t,i,o){var c=T.hasOwnProperty(t)?T[t]:null;(c!==null?c.type!==0:o||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(C(t,i,c,o)&&(i=null),o||c===null?b(t)&&(i===null?e.removeAttribute(t):e.setAttribute(t,""+i)):c.mustUseProperty?e[c.propertyName]=i===null?c.type===3?!1:"":i:(t=c.attributeName,o=c.attributeNamespace,i===null?e.removeAttribute(t):(c=c.type,i=c===3||c===4&&i===!0?"":""+i,o?e.setAttributeNS(o,t,i):e.setAttribute(t,i))))}var Y=n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,se=Symbol.for("react.element"),X=Symbol.for("react.portal"),V=Symbol.for("react.fragment"),D=Symbol.for("react.strict_mode"),te=Symbol.for("react.profiler"),ae=Symbol.for("react.provider"),ge=Symbol.for("react.context"),me=Symbol.for("react.forward_ref"),he=Symbol.for("react.suspense"),pe=Symbol.for("react.suspense_list"),Pe=Symbol.for("react.memo"),je=Symbol.for("react.lazy"),de=Symbol.for("react.offscreen"),K=Symbol.iterator;function H(e){return e===null||typeof e!="object"?null:(e=K&&e[K]||e["@@iterator"],typeof e=="function"?e:null)}var N=Object.assign,x;function E(e){if(x===void 0)try{throw Error()}catch(i){var t=i.stack.trim().match(/\n( *(at )?)/);x=t&&t[1]||""}return`
`+x+e}var z=!1;function L(e,t){if(!e||z)return"";z=!0;var i=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(U){var o=U}Reflect.construct(e,[],t)}else{try{t.call()}catch(U){o=U}e.call(t.prototype)}else{try{throw Error()}catch(U){o=U}e()}}catch(U){if(U&&o&&typeof U.stack=="string"){for(var c=U.stack.split(`
`),p=o.stack.split(`
`),m=c.length-1,S=p.length-1;1<=m&&0<=S&&c[m]!==p[S];)S--;for(;1<=m&&0<=S;m--,S--)if(c[m]!==p[S]){if(m!==1||S!==1)do if(m--,S--,0>S||c[m]!==p[S]){var j=`
`+c[m].replace(" at new "," at ");return e.displayName&&j.includes("<anonymous>")&&(j=j.replace("<anonymous>",e.displayName)),j}while(1<=m&&0<=S);break}}}finally{z=!1,Error.prepareStackTrace=i}return(e=e?e.displayName||e.name:"")?E(e):""}function Z(e){switch(e.tag){case 5:return E(e.type);case 16:return E("Lazy");case 13:return E("Suspense");case 19:return E("SuspenseList");case 0:case 2:case 15:return e=L(e.type,!1),e;case 11:return e=L(e.type.render,!1),e;case 1:return e=L(e.type,!0),e;default:return""}}function q(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case V:return"Fragment";case X:return"Portal";case te:return"Profiler";case D:return"StrictMode";case he:return"Suspense";case pe:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case ge:return(e.displayName||"Context")+".Consumer";case ae:return(e._context.displayName||"Context")+".Provider";case me:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Pe:return t=e.displayName||null,t!==null?t:q(e.type)||"Memo";case je:t=e._payload,e=e._init;try{return q(e(t))}catch{}}return null}function Q(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return q(t);case 8:return t===D?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function F(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function I(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function J(e){var t=I(e)?"checked":"value",i=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),o=""+e[t];if(!e.hasOwnProperty(t)&&typeof i<"u"&&typeof i.get=="function"&&typeof i.set=="function"){var c=i.get,p=i.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return c.call(this)},set:function(m){o=""+m,p.call(this,m)}}),Object.defineProperty(e,t,{enumerable:i.enumerable}),{getValue:function(){return o},setValue:function(m){o=""+m},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function fe(e){e._valueTracker||(e._valueTracker=J(e))}function ie(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var i=t.getValue(),o="";return e&&(o=I(e)?e.checked?"true":"false":e.value),e=o,e!==i?(t.setValue(e),!0):!1}function ne(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function ye(e,t){var i=t.checked;return N({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:i??e._wrapperState.initialChecked})}function $(e,t){var i=t.defaultValue==null?"":t.defaultValue,o=t.checked!=null?t.checked:t.defaultChecked;i=F(t.value!=null?t.value:i),e._wrapperState={initialChecked:o,initialValue:i,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function xe(e,t){t=t.checked,t!=null&&W(e,"checked",t,!1)}function Oe(e,t){xe(e,t);var i=F(t.value),o=t.type;if(i!=null)o==="number"?(i===0&&e.value===""||e.value!=i)&&(e.value=""+i):e.value!==""+i&&(e.value=""+i);else if(o==="submit"||o==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?We(e,t.type,i):t.hasOwnProperty("defaultValue")&&We(e,t.type,F(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Le(e,t,i){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var o=t.type;if(!(o!=="submit"&&o!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,i||t===e.value||(e.value=t),e.defaultValue=t}i=e.name,i!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,i!==""&&(e.name=i)}function We(e,t,i){(t!=="number"||ne(e.ownerDocument)!==e)&&(i==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+i&&(e.defaultValue=""+i))}var Ge=Array.isArray;function ce(e,t,i,o){if(e=e.options,t){t={};for(var c=0;c<i.length;c++)t["$"+i[c]]=!0;for(i=0;i<e.length;i++)c=t.hasOwnProperty("$"+e[i].value),e[i].selected!==c&&(e[i].selected=c),c&&o&&(e[i].defaultSelected=!0)}else{for(i=""+F(i),t=null,c=0;c<e.length;c++){if(e[c].value===i){e[c].selected=!0,o&&(e[c].defaultSelected=!0);return}t!==null||e[c].disabled||(t=e[c])}t!==null&&(t.selected=!0)}}function P(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(s(91));return N({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function ke(e,t){var i=t.value;if(i==null){if(i=t.children,t=t.defaultValue,i!=null){if(t!=null)throw Error(s(92));if(Ge(i)){if(1<i.length)throw Error(s(93));i=i[0]}t=i}t==null&&(t=""),i=t}e._wrapperState={initialValue:F(i)}}function ve(e,t){var i=F(t.value),o=F(t.defaultValue);i!=null&&(i=""+i,i!==e.value&&(e.value=i),t.defaultValue==null&&e.defaultValue!==i&&(e.defaultValue=i)),o!=null&&(e.defaultValue=""+o)}function be(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function Ne(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ve(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?Ne(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Ue,Ye=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,i,o,c){MSApp.execUnsafeLocalFunction(function(){return e(t,i,o,c)})}:e})(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(Ue=Ue||document.createElement("div"),Ue.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=Ue.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Xe(e,t){if(t){var i=e.firstChild;if(i&&i===e.lastChild&&i.nodeType===3){i.nodeValue=t;return}}e.textContent=t}var Qe={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},ot=["Webkit","ms","Moz","O"];Object.keys(Qe).forEach(function(e){ot.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Qe[t]=Qe[e]})});function Tt(e,t,i){return t==null||typeof t=="boolean"||t===""?"":i||typeof t!="number"||t===0||Qe.hasOwnProperty(e)&&Qe[e]?(""+t).trim():t+"px"}function At(e,t){e=e.style;for(var i in t)if(t.hasOwnProperty(i)){var o=i.indexOf("--")===0,c=Tt(i,t[i],o);i==="float"&&(i="cssFloat"),o?e.setProperty(i,c):e[i]=c}}var bt=N({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function le(e,t){if(t){if(bt[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(s(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(s(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(s(61))}if(t.style!=null&&typeof t.style!="object")throw Error(s(62))}}function Se(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Fe=null;function $e(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var yt=null,nn=null,qt=null;function Wn(e){if(e=Hi(e)){if(typeof yt!="function")throw Error(s(280));var t=e.stateNode;t&&(t=Zs(t),yt(e.stateNode,e.type,t))}}function An(e){nn?qt?qt.push(e):qt=[e]:nn=e}function qn(){if(nn){var e=nn,t=qt;if(qt=nn=null,Wn(e),t)for(e=0;e<t.length;e++)Wn(t[e])}}function Gt(e,t){return e(t)}function Ei(){}var Or=!1;function ji(e,t,i){if(Or)return e(t,i);Or=!0;try{return Gt(e,t,i)}finally{Or=!1,(nn!==null||qt!==null)&&(Ei(),qn())}}function mn(e,t){var i=e.stateNode;if(i===null)return null;var o=Zs(i);if(o===null)return null;i=o[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(e=e.type,o=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!o;break e;default:e=!1}if(e)return null;if(i&&typeof i!="function")throw Error(s(231,t,typeof i));return i}var Ti=!1;if(h)try{var gn={};Object.defineProperty(gn,"passive",{get:function(){Ti=!0}}),window.addEventListener("test",gn,gn),window.removeEventListener("test",gn,gn)}catch{Ti=!1}function As(e,t,i,o,c,p,m,S,j){var U=Array.prototype.slice.call(arguments,3);try{t.apply(i,U)}catch(re){this.onError(re)}}var Gn=!1,Ns=null,Ms=!1,ha=null,Q0={onError:function(e){Gn=!0,Ns=e}};function Z0(e,t,i,o,c,p,m,S,j){Gn=!1,Ns=null,As.apply(Q0,arguments)}function J0(e,t,i,o,c,p,m,S,j){if(Z0.apply(this,arguments),Gn){if(Gn){var U=Ns;Gn=!1,Ns=null}else throw Error(s(198));Ms||(Ms=!0,ha=U)}}function pr(e){var t=e,i=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(i=t.return),e=t.return;while(e)}return t.tag===3?i:null}function Uu(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Wu(e){if(pr(e)!==e)throw Error(s(188))}function $0(e){var t=e.alternate;if(!t){if(t=pr(e),t===null)throw Error(s(188));return t!==e?null:e}for(var i=e,o=t;;){var c=i.return;if(c===null)break;var p=c.alternate;if(p===null){if(o=c.return,o!==null){i=o;continue}break}if(c.child===p.child){for(p=c.child;p;){if(p===i)return Wu(c),e;if(p===o)return Wu(c),t;p=p.sibling}throw Error(s(188))}if(i.return!==o.return)i=c,o=p;else{for(var m=!1,S=c.child;S;){if(S===i){m=!0,i=c,o=p;break}if(S===o){m=!0,o=c,i=p;break}S=S.sibling}if(!m){for(S=p.child;S;){if(S===i){m=!0,i=p,o=c;break}if(S===o){m=!0,o=p,i=c;break}S=S.sibling}if(!m)throw Error(s(189))}}if(i.alternate!==o)throw Error(s(190))}if(i.tag!==3)throw Error(s(188));return i.stateNode.current===i?e:t}function qu(e){return e=$0(e),e!==null?Gu(e):null}function Gu(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Gu(e);if(t!==null)return t;e=e.sibling}return null}var Hu=r.unstable_scheduleCallback,Yu=r.unstable_cancelCallback,eg=r.unstable_shouldYield,tg=r.unstable_requestPaint,lt=r.unstable_now,ng=r.unstable_getCurrentPriorityLevel,ma=r.unstable_ImmediatePriority,Ku=r.unstable_UserBlockingPriority,Rs=r.unstable_NormalPriority,rg=r.unstable_LowPriority,Xu=r.unstable_IdlePriority,Is=null,vn=null;function ig(e){if(vn&&typeof vn.onCommitFiberRoot=="function")try{vn.onCommitFiberRoot(Is,e,void 0,(e.current.flags&128)===128)}catch{}}var rn=Math.clz32?Math.clz32:ag,sg=Math.log,og=Math.LN2;function ag(e){return e>>>=0,e===0?32:31-(sg(e)/og|0)|0}var Ps=64,Ls=4194304;function Ai(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Os(e,t){var i=e.pendingLanes;if(i===0)return 0;var o=0,c=e.suspendedLanes,p=e.pingedLanes,m=i&268435455;if(m!==0){var S=m&~c;S!==0?o=Ai(S):(p&=m,p!==0&&(o=Ai(p)))}else m=i&~c,m!==0?o=Ai(m):p!==0&&(o=Ai(p));if(o===0)return 0;if(t!==0&&t!==o&&(t&c)===0&&(c=o&-o,p=t&-t,c>=p||c===16&&(p&4194240)!==0))return t;if((o&4)!==0&&(o|=i&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=o;0<t;)i=31-rn(t),c=1<<i,o|=e[i],t&=~c;return o}function lg(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function cg(e,t){for(var i=e.suspendedLanes,o=e.pingedLanes,c=e.expirationTimes,p=e.pendingLanes;0<p;){var m=31-rn(p),S=1<<m,j=c[m];j===-1?((S&i)===0||(S&o)!==0)&&(c[m]=lg(S,t)):j<=t&&(e.expiredLanes|=S),p&=~S}}function ga(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Qu(){var e=Ps;return Ps<<=1,(Ps&4194240)===0&&(Ps=64),e}function va(e){for(var t=[],i=0;31>i;i++)t.push(e);return t}function Ni(e,t,i){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-rn(t),e[t]=i}function ug(e,t){var i=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var o=e.eventTimes;for(e=e.expirationTimes;0<i;){var c=31-rn(i),p=1<<c;t[c]=0,o[c]=-1,e[c]=-1,i&=~p}}function ya(e,t){var i=e.entangledLanes|=t;for(e=e.entanglements;i;){var o=31-rn(i),c=1<<o;c&t|e[o]&t&&(e[o]|=t),i&=~c}}var Ke=0;function Zu(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var Ju,xa,$u,ed,td,wa=!1,Ds=[],Hn=null,Yn=null,Kn=null,Mi=new Map,Ri=new Map,Xn=[],dg="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function nd(e,t){switch(e){case"focusin":case"focusout":Hn=null;break;case"dragenter":case"dragleave":Yn=null;break;case"mouseover":case"mouseout":Kn=null;break;case"pointerover":case"pointerout":Mi.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ri.delete(t.pointerId)}}function Ii(e,t,i,o,c,p){return e===null||e.nativeEvent!==p?(e={blockedOn:t,domEventName:i,eventSystemFlags:o,nativeEvent:p,targetContainers:[c]},t!==null&&(t=Hi(t),t!==null&&xa(t)),e):(e.eventSystemFlags|=o,t=e.targetContainers,c!==null&&t.indexOf(c)===-1&&t.push(c),e)}function fg(e,t,i,o,c){switch(t){case"focusin":return Hn=Ii(Hn,e,t,i,o,c),!0;case"dragenter":return Yn=Ii(Yn,e,t,i,o,c),!0;case"mouseover":return Kn=Ii(Kn,e,t,i,o,c),!0;case"pointerover":var p=c.pointerId;return Mi.set(p,Ii(Mi.get(p)||null,e,t,i,o,c)),!0;case"gotpointercapture":return p=c.pointerId,Ri.set(p,Ii(Ri.get(p)||null,e,t,i,o,c)),!0}return!1}function rd(e){var t=hr(e.target);if(t!==null){var i=pr(t);if(i!==null){if(t=i.tag,t===13){if(t=Uu(i),t!==null){e.blockedOn=t,td(e.priority,function(){$u(i)});return}}else if(t===3&&i.stateNode.current.memoizedState.isDehydrated){e.blockedOn=i.tag===3?i.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Vs(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var i=ba(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(i===null){i=e.nativeEvent;var o=new i.constructor(i.type,i);Fe=o,i.target.dispatchEvent(o),Fe=null}else return t=Hi(i),t!==null&&xa(t),e.blockedOn=i,!1;t.shift()}return!0}function id(e,t,i){Vs(e)&&i.delete(t)}function pg(){wa=!1,Hn!==null&&Vs(Hn)&&(Hn=null),Yn!==null&&Vs(Yn)&&(Yn=null),Kn!==null&&Vs(Kn)&&(Kn=null),Mi.forEach(id),Ri.forEach(id)}function Pi(e,t){e.blockedOn===t&&(e.blockedOn=null,wa||(wa=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,pg)))}function Li(e){function t(c){return Pi(c,e)}if(0<Ds.length){Pi(Ds[0],e);for(var i=1;i<Ds.length;i++){var o=Ds[i];o.blockedOn===e&&(o.blockedOn=null)}}for(Hn!==null&&Pi(Hn,e),Yn!==null&&Pi(Yn,e),Kn!==null&&Pi(Kn,e),Mi.forEach(t),Ri.forEach(t),i=0;i<Xn.length;i++)o=Xn[i],o.blockedOn===e&&(o.blockedOn=null);for(;0<Xn.length&&(i=Xn[0],i.blockedOn===null);)rd(i),i.blockedOn===null&&Xn.shift()}var Dr=Y.ReactCurrentBatchConfig,Fs=!0;function hg(e,t,i,o){var c=Ke,p=Dr.transition;Dr.transition=null;try{Ke=1,ka(e,t,i,o)}finally{Ke=c,Dr.transition=p}}function mg(e,t,i,o){var c=Ke,p=Dr.transition;Dr.transition=null;try{Ke=4,ka(e,t,i,o)}finally{Ke=c,Dr.transition=p}}function ka(e,t,i,o){if(Fs){var c=ba(e,t,i,o);if(c===null)za(e,t,o,zs,i),nd(e,o);else if(fg(c,e,t,i,o))o.stopPropagation();else if(nd(e,o),t&4&&-1<dg.indexOf(e)){for(;c!==null;){var p=Hi(c);if(p!==null&&Ju(p),p=ba(e,t,i,o),p===null&&za(e,t,o,zs,i),p===c)break;c=p}c!==null&&o.stopPropagation()}else za(e,t,o,null,i)}}var zs=null;function ba(e,t,i,o){if(zs=null,e=$e(o),e=hr(e),e!==null)if(t=pr(e),t===null)e=null;else if(i=t.tag,i===13){if(e=Uu(t),e!==null)return e;e=null}else if(i===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return zs=e,null}function sd(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(ng()){case ma:return 1;case Ku:return 4;case Rs:case rg:return 16;case Xu:return 536870912;default:return 16}default:return 16}}var Qn=null,Sa=null,Bs=null;function od(){if(Bs)return Bs;var e,t=Sa,i=t.length,o,c="value"in Qn?Qn.value:Qn.textContent,p=c.length;for(e=0;e<i&&t[e]===c[e];e++);var m=i-e;for(o=1;o<=m&&t[i-o]===c[p-o];o++);return Bs=c.slice(e,1<o?1-o:void 0)}function _s(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Us(){return!0}function ad(){return!1}function zt(e){function t(i,o,c,p,m){this._reactName=i,this._targetInst=c,this.type=o,this.nativeEvent=p,this.target=m,this.currentTarget=null;for(var S in e)e.hasOwnProperty(S)&&(i=e[S],this[S]=i?i(p):p[S]);return this.isDefaultPrevented=(p.defaultPrevented!=null?p.defaultPrevented:p.returnValue===!1)?Us:ad,this.isPropagationStopped=ad,this}return N(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var i=this.nativeEvent;i&&(i.preventDefault?i.preventDefault():typeof i.returnValue!="unknown"&&(i.returnValue=!1),this.isDefaultPrevented=Us)},stopPropagation:function(){var i=this.nativeEvent;i&&(i.stopPropagation?i.stopPropagation():typeof i.cancelBubble!="unknown"&&(i.cancelBubble=!0),this.isPropagationStopped=Us)},persist:function(){},isPersistent:Us}),t}var Vr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ca=zt(Vr),Oi=N({},Vr,{view:0,detail:0}),gg=zt(Oi),Ea,ja,Di,Ws=N({},Oi,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Aa,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Di&&(Di&&e.type==="mousemove"?(Ea=e.screenX-Di.screenX,ja=e.screenY-Di.screenY):ja=Ea=0,Di=e),Ea)},movementY:function(e){return"movementY"in e?e.movementY:ja}}),ld=zt(Ws),vg=N({},Ws,{dataTransfer:0}),yg=zt(vg),xg=N({},Oi,{relatedTarget:0}),Ta=zt(xg),wg=N({},Vr,{animationName:0,elapsedTime:0,pseudoElement:0}),kg=zt(wg),bg=N({},Vr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Sg=zt(bg),Cg=N({},Vr,{data:0}),cd=zt(Cg),Eg={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},jg={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Tg={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Ag(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Tg[e])?!!t[e]:!1}function Aa(){return Ag}var Ng=N({},Oi,{key:function(e){if(e.key){var t=Eg[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=_s(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?jg[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Aa,charCode:function(e){return e.type==="keypress"?_s(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?_s(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Mg=zt(Ng),Rg=N({},Ws,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),ud=zt(Rg),Ig=N({},Oi,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Aa}),Pg=zt(Ig),Lg=N({},Vr,{propertyName:0,elapsedTime:0,pseudoElement:0}),Og=zt(Lg),Dg=N({},Ws,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Vg=zt(Dg),Fg=[9,13,27,32],Na=h&&"CompositionEvent"in window,Vi=null;h&&"documentMode"in document&&(Vi=document.documentMode);var zg=h&&"TextEvent"in window&&!Vi,dd=h&&(!Na||Vi&&8<Vi&&11>=Vi),fd=" ",pd=!1;function hd(e,t){switch(e){case"keyup":return Fg.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function md(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Fr=!1;function Bg(e,t){switch(e){case"compositionend":return md(t);case"keypress":return t.which!==32?null:(pd=!0,fd);case"textInput":return e=t.data,e===fd&&pd?null:e;default:return null}}function _g(e,t){if(Fr)return e==="compositionend"||!Na&&hd(e,t)?(e=od(),Bs=Sa=Qn=null,Fr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return dd&&t.locale!=="ko"?null:t.data;default:return null}}var Ug={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function gd(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Ug[e.type]:t==="textarea"}function vd(e,t,i,o){An(o),t=Ks(t,"onChange"),0<t.length&&(i=new Ca("onChange","change",null,i,o),e.push({event:i,listeners:t}))}var Fi=null,zi=null;function Wg(e){Od(e,0)}function qs(e){var t=Wr(e);if(ie(t))return e}function qg(e,t){if(e==="change")return t}var yd=!1;if(h){var Ma;if(h){var Ra="oninput"in document;if(!Ra){var xd=document.createElement("div");xd.setAttribute("oninput","return;"),Ra=typeof xd.oninput=="function"}Ma=Ra}else Ma=!1;yd=Ma&&(!document.documentMode||9<document.documentMode)}function wd(){Fi&&(Fi.detachEvent("onpropertychange",kd),zi=Fi=null)}function kd(e){if(e.propertyName==="value"&&qs(zi)){var t=[];vd(t,zi,e,$e(e)),ji(Wg,t)}}function Gg(e,t,i){e==="focusin"?(wd(),Fi=t,zi=i,Fi.attachEvent("onpropertychange",kd)):e==="focusout"&&wd()}function Hg(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return qs(zi)}function Yg(e,t){if(e==="click")return qs(t)}function Kg(e,t){if(e==="input"||e==="change")return qs(t)}function Xg(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var sn=typeof Object.is=="function"?Object.is:Xg;function Bi(e,t){if(sn(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var i=Object.keys(e),o=Object.keys(t);if(i.length!==o.length)return!1;for(o=0;o<i.length;o++){var c=i[o];if(!g.call(t,c)||!sn(e[c],t[c]))return!1}return!0}function bd(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Sd(e,t){var i=bd(e);e=0;for(var o;i;){if(i.nodeType===3){if(o=e+i.textContent.length,e<=t&&o>=t)return{node:i,offset:t-e};e=o}e:{for(;i;){if(i.nextSibling){i=i.nextSibling;break e}i=i.parentNode}i=void 0}i=bd(i)}}function Cd(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Cd(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Ed(){for(var e=window,t=ne();t instanceof e.HTMLIFrameElement;){try{var i=typeof t.contentWindow.location.href=="string"}catch{i=!1}if(i)e=t.contentWindow;else break;t=ne(e.document)}return t}function Ia(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function Qg(e){var t=Ed(),i=e.focusedElem,o=e.selectionRange;if(t!==i&&i&&i.ownerDocument&&Cd(i.ownerDocument.documentElement,i)){if(o!==null&&Ia(i)){if(t=o.start,e=o.end,e===void 0&&(e=t),"selectionStart"in i)i.selectionStart=t,i.selectionEnd=Math.min(e,i.value.length);else if(e=(t=i.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var c=i.textContent.length,p=Math.min(o.start,c);o=o.end===void 0?p:Math.min(o.end,c),!e.extend&&p>o&&(c=o,o=p,p=c),c=Sd(i,p);var m=Sd(i,o);c&&m&&(e.rangeCount!==1||e.anchorNode!==c.node||e.anchorOffset!==c.offset||e.focusNode!==m.node||e.focusOffset!==m.offset)&&(t=t.createRange(),t.setStart(c.node,c.offset),e.removeAllRanges(),p>o?(e.addRange(t),e.extend(m.node,m.offset)):(t.setEnd(m.node,m.offset),e.addRange(t)))}}for(t=[],e=i;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof i.focus=="function"&&i.focus(),i=0;i<t.length;i++)e=t[i],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Zg=h&&"documentMode"in document&&11>=document.documentMode,zr=null,Pa=null,_i=null,La=!1;function jd(e,t,i){var o=i.window===i?i.document:i.nodeType===9?i:i.ownerDocument;La||zr==null||zr!==ne(o)||(o=zr,"selectionStart"in o&&Ia(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),_i&&Bi(_i,o)||(_i=o,o=Ks(Pa,"onSelect"),0<o.length&&(t=new Ca("onSelect","select",null,t,i),e.push({event:t,listeners:o}),t.target=zr)))}function Gs(e,t){var i={};return i[e.toLowerCase()]=t.toLowerCase(),i["Webkit"+e]="webkit"+t,i["Moz"+e]="moz"+t,i}var Br={animationend:Gs("Animation","AnimationEnd"),animationiteration:Gs("Animation","AnimationIteration"),animationstart:Gs("Animation","AnimationStart"),transitionend:Gs("Transition","TransitionEnd")},Oa={},Td={};h&&(Td=document.createElement("div").style,"AnimationEvent"in window||(delete Br.animationend.animation,delete Br.animationiteration.animation,delete Br.animationstart.animation),"TransitionEvent"in window||delete Br.transitionend.transition);function Hs(e){if(Oa[e])return Oa[e];if(!Br[e])return e;var t=Br[e],i;for(i in t)if(t.hasOwnProperty(i)&&i in Td)return Oa[e]=t[i];return e}var Ad=Hs("animationend"),Nd=Hs("animationiteration"),Md=Hs("animationstart"),Rd=Hs("transitionend"),Id=new Map,Pd="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Zn(e,t){Id.set(e,t),d(t,[e])}for(var Da=0;Da<Pd.length;Da++){var Va=Pd[Da],Jg=Va.toLowerCase(),$g=Va[0].toUpperCase()+Va.slice(1);Zn(Jg,"on"+$g)}Zn(Ad,"onAnimationEnd"),Zn(Nd,"onAnimationIteration"),Zn(Md,"onAnimationStart"),Zn("dblclick","onDoubleClick"),Zn("focusin","onFocus"),Zn("focusout","onBlur"),Zn(Rd,"onTransitionEnd"),f("onMouseEnter",["mouseout","mouseover"]),f("onMouseLeave",["mouseout","mouseover"]),f("onPointerEnter",["pointerout","pointerover"]),f("onPointerLeave",["pointerout","pointerover"]),d("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),d("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),d("onBeforeInput",["compositionend","keypress","textInput","paste"]),d("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),d("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),d("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ui="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),ev=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ui));function Ld(e,t,i){var o=e.type||"unknown-event";e.currentTarget=i,J0(o,t,void 0,e),e.currentTarget=null}function Od(e,t){t=(t&4)!==0;for(var i=0;i<e.length;i++){var o=e[i],c=o.event;o=o.listeners;e:{var p=void 0;if(t)for(var m=o.length-1;0<=m;m--){var S=o[m],j=S.instance,U=S.currentTarget;if(S=S.listener,j!==p&&c.isPropagationStopped())break e;Ld(c,S,U),p=j}else for(m=0;m<o.length;m++){if(S=o[m],j=S.instance,U=S.currentTarget,S=S.listener,j!==p&&c.isPropagationStopped())break e;Ld(c,S,U),p=j}}}if(Ms)throw e=ha,Ms=!1,ha=null,e}function et(e,t){var i=t[Ga];i===void 0&&(i=t[Ga]=new Set);var o=e+"__bubble";i.has(o)||(Dd(t,e,2,!1),i.add(o))}function Fa(e,t,i){var o=0;t&&(o|=4),Dd(i,e,o,t)}var Ys="_reactListening"+Math.random().toString(36).slice(2);function Wi(e){if(!e[Ys]){e[Ys]=!0,a.forEach(function(i){i!=="selectionchange"&&(ev.has(i)||Fa(i,!1,e),Fa(i,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Ys]||(t[Ys]=!0,Fa("selectionchange",!1,t))}}function Dd(e,t,i,o){switch(sd(t)){case 1:var c=hg;break;case 4:c=mg;break;default:c=ka}i=c.bind(null,t,i,e),c=void 0,!Ti||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(c=!0),o?c!==void 0?e.addEventListener(t,i,{capture:!0,passive:c}):e.addEventListener(t,i,!0):c!==void 0?e.addEventListener(t,i,{passive:c}):e.addEventListener(t,i,!1)}function za(e,t,i,o,c){var p=o;if((t&1)===0&&(t&2)===0&&o!==null)e:for(;;){if(o===null)return;var m=o.tag;if(m===3||m===4){var S=o.stateNode.containerInfo;if(S===c||S.nodeType===8&&S.parentNode===c)break;if(m===4)for(m=o.return;m!==null;){var j=m.tag;if((j===3||j===4)&&(j=m.stateNode.containerInfo,j===c||j.nodeType===8&&j.parentNode===c))return;m=m.return}for(;S!==null;){if(m=hr(S),m===null)return;if(j=m.tag,j===5||j===6){o=p=m;continue e}S=S.parentNode}}o=o.return}ji(function(){var U=p,re=$e(i),oe=[];e:{var ee=Id.get(e);if(ee!==void 0){var we=Ca,Ee=e;switch(e){case"keypress":if(_s(i)===0)break e;case"keydown":case"keyup":we=Mg;break;case"focusin":Ee="focus",we=Ta;break;case"focusout":Ee="blur",we=Ta;break;case"beforeblur":case"afterblur":we=Ta;break;case"click":if(i.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":we=ld;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":we=yg;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":we=Pg;break;case Ad:case Nd:case Md:we=kg;break;case Rd:we=Og;break;case"scroll":we=gg;break;case"wheel":we=Vg;break;case"copy":case"cut":case"paste":we=Sg;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":we=ud}var Te=(t&4)!==0,ct=!Te&&e==="scroll",O=Te?ee!==null?ee+"Capture":null:ee;Te=[];for(var M=U,B;M!==null;){B=M;var ue=B.stateNode;if(B.tag===5&&ue!==null&&(B=ue,O!==null&&(ue=mn(M,O),ue!=null&&Te.push(qi(M,ue,B)))),ct)break;M=M.return}0<Te.length&&(ee=new we(ee,Ee,null,i,re),oe.push({event:ee,listeners:Te}))}}if((t&7)===0){e:{if(ee=e==="mouseover"||e==="pointerover",we=e==="mouseout"||e==="pointerout",ee&&i!==Fe&&(Ee=i.relatedTarget||i.fromElement)&&(hr(Ee)||Ee[Nn]))break e;if((we||ee)&&(ee=re.window===re?re:(ee=re.ownerDocument)?ee.defaultView||ee.parentWindow:window,we?(Ee=i.relatedTarget||i.toElement,we=U,Ee=Ee?hr(Ee):null,Ee!==null&&(ct=pr(Ee),Ee!==ct||Ee.tag!==5&&Ee.tag!==6)&&(Ee=null)):(we=null,Ee=U),we!==Ee)){if(Te=ld,ue="onMouseLeave",O="onMouseEnter",M="mouse",(e==="pointerout"||e==="pointerover")&&(Te=ud,ue="onPointerLeave",O="onPointerEnter",M="pointer"),ct=we==null?ee:Wr(we),B=Ee==null?ee:Wr(Ee),ee=new Te(ue,M+"leave",we,i,re),ee.target=ct,ee.relatedTarget=B,ue=null,hr(re)===U&&(Te=new Te(O,M+"enter",Ee,i,re),Te.target=B,Te.relatedTarget=ct,ue=Te),ct=ue,we&&Ee)t:{for(Te=we,O=Ee,M=0,B=Te;B;B=_r(B))M++;for(B=0,ue=O;ue;ue=_r(ue))B++;for(;0<M-B;)Te=_r(Te),M--;for(;0<B-M;)O=_r(O),B--;for(;M--;){if(Te===O||O!==null&&Te===O.alternate)break t;Te=_r(Te),O=_r(O)}Te=null}else Te=null;we!==null&&Vd(oe,ee,we,Te,!1),Ee!==null&&ct!==null&&Vd(oe,ct,Ee,Te,!0)}}e:{if(ee=U?Wr(U):window,we=ee.nodeName&&ee.nodeName.toLowerCase(),we==="select"||we==="input"&&ee.type==="file")var Me=qg;else if(gd(ee))if(yd)Me=Kg;else{Me=Hg;var Re=Gg}else(we=ee.nodeName)&&we.toLowerCase()==="input"&&(ee.type==="checkbox"||ee.type==="radio")&&(Me=Yg);if(Me&&(Me=Me(e,U))){vd(oe,Me,i,re);break e}Re&&Re(e,ee,U),e==="focusout"&&(Re=ee._wrapperState)&&Re.controlled&&ee.type==="number"&&We(ee,"number",ee.value)}switch(Re=U?Wr(U):window,e){case"focusin":(gd(Re)||Re.contentEditable==="true")&&(zr=Re,Pa=U,_i=null);break;case"focusout":_i=Pa=zr=null;break;case"mousedown":La=!0;break;case"contextmenu":case"mouseup":case"dragend":La=!1,jd(oe,i,re);break;case"selectionchange":if(Zg)break;case"keydown":case"keyup":jd(oe,i,re)}var Ie;if(Na)e:{switch(e){case"compositionstart":var De="onCompositionStart";break e;case"compositionend":De="onCompositionEnd";break e;case"compositionupdate":De="onCompositionUpdate";break e}De=void 0}else Fr?hd(e,i)&&(De="onCompositionEnd"):e==="keydown"&&i.keyCode===229&&(De="onCompositionStart");De&&(dd&&i.locale!=="ko"&&(Fr||De!=="onCompositionStart"?De==="onCompositionEnd"&&Fr&&(Ie=od()):(Qn=re,Sa="value"in Qn?Qn.value:Qn.textContent,Fr=!0)),Re=Ks(U,De),0<Re.length&&(De=new cd(De,e,null,i,re),oe.push({event:De,listeners:Re}),Ie?De.data=Ie:(Ie=md(i),Ie!==null&&(De.data=Ie)))),(Ie=zg?Bg(e,i):_g(e,i))&&(U=Ks(U,"onBeforeInput"),0<U.length&&(re=new cd("onBeforeInput","beforeinput",null,i,re),oe.push({event:re,listeners:U}),re.data=Ie))}Od(oe,t)})}function qi(e,t,i){return{instance:e,listener:t,currentTarget:i}}function Ks(e,t){for(var i=t+"Capture",o=[];e!==null;){var c=e,p=c.stateNode;c.tag===5&&p!==null&&(c=p,p=mn(e,i),p!=null&&o.unshift(qi(e,p,c)),p=mn(e,t),p!=null&&o.push(qi(e,p,c))),e=e.return}return o}function _r(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Vd(e,t,i,o,c){for(var p=t._reactName,m=[];i!==null&&i!==o;){var S=i,j=S.alternate,U=S.stateNode;if(j!==null&&j===o)break;S.tag===5&&U!==null&&(S=U,c?(j=mn(i,p),j!=null&&m.unshift(qi(i,j,S))):c||(j=mn(i,p),j!=null&&m.push(qi(i,j,S)))),i=i.return}m.length!==0&&e.push({event:t,listeners:m})}var tv=/\r\n?/g,nv=/\u0000|\uFFFD/g;function Fd(e){return(typeof e=="string"?e:""+e).replace(tv,`
`).replace(nv,"")}function Xs(e,t,i){if(t=Fd(t),Fd(e)!==t&&i)throw Error(s(425))}function Qs(){}var Ba=null,_a=null;function Ua(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Wa=typeof setTimeout=="function"?setTimeout:void 0,rv=typeof clearTimeout=="function"?clearTimeout:void 0,zd=typeof Promise=="function"?Promise:void 0,iv=typeof queueMicrotask=="function"?queueMicrotask:typeof zd<"u"?function(e){return zd.resolve(null).then(e).catch(sv)}:Wa;function sv(e){setTimeout(function(){throw e})}function qa(e,t){var i=t,o=0;do{var c=i.nextSibling;if(e.removeChild(i),c&&c.nodeType===8)if(i=c.data,i==="/$"){if(o===0){e.removeChild(c),Li(t);return}o--}else i!=="$"&&i!=="$?"&&i!=="$!"||o++;i=c}while(i);Li(t)}function Jn(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function Bd(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var i=e.data;if(i==="$"||i==="$!"||i==="$?"){if(t===0)return e;t--}else i==="/$"&&t++}e=e.previousSibling}return null}var Ur=Math.random().toString(36).slice(2),yn="__reactFiber$"+Ur,Gi="__reactProps$"+Ur,Nn="__reactContainer$"+Ur,Ga="__reactEvents$"+Ur,ov="__reactListeners$"+Ur,av="__reactHandles$"+Ur;function hr(e){var t=e[yn];if(t)return t;for(var i=e.parentNode;i;){if(t=i[Nn]||i[yn]){if(i=t.alternate,t.child!==null||i!==null&&i.child!==null)for(e=Bd(e);e!==null;){if(i=e[yn])return i;e=Bd(e)}return t}e=i,i=e.parentNode}return null}function Hi(e){return e=e[yn]||e[Nn],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Wr(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(s(33))}function Zs(e){return e[Gi]||null}var Ha=[],qr=-1;function $n(e){return{current:e}}function tt(e){0>qr||(e.current=Ha[qr],Ha[qr]=null,qr--)}function Je(e,t){qr++,Ha[qr]=e.current,e.current=t}var er={},St=$n(er),It=$n(!1),mr=er;function Gr(e,t){var i=e.type.contextTypes;if(!i)return er;var o=e.stateNode;if(o&&o.__reactInternalMemoizedUnmaskedChildContext===t)return o.__reactInternalMemoizedMaskedChildContext;var c={},p;for(p in i)c[p]=t[p];return o&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=c),c}function Pt(e){return e=e.childContextTypes,e!=null}function Js(){tt(It),tt(St)}function _d(e,t,i){if(St.current!==er)throw Error(s(168));Je(St,t),Je(It,i)}function Ud(e,t,i){var o=e.stateNode;if(t=t.childContextTypes,typeof o.getChildContext!="function")return i;o=o.getChildContext();for(var c in o)if(!(c in t))throw Error(s(108,Q(e)||"Unknown",c));return N({},i,o)}function $s(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||er,mr=St.current,Je(St,e),Je(It,It.current),!0}function Wd(e,t,i){var o=e.stateNode;if(!o)throw Error(s(169));i?(e=Ud(e,t,mr),o.__reactInternalMemoizedMergedChildContext=e,tt(It),tt(St),Je(St,e)):tt(It),Je(It,i)}var Mn=null,eo=!1,Ya=!1;function qd(e){Mn===null?Mn=[e]:Mn.push(e)}function lv(e){eo=!0,qd(e)}function tr(){if(!Ya&&Mn!==null){Ya=!0;var e=0,t=Ke;try{var i=Mn;for(Ke=1;e<i.length;e++){var o=i[e];do o=o(!0);while(o!==null)}Mn=null,eo=!1}catch(c){throw Mn!==null&&(Mn=Mn.slice(e+1)),Hu(ma,tr),c}finally{Ke=t,Ya=!1}}return null}var Hr=[],Yr=0,to=null,no=0,Ht=[],Yt=0,gr=null,Rn=1,In="";function vr(e,t){Hr[Yr++]=no,Hr[Yr++]=to,to=e,no=t}function Gd(e,t,i){Ht[Yt++]=Rn,Ht[Yt++]=In,Ht[Yt++]=gr,gr=e;var o=Rn;e=In;var c=32-rn(o)-1;o&=~(1<<c),i+=1;var p=32-rn(t)+c;if(30<p){var m=c-c%5;p=(o&(1<<m)-1).toString(32),o>>=m,c-=m,Rn=1<<32-rn(t)+c|i<<c|o,In=p+e}else Rn=1<<p|i<<c|o,In=e}function Ka(e){e.return!==null&&(vr(e,1),Gd(e,1,0))}function Xa(e){for(;e===to;)to=Hr[--Yr],Hr[Yr]=null,no=Hr[--Yr],Hr[Yr]=null;for(;e===gr;)gr=Ht[--Yt],Ht[Yt]=null,In=Ht[--Yt],Ht[Yt]=null,Rn=Ht[--Yt],Ht[Yt]=null}var Bt=null,_t=null,nt=!1,on=null;function Hd(e,t){var i=Zt(5,null,null,0);i.elementType="DELETED",i.stateNode=t,i.return=e,t=e.deletions,t===null?(e.deletions=[i],e.flags|=16):t.push(i)}function Yd(e,t){switch(e.tag){case 5:var i=e.type;return t=t.nodeType!==1||i.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,Bt=e,_t=Jn(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,Bt=e,_t=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(i=gr!==null?{id:Rn,overflow:In}:null,e.memoizedState={dehydrated:t,treeContext:i,retryLane:1073741824},i=Zt(18,null,null,0),i.stateNode=t,i.return=e,e.child=i,Bt=e,_t=null,!0):!1;default:return!1}}function Qa(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Za(e){if(nt){var t=_t;if(t){var i=t;if(!Yd(e,t)){if(Qa(e))throw Error(s(418));t=Jn(i.nextSibling);var o=Bt;t&&Yd(e,t)?Hd(o,i):(e.flags=e.flags&-4097|2,nt=!1,Bt=e)}}else{if(Qa(e))throw Error(s(418));e.flags=e.flags&-4097|2,nt=!1,Bt=e}}}function Kd(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;Bt=e}function ro(e){if(e!==Bt)return!1;if(!nt)return Kd(e),nt=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!Ua(e.type,e.memoizedProps)),t&&(t=_t)){if(Qa(e))throw Xd(),Error(s(418));for(;t;)Hd(e,t),t=Jn(t.nextSibling)}if(Kd(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var i=e.data;if(i==="/$"){if(t===0){_t=Jn(e.nextSibling);break e}t--}else i!=="$"&&i!=="$!"&&i!=="$?"||t++}e=e.nextSibling}_t=null}}else _t=Bt?Jn(e.stateNode.nextSibling):null;return!0}function Xd(){for(var e=_t;e;)e=Jn(e.nextSibling)}function Kr(){_t=Bt=null,nt=!1}function Ja(e){on===null?on=[e]:on.push(e)}var cv=Y.ReactCurrentBatchConfig;function Yi(e,t,i){if(e=i.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(i._owner){if(i=i._owner,i){if(i.tag!==1)throw Error(s(309));var o=i.stateNode}if(!o)throw Error(s(147,e));var c=o,p=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===p?t.ref:(t=function(m){var S=c.refs;m===null?delete S[p]:S[p]=m},t._stringRef=p,t)}if(typeof e!="string")throw Error(s(284));if(!i._owner)throw Error(s(290,e))}return e}function io(e,t){throw e=Object.prototype.toString.call(t),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function Qd(e){var t=e._init;return t(e._payload)}function Zd(e){function t(O,M){if(e){var B=O.deletions;B===null?(O.deletions=[M],O.flags|=16):B.push(M)}}function i(O,M){if(!e)return null;for(;M!==null;)t(O,M),M=M.sibling;return null}function o(O,M){for(O=new Map;M!==null;)M.key!==null?O.set(M.key,M):O.set(M.index,M),M=M.sibling;return O}function c(O,M){return O=cr(O,M),O.index=0,O.sibling=null,O}function p(O,M,B){return O.index=B,e?(B=O.alternate,B!==null?(B=B.index,B<M?(O.flags|=2,M):B):(O.flags|=2,M)):(O.flags|=1048576,M)}function m(O){return e&&O.alternate===null&&(O.flags|=2),O}function S(O,M,B,ue){return M===null||M.tag!==6?(M=Wl(B,O.mode,ue),M.return=O,M):(M=c(M,B),M.return=O,M)}function j(O,M,B,ue){var Me=B.type;return Me===V?re(O,M,B.props.children,ue,B.key):M!==null&&(M.elementType===Me||typeof Me=="object"&&Me!==null&&Me.$$typeof===je&&Qd(Me)===M.type)?(ue=c(M,B.props),ue.ref=Yi(O,M,B),ue.return=O,ue):(ue=No(B.type,B.key,B.props,null,O.mode,ue),ue.ref=Yi(O,M,B),ue.return=O,ue)}function U(O,M,B,ue){return M===null||M.tag!==4||M.stateNode.containerInfo!==B.containerInfo||M.stateNode.implementation!==B.implementation?(M=ql(B,O.mode,ue),M.return=O,M):(M=c(M,B.children||[]),M.return=O,M)}function re(O,M,B,ue,Me){return M===null||M.tag!==7?(M=Er(B,O.mode,ue,Me),M.return=O,M):(M=c(M,B),M.return=O,M)}function oe(O,M,B){if(typeof M=="string"&&M!==""||typeof M=="number")return M=Wl(""+M,O.mode,B),M.return=O,M;if(typeof M=="object"&&M!==null){switch(M.$$typeof){case se:return B=No(M.type,M.key,M.props,null,O.mode,B),B.ref=Yi(O,null,M),B.return=O,B;case X:return M=ql(M,O.mode,B),M.return=O,M;case je:var ue=M._init;return oe(O,ue(M._payload),B)}if(Ge(M)||H(M))return M=Er(M,O.mode,B,null),M.return=O,M;io(O,M)}return null}function ee(O,M,B,ue){var Me=M!==null?M.key:null;if(typeof B=="string"&&B!==""||typeof B=="number")return Me!==null?null:S(O,M,""+B,ue);if(typeof B=="object"&&B!==null){switch(B.$$typeof){case se:return B.key===Me?j(O,M,B,ue):null;case X:return B.key===Me?U(O,M,B,ue):null;case je:return Me=B._init,ee(O,M,Me(B._payload),ue)}if(Ge(B)||H(B))return Me!==null?null:re(O,M,B,ue,null);io(O,B)}return null}function we(O,M,B,ue,Me){if(typeof ue=="string"&&ue!==""||typeof ue=="number")return O=O.get(B)||null,S(M,O,""+ue,Me);if(typeof ue=="object"&&ue!==null){switch(ue.$$typeof){case se:return O=O.get(ue.key===null?B:ue.key)||null,j(M,O,ue,Me);case X:return O=O.get(ue.key===null?B:ue.key)||null,U(M,O,ue,Me);case je:var Re=ue._init;return we(O,M,B,Re(ue._payload),Me)}if(Ge(ue)||H(ue))return O=O.get(B)||null,re(M,O,ue,Me,null);io(M,ue)}return null}function Ee(O,M,B,ue){for(var Me=null,Re=null,Ie=M,De=M=0,vt=null;Ie!==null&&De<B.length;De++){Ie.index>De?(vt=Ie,Ie=null):vt=Ie.sibling;var He=ee(O,Ie,B[De],ue);if(He===null){Ie===null&&(Ie=vt);break}e&&Ie&&He.alternate===null&&t(O,Ie),M=p(He,M,De),Re===null?Me=He:Re.sibling=He,Re=He,Ie=vt}if(De===B.length)return i(O,Ie),nt&&vr(O,De),Me;if(Ie===null){for(;De<B.length;De++)Ie=oe(O,B[De],ue),Ie!==null&&(M=p(Ie,M,De),Re===null?Me=Ie:Re.sibling=Ie,Re=Ie);return nt&&vr(O,De),Me}for(Ie=o(O,Ie);De<B.length;De++)vt=we(Ie,O,De,B[De],ue),vt!==null&&(e&&vt.alternate!==null&&Ie.delete(vt.key===null?De:vt.key),M=p(vt,M,De),Re===null?Me=vt:Re.sibling=vt,Re=vt);return e&&Ie.forEach(function(ur){return t(O,ur)}),nt&&vr(O,De),Me}function Te(O,M,B,ue){var Me=H(B);if(typeof Me!="function")throw Error(s(150));if(B=Me.call(B),B==null)throw Error(s(151));for(var Re=Me=null,Ie=M,De=M=0,vt=null,He=B.next();Ie!==null&&!He.done;De++,He=B.next()){Ie.index>De?(vt=Ie,Ie=null):vt=Ie.sibling;var ur=ee(O,Ie,He.value,ue);if(ur===null){Ie===null&&(Ie=vt);break}e&&Ie&&ur.alternate===null&&t(O,Ie),M=p(ur,M,De),Re===null?Me=ur:Re.sibling=ur,Re=ur,Ie=vt}if(He.done)return i(O,Ie),nt&&vr(O,De),Me;if(Ie===null){for(;!He.done;De++,He=B.next())He=oe(O,He.value,ue),He!==null&&(M=p(He,M,De),Re===null?Me=He:Re.sibling=He,Re=He);return nt&&vr(O,De),Me}for(Ie=o(O,Ie);!He.done;De++,He=B.next())He=we(Ie,O,De,He.value,ue),He!==null&&(e&&He.alternate!==null&&Ie.delete(He.key===null?De:He.key),M=p(He,M,De),Re===null?Me=He:Re.sibling=He,Re=He);return e&&Ie.forEach(function(Uv){return t(O,Uv)}),nt&&vr(O,De),Me}function ct(O,M,B,ue){if(typeof B=="object"&&B!==null&&B.type===V&&B.key===null&&(B=B.props.children),typeof B=="object"&&B!==null){switch(B.$$typeof){case se:e:{for(var Me=B.key,Re=M;Re!==null;){if(Re.key===Me){if(Me=B.type,Me===V){if(Re.tag===7){i(O,Re.sibling),M=c(Re,B.props.children),M.return=O,O=M;break e}}else if(Re.elementType===Me||typeof Me=="object"&&Me!==null&&Me.$$typeof===je&&Qd(Me)===Re.type){i(O,Re.sibling),M=c(Re,B.props),M.ref=Yi(O,Re,B),M.return=O,O=M;break e}i(O,Re);break}else t(O,Re);Re=Re.sibling}B.type===V?(M=Er(B.props.children,O.mode,ue,B.key),M.return=O,O=M):(ue=No(B.type,B.key,B.props,null,O.mode,ue),ue.ref=Yi(O,M,B),ue.return=O,O=ue)}return m(O);case X:e:{for(Re=B.key;M!==null;){if(M.key===Re)if(M.tag===4&&M.stateNode.containerInfo===B.containerInfo&&M.stateNode.implementation===B.implementation){i(O,M.sibling),M=c(M,B.children||[]),M.return=O,O=M;break e}else{i(O,M);break}else t(O,M);M=M.sibling}M=ql(B,O.mode,ue),M.return=O,O=M}return m(O);case je:return Re=B._init,ct(O,M,Re(B._payload),ue)}if(Ge(B))return Ee(O,M,B,ue);if(H(B))return Te(O,M,B,ue);io(O,B)}return typeof B=="string"&&B!==""||typeof B=="number"?(B=""+B,M!==null&&M.tag===6?(i(O,M.sibling),M=c(M,B),M.return=O,O=M):(i(O,M),M=Wl(B,O.mode,ue),M.return=O,O=M),m(O)):i(O,M)}return ct}var Xr=Zd(!0),Jd=Zd(!1),so=$n(null),oo=null,Qr=null,$a=null;function el(){$a=Qr=oo=null}function tl(e){var t=so.current;tt(so),e._currentValue=t}function nl(e,t,i){for(;e!==null;){var o=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,o!==null&&(o.childLanes|=t)):o!==null&&(o.childLanes&t)!==t&&(o.childLanes|=t),e===i)break;e=e.return}}function Zr(e,t){oo=e,$a=Qr=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(Lt=!0),e.firstContext=null)}function Kt(e){var t=e._currentValue;if($a!==e)if(e={context:e,memoizedValue:t,next:null},Qr===null){if(oo===null)throw Error(s(308));Qr=e,oo.dependencies={lanes:0,firstContext:e}}else Qr=Qr.next=e;return t}var yr=null;function rl(e){yr===null?yr=[e]:yr.push(e)}function $d(e,t,i,o){var c=t.interleaved;return c===null?(i.next=i,rl(t)):(i.next=c.next,c.next=i),t.interleaved=i,Pn(e,o)}function Pn(e,t){e.lanes|=t;var i=e.alternate;for(i!==null&&(i.lanes|=t),i=e,e=e.return;e!==null;)e.childLanes|=t,i=e.alternate,i!==null&&(i.childLanes|=t),i=e,e=e.return;return i.tag===3?i.stateNode:null}var nr=!1;function il(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function ef(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Ln(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function rr(e,t,i){var o=e.updateQueue;if(o===null)return null;if(o=o.shared,(qe&2)!==0){var c=o.pending;return c===null?t.next=t:(t.next=c.next,c.next=t),o.pending=t,Pn(e,i)}return c=o.interleaved,c===null?(t.next=t,rl(o)):(t.next=c.next,c.next=t),o.interleaved=t,Pn(e,i)}function ao(e,t,i){if(t=t.updateQueue,t!==null&&(t=t.shared,(i&4194240)!==0)){var o=t.lanes;o&=e.pendingLanes,i|=o,t.lanes=i,ya(e,i)}}function tf(e,t){var i=e.updateQueue,o=e.alternate;if(o!==null&&(o=o.updateQueue,i===o)){var c=null,p=null;if(i=i.firstBaseUpdate,i!==null){do{var m={eventTime:i.eventTime,lane:i.lane,tag:i.tag,payload:i.payload,callback:i.callback,next:null};p===null?c=p=m:p=p.next=m,i=i.next}while(i!==null);p===null?c=p=t:p=p.next=t}else c=p=t;i={baseState:o.baseState,firstBaseUpdate:c,lastBaseUpdate:p,shared:o.shared,effects:o.effects},e.updateQueue=i;return}e=i.lastBaseUpdate,e===null?i.firstBaseUpdate=t:e.next=t,i.lastBaseUpdate=t}function lo(e,t,i,o){var c=e.updateQueue;nr=!1;var p=c.firstBaseUpdate,m=c.lastBaseUpdate,S=c.shared.pending;if(S!==null){c.shared.pending=null;var j=S,U=j.next;j.next=null,m===null?p=U:m.next=U,m=j;var re=e.alternate;re!==null&&(re=re.updateQueue,S=re.lastBaseUpdate,S!==m&&(S===null?re.firstBaseUpdate=U:S.next=U,re.lastBaseUpdate=j))}if(p!==null){var oe=c.baseState;m=0,re=U=j=null,S=p;do{var ee=S.lane,we=S.eventTime;if((o&ee)===ee){re!==null&&(re=re.next={eventTime:we,lane:0,tag:S.tag,payload:S.payload,callback:S.callback,next:null});e:{var Ee=e,Te=S;switch(ee=t,we=i,Te.tag){case 1:if(Ee=Te.payload,typeof Ee=="function"){oe=Ee.call(we,oe,ee);break e}oe=Ee;break e;case 3:Ee.flags=Ee.flags&-65537|128;case 0:if(Ee=Te.payload,ee=typeof Ee=="function"?Ee.call(we,oe,ee):Ee,ee==null)break e;oe=N({},oe,ee);break e;case 2:nr=!0}}S.callback!==null&&S.lane!==0&&(e.flags|=64,ee=c.effects,ee===null?c.effects=[S]:ee.push(S))}else we={eventTime:we,lane:ee,tag:S.tag,payload:S.payload,callback:S.callback,next:null},re===null?(U=re=we,j=oe):re=re.next=we,m|=ee;if(S=S.next,S===null){if(S=c.shared.pending,S===null)break;ee=S,S=ee.next,ee.next=null,c.lastBaseUpdate=ee,c.shared.pending=null}}while(!0);if(re===null&&(j=oe),c.baseState=j,c.firstBaseUpdate=U,c.lastBaseUpdate=re,t=c.shared.interleaved,t!==null){c=t;do m|=c.lane,c=c.next;while(c!==t)}else p===null&&(c.shared.lanes=0);kr|=m,e.lanes=m,e.memoizedState=oe}}function nf(e,t,i){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var o=e[t],c=o.callback;if(c!==null){if(o.callback=null,o=i,typeof c!="function")throw Error(s(191,c));c.call(o)}}}var Ki={},xn=$n(Ki),Xi=$n(Ki),Qi=$n(Ki);function xr(e){if(e===Ki)throw Error(s(174));return e}function sl(e,t){switch(Je(Qi,t),Je(Xi,e),Je(xn,Ki),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:Ve(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=Ve(t,e)}tt(xn),Je(xn,t)}function Jr(){tt(xn),tt(Xi),tt(Qi)}function rf(e){xr(Qi.current);var t=xr(xn.current),i=Ve(t,e.type);t!==i&&(Je(Xi,e),Je(xn,i))}function ol(e){Xi.current===e&&(tt(xn),tt(Xi))}var rt=$n(0);function co(e){for(var t=e;t!==null;){if(t.tag===13){var i=t.memoizedState;if(i!==null&&(i=i.dehydrated,i===null||i.data==="$?"||i.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var al=[];function ll(){for(var e=0;e<al.length;e++)al[e]._workInProgressVersionPrimary=null;al.length=0}var uo=Y.ReactCurrentDispatcher,cl=Y.ReactCurrentBatchConfig,wr=0,it=null,ft=null,mt=null,fo=!1,Zi=!1,Ji=0,uv=0;function Ct(){throw Error(s(321))}function ul(e,t){if(t===null)return!1;for(var i=0;i<t.length&&i<e.length;i++)if(!sn(e[i],t[i]))return!1;return!0}function dl(e,t,i,o,c,p){if(wr=p,it=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,uo.current=e===null||e.memoizedState===null?hv:mv,e=i(o,c),Zi){p=0;do{if(Zi=!1,Ji=0,25<=p)throw Error(s(301));p+=1,mt=ft=null,t.updateQueue=null,uo.current=gv,e=i(o,c)}while(Zi)}if(uo.current=mo,t=ft!==null&&ft.next!==null,wr=0,mt=ft=it=null,fo=!1,t)throw Error(s(300));return e}function fl(){var e=Ji!==0;return Ji=0,e}function wn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return mt===null?it.memoizedState=mt=e:mt=mt.next=e,mt}function Xt(){if(ft===null){var e=it.alternate;e=e!==null?e.memoizedState:null}else e=ft.next;var t=mt===null?it.memoizedState:mt.next;if(t!==null)mt=t,ft=e;else{if(e===null)throw Error(s(310));ft=e,e={memoizedState:ft.memoizedState,baseState:ft.baseState,baseQueue:ft.baseQueue,queue:ft.queue,next:null},mt===null?it.memoizedState=mt=e:mt=mt.next=e}return mt}function $i(e,t){return typeof t=="function"?t(e):t}function pl(e){var t=Xt(),i=t.queue;if(i===null)throw Error(s(311));i.lastRenderedReducer=e;var o=ft,c=o.baseQueue,p=i.pending;if(p!==null){if(c!==null){var m=c.next;c.next=p.next,p.next=m}o.baseQueue=c=p,i.pending=null}if(c!==null){p=c.next,o=o.baseState;var S=m=null,j=null,U=p;do{var re=U.lane;if((wr&re)===re)j!==null&&(j=j.next={lane:0,action:U.action,hasEagerState:U.hasEagerState,eagerState:U.eagerState,next:null}),o=U.hasEagerState?U.eagerState:e(o,U.action);else{var oe={lane:re,action:U.action,hasEagerState:U.hasEagerState,eagerState:U.eagerState,next:null};j===null?(S=j=oe,m=o):j=j.next=oe,it.lanes|=re,kr|=re}U=U.next}while(U!==null&&U!==p);j===null?m=o:j.next=S,sn(o,t.memoizedState)||(Lt=!0),t.memoizedState=o,t.baseState=m,t.baseQueue=j,i.lastRenderedState=o}if(e=i.interleaved,e!==null){c=e;do p=c.lane,it.lanes|=p,kr|=p,c=c.next;while(c!==e)}else c===null&&(i.lanes=0);return[t.memoizedState,i.dispatch]}function hl(e){var t=Xt(),i=t.queue;if(i===null)throw Error(s(311));i.lastRenderedReducer=e;var o=i.dispatch,c=i.pending,p=t.memoizedState;if(c!==null){i.pending=null;var m=c=c.next;do p=e(p,m.action),m=m.next;while(m!==c);sn(p,t.memoizedState)||(Lt=!0),t.memoizedState=p,t.baseQueue===null&&(t.baseState=p),i.lastRenderedState=p}return[p,o]}function sf(){}function of(e,t){var i=it,o=Xt(),c=t(),p=!sn(o.memoizedState,c);if(p&&(o.memoizedState=c,Lt=!0),o=o.queue,ml(cf.bind(null,i,o,e),[e]),o.getSnapshot!==t||p||mt!==null&&mt.memoizedState.tag&1){if(i.flags|=2048,es(9,lf.bind(null,i,o,c,t),void 0,null),gt===null)throw Error(s(349));(wr&30)!==0||af(i,t,c)}return c}function af(e,t,i){e.flags|=16384,e={getSnapshot:t,value:i},t=it.updateQueue,t===null?(t={lastEffect:null,stores:null},it.updateQueue=t,t.stores=[e]):(i=t.stores,i===null?t.stores=[e]:i.push(e))}function lf(e,t,i,o){t.value=i,t.getSnapshot=o,uf(t)&&df(e)}function cf(e,t,i){return i(function(){uf(t)&&df(e)})}function uf(e){var t=e.getSnapshot;e=e.value;try{var i=t();return!sn(e,i)}catch{return!0}}function df(e){var t=Pn(e,1);t!==null&&un(t,e,1,-1)}function ff(e){var t=wn();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:$i,lastRenderedState:e},t.queue=e,e=e.dispatch=pv.bind(null,it,e),[t.memoizedState,e]}function es(e,t,i,o){return e={tag:e,create:t,destroy:i,deps:o,next:null},t=it.updateQueue,t===null?(t={lastEffect:null,stores:null},it.updateQueue=t,t.lastEffect=e.next=e):(i=t.lastEffect,i===null?t.lastEffect=e.next=e:(o=i.next,i.next=e,e.next=o,t.lastEffect=e)),e}function pf(){return Xt().memoizedState}function po(e,t,i,o){var c=wn();it.flags|=e,c.memoizedState=es(1|t,i,void 0,o===void 0?null:o)}function ho(e,t,i,o){var c=Xt();o=o===void 0?null:o;var p=void 0;if(ft!==null){var m=ft.memoizedState;if(p=m.destroy,o!==null&&ul(o,m.deps)){c.memoizedState=es(t,i,p,o);return}}it.flags|=e,c.memoizedState=es(1|t,i,p,o)}function hf(e,t){return po(8390656,8,e,t)}function ml(e,t){return ho(2048,8,e,t)}function mf(e,t){return ho(4,2,e,t)}function gf(e,t){return ho(4,4,e,t)}function vf(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function yf(e,t,i){return i=i!=null?i.concat([e]):null,ho(4,4,vf.bind(null,t,e),i)}function gl(){}function xf(e,t){var i=Xt();t=t===void 0?null:t;var o=i.memoizedState;return o!==null&&t!==null&&ul(t,o[1])?o[0]:(i.memoizedState=[e,t],e)}function wf(e,t){var i=Xt();t=t===void 0?null:t;var o=i.memoizedState;return o!==null&&t!==null&&ul(t,o[1])?o[0]:(e=e(),i.memoizedState=[e,t],e)}function kf(e,t,i){return(wr&21)===0?(e.baseState&&(e.baseState=!1,Lt=!0),e.memoizedState=i):(sn(i,t)||(i=Qu(),it.lanes|=i,kr|=i,e.baseState=!0),t)}function dv(e,t){var i=Ke;Ke=i!==0&&4>i?i:4,e(!0);var o=cl.transition;cl.transition={};try{e(!1),t()}finally{Ke=i,cl.transition=o}}function bf(){return Xt().memoizedState}function fv(e,t,i){var o=ar(e);if(i={lane:o,action:i,hasEagerState:!1,eagerState:null,next:null},Sf(e))Cf(t,i);else if(i=$d(e,t,i,o),i!==null){var c=Mt();un(i,e,o,c),Ef(i,t,o)}}function pv(e,t,i){var o=ar(e),c={lane:o,action:i,hasEagerState:!1,eagerState:null,next:null};if(Sf(e))Cf(t,c);else{var p=e.alternate;if(e.lanes===0&&(p===null||p.lanes===0)&&(p=t.lastRenderedReducer,p!==null))try{var m=t.lastRenderedState,S=p(m,i);if(c.hasEagerState=!0,c.eagerState=S,sn(S,m)){var j=t.interleaved;j===null?(c.next=c,rl(t)):(c.next=j.next,j.next=c),t.interleaved=c;return}}catch{}finally{}i=$d(e,t,c,o),i!==null&&(c=Mt(),un(i,e,o,c),Ef(i,t,o))}}function Sf(e){var t=e.alternate;return e===it||t!==null&&t===it}function Cf(e,t){Zi=fo=!0;var i=e.pending;i===null?t.next=t:(t.next=i.next,i.next=t),e.pending=t}function Ef(e,t,i){if((i&4194240)!==0){var o=t.lanes;o&=e.pendingLanes,i|=o,t.lanes=i,ya(e,i)}}var mo={readContext:Kt,useCallback:Ct,useContext:Ct,useEffect:Ct,useImperativeHandle:Ct,useInsertionEffect:Ct,useLayoutEffect:Ct,useMemo:Ct,useReducer:Ct,useRef:Ct,useState:Ct,useDebugValue:Ct,useDeferredValue:Ct,useTransition:Ct,useMutableSource:Ct,useSyncExternalStore:Ct,useId:Ct,unstable_isNewReconciler:!1},hv={readContext:Kt,useCallback:function(e,t){return wn().memoizedState=[e,t===void 0?null:t],e},useContext:Kt,useEffect:hf,useImperativeHandle:function(e,t,i){return i=i!=null?i.concat([e]):null,po(4194308,4,vf.bind(null,t,e),i)},useLayoutEffect:function(e,t){return po(4194308,4,e,t)},useInsertionEffect:function(e,t){return po(4,2,e,t)},useMemo:function(e,t){var i=wn();return t=t===void 0?null:t,e=e(),i.memoizedState=[e,t],e},useReducer:function(e,t,i){var o=wn();return t=i!==void 0?i(t):t,o.memoizedState=o.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},o.queue=e,e=e.dispatch=fv.bind(null,it,e),[o.memoizedState,e]},useRef:function(e){var t=wn();return e={current:e},t.memoizedState=e},useState:ff,useDebugValue:gl,useDeferredValue:function(e){return wn().memoizedState=e},useTransition:function(){var e=ff(!1),t=e[0];return e=dv.bind(null,e[1]),wn().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,i){var o=it,c=wn();if(nt){if(i===void 0)throw Error(s(407));i=i()}else{if(i=t(),gt===null)throw Error(s(349));(wr&30)!==0||af(o,t,i)}c.memoizedState=i;var p={value:i,getSnapshot:t};return c.queue=p,hf(cf.bind(null,o,p,e),[e]),o.flags|=2048,es(9,lf.bind(null,o,p,i,t),void 0,null),i},useId:function(){var e=wn(),t=gt.identifierPrefix;if(nt){var i=In,o=Rn;i=(o&~(1<<32-rn(o)-1)).toString(32)+i,t=":"+t+"R"+i,i=Ji++,0<i&&(t+="H"+i.toString(32)),t+=":"}else i=uv++,t=":"+t+"r"+i.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},mv={readContext:Kt,useCallback:xf,useContext:Kt,useEffect:ml,useImperativeHandle:yf,useInsertionEffect:mf,useLayoutEffect:gf,useMemo:wf,useReducer:pl,useRef:pf,useState:function(){return pl($i)},useDebugValue:gl,useDeferredValue:function(e){var t=Xt();return kf(t,ft.memoizedState,e)},useTransition:function(){var e=pl($i)[0],t=Xt().memoizedState;return[e,t]},useMutableSource:sf,useSyncExternalStore:of,useId:bf,unstable_isNewReconciler:!1},gv={readContext:Kt,useCallback:xf,useContext:Kt,useEffect:ml,useImperativeHandle:yf,useInsertionEffect:mf,useLayoutEffect:gf,useMemo:wf,useReducer:hl,useRef:pf,useState:function(){return hl($i)},useDebugValue:gl,useDeferredValue:function(e){var t=Xt();return ft===null?t.memoizedState=e:kf(t,ft.memoizedState,e)},useTransition:function(){var e=hl($i)[0],t=Xt().memoizedState;return[e,t]},useMutableSource:sf,useSyncExternalStore:of,useId:bf,unstable_isNewReconciler:!1};function an(e,t){if(e&&e.defaultProps){t=N({},t),e=e.defaultProps;for(var i in e)t[i]===void 0&&(t[i]=e[i]);return t}return t}function vl(e,t,i,o){t=e.memoizedState,i=i(o,t),i=i==null?t:N({},t,i),e.memoizedState=i,e.lanes===0&&(e.updateQueue.baseState=i)}var go={isMounted:function(e){return(e=e._reactInternals)?pr(e)===e:!1},enqueueSetState:function(e,t,i){e=e._reactInternals;var o=Mt(),c=ar(e),p=Ln(o,c);p.payload=t,i!=null&&(p.callback=i),t=rr(e,p,c),t!==null&&(un(t,e,c,o),ao(t,e,c))},enqueueReplaceState:function(e,t,i){e=e._reactInternals;var o=Mt(),c=ar(e),p=Ln(o,c);p.tag=1,p.payload=t,i!=null&&(p.callback=i),t=rr(e,p,c),t!==null&&(un(t,e,c,o),ao(t,e,c))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var i=Mt(),o=ar(e),c=Ln(i,o);c.tag=2,t!=null&&(c.callback=t),t=rr(e,c,o),t!==null&&(un(t,e,o,i),ao(t,e,o))}};function jf(e,t,i,o,c,p,m){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(o,p,m):t.prototype&&t.prototype.isPureReactComponent?!Bi(i,o)||!Bi(c,p):!0}function Tf(e,t,i){var o=!1,c=er,p=t.contextType;return typeof p=="object"&&p!==null?p=Kt(p):(c=Pt(t)?mr:St.current,o=t.contextTypes,p=(o=o!=null)?Gr(e,c):er),t=new t(i,p),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=go,e.stateNode=t,t._reactInternals=e,o&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=c,e.__reactInternalMemoizedMaskedChildContext=p),t}function Af(e,t,i,o){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(i,o),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(i,o),t.state!==e&&go.enqueueReplaceState(t,t.state,null)}function yl(e,t,i,o){var c=e.stateNode;c.props=i,c.state=e.memoizedState,c.refs={},il(e);var p=t.contextType;typeof p=="object"&&p!==null?c.context=Kt(p):(p=Pt(t)?mr:St.current,c.context=Gr(e,p)),c.state=e.memoizedState,p=t.getDerivedStateFromProps,typeof p=="function"&&(vl(e,t,p,i),c.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(t=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),t!==c.state&&go.enqueueReplaceState(c,c.state,null),lo(e,i,c,o),c.state=e.memoizedState),typeof c.componentDidMount=="function"&&(e.flags|=4194308)}function $r(e,t){try{var i="",o=t;do i+=Z(o),o=o.return;while(o);var c=i}catch(p){c=`
Error generating stack: `+p.message+`
`+p.stack}return{value:e,source:t,stack:c,digest:null}}function xl(e,t,i){return{value:e,source:null,stack:i??null,digest:t??null}}function wl(e,t){try{console.error(t.value)}catch(i){setTimeout(function(){throw i})}}var vv=typeof WeakMap=="function"?WeakMap:Map;function Nf(e,t,i){i=Ln(-1,i),i.tag=3,i.payload={element:null};var o=t.value;return i.callback=function(){So||(So=!0,Ol=o),wl(e,t)},i}function Mf(e,t,i){i=Ln(-1,i),i.tag=3;var o=e.type.getDerivedStateFromError;if(typeof o=="function"){var c=t.value;i.payload=function(){return o(c)},i.callback=function(){wl(e,t)}}var p=e.stateNode;return p!==null&&typeof p.componentDidCatch=="function"&&(i.callback=function(){wl(e,t),typeof o!="function"&&(sr===null?sr=new Set([this]):sr.add(this));var m=t.stack;this.componentDidCatch(t.value,{componentStack:m!==null?m:""})}),i}function Rf(e,t,i){var o=e.pingCache;if(o===null){o=e.pingCache=new vv;var c=new Set;o.set(t,c)}else c=o.get(t),c===void 0&&(c=new Set,o.set(t,c));c.has(i)||(c.add(i),e=Rv.bind(null,e,t,i),t.then(e,e))}function If(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function Pf(e,t,i,o,c){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,i.flags|=131072,i.flags&=-52805,i.tag===1&&(i.alternate===null?i.tag=17:(t=Ln(-1,1),t.tag=2,rr(i,t,1))),i.lanes|=1),e):(e.flags|=65536,e.lanes=c,e)}var yv=Y.ReactCurrentOwner,Lt=!1;function Nt(e,t,i,o){t.child=e===null?Jd(t,null,i,o):Xr(t,e.child,i,o)}function Lf(e,t,i,o,c){i=i.render;var p=t.ref;return Zr(t,c),o=dl(e,t,i,o,p,c),i=fl(),e!==null&&!Lt?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~c,On(e,t,c)):(nt&&i&&Ka(t),t.flags|=1,Nt(e,t,o,c),t.child)}function Of(e,t,i,o,c){if(e===null){var p=i.type;return typeof p=="function"&&!Ul(p)&&p.defaultProps===void 0&&i.compare===null&&i.defaultProps===void 0?(t.tag=15,t.type=p,Df(e,t,p,o,c)):(e=No(i.type,null,o,t,t.mode,c),e.ref=t.ref,e.return=t,t.child=e)}if(p=e.child,(e.lanes&c)===0){var m=p.memoizedProps;if(i=i.compare,i=i!==null?i:Bi,i(m,o)&&e.ref===t.ref)return On(e,t,c)}return t.flags|=1,e=cr(p,o),e.ref=t.ref,e.return=t,t.child=e}function Df(e,t,i,o,c){if(e!==null){var p=e.memoizedProps;if(Bi(p,o)&&e.ref===t.ref)if(Lt=!1,t.pendingProps=o=p,(e.lanes&c)!==0)(e.flags&131072)!==0&&(Lt=!0);else return t.lanes=e.lanes,On(e,t,c)}return kl(e,t,i,o,c)}function Vf(e,t,i){var o=t.pendingProps,c=o.children,p=e!==null?e.memoizedState:null;if(o.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},Je(ti,Ut),Ut|=i;else{if((i&1073741824)===0)return e=p!==null?p.baseLanes|i:i,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,Je(ti,Ut),Ut|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},o=p!==null?p.baseLanes:i,Je(ti,Ut),Ut|=o}else p!==null?(o=p.baseLanes|i,t.memoizedState=null):o=i,Je(ti,Ut),Ut|=o;return Nt(e,t,c,i),t.child}function Ff(e,t){var i=t.ref;(e===null&&i!==null||e!==null&&e.ref!==i)&&(t.flags|=512,t.flags|=2097152)}function kl(e,t,i,o,c){var p=Pt(i)?mr:St.current;return p=Gr(t,p),Zr(t,c),i=dl(e,t,i,o,p,c),o=fl(),e!==null&&!Lt?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~c,On(e,t,c)):(nt&&o&&Ka(t),t.flags|=1,Nt(e,t,i,c),t.child)}function zf(e,t,i,o,c){if(Pt(i)){var p=!0;$s(t)}else p=!1;if(Zr(t,c),t.stateNode===null)yo(e,t),Tf(t,i,o),yl(t,i,o,c),o=!0;else if(e===null){var m=t.stateNode,S=t.memoizedProps;m.props=S;var j=m.context,U=i.contextType;typeof U=="object"&&U!==null?U=Kt(U):(U=Pt(i)?mr:St.current,U=Gr(t,U));var re=i.getDerivedStateFromProps,oe=typeof re=="function"||typeof m.getSnapshotBeforeUpdate=="function";oe||typeof m.UNSAFE_componentWillReceiveProps!="function"&&typeof m.componentWillReceiveProps!="function"||(S!==o||j!==U)&&Af(t,m,o,U),nr=!1;var ee=t.memoizedState;m.state=ee,lo(t,o,m,c),j=t.memoizedState,S!==o||ee!==j||It.current||nr?(typeof re=="function"&&(vl(t,i,re,o),j=t.memoizedState),(S=nr||jf(t,i,S,o,ee,j,U))?(oe||typeof m.UNSAFE_componentWillMount!="function"&&typeof m.componentWillMount!="function"||(typeof m.componentWillMount=="function"&&m.componentWillMount(),typeof m.UNSAFE_componentWillMount=="function"&&m.UNSAFE_componentWillMount()),typeof m.componentDidMount=="function"&&(t.flags|=4194308)):(typeof m.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=o,t.memoizedState=j),m.props=o,m.state=j,m.context=U,o=S):(typeof m.componentDidMount=="function"&&(t.flags|=4194308),o=!1)}else{m=t.stateNode,ef(e,t),S=t.memoizedProps,U=t.type===t.elementType?S:an(t.type,S),m.props=U,oe=t.pendingProps,ee=m.context,j=i.contextType,typeof j=="object"&&j!==null?j=Kt(j):(j=Pt(i)?mr:St.current,j=Gr(t,j));var we=i.getDerivedStateFromProps;(re=typeof we=="function"||typeof m.getSnapshotBeforeUpdate=="function")||typeof m.UNSAFE_componentWillReceiveProps!="function"&&typeof m.componentWillReceiveProps!="function"||(S!==oe||ee!==j)&&Af(t,m,o,j),nr=!1,ee=t.memoizedState,m.state=ee,lo(t,o,m,c);var Ee=t.memoizedState;S!==oe||ee!==Ee||It.current||nr?(typeof we=="function"&&(vl(t,i,we,o),Ee=t.memoizedState),(U=nr||jf(t,i,U,o,ee,Ee,j)||!1)?(re||typeof m.UNSAFE_componentWillUpdate!="function"&&typeof m.componentWillUpdate!="function"||(typeof m.componentWillUpdate=="function"&&m.componentWillUpdate(o,Ee,j),typeof m.UNSAFE_componentWillUpdate=="function"&&m.UNSAFE_componentWillUpdate(o,Ee,j)),typeof m.componentDidUpdate=="function"&&(t.flags|=4),typeof m.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof m.componentDidUpdate!="function"||S===e.memoizedProps&&ee===e.memoizedState||(t.flags|=4),typeof m.getSnapshotBeforeUpdate!="function"||S===e.memoizedProps&&ee===e.memoizedState||(t.flags|=1024),t.memoizedProps=o,t.memoizedState=Ee),m.props=o,m.state=Ee,m.context=j,o=U):(typeof m.componentDidUpdate!="function"||S===e.memoizedProps&&ee===e.memoizedState||(t.flags|=4),typeof m.getSnapshotBeforeUpdate!="function"||S===e.memoizedProps&&ee===e.memoizedState||(t.flags|=1024),o=!1)}return bl(e,t,i,o,p,c)}function bl(e,t,i,o,c,p){Ff(e,t);var m=(t.flags&128)!==0;if(!o&&!m)return c&&Wd(t,i,!1),On(e,t,p);o=t.stateNode,yv.current=t;var S=m&&typeof i.getDerivedStateFromError!="function"?null:o.render();return t.flags|=1,e!==null&&m?(t.child=Xr(t,e.child,null,p),t.child=Xr(t,null,S,p)):Nt(e,t,S,p),t.memoizedState=o.state,c&&Wd(t,i,!0),t.child}function Bf(e){var t=e.stateNode;t.pendingContext?_d(e,t.pendingContext,t.pendingContext!==t.context):t.context&&_d(e,t.context,!1),sl(e,t.containerInfo)}function _f(e,t,i,o,c){return Kr(),Ja(c),t.flags|=256,Nt(e,t,i,o),t.child}var Sl={dehydrated:null,treeContext:null,retryLane:0};function Cl(e){return{baseLanes:e,cachePool:null,transitions:null}}function Uf(e,t,i){var o=t.pendingProps,c=rt.current,p=!1,m=(t.flags&128)!==0,S;if((S=m)||(S=e!==null&&e.memoizedState===null?!1:(c&2)!==0),S?(p=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(c|=1),Je(rt,c&1),e===null)return Za(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(m=o.children,e=o.fallback,p?(o=t.mode,p=t.child,m={mode:"hidden",children:m},(o&1)===0&&p!==null?(p.childLanes=0,p.pendingProps=m):p=Mo(m,o,0,null),e=Er(e,o,i,null),p.return=t,e.return=t,p.sibling=e,t.child=p,t.child.memoizedState=Cl(i),t.memoizedState=Sl,e):El(t,m));if(c=e.memoizedState,c!==null&&(S=c.dehydrated,S!==null))return xv(e,t,m,o,S,c,i);if(p){p=o.fallback,m=t.mode,c=e.child,S=c.sibling;var j={mode:"hidden",children:o.children};return(m&1)===0&&t.child!==c?(o=t.child,o.childLanes=0,o.pendingProps=j,t.deletions=null):(o=cr(c,j),o.subtreeFlags=c.subtreeFlags&14680064),S!==null?p=cr(S,p):(p=Er(p,m,i,null),p.flags|=2),p.return=t,o.return=t,o.sibling=p,t.child=o,o=p,p=t.child,m=e.child.memoizedState,m=m===null?Cl(i):{baseLanes:m.baseLanes|i,cachePool:null,transitions:m.transitions},p.memoizedState=m,p.childLanes=e.childLanes&~i,t.memoizedState=Sl,o}return p=e.child,e=p.sibling,o=cr(p,{mode:"visible",children:o.children}),(t.mode&1)===0&&(o.lanes=i),o.return=t,o.sibling=null,e!==null&&(i=t.deletions,i===null?(t.deletions=[e],t.flags|=16):i.push(e)),t.child=o,t.memoizedState=null,o}function El(e,t){return t=Mo({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function vo(e,t,i,o){return o!==null&&Ja(o),Xr(t,e.child,null,i),e=El(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function xv(e,t,i,o,c,p,m){if(i)return t.flags&256?(t.flags&=-257,o=xl(Error(s(422))),vo(e,t,m,o)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(p=o.fallback,c=t.mode,o=Mo({mode:"visible",children:o.children},c,0,null),p=Er(p,c,m,null),p.flags|=2,o.return=t,p.return=t,o.sibling=p,t.child=o,(t.mode&1)!==0&&Xr(t,e.child,null,m),t.child.memoizedState=Cl(m),t.memoizedState=Sl,p);if((t.mode&1)===0)return vo(e,t,m,null);if(c.data==="$!"){if(o=c.nextSibling&&c.nextSibling.dataset,o)var S=o.dgst;return o=S,p=Error(s(419)),o=xl(p,o,void 0),vo(e,t,m,o)}if(S=(m&e.childLanes)!==0,Lt||S){if(o=gt,o!==null){switch(m&-m){case 4:c=2;break;case 16:c=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:c=32;break;case 536870912:c=268435456;break;default:c=0}c=(c&(o.suspendedLanes|m))!==0?0:c,c!==0&&c!==p.retryLane&&(p.retryLane=c,Pn(e,c),un(o,e,c,-1))}return _l(),o=xl(Error(s(421))),vo(e,t,m,o)}return c.data==="$?"?(t.flags|=128,t.child=e.child,t=Iv.bind(null,e),c._reactRetry=t,null):(e=p.treeContext,_t=Jn(c.nextSibling),Bt=t,nt=!0,on=null,e!==null&&(Ht[Yt++]=Rn,Ht[Yt++]=In,Ht[Yt++]=gr,Rn=e.id,In=e.overflow,gr=t),t=El(t,o.children),t.flags|=4096,t)}function Wf(e,t,i){e.lanes|=t;var o=e.alternate;o!==null&&(o.lanes|=t),nl(e.return,t,i)}function jl(e,t,i,o,c){var p=e.memoizedState;p===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:o,tail:i,tailMode:c}:(p.isBackwards=t,p.rendering=null,p.renderingStartTime=0,p.last=o,p.tail=i,p.tailMode=c)}function qf(e,t,i){var o=t.pendingProps,c=o.revealOrder,p=o.tail;if(Nt(e,t,o.children,i),o=rt.current,(o&2)!==0)o=o&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Wf(e,i,t);else if(e.tag===19)Wf(e,i,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}o&=1}if(Je(rt,o),(t.mode&1)===0)t.memoizedState=null;else switch(c){case"forwards":for(i=t.child,c=null;i!==null;)e=i.alternate,e!==null&&co(e)===null&&(c=i),i=i.sibling;i=c,i===null?(c=t.child,t.child=null):(c=i.sibling,i.sibling=null),jl(t,!1,c,i,p);break;case"backwards":for(i=null,c=t.child,t.child=null;c!==null;){if(e=c.alternate,e!==null&&co(e)===null){t.child=c;break}e=c.sibling,c.sibling=i,i=c,c=e}jl(t,!0,i,null,p);break;case"together":jl(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function yo(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function On(e,t,i){if(e!==null&&(t.dependencies=e.dependencies),kr|=t.lanes,(i&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(s(153));if(t.child!==null){for(e=t.child,i=cr(e,e.pendingProps),t.child=i,i.return=t;e.sibling!==null;)e=e.sibling,i=i.sibling=cr(e,e.pendingProps),i.return=t;i.sibling=null}return t.child}function wv(e,t,i){switch(t.tag){case 3:Bf(t),Kr();break;case 5:rf(t);break;case 1:Pt(t.type)&&$s(t);break;case 4:sl(t,t.stateNode.containerInfo);break;case 10:var o=t.type._context,c=t.memoizedProps.value;Je(so,o._currentValue),o._currentValue=c;break;case 13:if(o=t.memoizedState,o!==null)return o.dehydrated!==null?(Je(rt,rt.current&1),t.flags|=128,null):(i&t.child.childLanes)!==0?Uf(e,t,i):(Je(rt,rt.current&1),e=On(e,t,i),e!==null?e.sibling:null);Je(rt,rt.current&1);break;case 19:if(o=(i&t.childLanes)!==0,(e.flags&128)!==0){if(o)return qf(e,t,i);t.flags|=128}if(c=t.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),Je(rt,rt.current),o)break;return null;case 22:case 23:return t.lanes=0,Vf(e,t,i)}return On(e,t,i)}var Gf,Tl,Hf,Yf;Gf=function(e,t){for(var i=t.child;i!==null;){if(i.tag===5||i.tag===6)e.appendChild(i.stateNode);else if(i.tag!==4&&i.child!==null){i.child.return=i,i=i.child;continue}if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return;i=i.return}i.sibling.return=i.return,i=i.sibling}},Tl=function(){},Hf=function(e,t,i,o){var c=e.memoizedProps;if(c!==o){e=t.stateNode,xr(xn.current);var p=null;switch(i){case"input":c=ye(e,c),o=ye(e,o),p=[];break;case"select":c=N({},c,{value:void 0}),o=N({},o,{value:void 0}),p=[];break;case"textarea":c=P(e,c),o=P(e,o),p=[];break;default:typeof c.onClick!="function"&&typeof o.onClick=="function"&&(e.onclick=Qs)}le(i,o);var m;i=null;for(U in c)if(!o.hasOwnProperty(U)&&c.hasOwnProperty(U)&&c[U]!=null)if(U==="style"){var S=c[U];for(m in S)S.hasOwnProperty(m)&&(i||(i={}),i[m]="")}else U!=="dangerouslySetInnerHTML"&&U!=="children"&&U!=="suppressContentEditableWarning"&&U!=="suppressHydrationWarning"&&U!=="autoFocus"&&(l.hasOwnProperty(U)?p||(p=[]):(p=p||[]).push(U,null));for(U in o){var j=o[U];if(S=c!=null?c[U]:void 0,o.hasOwnProperty(U)&&j!==S&&(j!=null||S!=null))if(U==="style")if(S){for(m in S)!S.hasOwnProperty(m)||j&&j.hasOwnProperty(m)||(i||(i={}),i[m]="");for(m in j)j.hasOwnProperty(m)&&S[m]!==j[m]&&(i||(i={}),i[m]=j[m])}else i||(p||(p=[]),p.push(U,i)),i=j;else U==="dangerouslySetInnerHTML"?(j=j?j.__html:void 0,S=S?S.__html:void 0,j!=null&&S!==j&&(p=p||[]).push(U,j)):U==="children"?typeof j!="string"&&typeof j!="number"||(p=p||[]).push(U,""+j):U!=="suppressContentEditableWarning"&&U!=="suppressHydrationWarning"&&(l.hasOwnProperty(U)?(j!=null&&U==="onScroll"&&et("scroll",e),p||S===j||(p=[])):(p=p||[]).push(U,j))}i&&(p=p||[]).push("style",i);var U=p;(t.updateQueue=U)&&(t.flags|=4)}},Yf=function(e,t,i,o){i!==o&&(t.flags|=4)};function ts(e,t){if(!nt)switch(e.tailMode){case"hidden":t=e.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e.tail=null:i.sibling=null;break;case"collapsed":i=e.tail;for(var o=null;i!==null;)i.alternate!==null&&(o=i),i=i.sibling;o===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:o.sibling=null}}function Et(e){var t=e.alternate!==null&&e.alternate.child===e.child,i=0,o=0;if(t)for(var c=e.child;c!==null;)i|=c.lanes|c.childLanes,o|=c.subtreeFlags&14680064,o|=c.flags&14680064,c.return=e,c=c.sibling;else for(c=e.child;c!==null;)i|=c.lanes|c.childLanes,o|=c.subtreeFlags,o|=c.flags,c.return=e,c=c.sibling;return e.subtreeFlags|=o,e.childLanes=i,t}function kv(e,t,i){var o=t.pendingProps;switch(Xa(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Et(t),null;case 1:return Pt(t.type)&&Js(),Et(t),null;case 3:return o=t.stateNode,Jr(),tt(It),tt(St),ll(),o.pendingContext&&(o.context=o.pendingContext,o.pendingContext=null),(e===null||e.child===null)&&(ro(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,on!==null&&(Fl(on),on=null))),Tl(e,t),Et(t),null;case 5:ol(t);var c=xr(Qi.current);if(i=t.type,e!==null&&t.stateNode!=null)Hf(e,t,i,o,c),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!o){if(t.stateNode===null)throw Error(s(166));return Et(t),null}if(e=xr(xn.current),ro(t)){o=t.stateNode,i=t.type;var p=t.memoizedProps;switch(o[yn]=t,o[Gi]=p,e=(t.mode&1)!==0,i){case"dialog":et("cancel",o),et("close",o);break;case"iframe":case"object":case"embed":et("load",o);break;case"video":case"audio":for(c=0;c<Ui.length;c++)et(Ui[c],o);break;case"source":et("error",o);break;case"img":case"image":case"link":et("error",o),et("load",o);break;case"details":et("toggle",o);break;case"input":$(o,p),et("invalid",o);break;case"select":o._wrapperState={wasMultiple:!!p.multiple},et("invalid",o);break;case"textarea":ke(o,p),et("invalid",o)}le(i,p),c=null;for(var m in p)if(p.hasOwnProperty(m)){var S=p[m];m==="children"?typeof S=="string"?o.textContent!==S&&(p.suppressHydrationWarning!==!0&&Xs(o.textContent,S,e),c=["children",S]):typeof S=="number"&&o.textContent!==""+S&&(p.suppressHydrationWarning!==!0&&Xs(o.textContent,S,e),c=["children",""+S]):l.hasOwnProperty(m)&&S!=null&&m==="onScroll"&&et("scroll",o)}switch(i){case"input":fe(o),Le(o,p,!0);break;case"textarea":fe(o),be(o);break;case"select":case"option":break;default:typeof p.onClick=="function"&&(o.onclick=Qs)}o=c,t.updateQueue=o,o!==null&&(t.flags|=4)}else{m=c.nodeType===9?c:c.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Ne(i)),e==="http://www.w3.org/1999/xhtml"?i==="script"?(e=m.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof o.is=="string"?e=m.createElement(i,{is:o.is}):(e=m.createElement(i),i==="select"&&(m=e,o.multiple?m.multiple=!0:o.size&&(m.size=o.size))):e=m.createElementNS(e,i),e[yn]=t,e[Gi]=o,Gf(e,t,!1,!1),t.stateNode=e;e:{switch(m=Se(i,o),i){case"dialog":et("cancel",e),et("close",e),c=o;break;case"iframe":case"object":case"embed":et("load",e),c=o;break;case"video":case"audio":for(c=0;c<Ui.length;c++)et(Ui[c],e);c=o;break;case"source":et("error",e),c=o;break;case"img":case"image":case"link":et("error",e),et("load",e),c=o;break;case"details":et("toggle",e),c=o;break;case"input":$(e,o),c=ye(e,o),et("invalid",e);break;case"option":c=o;break;case"select":e._wrapperState={wasMultiple:!!o.multiple},c=N({},o,{value:void 0}),et("invalid",e);break;case"textarea":ke(e,o),c=P(e,o),et("invalid",e);break;default:c=o}le(i,c),S=c;for(p in S)if(S.hasOwnProperty(p)){var j=S[p];p==="style"?At(e,j):p==="dangerouslySetInnerHTML"?(j=j?j.__html:void 0,j!=null&&Ye(e,j)):p==="children"?typeof j=="string"?(i!=="textarea"||j!=="")&&Xe(e,j):typeof j=="number"&&Xe(e,""+j):p!=="suppressContentEditableWarning"&&p!=="suppressHydrationWarning"&&p!=="autoFocus"&&(l.hasOwnProperty(p)?j!=null&&p==="onScroll"&&et("scroll",e):j!=null&&W(e,p,j,m))}switch(i){case"input":fe(e),Le(e,o,!1);break;case"textarea":fe(e),be(e);break;case"option":o.value!=null&&e.setAttribute("value",""+F(o.value));break;case"select":e.multiple=!!o.multiple,p=o.value,p!=null?ce(e,!!o.multiple,p,!1):o.defaultValue!=null&&ce(e,!!o.multiple,o.defaultValue,!0);break;default:typeof c.onClick=="function"&&(e.onclick=Qs)}switch(i){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break e;case"img":o=!0;break e;default:o=!1}}o&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return Et(t),null;case 6:if(e&&t.stateNode!=null)Yf(e,t,e.memoizedProps,o);else{if(typeof o!="string"&&t.stateNode===null)throw Error(s(166));if(i=xr(Qi.current),xr(xn.current),ro(t)){if(o=t.stateNode,i=t.memoizedProps,o[yn]=t,(p=o.nodeValue!==i)&&(e=Bt,e!==null))switch(e.tag){case 3:Xs(o.nodeValue,i,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Xs(o.nodeValue,i,(e.mode&1)!==0)}p&&(t.flags|=4)}else o=(i.nodeType===9?i:i.ownerDocument).createTextNode(o),o[yn]=t,t.stateNode=o}return Et(t),null;case 13:if(tt(rt),o=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(nt&&_t!==null&&(t.mode&1)!==0&&(t.flags&128)===0)Xd(),Kr(),t.flags|=98560,p=!1;else if(p=ro(t),o!==null&&o.dehydrated!==null){if(e===null){if(!p)throw Error(s(318));if(p=t.memoizedState,p=p!==null?p.dehydrated:null,!p)throw Error(s(317));p[yn]=t}else Kr(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Et(t),p=!1}else on!==null&&(Fl(on),on=null),p=!0;if(!p)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=i,t):(o=o!==null,o!==(e!==null&&e.memoizedState!==null)&&o&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(rt.current&1)!==0?pt===0&&(pt=3):_l())),t.updateQueue!==null&&(t.flags|=4),Et(t),null);case 4:return Jr(),Tl(e,t),e===null&&Wi(t.stateNode.containerInfo),Et(t),null;case 10:return tl(t.type._context),Et(t),null;case 17:return Pt(t.type)&&Js(),Et(t),null;case 19:if(tt(rt),p=t.memoizedState,p===null)return Et(t),null;if(o=(t.flags&128)!==0,m=p.rendering,m===null)if(o)ts(p,!1);else{if(pt!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(m=co(e),m!==null){for(t.flags|=128,ts(p,!1),o=m.updateQueue,o!==null&&(t.updateQueue=o,t.flags|=4),t.subtreeFlags=0,o=i,i=t.child;i!==null;)p=i,e=o,p.flags&=14680066,m=p.alternate,m===null?(p.childLanes=0,p.lanes=e,p.child=null,p.subtreeFlags=0,p.memoizedProps=null,p.memoizedState=null,p.updateQueue=null,p.dependencies=null,p.stateNode=null):(p.childLanes=m.childLanes,p.lanes=m.lanes,p.child=m.child,p.subtreeFlags=0,p.deletions=null,p.memoizedProps=m.memoizedProps,p.memoizedState=m.memoizedState,p.updateQueue=m.updateQueue,p.type=m.type,e=m.dependencies,p.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),i=i.sibling;return Je(rt,rt.current&1|2),t.child}e=e.sibling}p.tail!==null&&lt()>ni&&(t.flags|=128,o=!0,ts(p,!1),t.lanes=4194304)}else{if(!o)if(e=co(m),e!==null){if(t.flags|=128,o=!0,i=e.updateQueue,i!==null&&(t.updateQueue=i,t.flags|=4),ts(p,!0),p.tail===null&&p.tailMode==="hidden"&&!m.alternate&&!nt)return Et(t),null}else 2*lt()-p.renderingStartTime>ni&&i!==1073741824&&(t.flags|=128,o=!0,ts(p,!1),t.lanes=4194304);p.isBackwards?(m.sibling=t.child,t.child=m):(i=p.last,i!==null?i.sibling=m:t.child=m,p.last=m)}return p.tail!==null?(t=p.tail,p.rendering=t,p.tail=t.sibling,p.renderingStartTime=lt(),t.sibling=null,i=rt.current,Je(rt,o?i&1|2:i&1),t):(Et(t),null);case 22:case 23:return Bl(),o=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==o&&(t.flags|=8192),o&&(t.mode&1)!==0?(Ut&1073741824)!==0&&(Et(t),t.subtreeFlags&6&&(t.flags|=8192)):Et(t),null;case 24:return null;case 25:return null}throw Error(s(156,t.tag))}function bv(e,t){switch(Xa(t),t.tag){case 1:return Pt(t.type)&&Js(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Jr(),tt(It),tt(St),ll(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return ol(t),null;case 13:if(tt(rt),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(s(340));Kr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return tt(rt),null;case 4:return Jr(),null;case 10:return tl(t.type._context),null;case 22:case 23:return Bl(),null;case 24:return null;default:return null}}var xo=!1,jt=!1,Sv=typeof WeakSet=="function"?WeakSet:Set,Ce=null;function ei(e,t){var i=e.ref;if(i!==null)if(typeof i=="function")try{i(null)}catch(o){at(e,t,o)}else i.current=null}function Al(e,t,i){try{i()}catch(o){at(e,t,o)}}var Kf=!1;function Cv(e,t){if(Ba=Fs,e=Ed(),Ia(e)){if("selectionStart"in e)var i={start:e.selectionStart,end:e.selectionEnd};else e:{i=(i=e.ownerDocument)&&i.defaultView||window;var o=i.getSelection&&i.getSelection();if(o&&o.rangeCount!==0){i=o.anchorNode;var c=o.anchorOffset,p=o.focusNode;o=o.focusOffset;try{i.nodeType,p.nodeType}catch{i=null;break e}var m=0,S=-1,j=-1,U=0,re=0,oe=e,ee=null;t:for(;;){for(var we;oe!==i||c!==0&&oe.nodeType!==3||(S=m+c),oe!==p||o!==0&&oe.nodeType!==3||(j=m+o),oe.nodeType===3&&(m+=oe.nodeValue.length),(we=oe.firstChild)!==null;)ee=oe,oe=we;for(;;){if(oe===e)break t;if(ee===i&&++U===c&&(S=m),ee===p&&++re===o&&(j=m),(we=oe.nextSibling)!==null)break;oe=ee,ee=oe.parentNode}oe=we}i=S===-1||j===-1?null:{start:S,end:j}}else i=null}i=i||{start:0,end:0}}else i=null;for(_a={focusedElem:e,selectionRange:i},Fs=!1,Ce=t;Ce!==null;)if(t=Ce,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,Ce=e;else for(;Ce!==null;){t=Ce;try{var Ee=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if(Ee!==null){var Te=Ee.memoizedProps,ct=Ee.memoizedState,O=t.stateNode,M=O.getSnapshotBeforeUpdate(t.elementType===t.type?Te:an(t.type,Te),ct);O.__reactInternalSnapshotBeforeUpdate=M}break;case 3:var B=t.stateNode.containerInfo;B.nodeType===1?B.textContent="":B.nodeType===9&&B.documentElement&&B.removeChild(B.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(s(163))}}catch(ue){at(t,t.return,ue)}if(e=t.sibling,e!==null){e.return=t.return,Ce=e;break}Ce=t.return}return Ee=Kf,Kf=!1,Ee}function ns(e,t,i){var o=t.updateQueue;if(o=o!==null?o.lastEffect:null,o!==null){var c=o=o.next;do{if((c.tag&e)===e){var p=c.destroy;c.destroy=void 0,p!==void 0&&Al(t,i,p)}c=c.next}while(c!==o)}}function wo(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var i=t=t.next;do{if((i.tag&e)===e){var o=i.create;i.destroy=o()}i=i.next}while(i!==t)}}function Nl(e){var t=e.ref;if(t!==null){var i=e.stateNode;switch(e.tag){case 5:e=i;break;default:e=i}typeof t=="function"?t(e):t.current=e}}function Xf(e){var t=e.alternate;t!==null&&(e.alternate=null,Xf(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[yn],delete t[Gi],delete t[Ga],delete t[ov],delete t[av])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Qf(e){return e.tag===5||e.tag===3||e.tag===4}function Zf(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Qf(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Ml(e,t,i){var o=e.tag;if(o===5||o===6)e=e.stateNode,t?i.nodeType===8?i.parentNode.insertBefore(e,t):i.insertBefore(e,t):(i.nodeType===8?(t=i.parentNode,t.insertBefore(e,i)):(t=i,t.appendChild(e)),i=i._reactRootContainer,i!=null||t.onclick!==null||(t.onclick=Qs));else if(o!==4&&(e=e.child,e!==null))for(Ml(e,t,i),e=e.sibling;e!==null;)Ml(e,t,i),e=e.sibling}function Rl(e,t,i){var o=e.tag;if(o===5||o===6)e=e.stateNode,t?i.insertBefore(e,t):i.appendChild(e);else if(o!==4&&(e=e.child,e!==null))for(Rl(e,t,i),e=e.sibling;e!==null;)Rl(e,t,i),e=e.sibling}var xt=null,ln=!1;function ir(e,t,i){for(i=i.child;i!==null;)Jf(e,t,i),i=i.sibling}function Jf(e,t,i){if(vn&&typeof vn.onCommitFiberUnmount=="function")try{vn.onCommitFiberUnmount(Is,i)}catch{}switch(i.tag){case 5:jt||ei(i,t);case 6:var o=xt,c=ln;xt=null,ir(e,t,i),xt=o,ln=c,xt!==null&&(ln?(e=xt,i=i.stateNode,e.nodeType===8?e.parentNode.removeChild(i):e.removeChild(i)):xt.removeChild(i.stateNode));break;case 18:xt!==null&&(ln?(e=xt,i=i.stateNode,e.nodeType===8?qa(e.parentNode,i):e.nodeType===1&&qa(e,i),Li(e)):qa(xt,i.stateNode));break;case 4:o=xt,c=ln,xt=i.stateNode.containerInfo,ln=!0,ir(e,t,i),xt=o,ln=c;break;case 0:case 11:case 14:case 15:if(!jt&&(o=i.updateQueue,o!==null&&(o=o.lastEffect,o!==null))){c=o=o.next;do{var p=c,m=p.destroy;p=p.tag,m!==void 0&&((p&2)!==0||(p&4)!==0)&&Al(i,t,m),c=c.next}while(c!==o)}ir(e,t,i);break;case 1:if(!jt&&(ei(i,t),o=i.stateNode,typeof o.componentWillUnmount=="function"))try{o.props=i.memoizedProps,o.state=i.memoizedState,o.componentWillUnmount()}catch(S){at(i,t,S)}ir(e,t,i);break;case 21:ir(e,t,i);break;case 22:i.mode&1?(jt=(o=jt)||i.memoizedState!==null,ir(e,t,i),jt=o):ir(e,t,i);break;default:ir(e,t,i)}}function $f(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var i=e.stateNode;i===null&&(i=e.stateNode=new Sv),t.forEach(function(o){var c=Pv.bind(null,e,o);i.has(o)||(i.add(o),o.then(c,c))})}}function cn(e,t){var i=t.deletions;if(i!==null)for(var o=0;o<i.length;o++){var c=i[o];try{var p=e,m=t,S=m;e:for(;S!==null;){switch(S.tag){case 5:xt=S.stateNode,ln=!1;break e;case 3:xt=S.stateNode.containerInfo,ln=!0;break e;case 4:xt=S.stateNode.containerInfo,ln=!0;break e}S=S.return}if(xt===null)throw Error(s(160));Jf(p,m,c),xt=null,ln=!1;var j=c.alternate;j!==null&&(j.return=null),c.return=null}catch(U){at(c,t,U)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)ep(t,e),t=t.sibling}function ep(e,t){var i=e.alternate,o=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(cn(t,e),kn(e),o&4){try{ns(3,e,e.return),wo(3,e)}catch(Te){at(e,e.return,Te)}try{ns(5,e,e.return)}catch(Te){at(e,e.return,Te)}}break;case 1:cn(t,e),kn(e),o&512&&i!==null&&ei(i,i.return);break;case 5:if(cn(t,e),kn(e),o&512&&i!==null&&ei(i,i.return),e.flags&32){var c=e.stateNode;try{Xe(c,"")}catch(Te){at(e,e.return,Te)}}if(o&4&&(c=e.stateNode,c!=null)){var p=e.memoizedProps,m=i!==null?i.memoizedProps:p,S=e.type,j=e.updateQueue;if(e.updateQueue=null,j!==null)try{S==="input"&&p.type==="radio"&&p.name!=null&&xe(c,p),Se(S,m);var U=Se(S,p);for(m=0;m<j.length;m+=2){var re=j[m],oe=j[m+1];re==="style"?At(c,oe):re==="dangerouslySetInnerHTML"?Ye(c,oe):re==="children"?Xe(c,oe):W(c,re,oe,U)}switch(S){case"input":Oe(c,p);break;case"textarea":ve(c,p);break;case"select":var ee=c._wrapperState.wasMultiple;c._wrapperState.wasMultiple=!!p.multiple;var we=p.value;we!=null?ce(c,!!p.multiple,we,!1):ee!==!!p.multiple&&(p.defaultValue!=null?ce(c,!!p.multiple,p.defaultValue,!0):ce(c,!!p.multiple,p.multiple?[]:"",!1))}c[Gi]=p}catch(Te){at(e,e.return,Te)}}break;case 6:if(cn(t,e),kn(e),o&4){if(e.stateNode===null)throw Error(s(162));c=e.stateNode,p=e.memoizedProps;try{c.nodeValue=p}catch(Te){at(e,e.return,Te)}}break;case 3:if(cn(t,e),kn(e),o&4&&i!==null&&i.memoizedState.isDehydrated)try{Li(t.containerInfo)}catch(Te){at(e,e.return,Te)}break;case 4:cn(t,e),kn(e);break;case 13:cn(t,e),kn(e),c=e.child,c.flags&8192&&(p=c.memoizedState!==null,c.stateNode.isHidden=p,!p||c.alternate!==null&&c.alternate.memoizedState!==null||(Ll=lt())),o&4&&$f(e);break;case 22:if(re=i!==null&&i.memoizedState!==null,e.mode&1?(jt=(U=jt)||re,cn(t,e),jt=U):cn(t,e),kn(e),o&8192){if(U=e.memoizedState!==null,(e.stateNode.isHidden=U)&&!re&&(e.mode&1)!==0)for(Ce=e,re=e.child;re!==null;){for(oe=Ce=re;Ce!==null;){switch(ee=Ce,we=ee.child,ee.tag){case 0:case 11:case 14:case 15:ns(4,ee,ee.return);break;case 1:ei(ee,ee.return);var Ee=ee.stateNode;if(typeof Ee.componentWillUnmount=="function"){o=ee,i=ee.return;try{t=o,Ee.props=t.memoizedProps,Ee.state=t.memoizedState,Ee.componentWillUnmount()}catch(Te){at(o,i,Te)}}break;case 5:ei(ee,ee.return);break;case 22:if(ee.memoizedState!==null){rp(oe);continue}}we!==null?(we.return=ee,Ce=we):rp(oe)}re=re.sibling}e:for(re=null,oe=e;;){if(oe.tag===5){if(re===null){re=oe;try{c=oe.stateNode,U?(p=c.style,typeof p.setProperty=="function"?p.setProperty("display","none","important"):p.display="none"):(S=oe.stateNode,j=oe.memoizedProps.style,m=j!=null&&j.hasOwnProperty("display")?j.display:null,S.style.display=Tt("display",m))}catch(Te){at(e,e.return,Te)}}}else if(oe.tag===6){if(re===null)try{oe.stateNode.nodeValue=U?"":oe.memoizedProps}catch(Te){at(e,e.return,Te)}}else if((oe.tag!==22&&oe.tag!==23||oe.memoizedState===null||oe===e)&&oe.child!==null){oe.child.return=oe,oe=oe.child;continue}if(oe===e)break e;for(;oe.sibling===null;){if(oe.return===null||oe.return===e)break e;re===oe&&(re=null),oe=oe.return}re===oe&&(re=null),oe.sibling.return=oe.return,oe=oe.sibling}}break;case 19:cn(t,e),kn(e),o&4&&$f(e);break;case 21:break;default:cn(t,e),kn(e)}}function kn(e){var t=e.flags;if(t&2){try{e:{for(var i=e.return;i!==null;){if(Qf(i)){var o=i;break e}i=i.return}throw Error(s(160))}switch(o.tag){case 5:var c=o.stateNode;o.flags&32&&(Xe(c,""),o.flags&=-33);var p=Zf(e);Rl(e,p,c);break;case 3:case 4:var m=o.stateNode.containerInfo,S=Zf(e);Ml(e,S,m);break;default:throw Error(s(161))}}catch(j){at(e,e.return,j)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Ev(e,t,i){Ce=e,tp(e)}function tp(e,t,i){for(var o=(e.mode&1)!==0;Ce!==null;){var c=Ce,p=c.child;if(c.tag===22&&o){var m=c.memoizedState!==null||xo;if(!m){var S=c.alternate,j=S!==null&&S.memoizedState!==null||jt;S=xo;var U=jt;if(xo=m,(jt=j)&&!U)for(Ce=c;Ce!==null;)m=Ce,j=m.child,m.tag===22&&m.memoizedState!==null?ip(c):j!==null?(j.return=m,Ce=j):ip(c);for(;p!==null;)Ce=p,tp(p),p=p.sibling;Ce=c,xo=S,jt=U}np(e)}else(c.subtreeFlags&8772)!==0&&p!==null?(p.return=c,Ce=p):np(e)}}function np(e){for(;Ce!==null;){var t=Ce;if((t.flags&8772)!==0){var i=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:jt||wo(5,t);break;case 1:var o=t.stateNode;if(t.flags&4&&!jt)if(i===null)o.componentDidMount();else{var c=t.elementType===t.type?i.memoizedProps:an(t.type,i.memoizedProps);o.componentDidUpdate(c,i.memoizedState,o.__reactInternalSnapshotBeforeUpdate)}var p=t.updateQueue;p!==null&&nf(t,p,o);break;case 3:var m=t.updateQueue;if(m!==null){if(i=null,t.child!==null)switch(t.child.tag){case 5:i=t.child.stateNode;break;case 1:i=t.child.stateNode}nf(t,m,i)}break;case 5:var S=t.stateNode;if(i===null&&t.flags&4){i=S;var j=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":j.autoFocus&&i.focus();break;case"img":j.src&&(i.src=j.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var U=t.alternate;if(U!==null){var re=U.memoizedState;if(re!==null){var oe=re.dehydrated;oe!==null&&Li(oe)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(s(163))}jt||t.flags&512&&Nl(t)}catch(ee){at(t,t.return,ee)}}if(t===e){Ce=null;break}if(i=t.sibling,i!==null){i.return=t.return,Ce=i;break}Ce=t.return}}function rp(e){for(;Ce!==null;){var t=Ce;if(t===e){Ce=null;break}var i=t.sibling;if(i!==null){i.return=t.return,Ce=i;break}Ce=t.return}}function ip(e){for(;Ce!==null;){var t=Ce;try{switch(t.tag){case 0:case 11:case 15:var i=t.return;try{wo(4,t)}catch(j){at(t,i,j)}break;case 1:var o=t.stateNode;if(typeof o.componentDidMount=="function"){var c=t.return;try{o.componentDidMount()}catch(j){at(t,c,j)}}var p=t.return;try{Nl(t)}catch(j){at(t,p,j)}break;case 5:var m=t.return;try{Nl(t)}catch(j){at(t,m,j)}}}catch(j){at(t,t.return,j)}if(t===e){Ce=null;break}var S=t.sibling;if(S!==null){S.return=t.return,Ce=S;break}Ce=t.return}}var jv=Math.ceil,ko=Y.ReactCurrentDispatcher,Il=Y.ReactCurrentOwner,Qt=Y.ReactCurrentBatchConfig,qe=0,gt=null,ut=null,wt=0,Ut=0,ti=$n(0),pt=0,rs=null,kr=0,bo=0,Pl=0,is=null,Ot=null,Ll=0,ni=1/0,Dn=null,So=!1,Ol=null,sr=null,Co=!1,or=null,Eo=0,ss=0,Dl=null,jo=-1,To=0;function Mt(){return(qe&6)!==0?lt():jo!==-1?jo:jo=lt()}function ar(e){return(e.mode&1)===0?1:(qe&2)!==0&&wt!==0?wt&-wt:cv.transition!==null?(To===0&&(To=Qu()),To):(e=Ke,e!==0||(e=window.event,e=e===void 0?16:sd(e.type)),e)}function un(e,t,i,o){if(50<ss)throw ss=0,Dl=null,Error(s(185));Ni(e,i,o),((qe&2)===0||e!==gt)&&(e===gt&&((qe&2)===0&&(bo|=i),pt===4&&lr(e,wt)),Dt(e,o),i===1&&qe===0&&(t.mode&1)===0&&(ni=lt()+500,eo&&tr()))}function Dt(e,t){var i=e.callbackNode;cg(e,t);var o=Os(e,e===gt?wt:0);if(o===0)i!==null&&Yu(i),e.callbackNode=null,e.callbackPriority=0;else if(t=o&-o,e.callbackPriority!==t){if(i!=null&&Yu(i),t===1)e.tag===0?lv(op.bind(null,e)):qd(op.bind(null,e)),iv(function(){(qe&6)===0&&tr()}),i=null;else{switch(Zu(o)){case 1:i=ma;break;case 4:i=Ku;break;case 16:i=Rs;break;case 536870912:i=Xu;break;default:i=Rs}i=hp(i,sp.bind(null,e))}e.callbackPriority=t,e.callbackNode=i}}function sp(e,t){if(jo=-1,To=0,(qe&6)!==0)throw Error(s(327));var i=e.callbackNode;if(ri()&&e.callbackNode!==i)return null;var o=Os(e,e===gt?wt:0);if(o===0)return null;if((o&30)!==0||(o&e.expiredLanes)!==0||t)t=Ao(e,o);else{t=o;var c=qe;qe|=2;var p=lp();(gt!==e||wt!==t)&&(Dn=null,ni=lt()+500,Sr(e,t));do try{Nv();break}catch(S){ap(e,S)}while(!0);el(),ko.current=p,qe=c,ut!==null?t=0:(gt=null,wt=0,t=pt)}if(t!==0){if(t===2&&(c=ga(e),c!==0&&(o=c,t=Vl(e,c))),t===1)throw i=rs,Sr(e,0),lr(e,o),Dt(e,lt()),i;if(t===6)lr(e,o);else{if(c=e.current.alternate,(o&30)===0&&!Tv(c)&&(t=Ao(e,o),t===2&&(p=ga(e),p!==0&&(o=p,t=Vl(e,p))),t===1))throw i=rs,Sr(e,0),lr(e,o),Dt(e,lt()),i;switch(e.finishedWork=c,e.finishedLanes=o,t){case 0:case 1:throw Error(s(345));case 2:Cr(e,Ot,Dn);break;case 3:if(lr(e,o),(o&130023424)===o&&(t=Ll+500-lt(),10<t)){if(Os(e,0)!==0)break;if(c=e.suspendedLanes,(c&o)!==o){Mt(),e.pingedLanes|=e.suspendedLanes&c;break}e.timeoutHandle=Wa(Cr.bind(null,e,Ot,Dn),t);break}Cr(e,Ot,Dn);break;case 4:if(lr(e,o),(o&4194240)===o)break;for(t=e.eventTimes,c=-1;0<o;){var m=31-rn(o);p=1<<m,m=t[m],m>c&&(c=m),o&=~p}if(o=c,o=lt()-o,o=(120>o?120:480>o?480:1080>o?1080:1920>o?1920:3e3>o?3e3:4320>o?4320:1960*jv(o/1960))-o,10<o){e.timeoutHandle=Wa(Cr.bind(null,e,Ot,Dn),o);break}Cr(e,Ot,Dn);break;case 5:Cr(e,Ot,Dn);break;default:throw Error(s(329))}}}return Dt(e,lt()),e.callbackNode===i?sp.bind(null,e):null}function Vl(e,t){var i=is;return e.current.memoizedState.isDehydrated&&(Sr(e,t).flags|=256),e=Ao(e,t),e!==2&&(t=Ot,Ot=i,t!==null&&Fl(t)),e}function Fl(e){Ot===null?Ot=e:Ot.push.apply(Ot,e)}function Tv(e){for(var t=e;;){if(t.flags&16384){var i=t.updateQueue;if(i!==null&&(i=i.stores,i!==null))for(var o=0;o<i.length;o++){var c=i[o],p=c.getSnapshot;c=c.value;try{if(!sn(p(),c))return!1}catch{return!1}}}if(i=t.child,t.subtreeFlags&16384&&i!==null)i.return=t,t=i;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function lr(e,t){for(t&=~Pl,t&=~bo,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var i=31-rn(t),o=1<<i;e[i]=-1,t&=~o}}function op(e){if((qe&6)!==0)throw Error(s(327));ri();var t=Os(e,0);if((t&1)===0)return Dt(e,lt()),null;var i=Ao(e,t);if(e.tag!==0&&i===2){var o=ga(e);o!==0&&(t=o,i=Vl(e,o))}if(i===1)throw i=rs,Sr(e,0),lr(e,t),Dt(e,lt()),i;if(i===6)throw Error(s(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,Cr(e,Ot,Dn),Dt(e,lt()),null}function zl(e,t){var i=qe;qe|=1;try{return e(t)}finally{qe=i,qe===0&&(ni=lt()+500,eo&&tr())}}function br(e){or!==null&&or.tag===0&&(qe&6)===0&&ri();var t=qe;qe|=1;var i=Qt.transition,o=Ke;try{if(Qt.transition=null,Ke=1,e)return e()}finally{Ke=o,Qt.transition=i,qe=t,(qe&6)===0&&tr()}}function Bl(){Ut=ti.current,tt(ti)}function Sr(e,t){e.finishedWork=null,e.finishedLanes=0;var i=e.timeoutHandle;if(i!==-1&&(e.timeoutHandle=-1,rv(i)),ut!==null)for(i=ut.return;i!==null;){var o=i;switch(Xa(o),o.tag){case 1:o=o.type.childContextTypes,o!=null&&Js();break;case 3:Jr(),tt(It),tt(St),ll();break;case 5:ol(o);break;case 4:Jr();break;case 13:tt(rt);break;case 19:tt(rt);break;case 10:tl(o.type._context);break;case 22:case 23:Bl()}i=i.return}if(gt=e,ut=e=cr(e.current,null),wt=Ut=t,pt=0,rs=null,Pl=bo=kr=0,Ot=is=null,yr!==null){for(t=0;t<yr.length;t++)if(i=yr[t],o=i.interleaved,o!==null){i.interleaved=null;var c=o.next,p=i.pending;if(p!==null){var m=p.next;p.next=c,o.next=m}i.pending=o}yr=null}return e}function ap(e,t){do{var i=ut;try{if(el(),uo.current=mo,fo){for(var o=it.memoizedState;o!==null;){var c=o.queue;c!==null&&(c.pending=null),o=o.next}fo=!1}if(wr=0,mt=ft=it=null,Zi=!1,Ji=0,Il.current=null,i===null||i.return===null){pt=1,rs=t,ut=null;break}e:{var p=e,m=i.return,S=i,j=t;if(t=wt,S.flags|=32768,j!==null&&typeof j=="object"&&typeof j.then=="function"){var U=j,re=S,oe=re.tag;if((re.mode&1)===0&&(oe===0||oe===11||oe===15)){var ee=re.alternate;ee?(re.updateQueue=ee.updateQueue,re.memoizedState=ee.memoizedState,re.lanes=ee.lanes):(re.updateQueue=null,re.memoizedState=null)}var we=If(m);if(we!==null){we.flags&=-257,Pf(we,m,S,p,t),we.mode&1&&Rf(p,U,t),t=we,j=U;var Ee=t.updateQueue;if(Ee===null){var Te=new Set;Te.add(j),t.updateQueue=Te}else Ee.add(j);break e}else{if((t&1)===0){Rf(p,U,t),_l();break e}j=Error(s(426))}}else if(nt&&S.mode&1){var ct=If(m);if(ct!==null){(ct.flags&65536)===0&&(ct.flags|=256),Pf(ct,m,S,p,t),Ja($r(j,S));break e}}p=j=$r(j,S),pt!==4&&(pt=2),is===null?is=[p]:is.push(p),p=m;do{switch(p.tag){case 3:p.flags|=65536,t&=-t,p.lanes|=t;var O=Nf(p,j,t);tf(p,O);break e;case 1:S=j;var M=p.type,B=p.stateNode;if((p.flags&128)===0&&(typeof M.getDerivedStateFromError=="function"||B!==null&&typeof B.componentDidCatch=="function"&&(sr===null||!sr.has(B)))){p.flags|=65536,t&=-t,p.lanes|=t;var ue=Mf(p,S,t);tf(p,ue);break e}}p=p.return}while(p!==null)}up(i)}catch(Me){t=Me,ut===i&&i!==null&&(ut=i=i.return);continue}break}while(!0)}function lp(){var e=ko.current;return ko.current=mo,e===null?mo:e}function _l(){(pt===0||pt===3||pt===2)&&(pt=4),gt===null||(kr&268435455)===0&&(bo&268435455)===0||lr(gt,wt)}function Ao(e,t){var i=qe;qe|=2;var o=lp();(gt!==e||wt!==t)&&(Dn=null,Sr(e,t));do try{Av();break}catch(c){ap(e,c)}while(!0);if(el(),qe=i,ko.current=o,ut!==null)throw Error(s(261));return gt=null,wt=0,pt}function Av(){for(;ut!==null;)cp(ut)}function Nv(){for(;ut!==null&&!eg();)cp(ut)}function cp(e){var t=pp(e.alternate,e,Ut);e.memoizedProps=e.pendingProps,t===null?up(e):ut=t,Il.current=null}function up(e){var t=e;do{var i=t.alternate;if(e=t.return,(t.flags&32768)===0){if(i=kv(i,t,Ut),i!==null){ut=i;return}}else{if(i=bv(i,t),i!==null){i.flags&=32767,ut=i;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{pt=6,ut=null;return}}if(t=t.sibling,t!==null){ut=t;return}ut=t=e}while(t!==null);pt===0&&(pt=5)}function Cr(e,t,i){var o=Ke,c=Qt.transition;try{Qt.transition=null,Ke=1,Mv(e,t,i,o)}finally{Qt.transition=c,Ke=o}return null}function Mv(e,t,i,o){do ri();while(or!==null);if((qe&6)!==0)throw Error(s(327));i=e.finishedWork;var c=e.finishedLanes;if(i===null)return null;if(e.finishedWork=null,e.finishedLanes=0,i===e.current)throw Error(s(177));e.callbackNode=null,e.callbackPriority=0;var p=i.lanes|i.childLanes;if(ug(e,p),e===gt&&(ut=gt=null,wt=0),(i.subtreeFlags&2064)===0&&(i.flags&2064)===0||Co||(Co=!0,hp(Rs,function(){return ri(),null})),p=(i.flags&15990)!==0,(i.subtreeFlags&15990)!==0||p){p=Qt.transition,Qt.transition=null;var m=Ke;Ke=1;var S=qe;qe|=4,Il.current=null,Cv(e,i),ep(i,e),Qg(_a),Fs=!!Ba,_a=Ba=null,e.current=i,Ev(i),tg(),qe=S,Ke=m,Qt.transition=p}else e.current=i;if(Co&&(Co=!1,or=e,Eo=c),p=e.pendingLanes,p===0&&(sr=null),ig(i.stateNode),Dt(e,lt()),t!==null)for(o=e.onRecoverableError,i=0;i<t.length;i++)c=t[i],o(c.value,{componentStack:c.stack,digest:c.digest});if(So)throw So=!1,e=Ol,Ol=null,e;return(Eo&1)!==0&&e.tag!==0&&ri(),p=e.pendingLanes,(p&1)!==0?e===Dl?ss++:(ss=0,Dl=e):ss=0,tr(),null}function ri(){if(or!==null){var e=Zu(Eo),t=Qt.transition,i=Ke;try{if(Qt.transition=null,Ke=16>e?16:e,or===null)var o=!1;else{if(e=or,or=null,Eo=0,(qe&6)!==0)throw Error(s(331));var c=qe;for(qe|=4,Ce=e.current;Ce!==null;){var p=Ce,m=p.child;if((Ce.flags&16)!==0){var S=p.deletions;if(S!==null){for(var j=0;j<S.length;j++){var U=S[j];for(Ce=U;Ce!==null;){var re=Ce;switch(re.tag){case 0:case 11:case 15:ns(8,re,p)}var oe=re.child;if(oe!==null)oe.return=re,Ce=oe;else for(;Ce!==null;){re=Ce;var ee=re.sibling,we=re.return;if(Xf(re),re===U){Ce=null;break}if(ee!==null){ee.return=we,Ce=ee;break}Ce=we}}}var Ee=p.alternate;if(Ee!==null){var Te=Ee.child;if(Te!==null){Ee.child=null;do{var ct=Te.sibling;Te.sibling=null,Te=ct}while(Te!==null)}}Ce=p}}if((p.subtreeFlags&2064)!==0&&m!==null)m.return=p,Ce=m;else e:for(;Ce!==null;){if(p=Ce,(p.flags&2048)!==0)switch(p.tag){case 0:case 11:case 15:ns(9,p,p.return)}var O=p.sibling;if(O!==null){O.return=p.return,Ce=O;break e}Ce=p.return}}var M=e.current;for(Ce=M;Ce!==null;){m=Ce;var B=m.child;if((m.subtreeFlags&2064)!==0&&B!==null)B.return=m,Ce=B;else e:for(m=M;Ce!==null;){if(S=Ce,(S.flags&2048)!==0)try{switch(S.tag){case 0:case 11:case 15:wo(9,S)}}catch(Me){at(S,S.return,Me)}if(S===m){Ce=null;break e}var ue=S.sibling;if(ue!==null){ue.return=S.return,Ce=ue;break e}Ce=S.return}}if(qe=c,tr(),vn&&typeof vn.onPostCommitFiberRoot=="function")try{vn.onPostCommitFiberRoot(Is,e)}catch{}o=!0}return o}finally{Ke=i,Qt.transition=t}}return!1}function dp(e,t,i){t=$r(i,t),t=Nf(e,t,1),e=rr(e,t,1),t=Mt(),e!==null&&(Ni(e,1,t),Dt(e,t))}function at(e,t,i){if(e.tag===3)dp(e,e,i);else for(;t!==null;){if(t.tag===3){dp(t,e,i);break}else if(t.tag===1){var o=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(sr===null||!sr.has(o))){e=$r(i,e),e=Mf(t,e,1),t=rr(t,e,1),e=Mt(),t!==null&&(Ni(t,1,e),Dt(t,e));break}}t=t.return}}function Rv(e,t,i){var o=e.pingCache;o!==null&&o.delete(t),t=Mt(),e.pingedLanes|=e.suspendedLanes&i,gt===e&&(wt&i)===i&&(pt===4||pt===3&&(wt&130023424)===wt&&500>lt()-Ll?Sr(e,0):Pl|=i),Dt(e,t)}function fp(e,t){t===0&&((e.mode&1)===0?t=1:(t=Ls,Ls<<=1,(Ls&130023424)===0&&(Ls=4194304)));var i=Mt();e=Pn(e,t),e!==null&&(Ni(e,t,i),Dt(e,i))}function Iv(e){var t=e.memoizedState,i=0;t!==null&&(i=t.retryLane),fp(e,i)}function Pv(e,t){var i=0;switch(e.tag){case 13:var o=e.stateNode,c=e.memoizedState;c!==null&&(i=c.retryLane);break;case 19:o=e.stateNode;break;default:throw Error(s(314))}o!==null&&o.delete(t),fp(e,i)}var pp;pp=function(e,t,i){if(e!==null)if(e.memoizedProps!==t.pendingProps||It.current)Lt=!0;else{if((e.lanes&i)===0&&(t.flags&128)===0)return Lt=!1,wv(e,t,i);Lt=(e.flags&131072)!==0}else Lt=!1,nt&&(t.flags&1048576)!==0&&Gd(t,no,t.index);switch(t.lanes=0,t.tag){case 2:var o=t.type;yo(e,t),e=t.pendingProps;var c=Gr(t,St.current);Zr(t,i),c=dl(null,t,o,e,c,i);var p=fl();return t.flags|=1,typeof c=="object"&&c!==null&&typeof c.render=="function"&&c.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,Pt(o)?(p=!0,$s(t)):p=!1,t.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,il(t),c.updater=go,t.stateNode=c,c._reactInternals=t,yl(t,o,e,i),t=bl(null,t,o,!0,p,i)):(t.tag=0,nt&&p&&Ka(t),Nt(null,t,c,i),t=t.child),t;case 16:o=t.elementType;e:{switch(yo(e,t),e=t.pendingProps,c=o._init,o=c(o._payload),t.type=o,c=t.tag=Ov(o),e=an(o,e),c){case 0:t=kl(null,t,o,e,i);break e;case 1:t=zf(null,t,o,e,i);break e;case 11:t=Lf(null,t,o,e,i);break e;case 14:t=Of(null,t,o,an(o.type,e),i);break e}throw Error(s(306,o,""))}return t;case 0:return o=t.type,c=t.pendingProps,c=t.elementType===o?c:an(o,c),kl(e,t,o,c,i);case 1:return o=t.type,c=t.pendingProps,c=t.elementType===o?c:an(o,c),zf(e,t,o,c,i);case 3:e:{if(Bf(t),e===null)throw Error(s(387));o=t.pendingProps,p=t.memoizedState,c=p.element,ef(e,t),lo(t,o,null,i);var m=t.memoizedState;if(o=m.element,p.isDehydrated)if(p={element:o,isDehydrated:!1,cache:m.cache,pendingSuspenseBoundaries:m.pendingSuspenseBoundaries,transitions:m.transitions},t.updateQueue.baseState=p,t.memoizedState=p,t.flags&256){c=$r(Error(s(423)),t),t=_f(e,t,o,i,c);break e}else if(o!==c){c=$r(Error(s(424)),t),t=_f(e,t,o,i,c);break e}else for(_t=Jn(t.stateNode.containerInfo.firstChild),Bt=t,nt=!0,on=null,i=Jd(t,null,o,i),t.child=i;i;)i.flags=i.flags&-3|4096,i=i.sibling;else{if(Kr(),o===c){t=On(e,t,i);break e}Nt(e,t,o,i)}t=t.child}return t;case 5:return rf(t),e===null&&Za(t),o=t.type,c=t.pendingProps,p=e!==null?e.memoizedProps:null,m=c.children,Ua(o,c)?m=null:p!==null&&Ua(o,p)&&(t.flags|=32),Ff(e,t),Nt(e,t,m,i),t.child;case 6:return e===null&&Za(t),null;case 13:return Uf(e,t,i);case 4:return sl(t,t.stateNode.containerInfo),o=t.pendingProps,e===null?t.child=Xr(t,null,o,i):Nt(e,t,o,i),t.child;case 11:return o=t.type,c=t.pendingProps,c=t.elementType===o?c:an(o,c),Lf(e,t,o,c,i);case 7:return Nt(e,t,t.pendingProps,i),t.child;case 8:return Nt(e,t,t.pendingProps.children,i),t.child;case 12:return Nt(e,t,t.pendingProps.children,i),t.child;case 10:e:{if(o=t.type._context,c=t.pendingProps,p=t.memoizedProps,m=c.value,Je(so,o._currentValue),o._currentValue=m,p!==null)if(sn(p.value,m)){if(p.children===c.children&&!It.current){t=On(e,t,i);break e}}else for(p=t.child,p!==null&&(p.return=t);p!==null;){var S=p.dependencies;if(S!==null){m=p.child;for(var j=S.firstContext;j!==null;){if(j.context===o){if(p.tag===1){j=Ln(-1,i&-i),j.tag=2;var U=p.updateQueue;if(U!==null){U=U.shared;var re=U.pending;re===null?j.next=j:(j.next=re.next,re.next=j),U.pending=j}}p.lanes|=i,j=p.alternate,j!==null&&(j.lanes|=i),nl(p.return,i,t),S.lanes|=i;break}j=j.next}}else if(p.tag===10)m=p.type===t.type?null:p.child;else if(p.tag===18){if(m=p.return,m===null)throw Error(s(341));m.lanes|=i,S=m.alternate,S!==null&&(S.lanes|=i),nl(m,i,t),m=p.sibling}else m=p.child;if(m!==null)m.return=p;else for(m=p;m!==null;){if(m===t){m=null;break}if(p=m.sibling,p!==null){p.return=m.return,m=p;break}m=m.return}p=m}Nt(e,t,c.children,i),t=t.child}return t;case 9:return c=t.type,o=t.pendingProps.children,Zr(t,i),c=Kt(c),o=o(c),t.flags|=1,Nt(e,t,o,i),t.child;case 14:return o=t.type,c=an(o,t.pendingProps),c=an(o.type,c),Of(e,t,o,c,i);case 15:return Df(e,t,t.type,t.pendingProps,i);case 17:return o=t.type,c=t.pendingProps,c=t.elementType===o?c:an(o,c),yo(e,t),t.tag=1,Pt(o)?(e=!0,$s(t)):e=!1,Zr(t,i),Tf(t,o,c),yl(t,o,c,i),bl(null,t,o,!0,e,i);case 19:return qf(e,t,i);case 22:return Vf(e,t,i)}throw Error(s(156,t.tag))};function hp(e,t){return Hu(e,t)}function Lv(e,t,i,o){this.tag=e,this.key=i,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Zt(e,t,i,o){return new Lv(e,t,i,o)}function Ul(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ov(e){if(typeof e=="function")return Ul(e)?1:0;if(e!=null){if(e=e.$$typeof,e===me)return 11;if(e===Pe)return 14}return 2}function cr(e,t){var i=e.alternate;return i===null?(i=Zt(e.tag,t,e.key,e.mode),i.elementType=e.elementType,i.type=e.type,i.stateNode=e.stateNode,i.alternate=e,e.alternate=i):(i.pendingProps=t,i.type=e.type,i.flags=0,i.subtreeFlags=0,i.deletions=null),i.flags=e.flags&14680064,i.childLanes=e.childLanes,i.lanes=e.lanes,i.child=e.child,i.memoizedProps=e.memoizedProps,i.memoizedState=e.memoizedState,i.updateQueue=e.updateQueue,t=e.dependencies,i.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},i.sibling=e.sibling,i.index=e.index,i.ref=e.ref,i}function No(e,t,i,o,c,p){var m=2;if(o=e,typeof e=="function")Ul(e)&&(m=1);else if(typeof e=="string")m=5;else e:switch(e){case V:return Er(i.children,c,p,t);case D:m=8,c|=8;break;case te:return e=Zt(12,i,t,c|2),e.elementType=te,e.lanes=p,e;case he:return e=Zt(13,i,t,c),e.elementType=he,e.lanes=p,e;case pe:return e=Zt(19,i,t,c),e.elementType=pe,e.lanes=p,e;case de:return Mo(i,c,p,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case ae:m=10;break e;case ge:m=9;break e;case me:m=11;break e;case Pe:m=14;break e;case je:m=16,o=null;break e}throw Error(s(130,e==null?e:typeof e,""))}return t=Zt(m,i,t,c),t.elementType=e,t.type=o,t.lanes=p,t}function Er(e,t,i,o){return e=Zt(7,e,o,t),e.lanes=i,e}function Mo(e,t,i,o){return e=Zt(22,e,o,t),e.elementType=de,e.lanes=i,e.stateNode={isHidden:!1},e}function Wl(e,t,i){return e=Zt(6,e,null,t),e.lanes=i,e}function ql(e,t,i){return t=Zt(4,e.children!==null?e.children:[],e.key,t),t.lanes=i,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function Dv(e,t,i,o,c){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=va(0),this.expirationTimes=va(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=va(0),this.identifierPrefix=o,this.onRecoverableError=c,this.mutableSourceEagerHydrationData=null}function Gl(e,t,i,o,c,p,m,S,j){return e=new Dv(e,t,i,S,j),t===1?(t=1,p===!0&&(t|=8)):t=0,p=Zt(3,null,null,t),e.current=p,p.stateNode=e,p.memoizedState={element:o,isDehydrated:i,cache:null,transitions:null,pendingSuspenseBoundaries:null},il(p),e}function Vv(e,t,i){var o=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:X,key:o==null?null:""+o,children:e,containerInfo:t,implementation:i}}function mp(e){if(!e)return er;e=e._reactInternals;e:{if(pr(e)!==e||e.tag!==1)throw Error(s(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(Pt(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(s(171))}if(e.tag===1){var i=e.type;if(Pt(i))return Ud(e,i,t)}return t}function gp(e,t,i,o,c,p,m,S,j){return e=Gl(i,o,!0,e,c,p,m,S,j),e.context=mp(null),i=e.current,o=Mt(),c=ar(i),p=Ln(o,c),p.callback=t??null,rr(i,p,c),e.current.lanes=c,Ni(e,c,o),Dt(e,o),e}function Ro(e,t,i,o){var c=t.current,p=Mt(),m=ar(c);return i=mp(i),t.context===null?t.context=i:t.pendingContext=i,t=Ln(p,m),t.payload={element:e},o=o===void 0?null:o,o!==null&&(t.callback=o),e=rr(c,t,m),e!==null&&(un(e,c,m,p),ao(e,c,m)),m}function Io(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function vp(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var i=e.retryLane;e.retryLane=i!==0&&i<t?i:t}}function Hl(e,t){vp(e,t),(e=e.alternate)&&vp(e,t)}function Fv(){return null}var yp=typeof reportError=="function"?reportError:function(e){console.error(e)};function Yl(e){this._internalRoot=e}Po.prototype.render=Yl.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(s(409));Ro(e,t,null,null)},Po.prototype.unmount=Yl.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;br(function(){Ro(null,e,null,null)}),t[Nn]=null}};function Po(e){this._internalRoot=e}Po.prototype.unstable_scheduleHydration=function(e){if(e){var t=ed();e={blockedOn:null,target:e,priority:t};for(var i=0;i<Xn.length&&t!==0&&t<Xn[i].priority;i++);Xn.splice(i,0,e),i===0&&rd(e)}};function Kl(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Lo(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function xp(){}function zv(e,t,i,o,c){if(c){if(typeof o=="function"){var p=o;o=function(){var U=Io(m);p.call(U)}}var m=gp(t,o,e,0,null,!1,!1,"",xp);return e._reactRootContainer=m,e[Nn]=m.current,Wi(e.nodeType===8?e.parentNode:e),br(),m}for(;c=e.lastChild;)e.removeChild(c);if(typeof o=="function"){var S=o;o=function(){var U=Io(j);S.call(U)}}var j=Gl(e,0,!1,null,null,!1,!1,"",xp);return e._reactRootContainer=j,e[Nn]=j.current,Wi(e.nodeType===8?e.parentNode:e),br(function(){Ro(t,j,i,o)}),j}function Oo(e,t,i,o,c){var p=i._reactRootContainer;if(p){var m=p;if(typeof c=="function"){var S=c;c=function(){var j=Io(m);S.call(j)}}Ro(t,m,e,c)}else m=zv(i,t,e,c,o);return Io(m)}Ju=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var i=Ai(t.pendingLanes);i!==0&&(ya(t,i|1),Dt(t,lt()),(qe&6)===0&&(ni=lt()+500,tr()))}break;case 13:br(function(){var o=Pn(e,1);if(o!==null){var c=Mt();un(o,e,1,c)}}),Hl(e,1)}},xa=function(e){if(e.tag===13){var t=Pn(e,134217728);if(t!==null){var i=Mt();un(t,e,134217728,i)}Hl(e,134217728)}},$u=function(e){if(e.tag===13){var t=ar(e),i=Pn(e,t);if(i!==null){var o=Mt();un(i,e,t,o)}Hl(e,t)}},ed=function(){return Ke},td=function(e,t){var i=Ke;try{return Ke=e,t()}finally{Ke=i}},yt=function(e,t,i){switch(t){case"input":if(Oe(e,i),t=i.name,i.type==="radio"&&t!=null){for(i=e;i.parentNode;)i=i.parentNode;for(i=i.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<i.length;t++){var o=i[t];if(o!==e&&o.form===e.form){var c=Zs(o);if(!c)throw Error(s(90));ie(o),Oe(o,c)}}}break;case"textarea":ve(e,i);break;case"select":t=i.value,t!=null&&ce(e,!!i.multiple,t,!1)}},Gt=zl,Ei=br;var Bv={usingClientEntryPoint:!1,Events:[Hi,Wr,Zs,An,qn,zl]},os={findFiberByHostInstance:hr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},_v={bundleType:os.bundleType,version:os.version,rendererPackageName:os.rendererPackageName,rendererConfig:os.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Y.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=qu(e),e===null?null:e.stateNode},findFiberByHostInstance:os.findFiberByHostInstance||Fv,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Do=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Do.isDisabled&&Do.supportsFiber)try{Is=Do.inject(_v),vn=Do}catch{}}return Vt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Bv,Vt.createPortal=function(e,t){var i=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Kl(t))throw Error(s(200));return Vv(e,t,null,i)},Vt.createRoot=function(e,t){if(!Kl(e))throw Error(s(299));var i=!1,o="",c=yp;return t!=null&&(t.unstable_strictMode===!0&&(i=!0),t.identifierPrefix!==void 0&&(o=t.identifierPrefix),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=Gl(e,1,!1,null,null,i,!1,o,c),e[Nn]=t.current,Wi(e.nodeType===8?e.parentNode:e),new Yl(t)},Vt.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=qu(t),e=e===null?null:e.stateNode,e},Vt.flushSync=function(e){return br(e)},Vt.hydrate=function(e,t,i){if(!Lo(t))throw Error(s(200));return Oo(null,e,t,!0,i)},Vt.hydrateRoot=function(e,t,i){if(!Kl(e))throw Error(s(405));var o=i!=null&&i.hydratedSources||null,c=!1,p="",m=yp;if(i!=null&&(i.unstable_strictMode===!0&&(c=!0),i.identifierPrefix!==void 0&&(p=i.identifierPrefix),i.onRecoverableError!==void 0&&(m=i.onRecoverableError)),t=gp(t,null,e,1,i??null,c,!1,p,m),e[Nn]=t.current,Wi(e),o)for(e=0;e<o.length;e++)i=o[e],c=i._getVersion,c=c(i._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[i,c]:t.mutableSourceEagerHydrationData.push(i,c);return new Po(t)},Vt.render=function(e,t,i){if(!Lo(t))throw Error(s(200));return Oo(null,e,t,!1,i)},Vt.unmountComponentAtNode=function(e){if(!Lo(e))throw Error(s(40));return e._reactRootContainer?(br(function(){Oo(null,null,e,!1,function(){e._reactRootContainer=null,e[Nn]=null})}),!0):!1},Vt.unstable_batchedUpdates=zl,Vt.unstable_renderSubtreeIntoContainer=function(e,t,i,o){if(!Lo(i))throw Error(s(200));if(e==null||e._reactInternals===void 0)throw Error(s(38));return Oo(e,t,i,!1,o)},Vt.version="18.3.1-next-f1338f8080-20240426",Vt}var Tp;function Xv(){if(Tp)return Zl.exports;Tp=1;function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(r){console.error(r)}}return n(),Zl.exports=Kv(),Zl.exports}var Ap;function Qv(){if(Ap)return Vo;Ap=1;var n=Xv();return Vo.createRoot=n.createRoot,Vo.hydrateRoot=n.hydrateRoot,Vo}var Zv=Qv(),k=eu();const dn=(n,r,s)=>Math.min(s,Math.max(r,n)),ec=(n,r,s,a)=>n+(r-n)*(1-Math.exp(-s*a));function Jv(){const n=window.matchMedia("(prefers-reduced-motion: reduce)").matches,r=document.getElementById("hero"),s=document.getElementById("handWrap"),a=document.getElementById("handCanvas"),l=document.getElementById("handVideo"),d=!!(r&&a&&l),f={targetX:.5,targetY:.5,hasMoved:!1,lastMove:0,inside:!0};function h(P){return f.hasMoved&&f.inside&&P-f.lastMove<4e3}const g=[...document.querySelectorAll("[data-card]")];function v(P,ke){for(const ve of g){const be=ve.getBoundingClientRect();ve.style.setProperty("--gx",`${(P-be.left)/be.width*100}%`),ve.style.setProperty("--gy",`${(ke-be.top)/be.height*100}%`)}}const y=P=>{f.targetX=dn(P.clientX/window.innerWidth,0,1),f.targetY=dn(P.clientY/window.innerHeight,0,1),f.hasMoved=!0,f.lastMove=performance.now(),f.inside=!0,v(P.clientX,P.clientY)};d&&window.addEventListener("pointermove",y,{passive:!0});const w=()=>{f.inside=!1};d&&document.addEventListener("pointerleave",w);const b=document.getElementById("menuBtn"),R=document.getElementById("menu"),C=()=>{const P=b.getAttribute("aria-expanded")==="true";b.setAttribute("aria-expanded",String(!P)),R.classList.toggle("open",!P),R.setAttribute("aria-hidden",String(P))};b==null||b.addEventListener("click",C);function A(P,ke){const ve=window.innerWidth,be=window.innerHeight,Ne=P*ve,Ve=ke*be;for(const Ue of g){const Ye=Ue.getBoundingClientRect(),Xe=(Ne-(Ye.left+Ye.width/2))/ve,Qe=(Ve-(Ye.top+Ye.height/2))/be,ot=dn(Xe*2,-1,1)*22,Tt=dn(-Qe*2,-1,1)*18,At=dn(Xe*2,-1,1)*.6,bt=dn(Qe*2,-1,1)*.6;Ue.style.transform=`translate3d(${At}rem, ${bt}rem, 0) rotateY(${ot}deg) rotateX(${Tt}deg)`}}const T=5.04,_=.36,G=.068;let W=null,Y=null,se=null,X=[],V=null,D=null,te=!1,ae=!1,ge=-1;function me(P){const ke=dn(.5+(dn(P,0,1)-.5)*1.12,0,1);return(ke<=.5?ke/.5*_:_+(ke-.5)/.5*(1-_))*T}function he(){const P=a.getContext("webgl",{alpha:!0,premultipliedAlpha:!0,antialias:!0,depth:!1});if(!P)return null;const ke=`
      attribute vec2 a_pos;
      varying vec2 v_uv;
      void main() {
        v_uv = vec2((a_pos.x + 1.0) * 0.5, 1.0 - (a_pos.y + 1.0) * 0.5);
        gl_Position = vec4(a_pos, 0.0, 1.0);
      }
    `,ve=`
      precision mediump float;
      varying vec2 v_uv;
      uniform sampler2D u_tex;
      void main() {
        vec4 c = texture2D(u_tex, v_uv);
        float m = max(c.r, c.b);
        float d = c.g - m;
        float alpha = 1.0 - smoothstep(0.10, 0.38, d);
        float spill = smoothstep(0.05, 0.16, d);
        float g = mix(c.g, min(c.g, 0.96 * m), spill);
        gl_FragColor = vec4(c.r * alpha, g * alpha, c.b * alpha, alpha);
      }
    `,be=(Xe,Qe)=>{const ot=P.createShader(Xe);return P.shaderSource(ot,Qe),P.compileShader(ot),ot},Ne=P.createProgram();P.attachShader(Ne,be(P.VERTEX_SHADER,ke)),P.attachShader(Ne,be(P.FRAGMENT_SHADER,ve)),P.linkProgram(Ne),P.useProgram(Ne);const Ve=P.createBuffer();P.bindBuffer(P.ARRAY_BUFFER,Ve),P.bufferData(P.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),P.STATIC_DRAW);const Ue=P.getAttribLocation(Ne,"a_pos");return P.enableVertexAttribArray(Ue),P.vertexAttribPointer(Ue,2,P.FLOAT,!1,0,0),Y=P.createTexture(),P.bindTexture(P.TEXTURE_2D,Y),P.texParameteri(P.TEXTURE_2D,P.TEXTURE_WRAP_S,P.CLAMP_TO_EDGE),P.texParameteri(P.TEXTURE_2D,P.TEXTURE_WRAP_T,P.CLAMP_TO_EDGE),P.texParameteri(P.TEXTURE_2D,P.TEXTURE_MIN_FILTER,P.LINEAR),P.texParameteri(P.TEXTURE_2D,P.TEXTURE_MAG_FILTER,P.LINEAR),se=P.getUniformLocation(Ne,"u_tex"),P.clearColor(0,0,0,0),P}const pe=document.createElement("canvas");pe.width=495,pe.height=660;const Pe=pe.getContext("2d");function je(){if(l.readyState<2)return;const P=l.currentTime;P<=0||ge>=0&&P-ge<G||(ge=P,Pe.drawImage(l,0,0,pe.width,pe.height),typeof createImageBitmap=="function"&&createImageBitmap(pe).then(ke=>{X.push({time:P,bitmap:ke}),X.sort((ve,be)=>ve.time-be.time)}).catch(()=>{}))}function de(P){!W||!Y||!P||P instanceof HTMLVideoElement&&P.videoWidth===0||P instanceof HTMLImageElement&&(!P.complete||P.naturalWidth===0)||(W.bindTexture(W.TEXTURE_2D,Y),W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,!1),W.texImage2D(W.TEXTURE_2D,0,W.RGBA,W.RGBA,W.UNSIGNED_BYTE,P),W.uniform1i(se,0),W.viewport(0,0,a.width,a.height),W.clear(W.COLOR_BUFFER_BIT),W.drawArrays(W.TRIANGLES,0,6))}function K(){te||(te=!0,l.play().catch(()=>{ae=!0}))}function H(){if(!D)return;const P=a.getContext("2d");if(!P)return;P.drawImage(D,0,0,a.width,a.height);const ke=P.getImageData(0,0,a.width,a.height),ve=ke.data;for(let be=0;be<ve.length;be+=4){const Ne=ve[be],Ve=ve[be+1],Ue=ve[be+2],Ye=Math.max(Ne,Ue),Xe=Ve-Ye;if(Xe>96){ve[be+3]=0;continue}Xe>12&&(ve[be+3]=Math.round(255*(1-(Xe-12)/84)),ve[be+1]=Math.min(Ve,Math.round(.96*Ye)))}P.putImageData(ke,0,0)}const N=performance.now();let x=.5,E=.5,z=.5,L=N,Z=-1,q=0,Q=!0;function F(P){if(!Q)return;const ke=Math.min(.05,(P-L)/1e3);L=P;const ve=(P-N)/1e3,be=h(P);let Ne=f.targetX,Ve=f.targetY;be||(Ne=.5+.34*Math.sin(.7*ve),Ve=.5+.2*Math.sin(.45*ve));const Ue=be?7:2.2;E=ec(E,Ne,Ue,ke),z=ec(z,Ve,Ue,ke);const Ye=E-.5,Xe=z-.5;if(r.style.setProperty("--px",Ye.toFixed(4)),r.style.setProperty("--py",Xe.toFixed(4)),x=n?.5:ec(x,E,be?9:4,ke),s&&!n&&(s.style.transform=`translate3d(${(Ye*2*.8).toFixed(3)}rem, ${(Xe*2*.4).toFixed(3)}rem, 0) rotateX(${(Xe*2*3.5).toFixed(2)}deg) rotateZ(${(Ye*2*1.1).toFixed(2)}deg)`),W){n||(!te&&l.readyState>=2&&K(),te&&!l.ended&&je());let Qe=null,ot=!1;if(n)Qe=D,ot=Qe!==V;else if(X.length>0){const Tt=me(x);let At=0,bt=1/0;for(let le=0;le<X.length;le+=1){const Se=Math.abs(X[le].time-Tt);Se<bt&&(bt=Se,At=le)}Qe=X[At].bitmap,ot=At!==Z,Z=At}else l.readyState>=2&&l.currentTime>0?(Qe=l,ot=!0):(Qe=D,ot=Qe!==V);Qe&&ot&&(V=Qe,de(Qe))}n||A(E,z),q=requestAnimationFrame(F)}if(d){W=he(),D=new Image,D.decoding="async",D.src="assets/hand-still.webp";const P=()=>{W?(de(D),V=D):H()};typeof D.decode=="function"?D.decode().then(P).catch(()=>D.addEventListener("load",P,{once:!0})):D.addEventListener("load",P,{once:!0}),n&&(l.removeAttribute("autoplay"),l.pause()),l.addEventListener("loadeddata",()=>{n||K()}),n||(l.load(),l.addEventListener("ended",()=>{l.pause()}))}const I=()=>{ae&&l&&(ae=!1,l.play().catch(()=>{}))};d&&window.addEventListener("pointerdown",I,{passive:!0});const J=document.getElementById("statement"),fe=J?[...J.querySelectorAll(".w")]:[];function ie(){if(!J||fe.length===0)return;const P=J.getBoundingClientRect(),ke=window.innerHeight*.95,ve=window.innerHeight*.75,be=dn((ke-P.top)/ve,0,1),Ne=Math.round(be*fe.length);fe.forEach((Ve,Ue)=>{Ve.classList.toggle("on",Ue<Ne)})}const ne=document.getElementById("stats"),ye=ne?[...ne.querySelectorAll(".stat-number")]:[];let $=!1,xe=0;function Oe(){if($)return;$=!0;const P=1400,ke=performance.now(),ve=be=>{const Ne=dn((be-ke)/P,0,1),Ve=1-Math.pow(1-Ne,3);for(const Ue of ye){const Ye=Number(Ue.dataset.target??0),Xe=Ue.dataset.prefix??"",Qe=Ue.dataset.suffix??"";Ue.textContent=`${Xe}${Math.round(Ye*Ve)}${Qe}`}Ne<1&&(xe=requestAnimationFrame(ve))};xe=requestAnimationFrame(ve)}let Le=null;ne&&(n?Oe():(Le=new IntersectionObserver(P=>{for(const ke of P)ke.isIntersecting&&(Oe(),Le.disconnect())},{threshold:.4}),Le.observe(ne)));const We=document.getElementById("bronze"),Ge=P=>{const ke=We.getBoundingClientRect(),ve=dn((P.clientX-ke.left)/ke.width,0,1);We.style.setProperty("--streak",`${(20+ve*60).toFixed(2)}%`)};We==null||We.addEventListener("pointermove",Ge);const ce=()=>ie();return window.addEventListener("scroll",ce,{passive:!0}),window.addEventListener("resize",ce),ie(),d&&(q=requestAnimationFrame(F),requestAnimationFrame(()=>{var P;return(P=document.getElementById("cards"))==null?void 0:P.classList.add("donuts-in")})),()=>{var P,ke;Q=!1,cancelAnimationFrame(q),cancelAnimationFrame(xe),Le==null||Le.disconnect(),window.removeEventListener("pointermove",y),window.removeEventListener("pointerdown",I),window.removeEventListener("scroll",ce),window.removeEventListener("resize",ce),document.removeEventListener("pointerleave",w),b==null||b.removeEventListener("click",C),We==null||We.removeEventListener("pointermove",Ge);for(const ve of X)(ke=(P=ve.bitmap).close)==null||ke.call(P);if(X=[],W){const ve=W.getExtension("WEBGL_lose_context");ve==null||ve.loseContext()}l==null||l.pause()}}const tc=[{code:"en",label:"ENGLISH",shortLabel:"EN",nativeName:"English"},{code:"ar",label:"العربية",shortLabel:"AR",nativeName:"Arabic"},{code:"zh",label:"中文",shortLabel:"ZH",nativeName:"Chinese"},{code:"es",label:"ESPAÑOL",shortLabel:"ES",nativeName:"Español"},{code:"fr",label:"FRANÇAIS",shortLabel:"FR",nativeName:"Français"},{code:"it",label:"ITALIANO",shortLabel:"IT",nativeName:"Italiano"}],Be={hero:{navStatus:{label:"Global",detail:"DXB · OM · UK · SG"},navLinks:{left:[{label:"Quick Order",href:"#top",active:!0},{label:"Services",href:"#about"}],right:[{label:"Partners",href:"#about"},{label:"FAQ",href:"#faq"}]},navCta:{label:"Get the app",href:"#faq"},intro:{roles:["Food","Groceries","Parcels"],headline:["Everything delivered,","in one simple app."],description:"Quick Order gets your meal in seconds. Fresh vegetables and groceries at your door. Parcels moved across the city."},books:[{label:"Food Delivery",title:"Food Delivery",coverLines:["Food","Delivery"],topics:["Biryani","Burgers"],art:"sunrise",coverImage:"/assets/food-delivery.jpg",colors:{cover:"#f5ede0",type:"#171412",spine:"#1ce03b"},chapter:"01 · Hot Kitchens",chapterTitle:"Meals & Drinks",text:"Chicken biryani, Yemeni biryani, roti, curd rice, burgers, crispy fried chicken, french fries, milkshakes & hot coffee."},{label:"Fresh Vegetables",title:"Fresh Vegetables",coverLines:["Fresh","Veggies"],topics:["Farm","Produce"],art:"lamp",coverImage:"/assets/fresh-vegetables.jpg",colors:{cover:"#d8ecd8",type:"#171412",spine:"#1ce03b"},chapter:"02 · Daily Harvest",chapterTitle:"Crisp Produce",text:"Fresh carrots, tomatoes, onions, curry leaves, brinjal & potatoes picked daily from local stores and farms."},{label:"Cargo Parcels",title:"Cargo Parcels",coverLines:["Cargo","Parcels"],topics:["Home","Vehicles"],art:"path",coverImage:"/assets/cargo-parcels.jpg",colors:{cover:"#e2daf0",type:"#171412",spine:"#1ce03b"},chapter:"03 · 4 Countries",chapterTitle:"Move Anything",text:"Sofas, TVs, beds, bikes & cars moved safely across Dubai, Oman, the UK & Singapore with clear upfront pricing."}],bookCard:{href:"#about",open:"Explore",close:"Close and show next service",folio:"RIVO"},letter:{eyebrow:"The RIVO Promise",greeting:"Dear Customer,",greetings:["Dear Customer,","Dear Customer,","Dear Customer,","Dear Customer,"],stamp:"Handled Safely",postmark:"RIVO",seal:"R",sealing:"Sending with Care",counter:"Order Care",messages:["Your order is being processed right now. Every dish is sealed hot, checked carefully, and handled with care from kitchen to door.","Fresh vegetables and groceries are hand-picked, packed cleanly, and protected so everything arrives crisp and fresh.","From fragile boxes to home cargo, every parcel is secured safely and tracked live on the map until handover.","Your delivery is on the way — handled safely by our trained riders with care at every step."],attachments:[[{src:"/dish/Gemini_Generated_Image_jhqk1ejhqk1ejhqk.png",alt:"Pasta"},{src:"/dish/Gemini_Generated_Image_jhqk1ejhqk1ejhqk (1).png",alt:"Masala Dosa"},{src:"/dish/Gemini_Generated_Image_bhmc1cbhmc1cbhmc.png",alt:"Burgers"}],[{src:"/fresh/Gemini_Generated_Image_9teua29teua29teu.png",alt:"Fresh Vegetables"},{src:"/fresh/Gemini_Generated_Image_9teua29teua29teu (2).png",alt:"Tomatoes and Peppers"},{src:"/fresh/Gemini_Generated_Image_9teua29teua29teu (1).png",alt:"Broccoli and Spinach"}],[{src:"/cargo/Gemini_Generated_Image_3m5ewt3m5ewt3m5e (2).png",alt:"Moving Boxes"},{src:"/cargo/Gemini_Generated_Image_5m29qm5m29qm5m29.png",alt:"Sofas and Living Room"},{src:"/cargo/Gemini_Generated_Image_5m29qm5m29qm5m29 (3).png",alt:"TVs and Appliances"}],[{src:"/dish/Gemini_Generated_Image_bhmc1cbhmc1cbhmc (1).png",alt:"Pizzas"},{src:"/fresh/Gemini_Generated_Image_mspo2nmspo2nmspo (1).png",alt:"Avocados and Radish"},{src:"/cargo/Gemini_Generated_Image_rue9sqrue9sqrue9 (3).png",alt:"Commercial Pallets"}]]}},metrics:{headingPrefix:"RIVO by the",headingAccent:"stats",labels:["Partners & customers","Quick orders delivered","Customer review","Kitchens & stores","Dubai · Oman · UK · SG"]},about:{pill:"ABOUT US",words:["One","simple","app.","Order","in","one","tap,","pay","online,","and","watch","every","delivery","move","live","on","the","map."],stats:[{suffix:" apps",label:"Customer, Partner, Admin, Website"},{suffix:" charges",label:"Hidden charges for delivery partners"},{suffix:" tap",label:"Quick Order — order in seconds"}],pendulum:{links:[{label:"Quick Order",href:"#top"},{label:"About",href:"#about"},{label:"Stats",href:"#metrics"},{label:"FAQ",href:"#faq"}],questions:[`HUNGRY
NOW?`,`EMPTY
FRIDGE?`,`URGENT
PARCEL?`],answers:[`ONE TAP.
ORDERED.`,`FRESH AT
YOUR DOOR.`,`ACROSS
THE CITY.`],tagline:"Food, fresh groceries & parcels — across Dubai, Oman, UK & Singapore.",ctaLabel:"Explore RIVO"}},closing:{heading:"Questions, answered",faqs:[{q:"What can I order on RIVO?",a:"Food from your favourite kitchens, fresh vegetables and groceries from local stores, and parcels moved across the city — from a single bag to a full truck. All from one app, one account.",open:!0},{q:"What is Quick Order?",a:"The fastest way to buy food. A curated showcase of dishes opens the moment you open the app — pick one, confirm, done. No long menus, no checkout pages. Restaurant and store owners can list their new dishes there too."},{q:"How much do delivery partners earn?",a:"Genuine money, no games. Every trip shows exactly what it pays before you accept it, with zero hidden deductions. Payouts arrive fast, and your full earning history stays in the partner app."},{q:"How do I pay for my orders?",a:"Pay online with UPI, cards or wallets, or choose cash on delivery. What you see at checkout is exactly what you pay — transparent pricing, records and invoices all inside the app."},{q:"Can my restaurant or store join RIVO?",a:"Yes. Kitchens, grocery stores and delivery partners can apply in minutes from the partner app. Applications reach our team the same day, and you can track the approval status inside the app."}],tagline:"One simple app for everything you need delivered — food, fresh vegetables, groceries and parcels. Order in one tap, pay online, and track every delivery live.",copy:"© RIVO 2026 · All rights reserved"},faq:{headline:`Questions,
answered`,intro:"Everything you need to know about Quick Order, fresh groceries, city parcels, and transparent partner earnings across Dubai, Oman, the UK, and Singapore.",ticker:["QUICK ORDER","DUBAI · OMAN · UK · SINGAPORE","LIVE MAP TRACKING","ZERO HIDDEN CHARGES"],searchLabel:"Search the answers",contactPrompt:"Still have a question?",contactLabel:"Get the RIVO app"},footer:{columns:[{title:"Product",links:[{label:"Quick Order",href:"#top"},{label:"Food Delivery",href:"#about"},{label:"Groceries",href:"#about"},{label:"Parcels & Freight",href:"#about"}]},{title:"Company",links:[{label:"About",href:"#about"},{label:"Partner with us",href:"#faq"},{label:"Metrics",href:"#metrics"},{label:"Contact",href:"#faq"}]},{title:"Support",links:[{label:"Help Center",href:"#faq"},{label:"Partner Support",href:"#faq"},{label:"Track an Order",href:"#about"},{label:"FAQs",href:"#faq"}]}],status:"All hubs operational · Dubai, Oman, UK & Singapore",newsletterPlaceholder:"you@rivo.app",newsletterButton:"Subscribe",newsletterDone:"Subscribed",legal:[{label:"Privacy",href:"#faq"},{label:"Terms",href:"#faq"}]}},Np={en:Be,ar:{...Be,hero:{...Be.hero,navStatus:{label:"عالمي",detail:"دبي · عُمان · UK · SG"},navLinks:{left:[{label:"طلب سريع",href:"#top",active:!0},{label:"الخدمات",href:"#about"}],right:[{label:"الشركاء",href:"#about"},{label:"الأسئلة",href:"#faq"}]},navCta:{label:"حمّل التطبيق",href:"#faq"},intro:{roles:["طعام","بقالة","طرود"],headline:["كل ما تحتاجه","في تطبيق واحد."],description:"طلب سريع يصلك في ثوانٍ. خضروات وبقالة طازجة إلى بابك. وطرود عبر المدينة."},letter:{...Be.hero.letter,eyebrow:"وعد RIVO",greeting:"عزيزي العميل،",greetings:["عزيزي العميل،","عزيزي العميل،","عزيزي العميل،","عزيزي العميل،"],stamp:"عناية آمنة",sealing:"جاري الإرسال",counter:"العناية بالطلب",messages:["طلبك قيد التجهيز الآن. كل وجبة تُغلف ساخنة وتُفحص بعناية من المطبخ حتى بابك.","الخضروات الطازجة ومشترياتك اليومية تُنتقى يدوياً وتُحفظ بعناية لتصلك طازجة تماماً.","من الصناديق الحساسة إلى الشحن المنزلي، كل طرد يُؤمَّن بعناية ويُتابع مباشرة على الخريطة.","طلبك في طريقه إليك — يُسلّم بأمان وعناية عبر شركاء التوصيل المدربين في كل خطوة."]}},metrics:{headingPrefix:"أرقام ومنجزات",headingAccent:"RIVO",labels:["شريك وعميل","طلب سريع مكتمل","تقييم العملاء","مطعم ومتجر","دبي · عُمان · UK · سنغافورة"]},about:{...Be.about,pill:"من نحن",words:["تطبيق","واحد","بسيط.","اطلب","بضغطة","واحدة،","ادفع","أونلاين،","وتابع","كل","توصيل","مباشرة","على","الخريطة."],pendulum:{...Be.about.pendulum,tagline:"طعام وبقالة طازجة وطرود — في دبي وعُمان وبريطانيا وسنغافورة.",ctaLabel:"استكشف RIVO"}},closing:{...Be.closing,heading:"إجابات على أسئلتك"},faq:{...Be.faq,headline:`إجابات
على أسئلتك`,intro:"كل ما تحتاج معرفته عن الطلب السريع والبقالة الطازجة والطرود وأرباح الشركاء في دبي وعُمان وبريطانيا وسنغافورة.",searchLabel:"ابحث في الإجابات",contactPrompt:"هل لديك سؤال آخر؟",contactLabel:"تواصل معنا"},footer:{...Be.footer,status:"جميع المراكز تعمل · دبي وعُمان وبريطانيا وسنغافورة",newsletterButton:"اشترك",newsletterDone:"تم الاشتراك"}},zh:{...Be,hero:{...Be.hero,navStatus:{label:"全球",detail:"迪拜 · 阿曼 · 英国 · 新加坡"},navLinks:{left:[{label:"极速下单",href:"#top",active:!0},{label:"服务",href:"#about"}],right:[{label:"合作伙伴",href:"#about"},{label:"常见问题",href:"#faq"}]},navCta:{label:"获取应用",href:"#faq"},intro:{roles:["美食","生鲜百货","同城包裹"],headline:["万物速达，","尽在一个应用。"],description:"Quick Order 秒速点餐。新鲜蔬果与日常百货直达家门。同城与货运包裹全程追踪。"},letter:{...Be.hero.letter,eyebrow:"RIVO 承诺",greeting:"亲爱的用户，",greetings:["亲爱的用户，","亲爱的用户，","亲爱的用户，","亲爱的用户，"],stamp:"安全护送",sealing:"用心寄出",counter:"订单关怀",messages:["您的订单正在加急处理中。每一份美食都经保温密封与仔细核验，安全送达您手中。","新鲜蔬果与日常百货均由人工精选、洁净打包，妥善保护以保持最佳鲜度。","无论是易碎包裹还是大件家居货运，全程稳妥固定并在地图上实时追踪。","您的订单正在派送途中 — 由受过专业培训的骑手每一步用心呵护送达。"]}},metrics:{headingPrefix:"RIVO 核心",headingAccent:"数据",labels:["合作伙伴与用户","极速订单已送达","用户评分","入驻餐厅与门店","迪拜 · 阿曼 · 英国 · 新加坡"]},about:{...Be.about,pill:"关于我们",words:["一个","简洁","应用。","一键","下单，","在线","支付，","地图","实时","追踪","每一单","配送。"],pendulum:{...Be.about.pendulum,tagline:"美食、生鲜百货与包裹配送 — 覆盖迪拜、阿曼、英国和新加坡。",ctaLabel:"探索 RIVO"}},closing:{...Be.closing,heading:"常见问题解答"},faq:{...Be.faq,headline:`常见
问题解答`,intro:"了解 Quick Order 极速点餐、生鲜百货、同城包裹以及迪拜、阿曼、英国与新加坡骑手零隐藏扣费机制。",searchLabel:"搜索问题与解答",contactPrompt:"还有其他疑问？",contactLabel:"下载 RIVO 应用"},footer:{...Be.footer,status:"全站点运行正常 · 迪拜、阿曼、英国与新加坡",newsletterButton:"订阅",newsletterDone:"已订阅"}},es:{...Be,hero:{...Be.hero,navStatus:{label:"Global",detail:"DXB · OM · UK · SG"},navLinks:{left:[{label:"Pedidos",href:"#top",active:!0},{label:"Servicios",href:"#about"}],right:[{label:"Socios",href:"#about"},{label:"FAQ",href:"#faq"}]},navCta:{label:"Descargar app",href:"#faq"},intro:{roles:["Comida","Mercado","Paquetes"],headline:["Todo entregado,","en una sola app."],description:"Quick Order lleva tu comida en segundos. Verduras frescas a tu puerta y envíos por toda la ciudad."},letter:{...Be.hero.letter,eyebrow:"La Promesa RIVO",greeting:"Estimado cliente,",greetings:["Estimado cliente,","Estimado cliente,","Estimado cliente,","Estimado cliente,"],stamp:"Con Cuidado",sealing:"Enviando carta",counter:"Cuidado",messages:["Tu pedido se está procesando ahora mismo. Cada plato se sella caliente y se revisa con cuidado hasta tu puerta.","Las verduras frescas y compras diarias se seleccionan a mano y se protegen para llegar impecables.","Desde cajas frágiles hasta carga del hogar, cada paquete se asegura con cuidado y se sigue en vivo.","Tu entrega está en camino — cuidada en cada paso por nuestros repartidores hasta tus manos."]}},metrics:{headingPrefix:"RIVO en",headingAccent:"cifras",labels:["Socios y clientes","Pedidos rápidos","Reseña de clientes","Cocinas y tiendas","Dubái · Omán · UK · SG"]},about:{...Be.about,pill:"NOSOTROS",words:["Una","sola","app.","Pide","en","un","toque,","paga","en","línea","y","sigue","cada","entrega","en","vivo","en","el","mapa."],pendulum:{...Be.about.pendulum,tagline:"Comida, mercado fresco y paquetes — en Dubái, Omán, Reino Unido y Singapur.",ctaLabel:"Explorar RIVO"}},closing:{...Be.closing,heading:"Preguntas frecuentes"},faq:{...Be.faq,headline:`Preguntas,
resueltas`,intro:"Todo sobre Quick Order, mercado fresco, paquetes y ganancias transparentes en Dubái, Omán, Reino Unido y Singapur.",searchLabel:"Buscar en las respuestas",contactPrompt:"¿Aún tienes dudas?",contactLabel:"Descargar RIVO"},footer:{...Be.footer,status:"Todos los centros activos · Dubái, Omán, UK y Singapur",newsletterButton:"Suscribirse",newsletterDone:"Suscrito"}},fr:{...Be,hero:{...Be.hero,navStatus:{label:"Global",detail:"DXB · OM · UK · SG"},navLinks:{left:[{label:"Express",href:"#top",active:!0},{label:"Services",href:"#about"}],right:[{label:"Partenaires",href:"#about"},{label:"FAQ",href:"#faq"}]},navCta:{label:"Télécharger",href:"#faq"},intro:{roles:["Repas","Épicerie","Colis"],headline:["Tout livré,","dans une seule app."],description:"Quick Order livre vos repas en secondes. Légumes frais à votre porte et colis à travers la ville."},letter:{...Be.hero.letter,eyebrow:"La Promesse RIVO",greeting:"Cher client,",greetings:["Cher client,","Cher client,","Cher client,","Cher client,"],stamp:"Soin Garanti",sealing:"Envoi avec soin",counter:"Suivi",messages:["Votre commande est en cours de préparation. Chaque plat est scellé chaud et vérifié avec attention.","Légumes frais et courses du quotidien sont sélectionnés à la main et protégés jusqu’à chez vous.","Des colis fragiles aux meubles encombrants, chaque envoi est sécurisé et suivi en direct sur la carte.","Votre livraison est en route — manipulée avec soin à chaque étape par nos livreurs formés."]}},metrics:{headingPrefix:"RIVO en",headingAccent:"chiffres",labels:["Partenaires & clients","Commandes livrées","Avis clients","Cuisines & boutiques","Dubaï · Oman · UK · SG"]},about:{...Be.about,pill:"À PROPOS",words:["Une","application","simple.","Commandez","en","un","geste,","payez","en","ligne","et","suivez","chaque","livraison","en","direct."],pendulum:{...Be.about.pendulum,tagline:"Repas, produits frais et colis — à Dubaï, Oman, au Royaume-Uni et à Singapour.",ctaLabel:"Découvrir RIVO"}},closing:{...Be.closing,heading:"Vos questions, nos réponses"},faq:{...Be.faq,headline:`Questions,
réponses`,intro:"Tout savoir sur Quick Order, les courses fraîches, les colis et les revenus partenaires à Dubaï, Oman, au Royaume-Uni et à Singapour.",searchLabel:"Rechercher dans la FAQ",contactPrompt:"Encore une question ?",contactLabel:"Télécharger RIVO"},footer:{...Be.footer,status:"Tous les hubs actifs · Dubaï, Oman, UK & Singapour",newsletterButton:"S’abonner",newsletterDone:"Abonné"}},it:{...Be,hero:{...Be.hero,navStatus:{label:"Globale",detail:"DXB · OM · UK · SG"},navLinks:{left:[{label:"Rapido",href:"#top",active:!0},{label:"Servizi",href:"#about"}],right:[{label:"Partner",href:"#about"},{label:"FAQ",href:"#faq"}]},navCta:{label:"Scarica l’app",href:"#faq"},intro:{roles:["Cibo","Spesa","Pacchi"],headline:["Tutto consegnato,","in una sola app."],description:"Quick Order porta il tuo pasto in secondi. Verdura fresca a casa e pacchi in tutta la città."},letter:{...Be.hero.letter,eyebrow:"La Promessa RIVO",greeting:"Gentile cliente,",greetings:["Gentile cliente,","Gentile cliente,","Gentile cliente,","Gentile cliente,"],stamp:"Con Cura",sealing:"Invio sicuro",counter:"Cura Ordine",messages:["Il tuo ordine è in lavorazione ora. Ogni piatto è sigillato caldo e controllato con cura fino a casa.","Verdura fresca e spesa quotidiana vengono scelte a mano e protette per arrivare freschissime.","Dai pacchi fragili ai carichi di casa, ogni spedizione è fissata in sicurezza e tracciata dal vivo.","La tua consegna è in viaggio — gestita con sicurezza e attenzione in ogni fase dai nostri corrieri."]}},metrics:{headingPrefix:"RIVO in",headingAccent:"numeri",labels:["Partner e clienti","Ordini consegnati","Recensioni clienti","Cucine e negozi","Dubai · Oman · UK · SG"]},about:{...Be.about,pill:"CHI SIAMO",words:["Una","semplice","app.","Ordina","con","un","tocco,","paga","online","e","segui","ogni","consegna","live","sulla","mappa."],pendulum:{...Be.about.pendulum,tagline:"Cibo, spesa fresca e pacchi — tra Dubai, Oman, Regno Unito e Singapore.",ctaLabel:"Scopri RIVO"}},closing:{...Be.closing,heading:"Domande e risposte"},faq:{...Be.faq,headline:`Domande,
risposte`,intro:"Tutto su Quick Order, spesa fresca, pacchi e guadagni trasparenti tra Dubai, Oman, Regno Unito e Singapore.",searchLabel:"Cerca nelle risposte",contactPrompt:"Hai altre domande?",contactLabel:"Scarica RIVO"},footer:{...Be.footer,status:"Tutti gli hub attivi · Dubai, Oman, UK e Singapore",newsletterButton:"Iscriviti",newsletterDone:"Iscritto"}}},tm=k.createContext({lang:"en",setLang:()=>{},t:Be}),Mp="rivo_lang";function $v({children:n}){const[r,s]=k.useState(()=>{if(typeof window>"u")return"en";const l=window.localStorage.getItem(Mp);return l&&l in Np?l:"en"}),a=l=>{s(l),typeof window<"u"&&window.localStorage.setItem(Mp,l)};return k.useEffect(()=>{document.documentElement.lang=r},[r]),u.jsx(tm.Provider,{value:{lang:r,setLang:a,t:Np[r]},children:n})}function _n(){return k.useContext(tm)}const nm=k.createContext({});function bi(n){const r=k.useRef(null);return r.current===null&&(r.current=n()),r.current}const ey=typeof window<"u",yi=ey?k.useLayoutEffect:k.useEffect,sa=k.createContext(null);function ty(n,r){n.indexOf(r)===-1&&n.push(r)}function oa(n,r){const s=n.indexOf(r);s>-1&&n.splice(s,1)}const Ir=(n,r,s)=>s>r?r:s<n?n:s,fn={},tu=n=>/^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(n),nu=n=>typeof n=="object"&&n!==null,ru=n=>/^0[^.\s]+$/u.test(n);function ny(n){let r;return()=>(r===void 0&&(r=n()),r)}const Ss=n=>n,aa=(...n)=>n.reduce((r,s)=>a=>s(r(a))),hs=(n,r,s)=>{const a=r-n;return a?(s-n)/a:1};class Tc{constructor(){this.subscriptions=[]}add(r){return ty(this.subscriptions,r),()=>this.remove(r)}remove(r){oa(this.subscriptions,r)}notify(r,s,a){const l=this.subscriptions.length;if(l)if(l===1)this.subscriptions[0](r,s,a);else for(let d=0;d<l;d++){const f=this.subscriptions[d];f&&f(r,s,a)}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}}const Ft=n=>n*1e3,en=n=>n/1e3,rm=(n,r)=>r?n*(1e3/r):0,ry=(n,r,s)=>{const a=r-n;return((s-n)%a+a)%a+n},nc=(n,r,s)=>n*(3*(1-n)*((1-n)*r+n*s)+n*n);function Cs(n,r,s,a){return n===r&&s===a?Ss:l=>{let d=0,f=1,h=l;for(let g=0;;g++){h>=d&&h<=f||(h=(d+f)/2);const v=nc(h,n,s)-l;if(v*v<1e-28||g===40)break;v>0?f=h:d=h,h-=v*1e-7/(nc(h+1e-7,n,s)-l-v)}return nc(h,r,a)}}const im=n=>r=>r<=.5?n(2*r)/2:(2-n(2*(1-r)))/2,iu=n=>r=>1-n(1-r),sm=Cs(.33,1.53,.69,.99),su=iu(sm),om=im(su),am=n=>n>=1?1:(n*=2)<1?.5*su(n):.5*(2-Math.pow(2,-10*(n-1))),ou=n=>1-Math.sin(Math.acos(n)),iy=iu(ou),lm=im(ou),sy=Cs(.42,0,1,1),oy=Cs(0,0,.58,1),au=Cs(.42,0,.58,1),lu=n=>Array.isArray(n)&&typeof n[0]!="number";function cm(n,r){return lu(n)?n[ry(0,n.length,r)]:n}const cu=n=>Array.isArray(n)&&typeof n[0]=="number",ay={linear:Ss,easeIn:sy,easeInOut:au,easeOut:oy,circIn:ou,circInOut:lm,circOut:iy,backIn:su,backInOut:om,backOut:sm,anticipate:am},ly=n=>typeof n=="string",Ac=n=>{if(cu(n)){const[r,s,a,l]=n;return Cs(r,s,a,l)}else if(ly(n))return ay[n];return n},Tn={delta:0,timestamp:0,isProcessing:!1};let Go;function cy(){Go=void 0}const Ze={now:()=>(Go===void 0&&Ze.set(Tn.isProcessing||fn.useManualTiming?Tn.timestamp:performance.now()),Go),set:n=>{Go=n,queueMicrotask(cy)}},hi=n=>Math.round(n*1e5)/1e5,um=n=>r=>typeof r=="string"&&r.startsWith(n),dm=um("--"),uy=um("var(--"),uu=n=>uy(n)?dy.test(n.split("/*")[0].trim()):!1,dy=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;function rc(n){return typeof n!="string"?!1:n.split("/*")[0].includes("var(--")}const Si={test:n=>typeof n=="number",parse:parseFloat,transform:n=>n},ms={...Si,transform:n=>Ir(0,1,n)},Fo={...Si,default:1},du=/-?(?:\d+(?:\.\d+)?|\.\d+)/gu;function fy(n){return n==null}const py=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,fu=(n,r)=>s=>!!(typeof s=="string"&&py.test(s)&&s.startsWith(n)||r&&!fy(s)&&Object.prototype.hasOwnProperty.call(s,r)),fm=(n,r,s)=>a=>{if(typeof a!="string")return a;const[l,d,f,h]=a.match(du);return{[n]:parseFloat(l),[r]:parseFloat(d),[s]:parseFloat(f),alpha:h!==void 0?parseFloat(h):1}},hy=n=>Ir(0,255,n),ic={...Si,transform:n=>Math.round(hy(n))},jr={test:fu("rgb","red"),parse:fm("red","green","blue"),transform:({red:n,green:r,blue:s,alpha:a=1})=>"rgba("+ic.transform(n)+", "+ic.transform(r)+", "+ic.transform(s)+", "+hi(ms.transform(a))+")"},zo=(n,r,s)=>{const a=n.substring(1+r*s,1+(r+1)*s);return s>1?a:a+a};function my(n){const r=n.length>5?2:1,s=zo(n,3,r);return{red:parseInt(zo(n,0,r),16),green:parseInt(zo(n,1,r),16),blue:parseInt(zo(n,2,r),16),alpha:s?parseInt(s,16)/255:1}}const Nc={test:fu("#"),parse:my,transform:jr.transform},Es=n=>({test:r=>typeof r=="string"&&r.endsWith(n)&&r.split(" ").length===1,parse:parseFloat,transform:r=>`${r}${n}`}),Vn=Es("deg"),mi=Es("%"),Ae=Es("px"),gy=Es("vh"),vy=Es("vw"),Rp={...mi,parse:n=>mi.parse(n)/100,transform:n=>mi.transform(n*100)},ui={test:fu("hsl","hue"),parse:fm("hue","saturation","lightness"),transform:({hue:n,saturation:r,lightness:s,alpha:a=1})=>"hsla("+Math.round(n)+", "+mi.transform(hi(r))+", "+mi.transform(hi(s))+", "+hi(ms.transform(a))+")"},ht={test:n=>jr.test(n)||Nc.test(n)||ui.test(n),parse:n=>jr.test(n)?jr.parse(n):ui.test(n)?ui.parse(n):Nc.parse(n),transform:n=>typeof n=="string"?n:n.hasOwnProperty("red")?jr.transform(n):ui.transform(n),getAnimatableNone:n=>{const r=ht.parse(n);return r.alpha=0,ht.transform(r)}},yy=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu,pm=new RegExp(du.source),hm=new RegExp(yy.source,"i");function xy(n){return isNaN(n)&&typeof n=="string"&&(pm.test(n)||hm.test(n))}const mm="number",gm="color",wy="var",ky="var(",Ip="${}",by=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)(?![a-z]*\()/giu;function Sy(n){const r=n.toString();return pm.test(r)||hm.test(r)}function gs(n){const r=n.toString(),s=[],a={color:[],number:[],var:[]},l=[];let d=0;const h=r.replace(by,g=>(ht.test(g)?(a.color.push(d),l.push(gm),s.push(ht.parse(g))):g.startsWith(ky)?(a.var.push(d),l.push(wy),s.push(g)):(a.number.push(d),l.push(mm),s.push(parseFloat(g))),++d,Ip)).split(Ip);return{values:s,split:h,indexes:a,types:l}}function Cy(n){return gs(n).values}function pu({split:n,types:r}){const s=n.length;return a=>{let l="";for(let d=0;d<s;d++)if(l+=n[d],a[d]!==void 0){const f=r[d];f===mm?l+=hi(a[d]):f===gm?l+=ht.transform(a[d]):l+=a[d]}return l}}function Ey(n){return pu(gs(n))}const jy=n=>typeof n=="number"?0:ht.test(n)?ht.getAnimatableNone(n):n,Ty=(n,r)=>typeof n=="number"?r!=null&&r.trim().endsWith("/")?n:0:jy(n);function Ay(n){const r=gs(n);return pu(r)(r.values.map((a,l)=>Ty(a,r.split[l])))}const jn={test:xy,parse:Cy,createTransformer:Ey,getAnimatableNone:Ay};function sc(n,r,s){return s<0&&(s+=1),s>1&&(s-=1),s<1/6?n+(r-n)*6*s:s<1/2?r:s<2/3?n+(r-n)*(2/3-s)*6:n}function Ny({hue:n,saturation:r,lightness:s,alpha:a}){n/=360,r/=100,s/=100;let l=0,d=0,f=0;if(!r)l=d=f=s;else{const h=s<.5?s*(1+r):s+r-s*r,g=2*s-h;l=sc(g,h,n+1/3),d=sc(g,h,n),f=sc(g,h,n-1/3)}return{red:Math.round(l*255),green:Math.round(d*255),blue:Math.round(f*255),alpha:a}}function Zo(n,r){return s=>s>0?r:n}const Pr=(n,r,s)=>n+(r-n)*s,oc=(n,r,s)=>{const a=n*n,l=s*(r*r-a)+a;return l<0?0:Math.sqrt(l)},My=[Nc,jr,ui],Ry=n=>My.find(r=>r.test(n));function Pp(n){const r=Ry(n);if(!r)return!1;let s=r.parse(n);return r===ui&&(s=Ny(s)),s}const Lp=(n,r)=>{const s=Pp(n),a=Pp(r);if(!s||!a)return Zo(n,r);const l={...s};return d=>(l.red=oc(s.red,a.red,d),l.green=oc(s.green,a.green,d),l.blue=oc(s.blue,a.blue,d),l.alpha=Pr(s.alpha,a.alpha,d),jr.transform(l))},Mc=new Set(["none","hidden"]);function Iy(n,r){return Mc.has(n)?s=>s<=0?n:r:s=>s>=1?r:n}function Py(n,r){return s=>Pr(n,r,s)}function hu(n){return typeof n=="number"?Py:typeof n=="string"?uu(n)?Zo:ht.test(n)?Lp:Dy:Array.isArray(n)?vm:typeof n=="object"?ht.test(n)?Lp:Ly:Zo}function vm(n,r){const s=[...n],a=s.length,l=n.map((d,f)=>hu(d)(d,r[f]));return d=>{for(let f=0;f<a;f++)s[f]=l[f](d);return s}}function Ly(n,r){const s={...n,...r},a={};for(const l in s)n[l]!==void 0&&r[l]!==void 0&&(a[l]=hu(n[l])(n[l],r[l]));return l=>{for(const d in a)s[d]=a[d](l);return s}}function Oy(n,r){const s=[],a={color:0,var:0,number:0};for(let l=0;l<r.values.length;l++){const d=r.types[l],f=n.indexes[d][a[d]],h=n.values[f]??0;s[l]=h,a[d]++}return s}const Dy=(n,r)=>{const s=gs(n),a=gs(r);return s.indexes.var.length===a.indexes.var.length&&s.indexes.color.length===a.indexes.color.length&&s.indexes.number.length>=a.indexes.number.length?Mc.has(n)&&!a.values.length||Mc.has(r)&&!s.values.length?Iy(n,r):aa(vm(Oy(s,a),a.values),pu(a)):Zo(n,r)},Op=/^(-?(?:\d+(?:\.\d*)?|\.\d+))([a-z%]*)$/iu;function Vy(n,r){const s=Op.exec(n);if(!s)return;const a=Op.exec(r);if(!a||s[2]!==a[2])return;const l=s[2],d=parseFloat(s[1]),f=parseFloat(a[1]);return h=>hi(Pr(d,f,h))+l}function mu(n,r,s){if(typeof n=="number"&&typeof r=="number"&&typeof s=="number")return Pr(n,r,s);if(typeof n=="string"&&typeof r=="string"){const l=Vy(n,r);if(l)return l}return hu(n)(n,r)}const Bo=["setup","read","resolveKeyframes","preUpdate","update","preRender","render","postRender"];function Fy(n){let r=new Set,s=new Set,a=!1,l=!1,d;const f=new Set;let h={delta:0,timestamp:0,isProcessing:!1};function g(y){f.has(y)&&(s.add(y),n()),(d=y)(h)}const v={schedule:(y,w=!1,b=!1)=>{const R=b&&a,C=R?r:s;return w&&f.add(y),R&&y!==d&&C.delete(y),C.add(y),y},cancel:y=>{s.delete(y),f.delete(y)},process:y=>{if(h=y,a){l=!0;return}a=!0;const w=r;r=s,s=w,r.forEach(g),r.clear(),d=void 0,a=!1,l&&(l=!1,v.process(y))}};return v}const zy=40;function ym(n,r,s={delta:0,timestamp:0,isProcessing:!1}){let a=!1,l=!0;const d=()=>a=!0,f=Bo.reduce((W,Y)=>(W[Y]=Fy(d),W),{}),{setup:h,read:g,resolveKeyframes:v,preUpdate:y,update:w,preRender:b,render:R,postRender:C}=f,A=()=>{const W=fn.useManualTiming,Y=W?s.timestamp:performance.now();a=!1,W||(s.delta=l?1e3/60:Math.max(Math.min(Y-s.timestamp,zy),1)),s.timestamp=Y,s.isProcessing=!0,h.process(s),g.process(s),v.process(s),y.process(s),w.process(s),b.process(s),R.process(s),C.process(s),s.isProcessing=!1,a&&r&&(l=!1,n(A))},T=()=>{a=!0,l=!0,s.isProcessing||n(A)};return{schedule:Bo.reduce((W,Y)=>{const se=f[Y];return W[Y]=(X,V=!1,D=!1)=>(a||T(),se.schedule(X,V,D)),W},{}),cancel:W=>{for(let Y=0;Y<Bo.length;Y++)f[Bo[Y]].cancel(W)},state:s,steps:f}}const{schedule:dt,cancel:Sn}=ym(typeof requestAnimationFrame<"u"?requestAnimationFrame:Ss,!0,Tn),gu=n=>{const r=({timestamp:s})=>n(s);return{start:(s=!0)=>dt.update(r,s),stop:()=>Sn(r),now:()=>Tn.isProcessing?Tn.timestamp:Ze.now()}},xm=(n,r,s=10)=>{let a="";const l=Math.max(Math.round(r/s),2);for(let d=0;d<l;d++)a+=Math.round(n(d/(l-1))*1e4)/1e4+", ";return`linear(${a.substring(0,a.length-2)})`},vu=2e4;function yu(n,r=50,s=vu,a){let l=0,d=n.next(l);for(;!d.done&&l<s;)l+=r,d=n.next(l);return l>=s?1/0:l}function wm(n,r=100,s){const{keyframes:a,velocity:l}=n,d=a&&a[a.length-1]-a[0],f=s({...n,velocity:l&&d?l*r/d:l,keyframes:[0,r]}),h=Math.min(yu(f),vu);return{type:"keyframes",ease:g=>f.next(h*g).value/r,duration:en(h)}}const Dp=100,Vp=10,By=1,_y=800,km=.3,Uy=.3,Wy=.01,qy=2,Gy=.005,Hy=.5,Yy=.01,Ky=10,Fp=.05,bm=n=>n<0?1/Math.max(1+n,Fp):Math.max(1-n,Fp);function Sm(n,r){if(!(n>1))return 1;const s=Math.sqrt(n*n-1),a=n-s,l=n+s,d=2*s*Math.exp(-r)*(1+r);return Cm(f=>l*Math.exp(-a*f)-a*Math.exp(-l*f)-d,f=>Math.exp(-l*f)-Math.exp(-a*f),r)/r}function Rc(n,r){return n*Math.sqrt(1-r*r)}const Xy=12;function Cm(n,r,s){let a=s;for(let l=1;l<Xy;l++)a=a-n(a)/r(a);return a}const ac=.001;function Qy({duration:n=_y,bounce:r=km}){let s,a;const l=bm(r);n=Ir(Yy,Ky,en(n)),l<1?(s=v=>{const y=v*l,w=y*n,b=Rc(v,l),R=Math.exp(-w);return ac-y/b*R},a=v=>{const w=v*l*n,b=l*l*v*v*n,R=Math.exp(-w),C=Rc(v*v,l);return(-s(v)+ac>0?-1:1)*-b*R/C}):(s=v=>{const y=Math.exp(-v*n),w=v*n+1;return-ac+y*w},a=v=>{const y=Math.exp(-v*n),w=-v*(n*n);return y*w});const d=5/n,f=Cm(s,a,d),h=f*Sm(l,f*n),g=h*h;return{stiffness:g,damping:l*2*Math.sqrt(g),duration:Ft(n)}}const Ic=(n,r)=>(r?n>=0:n>0)&&n<1/0;function lc(n,r){if(Ic(n,r))return n}function Zy(n){const r=lc(n.stiffness),s=lc(n.damping,!0),a=lc(n.mass),l={...n,stiffness:r??Dp,damping:s??Vp,mass:a??By,isResolvedFromDuration:!1,isTimeDefined:(r??s??a)===void 0&&(n.duration!==void 0||n.bounce!==void 0)};if(l.isTimeDefined){if(n.visualDuration){const d=bm(n.bounce||0),f=2*Math.PI/(n.visualDuration*1.2)*Sm(d,2*Math.PI/1.2);l.stiffness=f*f,l.damping=2*d*Math.sqrt(l.stiffness)}else Object.assign(l,Qy(l)),l.isResolvedFromDuration=!0;(!Ic(l.stiffness)||!Ic(l.damping,!0))&&(l.stiffness=Dp,l.damping=Vp)}return l}function zp(n=Uy,r=km){const s=typeof n!="object"?{visualDuration:n,keyframes:[0,1],bounce:r}:n,a=s.keyframes[0],l=s.keyframes[s.keyframes.length-1],d={done:!1,value:a},{stiffness:f,damping:h,mass:g,duration:v,isResolvedFromDuration:y,isTimeDefined:w}=Zy({...s}),b=V=>y?0:-en(V),R=h/(2*Math.sqrt(f*g)),C=en(Math.sqrt(f/g)),A=R*C,T={target:l,delta:l-a,velocity:b(s.velocity)||0,restSpeed:0,restDelta:0},_=()=>{const V=Math.abs(T.delta)<5;T.restSpeed=s.restSpeed||(V?Wy:qy),T.restDelta=s.restDelta||(V?Gy:Hy)};_();let G,W,Y;if(R<1){const V=Rc(C,R),D={A:0,sinC:0,cosC:0,t:-1,env:0,sin:0,cos:0};Y=()=>{D.A=(T.velocity+A*T.delta)/V,D.sinC=A*D.A+T.delta*V,D.cosC=A*T.delta-D.A*V};const te=ae=>{ae!==D.t&&(D.t=ae,D.env=Math.exp(-A*ae),D.sin=Math.sin(V*ae),D.cos=Math.cos(V*ae))};G=ae=>(te(ae),T.target-D.env*(D.A*D.sin+T.delta*D.cos)),W=ae=>(te(ae),D.env*(D.sinC*D.sin+D.cosC*D.cos))}else if(R===1){G=D=>T.target-Math.exp(-C*D)*(T.delta+(T.velocity+C*T.delta)*D);const V={C:0};Y=()=>{V.C=T.velocity+C*T.delta},W=D=>Math.exp(-C*D)*(C*V.C*D-T.velocity)}else{const V=C*Math.sqrt(R*R-1),D=A-V,te=A+V,ae=V<1||w?1/0:300/V,ge=(he,pe)=>Math.exp(pe>ae?(A-he)*ae-A*pe:-he*pe),me={S:0,F:0};Y=()=>{const he=(T.velocity+A*T.delta)/V;me.S=(T.delta+he)/2,me.F=(T.delta-he)/2},G=he=>T.target-me.S*ge(D,he)-me.F*ge(te,he),W=he=>D*me.S*ge(D,he)+te*me.F*ge(te,he)}Y();const se=y&&v||null,X={calculatedDuration:se,retarget:(V,D)=>{T.target=V[V.length-1],T.delta=T.target-V[0],T.velocity=b(D),s.restSpeed&&s.restDelta||_(),X.calculatedDuration=se,d.done=!1,Y()},velocity:V=>Ft(W(V)),next:V=>{const D=G(V);if(y)d.done=V>=v;else{const te=Ft(W(V));d.done=Math.abs(te)<=T.restSpeed&&Math.abs(T.target-D)<=T.restDelta}return d.value=d.done?T.target:D,d},toString:()=>{const V=Math.min(yu(X),vu),D=xm(te=>X.next(V*te).value,V,30);return V+"ms "+D}};return X}const la=Object.assign(zp,{applyToOptions:n=>{const r=wm(n,100,zp);return n.ease=r.ease,n.duration=Ft(r.duration),n.type="keyframes",n}});function Jo({keyframes:n,velocity:r=0,power:s=.8,timeConstant:a=325,bounceDamping:l=10,bounceStiffness:d=500,modifyTarget:f,min:h,max:g,restDelta:v=.5,restSpeed:y}){const w=n[0],b={done:!1,value:w},R=V=>V<h||V>g,C=V=>h===void 0?g:g===void 0||Math.abs(h-V)<Math.abs(g-V)?h:g;let A=s*r;const T=w+A,_=f?f(T):T;_!==T&&(A=_-w);const G=V=>-A*Math.exp(-V/a),W=V=>{const D=G(V);b.done=Math.abs(D)<=v,b.value=b.done?_:V?_+D:w};let Y,se;const X=V=>{R(b.value)&&(Y=V,se=la({keyframes:[b.value,C(b.value)],velocity:-G(V)/a*1e3,damping:l,stiffness:d,restDelta:v,restSpeed:y}))};return X(0),{calculatedDuration:null,next:V=>{let D=!1;return!se&&Y===void 0&&(D=!0,W(V),X(V)),Y!==void 0&&V>=Y?se.next(V-Y):(!D&&W(V),b)}}}function Jy(n,r,s){const a=[],l=fn.mix||mu,d=n.length-1;for(let f=0;f<d;f++){let h=(s==null?void 0:s(n[f],n[f+1]))||l(n[f],n[f+1]);if(r){const g=Array.isArray(r)?r[f]||Ss:r;h=aa(g,h)}a.push(h)}return a}function Em(n,r,{clamp:s=!0,ease:a,mixer:l}={}){const d=n.length;if(d===1)return()=>r[0];if(d===2&&r[0]===r[1])return()=>r[1];const f=n[0]===n[1];n[0]>n[d-1]&&(n=[...n].reverse(),r=[...r].reverse());const h=Jy(r,a,l),g=h.length,v=y=>{if(f&&y<n[0])return r[0];let w=0;if(g>1)for(;w<n.length-2&&!(y<n[w+1]);w++);const b=hs(n[w],n[w+1],y);return h[w](b)};return s?y=>v(Ir(n[0],n[d-1],y)):v}function jm(n,r){const s=n[n.length-1];for(let a=1;a<=r;a++){const l=hs(0,r,a);n.push(Pr(s,1,l))}}function xi(n){const r=[0];return jm(r,n.length-1),r}function $y(n,r){return n.map(s=>s*r)}function e1(n,r){return n.map(()=>r||au).splice(0,n.length-1)}function fr({duration:n=300,keyframes:r,times:s,ease:a="easeInOut",mixer:l}){const d=typeof r[0]=="number"?void 0:l,f=lu(a)?a.map(Ac):Ac(a)||au,h={done:!1,value:r[0]};let g=-1;if(!d){for(let w=1;w<r.length;w++)if(r[w]!==r[w-1]){if(g>=0){g=-2;break}g=w-1}}if(g>=0){const w=s&&s.length===r.length?s:xi(r),b=w[g]*n,R=w[g+1]*n,C=r[g],A=r[g+1],T=Array.isArray(f)?f[g]:f,_=(fn.mix||mu)(C,A),G=r.length-2;return{calculatedDuration:n,next:W=>(h.value=g&&W<b?_(0):g<G&&(W>=R||!n)?typeof A=="number"?A:_(1):_(T(W>=R||!n?1:W<=b?0:(W-b)/(R-b))),h.done=W>=n,h)}}const v=$y(s&&s.length===r.length?s:xi(r),n),y=Em(v,r,{ease:Array.isArray(f)?f:e1(r,f),mixer:d});return{calculatedDuration:n,next:w=>(h.value=y(w),h.done=w>=n,h)}}const t1=5;function n1(n,r,s){const a=Math.max(r-t1,0);return rm(s-n(a),r-a)}function Tm(n,r,s=0){return r<=0?s:n.velocity?n.velocity(r):n1(a=>n.next(a).value,r,n.next(r).value)}function vs(n,{repeat:r,repeatType:s="loop"},a,l=1){let d,f,h=0;for(let y=0;y<n.length;y++){const w=n[y];w!==null&&(h++||(d=w),f=w)}const v=l<0||r&&s!=="loop"&&r%2===1?0:h-1;return!v||a===void 0?v?f:d:a}const r1={decay:Jo,inertia:Jo,tween:fr,keyframes:fr,spring:la};function Am(n){typeof n.type=="string"&&(n.type=r1[n.type])}const i1=40,xu=(n,r)=>r-n>i1&&!fn.useManualTiming?r:n;function s1(n,r){return{kind:n,animation:r,timestamp:Ze.now(),frameTimestamp:Tn.timestamp,frameIsProcessing:Tn.isProcessing}}function Nm(n,r,s){const a=globalThis.__MOTION_INSPECT__;if(a)try{a({...s1("animation-start",n),options:s?{...r,...s}:r})}catch{}}class ca{constructor(){this.isResolved=!1}get finished(){return this._finished||(this._finished=this.isResolved?Promise.resolve():new Promise(r=>{this._resolve=r})),this._finished}updateFinished(){this._finished=this._resolve=void 0,this.isResolved=!1}notifyFinished(){var r;this.isResolved=!0,(r=this._resolve)==null||r.call(this)}then(r,s){return this.finished.then(r,s)}}const o1=n=>n/100,ys=n=>Math.round(n*1e4)/1e4;class wi extends ca{constructor(r){super(),this.state="idle",this.startTime=null,this.isStopped=!1,this.currentTime=0,this.holdTime=null,this.playbackSpeed=1,this.delayState={done:!1,value:void 0},this.stop=()=>{var l,d;const{motionValue:s}=this.options,a=Ze.now();s&&s.updatedAt!==a&&this.tick(s.updatedAt=a),this.isStopped=!0,this.state!=="idle"&&(this.teardown(),(d=(l=this.options).onStop)==null||d.call(l))},this.options=r,this.initAnimation(),this.play(),r.autoplay===!1&&this.pause(),Nm(this,this.options)}initAnimation(){var w;const{options:r}=this;Am(r);const{type:s=fr,repeat:a=0,repeatDelay:l=0,repeatType:d,velocity:f=0}=r;let{keyframes:h}=r;const g=s||fr;this.mixKeyframes=void 0,g!==fr&&typeof h[0]!="number"&&(this.mixKeyframes=aa(o1,((w=r.mixer)==null?void 0:w.call(r,h[0],h[1]))||mu(h[0],h[1])),h=[0,100]);const v=g(h===r.keyframes?r:{...r,keyframes:h});d==="mirror"&&(this.mirroredGenerator=g({...r,keyframes:[...h].reverse(),velocity:-f})),v.calculatedDuration===null&&(v.calculatedDuration=yu(v));const{calculatedDuration:y}=v;this.calculatedDuration=y,this.resolvedDuration=y+l,this.totalDuration=this.resolvedDuration*(a+1)-l,this.generator=v}updateTime(r){this.currentTime=this.holdTime??Math.round(r-this.startTime)*this.playbackSpeed}tick(r,s=!1){const{generator:a,totalDuration:l,calculatedDuration:d}=this;if(this.startTime===null)return a.next(0);const{delay:f=0,keyframes:h,type:g,onUpdate:v,finalKeyframe:y}=this.options;this.startTime===this.pendingStartTime&&(this.startTime=xu(this.startTime,r)),this.pendingStartTime=void 0,this.speed>0?this.startTime=Math.min(this.startTime,r):this.speed<0&&(this.startTime=Math.min(r-l/this.speed,this.startTime)),s?this.currentTime=r:this.updateTime(r);const w=this.currentTime-f*(this.playbackSpeed>=0?1:-1),b=this.playbackSpeed>=0?w<0:w>l;this.currentTime=Math.max(w,0),this.state==="finished"&&this.holdTime===null&&(this.currentTime=l);const R=this.generate(this.currentTime,b);let{done:C}=R;b||(C=this.playbackSpeed>=0?d<1/0?this.currentTime>=l:C:this.currentTime<=0);const A=this.holdTime===null&&(this.state==="finished"||this.state==="running"&&C);return A&&g!==Jo&&(R.value=vs(h,this.options,y,this.speed)),v&&v(R.value),A&&this.finish(),R}at(r){return this.holdTime??ys((r-this.startTime)*this.playbackSpeed)}sampleAt(r,s){const{options:a,totalDuration:l}=this,d=this.at(r)-(a.delay||0);return d>=l&&a.type!==Jo?vs(a.keyframes,a,s?void 0:a.finalKeyframe):this.generate(Math.max(d,0),d<0).value}generate(r,s){const{generator:a,totalDuration:l,mixKeyframes:d,mirroredGenerator:f,resolvedDuration:h}=this,{keyframes:g,repeat:v,repeatType:y,repeatDelay:w}=this.options;let b=r,R=a;if(v){const A=Math.min(r,l)/h;let T=Math.floor(A),_=A%1;!_&&A>=1&&(_=1),_===1&&T--,T=Math.min(T,v+1),!!(T%2)&&(y==="reverse"?(_=1-_,w&&(_-=w/h)):y==="mirror"&&(R=f)),b=Ir(0,1,_)*h}let C;return s?(this.delayState.value=g[0],C=this.delayState):C=R.next(b),d&&!s&&(C.value=d(C.value)),C}get duration(){return en(this.calculatedDuration)}get iterationDuration(){return this.duration+en(this.options.delay??0)}get time(){return en(this.currentTime)}set time(r){this.state==="finished"&&this.updateFinished(),r=Ft(r),this.currentTime=r,this.startTime===null||this.holdTime!==null||this.playbackSpeed===0?this.holdTime=r:this.driver&&(this.startTime=this.driver.now()-r/this.playbackSpeed),this.driver?this.driver.start(!1):(this.startTime=0,this.state="paused",this.holdTime=r,this.tick(r))}getGeneratorVelocity(){return Tm(this.generator,this.currentTime,this.options.velocity)}get speed(){return this.playbackSpeed}set speed(r){const s=this.playbackSpeed!==r;s&&this.driver&&this.updateTime(Ze.now()),this.playbackSpeed=r,s&&this.driver&&(this.time=en(this.currentTime))}play(){var l,d;if(this.isStopped)return;const{driver:r=gu,startTime:s}=this.options;this.driver||(this.driver=r(f=>this.tick(f))),(d=(l=this.options).onPlay)==null||d.call(l);const a=this.driver.now();this.state==="finished"?(this.updateFinished(),this.startTime=a):this.holdTime!==null?this.startTime=a-this.holdTime/(this.playbackSpeed||1):this.startTime||(this.startTime=s??(this.pendingStartTime=a)),this.state==="finished"&&this.speed<0&&(this.startTime+=this.calculatedDuration),this.holdTime=null,this.state="running",this.driver.start()}pause(){this.state="paused",this.updateTime(Ze.now()),this.holdTime=this.currentTime}complete(){this.state!=="running"&&this.play(),this.state="finished",this.holdTime=null}finish(){var r,s;this.notifyFinished(),this.teardown(),this.state="finished",(s=(r=this.options).onComplete)==null||s.call(r)}cancel(){var r,s;this.holdTime=null,this.startTime=0,this.tick(0),this.teardown(),(s=(r=this.options).onCancel)==null||s.call(r)}teardown(){var r;this.state="idle",(r=this.driver)==null||r.stop(),this.driver=void 0,this.startTime=this.holdTime=null}sample(r){return this.startTime=0,this.tick(r,!0)}attachTimeline(r){var s;return this.options.allowFlatten&&(this.options.type="keyframes",this.options.ease="linear",this.initAnimation()),(s=this.driver)==null||s.stop(),r.observe(this)}}const a1=new Set(["brightness","contrast","saturate","opacity"]);function l1(n){const[r,s]=n.slice(0,-1).split("(");if(r==="drop-shadow")return n;const[a]=s.match(du)||[];if(!a)return n;const l=s.replace(a,"");let d=a1.has(r)?1:0;return a!==s&&(d*=100),r+"("+d+l+")"}const c1=/\b([a-z-]*)\(.*?\)/gu,Pc={...jn,getAnimatableNone:n=>{const r=n.match(c1);return r?r.map(l1).join(" "):n}},Lc={...jn,getAnimatableNone:n=>{const r=jn.parse(n);return jn.createTransformer(n)(r.map(a=>typeof a=="number"?0:typeof a=="object"?{...a,alpha:1}:a))}},Bp={...Si,transform:Math.round},Mm={rotate:Vn,pathRotation:Vn,rotateX:Vn,rotateY:Vn,rotateZ:Vn,scale:Fo,scaleX:Fo,scaleY:Fo,scaleZ:Fo,skew:Vn,skewX:Vn,skewY:Vn,distance:Ae,translateX:Ae,translateY:Ae,translateZ:Ae,x:Ae,y:Ae,z:Ae,perspective:Ae,transformPerspective:Ae,opacity:ms,originX:Rp,originY:Rp,originZ:Ae},Fn={borderWidth:Ae,borderTopWidth:Ae,borderRightWidth:Ae,borderBottomWidth:Ae,borderLeftWidth:Ae,borderRadius:Ae,borderTopLeftRadius:Ae,borderTopRightRadius:Ae,borderBottomRightRadius:Ae,borderBottomLeftRadius:Ae,width:Ae,maxWidth:Ae,height:Ae,maxHeight:Ae,top:Ae,right:Ae,bottom:Ae,left:Ae,inset:Ae,insetBlock:Ae,insetBlockStart:Ae,insetBlockEnd:Ae,insetInline:Ae,insetInlineStart:Ae,insetInlineEnd:Ae,padding:Ae,paddingTop:Ae,paddingRight:Ae,paddingBottom:Ae,paddingLeft:Ae,paddingBlock:Ae,paddingBlockStart:Ae,paddingBlockEnd:Ae,paddingInline:Ae,paddingInlineStart:Ae,paddingInlineEnd:Ae,margin:Ae,marginTop:Ae,marginRight:Ae,marginBottom:Ae,marginLeft:Ae,marginBlock:Ae,marginBlockStart:Ae,marginBlockEnd:Ae,marginInline:Ae,marginInlineStart:Ae,marginInlineEnd:Ae,fontSize:Ae,backgroundPositionX:Ae,backgroundPositionY:Ae,...Mm,zIndex:Bp,fillOpacity:ms,strokeOpacity:ms,numOctaves:Bp},u1={...Fn,color:ht,backgroundColor:ht,outlineColor:ht,fill:ht,stroke:ht,borderColor:ht,borderTopColor:ht,borderRightColor:ht,borderBottomColor:ht,borderLeftColor:ht,filter:Pc,WebkitFilter:Pc,mask:Lc,WebkitMask:Lc},Rm=n=>u1[n],d1=new Set([Pc,Lc]);let _p,Up,cc;function wu(n,r){if(n===_p&&r===Up)return cc;let s=Rm(n);return d1.has(s)||(s=jn),cc=s.getAnimatableNone?s.getAnimatableNone(r):void 0,_p=n,Up=r,cc}function f1(n){for(let r=1;r<n.length;r++)n[r]??(n[r]=n[r-1])}const Tr=n=>n*180/Math.PI,Oc=n=>{const r=Tr(Math.atan2(n[1],n[0]));return Dc(r)},p1={x:4,y:5,translateX:4,translateY:5,scaleX:0,scaleY:3,scaleZ:()=>1,scale:n=>(Math.abs(n[0])+Math.abs(n[3]))/2,rotate:Oc,rotateZ:Oc,skewX:n=>Tr(Math.atan(n[1])),skewY:n=>Tr(Math.atan(n[2])),skew:n=>(Math.abs(n[1])+Math.abs(n[2]))/2},Dc=n=>(n=n%360,n<0&&(n+=360),n),Wp=Oc,qp=n=>Math.hypot(n[0],n[1]),Gp=n=>Math.hypot(n[4],n[5]),h1={x:12,y:13,z:14,translateX:12,translateY:13,translateZ:14,scaleX:qp,scaleY:Gp,scaleZ:n=>Math.hypot(n[8],n[9],n[10]),scale:n=>(qp(n)+Gp(n))/2,rotateX:n=>Dc(Tr(Math.atan2(n[6],n[5]))),rotateY:n=>Dc(Tr(Math.atan2(-n[2],n[0]))),rotateZ:Wp,rotate:Wp,skewX:n=>Tr(Math.atan(n[4])),skewY:n=>Tr(Math.atan(n[1])),skew:n=>(Math.abs(n[1])+Math.abs(n[4]))/2};function xs(n){return n.includes("scale")?1:0}function ku(n,r){if(!n||n==="none")return xs(r);const s=n.match(/^matrix(3d)?\(([-\d.e\s,]+)\)$/u);if(!s)return xs(r);const a=(s[1]?h1:p1)[r],l=s[2].split(",").map(d=>parseFloat(d));return typeof a=="function"?a(l):l[a]}const Im=(n,r)=>{const{transform:s="none"}=getComputedStyle(n);return ku(s,r)},pn=["transformPerspective","x","y","z","translateX","translateY","translateZ","scale","scaleX","scaleY","scaleZ","rotate","rotateX","rotateY","rotateZ","skew","skewX","skewY"],Wt=new Set([...pn,"pathRotation"]),Hp=n=>n===Si||n===Ae,m1=new Set(["x","y","z"]),g1=pn.filter(n=>!m1.has(n));function v1(n){const r=[];return g1.forEach(s=>{const a=n.getValue(s);if(a!==void 0){const l=a.get(),d=s.startsWith("scale")?1:0;if(l===d)return;r.push([s,l]),a.set(d)}}),r}const y1=new Set(["bottom","right"]);function Yp(n,r,s,a,l,d){const f=parseFloat(n);if(!isNaN(f))return f;const{min:h,max:g}=r()[s],v=g-h;return d==="border-box"?v:v-parseFloat(a)-parseFloat(l)}const Kp=({transform:n})=>ku(n,"x"),Xp=({transform:n})=>ku(n,"y"),uc={width:({width:n,paddingLeft:r="0",paddingRight:s="0",boxSizing:a},l)=>Yp(n,l,"x",r,s,a),height:({height:n,paddingTop:r="0",paddingBottom:s="0",boxSizing:a},l)=>Yp(n,l,"y",r,s,a),top:({top:n})=>parseFloat(n),left:({left:n})=>parseFloat(n),bottom:({top:n},r)=>{const{y:s}=r();return parseFloat(n)+(s.max-s.min)},right:({left:n},r)=>{const{x:s}=r();return parseFloat(n)+(s.max-s.min)},x:Kp,y:Xp,translateX:Kp,translateY:Xp},Ar=new Set;let Vc=!1,Fc=!1,zc=!1;function Pm(){if(Fc){const n=[],r=new Set,s=new Set;Ar.forEach(l=>{l.needsMeasurement&&(n.push(l),r.add(l.element),y1.has(l.name)&&s.add(l.element))});const a=new Map;s.forEach(l=>{const d=v1(l);d.length&&(a.set(l,d),l.render())}),n.forEach(l=>l.measureInitialState()),r.forEach(l=>{l.render();const d=a.get(l);d&&d.forEach(([f,h])=>{var g;(g=l.getValue(f))==null||g.set(h)})}),n.forEach(l=>l.measureEndState()),n.forEach(l=>{l.suspendedScrollY!==void 0&&window.scrollTo(0,l.suspendedScrollY)})}Fc=!1,Vc=!1,Ar.forEach(n=>n.complete(zc)),Ar.clear()}function Lm(){Ar.forEach(n=>{n.readKeyframes(),n.needsMeasurement&&(Fc=!0)})}function x1(){zc=!0,Lm(),Pm(),zc=!1}function w1(n,r,s){if(typeof n=="string"){if(tu(n)||ru(n))return parseFloat(n);if(!jn.test(n)&&jn.test(s))return wu(r,s)}return n??void 0}class bu{constructor(r,s,a,l,d,f=!1){this.state="pending",this.isAsync=!1,this.needsMeasurement=!1,this.unresolvedKeyframes=[...r],this.onComplete=s,this.name=a,this.motionValue=l,this.element=d,this.isAsync=f}scheduleResolve(){this.state="scheduled",this.isAsync?(Ar.add(this),Vc||(Vc=!0,dt.read(Lm),dt.resolveKeyframes(Pm))):(this.readKeyframes(),this.complete())}readKeyframes(){const{unresolvedKeyframes:r,name:s,element:a,motionValue:l}=this;if(r[0]===null){const d=l==null?void 0:l.get(),f=r[r.length-1];if(d!==void 0)r[0]=d;else if(a&&s){const h=w1(a.readValue(s,f),s,f);h!==void 0&&(r[0]=h)}r[0]===void 0&&(r[0]=f),l&&d===void 0&&l.set(r[0])}f1(r)}setFinalKeyframe(){}measureInitialState(){}renderEndStyles(){}measureEndState(){}complete(r=!1){this.state="complete",this.onComplete(this.unresolvedKeyframes,this.finalKeyframe,r),Ar.delete(this)}cancel(){this.state==="scheduled"&&(Ar.delete(this),this.state="pending")}resume(){this.state==="pending"&&this.scheduleResolve()}}const js=n=>n.startsWith("--");function Om(n,r,s){js(r)?n.style.setProperty(r,s):n.style[r]=s}const k1={};function Dm(n,r){const s=ny(n);return()=>k1[r]??s()}const b1=Dm(()=>window.ScrollTimeline!==void 0,"scrollTimeline"),Su=Dm(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch{return!1}return!0},"linearEasing"),di=([n,r,s,a])=>`cubic-bezier(${n}, ${r}, ${s}, ${a})`,Bc={linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:di([0,.65,.55,1]),circOut:di([.55,0,1,.45]),backIn:di([.31,.01,.66,-.59]),backOut:di([.33,1.53,.69,.99])};function Vm(n,r){if(n)return typeof n=="function"?Su()?xm(n,r):"ease-out":cu(n)?di(n):Array.isArray(n)?n.map(s=>Vm(s,r)||Bc.easeOut):Bc[n]}function S1(n,r,s,{delay:a=0,duration:l=300,repeat:d=0,repeatType:f="loop",ease:h="easeOut",times:g}={},v=void 0){const y={[r]:s};g&&(y.offset=g);const w=Vm(h,l);Array.isArray(w)&&(y.easing=w);const b={delay:a,duration:l,easing:Array.isArray(w)?"linear":w,fill:"both",iterations:d+1,direction:f==="reverse"?"alternate":"normal"};return v&&(b.pseudoElement=v),n.animate(y,b)}function Cu(n){return typeof n=="function"&&"applyToOptions"in n}function C1({type:n,...r}){return Cu(n)&&Su()?n.applyToOptions(r):(r.duration??(r.duration=300),r.ease??(r.ease="easeOut"),r)}class Fm extends ca{constructor(r){if(super(),this.finishedTime=null,this.isStopped=!1,this.manualStartTime=null,!r)return;const{element:s,name:a,keyframes:l,pseudoElement:d,allowFlatten:f=!1,finalKeyframe:h,onComplete:g}=r;this.isPseudoElement=!!d,this.allowFlatten=f,this.options=r;const v=C1(r);this.animation=S1(s,a,l,v,d),v.autoplay===!1&&this.animation.pause(),this.animation.onfinish=this.onFinish=()=>{var y;if(this.animation.onfinish=null,this.finishedTime=this.time,!d){const w=vs(l,this.options,h,this.speed);(y=this.updateMotionValue)==null||y.call(this,w),Om(s,a,w),this.animation.cancel()}g==null||g(),this.notifyFinished()},Nm(this,r,v)}play(){this.isStopped||(this.manualStartTime=null,this.animation.onfinish=this.onFinish,this.animation.play(),this.state==="finished"&&this.updateFinished())}pause(){this.animation.pause()}complete(){var r,s;this.isStopped||(this.animation.onfinish=this.onFinish),(s=(r=this.animation).finish)==null||s.call(r)}cancel(){this.animation.onfinish=null;try{this.animation.cancel()}catch{}}stop(){this.isStopped||(this.isStopped=!0,!(this.state==="idle"||this.finishedTime!==null)&&(this.updateMotionValue?this.updateMotionValue():this.commitStyles(),this.isPseudoElement||this.cancel()))}commitStyles(){var s,a,l;const r=(s=this.options)==null?void 0:s.element;!this.isPseudoElement&&(r!=null&&r.isConnected)&&((l=(a=this.animation).commitStyles)==null||l.call(a))}get duration(){var s,a;const r=((a=(s=this.animation.effect)==null?void 0:s.getComputedTiming)==null?void 0:a.call(s).duration)||0;return en(Number(r))}get iterationDuration(){const{delay:r=0}=this.options||{};return this.duration+en(r)}get time(){return en(Number(this.animation.currentTime)||0)}set time(r){const s=this.finishedTime!==null;this.manualStartTime=null,this.finishedTime=null,this.animation.currentTime=Ft(r),s&&(this.animation.pause(),this.updateFinished())}get speed(){return this.animation.playbackRate}set speed(r){r<0&&(this.finishedTime=null),this.animation.playbackRate=r}get state(){return this.finishedTime!==null?"finished":this.animation.playState}get startTime(){return this.manualStartTime??Number(this.animation.startTime)}set startTime(r){this.manualStartTime=this.animation.startTime=r}attachTimeline({timeline:r,onAttach:s,observe:a}){var l;return this.allowFlatten&&((l=this.animation.effect)==null||l.updateTiming({easing:"linear"})),this.animation.onfinish=this.onFinish=null,r&&b1()?(this.animation.timeline=r,s==null||s(this.animation),Ss):a(this)}}const zm={anticipate:am,backInOut:om,circInOut:lm};function E1(n){return n in zm}function j1(n){typeof n.ease=="string"&&E1(n.ease)&&(n.ease=zm[n.ease])}const $o=10;class T1 extends Fm{constructor(r){j1(r),Am(r),super(r),r.startTime!==void 0&&r.autoplay!==!1&&(this.startTime=r.startTime),this.options=r}elapsed(){return this.state==="running"?(Ze.now()-this.startTime)*this.speed:this.time*1e3}sample(r){if(!this.sampler){const{motionValue:s,onUpdate:a,onComplete:l,onPlay:d,onStop:f,element:h,...g}=this.options;this.sampler=new wi({...g,autoplay:!1}),this.sampler.stop()}return this.sampler.sample(Math.max(0,r)).value}liveValue(){const{state:r}=this;if(r==="running"||r==="paused")return this.sample(this.elapsed())}updateMotionValue(r){const{motionValue:s,element:a,name:l}=this.options;if(!s)return;if(r!==void 0){s.set(r);return}const{speed:d}=this,f=this.elapsed(),h=this.state==="running"&&d?Ir(0,$o,f):0,g=this.sample(f);a&&l&&Om(a,l,g),s.setWithVelocity(this.sample(f-h*Math.sign(d)),g,h/Math.abs(d||1))}}const Qp=(n,r)=>r==="zIndex"?!1:!!(typeof n=="number"||Array.isArray(n)||typeof n=="string"&&(jn.test(n)||n==="0")&&!n.startsWith("url("));function A1(n){const r=n[0];if(n.length===1)return!0;for(let s=0;s<n.length;s++)if(n[s]!==r)return!0}function N1(n,r,s,a){const l=n[0];if(l===null)return!1;if(r==="display"||r==="visibility")return!0;const d=n[n.length-1],f=Qp(l,r),h=Qp(d,r);return!f||!h?!1:A1(n)||(s==="spring"||Cu(s))&&a}function _c(n){n.duration=0,n.type="keyframes"}const Uc=new Set(["opacity","clipPath","filter","transform"]),M1=/^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;function R1(n){for(let r=0;r<n.length;r++)if(typeof n[r]=="string"&&M1.test(n[r]))return!0;return!1}const Bm=({mixer:n,keyframes:r})=>n&&typeof r[0]!="number"&&r.some((s,a)=>a&&n(r[a-1],s)),Zp=new Set(["color","backgroundColor","outlineColor","fill","stroke","borderColor","borderTopColor","borderRightColor","borderBottomColor","borderLeftColor"]),_m=()=>!fn.useManualTiming&&Object.hasOwnProperty.call(Element.prototype,"animate");function I1(n){var w;const{motionValue:r,name:s,repeatDelay:a,repeatType:l,damping:d,type:f,keyframes:h}=n;if(!s||!(Uc.has(s)||Zp.has(s)))return!1;const g=(w=r==null?void 0:r.owner)==null?void 0:w.current;if(!(g instanceof HTMLElement)&&!(g instanceof SVGElement))return!1;const{onUpdate:v,transformTemplate:y}=r.owner.getProps();return _m()&&(Uc.has(s)||Zp.has(s)&&R1(h))&&(s!=="transform"||!y)&&!v&&!a&&l!=="mirror"&&d!==0&&f!=="inertia"&&!Bm(n)}const Mr=(n,r)=>r&&typeof n=="number"?r.transform(n):n,P1={x:"translateX",y:"translateY",z:"translateZ",transformPerspective:"perspective"},L1=pn.length,Jp={},ws=(n,r,s=Mr(r,Mm[n]))=>(Jp[n]||(Jp[n]=(P1[n]||n)+"("))+s+")",ea=(n,r)=>(typeof r=="number"?r:parseFloat(r))===(n.startsWith("scale")?1:0);function O1(n,r,s){let a="";for(let d=0;d<L1;d++){const f=pn[d],h=n[f];if(h===void 0)continue;const g=s&&(r[f]=Mr(h,Fn[f]));ea(f,h)||(a+=ws(f,h,g||void 0)+" ")}const l=n.pathRotation;return l&&(a+=ws("rotate",l)),a=a.trim(),s?s(r,a):a||"none"}const ki=new WeakMap,D1=200,Um=.001,V1=.1,F1=.001,z1=100,$p=100,B1=new Set(["linear","easeIn","easeOut","easeInOut"]),_1=n=>B1.has(n),eh=new WeakMap,U1=(n,r)=>{let s=eh.get(n);return(s==null?void 0:s[0])!==r&&(s=[r,"linear("+xi(Array(r+1)).map(a=>ys(n(a))+" "+ys(a*100)+"%")+")"],eh.set(n,s)),s[1]},th=(n,r)=>Math.min(D1,Math.max(2,Math.ceil((r-n)/$o))),fs=(n,r)=>Math.abs(n-r)<=Um,dc=(n,r)=>n-r,nh=(n,r,s)=>xi(Array(s+1)).map(a=>Pr(n,r,a)),Ho=n=>n.motionValue.owner,ta=n=>ki.get(n),rh=({state:n})=>n==="idle"||n==="finished",fi=(n,r)=>{var s;return n.latestValues?n.latestValues[r]:(s=n.getValue(r))==null?void 0:s.get()},W1=({name:n,motionValue:r})=>{var s;return n&&pn.includes(n)&&((s=r==null?void 0:r.owner)==null?void 0:s.current)instanceof HTMLElement&&_m()&&Su()};function q1(n){var l;const r=Ho(n),{onUpdate:s,transformTemplate:a}=r.getProps();return!n.isHandoff&&!s&&!n.hasOnUpdate&&!a&&n.type!=="inertia"&&(fi(r,"transform")||"none")==="none"&&!fi(r,"pathRotation")&&!((l=r.projection)!=null&&l.isProjecting())&&!Bm(n)}class G1{constructor(r,s,a,l){this.element=r,this.update=s,this.makeDriver=a,this.animation=l}get js(){return this.driver||(this.driver=this.makeDriver(this.update))}now(){return this.driver||this.makeDriver!==gu?this.js.now():Tn.isProcessing?Tn.timestamp:Ze.now()}start(r=!0){const s=ta(this.element);!s||s.isJS?this.js.start(r):s.schedule(!1,!r)}stopJS(){var r;(r=this.driver)==null||r.stop()}stop(){this.stopJS();const r=ta(this.element);r&&!r.isFinishing&&r.release(this.animation)}}let ih;class H1 extends wi{constructor(r){const s=Ho(r).current,{driver:a=gu}=r;let l;const d=q1(r);r.driver=g=>new G1(s,g,a,l),super(r),l=this;const f=this.driver;f&&(f.animation=this),this.canAccelerate=d;const{stop:h}=this;this.stop=()=>{this.isAccelerated()&&this.sync(),h()}}offsets(){const{keyframes:r,times:s}=this.options;return s||(this.offsetsOf!==r&&(this.offsetsOf=r,this.cachedOffsets=xi(r)),this.cachedOffsets)}get group(){return ta(Ho(this.options).current)}get js(){var r;return(r=this.driver)==null?void 0:r.js}stopJS(){var r;(r=this.driver)==null||r.stopJS()}get name(){return this.options.name}timing(){const{startTime:r,speed:s,totalDuration:a}=this,{delay:l=0,repeatType:d}=this.options;return this.holdTime!==null?[1/0,0]:a===1/0?[r+l/s,this.resolvedDuration*(d==="loop"?1:2)/s||1]:[r+(l+a)/s,0]}isAccelerated(){const{group:r,state:s}=this;return(r==null?void 0:r.tracks.has(this))&&!r.isJS&&this.canAccelerate&&(s==="running"||s==="paused")}liveValue(){return this.isAccelerated()?this.sampleAt(Ze.now()):void 0}tween(){const{keyframes:r,type:s,repeat:a,delay:l=0}=this.options;let d=-1;if(a||s!==fr||this.holdTime!==null)return;for(let v=1;v<r.length;v++)if(r[v]!==r[v-1]){if(d>=0)return;d=v-1}let{ease:f}=this.options;lu(f)&&(f=f[d]);const h=this.offsets(),g=v=>this.startTime+(l+h[v]*this.totalDuration)/this.speed;if(d>=0){const v=cu(f)?di(f):_1(f)?Bc[f]:Ac(f);return[g(d),g(d+1),typeof v=="string"||fs(v(0),0)&&fs(v(1),1)?v:void 0]}}boundaries(r,s){const{startTime:a,speed:l,resolvedDuration:d,options:f}=this,{delay:h=0,repeat:g=0,repeatDelay:v=0,repeatType:y,type:w}=f,b=(w||fr)===fr?this.offsets():[0,1],R=a+h/l,C=[];if(this.holdTime!==null||!(d>0))return C;for(let A=Math.max(0,Math.floor((r-R)*l/d));A<=g;A++){const T=R+A*d/l;if(T>s)break;for(const _ of b){const G=T+(A%2&&y&&y!=="loop"?1-_:_)*(d-v)/l;G>r&&G<s&&C.push(G)}}return C}numberAt(r){return parseFloat(this.sampleAt(r,!0))}sync(){const r=Ze.now(),s=this.sampleAt(r,!0);this.options.motionValue.setWithVelocity(this.holdTime===null?this.sampleAt(r-$o,!0):s,s,$o)}play(){this.isStopped||((this.group||K1(Ho(this.options))).tracks.add(this),super.play())}pause(){super.pause(),this.isAccelerated()&&this.group.schedule(!1)}complete(){super.complete();const{group:r}=this;r&&!r.isJS&&this.tick(Ze.now())}get time(){return this.isAccelerated()?en(Ir(0,this.totalDuration,this.at(Ze.now())-(this.options.delay||0))):super.time}set time(r){(ih??(ih=Object.getOwnPropertyDescriptor(wi.prototype,"time").set)).call(this,r)}attachTimeline(r){var s;return this.canAccelerate=!1,(s=this.group)==null||s.demote(!0),super.attachTimeline(r)}}let ls;const Y1=n=>{ls||queueMicrotask(()=>{const r=ls;ls=void 0,r.forEach(s=>s())}),(ls||(ls=[])).push(n)};function K1(n){const r=n.current,s=new Set,a=new Map;let l={},d=[],f=new Map,h=[],g=!1,v=!1,y=!1,w=!1,b=-1/0,R,C=1/0,A;const T=N=>{for(const x of s)if(x.name===N)return!0},_=(N,x)=>{const E={};for(const z of N===void 0?pn:d){const L=a.get(z),Z=N===void 0?fi(n,z):L?L.sampleAt(x>N&&!L.timing()[1]?x:N):l[z];Z!==void 0&&(E[z]=Z)}return E},G=(N,x)=>{let E="";for(const z in N){const L=N[z];(!x||!ea(z,L))&&(E+=ws(z,L)+" ")}return(x?E.trim():E)||"none"},W=(N,x)=>G(_(N,x)),Y=(N=_())=>{r.style.transform=G(N,!0)},se=N=>{N.onfinish=N.oncancel=null,N.cancel()},X=(N=!0)=>{clearTimeout(R),C=1/0,A=void 0,N&&Y(),h.forEach(({animation:x})=>se(x)),h=[]},V=(N,x)=>new Animation(new KeyframeEffect(r,N,x)),D=(N,x,E=1/0)=>{const z={animation:N,offset:x,end:E};N.startTime=Ze.now()+x,E<1/0&&(N.onfinish=()=>{z.isDone=!0,h.some(L=>L.end===1/0)&&(se(N),h=h.filter(L=>L!==z)),H.schedule(!1)}),N.oncancel=()=>h.includes(z)&&H.demote(),h.push(z)},te=(N,x,E)=>{const z=(Z,q)=>Math.abs(N(q)-N(Z)),L=z(x,E);for(;E-x>.01;){const Z=(x+E)/2;z(x,Z)>z(Z,E)?E=Z:x=Z}return z(x,E)>L/2?[x,E]:[]},ae=(N,x,E,z)=>{const L=th(x,E);if(z.length*4>L)return;let Z;for(const ie of N){const ne=ie.numberAt(x),ye=(ie.numberAt((x+E)/2)-ne)/(ie.numberAt(E)-ne);if(ye===ye){if(Z===void 0)Z=ye;else if(!fs(ye,Z))return}}const q=nh(x,E,L).concat(z).sort(dc),Q=ie=>hs(x,E,ie);let F,I;for(const ie of N){const ne=ie.numberAt(x),ye=q.map(Le=>ie.numberAt(Le)-ne),$=ye[ye.length-1],xe=ye.some(Le=>Math.abs(Le)*Um>Math.abs($))?0:$,Oe=ye.map(Le=>xe?Le/xe:Le);if(xe&&!F)F=Oe,I=Le=>(ie.numberAt(Le)-ne)/xe;else if(Oe.some((Le,We)=>!fs(Le,xe&&F[We])))return}if(!F||F.every((ie,ne)=>fs(ie,Q(q[ne]))))return"linear";const J=[],fe=(ie,ne=I(ie))=>J.push(ys(ne)+" "+ys(Q(ie)*100)+"%");return F.forEach((ie,ne)=>{ne&&Math.abs(ie-F[ne-1])>.2&&te(I,q[ne-1],q[ne]).forEach(ye=>fe(ye)),fe(q[ne],ie)}),"linear("+J+")"},ge=(N,x,E,z)=>{const L=[x],Z=[];let q=E,Q=x;for(const ie of N){const ne=ie.tween();if((ne==null?void 0:ne[2])!=="linear"){const[ye,$]=ie.timing(),[xe,Oe]=ne||[x,$?E:ye];q=Math.min(q,xe),Q=Math.max(Q,Oe),Z.push(ie)}}q=Math.max(x,q),Q=Math.min(E,Q);const F=(ie,ne)=>Z.every(ye=>!(Math.abs(ye.numberAt((ie+ne)/2)-(ye.numberAt(ie)+ye.numberAt(ne))/2)>(ye.name.startsWith("scale")?F1:V1))),I=(ie,ne,ye)=>{if(ne-ie<1||F(ie,ne))L.push(ne);else if(ye<4)I(ie,(ie+ne)/2,ye+1),I((ie+ne)/2,ne,ye+1);else{for(const $ of N)L.push(...te(xe=>$.numberAt(xe),ie,ne));L.push(ne)}},J=Q>q?nh(q,Q,Math.ceil((Q-q)/100)):[];J.push(E);for(const ie of z)J.push(ie,Math.min(ie+.01,E));let fe=x;for(const ie of J.sort(dc))ie>fe&&I(fe,ie,0),fe=ie;return L.sort(dc)},me=N=>{let x;for(const E of N){const z=E.tween();if(!z||x&&(Math.abs(z[0]-x[0])>1||Math.abs(z[1]-x[1])>1))return;x=[z[0],z[1],!x||z[2]===x[2]?z[2]:void 0]}return x},he=(N,x,E,z,L={fill:"both"},Z)=>{const q=z?[]:N.flatMap(fe=>fe.boundaries(x,E)),Q=z||ae(N,x,E,q),F=Q?[x,E]:ge(N,x,E,q),I=F.map(fe=>W(fe,Z));let J={transform:I};return Q||(J.offset=F.map(fe=>hs(x,E,fe))),I.every(fe=>fe===I[0])&&(Y(_(x,Z)),J=null),V(J,{...L,duration:E-x,easing:Q||"linear"})},pe=N=>{const x=Ze.now()+N;x<C&&(clearTimeout(R),C=x,R=setTimeout(()=>{C=1/0,H.schedule(!1)},N))},Pe=N=>{let x=N,E=0,z=0;const L=[],Z=[],q=new Set;a.clear(),f=new Map;for(const F of s){a.set(F.name,F);const[I,J]=F.timing(),fe=I===1/0;if(f.set(F,[F.at(N),F.speed,fe]),!fe){if(F.speed<0)return;if(J){if(E){const ie=(I-z)/J;if(Math.abs(J-E)>1||Math.abs(ie-Math.round(ie))*E>1)return}else E=J,z=I;Z.push(F)}else q.add(I);L.push(F),x=Math.max(x,I)}}l={},d=pn.filter(F=>{if(a.has(F))return!0;const I=l[F]=fi(n,F);return I!==void 0&&!ea(F,I)}),X(!1);const Q=!E&&me(L);try{if(x>N){let F;if(Q&&Q[1]>N){const[I,J,fe]=Q;if(I-N>$p)return L.forEach(ie=>ie.sync()),pe(A=I-N-$p),!0;F=typeof fe=="string"?fe:fe?U1(fe,th(I,J)):ae(L,I,J,[]),F&&D(he(L,I,J,F,{fill:"both",endDelay:x-J}),I-N,x-I)}F||D(he(L,N,x),0,x-N),q.forEach(I=>I<x-1&&D(V(null,{duration:I-N}),0,I-N))}if(E){const F=z+Math.floor((x-z)/E)*E;D(he(Z,F,F+E,void 0,{iterations:1/0,iterationStart:(x-F)/E,fill:"forwards"},x),x-N)}}catch{return}return h.length||X(),!0},je=(N,x)=>{let E,z=0;for(const L of s){const Z=f.get(L);if(!Z)return!1;const[q,Q,F]=Z,I=L.at(N),J=L.timing()[0]===1/0;if(F){if(J&&(I===q||!h.length))continue;return!1}const fe=(I-q)/Q,ie=J?0:L.speed/Q;if(E===void 0)E=fe,z=ie;else if(Math.abs(fe-E)>1||ie!==z)return!1}if(E===void 0)return!0;if(!h.length){if(A===void 0||x&&z)return!1;if(z){const L=(A-E)/z;if(L<1)return!1;pe(L)}return!0}for(const{offset:L,end:Z,isDone:q}of h){const Q=E-L;if(Z<1/0&&(q?Q<Z-1:Q<0&&(x||L<=0)||Q>=Z))return!1}for(const{animation:L,offset:Z,isDone:q}of h){if(q)continue;const Q=E-Z;z&&L.updatePlaybackRate&&L.playState==="running"&&Math.abs(Number(L.currentTime)-Q)<20?L.playbackRate!==z&&L.updatePlaybackRate(z):z?(L.playbackRate!==z&&(L.playbackRate=z),L.startTime=N-Q/z):(L.startTime=null,L.currentTime=Q)}return!0},de=()=>s.size?!1:(y=!0,ta(r)===H&&ki.delete(r),H.isJS||X(),!0),K=()=>{const N=Ze.now();if(H.isJS||(H.isFinishing=!0,s.forEach(z=>{const[L,Z]=z.timing();z.state==="running"&&z.speed>0&&!Z&&L<=N+1&&(z.complete(),l[z.name]=fi(n,z.name),f.has(z)||(g=!0))}),H.isFinishing=!1),v=!1,y||(s.forEach(z=>rh(z)&&s.delete(z)),de()))return;for(const z of s)if(!z.canAccelerate)return H.demote(!0);H.isJS&&(H.isJS=!1,g=!0,s.forEach(z=>z.stopJS()));const x=g,E=w;if(g=w=!1,x||!je(N,E)){if(E){if(N-b<z1)return H.demote();b=N}if(!Pe(N))return H.demote()}else if(A!==void 0&&!E)return;s.forEach(z=>z.timing()[0]===1/0&&z.sync())},H={tracks:s,isJS:!1,isFinishing:!1,schedule(N,x){y||(g||(g=N),w||(w=!!x),v||(v=!0,Tn.isProcessing?dt.render(K,!1,!0):Y1(K)))},release(N){rh(N)&&s.delete(N),de()||H.schedule(!0)},check(){if(!H.isJS){for(const N in l)if(fi(n,N)!==l[N]&&!T(N))return H.schedule(!0,!0)}},demote(N){if(!(H.isJS||y))return s.forEach(x=>{x.isAccelerated()&&x.sync(),N||(x.canAccelerate=!1)}),H.isJS=!0,f=new Map,X(),s.forEach(x=>{var E;return x.state==="running"&&((E=x.js)==null?void 0:E.start())}),!0}};return ki.set(r,H),H}class X1 extends ca{constructor(r){var g;super(),this.stop=()=>{var v,y;this._animation&&(this._animation.stop(),(v=this.stopTimeline)==null||v.call(this)),(y=this.keyframeResolver)==null||y.cancel()},this.createdAt=Ze.now();const{keyframes:s,name:a,motionValue:l,element:d}=r,f=r;f.autoplay??(f.autoplay=!0),f.delay??(f.delay=0),f.type??(f.type="keyframes"),f.repeat??(f.repeat=0),f.repeatDelay??(f.repeatDelay=0),f.repeatType??(f.repeatType="loop");const h=(d==null?void 0:d.KeyframeResolver)||bu;this.keyframeResolver=new h(s,(v,y,w)=>this.onKeyframesResolved(v,y,f,!w),a,l,d),(g=this.keyframeResolver)==null||g.scheduleResolve()}onKeyframesResolved(r,s,a,l){var T,_;this.keyframeResolver=void 0;const{name:d,type:f,velocity:h,delay:g,isHandoff:v,onUpdate:y}=a;this.resolvedAt=Ze.now();const w=N1(r,d,f,h);w||((fn.instantAnimations||!g)&&(y==null||y(vs(r,a,s))),r[0]=r[r.length-1],_c(a),a.repeat=0);const{onComplete:b}=a;a.finalKeyframe=s,a.keyframes=r,a.onComplete=()=>{b==null||b(),this.notifyFinished()};const R=w&&!v&&I1(a),C=!R&&W1(a);l&&(R||C||this.resolvedAt!==this.createdAt)&&(a.startTime??(a.startTime=xu(this.createdAt,this.resolvedAt)));let A;if(R){a.element=(_=(T=a.motionValue)==null?void 0:T.owner)==null?void 0:_.current;try{A=new T1(a)}catch{A=new wi(a)}}else C?A=new H1(a):A=new wi(a);this.pendingTimeline&&(this.stopTimeline=A.attachTimeline(this.pendingTimeline),this.pendingTimeline=void 0),this._animation=A}get finished(){return this._animation?this._animation.finished:super.finished}then(r,s){return this.finished.finally(r).then(()=>{})}liveValue(){var r,s;return(s=(r=this._animation)==null?void 0:r.liveValue)==null?void 0:s.call(r)}get animation(){var r;return this._animation||((r=this.keyframeResolver)==null||r.resume(),x1()),this._animation}get duration(){return this.animation.duration}get iterationDuration(){return this.animation.iterationDuration}get time(){return this.animation.time}set time(r){this.animation.time=r}get speed(){return this.animation.speed}get state(){return this.animation.state}set speed(r){this.animation.speed=r}get startTime(){return this.animation.startTime}attachTimeline(r){return this._animation?this.stopTimeline=this.animation.attachTimeline(r):this.pendingTimeline=r,()=>this.stop()}play(){this.animation.play()}pause(){this.animation.pause()}complete(){this.animation.complete()}cancel(){var r,s;(r=this._animation)==null||r.cancel(),(s=this.keyframeResolver)==null||s.cancel()}}class Q1{constructor(r){this.stop=()=>{for(const s of this.animations)s.stop()},this.animations=r.filter(Boolean)}get finished(){return Promise.all(this.animations.map(r=>r.finished))}getAll(r){return this.animations[0][r]}attachTimeline(r){const s=this.animations.map(a=>a.attachTimeline(r));return()=>{s.forEach((a,l)=>{a&&a(),this.animations[l].stop()})}}get time(){return this.getAll("time")}set time(r){for(const s of this.animations)s.time=r}get speed(){return this.getAll("speed")}set speed(r){for(const s of this.animations)s.speed=r}get state(){return this.getAll("state")}get startTime(){return this.getAll("startTime")}get duration(){return sh(this.animations,"duration")}get iterationDuration(){return sh(this.animations,"iterationDuration")}play(){for(const r of this.animations)r.play()}pause(){for(const r of this.animations)r.pause()}cancel(){for(const r of this.animations)r.cancel()}complete(){for(const r of this.animations)r.complete()}}function sh(n,r){let s=0;for(let a=0;a<n.length;a++){const l=n[a][r];l!==null&&l>s&&(s=l)}return s}class oh extends Q1{then(r,s){return this.finished.finally(r).then(()=>{})}}function Wm(n,r,s,a=0,l=1){const d=Array.from(n).sort((v,y)=>v.sortNodePosition(y)).indexOf(r),f=n.size,h=(f-1)*a;return typeof s=="function"?s(d,f):l===1?d*a:h-d*a}const ah=30,Z1=n=>!isNaN(parseFloat(n)),Yo={current:void 0};class ps{constructor(r,s={}){this.canTrackVelocity=null,this.events={},this.updateAndNotify=a=>{const l=Ze.now();if(this.updatedAt!==l&&this.setPrevFrameValue(),this.prev=this.current,this.setCurrent(a),this.current!==this.prev&&(this.dirty(),this.dependents))for(const d of this.dependents)d.dirty()},this.hasAnimated=!1,this.setCurrent(r),this.owner=s.owner}setCurrent(r){this.current=r,this.updatedAt=Ze.now(),this.canTrackVelocity===null&&r!==void 0&&(this.canTrackVelocity=Z1(this.current))}setPrevFrameValue(r=this.current){this.prevFrameValue=r,this.prevUpdatedAt=this.updatedAt}onChange(r){return this.on("change",r)}on(r,s){var a;return r==="change"?this.onChangeSubscribe(s):((a=this.events)[r]||(a[r]=new Tc)).add(s)}onChangeSubscribe(r){const{events:s}=this;return!s.change&&!this.changeSubscriber?this.changeSubscriber=r:(s.change||(s.change=new Tc,s.change.add(this.changeSubscriber),this.changeSubscriber=void 0),s.change.add(r)),()=>{var a;this.changeSubscriber===r?this.changeSubscriber=void 0:(a=s.change)==null||a.remove(r),this.stopIfUnobserved()}}stopIfUnobserved(){dt.read(()=>{var r;!this.changeSubscriber&&!((r=this.events.change)!=null&&r.getSize())&&this.stop()})}clearListeners(){this.changeSubscriber=void 0;for(const r in this.events)this.events[r].clear()}attach(r,s){this.passiveEffect=r,this.stopPassiveEffect=s}set(r){this.passiveEffect?this.passiveEffect(r,this.updateAndNotify):this.updateAndNotify(r)}setWithVelocity(r,s,a){this.set(s),this.prev=void 0,this.prevFrameValue=r,this.prevUpdatedAt=this.updatedAt-a}jump(r,s=!0){var a;s&&(this.updatedAt=Ze.now(),this.stop()),this.updateAndNotify(r),this.prev=r,this.prevUpdatedAt=this.prevFrameValue=void 0,(a=this.stopPassiveEffect)==null||a.call(this)}dirty(){var a;const{current:r,changeSubscriber:s}=this;s?s(r):(a=this.events.change)==null||a.notify(r)}addDependent(r){(this.dependents||(this.dependents=new Set)).add(r)}removeDependent(r){var s;(s=this.dependents)==null||s.delete(r)}get(){var s,a,l;(s=Yo.current)==null||s.push(this);const r=(l=(a=this.animation)==null?void 0:a.liveValue)==null?void 0:l.call(a);return r===void 0?this.current:r}getCurrent(){return this.current}getPrevious(){return this.prev}getVelocity(){const r=Ze.now();if(!this.canTrackVelocity||this.prevFrameValue===void 0||r-this.updatedAt>ah)return 0;const s=Math.min(this.updatedAt-this.prevUpdatedAt,ah);return rm(parseFloat(this.current)-parseFloat(this.prevFrameValue),s)}start(r){return new Promise(s=>this.run(r,s))}run(r,s){var d;this.stop(),this.hasAnimated=!0;let a=!1,l;l=r(()=>{var f;a=!0,(f=this.events.animationComplete)==null||f.notify(),this.animation===l&&(this.animation=void 0),s==null||s()}),a||(this.animation=l),(d=this.events.animationStart)==null||d.notify()}stop(){var r;this.animation&&(this.animation.stop(),(r=this.events.animationCancel)==null||r.notify()),this.animation=void 0}isAnimating(){return!!this.animation}destroy(){var r,s,a;(r=this.dependents)==null||r.clear(),(s=this.events.destroy)==null||s.notify(),this.clearListeners(),this.stop(),(a=this.stopPassiveEffect)==null||a.call(this)}}function Bn(n,r){return new ps(n,r)}function qm(n,r){if(n!=null&&n.inherit&&r){const{inherit:s,...a}=n;return{...r,...a}}return n}function Gm(n,r){const s=(n==null?void 0:n[r])??(n==null?void 0:n.default)??n;return s!==n?qm(s,n):s}const J1={type:"spring",stiffness:500,damping:25,restSpeed:10},$1=n=>({type:"spring",stiffness:550,damping:n===0?2*Math.sqrt(550):30,restSpeed:10}),ex={type:"keyframes",duration:.8},tx={type:"keyframes",ease:[.25,.1,.35,1],duration:.3},nx=(n,{keyframes:r})=>r.length>2?ex:Wt.has(n)?n.startsWith("scale")?$1(r[1]):J1:tx,rx=new Set(["when","delay","delayChildren","staggerChildren","staggerDirection","repeat","repeatType","repeatDelay","from","elapsed","out","mixer"]);function ix(n){for(const r in n)if(!rx.has(r))return!0;return!1}const Eu=(n,r,s,a={},l,d)=>f=>{const h=Gm(a,n)||{},g=h.delay||a.delay||0;let{elapsed:v=0}=a;v=v-Ft(g);const y={keyframes:Array.isArray(s)?s:[null,s],ease:"easeOut",velocity:r.getVelocity(),...h,delay:-v,onUpdate:b=>{r.set(b),h.onUpdate&&h.onUpdate(b)},onComplete:()=>{f(),h.onComplete&&h.onComplete()},name:n,motionValue:r,element:d?void 0:l,hasOnUpdate:!!h.onUpdate};ix(h)||Object.assign(y,nx(n,y)),y.duration&&(y.duration=Ft(y.duration)),y.repeatDelay&&(y.repeatDelay=Ft(y.repeatDelay)),y.from!==void 0&&(y.keyframes[0]=y.from);let w=!1;if((y.type===!1||y.duration===0&&!y.repeatDelay)&&(_c(y),y.delay===0&&(w=!0)),(fn.instantAnimations||fn.skipAnimations||l!=null&&l.shouldSkipAnimations||h.skipAnimations)&&(w=!0,_c(y),y.delay=0),y.allowFlatten=!h.type&&!h.ease,w&&!d&&r.get()!==void 0){const b=vs(y.keyframes,h);if(b!==void 0){dt.update(()=>{y.onUpdate(b),y.onComplete()});return}}return h.isSync?new wi(y):new X1(y)},sx=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;function ox(n){const r=sx.exec(n);if(!r)return[,];const[,s,a,l]=r;return[`--${s??a}`,l]}function Hm(n,r,s=1){const[a,l]=ox(n);if(!a)return;const d=window.getComputedStyle(r).getPropertyValue(a);if(d){const f=d.trim();return tu(f)?parseFloat(f):f}return uu(l)?Hm(l,r,s+1):l}function ax(n){const r=[{},{}];return n==null||n.values.forEach((s,a)=>{r[0][a]=s.get(),r[1][a]=s.getVelocity()}),r}function Ym(n,r,s,a){const l=d=>typeof d=="function"?d(s!==void 0?s:n.custom,...ax(a)):d;return r=l(r),typeof r=="string"&&(r=n.variants&&n.variants[r]),l(r)}function Nr(n,r,s){return Ym(n.getProps(),r,s,n)}const Km=(n,r)=>{var s;return r==="exit"?(s=n.presenceContext)==null?void 0:s.custom:void 0},ju=new Set(["width","height","top","left","right","bottom",...pn]),lx=n=>Array.isArray(n);function cx(n,r,s){n.hasValue(r)?n.getValue(r).set(s):n.addValue(r,Bn(s))}function ux(n){return lx(n)?n[n.length-1]||0:n}function dx(n,r){const s=Nr(n,r);let{transitionEnd:a={},transition:l={},...d}=s||{};d={...d,...a};for(const f in d){const h=ux(d[f]);cx(n,f,h)}}const st=n=>!!(n&&n.getVelocity);function fx(n){return!!(st(n)&&n.add)}function px(n,r){const s=n.getValue("willChange");if(fx(s))return s.add(r);if(!s&&fn.WillChange){const a=new fn.WillChange("auto");n.addValue("willChange",a),a.add(r)}}const Xm="data-framer-appear-id";function hx(n){return n.props[Xm]}const mx=typeof window<"u";function gx({protectedKeys:n,needsAnimating:r},s){const a=s in n&&!r[s];return r[s]=!1,a}function Qm(n,r,{delay:s=0,transitionOverride:a,type:l}={}){var C,A;let{transition:d,transitionEnd:f,...h}=r;const g=n.getDefaultTransition();d=d?qm(d,g):g;const v=d==null?void 0:d.reduceMotion,y=d==null?void 0:d.skipAnimations;a&&(d=a);const w=[],b=l&&((C=n.animationState)==null?void 0:C.getState()[l]),R=d==null?void 0:d.path;R&&(R.animateValues?R.animateValues(T=>n.getValue(T,n.latestValues[T]??0),h,d,s,w):(A=R.animateVisualElement)==null||A.call(R,n,h,d,s,w));for(const T in h){const _=n.getValue(T,n.latestValues[T]??null),G=h[T];if(G===void 0||b&&gx(b,T))continue;const W={delay:s,...Gm((b==null?void 0:b.out[T])||d||{},T)};y&&(W.skipAnimations=!0);const Y=_.get();if(Y!==void 0&&!_.isAnimating()&&!Array.isArray(G)&&G===Y&&!W.velocity){dt.update(()=>_.set(G));continue}let se=!1;if(mx&&window.MotionHandoffAnimation){const D=hx(n);if(D){const te=window.MotionHandoffAnimation(D,T,dt);te!==null&&(W.startTime=te,se=!0)}}px(n,T);const X=v??n.shouldReduceMotion;_.run(Eu(T,_,G,X&&ju.has(T)?{type:!1}:W,n,se));const V=_.animation;V&&w.push(V)}if(f){const T=()=>dt.update(()=>{f&&dx(n,f)});w.length?Promise.all(w).then(T):T()}return w}function Wc(n,r,s={}){const a=Nr(n,r,Km(n,s.type)),l=s.transitionOverride||((a==null?void 0:a.transition)??(n.getDefaultTransition()||{})),d=()=>Promise.all(a?Qm(n,a,s):[]),f=(g=0)=>{const{variantChildren:v}=n,{delayChildren:y=0,staggerChildren:w,staggerDirection:b}=l,R=[];return v==null||v.forEach(C=>{C.notify("AnimationStart",r),R.push(Wc(C,r,{...s,delay:g+(typeof y=="function"?0:y)+Wm(v,C,y,w,b)}).then(()=>C.notify("AnimationComplete",r)))}),Promise.all(R)},{when:h}=l;return h?h==="beforeChildren"?d().then(()=>f()):f().then(d):Promise.all([d(),f(s.delay)])}function vx(n,r,s={}){return n.notify("AnimationStart",r),(Array.isArray(r)?Promise.all(r.map(l=>Wc(n,l,s))):typeof r=="string"?Wc(n,r,s):Promise.all(Qm(n,Nr(n,r,s.custom),s))).then(()=>{n.notify("AnimationComplete",r)})}const yx={test:n=>n==="auto",parse:n=>n},xx=n=>r=>r.test(n),wx=[Si,Ae,mi,Vn,vy,gy,yx],lh=n=>wx.find(xx(n));function kx(n){return typeof n=="number"?n===0:n!==null?n==="none"||n==="0"||ru(n):!0}const bx=new Set(["auto","none","0"]);function Sx(n,r,s){let a=0,l;for(;a<n.length&&!l;){const d=n[a];typeof d=="string"&&!bx.has(d)&&Sy(d)&&(l=n[a]),a++}if(l&&s)for(const d of r)n[d]!==l&&(n[d]=wu(s,l))}class Zm extends bu{constructor(r,s,a,l,d){super(r,s,a,l,d,!0)}scheduleResolve(){if(this.canReadNow()&&(this.readKeyframes(),!this.needsMeasurement))return this.complete();super.scheduleResolve()}canReadNow(){const{unresolvedKeyframes:r,element:s,motionValue:a}=this,l=r[0]??(a==null?void 0:a.get());if(!(s!=null&&s.current)||l===void 0)return!1;for(let d=0;d<r.length;d++)if(rc(d?r[d]:l))return!1;return!0}readKeyframes(){const{unresolvedKeyframes:r,element:s,name:a}=this;if(!(s!=null&&s.current))return;super.readKeyframes();for(let y=0;y<r.length;y++){let w=r[y];if(typeof w=="string"&&(w=w.trim(),uu(w))){const b=Hm(w,s.current);b!==void 0&&(r[y]=b),y===r.length-1&&(this.finalKeyframe=w)}}if(this.resolveNoneKeyframes(),!ju.has(a)||r.length!==2)return;const[l,d]=r;if(typeof l=="number"&&typeof d=="number")return;const f=lh(l),h=lh(d),g=rc(l),v=rc(d);if(g!==v&&uc[a]){this.needsMeasurement=!0;return}if(f!==h)if(Hp(f)&&Hp(h))for(let y=0;y<r.length;y++){const w=r[y];typeof w=="string"&&(r[y]=parseFloat(w))}else uc[a]&&(this.needsMeasurement=!0)}resolveNoneKeyframes(){const{unresolvedKeyframes:r,name:s}=this,a=[];for(let l=0;l<r.length;l++)(r[l]===null||kx(r[l]))&&a.push(l);a.length&&Sx(r,a,s)}measure(){const{element:r,name:s}=this;return uc[s](window.getComputedStyle(r.current),()=>r.measureViewportBox())}measureInitialState(){var d;const{element:r,unresolvedKeyframes:s,name:a}=this;if(!(r!=null&&r.current))return;a==="height"&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=this.measure(),s[0]=this.measuredOrigin;const l=s[s.length-1];l!==void 0&&((d=this.motionValue)==null||d.jump(l,!1))}measureEndState(){var d;const{element:r,unresolvedKeyframes:s}=this;if(!(r!=null&&r.current))return;(d=this.motionValue)==null||d.jump(this.measuredOrigin,!1);const a=s.length-1,l=s[a];s[a]=this.measure(),l!==null&&this.finalKeyframe===void 0&&(this.finalKeyframe=l),this.resolveNoneKeyframes()}}const Tu=[];function Cx(n){Jm(n),Tu.unshift(n)}function Jm(n){oa(Tu,n)}function Ex(n){return Tu.find(r=>r.test(n))}function $m(n,r,s={},a){const l=[],{velocity:d,path:f}=s,h=s.reduceMotion??(a==null?void 0:a.shouldReduceMotion);f!=null&&f.animateValues&&a&&(r={...r},f.animateValues(n,r,s,0,l));for(const v in r){if(v==="transition"||v==="transitionEnd")continue;const y=r[v];if(y===void 0)continue;const w=n(v),b=w.get();if(b!==void 0&&!w.isAnimating()&&!Array.isArray(y)&&y===b&&!d){dt.update(()=>w.set(y));continue}w.run(Eu(v,w,y,h&&ju.has(v)?{type:!1}:s,a)),w.animation&&l.push(w.animation)}const{transitionEnd:g}=r;if(g){const v=()=>dt.update(()=>{for(const y in g)n(y).set(g[y])});l.length?Promise.all(l).then(v):v()}return l}function e0(n,r,s,a,l){let d,f=!1;const h=$m(g=>{let v=(d==null?void 0:d[g])??n.get(r,g);if(!v){let y;if(!l){const w=s[g];y=jx(w)??n.read(r,g,w)}v=Bn(y,{owner:l}),f?n(r,{[g]:v}):(d||(d={}))[g]=v}return v},s,a,l);return f=!0,d&&n(r,d),h}function jx(n){const r=Array.isArray(n)?n[0]:void 0;return r===null?void 0:r}function gi(n){return nu(n)&&"offsetHeight"in n&&!("ownerSVGElement"in n)}function Au(n){return nu(n)&&"ownerSVGElement"in n}const Cn={};function Tx(n){var r;return(r=Cn.current)==null||r.add(n),n}const t0=n=>Cn.current?Cn.current.bind(n):n;function n0(n,r,s){var a;if(n==null)return[];if(n instanceof EventTarget)return[n];if(typeof n=="string"){const l=r?r.current:((a=Cn.current)==null?void 0:a.root)||document,d=(s==null?void 0:s[n])??l.querySelectorAll(n);return d?Array.from(d):[]}return Array.from(n).filter(l=>l!=null)}class Ax{constructor(r=dt.render){this.step=r,this.values=new Map,this.pending=[],this.numPending=0,this.flush=()=>{const{pending:s,numPending:a}=this;this.numPending=0;for(let l=0;l<a;l++)s[l]()}}set(r,s,a,l){var g;if((g=this.values.get(r))==null||g.onRemove(),l)for(const v of this.values.values())v.value===l&&(a=v.render);const d=()=>a&&this.schedule(a);s.get()!==void 0&&d();const f=s.on("change",d),h=()=>{var v;f(),a&&!l&&this.cancel(a),((v=this.values.get(r))==null?void 0:v.onRemove)===h&&this.values.delete(r)};return this.values.set(r,{value:s,render:l?void 0:a,onRemove:h}),h}get(r){var s;return(s=this.values.get(r))==null?void 0:s.value}release(){const r=new Map;return this.values.forEach((s,a)=>{r.set(a,s.value),s.onRemove()}),this.transformKeys=this.transformValues=void 0,r}schedule(r){const{pending:s,numPending:a}=this;for(let l=0;l<a;l++)if(s[l]===r)return;a||this.step(this.flush),s[this.numPending++]=r}cancel(r){const{pending:s}=this;for(let a=0;a<this.numPending;a++)if(s[a]===r){s[a]=s[--this.numPending];return}}}function Nu(n,{step:r,...s}={}){const a=new WeakMap;return Object.assign((d,f)=>{const h=a.get(d)??new Ax(r);a.set(d,h);const g=[];for(const v in f){const y=f[v],w=n(d,h,v,y);g.push(w)}return()=>{for(const v of g)v()}},s,{get:(d,f)=>{var h;return(h=a.get(d))==null?void 0:h.get(f)},flush:d=>{var f;return(f=a.get(d))==null?void 0:f.flush()},state:d=>a.get(d)})}function Nx(n){var d;let r="";const{transformKeys:s=[],transformValues:a={}}=n;for(let f=0;f<s.length;f++){const h=s[f],g=a[h].getCurrent();g!==void 0&&(ea(h,g)||(r+=(r&&" ")+ws(h,g)))}const l=(d=n.get("pathRotation"))==null?void 0:d.get();return l&&(r+=(r&&" ")+ws("rotate",l)),r||"none"}const r0=new Set(["originX","originY","originZ"]),fc=(n,r)=>{var s;return Mr((s=n.get(r))==null?void 0:s.get(),Fn[r])},Mu=(n,r,s,a)=>{let l,d;if(Wt.has(s)){if(s!=="pathRotation"){const f=r.transformKeys??(r.transformKeys=[]);(r.transformValues??(r.transformValues={}))[s]=a,f.includes(s)||(f.push(s),f.sort((h,g)=>pn.indexOf(h)-pn.indexOf(g)))}r.get("transform")||(!gi(n)&&!r.get("transformBox")&&Mu(n,r,"transformBox",new ps("fill-box")),r.set("transform",new ps("none"),()=>{var f;(f=ki.get(n))==null||f.check(),n.style.transform=Nx(r)})),d=r.get("transform")}else r0.has(s)?(r.get("transformOrigin")||r.set("transformOrigin",new ps(""),()=>{const f=fc(r,"originX")??"50%",h=fc(r,"originY")??"50%",g=fc(r,"originZ")??0;n.style.transformOrigin=`${f} ${h} ${g}`}),d=r.get("transformOrigin")):js(s)?l=()=>{n.style.setProperty(s,a.getCurrent())}:l=()=>{n.style[s]=Mr(a.getCurrent(),Fn[s])};return r.set(s,a,l,d)},Mx=n=>gi(n)||Au(n),i0=(n,r)=>{if(Wt.has(r))return Im(n,r);const s=getComputedStyle(n),a=js(r)?s.getPropertyValue(r):s[r];return typeof a=="string"&&a.trim()||0},Rx=Nu(Mu,{test:Mx,read:i0});function ks(n){return n.replace(/([A-Z])/g,r=>`-${r.toLowerCase()}`)}function Ru(n,r,s){const{style:a,vars:l,transformOrigin:d}=n;let f=!1,h=!1;for(const g in r){const v=r[g];if(Wt.has(g)){f=!0;continue}else if(dm(g)){l[g]=v;continue}else{const y=Mr(v,Fn[g]);g.startsWith("origin")?(h=!0,d[g]=y):a[g]=y}}if(r.transform||(f||s?a.transform=O1(r,n.transform,s):a.transform&&(a.transform="none")),h){const{originX:g="50%",originY:v="50%",originZ:y=0}=d;a.transformOrigin=`${g} ${v} ${y}`}}const Ix={offset:"stroke-dashoffset",array:"stroke-dasharray"},Px={offset:"strokeDashoffset",array:"strokeDasharray"};function Lx(n,r,s=1,a=0,l=!0){n.pathLength=1;const d=l?Ix:Px;n[d.offset]=`${-a}`,n[d.array]=`${r} ${s}`}const Iu=["transform","opacity","clipPath","filter","offsetDistance","offsetPath","offsetRotate","offsetAnchor"];function s0(n,{attrX:r,attrY:s,attrScale:a,pathLength:l,pathSpacing:d=1,pathOffset:f=0,...h},g,v,y){if(Ru(n,h,v),g){n.style.viewBox&&(n.attrs.viewBox=n.style.viewBox);return}n.attrs=n.style,n.style={};const{attrs:w,style:b}=n;for(const R of Iu)w[R]!==void 0&&(b[R]=w[R],delete w[R]);(b.transform||w.transformOrigin)&&(b.transformOrigin=w.transformOrigin??"50% 50%",delete w.transformOrigin),b.transform&&(b.transformBox=(y==null?void 0:y.transformBox)??"fill-box",delete w.transformBox),r!==void 0&&(w.x=r),s!==void 0&&(w.y=s),a!==void 0&&(w.scale=a),l!==void 0&&Lx(w,l,d,f,!1)}function Ox(n,r){if(!(r in n))return!1;const s=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(n),r)||Object.getOwnPropertyDescriptor(n,r);return s&&typeof s.set=="function"}const ch=(n,r,s,a,l=s)=>{const d=Ox(n,l);!d&&(l.startsWith("data")||l.startsWith("aria"))&&(l=ks(l));const f=Fn[s]||Fn[l],h=d?()=>{n[l]=Mr(a.get(),Fn[s])}:()=>{const g=Mr(a.get(),f);g==null?n.removeAttribute(l):n.setAttribute(l,String(g))};return r.set(s,a,h)};function Dx(n,r,s,a){return dt.render(()=>n.setAttribute("pathLength","1")),s==="pathOffset"?r.set(s,a,()=>{const l=a.get();n.setAttribute("stroke-dashoffset",`${-l}`)}):(r.get("stroke-dasharray")||r.set("stroke-dasharray",new ps("1 1"),()=>{var f,h;const l=((f=r.get("pathLength"))==null?void 0:f.get())??1,d=(h=r.get("pathSpacing"))==null?void 0:h.get();n.setAttribute("stroke-dasharray",`${l} ${d??1-Number(l)}`)}),r.set(s,a,void 0,r.get("stroke-dasharray")))}const Vx=(n,r,s,a)=>s.startsWith("path")&&!Wt.has(s)?Dx(n,r,s,a):s.startsWith("attr")?ch(n,r,s,a,o0(s)):s==="d"?r.set(s,a,()=>{var f;const d=(f=a.get())==null?void 0:f.replace(/path\(|["')]/g,"");d===void 0?n.removeAttribute(s):n.setAttribute(s,d)}):(Wt.has(s)||r0.has(s)||js(s)||s in n.style?Mu:ch)(n,r,s,a),Fx=(n,r)=>{var s;return Wt.has(r)?((s=Fn[r])==null?void 0:s.default)||0:js(r)||Iu.includes(r)?i0(n,r)||n.getAttribute(ks(r))||0:(r=o0(r),n.getAttribute(ks(r))??n.getAttribute(r)??void 0)},zx=Nu(Vx,{test:Au,read:Fx});function o0(n){return n.replace(/^attr([A-Z])/,(r,s)=>s.toLowerCase())}function Bx({top:n,left:r,right:s,bottom:a}){return{x:{min:r,max:s},y:{min:n,max:a}}}function _x(n,r){if(!r)return n;const s=r({x:n.left,y:n.top}),a=r({x:n.right,y:n.bottom});return{top:s.y,left:s.x,bottom:a.y,right:a.x}}function a0(n,r){return Bx(_x(n.getBoundingClientRect(),r))}const Ux={},Wx=n=>Au(n)?zx:Rx;class qx{constructor(r,s){this.effect=r,this.current=s,this.KeyframeResolver=Zm}getValue(r){return this.effect.get(this.current,r)}readValue(r,s){return this.effect.read(this.current,r,s)}render(){this.effect.flush(this.current)}measureViewportBox(){return a0(this.current)}getProps(){return Ux}}function Gx(n,r,s,a){var d;if((d=Cn.current)==null||d.track(n),a)return $m(f=>a.getValue(f,null),r,s,a);const l=Wx(n);return e0(l,n,r,s,new qx(l,n))}const Hx=Nu((n,r,s,a)=>r.set(s,a,()=>{n[s]=a.get()}),{test:n=>nu(n),read:(n,r)=>{const s=n[r];return typeof s=="string"||typeof s=="number"?s:void 0}}),{schedule:qc}=ym(queueMicrotask,!1);function l0(n,r,s){const a=st(n)?n:Bn(n);return a.run(Eu("",a,r,s)),a.animation}const Yx={};function Kx(n){return st(n)?n.get():n}const _o=n=>typeof n=="number"?n:parseFloat(n),uh=()=>({min:0,max:0}),c0=()=>({x:uh(),y:uh()});function dh(n,r,s,a={passive:!0}){return n.addEventListener(r,s,a),()=>n.removeEventListener(r,s,a)}const u0=new WeakMap;function ua(n){return n!==null&&typeof n=="object"&&typeof n.start=="function"}function bs(n){return typeof n=="string"||Array.isArray(n)}const da=["animate","whileInView","whileFocus","whileHover","whileTap","whileDrag","whilePinch","exit"],fh=["initial"].concat(da);function fa(n){if(ua(n.animate))return!0;for(let r=0;r<fh.length;r++)if(bs(n[fh[r]]))return!0;return!1}function d0(n){return!!(fa(n)||n.variants)}function Xx(n,r,s){for(const a in r){const l=r[a],d=s[a];if(st(l))n.addValue(a,l);else if(st(d))n.addValue(a,Bn(l,{owner:n}));else if(d!==l)if(n.hasValue(a)){const f=n.getValue(a);f.liveStyle===!0?f.jump(l):f.hasAnimated||f.set(l)}else{const f=n.getStaticValue(a);n.addValue(a,Bn(f!==void 0?f:l,{owner:n}))}}for(const a in s)r[a]===void 0&&n.removeValue(a);return r}const na={current:null},Pu={current:!1},Qx=typeof window<"u";function f0(){if(Pu.current=!0,!!Qx)if(window.matchMedia){const n=window.matchMedia("(prefers-reduced-motion)"),r=()=>na.current=n.matches;n.addEventListener("change",r),r()}else na.current=!1}const ph=["AnimationStart","AnimationComplete","Update","BeforeLayoutMeasure","LayoutMeasure","LayoutAnimationStart","LayoutAnimationComplete"];let ra={};function p0(n){ra=n}function Zx(){return ra}class Jx{scrapeMotionValuesFromProps(r,s,a){return{}}constructor({parent:r,props:s,presenceContext:a,reducedMotionConfig:l,skipAnimations:d,blockInitialAnimation:f,visualState:h},g={}){this.current=null,this.children=new Set,this.isVariantNode=!1,this.isControllingVariants=!1,this.shouldReduceMotion=null,this.shouldSkipAnimations=!1,this.values=new Map,this.KeyframeResolver=bu,this.features={},this.valueSubscriptions=new Map,this.prevMotionValues={},this.hasBeenMounted=!1,this.events={},this.propEventSubscriptions={},this.notifyUpdate=()=>this.notify("Update",this.latestValues),this.render=()=>{this.current&&(this.triggerBuild(),this.renderInstance(this.current,this.renderState,this.props.style,this.projection))},this.renderScheduledAt=0,this.scheduleRender=()=>{const R=Ze.now();this.renderScheduledAt<R&&(this.renderScheduledAt=R,dt.render(this.render,!1,!0))};const{latestValues:v,renderState:y}=h;this.latestValues=v,this.baseTarget={...v},this.initialValues=s.initial?{...v}:{},this.renderState=y,this.parent=r,this.props=s,this.presenceContext=a,this.depth=r?r.depth+1:0,this.reducedMotionConfig=l,this.skipAnimationsConfig=d,this.options=g,this.blockInitialAnimation=!!f,this.isControllingVariants=fa(s),this.isVariantNode=d0(s),this.isVariantNode&&(this.variantChildren=new Set),this.manuallyAnimateOnMount=!!(r&&r.current);const{willChange:w,...b}=this.scrapeMotionValuesFromProps(s,{},this);for(const R in b){const C=b[R];v[R]!==void 0&&st(C)&&C.set(v[R])}}mount(r){var a,l,d,f;const s=this.presenceContext;if(this.hasBeenMounted&&(s==null?void 0:s.isPresent)!==!1&&!(s!=null&&s.keepValuesOnRemount))for(const h in this.initialValues)(a=this.values.get(h))==null||a.jump(this.initialValues[h]),this.latestValues[h]=this.initialValues[h];if(this.current=r,u0.set(r,this),(l=this.projection)!=null&&l.instance||((d=this.projection)==null||d.mount(r)),this.isVariantNode&&!this.isControllingVariants){let h=this;do h=h.props.inherit!==!1&&h.parent;while(h&&!h.isVariantNode);if(h){const{variantChildren:g}=h;g.add(this),this.removeFromVariantTree=()=>g.delete(this)}}this.values.forEach((h,g)=>this.bindToMotionValue(g,h)),this.reducedMotionConfig==="never"?this.shouldReduceMotion=!1:this.reducedMotionConfig==="always"?this.shouldReduceMotion=!0:(Pu.current||f0(),this.shouldReduceMotion=na.current),this.shouldSkipAnimations=this.skipAnimationsConfig??!1,(f=this.parent)==null||f.addChild(this),this.update(this.props,this.presenceContext),this.hasBeenMounted=!0}unmount(){var r,s,a;(r=this.projection)==null||r.unmount(),Sn(this.notifyUpdate),Sn(this.render),this.valueSubscriptions.forEach(l=>l()),this.valueSubscriptions.clear(),(s=this.removeFromVariantTree)==null||s.call(this),(a=this.parent)==null||a.removeChild(this);for(const l in this.events)this.events[l].clear();for(const l in this.features){const d=this.features[l];d&&(d.unmount(),d.isMounted=!1)}this.current=null}addChild(r){this.children.add(r),(this.enteringChildren||(this.enteringChildren=new Set)).add(r)}removeChild(r){var s;this.children.delete(r),(s=this.enteringChildren)==null||s.delete(r)}bindToMotionValue(r,s){var f;if((f=this.valueSubscriptions.get(r))==null||f(),s.accelerate&&Uc.has(r)&&this.current instanceof HTMLElement){const{factory:h,keyframes:g,times:v,ease:y,duration:w}=s.accelerate,b=new Fm({element:this.current,name:r,keyframes:g,times:v,ease:y,duration:Ft(w)}),R=h(b);this.valueSubscriptions.set(r,()=>{R(),b.cancel()});return}const a=Wt.has(r);a&&this.onBindTransform&&this.onBindTransform();const l=s.on("change",h=>{var g;this.latestValues[r]=h,this.props.onUpdate&&dt.preRender(this.notifyUpdate),a&&(this.projection&&(this.projection.isTransformDirty=!0),(g=ki.get(this.current))==null||g.check()),this.scheduleRender()});let d;typeof window<"u"&&window.MotionCheckAppearSync&&(d=window.MotionCheckAppearSync(this,r,s)),this.valueSubscriptions.set(r,()=>{l(),d==null||d()})}sortNodePosition(r){return!this.current||!r.current||!this.sortInstanceNodePosition||this.type!==r.type?0:this.sortInstanceNodePosition(this.current,r.current)}updateFeatures(){let r="animation";for(r in ra){const s=ra[r];if(!s)continue;const{isEnabled:a,Feature:l}=s;if(!this.features[r]&&l&&a(this.props)&&(this.features[r]=new l(this)),this.features[r]){const d=this.features[r];d.isMounted?d.update():(d.mount(),d.isMounted=!0)}}}triggerBuild(){this.build(this.renderState,this.latestValues,this.props)}measureViewportBox(){return this.current?this.measureInstanceViewportBox(this.current,this.props):c0()}getStaticValue(r){return this.latestValues[r]}setStaticValue(r,s){this.latestValues[r]=s}update(r,s){var d,f,h,g;const{transformTemplate:a,onUpdate:l}=this.props;(r.transformTemplate||a)&&this.scheduleRender(),(r.transformTemplate&&!a||r.onUpdate&&!l)&&((d=ki.get(this.current))==null||d.demote()),this.prevProps=this.props,this.props=r,this.prevPresenceContext=this.presenceContext,this.presenceContext=s;for(let v=0;v<ph.length;v++){const y=ph[v];(h=(f=this.propEventSubscriptions)[y])==null||h.call(f),delete this.propEventSubscriptions[y];const w="on"+y,b=r[w];b&&(this.propEventSubscriptions[y]=this.on(y,b))}this.prevMotionValues=Xx(this,this.scrapeMotionValuesFromProps(r,this.prevProps||{},this),this.prevMotionValues),(g=this.handleChildMotionValue)==null||g.call(this)}getProps(){return this.props}getVariant(r){var s;return(s=this.props.variants)==null?void 0:s[r]}getDefaultTransition(){return this.props.transition}getTransformPagePoint(){return this.props.transformPagePoint}addValue(r,s){const a=this.values.get(r);if(s!==a){a&&this.removeValue(r),this.bindToMotionValue(r,s),this.values.set(r,s);const l=s.get();l!==void 0&&(this.latestValues[r]=l)}}removeValue(r){var s;this.values.delete(r),(s=this.valueSubscriptions.get(r))==null||s(),this.valueSubscriptions.delete(r),delete this.latestValues[r],this.removeValueFromRenderState(r,this.renderState)}hasValue(r){return this.values.has(r)}getValue(r,s){var l,d;let a=(l=this.props.values)==null?void 0:l[r];return a||(a=this.values.get(r),a===void 0&&s!==void 0&&(a=Bn(s??((d=this.getDefaultValue)==null?void 0:d.call(this,r)),{owner:this}),this.addValue(r,a)),a)}readValue(r,s){let a=this.latestValues[r]!==void 0||!this.current?this.latestValues[r]:this.getBaseTargetFromProps(this.props,r)??this.readValueFromInstance(this.current,r,this.options);return a!=null&&(typeof a=="string"&&(tu(a)||ru(a))?a=parseFloat(a):typeof a!="number"&&!jn.test(a)&&jn.test(s)&&(a=wu(r,s)),this.setBaseTarget(r,st(a)?a.get():a)),st(a)?a.get():a}setBaseTarget(r,s){this.baseTarget[r]=s}on(r,s){return(this.events[r]||(this.events[r]=new Tc)).add(s)}notify(r,...s){var a;(a=this.events[r])==null||a.notify(...s)}scheduleRenderMicrotask(){qc.render(this.render)}}class h0 extends Jx{constructor(){super(...arguments),this.KeyframeResolver=Zm}sortInstanceNodePosition(r,s){return r.compareDocumentPosition(s)&2?1:-1}getBaseTargetFromProps(r,s){const a=r.style;return a?a[s]:void 0}removeValueFromRenderState(r,{vars:s,style:a}){delete s[r],delete a[r]}handleChildMotionValue(){this.childSubscription&&(this.childSubscription(),delete this.childSubscription);const{children:r}=this.props;st(r)&&(this.childSubscription=r.on("change",s=>{this.current&&(this.current.textContent=`${s}`)}))}}function m0(n,{style:r,vars:s},a,l){const d=n.style;let f;for(f in r)d[f]=r[f];l==null||l.applyProjectionStyles(d,a);for(f in s)d.setProperty(f,s[f])}function g0(n,{layout:r,layoutId:s}){return Wt.has(n)||n.startsWith("origin")||(r||s!==void 0)&&(!!Yx[n]||n==="opacity")}function Lu(n,r,s){var f;const a=n.style,l=r==null?void 0:r.style,d={};if(!a)return d;for(const h in a)(st(a[h])||l&&st(l[h])||g0(h,n)||((f=s==null?void 0:s.getValue(h))==null?void 0:f.liveStyle)!==void 0)&&(d[h]=a[h]);return d}function $x(n){return window.getComputedStyle(n)}class ew extends h0{constructor(){super(...arguments),this.type="html",this.renderInstance=m0}mount(r){super.mount(r)}readValueFromInstance(r,s){var a;if(Wt.has(s))return(a=this.projection)!=null&&a.isProjecting?xs(s):Im(r,s);{const l=$x(r),d=(dm(s)?l.getPropertyValue(s):l[s])||0;return typeof d=="string"?d.trim():d}}measureInstanceViewportBox(r,{transformPagePoint:s}){return a0(r,s)}build(r,s,a){Ru(r,s,a.transformTemplate)}scrapeMotionValuesFromProps(r,s,a){return Lu(r,s,a)}}const Gc=n=>n.pointerType==="mouse"?typeof n.button!="number"||n.button<=0:n.isPrimary!==!1;function tw(n){return{point:{x:n.pageX,y:n.pageY}}}const nw=new Set(["BUTTON","INPUT","SELECT","TEXTAREA","A"]);function rw(n){return nw.has(n.tagName)||n.isContentEditable===!0}const iw={y:!1};function v0(){return iw.y}function y0(n,r){const s=n0(n),a=new AbortController,l={passive:!0,...r,signal:a.signal},d=Tx(()=>a.abort());return[s,l,d]}function sw(n){return!(n.pointerType==="touch"||v0())}function ow(n,r,s={}){r=t0(r);const[a,l,d]=y0(n,s);return a.forEach(f=>{let h=!1,g=!1,v;const y=()=>{f.removeEventListener("pointerleave",C)},w=T=>{v&&(v(T),v=void 0),y()},b=T=>{h=!1,window.removeEventListener("pointerup",b),window.removeEventListener("pointercancel",b),g&&(g=!1,w(T))},R=()=>{h=!0,window.addEventListener("pointerup",b,l),window.addEventListener("pointercancel",b,l)},C=T=>{if(T.pointerType!=="touch"){if(h){g=!0;return}w(T)}},A=T=>{if(!sw(T))return;g=!1;const _=r(f,T);typeof _=="function"&&(v=_,f.addEventListener("pointerleave",C,l))};f.addEventListener("pointerenter",A,l),f.addEventListener("pointerdown",R,l)}),d}const x0=(n,r)=>r?n===r?!0:x0(n,r.parentElement):!1,Hc=new WeakSet;function hh(n){return r=>{r.key==="Enter"&&n(r)}}function pc(n,r){n.dispatchEvent(new PointerEvent("pointer"+r,{isPrimary:!0,bubbles:!0}))}const aw=(n,r)=>{let s=!1;const a=hh(()=>{s||Hc.has(n)||(s=!0,pc(n,"down"))}),l=hh(()=>{s&&(s=!1,pc(n,"up"))});n.addEventListener("keydown",a,r),n.addEventListener("keyup",l,r),n.addEventListener("blur",()=>{n.removeEventListener("keydown",a),n.removeEventListener("keyup",l),s&&pc(n,"cancel")},{...r,once:!0})};function lw(n){return Gc(n)&&!0}const mh=new WeakSet,cw=100,uw=8,gh=(n,r,s)=>Math.hypot(n.clientX-r.clientX,n.clientY-r.clientY)>s,vh=n=>n.preventDefault();function dw(n,r,s={}){r=t0(r);const[a,l,d]=y0(n,s),f=new WeakMap,h=g=>{var K;const v=g.currentTarget;if(!lw(g)||mh.has(g))return;s.stopPropagation&&mh.add(g);const{count:y=1,countTimeout:w=.3,hold:b=0,repeat:R}=s,C=Ze.now(),A=Ft(b),T=Ft(w);let _=f.get(v);_!=null&&_.expire(gh(_.event,g,cw))?_=void 0:_&&(Sn(_.expire),f.delete(v));const G=_?_.count+1:1,W=G>=y,Y=W&&(b||R);let se=!b,X=0,V;if(Hc.add(v),_)V=_.handlers;else{const H=r(v,g);V=typeof H=="function"?{onComplete:H}:H||{}}W&&se&&((K=V.onActive)==null||K.call(V));const D=Ft(R);let te=A||D,ae=C+te,ge=!0;const me=()=>{var N,x,E;if(l.signal.aborted)return Sn(me);let H=Math.min(1-(ae-Ze.now())/te,1);ge&&H<1&&(H=0),ge=!1,(N=V.onHold)==null||N.call(V,H),!(H<1)&&(se?(x=V.onRepeat)==null||x.call(V,++X):(se=!0,(E=V.onActive)==null||E.call(V)),R?(ge=!0,ae+=te=D):Sn(me))},he={...l,capture:!0},pe=(H,N)=>{var x;if(Gc(H))if(window.removeEventListener("pointerup",Pe,he),window.removeEventListener("pointercancel",je,he),window.removeEventListener("pointermove",de,he),v.removeEventListener("contextmenu",vh),Sn(me),Hc.delete(v),N&&!W){const E=Ze.now(),z=L=>{var q;const Z=l.signal.aborted;if(Z||L===!0||Ze.now()-E>T)return Sn(z),f.delete(v),Z||((q=V.onComplete)==null||q.call(V,H,{success:!1})),!0};f.set(v,{count:G,event:g,handlers:V,expire:z}),dt.update(z,!0)}else(x=V.onComplete)==null||x.call(V,H,{success:N&&se})},Pe=H=>{pe(H,v===window||v===document||s.useGlobalTarget||x0(v,H.target))},je=H=>{pe(H,!1)},de=H=>{Gc(H)&&((R||!se)&&gh(g,H,uw)||y>1&&v0())&&je(H)};window.addEventListener("pointerup",Pe,he),window.addEventListener("pointercancel",je,he),(Y||y>1)&&window.addEventListener("pointermove",de,he),Y&&(dt.update(me,!0),v.addEventListener("contextmenu",vh,{...l,passive:!1}))};return a.forEach(g=>{(s.useGlobalTarget?window:g).addEventListener("pointerdown",h,l),gi(g)&&(g.addEventListener("focus",()=>aw(g,l),l),!rw(g)&&!g.hasAttribute("tabindex")&&(g.tabIndex=0))}),d}function fw(...n){const r=!Array.isArray(n[0]),s=r?0:-1,a=n[0+s],l=n[1+s],d=n[2+s],f=n[3+s],h=Em(l,d,f);return r?h(a):h}const ds=new Set,yh=({timestamp:n})=>{ds.forEach(r=>r.tick(n))};class pw extends ca{constructor(r){super(),this.state="idle",this.startTime=0,this.currentTime=0,this.started=!1,this.hasNextTarget=!1,this.nextTarget=0,this.stop=()=>{var a,l;this.state!=="idle"&&(this.teardown(),(l=(a=this.options).onStop)==null||l.call(a))},this.options=r,this.factory=r.type,this.generator=this.factory(r);const{driver:s}=r;s&&(this.driver=s(a=>this.tick(a))),this.startTime=this.now(),this.state="running",this.driver?this.driver.start():(ds.size||dt.update(yh,!0),ds.add(this))}setTarget(r,s){this.nextTarget=r,this.nextVelocity=s,this.hasNextTarget=!0}retarget(r,s){const{options:a,generator:l}=this;a.keyframes=r,a.velocity=s,this.startTime=this.now(),this.currentTime=0,l.retarget?l.retarget(r,s):this.generator=this.factory(a)}tick(r){var w;const{options:s,hasNextTarget:a}=this,{delay:l=0,onUpdate:d,onPlay:f}=s;this.started||(this.startTime=xu(this.startTime,r));const h=Math.round(r-this.startTime)-l,g=this.currentTime=Math.max(0,h),v=this.generator.next(g),y=h<0?s.keyframes[0]:v.value;if(a){this.hasNextTarget=!1;const{keyframes:b}=s;b[0]=y,b[1]=this.nextTarget,this.retarget(b,this.nextVelocity??this.getGeneratorVelocity())}(a||!this.started)&&(this.started=!0,f==null||f()),this.state==="running"&&(d==null||d(y),v.done&&h>=0&&!a&&!this.hasNextTarget&&this.state==="running"&&(this.notifyFinished(),this.teardown(),this.state="finished",(w=s.onComplete)==null||w.call(s)))}getGeneratorVelocity(){return Tm(this.generator,this.currentTime,this.options.velocity)}now(){return this.driver?this.driver.now():Ze.now()}teardown(){this.state="idle",this.driver?this.driver.stop():(ds.delete(this),ds.size||Sn(yh))}}function hw(n,r,s){const a=n.get();let l=null,d;const f=typeof a=="string"?a.replace(/[\d.-]/g,""):void 0,h=y=>d(f?y+f:y),g=()=>{var y;return(y=n.events.animationStart)==null?void 0:y.notify()},v=()=>{l&&(l.stop(),l=null),n.animation=void 0};if(n.attach((y,w)=>{d=w;const b=_o(y);if((l==null?void 0:l.state)==="running"){l.setTarget(b,s.velocity);return}const R=_o(n.get()),C=l?l.getGeneratorVelocity():n.getVelocity();if(v(),R===b)return;const A={keyframes:[R,b],velocity:C,restDelta:.001,restSpeed:.01,...s,onUpdate:h},T=l=new pw({...A,onPlay:g});n.animation=T,T.then(()=>{var _;l===T&&(l=null,n.animation=void 0,(_=n.events.animationComplete)==null||_.notify())})},v),st(r)){let y=s.skipInitialAnimation===!0;const w=A=>{y?(y=!1,n.jump(xh(A,f),!1)):n.set(xh(A,f))},b=r.on("change",w),R=r.get();_o(R)-_o(n.get())&&w(R);const C=n.on("destroy",b);return()=>{b(),C(),v()}}return v}function xh(n,r){return r?n+r:n}function mw(n,r,s){return hw(n,r,{...s,type:la})}class Ci{constructor(r){this.isMounted=!1,this.node=r}update(){}}const w0=new Set(["baseFrequency","diffuseConstant","kernelMatrix","kernelUnitLength","keySplines","keyTimes","limitingConeAngle","markerHeight","markerWidth","numOctaves","targetX","targetY","surfaceScale","specularConstant","specularExponent","stdDeviation","tableValues","viewBox","gradientTransform","pathLength","startOffset","textLength","lengthAdjust"]),k0=n=>typeof n=="string"&&n.toLowerCase()==="svg";function gw(n,r,s,a){m0(n,r,void 0,a);for(const l in r.attrs)n.setAttribute(w0.has(l)?l:ks(l),r.attrs[l])}function b0(n,r,s){const a=Lu(n,r,s);for(const l in n)if(l!=="children"&&(st(n[l])||st(r[l]))){const d=pn.indexOf(l)!==-1?"attr"+l.charAt(0).toUpperCase()+l.substring(1):l;a[d]=n[l]}return a}class vw extends h0{constructor(){super(...arguments),this.type="svg",this.isSVGTag=!1,this.measureInstanceViewportBox=c0}getBaseTargetFromProps(r,s){return Wt.has(s)?super.getBaseTargetFromProps(r,s)??xs(s):r[s]}getDefaultValue(r){return Wt.has(r)?this.latestValues[r]??xs(r):void 0}readValueFromInstance(r,s){if(Wt.has(s)){const a=Rm(s);return a&&a.default||0}if(Iu.includes(s)){const l=getComputedStyle(r)[s];if(typeof l=="string"&&l)return l.trim()}return s=w0.has(s)?s:ks(s),r.getAttribute(s)}scrapeMotionValuesFromProps(r,s,a){return b0(r,s,a)}build(r,s,a){s0(r,s,this.isSVGTag,a.transformTemplate,a.style)}renderInstance(r,s,a,l){gw(r,s,a,l)}mount(r){this.isSVGTag=k0(r.tagName),super.mount(r)}}function S0(n,r){if(!Array.isArray(r))return!1;const s=r.length;if(s!==n.length)return!1;for(let a=0;a<s;a++)if(r[a]!==n[a])return!1;return!0}const yw=[...da].reverse(),wh=n=>(n==null?void 0:n.out)===!0?n:n==null?void 0:n.out;function xw(n){let r=h=>Promise.all(h.map(({animation:g,options:v})=>vx(n,g,v))),s=kh(),a=!0,l=!1;function d(h){var se;const{props:g,parent:v,manuallyAnimateOnMount:y}=n,{initial:w}=g,b=a||l,R=[],C=(X=w)=>{var V;return typeof X!="boolean"&&Nr(n,Array.isArray(X)?X[0]:X,(V=n.presenceContext)==null?void 0:V.custom)||void 0},A=new Map;let T={},_=1/0,G=n;do G=G.props.inherit!==!1&&G.parent;while(G&&!G.isControllingVariants);const W=b&&wh((se=C(w??(G&&G.props.initial)))==null?void 0:se.transition);if(yw.forEach((X,V)=>{var E,z;const D=s[X],te=g[X],ae=G&&G.props[X],ge=te!==void 0?te:bs(ae)||ae===!1?ae:void 0,me=bs(ge),he=X===h?D.isActive:null,pe=me&&te===void 0&&!(b&&y);if(D.protectedKeys={...T},!D.isActive&&he===null||!ge&&!D.prevProp||ua(ge)||typeof ge=="boolean")return;if(he===!1&&(_=V),X==="exit"&&D.isActive&&he!==!0){T={...T,...D.prevResolvedValues};return}const Pe=ww(D.prevProp,ge);let je=Pe||me&&(he&&!pe||V>_),de=!1;const K=Array.isArray(ge)?ge:[ge];let H={},N;if(he!==!1)for(const L of K){const{transition:Z,transitionEnd:q,...Q}=Nr(n,L,Km(n,X))||{};H={...H,...Q,...q},N=wh(Z)||N}const{prevResolvedValues:x}=D;for(const L in{...x,...H}){if(L in T)continue;const Z=H[L],q=x[L],Q=Array.isArray(Z)&&Array.isArray(q)?!S0(Z,q)||Pe:Z!==q;let F;if(Q&&Z==null)A.has(L)||A.set(L,D.prevOut);else if(Q||Z!==void 0&&A.has(L)){je=!0,F=A.get(L)||W,A.delete(L)&&(de=!0),D.needsAnimating[L]=!0;const I=n.getValue(L);I&&(I.liveStyle=!1)}else D.protectedKeys[L]=!0;D.out[L]=F}if(D.prevProp=ge,D.prevResolvedValues=H,D.prevOut=N,D.isActive&&(T={...T,...H}),je&&(!(pe&&Pe)||de))for(const L of K){const Z={type:X};if(typeof L=="string"&&b&&y&&(v!=null&&v.enteringChildren)){const q=(z=(E=Nr(v,L))==null?void 0:E.transition)==null?void 0:z.delayChildren;Z.delay=Wm(v.enteringChildren,n,q)}R.push({animation:L,options:Z})}}),A.size){const X={},V=C();let D=V==null?void 0:V.transition;A.forEach((te,ae)=>{te&&(D={...D||n.getDefaultTransition(),[ae]:te});const ge=n.getValue(ae);ge&&(ge.liveStyle=!0);const me=V&&!Array.isArray(w)?V[ae]:void 0,he=n.getBaseTargetFromProps(g,ae);X[ae]=(me!==void 0?me:he!==void 0&&!st(he)?he:n.initialValues[ae]===void 0?n.baseTarget[ae]:void 0)??null}),D&&(X.transition=D),R.push({animation:X})}const Y=b&&n.blockInitialAnimation||a&&!y&&(g.initial===!1||g.initial===g.animate);return a=l=!1,!Y&&R.length?r(R):Promise.resolve()}function f(h,g){var y;if(s[h].isActive===g)return Promise.resolve();(y=n.variantChildren)==null||y.forEach(w=>{var b;return(b=w.animationState)==null?void 0:b.setActive(h,g)}),s[h].isActive=g;const v=d(h);for(const w in s)s[w].protectedKeys={};return v}return{animateChanges:d,setActive:f,setAnimateFunction:h=>{r=h(n)},getState:()=>s,reset:()=>{s=kh(),l=!0}}}function ww(n,r){return typeof r=="string"?r!==n:Array.isArray(r)?!S0(r,n):!1}function kh(){const n={};for(const r of da)n[r]={isActive:r==="animate",protectedKeys:{},needsAnimating:{},prevResolvedValues:{},out:{}};return n}const Ts=k.createContext({transformPagePoint:n=>n,isStatic:!1,reducedMotion:"never"});function bh(n,r){if(typeof n=="function")return n(r);n!=null&&(n.current=r)}function kw(...n){return r=>{let s=!1;const a=n.map(l=>{const d=bh(l,r);return!s&&typeof d=="function"&&(s=!0),d});if(s)return()=>{for(let l=0;l<a.length;l++){const d=a[l];typeof d=="function"?d():bh(n[l],null)}}}}function bw(...n){return k.useCallback(kw(...n),n)}const Sh=n=>{const{width:r,height:s}=(n==null?void 0:n.getBoundingClientRect())||{};return[r/(n==null?void 0:n.offsetWidth)||1,s/(n==null?void 0:n.offsetHeight)||1]},C0=n=>{var f;let{left:r,top:s}=n.getBoundingClientRect(),a=n;for(;a=a.parentElement||((f=a.parentNode)==null?void 0:f.host);){const{scrollLeft:h,scrollTop:g}=a;if(h||g){const[v,y]=Sh(a);r+=h*v,s+=g*y}if(getComputedStyle(a).position==="fixed")break}const[l,d]=Sh(n.offsetParent);return[r/l,s/d]};class Sw extends k.Component{getSnapshotBeforeUpdate(r){const s=this.props.getElement();if(gi(s)&&r.isPresent&&!this.props.isPresent&&this.props.pop!==!1){const a=s.offsetParent,l=gi(a)&&a.offsetWidth||0,d=gi(a)&&a.offsetHeight||0,f=getComputedStyle(s),h=this.props.sizeRef.current;h.height=parseFloat(f.height),h.width=parseFloat(f.width),h.top=s.offsetTop,h.left=s.offsetLeft,h.right=l-h.width-h.left,h.bottom=d-h.height-h.top,h.direction=f.direction,h.point=C0(s)}return null}componentDidUpdate(){}render(){return this.props.children}}function Cw({children:n,isPresent:r,anchorX:s,anchorY:a,root:l,pop:d,popNode:f}){var A;const h=k.useId(),g=k.useRef(null),v=k.useRef({width:0,height:0,top:0,left:0,right:0,bottom:0,direction:"ltr"}),{nonce:y}=k.useContext(Ts),w=d!==!1?((A=n.props)==null?void 0:A.ref)??(n==null?void 0:n.ref):void 0,b=bw(g,w),R=()=>{var T;return g.current||((T=f==null?void 0:f.current)==null?void 0:T.current)},C=T=>{const{width:_,height:G,top:W,left:Y,right:se,bottom:X,direction:V}=v.current,D=V==="rtl",te=s==="left"?D?`right:${se}`:`left:${Y}`:D?`left:${Y}`:`right:${se}`,ae=a==="bottom"?`bottom:${X}`:`top:${W}`;T==null||T.insertRule(`[data-motion-pop-id="${h}"]{position:absolute!important;width:${_}px!important;height:${G}px!important;${te}px!important;${ae}px!important}`)};return k.useInsertionEffect(()=>{const{width:T,height:_}=v.current,G=R();if(r||d===!1||!G||!T||!_)return;G.dataset.motionPopId=h;const W=G.ownerDocument,Y=W.createElement("style");y&&(Y.nonce=y);const se=l??W.head;se.appendChild(Y),C(Y.sheet);let X=0,V=0;return qc.setup(()=>{const[D,te]=C0(G);X=v.current.point[0]-D,V=v.current.point[1]-te}),qc.read(()=>{const{sheet:D}=Y;if(!D||!X&&!V)return;const te=v.current;te.left+=X,te.right-=X,te.top+=V,te.bottom-=V,D.deleteRule(0),C(D)}),()=>{G.removeAttribute("data-motion-pop-id"),se.contains(Y)&&se.removeChild(Y)}},[r]),u.jsx(Sw,{isPresent:r,getElement:R,sizeRef:v,pop:d,children:d===!1?n:k.cloneElement(n,{ref:b})})}const Ew=({children:n,initial:r,isPresent:s,onExitComplete:a,custom:l,presenceAffectsLayout:d,mode:f,anchorX:h,anchorY:g,root:v})=>{const y=bi(jw),w=k.useId(),b=k.useRef(),R=k.useRef(s),C=k.useRef(a);yi(()=>{R.current=s,C.current=a});let A=!0,T=k.useMemo(()=>(A=!1,{id:w,initial:r,isPresent:s,custom:l,onExitComplete:_=>{y.set(_,!0);for(const G of y.values())if(!G)return;a&&a()},register:(_,G)=>{var W,Y;return y.set(_,!1),G&&((Y=(W=G.parent)==null?void 0:W.presenceContext)==null?void 0:Y.id)!==w&&(b.current=G),()=>{var se;y.delete(_),!R.current&&!y.size&&((se=C.current)==null||se.call(C))}}}),[s,y,a]);return d&&A&&(T={...T}),k.useMemo(()=>{y.forEach((_,G)=>y.set(G,!1))},[s]),k.useEffect(()=>{!s&&!y.size&&a&&a()},[s]),n=u.jsx(Cw,{pop:f==="popLayout",isPresent:s,anchorX:h,anchorY:g,root:v,popNode:b,children:n}),u.jsx(sa.Provider,{value:T,children:n})};function jw(){return new Map}function Tw(n=!0){const r=k.useContext(sa);if(r===null)return[!0,null];const{isPresent:s,onExitComplete:a,register:l}=r,d=k.useId();k.useEffect(()=>{if(n)return l(d)},[n]);const f=k.useCallback(()=>n&&a&&a(d),[d,a,n]);return!s&&a?[!1,f]:[!0]}const cs=n=>n.key||"";function Ch(n){const r=[];return k.Children.forEach(n,s=>{k.isValidElement(s)&&r.push(s)}),r}const E0=({children:n,custom:r,initial:s=!0,onExitComplete:a,presenceAffectsLayout:l=!0,mode:d="sync",propagate:f=!1,anchorX:h="left",anchorY:g="top",root:v})=>{const[y,w]=Tw(f),b=k.useMemo(()=>Ch(n),[n]),R=f&&!y?[]:b.map(cs),C=k.useRef(!0),A=bi(()=>new Map),T=k.useRef(new Set),[_,G]=k.useState(b),[W,Y]=k.useState(b);yi(()=>{f&&!y&&!W.length&&(w==null||w())},[y,f,W.length,w]);const se=k.useRef();k.useEffect(()=>()=>{const D=se.current;se.current=void 0,D==null||D()},[W]),yi(()=>{C.current=!1;for(let D=0;D<W.length;D++){const te=cs(W[D]);R.includes(te)?(A.delete(te),T.current.delete(te)):A.get(te)!==!0&&A.set(te,!1)}},[W,R.length,R.join("-")]);const X=[];if(b!==_){let D=[...b],te=0;for(const ae of W){const ge=R.indexOf(cs(ae));ge===-1?(D.splice(te++,0,ae),X.push(ae)):te=ge+X.length+1}return X.every(ae=>A.get(cs(ae)))?D=b:d==="wait"&&(D=X),Y(Ch(D)),G(b),null}const{forceRender:V}=k.useContext(nm);return u.jsx(u.Fragment,{children:W.map(D=>{const te=cs(D),ae=f&&!y?!1:b===W||R.includes(te),ge=()=>{if(T.current.has(te))return;if(A.has(te))T.current.add(te),A.set(te,!0);else return;let me=!0;A.forEach(he=>{he||(me=!1)}),me&&(V==null||V(),G([]),f&&(w==null||w()),se.current=a)};return u.jsx(Ew,{isPresent:ae,initial:!C.current||s?void 0:!1,custom:r,presenceAffectsLayout:l,mode:d,root:v,onExitComplete:ae?void 0:ge,anchorX:h,anchorY:g,children:D},te)})})},Ou=k.createContext({strict:!1}),Eh={animation:["variants",...da],exit:["exit"],drag:["drag","dragControls"],focus:["whileFocus"],hover:["whileHover","onHoverStart","onHoverEnd"],tap:["whileTap","onTap","onTapStart","onTapCancel"],pan:["onPan","onPanStart","onPanSessionStart","onPanEnd"],inView:["whileInView","onViewportEnter","onViewportLeave"],layout:["layout","layoutId"]};let jh=!1;function Aw(){if(jh)return;const n={};for(const r in Eh)n[r]={isEnabled:s=>Eh[r].some(a=>!!s[a])};p0(n),jh=!0}function j0(){return Aw(),Zx()}function Yc(n){const r=j0();for(const s in n)r[s]={...r[s],...n[s]};p0(r)}function Nw({children:n,features:r,strict:s=!1}){const[,a]=k.useState(!hc(r)),l=k.useRef(void 0);if(!hc(r)){const{renderer:d,...f}=r;l.current=d,Yc(f)}return k.useEffect(()=>{hc(r)&&r().then(({renderer:d,...f})=>{Yc(f),l.current=d,k.startTransition(()=>a(!0))})},[]),u.jsx(Ou.Provider,{value:{renderer:l.current,strict:s},children:n})}function hc(n){return typeof n=="function"}const pa=k.createContext({});function Mw(n,r){if(fa(n)){const{initial:s,animate:a}=n;return{initial:s===!1||bs(s)?s:void 0,animate:bs(a)?a:void 0}}return n.inherit!==!1?r:{}}function Rw(n){const{initial:r,animate:s}=Mw(n,k.useContext(pa));return k.useMemo(()=>({initial:r,animate:s}),[Th(r),Th(s)])}function Th(n){return Array.isArray(n)?n.join(" "):n}const Du=()=>({style:{},transform:{},transformOrigin:{},vars:{}});function T0(n,r,s){for(const a in r)!st(r[a])&&!g0(a,s)&&(n[a]=r[a])}function Iw({transformTemplate:n},r){return k.useMemo(()=>{const s=Du();return Ru(s,r,n),Object.assign({},s.vars,s.style)},[r])}function Pw(n,r){const s=n.style||{},a={};return T0(a,s,n),Object.assign(a,Iw(n,r)),a}function Lw(n,r){const s={},a=Pw(n,r);return n.drag&&n.dragListener!==!1&&(s.draggable=!1,a.userSelect=a.WebkitUserSelect=a.WebkitTouchCallout="none",a.touchAction=n.drag===!0?"none":`pan-${n.drag==="x"?"y":"x"}`),n.tabIndex===void 0&&(n.onTap||n.onTapStart||n.whileTap)&&(s.tabIndex=0),s.style=a,s}const A0=()=>({...Du(),attrs:{}});function Ow(n,r,s,a){const l=k.useMemo(()=>{const d=A0();return s0(d,r,k0(a),n.transformTemplate,n.style),{...d.attrs,style:{...d.style}}},[r]);if(n.style){const d={};return T0(d,n.style,n),{...l,style:{...d,...l.style}}}return l}const Dw=new Set(["animate","exit","variants","initial","style","values","transition","transformTemplate","custom","inherit","onBeforeLayoutMeasure","onAnimationStart","onAnimationComplete","onUpdate","onDragStart","onDrag","onDragEnd","onMeasureDragConstraints","onDirectionLock","onDragTransitionEnd","_dragX","_dragY","onHoverStart","onHoverEnd","onViewportEnter","onViewportLeave","globalTapTarget","tap","propagate","ignoreStrict","viewport","pinch"]);function ia(n){return n.startsWith("while")||n.startsWith("drag")&&n!=="draggable"||n.startsWith("layout")||n.startsWith("onTap")||n.startsWith("onPan")||n.startsWith("onLayout")||Dw.has(n)}function Vw(n,r){return n.startsWith("on")?!ia(n):(r==null?void 0:r(n))??!ia(n)}function Fw(n,r,s,a){const l={};for(const d in n)if(!(d==="values"&&typeof n.values=="object")&&!st(n[d])){if(d==="fx"){n.fx&&(l.fx="");continue}(Vw(d,a)||s===!0&&ia(d)||!r&&!ia(d)||n.draggable&&d.startsWith("onDrag"))&&(l[d]=n[d])}return l}const zw=["animate","circle","defs","desc","ellipse","g","image","line","filter","marker","mask","metadata","path","pattern","polygon","polyline","rect","stop","switch","symbol","svg","text","tspan","use","view"];function Vu(n){return typeof n!="string"||n.includes("-")?!1:!!(zw.indexOf(n)>-1||/[A-Z]/u.test(n))}function Bw(n,r,s,{latestValues:a},l,d=!1,f,h){const v=(f??Vu(n)?Ow:Lw)(r,a,l,n),y=Fw(r,typeof n=="string",d,h),w=n!==k.Fragment?{...y,...v,ref:s}:{},{children:b}=r,R=k.useMemo(()=>st(b)?b.get():b,[b]);return k.createElement(n,{...w,children:R})}function _w({scrapeMotionValuesFromProps:n,createRenderState:r},s,a,l){return{latestValues:Uw(s,a,l,n),renderState:r()}}function Uw(n,r,s,a){const l={},d=a(n,{});for(const b in d)l[b]=Kx(d[b]);let{initial:f,animate:h}=n;const g=fa(n),v=d0(n);r&&v&&!g&&n.inherit!==!1&&(f===void 0&&(f=r.initial),h===void 0&&(h=r.animate));let y=s?s.initial===!1:!1;y=y||f===!1;const w=y?h:f;if(w&&typeof w!="boolean"&&!ua(w)){const b=Array.isArray(w)?w:[w];for(let R=0;R<b.length;R++){const C=Ym(n,b[R]);if(C){const{transitionEnd:A,transition:T,..._}=C;for(const G in _){let W=_[G];if(Array.isArray(W)){const Y=y?W.length-1:0;W=W[Y]}W!==null&&(l[G]=W)}for(const G in A)l[G]=A[G]}}}return l}const N0=n=>(r,s)=>{const a=k.useContext(pa),l=k.useContext(sa),d=()=>_w(n,r,a,l);return s?d():bi(d)},Ww=N0({scrapeMotionValuesFromProps:Lu,createRenderState:Du}),qw=N0({scrapeMotionValuesFromProps:b0,createRenderState:A0}),Gw=Symbol.for("motionComponentSymbol");function Hw(n,r,s){const a=k.useRef(s);k.useInsertionEffect(()=>{a.current=s});const l=k.useRef(null);return k.useCallback(d=>{var h;d&&((h=n.onMount)==null||h.call(n,d)),r&&(d?r.mount(d):r.unmount());const f=a.current;if(typeof f=="function")if(d){const g=f(d);typeof g=="function"&&(l.current=g)}else l.current?(l.current(),l.current=null):f(d);else f&&(f.current=d)},[r])}const Yw=k.createContext({});function Kw(n,r,s,a,l,d){var G,W;const{visualElement:f}=k.useContext(pa),h=k.useContext(Ou),g=k.useContext(sa),v=k.useContext(Ts),y=v.reducedMotion,w=v.skipAnimations,b=k.useRef(null),R=k.useRef(!1);a=a||h.renderer,!b.current&&a&&(b.current=a(n,{visualState:r,parent:f,props:s,presenceContext:g,blockInitialAnimation:g?g.initial===!1:!1,reducedMotionConfig:y,skipAnimations:w,isSVG:d}),R.current&&b.current&&(b.current.manuallyAnimateOnMount=!0));const C=b.current,A=k.useContext(Yw);C&&!C.projection&&l&&(C.type==="html"||C.type==="svg")&&l.create(C,s,A),k.useInsertionEffect(()=>{C&&C.props!==s&&C.update(s,g)});const T=s[Xm],_=k.useRef(!!T&&typeof window<"u"&&!((G=window.MotionHandoffIsComplete)!=null&&G.call(window,T))&&((W=window.MotionHasOptimisedAnimation)==null?void 0:W.call(window,T)));return yi(()=>{var Y;!R.current||!C||((Y=C.animationState)==null||Y.animateChanges(),C.enteringChildren=void 0)},[]),yi(()=>{R.current=!0,C&&(window.MotionIsMounted=!0,C.updateFeatures(),C.scheduleRenderMicrotask(),_.current&&C.animationState&&C.animationState.animateChanges())}),k.useEffect(()=>{C&&(!_.current&&C.animationState&&C.animationState.animateChanges(),_.current&&(queueMicrotask(()=>{var Y;(Y=window.MotionHandoffMarkAsComplete)==null||Y.call(window,T)}),_.current=!1),C.enteringChildren=void 0)}),C}function mc(n,{forwardMotionProps:r=!1,type:s}={},a,l){a&&Yc(a);const d=s?s==="svg":Vu(n),f=d?qw:Ww;function h(v,y){var G,W;let w;const b=Xw(v);bi(()=>!1)&&(v={...v,initial:!1});const R={...k.useContext(Ts),...v,layoutId:b},{isStatic:C,isValidProp:A}=R,T=Rw(v),_=f(v,C);if(!C&&typeof window<"u"){Qw();const Y=Zw(R);T.visualElement=Kw(n,_,R,l,Y.ProjectionNode,d),(Y.isEnabled||(W=(G=T.visualElement)==null?void 0:G.projection)!=null&&W.options.layoutId)&&(w=Y.MeasureLayout)}return u.jsxs(pa.Provider,{value:T,children:[w&&T.visualElement?u.jsx(w,{visualElement:T.visualElement,...R}):null,Bw(n,v,Hw(_,T.visualElement,y),_,C,r,d,A)]})}h.displayName=`motion.${typeof n=="string"?n:`create(${n.displayName??n.name??""})`}`;const g=k.forwardRef(h);return g[Gw]=n,g}function Xw({layoutId:n}){const r=k.useContext(nm).id;return r&&n!==void 0?r+"-"+n:n}function Qw(n,r){k.useContext(Ou).strict}function Zw(n){const r=j0(),{drag:s,layout:a}=r;if(!s&&!a)return{};const l={...s,...a};return{MeasureLayout:l.MeasureLayout,isEnabled:(s==null?void 0:s.isEnabled(n))||(a==null?void 0:a.isEnabled(n)),ProjectionNode:l.ProjectionNode}}function Jw(n,r){if(typeof Proxy>"u")return mc;const s=new Map,a=(d,f)=>mc(d,f,n,r),l=(d,f)=>a(d,f);return new Proxy(l,{get:(d,f)=>f==="create"?a:(s.has(f)||s.set(f,mc(f,void 0,n,r)),s.get(f))})}const $w=Jw(),ek=(n,r)=>r.isSVG??Vu(n)?new vw(r):new ew(r,{allowProjection:n!==k.Fragment});class tk extends Ci{constructor(r){super(r),r.animationState||(r.animationState=xw(r))}updateAnimationControlsSubscription(){const{animate:r}=this.node.getProps();ua(r)&&(this.unmountControls=r.subscribe(this.node))}mount(){this.updateAnimationControlsSubscription()}update(){var r;this.node.getProps().animate!==((r=this.node.prevProps)==null?void 0:r.animate)&&this.updateAnimationControlsSubscription()}unmount(){var r;this.node.animationState.reset(),(r=this.unmountControls)==null||r.call(this)}}let nk=0;class rk extends Ci{constructor(){super(...arguments),this.id=nk++}update(){var f;const{presenceContext:r,animationState:s}=this.node;if(!r||!s)return;const{isPresent:a,onExitComplete:l}=r;if(a===!this.exit)return;if(a){if(this.exit===!0){const{initial:h}=this.node.getProps();if(h&&!Array.isArray(h)){const{transition:g,transitionEnd:v,...y}=Nr(this.node,h)||{};for(const w in y)(f=this.node.getValue(w))==null||f.jump(y[w])}this.node.blockInitialAnimation=!1,s.reset(),s.animateChanges()}else s.setActive("exit",!1);this.exit=void 0;return}const d=this.exit=s.setActive("exit",!0);l&&d.then(()=>{this.exit===d&&(this.exit=!0,l(this.id))})}mount(){const{register:r}=this.node.presenceContext||{};r&&(this.unmount=r(this.id,this.node)),this.update()}unmount(){}}const ik={animation:{Feature:tk},exit:{Feature:rk}};function Kc(n,r,s,a,l){const{props:d}=n,f="while"+s;!l&&n.animationState&&d[f]&&n.animationState.setActive(f,a==="Start");const h=d["on"+s+a];h&&dt.postRender(()=>h(r,tw(r)))}class sk extends Ci{mount(){const{current:r}=this.node;r&&(this.unmount=ow(r,(s,a)=>(Kc(this.node,a,"Hover","Start"),l=>Kc(this.node,l,"Hover","End"))))}unmount(){}}class ok extends Ci{constructor(){super(...arguments),this.isActive=!1}onFocus(){let r=!1;try{r=this.node.current.matches(":focus-visible")}catch{r=!0}!r||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!0),this.isActive=!0)}onBlur(){!this.isActive||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!1),this.isActive=!1)}mount(){this.unmount=aa(dh(this.node.current,"focus",()=>this.onFocus()),dh(this.node.current,"blur",()=>this.onBlur()))}unmount(){}}function gc(n,r,s,a){n.current instanceof HTMLButtonElement&&n.current.disabled||Kc(n,r,"Tap",s,a)}class ak extends Ci{constructor(){super(...arguments),this.options={}}mount(){const{current:r}=this.node;r&&(this.update(),this.unmount=dw(r,(s,a)=>(gc(this.node,a,"Start"),{onComplete:(l,{success:d})=>gc(this.node,l,d?"":"Cancel"),onRepeat:()=>gc(this.node,a,"",!0)}),this.options))}update(){const{options:r,node:s}=this,{globalTapTarget:a,propagate:l,tap:d}=s.props;for(const f in r)delete r[f];Object.assign(r,d,{useGlobalTarget:a,stopPropagation:(l==null?void 0:l.tap)===!1})}unmount(){}}const Xc=new WeakMap,vc=new WeakMap,lk=n=>{const r=Xc.get(n.target);r&&r(n)},ck=n=>{n.forEach(lk)};function uk({root:n,...r}){const s=n||document;vc.has(s)||vc.set(s,{});const a=vc.get(s),l=JSON.stringify(r);return a[l]||(a[l]=new IntersectionObserver(ck,{root:n,...r})),a[l]}function dk(n,r,s){const a=uk(r);return Xc.set(n,s),a.observe(n),()=>{Xc.delete(n),a.unobserve(n)}}const fk={some:0,all:1};class pk extends Ci{constructor(){super(...arguments),this.hasEnteredView=!1,this.isInView=!1}startObserver(){var g;(g=this.stopObserver)==null||g.call(this);const{viewport:r={}}=this.node.getProps(),{root:s,margin:a,amount:l="some",once:d}=r,f={root:s?s.current:void 0,rootMargin:a,threshold:typeof l=="number"?l:fk[l]},h=v=>{const{isIntersecting:y}=v;if(this.isInView===y||(this.isInView=y,d&&!y&&this.hasEnteredView))return;y&&(this.hasEnteredView=!0),this.node.animationState&&this.node.animationState.setActive("whileInView",y);const{onViewportEnter:w,onViewportLeave:b}=this.node.getProps(),R=y?w:b;R&&R(v)};this.stopObserver=dk(this.node.current,f,h)}mount(){this.startObserver()}update(){if(typeof IntersectionObserver>"u")return;const{props:r,prevProps:s}=this.node;["amount","margin","root"].some(hk(r,s))&&this.startObserver()}unmount(){var r;(r=this.stopObserver)==null||r.call(this),this.hasEnteredView=!1,this.isInView=!1}}function hk({viewport:n={}},{viewport:r={}}={}){return s=>n[s]!==r[s]}const mk={inView:{Feature:pk},tap:{Feature:ak},focus:{Feature:ok},hover:{Feature:sk}},gk=Object.assign({renderer:ek},ik,mk);function Rt(n){const r=bi(()=>Bn(n)),{isStatic:s}=k.useContext(Ts);if(s){const[,a]=k.useState(n);k.useEffect(()=>r.on("change",a),[])}return r}function Fu(n,r){const s=Rt(r()),a=()=>s.set(r());return a(),yi(()=>{const l=()=>dt.preRender(a,!1,!0),d=n.map(f=>f.on("change",l));return a(),()=>{d.forEach(f=>f()),Sn(a)}}),s}function Ko(n,...r){const s=n.length;function a(){let l="";for(let d=0;d<s;d++){l+=n[d];const f=r[d];f&&(l+=st(f)?f.get():f)}return l}return Fu(r.filter(st),a)}function M0(n){Yo.current=[],n();const r=Fu(Yo.current,n);return Yo.current=void 0,r}function vk(n,r,s){const{isStatic:a}=k.useContext(Ts),l=()=>st(n)?n.get():n;if(a)return M0(l);const d=Rt(l());return k.useInsertionEffect(()=>s(d,n,r),[d,JSON.stringify(r)]),d}function En(n,r={}){return vk(n,r,mw)}function Jt(n,r,s,a){if(typeof n=="function")return M0(n);const d=typeof r=="function"?r:fw(r,s,a),f=Array.isArray(n)?Ah(n,d):Ah([n],([g])=>d(g)),h=Array.isArray(n)?void 0:n.accelerate;return h&&!h.isTransformed&&typeof r!="function"&&Array.isArray(s)&&(a==null?void 0:a.clamp)!==!1&&(f.accelerate={...h,times:[0,...r,1],keyframes:[s[0],...s,s[s.length-1]],isTransformed:!0}),f}function Ah(n,r){const s=bi(()=>[]);return Fu(n,()=>{s.length=0;const a=n.length;for(let l=0;l<a;l++)s[l]=n[l].get();return r(s)})}function yk(){!Pu.current&&f0();const[n]=k.useState(na.current);return n}function zu(n){return typeof n=="object"&&!Array.isArray(n)}function R0(n,r,s,a){return n==null?[]:typeof n=="string"&&zu(r)?n0(n,s,a):n instanceof NodeList?Array.from(n):Array.isArray(n)?n.filter(l=>l!=null):[n]}function xk(n,r,s){return n*(r+1)+s*r}function I0(n,r){if(r.has(n))return r.get(n);const[,s,a]=n.match(/^(.+?)([+-][\d.]+)$/)||[];return r.has(s)?Math.max(0,r.get(s)+parseFloat(a)):void 0}function wk(n,r,s,a){return typeof r=="number"?r:r.startsWith("-")||r.startsWith("+")?Math.max(0,n+parseFloat(r)):r==="<"?s:r.startsWith("<")?Math.max(0,s+parseFloat(r.slice(1))):I0(r,a)??n}function kk(n,r,s){for(let a=0;a<n.length;a++){const l=n[a];l.at>r&&l.at<s&&(oa(n,l),a--)}}function bk(n,r,s,a,l,d){kk(n,l,d);for(let f=0;f<r.length;f++)n.push({value:r[f],at:Pr(l,d,a[f]),easing:cm(s,f)})}function Sk(n,r,s=0){const a=r+1+r*s;for(let l=0;l<n.length;l++)n[l]=n[l]/a}function Ck(n,r){return n.at===r.at?n.value===null?1:r.value===null?-1:0:n.at-r.at}const Ek="easeInOut",jk=20;function Tk(n,{defaultTransition:r={},...s}={},a,l,d){const f=r.duration||.3,h=new Map,g=new Map,v={},y=new Map;let w=0,b=0,R=0;const C=(_,G)=>{let W=G;const Y=se=>typeof se=="number"?G+se:wk(b,se,w,y);for(let se=0;se<_.length;se++){const X=_[se];if(typeof X=="string"){y.set(X,b);continue}else if(!Array.isArray(X)){const me=X.at===void 0?b:Y(X.at);"sequence"in X?(w=b=me,b=C(X.sequence,me),w=me,W=Math.max(W,b)):y.set(X.name,me);continue}let[V,D,te={}]=X;te.at!==void 0&&(b=Y(te.at));let ae=0;const ge=(me,he,pe,Pe=0,je=0)=>{const de=Ak(me),{delay:K=0,times:H=xi(de),type:N=r.type||"keyframes",repeat:x,repeatType:E,repeatDelay:z=0,...L}=he;let{ease:Z=r.ease||"easeOut",duration:q}=he;pe.mixer||(pe.mixer=he.mixer);const Q=typeof K=="function"?K(Pe,je):K,F=de.length,I=Cu(N)?N:l==null?void 0:l[N||"keyframes"];if(F<=2&&I){let ne=100;if(F===2&&Rk(de)){const xe=de[1]-de[0];ne=Math.abs(xe)}const ye={...r,...L};q!==void 0&&(ye.duration=Ft(q));const $=wm(ye,ne,I);Z=$.ease,q=$.duration}q??(q=f);const J=b+Q;H.length===1&&H[0]===0&&(H[1]=1);const fe=H.length-de.length;if(fe>0&&jm(H,fe),de.length===1&&de.unshift(null),x&&x<jk){const ne=q>0?z/q:0;q=xk(q,x,z);const ye=[...de],$=[...H];Z=Array.isArray(Z)?[...Z]:[Z];const xe=[...Z],Oe=E==="reverse"||E==="mirror";let Le=ye,We=xe;Oe&&(Le=[...ye].reverse(),E==="reverse"&&(We=[...xe].reverse().map(Ge=>typeof Ge=="function"?iu(Ge):Ge)));for(let Ge=0;Ge<x;Ge++){const ce=Oe&&Ge%2===0,P=ce?Le:ye,ke=ce?We:xe,ve=(Ge+1)*(1+ne);ne>0&&(de.push(de[de.length-1]),H.push(ve),Z.push("linear")),de.push(...P);for(let be=0;be<P.length;be++)H.push($[be]+ve),Z.push(be===0?"linear":cm(ke,be-1))}Sk(H,x,ne)}const ie=J+q;bk(pe,de,Z,H,J,ie),ae=Math.max(Q+q,ae),R=Math.max(ie,R)};if(st(V)){const me=Nh(V,g);ge(D,te,Mh("default",me))}else{const me=R0(V,D,a,v),he=me.length;for(let pe=0;pe<he;pe++){D=D,te=te;const Pe=me[pe],je=Nh(Pe,g);for(const de in D)ge(D[de],Nk(te,de),Mh(de,je),pe,he)}}w=b,b+=ae,W=Math.max(W,b)}return W};C(n,0),d&&(d.duration=R,d.labels=y);const{type:A,...T}=r;return g.forEach((_,G)=>{for(const W in _){const Y=_[W];Y.sort(Ck);const se=[],X=[],V=[];for(let te=0;te<Y.length;te++){const{at:ae,value:ge,easing:me}=Y[te];se.push(ge),X.push(hs(0,R,ae)),V.push(me||"easeOut")}X[0]!==0&&(X.unshift(0),se.unshift(se[0]),V.unshift(Ek)),X[X.length-1]!==1&&(X.push(1),se.push(null)),h.has(G)||h.set(G,{keyframes:{},transition:{}});const D=h.get(G);D.keyframes[W]=se,D.transition[W]={...T,duration:R,ease:V,times:X,mixer:Y.mixer||r.mixer,...s}}}),h}function Nh(n,r){return!r.has(n)&&r.set(n,{}),r.get(n)}function Mh(n,r){return r[n]||(r[n]=[]),r[n]}function Ak(n){return Array.isArray(n)?n:[n]}function Nk(n,r){return n&&n[r]?{...n,...n[r]}:{...n}}const Mk=n=>typeof n=="number",Rk=n=>n.every(Mk);function Ik(n,r){return st(n)||typeof n=="number"||typeof n=="string"&&!zu(r)}function P0(n,r,s,a){const l=[];if(Ik(n,r))l.push(l0(n,zu(r)&&r.default||r,s&&(s.default||s)));else{if(n==null)return l;const d=R0(n,r,a),f=d.length;for(let h=0;h<f;h++){const g=d[h],v={...s};"delay"in v&&typeof v.delay=="function"&&(v.delay=v.delay(h,f)),g instanceof Element?l.push(...Gx(g,r,v,u0.get(g))):l.push(...e0(Ex(g)??Hx,g,r,v))}}return l}function Pk(n,r,s,a){var g;const l=[],d=n.map(v=>{if(Array.isArray(v)&&typeof v[0]=="function"){const y=v[0],w=Bn(0);return w.on("change",y),v.length===1?[w,[0,1]]:v.length===2?[w,[0,1],v[1]]:[w,v[1],v[2]]}return v}),f=Tk(d,r,s,{spring:la},a),h=(r==null?void 0:r.reduceMotion)??((g=r==null?void 0:r.defaultTransition)==null?void 0:g.reduceMotion);return f.forEach(({keyframes:v,transition:y},w)=>{l.push(...P0(w,v,{...y,reduceMotion:h}))}),l}let Rh=0;function ii({repeat:n=0,repeatDelay:r=0,repeatType:s="loop",delay:a=0},l,d,f){const h=l+r,g=f===void 0;if(g){const v=Math.max(0,d-a);f=h&&v>0?Math.min(n,Math.ceil(v/h-1e-9)-1):0,d=Math.min(v-f*h,l)}return s!=="loop"&&f%2&&(d=l-d),[f,g?d:a+f*h+d]}function Lk(n,r){const s=[...n],a=typeof s[0]=="function"?Math.max(1,s.length-1):2;return s[a]={...s[a],at:r},s}const Ih=(n,r)=>r===void 0?n:{name:n,at:r};function Ph(n){n.pause(),n.time=0,n.stop()}class vi{constructor(r=[],s={},a){this.options=s,this.entries=[],this.repeatIndex=0,this.prevTime=0,this.markers=[],this.labels=new Map,this.totalDuration=0,this.isDirty=!1,this.isDone=!1,this.isRebuilding=!1,this.playbackSpeed=1,this.motionScope=Cn.current,this.isKilled=!1,this.isWrapped=!1,this.stop=()=>{var l;this.flush(),(l=this.group)==null||l.stop()},this.isPaused=s.autoplay===!1,this.newFinished(),r.forEach(l=>this.add(l)),a?(this.isDirty=!1,this.isWrapped=!0,this.group=new oh(a),this.watch()):(this.invalidate(),this.flush())}add(r,s){return r instanceof vi&&r.adopt(this),this.push({item:r,at:s})}call(r,s){return this.push({item:r,at:s,marker:{name:"_m"+Rh++,time:0,callback:r}})}addPause(r,s){return this.push({item:s||{},at:r,marker:{name:"_m"+Rh++,time:0,callback:s,pause:!0}})}move(r,s){return this.entries.forEach(a=>{a.item===r&&(a.at=s)}),this.invalidate()}remove(r){return r instanceof vi&&(r.parent=void 0),this.entries=this.entries.filter(s=>s.item!==r),this.invalidate()}clear(){return this.entries=[],this.invalidate()}getLabelTime(r){return this.flush(),this.labels.get(r)}seek(r){return this.time=this.resolve(r),this}playTo(r){const s=this.resolve(r),a=this.iterationDuration,l=this.time,[d]=ii(this.options,a,l),f=ii(this.options,a,s,d)[1],h=Math.abs(this.speed);return this.speed=f<l?-h:h,this.stopAt=s,this.clock||this.invalidate(),this.play(),this}reverse(){return this.speed=-this.speed,this.play(),this}get progress(){return this.duration?this.time/this.duration:0}set progress(r){this.time=r*this.duration}get time(){var r;return((r=this.active())==null?void 0:r.time)??0}set time(r){this.flush(),this.prevTime=r,this.group&&(this.group.time=r),this.repeatIndex=this.currentRepeat()}get speed(){return this.playbackSpeed}set speed(r){this.playbackSpeed=r,this.group&&(this.group.speed=r)}get duration(){return this.flush(),this.isWrapped?this.group.duration:this.totalDuration}get iterationDuration(){return this.flush(),this.isWrapped?this.group.iterationDuration:this.totalDuration}get state(){var r;return((r=this.active())==null?void 0:r.state)??"idle"}get startTime(){var r;return((r=this.active())==null?void 0:r.startTime)??null}play(){var r;this.flush(),this.isPaused=!1,(r=this.group)==null||r.play(),this.isDone&&(this.newFinished(),this.watch())}pause(){var r;this.flush(),this.isPaused=!0,(r=this.group)==null||r.pause()}cancel(){var r;this.flush(),(r=this.group)==null||r.cancel()}complete(){var r;this.flush(),(r=this.group)==null||r.complete()}attachTimeline(r){var s;return this.flush(),this.scrollTimeline=r,this.detachScroll=(s=this.group)==null?void 0:s.attachTimeline(r),()=>{var a;this.scrollTimeline=void 0,(a=this.detachScroll)==null||a.call(this)}}then(r,s){return this.finished.then(r,s)}active(){var r;return this.flush(),(r=this.group)!=null&&r.animations.length?this.group:void 0}push(r){return this.entries.push(r),this.invalidate()}invalidate(){return this.parent?this.parent.invalidate():this.isDirty||(this.isDirty=!0,queueMicrotask(()=>this.flush())),this}flush(){this.isDirty&&!this.parent&&!this.isKilled&&this.build()}adopt(r){this.group&&(Ph(this.group),this.group=void 0),this.isDirty=!1,this.parent=r}build(){var ae;const r=this.isWrapped?this.group.iterationDuration:this.totalDuration;this.isDirty=!1,this.isWrapped=!1;const s=this.group;let a=0;s&&(this.isRebuilding=!0,this.scrollTimeline?((ae=this.detachScroll)==null||ae.call(this),s.cancel()):(a=s.animations.length?s.time:0,Ph(s)),this.isRebuilding=!1);const{defaultTransition:l,onComplete:d,onUpdate:f,onRepeat:h,onReverseComplete:g,autoplay:v,scope:y,...w}=this.options,b={};(y==null?void 0:y.reduceMotion)!==void 0&&(b.reduceMotion=y.reduceMotion),(y==null?void 0:y.skipAnimations)!==void 0&&(b.skipAnimations=y.skipAnimations),Object.assign(b,w);const R=new Map,C={},A=Cn.current;Cn.current=this.motionScope;let T;try{T=Pk(this.toSequence(R),{defaultTransition:l,...b},y,C)}finally{Cn.current=A}const _=C.labels;let G=b.duration??C.duration;const W=C.duration?G/C.duration:1;if(_.forEach((ge,me)=>_.set(me,ge*W)),this.markers=[],R.forEach((ge,me)=>{ge.time=_.get(me),_.delete(me),G=Math.max(G,ge.time),this.markers.push(ge)}),this.markers.sort((ge,me)=>ge.time-me.time),this.labels=_,this.totalDuration=G,this.clock=this.clockAnimation=void 0,this.markers.length||this.stopAt!==void 0||f||h){const ge=this.clock=Bn(0);ge.on("change",me=>ge===this.clock&&this.onClock(me)),T.unshift(this.clockAnimation=l0(ge,[0,G],{...b,duration:G,ease:"linear"}))}const Y=this.group=new oh(T),{delay:se=0,repeat:X=0,repeatDelay:V=0}=this.options,[D,te]=ii(this.options,r,a);a>se&&(a=ii(this.options,G,Math.min(te,G),D)[1]),this.isDone&&a<se+(X+1)*(G+V)-V&&this.newFinished(),this.scrollTimeline?this.detachScroll=Y.attachTimeline(this.scrollTimeline):(Y.speed=this.playbackSpeed,this.isPaused&&Y.pause(),a&&(Y.time=a)),this.repeatIndex=this.currentRepeat(),this.prevTime=a||-1,this.watch()}toSequence(r){return this.entries.map(({item:s,at:a,marker:l})=>l?(r.set(l.name,l),Ih(l.name,a)):s instanceof vi?{sequence:s.toSequence(r),at:a}:typeof s=="string"?Ih(s,a):a===void 0?s:Array.isArray(s)?Lk(s,a):{...s,at:a})}resolve(r){return this.flush(),typeof r=="number"?r:I0(r,this.labels)??this.time}currentRepeat(){var r;return ii(this.options,this.totalDuration,((r=this.clockAnimation)==null?void 0:r.time)??0)[0]}onClock(r){let s=this.prevTime;if(this.prevTime=r,this.isRebuilding)return;const{onUpdate:a,onRepeat:l,repeatType:d="loop"}=this.options;a==null||a(r);const f=this.currentRepeat(),h=f>this.repeatIndex?1:-1;for(;f!==this.repeatIndex;){const g=this.speed>0==(d==="loop"||!(this.repeatIndex%2)),v=g?this.totalDuration:0;if(this.cross(s,v))return;this.repeatIndex+=h,l==null||l(),s=d==="loop"?g?-1:1/0:v}this.cross(s,r)}cross(r,s){var f;if(r===s)return;const a=s>r,l=h=>a?h>r&&h<=s:h<r&&h>=s,d=a?this.markers:[...this.markers].reverse();for(const h of d)if(l(h.time)&&((f=h.callback)==null||f.call(h,a?1:-1),h.pause))return this.pauseAt(h.time);if(this.stopAt!==void 0&&l(this.stopAt))return this.pauseAt(this.stopAt),this.stopAt=void 0,!0}pauseAt(r){return this.pause(),this.time=ii(this.options,this.totalDuration,r,this.repeatIndex)[1],!0}watch(){const r=this.group;r.finished.then(()=>{if(r!==this.group||this.isDone)return;this.isDone=!0;const{onComplete:s,onReverseComplete:a}=this.options,l=this.speed<0&&a||s,d=this.resolveFinished;l==null||l(),d()})}newFinished(){var a;this.isDone=!1,this.finished=new Promise(l=>{this.resolveFinished=l});const{scope:r}=this.options,s=(a=this.motionScope)==null?void 0:a.add(()=>{this.isKilled=!0,this.stop()});r==null||r.animations.push(this),this.finished.then(()=>{s==null||s(),r&&oa(r.animations,this)})}}function Ok(n){return Array.isArray(n)&&n.some(r=>Array.isArray(r)||(r==null?void 0:r.sequence))}function Dk(n={}){const{scope:r,reduceMotion:s,skipAnimations:a}=n;function l(d,f,h){var w,b;const g=(w=Cn.current)==null?void 0:w.transition,v={};s!==void 0&&(v.reduceMotion=s),a!==void 0&&(v.skipAnimations=a);let y;if(Ok(d)){const R={...v,...f,scope:r};g&&(R.defaultTransition={...g,...R.defaultTransition}),R.reduceMotion=(f==null?void 0:f.reduceMotion)??((b=R.defaultTransition)==null?void 0:b.reduceMotion)??s,y=new vi(d,R)}else{const{onComplete:R,...C}=h||{},A={...v,...g,...C},{onUpdate:T}=C,_=typeof d=="number"||typeof d=="string"&&(typeof f=="string"||Array.isArray(f))?[T||(()=>{}),Array.isArray(f)?f:[d,f],{...A,onUpdate:void 0}]:[d,f,A];y=new vi([_],{...v,onComplete:R,scope:r},P0(d,f,A,r))}return y}return l}const Qc=Object.assign(Dk(),{addEffect:Cx,removeEffect:Jm}),ze=$w,Vk=n=>(n.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g)??[]).join("-").toLowerCase();function Fk(n,r,s=[]){if(r==null)throw new Error("[lucide]: iconNode is required when icon name is used");return{name:Vk(n),size:24,node:r,...s.length>0?{aliases:s}:{}}}const zk=n=>{let r="",s=!1;for(const a of n){if(a==="-"||a==="_"||a<=" "){s=r.length>0;continue}r.length===0?r+=a.toLowerCase():r+=s?a.toUpperCase():a,s=!1}return r},Bk=n=>{const r=zk(n);return r.charAt(0).toUpperCase()+r.slice(1)},Zc=(...n)=>{const r=new Set;for(const s of n)if(typeof s=="string")for(const a of s.split(/\s+/))a&&r.add(a);return[...r].join(" ")},si={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};function yc(n){return n!=null}function _k(n,r={}){var b,R;const s=r.attributeNames??{},a=C=>s[C]??C,l=n.size??n.width??si.width,d=n.size??n.height??si.height,f=((b=n.aliases)==null?void 0:b.filter(C=>typeof C=="string"&&C.trim()!=="").map(C=>`lucide-${C}`))??[],h=[...n.name?[`lucide-${n.name}`]:[],...f],g=((R=r.className)==null?void 0:R.split(" ").filter(Boolean))??[],v=r.includeDefaultClasses===!1?Zc(...g):Zc("lucide",...h,...g);let y=r.strokeWidth??si["stroke-width"];if(r.absoluteStrokeWidth){const C=Number(y)*Number(n.size??n.width??si.width)/Number(r.size??r.width??si.width);Number.isFinite(C)&&(y=C)}return["svg",{...Object.entries(si).reduce((C,[A,T])=>(C[a(A)]=T,C),{}),..."color"in r&&r.color&&{[a("stroke")]:r.color},..."size"in r&&yc(r.size)&&{[a("width")]:r.size,[a("height")]:r.size},..."width"in r&&yc(r.width)&&{[a("width")]:r.width},..."height"in r&&yc(r.height)&&{[a("height")]:r.height},[a("stroke-width")]:y,...v&&{[a("class")]:v},[a("viewBox")]:`0 0 ${l} ${d}`,...r.hasA11yProp===!1?{[a("aria-hidden")]:"true"}:{},..."attributes"in r&&r.attributes},n.node.map(C=>{const[A,T,_]=C,G=r.nonScalingStroke?{[a("vector-effect")]:"non-scaling-stroke",...T}:T;return _?[A,G,_]:[A,G]})]}function Uk(n,r={}){return _k(n,{...r,attributeNames:{...r.attributeNames,class:"className","stroke-width":"strokeWidth","stroke-linecap":"strokeLinecap","stroke-linejoin":"strokeLinejoin","vector-effect":"vectorEffect"}})}const Wk=n=>{if(n==null||typeof n!="object")return!1;for(const r in n)if(Object.prototype.hasOwnProperty.call(n,r)&&(r.startsWith("aria-")||r==="role"||r==="title")&&n[r]!=null)return!0;return!1},qk=k.createContext({}),Gk=()=>k.useContext(qk),Hk=k.forwardRef(({color:n,size:r,width:s,height:a,strokeWidth:l,absoluteStrokeWidth:d,nonScalingStroke:f,className:h="",children:g,iconNode:v=[],icon:y={node:v,aliases:[],size:24},...w},b)=>{const{size:R=24,strokeWidth:C=2,absoluteStrokeWidth:A=!1,nonScalingStroke:T=!1,color:_="currentColor",className:G=""}=Gk()??{},W=Wk(w),[Y,se,X=[]]=Uk(y,{color:n??_,width:s??r??R,height:a??r??R,strokeWidth:l??C,absoluteStrokeWidth:d??A,nonScalingStroke:f??T,className:Zc(G,h),hasA11yProp:W,attributes:w});return k.createElement(Y,{ref:b,...se},[...X.map(([V,D])=>k.createElement(V,D)),...Array.isArray(g)?g:[g]])});function hn(n,r=[],s=[]){const a=typeof n=="string"?Fk(n,r,s):n,l=k.forwardRef(({className:d,...f},h)=>k.createElement(Hk,{ref:h,icon:a,className:d,...f}));return a.name&&(l.displayName=Bk(a.name)),l}const L0={name:"arrow-right",size:24,node:[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]};L0.node;const Yk=hn(L0),O0={name:"arrow-up-right",size:24,node:[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]};O0.node;const Jc=hn(O0),D0={name:"check",size:24,node:[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]};D0.node;const V0=hn(D0),F0={name:"chevron-down",size:24,node:[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]};F0.node;const Kk=hn(F0),z0={name:"chevron-left",size:24,node:[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]};z0.node;const Xk=hn(z0),B0={name:"chevron-right",size:24,node:[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]};B0.node;const Qk=hn(B0),_0={name:"loader-circle",size:24,node:[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]],aliases:["loader-2"]};_0.node;const Zk=hn(_0),U0={name:"package",size:24,node:[["path",{d:"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",key:"1a0edw"}],["path",{d:"M12 22V12",key:"d0xqtd"}],["polyline",{points:"3.29 7 12 12 20.71 7",key:"ousv84"}],["path",{d:"m7.5 4.27 9 5.15",key:"1c824w"}]]};U0.node;const Jk=hn(U0),W0={name:"shopping-basket",size:24,node:[["path",{d:"m15 11-1 9",key:"5wnq3a"}],["path",{d:"m19 11-4-7",key:"cnml18"}],["path",{d:"M2 11h20",key:"3eubbj"}],["path",{d:"m3.5 11 1.6 7.4a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6l1.7-7.4",key:"yiazzp"}],["path",{d:"M4.5 15.5h15",key:"13mye1"}],["path",{d:"m5 11 4-7",key:"116ra9"}],["path",{d:"m9 11 1 9",key:"1ojof7"}]]};W0.node;const $k=hn(W0),q0={name:"shopping-cart",size:24,node:[["path",{d:"m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18",key:"uebgi3"}],["path",{d:"M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25",key:"1j7c9p"}],["circle",{cx:"18",cy:"20",r:"2",key:"t9985n"}],["circle",{cx:"8",cy:"20",r:"2",key:"ckkr5m"}]]};q0.node;const e2=hn(q0),G0={name:"utensils",size:24,node:[["path",{d:"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2",key:"cjf0a3"}],["path",{d:"M7 2v20",key:"1473qp"}],["path",{d:"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7",key:"1kxujs"}]],aliases:["fork-knife"]};G0.node;const t2=hn(G0),Rr=(...n)=>n.filter(Boolean).join(" "),zn=[.16,1,.3,1],oi={delays:{nav:0,first:.1,last:.25,portrait:.4,book:.6,pad:.7,intro:.8,socials:1.15},letterStagger:.055,depth:{portrait:14,first:6,last:9},letter:{perCharacter:.075,pauseAfterPunctuation:.36,beforeSeal:1.4,press:.8,sealHold:4.8},bookTilt:14,bookOpen:34,bookCycle:3,spotlight:{radius:145,readyAfter:2.1},cursor:{dot:10,ring:44,disc:72,readLabel:"Click"}},n2={drawAt:.1,drawDuration:.75,floodAt:.7,floodDuration:.65,openAt:1.4,openDuration:.85,fontTimeout:1.2},Xo={finePointer:"(hover: hover) and (pointer: fine)",composition:"(min-width: 1024px) and (min-aspect-ratio: 5/4)",reducedMotion:"(prefers-reduced-motion: reduce)"},r2={eyebrow:"",greeting:"",stamp:"",postmark:"",seal:"",sealing:"",messages:[],counter:""},H0=k.createContext(null),tn=()=>{const n=k.useContext(H0);if(!n)throw new Error("Elias parts must render inside <Elias>");return n},Un=()=>{const{REDUCED:n}=tn(),r=yk();return n??r},Y0=k.createContext(!0),Lr=()=>k.useContext(Y0),K0=k.createContext(!0),X0=()=>k.useContext(K0),Qo=n=>{const r=k.useCallback(s=>{const a=window.matchMedia(n);return a.addEventListener("change",s),()=>a.removeEventListener("change",s)},[n]);return k.useSyncExternalStore(r,()=>window.matchMedia(n).matches,()=>!1)},kt=(n,r,s=1)=>n?{duration:0}:{delay:r,duration:s,ease:zn},i2=n=>u.jsxs("svg",{width:"0",height:"0","aria-hidden":!0,focusable:"false",className:"absolute",...n,children:[u.jsxs("filter",{id:"ea-ink-duotone",colorInterpolationFilters:"sRGB",children:[u.jsx("feColorMatrix",{type:"matrix",values:"0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0 0 0 1 0"}),u.jsxs("feComponentTransfer",{children:[u.jsx("feFuncR",{type:"table",tableValues:"0.090 0.25 0.110 0.965"}),u.jsx("feFuncG",{type:"table",tableValues:"0.078 0.215 0.878 0.957"}),u.jsx("feFuncB",{type:"table",tableValues:"0.071 0.195 0.231 0.941"})]})]}),u.jsxs("filter",{id:"ea-ink-outline",children:[u.jsx("feMorphology",{in:"SourceAlpha",operator:"erode",radius:"2",result:"inside"}),u.jsx("feComposite",{in:"SourceGraphic",in2:"inside",operator:"out"})]})]}),s2=n=>{const r=Array.from({length:20},(s,a)=>({x:20+a%5*15,y:84+Math.floor(a/5)*11,marked:a===12}));return u.jsxs("svg",{viewBox:"0 0 100 139",preserveAspectRatio:"xMidYMid slice","aria-hidden":!0,...n,children:[u.jsx("rect",{width:"100",height:"139",fill:"#d3e6f1"}),r.map(s=>u.jsx("circle",{cx:s.x,cy:s.y,r:s.marked?5:3.4,fill:s.marked?"#4ef568":"#a3c8de"},`${s.x}-${s.y}`))]})},o2=n=>u.jsxs("svg",{viewBox:"0 0 100 139",preserveAspectRatio:"xMidYMid slice","aria-hidden":!0,...n,children:[u.jsx("rect",{width:"100",height:"139",fill:"#d3e3d2"}),u.jsx("circle",{cx:"70",cy:"86",r:"30",fill:"#e6efdf"}),u.jsx("circle",{cx:"70",cy:"86",r:"14",fill:"#f6efd9"}),u.jsx("rect",{x:"12",y:"112",width:"56",height:"10",rx:"1.5",fill:"#8fb59a"}),u.jsx("rect",{x:"18",y:"102",width:"46",height:"10",rx:"1.5",fill:"#a9c8b1"}),u.jsx("rect",{x:"14",y:"92",width:"40",height:"10",rx:"1.5",fill:"#f2e9d6"}),u.jsx("rect",{x:"0",y:"122",width:"100",height:"17",fill:"#bcd4bd"})]}),a2=n=>u.jsxs("svg",{viewBox:"0 0 100 139",preserveAspectRatio:"xMidYMid slice","aria-hidden":!0,...n,children:[u.jsx("rect",{width:"100",height:"139",fill:"#e2daf0"}),u.jsx("circle",{cx:"84",cy:"30",r:"7",fill:"#f6f1fb"}),u.jsx("path",{d:"M92 139c-10-14-34-14-30-28s24-12 14-26-46-6-50-18",fill:"none",stroke:"#b4a6d8",strokeWidth:"8",strokeLinecap:"round"}),u.jsxs("g",{fill:"#f6f1fb",children:[u.jsx("circle",{cx:"79",cy:"128",r:"1.6"}),u.jsx("circle",{cx:"65",cy:"116",r:"1.6"}),u.jsx("circle",{cx:"73",cy:"100",r:"1.6"}),u.jsx("circle",{cx:"60",cy:"88",r:"1.6"}),u.jsx("circle",{cx:"42",cy:"82",r:"1.6"})]})]}),l2=n=>u.jsxs("svg",{viewBox:"0 0 100 139",preserveAspectRatio:"xMidYMid slice","aria-hidden":!0,...n,children:[u.jsx("rect",{width:"100",height:"139",fill:"#dcf7e1"}),u.jsx("circle",{cx:"50",cy:"96",r:"38",fill:"#eafbeb"}),u.jsx("path",{d:"M20 96a30 30 0 0 1 60 0Z",fill:"#1ce03b"}),u.jsx("rect",{y:"96",width:"100",height:"43",fill:"#c5eccb"}),u.jsx("rect",{x:"14",y:"104",width:"72",height:"2.4",rx:"1.2",fill:"#9ed8a7"}),u.jsx("rect",{x:"24",y:"112",width:"52",height:"2.4",rx:"1.2",fill:"#9ed8a7"}),u.jsx("rect",{x:"34",y:"120",width:"32",height:"2.4",rx:"1.2",fill:"#9ed8a7"})]}),c2=({label:n,icon:r="right",href:s,disabled:a=!1,onClick:l,className:d})=>{const f=r==="up-right"?Jc:Yk,h=Rr("ea-cta",r==="up-right"&&"ea-cta-diagonal",d),g=u.jsxs(u.Fragment,{children:[u.jsx("span",{className:"ea-cta-label",children:n}),u.jsxs("span",{"aria-hidden":!0,className:"ea-cta-mark",children:[u.jsx(f,{className:"ea-cta-arrow ea-cta-arrow-out",strokeWidth:2}),u.jsx(f,{className:"ea-cta-arrow ea-cta-arrow-in",strokeWidth:2})]})]});return s?u.jsx("a",{href:s,className:h,onClick:l,children:g}):u.jsx("button",{type:"button",className:h,disabled:a,onClick:l,children:g})},u2=(n,r)=>{const s=document.createElement("canvas").getContext("2d");if(!s)return[];const a=getComputedStyle(n),l=a.textTransform==="uppercase"?r.toUpperCase():r;s.font=`${a.fontWeight} 100px ${a.fontFamily}`;const d=f=>s.measureText(f).width;return[...l].map((f,h)=>{const g=l[h+1];return g?(d(f+g)-d(f)-d(g))/100:0})},Lh=({text:n,delay:r,from:s,reverse:a=!1,decorateO:l=!1})=>{const{MOTION:d}=tn(),[f,h]=k.useState([]),g=k.useRef(null),v=Un(),y=Lr(),w=[...n],b=s==="below"?"105%":"-105%";return k.useEffect(()=>{let R=!0;return document.fonts.ready.then(()=>{R&&g.current&&h(u2(g.current,n))}),()=>{R=!1}},[n]),u.jsx("span",{ref:g,"aria-hidden":!0,className:"inline-block whitespace-nowrap",children:w.map((R,C)=>{const A=a?w.length-1-C:C,T=l&&R.toUpperCase()==="O";return u.jsx("span",{className:Rr("ea-letter-mask inline-block",T&&"rivo-o-mask"),style:f[C]?{marginRight:`${f[C]}em`}:void 0,children:u.jsxs(ze.span,{className:Rr("inline-block",T&&"relative"),initial:{transform:`translateY(${b})`},animate:y?{transform:"translateY(0%)"}:void 0,transition:kt(v,r+A*d.letterStagger,1.05),children:[R,T&&u.jsxs("span",{"aria-hidden":!0,className:"rivo-o-face",children:[u.jsx("span",{className:"rivo-o-inner-tint"}),u.jsx("img",{src:"/eyebrow.png",alt:"",className:"rivo-o-eyebrow"}),u.jsx("img",{src:"/glass.png",alt:"",className:"rivo-o-glass"}),u.jsx("img",{src:"/smile.png",alt:"",className:"rivo-o-smile"}),u.jsx("img",{src:encodeURI("/Three Black Burst Accent Rays.png"),alt:"",className:"rivo-o-rays"})]})]})},`${R}-${C}`)})})},Oh={stiffness:420,damping:34,mass:.5},d2=n=>n instanceof Element?n.closest(".ea-book-frame")?"read":n.closest("a, button")?"link":"dot":"dot",f2=()=>{const[n,r]=k.useState("dot"),s=k.useRef(null),a=k.useRef("dot"),l=Rt(-100),d=Rt(-100),f=Rt(0),h=En(l,Oh),g=En(d,Oh),{MOTION:v}=tn(),{dot:y,ring:w,disc:b,readLabel:R}=v.cursor;return k.useEffect(()=>{var _;const C=(_=s.current)==null?void 0:_.parentElement;if(!C)return;const A=G=>{const W=C.getBoundingClientRect(),Y=d2(G.target);l.set(G.clientX-W.left),d.set(G.clientY-W.top),f.set(1),Y!==a.current&&(a.current=Y,r(Y))},T=()=>f.set(0);return C.addEventListener("pointermove",A,{passive:!0}),C.addEventListener("pointerleave",T),()=>{C.removeEventListener("pointermove",A),C.removeEventListener("pointerleave",T)}},[l,d,f]),u.jsxs("div",{ref:s,"aria-hidden":!0,className:"pointer-events-none absolute inset-0 z-[60] overflow-hidden",children:[u.jsxs(ze.div,{className:"absolute top-0 left-0",style:{x:h,y:g,opacity:f},children:[u.jsx(ze.div,{className:"border-ea-accent absolute rounded-full border-[1.5px]",style:{width:w,height:w,left:-w/2,top:-w/2},initial:{transform:"scale(0.2)",opacity:0},animate:n==="link"?{transform:"scale(1)",opacity:1}:{transform:"scale(0.2)",opacity:0},transition:{duration:.35,ease:zn}}),u.jsx(ze.div,{className:"bg-ea-accent text-ea-ink absolute grid place-items-center rounded-full text-[11px] font-medium tracking-[0.18em] uppercase",style:{width:b,height:b,left:-b/2,top:-b/2},initial:{transform:"scale(0)",opacity:0},animate:n==="read"?{transform:"scale(1)",opacity:1}:{transform:"scale(0)",opacity:0},transition:{duration:.4,ease:zn},children:R})]}),u.jsx(ze.div,{className:"absolute top-0 left-0",style:{x:l,y:d,opacity:f},children:u.jsx(ze.div,{className:"bg-ea-accent ring-ea-page absolute rounded-full ring-2",style:{width:y,height:y,left:-y/2,top:-y/2},animate:{transform:n==="dot"?"scale(1)":n==="link"?"scale(0.5)":"scale(0)"},transition:{duration:.3,ease:zn}})})]})},Dh=[.76,0,.24,1],xc={fromRadius:70,toRadius:760},p2=({onOpen:n})=>{const{INTRO:r,NAME:s,SPLASH:a}=tn(),[l,d]=k.useState(!1),[f,h]=k.useState(!1),g=k.useRef(!1),v=k.useId(),y=Rt(0),w=Jt(y,A=>A-1),b=Ko`radial-gradient(circle ${y}px at 50% 50%, transparent ${w}px, #000 ${y}px)`,R=k.useId(),C=k.useCallback(()=>{if(g.current)return;g.current=!0,n();const A=Math.hypot(window.innerWidth,window.innerHeight)/2+24;Qc(y,A,{duration:a.openDuration,ease:Dh}).then(()=>h(!0))},[y,n]);return k.useEffect(()=>{let A=!0;const T=new Promise(_=>window.setTimeout(_,a.fontTimeout*1e3));return Promise.race([document.fonts.ready,T]).then(()=>{A&&d(!0)}),()=>{A=!1}},[]),k.useEffect(()=>{if(!l)return;const A=window.setTimeout(C,a.openAt*1e3);return()=>window.clearTimeout(A)},[l,C]),k.useEffect(()=>{if(f)return;const A=document.documentElement,T=A.style.overflow;return A.style.overflow="hidden",window.addEventListener("keydown",C),()=>{A.style.overflow=T,window.removeEventListener("keydown",C)}},[f,C]),f?null:u.jsxs(ze.div,{"aria-hidden":!0,className:"ea-splash bg-ea-ink fixed top-0 left-0 z-50 flex h-svh w-full flex-col",style:{maskImage:b,WebkitMaskImage:b},onPointerDown:C,children:[u.jsx("div",{className:"ea-wrap flex h-19 shrink-0 items-center",children:u.jsx(ze.p,{className:"text-ea-page/70 flex gap-[0.6em] text-[11px] font-medium tracking-[0.2em] uppercase",initial:{opacity:0},animate:l?{opacity:1}:void 0,transition:{delay:.2,duration:.8},children:r.roles.map((A,T)=>u.jsxs(k.Fragment,{children:[T>0&&u.jsx("span",{className:"text-ea-accent",children:"/"}),u.jsx("span",{children:A})]},A))})}),u.jsx("div",{className:"pointer-events-none absolute inset-0 flex items-center justify-center",children:u.jsxs("svg",{viewBox:"0 23 1000 414",className:"ea-splash-name font-ea-display font-black",children:[u.jsxs("defs",{children:[u.jsx("clipPath",{id:R,children:u.jsx(ze.rect,{x:0,y:0,width:1e3,height:440,style:{originX:0},initial:{scaleX:0},animate:l?{scaleX:1}:void 0,transition:{delay:a.drawAt,duration:a.drawDuration,ease:zn}})}),u.jsx("clipPath",{id:v,children:u.jsx(ze.circle,{cx:0,cy:230,r:xc.fromRadius,initial:{x:-260,scale:1},animate:l?{x:500,scale:xc.toRadius/xc.fromRadius}:void 0,transition:{delay:a.floodAt,duration:a.floodDuration,ease:Dh}})})]}),u.jsxs("g",{clipPath:`url(#${R})`,filter:"url(#ea-ink-outline)",textAnchor:"middle",children:[u.jsx("text",{x:500,y:255,fontSize:300,letterSpacing:"0.02em",fill:"var(--color-ea-accent)",children:s.first.toUpperCase()}),u.jsx("text",{x:500,y:424,fontSize:196,letterSpacing:"0.02em",fill:"var(--color-ea-page)",children:s.last.toUpperCase()})]}),u.jsxs("g",{clipPath:`url(#${v})`,textAnchor:"middle",children:[u.jsx("text",{x:500,y:255,fontSize:300,letterSpacing:"0.02em",fill:"var(--color-ea-accent)",children:s.first.toUpperCase()}),u.jsx("text",{x:500,y:424,fontSize:196,letterSpacing:"0.02em",fill:"var(--color-ea-page)",children:s.last.toUpperCase()})]})]})})]})},Vh=({label:n,href:r,active:s=!1,step:a})=>{const{MOTION:l}=tn(),d=Un(),f=Lr();return u.jsx(ze.li,{initial:{opacity:0,transform:"translateY(8px)"},animate:f?{opacity:1,transform:"translateY(0px)"}:void 0,transition:kt(d,l.delays.nav+.15+a*.08,.8),children:u.jsx("a",{href:r,"aria-current":s?"page":void 0,className:Rr("ea-nav-link inline-flex min-h-10 items-center gap-2 font-medium uppercase",s?"text-ea-accent":"text-ea-ink"),children:u.jsxs("span",{className:"ea-roll",children:[u.jsx("span",{children:n}),u.jsx("span",{"aria-hidden":!0,children:n})]})})})},h2=()=>{const{BRAND:n,MOTION:r,NAV_CTA:s,NAV_EXTRA:a,NAV_LINKS:l,NAV_STATUS:d}=tn(),f=Un(),h=Lr(),{left:g,right:v}=l;return u.jsx("header",{className:"ea-wrap relative z-40",children:u.jsxs("nav",{"aria-label":"Main",className:"ea-nav",children:[u.jsx("a",{href:n.href,"aria-label":n.name,className:"ea-nav-logo font-ea-display text-ea-accent overflow-y-clip leading-none font-black tracking-[-0.045em] uppercase",children:u.jsx(ze.span,{className:"block",initial:{transform:"translateY(105%)"},animate:h?{transform:"translateY(0%)"}:void 0,transition:kt(f,r.delays.nav,.9),children:n.logoSrc?u.jsx("img",{src:n.logoSrc,alt:n.name,className:"block h-9 w-auto max-w-[140px] rounded-lg object-contain",onError:y=>{const w=y.currentTarget;w.dataset.fallbackApplied||!n.fallbackLogoSrc||(w.dataset.fallbackApplied="true",w.src=n.fallbackLogoSrc)}}):n.name})}),u.jsxs(ze.p,{className:"ea-nav-status",initial:{opacity:0},animate:h?{opacity:1}:void 0,transition:kt(f,r.delays.nav+.5,.8),children:[u.jsx("span",{"aria-hidden":!0,className:"ea-nav-status-dot"}),d.label,u.jsx("span",{"aria-hidden":!0,className:"text-ea-accent",children:"·"}),u.jsx("span",{className:"text-ea-ink",children:d.detail})]}),u.jsx("ul",{className:"ea-nav-left",children:g.map((y,w)=>u.jsx(Vh,{...y,step:g.length-1-w},w))}),u.jsx("ul",{className:"ea-nav-right",children:v.map((y,w)=>u.jsx(Vh,{...y,step:w},w))}),u.jsxs(ze.div,{className:"ea-nav-cta",initial:{opacity:0,transform:"translateY(8px)"},animate:h?{opacity:1,transform:"translateY(0px)"}:void 0,transition:kt(f,r.delays.nav+.15+v.length*.08,.8),children:[a,s&&u.jsx(c2,{label:s.label,href:s.href,onClick:s.onClick,icon:"up-right"})]})]})})},Uo={hidden:{opacity:0,transform:"translateY(0.45em)",clipPath:"inset(0% 0% 100% 0%)"},shown:{opacity:1,transform:"translateY(0em)",clipPath:"inset(-20% -5% -35% -5%)"}},m2=()=>{const{INTRO:n,MOTION:r}=tn(),s=Un(),a=Lr(),l=r.delays.intro;return u.jsxs("div",{className:"ea-intro",children:[u.jsx(ze.p,{className:"ea-intro-roles text-ea-ink font-medium uppercase",initial:Uo.hidden,animate:a?Uo.shown:void 0,transition:kt(s,l,.9),children:n.roles.map((d,f)=>u.jsxs(k.Fragment,{children:[f>0&&u.jsx("span",{"aria-hidden":!0,className:"text-ea-accent",children:"/"}),u.jsx("span",{children:d})]},f))}),u.jsx("p",{className:"ea-intro-headline text-ea-ink font-medium",children:n.headline.map((d,f)=>u.jsx(ze.span,{className:"block",initial:Uo.hidden,animate:a?Uo.shown:void 0,transition:kt(s,l+.1+f*.09,1),children:d},f))}),u.jsx(ze.hr,{className:"ea-intro-rule bg-ea-accent origin-left border-0",initial:{transform:"scaleX(0)"},animate:a?{transform:"scaleX(1)"}:void 0,transition:kt(s,l+.45,.9)}),u.jsx(ze.p,{className:"ea-intro-description text-ea-muted font-light",initial:{opacity:0,transform:"translateY(10px)"},animate:a?{opacity:1,transform:"translateY(0px)"}:void 0,transition:kt(s,l+.55,.9),children:n.description})]})},g2=()=>{const{MOTION:n,SOCIAL_LINKS:r,SOCIAL_CONTENT:s}=tn(),a=Un(),l=Lr(),d=f=>kt(a,n.delays.socials+f*.07,.8);return s?u.jsx(ze.div,{className:"ea-socials",initial:{opacity:0,transform:"translateY(8px)"},animate:l?{opacity:1,transform:"translateY(0px)"}:void 0,transition:d(0),children:s}):u.jsx("ul",{"aria-label":"Social links",className:"ea-socials text-ea-ink flex items-center gap-2.5 text-[14px] lg:gap-2 lg:text-[13px]",children:r.map((f,h)=>u.jsxs(k.Fragment,{children:[h>0&&u.jsx(ze.li,{"aria-hidden":!0,className:"text-ea-accent",initial:{opacity:0},animate:l?{opacity:1}:void 0,transition:d(h*2-1),children:"/"}),u.jsx(ze.li,{initial:{opacity:0,transform:"translateY(8px)"},animate:l?{opacity:1,transform:"translateY(0px)"}:void 0,transition:d(h*2),children:u.jsx("a",{href:f.href,target:"_blank",rel:"noreferrer",className:"ea-link inline-flex min-h-10 items-center",children:f.label})})]},f.label))})},Fh=()=>{const n=new Date;return n.setDate(n.getDate()+1),n.toLocaleDateString("en-US",{month:"short",day:"numeric"})},zh=n=>String(n).padStart(2,"0"),v2=({date:n})=>{const{LETTER:r}=tn(),s=Un(),a=(l,d)=>s?{duration:0}:{delay:l,duration:d,ease:zn};return u.jsxs("span",{"aria-hidden":!0,className:"ea-envelope",children:[u.jsx(ze.span,{className:"ea-envelope-letter",initial:{transform:"translateY(-78%)"},animate:{transform:"translateY(6%)"},transition:a(.2,1.05)}),u.jsx("span",{className:"ea-envelope-side ea-envelope-left"}),u.jsx("span",{className:"ea-envelope-side ea-envelope-right"}),u.jsx("span",{className:"ea-envelope-bottom"}),u.jsx(ze.span,{className:"ea-envelope-flap",initial:{transform:"rotateX(180deg)",opacity:0},animate:{transform:"rotateX(0deg)",opacity:1},transition:a(1.2,.95),children:u.jsx("span",{className:"ea-envelope-flap-shape"})}),u.jsx(ze.span,{className:"ea-wax-seal font-ea-display",initial:{transform:"scale(2.2)",opacity:0},animate:{transform:"scale(1)",opacity:1},transition:a(2.25,.55),children:r.seal}),u.jsxs(ze.span,{className:"ea-postmark",initial:{transform:"scale(1.7) rotate(-34deg)",opacity:0},animate:{transform:"scale(1) rotate(-12deg)",opacity:1},transition:a(2.75,.55),children:[u.jsx("span",{children:r.postmark}),u.jsx("span",{className:"ea-postmark-date",children:n})]})]})},y2=()=>{var G,W;const{LETTER:n,MOTION:r}=tn(),[s,a]=k.useState(0),[l,d]=k.useState(0),[f,h]=k.useState("typing"),g=k.useRef({step:"",ms:0}),v=Un(),y=Lr(),w=X0(),b=r.letter,R=((G=n.greetings)==null?void 0:G[s])??n.greeting,C=n.messages[s],A=v?C:C.slice(0,l),T=A.length===C.length,_=v?{duration:0}:{duration:.75,ease:zn};return k.useEffect(()=>{if(!y||v||!w)return;let Y,se;if(f==="typing"&&l<C.length){const ae=C[l-1]??"";Y=b.perCharacter+(/[,.]/.test(ae)?b.pauseAfterPunctuation:0),se=()=>d(ge=>ge+1)}else f==="typing"?(Y=b.beforeSeal,se=()=>h("pressing")):f==="pressing"?(Y=b.press,se=()=>h("sealing")):(Y=b.sealHold,se=()=>{a(ae=>(ae+1)%n.messages.length),d(0),h("typing")});const X=`${s}:${f}:${l}`,V=g.current.step===X?g.current.ms:0,D=performance.now()-V,te=window.setTimeout(se,Math.max(0,Y*1e3-V));return()=>{g.current={step:X,ms:performance.now()-D},window.clearTimeout(te)}},[y,v,w,s,f,l,C,b]),u.jsxs(ze.section,{"aria-label":n.eyebrow,className:"ea-pad",initial:{clipPath:"inset(0% 0% 0% 100%)"},animate:y?{clipPath:"inset(-10% -10% 0% -10%)"}:void 0,transition:kt(v,r.delays.pad,1.15),children:[u.jsx("p",{className:"sr-only",children:`${R} ${n.messages[0]}`}),u.jsx("div",{"aria-hidden":!0,className:"ea-pad-inner",children:u.jsx(E0,{mode:"wait",initial:!1,children:f!=="sealing"?u.jsxs(ze.div,{className:"ea-letter-sheet",initial:{opacity:0,transform:"translateY(28px) rotate(-1.4deg)"},animate:{opacity:1,transform:"translateY(0px) rotate(-1.4deg)"},exit:{opacity:0,transform:"translateY(40px) scale(0.94) rotate(-1.4deg)"},transition:_,children:[u.jsx("p",{className:"ea-letter-eyebrow",children:n.eyebrow}),u.jsx("span",{className:Rr("ea-letter-stamp",T&&"is-ready",f==="pressing"&&"is-pressed"),children:n.stamp}),u.jsx("p",{className:"ea-letter-greeting",children:R}),u.jsxs("p",{className:"ea-letter-field ea-letter-read",children:[A,f==="typing"&&!v&&u.jsx("span",{className:"ea-letter-caret"})]}),((W=n.attachments)==null?void 0:W[s])&&n.attachments[s].length>0&&u.jsx("div",{className:"ea-letter-photos",children:n.attachments[s].map((Y,se)=>u.jsx("span",{className:"ea-letter-photo-frame",style:{transform:`rotate(${se===0?-2.5:se===1?1.8:-1.2}deg)`},children:u.jsx("img",{src:encodeURI(Y.src),alt:Y.alt,className:"ea-letter-photo-img"})},Y.src))}),u.jsxs("p",{className:"ea-letter-meta",children:[n.counter," ",zh(s+1)," / ",zh(n.messages.length)]})]},`sheet-${s}`):u.jsxs(ze.div,{className:"ea-letter-envelope-view",initial:{opacity:0},animate:{opacity:1},exit:{opacity:0,x:"70%",rotate:8},transition:v?{duration:0}:{duration:.9,ease:[.6,0,.35,1]},children:[u.jsxs("p",{className:"ea-letter-eyebrow",children:[n.sealing," · ",Fh()]}),u.jsx(v2,{date:Fh()})]},`envelope-${s}`)})})]})},x2={sunrise:l2,lamp:o2,path:a2,days:s2},wc={stiffness:160,damping:20,mass:.7},w2={stiffness:90,damping:17,mass:.9},Bh={rotateY:-24,rotateX:6},k2=()=>{const{BOOK_CARD:n,BOOKS:r,MOTION:s,NAME:a}=tn(),[l,d]=k.useState(0),[f,h]=k.useState(!1),[g,v]=k.useState(!1),[y,w]=k.useState(!1),b=k.useRef(null),R=k.useRef(null),C=Un(),A=Lr(),T=X0(),_=Qo(Xo.finePointer),G=Rt(0),W=Rt(0),Y=Rt(0),se=Rt(0),X=En(G,wc),V=En(W,wc),D=En(Y,wc),te=En(se,w2),ae=Jt([X,te],([q,Q])=>(Bh.rotateY+q*s.bookTilt)*(1-Q)+q*3*Q),ge=Jt([V,te],([q,Q])=>(Bh.rotateX-q*s.bookTilt*.5)*(1-Q)-q*2*Q),me=Jt(te,q=>`${q*50}%`),he=Jt(te,q=>1+q*.2),pe=Jt(te,q=>1+q*1.1),Pe=Jt([D,te],([q,Q])=>-Math.max(q*s.bookOpen,Q*178)),je=_&&!C,{delays:de}=s,K=r[l],H=x2[K.art],N={rotateY:ae,rotateX:ge,x:me,scale:he,"--ea-cover":K.colors.cover,"--ea-cover-type":K.colors.type,"--ea-spine":K.colors.spine},x=()=>{h(!1),se.set(0)};k.useEffect(()=>{if(!f)return;const q=Q=>{Q.key==="Escape"&&x()};return window.addEventListener("keydown",q),()=>window.removeEventListener("keydown",q)}),k.useEffect(()=>()=>{b.current&&window.clearTimeout(b.current)},[]);const E=()=>{if(Y.set(0),K.showcase){v(!0),d(q=>(q+1)%r.length);return}if(!f){h(!0),C&&te.jump(1),se.set(1);return}x(),C&&te.jump(0),b.current=window.setTimeout(()=>{v(!0),d(q=>(q+1)%r.length)},C?0:650)};k.useEffect(()=>{var I;if(!A||y||f||C||!T)return;const q=((I=R.current)==null?void 0:I.index)===l?R.current.ms:0,Q=performance.now()-q,F=window.setTimeout(()=>{v(!0),d(J=>(J+1)%r.length)},Math.max(0,s.bookCycle*1e3-q));return()=>{R.current={index:l,ms:performance.now()-Q},window.clearTimeout(F)}},[A,y,f,C,T,l]),k.useEffect(()=>{R.current=null},[y,f]);const z=()=>{w(!0),je&&!f&&Y.set(1)},L=q=>{if(!je)return;const Q=q.currentTarget.getBoundingClientRect();G.set((q.clientX-Q.left)/Q.width*2-1),W.set((q.clientY-Q.top)/Q.height*2-1)},Z=()=>{w(!1),G.set(0),W.set(0),Y.set(0)};return u.jsxs("figure",{className:"ea-book",children:[u.jsx(ze.button,{type:"button","aria-expanded":f,"aria-label":`${f?n.close:n.open} ${K.title}`,className:"ea-book-frame block w-full overflow-hidden",initial:{clipPath:"inset(0% 0% 100% 0%)"},animate:A?{clipPath:"inset(0% 0% 0% 0%)"}:void 0,transition:kt(C,de.book,1.05),onPointerEnter:z,onPointerMove:L,onPointerLeave:Z,onClick:E,children:u.jsxs("span",{"aria-hidden":!0,className:"ea-book-stage",children:[!K.showcase&&u.jsx(ze.span,{className:"ea-book-shadow",style:{scaleX:pe}}),u.jsx(E0,{initial:!1,children:u.jsx(ze.span,{className:"ea-book-slot",initial:{transform:"translateX(100%)"},animate:{transform:"translateX(0%)"},exit:{transform:"translateX(-100%)"},transition:C?{duration:0}:{duration:.9,ease:[.65,0,.35,1]},children:K.showcase&&K.coverImage?u.jsx("span",{className:"rivo-hero-showcase-box",style:{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",padding:"12px",borderRadius:"10px",background:K.colors.cover||"#ffffff",overflow:"hidden"},children:u.jsx("img",{src:encodeURI(K.coverImage),alt:K.title,style:{maxWidth:"100%",maxHeight:"100%",width:"auto",height:"auto",objectFit:"contain",display:"block",filter:"drop-shadow(0 8px 16px rgba(15, 20, 16, 0.14))"}})}):u.jsxs(ze.span,{className:"ea-book-3d",style:N,initial:g?!1:{y:"18%",opacity:0},animate:A?{y:"0%",opacity:1}:void 0,transition:kt(C,de.book+.35,1.1),children:[u.jsx("span",{className:"ea-book-back"}),u.jsx("span",{className:"ea-book-edge"}),u.jsx("span",{className:"ea-book-spine",children:u.jsx("span",{children:K.title})}),u.jsxs("span",{className:"ea-book-page",children:[u.jsx("span",{className:"ea-book-page-text",children:K.text}),u.jsx("span",{className:"ea-book-folio",children:n.folio})]}),u.jsx("span",{className:"ea-book-hinge",children:u.jsxs(ze.span,{className:"ea-book-cover",style:{rotateY:Pe},children:[u.jsxs("span",{className:"ea-book-cover-front",children:[K.coverImage?u.jsx("img",{src:K.coverImage,alt:"",className:"ea-book-art object-cover"}):u.jsx(H,{className:"ea-book-art"}),u.jsx("span",{className:"ea-book-title font-ea-display",children:K.coverLines.map(q=>u.jsx("span",{className:"block",children:q},q))}),!K.coverImage&&u.jsx("span",{className:"ea-book-byline",children:u.jsx("span",{children:`${a.first} ${a.last}`.trim()})})]}),u.jsxs("span",{className:"ea-book-cover-inside",children:[u.jsx("span",{className:"ea-book-page-chapter",children:K.chapter}),u.jsx("span",{className:"ea-book-inside-title font-ea-display",children:K.chapterTitle})]})]})})]})},l)})]})}),u.jsx("p",{className:"sr-only","aria-live":"polite",children:f?`${K.title}. ${K.chapter}: ${K.chapterTitle}. ${K.text}`:""}),u.jsxs("figcaption",{className:"ea-book-caption flex items-center gap-3",children:[u.jsx(ze.span,{className:"ea-book-label text-ea-ink mr-auto text-[15px] font-medium whitespace-nowrap",initial:{opacity:0,transform:"translateX(-12px)"},animate:A?{opacity:1,transform:"translateX(0px)"}:void 0,transition:kt(C,de.book+.45,.8),children:u.jsx(ze.span,{className:"block",initial:{opacity:0,transform:"translateY(6px)"},animate:{opacity:1,transform:"translateY(0px)"},children:K.label},l)}),u.jsx(ze.span,{className:"ea-book-topics text-ea-muted text-[13px] whitespace-nowrap",initial:{opacity:0},animate:A?{opacity:1}:void 0,transition:kt(C,de.book+.6,.8),children:u.jsx(ze.span,{className:"block",initial:{opacity:0,transform:"translateY(6px)"},animate:{opacity:1,transform:"translateY(0px)"},children:K.topics.map((q,Q)=>u.jsxs(k.Fragment,{children:[Q>0&&u.jsx("span",{"aria-hidden":!0,className:"text-ea-accent",children:" / "}),q]},q))},l)}),u.jsx(ze.a,{href:n.href,"aria-label":`Read about ${K.title}`,className:"ea-book-arrow relative shrink-0 rounded-full after:absolute after:-inset-2",initial:{transform:"scale(0) rotate(-90deg)"},animate:A?{transform:"scale(1) rotate(0deg)"}:void 0,transition:kt(C,de.book+.7,.7),children:u.jsxs("span",{className:"ea-cta-mark ea-cta-diagonal",children:[u.jsx(Jc,{"aria-hidden":!0,className:"ea-cta-arrow ea-cta-arrow-out",strokeWidth:2}),u.jsx(Jc,{"aria-hidden":!0,className:"ea-cta-arrow ea-cta-arrow-in",strokeWidth:2})]})})]})]})},_h={stiffness:50,damping:18,mass:.9},Uh={stiffness:380,damping:36,mass:.6},b2=()=>{const{BOOKS:n,DECORATE_O:r,IMAGES:s,LETTER:a,MOTION:l,NAME:d,PAD_CONTENT:f,REDUCED:h}=tn(),[g,v]=k.useState(!1),[y,w]=k.useState(!1),[b,R]=k.useState(!0),C=k.useRef(null),A=k.useRef(null),T=k.useRef(!1),_=Un(),G=Qo(Xo.finePointer),W=Qo(Xo.composition),Y=Qo(Xo.reducedMotion),se=h??Y,X=Rt(0),V=Rt(0),D=En(X,_h),te=En(V,_h),ae=Jt(D,ne=>ne*-l.depth.first),ge=Jt(te,ne=>ne*-l.depth.first*.4),me=Jt(D,ne=>ne*-l.depth.last),he=Jt(te,ne=>ne*-l.depth.last*.3),pe=Jt(D,ne=>ne*l.depth.portrait),Pe=Rt(0),je=Rt(0),de=Rt(0),K=En(Pe,Uh),H=En(je,Uh),N=Ko`${K}px`,x=Ko`${H}px`,E=Ko`${de}px`,{delays:z,spotlight:L}=l,Z=G&&!_,q=Z&&W&&y,Q=g||se,F=G&&!se,I={"--ea-spot-x":N,"--ea-spot-y":x,"--ea-spot-r":E};k.useEffect(()=>{if(!Q)return;const ne=window.setTimeout(()=>w(!0),L.readyAfter*1e3);return()=>window.clearTimeout(ne)},[Q,L.readyAfter]),k.useEffect(()=>{const ne=C.current;if(!ne)return;let ye=!0;const $=()=>R(ye&&!document.hidden),xe=new IntersectionObserver(([Oe])=>{ye=Oe.isIntersecting,$()});return xe.observe(ne),document.addEventListener("visibilitychange",$),()=>{xe.disconnect(),document.removeEventListener("visibilitychange",$)}},[]);const J=k.useCallback(()=>v(!0),[]),fe=ne=>{if(!Z||(X.set(ne.clientX/window.innerWidth*2-1),V.set(ne.clientY/window.innerHeight*2-1),!q||!A.current))return;const ye=A.current.getBoundingClientRect(),$=ne.clientX-ye.left,xe=ne.clientY-ye.top;T.current||(T.current=!0,de.get()<1&&(K.jump($),H.jump(xe)),Qc(de,L.radius,{duration:.6,ease:zn})),Pe.set($),je.set(xe)},ie=()=>{X.set(0),V.set(0),T.current=!1,Qc(de,0,{duration:.45,ease:zn})};return u.jsxs("section",{ref:C,id:"top","aria-label":`${d.first} ${d.last}`,className:Rr("ea-hero bg-ea-page text-ea-ink font-ea-sans relative",F&&"ea-has-cursor"),onPointerMove:fe,onPointerLeave:ie,children:[u.jsx(i2,{}),F&&u.jsx(f2,{}),!se&&u.jsx(p2,{onOpen:J}),u.jsxs(Y0.Provider,{value:Q,children:[u.jsx(h2,{}),u.jsx("div",{className:"ea-wrap ea-stage",children:u.jsxs(ze.div,{ref:A,className:"ea-canvas",style:I,children:[u.jsxs("div",{className:"ea-figure",children:[u.jsx("div",{className:"ea-layer ea-layer-name ea-layer-base",children:u.jsxs("h1",{className:"ea-name font-ea-display font-black uppercase",children:[u.jsx("span",{className:"sr-only",children:`${d.first} ${d.last}`}),u.jsx(ze.span,{className:"ea-name-first text-ea-accent",style:{x:ae,y:ge},children:u.jsx(Lh,{text:d.first,delay:z.first,from:"below",decorateO:r})}),u.jsx(ze.span,{className:"ea-name-last text-ea-ink",style:{x:me,y:he},children:u.jsx(Lh,{text:d.last,delay:z.last,from:"above",reverse:!0})})]})}),q&&u.jsx("div",{"aria-hidden":!0,className:"ea-layer ea-layer-name ea-layer-ink",children:u.jsxs("div",{className:"ea-name font-ea-display font-black uppercase",children:[u.jsx(ze.span,{className:"ea-name-first ea-ink-first",style:{x:ae,y:ge},children:d.first}),u.jsx(ze.span,{className:"ea-name-last ea-ink-last",style:{x:me,y:he},children:d.last})]})}),u.jsx("div",{className:"ea-layer ea-layer-portrait ea-layer-base",children:s.portrait&&u.jsx(ze.img,{src:s.portrait.src,alt:s.portrait.alt,width:s.portrait.width,height:s.portrait.height,fetchPriority:"high",decoding:"async",className:"ea-portrait origin-bottom",style:{x:pe},initial:{clipPath:"inset(100% 0% 0% 0%)",scale:1.06},animate:Q?{clipPath:"inset(0% 0% 0% 0%)",scale:1}:void 0,transition:kt(_,z.portrait,1.3)})}),q&&s.portrait&&u.jsx("div",{"aria-hidden":!0,className:"ea-layer ea-layer-portrait ea-layer-ink",children:u.jsx(ze.img,{src:s.portrait.src,alt:"",width:s.portrait.width,height:s.portrait.height,decoding:"async",className:"ea-portrait ea-ink-portrait",style:{x:pe}})})]}),u.jsx(m2,{}),u.jsxs(K0.Provider,{value:b,children:[f?u.jsx("div",{className:"ea-pad",children:u.jsx("div",{className:"ea-pad-inner",children:f})}):a.messages.length>0&&u.jsx(y2,{}),n.length>0&&u.jsx(k2,{})]}),u.jsx(g2,{})]})})]})]})},S2={width:"100%"},C2=`/* Theme tokens of the block (its @theme), scoped to the component */
[data-slot='elias'],
.ea-hero {
  --color-ea-page: #f6f4f0;
  --color-ea-accent: #1ce03b;
  --color-ea-ink: #171412;
  --color-ea-muted: #77716e;
  --color-ea-paper: #efe9df;

  --font-ea-display: 'Inter', ui-sans-serif, system-ui, sans-serif;
  --font-ea-sans: 'Figtree', ui-sans-serif, system-ui, sans-serif;
  --font-ea-mono: 'IBM Plex Mono', ui-monospace, 'Courier New', monospace;
}

/* The utilities the block's @theme generated (bg-ea-page, text-ea-ink, font-ea-display, ...), defined here because the host's Tailwind does not know these tokens */
@layer utilities {
  .bg-ea-page {
    background-color: var(--color-ea-page);
  }
  .bg-ea-ink {
    background-color: var(--color-ea-ink);
  }
  .bg-ea-accent {
    background-color: var(--color-ea-accent);
  }
  .text-ea-page {
    color: var(--color-ea-page);
  }
  .text-ea-page\\/70 {
    color: color-mix(in oklab, var(--color-ea-page) 70%, transparent);
  }
  .text-ea-ink {
    color: var(--color-ea-ink);
  }
  .text-ea-accent {
    color: var(--color-ea-accent);
  }
  .text-ea-muted {
    color: var(--color-ea-muted);
  }
  .border-ea-accent {
    border-color: var(--color-ea-accent);
  }
  .ring-ea-page {
    --tw-ring-color: var(--color-ea-page);
  }
  .font-ea-display {
    font-family: var(--font-ea-display);
  }
  .font-ea-sans {
    font-family: var(--font-ea-sans);
  }
  .font-ea-mono {
    font-family: var(--font-ea-mono);
  }
}

/**
 * The navbar and the composition share one centred container with a 16, 24 then 40px gutter; the hero is the
 * size container they measure it from. On the wide composition the container fills the screen's width up to
 * 1440px (--ea-w) and the design scales with it; past that nothing grows and the extra space goes to the sides.
 */
.ea-hero {
  --ea-gutter: 16px;
  --ea-nav-h: 84px;
  --ea-w: min(100cqw - 2 * var(--ea-gutter), 1440px);
  container-type: inline-size;
  min-height: 100svh;
  overflow: clip;
}

@media (min-width: 640px) {
  .ea-hero {
    --ea-gutter: 24px;
  }
}

@media (min-width: 1024px) {
  .ea-hero {
    --ea-gutter: 40px;
  }
}

.ea-wrap {
  width: var(--ea-w);
  margin-inline: auto;
}

/**
 * Navbar below 1024px: the logo centred on the first row with the contact button at its right end, and the four
 * links spread across the second row with equal space between them (the two link lists dissolve into the grid,
 * which spaces its four columns evenly). From 1024px it becomes a single row.
 */
.ea-nav {
  container-type: inline-size;
  display: grid;
  grid-template-columns: repeat(4, auto);
  justify-content: space-between;
  align-items: center;
  row-gap: 6px;
  padding-block: 14px 6px;
}

.ea-nav-logo {
  grid-row: 1;
  grid-column: 1 / -1;
  justify-self: center;
}

.ea-nav-cta {
  grid-row: 1;
  grid-column: 1 / -1;
  justify-self: end;
  display: flex;
  align-items: center;
  gap: 10px;
}

.ea-nav-left,
.ea-nav-right {
  display: contents;
  white-space: nowrap;
}

.ea-nav-left > li,
.ea-nav-right > li {
  grid-row: 2;
}

/**
 * Below 1024px (phones and tablets) the contact button is its arrow disc alone; its label stays for screen
 * readers. On a desktop it shows the label beside the disc.
 */
@media (max-width: 1023px) {
  .ea-nav-cta .ea-cta {
    gap: 0;
    padding: 4px;
  }

  .ea-nav-cta .ea-cta-label {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
}

/* The note at the navbar's left edge: shown from 1024px, where it balances the contact button */
.ea-nav-status {
  display: none;
}

/* Rolling labels: the visible copy slides up and out as its twin slides up into place */
.ea-roll {
  position: relative;
  display: inline-block;
  overflow: hidden;
  line-height: 1.25;
}

.ea-roll > span {
  display: block;
  transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}

.ea-roll > span + span {
  position: absolute;
  inset: 0;
  transform: translateY(100%);
}

@media (hover: hover) {
  .ea-nav-link:hover .ea-roll > span:first-child {
    transform: translateY(-100%);
  }

  .ea-nav-link:hover .ea-roll > span + span {
    transform: translateY(0);
  }
}

/* Menu type: medium capitals with open tracking; the current page is marked with a small orange dot */
.ea-nav-link {
  font-size: clamp(12px, 3.4vw, 13px);
  letter-spacing: 0.06em;
}

.ea-nav-link[aria-current='page']::before {
  content: '';
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
}

.ea-nav-logo {
  font-size: 28px;
}

/**
 * From 640px the navbar is one row: the wordmark in the exact centre and the four links mirroring each other
 * around it with one equal gap (--ea-nav-gap); the contact button ends on the right edge. Type and spacing
 * follow the screen only within set limits, tighter on a tablet so everything fits on the row.
 */
@media (min-width: 640px) {
  .ea-nav {
    --ea-nav-u: calc(100cqw / 1280);
    --ea-nav-gap: clamp(16px, 2.6vw, 28px);
    grid-template-columns: 1fr auto 1fr;
    grid-template-areas: 'left logo right';
    justify-content: normal;
    height: var(--ea-nav-h);
    padding-block: 0;
  }

  .ea-nav-logo {
    grid-area: logo;
  }

  .ea-nav-left,
  .ea-nav-right {
    display: flex;
  }

  .ea-nav-left {
    grid-area: left;
    justify-self: end;
    gap: var(--ea-nav-gap);
    margin-right: var(--ea-nav-gap);
  }

  .ea-nav-right {
    grid-area: right;
    justify-self: start;
    gap: var(--ea-nav-gap);
    margin-left: var(--ea-nav-gap);
  }

  .ea-nav-cta {
    grid-area: right;
  }

  .ea-nav-link {
    font-size: clamp(13px, 14 * var(--ea-nav-u), 15px);
  }

  .ea-nav-logo {
    font-size: clamp(26px, 29 * var(--ea-nav-u), 32px);
  }
}

@media (min-width: 1024px) {
  .ea-nav {
    --ea-nav-gap: clamp(36px, 64 * var(--ea-nav-u), 80px);
  }
}

/* The navbar's status note needs the room a wider screen gives, so it appears from 1280px */
@media (min-width: 1280px) {
  .ea-nav-status {
    grid-area: left;
    justify-self: start;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    color: var(--color-ea-muted);
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    white-space: nowrap;
  }

  /* A live dot: a soft ring breathes out from it, slowly, so it reads as present without pulling focus */
  .ea-nav-status-dot {
    position: relative;
    width: 7px;
    height: 7px;
    margin-right: 2px;
    border-radius: 50%;
    background: var(--color-ea-accent);
  }

  .ea-nav-status-dot::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 50%;
    background: var(--color-ea-accent);
    animation: ea-breathe 2.4s cubic-bezier(0.16, 1, 0.3, 1) infinite;
  }
}

/**
 * The ink button (CONTACT and the letter's actions): an outlined pill with an orange arrow disc at its end. On
 * hover or keyboard focus a circle of ink grows out of the disc until it fills the pill, the label turns to
 * the page colour, and the arrow leaves its disc as a fresh one arrives from the other side.
 */
.ea-cta {
  --ea-cta-mark: 34px;
  position: relative;
  isolation: isolate;
  display: inline-flex;
  align-items: center;
  gap: 14px;
  height: 44px;
  padding-inline: 20px 5px;
  overflow: hidden;
  border: 1px solid rgb(23 20 18 / 0.4);
  border-radius: 999px;
  color: var(--color-ea-ink);
  font-size: 12.5px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  white-space: nowrap;
  transition:
    color 0.4s cubic-bezier(0.16, 1, 0.3, 1),
    border-color 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

/* The ink starts as a dot at the disc's centre; scaled up 14 times it covers any of these pills */
.ea-cta::before {
  content: '';
  position: absolute;
  z-index: -1;
  top: 50%;
  right: calc(5px + var(--ea-cta-mark) / 2);
  width: var(--ea-cta-mark);
  height: var(--ea-cta-mark);
  margin: calc(var(--ea-cta-mark) / -2) calc(var(--ea-cta-mark) / -2) 0 0;
  border-radius: 50%;
  background: var(--color-ea-ink);
  transform: scale(0);
  transition: transform 0.65s cubic-bezier(0.16, 1, 0.3, 1);
}

.ea-cta-mark {
  position: relative;
  display: grid;
  place-items: center;
  width: var(--ea-cta-mark);
  height: var(--ea-cta-mark);
  overflow: hidden;
  border-radius: 50%;
  background: var(--color-ea-accent);
  color: var(--color-ea-ink);
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.ea-cta-arrow {
  position: absolute;
  width: 44%;
  height: 44%;
  transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}

.ea-cta-arrow-in {
  transform: translateX(-160%);
}

.ea-cta-diagonal .ea-cta-arrow-in {
  transform: translate(-160%, 160%);
}

.ea-cta:disabled {
  opacity: 0.4;
}

@media (hover: hover) {
  .ea-cta:not(:disabled):hover {
    border-color: var(--color-ea-ink);
    color: var(--color-ea-page);
  }

  .ea-cta:not(:disabled):hover::before {
    transform: scale(14);
  }

  .ea-cta:not(:disabled):hover .ea-cta-mark {
    transform: scale(1.06);
  }

  .ea-cta:not(:disabled):hover .ea-cta-arrow-out {
    transform: translateX(160%);
  }

  .ea-cta-diagonal:not(:disabled):hover .ea-cta-arrow-out {
    transform: translate(160%, -160%);
  }

  .ea-cta:not(:disabled):hover .ea-cta-arrow-in {
    transform: translate(0, 0);
  }
}

.ea-cta:focus-visible {
  border-color: var(--color-ea-ink);
  color: var(--color-ea-page);
  outline: 2px solid var(--color-ea-accent);
  outline-offset: 3px;
}

.ea-cta:focus-visible::before {
  transform: scale(14);
}

/**
 * Phones and tablets: the name and portrait form one framed figure, the portrait standing on a sheet of paper;
 * the introduction, the writing pad, the book and the social links follow it
 */
.ea-stage {
  padding-block: 12px 40px;
}

.ea-canvas {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-areas:
    'figure'
    'intro'
    'pad'
    'book'
    'socials';
  row-gap: 40px;
}

.ea-figure {
  grid-area: figure;
  position: relative;
  container-type: inline-size;
}

/* The name and portrait layers only matter on the wide composition; on smaller screens they leave no box */
.ea-layer {
  display: contents;
}

/* The ink spotlight's twins: the name as outlined type, the portrait through the ink duotone filter */
.ea-ink-first,
.ea-ink-last {
  color: var(--color-ea-accent);
  filter: url(#ea-ink-outline);
}

.ea-ink-last {
  color: var(--color-ea-ink);
}

.ea-ink-portrait {
  filter: url(#ea-ink-duotone);
}

.ea-name {
  position: relative;
  display: flex;
  flex-direction: column;
  line-height: 0.8;
}

/* Set on each line, not the heading, so the em resolves against the giant size rather than 16px */
.ea-name-first,
.ea-name-last {
  letter-spacing: 0.02em;
}

/**
 * Each letter of the name is revealed inside a mask that hugs the capitals (overshoot included) rather than the
 * line box, so a letter in motion only ever shows within its own line and never crosses the other one
 */
.ea-name {
  --ea-mask-top: 0.015em;
  --ea-mask-bottom: 0.015em;
}

.ea-letter-mask {
  clip-path: inset(var(--ea-mask-top) -0.25em var(--ea-mask-bottom) -0.25em);
}

/**
 * Inter's capitals start 0.039em inside their box and MONROE's box ends 0.05em past its last stroke (its
 * trailing letter-spacing included), so the margins put the ink itself on the container edges
 */

.ea-name-first {
  font-size: 27.4cqw;
  margin-left: -0.039em;
}

.ea-name-last {
  align-self: flex-end;
  font-size: 22.3cqw;
  margin-right: -0.05em;
}

/* The paper the portrait stands on, where the composition's desk sits on a wide screen */
.ea-figure::after {
  content: '';
  display: block;
  width: 64cqw;
  height: 60cqw;
  margin: 3cqw 0 0 auto;
  border-radius: 10px 10px 0 0;
  background: var(--color-ea-paper);
}

.ea-portrait {
  position: absolute;
  z-index: 1;
  top: 9cqw;
  left: -3cqw;
  height: calc(100% - 9cqw);
  width: auto;
  max-width: none;
}

.ea-intro {
  grid-area: intro;
}

.ea-intro-roles {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75em;
  font-size: 11px;
  letter-spacing: 0.2em;
  margin-bottom: 14px;
}

.ea-intro-headline {
  font-size: 24px;
  line-height: 1.14;
  letter-spacing: -0.01em;
  margin-bottom: 22px;
}

.ea-intro-rule {
  width: 52px;
  height: 2px;
  margin-bottom: 22px;
}

.ea-intro-description {
  max-width: 260px;
  font-size: 15px;
  line-height: 1.55;
}

.ea-book {
  grid-area: book;
}

.ea-book-frame {
  position: relative;
  aspect-ratio: 324 / 207;
  border-radius: 10px;
  background: var(--color-ea-paper);
  container-type: size;
}

.ea-book-caption {
  margin-top: 12px;
}

.ea-socials {
  grid-area: socials;
}

@media (min-width: 640px) {
  .ea-canvas {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    grid-template-areas:
      'figure figure'
      'intro book'
      'pad pad'
      'socials socials';
    column-gap: 32px;
  }

  .ea-figure::after {
    height: 48cqw;
  }
}

/**
 * The letter to tomorrow. The area holds one view at a time: the letter sheet, the sealed envelope, the sent note,
 * the waiting envelope, or the opened letter. The sheet is the paper, tipped slightly as if just set down.
 */
.ea-pad {
  grid-area: pad;
  position: relative;
}

.ea-pad-inner {
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 380px;
}

.ea-letter-sheet,
.ea-letter-envelope-view {
  position: relative;
  display: flex;
  flex: 1;
  flex-direction: column;
}

.ea-letter-sheet {
  padding: 24px 22px 18px;
  border-radius: 4px;
  background: #fbf9f5;
  box-shadow: 0 18px 40px -18px rgb(23 20 18 / 0.45);
}

.ea-letter-eyebrow {
  padding-right: 64px;
  color: var(--color-ea-muted);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.24em;
  text-transform: uppercase;
}

.ea-letter-stamp {
  position: absolute;
  top: 14px;
  right: 14px;
  display: grid;
  place-items: center;
  width: 76px;
  height: 76px;
  padding: 0 0 0 0.16em;
  border: 2px solid var(--color-ea-accent);
  border-radius: 50%;
  color: var(--color-ea-accent);
  font-size: 10.5px;
  font-weight: 700;
  line-height: 1.3;
  text-align: center;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  transform: rotate(12deg);
  transition:
    transform 0.45s cubic-bezier(0.16, 1, 0.3, 1),
    background-color 0.3s,
    color 0.3s,
    opacity 0.4s;
}

/* Dim while the letter is being typed, full once it is finished, and pressed flat in orange as it seals */
.ea-letter-stamp {
  opacity: 0.35;
}

.ea-letter-stamp.is-ready {
  opacity: 1;
}

.ea-letter-stamp.is-pressed {
  background: var(--color-ea-accent);
  color: var(--color-ea-ink);
  transform: rotate(0deg) scale(0.86);
}

.ea-letter-greeting {
  display: block;
  margin-top: 20px;
  color: var(--color-ea-ink);
  font-family: var(--font-ea-mono);
  font-size: 17px;
}

.ea-letter-field {
  flex: 1;
  width: 100%;
  min-height: 84px;
  margin-top: 4px;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--color-ea-ink);
  caret-color: var(--color-ea-accent);
  font-family: var(--font-ea-mono);
  font-size: 17px;
  line-height: 1.65;
  resize: none;
  outline: none;
}

.ea-letter-read {
  white-space: pre-wrap;
}

/* The typewriter's caret: an orange block that blinks after the last typed character */
.ea-letter-caret {
  display: inline-block;
  width: 0.55em;
  height: 1.1em;
  margin-left: 2px;
  background: var(--color-ea-accent);
  vertical-align: -0.2em;
  animation: ea-caret 1s steps(2, jump-none) infinite;
}

@keyframes ea-caret {
  50% {
    opacity: 0;
  }
}

.ea-letter-meta {
  margin-top: auto;
  color: var(--color-ea-muted);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

.ea-letter-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 16px;
  margin-top: auto;
}

.ea-letter-row .ea-letter-meta {
  margin-top: 0;
}

/* The sealing view: its label above the envelope, both centred in the letter's space at every width */
.ea-letter-envelope-view {
  align-items: center;
  justify-content: center;
  gap: 18px;
  text-align: center;
}

/* The label here has no stamp to clear, so it drops the sheet's right inset and stays truly centred */
.ea-letter-envelope-view .ea-letter-eyebrow {
  padding-right: 0;
}

/**
 * The envelope from the back: paper body, two side folds and a bottom fold meeting under a top flap that is
 * hinged at the top edge. Sized in its own width (cqw) so the seal and postmark keep their proportions.
 */
.ea-envelope {
  position: relative;
  display: block;
  width: min(100%, 320px);
  aspect-ratio: 1.62;
  border-radius: 6px;
  background: #e6dccb;
  box-shadow:
    0 22px 40px -22px rgb(23 20 18 / 0.55),
    0 2px 6px -2px rgb(23 20 18 / 0.18);
  container-type: inline-size;
  perspective: 900px;
}

.ea-envelope > span {
  position: absolute;
}

/* The letter being packed: a folded sheet with a few typed lines, slid down behind the folds */
.ea-envelope-letter {
  inset: 6% 7% auto;
  height: 86%;
  border-radius: 3px;
  background:
    repeating-linear-gradient(to bottom, transparent 0 9cqw, rgb(23 20 18 / 0.22) 9cqw 9.6cqw) 12% 22% / 62% 40%
      no-repeat,
    #fbf9f5;
  box-shadow: 0 2px 6px rgb(23 20 18 / 0.15);
}

.ea-envelope-side {
  inset: 0;
  border-radius: 6px;
  background: #ece3d4;
}

.ea-envelope-left {
  clip-path: polygon(0 0, 52% 56%, 0 100%);
}

.ea-envelope-right {
  clip-path: polygon(100% 0, 48% 56%, 100% 100%);
}

.ea-envelope-bottom {
  inset: 0;
  border-radius: 6px;
  background: #f4eee4;
  clip-path: polygon(0 100%, 50% 47%, 100% 100%);
}

/* The flap's soft shadow comes from a filter on its wrapper, since a clip-path would cut a box-shadow off */
.ea-envelope-flap {
  inset: 0 0 auto;
  height: 60%;
  filter: drop-shadow(0 3px 3px rgb(23 20 18 / 0.18));
  transform-origin: top center;
}

.ea-envelope-flap-shape {
  position: absolute;
  inset: 0;
  border-radius: 6px 6px 0 0;
  background: linear-gradient(to bottom, #ddd0bb, #e3d7c4);
  clip-path: polygon(0 0, 100% 0, 50% 100%);
}

/* The wax seal, pressed where the flap's tip meets the folds: a slightly domed disc with a raised rim */
.ea-wax-seal {
  top: 60%;
  left: 50%;
  display: grid;
  place-items: center;
  width: 17cqw;
  aspect-ratio: 1;
  margin: -8.5cqw 0 0 -8.5cqw;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 30%, #7aff8d, var(--color-ea-accent) 55%, #0e9e24);
  box-shadow:
    0 3px 6px rgb(23 20 18 / 0.3),
    inset 0 0 0 0.9cqw rgb(255 255 255 / 0.16);
  color: rgb(23 20 18 / 0.9);
  font-size: 7.5cqw;
  font-weight: 900;
  line-height: 1;
}

/* A round postmark on the bottom fold, with cancellation bars running off to its left */
.ea-postmark {
  right: 7%;
  bottom: 9%;
  display: grid;
  place-items: center;
  align-content: center;
  width: 23cqw;
  aspect-ratio: 1;
  border: 0.5cqw solid var(--color-ea-accent);
  border-radius: 50%;
  color: var(--color-ea-accent);
  font-size: 2.6cqw;
  font-weight: 700;
  line-height: 1.35;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  opacity: 0.88;
}

.ea-postmark::before {
  content: '';
  position: absolute;
  inset: 7%;
  border: 0.25cqw solid currentColor;
  border-radius: 50%;
}

.ea-postmark::after {
  content: '';
  position: absolute;
  top: 30%;
  right: 100%;
  width: 26cqw;
  height: 40%;
  background: repeating-linear-gradient(to bottom, currentColor 0 0.4cqw, transparent 0.4cqw 2.2cqw);
  opacity: 0.7;
}

.ea-postmark-date {
  font-family: var(--font-ea-mono);
  font-weight: 400;
  letter-spacing: 0.04em;
}

/**
 * Landscape screens from 1024px: the design's composition, measured on a 1280px grid in units of --ea-u, so
 * it scales with the container (1.0625px at 1440, never more). The canvas fills the hero below the navbar.
 */
@media (min-width: 1024px) and (min-aspect-ratio: 5/4) {
  .ea-hero {
    display: grid;
    grid-template-rows: auto 1fr;
  }

  /**
   * Never shorter than the name, the introduction and the social links need at their smallest scale, so nothing
   * can collide; only a very short window scrolls
   */
  .ea-stage {
    position: relative;
    min-height: calc(var(--ea-w) * 621 / 1600 + 40px);
    padding: 0;
  }

  /**
   * --ea-slack is the height beyond the composition's minimum. A small share opens above the name and the rest
   * lengthens the portrait and the writing pad, which both run to the bottom edge. The portrait stops at
   * 738 units (784px at 1440, never under 640px); past that the name moves down so the head stays over ELIAS.
   */
  /**
   * --ea-u follows the width, but on a wide, short window it follows the height instead (the name, introduction
   * and social links need 621 units plus 40px), so the design still fits one screen while staying anchored to
   * both edges; it never drops below 80% of the width's unit
   */
  .ea-canvas {
    --ea-u: max(min(100cqw / 1280, (100cqh - 40px) / 621), 100cqw / 1600);
    --ea-slack: max(0px, 100cqh - 685 * var(--ea-u));
    --ea-head: calc(55 * var(--ea-u));
    --ea-portrait-max: max(738 * var(--ea-u), 640px);

    /* The portrait keeps its place against MONROE (which is set from the right edge), never nearer than 221px */
    --ea-portrait-left: max(100cqw - 1070 * var(--ea-u), 221px);
    --ea-top: max(10 * var(--ea-u) + var(--ea-slack) * 0.15, 100cqh - var(--ea-portrait-max) - var(--ea-head));
    --ea-portrait-h: min(100cqh - var(--ea-top) - var(--ea-head), var(--ea-portrait-max));
    /* The name's two lines: ELIAS's cap top, then MONROE's, then MONROE's baseline */
    --ea-last-top: calc(var(--ea-top) + 242 * var(--ea-u));
    --ea-last-base: calc(var(--ea-top) + 406 * var(--ea-u));
    position: absolute;
    inset: 0;
    display: block;
    container-type: size;
  }

  .ea-figure {
    display: contents;
  }

  /**
   * Each layer covers the composition exactly, so the twins inside it land on the same pixels as the originals.
   * The originals are masked to everything outside the spotlight and the twins to the inside. The twins reach
   * 1px past the originals' soft edge, so no seam of page shows between them; at a radius of 0 the originals
   * show whole and the twins not at all.
   */
  .ea-layer {
    position: absolute;
    inset: 0;
    display: block;
    pointer-events: none;
  }

  .ea-layer-name {
    z-index: 0;
  }

  .ea-layer-portrait {
    z-index: 2;
  }

  .ea-layer-base {
    --ea-spot: radial-gradient(
      circle var(--ea-spot-r, 0px) at var(--ea-spot-x, 0px) var(--ea-spot-y, 0px),
      transparent calc(var(--ea-spot-r, 0px) - 1px),
      #000 calc(var(--ea-spot-r, 0px) + 1px)
    );
    mask-image: var(--ea-spot);
    -webkit-mask-image: var(--ea-spot);
  }

  .ea-layer-ink {
    --ea-spot: radial-gradient(
      circle var(--ea-spot-r, 0px) at var(--ea-spot-x, 0px) var(--ea-spot-y, 0px),
      #000 calc(var(--ea-spot-r, 0px) + 1px),
      transparent calc(var(--ea-spot-r, 0px) + 2px)
    );
    mask-image: var(--ea-spot);
    -webkit-mask-image: var(--ea-spot);
  }

  /* At a line height of 1 the capitals sit 0.124em below the box top and end 0.124em above its bottom */
  .ea-name {
    --ea-mask-top: 0.115em;
    --ea-mask-bottom: 0.115em;
    position: static;
    display: block;
    line-height: 1;
  }

  /**
   * Placed by their cap tops (0.136em is the gap Inter leaves above a capital at a line height of 1): ELIAS
   * 220px tall and 881px wide, MONROE 164px tall and 1008px wide, with the ink on the container edges
   */
  .ea-name-first,
  .ea-name-last {
    position: absolute;
    white-space: nowrap;
  }

  .ea-name-first {
    top: calc(var(--ea-top) - 0.136em);
    left: -0.039em;
    margin: 0;
    font-size: calc(302 * var(--ea-u));
  }

  .ea-name-last {
    top: calc(var(--ea-last-top) - 0.136em);
    right: -0.05em;
    margin: 0;
    font-size: calc(225 * var(--ea-u));
  }

  .ea-figure::after {
    display: none;
  }

  /* Fills the space under MONROE, sharing the book's right edge; the letter inside runs off the bottom edge */
  .ea-pad {
    position: absolute;
    z-index: 1;
    top: calc(var(--ea-last-base) + 16 * var(--ea-u));
    left: calc(620 * var(--ea-u));
    width: calc(100% - 620 * var(--ea-u));
    height: calc(100% - var(--ea-last-base) - 16 * var(--ea-u));
  }

  /**
   * The letter starts clear of the portrait's coat, which reaches the full width of the cut-out (1072 of its
   * 1336px height) and drifts up to 14px with the cursor; the inset is measured from the portrait's real size
   */
  .ea-pad-inner {
    min-height: 0;
    padding: calc(14 * var(--ea-u)) calc(18 * var(--ea-u)) 0
      max(
        120 * var(--ea-u),
        var(--ea-portrait-left) + var(--ea-portrait-h) * 1072 / 1336 - 620 * var(--ea-u) + 14px + 24 * var(--ea-u)
      );
  }

  .ea-letter-sheet {
    padding: calc(24 * var(--ea-u)) calc(26 * var(--ea-u)) calc(18 * var(--ea-u));
    border-radius: 4px 4px 0 0;
  }

  .ea-letter-eyebrow,
  .ea-letter-meta {
    font-size: max(10px, 11 * var(--ea-u));
  }

  .ea-letter-stamp {
    top: calc(16 * var(--ea-u));
    right: calc(18 * var(--ea-u));
    width: max(64px, 78 * var(--ea-u));
    height: max(64px, 78 * var(--ea-u));
    font-size: max(9px, 10.5 * var(--ea-u));
  }

  .ea-letter-greeting {
    margin-top: calc(22 * var(--ea-u));
    font-size: max(14px, 18 * var(--ea-u));
  }

  .ea-letter-field {
    min-height: 0;
    font-size: max(14px, 18 * var(--ea-u));
  }

  .ea-envelope {
    width: min(100%, 330 * var(--ea-u));
  }

  /**
   * Stands on the bottom edge with the top of its head 55px under the top of ELIAS. Its left edge stays put as
   * it grows, never nearer than 221px, so the coat clears the social links and leaves MONROE's M readable
   */
  .ea-portrait {
    z-index: 2;
    top: calc(100% - var(--ea-portrait-h));
    left: var(--ea-portrait-left);
    height: var(--ea-portrait-h);
  }

  .ea-intro {
    position: absolute;
    z-index: 3;
    top: calc(var(--ea-last-top) + 44 * var(--ea-u));
    left: 0;
    width: calc(250 * var(--ea-u));
  }

  /* Spacing grows down the stack: label to heading, then heading to rule and rule to description */
  .ea-intro-roles {
    gap: 0.4em 0.55em;
    font-size: max(10px, 11 * var(--ea-u));
    letter-spacing: 0.15em;
    margin-bottom: calc(18 * var(--ea-u));
  }

  .ea-intro-headline {
    font-size: max(19px, 26 * var(--ea-u));
    line-height: 1.12;
    margin-bottom: calc(26 * var(--ea-u));
  }

  .ea-intro-rule {
    width: calc(52 * var(--ea-u));
    margin-bottom: calc(26 * var(--ea-u));
  }

  .ea-intro-description {
    max-width: calc(240 * var(--ea-u));
    font-size: max(14px, 15.5 * var(--ea-u));
    line-height: 1.6;
    text-wrap: pretty;
  }

  /* Its image spans ELIAS's upper 200px and its caption ends just above MONROE */
  .ea-book {
    position: absolute;
    z-index: 1;
    top: var(--ea-top);
    right: 0;
    width: calc(344 * var(--ea-u));
  }

  .ea-book-frame {
    border-radius: calc(12 * var(--ea-u));
  }

  .ea-book-frame {
    height: calc(200 * var(--ea-u));
    aspect-ratio: auto;
  }

  .ea-book-caption {
    gap: calc(10 * var(--ea-u));
    margin-top: calc(8 * var(--ea-u));
  }

  .ea-book-label {
    font-size: max(12px, 14 * var(--ea-u));
  }

  .ea-book-topics {
    font-size: max(11px, 12.5 * var(--ea-u));
  }

  .ea-socials {
    position: absolute;
    z-index: 3;
    font-size: max(13px, 13 * var(--ea-u));

    /* Near the bottom edge, or just under the introduction when the screen is too short for that */
    top: max(var(--ea-last-top) + 44 * var(--ea-u) + max(305 * var(--ea-u), 280px), 100% - 78 * var(--ea-u) - 40px);
    left: 0;
  }
}

/**
 * Hover feedback, only where the device can hover: a hairline drawn in from the left and wiped out to the
 * right, the contact button filling with ink from below, and the book's arrow swapping for a fresh one
 */
.ea-link {
  position: relative;
}

/**
 * The book's arrow is the CONTACT disc at a smaller size, shrinking with the composition on a smaller desktop
 * so the caption always clears the top of MONROE (--ea-u exists only there; elsewhere it stays 28px)
 */
.ea-book-arrow .ea-cta-mark {
  --ea-cta-mark: clamp(22px, 28 * var(--ea-u, 1px), 28px);
}

@media (hover: hover) {
  .ea-link::after {
    content: '';
    position: absolute;
    inset-inline: 0;
    bottom: calc(50% - 0.95em);
    height: 1px;
    background: currentColor;
    transform: scaleX(0);
    transform-origin: right;
    transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .ea-link:hover::after {
    transform: scaleX(1);
    transform-origin: left;
  }

  .ea-book:hover .ea-book-arrow .ea-cta-arrow-out {
    transform: translate(160%, -160%);
  }

  .ea-book:hover .ea-book-arrow .ea-cta-arrow-in {
    transform: translate(0, 0);
  }
}

/* The splash's name fills most of the width but never grows past its 1440 size, and keeps clear of the edges */
.ea-splash-name {
  width: min(88vw, 130svh);
  max-height: 70%;
  height: auto;
  overflow: visible;
}

/* With reduced motion the splash never shows, even for the moment before the script decides to skip it */
@media (prefers-reduced-motion: reduce) {
  .ea-splash {
    display: none;
  }
}

/* The custom cursor stands in for the system one everywhere in the hero, links and the splash included */
.ea-has-cursor,
.ea-has-cursor * {
  cursor: none;
}

/**
 * The code-built hardcover, sized from its frame (cqh) so it keeps its proportion at every width. It is a box:
 * back, page edges, orange spine, the first page, and a cover hinged on its left edge so it can swing open.
 */
/**
 * Holds one book while it slides in or out, so the book's own turning and opening stay independent of the swap.
 * Each fills the card, so the leaving and arriving books share the same place as they pass.
 */
.ea-book-slot {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  transform-style: preserve-3d;
}

/* Left-aligned like a printed page, rather than centred like the button the book sits in */
.ea-book-stage {
  position: absolute;
  inset: 0;
  text-align: left;
  display: grid;
  place-items: center;
  perspective: 900px;
}

.ea-book-shadow {
  position: absolute;
  bottom: 9cqh;
  width: 46cqh;
  height: 7cqh;
  border-radius: 50%;
  background: radial-gradient(closest-side, rgb(23 20 18 / 0.35), transparent);
  filter: blur(4px);
}

.ea-book-3d {
  --ea-book-depth: 9cqh;
  position: relative;
  display: block;
  height: 74cqh;
  aspect-ratio: 0.72;
  transform-style: preserve-3d;
}

.ea-book-3d > span {
  position: absolute;
}

.ea-book-back {
  display: block;
  inset: 0;
  border-radius: 2px 5px 5px 2px;
  background: color-mix(in srgb, var(--ea-cover, #171412) 78%, black);
  transform: translateZ(calc(var(--ea-book-depth) / -2));
}

/* The page block's fore-edge, finely ruled like stacked leaves */
.ea-book-edge {
  display: block;
  top: 2%;
  right: 0;
  width: var(--ea-book-depth);
  height: 96%;
  background: repeating-linear-gradient(to right, #f3eee6 0 1.5px, #ddd5c8 1.5px 2.5px);
  transform: translateX(50%) rotateY(90deg);
}

.ea-book-spine {
  top: 0;
  left: 0;
  width: var(--ea-book-depth);
  height: 100%;
  display: grid;
  place-items: center;
  overflow: hidden;
  background: var(--ea-spine, var(--color-ea-accent));
  transform: translateX(-50%) rotateY(-90deg);
}

.ea-book-spine > span {
  color: var(--ea-cover-type, var(--color-ea-ink));
  font-size: 3.4cqh;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  white-space: nowrap;
  transform: rotate(90deg);
}

.ea-book-page {
  inset: 2% 3% 2% 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 2.5cqh;
  padding: 0 10% 0 14%;
  background: linear-gradient(to right, rgb(23 20 18 / 0.12), transparent 14%), #fbf9f5;
  transform: translateZ(calc(var(--ea-book-depth) / 2 - 2px));
}

.ea-book-page-chapter {
  color: var(--color-ea-accent);
  font-size: 3cqh;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.ea-book-page-text {
  color: #2a2522;
  font-size: 3.8cqh;
  line-height: 1.5;
}

.ea-book-folio {
  position: absolute;
  bottom: 6%;
  left: 0;
  right: 0;
  color: var(--color-ea-muted);
  font-size: 3cqh;
  text-align: center;
}

/* Motion writes the cover's whole transform as it swings, so the front-face depth lives on this wrapper */
.ea-book-hinge {
  inset: 0;
  transform: translateZ(calc(var(--ea-book-depth) / 2));
  transform-style: preserve-3d;
}

.ea-book-cover {
  position: absolute;
  inset: 0;
  transform-origin: left center;
  transform-style: preserve-3d;
}

/* The cover's two faces: the dark front, and the inside that faces the reader once the cover has swung over */
.ea-book-cover-front,
.ea-book-cover-inside {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  backface-visibility: hidden;
}

.ea-book-cover-front {
  justify-content: space-between;
  padding: 11% 10% 9%;
  border-radius: 2px 5px 5px 2px;
  overflow: hidden;
  background: var(--ea-cover, var(--color-ea-ink));
  color: var(--ea-cover-type, var(--color-ea-page));
  box-shadow: inset 3px 0 0 rgb(255 255 255 / 0.25);
}

.ea-book-cover-inside {
  justify-content: center;
  gap: 2.5cqh;
  padding: 0 12%;
  border-radius: 5px 2px 2px 5px;
  background: linear-gradient(to left, rgb(23 20 18 / 0.12), transparent 14%), #fbf9f5;
  transform: rotateY(180deg);
}

.ea-book-inside-title {
  color: var(--color-ea-ink);
  font-size: 8cqh;
  font-weight: 900;
  line-height: 0.95;
  letter-spacing: -0.02em;
  text-transform: uppercase;
}

.ea-book-title {
  font-size: 9.6cqh;
  font-weight: 900;
  line-height: 0.92;
  letter-spacing: -0.02em;
  text-transform: uppercase;
}

.ea-book-byline {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  font-size: 2.8cqh;
  font-weight: 600;
  letter-spacing: 0.22em;
  text-transform: uppercase;
}

/* The cover's pastel illustration fills the board behind the title and byline */
.ea-book-art {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border-radius: inherit;
}

.ea-book-title,
.ea-book-byline {
  position: relative;
}

@keyframes ea-breathe {
  0% {
    opacity: 0.55;
    transform: scale(1);
  }

  70%,
  100% {
    opacity: 0;
    transform: scale(3);
  }
}

@media (prefers-reduced-motion: reduce) {
  .ea-nav-status-dot::after,
  .ea-letter-caret {
    animation: none;
  }
}
`,E2=({brand:n={name:"",href:"#"},navLinks:r={left:[],right:[]},navCta:s,navExtra:a,navStatus:l={label:"",detail:""},name:d={first:"",last:""},decorateO:f=!1,intro:h={roles:[],headline:[],description:""},portrait:g,books:v=[],bookCard:y={href:"#",open:"Open",close:"Close and show the next book",folio:"1"},letter:w,padContent:b,socialLinks:R=[],socialContent:C,motion:A,splash:T,reducedMotion:_,className:G})=>{const W={BRAND:n,NAV_LINKS:r,NAV_CTA:s,NAV_EXTRA:a,NAV_STATUS:l,NAME:d,DECORATE_O:f,INTRO:h,IMAGES:{portrait:g},BOOKS:v,BOOK_CARD:y,LETTER:w??r2,PAD_CONTENT:b,SOCIAL_LINKS:R,SOCIAL_CONTENT:C,MOTION:{...oi,...A,delays:{...oi.delays,...A==null?void 0:A.delays},depth:{...oi.depth,...A==null?void 0:A.depth},letter:{...oi.letter,...A==null?void 0:A.letter},spotlight:{...oi.spotlight,...A==null?void 0:A.spotlight},cursor:{...oi.cursor,...A==null?void 0:A.cursor}},SPLASH:{...n2,...T},REDUCED:_};return u.jsx(H0.Provider,{value:W,children:u.jsxs(Nw,{features:gk,children:[u.jsx("style",{children:C2}),u.jsx("main",{"data-slot":"elias",className:Rr("bg-ea-page",G),style:S2,children:u.jsx(b2,{})})]})})};function Wh({code:n}){switch(n){case"en":return u.jsxs("svg",{viewBox:"0 0 20 14",className:"h-[14px] w-[20px] shrink-0 rounded-[2px] ring-1 ring-black/10","aria-hidden":!0,children:[u.jsx("rect",{width:"20",height:"14",fill:"#012169"}),u.jsx("path",{d:"M0 0L20 14M20 0L0 14",stroke:"#ffffff",strokeWidth:"2.4"}),u.jsx("path",{d:"M0 0L20 14M20 0L0 14",stroke:"#C8102E",strokeWidth:"1.2"}),u.jsx("path",{d:"M10 0V14M0 7H20",stroke:"#ffffff",strokeWidth:"4"}),u.jsx("path",{d:"M10 0V14M0 7H20",stroke:"#C8102E",strokeWidth:"2.4"})]});case"ar":return u.jsxs("svg",{viewBox:"0 0 20 14",className:"h-[14px] w-[20px] shrink-0 rounded-[2px] ring-1 ring-black/10","aria-hidden":!0,children:[u.jsx("rect",{width:"20",height:"4.67",y:"0",fill:"#00732F"}),u.jsx("rect",{width:"20",height:"4.67",y:"4.67",fill:"#ffffff"}),u.jsx("rect",{width:"20",height:"4.66",y:"9.34",fill:"#000000"}),u.jsx("rect",{width:"5.5",height:"14",x:"0",y:"0",fill:"#FF0000"})]});case"zh":return u.jsxs("svg",{viewBox:"0 0 20 14",className:"h-[14px] w-[20px] shrink-0 rounded-[2px] ring-1 ring-black/10","aria-hidden":!0,children:[u.jsx("rect",{width:"20",height:"7",y:"0",fill:"#EF3340"}),u.jsx("rect",{width:"20",height:"7",y:"7",fill:"#ffffff"}),u.jsx("circle",{cx:"5.4",cy:"3.5",r:"2.3",fill:"#ffffff"}),u.jsx("circle",{cx:"6.3",cy:"3.5",r:"1.9",fill:"#EF3340"}),u.jsx("circle",{cx:"7.5",cy:"2.6",r:"0.35",fill:"#ffffff"}),u.jsx("circle",{cx:"8.4",cy:"3.4",r:"0.35",fill:"#ffffff"}),u.jsx("circle",{cx:"7.5",cy:"4.4",r:"0.35",fill:"#ffffff"}),u.jsx("circle",{cx:"6.6",cy:"3.6",r:"0.35",fill:"#ffffff"})]});case"es":return u.jsxs("svg",{viewBox:"0 0 20 14",className:"h-[14px] w-[20px] shrink-0 rounded-[2px] ring-1 ring-black/10","aria-hidden":!0,children:[u.jsx("rect",{width:"20",height:"3.5",y:"0",fill:"#AA151B"}),u.jsx("rect",{width:"20",height:"7",y:"3.5",fill:"#F1BF00"}),u.jsx("rect",{width:"20",height:"3.5",y:"10.5",fill:"#AA151B"}),u.jsx("rect",{x:"4.2",y:"5.2",width:"2.2",height:"3.6",rx:"0.6",fill:"#AA151B"})]});case"fr":return u.jsxs("svg",{viewBox:"0 0 20 14",className:"h-[14px] w-[20px] shrink-0 rounded-[2px] ring-1 ring-black/10","aria-hidden":!0,children:[u.jsx("rect",{width:"6.67",height:"14",x:"0",fill:"#0055A4"}),u.jsx("rect",{width:"6.67",height:"14",x:"6.67",fill:"#ffffff"}),u.jsx("rect",{width:"6.66",height:"14",x:"13.34",fill:"#EF4135"})]});case"it":return u.jsxs("svg",{viewBox:"0 0 20 14",className:"h-[14px] w-[20px] shrink-0 rounded-[2px] ring-1 ring-black/10","aria-hidden":!0,children:[u.jsx("rect",{width:"6.67",height:"14",x:"0",fill:"#009246"}),u.jsx("rect",{width:"6.67",height:"14",x:"6.67",fill:"#ffffff"}),u.jsx("rect",{width:"6.66",height:"14",x:"13.34",fill:"#CE2B37"})]})}}function j2(){const{lang:n,setLang:r}=_n(),[s,a]=k.useState(!1),l=k.useRef(null),d=tc.find(f=>f.code===n)??tc[0];return k.useEffect(()=>{if(!s)return;const f=g=>{l.current&&!l.current.contains(g.target)&&a(!1)},h=g=>{g.key==="Escape"&&a(!1)};return window.addEventListener("pointerdown",f),window.addEventListener("keydown",h),()=>{window.removeEventListener("pointerdown",f),window.removeEventListener("keydown",h)}},[s]),u.jsxs("div",{ref:l,className:"relative z-[70]",children:[u.jsxs("button",{type:"button","aria-haspopup":"menu","aria-expanded":s,"aria-label":`Language: ${d.nativeName}`,onClick:()=>a(f=>!f),className:"inline-flex h-[44px] items-center gap-2 rounded-full border border-[#171412]/20 bg-white/95 px-3 text-[12px] font-semibold tracking-[0.06em] text-[#171412] shadow-xs backdrop-blur-xs transition-colors hover:border-[#171412]/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1ce03b]",children:[u.jsx(Wh,{code:d.code}),u.jsx(Kk,{className:`h-3.5 w-3.5 text-[#171412]/70 transition-transform duration-200 ${s?"rotate-180":""}`,strokeWidth:2.2,"aria-hidden":!0})]}),s&&u.jsx("div",{role:"menu","aria-label":"Select language",className:"absolute top-[calc(100%+10px)] right-0 min-w-[184px] rounded-xl border border-[#171412]/10 bg-white p-1.5 shadow-[0_18px_40px_-12px_rgba(23,20,18,0.22)]",children:tc.map(f=>{const h=f.code===n;return u.jsxs("button",{type:"button",role:"menuitemradio","aria-checked":h,onClick:()=>{r(f.code),a(!1)},className:`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-[12px] font-semibold tracking-[0.06em] transition-colors ${h?"bg-[#f6f4f0] text-[#171412]":"text-[#171412]/80 hover:bg-[#f6f4f0]/70 hover:text-[#171412]"}`,children:[u.jsx(Wh,{code:f.code}),u.jsx("span",{className:"flex-1",children:f.label}),h&&u.jsx(V0,{className:"h-4 w-4 text-[#16b831]",strokeWidth:2.6,"aria-hidden":!0})]},f.code)})})]})}function T2(){return u.jsxs("svg",{viewBox:"0 0 28 20",className:"rivo-flag-svg","aria-hidden":"true",children:[u.jsx("rect",{width:"28",height:"20",fill:"#ffffff"}),u.jsx("rect",{y:"6.67",width:"28",height:"6.67",fill:"#db161b"}),u.jsx("rect",{y:"13.33",width:"28",height:"6.67",fill:"#008000"}),u.jsx("rect",{width:"8",height:"20",fill:"#db161b"}),u.jsx("circle",{cx:"4",cy:"5.2",r:"1.7",fill:"none",stroke:"#ffffff",strokeWidth:"0.8"})]})}function A2(){return u.jsxs("svg",{viewBox:"0 0 28 20",className:"rivo-flag-svg","aria-hidden":"true",children:[u.jsx("rect",{width:"28",height:"6.67",fill:"#00732f"}),u.jsx("rect",{y:"6.67",width:"28",height:"6.67",fill:"#ffffff"}),u.jsx("rect",{y:"13.33",width:"28",height:"6.67",fill:"#000000"}),u.jsx("rect",{width:"7.5",height:"20",fill:"#ff0000"})]})}function N2(){return u.jsxs("svg",{viewBox:"0 0 28 20",className:"rivo-flag-svg","aria-hidden":"true",children:[u.jsx("rect",{width:"28",height:"10",fill:"#ef3340"}),u.jsx("rect",{y:"10",width:"28",height:"10",fill:"#ffffff"}),u.jsx("circle",{cx:"5.4",cy:"5",r:"3.1",fill:"#ffffff"}),u.jsx("circle",{cx:"6.5",cy:"5",r:"2.55",fill:"#ef3340"}),u.jsx("circle",{cx:"8.4",cy:"3.3",r:"0.6",fill:"#ffffff"}),u.jsx("circle",{cx:"9.8",cy:"4.6",r:"0.6",fill:"#ffffff"}),u.jsx("circle",{cx:"9.2",cy:"6.3",r:"0.6",fill:"#ffffff"}),u.jsx("circle",{cx:"7.4",cy:"6.3",r:"0.6",fill:"#ffffff"}),u.jsx("circle",{cx:"6.9",cy:"4.6",r:"0.6",fill:"#ffffff"})]})}function M2(){return u.jsxs("svg",{viewBox:"0 0 28 20",className:"rivo-flag-svg","aria-hidden":"true",children:[u.jsx("rect",{width:"28",height:"20",fill:"#012169"}),u.jsx("path",{d:"M0 0L28 20M28 0L0 20",stroke:"#ffffff",strokeWidth:"3.6"}),u.jsx("path",{d:"M0 0L28 20M28 0L0 20",stroke:"#c8102e",strokeWidth:"1.6"}),u.jsx("path",{d:"M14 0V20M0 10H28",stroke:"#ffffff",strokeWidth:"5.4"}),u.jsx("path",{d:"M14 0V20M0 10H28",stroke:"#c8102e",strokeWidth:"3.2"})]})}const qh=[{name:"Oman",code:"OM",flag:u.jsx(T2,{})},{name:"UAE",code:"AE",flag:u.jsx(A2,{})},{name:"Singapore",code:"SG",flag:u.jsx(N2,{})},{name:"UK",code:"GB",flag:u.jsx(M2,{})}];function Gh({item:n}){return u.jsx("span",{className:"rivo-flag-item",title:n.name,"aria-label":n.name,children:n.flag})}function R2(){return u.jsxs("div",{className:"rivo-launching","aria-label":"Launching in Oman, UAE, Singapore, UK",children:[u.jsx("p",{className:"rivo-launching-label",children:"Launching in"}),u.jsx("div",{className:"rivo-launching-viewport",children:u.jsxs("div",{className:"rivo-launching-track",children:[u.jsx("div",{className:"rivo-launching-group",children:qh.map(n=>u.jsx(Gh,{item:n},`a-${n.code}`))}),u.jsx("div",{className:"rivo-launching-group","aria-hidden":"true",children:qh.map(n=>u.jsx(Gh,{item:n},`b-${n.code}`))})]})})]})}const ai=[{id:"fresh-vegetables",lines:["Fresh","Vegetables"],image:"/fresh/Gemini_Generated_Image_9teua29teua29teu.png",backdrop:"radial-gradient(circle at 55% 32%, #4a7c2c 0%, #1d3a10 58%, #0b1606 100%)",icon:u.jsx($k,{className:"rivo-hc-icon",strokeWidth:1.8,"aria-hidden":"true"})},{id:"food-delivery",lines:["Food","Delivery"],image:"/dish/Gemini_Generated_Image_jhqk1ejhqk1ejhqk (1).png",backdrop:"radial-gradient(circle at 55% 35%, #7c491e 0%, #3a1f0b 58%, #140a03 100%)",icon:u.jsx(t2,{className:"rivo-hc-icon",strokeWidth:1.8,"aria-hidden":"true"})},{id:"groceries",lines:["Groceries"],image:"/fresh/Gemini_Generated_Image_9teua29teua29teu (3).png",backdrop:"radial-gradient(circle at 55% 35%, #8b6a3e 0%, #3e2e19 58%, #141009 100%)",icon:u.jsx(e2,{className:"rivo-hc-icon",strokeWidth:1.8,"aria-hidden":"true"})},{id:"cargo-parcels",lines:["Cargo","& Parcels"],image:"/cargo/Gemini_Generated_Image_5m29qm5m29qm5m29.png",backdrop:"radial-gradient(circle at 55% 32%, #7a818b 0%, #3d4249 58%, #14171a 100%)",icon:u.jsx(Jk,{className:"rivo-hc-icon",strokeWidth:1.8,"aria-hidden":"true"})}];function I2(){const[n,r]=k.useState(1),[s,a]=k.useState(!1);k.useEffect(()=>{if(s)return;const f=window.setInterval(()=>{r(h=>(h+1)%ai.length)},3400);return()=>window.clearInterval(f)},[s]);const l=()=>{r(f=>(f+ai.length-1)%ai.length)},d=()=>{r(f=>(f+1)%ai.length)};return u.jsxs("div",{className:"rivo-hc-wrap","aria-label":"RIVO services",onMouseEnter:()=>a(!0),onMouseLeave:()=>a(!1),children:[u.jsxs("div",{className:"rivo-hc-stage",children:[u.jsx("button",{type:"button",className:"rivo-hc-nav rivo-hc-nav-prev",onClick:l,"aria-label":"Previous service",children:u.jsx(Xk,{"aria-hidden":"true"})}),u.jsx("div",{className:"rivo-hc-tray",children:u.jsx("div",{className:"rivo-hc-grid",children:ai.map((f,h)=>{const g=h===n;return u.jsxs("button",{type:"button",onClick:()=>r(h),"aria-pressed":g,className:`rivo-hc-card${g?" is-active":""}`,style:{background:f.backdrop},children:[u.jsx("span",{className:"rivo-hc-art","aria-hidden":"true",children:u.jsx("img",{src:encodeURI(f.image),alt:"",className:"rivo-hc-img"})}),u.jsx("span",{className:"rivo-hc-scrim","aria-hidden":"true"}),u.jsxs("span",{className:"rivo-hc-content",children:[f.icon,u.jsx("span",{className:"rivo-hc-title",children:f.lines.map(v=>u.jsx("span",{className:"block",children:v},v))})]})]},f.id)})})}),u.jsx("button",{type:"button",className:"rivo-hc-nav rivo-hc-nav-next",onClick:d,"aria-label":"Next service",children:u.jsx(Qk,{"aria-hidden":"true"})})]}),u.jsx("div",{className:"rivo-hc-dots",role:"tablist","aria-label":"Select service",children:ai.map((f,h)=>{const g=h===n;return u.jsx("button",{type:"button",role:"tab","aria-selected":g,"aria-label":f.lines.join(" "),onClick:()=>r(h),className:`rivo-hc-dot${g?" is-active":""}`},f.id)})})]})}const P2=k.createContext({isOpen:!1,openAppModal:()=>{},closeAppModal:()=>{}});function Bu(){return k.useContext(P2)}const L2={brand:{name:"RIVO",href:"#top",logoSrc:"/al.png",fallbackLogoSrc:"/CC.png"},name:{first:"RIVO",last:"ORDERS"},socialLinks:[{label:"LinkedIn",href:"https://linkedin.com"},{label:"X",href:"https://x.com"},{label:"Instagram",href:"https://instagram.com"},{label:"YouTube",href:"https://youtube.com"}]},O2=`
.rivo-no-portrait .ea-hero {
  --color-ea-page: #B7FF00;
  --color-ea-accent: #B7FF00;
  --color-ea-ink: #0f1410;
  --color-ea-muted: #1b2809;
  --color-ea-paper: #ffffff;
  background-color: #B7FF00;
}

.rivo-no-portrait .ea-figure::after {
  display: none;
}

.rivo-no-portrait .ea-name-first {
  color: #ffffff;
}

.rivo-no-portrait .rivo-o-mask {
  clip-path: inset(var(--ea-mask-top) -0.55em var(--ea-mask-bottom) -0.25em);
}

.rivo-no-portrait .rivo-o-face {
  position: absolute;
  top: 13.6%;
  bottom: 13.6%;
  left: 3.5%;
  right: 3.5%;
  pointer-events: none;
  z-index: 3;
}

.rivo-no-portrait .rivo-o-inner-tint {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 58%;
  height: 64%;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.72);
  z-index: 1;
}

.rivo-no-portrait .rivo-o-eyebrow {
  position: absolute;
  left: 50%;
  top: 6%;
  width: 74%;
  height: auto;
  transform: translateX(-50%) rotate(-9deg);
  z-index: 2;
  display: block;
}

.rivo-no-portrait .rivo-o-glass {
  position: absolute;
  left: 50%;
  top: 22%;
  width: 112%;
  max-width: none;
  height: auto;
  transform: translateX(-50%) rotate(-9deg);
  z-index: 4;
  display: block;
}

.rivo-no-portrait .rivo-o-smile {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 58%;
  height: auto;
  transform: translateX(-50%) rotate(-9deg);
  z-index: 3;
  display: block;
}

.rivo-no-portrait .rivo-o-rays {
  position: absolute;
  left: 100%;
  top: 9%;
  width: 36%;
  max-width: none;
  height: auto;
  transform: rotate(6deg);
  z-index: 4;
  display: block;
}

.rivo-no-portrait .ea-name-last {
  color: #000000;
}

.rivo-no-portrait .ea-ink-first {
  color: #0f1410;
}

.rivo-no-portrait .ea-ink-last {
  color: #ffffff;
}

.rivo-no-portrait .ea-intro-rule {
  background-color: #0f1410;
}

.rivo-no-portrait .ea-intro-roles .text-ea-accent,
.rivo-no-portrait .ea-book-topics .text-ea-accent {
  color: #0f1410;
  background-color: transparent;
}

.rivo-no-portrait .ea-nav-status-dot {
  background-color: #0f1410;
}

.rivo-no-portrait .ea-nav-link[aria-current='page'] {
  color: #0f1410;
  font-weight: 700;
}

.rivo-no-portrait .ea-cta-mark {
  background: #ffffff;
  color: #0f1410;
}

.rivo-no-portrait .ea-letter-sheet .ea-cta-mark,
.rivo-no-portrait .ea-letter-stamp.is-pressed {
  background: #B7FF00;
  color: #0f1410;
}

.rivo-no-portrait .ea-letter-stamp {
  border-color: #0f1410;
  color: #0f1410;
}

.rivo-no-portrait .ea-postmark {
  border-color: #0f1410;
  color: #0f1410;
}

.rivo-no-portrait .ea-letter-caret {
  background: #0f1410;
}

.rivo-no-portrait .ea-letter-photos {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 8px;
  margin-bottom: 6px;
}

.rivo-no-portrait .ea-letter-photo-frame {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: clamp(38px, 3.6vw, 48px);
  height: clamp(38px, 3.6vw, 48px);
  padding: 3px;
  border-radius: 6px;
  background: #ffffff;
  border: 1px solid rgba(23, 20, 18, 0.14);
  box-shadow: 0 3px 10px -2px rgba(23, 20, 18, 0.16);
}

.rivo-no-portrait .ea-letter-photo-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
}

.rivo-no-portrait .ea-book-frame {
  background: #f3ede2;
  border: 1px solid rgba(15, 20, 16, 0.12);
  box-shadow: 0 20px 44px -18px rgba(10, 26, 12, 0.28);
}

.rivo-no-portrait .ea-book-label {
  color: #0f1410;
  font-weight: 700;
}

.rivo-no-portrait .rivo-launching {
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: fit-content;
}

.rivo-no-portrait .rivo-launching-label {
  margin: 0;
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: #0f1410;
}

.rivo-no-portrait .rivo-launching-viewport {
  position: relative;
  overflow: hidden;
  width: 90px;
  mask-image: linear-gradient(90deg, transparent 0%, #000 10%, #000 90%, transparent 100%);
  -webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 10%, #000 90%, transparent 100%);
}

.rivo-no-portrait .rivo-launching-track {
  display: flex;
  width: max-content;
  animation: rivoFlagsMarquee 8s linear infinite;
}

.rivo-no-portrait .rivo-launching-viewport:hover .rivo-launching-track {
  animation-play-state: paused;
}

.rivo-no-portrait .rivo-launching-group {
  display: flex;
  align-items: center;
  gap: 14px;
  padding-right: 14px;
}

.rivo-no-portrait .rivo-flag-item {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.rivo-no-portrait .rivo-flag-svg {
  width: 34px;
  height: 23px;
  border-radius: 3px;
  display: block;
  box-shadow: 0 2px 5px rgba(15, 20, 16, 0.28);
}

@keyframes rivoFlagsMarquee {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-50%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .rivo-no-portrait .rivo-launching-track {
    animation: none;
  }
}

/* ---- Slanted 4-card hero carousel (replaces letter/envelope) ---- */
.rivo-no-portrait .rivo-hc-wrap {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 6px 18px 8px;
}

.rivo-no-portrait .rivo-hc-stage {
  position: relative;
  width: 100%;
}

.rivo-no-portrait .rivo-hc-tray {
  width: 100%;
  padding: 10px;
  border-radius: 24px;
  background: rgba(255, 255, 255, 0.26);
  border: 1.5px solid rgba(255, 255, 255, 0.34);
  box-shadow: 0 22px 44px -18px rgba(24, 48, 0, 0.28);
  transform: skewX(-7deg);
}

.rivo-no-portrait .rivo-hc-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
}

.rivo-no-portrait .rivo-hc-card {
  position: relative;
  aspect-ratio: 1 / 1.08;
  border-radius: 16px;
  overflow: hidden;
  border: 2.5px solid transparent;
  padding: 0;
  cursor: pointer;
  text-align: left;
  transition:
    transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
    border-color 0.25s ease,
    box-shadow 0.35s ease;
}

.rivo-no-portrait .rivo-hc-card.is-active {
  transform: scale(1.07) translateY(-2px);
  z-index: 4;
  border-color: #ffffff;
  box-shadow: 0 18px 34px -10px rgba(0, 0, 0, 0.48);
}

.rivo-no-portrait .rivo-hc-art {
  position: absolute;
  inset: -6% -8% 12% -8%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10px;
  transform: skewX(7deg);
  pointer-events: none;
}

.rivo-no-portrait .rivo-hc-img {
  max-width: 92%;
  max-height: 92%;
  width: auto;
  height: auto;
  object-fit: contain;
  display: block;
  filter: drop-shadow(0 12px 22px rgba(0, 0, 0, 0.38));
}

.rivo-no-portrait .rivo-hc-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(8, 12, 6, 0.02) 0%,
    rgba(8, 12, 6, 0.22) 45%,
    rgba(8, 12, 6, 0.92) 100%
  );
  pointer-events: none;
}

.rivo-no-portrait .rivo-hc-content {
  position: absolute;
  left: 14px;
  right: 10px;
  bottom: 12px;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 5px;
  color: #ffffff;
  transform: skewX(7deg);
  pointer-events: none;
}

.rivo-no-portrait .rivo-hc-icon {
  width: 22px;
  height: 22px;
  color: #ffffff;
  flex-shrink: 0;
}

.rivo-no-portrait .rivo-hc-title {
  font-size: clamp(12.5px, 1.25vw, 16px);
  font-weight: 700;
  line-height: 1.15;
  letter-spacing: -0.015em;
  color: #ffffff;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.45);
}

.rivo-no-portrait .rivo-hc-nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 10;
  width: 34px;
  height: 34px;
  border-radius: 9999px;
  border: 0;
  background: #f8faed;
  color: #0f1410;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.22);
  transition: transform 0.18s ease, background-color 0.18s ease;
}

.rivo-no-portrait .rivo-hc-nav:hover {
  background: #ffffff;
  transform: translateY(-50%) scale(1.06);
}

.rivo-no-portrait .rivo-hc-nav-prev {
  left: -17px;
}

.rivo-no-portrait .rivo-hc-nav-next {
  right: -17px;
}

.rivo-no-portrait .rivo-hc-nav svg {
  width: 17px;
  height: 17px;
}

.rivo-no-portrait .rivo-hc-dots {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 12px;
}

.rivo-no-portrait .rivo-hc-dot {
  width: 8px;
  height: 8px;
  padding: 0;
  border: 0;
  border-radius: 9999px;
  background: rgba(255, 255, 255, 0.55);
  cursor: pointer;
  transition: transform 0.2s ease, background-color 0.2s ease;
}

.rivo-no-portrait .rivo-hc-dot.is-active {
  background: #ffffff;
  transform: scale(1.15);
}

@media (max-width: 759px) {
  .rivo-no-portrait .rivo-hc-wrap {
    padding: 4px 12px 8px;
  }

  .rivo-no-portrait .rivo-hc-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }

  .rivo-no-portrait .rivo-hc-tray {
    transform: skewX(-3deg);
  }

  .rivo-no-portrait .rivo-hc-art,
  .rivo-no-portrait .rivo-hc-content {
    transform: skewX(3deg);
  }
}

@media (min-width: 1024px) and (min-aspect-ratio: 5/4) {
  .rivo-no-portrait .ea-socials {
    top: max(var(--ea-last-top) + 44 * var(--ea-u) + max(284 * var(--ea-u), 260px), 100% - 92 * var(--ea-u) - 44px);
    width: min(100%, calc(400 * var(--ea-u)));
  }

  .rivo-no-portrait .ea-pad {
    left: calc(350 * var(--ea-u));
    width: calc(100% - 350 * var(--ea-u));
    height: auto;
    top: calc(var(--ea-last-base) + 18 * var(--ea-u));
    display: flex;
    align-items: center;
  }

  .rivo-no-portrait .ea-pad-inner {
    width: 100%;
    min-height: 0;
    padding: calc(8 * var(--ea-u)) calc(12 * var(--ea-u)) calc(12 * var(--ea-u)) calc(16 * var(--ea-u));
  }
}
`;function D2(){const{t:n}=_n(),{openAppModal:r}=Bu();return u.jsxs(u.Fragment,{children:[u.jsx("style",{children:O2}),u.jsx(E2,{...L2,decorateO:!0,navStatus:n.hero.navStatus,navLinks:n.hero.navLinks,navCta:{...n.hero.navCta,onClick:s=>{s.preventDefault(),r()}},navExtra:u.jsx(j2,{}),intro:n.hero.intro,books:n.hero.books,bookCard:n.hero.bookCard,letter:n.hero.letter,padContent:u.jsx(I2,{}),socialContent:u.jsx(R2,{}),className:"rivo-no-portrait"})]})}const V2=[{target:2.5,decimals:1,suffix:"k+"},{target:50,decimals:0,suffix:"k+"},{target:4.9,decimals:1,suffix:"/5.0"},{target:300,decimals:0,suffix:"+"},{target:4,decimals:0,suffix:""}];function F2(n,r){return r>0?n.toFixed(r):String(Math.round(n))}function z2(){const{t:n}=_n(),r=k.useRef(null),[s,a]=k.useState(0);return k.useEffect(()=>{const l=r.current;if(!l)return;if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){a(1);return}let f=0,h=!1;const g=()=>{if(h)return;h=!0;const y=1200,w=performance.now(),b=R=>{const C=Math.min(1,(R-w)/y),A=1-Math.pow(1-C,3);a(A),C<1&&(f=requestAnimationFrame(b))};f=requestAnimationFrame(b)},v=new IntersectionObserver(y=>{y.some(w=>w.isIntersecting)&&(g(),v.disconnect())},{threshold:.25});return v.observe(l),()=>{v.disconnect(),cancelAnimationFrame(f)}},[]),u.jsx("section",{ref:r,id:"metrics","aria-label":"RIVO by the stats",className:"w-full bg-[#0e1209] px-6 py-20 text-[#f5f7f0] sm:px-10 md:py-28",children:u.jsxs("div",{className:"mx-auto flex max-w-[1160px] flex-col items-center",children:[u.jsxs("h2",{className:"text-center text-[clamp(30px,4.2vw,52px)] leading-[1.08] font-bold tracking-[-0.03em] text-[#f5f7f0]",children:[n.metrics.headingPrefix," ",u.jsx("span",{className:"text-[#c8ff00]",children:n.metrics.headingAccent})]}),u.jsx("dl",{className:"mt-14 grid w-full grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:mt-16 lg:grid-cols-5 lg:gap-x-8",children:V2.map((l,d)=>{const f=F2(l.target*s,l.decimals),h=n.metrics.labels[d];return u.jsxs("div",{className:"flex flex-col items-center text-center",children:[u.jsxs("dd",{className:"m-0 flex items-baseline justify-center font-bold italic tracking-[-0.03em] text-[#f6f8f2] tabular-nums text-[clamp(34px,3.6vw,48px)] leading-none",children:[l.prefix?u.jsx("span",{children:l.prefix}):null,u.jsx("span",{children:f}),l.suffix?u.jsx("span",{className:"ml-[2px] text-[0.42em] font-semibold italic text-[#c7cec0]",children:l.suffix}):null]}),u.jsx("dt",{className:"mt-3 text-[12.5px] font-normal tracking-[0.01em] text-[#8d9385]",children:h})]},d)})})]})})}const li="#141414",ci="#ece7dd",B2="https://cdn.21st.dev/assets/mirror/ba/ba8ebcd0963f7c93bb622357a14b028750429b87f91856132b81b8f7260508ef.webp",_2=[{label:"New in",href:"#new"},{label:"Women",href:"#women"},{label:"Men",href:"#men"},{label:"Lookbook",href:"#lookbook"}],U2=[`NOTHING
FITS?`,`SAME OLD
OUTFIT?`,`BIG NIGHT
OUT?`],W2=["DRESSED.",`READY FOR
SATURDAY.`,`CUT TO
FIT YOU.`],$t={g:4.6,l1:1,l2:.08,m1:1.5,m2:1,c1:.2,c2:3,hand:70,lagMax:1.05,stop:900,dt:1/240};function q2(n,r){const{g:s,l1:a,l2:l,m1:d,m2:f,c1:h,c2:g}=$t,v=n.a1-n.a2,y=2*d+f-f*Math.cos(2*v),w=(-s*(2*d+f)*Math.sin(n.a1)-f*s*Math.sin(n.a1-2*n.a2)-2*Math.sin(v)*f*(n.w2*n.w2*l+n.w1*n.w1*a*Math.cos(v)))/(a*y),b=2*Math.sin(v)*(n.w1*n.w1*a*(d+f)+s*(d+f)*Math.cos(n.a1)+n.w2*n.w2*l*f*Math.cos(v))/(l*y);return[w-h*n.w1+r,b-g*(n.w2-n.w1)]}function G2(n,r){const{g:s,l1:a,l2:l,c2:d}=$t,f=a*(r*Math.cos(n.a1)-n.w1*n.w1*Math.sin(n.a1)),h=a*(r*Math.sin(n.a1)+n.w1*n.w1*Math.cos(n.a1));return-((s+h)*Math.sin(n.a2)+f*Math.cos(n.a2))/l-d*(n.w2-n.w1)}function H2(n,r,s){const a=$t.dt;let l,d;s===null?[l,d]=q2(n,r):(l=$t.hand*(s-n.a1)-2*Math.sqrt($t.hand)*n.w1,d=G2(n,l));const f=n.a2-n.a1,h=Math.abs(f)-$t.lagMax;h>0&&(d-=Math.sign(f)*($t.stop*h+14*Math.abs(n.w2-n.w1))),n.w1+=l*a,n.w2+=d*a;const g=1.25;n.a1>g&&n.w1>0&&(n.w1*=.9),n.a1<-g&&n.w1<0&&(n.w1*=.9),n.a1+=n.w1*a,n.a2+=n.w2*a}function Y2(n){const r=$t.g/($t.l1+$t.l2),s=n.w1*n.w1/(2*r)+(1-Math.cos(n.a1));return Math.acos(Math.max(-1,1-s))}function K2(n,r){const s=r-Y2(n);return Math.max(-.7,Math.min(.9,9*s))*n.w1/(Math.abs(n.w1)+.25)}function pi(n,r){return Math.atan2(r[0]-n[0],r[1]-n[1])}function X2(n,r,s,a){const l=Math.cos(r),d=Math.sin(r),f=v=>(v[0]-n[0])*l-(v[1]-n[1])*d,h=[[0,0],[s,0],[s,a],[0,a]],g=[];for(let v=0;v<4;v++){const y=h[v],w=h[(v+1)%4],b=f(y),R=f(w);if(b>=0&&g.push(y),b>=0!=R>=0){const C=b/(b-R);g.push([y[0]+(w[0]-y[0])*C,y[1]+(w[1]-y[1])*C])}}return g}function Q2(n,r,s,a,l){const d=[pi(n,[r,s]),pi(n,[a,s]),pi(n,[a,l]),pi(n,[r,l])];return[Math.min(...d),Math.max(...d)]}function Z2(n,r){return n<r[0]?"L":n>r[1]?"R":null}const J2="@font-face{font-family:PwhDisplay;font-weight:900;font-style:normal;font-display:block;src:url(data:font/woff2;base64,d09GMgABAAAAABYcABAAAAAAMvwAABW8AAIAQgAAAAAAAAAAAAAAAAAAAAAAAAAAGhwbnxQcegZgP1NUQVRaAIEeEQgKugytJAE2AiQDglQLgSwABCAFgS4HIAwHG9AqUZSS2tCKojQvNoqvEjgn6uCJfWEw20uDECwty1FjZLm41V3+n2bhm8dTcoTGPsnloX6/17P3wacXQJCdyJJiUAZYd6pUVWWUL7oalzVoXbNHP+WWP+TgIdrmvWD98WASZmIVYBVpUFaivXDRoK5QF67s2KYuMlG3dlHliH86xGb3bUr1WAcMl0YNuDVsIAmHKGAhLQd0dqe/AP793hvaBBKIx3vhOI6Px+NB9Cn4PD4+SU56r3cSNN9c+TZTJNVKZONImDpyFWp2JruTSZayh0mJDoDmJZcCskPKbgFRIchWuArZV1XbV2GutWwFoLAC6P/HYEpovxlinFe+k8iVv8F5YyZJMjOZZM77x/6XV8v0xQlObMT42lEIdICiCJcQZ3pEjQztqh/A/iFXCIiPZxVlgKiG05Hh4WpWGdCiVFArFYth85SOFTfqpDOpdAXmWqxSl1r1WnQZtcchn0GYRLRGOpMcPlEpRWUtM2wC8dTcKLXngHhYjgKYFKLX+dH2UllSRhFPmbBomSQcIsveZwBcvQPVW1A9MmARI1cwHR55U0UVMS0KCxAJjZXKEM0izZk0r0ABFEEJNJ9EqoIaDVr0McAIHcYwjkkwDZZKqM2vgaf7s7CCowwAqcCD0JLzmyPYIV3lRbgMGwD6jOHY4p8YPFlqwwQ5IetI3Ouv3bMARqPH84OeNXhL0y7WPXQTckTzM3BVtZG1+exA6UOydUvJcgQHdA+7hisEA9L73HsWkHdXYy4tWS2G64gHXAhuyVkkXDvbvHEu/vbPGSSNHTXTQdzs9XXUpOoFZDmlHTvrmb5vuy8cMu1MuXuJtJxpALI1hGMfOyfKQwkbIudKqE2QC5CydzYmaIOFVyKKxYWq+9EipGFDl/8b8NgSGVo0mwPRkrA2bniB7WzZTtawF2dEMpi1pxjIOBzkcj1dLpUD1GR5LBXsimwZIoMcVvZMsmHXugbZYeTkQ3DMSaqEiwSxt5iEdZBNAPQTOen0ZmnssyWifgxDyTqUzwmj9XpqgO0s6os3mcPI0OFnyEQi+0fz3He+GazMQIHxurdmXS196MWQ5TDT4jJhWQCbLv2hzP3JnsmxAjY26zmyi0E1BIk/EDC7jBQHwZ8t/AiNbBLE6DMTmfq88lv7vV+MCT2MdHomLBOtCnKJiHJLSfHKyfMpKguoagnrW7CxE8vVCZ+bqzgeiPCAmmUCaiskwAIdMAcmyabQOp0DomkQoLEIgCUAITBDNQtarUOccfmDnBeTlhIRlpQQEoWCq1JvYcf2rBXxKC4dMQ1Qmr3pTOKMGbNLNoPVt6g9jJsi0D4je0dg7AnTaINU/540h4a83XxCXEhQjFtAmAf79K9MhzgR2Pwzb/7xTpYFaika6azbu0ZnVlBcVhttU0Knq5jWQtFuKrujB+2yRGybCajeaFK+uhLwDeYe3+reoLb4Bah8JO4f82PBMRBdXqrKKkF91JoAAWVRbTtgEy2EvgqzaJyiXi8rChAEeH1TUIEAcfeUVYIYobSmhRGIJU9ACGIWVw2oFKUZAwIU7KWAx5XxFbDIQOvbklPR0zeVbKG9y7ObS/ljU1pBVd/ETBb/EMJQR16R8q8/5QuIRX5RwC58CvNQNKE4HFwJIvFEYIuRCBH13wTCUwDfAe+AwSkw+g/oQKOohCI+BYomS1reghRWxyL2sm+VxF5YvXo7qTxwd6dK6+7DDFDUChIJqDMBb0DQcKDpkDHUkExCQ7UMdJyIKOpJJOvb5hSmKNWXhBnhMaYOAe9qpKM3gdncIJxK03EgmqF0Oh7PRal4cwM9It3PxN5aR9eEQLhZZTz2SJiQNjRgvI41CElEJlTH8NmYWCgR5+GErhICLMYKCWKCMAWKNze1tZHRhpYWA6hOqhkfB/Jjl7zB7svjQK5Sodmw5iCiaOpDUQTW9DcjigMomqWcmEAUk/AaM1RxYgJVqlQAfLFqhDWTJxEoV6E6tgXBcGKzi0d3Iohix5ELKDoPJwECwL4QhQqylKjoBt8o2y+ciYGXRm98XEUQFMHUUPE+fC8QYAjEowgBGBKeUAgCgfxwDb+J4KAaBR9QTYbl5hGSheCMDJ4CTNTY2UmDzd07jSUYHsUpursRtGF0lCpFk5t2dJHRTVsyUPPsWd6mwUFDqFAgOIhH84eOkFG5HNAkN8i5ruKayau3gVcmLFbGLo/f2JwPJgBcFo6W5Rnag6KlYqUShZkAoSj/JiRGRBCjOT+m9KGEt4HOIQoK3CjHBvaPw5q9e/uH6YEpfnBORlEGQ59woXtODexG75hWGgxHQHQBQQ0ORwvF1xq2Q8GKsKRNY2M02Lxzp3EKVgDTYVJja6sh3NJ8J1DGzG/BMJXARdqafG5saDCQQlk+JoKSkEeKUSGGU3VRg4jMqJqLgRv7CSuh3Nj2M6jy1D4AhpsVIXmowZdGCEGPClVOHDBCB1QqSc3ZiwcRRKk6B+SDu7OUE2GoEFWHAA5fzIJ08SJcCOX2DbTQ8/ssl+iRAz644nghYnb2rtqqnneEbIoQo8dUEsw2bxs6gCrPjYYB0LUej7v/cDNWrGRM0TS0x5HgEMShCNy9u6dP2wJUuQ+AEUDVRMoLJxDFTb89O3YCog8AwjPxokjCj6m89x+/h67kPUA+CLGamkOVRoeWYCBGSs1FRHHBAOfE0+VM4hCuhuIUbTTKjwK1DDdIPRHxP+LMV545Y4fwzzK2VkRtEkyYRBBTvGgrgiPOURelgckqsI72Xg1RWC8wWC+iCMF1chtcJpu44ISClOzx4V566+D+LAQdOKcSSUgolEB8aHtwuH0/SQxPqcjVi9LuePtvbRGn80Z1lGkc3O0+uzfVf2Yias/ElRNh14FcbnDk9jS4a1cPkJ8e99kddBwUhg8ERaAEAgjQfhICwcZTp5a8WGjrcyPqEq5k9marSgXToWhTaysNNrePUCQwVYnrRG5vR0YhpPpwj+U2hlOFUCaWCMpJV1QoUqar3cFhY5B8NNocg6WjqjssonwkTZ5p8s6N4oRhGo553DFMs+8kLbKLcFHX0daymYYFG+YPmMw3gWeJehkiSMLZJHB8bSGAt92YByevNrchz21tIjxU8piNu3oMMDASUIfjO7CIVC+8Ebfrg4Ecpdt99JI3aJAcEvvo5KQENqju1u0PkeaTJ3caQzUIUOCusPHw+U6CW8s9nNpHFaeQAEG4pSux/vGTDHvVx3Cl8DCoeYQB+eHzUEdMzLV4yDiZNENwrsjLn3seAnmFxsXkQD6eouCtLCLfhoLpP6ASExuhvib/eSwEAyKkf6aiCLaPplzQXApNScak0hQiQxTDB+/EkeGP6qbIQEPoJkN0c9ON/Sa+r8tjQD566NK+AQD0qESEg/dwvohAFwk8piLYbjw0Y+Kp6MlJ2p6JsN1pEUQfpCD9B3dWHraCipVHiP1qR2Q49FIlV/CMcJDbReCFHVNFGiLZN+qRDn4l2CxEbA9scEO1B7se1b17h+cL2OfojfpoEuTMTRgYIk0HtD37BkaQCiEwowL5Yag4RxEEAygpM/ahr4e6PYSD02evC5jktf+qcC/VIARa3BGdu17bITnePnmW+kG32fZNY508zbg/r9IAezQhINXJl+PpaV5Nxcu+20b6+fnHZ7mwMtunjc0tSC8P602vea+//Y0hOYj2HjyHm07GZbbOGX6078783ez8aslHmy0cc6+QBBc7njvN1Y4vcAsKiDPttXklzKzazQbs0XXy/YKcxrIyhmqz8oYhpeOPOwttqDYL7nzPKbe8PBx+kdTT1ZPxYXh0Fe0bPl6xenj1c3AVXr8+smtuWet1wUZpk8XckLCs0I+GY+Q/NgFCcu1RRyrTlZtmE+0l0Y0wwl+vPSmvNeQszrCfqQfYoz++ln/9IdX/5f+PRzIK8mDJJh9eRarOK333n64+gNH3sz03fskWxnkL7lw3Tzeq32aXY2oNi1aqlS9HDl+YVgv/VHx/Hq4Z9kRr7kCYPzWn0yDNUCuf7lRR7Hz3wake4X8VaJHwRAs6YI9OJpoJE+c0oEQ3Mv7l6HgYMeTVPW2il9Ff8APWXRaVt5WnmO2XhXVrLgmVxdhU2yVR3ZAbh5p+1I5qdyStULdeNO1IkaPpjwzAHnWMkLECSqJjGaUyZrjnpXnv7MKtqUQS7R2QVS6bh6irLzshLMVe2TNndxQ4HmnbankXIuTlB3vVWzqSVTSy8g9FNjExWalhkmBuaHJFXwPchEmNBrM9Q5Mj1TRxn3CaOLNl0aibvjz3lQWmd5KLpmvnkdJNuB50nj8rKLHYq4bC5a8iF3gw4xiED3iDtno39z9PCftPFTHdiOtGj/UVZRcOuQPmF5vDwYdtvoB3cM1+fkpDed6PZHFyRkKigDX4R165/R/9AT6Q8Ef0lliUSZeu1pybUli1zEKTPwKunh/5G+8ua60w0jRKy1hG57m7cN1DlQtcNY1Ly5fSE9yfnR8xya50V6RQNJ2XlTnnVAJCdLYjN3hFl9baLhvnsKiSoO7j2oPHQQFJ3GG544XmjhdkUQcJUKPXHJ45TIxee7hpGGDQS4KFWLHcg8NiFlkNaRdC41FXa0PfBH38U5w63o0f2+w4q7DeissJOa3zXcdvATmCYOcbrhc8S+tUlLlIB1tC8s1Ko1pKSnRMDfUr54C7kFHiUK2tE79nfOr/oHA6nGAiWMbgLMjI4CxYxtjQTC+tN9MzW19Gt3z88DZVw3x5OWiApb2stAVpaWkLe5mlbIVxjr+f0P8Jldzr4HF8n5WB1bkQSx+HfZqGdxh+omy/anyPTrx2dYkD2kwvX26uQb398LElvWy9mZ5ZfSlogzOHAtIXZpj6dpjVG5C0INPul4FuCMXV7M3XF/Glpz8720NBvZWopfvvxWUT+h47sKhqdt1sYjRDKLMLpWxcKVwUwthsRuqp66kCVdetr8ZYO6/9bz5l4hYSFFXlH+YQIYluoGWZV21kryBedvYLt3zls8A6JDZ2iZlgmdVVDFPYuaaK0tn+gXG5zkyvsj+kRRMkyivyH/ItCuVu7Wb/OguLOn+/VgvDZhPAGp9S0xr8H020FRR4eudx/KdMDXct4BvZlDy2JAEmb+XUyoc8nSmdX/YI22lhYE31XsS0k5kTp3QjnVIzXIG2sOraCd07Nx8yNapOpwavUKccByydPUSRdv1hhjh9R06ORzt67sbL9fQ0VmNPkivFknWCUVivXsCuGKcEfWfL+tyYSsgCU1kwYkEvq6T23GHfcY/X+wLMU+N7dOO1q4sdGOkEJlxhnIVCelm9ae4EOhavtogJpk/9HyRN7/Vheh0pOP9kYVF1tagup/OsvWl9meXvCquUm+bkSHKfzPzGtbfG78FsyJqrl213xAWniXuBU1cDp3+HDGa36+tP52jmb+IbPE129vaJSHWYqxPqX05KsS50wmkjz7SwjvmG2hY+dZgOQaD+5GaaDs/mg5evb0y640JdUAxjZMZ+MeEvCutmObcPd2yp2zJmH+AdvFAlrQD2cO7c2TNiViSdNtkTC9JUSH8/AdP/SF+lD9Lf/Jmi8X9huvDem386+P6N9DlhKn1np7N2YH09K3bq73qKtaGSrhXYtYMrnHr0TX/Cfp7QK3fSclL0JcQ8BXg85c2P4Iwq9RlV8MPfv55Rdav68lbQf93+QP6iDNsda2dOk75JX6a/eROCcjuOb2eInr958WSmXzIvutwB0EJpobAuO8g0wqGO+/3+IIaZO1X1oeo612EOGwtAj/yP9Van6z2+3q3iBySzTbCw1jshw1rB4wl3fIbRt0Ll5gtqvRopolC3UIqwwctzgCpsp5IqGgRRA3cc71R0LTdf5qYVo312AHh4eHgKEsOymP/+Cd34RgbLPOj2snPqk/y+OlSPjpd1ByziLaCJvVx4Xu4+AklYnq/GuPl07+oxsAUu6fLlpfgZ3tE3CbEKF4S4OVBa22i5VXG0tlaKYVeuk7nlPV3iDVNvgbDBs6x0gzsn0df270I2PgrjS8P9eEkdPuDQ6t7ONUnyuE3GnI8Cp8TgVHYyh2/yXvkpMeBMRY54afPS1aALLhlgiAqi7pjSTjnRn5tYWpo8p5sZ+XQcM7SWJ27rR/N+9fCJLqnLfWJk3AhRUWsgaIWpSoe0BLdlkly3ujSp0jE1v9FbnM+9Y/4yxybgDJnDOBlBjtIyFa12i0+L5CUVdfvNqHU6pWVmrnnKyfGUprmZ1ikwEu2wKkaeM2/z8Oh4xvukbF5+QInFrEAmaIWzBlxSk0KDOLFnnzhGOIelJLW4ZmQ2u4I7zJl25ckkOzYoNDWp32VWbVSUva1tlH2jkQRFjZEWUVG2lpaWsYUgzQHWwbwmeo1wA3ZGkiO1zIqnR/St3KMuSZVOu+hyuwqozFlX1K8A5tm0sZJgk3lG6r3cmPS5roAZOhXxn0NBPsmpPXkekH47TxraTrrbht9s7dAnnV3qR7HcmqckahI0btB0UXuL0BNC63w9ZkA2iWe29L6d1c1f09+3MeyDtr6H9/BrqDu01qlKDYLX7aKUtFcLF0GVYn4Js9myIzoa58psLAWNj9ZrWsJosuyMgnRqFgOPQ1tZW8HhhscNwNUxSfH6U7zg0LN+TnCGzBWULHFf032pu6QDPqrH1Y9V1Tf/W4Dg1v53kiX76+el9/YUjLvNnXfBeUtK4tqcCMtcRgTbUajn5BGpt61OOyE1lORgHwpNux1YnlFpFpXaApTKKzXWFY7p4rcimjhnZugcO3FcuTkjgnGE2kF2PmmZGJVTvOCEr2L91ZiyjbPbzrdNWqVqSbABmWYyMVWTagPntl80NAtPIKbo61o8A1/glmMeycnBgRxpKBGPhfM9GEnSHR4rqg64ZicG0B5CUMjBGF4xqCpV30BZQ2mq2k1duoRiXJGkz46NJ2tQzsyragiOTijcSafrvXBezHMIiusbl5pXZ0yw/gk43Evg57/VMQD477E3Nc9M9a/+GLQKCP7/l5vNE+5FLyxHb0/7KuwcoJUuVXGYS3ppqgD29KvJfSrSamL1v+ZzbxGqZz+amH5g+vHIkQVgJPUszilFyX3c3BCtcQWb45ScYS69U+MgHGPDOMrS7iTjLNmJoB+z+qtZwyYVEeI6K3WiyxjDwi5xklQjpbvjKFV/I94tBdD3oL+H+gOotjDEOsonWu4TJnyaksnfHWe5ftc6jmpxkY8Xj1IycVvG/mI2LGkOT7YlWAhmcys321+Ity785gPxzk9As2IHz/FY2eeGx8NqVlD+eoxbSsPRDIKnZNR3ofHdVs8rODG0QTEOURcCdMarImBoGaAFd6vSGMpVjSgu754xyS0J8sjMUSLLLJJMC7NSoIIqFspVIYVJUucoFmm+GUjL1jSPKsaqkAUKwxOUK739cGrrckMX97z9X/4DXwcAAAA=) format('woff2')}@font-face{font-family:PwhUi;font-weight:600;font-style:normal;font-display:swap;src:url(data:font/woff2;base64,d09GMgABAAAAABXIABAAAAAAMsgAABVrAAIAQgAAAAAAAAAAAAAAAAAAAAAAAAAAGhwbnw4cegZgP1NUQVRaAIEeEQgKuVysdgE2AiQDglQLgSwABCAFgTAHIAwHG54qo6Kk0nInihK9GEr+8oAbMvANNEcorZWqKmHxdazBEnbAalFuGf4T4vGEYsy/59vofMUcnssIjx3PjtDkFK3wfK2V7/dwD+ws8SGwPuHvEhVNykSoCBnhU36FD/UQbfMwcmASgkSrRAtvDRDMJwQEGwMjYpuxahdR6jLCdVtpK2ekPcO0ZGDKAIN84ZD/P7dZm2rTJ4wMlCPmLhN9HOLvu7TCwRhkQg24Ne/kAY3VT9pEPt/gNkOuUJ8Rl6Fyc/9jm7GRCZnrlMARl00y+eeJ/jyXl2ciW2uWtcnUAcoH1VdAisC2rGodEh38/2u+2ZmPSTm/ZcUgXIUicCRU3c2dJG9u3oeZKSVTwkxKkJZfcH4ZFJCqJEJFrLt2hVpHSnXtCrNOrtrj96yQbtXqEOcDlYlzKuq7XvVGxmqrDGGEOYQI8npZ86/L2CrHdVEjSicqPykCIkTKTi/miAXL1YcCWp8Zam8ftgDU/UlDFUCxAVeOme4u6qqAB6YV2VQVRQ+Xj5R/fKkLo6XJV6NJhwVGm2iWBdbZaLs3QKSEKxRJFVR16TdmwrxtSQxSODnqyAkSxeq8LliOMFmXJQjZTVVP2qC8EoBGcF0KlDfmGVd1JYHOnAJdZ72R7jlSTLoAsTktkduh7jI20RBoOEcjWh6Vx+Txr3auDTEFbOAAF/ggACGIQAwSkIIcqBbU5mQuiP5tjRZqEABgjgBWnq3bp8/zbnWFRln8WVVH1HqzwczBZc1RRu7T6obBu3lh/HvKJ7sevVmy1fdF7d9sJNZ36W8mJKovcJoki7ppdIABSg4ZRMuQpYKXwLjZRUdtWGXm3Vfs2FPJD26kjNtpchzuAo1uMnpdCly4AZMsD4rV98wPhjSaj5cUf6mP7cE0YOvo6Cp3C+DWUYjG7CzdtFHqwopKeZRiYpaMpfxIF1vCzvUJG+VagHYxZt+s5q+c+SRXEX/g1rcgxwlG1GGM6Tqe45SpIgx33kj92gEoK2aDsvf4yxtB41pBbBAxrqeshawwaRiYXeLnM7r7Poj9lDSIhlEEvxGuRo6NWLk5DQk2WhYJXsnMNeICKOZ9D4/I2AD8GzW7XjAeL5J1t9ooydLsLBDviXjmiz0i+sBJXO2M777Ljym5OFnvFCp7iQbJTr9yVicNa9tjkLjqT0MLlRzyxxDD5ZqbtCoM3eNspE3hHXVrm1udqdnC7wiIxaUTHd/JN533iJ983Luw1nvfWpjNeYSFBY2rEePCKrnxyEpMeCAU6a8xoybQ0FDU1qWkX7+KYSOqxkyomzKvZcUuhmOJ+M7pCVwxEhHiipMaH9jqvVe2LCMXHy0VyrJEIoMCOSAAHJWcUVWM64S8WIHcl4a8PSm+tZJuA/q1tfTp1dSFlNOAE68f9Dit4gJUAZxZ9kRtry2ScsVifUJ5Dp9MgolsHALwIXt5so3IyLEE0HC/AQWJ0rNn7tWjqaFbSV1LGYVrLXZpehF0vZF3fH9TnCfbXLZ8gV+bI1LQ0GPIAkuXXou8yoB5ipacq9cyZF1Czm9naNK4Qv3KZ4Cvadfy24zfqNNPgOWmLg/1ieAg6NqtWlUVYB/MPLjHVNtO/QBdLOLOZQHZtYxRD+cNJQgE4O2qpAEBkH+yuEYEnuLKaRGgBusVMKgTWXFKA0jVcgjwwWPmXPjbsn0GqEhZfN2GTVq2YkuGNjt2t3RVzR+ILgNGTVmxaVterQ/MTxLBpBqp9m/l3wJRUdMFoA+9wmvxLIySwUy0dDSSJDBDkP6H9UDcA8B3gI9AcAwQDL8hFDFEObg08fx4mali1THmMWDT2CpP5Hp/zSrPz4IqdS4V6oF+Htcau0XLoXCdkdNRsCVadaKalmLZWsrI7TVb0pFE5FKyLd/vI5p6x0LG7rIx7oYoOFdLc2fS4AOF3R0z4wwl+/SZsRs+5w778FtyyZnFxmBvmm1EZtVtKwcOVSEGe1urTGHd1TBng6aNwyTu6PBcYjCCgcRmPSLiScrnk8t04JFyHin78uCCzQVUr3en+XAYI7uz1GuhsNWqvB23RWn4n0DGnyQ0SWMNfXMAyJ1wD/qLDLIKGtOi/c8VlXvVk1WlGF5PhuwF4gxrqobHRFDAiHZgP8B0LGyVxE/RjwBlNQLRRj3ywJ8Qg9yVexTTUE6sqR7aHSmG5Lc3RyvMiF4VpviwpoSgpf+Js8u4wCnNUpyVQmqZ+fKAOn1ngnTKkMLM0HTdSU8uDgIvGWBoNiNj7i555EMPCGmf+87eTsbi8QNq2Qh91ATtp0DCzu0EwkicwSForOEp2+ppt96uPvGdfm8ODZIPsOt7R5SWLz2dOSnlhNeTJA1zZft+D5FUUQh9uinarSihjFdFWK8C4n5wWYqTpHGMM88tj1IRERLkC1KUvNVdFFBCW4FHDK+ntqXIr6uRi3CeimuhBw4gmYQT8vMipxJoPEFfptTytF4YsyqdZ+w/G3Bm1e5/NxhKDgpz3bwL+P1P3ZkckAnYt2XyH4kU9lroL0zaGlWZmgMOnIFz8NJVocz9Y3mJaJfkxKKbZFY0mXk6D9B1OitSLlVDvxdIC6PXEe/PpkZlhN4AAomKfOAV3tcxr//9oWX3eJftWAMXdG6fhURxq4x1JiGrF01PU175yW/rAeotli6m26QslH5Rrfsr0V6UAlWzqJxDcFv5jtdi8mBms6emCzaKkyQICxIPBzcbHOFFh0S6WwFRiklAfPQozOduV6wJsUtYEv0G9YI3XHuFfu2phUqiuxezTTvLdD2pkR9ARwmCYlblw6hpFJjz21bJdh/QCfjSY1caGhYEM+60UHBUKIX7mjQqMu2tbREc8oMRRCYRBzhzelk9jSEU1DL4W4mV0kxA5cMumYTGlYjB10qATVZ933OZ9ZjzP70sqIpoJiyqMCeXNUnFlJphnWvM8f4/iJW1I56tXS2OCWhDOfZ0iCVh5LNimVVfo9MhBmHMDT9ugvz858AR94QttS2RLCbptppoUeJ5I8RJmtoCWZUeJESMU4SN2MJ4BRuSJ32SRt6R0CDGUZ80qi9TQRCYeg7VdoqzYW3smTEkk8o9apr6MQIaUkszgvTk74kQG5d8RuU0oDDW6Pj0b6SEDf9/Kpqw/Dm+lHjOz/s1UCDROxguXNIAIEWn9ElCGpcsmXCqmpLE6JQ25m/F5Oazr4cJasH1BAVw4ZYUJng3bOm96Z5AdbXU/9vq6vG41IAx7faF/gHuaXv0uSg1d/kWTeNgUUse08vkrHBUBkX8xPYzYVQB2a4pf7GSIvLhLUyYcb/d7rtTqdSFPeAgWd5z40GlL7ugBZ3HzAApIUqY7uNOZN8y4TPHzd89XmvtzpBvBYT6N74lDGLeiM0FisEI7TP3guVdJIq24e5LnVJymQYT9GurxNKppWQlWZNh0kTj+3fCHTOvIZKOflXa31x6klFTA775b9bYDGrOjQz0I9BsynkKEL9Cnw5nVsB7v+xdLrKs/XfikoDTp/xdqXfdYS3A1atvhXffpPBpEb933v6/o9kF9W/dpnc1O/+FAdzfJLeGipIl7Adhv1xse6kanlJhzgmJ/Fz1JBQWBqcfp9+pvEwapcVyX7JugVbv0hmJ+gUd2wb6FqaOhYwNGaPEYZpkukiTLg0r1mH0uK00iVaqo4VpxJ0ZhoaxCgD3B5T0JhpmNTUaZuvDl0ytmiZMJGCCTHK0Airm1oXT+I6ArZ65trS6dOf86t279ba6fGd8dTwO9NDigXU7W00LFsBV6npiWpQoc+ho6mGaypcpNwWX4W2R6BRecZZQG5lGF2vE7ncqsmuyvZLvxbJS/AHc341VYruVyVayvyP7gT/gMp48rePsXSxelVwmi1cd6TlikleWhi/OEiOIXuyJRs2edzaqwn7vZTA6rfb6XT1XPsy8qY/iQWpfVlzecaa/O5OPyHRSuXngfvtpS2rGttSMsbx6a/XwQiQhYHImgPs7GDO0V7egXVF45Mxh/e3M2e3qcFckATUHjKby+bBpYUuraYGtUF4xD9ZaW3KA05RXSvXEDIIVwkQQbBmrX/qsTrwtAgPhrb8JAO5Pg/NlojxNrKSgKFx34UvBGXGZlD7iFv0MCEprm2r8PNAP1IisJRbGnF7lk8VfaSlcIBHZVbGRRXMnBU4e9u/af/WeOF1C7bhBuweSvaFinEHK04e7eTv3OHm5UHPicSIqW9+w1ocoOwUHGtEw6QxdLRCGxCfxCzCR8lxMojA0STqky4vIfhbG++CLCxKdgAOMGJh4lq7i65Kyu0PBl5g7NVDN3RhQ4p3RBWma0jd2bzCYjDBsMRo2dG9M1zZ1QcDlZ9+kZTeg1qYQV3ZhS+TSm2OS1weONvvGV+0MNaWSXAmc5HC3op2ri35H4pOSbLjy7bTt7ptZdYjn0BBdUHFmTuUh4P2t+IF28eynrt+/nTMfaL6XLBrwcOvzAJu2u8+atZXqupk62W0WFhBvVAJLNXpo5f+3anCCMON1eGG4IM4a0uKbwMFe0TCZ036iUE0uXu48mcpOG5qQxeYlyn4E2JEUS29GML7zQKqby8NHzgWkR++RBJw8C1lI9/fiA5u3xBwyx91TW3ilzcnt+8UDjMgMSNJizxW3ZkFFJTw1Jl6OUmAS1DzysVP32EgpLl4LCDBVRMhac+zhLRURKbKUoBVEnbSDaT9JD5XhkiCkApds4dJO1tKbRETdTBMBfPdWZkPi1ly7pCUTimAcuPjdzantSqGn1n2sJWRISZgMFy9Fsu+dOkbmqTEJCpQcE68GNFiqI+StOXZ5S3WEBS5SSBpzGEW+QepcHrb9pmtQi5iW+N6M7Ut6Rn3bl4VjJ24DGetgBxxLr5ot9XmyvTdVjCnCRNkd9nVgdpV+xxrCpb0pPxHM6giPY8Xz5VJ9ISeBaLMxZoBm+spP2FELmXKxIZ+TkILO80XGBjyPhOEoHj/eHKo4ZDsUcNbdB++JO4X7g8W+aS6RKblcg0xm4BJLnwHVlTaEu8uDZQwxTOcYYgvadcFHR0MYquEFUwyUOQ1tDa05qDbU/VV40NGoz9d7LWJ0EUbaFk2tbMY4y8q9D6YMnNmlmtg+qEta9PK0V4AKVeSpdXffOpLGj2dGBjd5dStdEE8N1alK24yErZqX/sQHq5niR/m9V26TWJenLHfGCYO1PgKyATvUoitYbXURFew5UGuktUC4Ap+kQCmWJVYID4OBcsOeQk0wxxwiUWUVsZ4cSWsGFLnmqyZPgkSEanEJsiHsu+cQMCPzqjc5IjKdrTkTZkNKiSVkbE87wp4PnpRju+6yh8hk7GEFR+f/Dkzuc07fpvquzK9nkj84f2X4AOsNpeLmn6a7uju1OLk4eX2IJuJfDQbi25V+iR4qtMo1hB20PSVAKIADRj6luCMRze4BZQMUnLxyk3fANcFNKDlQSW4V8mnK5xY/cIZETRUUUVCHGj09rzfTkclCWzECS+/xL6BDcI7JUdCWsUkGGeI2VGE6/3MGJ0fITssbo0dwmqv1t2e++U3HESRY9iCHJxBT27Kd3ESt+a6x+J44QrSjPtiNkFfPjyc1zkd2Rf4SD0yhuLmbV3ZH/wJ6D6r/34ziZW6lyyYM/N7lN71hm1vjNjC6yrxNsSnQM9FNZ5Gdeb9zn3zTusbMXL0t2vCnY+DTS0ayp5oCcJc9a3461iu8ajEOoqtLctLwwijib722dUvWSRTs6q/Jk6Xdu/iG30IsxkU+/xKMw5GhsFGiDeSxpaUCGuI1FQrrK8Dp5AWCx76OZKnOt+ixgO9kSsFS+J8iJ9B0rNy4KvmyEWOm+kclzXEAyUEeOTFLHY5blBjDS+ChoTMsFm4SLbTNJcAnSZ1RFabSWNlIfy1RSNFDGn3MheoDPlMSqgAVhkqxIivGp8NffFUh+yjncLuokCOK5HqOTpt7hUj+Mo/q2xEEQZYinlpTFAaZo0NOY9+5GOLMmugoWzkf6ObyHWxV7AT53ABL51F2taBUkBGiPnCwrxs/5LY5wpbqSJ0LSEiokEU64oazdkbTacSzvLDteApuxM2BehShfXw1xWvNLZE3BcoUyPLgZKi0LBzwEZlFVcHUTns5ZUpMaiYzMjlbwbFHdzBo86iiQN88EGur+B6akBnBKVRpIwuLwxMKWIhWOrMFsI75trDorb6gVx+yRNub2nXEVv3KiIvPU1dKG0kdQyWADGu5TJQhV0gtswZ5RpFMlOqQJCcXSMSpMhHfOLhKYlHIRRllstR8aKdYsgOCTkjEJxUKYb5Q4BCKLAKhCaDhVLHcqKZcfPOBOq7yRW3cImVcpKOvOjI7ipwyytTHBxWwfFuZjBZfFgvRwmC2ABB3jugE+mWSngfvg2M6hzdGMOKPgpJJkdE57GocUL6X8mGyMxx7RV/E5wOC0OaERYZGvFdW5HQG85ixDuWOdOtwoSBpUflb9YHi0DhURVk8nb94weVpc0mU5gM4RhFDQ0hk6b5phNwxeOlJybI972izvUjJMGRFT6ct0utpS6J7s0DbfVOWtQqwTJmGiqj4P5GBtjiqtwKw/9X8rQGPbIOZIGG8pP79g+CYzhGNEcz4o0A3y6ent7MX0wOQ5/fk77mQd2Fv/t7z4JZj5EFr8Y6pLYkru4rW8O32xWFN6arJhRqiQ6i5pfQncj2z0a6fFgxnBoa+esYRDeiZ5T7KkMCNTlSK4eYQZIWLp1vobysZUploIWrhI2xtAGkWK8dcnjlqSUxZ8wZD9tL29WvXbSYkeGiQCbpmrXecW4ArsXPfGYKfKMXbj+I/+BZovY1tfK0tOh42LnZhxsYqo9XmljCjrp6nskBBbb5Ur6tcKgwxgyjeqeRYh5L+MDOMGaPGCEQ/PvaevO7IylNG2ZtHkaJs8yobEEDZeUveVGj3ifq/RjsPAn79bYQEoCP6qPwfV1oYzEPgUgAE3/OhBh0OoCjSke4zEZxjnBzWVS4Zz01aIlLeOAt487kLaeo8SyJGdlBEjWDId2ugwHgWSeecmX9l5YJy1VEW81rYzSv9vLNSn6kNMVw9MVKFblCDSKIzjEQSA78kUPkjo351HHJVW8iGMwncqiEVAFSmr5ZoaCLEiRcdP06+sUKjq8eZvyrRQS0kbotHUOdQM1HKkyUhblTI+bwJifMjIDQyXA9y5ZdjVDoMpymkGp3iCYNcUApxyRWyMPibsePYNxt+AtQr08Jz47llnoB7xVwBCDI9L9/5nYuefRNUG0AAIkkNBNBqNdxBqq8GVmROxmduXRmBdsakULFGFfLUsXkq9cESDVSllEMDmStUySG1ahUH6TXVHZTHfRI1pFCpAqYaToZUcUZdMyquCX+MGfUefAM=) format('woff2')}.pwh-root{position:relative;width:100%;overflow:hidden;container-type:size;isolation:isolate;--pwh-g:clamp(16px,3.4cqw,48px);font-family:PwhUi,ui-sans-serif,system-ui,sans-serif;-webkit-font-smoothing:antialiased}.pwh-face{position:absolute;inset:0;overflow:hidden}.pwh-wash{position:absolute;inset:0;pointer-events:none;background:radial-gradient(120% 80% at 50% -12%,rgba(255,255,255,.1),rgba(255,255,255,0) 62%),radial-gradient(90% 60% at 50% 115%,rgba(0,0,0,.14),rgba(0,0,0,0) 70%)}.pwh-bar{position:absolute;left:var(--pwh-g);right:var(--pwh-g);top:var(--pwh-g);height:44px;display:flex;align-items:center;justify-content:space-between}.pwh-logo{font-size:17px;line-height:1;letter-spacing:.24em;font-weight:600;text-transform:uppercase;text-decoration:none;color:inherit;white-space:nowrap}.pwh-links{position:absolute;left:50%;top:0;height:44px;transform:translateX(-50%);display:flex;align-items:center;gap:30px;margin:0;padding:0;list-style:none}.pwh-links a{color:inherit;text-decoration:none;font-size:14px;font-weight:600;line-height:1;white-space:nowrap;background:linear-gradient(currentColor,currentColor) 0 100%/0 1px no-repeat;padding:3px 0;transition:background-size .3s}.pwh-links a:hover,.pwh-links a:focus-visible{background-size:100% 1px}.pwh-tools{display:flex;align-items:center;gap:6px}.pwh-tool{appearance:none;border:0;background:transparent;color:inherit;font:inherit;font-size:14px;font-weight:600;line-height:1;height:40px;padding:0 10px;border-radius:999px;display:inline-flex;align-items:center;gap:8px;cursor:pointer;white-space:nowrap}.pwh-tool:hover{background:color-mix(in srgb,currentColor 10%,transparent)}.pwh-tool svg{width:18px;height:18px;flex:none}.pwh-count{min-width:20px;height:20px;padding:0 6px;border-radius:999px;display:inline-flex;align-items:center;justify-content:center;font-size:11px;box-sizing:border-box}.pwh-menu{display:none}.pwh-head{position:absolute;left:var(--pwh-g);right:var(--pwh-g);top:42%;transform:translateY(-50%);margin:0;text-align:center;white-space:pre-line;font-family:PwhDisplay,'Arial Black',Impact,sans-serif;font-weight:900;line-height:.9;letter-spacing:-.01em;pointer-events:none;user-select:none;-webkit-user-select:none}.pwh-line{display:block}.pwh-foot{position:absolute;left:var(--pwh-g);right:var(--pwh-g);bottom:var(--pwh-g);display:flex;flex-direction:column;align-items:center;gap:18px}.pwh-tagline{margin:0;font-size:15px;line-height:1.4;text-align:center;opacity:.78;max-width:34em}.pwh-cta{display:inline-flex;align-items:center;gap:10px;height:48px;padding:0 26px;border-radius:999px;font-size:15px;font-weight:600;line-height:1;text-decoration:none;white-space:nowrap;transition:transform .25s cubic-bezier(.2,.9,.25,1)}.pwh-cta:hover{transform:translateY(-2px)}.pwh-cta svg{width:16px;height:16px;transition:transform .25s}.pwh-cta:hover svg{transform:translateX(3px)}.pwh-shade{position:absolute;left:0;top:0;width:72px;transform-origin:0 0;pointer-events:none;background:linear-gradient(to left,rgba(0,0,0,.22),rgba(0,0,0,.06) 40%,rgba(0,0,0,0))}.pwh-rope{position:absolute;inset:0;width:100%;height:100%;z-index:4;pointer-events:none;overflow:visible}.pwh-charmbox{position:absolute;left:0;top:0;z-index:5;filter:drop-shadow(9px 14px 9px rgba(0,0,0,.34)) drop-shadow(2px 3px 2px rgba(0,0,0,.24))}.pwh-charm{position:relative;display:block;padding:0;margin:0;border:0;background:transparent;cursor:grab;touch-action:none;transform-origin:50% 1%;-webkit-tap-highlight-color:transparent}.pwh-charm:active{cursor:grabbing}.pwh-charm img{position:absolute;left:0;top:0;display:block;width:100%;height:100%;max-width:none;object-fit:contain;pointer-events:none;-webkit-user-drag:none}.pwh-root a:focus-visible,.pwh-root button:focus-visible{outline:2px solid currentColor;outline-offset:3px}.pwh-charm:focus-visible{outline-color:#9a9a9a}.pwh-sheet{position:absolute;inset:0;z-index:7;display:flex;flex-direction:column;padding:var(--pwh-g);box-sizing:border-box;transform:translateY(-102%);transition:transform .5s cubic-bezier(.2,.9,.25,1),visibility 0s .5s;visibility:hidden}.pwh-sheet[data-open=true]{transform:translateY(0);visibility:visible;transition:transform .5s cubic-bezier(.2,.9,.25,1)}.pwh-sheet-top{height:44px;display:flex;align-items:center;justify-content:space-between}.pwh-sheet ul{list-style:none;margin:auto 0;padding:0;display:flex;flex-direction:column;gap:6px}.pwh-sheet ul a{color:inherit;text-decoration:none;font-family:PwhDisplay,'Arial Black',sans-serif;font-weight:900;font-size:clamp(34px,11cqw,64px);line-height:1.05;text-transform:uppercase}.pwh-in{animation:pwh-rise .9s cubic-bezier(.2,.9,.25,1) both}@keyframes pwh-rise{from{opacity:0;transform:translateY(38%)}to{opacity:1;transform:none}}.pwh-fade{animation:pwh-fade .8s ease both}@keyframes pwh-fade{from{opacity:0}to{opacity:1}}@container (max-width:860px){.pwh-links,.pwh-tool-label{display:none}.pwh-menu{display:inline-flex}}@container (max-width:520px){.pwh-logo{font-size:15px;letter-spacing:.2em}.pwh-tool{padding:0 8px}.pwh-tagline{font-size:14px}}@media (prefers-reduced-motion:reduce){.pwh-in,.pwh-fade{animation:none}.pwh-sheet,.pwh-sheet[data-open=true],.pwh-cta,.pwh-cta svg,.pwh-links a{transition:none}}";function Wo(n){return n.split(`
`)}const $2=()=>u.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round","aria-hidden":"true",children:[u.jsx("circle",{cx:"11",cy:"11",r:"7"}),u.jsx("path",{d:"M20 20l-3.5-3.5"})]}),eb=()=>u.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinejoin:"round","aria-hidden":"true",children:[u.jsx("path",{d:"M5 8h14l-1 12H6L5 8z"}),u.jsx("path",{d:"M9 8V6a3 3 0 0 1 6 0v2"})]}),tb=()=>u.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round","aria-hidden":"true",children:u.jsx("path",{d:"M4 8h16M4 16h16"})}),nb=()=>u.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round","aria-hidden":"true",children:u.jsx("path",{d:"M6 6l12 12M18 6L6 18"})}),Hh=()=>u.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:u.jsx("path",{d:"M5 12h14M13 6l6 6-6 6"})});function rb({height:n="100svh",brand:r="Kedhareswer",links:s=_2,questions:a=U2,answers:l=W2,tagline:d="Tailored pieces, cut to last. Season 01 is in.",ctaLabel:f="Shop the edit",ctaHref:h="#shop",bagCount:g=0,onBag:v,onSearch:y,charm:w=B2,autoplay:b=!0,className:R}){const C=k.useRef(null),A=k.useRef(null),T=k.useRef(null),_=k.useRef(null),G=k.useRef(null),W=k.useRef(null),Y=k.useRef(null),se=k.useRef(null),X=k.useRef(null),V=k.useRef(null),[D,te]=k.useState({L:0,R:0}),[ae,ge]=k.useState(null),[me,he]=k.useState({w:0,h:0}),[pe,Pe]=k.useState(!1),je=k.useRef({s:{a1:-.5,w1:0,a2:-.5,w2:0},faces:{L:0,R:0},armed:{L:!1,R:!1},w:0,h:0,fit:null,drag:null,lastUser:-1e9,t0:0,reduced:!1,autoplay:b,nq:a.length,na:l.length,hover:null});je.current.autoplay=b,je.current.nq=a.length,je.current.na=l.length;const de=k.useCallback((F,I,J)=>{const fe=Math.max(.72*I,Math.min(1.9*I,1.25*F)),ie=Math.max(16,Math.min(48,F*.034)),ne=J?ie*.5:F/2,ye=Math.min(.66*I-fe,-(F/2)/Math.tan(.72)),$=.66*I-ye,xe=Math.max(56,Math.min(104,I*.1,F*.17));return{L:$,p:[ne,ye],charm:xe}},[]);k.useLayoutEffect(()=>{const F=C.current;if(!F)return;let I=!0;const J=()=>{const ne=F.getBoundingClientRect(),ye=ne.width,$=ne.height,xe=Math.max(16,Math.min(48,ye*.034)),Oe=document.createElement("canvas").getContext("2d");if(!Oe)return;Oe.font="900 100px PwhDisplay, 'Arial Black', sans-serif";const Le=ye-2*xe-8,We=ve=>{const be=Wo(ve);let Ne=0;for(const Ue of be)Ne=Math.max(Ne,Oe.measureText(Ue).width);const Ve=Math.max(28,Math.min(Le/Ne*100,ye*.125,$*.3/(be.length*.9)));return{s:Ve,w:Ne*Ve/100,h:be.length*.92*Ve}},Ge=a.map(We),ce=l.map(We),P=Ge.concat(ce),ke={q:Ge.map(ve=>ve.s),a:ce.map(ve=>ve.s),w:Math.max(...P.map(ve=>ve.w)),h:Math.max(...P.map(ve=>ve.h))};I&&(je.current.fit=ke,je.current.w=ye,je.current.h=$,ge(ke),he({w:ye,h:$}))};J();const fe=document.fonts;fe&&Promise.all([fe.load("900 100px PwhDisplay"),fe.load("600 16px PwhUi")]).then(J).catch(()=>{});const ie=new ResizeObserver(J);return ie.observe(F),()=>{I=!1,ie.disconnect()}},[a,l]),k.useEffect(()=>{const F=C.current;if(!F)return;const I=je.current,J=window.matchMedia("(prefers-reduced-motion: reduce)");I.reduced=J.matches;const fe=()=>{I.reduced=J.matches};J.addEventListener("change",fe);let ie=0,ne=performance.now();I.t0=ne;let ye=0,$=!0;const xe=new IntersectionObserver(Le=>{$=Le[0]?Le[0].isIntersecting:!0});xe.observe(F),I.reduced&&(I.s.a1=0,I.s.a2=0);const Oe=Le=>{ie=requestAnimationFrame(Oe);const We=Math.min(.05,(Le-ne)/1e3);ne=Le;const Ge=I.w,ce=I.h,P=I.fit;if(!Ge||!ce||!P||!$)return;const{L:ke,p:ve,charm:be}=de(Ge,ce,I.reduced),Ne=I.s,Ve=(Le-I.t0)/1e3,Ue=Ge/2,Ye=ce*.42,Xe=Q2(ve,Ue-P.w/2,Ye-P.h/2,Ue+P.w/2,Ye+P.h/2),Qe=Math.max(-Xe[0],Xe[1])+.06,ot=Le-I.lastUser>3200&&!I.drag;let Tt=0;!I.reduced&&!I.drag&&I.autoplay&&ot&&Ve>1.6&&(Tt=K2(Ne,Math.min(1.05,Qe+.03))),ye+=We;let At=0;for(;ye>=$t.dt&&At<40;)H2(Ne,Tt,I.drag?I.drag.to:null),ye-=$t.dt,At++;At>=40&&(ye=0);const bt=Ne.a1,le=Z2(bt,Xe);let Se=!1;le==="L"?I.armed.L&&(I.faces={L:(I.faces.L+1)%I.na,R:I.faces.R},I.armed.L=!1,Se=!0):I.armed.L=!0,le==="R"?I.armed.R&&(I.faces={L:I.faces.L,R:(I.faces.R+1)%I.nq},I.armed.R=!1,Se=!0):I.armed.R=!0,Se&&te({...I.faces});const Fe=I.reduced?1:ib(Ve),$e=ke*Fe,yt=ve[0]+$e*Math.sin(bt),nn=ve[1]+$e*Math.cos(bt),qt=X2(ve,bt,Ge,ce),Wn=A.current;Wn&&(Wn.style.clipPath=qt.length?"polygon("+qt.map(mn=>mn[0].toFixed(2)+"px "+mn[1].toFixed(2)+"px").join(",")+")":"polygon(0 0,0 0,0 0)");const An=T.current;An&&(An.style.height=(ke+ce*2).toFixed(0)+"px",An.style.transform="translate("+ve[0].toFixed(2)+"px,"+ve[1].toFixed(2)+"px) rotate("+(-bt).toFixed(5)+"rad) translateX(-100%)");const qn=_.current,Gt=G.current,Ei=W.current;if(qn&&Gt&&Ei){const mn=-.7*Math.cos(bt),Ti=.7*Math.sin(bt);for(const[gn,As,Gn]of[[qn,0,0],[Gt,7,11],[Ei,mn,Ti]])gn.setAttribute("x1",(ve[0]+As).toFixed(2)),gn.setAttribute("y1",(ve[1]+Gn).toFixed(2)),gn.setAttribute("x2",(yt+As).toFixed(2)),gn.setAttribute("y2",(nn+Gn).toFixed(2))}const Or=Y.current,ji=se.current;Or&&ji&&(Or.style.transform="translate("+(yt-be/2).toFixed(2)+"px,"+(nn-be*.012).toFixed(2)+"px)",ji.style.transform="rotate("+(-Ne.a2).toFixed(5)+"rad)")};return ie=requestAnimationFrame(Oe),()=>{cancelAnimationFrame(ie),xe.disconnect(),J.removeEventListener("change",fe)}},[de]),k.useEffect(()=>{var J;if(!pe)return;const F=(J=V.current)==null?void 0:J.querySelector("a");F==null||F.focus();const I=fe=>{var ie;fe.key==="Escape"&&(Pe(!1),(ie=X.current)==null||ie.focus())};return window.addEventListener("keydown",I),()=>window.removeEventListener("keydown",I)},[pe]);const K=F=>{const I=C.current.getBoundingClientRect();return[F.clientX-I.left,F.clientY-I.top]},H=(F,I)=>{const J=je.current;J.s.w1+=F*I,J.lastUser=performance.now()},N=()=>{const F=je.current.s;return F.w1!==0?Math.sign(F.w1):-Math.sign(F.a1||1)},x=F=>{const I=je.current;if(!I.w)return;F.currentTarget.setPointerCapture(F.pointerId);const{p:J}=de(I.w,I.h,I.reduced),fe=K(F),ie=pi(J,fe);I.drag={id:F.pointerId,to:ie,hist:[[performance.now(),ie]],moved:0,x0:fe[0],y0:fe[1]},I.lastUser=performance.now()},E=F=>{const I=je.current,J=I.drag;if(!J||J.id!==F.pointerId)return;const{p:fe}=de(I.w,I.h,I.reduced),ie=K(F),ne=Math.max(-1.2,Math.min(1.2,pi(fe,ie)));J.to=ne,J.moved=Math.max(J.moved,Math.hypot(ie[0]-J.x0,ie[1]-J.y0));const ye=performance.now();for(J.hist.push([ye,ne]);J.hist.length>2&&ye-J.hist[0][0]>90;)J.hist.shift();I.lastUser=ye},z=F=>{const I=je.current,J=I.drag;if(!J||J.id!==F.pointerId)return;if(I.drag=null,I.lastUser=performance.now(),J.moved<6){H(N(),.75);return}const fe=J.hist[0],ie=J.hist[J.hist.length-1],ne=(ie[0]-fe[0])/1e3;ne>.008&&(I.s.w1=Math.max(-3.2,Math.min(3.2,(ie[1]-fe[1])/ne)))},L=F=>{const I=je.current;if(I.drag||F.pointerType!=="mouse"||!I.w)return;const{L:J,p:fe}=de(I.w,I.h,I.reduced),ie=K(F),ne=I.hover,ye=performance.now();if(I.hover=[ie[0],ie[1],ye],!ne||ye-ne[2]>80)return;const $=I.s.a1,xe=Math.cos($),Oe=Math.sin($),Le=(ie[0]-fe[0])*Oe+(ie[1]-fe[1])*xe,We=(ie[0]-fe[0])*xe-(ie[1]-fe[1])*Oe;if(Le<0||Le>J*1.08||Math.abs(We)>26)return;const Ge=(ie[0]-ne[0])*xe-(ie[1]-ne[1])*Oe;I.s.w1+=Math.max(-.12,Math.min(.12,Ge/J*1.6)),I.lastUser=ye},Z=F=>{F.key==="ArrowLeft"||F.key==="ArrowRight"?(F.preventDefault(),H(F.key==="ArrowLeft"?-1:1,.6)):(F.key==="Enter"||F.key===" ")&&(F.preventDefault(),H(N(),.75))},{charm:q}=de(me.w||1440,me.h||900,!1),Q=F=>{const I=F==="L",J=I?ci:li,fe=I?li:ci,ie=I?l:a,ne=D[F]%ie.length,ye=ae?(I?ae.a:ae.q)[ne]:0,$=I?-1:void 0;return u.jsxs("div",{ref:I?void 0:A,className:"pwh-face","aria-hidden":I?!0:void 0,style:{background:J,color:fe,zIndex:I?0:2},children:[u.jsx("div",{className:"pwh-wash"}),u.jsxs("header",{className:"pwh-bar pwh-fade",children:[u.jsx("a",{className:"pwh-logo",href:"#top",tabIndex:$,children:r}),u.jsx("nav",{"aria-label":"Primary",children:u.jsx("ul",{className:"pwh-links",children:s.map(xe=>u.jsx("li",{children:u.jsx("a",{href:xe.href,tabIndex:$,children:xe.label})},xe.href))})}),u.jsxs("div",{className:"pwh-tools",children:[u.jsxs("button",{type:"button",className:"pwh-tool",tabIndex:$,onClick:y,"aria-label":"Search",children:[u.jsx($2,{}),u.jsx("span",{className:"pwh-tool-label",children:"Search"})]}),u.jsxs("button",{type:"button",className:"pwh-tool",tabIndex:$,onClick:v,"aria-label":"Bag, "+g+(g===1?" item":" items"),children:[u.jsx(eb,{}),u.jsx("span",{className:"pwh-count",style:{background:fe,color:J},children:g})]}),u.jsx("button",{ref:I?void 0:X,type:"button",className:"pwh-tool pwh-menu",tabIndex:$,"aria-expanded":pe,"aria-label":"Menu",onClick:()=>Pe(!0),children:u.jsx(tb,{})})]})]}),u.jsx("h1",{className:"pwh-head",style:{fontSize:ye?ye.toFixed(2)+"px":"11cqw",visibility:ae?"visible":"hidden"},children:Wo(ie[ne]).map((xe,Oe)=>u.jsx("span",{className:"pwh-line pwh-in",style:{animationDelay:(.55+Oe*.09).toFixed(2)+"s"},children:xe},Oe))}),u.jsxs("div",{className:"pwh-foot pwh-fade",children:[u.jsx("p",{className:"pwh-tagline",children:d}),u.jsxs("a",{className:"pwh-cta",href:h,tabIndex:$,style:{background:fe,color:J},children:[f,u.jsx(Hh,{})]})]})]})};return u.jsxs("div",{ref:C,className:"pwh-root"+(R?" "+R:""),onPointerMove:L,style:{height:n,width:"100%","--color-background":li,"--color-foreground":ci,background:li,color:ci},children:[u.jsx("style",{children:J2}),Q("L"),u.jsx("div",{ref:T,className:"pwh-shade",style:{zIndex:1}}),Q("R"),u.jsxs("svg",{className:"pwh-rope","aria-hidden":"true",children:[u.jsx("line",{ref:G,stroke:"rgba(0,0,0,.14)",strokeWidth:3,strokeLinecap:"round"}),u.jsx("line",{ref:_,stroke:"#7d7870",strokeWidth:2,strokeLinecap:"round"}),u.jsx("line",{ref:W,stroke:"rgba(255,255,255,.3)",strokeWidth:.8,strokeLinecap:"round"})]}),u.jsx("div",{ref:Y,className:"pwh-charmbox",style:{width:q,height:q*1.2167},children:u.jsx("button",{ref:se,type:"button",className:"pwh-charm","aria-label":"Swing the hanger to flip the page",onPointerDown:x,onPointerMove:E,onPointerUp:z,onPointerCancel:z,onKeyDown:Z,style:{width:q,height:q*1.2167},children:u.jsx("img",{src:w,alt:"",width:Math.round(q),height:Math.round(q*1.2167),draggable:!1})})}),u.jsxs("div",{ref:V,className:"pwh-sheet","data-open":pe,role:"dialog","aria-modal":"true","aria-label":"Menu",style:{background:li,color:ci},children:[u.jsxs("div",{className:"pwh-sheet-top",children:[u.jsx("span",{className:"pwh-logo",children:r}),u.jsx("button",{type:"button",className:"pwh-tool","aria-label":"Close menu",tabIndex:pe?void 0:-1,onClick:()=>{var F;Pe(!1),(F=X.current)==null||F.focus()},children:u.jsx(nb,{})})]}),u.jsx("ul",{children:s.map(F=>u.jsx("li",{children:u.jsx("a",{href:F.href,tabIndex:pe?void 0:-1,onClick:()=>Pe(!1),children:F.label})},F.href))}),u.jsxs("a",{className:"pwh-cta",href:h,tabIndex:pe?void 0:-1,onClick:()=>Pe(!1),style:{background:ci,color:li,alignSelf:"flex-start"},children:[f,u.jsx(Hh,{})]})]}),u.jsx("p",{style:{position:"absolute",width:1,height:1,overflow:"hidden",clip:"rect(0 0 0 0)",margin:0},"aria-live":"polite",children:Wo(a[D.R%a.length]).join(" ")+" "+Wo(l[D.L%l.length]).join(" ")})]})}function ib(n){const r=Math.max(0,n-.15);if(r<=0)return .55;const s=1-Math.exp(-5.2*r)*Math.cos(7.5*r);return .55+.45*Math.min(1.04,s)}function sb(){const{t:n}=_n(),[r,s]=k.useState(3);return u.jsx("div",{className:"about-pendulum-frame",children:u.jsx(rb,{height:"100%",brand:"RIVO",links:n.about.pendulum.links,questions:n.about.pendulum.questions,answers:n.about.pendulum.answers,tagline:n.about.pendulum.tagline,ctaLabel:n.about.pendulum.ctaLabel,ctaHref:"#faq",bagCount:r,onBag:()=>s(a=>a%9+1),onSearch:()=>{var a;(a=document.getElementById("faq"))==null||a.scrollIntoView({behavior:"smooth"})}})})}function us(...n){return n.filter(Boolean).join(" ")}function Yh({className:n,style:r}){return u.jsx("svg",{viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg",className:n,style:r,"aria-hidden":"true",children:u.jsx("path",{d:"M3.5 3.5L12.5 12.5M12.5 12.5V5.2M12.5 12.5H5.2",stroke:"currentColor",strokeWidth:"1.35",strokeLinecap:"square",strokeLinejoin:"miter"})})}function ob({className:n,style:r}){return u.jsx("svg",{viewBox:"0 0 28 28",fill:"none",xmlns:"http://www.w3.org/2000/svg",className:n,style:r,"aria-hidden":"true",children:u.jsxs("g",{fill:"currentColor",children:[u.jsx("rect",{x:"12.1",y:"2.5",width:"3.8",height:"23",rx:"0.4"}),u.jsx("rect",{x:"12.1",y:"2.5",width:"3.8",height:"23",rx:"0.4",transform:"rotate(60 14 14)"}),u.jsx("rect",{x:"12.1",y:"2.5",width:"3.8",height:"23",rx:"0.4",transform:"rotate(120 14 14)"})]})})}const Kh=[{id:"food",labelTop:"FOOD",labelBottom:"DELIVERY",description:"Restaurant meals, cloud kitchens, multi-cuisine discovery. Order your favourites with live tracking, online payments, and doorstep delivery across Dubai, Oman, UK & Singapore.",backgroundImage:"https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1600&h=1200&fit=crop",thumbnailImage:"https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=400&fit=crop",objectPosition:"center center"},{id:"grocery",labelTop:"GROCERY &",labelBottom:"FRESH PRODUCE",description:"Daily groceries, fresh vegetables, fruits, dairy essentials. Retail and wholesale orders with factory bulk purchasing — all delivered fresh to your door.",backgroundImage:"https://images.unsplash.com/photo-1543168256-418811576931?w=1600&h=1200&fit=crop",thumbnailImage:"https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=400&h=400&fit=crop",objectPosition:"center 55%"},{id:"daily",labelTop:"RIVO",labelBottom:"DAILY",description:"Daily milk, bread, eggs, fruits and vegetables. Recurring subscriptions with scheduled morning deliveries and custom plans for your everyday essentials.",backgroundImage:"https://images.unsplash.com/photo-1563636619-e9143da7973b?w=1600&h=1200&fit=crop",thumbnailImage:"https://images.unsplash.com/photo-1550989460-0adf9ea622e2?w=400&h=400&fit=crop",objectPosition:"center center"},{id:"parcel",labelTop:"PARCEL &",labelBottom:"COURIER",description:"On-demand parcel delivery, bike-based couriers, scheduled pickups. Multi-stop bookings with live parcel tracking across the city.",backgroundImage:"https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?w=1600&h=1200&fit=crop",thumbnailImage:"https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=400&h=400&fit=crop",objectPosition:"center 45%"},{id:"cargo",labelTop:"CARGO &",labelBottom:"TRANSPORTATION",description:"Three-wheelers, mini-trucks, full trucks, refrigerated vehicles. Multi-stop cargo transportation, scheduled freight, and custom quotations for commercial logistics.",backgroundImage:"https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=1600&h=1200&fit=crop",thumbnailImage:"https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=400&h=400&fit=crop",objectPosition:"center center"},{id:"b2b",labelTop:"BUSINESS &",labelBottom:"COMMERCIAL",description:"B2B deliveries, wholesale transportation, factory logistics. Commercial cargo movement, bulk goods, and retailer-supplier deliveries at scale.",backgroundImage:"https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1600&h=1200&fit=crop",thumbnailImage:"https://images.unsplash.com/photo-1553413077-190dd305871c?w=400&h=400&fit=crop",objectPosition:"center 50%"}],ab=k.forwardRef(function({brandName:r="RIVO",taglineTop:s="One Platform",taglineBottom:a="Everything Delivered",headlineTop:l="FOOD, GROCERIES",headlineBottom:d="& LOGISTICS",ctaLabel:f="EXPLORE SERVICES",scrollHintLabel:h="Next service",sections:g=Kh,activeId:v,defaultActiveId:y=null,onActiveChange:w,showCustomCursor:b=!0,className:R,autoCycle:C=!0,cycleDuration:A=3500,...T},_){const[G,W]=k.useState(!1),[Y,se]=k.useState(y),[X,V]=k.useState(null),[D,te]=k.useState(null),[ae,ge]=k.useState({x:-100,y:-100,visible:!1}),[me,he]=k.useState(!1),pe=k.useRef(null),Pe=k.useRef(null),je=k.useRef(null),de=k.useCallback($=>{pe.current=$,typeof _=="function"?_($):_&&(_.current=$)},[_]),K=v!==void 0?v:Y,H=k.useCallback($=>{v===void 0&&se($),w==null||w($)},[v,w]);k.useEffect(()=>{const $=requestAnimationFrame(()=>W(!0));return()=>cancelAnimationFrame($)},[]),k.useEffect(()=>()=>{Pe.current!==null&&window.clearTimeout(Pe.current),je.current!==null&&window.clearTimeout(je.current)},[]);const N=g.length>0?g:Kh,x=N.length,E=N.findIndex($=>$.id===K),z=E>=0?N[E]:null,L=z!==null,Z=k.useCallback($=>N[($+1)%x].id,[N,x]);k.useEffect(()=>{if(!(!C||!L))return je.current=window.setTimeout(()=>{const $=Z(E);H($)},A),()=>{je.current&&window.clearTimeout(je.current)}},[C,L,E,A,Z,H]);const q=k.useCallback($=>{L||V($)},[L]),Q=k.useCallback(()=>{L||V(null)},[L]),F=k.useCallback($=>{H($),V($),te(null)},[H]),I=k.useCallback(()=>{H(null)},[H]),J=k.useCallback($=>{$.stopPropagation(),F(z?Z(E):N[0].id)},[z,E,N,F,Z]),fe=k.useCallback($=>{$.stopPropagation(),E>=0&&F(Z(E))},[E,F,Z]);k.useEffect(()=>{const $=xe=>{if(L){if(xe.key==="Escape")H(null);else if(xe.key==="ArrowRight")F(Z(E));else if(xe.key==="ArrowLeft"){const Oe=(E+x-1)%x;F(N[Oe].id)}}};return window.addEventListener("keydown",$),()=>window.removeEventListener("keydown",$)},[L,E,x,N,H,F,Z]);const ie=k.useCallback($=>{if(!b||$.pointerType!=="mouse"||!pe.current)return;const xe=pe.current.getBoundingClientRect();ge({x:$.clientX-xe.left,y:$.clientY-xe.top,visible:!0})},[b]),ne=k.useCallback(()=>{ge($=>({...$,visible:!1})),he(!1),Q()},[Q]),ye=($,xe)=>{const Oe=100/x,Le=$*Oe,We=(x-1-$)*Oe;return K===xe?"inset(0% 0% 0% 0%)":K&&K!==xe?`inset(100% ${We}% 0% ${Le}%)`:X===xe?`inset(0% ${We}% 0% ${Le}%)`:D===xe?`inset(0% ${We}% 100% ${Le}%)`:`inset(0% ${We}% 0% ${Le}%)`};return u.jsxs("section",{ref:de,className:us("editorial-stage",b&&"custom-cursor",R),onPointerMove:ie,onPointerLeave:ne,onPointerDown:()=>he(!0),onPointerUp:()=>he(!1),"aria-label":`${r} interactive services showcase`,...T,children:[N.map(($,xe)=>{const Oe=K===$.id,Le=!L&&X===$.id,We=`${xe*120}ms`;return u.jsxs("div",{"aria-hidden":"true",className:us("editorial-photo-layer",Oe?"z-active":Le?"z-hover":"z-idle",G&&"reveal"),style:{clipPath:ye(xe,$.id),transitionDelay:We},children:[u.jsx("img",{src:$.backgroundImage,alt:"",className:"editorial-photo",style:{objectPosition:$.objectPosition??"center center",transform:Oe?"scale(1)":"scale(1.03)"}}),!L&&Le&&u.jsx("div",{className:"editorial-hover-overlay"})]},$.id)}),u.jsx("div",{"aria-hidden":"true",className:"editorial-scrim",style:{opacity:L?1:0}}),u.jsx("div",{"aria-hidden":"true",className:"editorial-dividers",style:{opacity:L?0:1},children:N.slice(1).map(($,xe)=>u.jsx("div",{className:"editorial-divider",style:{left:`${(xe+1)*100/x}%`}},$.id))}),!L&&u.jsx("div",{className:"editorial-hit-grid",style:{gridTemplateColumns:`repeat(${x}, minmax(0, 1fr))`},role:"list",children:N.map($=>u.jsx("button",{type:"button",onMouseEnter:()=>q($.id),onFocus:()=>q($.id),onClick:()=>F($.id),"aria-label":`${$.labelTop} ${$.labelBottom}`,className:"editorial-hit-area"},$.id))}),L&&u.jsx("button",{type:"button",onClick:I,"aria-label":"Return to overview",className:"editorial-backdrop"}),u.jsxs("header",{className:us("editorial-chrome",L&&"expanded"),children:[u.jsx("button",{type:"button",onClick:I,"aria-label":`${r} overview`,className:"editorial-brand",style:{opacity:G?1:0,transform:G?"translateY(0)":"translateY(6px)"},children:u.jsx("span",{className:"editorial-brand-text",children:r})}),u.jsxs("p",{className:"editorial-tagline",style:{opacity:G?1:0,transform:G?"translateY(0)":"translateY(6px)"},children:[s,u.jsx("br",{}),a]}),u.jsx("div",{className:"editorial-headline-wrap",children:u.jsxs("h2",{className:"editorial-headline",children:[u.jsx("span",{className:"editorial-headline-line",children:u.jsx("span",{className:"editorial-headline-inner",style:{opacity:G?1:0,transform:G?"translateY(0)":"translateY(24%)"},children:l})}),u.jsx("span",{className:"editorial-headline-line",children:u.jsx("span",{className:"editorial-headline-inner",style:{opacity:G?1:0,transform:G?"translateY(0)":"translateY(24%)"},children:d})})]})}),u.jsx("button",{type:"button",onClick:J,className:us("editorial-cta",L&&"expanded"),style:{opacity:G?1:0,transform:G?"scaleX(1)":"scaleX(0.45)"},children:f})]}),u.jsx("div",{className:"editorial-titles","aria-hidden":L,children:N.map(($,xe)=>u.jsxs("div",{className:"editorial-title",style:{left:`${xe*100/x+2.78}%`,opacity:G&&!L?1:0,transform:G&&!L?"translateY(0)":"translateY(14px)"},children:[u.jsx("div",{children:$.labelTop}),u.jsx("div",{children:$.labelBottom})]},$.id))}),u.jsx("div",{"aria-live":"polite",className:"editorial-active-title",style:{opacity:L?1:0,transform:L?"translateY(0)":"translateY(16px)"},children:z&&u.jsxs(u.Fragment,{children:[u.jsx("div",{children:z.labelTop}),u.jsx("div",{children:z.labelBottom})]})}),u.jsx("p",{className:"editorial-description",style:{opacity:L?1:0,transform:L?"translateY(0)":"translateY(14px)"},children:z?z.description:""}),u.jsxs("button",{type:"button",onClick:fe,tabIndex:L?0:-1,"aria-label":z?`Next: ${N[(E+1)%x].labelTop} ${N[(E+1)%x].labelBottom}`:"Next",className:"editorial-bubble",style:{opacity:L?1:0,transform:L?"scale(1)":"scale(0.76)"},children:[u.jsx("div",{className:"editorial-bubble-img",children:z&&u.jsx("img",{src:z.thumbnailImage,alt:`${z.labelTop} ${z.labelBottom}`,className:"editorial-bubble-photo"})}),u.jsx("span",{className:"editorial-bubble-arrow",children:u.jsx(Yh,{className:"editorial-bubble-icon"})})]}),u.jsxs("button",{type:"button",onClick:fe,tabIndex:L?0:-1,className:"editorial-hint",style:{opacity:L?1:0,transform:L?"translateY(0)":"translateY(10px)"},children:[u.jsx("span",{children:h}),u.jsx(Yh,{className:"editorial-hint-arrow"})]}),b&&u.jsx("div",{"aria-hidden":"true",className:us("editorial-cursor",L&&"expanded"),style:{opacity:ae.visible?1:0,transform:`translate3d(${ae.x}px, ${ae.y}px, 0) translate(-50%, -50%)`},children:u.jsx("div",{className:"editorial-cursor-inner",style:{transform:me?"scale(0.84) rotate(60deg)":X||L?"scale(1.04) rotate(30deg)":"scale(1) rotate(0deg)"},children:u.jsx(ob,{className:"editorial-cursor-svg"})})})]})});function lb(){var l,d,f;const[n,r]=k.useState(!1),{openAppModal:s}=Bu(),{t:a}=_n();return k.useEffect(()=>{const h=()=>{r(window.scrollY>window.innerHeight*.8)};return window.addEventListener("scroll",h,{passive:!0}),()=>window.removeEventListener("scroll",h)},[]),u.jsxs("nav",{"aria-label":"Site navigation",style:{position:"fixed",top:0,left:0,right:0,zIndex:1e3,transform:n?"translateY(0)":"translateY(-100%)",transition:"transform 0.3s cubic-bezier(0.22, 1, 0.36, 1)",background:"rgba(11, 11, 11, 0.92)",backdropFilter:"blur(12px)",WebkitBackdropFilter:"blur(12px)",borderBottom:"1px solid rgba(255,255,255,0.08)",padding:"0 2rem",height:"60px",display:"flex",alignItems:"center",justifyContent:"space-between",gap:"1.5rem"},children:[u.jsxs("a",{href:"#top",style:{display:"flex",alignItems:"center",gap:"0.5rem",textDecoration:"none",flexShrink:0},children:[u.jsx("img",{src:"/a.png",alt:"RIVO",style:{height:"28px",width:"auto",objectFit:"contain"},onError:h=>{const g=h.currentTarget;g.style.display="none";const v=g.nextElementSibling;v&&(v.style.display="block")}}),u.jsx("span",{style:{display:"none",fontWeight:800,fontSize:"1.2rem",letterSpacing:"-0.02em",color:"#c8ff00"},children:"RIVO"})]}),u.jsx("ul",{style:{display:"flex",alignItems:"center",gap:"0.25rem",listStyle:"none",margin:0,padding:0,flex:1,justifyContent:"center"},children:[{label:a.hero.navLinks.left[0].label,href:"#top"},{label:((l=a.hero.navLinks.left[1])==null?void 0:l.label)??"Services",href:"#about"},{label:((d=a.hero.navLinks.right[0])==null?void 0:d.label)??"Partners",href:"#about"},{label:((f=a.hero.navLinks.right[1])==null?void 0:f.label)??"FAQ",href:"#faq"}].map(h=>u.jsx("li",{children:u.jsx("a",{href:h.href,style:{color:"rgba(246,244,240,0.75)",textDecoration:"none",fontSize:"0.8rem",fontWeight:500,letterSpacing:"0.04em",textTransform:"uppercase",padding:"0.3rem 0.75rem",borderRadius:"6px",transition:"color 0.2s ease, background 0.2s ease",display:"block"},onMouseEnter:g=>{g.currentTarget.style.color="#f6f4f0",g.currentTarget.style.background="rgba(255,255,255,0.08)"},onMouseLeave:g=>{g.currentTarget.style.color="rgba(246,244,240,0.75)",g.currentTarget.style.background="transparent"},children:h.label})},h.label))}),u.jsx("button",{type:"button",onClick:s,style:{flexShrink:0,background:"#c8ff00",color:"#0b0b0b",border:"none",borderRadius:"999px",padding:"0.45rem 1.1rem",fontSize:"0.78rem",fontWeight:700,letterSpacing:"0.04em",textTransform:"uppercase",cursor:"pointer",transition:"background 0.2s ease, transform 0.2s ease"},onMouseEnter:h=>{h.currentTarget.style.background="#d4ff26",h.currentTarget.style.transform="scale(1.03)"},onMouseLeave:h=>{h.currentTarget.style.background="#c8ff00",h.currentTarget.style.transform="scale(1)"},children:a.hero.navCta.label})]})}const Xh={signal:{light:{paper:"#ffffff",ink:"#e10e17",onInk:"#ffffff"},dark:{paper:"#140c0c",ink:"#ff4a3d",onInk:"#140c0c"}},cobalt:{light:{paper:"#f6f7ff",ink:"#1d3cf5",onInk:"#ffffff"},dark:{paper:"#0b1030",ink:"#7b8cff",onInk:"#0b1030"}},moss:{light:{paper:"#f4f6ef",ink:"#1f4d2b",onInk:"#f4f6ef"},dark:{paper:"#0e1a12",ink:"#8fd19e",onInk:"#0e1a12"}},carbon:{light:{paper:"#f3f3f1",ink:"#111111",onInk:"#f3f3f1"},dark:{paper:"#131313",ink:"#f1f1ee",onInk:"#131313"}}};function cb(n){return n.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,64)||"question"}function ub(n,r){const s={};return n.map((a,l)=>{const d=r[l]||cb(a);return s[d]=(s[d]||0)+1,s[d]>1?d+"-"+s[d]:d})}function _u(n){return n.toLowerCase().split(/\s+/).filter(Boolean)}function kc(n,r){const s=_u(r);if(!s.length)return!0;const a=n.toLowerCase();return s.every(l=>a.includes(l))}function db(n,r){const s=_u(r);if(!s.length||!n)return[{text:n,hit:!1}];const a=n.toLowerCase(),l=new Array(n.length).fill(!1);for(const f of s){let h=a.indexOf(f);for(;h>-1;){for(let g=h;g<h+f.length;g++)l[g]=!0;h=a.indexOf(f,h+1)}}const d=[];for(let f=0;f<n.length;f++){const h=d[d.length-1];h&&h.hit===l[f]?h.text+=n[f]:d.push({text:n[f],hit:l[f]})}return d}function fb(n,r,s=44){const a=_u(r);if(!a.length||!n)return"";const l=n.toLowerCase();let d=-1;for(const g of a){const v=l.indexOf(g);v>-1&&(d<0||v<d)&&(d=v)}if(d<0)return"";let f=Math.max(0,d-s),h=Math.min(n.length,d+s*2);return f>0&&(f=n.indexOf(" ",f)+1||f),h<n.length&&(h=n.lastIndexOf(" ",h)>d?n.lastIndexOf(" ",h):h),(f>0?"…":"")+n.slice(f,h).trim()+(h<n.length?"…":"")}function pb(n,r,s,a=""){if(n===void 0)return[];const l=Array.isArray(n)?n:[n],d=[];for(const f of l){const h=typeof f=="string"?r.includes(f)?f:r.includes(a+f)?a+f:void 0:void 0,g=typeof f=="number"?r[f]:h;g&&!d.includes(g)&&d.push(g)}return s?d.slice(0,1):d}function hb(n,r,s){return s?n==="ArrowDown"?(r+1)%s:n==="ArrowUp"?(r-1+s)%s:n==="Home"?0:n==="End"?s-1:-1:-1}function bc(n){const r=n/255;return r<=.03928?r/12.92:Math.pow((r+.055)/1.055,2.4)}function Qh(n){let r=n.trim().replace("#","");if(r.length===3&&(r=r[0]+r[0]+r[1]+r[1]+r[2]+r[2]),!/^[0-9a-f]{6}$/i.test(r))return NaN;const s=bc(parseInt(r.slice(0,2),16)),a=bc(parseInt(r.slice(2,4),16)),l=bc(parseInt(r.slice(4,6),16));return .2126*s+.7152*a+.0722*l}function Sc(n,r){const s=Qh(n),a=Qh(r);return Number.isNaN(s)||Number.isNaN(a)?NaN:(Math.max(s,a)+.05)/(Math.min(s,a)+.05)}function Zh(n,r){const s=Sc(n,r);return Number.isNaN(s)||s>=4.5?r:Sc(n,"#ffffff")>=Sc(n,"#111111")?"#ffffff":"#111111"}const mb=typeof window<"u"?k.useLayoutEffect:k.useEffect;function $c(n){return n==null||typeof n=="boolean"?"":typeof n=="string"||typeof n=="number"?String(n):Array.isArray(n)?n.map($c).join(" "):k.isValidElement(n)?$c(n.props.children):""}function Cc({text:n,query:r}){const s=db(n,r);return u.jsx(u.Fragment,{children:s.map((a,l)=>a.hit?u.jsx("mark",{className:"stf-mark",children:a.text},l):u.jsx(k.Fragment,{children:a.text},l))})}function gb(){return u.jsx("span",{className:"stf-cell","aria-hidden":"true",children:u.jsx("svg",{className:"stf-plus",viewBox:"0 0 32 32",fill:"none",children:u.jsx("path",{d:"M16 1v30M1 16h30",stroke:"currentColor",strokeWidth:"2"})})})}const vb=[{question:"What files should I send?",answer:"One PDF with a page per ink colour, each in greyscale. Pure black prints at full strength and grey prints as a screen, so set tints in grey, not in colour. Add 3 mm bleed and keep text 5 mm from the trim."},{question:"How many ink colours can one print have?",answer:"Up to five. We run two machines with five drums between them, and every colour is its own pass through the press. Each extra colour adds about a day to the job."},{question:"Why does every copy look slightly different?",answer:"Risograph is a stencil process. Layers can drift a millimetre or two against each other and solid areas pick up a little texture. That is the look. If a job needs exact registration, it belongs on an offset press."},{question:"Which papers can you print on?",answer:"Uncoated stock from 90 to 300 gsm, in white, natural and about thirty colours. Soy ink never fully dries on coated or glossy paper, so we will not run it."},{question:"What is the smallest run you take?",answer:"Fifty copies. Every colour needs its own master, and below fifty the masters cost more than the printing. Zines, posters and postcards can share masters in one batch."},{question:"How long does an order take?",answer:"Five working days from the moment you approve the proof. Rush jobs ship in two working days for 30 percent more, when the drums are free."},{question:"Can I see a proof before the full run?",answer:"A digital proof is free and arrives within a day. A printed proof costs £18, and we take it off the final invoice if you go ahead."},{question:"Do you ship outside the UK?",answer:"Yes, tracked to Europe and North America. Prints travel flat between greyboard, and rolled posters go in a tube only if you ask for one."}],yb=`
.stf {
  --stf-flood-in: 400ms;
  --stf-flood-out: 280ms;
  --stf-rule: 1px;
  --stf-ease-flood: cubic-bezier(0.76, 0, 0.24, 1);
  --stf-ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --stf-gutter: clamp(16px, 4cqi, 64px);
  --p: var(--stf-paper-l);
  --k: var(--stf-ink-l);
  --o: var(--stf-on-l);
  position: relative;
  container-type: inline-size;
  width: 100%;
  box-sizing: border-box;
  background: var(--p);
  color: var(--k);
  font-family: var(--stf-text-font);
  -webkit-font-smoothing: antialiased;
  padding: clamp(56px, 8cqi, 120px) 0 clamp(48px, 6cqi, 96px);
}
:where(.dark) .stf[data-theme="auto"],
.stf[data-theme="dark"] {
  --p: var(--stf-paper-d);
  --k: var(--stf-ink-d);
  --o: var(--stf-on-d);
}
.stf *,
.stf *::before,
.stf *::after { box-sizing: border-box; }
.stf ::selection { background: var(--k); color: var(--o); }
.stf-wrap { padding: 0 var(--stf-gutter); }

.stf-title {
  margin: 0;
  font-family: var(--stf-display-font);
  font-weight: 900;
  font-size: clamp(44px, 14.6cqi, 172px);
  line-height: 0.84;
  letter-spacing: -0.045em;
  text-transform: uppercase;
  color: var(--k);
}
.stf-line {
  display: block;
  overflow: hidden;
  padding-top: 0.06em;
  margin-top: -0.06em;
}
.stf-title[data-slit="true"] { cursor: default; }
.stf-title { --stf-cut-k: 1; }
@container (max-width: 560px) {
  .stf-title { --stf-cut-k: 0.86; }
}
.stf-word { display: inline-block; white-space: nowrap; }
.stf-ch {
  display: inline-block;
  transform: translateY(calc(var(--stf-cut) * var(--stf-cut-k)));
  transition: transform 820ms var(--stf-ease-out);
  transition-delay: min(calc(var(--i) * 26ms), 420ms);
}
.stf[data-intro="pending"] .stf-ch {
  transform: translateY(104%);
  transition: none;
}
@media (hover: hover) and (pointer: fine) {
  .stf-title[data-slit="true"]:hover .stf-ch {
    transform: translateY(0);
    transition-duration: 420ms;
    transition-delay: min(calc(var(--i) * 14ms), 220ms);
  }
}

.stf-ticker {
  margin-top: clamp(28px, 3.4cqi, 48px);
  border-top: var(--stf-rule) solid var(--k);
  border-bottom: var(--stf-rule) solid var(--k);
  overflow: hidden;
  white-space: nowrap;
  font-size: clamp(15px, 1.7cqi, 24px);
  font-weight: 500;
  letter-spacing: 0.02em;
  text-transform: uppercase;
  padding: 0.55em 0;
  display: flex;
  align-items: center;
  gap: 12px;
}
.stf-ticker-mask {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
  mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
}
.stf-ticker-toggle {
  flex: none;
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  appearance: none;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: var(--k);
  cursor: pointer;
  transition: background-color 160ms ease, color 160ms ease;
}
.stf-ticker-toggle svg { width: 14px; height: 14px; }
.stf-ticker-toggle:hover { background: var(--k); color: var(--o); }
.stf-ticker-toggle:focus-visible { outline: 2px solid var(--k); outline-offset: 2px; }
.stf-ticker-track { display: inline-flex; animation: stf-ticker 38s linear infinite; }
.stf-ticker:hover .stf-ticker-track,
.stf-ticker:focus-within .stf-ticker-track,
.stf-ticker[data-paused="true"] .stf-ticker-track { animation-play-state: paused; }
.stf-ticker-run { display: inline-flex; flex: none; }
.stf-ticker-run span { padding: 0 0.9em; }
.stf-ticker-run span::after { content: ""; display: inline-block; width: 0.38em; height: 0.38em; border-radius: 50%; background: var(--k); margin-left: 1.8em; vertical-align: 0.14em; }
@keyframes stf-ticker { to { transform: translateX(-50%); } }

.stf-meta {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 28px;
  margin: clamp(32px, 4.2cqi, 64px) 0 clamp(24px, 3cqi, 40px);
  align-items: end;
}
@container (min-width: 760px) {
  .stf-meta { grid-template-columns: minmax(0, 1fr) minmax(0, 1.25fr); gap: 48px; }
}
.stf-intro {
  margin: 0;
  max-width: 34ch;
  font-size: clamp(17px, 1.45cqi, 21px);
  line-height: 1.45;
  font-weight: 500;
  letter-spacing: -0.01em;
}
.stf-search { position: relative; }
.stf-search label {
  display: block;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.02em;
  margin-bottom: 6px;
}
.stf-field { position: relative; display: flex; align-items: center; border-bottom: var(--stf-rule) solid var(--k); }
.stf-field svg { flex: none; width: 20px; height: 20px; margin-right: 10px; }
.stf-field input {
  flex: 1;
  min-width: 0;
  appearance: none;
  border: 0;
  background: transparent;
  color: var(--k);
  font: inherit;
  font-size: clamp(18px, 1.6cqi, 22px);
  font-weight: 500;
  padding: 10px 0 12px;
  outline: none;
}
.stf-field input::placeholder { color: var(--k); opacity: 0.55; }
.stf-field input::-webkit-search-cancel-button { display: none; }
.stf-field:focus-within { box-shadow: 0 1px 0 var(--k); }
.stf-clear {
  flex: none;
  appearance: none;
  border: 0;
  background: none;
  color: var(--k);
  font: inherit;
  font-size: 14px;
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 3px;
  cursor: pointer;
  padding: 10px 0 10px 12px;
}
.stf-count { margin-top: 8px; font-size: 13px; font-weight: 500; font-variant-numeric: tabular-nums; min-height: 1.4em; }

.stf-chips { display: flex; flex-wrap: wrap; gap: 8px; margin: 0 0 clamp(20px, 2.4cqi, 32px); padding: 0; list-style: none; }
.stf-chip {
  appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 40px;
  padding: 0 16px;
  border: 1.5px solid var(--k);
  border-radius: 999px;
  background: transparent;
  color: var(--k);
  font: inherit;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 160ms ease, color 160ms ease, transform 120ms ease;
}
.stf-chip small { font-size: 12px; font-weight: 600; opacity: 0.75; font-variant-numeric: tabular-nums; }
.stf-chip[aria-pressed="true"] { background: var(--k); color: var(--o); }
.stf-chip:active { transform: scale(0.97); }
.stf-chip:focus-visible { outline: 2px solid var(--k); outline-offset: 3px; }

.stf-list { margin: 0; padding: 0; list-style: none; border-bottom: var(--stf-rule) solid var(--k); }
.stf-item { position: relative; border-top: var(--stf-rule) solid var(--k); }
.stf-fill {
  position: absolute;
  top: calc(var(--stf-rule) * -1);
  bottom: 0;
  left: calc(var(--stf-gutter) * -1);
  right: calc(var(--stf-gutter) * -1);
  background: var(--k);
  clip-path: inset(0 100% 0 0);
  pointer-events: none;
}
.stf-item[data-state="open"] .stf-fill { clip-path: inset(0 0 0 0); transition: clip-path var(--stf-flood-in) var(--stf-ease-flood); }
.stf-item[data-state="closing"] .stf-fill { clip-path: inset(0 0 0 100%); transition: clip-path var(--stf-flood-out) var(--stf-ease-flood); }

.stf-h { margin: 0; font: inherit; }
.stf-btn {
  position: relative;
  display: block;
  width: 100%;
  appearance: none;
  border: 0;
  margin: 0;
  padding: 0;
  background: none;
  color: var(--k);
  font: inherit;
  text-align: left;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}
.stf-btn:focus-visible { outline: none; }
.stf-btn::after {
  content: "";
  position: absolute;
  top: 5px;
  bottom: 5px;
  left: calc(var(--stf-gutter) * -0.5);
  right: calc(var(--stf-gutter) * -0.5);
  box-shadow: inset 0 0 0 2px var(--k);
  opacity: 0;
  pointer-events: none;
}
.stf-item[data-state="open"] .stf-btn::after { box-shadow: inset 0 0 0 2px var(--o); }
.stf-btn:focus-visible::after { opacity: 1; }
.stf-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 20px;
  min-height: 64px;
  padding: clamp(16px, 1.9cqi, 26px) 0;
  font-size: clamp(20px, 2.15cqi, 34px);
  font-weight: 700;
  line-height: 1.12;
  letter-spacing: -0.025em;
  text-wrap: balance;
}
.stf-btn:active .stf-plus { scale: 0.88; }
.stf-row--inv {
  position: absolute;
  top: 0;
  bottom: 0;
  left: calc(var(--stf-gutter) * -1);
  right: calc(var(--stf-gutter) * -1);
  padding-left: var(--stf-gutter);
  padding-right: var(--stf-gutter);
  color: var(--o);
  clip-path: inset(0 100% 0 0);
  pointer-events: none;
}
.stf-item[data-state="open"] .stf-row--inv { clip-path: inset(0 0 0 0); transition: clip-path var(--stf-flood-in) var(--stf-ease-flood); }
.stf-item[data-state="closing"] .stf-row--inv { clip-path: inset(0 0 0 100%); transition: clip-path var(--stf-flood-out) var(--stf-ease-flood); }
.stf-row--inv .stf-mark { background: var(--o); color: var(--k); }

.stf-label { display: block; transition: transform 240ms var(--stf-ease-out); }
.stf-snippet { display: block; margin-top: 8px; font-size: clamp(15px, 1.15cqi, 17px); font-weight: 500; line-height: 1.4; letter-spacing: -0.005em; opacity: 0.9; }
.stf-cell {
  position: relative;
  display: grid;
  place-items: center;
  width: clamp(44px, 3.9cqi, 56px);
  height: clamp(44px, 3.9cqi, 56px);
}
.stf-cell::before {
  content: "";
  position: absolute;
  inset: 0;
  background: var(--k);
  clip-path: inset(0 100% 0 0);
  transition: clip-path 220ms var(--stf-ease-out);
}
.stf-row--inv .stf-cell::before { display: none; }
.stf-plus {
  position: relative;
  display: block;
  overflow: visible;
  width: clamp(22px, 2.2cqi, 32px);
  height: clamp(22px, 2.2cqi, 32px);
  transition: transform 280ms var(--stf-ease-out), scale 120ms ease;
}
.stf-item[data-state="open"] .stf-plus { transform: rotate(135deg); transition-duration: var(--stf-flood-in); }
@media (hover: hover) and (pointer: fine) {
  .stf-btn:hover .stf-label { transform: translateX(0.3em); }
  .stf-item[data-state="closed"] .stf-btn:hover .stf-cell::before { clip-path: inset(0 0 0 0); }
  .stf-item[data-state="closed"] .stf-btn:hover .stf-plus { color: var(--o); }
}
.stf-plus { transition: transform 280ms var(--stf-ease-out), scale 120ms ease, color 160ms ease; }
.stf-mark { background: var(--k); color: var(--o); border-radius: 0; }

.stf-panel {
  position: relative;
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 240ms var(--stf-ease-out);
}
.stf-item[data-state="open"] .stf-panel { grid-template-rows: 1fr; transition: grid-template-rows 360ms var(--stf-ease-out); }
.stf-panel-in { overflow: hidden; min-height: 0; }
.stf-item[data-state="closed"] .stf-panel-in { visibility: hidden; }
.stf-answer {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 18px;
  padding: 0 0 clamp(24px, 2.8cqi, 40px);
  color: var(--o);
}
.stf-text {
  max-width: 58ch;
  font-size: clamp(17px, 1.45cqi, 21px);
  line-height: 1.5;
  font-weight: 500;
  letter-spacing: -0.005em;
}
.stf-text p { margin: 0 0 0.8em; text-wrap: pretty; }
.stf-text p:last-child { margin-bottom: 0; }
.stf-text a { color: inherit; text-decoration: underline; text-underline-offset: 3px; }
.stf-text .stf-mark { background: var(--o); color: var(--k); }
.stf-tools { display: flex; align-items: flex-start; gap: 16px; font-size: 14px; font-weight: 600; order: 1; }
.stf-tag { padding: 3px 10px; border: 1.5px solid var(--o); border-radius: 999px; font-size: 13px; }
.stf-copy {
  appearance: none;
  border: 0;
  background: none;
  padding: 9px 0;
  margin-top: -5px;
  color: var(--o);
  font: inherit;
  text-decoration: underline;
  text-underline-offset: 3px;
  cursor: pointer;
}
.stf-copy:focus-visible { outline: 2px solid var(--o); outline-offset: 3px; }
@container (min-width: 760px) {
  .stf-answer { grid-template-columns: minmax(0, 1fr) minmax(0, 1.25fr); column-gap: 48px; row-gap: 20px; }
  .stf-text,
  .stf-tools { grid-column: 2; }
}

.stf-empty { padding: clamp(28px, 4cqi, 56px) 0; border-top: var(--stf-rule) solid var(--k); }
.stf-reset { color: var(--k); font-size: 16px; font-weight: 600; }
.stf-reset:focus-visible { outline-color: var(--k); }
.stf-empty p { margin: 0 0 14px; font-size: clamp(20px, 2.15cqi, 34px); font-weight: 700; letter-spacing: -0.025em; line-height: 1.15; }

.stf-contact {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 20px 32px;
  margin-top: clamp(36px, 5cqi, 72px);
}
.stf-contact p { margin: 0; font-size: clamp(22px, 2.6cqi, 40px); font-weight: 800; letter-spacing: -0.035em; line-height: 1.05; }
.stf-cta {
  position: relative;
  display: inline-flex;
  min-height: 52px;
  border: 1.5px solid var(--k);
  border-radius: 999px;
  overflow: hidden;
  color: var(--k);
  text-decoration: none;
  font-size: clamp(16px, 1.35cqi, 19px);
  font-weight: 700;
  letter-spacing: -0.01em;
  white-space: nowrap;
  transition: transform 140ms ease;
}
.stf-cta > span { display: inline-flex; align-items: center; gap: 12px; padding: 0 26px; }
.stf-cta > span + span {
  position: absolute;
  inset: 0;
  background: var(--k);
  color: var(--o);
  clip-path: inset(0 100% 0 0);
  transition: clip-path 360ms var(--stf-ease-flood);
}
.stf-cta svg { width: 18px; height: 18px; transition: transform 360ms var(--stf-ease-out); }
.stf-cta:hover > span + span,
.stf-cta:focus-visible > span + span { clip-path: inset(0 0 0 0); }
.stf-cta:hover svg,
.stf-cta:focus-visible svg { transform: translateX(4px); }
.stf-cta:active { transform: scale(0.98); }
.stf-cta:focus-visible { outline: 2px solid var(--k); outline-offset: 3px; }

.stf-sr { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }

@media (prefers-reduced-motion: reduce) {
  .stf-ch,
  .stf[data-intro="pending"] .stf-ch { transform: translateY(calc(var(--stf-cut) * var(--stf-cut-k))); transition: none; }
  .stf-ticker-track { animation: none; }
  .stf-ticker-toggle { display: none; }
  .stf-fill,
  .stf-row--inv,
  .stf-panel,
  .stf-plus,
  .stf-label,
  .stf-cell::before,
  .stf-cta > span + span,
  .stf-cta svg,
  .stf-item[data-state] .stf-fill,
  .stf-item[data-state] .stf-row--inv,
  .stf-item[data-state] .stf-panel { transition: none !important; }
  .stf-btn:hover .stf-label { transform: none !important; }
  .stf-title[data-slit="true"]:hover .stf-ch { transition: none !important; }
}
`;function xb({text:n,id:r,slit:s}){let a=0;const l=n.split(`
`);return u.jsx("h2",{className:"stf-title",id:r,"aria-label":l.join(" "),"data-slit":s?"true":"false",children:l.map((d,f)=>u.jsx("span",{className:"stf-line","aria-hidden":"true",children:d.split(" ").map((h,g,v)=>u.jsxs(k.Fragment,{children:[u.jsx("span",{className:"stf-word",children:Array.from(h).map((y,w)=>u.jsx("span",{className:"stf-ch",style:{"--i":a++},children:y},w))}),g<v.length-1?" ":null]},g))},f))})}function wb({items:n=vb,headline:r=`Before you
send files`,slit:s=.42,intro:a="Riso is a stencil process with soy ink and real drums. Most surprises start with file setup, so here is what to know first.",preset:l="signal",palette:d,darkPalette:f,theme:h="auto",type:g="single",defaultOpen:v=0,open:y,idPrefix:w="",search:b=!0,searchLabel:R="Search the answers",categories:C,ticker:A,contact:T={prompt:"Still have a question?",label:"Email the press room",href:"mailto:hello@drumroom.press"},copyLinks:_=!0,syncHash:G=!1,minHeight:W=0,displayFont:Y='"Inter Display", Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", "Helvetica Neue", "Arial Black", Arial, sans-serif',textFont:se='Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", "Helvetica Neue", Arial, sans-serif',onOpenChange:X,ariaLabel:V,className:D,style:te}){const ae=k.useId().replace(/[^a-zA-Z0-9_-]/g,""),ge=k.useRef(null),me=k.useRef([]),he=k.useRef({}),pe=g==="single",Pe=k.useMemo(()=>ub(n.map(le=>le.question),n.map(le=>le.id)).map(le=>w+le),[n,w]),je=k.useMemo(()=>n.map(le=>le.answerText??$c(le.answer)),[n]),de=k.useMemo(()=>n.map((le,Se)=>le.question+" "+je[Se]),[n,je]),[K,H]=k.useState(()=>pb(v,Pe,pe,w)),N=y??K,x=k.useRef(N);x.current=N;const E=k.useRef(!1);E.current=y!==void 0;const z=k.useRef(X);z.current=X;const L=k.useCallback(le=>{var Se;E.current||H(le),(Se=z.current)==null||Se.call(z,le)},[]),[Z,q]=k.useState([]),[Q,F]=k.useState(""),[I,J]=k.useState(null),[fe,ie]=k.useState(null),[ne,ye]=k.useState(!1),[$,xe]=k.useState("pending"),Oe=k.useCallback(()=>typeof window<"u"&&!!window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,[]);k.useEffect(()=>{const le=ge.current;if(!le||Oe()||typeof IntersectionObserver>"u"){xe("done");return}const Se=new IntersectionObserver($e=>{$e.some(yt=>yt.isIntersecting)&&(requestAnimationFrame(()=>xe("done")),Se.disconnect())},{threshold:.15});Se.observe(le);const Fe=window.setTimeout(()=>xe("done"),2500);return()=>{Se.disconnect(),window.clearTimeout(Fe)}},[Oe]),k.useEffect(()=>{const le=()=>{const Se=decodeURIComponent(location.hash.replace(/^#/,""));if(!Se||!Pe.includes(Se))return;const Fe=x.current;Fe.includes(Se)||L(pe?[Se]:[...Fe,Se]);const $e=Pe.indexOf(Se);window.setTimeout(()=>{var yt;return(yt=me.current[$e])==null?void 0:yt.scrollIntoView({block:"center",behavior:Oe()?"auto":"smooth"})},60)};return le(),window.addEventListener("hashchange",le),()=>window.removeEventListener("hashchange",le)},[Pe,pe,Oe,L]),k.useEffect(()=>{const le=he.current;return()=>Object.values(le).forEach(Se=>window.clearTimeout(Se))},[]);const Le=k.useCallback(le=>{if(le.length&&!Oe()){q(Se=>[...Se.filter(Fe=>!le.includes(Fe)),...le]);for(const Se of le)window.clearTimeout(he.current[Se]),he.current[Se]=window.setTimeout(()=>{q(Fe=>Fe.filter($e=>$e!==Se))},300)}},[Oe]),We=k.useRef(N),Ge=N.join("|");mb(()=>{const le=We.current,Se=x.current;We.current=Se;const Fe=Se.filter($e=>!le.includes($e));if(Fe.length){for(const $e of Fe)window.clearTimeout(he.current[$e]);q($e=>$e.filter(yt=>!Fe.includes(yt)))}Le(le.filter($e=>!Se.includes($e)))},[Ge,Le]);const ce=le=>{const Se=N.includes(le);if(L(Se?N.filter(Fe=>Fe!==le):pe?[le]:[...N,le]),G&&typeof history<"u"){const Fe=decodeURIComponent(location.hash.replace(/^#/,""))===le;(!Se||Fe)&&history.replaceState(history.state,"",location.pathname+location.search+(Se?"":"#"+le))}},P=async le=>{const Se=location.origin+location.pathname+location.search+"#"+le;try{await navigator.clipboard.writeText(Se)}catch{const Fe=document.createElement("textarea");Fe.value=Se,Fe.setAttribute("readonly",""),Fe.style.position="fixed",Fe.style.opacity="0",document.body.appendChild(Fe),Fe.select();try{document.execCommand("copy")}catch{}Fe.remove()}ie(le),window.clearTimeout(he.current.__copy),he.current.__copy=window.setTimeout(()=>ie(null),1800)},ke=k.useMemo(()=>{const le={};return n.forEach((Se,Fe)=>{Se.category&&kc(de[Fe],Q)&&(le[Se.category]=(le[Se.category]||0)+1)}),le},[n,de,Q]),ve=de.filter(le=>kc(le,Q)).length,be=n.map((le,Se)=>({it:le,i:Se,id:Pe[Se]})).filter(({it:le,i:Se})=>(!I||le.category===I)&&kc(de[Se],Q)),Ne=(le,Se)=>{var $e;const Fe=hb(le.key,Se,be.length);Fe<0||(le.preventDefault(),($e=me.current[be[Fe].i])==null||$e.focus())},Ve=Xh[l]??Xh.signal,Ue={...Ve.light,...d},Ye={...Ve.dark,...f},Xe=(d==null?void 0:d.onInk)??(d!=null&&d.ink||d!=null&&d.paper?Zh(Ue.ink,Ue.paper):Ue.onInk),Qe=(f==null?void 0:f.onInk)??(f!=null&&f.ink||f!=null&&f.paper?Zh(Ye.ink,Ye.paper):Ye.onInk),ot=Math.min(.5,Math.max(0,s)),Tt={"--stf-cut":ot>0?"calc("+(ot*.72).toFixed(3)+"em + 0.05em)":"0px","--stf-paper-l":Ue.paper,"--stf-ink-l":Ue.ink,"--stf-on-l":Xe,"--stf-paper-d":Ye.paper,"--stf-ink-d":Ye.ink,"--stf-on-d":Qe,"--stf-display-font":Y,"--stf-text-font":se,minHeight:typeof W=="number"?W+"px":W,...te},At=r.split(`
`).join(" "),bt=Q.trim()!==""||I!==null;return u.jsxs("section",{ref:ge,className:"stf"+(D?" "+D:""),"data-theme":h,"data-intro":$,"aria-label":V??(r?void 0:"Frequently asked questions"),"aria-labelledby":!V&&r?ae+"-h":void 0,style:Tt,children:[u.jsx("style",{children:yb}),u.jsxs("div",{className:"stf-wrap",children:[r?u.jsx(xb,{text:r,id:ae+"-h",slit:ot>0}):null,A&&A.length?u.jsxs("div",{className:"stf-ticker","data-paused":ne?"true":"false",children:[u.jsx("p",{className:"stf-sr",children:A.join(". ")}),u.jsx("div",{className:"stf-ticker-mask","aria-hidden":"true",children:u.jsx("div",{className:"stf-ticker-track",children:[0,1].map(le=>u.jsx("div",{className:"stf-ticker-run",children:[...A,...A].map((Se,Fe)=>u.jsx("span",{children:Se},Fe))},le))})}),u.jsx("button",{type:"button",className:"stf-ticker-toggle","aria-label":ne?"Play the moving line":"Pause the moving line","aria-pressed":ne,onClick:()=>ye(le=>!le),children:ne?u.jsx("svg",{viewBox:"0 0 14 14","aria-hidden":"true",children:u.jsx("path",{d:"M3.5 2v10l8.5-5z",fill:"currentColor"})}):u.jsx("svg",{viewBox:"0 0 14 14","aria-hidden":"true",children:u.jsx("path",{d:"M3 2h3v10H3zM8 2h3v10H8z",fill:"currentColor"})})})]}):null,a||b?u.jsxs("div",{className:"stf-meta",children:[a?u.jsx("p",{className:"stf-intro",children:a}):u.jsx("span",{}),b?u.jsxs("div",{className:"stf-search",role:"search",children:[u.jsx("label",{htmlFor:ae+"-q",children:R}),u.jsxs("div",{className:"stf-field",children:[u.jsxs("svg",{viewBox:"0 0 20 20",fill:"none","aria-hidden":"true",children:[u.jsx("circle",{cx:"8.5",cy:"8.5",r:"6",stroke:"currentColor",strokeWidth:"1.6"}),u.jsx("path",{d:"m13 13 5 5",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round"})]}),u.jsx("input",{id:ae+"-q",type:"search",autoComplete:"off",spellCheck:!1,value:Q,placeholder:"Try “"+(kb(n)||"shipping")+"”",onChange:le=>F(le.target.value),onKeyDown:le=>{var Se;le.key==="Escape"&&Q&&(le.preventDefault(),F("")),le.key==="ArrowDown"&&be.length&&(le.preventDefault(),(Se=me.current[be[0].i])==null||Se.focus())}}),Q?u.jsx("button",{type:"button",className:"stf-clear",onClick:()=>F(""),children:"Clear"}):null]}),u.jsx("div",{className:"stf-count","aria-live":"polite",children:bt?be.length+" of "+n.length+" questions":""})]}):null]}):null,C&&C.length?u.jsxs("ul",{className:"stf-chips","aria-label":"Filter by topic",children:[u.jsx("li",{children:u.jsxs("button",{type:"button",className:"stf-chip","aria-pressed":I===null,onClick:()=>J(null),children:["All ",u.jsx("small",{children:ve})]})}),C.map(le=>u.jsx("li",{children:u.jsxs("button",{type:"button",className:"stf-chip","aria-pressed":I===le,onClick:()=>J(I===le?null:le),children:[le," ",u.jsx("small",{children:ke[le]||0})]})},le))]}):null,be.length?u.jsx("ul",{className:"stf-list","aria-label":At?void 0:"Questions",children:be.map(({it:le,i:Se,id:Fe},$e)=>{const yt=N.includes(Fe),nn=yt?"open":Z.includes(Fe)?"closing":"closed",qt=ae+"-b-"+Se,Wn=ae+"-p-"+Se,An=Q.trim()&&!yt?fb(je[Se],Q):"",qn=Gt=>u.jsxs("span",{className:"stf-row"+(Gt?" stf-row--inv":""),"aria-hidden":Gt?"true":void 0,children:[u.jsxs("span",{className:"stf-label",children:[u.jsx(Cc,{text:le.question,query:Q}),An?u.jsx("span",{className:"stf-snippet",children:u.jsx(Cc,{text:An,query:Q})}):null]}),u.jsx(gb,{})]});return u.jsxs("li",{id:Fe,className:"stf-item","data-state":nn,children:[u.jsx("span",{className:"stf-fill","aria-hidden":"true"}),u.jsx("h3",{className:"stf-h",children:u.jsxs("button",{ref:Gt=>{me.current[Se]=Gt},id:qt,type:"button",className:"stf-btn","aria-expanded":yt,"aria-controls":Wn,onClick:()=>ce(Fe),onKeyDown:Gt=>Ne(Gt,$e),children:[qn(!1),qn(!0)]})}),u.jsx("div",{className:"stf-panel",id:Wn,role:"region","aria-labelledby":qt,children:u.jsx("div",{className:"stf-panel-in",children:u.jsxs("div",{className:"stf-answer",children:[u.jsx("div",{className:"stf-text",children:typeof le.answer=="string"?u.jsx("p",{children:u.jsx(Cc,{text:le.answer,query:Q})}):le.answer}),_||le.category?u.jsxs("div",{className:"stf-tools",children:[le.category?u.jsx("span",{className:"stf-tag",children:le.category}):null,_?u.jsx("button",{type:"button",className:"stf-copy",onClick:()=>P(Fe),children:fe===Fe?"Link copied":"Copy link"}):null]}):null]})})})]},Fe)})}):u.jsxs("div",{className:"stf-empty",role:"status",children:[u.jsxs("p",{children:["Nothing here matches “",Q.trim()||I,"”."]}),u.jsx("button",{type:"button",className:"stf-copy stf-reset",onClick:()=>{F(""),J(null)},children:"Show every question"})]}),T?u.jsxs("div",{className:"stf-contact",children:[u.jsx("p",{children:T.prompt}),u.jsxs("a",{className:"stf-cta",href:T.href,onClick:T.onClick,children:[u.jsxs("span",{children:[T.label," ",u.jsx(Jh,{})]}),u.jsxs("span",{"aria-hidden":"true",children:[T.label," ",u.jsx(Jh,{})]})]})]}):null,u.jsx("span",{className:"stf-sr","aria-live":"polite",children:fe?"Link copied":""})]})]})}function Jh(){return u.jsx("svg",{viewBox:"0 0 18 18",fill:"none","aria-hidden":"true",children:u.jsx("path",{d:"M3 9h11M10 4.5 14.5 9 10 13.5",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"})})}function kb(n){const r=new Set(["what","which","where","when","does","should","could","would","every","there","their","about","before","after","your","from","with","have","this","that","many","much","long","take","make","copy","look","slightly","different"]);for(const s of n.slice(1))for(const a of s.question.toLowerCase().replace(/[^a-z\s]/g,"").split(/\s+/))if(a.length>4&&!r.has(a))return a;return""}const Ec=["Orders","Delivery","Partners","Payments"];function bb(){const{t:n}=_n(),{openAppModal:r}=Bu(),s=n.closing.faqs.map((a,l)=>({question:a.q,answer:a.a,category:Ec[l%Ec.length]}));return u.jsx("div",{id:"faq",children:u.jsx(wb,{items:s,headline:n.faq.headline,intro:n.faq.intro,ticker:n.faq.ticker,searchLabel:n.faq.searchLabel,categories:Ec,idPrefix:"faq-",defaultOpen:0,copyLinks:!0,palette:{paper:"#f6f4f0",ink:"#171412",onInk:"#f6f4f0"},theme:"light",contact:{prompt:n.faq.contactPrompt,label:n.faq.contactLabel,href:"#footer",onClick:a=>{a.preventDefault(),r()}},displayFont:'"Inter", "Inter Tight", ui-sans-serif, system-ui, sans-serif',textFont:'"Figtree", "Inter Tight", ui-sans-serif, system-ui, sans-serif'})})}const jc="cubic-bezier(0.2, 0.8, 0.2, 1)",Sb="cubic-bezier(0.55, 0, 0.8, 0.4)",bn={lead:300,stagger:70,letter:620,reflection:400,drop:400,statusAfter:500,clocksAfter:300},$h="clamp(72px, 15vw, 220px)",em={ok:"bg-chart-2",warn:"bg-chart-4",down:"bg-destructive"};function Cb(){const[n,r]=k.useState(!0);return k.useEffect(()=>{const s=window.matchMedia("(prefers-reduced-motion: reduce)"),a=()=>r(s.matches);return a(),s.addEventListener("change",a),()=>s.removeEventListener("change",a)},[]),n}function Eb(n,r){try{return new Intl.DateTimeFormat("en-US",{hour:"2-digit",minute:"2-digit",hourCycle:"h23",timeZone:r}).format(n)}catch{return"--:--"}}function dr(n){return!!n&&typeof n.animate=="function"}function jb({wordmark:n,brand:r,columns:s,status:a,offices:l,newsletter:d,socials:f,legal:h,reflection:g=!0,reveal:v="inView",revealed:y,defaultRevealed:w=!1,onRevealEnd:b,className:R="",ref:C,...A}){const T=Cb(),_=k.useId(),[G,W]=k.useState(w),Y=y??G,se=y!==void 0,[X,V]=k.useState(!1),[D,te]=k.useState(-1),[ae,ge]=k.useState({descent:0,fit:0}),[me,he]=k.useState(0),[pe,Pe]=k.useState("idle"),je=k.useRef(null),de=k.useRef(null),K=k.useRef(null),H=k.useRef(null),N=k.useRef(null),x=k.useRef([]),E=k.useRef(null),z=k.useRef(null),L=k.useRef(null),Z=k.useRef([]),q=k.useRef(null),Q=k.useRef([]),F=k.useRef([]),I=k.useRef(null),J=k.useRef(b);J.current=b;const fe=k.useMemo(()=>[...n],[n]),ie=bn.lead+Math.max(0,fe.length-1)*bn.stagger+bn.letter;k.useEffect(()=>{if(se||v==="manual")return;if(v==="mount"){W(!0);return}const ce=je.current;if(!ce||typeof IntersectionObserver>"u"){W(!0);return}const P=new IntersectionObserver(ke=>{var ve;for(const be of ke){const Ne=((ve=be.rootBounds)==null?void 0:ve.height)??window.innerHeight;be.isIntersecting&&(be.intersectionRatio>=.5||be.intersectionRect.height>=Ne*.5)&&(W(!0),P.disconnect())}},{threshold:[0,.25,.5,.75,1]});return P.observe(ce),()=>P.disconnect()},[se,v]),k.useLayoutEffect(()=>{const ce=de.current,P=K.current,ke=H.current;if(!ce||!P||!ke)return;const ve=()=>{ce.style.fontSize=$h;const Ne=ce.clientWidth,Ve=P.scrollWidth,Ue=Number.parseFloat(getComputedStyle(ce).fontSize)||72,Ye=Ne>0&&Ve>Ne?Math.max(24,Math.floor(Ue*(Ne/Ve)*10)/10):0;Ye&&(ce.style.fontSize=`${Ye}px`);const Xe=P.getBoundingClientRect(),Qe=ke.getBoundingClientRect(),ot=Math.max(0,Math.round((Xe.bottom-Qe.top)*10)/10);ge(Tt=>Tt.descent===ot&&Tt.fit===Ye?Tt:{descent:ot,fit:Ye})};if(ve(),typeof ResizeObserver>"u")return;const be=new ResizeObserver(()=>ve());return be.observe(ce,{box:"border-box"}),()=>be.disconnect()},[n]),k.useLayoutEffect(()=>{const ce=I.current;if(I.current=Y,ce===Y)return;for(const Ne of Q.current)Ne.cancel();Q.current=[];for(const Ne of F.current)window.clearTimeout(Ne);F.current=[];const P=x.current.slice(0,fe.length),ke=N.current,ve=!T&&P.every(Ne=>dr(Ne));if(Y){if(!ve){V(!0),F.current.push(window.setTimeout(()=>{var Ve;return(Ve=J.current)==null?void 0:Ve.call(J)},0));return}const Ne=P.map((Ve,Ue)=>Ve.animate([{transform:"translateY(110%)"},{transform:"translateY(0%)"}],{duration:bn.letter,delay:bn.lead+Ue*bn.stagger,easing:jc,fill:"backwards"}));if(Q.current.push(...Ne),dr(ke)){const Ve=getComputedStyle(ke).opacity;Q.current.push(ke.animate([{opacity:0},{opacity:Ve}],{duration:bn.reflection,delay:ie+100,easing:"ease-out",fill:"backwards"}))}Promise.all(Ne.map(Ve=>Ve.finished)).then(()=>{var Ve;return(Ve=J.current)==null?void 0:Ve.call(J)},()=>{}),F.current.push(window.setTimeout(()=>V(!0),ie+bn.statusAfter));return}if(ce===null||!ve)return;const be=P.length-1;if(P.forEach((Ne,Ve)=>{Q.current.push(Ne.animate([{transform:"translateY(0%)"},{transform:"translateY(110%)"}],{duration:bn.drop,delay:(be-Ve)*20,easing:Sb,fill:"backwards"}))}),dr(ke)){const Ne=ke.getAnimations().length?"0":getComputedStyle(ke).opacity;Q.current.push(ke.animate([{opacity:Ne==="0"?0:Ne},{opacity:0}],{duration:200,easing:"ease-out",fill:"backwards"}))}},[Y,T,fe.length,ie]),k.useLayoutEffect(()=>{if(!X)return;const ce=E.current,P=z.current,ke=L.current,ve=Z.current.filter(Ne=>!!Ne);if(T||!dr(ce))return;const be=[];return be.push(ce.animate([{transform:"scale(0)"},{transform:"scale(1)"}],{duration:200,easing:jc,fill:"backwards"})),dr(ke)&&be.push(ke.animate([{opacity:0},{opacity:1}],{duration:320,delay:120,easing:"ease-out",fill:"backwards"})),ve.forEach((Ne,Ve)=>{dr(Ne)&&be.push(Ne.animate([{transform:"translateY(100%)"},{transform:"translateY(0%)"}],{duration:380,delay:bn.clocksAfter+Ve*120,easing:jc,fill:"backwards"}))}),dr(P)&&be.push(P.animate([{transform:"scale(1)",opacity:.55},{transform:"scale(2.1)",opacity:0}],{duration:2400,delay:400,iterations:Number.POSITIVE_INFINITY,easing:"ease-out"})),()=>{for(const Ne of be)Ne.cancel()}},[X,T]);const ne=(l??[]).map(ce=>ce.timeZone).join("|");k.useEffect(()=>{if(!ne)return;let ce=0;const P=()=>{he(Date.now()),ce=window.setTimeout(P,6e4-Date.now()%6e4+20)};return P(),()=>window.clearTimeout(ce)},[ne]),k.useEffect(()=>()=>{for(const ce of Q.current)ce.cancel();for(const ce of F.current)window.clearTimeout(ce)},[]);const ye=ce=>{var ke;te(ce);const P=((ke=x.current[ce])==null?void 0:ke.firstElementChild)??null;T||!dr(P)||P.getAnimations().length||P.animate([{backgroundPosition:"0% 0%"},{backgroundPosition:"100% 0%"}],{duration:640,easing:"cubic-bezier(0.4, 0, 0.2, 1)"})},$=async ce=>{if(ce.preventDefault(),!d||pe==="sending"||pe==="done")return;const P=q.current,ke=(P==null?void 0:P.value.trim())??"";if(!P||!P.checkValidity()||!ke){Pe("invalid");return}Pe("sending");try{await d.onSubscribe(ke),Pe("done")}catch{Pe("idle")}},xe=(a==null?void 0:a.tone)??"ok",Oe=ae.descent,Le=Math.max(0,Oe-3),We=ae.fit?`${ae.fit}px`:$h,Ge=me?new Date(me):null;return u.jsx("footer",{...A,ref:ce=>{je.current=ce,typeof C=="function"?C(ce):C&&typeof C=="object"&&(C.current=ce)},"data-slot":"wordmark-reveal-footer","data-revealed":Y?"true":"false","data-lit":X?"true":"false","data-reveal":v,className:`@container relative flex w-full flex-col bg-background text-foreground ${R}`,children:u.jsxs("div",{className:"mx-auto flex w-full max-w-[1200px] flex-1 flex-col px-6 pt-8 @3xl:px-10 @3xl:pt-10",children:[u.jsxs("div",{className:"grid gap-8 @2xl:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] @2xl:gap-10",children:[r&&u.jsxs("div",{"data-brand":!0,className:"max-w-[340px]",children:[u.jsx("div",{className:"flex items-center gap-2.5",children:r.logoSrc?u.jsx("img",{src:r.logoSrc,alt:r.name,className:"h-9 w-auto max-w-[160px] rounded-md object-contain",onError:ce=>{const P=ce.currentTarget;P.dataset.fallbackApplied||!r.logoFallbackSrc||(P.dataset.fallbackApplied="true",P.src=r.logoFallbackSrc)}}):u.jsxs(u.Fragment,{children:[r.mark&&u.jsx("span",{"aria-hidden":"true",className:"inline-flex size-7 items-center justify-center text-foreground [&_svg]:size-7",children:r.mark}),u.jsx("span",{className:"text-[15px] font-semibold tracking-tight",children:r.name})]})}),u.jsx("p",{className:"mt-3 text-sm leading-relaxed text-muted-foreground",children:r.blurb}),d&&u.jsxs("form",{"data-newsletter":!0,"data-status":pe,noValidate:!0,onSubmit:$,className:"mt-4 flex items-stretch gap-2",children:[u.jsxs("div",{className:"min-w-0 flex-1",children:[u.jsx("label",{htmlFor:`${_}-email`,className:"sr-only",children:d.label??"Email address"}),u.jsx("input",{ref:q,id:`${_}-email`,name:"email",type:"email",required:!0,autoComplete:"email",placeholder:d.placeholder??"you@company.com","aria-invalid":pe==="invalid"?"true":void 0,"aria-describedby":pe==="invalid"?`${_}-email-error`:void 0,disabled:pe==="done"||pe==="sending",onChange:()=>{pe==="invalid"&&Pe("idle")},className:`h-9 w-full min-w-0 rounded-lg border bg-background px-3 text-sm outline-none transition-colors motion-reduce:transition-none placeholder:text-muted-foreground/70 focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-70 ${pe==="invalid"?"border-destructive":"border-border"}`}),pe==="invalid"&&u.jsx("p",{id:`${_}-email-error`,className:"mt-1 text-xs text-destructive",children:"Enter a valid email address."})]}),u.jsxs("button",{type:"submit","data-subscribe":!0,"aria-label":pe==="done"?d.doneLabel??"Subscribed":void 0,className:`inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-lg px-3.5 text-sm font-medium outline-none transition-[background-color,color,width] duration-300 motion-reduce:transition-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background ${pe==="done"?"bg-muted text-foreground":"bg-primary text-primary-foreground hover:bg-primary/90"}`,children:[pe==="sending"&&u.jsx(Zk,{className:"size-4 animate-spin motion-reduce:animate-none","aria-hidden":"true"}),pe==="done"?u.jsx(V0,{className:"size-4 text-chart-2","aria-hidden":"true"}):null,pe==="done"?d.doneLabel??"Subscribed":d.buttonLabel??"Subscribe"]}),u.jsx("p",{className:"sr-only","aria-live":"polite",children:pe==="done"?d.doneLabel??"Subscribed":""})]})]}),u.jsx("div",{className:`grid gap-6 ${s.length>=3?"grid-cols-3":s.length===2?"grid-cols-2":"grid-cols-1"}`,children:s.map(ce=>u.jsxs("nav",{"aria-label":ce.title,"data-column":!0,children:[u.jsx("p",{className:"text-xs font-medium uppercase tracking-wide text-muted-foreground",children:ce.title}),u.jsx("ul",{className:"mt-3 space-y-2",children:ce.links.map(P=>u.jsx("li",{children:u.jsx("a",{href:P.href,className:"inline-block rounded-sm text-sm text-foreground/80 outline-none transition-colors motion-reduce:transition-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",children:P.label})},P.label))})]},ce.title))})]}),(a||l&&l.length>0)&&u.jsxs("div",{"data-band":!0,className:"mt-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-border py-3 text-xs @3xl:mt-10",children:[a&&u.jsxs("p",{role:"status","data-status-indicator":!0,"data-tone":xe,className:"flex items-center gap-2.5 text-foreground/80",children:[u.jsxs("span",{className:"relative inline-flex size-2.5 items-center justify-center",children:[u.jsx("span",{ref:z,"aria-hidden":"true","data-halo":!0,className:`absolute inset-0 rounded-full ${em[xe]} ${X&&!T?"":"opacity-0"}`}),u.jsx("span",{ref:E,"data-dot":!0,className:`relative size-2.5 rounded-full ${em[xe]}`,style:{transform:X?"scale(1)":"scale(0)"}})]}),u.jsx("span",{ref:L,style:{opacity:X?1:0},children:X?a.label:""})]}),l&&l.length>0&&u.jsx("ul",{"data-offices":!0,"aria-label":"Office hours",className:"flex flex-wrap items-center gap-x-4 gap-y-1 tabular-nums text-muted-foreground",children:l.map((ce,P)=>u.jsx("li",{"data-office":ce.timeZone,className:"overflow-hidden leading-5",children:u.jsxs("span",{ref:ke=>{Z.current[P]=ke},className:"inline-flex items-baseline gap-1.5 will-change-transform",style:{transform:X?"translateY(0%)":"translateY(100%)"},children:[u.jsx("span",{children:ce.city}),u.jsx("span",{"data-office-time":!0,className:"font-medium text-foreground/80",children:Ge?Eb(Ge,ce.timeZone):""})]})},ce.timeZone+ce.city))})]}),u.jsxs("div",{ref:de,"data-wordmark":!0,role:"img","aria-label":n,onPointerLeave:()=>te(-1),className:"relative mt-auto select-none pt-8 text-center font-extrabold @3xl:pt-12 leading-none tracking-[-0.04em] [--glint:color-mix(in_oklch,var(--color-foreground)_42%,var(--color-background))] [--wm:var(--color-foreground)] dark:[--glint:var(--color-foreground)] dark:[--wm:color-mix(in_oklch,var(--color-foreground)_90%,transparent)]",style:{fontSize:We},children:[u.jsxs("div",{ref:K,"data-row":!0,className:"relative whitespace-nowrap",style:{clipPath:`inset(-100% -0.05em ${Le}px -0.05em)`,marginBottom:`${-Le}px`},children:[fe.map((ce,P)=>u.jsx("span",{ref:ke=>{x.current[P]=ke},"data-letter":P,"aria-hidden":"true",onPointerEnter:()=>ye(P),className:"inline-block will-change-transform",style:{transform:Y?"translateY(0%)":"translateY(110%)"},children:u.jsx("span",{"data-glyph":!0,className:"inline-block transition-transform duration-150 ease-out will-change-transform motion-reduce:transition-none",style:{padding:"0.08em 0.02em",margin:"-0.08em -0.02em",transform:D===P?"translateY(-6px)":"translateY(0px)",color:"var(--wm)",backgroundImage:"linear-gradient(105deg, var(--wm) 0%, var(--wm) 46%, var(--glint) 50%, var(--wm) 54%, var(--wm) 100%)",backgroundSize:"250% 100%",backgroundPosition:"0% 0%",backgroundClip:"text",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"},children:ce===" "?" ":ce})},`${P}-${ce}`)),u.jsx("span",{ref:H,"aria-hidden":"true","data-baseline":!0,className:"inline-block h-0 w-0 align-baseline"})]}),u.jsx("div",{"data-floor":!0,"aria-hidden":"true",className:"relative h-px w-full bg-border"}),g&&u.jsx("div",{ref:N,"data-reflection":!0,"aria-hidden":"true",className:"relative overflow-hidden opacity-[0.14] dark:opacity-10",style:{height:"0.42em",maskImage:"linear-gradient(to bottom, black 0%, transparent 92%)",WebkitMaskImage:"linear-gradient(to bottom, black 0%, transparent 92%)",opacity:Y?void 0:0},children:u.jsx("div",{"data-mirror-row":!0,className:"whitespace-nowrap",style:{transform:"scaleY(-1)",marginTop:`${-Le-1}px`},children:fe.map((ce,P)=>u.jsx("span",{"data-mirror":P,className:"inline-block transition-transform duration-150 ease-out will-change-transform motion-reduce:transition-none",style:{padding:"0.08em 0.02em",margin:"-0.08em -0.02em",transform:D===P?"translateY(-6px)":"translateY(0px)",color:"var(--wm)",filter:"blur(1px)"},children:ce===" "?" ":ce},`${P}-${ce}`))})})]}),u.jsxs("div",{"data-legal":!0,className:"flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-4 text-xs text-muted-foreground",children:[u.jsx("div",{className:"flex flex-wrap items-center gap-x-4 gap-y-1",children:h==null?void 0:h.map(ce=>u.jsx("a",{href:ce.href,className:"rounded-sm outline-none transition-colors motion-reduce:transition-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",children:ce.label},ce.label))}),f&&f.length>0&&u.jsx("ul",{"aria-label":"Social links",className:"flex items-center gap-1",children:f.map(ce=>u.jsx("li",{children:u.jsx("a",{href:ce.href,"aria-label":ce.label,className:"inline-flex size-8 items-center justify-center rounded-lg outline-none transition-colors motion-reduce:transition-none hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring [&_svg]:size-4",children:ce.icon})},ce.label))})]})]})})}const Tb=[{city:"Dubai",timeZone:"Asia/Dubai"},{city:"Muscat",timeZone:"Asia/Muscat"},{city:"London",timeZone:"Europe/London"},{city:"Singapore",timeZone:"Asia/Singapore"}],Ab="https://www.instagram.com/_rivo_official1?utm_source=ig_web_button_share_sheet&bqrl=ZDNlZDc0MzIxNw==",Nb=[{label:"RIVO on Instagram",href:Ab,icon:u.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[u.jsx("rect",{x:"3",y:"3",width:"18",height:"18",rx:"5"}),u.jsx("circle",{cx:"12",cy:"12",r:"4"}),u.jsx("path",{d:"M17 7v.01"})]})},{label:"RIVO on LinkedIn",href:"https://linkedin.com",icon:u.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[u.jsx("rect",{x:"3",y:"3",width:"18",height:"18",rx:"3"}),u.jsx("path",{d:"M8 10v6M8 7.5v.01M12 16v-3.5a2 2 0 0 1 4 0V16M12 10v6"})]})},{label:"RIVO on X",href:"https://x.com",icon:u.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round","aria-hidden":"true",children:u.jsx("path",{d:"M4 4l16 16M20 4L4 20"})})},{label:"RIVO on YouTube",href:"https://youtube.com",icon:u.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[u.jsx("rect",{x:"3",y:"5",width:"18",height:"14",rx:"4"}),u.jsx("path",{d:"M10 9.5v5l4.5-2.5Z"})]})}];function Mb(){const{t:n}=_n();return u.jsx(jb,{id:"footer",wordmark:"RIVO",brand:{name:"RIVO",logoSrc:"/a.png",logoFallbackSrc:"/al.png",blurb:n.closing.tagline},columns:n.footer.columns,status:{label:n.footer.status,tone:"ok"},offices:Tb,newsletter:{placeholder:n.footer.newsletterPlaceholder,buttonLabel:n.footer.newsletterButton,doneLabel:n.footer.newsletterDone,onSubscribe:()=>new Promise(r=>window.setTimeout(r,450))},socials:Nb,legal:[],reveal:"inView",className:"rivo-footer-surface border-t border-border"})}const Rb="M12 2.4c1.9 0 3.5 1.6 3.5 3.5 0 2.6-3.5 6.6-3.5 6.6s-3.5-4-3.5-6.6c0-1.9 1.6-3.5 3.5-3.5z";function qo({fill:n,rotationBase:r=0}){return u.jsx(u.Fragment,{children:[0,72,144,216,288].map(s=>u.jsx("path",{d:Rb,fill:n,transform:`rotate(${s+r} 12 12)`},s))})}function Ib(){const{t:n}=_n();return u.jsxs("section",{className:"about",id:"about",children:[u.jsxs("div",{className:"about-split",children:[u.jsxs("div",{className:"about-left",children:[u.jsxs("div",{className:"about-copy",children:[u.jsxs("p",{className:"about-pill",children:[u.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",className:"pill-asterisk",children:u.jsx("g",{fill:"#1ce03b",children:u.jsx(qo,{fill:"#1ce03b"})})}),n.about.pill]}),u.jsxs("h2",{className:"statement statement-split",id:"statement",children:[u.jsxs("span",{className:"tile-row","aria-hidden":"true",children:[u.jsx("span",{className:"tile tile-a",children:u.jsx("svg",{viewBox:"0 0 24 24",children:u.jsx("g",{fill:"#f6f4f0",children:u.jsx(qo,{fill:"#f6f4f0"})})})}),u.jsx("span",{className:"tile tile-b",children:u.jsx("svg",{viewBox:"0 0 24 24",children:u.jsx("g",{fill:"#f6f4f0",children:u.jsx(qo,{fill:"#f6f4f0"})})})}),u.jsx("span",{className:"tile tile-c",children:u.jsx("svg",{viewBox:"0 0 24 24",children:u.jsx("g",{fill:"#171412",children:u.jsx(qo,{fill:"#171412"})})})})]}),n.about.words.map((r,s)=>u.jsxs(k.Fragment,{children:[" ",u.jsx("span",{className:"w",children:r})]},`${r}-${s}`))]})]}),u.jsxs("dl",{className:"stats stats-split",id:"stats",children:[u.jsxs("div",{className:"stat",children:[u.jsxs("dd",{className:"stat-number","data-target":"4","data-suffix":n.about.stats[0].suffix,children:["4",n.about.stats[0].suffix]}),u.jsx("dt",{className:"stat-label",children:n.about.stats[0].label})]}),u.jsxs("div",{className:"stat",children:[u.jsxs("dd",{className:"stat-number","data-target":"0","data-suffix":n.about.stats[1].suffix,children:["0",n.about.stats[1].suffix]}),u.jsx("dt",{className:"stat-label",children:n.about.stats[1].label})]}),u.jsxs("div",{className:"stat",children:[u.jsxs("dd",{className:"stat-number","data-target":"1","data-suffix":n.about.stats[2].suffix,children:["1",n.about.stats[2].suffix]}),u.jsx("dt",{className:"stat-label",children:n.about.stats[2].label})]})]})]}),u.jsx("div",{className:"about-right",children:u.jsx(sb,{})})]}),u.jsx("div",{className:"bronze",id:"bronze",children:u.jsx("span",{className:"bronze-streak",id:"bronzeStreak"})}),u.jsx("div",{className:"about-features-wrap",children:u.jsx(ab,{brandName:"RIVO",taglineTop:"One Platform",taglineBottom:"Everything Delivered",headlineTop:"FOOD, GROCERIES",headlineBottom:"& LOGISTICS",ctaLabel:"EXPLORE SERVICES",scrollHintLabel:"Next service",autoCycle:!0,cycleDuration:3500})})]})}function Pb(){const{lang:n}=_n();return k.useEffect(()=>Jv(),[n]),u.jsxs("div",{className:"page",children:[u.jsx(lb,{}),u.jsx(D2,{}),u.jsx(z2,{}),u.jsx(Ib,{}),u.jsx(bb,{}),u.jsx(Mb,{})]})}function Lb(){return u.jsx($v,{children:u.jsx(Pb,{})})}Zv.createRoot(document.getElementById("root")).render(u.jsx(Lb,{}));
