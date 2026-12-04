(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))a(l);new MutationObserver(l=>{for(const u of l)if(u.type==="childList")for(const f of u.addedNodes)f.tagName==="LINK"&&f.rel==="modulepreload"&&a(f)}).observe(document,{childList:!0,subtree:!0});function s(l){const u={};return l.integrity&&(u.integrity=l.integrity),l.referrerPolicy&&(u.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?u.credentials="include":l.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function a(l){if(l.ep)return;l.ep=!0;const u=s(l);fetch(l.href,u)}})();var Yl={exports:{}},as={},Xl={exports:{}},Be={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var xp;function Kv(){if(xp)return Be;xp=1;var n=Symbol.for("react.element"),r=Symbol.for("react.portal"),s=Symbol.for("react.fragment"),a=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),u=Symbol.for("react.provider"),f=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),g=Symbol.for("react.suspense"),v=Symbol.for("react.memo"),y=Symbol.for("react.lazy"),w=Symbol.iterator;function b(x){return x===null||typeof x!="object"?null:(x=w&&x[w]||x["@@iterator"],typeof x=="function"?x:null)}var M={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},C=Object.assign,T={};function E(x,A,B){this.props=x,this.context=A,this.refs=T,this.updater=B||M}E.prototype.isReactComponent={},E.prototype.setState=function(x,A){if(typeof x!="object"&&typeof x!="function"&&x!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,x,A,"setState")},E.prototype.forceUpdate=function(x){this.updater.enqueueForceUpdate(this,x,"forceUpdate")};function G(){}G.prototype=E.prototype;function K(x,A,B){this.props=x,this.context=A,this.refs=T,this.updater=B||M}var _=K.prototype=new G;_.constructor=K,C(_,E.prototype),_.isPureReactComponent=!0;var q=Array.isArray,ie=Object.prototype.hasOwnProperty,X={current:null},D={key:!0,ref:!0,__self:!0,__source:!0};function O(x,A,B){var W,Z={},U=null,Q=null;if(A!=null)for(W in A.ref!==void 0&&(Q=A.ref),A.key!==void 0&&(U=""+A.key),A)ie.call(A,W)&&!D.hasOwnProperty(W)&&(Z[W]=A[W]);var F=arguments.length-2;if(F===1)Z.children=B;else if(1<F){for(var I=Array(F),J=0;J<F;J++)I[J]=arguments[J+2];Z.children=I}if(x&&x.defaultProps)for(W in F=x.defaultProps,F)Z[W]===void 0&&(Z[W]=F[W]);return{$$typeof:n,type:x,key:U,ref:Q,props:Z,_owner:X.current}}function te(x,A){return{$$typeof:n,type:x.type,key:A,ref:x.ref,props:x.props,_owner:x._owner}}function ae(x){return typeof x=="object"&&x!==null&&x.$$typeof===n}function ge(x){var A={"=":"=0",":":"=2"};return"$"+x.replace(/[=:]/g,function(B){return A[B]})}var pe=/\/+/g;function he(x,A){return typeof x=="object"&&x!==null&&x.key!=null?ge(""+x.key):A.toString(36)}function fe(x,A,B,W,Z){var U=typeof x;(U==="undefined"||U==="boolean")&&(x=null);var Q=!1;if(x===null)Q=!0;else switch(U){case"string":case"number":Q=!0;break;case"object":switch(x.$$typeof){case n:case r:Q=!0}}if(Q)return Q=x,Z=Z(Q),x=W===""?"."+he(Q,0):W,q(Z)?(B="",x!=null&&(B=x.replace(pe,"$&/")+"/"),fe(Z,A,B,"",function(J){return J})):Z!=null&&(ae(Z)&&(Z=te(Z,B+(!Z.key||Q&&Q.key===Z.key?"":(""+Z.key).replace(pe,"$&/")+"/")+x)),A.push(Z)),1;if(Q=0,W=W===""?".":W+":",q(x))for(var F=0;F<x.length;F++){U=x[F];var I=W+he(U,F);Q+=fe(U,A,B,I,Z)}else if(I=b(x),typeof I=="function")for(x=I.call(x),F=0;!(U=x.next()).done;)U=U.value,I=W+he(U,F++),Q+=fe(U,A,B,I,Z);else if(U==="object")throw A=String(x),Error("Objects are not valid as a React child (found: "+(A==="[object Object]"?"object with keys {"+Object.keys(x).join(", ")+"}":A)+"). If you meant to render a collection of children, use an array instead.");return Q}function Ie(x,A,B){if(x==null)return x;var W=[],Z=0;return fe(x,W,"","",function(U){return A.call(B,U,Z++)}),W}function Te(x){if(x._status===-1){var A=x._result;A=A(),A.then(function(B){(x._status===0||x._status===-1)&&(x._status=1,x._result=B)},function(B){(x._status===0||x._status===-1)&&(x._status=2,x._result=B)}),x._status===-1&&(x._status=0,x._result=A)}if(x._status===1)return x._result.default;throw x._result}var ue={current:null},H={transition:null},Y={ReactCurrentDispatcher:ue,ReactCurrentBatchConfig:H,ReactCurrentOwner:X};function R(){throw Error("act(...) is not supported in production builds of React.")}return Be.Children={map:Ie,forEach:function(x,A,B){Ie(x,function(){A.apply(this,arguments)},B)},count:function(x){var A=0;return Ie(x,function(){A++}),A},toArray:function(x){return Ie(x,function(A){return A})||[]},only:function(x){if(!ae(x))throw Error("React.Children.only expected to receive a single React element child.");return x}},Be.Component=E,Be.Fragment=s,Be.Profiler=l,Be.PureComponent=K,Be.StrictMode=a,Be.Suspense=g,Be.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Y,Be.act=R,Be.cloneElement=function(x,A,B){if(x==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+x+".");var W=C({},x.props),Z=x.key,U=x.ref,Q=x._owner;if(A!=null){if(A.ref!==void 0&&(U=A.ref,Q=X.current),A.key!==void 0&&(Z=""+A.key),x.type&&x.type.defaultProps)var F=x.type.defaultProps;for(I in A)ie.call(A,I)&&!D.hasOwnProperty(I)&&(W[I]=A[I]===void 0&&F!==void 0?F[I]:A[I])}var I=arguments.length-2;if(I===1)W.children=B;else if(1<I){F=Array(I);for(var J=0;J<I;J++)F[J]=arguments[J+2];W.children=F}return{$$typeof:n,type:x.type,key:Z,ref:U,props:W,_owner:Q}},Be.createContext=function(x){return x={$$typeof:f,_currentValue:x,_currentValue2:x,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},x.Provider={$$typeof:u,_context:x},x.Consumer=x},Be.createElement=O,Be.createFactory=function(x){var A=O.bind(null,x);return A.type=x,A},Be.createRef=function(){return{current:null}},Be.forwardRef=function(x){return{$$typeof:h,render:x}},Be.isValidElement=ae,Be.lazy=function(x){return{$$typeof:y,_payload:{_status:-1,_result:x},_init:Te}},Be.memo=function(x,A){return{$$typeof:v,type:x,compare:A===void 0?null:A}},Be.startTransition=function(x){var A=H.transition;H.transition={};try{x()}finally{H.transition=A}},Be.unstable_act=R,Be.useCallback=function(x,A){return ue.current.useCallback(x,A)},Be.useContext=function(x){return ue.current.useContext(x)},Be.useDebugValue=function(){},Be.useDeferredValue=function(x){return ue.current.useDeferredValue(x)},Be.useEffect=function(x,A){return ue.current.useEffect(x,A)},Be.useId=function(){return ue.current.useId()},Be.useImperativeHandle=function(x,A,B){return ue.current.useImperativeHandle(x,A,B)},Be.useInsertionEffect=function(x,A){return ue.current.useInsertionEffect(x,A)},Be.useLayoutEffect=function(x,A){return ue.current.useLayoutEffect(x,A)},Be.useMemo=function(x,A){return ue.current.useMemo(x,A)},Be.useReducer=function(x,A,B){return ue.current.useReducer(x,A,B)},Be.useRef=function(x){return ue.current.useRef(x)},Be.useState=function(x){return ue.current.useState(x)},Be.useSyncExternalStore=function(x,A,B){return ue.current.useSyncExternalStore(x,A,B)},Be.useTransition=function(){return ue.current.useTransition()},Be.version="18.3.1",Be}var wp;function $c(){return wp||(wp=1,Xl.exports=Kv()),Xl.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var kp;function Yv(){if(kp)return as;kp=1;var n=$c(),r=Symbol.for("react.element"),s=Symbol.for("react.fragment"),a=Object.prototype.hasOwnProperty,l=n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,u={key:!0,ref:!0,__self:!0,__source:!0};function f(h,g,v){var y,w={},b=null,M=null;v!==void 0&&(b=""+v),g.key!==void 0&&(b=""+g.key),g.ref!==void 0&&(M=g.ref);for(y in g)a.call(g,y)&&!u.hasOwnProperty(y)&&(w[y]=g[y]);if(h&&h.defaultProps)for(y in g=h.defaultProps,g)w[y]===void 0&&(w[y]=g[y]);return{$$typeof:r,type:h,key:b,ref:M,props:w,_owner:l.current}}return as.Fragment=s,as.jsx=f,as.jsxs=f,as}var bp;function Xv(){return bp||(bp=1,Yl.exports=Yv()),Yl.exports}var d=Xv(),Do={},Ql={exports:{}},Vt={},Zl={exports:{}},Jl={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Sp;function Qv(){return Sp||(Sp=1,(function(n){function r(H,Y){var R=H.length;H.push(Y);e:for(;0<R;){var x=R-1>>>1,A=H[x];if(0<l(A,Y))H[x]=Y,H[R]=A,R=x;else break e}}function s(H){return H.length===0?null:H[0]}function a(H){if(H.length===0)return null;var Y=H[0],R=H.pop();if(R!==Y){H[0]=R;e:for(var x=0,A=H.length,B=A>>>1;x<B;){var W=2*(x+1)-1,Z=H[W],U=W+1,Q=H[U];if(0>l(Z,R))U<A&&0>l(Q,Z)?(H[x]=Q,H[U]=R,x=U):(H[x]=Z,H[W]=R,x=W);else if(U<A&&0>l(Q,R))H[x]=Q,H[U]=R,x=U;else break e}}return Y}function l(H,Y){var R=H.sortIndex-Y.sortIndex;return R!==0?R:H.id-Y.id}if(typeof performance=="object"&&typeof performance.now=="function"){var u=performance;n.unstable_now=function(){return u.now()}}else{var f=Date,h=f.now();n.unstable_now=function(){return f.now()-h}}var g=[],v=[],y=1,w=null,b=3,M=!1,C=!1,T=!1,E=typeof setTimeout=="function"?setTimeout:null,G=typeof clearTimeout=="function"?clearTimeout:null,K=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function _(H){for(var Y=s(v);Y!==null;){if(Y.callback===null)a(v);else if(Y.startTime<=H)a(v),Y.sortIndex=Y.expirationTime,r(g,Y);else break;Y=s(v)}}function q(H){if(T=!1,_(H),!C)if(s(g)!==null)C=!0,Te(ie);else{var Y=s(v);Y!==null&&ue(q,Y.startTime-H)}}function ie(H,Y){C=!1,T&&(T=!1,G(O),O=-1),M=!0;var R=b;try{for(_(Y),w=s(g);w!==null&&(!(w.expirationTime>Y)||H&&!ge());){var x=w.callback;if(typeof x=="function"){w.callback=null,b=w.priorityLevel;var A=x(w.expirationTime<=Y);Y=n.unstable_now(),typeof A=="function"?w.callback=A:w===s(g)&&a(g),_(Y)}else a(g);w=s(g)}if(w!==null)var B=!0;else{var W=s(v);W!==null&&ue(q,W.startTime-Y),B=!1}return B}finally{w=null,b=R,M=!1}}var X=!1,D=null,O=-1,te=5,ae=-1;function ge(){return!(n.unstable_now()-ae<te)}function pe(){if(D!==null){var H=n.unstable_now();ae=H;var Y=!0;try{Y=D(!0,H)}finally{Y?he():(X=!1,D=null)}}else X=!1}var he;if(typeof K=="function")he=function(){K(pe)};else if(typeof MessageChannel<"u"){var fe=new MessageChannel,Ie=fe.port2;fe.port1.onmessage=pe,he=function(){Ie.postMessage(null)}}else he=function(){E(pe,0)};function Te(H){D=H,X||(X=!0,he())}function ue(H,Y){O=E(function(){H(n.unstable_now())},Y)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(H){H.callback=null},n.unstable_continueExecution=function(){C||M||(C=!0,Te(ie))},n.unstable_forceFrameRate=function(H){0>H||125<H?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):te=0<H?Math.floor(1e3/H):5},n.unstable_getCurrentPriorityLevel=function(){return b},n.unstable_getFirstCallbackNode=function(){return s(g)},n.unstable_next=function(H){switch(b){case 1:case 2:case 3:var Y=3;break;default:Y=b}var R=b;b=Y;try{return H()}finally{b=R}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(H,Y){switch(H){case 1:case 2:case 3:case 4:case 5:break;default:H=3}var R=b;b=H;try{return Y()}finally{b=R}},n.unstable_scheduleCallback=function(H,Y,R){var x=n.unstable_now();switch(typeof R=="object"&&R!==null?(R=R.delay,R=typeof R=="number"&&0<R?x+R:x):R=x,H){case 1:var A=-1;break;case 2:A=250;break;case 5:A=1073741823;break;case 4:A=1e4;break;default:A=5e3}return A=R+A,H={id:y++,callback:Y,priorityLevel:H,startTime:R,expirationTime:A,sortIndex:-1},R>x?(H.sortIndex=R,r(v,H),s(g)===null&&H===s(v)&&(T?(G(O),O=-1):T=!0,ue(q,R-x))):(H.sortIndex=A,r(g,H),C||M||(C=!0,Te(ie))),H},n.unstable_shouldYield=ge,n.unstable_wrapCallback=function(H){var Y=b;return function(){var R=b;b=Y;try{return H.apply(this,arguments)}finally{b=R}}}})(Jl)),Jl}var Cp;function Zv(){return Cp||(Cp=1,Zl.exports=Qv()),Zl.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var jp;function Jv(){if(jp)return Vt;jp=1;var n=$c(),r=Zv();function s(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,i=1;i<arguments.length;i++)t+="&args[]="+encodeURIComponent(arguments[i]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var a=new Set,l={};function u(e,t){f(e,t),f(e+"Capture",t)}function f(e,t){for(l[e]=t,e=0;e<t.length;e++)a.add(t[e])}var h=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),g=Object.prototype.hasOwnProperty,v=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,y={},w={};function b(e){return g.call(w,e)?!0:g.call(y,e)?!1:v.test(e)?w[e]=!0:(y[e]=!0,!1)}function M(e,t,i,o){if(i!==null&&i.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return o?!1:i!==null?!i.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function C(e,t,i,o){if(t===null||typeof t>"u"||M(e,t,i,o))return!0;if(o)return!1;if(i!==null)switch(i.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function T(e,t,i,o,c,p,m){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=o,this.attributeNamespace=c,this.mustUseProperty=i,this.propertyName=e,this.type=t,this.sanitizeURL=p,this.removeEmptyString=m}var E={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){E[e]=new T(e,0,!1,e,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];E[t]=new T(t,1,!1,e[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(e){E[e]=new T(e,2,!1,e.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){E[e]=new T(e,2,!1,e,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){E[e]=new T(e,3,!1,e.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(e){E[e]=new T(e,3,!0,e,null,!1,!1)}),["capture","download"].forEach(function(e){E[e]=new T(e,4,!1,e,null,!1,!1)}),["cols","rows","size","span"].forEach(function(e){E[e]=new T(e,6,!1,e,null,!1,!1)}),["rowSpan","start"].forEach(function(e){E[e]=new T(e,5,!1,e.toLowerCase(),null,!1,!1)});var G=/[\-:]([a-z])/g;function K(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(G,K);E[t]=new T(t,1,!1,e,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(G,K);E[t]=new T(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(G,K);E[t]=new T(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(e){E[e]=new T(e,1,!1,e.toLowerCase(),null,!1,!1)}),E.xlinkHref=new T("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(e){E[e]=new T(e,1,!1,e.toLowerCase(),null,!0,!0)});function _(e,t,i,o){var c=E.hasOwnProperty(t)?E[t]:null;(c!==null?c.type!==0:o||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(C(t,i,c,o)&&(i=null),o||c===null?b(t)&&(i===null?e.removeAttribute(t):e.setAttribute(t,""+i)):c.mustUseProperty?e[c.propertyName]=i===null?c.type===3?!1:"":i:(t=c.attributeName,o=c.attributeNamespace,i===null?e.removeAttribute(t):(c=c.type,i=c===3||c===4&&i===!0?"":""+i,o?e.setAttributeNS(o,t,i):e.setAttribute(t,i))))}var q=n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,ie=Symbol.for("react.element"),X=Symbol.for("react.portal"),D=Symbol.for("react.fragment"),O=Symbol.for("react.strict_mode"),te=Symbol.for("react.profiler"),ae=Symbol.for("react.provider"),ge=Symbol.for("react.context"),pe=Symbol.for("react.forward_ref"),he=Symbol.for("react.suspense"),fe=Symbol.for("react.suspense_list"),Ie=Symbol.for("react.memo"),Te=Symbol.for("react.lazy"),ue=Symbol.for("react.offscreen"),H=Symbol.iterator;function Y(e){return e===null||typeof e!="object"?null:(e=H&&e[H]||e["@@iterator"],typeof e=="function"?e:null)}var R=Object.assign,x;function A(e){if(x===void 0)try{throw Error()}catch(i){var t=i.stack.trim().match(/\n( *(at )?)/);x=t&&t[1]||""}return`
`+x+e}var B=!1;function W(e,t){if(!e||B)return"";B=!0;var i=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(z){var o=z}Reflect.construct(e,[],t)}else{try{t.call()}catch(z){o=z}e.call(t.prototype)}else{try{throw Error()}catch(z){o=z}e()}}catch(z){if(z&&o&&typeof z.stack=="string"){for(var c=z.stack.split(`
`),p=o.stack.split(`
`),m=c.length-1,k=p.length-1;1<=m&&0<=k&&c[m]!==p[k];)k--;for(;1<=m&&0<=k;m--,k--)if(c[m]!==p[k]){if(m!==1||k!==1)do if(m--,k--,0>k||c[m]!==p[k]){var j=`
`+c[m].replace(" at new "," at ");return e.displayName&&j.includes("<anonymous>")&&(j=j.replace("<anonymous>",e.displayName)),j}while(1<=m&&0<=k);break}}}finally{B=!1,Error.prepareStackTrace=i}return(e=e?e.displayName||e.name:"")?A(e):""}function Z(e){switch(e.tag){case 5:return A(e.type);case 16:return A("Lazy");case 13:return A("Suspense");case 19:return A("SuspenseList");case 0:case 2:case 15:return e=W(e.type,!1),e;case 11:return e=W(e.type.render,!1),e;case 1:return e=W(e.type,!0),e;default:return""}}function U(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case D:return"Fragment";case X:return"Portal";case te:return"Profiler";case O:return"StrictMode";case he:return"Suspense";case fe:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case ge:return(e.displayName||"Context")+".Consumer";case ae:return(e._context.displayName||"Context")+".Provider";case pe:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Ie:return t=e.displayName||null,t!==null?t:U(e.type)||"Memo";case Te:t=e._payload,e=e._init;try{return U(e(t))}catch{}}return null}function Q(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return U(t);case 8:return t===O?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function F(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function I(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function J(e){var t=I(e)?"checked":"value",i=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),o=""+e[t];if(!e.hasOwnProperty(t)&&typeof i<"u"&&typeof i.get=="function"&&typeof i.set=="function"){var c=i.get,p=i.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return c.call(this)},set:function(m){o=""+m,p.call(this,m)}}),Object.defineProperty(e,t,{enumerable:i.enumerable}),{getValue:function(){return o},setValue:function(m){o=""+m},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function de(e){e._valueTracker||(e._valueTracker=J(e))}function re(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var i=t.getValue(),o="";return e&&(o=I(e)?e.checked?"true":"false":e.value),e=o,e!==i?(t.setValue(e),!0):!1}function ne(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function ve(e,t){var i=t.checked;return R({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:i??e._wrapperState.initialChecked})}function Pe(e,t){var i=t.defaultValue==null?"":t.defaultValue,o=t.checked!=null?t.checked:t.defaultChecked;i=F(t.value!=null?t.value:i),e._wrapperState={initialChecked:o,initialValue:i,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function Ne(e,t){t=t.checked,t!=null&&_(e,"checked",t,!1)}function _e(e,t){Ne(e,t);var i=F(t.value),o=t.type;if(i!=null)o==="number"?(i===0&&e.value===""||e.value!=i)&&(e.value=""+i):e.value!==""+i&&(e.value=""+i);else if(o==="submit"||o==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?Ke(e,t.type,i):t.hasOwnProperty("defaultValue")&&Ke(e,t.type,F(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Fe(e,t,i){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var o=t.type;if(!(o!=="submit"&&o!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,i||t===e.value||(e.value=t),e.defaultValue=t}i=e.name,i!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,i!==""&&(e.name=i)}function Ke(e,t,i){(t!=="number"||ne(e.ownerDocument)!==e)&&(i==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+i&&(e.defaultValue=""+i))}var qe=Array.isArray;function le(e,t,i,o){if(e=e.options,t){t={};for(var c=0;c<i.length;c++)t["$"+i[c]]=!0;for(i=0;i<e.length;i++)c=t.hasOwnProperty("$"+e[i].value),e[i].selected!==c&&(e[i].selected=c),c&&o&&(e[i].defaultSelected=!0)}else{for(i=""+F(i),t=null,c=0;c<e.length;c++){if(e[c].value===i){e[c].selected=!0,o&&(e[c].defaultSelected=!0);return}t!==null||e[c].disabled||(t=e[c])}t!==null&&(t.selected=!0)}}function P(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(s(91));return R({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function xe(e,t){var i=t.value;if(i==null){if(i=t.children,t=t.defaultValue,i!=null){if(t!=null)throw Error(s(92));if(qe(i)){if(1<i.length)throw Error(s(93));i=i[0]}t=i}t==null&&(t=""),i=t}e._wrapperState={initialValue:F(i)}}function me(e,t){var i=F(t.value),o=F(t.defaultValue);i!=null&&(i=""+i,i!==e.value&&(e.value=i),t.defaultValue==null&&e.defaultValue!==i&&(e.defaultValue=i)),o!=null&&(e.defaultValue=""+o)}function we(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function Ee(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Oe(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?Ee(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Ge,He=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,i,o,c){MSApp.execUnsafeLocalFunction(function(){return e(t,i,o,c)})}:e})(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(Ge=Ge||document.createElement("div"),Ge.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=Ge.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Xe(e,t){if(t){var i=e.firstChild;if(i&&i===e.lastChild&&i.nodeType===3){i.nodeValue=t;return}}e.textContent=t}var Qe={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},ot=["Webkit","ms","Moz","O"];Object.keys(Qe).forEach(function(e){ot.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Qe[t]=Qe[e]})});function At(e,t,i){return t==null||typeof t=="boolean"||t===""?"":i||typeof t!="number"||t===0||Qe.hasOwnProperty(e)&&Qe[e]?(""+t).trim():t+"px"}function Tt(e,t){e=e.style;for(var i in t)if(t.hasOwnProperty(i)){var o=i.indexOf("--")===0,c=At(i,t[i],o);i==="float"&&(i="cssFloat"),o?e.setProperty(i,c):e[i]=c}}var bt=R({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function oe(e,t){if(t){if(bt[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(s(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(s(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(s(61))}if(t.style!=null&&typeof t.style!="object")throw Error(s(62))}}function ke(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var De=null;function $e(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var yt=null,rn=null,Wt=null;function Gn(e){if(e=Hi(e)){if(typeof yt!="function")throw Error(s(280));var t=e.stateNode;t&&(t=Qs(t),yt(e.stateNode,e.type,t))}}function Tn(e){rn?Wt?Wt.push(e):Wt=[e]:rn=e}function Un(){if(rn){var e=rn,t=Wt;if(Wt=rn=null,Gn(e),t)for(e=0;e<t.length;e++)Gn(t[e])}}function Ht(e,t){return e(t)}function ji(){}var Or=!1;function Ei(e,t,i){if(Or)return e(t,i);Or=!0;try{return Ht(e,t,i)}finally{Or=!1,(rn!==null||Wt!==null)&&(ji(),Un())}}function mn(e,t){var i=e.stateNode;if(i===null)return null;var o=Qs(i);if(o===null)return null;i=o[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(e=e.type,o=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!o;break e;default:e=!1}if(e)return null;if(i&&typeof i!="function")throw Error(s(231,t,typeof i));return i}var Ai=!1;if(h)try{var gn={};Object.defineProperty(gn,"passive",{get:function(){Ai=!0}}),window.addEventListener("test",gn,gn),window.removeEventListener("test",gn,gn)}catch{Ai=!1}function As(e,t,i,o,c,p,m,k,j){var z=Array.prototype.slice.call(arguments,3);try{t.apply(i,z)}catch(ee){this.onError(ee)}}var qn=!1,Ts=null,Ns=!1,pa=null,e0={onError:function(e){qn=!0,Ts=e}};function t0(e,t,i,o,c,p,m,k,j){qn=!1,Ts=null,As.apply(e0,arguments)}function n0(e,t,i,o,c,p,m,k,j){if(t0.apply(this,arguments),qn){if(qn){var z=Ts;qn=!1,Ts=null}else throw Error(s(198));Ns||(Ns=!0,pa=z)}}function pr(e){var t=e,i=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(i=t.return),e=t.return;while(e)}return t.tag===3?i:null}function Bu(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Gu(e){if(pr(e)!==e)throw Error(s(188))}function r0(e){var t=e.alternate;if(!t){if(t=pr(e),t===null)throw Error(s(188));return t!==e?null:e}for(var i=e,o=t;;){var c=i.return;if(c===null)break;var p=c.alternate;if(p===null){if(o=c.return,o!==null){i=o;continue}break}if(c.child===p.child){for(p=c.child;p;){if(p===i)return Gu(c),e;if(p===o)return Gu(c),t;p=p.sibling}throw Error(s(188))}if(i.return!==o.return)i=c,o=p;else{for(var m=!1,k=c.child;k;){if(k===i){m=!0,i=c,o=p;break}if(k===o){m=!0,o=c,i=p;break}k=k.sibling}if(!m){for(k=p.child;k;){if(k===i){m=!0,i=p,o=c;break}if(k===o){m=!0,o=p,i=c;break}k=k.sibling}if(!m)throw Error(s(189))}}if(i.alternate!==o)throw Error(s(190))}if(i.tag!==3)throw Error(s(188));return i.stateNode.current===i?e:t}function Uu(e){return e=r0(e),e!==null?qu(e):null}function qu(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=qu(e);if(t!==null)return t;e=e.sibling}return null}var Wu=r.unstable_scheduleCallback,Hu=r.unstable_cancelCallback,i0=r.unstable_shouldYield,s0=r.unstable_requestPaint,lt=r.unstable_now,o0=r.unstable_getCurrentPriorityLevel,ha=r.unstable_ImmediatePriority,Ku=r.unstable_UserBlockingPriority,Ms=r.unstable_NormalPriority,a0=r.unstable_LowPriority,Yu=r.unstable_IdlePriority,Rs=null,vn=null;function l0(e){if(vn&&typeof vn.onCommitFiberRoot=="function")try{vn.onCommitFiberRoot(Rs,e,void 0,(e.current.flags&128)===128)}catch{}}var sn=Math.clz32?Math.clz32:d0,c0=Math.log,u0=Math.LN2;function d0(e){return e>>>=0,e===0?32:31-(c0(e)/u0|0)|0}var Is=64,Ps=4194304;function Ti(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Ls(e,t){var i=e.pendingLanes;if(i===0)return 0;var o=0,c=e.suspendedLanes,p=e.pingedLanes,m=i&268435455;if(m!==0){var k=m&~c;k!==0?o=Ti(k):(p&=m,p!==0&&(o=Ti(p)))}else m=i&~c,m!==0?o=Ti(m):p!==0&&(o=Ti(p));if(o===0)return 0;if(t!==0&&t!==o&&(t&c)===0&&(c=o&-o,p=t&-t,c>=p||c===16&&(p&4194240)!==0))return t;if((o&4)!==0&&(o|=i&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=o;0<t;)i=31-sn(t),c=1<<i,o|=e[i],t&=~c;return o}function f0(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function p0(e,t){for(var i=e.suspendedLanes,o=e.pingedLanes,c=e.expirationTimes,p=e.pendingLanes;0<p;){var m=31-sn(p),k=1<<m,j=c[m];j===-1?((k&i)===0||(k&o)!==0)&&(c[m]=f0(k,t)):j<=t&&(e.expiredLanes|=k),p&=~k}}function ma(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Xu(){var e=Is;return Is<<=1,(Is&4194240)===0&&(Is=64),e}function ga(e){for(var t=[],i=0;31>i;i++)t.push(e);return t}function Ni(e,t,i){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-sn(t),e[t]=i}function h0(e,t){var i=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var o=e.eventTimes;for(e=e.expirationTimes;0<i;){var c=31-sn(i),p=1<<c;t[c]=0,o[c]=-1,e[c]=-1,i&=~p}}function va(e,t){var i=e.entangledLanes|=t;for(e=e.entanglements;i;){var o=31-sn(i),c=1<<o;c&t|e[o]&t&&(e[o]|=t),i&=~c}}var Ye=0;function Qu(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var Zu,ya,Ju,$u,ed,xa=!1,Os=[],Wn=null,Hn=null,Kn=null,Mi=new Map,Ri=new Map,Yn=[],m0="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function td(e,t){switch(e){case"focusin":case"focusout":Wn=null;break;case"dragenter":case"dragleave":Hn=null;break;case"mouseover":case"mouseout":Kn=null;break;case"pointerover":case"pointerout":Mi.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ri.delete(t.pointerId)}}function Ii(e,t,i,o,c,p){return e===null||e.nativeEvent!==p?(e={blockedOn:t,domEventName:i,eventSystemFlags:o,nativeEvent:p,targetContainers:[c]},t!==null&&(t=Hi(t),t!==null&&ya(t)),e):(e.eventSystemFlags|=o,t=e.targetContainers,c!==null&&t.indexOf(c)===-1&&t.push(c),e)}function g0(e,t,i,o,c){switch(t){case"focusin":return Wn=Ii(Wn,e,t,i,o,c),!0;case"dragenter":return Hn=Ii(Hn,e,t,i,o,c),!0;case"mouseover":return Kn=Ii(Kn,e,t,i,o,c),!0;case"pointerover":var p=c.pointerId;return Mi.set(p,Ii(Mi.get(p)||null,e,t,i,o,c)),!0;case"gotpointercapture":return p=c.pointerId,Ri.set(p,Ii(Ri.get(p)||null,e,t,i,o,c)),!0}return!1}function nd(e){var t=hr(e.target);if(t!==null){var i=pr(t);if(i!==null){if(t=i.tag,t===13){if(t=Bu(i),t!==null){e.blockedOn=t,ed(e.priority,function(){Ju(i)});return}}else if(t===3&&i.stateNode.current.memoizedState.isDehydrated){e.blockedOn=i.tag===3?i.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ds(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var i=ka(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(i===null){i=e.nativeEvent;var o=new i.constructor(i.type,i);De=o,i.target.dispatchEvent(o),De=null}else return t=Hi(i),t!==null&&ya(t),e.blockedOn=i,!1;t.shift()}return!0}function rd(e,t,i){Ds(e)&&i.delete(t)}function v0(){xa=!1,Wn!==null&&Ds(Wn)&&(Wn=null),Hn!==null&&Ds(Hn)&&(Hn=null),Kn!==null&&Ds(Kn)&&(Kn=null),Mi.forEach(rd),Ri.forEach(rd)}function Pi(e,t){e.blockedOn===t&&(e.blockedOn=null,xa||(xa=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,v0)))}function Li(e){function t(c){return Pi(c,e)}if(0<Os.length){Pi(Os[0],e);for(var i=1;i<Os.length;i++){var o=Os[i];o.blockedOn===e&&(o.blockedOn=null)}}for(Wn!==null&&Pi(Wn,e),Hn!==null&&Pi(Hn,e),Kn!==null&&Pi(Kn,e),Mi.forEach(t),Ri.forEach(t),i=0;i<Yn.length;i++)o=Yn[i],o.blockedOn===e&&(o.blockedOn=null);for(;0<Yn.length&&(i=Yn[0],i.blockedOn===null);)nd(i),i.blockedOn===null&&Yn.shift()}var Dr=q.ReactCurrentBatchConfig,Vs=!0;function y0(e,t,i,o){var c=Ye,p=Dr.transition;Dr.transition=null;try{Ye=1,wa(e,t,i,o)}finally{Ye=c,Dr.transition=p}}function x0(e,t,i,o){var c=Ye,p=Dr.transition;Dr.transition=null;try{Ye=4,wa(e,t,i,o)}finally{Ye=c,Dr.transition=p}}function wa(e,t,i,o){if(Vs){var c=ka(e,t,i,o);if(c===null)Fa(e,t,o,Fs,i),td(e,o);else if(g0(c,e,t,i,o))o.stopPropagation();else if(td(e,o),t&4&&-1<m0.indexOf(e)){for(;c!==null;){var p=Hi(c);if(p!==null&&Zu(p),p=ka(e,t,i,o),p===null&&Fa(e,t,o,Fs,i),p===c)break;c=p}c!==null&&o.stopPropagation()}else Fa(e,t,o,null,i)}}var Fs=null;function ka(e,t,i,o){if(Fs=null,e=$e(o),e=hr(e),e!==null)if(t=pr(e),t===null)e=null;else if(i=t.tag,i===13){if(e=Bu(t),e!==null)return e;e=null}else if(i===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Fs=e,null}function id(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(o0()){case ha:return 1;case Ku:return 4;case Ms:case a0:return 16;case Yu:return 536870912;default:return 16}default:return 16}}var Xn=null,ba=null,zs=null;function sd(){if(zs)return zs;var e,t=ba,i=t.length,o,c="value"in Xn?Xn.value:Xn.textContent,p=c.length;for(e=0;e<i&&t[e]===c[e];e++);var m=i-e;for(o=1;o<=m&&t[i-o]===c[p-o];o++);return zs=c.slice(e,1<o?1-o:void 0)}function _s(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Bs(){return!0}function od(){return!1}function zt(e){function t(i,o,c,p,m){this._reactName=i,this._targetInst=c,this.type=o,this.nativeEvent=p,this.target=m,this.currentTarget=null;for(var k in e)e.hasOwnProperty(k)&&(i=e[k],this[k]=i?i(p):p[k]);return this.isDefaultPrevented=(p.defaultPrevented!=null?p.defaultPrevented:p.returnValue===!1)?Bs:od,this.isPropagationStopped=od,this}return R(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var i=this.nativeEvent;i&&(i.preventDefault?i.preventDefault():typeof i.returnValue!="unknown"&&(i.returnValue=!1),this.isDefaultPrevented=Bs)},stopPropagation:function(){var i=this.nativeEvent;i&&(i.stopPropagation?i.stopPropagation():typeof i.cancelBubble!="unknown"&&(i.cancelBubble=!0),this.isPropagationStopped=Bs)},persist:function(){},isPersistent:Bs}),t}var Vr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Sa=zt(Vr),Oi=R({},Vr,{view:0,detail:0}),w0=zt(Oi),Ca,ja,Di,Gs=R({},Oi,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Aa,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Di&&(Di&&e.type==="mousemove"?(Ca=e.screenX-Di.screenX,ja=e.screenY-Di.screenY):ja=Ca=0,Di=e),Ca)},movementY:function(e){return"movementY"in e?e.movementY:ja}}),ad=zt(Gs),k0=R({},Gs,{dataTransfer:0}),b0=zt(k0),S0=R({},Oi,{relatedTarget:0}),Ea=zt(S0),C0=R({},Vr,{animationName:0,elapsedTime:0,pseudoElement:0}),j0=zt(C0),E0=R({},Vr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),A0=zt(E0),T0=R({},Vr,{data:0}),ld=zt(T0),N0={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},M0={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},R0={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function I0(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=R0[e])?!!t[e]:!1}function Aa(){return I0}var P0=R({},Oi,{key:function(e){if(e.key){var t=N0[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=_s(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?M0[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Aa,charCode:function(e){return e.type==="keypress"?_s(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?_s(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),L0=zt(P0),O0=R({},Gs,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),cd=zt(O0),D0=R({},Oi,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Aa}),V0=zt(D0),F0=R({},Vr,{propertyName:0,elapsedTime:0,pseudoElement:0}),z0=zt(F0),_0=R({},Gs,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),B0=zt(_0),G0=[9,13,27,32],Ta=h&&"CompositionEvent"in window,Vi=null;h&&"documentMode"in document&&(Vi=document.documentMode);var U0=h&&"TextEvent"in window&&!Vi,ud=h&&(!Ta||Vi&&8<Vi&&11>=Vi),dd=" ",fd=!1;function pd(e,t){switch(e){case"keyup":return G0.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function hd(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Fr=!1;function q0(e,t){switch(e){case"compositionend":return hd(t);case"keypress":return t.which!==32?null:(fd=!0,dd);case"textInput":return e=t.data,e===dd&&fd?null:e;default:return null}}function W0(e,t){if(Fr)return e==="compositionend"||!Ta&&pd(e,t)?(e=sd(),zs=ba=Xn=null,Fr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return ud&&t.locale!=="ko"?null:t.data;default:return null}}var H0={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function md(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!H0[e.type]:t==="textarea"}function gd(e,t,i,o){Tn(o),t=Ks(t,"onChange"),0<t.length&&(i=new Sa("onChange","change",null,i,o),e.push({event:i,listeners:t}))}var Fi=null,zi=null;function K0(e){Ld(e,0)}function Us(e){var t=Ur(e);if(re(t))return e}function Y0(e,t){if(e==="change")return t}var vd=!1;if(h){var Na;if(h){var Ma="oninput"in document;if(!Ma){var yd=document.createElement("div");yd.setAttribute("oninput","return;"),Ma=typeof yd.oninput=="function"}Na=Ma}else Na=!1;vd=Na&&(!document.documentMode||9<document.documentMode)}function xd(){Fi&&(Fi.detachEvent("onpropertychange",wd),zi=Fi=null)}function wd(e){if(e.propertyName==="value"&&Us(zi)){var t=[];gd(t,zi,e,$e(e)),Ei(K0,t)}}function X0(e,t,i){e==="focusin"?(xd(),Fi=t,zi=i,Fi.attachEvent("onpropertychange",wd)):e==="focusout"&&xd()}function Q0(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Us(zi)}function Z0(e,t){if(e==="click")return Us(t)}function J0(e,t){if(e==="input"||e==="change")return Us(t)}function $0(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var on=typeof Object.is=="function"?Object.is:$0;function _i(e,t){if(on(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var i=Object.keys(e),o=Object.keys(t);if(i.length!==o.length)return!1;for(o=0;o<i.length;o++){var c=i[o];if(!g.call(t,c)||!on(e[c],t[c]))return!1}return!0}function kd(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function bd(e,t){var i=kd(e);e=0;for(var o;i;){if(i.nodeType===3){if(o=e+i.textContent.length,e<=t&&o>=t)return{node:i,offset:t-e};e=o}e:{for(;i;){if(i.nextSibling){i=i.nextSibling;break e}i=i.parentNode}i=void 0}i=kd(i)}}function Sd(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Sd(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Cd(){for(var e=window,t=ne();t instanceof e.HTMLIFrameElement;){try{var i=typeof t.contentWindow.location.href=="string"}catch{i=!1}if(i)e=t.contentWindow;else break;t=ne(e.document)}return t}function Ra(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function ev(e){var t=Cd(),i=e.focusedElem,o=e.selectionRange;if(t!==i&&i&&i.ownerDocument&&Sd(i.ownerDocument.documentElement,i)){if(o!==null&&Ra(i)){if(t=o.start,e=o.end,e===void 0&&(e=t),"selectionStart"in i)i.selectionStart=t,i.selectionEnd=Math.min(e,i.value.length);else if(e=(t=i.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var c=i.textContent.length,p=Math.min(o.start,c);o=o.end===void 0?p:Math.min(o.end,c),!e.extend&&p>o&&(c=o,o=p,p=c),c=bd(i,p);var m=bd(i,o);c&&m&&(e.rangeCount!==1||e.anchorNode!==c.node||e.anchorOffset!==c.offset||e.focusNode!==m.node||e.focusOffset!==m.offset)&&(t=t.createRange(),t.setStart(c.node,c.offset),e.removeAllRanges(),p>o?(e.addRange(t),e.extend(m.node,m.offset)):(t.setEnd(m.node,m.offset),e.addRange(t)))}}for(t=[],e=i;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof i.focus=="function"&&i.focus(),i=0;i<t.length;i++)e=t[i],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var tv=h&&"documentMode"in document&&11>=document.documentMode,zr=null,Ia=null,Bi=null,Pa=!1;function jd(e,t,i){var o=i.window===i?i.document:i.nodeType===9?i:i.ownerDocument;Pa||zr==null||zr!==ne(o)||(o=zr,"selectionStart"in o&&Ra(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),Bi&&_i(Bi,o)||(Bi=o,o=Ks(Ia,"onSelect"),0<o.length&&(t=new Sa("onSelect","select",null,t,i),e.push({event:t,listeners:o}),t.target=zr)))}function qs(e,t){var i={};return i[e.toLowerCase()]=t.toLowerCase(),i["Webkit"+e]="webkit"+t,i["Moz"+e]="moz"+t,i}var _r={animationend:qs("Animation","AnimationEnd"),animationiteration:qs("Animation","AnimationIteration"),animationstart:qs("Animation","AnimationStart"),transitionend:qs("Transition","TransitionEnd")},La={},Ed={};h&&(Ed=document.createElement("div").style,"AnimationEvent"in window||(delete _r.animationend.animation,delete _r.animationiteration.animation,delete _r.animationstart.animation),"TransitionEvent"in window||delete _r.transitionend.transition);function Ws(e){if(La[e])return La[e];if(!_r[e])return e;var t=_r[e],i;for(i in t)if(t.hasOwnProperty(i)&&i in Ed)return La[e]=t[i];return e}var Ad=Ws("animationend"),Td=Ws("animationiteration"),Nd=Ws("animationstart"),Md=Ws("transitionend"),Rd=new Map,Id="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Qn(e,t){Rd.set(e,t),u(t,[e])}for(var Oa=0;Oa<Id.length;Oa++){var Da=Id[Oa],nv=Da.toLowerCase(),rv=Da[0].toUpperCase()+Da.slice(1);Qn(nv,"on"+rv)}Qn(Ad,"onAnimationEnd"),Qn(Td,"onAnimationIteration"),Qn(Nd,"onAnimationStart"),Qn("dblclick","onDoubleClick"),Qn("focusin","onFocus"),Qn("focusout","onBlur"),Qn(Md,"onTransitionEnd"),f("onMouseEnter",["mouseout","mouseover"]),f("onMouseLeave",["mouseout","mouseover"]),f("onPointerEnter",["pointerout","pointerover"]),f("onPointerLeave",["pointerout","pointerover"]),u("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),u("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),u("onBeforeInput",["compositionend","keypress","textInput","paste"]),u("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),u("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),u("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Gi="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),iv=new Set("cancel close invalid load scroll toggle".split(" ").concat(Gi));function Pd(e,t,i){var o=e.type||"unknown-event";e.currentTarget=i,n0(o,t,void 0,e),e.currentTarget=null}function Ld(e,t){t=(t&4)!==0;for(var i=0;i<e.length;i++){var o=e[i],c=o.event;o=o.listeners;e:{var p=void 0;if(t)for(var m=o.length-1;0<=m;m--){var k=o[m],j=k.instance,z=k.currentTarget;if(k=k.listener,j!==p&&c.isPropagationStopped())break e;Pd(c,k,z),p=j}else for(m=0;m<o.length;m++){if(k=o[m],j=k.instance,z=k.currentTarget,k=k.listener,j!==p&&c.isPropagationStopped())break e;Pd(c,k,z),p=j}}}if(Ns)throw e=pa,Ns=!1,pa=null,e}function et(e,t){var i=t[qa];i===void 0&&(i=t[qa]=new Set);var o=e+"__bubble";i.has(o)||(Od(t,e,2,!1),i.add(o))}function Va(e,t,i){var o=0;t&&(o|=4),Od(i,e,o,t)}var Hs="_reactListening"+Math.random().toString(36).slice(2);function Ui(e){if(!e[Hs]){e[Hs]=!0,a.forEach(function(i){i!=="selectionchange"&&(iv.has(i)||Va(i,!1,e),Va(i,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Hs]||(t[Hs]=!0,Va("selectionchange",!1,t))}}function Od(e,t,i,o){switch(id(t)){case 1:var c=y0;break;case 4:c=x0;break;default:c=wa}i=c.bind(null,t,i,e),c=void 0,!Ai||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(c=!0),o?c!==void 0?e.addEventListener(t,i,{capture:!0,passive:c}):e.addEventListener(t,i,!0):c!==void 0?e.addEventListener(t,i,{passive:c}):e.addEventListener(t,i,!1)}function Fa(e,t,i,o,c){var p=o;if((t&1)===0&&(t&2)===0&&o!==null)e:for(;;){if(o===null)return;var m=o.tag;if(m===3||m===4){var k=o.stateNode.containerInfo;if(k===c||k.nodeType===8&&k.parentNode===c)break;if(m===4)for(m=o.return;m!==null;){var j=m.tag;if((j===3||j===4)&&(j=m.stateNode.containerInfo,j===c||j.nodeType===8&&j.parentNode===c))return;m=m.return}for(;k!==null;){if(m=hr(k),m===null)return;if(j=m.tag,j===5||j===6){o=p=m;continue e}k=k.parentNode}}o=o.return}Ei(function(){var z=p,ee=$e(i),se=[];e:{var $=Rd.get(e);if($!==void 0){var ye=Sa,Se=e;switch(e){case"keypress":if(_s(i)===0)break e;case"keydown":case"keyup":ye=L0;break;case"focusin":Se="focus",ye=Ea;break;case"focusout":Se="blur",ye=Ea;break;case"beforeblur":case"afterblur":ye=Ea;break;case"click":if(i.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ye=ad;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ye=b0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ye=V0;break;case Ad:case Td:case Nd:ye=j0;break;case Md:ye=z0;break;case"scroll":ye=w0;break;case"wheel":ye=B0;break;case"copy":case"cut":case"paste":ye=A0;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ye=cd}var Ce=(t&4)!==0,ct=!Ce&&e==="scroll",L=Ce?$!==null?$+"Capture":null:$;Ce=[];for(var N=z,V;N!==null;){V=N;var ce=V.stateNode;if(V.tag===5&&ce!==null&&(V=ce,L!==null&&(ce=mn(N,L),ce!=null&&Ce.push(qi(N,ce,V)))),ct)break;N=N.return}0<Ce.length&&($=new ye($,Se,null,i,ee),se.push({event:$,listeners:Ce}))}}if((t&7)===0){e:{if($=e==="mouseover"||e==="pointerover",ye=e==="mouseout"||e==="pointerout",$&&i!==De&&(Se=i.relatedTarget||i.fromElement)&&(hr(Se)||Se[Nn]))break e;if((ye||$)&&($=ee.window===ee?ee:($=ee.ownerDocument)?$.defaultView||$.parentWindow:window,ye?(Se=i.relatedTarget||i.toElement,ye=z,Se=Se?hr(Se):null,Se!==null&&(ct=pr(Se),Se!==ct||Se.tag!==5&&Se.tag!==6)&&(Se=null)):(ye=null,Se=z),ye!==Se)){if(Ce=ad,ce="onMouseLeave",L="onMouseEnter",N="mouse",(e==="pointerout"||e==="pointerover")&&(Ce=cd,ce="onPointerLeave",L="onPointerEnter",N="pointer"),ct=ye==null?$:Ur(ye),V=Se==null?$:Ur(Se),$=new Ce(ce,N+"leave",ye,i,ee),$.target=ct,$.relatedTarget=V,ce=null,hr(ee)===z&&(Ce=new Ce(L,N+"enter",Se,i,ee),Ce.target=V,Ce.relatedTarget=ct,ce=Ce),ct=ce,ye&&Se)t:{for(Ce=ye,L=Se,N=0,V=Ce;V;V=Br(V))N++;for(V=0,ce=L;ce;ce=Br(ce))V++;for(;0<N-V;)Ce=Br(Ce),N--;for(;0<V-N;)L=Br(L),V--;for(;N--;){if(Ce===L||L!==null&&Ce===L.alternate)break t;Ce=Br(Ce),L=Br(L)}Ce=null}else Ce=null;ye!==null&&Dd(se,$,ye,Ce,!1),Se!==null&&ct!==null&&Dd(se,ct,Se,Ce,!0)}}e:{if($=z?Ur(z):window,ye=$.nodeName&&$.nodeName.toLowerCase(),ye==="select"||ye==="input"&&$.type==="file")var Ae=Y0;else if(md($))if(vd)Ae=J0;else{Ae=Q0;var Me=X0}else(ye=$.nodeName)&&ye.toLowerCase()==="input"&&($.type==="checkbox"||$.type==="radio")&&(Ae=Z0);if(Ae&&(Ae=Ae(e,z))){gd(se,Ae,i,ee);break e}Me&&Me(e,$,z),e==="focusout"&&(Me=$._wrapperState)&&Me.controlled&&$.type==="number"&&Ke($,"number",$.value)}switch(Me=z?Ur(z):window,e){case"focusin":(md(Me)||Me.contentEditable==="true")&&(zr=Me,Ia=z,Bi=null);break;case"focusout":Bi=Ia=zr=null;break;case"mousedown":Pa=!0;break;case"contextmenu":case"mouseup":case"dragend":Pa=!1,jd(se,i,ee);break;case"selectionchange":if(tv)break;case"keydown":case"keyup":jd(se,i,ee)}var Re;if(Ta)e:{switch(e){case"compositionstart":var Le="onCompositionStart";break e;case"compositionend":Le="onCompositionEnd";break e;case"compositionupdate":Le="onCompositionUpdate";break e}Le=void 0}else Fr?pd(e,i)&&(Le="onCompositionEnd"):e==="keydown"&&i.keyCode===229&&(Le="onCompositionStart");Le&&(ud&&i.locale!=="ko"&&(Fr||Le!=="onCompositionStart"?Le==="onCompositionEnd"&&Fr&&(Re=sd()):(Xn=ee,ba="value"in Xn?Xn.value:Xn.textContent,Fr=!0)),Me=Ks(z,Le),0<Me.length&&(Le=new ld(Le,e,null,i,ee),se.push({event:Le,listeners:Me}),Re?Le.data=Re:(Re=hd(i),Re!==null&&(Le.data=Re)))),(Re=U0?q0(e,i):W0(e,i))&&(z=Ks(z,"onBeforeInput"),0<z.length&&(ee=new ld("onBeforeInput","beforeinput",null,i,ee),se.push({event:ee,listeners:z}),ee.data=Re))}Ld(se,t)})}function qi(e,t,i){return{instance:e,listener:t,currentTarget:i}}function Ks(e,t){for(var i=t+"Capture",o=[];e!==null;){var c=e,p=c.stateNode;c.tag===5&&p!==null&&(c=p,p=mn(e,i),p!=null&&o.unshift(qi(e,p,c)),p=mn(e,t),p!=null&&o.push(qi(e,p,c))),e=e.return}return o}function Br(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Dd(e,t,i,o,c){for(var p=t._reactName,m=[];i!==null&&i!==o;){var k=i,j=k.alternate,z=k.stateNode;if(j!==null&&j===o)break;k.tag===5&&z!==null&&(k=z,c?(j=mn(i,p),j!=null&&m.unshift(qi(i,j,k))):c||(j=mn(i,p),j!=null&&m.push(qi(i,j,k)))),i=i.return}m.length!==0&&e.push({event:t,listeners:m})}var sv=/\r\n?/g,ov=/\u0000|\uFFFD/g;function Vd(e){return(typeof e=="string"?e:""+e).replace(sv,`
`).replace(ov,"")}function Ys(e,t,i){if(t=Vd(t),Vd(e)!==t&&i)throw Error(s(425))}function Xs(){}var za=null,_a=null;function Ba(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Ga=typeof setTimeout=="function"?setTimeout:void 0,av=typeof clearTimeout=="function"?clearTimeout:void 0,Fd=typeof Promise=="function"?Promise:void 0,lv=typeof queueMicrotask=="function"?queueMicrotask:typeof Fd<"u"?function(e){return Fd.resolve(null).then(e).catch(cv)}:Ga;function cv(e){setTimeout(function(){throw e})}function Ua(e,t){var i=t,o=0;do{var c=i.nextSibling;if(e.removeChild(i),c&&c.nodeType===8)if(i=c.data,i==="/$"){if(o===0){e.removeChild(c),Li(t);return}o--}else i!=="$"&&i!=="$?"&&i!=="$!"||o++;i=c}while(i);Li(t)}function Zn(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function zd(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var i=e.data;if(i==="$"||i==="$!"||i==="$?"){if(t===0)return e;t--}else i==="/$"&&t++}e=e.previousSibling}return null}var Gr=Math.random().toString(36).slice(2),yn="__reactFiber$"+Gr,Wi="__reactProps$"+Gr,Nn="__reactContainer$"+Gr,qa="__reactEvents$"+Gr,uv="__reactListeners$"+Gr,dv="__reactHandles$"+Gr;function hr(e){var t=e[yn];if(t)return t;for(var i=e.parentNode;i;){if(t=i[Nn]||i[yn]){if(i=t.alternate,t.child!==null||i!==null&&i.child!==null)for(e=zd(e);e!==null;){if(i=e[yn])return i;e=zd(e)}return t}e=i,i=e.parentNode}return null}function Hi(e){return e=e[yn]||e[Nn],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Ur(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(s(33))}function Qs(e){return e[Wi]||null}var Wa=[],qr=-1;function Jn(e){return{current:e}}function tt(e){0>qr||(e.current=Wa[qr],Wa[qr]=null,qr--)}function Je(e,t){qr++,Wa[qr]=e.current,e.current=t}var $n={},St=Jn($n),It=Jn(!1),mr=$n;function Wr(e,t){var i=e.type.contextTypes;if(!i)return $n;var o=e.stateNode;if(o&&o.__reactInternalMemoizedUnmaskedChildContext===t)return o.__reactInternalMemoizedMaskedChildContext;var c={},p;for(p in i)c[p]=t[p];return o&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=c),c}function Pt(e){return e=e.childContextTypes,e!=null}function Zs(){tt(It),tt(St)}function _d(e,t,i){if(St.current!==$n)throw Error(s(168));Je(St,t),Je(It,i)}function Bd(e,t,i){var o=e.stateNode;if(t=t.childContextTypes,typeof o.getChildContext!="function")return i;o=o.getChildContext();for(var c in o)if(!(c in t))throw Error(s(108,Q(e)||"Unknown",c));return R({},i,o)}function Js(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||$n,mr=St.current,Je(St,e),Je(It,It.current),!0}function Gd(e,t,i){var o=e.stateNode;if(!o)throw Error(s(169));i?(e=Bd(e,t,mr),o.__reactInternalMemoizedMergedChildContext=e,tt(It),tt(St),Je(St,e)):tt(It),Je(It,i)}var Mn=null,$s=!1,Ha=!1;function Ud(e){Mn===null?Mn=[e]:Mn.push(e)}function fv(e){$s=!0,Ud(e)}function er(){if(!Ha&&Mn!==null){Ha=!0;var e=0,t=Ye;try{var i=Mn;for(Ye=1;e<i.length;e++){var o=i[e];do o=o(!0);while(o!==null)}Mn=null,$s=!1}catch(c){throw Mn!==null&&(Mn=Mn.slice(e+1)),Wu(ha,er),c}finally{Ye=t,Ha=!1}}return null}var Hr=[],Kr=0,eo=null,to=0,Kt=[],Yt=0,gr=null,Rn=1,In="";function vr(e,t){Hr[Kr++]=to,Hr[Kr++]=eo,eo=e,to=t}function qd(e,t,i){Kt[Yt++]=Rn,Kt[Yt++]=In,Kt[Yt++]=gr,gr=e;var o=Rn;e=In;var c=32-sn(o)-1;o&=~(1<<c),i+=1;var p=32-sn(t)+c;if(30<p){var m=c-c%5;p=(o&(1<<m)-1).toString(32),o>>=m,c-=m,Rn=1<<32-sn(t)+c|i<<c|o,In=p+e}else Rn=1<<p|i<<c|o,In=e}function Ka(e){e.return!==null&&(vr(e,1),qd(e,1,0))}function Ya(e){for(;e===eo;)eo=Hr[--Kr],Hr[Kr]=null,to=Hr[--Kr],Hr[Kr]=null;for(;e===gr;)gr=Kt[--Yt],Kt[Yt]=null,In=Kt[--Yt],Kt[Yt]=null,Rn=Kt[--Yt],Kt[Yt]=null}var _t=null,Bt=null,nt=!1,an=null;function Wd(e,t){var i=Jt(5,null,null,0);i.elementType="DELETED",i.stateNode=t,i.return=e,t=e.deletions,t===null?(e.deletions=[i],e.flags|=16):t.push(i)}function Hd(e,t){switch(e.tag){case 5:var i=e.type;return t=t.nodeType!==1||i.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,_t=e,Bt=Zn(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,_t=e,Bt=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(i=gr!==null?{id:Rn,overflow:In}:null,e.memoizedState={dehydrated:t,treeContext:i,retryLane:1073741824},i=Jt(18,null,null,0),i.stateNode=t,i.return=e,e.child=i,_t=e,Bt=null,!0):!1;default:return!1}}function Xa(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Qa(e){if(nt){var t=Bt;if(t){var i=t;if(!Hd(e,t)){if(Xa(e))throw Error(s(418));t=Zn(i.nextSibling);var o=_t;t&&Hd(e,t)?Wd(o,i):(e.flags=e.flags&-4097|2,nt=!1,_t=e)}}else{if(Xa(e))throw Error(s(418));e.flags=e.flags&-4097|2,nt=!1,_t=e}}}function Kd(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;_t=e}function no(e){if(e!==_t)return!1;if(!nt)return Kd(e),nt=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!Ba(e.type,e.memoizedProps)),t&&(t=Bt)){if(Xa(e))throw Yd(),Error(s(418));for(;t;)Wd(e,t),t=Zn(t.nextSibling)}if(Kd(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var i=e.data;if(i==="/$"){if(t===0){Bt=Zn(e.nextSibling);break e}t--}else i!=="$"&&i!=="$!"&&i!=="$?"||t++}e=e.nextSibling}Bt=null}}else Bt=_t?Zn(e.stateNode.nextSibling):null;return!0}function Yd(){for(var e=Bt;e;)e=Zn(e.nextSibling)}function Yr(){Bt=_t=null,nt=!1}function Za(e){an===null?an=[e]:an.push(e)}var pv=q.ReactCurrentBatchConfig;function Ki(e,t,i){if(e=i.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(i._owner){if(i=i._owner,i){if(i.tag!==1)throw Error(s(309));var o=i.stateNode}if(!o)throw Error(s(147,e));var c=o,p=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===p?t.ref:(t=function(m){var k=c.refs;m===null?delete k[p]:k[p]=m},t._stringRef=p,t)}if(typeof e!="string")throw Error(s(284));if(!i._owner)throw Error(s(290,e))}return e}function ro(e,t){throw e=Object.prototype.toString.call(t),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function Xd(e){var t=e._init;return t(e._payload)}function Qd(e){function t(L,N){if(e){var V=L.deletions;V===null?(L.deletions=[N],L.flags|=16):V.push(N)}}function i(L,N){if(!e)return null;for(;N!==null;)t(L,N),N=N.sibling;return null}function o(L,N){for(L=new Map;N!==null;)N.key!==null?L.set(N.key,N):L.set(N.index,N),N=N.sibling;return L}function c(L,N){return L=lr(L,N),L.index=0,L.sibling=null,L}function p(L,N,V){return L.index=V,e?(V=L.alternate,V!==null?(V=V.index,V<N?(L.flags|=2,N):V):(L.flags|=2,N)):(L.flags|=1048576,N)}function m(L){return e&&L.alternate===null&&(L.flags|=2),L}function k(L,N,V,ce){return N===null||N.tag!==6?(N=Gl(V,L.mode,ce),N.return=L,N):(N=c(N,V),N.return=L,N)}function j(L,N,V,ce){var Ae=V.type;return Ae===D?ee(L,N,V.props.children,ce,V.key):N!==null&&(N.elementType===Ae||typeof Ae=="object"&&Ae!==null&&Ae.$$typeof===Te&&Xd(Ae)===N.type)?(ce=c(N,V.props),ce.ref=Ki(L,N,V),ce.return=L,ce):(ce=To(V.type,V.key,V.props,null,L.mode,ce),ce.ref=Ki(L,N,V),ce.return=L,ce)}function z(L,N,V,ce){return N===null||N.tag!==4||N.stateNode.containerInfo!==V.containerInfo||N.stateNode.implementation!==V.implementation?(N=Ul(V,L.mode,ce),N.return=L,N):(N=c(N,V.children||[]),N.return=L,N)}function ee(L,N,V,ce,Ae){return N===null||N.tag!==7?(N=jr(V,L.mode,ce,Ae),N.return=L,N):(N=c(N,V),N.return=L,N)}function se(L,N,V){if(typeof N=="string"&&N!==""||typeof N=="number")return N=Gl(""+N,L.mode,V),N.return=L,N;if(typeof N=="object"&&N!==null){switch(N.$$typeof){case ie:return V=To(N.type,N.key,N.props,null,L.mode,V),V.ref=Ki(L,null,N),V.return=L,V;case X:return N=Ul(N,L.mode,V),N.return=L,N;case Te:var ce=N._init;return se(L,ce(N._payload),V)}if(qe(N)||Y(N))return N=jr(N,L.mode,V,null),N.return=L,N;ro(L,N)}return null}function $(L,N,V,ce){var Ae=N!==null?N.key:null;if(typeof V=="string"&&V!==""||typeof V=="number")return Ae!==null?null:k(L,N,""+V,ce);if(typeof V=="object"&&V!==null){switch(V.$$typeof){case ie:return V.key===Ae?j(L,N,V,ce):null;case X:return V.key===Ae?z(L,N,V,ce):null;case Te:return Ae=V._init,$(L,N,Ae(V._payload),ce)}if(qe(V)||Y(V))return Ae!==null?null:ee(L,N,V,ce,null);ro(L,V)}return null}function ye(L,N,V,ce,Ae){if(typeof ce=="string"&&ce!==""||typeof ce=="number")return L=L.get(V)||null,k(N,L,""+ce,Ae);if(typeof ce=="object"&&ce!==null){switch(ce.$$typeof){case ie:return L=L.get(ce.key===null?V:ce.key)||null,j(N,L,ce,Ae);case X:return L=L.get(ce.key===null?V:ce.key)||null,z(N,L,ce,Ae);case Te:var Me=ce._init;return ye(L,N,V,Me(ce._payload),Ae)}if(qe(ce)||Y(ce))return L=L.get(V)||null,ee(N,L,ce,Ae,null);ro(N,ce)}return null}function Se(L,N,V,ce){for(var Ae=null,Me=null,Re=N,Le=N=0,vt=null;Re!==null&&Le<V.length;Le++){Re.index>Le?(vt=Re,Re=null):vt=Re.sibling;var We=$(L,Re,V[Le],ce);if(We===null){Re===null&&(Re=vt);break}e&&Re&&We.alternate===null&&t(L,Re),N=p(We,N,Le),Me===null?Ae=We:Me.sibling=We,Me=We,Re=vt}if(Le===V.length)return i(L,Re),nt&&vr(L,Le),Ae;if(Re===null){for(;Le<V.length;Le++)Re=se(L,V[Le],ce),Re!==null&&(N=p(Re,N,Le),Me===null?Ae=Re:Me.sibling=Re,Me=Re);return nt&&vr(L,Le),Ae}for(Re=o(L,Re);Le<V.length;Le++)vt=ye(Re,L,Le,V[Le],ce),vt!==null&&(e&&vt.alternate!==null&&Re.delete(vt.key===null?Le:vt.key),N=p(vt,N,Le),Me===null?Ae=vt:Me.sibling=vt,Me=vt);return e&&Re.forEach(function(cr){return t(L,cr)}),nt&&vr(L,Le),Ae}function Ce(L,N,V,ce){var Ae=Y(V);if(typeof Ae!="function")throw Error(s(150));if(V=Ae.call(V),V==null)throw Error(s(151));for(var Me=Ae=null,Re=N,Le=N=0,vt=null,We=V.next();Re!==null&&!We.done;Le++,We=V.next()){Re.index>Le?(vt=Re,Re=null):vt=Re.sibling;var cr=$(L,Re,We.value,ce);if(cr===null){Re===null&&(Re=vt);break}e&&Re&&cr.alternate===null&&t(L,Re),N=p(cr,N,Le),Me===null?Ae=cr:Me.sibling=cr,Me=cr,Re=vt}if(We.done)return i(L,Re),nt&&vr(L,Le),Ae;if(Re===null){for(;!We.done;Le++,We=V.next())We=se(L,We.value,ce),We!==null&&(N=p(We,N,Le),Me===null?Ae=We:Me.sibling=We,Me=We);return nt&&vr(L,Le),Ae}for(Re=o(L,Re);!We.done;Le++,We=V.next())We=ye(Re,L,Le,We.value,ce),We!==null&&(e&&We.alternate!==null&&Re.delete(We.key===null?Le:We.key),N=p(We,N,Le),Me===null?Ae=We:Me.sibling=We,Me=We);return e&&Re.forEach(function(Hv){return t(L,Hv)}),nt&&vr(L,Le),Ae}function ct(L,N,V,ce){if(typeof V=="object"&&V!==null&&V.type===D&&V.key===null&&(V=V.props.children),typeof V=="object"&&V!==null){switch(V.$$typeof){case ie:e:{for(var Ae=V.key,Me=N;Me!==null;){if(Me.key===Ae){if(Ae=V.type,Ae===D){if(Me.tag===7){i(L,Me.sibling),N=c(Me,V.props.children),N.return=L,L=N;break e}}else if(Me.elementType===Ae||typeof Ae=="object"&&Ae!==null&&Ae.$$typeof===Te&&Xd(Ae)===Me.type){i(L,Me.sibling),N=c(Me,V.props),N.ref=Ki(L,Me,V),N.return=L,L=N;break e}i(L,Me);break}else t(L,Me);Me=Me.sibling}V.type===D?(N=jr(V.props.children,L.mode,ce,V.key),N.return=L,L=N):(ce=To(V.type,V.key,V.props,null,L.mode,ce),ce.ref=Ki(L,N,V),ce.return=L,L=ce)}return m(L);case X:e:{for(Me=V.key;N!==null;){if(N.key===Me)if(N.tag===4&&N.stateNode.containerInfo===V.containerInfo&&N.stateNode.implementation===V.implementation){i(L,N.sibling),N=c(N,V.children||[]),N.return=L,L=N;break e}else{i(L,N);break}else t(L,N);N=N.sibling}N=Ul(V,L.mode,ce),N.return=L,L=N}return m(L);case Te:return Me=V._init,ct(L,N,Me(V._payload),ce)}if(qe(V))return Se(L,N,V,ce);if(Y(V))return Ce(L,N,V,ce);ro(L,V)}return typeof V=="string"&&V!==""||typeof V=="number"?(V=""+V,N!==null&&N.tag===6?(i(L,N.sibling),N=c(N,V),N.return=L,L=N):(i(L,N),N=Gl(V,L.mode,ce),N.return=L,L=N),m(L)):i(L,N)}return ct}var Xr=Qd(!0),Zd=Qd(!1),io=Jn(null),so=null,Qr=null,Ja=null;function $a(){Ja=Qr=so=null}function el(e){var t=io.current;tt(io),e._currentValue=t}function tl(e,t,i){for(;e!==null;){var o=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,o!==null&&(o.childLanes|=t)):o!==null&&(o.childLanes&t)!==t&&(o.childLanes|=t),e===i)break;e=e.return}}function Zr(e,t){so=e,Ja=Qr=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(Lt=!0),e.firstContext=null)}function Xt(e){var t=e._currentValue;if(Ja!==e)if(e={context:e,memoizedValue:t,next:null},Qr===null){if(so===null)throw Error(s(308));Qr=e,so.dependencies={lanes:0,firstContext:e}}else Qr=Qr.next=e;return t}var yr=null;function nl(e){yr===null?yr=[e]:yr.push(e)}function Jd(e,t,i,o){var c=t.interleaved;return c===null?(i.next=i,nl(t)):(i.next=c.next,c.next=i),t.interleaved=i,Pn(e,o)}function Pn(e,t){e.lanes|=t;var i=e.alternate;for(i!==null&&(i.lanes|=t),i=e,e=e.return;e!==null;)e.childLanes|=t,i=e.alternate,i!==null&&(i.childLanes|=t),i=e,e=e.return;return i.tag===3?i.stateNode:null}var tr=!1;function rl(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function $d(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Ln(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function nr(e,t,i){var o=e.updateQueue;if(o===null)return null;if(o=o.shared,(Ue&2)!==0){var c=o.pending;return c===null?t.next=t:(t.next=c.next,c.next=t),o.pending=t,Pn(e,i)}return c=o.interleaved,c===null?(t.next=t,nl(o)):(t.next=c.next,c.next=t),o.interleaved=t,Pn(e,i)}function oo(e,t,i){if(t=t.updateQueue,t!==null&&(t=t.shared,(i&4194240)!==0)){var o=t.lanes;o&=e.pendingLanes,i|=o,t.lanes=i,va(e,i)}}function ef(e,t){var i=e.updateQueue,o=e.alternate;if(o!==null&&(o=o.updateQueue,i===o)){var c=null,p=null;if(i=i.firstBaseUpdate,i!==null){do{var m={eventTime:i.eventTime,lane:i.lane,tag:i.tag,payload:i.payload,callback:i.callback,next:null};p===null?c=p=m:p=p.next=m,i=i.next}while(i!==null);p===null?c=p=t:p=p.next=t}else c=p=t;i={baseState:o.baseState,firstBaseUpdate:c,lastBaseUpdate:p,shared:o.shared,effects:o.effects},e.updateQueue=i;return}e=i.lastBaseUpdate,e===null?i.firstBaseUpdate=t:e.next=t,i.lastBaseUpdate=t}function ao(e,t,i,o){var c=e.updateQueue;tr=!1;var p=c.firstBaseUpdate,m=c.lastBaseUpdate,k=c.shared.pending;if(k!==null){c.shared.pending=null;var j=k,z=j.next;j.next=null,m===null?p=z:m.next=z,m=j;var ee=e.alternate;ee!==null&&(ee=ee.updateQueue,k=ee.lastBaseUpdate,k!==m&&(k===null?ee.firstBaseUpdate=z:k.next=z,ee.lastBaseUpdate=j))}if(p!==null){var se=c.baseState;m=0,ee=z=j=null,k=p;do{var $=k.lane,ye=k.eventTime;if((o&$)===$){ee!==null&&(ee=ee.next={eventTime:ye,lane:0,tag:k.tag,payload:k.payload,callback:k.callback,next:null});e:{var Se=e,Ce=k;switch($=t,ye=i,Ce.tag){case 1:if(Se=Ce.payload,typeof Se=="function"){se=Se.call(ye,se,$);break e}se=Se;break e;case 3:Se.flags=Se.flags&-65537|128;case 0:if(Se=Ce.payload,$=typeof Se=="function"?Se.call(ye,se,$):Se,$==null)break e;se=R({},se,$);break e;case 2:tr=!0}}k.callback!==null&&k.lane!==0&&(e.flags|=64,$=c.effects,$===null?c.effects=[k]:$.push(k))}else ye={eventTime:ye,lane:$,tag:k.tag,payload:k.payload,callback:k.callback,next:null},ee===null?(z=ee=ye,j=se):ee=ee.next=ye,m|=$;if(k=k.next,k===null){if(k=c.shared.pending,k===null)break;$=k,k=$.next,$.next=null,c.lastBaseUpdate=$,c.shared.pending=null}}while(!0);if(ee===null&&(j=se),c.baseState=j,c.firstBaseUpdate=z,c.lastBaseUpdate=ee,t=c.shared.interleaved,t!==null){c=t;do m|=c.lane,c=c.next;while(c!==t)}else p===null&&(c.shared.lanes=0);kr|=m,e.lanes=m,e.memoizedState=se}}function tf(e,t,i){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var o=e[t],c=o.callback;if(c!==null){if(o.callback=null,o=i,typeof c!="function")throw Error(s(191,c));c.call(o)}}}var Yi={},xn=Jn(Yi),Xi=Jn(Yi),Qi=Jn(Yi);function xr(e){if(e===Yi)throw Error(s(174));return e}function il(e,t){switch(Je(Qi,t),Je(Xi,e),Je(xn,Yi),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:Oe(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=Oe(t,e)}tt(xn),Je(xn,t)}function Jr(){tt(xn),tt(Xi),tt(Qi)}function nf(e){xr(Qi.current);var t=xr(xn.current),i=Oe(t,e.type);t!==i&&(Je(Xi,e),Je(xn,i))}function sl(e){Xi.current===e&&(tt(xn),tt(Xi))}var rt=Jn(0);function lo(e){for(var t=e;t!==null;){if(t.tag===13){var i=t.memoizedState;if(i!==null&&(i=i.dehydrated,i===null||i.data==="$?"||i.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var ol=[];function al(){for(var e=0;e<ol.length;e++)ol[e]._workInProgressVersionPrimary=null;ol.length=0}var co=q.ReactCurrentDispatcher,ll=q.ReactCurrentBatchConfig,wr=0,it=null,ft=null,mt=null,uo=!1,Zi=!1,Ji=0,hv=0;function Ct(){throw Error(s(321))}function cl(e,t){if(t===null)return!1;for(var i=0;i<t.length&&i<e.length;i++)if(!on(e[i],t[i]))return!1;return!0}function ul(e,t,i,o,c,p){if(wr=p,it=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,co.current=e===null||e.memoizedState===null?yv:xv,e=i(o,c),Zi){p=0;do{if(Zi=!1,Ji=0,25<=p)throw Error(s(301));p+=1,mt=ft=null,t.updateQueue=null,co.current=wv,e=i(o,c)}while(Zi)}if(co.current=ho,t=ft!==null&&ft.next!==null,wr=0,mt=ft=it=null,uo=!1,t)throw Error(s(300));return e}function dl(){var e=Ji!==0;return Ji=0,e}function wn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return mt===null?it.memoizedState=mt=e:mt=mt.next=e,mt}function Qt(){if(ft===null){var e=it.alternate;e=e!==null?e.memoizedState:null}else e=ft.next;var t=mt===null?it.memoizedState:mt.next;if(t!==null)mt=t,ft=e;else{if(e===null)throw Error(s(310));ft=e,e={memoizedState:ft.memoizedState,baseState:ft.baseState,baseQueue:ft.baseQueue,queue:ft.queue,next:null},mt===null?it.memoizedState=mt=e:mt=mt.next=e}return mt}function $i(e,t){return typeof t=="function"?t(e):t}function fl(e){var t=Qt(),i=t.queue;if(i===null)throw Error(s(311));i.lastRenderedReducer=e;var o=ft,c=o.baseQueue,p=i.pending;if(p!==null){if(c!==null){var m=c.next;c.next=p.next,p.next=m}o.baseQueue=c=p,i.pending=null}if(c!==null){p=c.next,o=o.baseState;var k=m=null,j=null,z=p;do{var ee=z.lane;if((wr&ee)===ee)j!==null&&(j=j.next={lane:0,action:z.action,hasEagerState:z.hasEagerState,eagerState:z.eagerState,next:null}),o=z.hasEagerState?z.eagerState:e(o,z.action);else{var se={lane:ee,action:z.action,hasEagerState:z.hasEagerState,eagerState:z.eagerState,next:null};j===null?(k=j=se,m=o):j=j.next=se,it.lanes|=ee,kr|=ee}z=z.next}while(z!==null&&z!==p);j===null?m=o:j.next=k,on(o,t.memoizedState)||(Lt=!0),t.memoizedState=o,t.baseState=m,t.baseQueue=j,i.lastRenderedState=o}if(e=i.interleaved,e!==null){c=e;do p=c.lane,it.lanes|=p,kr|=p,c=c.next;while(c!==e)}else c===null&&(i.lanes=0);return[t.memoizedState,i.dispatch]}function pl(e){var t=Qt(),i=t.queue;if(i===null)throw Error(s(311));i.lastRenderedReducer=e;var o=i.dispatch,c=i.pending,p=t.memoizedState;if(c!==null){i.pending=null;var m=c=c.next;do p=e(p,m.action),m=m.next;while(m!==c);on(p,t.memoizedState)||(Lt=!0),t.memoizedState=p,t.baseQueue===null&&(t.baseState=p),i.lastRenderedState=p}return[p,o]}function rf(){}function sf(e,t){var i=it,o=Qt(),c=t(),p=!on(o.memoizedState,c);if(p&&(o.memoizedState=c,Lt=!0),o=o.queue,hl(lf.bind(null,i,o,e),[e]),o.getSnapshot!==t||p||mt!==null&&mt.memoizedState.tag&1){if(i.flags|=2048,es(9,af.bind(null,i,o,c,t),void 0,null),gt===null)throw Error(s(349));(wr&30)!==0||of(i,t,c)}return c}function of(e,t,i){e.flags|=16384,e={getSnapshot:t,value:i},t=it.updateQueue,t===null?(t={lastEffect:null,stores:null},it.updateQueue=t,t.stores=[e]):(i=t.stores,i===null?t.stores=[e]:i.push(e))}function af(e,t,i,o){t.value=i,t.getSnapshot=o,cf(t)&&uf(e)}function lf(e,t,i){return i(function(){cf(t)&&uf(e)})}function cf(e){var t=e.getSnapshot;e=e.value;try{var i=t();return!on(e,i)}catch{return!0}}function uf(e){var t=Pn(e,1);t!==null&&dn(t,e,1,-1)}function df(e){var t=wn();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:$i,lastRenderedState:e},t.queue=e,e=e.dispatch=vv.bind(null,it,e),[t.memoizedState,e]}function es(e,t,i,o){return e={tag:e,create:t,destroy:i,deps:o,next:null},t=it.updateQueue,t===null?(t={lastEffect:null,stores:null},it.updateQueue=t,t.lastEffect=e.next=e):(i=t.lastEffect,i===null?t.lastEffect=e.next=e:(o=i.next,i.next=e,e.next=o,t.lastEffect=e)),e}function ff(){return Qt().memoizedState}function fo(e,t,i,o){var c=wn();it.flags|=e,c.memoizedState=es(1|t,i,void 0,o===void 0?null:o)}function po(e,t,i,o){var c=Qt();o=o===void 0?null:o;var p=void 0;if(ft!==null){var m=ft.memoizedState;if(p=m.destroy,o!==null&&cl(o,m.deps)){c.memoizedState=es(t,i,p,o);return}}it.flags|=e,c.memoizedState=es(1|t,i,p,o)}function pf(e,t){return fo(8390656,8,e,t)}function hl(e,t){return po(2048,8,e,t)}function hf(e,t){return po(4,2,e,t)}function mf(e,t){return po(4,4,e,t)}function gf(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function vf(e,t,i){return i=i!=null?i.concat([e]):null,po(4,4,gf.bind(null,t,e),i)}function ml(){}function yf(e,t){var i=Qt();t=t===void 0?null:t;var o=i.memoizedState;return o!==null&&t!==null&&cl(t,o[1])?o[0]:(i.memoizedState=[e,t],e)}function xf(e,t){var i=Qt();t=t===void 0?null:t;var o=i.memoizedState;return o!==null&&t!==null&&cl(t,o[1])?o[0]:(e=e(),i.memoizedState=[e,t],e)}function wf(e,t,i){return(wr&21)===0?(e.baseState&&(e.baseState=!1,Lt=!0),e.memoizedState=i):(on(i,t)||(i=Xu(),it.lanes|=i,kr|=i,e.baseState=!0),t)}function mv(e,t){var i=Ye;Ye=i!==0&&4>i?i:4,e(!0);var o=ll.transition;ll.transition={};try{e(!1),t()}finally{Ye=i,ll.transition=o}}function kf(){return Qt().memoizedState}function gv(e,t,i){var o=or(e);if(i={lane:o,action:i,hasEagerState:!1,eagerState:null,next:null},bf(e))Sf(t,i);else if(i=Jd(e,t,i,o),i!==null){var c=Mt();dn(i,e,o,c),Cf(i,t,o)}}function vv(e,t,i){var o=or(e),c={lane:o,action:i,hasEagerState:!1,eagerState:null,next:null};if(bf(e))Sf(t,c);else{var p=e.alternate;if(e.lanes===0&&(p===null||p.lanes===0)&&(p=t.lastRenderedReducer,p!==null))try{var m=t.lastRenderedState,k=p(m,i);if(c.hasEagerState=!0,c.eagerState=k,on(k,m)){var j=t.interleaved;j===null?(c.next=c,nl(t)):(c.next=j.next,j.next=c),t.interleaved=c;return}}catch{}finally{}i=Jd(e,t,c,o),i!==null&&(c=Mt(),dn(i,e,o,c),Cf(i,t,o))}}function bf(e){var t=e.alternate;return e===it||t!==null&&t===it}function Sf(e,t){Zi=uo=!0;var i=e.pending;i===null?t.next=t:(t.next=i.next,i.next=t),e.pending=t}function Cf(e,t,i){if((i&4194240)!==0){var o=t.lanes;o&=e.pendingLanes,i|=o,t.lanes=i,va(e,i)}}var ho={readContext:Xt,useCallback:Ct,useContext:Ct,useEffect:Ct,useImperativeHandle:Ct,useInsertionEffect:Ct,useLayoutEffect:Ct,useMemo:Ct,useReducer:Ct,useRef:Ct,useState:Ct,useDebugValue:Ct,useDeferredValue:Ct,useTransition:Ct,useMutableSource:Ct,useSyncExternalStore:Ct,useId:Ct,unstable_isNewReconciler:!1},yv={readContext:Xt,useCallback:function(e,t){return wn().memoizedState=[e,t===void 0?null:t],e},useContext:Xt,useEffect:pf,useImperativeHandle:function(e,t,i){return i=i!=null?i.concat([e]):null,fo(4194308,4,gf.bind(null,t,e),i)},useLayoutEffect:function(e,t){return fo(4194308,4,e,t)},useInsertionEffect:function(e,t){return fo(4,2,e,t)},useMemo:function(e,t){var i=wn();return t=t===void 0?null:t,e=e(),i.memoizedState=[e,t],e},useReducer:function(e,t,i){var o=wn();return t=i!==void 0?i(t):t,o.memoizedState=o.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},o.queue=e,e=e.dispatch=gv.bind(null,it,e),[o.memoizedState,e]},useRef:function(e){var t=wn();return e={current:e},t.memoizedState=e},useState:df,useDebugValue:ml,useDeferredValue:function(e){return wn().memoizedState=e},useTransition:function(){var e=df(!1),t=e[0];return e=mv.bind(null,e[1]),wn().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,i){var o=it,c=wn();if(nt){if(i===void 0)throw Error(s(407));i=i()}else{if(i=t(),gt===null)throw Error(s(349));(wr&30)!==0||of(o,t,i)}c.memoizedState=i;var p={value:i,getSnapshot:t};return c.queue=p,pf(lf.bind(null,o,p,e),[e]),o.flags|=2048,es(9,af.bind(null,o,p,i,t),void 0,null),i},useId:function(){var e=wn(),t=gt.identifierPrefix;if(nt){var i=In,o=Rn;i=(o&~(1<<32-sn(o)-1)).toString(32)+i,t=":"+t+"R"+i,i=Ji++,0<i&&(t+="H"+i.toString(32)),t+=":"}else i=hv++,t=":"+t+"r"+i.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},xv={readContext:Xt,useCallback:yf,useContext:Xt,useEffect:hl,useImperativeHandle:vf,useInsertionEffect:hf,useLayoutEffect:mf,useMemo:xf,useReducer:fl,useRef:ff,useState:function(){return fl($i)},useDebugValue:ml,useDeferredValue:function(e){var t=Qt();return wf(t,ft.memoizedState,e)},useTransition:function(){var e=fl($i)[0],t=Qt().memoizedState;return[e,t]},useMutableSource:rf,useSyncExternalStore:sf,useId:kf,unstable_isNewReconciler:!1},wv={readContext:Xt,useCallback:yf,useContext:Xt,useEffect:hl,useImperativeHandle:vf,useInsertionEffect:hf,useLayoutEffect:mf,useMemo:xf,useReducer:pl,useRef:ff,useState:function(){return pl($i)},useDebugValue:ml,useDeferredValue:function(e){var t=Qt();return ft===null?t.memoizedState=e:wf(t,ft.memoizedState,e)},useTransition:function(){var e=pl($i)[0],t=Qt().memoizedState;return[e,t]},useMutableSource:rf,useSyncExternalStore:sf,useId:kf,unstable_isNewReconciler:!1};function ln(e,t){if(e&&e.defaultProps){t=R({},t),e=e.defaultProps;for(var i in e)t[i]===void 0&&(t[i]=e[i]);return t}return t}function gl(e,t,i,o){t=e.memoizedState,i=i(o,t),i=i==null?t:R({},t,i),e.memoizedState=i,e.lanes===0&&(e.updateQueue.baseState=i)}var mo={isMounted:function(e){return(e=e._reactInternals)?pr(e)===e:!1},enqueueSetState:function(e,t,i){e=e._reactInternals;var o=Mt(),c=or(e),p=Ln(o,c);p.payload=t,i!=null&&(p.callback=i),t=nr(e,p,c),t!==null&&(dn(t,e,c,o),oo(t,e,c))},enqueueReplaceState:function(e,t,i){e=e._reactInternals;var o=Mt(),c=or(e),p=Ln(o,c);p.tag=1,p.payload=t,i!=null&&(p.callback=i),t=nr(e,p,c),t!==null&&(dn(t,e,c,o),oo(t,e,c))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var i=Mt(),o=or(e),c=Ln(i,o);c.tag=2,t!=null&&(c.callback=t),t=nr(e,c,o),t!==null&&(dn(t,e,o,i),oo(t,e,o))}};function jf(e,t,i,o,c,p,m){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(o,p,m):t.prototype&&t.prototype.isPureReactComponent?!_i(i,o)||!_i(c,p):!0}function Ef(e,t,i){var o=!1,c=$n,p=t.contextType;return typeof p=="object"&&p!==null?p=Xt(p):(c=Pt(t)?mr:St.current,o=t.contextTypes,p=(o=o!=null)?Wr(e,c):$n),t=new t(i,p),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=mo,e.stateNode=t,t._reactInternals=e,o&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=c,e.__reactInternalMemoizedMaskedChildContext=p),t}function Af(e,t,i,o){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(i,o),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(i,o),t.state!==e&&mo.enqueueReplaceState(t,t.state,null)}function vl(e,t,i,o){var c=e.stateNode;c.props=i,c.state=e.memoizedState,c.refs={},rl(e);var p=t.contextType;typeof p=="object"&&p!==null?c.context=Xt(p):(p=Pt(t)?mr:St.current,c.context=Wr(e,p)),c.state=e.memoizedState,p=t.getDerivedStateFromProps,typeof p=="function"&&(gl(e,t,p,i),c.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(t=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),t!==c.state&&mo.enqueueReplaceState(c,c.state,null),ao(e,i,c,o),c.state=e.memoizedState),typeof c.componentDidMount=="function"&&(e.flags|=4194308)}function $r(e,t){try{var i="",o=t;do i+=Z(o),o=o.return;while(o);var c=i}catch(p){c=`
Error generating stack: `+p.message+`
`+p.stack}return{value:e,source:t,stack:c,digest:null}}function yl(e,t,i){return{value:e,source:null,stack:i??null,digest:t??null}}function xl(e,t){try{console.error(t.value)}catch(i){setTimeout(function(){throw i})}}var kv=typeof WeakMap=="function"?WeakMap:Map;function Tf(e,t,i){i=Ln(-1,i),i.tag=3,i.payload={element:null};var o=t.value;return i.callback=function(){bo||(bo=!0,Ll=o),xl(e,t)},i}function Nf(e,t,i){i=Ln(-1,i),i.tag=3;var o=e.type.getDerivedStateFromError;if(typeof o=="function"){var c=t.value;i.payload=function(){return o(c)},i.callback=function(){xl(e,t)}}var p=e.stateNode;return p!==null&&typeof p.componentDidCatch=="function"&&(i.callback=function(){xl(e,t),typeof o!="function"&&(ir===null?ir=new Set([this]):ir.add(this));var m=t.stack;this.componentDidCatch(t.value,{componentStack:m!==null?m:""})}),i}function Mf(e,t,i){var o=e.pingCache;if(o===null){o=e.pingCache=new kv;var c=new Set;o.set(t,c)}else c=o.get(t),c===void 0&&(c=new Set,o.set(t,c));c.has(i)||(c.add(i),e=Ov.bind(null,e,t,i),t.then(e,e))}function Rf(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function If(e,t,i,o,c){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,i.flags|=131072,i.flags&=-52805,i.tag===1&&(i.alternate===null?i.tag=17:(t=Ln(-1,1),t.tag=2,nr(i,t,1))),i.lanes|=1),e):(e.flags|=65536,e.lanes=c,e)}var bv=q.ReactCurrentOwner,Lt=!1;function Nt(e,t,i,o){t.child=e===null?Zd(t,null,i,o):Xr(t,e.child,i,o)}function Pf(e,t,i,o,c){i=i.render;var p=t.ref;return Zr(t,c),o=ul(e,t,i,o,p,c),i=dl(),e!==null&&!Lt?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~c,On(e,t,c)):(nt&&i&&Ka(t),t.flags|=1,Nt(e,t,o,c),t.child)}function Lf(e,t,i,o,c){if(e===null){var p=i.type;return typeof p=="function"&&!Bl(p)&&p.defaultProps===void 0&&i.compare===null&&i.defaultProps===void 0?(t.tag=15,t.type=p,Of(e,t,p,o,c)):(e=To(i.type,null,o,t,t.mode,c),e.ref=t.ref,e.return=t,t.child=e)}if(p=e.child,(e.lanes&c)===0){var m=p.memoizedProps;if(i=i.compare,i=i!==null?i:_i,i(m,o)&&e.ref===t.ref)return On(e,t,c)}return t.flags|=1,e=lr(p,o),e.ref=t.ref,e.return=t,t.child=e}function Of(e,t,i,o,c){if(e!==null){var p=e.memoizedProps;if(_i(p,o)&&e.ref===t.ref)if(Lt=!1,t.pendingProps=o=p,(e.lanes&c)!==0)(e.flags&131072)!==0&&(Lt=!0);else return t.lanes=e.lanes,On(e,t,c)}return wl(e,t,i,o,c)}function Df(e,t,i){var o=t.pendingProps,c=o.children,p=e!==null?e.memoizedState:null;if(o.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},Je(ti,Gt),Gt|=i;else{if((i&1073741824)===0)return e=p!==null?p.baseLanes|i:i,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,Je(ti,Gt),Gt|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},o=p!==null?p.baseLanes:i,Je(ti,Gt),Gt|=o}else p!==null?(o=p.baseLanes|i,t.memoizedState=null):o=i,Je(ti,Gt),Gt|=o;return Nt(e,t,c,i),t.child}function Vf(e,t){var i=t.ref;(e===null&&i!==null||e!==null&&e.ref!==i)&&(t.flags|=512,t.flags|=2097152)}function wl(e,t,i,o,c){var p=Pt(i)?mr:St.current;return p=Wr(t,p),Zr(t,c),i=ul(e,t,i,o,p,c),o=dl(),e!==null&&!Lt?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~c,On(e,t,c)):(nt&&o&&Ka(t),t.flags|=1,Nt(e,t,i,c),t.child)}function Ff(e,t,i,o,c){if(Pt(i)){var p=!0;Js(t)}else p=!1;if(Zr(t,c),t.stateNode===null)vo(e,t),Ef(t,i,o),vl(t,i,o,c),o=!0;else if(e===null){var m=t.stateNode,k=t.memoizedProps;m.props=k;var j=m.context,z=i.contextType;typeof z=="object"&&z!==null?z=Xt(z):(z=Pt(i)?mr:St.current,z=Wr(t,z));var ee=i.getDerivedStateFromProps,se=typeof ee=="function"||typeof m.getSnapshotBeforeUpdate=="function";se||typeof m.UNSAFE_componentWillReceiveProps!="function"&&typeof m.componentWillReceiveProps!="function"||(k!==o||j!==z)&&Af(t,m,o,z),tr=!1;var $=t.memoizedState;m.state=$,ao(t,o,m,c),j=t.memoizedState,k!==o||$!==j||It.current||tr?(typeof ee=="function"&&(gl(t,i,ee,o),j=t.memoizedState),(k=tr||jf(t,i,k,o,$,j,z))?(se||typeof m.UNSAFE_componentWillMount!="function"&&typeof m.componentWillMount!="function"||(typeof m.componentWillMount=="function"&&m.componentWillMount(),typeof m.UNSAFE_componentWillMount=="function"&&m.UNSAFE_componentWillMount()),typeof m.componentDidMount=="function"&&(t.flags|=4194308)):(typeof m.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=o,t.memoizedState=j),m.props=o,m.state=j,m.context=z,o=k):(typeof m.componentDidMount=="function"&&(t.flags|=4194308),o=!1)}else{m=t.stateNode,$d(e,t),k=t.memoizedProps,z=t.type===t.elementType?k:ln(t.type,k),m.props=z,se=t.pendingProps,$=m.context,j=i.contextType,typeof j=="object"&&j!==null?j=Xt(j):(j=Pt(i)?mr:St.current,j=Wr(t,j));var ye=i.getDerivedStateFromProps;(ee=typeof ye=="function"||typeof m.getSnapshotBeforeUpdate=="function")||typeof m.UNSAFE_componentWillReceiveProps!="function"&&typeof m.componentWillReceiveProps!="function"||(k!==se||$!==j)&&Af(t,m,o,j),tr=!1,$=t.memoizedState,m.state=$,ao(t,o,m,c);var Se=t.memoizedState;k!==se||$!==Se||It.current||tr?(typeof ye=="function"&&(gl(t,i,ye,o),Se=t.memoizedState),(z=tr||jf(t,i,z,o,$,Se,j)||!1)?(ee||typeof m.UNSAFE_componentWillUpdate!="function"&&typeof m.componentWillUpdate!="function"||(typeof m.componentWillUpdate=="function"&&m.componentWillUpdate(o,Se,j),typeof m.UNSAFE_componentWillUpdate=="function"&&m.UNSAFE_componentWillUpdate(o,Se,j)),typeof m.componentDidUpdate=="function"&&(t.flags|=4),typeof m.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof m.componentDidUpdate!="function"||k===e.memoizedProps&&$===e.memoizedState||(t.flags|=4),typeof m.getSnapshotBeforeUpdate!="function"||k===e.memoizedProps&&$===e.memoizedState||(t.flags|=1024),t.memoizedProps=o,t.memoizedState=Se),m.props=o,m.state=Se,m.context=j,o=z):(typeof m.componentDidUpdate!="function"||k===e.memoizedProps&&$===e.memoizedState||(t.flags|=4),typeof m.getSnapshotBeforeUpdate!="function"||k===e.memoizedProps&&$===e.memoizedState||(t.flags|=1024),o=!1)}return kl(e,t,i,o,p,c)}function kl(e,t,i,o,c,p){Vf(e,t);var m=(t.flags&128)!==0;if(!o&&!m)return c&&Gd(t,i,!1),On(e,t,p);o=t.stateNode,bv.current=t;var k=m&&typeof i.getDerivedStateFromError!="function"?null:o.render();return t.flags|=1,e!==null&&m?(t.child=Xr(t,e.child,null,p),t.child=Xr(t,null,k,p)):Nt(e,t,k,p),t.memoizedState=o.state,c&&Gd(t,i,!0),t.child}function zf(e){var t=e.stateNode;t.pendingContext?_d(e,t.pendingContext,t.pendingContext!==t.context):t.context&&_d(e,t.context,!1),il(e,t.containerInfo)}function _f(e,t,i,o,c){return Yr(),Za(c),t.flags|=256,Nt(e,t,i,o),t.child}var bl={dehydrated:null,treeContext:null,retryLane:0};function Sl(e){return{baseLanes:e,cachePool:null,transitions:null}}function Bf(e,t,i){var o=t.pendingProps,c=rt.current,p=!1,m=(t.flags&128)!==0,k;if((k=m)||(k=e!==null&&e.memoizedState===null?!1:(c&2)!==0),k?(p=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(c|=1),Je(rt,c&1),e===null)return Qa(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(m=o.children,e=o.fallback,p?(o=t.mode,p=t.child,m={mode:"hidden",children:m},(o&1)===0&&p!==null?(p.childLanes=0,p.pendingProps=m):p=No(m,o,0,null),e=jr(e,o,i,null),p.return=t,e.return=t,p.sibling=e,t.child=p,t.child.memoizedState=Sl(i),t.memoizedState=bl,e):Cl(t,m));if(c=e.memoizedState,c!==null&&(k=c.dehydrated,k!==null))return Sv(e,t,m,o,k,c,i);if(p){p=o.fallback,m=t.mode,c=e.child,k=c.sibling;var j={mode:"hidden",children:o.children};return(m&1)===0&&t.child!==c?(o=t.child,o.childLanes=0,o.pendingProps=j,t.deletions=null):(o=lr(c,j),o.subtreeFlags=c.subtreeFlags&14680064),k!==null?p=lr(k,p):(p=jr(p,m,i,null),p.flags|=2),p.return=t,o.return=t,o.sibling=p,t.child=o,o=p,p=t.child,m=e.child.memoizedState,m=m===null?Sl(i):{baseLanes:m.baseLanes|i,cachePool:null,transitions:m.transitions},p.memoizedState=m,p.childLanes=e.childLanes&~i,t.memoizedState=bl,o}return p=e.child,e=p.sibling,o=lr(p,{mode:"visible",children:o.children}),(t.mode&1)===0&&(o.lanes=i),o.return=t,o.sibling=null,e!==null&&(i=t.deletions,i===null?(t.deletions=[e],t.flags|=16):i.push(e)),t.child=o,t.memoizedState=null,o}function Cl(e,t){return t=No({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function go(e,t,i,o){return o!==null&&Za(o),Xr(t,e.child,null,i),e=Cl(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Sv(e,t,i,o,c,p,m){if(i)return t.flags&256?(t.flags&=-257,o=yl(Error(s(422))),go(e,t,m,o)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(p=o.fallback,c=t.mode,o=No({mode:"visible",children:o.children},c,0,null),p=jr(p,c,m,null),p.flags|=2,o.return=t,p.return=t,o.sibling=p,t.child=o,(t.mode&1)!==0&&Xr(t,e.child,null,m),t.child.memoizedState=Sl(m),t.memoizedState=bl,p);if((t.mode&1)===0)return go(e,t,m,null);if(c.data==="$!"){if(o=c.nextSibling&&c.nextSibling.dataset,o)var k=o.dgst;return o=k,p=Error(s(419)),o=yl(p,o,void 0),go(e,t,m,o)}if(k=(m&e.childLanes)!==0,Lt||k){if(o=gt,o!==null){switch(m&-m){case 4:c=2;break;case 16:c=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:c=32;break;case 536870912:c=268435456;break;default:c=0}c=(c&(o.suspendedLanes|m))!==0?0:c,c!==0&&c!==p.retryLane&&(p.retryLane=c,Pn(e,c),dn(o,e,c,-1))}return _l(),o=yl(Error(s(421))),go(e,t,m,o)}return c.data==="$?"?(t.flags|=128,t.child=e.child,t=Dv.bind(null,e),c._reactRetry=t,null):(e=p.treeContext,Bt=Zn(c.nextSibling),_t=t,nt=!0,an=null,e!==null&&(Kt[Yt++]=Rn,Kt[Yt++]=In,Kt[Yt++]=gr,Rn=e.id,In=e.overflow,gr=t),t=Cl(t,o.children),t.flags|=4096,t)}function Gf(e,t,i){e.lanes|=t;var o=e.alternate;o!==null&&(o.lanes|=t),tl(e.return,t,i)}function jl(e,t,i,o,c){var p=e.memoizedState;p===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:o,tail:i,tailMode:c}:(p.isBackwards=t,p.rendering=null,p.renderingStartTime=0,p.last=o,p.tail=i,p.tailMode=c)}function Uf(e,t,i){var o=t.pendingProps,c=o.revealOrder,p=o.tail;if(Nt(e,t,o.children,i),o=rt.current,(o&2)!==0)o=o&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Gf(e,i,t);else if(e.tag===19)Gf(e,i,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}o&=1}if(Je(rt,o),(t.mode&1)===0)t.memoizedState=null;else switch(c){case"forwards":for(i=t.child,c=null;i!==null;)e=i.alternate,e!==null&&lo(e)===null&&(c=i),i=i.sibling;i=c,i===null?(c=t.child,t.child=null):(c=i.sibling,i.sibling=null),jl(t,!1,c,i,p);break;case"backwards":for(i=null,c=t.child,t.child=null;c!==null;){if(e=c.alternate,e!==null&&lo(e)===null){t.child=c;break}e=c.sibling,c.sibling=i,i=c,c=e}jl(t,!0,i,null,p);break;case"together":jl(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function vo(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function On(e,t,i){if(e!==null&&(t.dependencies=e.dependencies),kr|=t.lanes,(i&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(s(153));if(t.child!==null){for(e=t.child,i=lr(e,e.pendingProps),t.child=i,i.return=t;e.sibling!==null;)e=e.sibling,i=i.sibling=lr(e,e.pendingProps),i.return=t;i.sibling=null}return t.child}function Cv(e,t,i){switch(t.tag){case 3:zf(t),Yr();break;case 5:nf(t);break;case 1:Pt(t.type)&&Js(t);break;case 4:il(t,t.stateNode.containerInfo);break;case 10:var o=t.type._context,c=t.memoizedProps.value;Je(io,o._currentValue),o._currentValue=c;break;case 13:if(o=t.memoizedState,o!==null)return o.dehydrated!==null?(Je(rt,rt.current&1),t.flags|=128,null):(i&t.child.childLanes)!==0?Bf(e,t,i):(Je(rt,rt.current&1),e=On(e,t,i),e!==null?e.sibling:null);Je(rt,rt.current&1);break;case 19:if(o=(i&t.childLanes)!==0,(e.flags&128)!==0){if(o)return Uf(e,t,i);t.flags|=128}if(c=t.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),Je(rt,rt.current),o)break;return null;case 22:case 23:return t.lanes=0,Df(e,t,i)}return On(e,t,i)}var qf,El,Wf,Hf;qf=function(e,t){for(var i=t.child;i!==null;){if(i.tag===5||i.tag===6)e.appendChild(i.stateNode);else if(i.tag!==4&&i.child!==null){i.child.return=i,i=i.child;continue}if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return;i=i.return}i.sibling.return=i.return,i=i.sibling}},El=function(){},Wf=function(e,t,i,o){var c=e.memoizedProps;if(c!==o){e=t.stateNode,xr(xn.current);var p=null;switch(i){case"input":c=ve(e,c),o=ve(e,o),p=[];break;case"select":c=R({},c,{value:void 0}),o=R({},o,{value:void 0}),p=[];break;case"textarea":c=P(e,c),o=P(e,o),p=[];break;default:typeof c.onClick!="function"&&typeof o.onClick=="function"&&(e.onclick=Xs)}oe(i,o);var m;i=null;for(z in c)if(!o.hasOwnProperty(z)&&c.hasOwnProperty(z)&&c[z]!=null)if(z==="style"){var k=c[z];for(m in k)k.hasOwnProperty(m)&&(i||(i={}),i[m]="")}else z!=="dangerouslySetInnerHTML"&&z!=="children"&&z!=="suppressContentEditableWarning"&&z!=="suppressHydrationWarning"&&z!=="autoFocus"&&(l.hasOwnProperty(z)?p||(p=[]):(p=p||[]).push(z,null));for(z in o){var j=o[z];if(k=c!=null?c[z]:void 0,o.hasOwnProperty(z)&&j!==k&&(j!=null||k!=null))if(z==="style")if(k){for(m in k)!k.hasOwnProperty(m)||j&&j.hasOwnProperty(m)||(i||(i={}),i[m]="");for(m in j)j.hasOwnProperty(m)&&k[m]!==j[m]&&(i||(i={}),i[m]=j[m])}else i||(p||(p=[]),p.push(z,i)),i=j;else z==="dangerouslySetInnerHTML"?(j=j?j.__html:void 0,k=k?k.__html:void 0,j!=null&&k!==j&&(p=p||[]).push(z,j)):z==="children"?typeof j!="string"&&typeof j!="number"||(p=p||[]).push(z,""+j):z!=="suppressContentEditableWarning"&&z!=="suppressHydrationWarning"&&(l.hasOwnProperty(z)?(j!=null&&z==="onScroll"&&et("scroll",e),p||k===j||(p=[])):(p=p||[]).push(z,j))}i&&(p=p||[]).push("style",i);var z=p;(t.updateQueue=z)&&(t.flags|=4)}},Hf=function(e,t,i,o){i!==o&&(t.flags|=4)};function ts(e,t){if(!nt)switch(e.tailMode){case"hidden":t=e.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e.tail=null:i.sibling=null;break;case"collapsed":i=e.tail;for(var o=null;i!==null;)i.alternate!==null&&(o=i),i=i.sibling;o===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:o.sibling=null}}function jt(e){var t=e.alternate!==null&&e.alternate.child===e.child,i=0,o=0;if(t)for(var c=e.child;c!==null;)i|=c.lanes|c.childLanes,o|=c.subtreeFlags&14680064,o|=c.flags&14680064,c.return=e,c=c.sibling;else for(c=e.child;c!==null;)i|=c.lanes|c.childLanes,o|=c.subtreeFlags,o|=c.flags,c.return=e,c=c.sibling;return e.subtreeFlags|=o,e.childLanes=i,t}function jv(e,t,i){var o=t.pendingProps;switch(Ya(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return jt(t),null;case 1:return Pt(t.type)&&Zs(),jt(t),null;case 3:return o=t.stateNode,Jr(),tt(It),tt(St),al(),o.pendingContext&&(o.context=o.pendingContext,o.pendingContext=null),(e===null||e.child===null)&&(no(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,an!==null&&(Vl(an),an=null))),El(e,t),jt(t),null;case 5:sl(t);var c=xr(Qi.current);if(i=t.type,e!==null&&t.stateNode!=null)Wf(e,t,i,o,c),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!o){if(t.stateNode===null)throw Error(s(166));return jt(t),null}if(e=xr(xn.current),no(t)){o=t.stateNode,i=t.type;var p=t.memoizedProps;switch(o[yn]=t,o[Wi]=p,e=(t.mode&1)!==0,i){case"dialog":et("cancel",o),et("close",o);break;case"iframe":case"object":case"embed":et("load",o);break;case"video":case"audio":for(c=0;c<Gi.length;c++)et(Gi[c],o);break;case"source":et("error",o);break;case"img":case"image":case"link":et("error",o),et("load",o);break;case"details":et("toggle",o);break;case"input":Pe(o,p),et("invalid",o);break;case"select":o._wrapperState={wasMultiple:!!p.multiple},et("invalid",o);break;case"textarea":xe(o,p),et("invalid",o)}oe(i,p),c=null;for(var m in p)if(p.hasOwnProperty(m)){var k=p[m];m==="children"?typeof k=="string"?o.textContent!==k&&(p.suppressHydrationWarning!==!0&&Ys(o.textContent,k,e),c=["children",k]):typeof k=="number"&&o.textContent!==""+k&&(p.suppressHydrationWarning!==!0&&Ys(o.textContent,k,e),c=["children",""+k]):l.hasOwnProperty(m)&&k!=null&&m==="onScroll"&&et("scroll",o)}switch(i){case"input":de(o),Fe(o,p,!0);break;case"textarea":de(o),we(o);break;case"select":case"option":break;default:typeof p.onClick=="function"&&(o.onclick=Xs)}o=c,t.updateQueue=o,o!==null&&(t.flags|=4)}else{m=c.nodeType===9?c:c.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Ee(i)),e==="http://www.w3.org/1999/xhtml"?i==="script"?(e=m.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof o.is=="string"?e=m.createElement(i,{is:o.is}):(e=m.createElement(i),i==="select"&&(m=e,o.multiple?m.multiple=!0:o.size&&(m.size=o.size))):e=m.createElementNS(e,i),e[yn]=t,e[Wi]=o,qf(e,t,!1,!1),t.stateNode=e;e:{switch(m=ke(i,o),i){case"dialog":et("cancel",e),et("close",e),c=o;break;case"iframe":case"object":case"embed":et("load",e),c=o;break;case"video":case"audio":for(c=0;c<Gi.length;c++)et(Gi[c],e);c=o;break;case"source":et("error",e),c=o;break;case"img":case"image":case"link":et("error",e),et("load",e),c=o;break;case"details":et("toggle",e),c=o;break;case"input":Pe(e,o),c=ve(e,o),et("invalid",e);break;case"option":c=o;break;case"select":e._wrapperState={wasMultiple:!!o.multiple},c=R({},o,{value:void 0}),et("invalid",e);break;case"textarea":xe(e,o),c=P(e,o),et("invalid",e);break;default:c=o}oe(i,c),k=c;for(p in k)if(k.hasOwnProperty(p)){var j=k[p];p==="style"?Tt(e,j):p==="dangerouslySetInnerHTML"?(j=j?j.__html:void 0,j!=null&&He(e,j)):p==="children"?typeof j=="string"?(i!=="textarea"||j!=="")&&Xe(e,j):typeof j=="number"&&Xe(e,""+j):p!=="suppressContentEditableWarning"&&p!=="suppressHydrationWarning"&&p!=="autoFocus"&&(l.hasOwnProperty(p)?j!=null&&p==="onScroll"&&et("scroll",e):j!=null&&_(e,p,j,m))}switch(i){case"input":de(e),Fe(e,o,!1);break;case"textarea":de(e),we(e);break;case"option":o.value!=null&&e.setAttribute("value",""+F(o.value));break;case"select":e.multiple=!!o.multiple,p=o.value,p!=null?le(e,!!o.multiple,p,!1):o.defaultValue!=null&&le(e,!!o.multiple,o.defaultValue,!0);break;default:typeof c.onClick=="function"&&(e.onclick=Xs)}switch(i){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break e;case"img":o=!0;break e;default:o=!1}}o&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return jt(t),null;case 6:if(e&&t.stateNode!=null)Hf(e,t,e.memoizedProps,o);else{if(typeof o!="string"&&t.stateNode===null)throw Error(s(166));if(i=xr(Qi.current),xr(xn.current),no(t)){if(o=t.stateNode,i=t.memoizedProps,o[yn]=t,(p=o.nodeValue!==i)&&(e=_t,e!==null))switch(e.tag){case 3:Ys(o.nodeValue,i,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Ys(o.nodeValue,i,(e.mode&1)!==0)}p&&(t.flags|=4)}else o=(i.nodeType===9?i:i.ownerDocument).createTextNode(o),o[yn]=t,t.stateNode=o}return jt(t),null;case 13:if(tt(rt),o=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(nt&&Bt!==null&&(t.mode&1)!==0&&(t.flags&128)===0)Yd(),Yr(),t.flags|=98560,p=!1;else if(p=no(t),o!==null&&o.dehydrated!==null){if(e===null){if(!p)throw Error(s(318));if(p=t.memoizedState,p=p!==null?p.dehydrated:null,!p)throw Error(s(317));p[yn]=t}else Yr(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;jt(t),p=!1}else an!==null&&(Vl(an),an=null),p=!0;if(!p)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=i,t):(o=o!==null,o!==(e!==null&&e.memoizedState!==null)&&o&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(rt.current&1)!==0?pt===0&&(pt=3):_l())),t.updateQueue!==null&&(t.flags|=4),jt(t),null);case 4:return Jr(),El(e,t),e===null&&Ui(t.stateNode.containerInfo),jt(t),null;case 10:return el(t.type._context),jt(t),null;case 17:return Pt(t.type)&&Zs(),jt(t),null;case 19:if(tt(rt),p=t.memoizedState,p===null)return jt(t),null;if(o=(t.flags&128)!==0,m=p.rendering,m===null)if(o)ts(p,!1);else{if(pt!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(m=lo(e),m!==null){for(t.flags|=128,ts(p,!1),o=m.updateQueue,o!==null&&(t.updateQueue=o,t.flags|=4),t.subtreeFlags=0,o=i,i=t.child;i!==null;)p=i,e=o,p.flags&=14680066,m=p.alternate,m===null?(p.childLanes=0,p.lanes=e,p.child=null,p.subtreeFlags=0,p.memoizedProps=null,p.memoizedState=null,p.updateQueue=null,p.dependencies=null,p.stateNode=null):(p.childLanes=m.childLanes,p.lanes=m.lanes,p.child=m.child,p.subtreeFlags=0,p.deletions=null,p.memoizedProps=m.memoizedProps,p.memoizedState=m.memoizedState,p.updateQueue=m.updateQueue,p.type=m.type,e=m.dependencies,p.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),i=i.sibling;return Je(rt,rt.current&1|2),t.child}e=e.sibling}p.tail!==null&&lt()>ni&&(t.flags|=128,o=!0,ts(p,!1),t.lanes=4194304)}else{if(!o)if(e=lo(m),e!==null){if(t.flags|=128,o=!0,i=e.updateQueue,i!==null&&(t.updateQueue=i,t.flags|=4),ts(p,!0),p.tail===null&&p.tailMode==="hidden"&&!m.alternate&&!nt)return jt(t),null}else 2*lt()-p.renderingStartTime>ni&&i!==1073741824&&(t.flags|=128,o=!0,ts(p,!1),t.lanes=4194304);p.isBackwards?(m.sibling=t.child,t.child=m):(i=p.last,i!==null?i.sibling=m:t.child=m,p.last=m)}return p.tail!==null?(t=p.tail,p.rendering=t,p.tail=t.sibling,p.renderingStartTime=lt(),t.sibling=null,i=rt.current,Je(rt,o?i&1|2:i&1),t):(jt(t),null);case 22:case 23:return zl(),o=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==o&&(t.flags|=8192),o&&(t.mode&1)!==0?(Gt&1073741824)!==0&&(jt(t),t.subtreeFlags&6&&(t.flags|=8192)):jt(t),null;case 24:return null;case 25:return null}throw Error(s(156,t.tag))}function Ev(e,t){switch(Ya(t),t.tag){case 1:return Pt(t.type)&&Zs(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Jr(),tt(It),tt(St),al(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return sl(t),null;case 13:if(tt(rt),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(s(340));Yr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return tt(rt),null;case 4:return Jr(),null;case 10:return el(t.type._context),null;case 22:case 23:return zl(),null;case 24:return null;default:return null}}var yo=!1,Et=!1,Av=typeof WeakSet=="function"?WeakSet:Set,be=null;function ei(e,t){var i=e.ref;if(i!==null)if(typeof i=="function")try{i(null)}catch(o){at(e,t,o)}else i.current=null}function Al(e,t,i){try{i()}catch(o){at(e,t,o)}}var Kf=!1;function Tv(e,t){if(za=Vs,e=Cd(),Ra(e)){if("selectionStart"in e)var i={start:e.selectionStart,end:e.selectionEnd};else e:{i=(i=e.ownerDocument)&&i.defaultView||window;var o=i.getSelection&&i.getSelection();if(o&&o.rangeCount!==0){i=o.anchorNode;var c=o.anchorOffset,p=o.focusNode;o=o.focusOffset;try{i.nodeType,p.nodeType}catch{i=null;break e}var m=0,k=-1,j=-1,z=0,ee=0,se=e,$=null;t:for(;;){for(var ye;se!==i||c!==0&&se.nodeType!==3||(k=m+c),se!==p||o!==0&&se.nodeType!==3||(j=m+o),se.nodeType===3&&(m+=se.nodeValue.length),(ye=se.firstChild)!==null;)$=se,se=ye;for(;;){if(se===e)break t;if($===i&&++z===c&&(k=m),$===p&&++ee===o&&(j=m),(ye=se.nextSibling)!==null)break;se=$,$=se.parentNode}se=ye}i=k===-1||j===-1?null:{start:k,end:j}}else i=null}i=i||{start:0,end:0}}else i=null;for(_a={focusedElem:e,selectionRange:i},Vs=!1,be=t;be!==null;)if(t=be,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,be=e;else for(;be!==null;){t=be;try{var Se=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if(Se!==null){var Ce=Se.memoizedProps,ct=Se.memoizedState,L=t.stateNode,N=L.getSnapshotBeforeUpdate(t.elementType===t.type?Ce:ln(t.type,Ce),ct);L.__reactInternalSnapshotBeforeUpdate=N}break;case 3:var V=t.stateNode.containerInfo;V.nodeType===1?V.textContent="":V.nodeType===9&&V.documentElement&&V.removeChild(V.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(s(163))}}catch(ce){at(t,t.return,ce)}if(e=t.sibling,e!==null){e.return=t.return,be=e;break}be=t.return}return Se=Kf,Kf=!1,Se}function ns(e,t,i){var o=t.updateQueue;if(o=o!==null?o.lastEffect:null,o!==null){var c=o=o.next;do{if((c.tag&e)===e){var p=c.destroy;c.destroy=void 0,p!==void 0&&Al(t,i,p)}c=c.next}while(c!==o)}}function xo(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var i=t=t.next;do{if((i.tag&e)===e){var o=i.create;i.destroy=o()}i=i.next}while(i!==t)}}function Tl(e){var t=e.ref;if(t!==null){var i=e.stateNode;switch(e.tag){case 5:e=i;break;default:e=i}typeof t=="function"?t(e):t.current=e}}function Yf(e){var t=e.alternate;t!==null&&(e.alternate=null,Yf(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[yn],delete t[Wi],delete t[qa],delete t[uv],delete t[dv])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Xf(e){return e.tag===5||e.tag===3||e.tag===4}function Qf(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Xf(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Nl(e,t,i){var o=e.tag;if(o===5||o===6)e=e.stateNode,t?i.nodeType===8?i.parentNode.insertBefore(e,t):i.insertBefore(e,t):(i.nodeType===8?(t=i.parentNode,t.insertBefore(e,i)):(t=i,t.appendChild(e)),i=i._reactRootContainer,i!=null||t.onclick!==null||(t.onclick=Xs));else if(o!==4&&(e=e.child,e!==null))for(Nl(e,t,i),e=e.sibling;e!==null;)Nl(e,t,i),e=e.sibling}function Ml(e,t,i){var o=e.tag;if(o===5||o===6)e=e.stateNode,t?i.insertBefore(e,t):i.appendChild(e);else if(o!==4&&(e=e.child,e!==null))for(Ml(e,t,i),e=e.sibling;e!==null;)Ml(e,t,i),e=e.sibling}var xt=null,cn=!1;function rr(e,t,i){for(i=i.child;i!==null;)Zf(e,t,i),i=i.sibling}function Zf(e,t,i){if(vn&&typeof vn.onCommitFiberUnmount=="function")try{vn.onCommitFiberUnmount(Rs,i)}catch{}switch(i.tag){case 5:Et||ei(i,t);case 6:var o=xt,c=cn;xt=null,rr(e,t,i),xt=o,cn=c,xt!==null&&(cn?(e=xt,i=i.stateNode,e.nodeType===8?e.parentNode.removeChild(i):e.removeChild(i)):xt.removeChild(i.stateNode));break;case 18:xt!==null&&(cn?(e=xt,i=i.stateNode,e.nodeType===8?Ua(e.parentNode,i):e.nodeType===1&&Ua(e,i),Li(e)):Ua(xt,i.stateNode));break;case 4:o=xt,c=cn,xt=i.stateNode.containerInfo,cn=!0,rr(e,t,i),xt=o,cn=c;break;case 0:case 11:case 14:case 15:if(!Et&&(o=i.updateQueue,o!==null&&(o=o.lastEffect,o!==null))){c=o=o.next;do{var p=c,m=p.destroy;p=p.tag,m!==void 0&&((p&2)!==0||(p&4)!==0)&&Al(i,t,m),c=c.next}while(c!==o)}rr(e,t,i);break;case 1:if(!Et&&(ei(i,t),o=i.stateNode,typeof o.componentWillUnmount=="function"))try{o.props=i.memoizedProps,o.state=i.memoizedState,o.componentWillUnmount()}catch(k){at(i,t,k)}rr(e,t,i);break;case 21:rr(e,t,i);break;case 22:i.mode&1?(Et=(o=Et)||i.memoizedState!==null,rr(e,t,i),Et=o):rr(e,t,i);break;default:rr(e,t,i)}}function Jf(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var i=e.stateNode;i===null&&(i=e.stateNode=new Av),t.forEach(function(o){var c=Vv.bind(null,e,o);i.has(o)||(i.add(o),o.then(c,c))})}}function un(e,t){var i=t.deletions;if(i!==null)for(var o=0;o<i.length;o++){var c=i[o];try{var p=e,m=t,k=m;e:for(;k!==null;){switch(k.tag){case 5:xt=k.stateNode,cn=!1;break e;case 3:xt=k.stateNode.containerInfo,cn=!0;break e;case 4:xt=k.stateNode.containerInfo,cn=!0;break e}k=k.return}if(xt===null)throw Error(s(160));Zf(p,m,c),xt=null,cn=!1;var j=c.alternate;j!==null&&(j.return=null),c.return=null}catch(z){at(c,t,z)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)$f(t,e),t=t.sibling}function $f(e,t){var i=e.alternate,o=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(un(t,e),kn(e),o&4){try{ns(3,e,e.return),xo(3,e)}catch(Ce){at(e,e.return,Ce)}try{ns(5,e,e.return)}catch(Ce){at(e,e.return,Ce)}}break;case 1:un(t,e),kn(e),o&512&&i!==null&&ei(i,i.return);break;case 5:if(un(t,e),kn(e),o&512&&i!==null&&ei(i,i.return),e.flags&32){var c=e.stateNode;try{Xe(c,"")}catch(Ce){at(e,e.return,Ce)}}if(o&4&&(c=e.stateNode,c!=null)){var p=e.memoizedProps,m=i!==null?i.memoizedProps:p,k=e.type,j=e.updateQueue;if(e.updateQueue=null,j!==null)try{k==="input"&&p.type==="radio"&&p.name!=null&&Ne(c,p),ke(k,m);var z=ke(k,p);for(m=0;m<j.length;m+=2){var ee=j[m],se=j[m+1];ee==="style"?Tt(c,se):ee==="dangerouslySetInnerHTML"?He(c,se):ee==="children"?Xe(c,se):_(c,ee,se,z)}switch(k){case"input":_e(c,p);break;case"textarea":me(c,p);break;case"select":var $=c._wrapperState.wasMultiple;c._wrapperState.wasMultiple=!!p.multiple;var ye=p.value;ye!=null?le(c,!!p.multiple,ye,!1):$!==!!p.multiple&&(p.defaultValue!=null?le(c,!!p.multiple,p.defaultValue,!0):le(c,!!p.multiple,p.multiple?[]:"",!1))}c[Wi]=p}catch(Ce){at(e,e.return,Ce)}}break;case 6:if(un(t,e),kn(e),o&4){if(e.stateNode===null)throw Error(s(162));c=e.stateNode,p=e.memoizedProps;try{c.nodeValue=p}catch(Ce){at(e,e.return,Ce)}}break;case 3:if(un(t,e),kn(e),o&4&&i!==null&&i.memoizedState.isDehydrated)try{Li(t.containerInfo)}catch(Ce){at(e,e.return,Ce)}break;case 4:un(t,e),kn(e);break;case 13:un(t,e),kn(e),c=e.child,c.flags&8192&&(p=c.memoizedState!==null,c.stateNode.isHidden=p,!p||c.alternate!==null&&c.alternate.memoizedState!==null||(Pl=lt())),o&4&&Jf(e);break;case 22:if(ee=i!==null&&i.memoizedState!==null,e.mode&1?(Et=(z=Et)||ee,un(t,e),Et=z):un(t,e),kn(e),o&8192){if(z=e.memoizedState!==null,(e.stateNode.isHidden=z)&&!ee&&(e.mode&1)!==0)for(be=e,ee=e.child;ee!==null;){for(se=be=ee;be!==null;){switch($=be,ye=$.child,$.tag){case 0:case 11:case 14:case 15:ns(4,$,$.return);break;case 1:ei($,$.return);var Se=$.stateNode;if(typeof Se.componentWillUnmount=="function"){o=$,i=$.return;try{t=o,Se.props=t.memoizedProps,Se.state=t.memoizedState,Se.componentWillUnmount()}catch(Ce){at(o,i,Ce)}}break;case 5:ei($,$.return);break;case 22:if($.memoizedState!==null){np(se);continue}}ye!==null?(ye.return=$,be=ye):np(se)}ee=ee.sibling}e:for(ee=null,se=e;;){if(se.tag===5){if(ee===null){ee=se;try{c=se.stateNode,z?(p=c.style,typeof p.setProperty=="function"?p.setProperty("display","none","important"):p.display="none"):(k=se.stateNode,j=se.memoizedProps.style,m=j!=null&&j.hasOwnProperty("display")?j.display:null,k.style.display=At("display",m))}catch(Ce){at(e,e.return,Ce)}}}else if(se.tag===6){if(ee===null)try{se.stateNode.nodeValue=z?"":se.memoizedProps}catch(Ce){at(e,e.return,Ce)}}else if((se.tag!==22&&se.tag!==23||se.memoizedState===null||se===e)&&se.child!==null){se.child.return=se,se=se.child;continue}if(se===e)break e;for(;se.sibling===null;){if(se.return===null||se.return===e)break e;ee===se&&(ee=null),se=se.return}ee===se&&(ee=null),se.sibling.return=se.return,se=se.sibling}}break;case 19:un(t,e),kn(e),o&4&&Jf(e);break;case 21:break;default:un(t,e),kn(e)}}function kn(e){var t=e.flags;if(t&2){try{e:{for(var i=e.return;i!==null;){if(Xf(i)){var o=i;break e}i=i.return}throw Error(s(160))}switch(o.tag){case 5:var c=o.stateNode;o.flags&32&&(Xe(c,""),o.flags&=-33);var p=Qf(e);Ml(e,p,c);break;case 3:case 4:var m=o.stateNode.containerInfo,k=Qf(e);Nl(e,k,m);break;default:throw Error(s(161))}}catch(j){at(e,e.return,j)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Nv(e,t,i){be=e,ep(e)}function ep(e,t,i){for(var o=(e.mode&1)!==0;be!==null;){var c=be,p=c.child;if(c.tag===22&&o){var m=c.memoizedState!==null||yo;if(!m){var k=c.alternate,j=k!==null&&k.memoizedState!==null||Et;k=yo;var z=Et;if(yo=m,(Et=j)&&!z)for(be=c;be!==null;)m=be,j=m.child,m.tag===22&&m.memoizedState!==null?rp(c):j!==null?(j.return=m,be=j):rp(c);for(;p!==null;)be=p,ep(p),p=p.sibling;be=c,yo=k,Et=z}tp(e)}else(c.subtreeFlags&8772)!==0&&p!==null?(p.return=c,be=p):tp(e)}}function tp(e){for(;be!==null;){var t=be;if((t.flags&8772)!==0){var i=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:Et||xo(5,t);break;case 1:var o=t.stateNode;if(t.flags&4&&!Et)if(i===null)o.componentDidMount();else{var c=t.elementType===t.type?i.memoizedProps:ln(t.type,i.memoizedProps);o.componentDidUpdate(c,i.memoizedState,o.__reactInternalSnapshotBeforeUpdate)}var p=t.updateQueue;p!==null&&tf(t,p,o);break;case 3:var m=t.updateQueue;if(m!==null){if(i=null,t.child!==null)switch(t.child.tag){case 5:i=t.child.stateNode;break;case 1:i=t.child.stateNode}tf(t,m,i)}break;case 5:var k=t.stateNode;if(i===null&&t.flags&4){i=k;var j=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":j.autoFocus&&i.focus();break;case"img":j.src&&(i.src=j.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var z=t.alternate;if(z!==null){var ee=z.memoizedState;if(ee!==null){var se=ee.dehydrated;se!==null&&Li(se)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(s(163))}Et||t.flags&512&&Tl(t)}catch($){at(t,t.return,$)}}if(t===e){be=null;break}if(i=t.sibling,i!==null){i.return=t.return,be=i;break}be=t.return}}function np(e){for(;be!==null;){var t=be;if(t===e){be=null;break}var i=t.sibling;if(i!==null){i.return=t.return,be=i;break}be=t.return}}function rp(e){for(;be!==null;){var t=be;try{switch(t.tag){case 0:case 11:case 15:var i=t.return;try{xo(4,t)}catch(j){at(t,i,j)}break;case 1:var o=t.stateNode;if(typeof o.componentDidMount=="function"){var c=t.return;try{o.componentDidMount()}catch(j){at(t,c,j)}}var p=t.return;try{Tl(t)}catch(j){at(t,p,j)}break;case 5:var m=t.return;try{Tl(t)}catch(j){at(t,m,j)}}}catch(j){at(t,t.return,j)}if(t===e){be=null;break}var k=t.sibling;if(k!==null){k.return=t.return,be=k;break}be=t.return}}var Mv=Math.ceil,wo=q.ReactCurrentDispatcher,Rl=q.ReactCurrentOwner,Zt=q.ReactCurrentBatchConfig,Ue=0,gt=null,ut=null,wt=0,Gt=0,ti=Jn(0),pt=0,rs=null,kr=0,ko=0,Il=0,is=null,Ot=null,Pl=0,ni=1/0,Dn=null,bo=!1,Ll=null,ir=null,So=!1,sr=null,Co=0,ss=0,Ol=null,jo=-1,Eo=0;function Mt(){return(Ue&6)!==0?lt():jo!==-1?jo:jo=lt()}function or(e){return(e.mode&1)===0?1:(Ue&2)!==0&&wt!==0?wt&-wt:pv.transition!==null?(Eo===0&&(Eo=Xu()),Eo):(e=Ye,e!==0||(e=window.event,e=e===void 0?16:id(e.type)),e)}function dn(e,t,i,o){if(50<ss)throw ss=0,Ol=null,Error(s(185));Ni(e,i,o),((Ue&2)===0||e!==gt)&&(e===gt&&((Ue&2)===0&&(ko|=i),pt===4&&ar(e,wt)),Dt(e,o),i===1&&Ue===0&&(t.mode&1)===0&&(ni=lt()+500,$s&&er()))}function Dt(e,t){var i=e.callbackNode;p0(e,t);var o=Ls(e,e===gt?wt:0);if(o===0)i!==null&&Hu(i),e.callbackNode=null,e.callbackPriority=0;else if(t=o&-o,e.callbackPriority!==t){if(i!=null&&Hu(i),t===1)e.tag===0?fv(sp.bind(null,e)):Ud(sp.bind(null,e)),lv(function(){(Ue&6)===0&&er()}),i=null;else{switch(Qu(o)){case 1:i=ha;break;case 4:i=Ku;break;case 16:i=Ms;break;case 536870912:i=Yu;break;default:i=Ms}i=pp(i,ip.bind(null,e))}e.callbackPriority=t,e.callbackNode=i}}function ip(e,t){if(jo=-1,Eo=0,(Ue&6)!==0)throw Error(s(327));var i=e.callbackNode;if(ri()&&e.callbackNode!==i)return null;var o=Ls(e,e===gt?wt:0);if(o===0)return null;if((o&30)!==0||(o&e.expiredLanes)!==0||t)t=Ao(e,o);else{t=o;var c=Ue;Ue|=2;var p=ap();(gt!==e||wt!==t)&&(Dn=null,ni=lt()+500,Sr(e,t));do try{Pv();break}catch(k){op(e,k)}while(!0);$a(),wo.current=p,Ue=c,ut!==null?t=0:(gt=null,wt=0,t=pt)}if(t!==0){if(t===2&&(c=ma(e),c!==0&&(o=c,t=Dl(e,c))),t===1)throw i=rs,Sr(e,0),ar(e,o),Dt(e,lt()),i;if(t===6)ar(e,o);else{if(c=e.current.alternate,(o&30)===0&&!Rv(c)&&(t=Ao(e,o),t===2&&(p=ma(e),p!==0&&(o=p,t=Dl(e,p))),t===1))throw i=rs,Sr(e,0),ar(e,o),Dt(e,lt()),i;switch(e.finishedWork=c,e.finishedLanes=o,t){case 0:case 1:throw Error(s(345));case 2:Cr(e,Ot,Dn);break;case 3:if(ar(e,o),(o&130023424)===o&&(t=Pl+500-lt(),10<t)){if(Ls(e,0)!==0)break;if(c=e.suspendedLanes,(c&o)!==o){Mt(),e.pingedLanes|=e.suspendedLanes&c;break}e.timeoutHandle=Ga(Cr.bind(null,e,Ot,Dn),t);break}Cr(e,Ot,Dn);break;case 4:if(ar(e,o),(o&4194240)===o)break;for(t=e.eventTimes,c=-1;0<o;){var m=31-sn(o);p=1<<m,m=t[m],m>c&&(c=m),o&=~p}if(o=c,o=lt()-o,o=(120>o?120:480>o?480:1080>o?1080:1920>o?1920:3e3>o?3e3:4320>o?4320:1960*Mv(o/1960))-o,10<o){e.timeoutHandle=Ga(Cr.bind(null,e,Ot,Dn),o);break}Cr(e,Ot,Dn);break;case 5:Cr(e,Ot,Dn);break;default:throw Error(s(329))}}}return Dt(e,lt()),e.callbackNode===i?ip.bind(null,e):null}function Dl(e,t){var i=is;return e.current.memoizedState.isDehydrated&&(Sr(e,t).flags|=256),e=Ao(e,t),e!==2&&(t=Ot,Ot=i,t!==null&&Vl(t)),e}function Vl(e){Ot===null?Ot=e:Ot.push.apply(Ot,e)}function Rv(e){for(var t=e;;){if(t.flags&16384){var i=t.updateQueue;if(i!==null&&(i=i.stores,i!==null))for(var o=0;o<i.length;o++){var c=i[o],p=c.getSnapshot;c=c.value;try{if(!on(p(),c))return!1}catch{return!1}}}if(i=t.child,t.subtreeFlags&16384&&i!==null)i.return=t,t=i;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function ar(e,t){for(t&=~Il,t&=~ko,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var i=31-sn(t),o=1<<i;e[i]=-1,t&=~o}}function sp(e){if((Ue&6)!==0)throw Error(s(327));ri();var t=Ls(e,0);if((t&1)===0)return Dt(e,lt()),null;var i=Ao(e,t);if(e.tag!==0&&i===2){var o=ma(e);o!==0&&(t=o,i=Dl(e,o))}if(i===1)throw i=rs,Sr(e,0),ar(e,t),Dt(e,lt()),i;if(i===6)throw Error(s(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,Cr(e,Ot,Dn),Dt(e,lt()),null}function Fl(e,t){var i=Ue;Ue|=1;try{return e(t)}finally{Ue=i,Ue===0&&(ni=lt()+500,$s&&er())}}function br(e){sr!==null&&sr.tag===0&&(Ue&6)===0&&ri();var t=Ue;Ue|=1;var i=Zt.transition,o=Ye;try{if(Zt.transition=null,Ye=1,e)return e()}finally{Ye=o,Zt.transition=i,Ue=t,(Ue&6)===0&&er()}}function zl(){Gt=ti.current,tt(ti)}function Sr(e,t){e.finishedWork=null,e.finishedLanes=0;var i=e.timeoutHandle;if(i!==-1&&(e.timeoutHandle=-1,av(i)),ut!==null)for(i=ut.return;i!==null;){var o=i;switch(Ya(o),o.tag){case 1:o=o.type.childContextTypes,o!=null&&Zs();break;case 3:Jr(),tt(It),tt(St),al();break;case 5:sl(o);break;case 4:Jr();break;case 13:tt(rt);break;case 19:tt(rt);break;case 10:el(o.type._context);break;case 22:case 23:zl()}i=i.return}if(gt=e,ut=e=lr(e.current,null),wt=Gt=t,pt=0,rs=null,Il=ko=kr=0,Ot=is=null,yr!==null){for(t=0;t<yr.length;t++)if(i=yr[t],o=i.interleaved,o!==null){i.interleaved=null;var c=o.next,p=i.pending;if(p!==null){var m=p.next;p.next=c,o.next=m}i.pending=o}yr=null}return e}function op(e,t){do{var i=ut;try{if($a(),co.current=ho,uo){for(var o=it.memoizedState;o!==null;){var c=o.queue;c!==null&&(c.pending=null),o=o.next}uo=!1}if(wr=0,mt=ft=it=null,Zi=!1,Ji=0,Rl.current=null,i===null||i.return===null){pt=1,rs=t,ut=null;break}e:{var p=e,m=i.return,k=i,j=t;if(t=wt,k.flags|=32768,j!==null&&typeof j=="object"&&typeof j.then=="function"){var z=j,ee=k,se=ee.tag;if((ee.mode&1)===0&&(se===0||se===11||se===15)){var $=ee.alternate;$?(ee.updateQueue=$.updateQueue,ee.memoizedState=$.memoizedState,ee.lanes=$.lanes):(ee.updateQueue=null,ee.memoizedState=null)}var ye=Rf(m);if(ye!==null){ye.flags&=-257,If(ye,m,k,p,t),ye.mode&1&&Mf(p,z,t),t=ye,j=z;var Se=t.updateQueue;if(Se===null){var Ce=new Set;Ce.add(j),t.updateQueue=Ce}else Se.add(j);break e}else{if((t&1)===0){Mf(p,z,t),_l();break e}j=Error(s(426))}}else if(nt&&k.mode&1){var ct=Rf(m);if(ct!==null){(ct.flags&65536)===0&&(ct.flags|=256),If(ct,m,k,p,t),Za($r(j,k));break e}}p=j=$r(j,k),pt!==4&&(pt=2),is===null?is=[p]:is.push(p),p=m;do{switch(p.tag){case 3:p.flags|=65536,t&=-t,p.lanes|=t;var L=Tf(p,j,t);ef(p,L);break e;case 1:k=j;var N=p.type,V=p.stateNode;if((p.flags&128)===0&&(typeof N.getDerivedStateFromError=="function"||V!==null&&typeof V.componentDidCatch=="function"&&(ir===null||!ir.has(V)))){p.flags|=65536,t&=-t,p.lanes|=t;var ce=Nf(p,k,t);ef(p,ce);break e}}p=p.return}while(p!==null)}cp(i)}catch(Ae){t=Ae,ut===i&&i!==null&&(ut=i=i.return);continue}break}while(!0)}function ap(){var e=wo.current;return wo.current=ho,e===null?ho:e}function _l(){(pt===0||pt===3||pt===2)&&(pt=4),gt===null||(kr&268435455)===0&&(ko&268435455)===0||ar(gt,wt)}function Ao(e,t){var i=Ue;Ue|=2;var o=ap();(gt!==e||wt!==t)&&(Dn=null,Sr(e,t));do try{Iv();break}catch(c){op(e,c)}while(!0);if($a(),Ue=i,wo.current=o,ut!==null)throw Error(s(261));return gt=null,wt=0,pt}function Iv(){for(;ut!==null;)lp(ut)}function Pv(){for(;ut!==null&&!i0();)lp(ut)}function lp(e){var t=fp(e.alternate,e,Gt);e.memoizedProps=e.pendingProps,t===null?cp(e):ut=t,Rl.current=null}function cp(e){var t=e;do{var i=t.alternate;if(e=t.return,(t.flags&32768)===0){if(i=jv(i,t,Gt),i!==null){ut=i;return}}else{if(i=Ev(i,t),i!==null){i.flags&=32767,ut=i;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{pt=6,ut=null;return}}if(t=t.sibling,t!==null){ut=t;return}ut=t=e}while(t!==null);pt===0&&(pt=5)}function Cr(e,t,i){var o=Ye,c=Zt.transition;try{Zt.transition=null,Ye=1,Lv(e,t,i,o)}finally{Zt.transition=c,Ye=o}return null}function Lv(e,t,i,o){do ri();while(sr!==null);if((Ue&6)!==0)throw Error(s(327));i=e.finishedWork;var c=e.finishedLanes;if(i===null)return null;if(e.finishedWork=null,e.finishedLanes=0,i===e.current)throw Error(s(177));e.callbackNode=null,e.callbackPriority=0;var p=i.lanes|i.childLanes;if(h0(e,p),e===gt&&(ut=gt=null,wt=0),(i.subtreeFlags&2064)===0&&(i.flags&2064)===0||So||(So=!0,pp(Ms,function(){return ri(),null})),p=(i.flags&15990)!==0,(i.subtreeFlags&15990)!==0||p){p=Zt.transition,Zt.transition=null;var m=Ye;Ye=1;var k=Ue;Ue|=4,Rl.current=null,Tv(e,i),$f(i,e),ev(_a),Vs=!!za,_a=za=null,e.current=i,Nv(i),s0(),Ue=k,Ye=m,Zt.transition=p}else e.current=i;if(So&&(So=!1,sr=e,Co=c),p=e.pendingLanes,p===0&&(ir=null),l0(i.stateNode),Dt(e,lt()),t!==null)for(o=e.onRecoverableError,i=0;i<t.length;i++)c=t[i],o(c.value,{componentStack:c.stack,digest:c.digest});if(bo)throw bo=!1,e=Ll,Ll=null,e;return(Co&1)!==0&&e.tag!==0&&ri(),p=e.pendingLanes,(p&1)!==0?e===Ol?ss++:(ss=0,Ol=e):ss=0,er(),null}function ri(){if(sr!==null){var e=Qu(Co),t=Zt.transition,i=Ye;try{if(Zt.transition=null,Ye=16>e?16:e,sr===null)var o=!1;else{if(e=sr,sr=null,Co=0,(Ue&6)!==0)throw Error(s(331));var c=Ue;for(Ue|=4,be=e.current;be!==null;){var p=be,m=p.child;if((be.flags&16)!==0){var k=p.deletions;if(k!==null){for(var j=0;j<k.length;j++){var z=k[j];for(be=z;be!==null;){var ee=be;switch(ee.tag){case 0:case 11:case 15:ns(8,ee,p)}var se=ee.child;if(se!==null)se.return=ee,be=se;else for(;be!==null;){ee=be;var $=ee.sibling,ye=ee.return;if(Yf(ee),ee===z){be=null;break}if($!==null){$.return=ye,be=$;break}be=ye}}}var Se=p.alternate;if(Se!==null){var Ce=Se.child;if(Ce!==null){Se.child=null;do{var ct=Ce.sibling;Ce.sibling=null,Ce=ct}while(Ce!==null)}}be=p}}if((p.subtreeFlags&2064)!==0&&m!==null)m.return=p,be=m;else e:for(;be!==null;){if(p=be,(p.flags&2048)!==0)switch(p.tag){case 0:case 11:case 15:ns(9,p,p.return)}var L=p.sibling;if(L!==null){L.return=p.return,be=L;break e}be=p.return}}var N=e.current;for(be=N;be!==null;){m=be;var V=m.child;if((m.subtreeFlags&2064)!==0&&V!==null)V.return=m,be=V;else e:for(m=N;be!==null;){if(k=be,(k.flags&2048)!==0)try{switch(k.tag){case 0:case 11:case 15:xo(9,k)}}catch(Ae){at(k,k.return,Ae)}if(k===m){be=null;break e}var ce=k.sibling;if(ce!==null){ce.return=k.return,be=ce;break e}be=k.return}}if(Ue=c,er(),vn&&typeof vn.onPostCommitFiberRoot=="function")try{vn.onPostCommitFiberRoot(Rs,e)}catch{}o=!0}return o}finally{Ye=i,Zt.transition=t}}return!1}function up(e,t,i){t=$r(i,t),t=Tf(e,t,1),e=nr(e,t,1),t=Mt(),e!==null&&(Ni(e,1,t),Dt(e,t))}function at(e,t,i){if(e.tag===3)up(e,e,i);else for(;t!==null;){if(t.tag===3){up(t,e,i);break}else if(t.tag===1){var o=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(ir===null||!ir.has(o))){e=$r(i,e),e=Nf(t,e,1),t=nr(t,e,1),e=Mt(),t!==null&&(Ni(t,1,e),Dt(t,e));break}}t=t.return}}function Ov(e,t,i){var o=e.pingCache;o!==null&&o.delete(t),t=Mt(),e.pingedLanes|=e.suspendedLanes&i,gt===e&&(wt&i)===i&&(pt===4||pt===3&&(wt&130023424)===wt&&500>lt()-Pl?Sr(e,0):Il|=i),Dt(e,t)}function dp(e,t){t===0&&((e.mode&1)===0?t=1:(t=Ps,Ps<<=1,(Ps&130023424)===0&&(Ps=4194304)));var i=Mt();e=Pn(e,t),e!==null&&(Ni(e,t,i),Dt(e,i))}function Dv(e){var t=e.memoizedState,i=0;t!==null&&(i=t.retryLane),dp(e,i)}function Vv(e,t){var i=0;switch(e.tag){case 13:var o=e.stateNode,c=e.memoizedState;c!==null&&(i=c.retryLane);break;case 19:o=e.stateNode;break;default:throw Error(s(314))}o!==null&&o.delete(t),dp(e,i)}var fp;fp=function(e,t,i){if(e!==null)if(e.memoizedProps!==t.pendingProps||It.current)Lt=!0;else{if((e.lanes&i)===0&&(t.flags&128)===0)return Lt=!1,Cv(e,t,i);Lt=(e.flags&131072)!==0}else Lt=!1,nt&&(t.flags&1048576)!==0&&qd(t,to,t.index);switch(t.lanes=0,t.tag){case 2:var o=t.type;vo(e,t),e=t.pendingProps;var c=Wr(t,St.current);Zr(t,i),c=ul(null,t,o,e,c,i);var p=dl();return t.flags|=1,typeof c=="object"&&c!==null&&typeof c.render=="function"&&c.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,Pt(o)?(p=!0,Js(t)):p=!1,t.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,rl(t),c.updater=mo,t.stateNode=c,c._reactInternals=t,vl(t,o,e,i),t=kl(null,t,o,!0,p,i)):(t.tag=0,nt&&p&&Ka(t),Nt(null,t,c,i),t=t.child),t;case 16:o=t.elementType;e:{switch(vo(e,t),e=t.pendingProps,c=o._init,o=c(o._payload),t.type=o,c=t.tag=zv(o),e=ln(o,e),c){case 0:t=wl(null,t,o,e,i);break e;case 1:t=Ff(null,t,o,e,i);break e;case 11:t=Pf(null,t,o,e,i);break e;case 14:t=Lf(null,t,o,ln(o.type,e),i);break e}throw Error(s(306,o,""))}return t;case 0:return o=t.type,c=t.pendingProps,c=t.elementType===o?c:ln(o,c),wl(e,t,o,c,i);case 1:return o=t.type,c=t.pendingProps,c=t.elementType===o?c:ln(o,c),Ff(e,t,o,c,i);case 3:e:{if(zf(t),e===null)throw Error(s(387));o=t.pendingProps,p=t.memoizedState,c=p.element,$d(e,t),ao(t,o,null,i);var m=t.memoizedState;if(o=m.element,p.isDehydrated)if(p={element:o,isDehydrated:!1,cache:m.cache,pendingSuspenseBoundaries:m.pendingSuspenseBoundaries,transitions:m.transitions},t.updateQueue.baseState=p,t.memoizedState=p,t.flags&256){c=$r(Error(s(423)),t),t=_f(e,t,o,i,c);break e}else if(o!==c){c=$r(Error(s(424)),t),t=_f(e,t,o,i,c);break e}else for(Bt=Zn(t.stateNode.containerInfo.firstChild),_t=t,nt=!0,an=null,i=Zd(t,null,o,i),t.child=i;i;)i.flags=i.flags&-3|4096,i=i.sibling;else{if(Yr(),o===c){t=On(e,t,i);break e}Nt(e,t,o,i)}t=t.child}return t;case 5:return nf(t),e===null&&Qa(t),o=t.type,c=t.pendingProps,p=e!==null?e.memoizedProps:null,m=c.children,Ba(o,c)?m=null:p!==null&&Ba(o,p)&&(t.flags|=32),Vf(e,t),Nt(e,t,m,i),t.child;case 6:return e===null&&Qa(t),null;case 13:return Bf(e,t,i);case 4:return il(t,t.stateNode.containerInfo),o=t.pendingProps,e===null?t.child=Xr(t,null,o,i):Nt(e,t,o,i),t.child;case 11:return o=t.type,c=t.pendingProps,c=t.elementType===o?c:ln(o,c),Pf(e,t,o,c,i);case 7:return Nt(e,t,t.pendingProps,i),t.child;case 8:return Nt(e,t,t.pendingProps.children,i),t.child;case 12:return Nt(e,t,t.pendingProps.children,i),t.child;case 10:e:{if(o=t.type._context,c=t.pendingProps,p=t.memoizedProps,m=c.value,Je(io,o._currentValue),o._currentValue=m,p!==null)if(on(p.value,m)){if(p.children===c.children&&!It.current){t=On(e,t,i);break e}}else for(p=t.child,p!==null&&(p.return=t);p!==null;){var k=p.dependencies;if(k!==null){m=p.child;for(var j=k.firstContext;j!==null;){if(j.context===o){if(p.tag===1){j=Ln(-1,i&-i),j.tag=2;var z=p.updateQueue;if(z!==null){z=z.shared;var ee=z.pending;ee===null?j.next=j:(j.next=ee.next,ee.next=j),z.pending=j}}p.lanes|=i,j=p.alternate,j!==null&&(j.lanes|=i),tl(p.return,i,t),k.lanes|=i;break}j=j.next}}else if(p.tag===10)m=p.type===t.type?null:p.child;else if(p.tag===18){if(m=p.return,m===null)throw Error(s(341));m.lanes|=i,k=m.alternate,k!==null&&(k.lanes|=i),tl(m,i,t),m=p.sibling}else m=p.child;if(m!==null)m.return=p;else for(m=p;m!==null;){if(m===t){m=null;break}if(p=m.sibling,p!==null){p.return=m.return,m=p;break}m=m.return}p=m}Nt(e,t,c.children,i),t=t.child}return t;case 9:return c=t.type,o=t.pendingProps.children,Zr(t,i),c=Xt(c),o=o(c),t.flags|=1,Nt(e,t,o,i),t.child;case 14:return o=t.type,c=ln(o,t.pendingProps),c=ln(o.type,c),Lf(e,t,o,c,i);case 15:return Of(e,t,t.type,t.pendingProps,i);case 17:return o=t.type,c=t.pendingProps,c=t.elementType===o?c:ln(o,c),vo(e,t),t.tag=1,Pt(o)?(e=!0,Js(t)):e=!1,Zr(t,i),Ef(t,o,c),vl(t,o,c,i),kl(null,t,o,!0,e,i);case 19:return Uf(e,t,i);case 22:return Df(e,t,i)}throw Error(s(156,t.tag))};function pp(e,t){return Wu(e,t)}function Fv(e,t,i,o){this.tag=e,this.key=i,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Jt(e,t,i,o){return new Fv(e,t,i,o)}function Bl(e){return e=e.prototype,!(!e||!e.isReactComponent)}function zv(e){if(typeof e=="function")return Bl(e)?1:0;if(e!=null){if(e=e.$$typeof,e===pe)return 11;if(e===Ie)return 14}return 2}function lr(e,t){var i=e.alternate;return i===null?(i=Jt(e.tag,t,e.key,e.mode),i.elementType=e.elementType,i.type=e.type,i.stateNode=e.stateNode,i.alternate=e,e.alternate=i):(i.pendingProps=t,i.type=e.type,i.flags=0,i.subtreeFlags=0,i.deletions=null),i.flags=e.flags&14680064,i.childLanes=e.childLanes,i.lanes=e.lanes,i.child=e.child,i.memoizedProps=e.memoizedProps,i.memoizedState=e.memoizedState,i.updateQueue=e.updateQueue,t=e.dependencies,i.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},i.sibling=e.sibling,i.index=e.index,i.ref=e.ref,i}function To(e,t,i,o,c,p){var m=2;if(o=e,typeof e=="function")Bl(e)&&(m=1);else if(typeof e=="string")m=5;else e:switch(e){case D:return jr(i.children,c,p,t);case O:m=8,c|=8;break;case te:return e=Jt(12,i,t,c|2),e.elementType=te,e.lanes=p,e;case he:return e=Jt(13,i,t,c),e.elementType=he,e.lanes=p,e;case fe:return e=Jt(19,i,t,c),e.elementType=fe,e.lanes=p,e;case ue:return No(i,c,p,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case ae:m=10;break e;case ge:m=9;break e;case pe:m=11;break e;case Ie:m=14;break e;case Te:m=16,o=null;break e}throw Error(s(130,e==null?e:typeof e,""))}return t=Jt(m,i,t,c),t.elementType=e,t.type=o,t.lanes=p,t}function jr(e,t,i,o){return e=Jt(7,e,o,t),e.lanes=i,e}function No(e,t,i,o){return e=Jt(22,e,o,t),e.elementType=ue,e.lanes=i,e.stateNode={isHidden:!1},e}function Gl(e,t,i){return e=Jt(6,e,null,t),e.lanes=i,e}function Ul(e,t,i){return t=Jt(4,e.children!==null?e.children:[],e.key,t),t.lanes=i,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function _v(e,t,i,o,c){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=ga(0),this.expirationTimes=ga(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ga(0),this.identifierPrefix=o,this.onRecoverableError=c,this.mutableSourceEagerHydrationData=null}function ql(e,t,i,o,c,p,m,k,j){return e=new _v(e,t,i,k,j),t===1?(t=1,p===!0&&(t|=8)):t=0,p=Jt(3,null,null,t),e.current=p,p.stateNode=e,p.memoizedState={element:o,isDehydrated:i,cache:null,transitions:null,pendingSuspenseBoundaries:null},rl(p),e}function Bv(e,t,i){var o=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:X,key:o==null?null:""+o,children:e,containerInfo:t,implementation:i}}function hp(e){if(!e)return $n;e=e._reactInternals;e:{if(pr(e)!==e||e.tag!==1)throw Error(s(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(Pt(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(s(171))}if(e.tag===1){var i=e.type;if(Pt(i))return Bd(e,i,t)}return t}function mp(e,t,i,o,c,p,m,k,j){return e=ql(i,o,!0,e,c,p,m,k,j),e.context=hp(null),i=e.current,o=Mt(),c=or(i),p=Ln(o,c),p.callback=t??null,nr(i,p,c),e.current.lanes=c,Ni(e,c,o),Dt(e,o),e}function Mo(e,t,i,o){var c=t.current,p=Mt(),m=or(c);return i=hp(i),t.context===null?t.context=i:t.pendingContext=i,t=Ln(p,m),t.payload={element:e},o=o===void 0?null:o,o!==null&&(t.callback=o),e=nr(c,t,m),e!==null&&(dn(e,c,m,p),oo(e,c,m)),m}function Ro(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function gp(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var i=e.retryLane;e.retryLane=i!==0&&i<t?i:t}}function Wl(e,t){gp(e,t),(e=e.alternate)&&gp(e,t)}function Gv(){return null}var vp=typeof reportError=="function"?reportError:function(e){console.error(e)};function Hl(e){this._internalRoot=e}Io.prototype.render=Hl.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(s(409));Mo(e,t,null,null)},Io.prototype.unmount=Hl.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;br(function(){Mo(null,e,null,null)}),t[Nn]=null}};function Io(e){this._internalRoot=e}Io.prototype.unstable_scheduleHydration=function(e){if(e){var t=$u();e={blockedOn:null,target:e,priority:t};for(var i=0;i<Yn.length&&t!==0&&t<Yn[i].priority;i++);Yn.splice(i,0,e),i===0&&nd(e)}};function Kl(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Po(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function yp(){}function Uv(e,t,i,o,c){if(c){if(typeof o=="function"){var p=o;o=function(){var z=Ro(m);p.call(z)}}var m=mp(t,o,e,0,null,!1,!1,"",yp);return e._reactRootContainer=m,e[Nn]=m.current,Ui(e.nodeType===8?e.parentNode:e),br(),m}for(;c=e.lastChild;)e.removeChild(c);if(typeof o=="function"){var k=o;o=function(){var z=Ro(j);k.call(z)}}var j=ql(e,0,!1,null,null,!1,!1,"",yp);return e._reactRootContainer=j,e[Nn]=j.current,Ui(e.nodeType===8?e.parentNode:e),br(function(){Mo(t,j,i,o)}),j}function Lo(e,t,i,o,c){var p=i._reactRootContainer;if(p){var m=p;if(typeof c=="function"){var k=c;c=function(){var j=Ro(m);k.call(j)}}Mo(t,m,e,c)}else m=Uv(i,t,e,c,o);return Ro(m)}Zu=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var i=Ti(t.pendingLanes);i!==0&&(va(t,i|1),Dt(t,lt()),(Ue&6)===0&&(ni=lt()+500,er()))}break;case 13:br(function(){var o=Pn(e,1);if(o!==null){var c=Mt();dn(o,e,1,c)}}),Wl(e,1)}},ya=function(e){if(e.tag===13){var t=Pn(e,134217728);if(t!==null){var i=Mt();dn(t,e,134217728,i)}Wl(e,134217728)}},Ju=function(e){if(e.tag===13){var t=or(e),i=Pn(e,t);if(i!==null){var o=Mt();dn(i,e,t,o)}Wl(e,t)}},$u=function(){return Ye},ed=function(e,t){var i=Ye;try{return Ye=e,t()}finally{Ye=i}},yt=function(e,t,i){switch(t){case"input":if(_e(e,i),t=i.name,i.type==="radio"&&t!=null){for(i=e;i.parentNode;)i=i.parentNode;for(i=i.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<i.length;t++){var o=i[t];if(o!==e&&o.form===e.form){var c=Qs(o);if(!c)throw Error(s(90));re(o),_e(o,c)}}}break;case"textarea":me(e,i);break;case"select":t=i.value,t!=null&&le(e,!!i.multiple,t,!1)}},Ht=Fl,ji=br;var qv={usingClientEntryPoint:!1,Events:[Hi,Ur,Qs,Tn,Un,Fl]},os={findFiberByHostInstance:hr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Wv={bundleType:os.bundleType,version:os.version,rendererPackageName:os.rendererPackageName,rendererConfig:os.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:q.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Uu(e),e===null?null:e.stateNode},findFiberByHostInstance:os.findFiberByHostInstance||Gv,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Oo=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Oo.isDisabled&&Oo.supportsFiber)try{Rs=Oo.inject(Wv),vn=Oo}catch{}}return Vt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=qv,Vt.createPortal=function(e,t){var i=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Kl(t))throw Error(s(200));return Bv(e,t,null,i)},Vt.createRoot=function(e,t){if(!Kl(e))throw Error(s(299));var i=!1,o="",c=vp;return t!=null&&(t.unstable_strictMode===!0&&(i=!0),t.identifierPrefix!==void 0&&(o=t.identifierPrefix),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=ql(e,1,!1,null,null,i,!1,o,c),e[Nn]=t.current,Ui(e.nodeType===8?e.parentNode:e),new Hl(t)},Vt.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=Uu(t),e=e===null?null:e.stateNode,e},Vt.flushSync=function(e){return br(e)},Vt.hydrate=function(e,t,i){if(!Po(t))throw Error(s(200));return Lo(null,e,t,!0,i)},Vt.hydrateRoot=function(e,t,i){if(!Kl(e))throw Error(s(405));var o=i!=null&&i.hydratedSources||null,c=!1,p="",m=vp;if(i!=null&&(i.unstable_strictMode===!0&&(c=!0),i.identifierPrefix!==void 0&&(p=i.identifierPrefix),i.onRecoverableError!==void 0&&(m=i.onRecoverableError)),t=mp(t,null,e,1,i??null,c,!1,p,m),e[Nn]=t.current,Ui(e),o)for(e=0;e<o.length;e++)i=o[e],c=i._getVersion,c=c(i._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[i,c]:t.mutableSourceEagerHydrationData.push(i,c);return new Io(t)},Vt.render=function(e,t,i){if(!Po(t))throw Error(s(200));return Lo(null,e,t,!1,i)},Vt.unmountComponentAtNode=function(e){if(!Po(e))throw Error(s(40));return e._reactRootContainer?(br(function(){Lo(null,null,e,!1,function(){e._reactRootContainer=null,e[Nn]=null})}),!0):!1},Vt.unstable_batchedUpdates=Fl,Vt.unstable_renderSubtreeIntoContainer=function(e,t,i,o){if(!Po(i))throw Error(s(200));if(e==null||e._reactInternals===void 0)throw Error(s(38));return Lo(e,t,i,!1,o)},Vt.version="18.3.1-next-f1338f8080-20240426",Vt}var Ep;function $v(){if(Ep)return Ql.exports;Ep=1;function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(r){console.error(r)}}return n(),Ql.exports=Jv(),Ql.exports}var Ap;function ey(){if(Ap)return Do;Ap=1;var n=$v();return Do.createRoot=n.createRoot,Do.hydrateRoot=n.hydrateRoot,Do}var ty=ey(),S=$c();const fn=(n,r,s)=>Math.min(s,Math.max(r,n)),$l=(n,r,s,a)=>n+(r-n)*(1-Math.exp(-s*a));function ny(){const n=window.matchMedia("(prefers-reduced-motion: reduce)").matches,r=document.getElementById("hero"),s=document.getElementById("handWrap"),a=document.getElementById("handCanvas"),l=document.getElementById("handVideo"),u=!!(r&&a&&l),f={targetX:.5,targetY:.5,hasMoved:!1,lastMove:0,inside:!0};function h(P){return f.hasMoved&&f.inside&&P-f.lastMove<4e3}const g=[...document.querySelectorAll("[data-card]")];function v(P,xe){for(const me of g){const we=me.getBoundingClientRect();me.style.setProperty("--gx",`${(P-we.left)/we.width*100}%`),me.style.setProperty("--gy",`${(xe-we.top)/we.height*100}%`)}}const y=P=>{f.targetX=fn(P.clientX/window.innerWidth,0,1),f.targetY=fn(P.clientY/window.innerHeight,0,1),f.hasMoved=!0,f.lastMove=performance.now(),f.inside=!0,v(P.clientX,P.clientY)};u&&window.addEventListener("pointermove",y,{passive:!0});const w=()=>{f.inside=!1};u&&document.addEventListener("pointerleave",w);const b=document.getElementById("menuBtn"),M=document.getElementById("menu"),C=()=>{const P=b.getAttribute("aria-expanded")==="true";b.setAttribute("aria-expanded",String(!P)),M.classList.toggle("open",!P),M.setAttribute("aria-hidden",String(P))};b==null||b.addEventListener("click",C);function T(P,xe){const me=window.innerWidth,we=window.innerHeight,Ee=P*me,Oe=xe*we;for(const Ge of g){const He=Ge.getBoundingClientRect(),Xe=(Ee-(He.left+He.width/2))/me,Qe=(Oe-(He.top+He.height/2))/we,ot=fn(Xe*2,-1,1)*22,At=fn(-Qe*2,-1,1)*18,Tt=fn(Xe*2,-1,1)*.6,bt=fn(Qe*2,-1,1)*.6;Ge.style.transform=`translate3d(${Tt}rem, ${bt}rem, 0) rotateY(${ot}deg) rotateX(${At}deg)`}}const E=5.04,G=.36,K=.068;let _=null,q=null,ie=null,X=[],D=null,O=null,te=!1,ae=!1,ge=-1;function pe(P){const xe=fn(.5+(fn(P,0,1)-.5)*1.12,0,1);return(xe<=.5?xe/.5*G:G+(xe-.5)/.5*(1-G))*E}function he(){const P=a.getContext("webgl",{alpha:!0,premultipliedAlpha:!0,antialias:!0,depth:!1});if(!P)return null;const xe=`
      attribute vec2 a_pos;
      varying vec2 v_uv;
      void main() {
        v_uv = vec2((a_pos.x + 1.0) * 0.5, 1.0 - (a_pos.y + 1.0) * 0.5);
        gl_Position = vec4(a_pos, 0.0, 1.0);
      }
    `,me=`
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
    `,we=(Xe,Qe)=>{const ot=P.createShader(Xe);return P.shaderSource(ot,Qe),P.compileShader(ot),ot},Ee=P.createProgram();P.attachShader(Ee,we(P.VERTEX_SHADER,xe)),P.attachShader(Ee,we(P.FRAGMENT_SHADER,me)),P.linkProgram(Ee),P.useProgram(Ee);const Oe=P.createBuffer();P.bindBuffer(P.ARRAY_BUFFER,Oe),P.bufferData(P.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),P.STATIC_DRAW);const Ge=P.getAttribLocation(Ee,"a_pos");return P.enableVertexAttribArray(Ge),P.vertexAttribPointer(Ge,2,P.FLOAT,!1,0,0),q=P.createTexture(),P.bindTexture(P.TEXTURE_2D,q),P.texParameteri(P.TEXTURE_2D,P.TEXTURE_WRAP_S,P.CLAMP_TO_EDGE),P.texParameteri(P.TEXTURE_2D,P.TEXTURE_WRAP_T,P.CLAMP_TO_EDGE),P.texParameteri(P.TEXTURE_2D,P.TEXTURE_MIN_FILTER,P.LINEAR),P.texParameteri(P.TEXTURE_2D,P.TEXTURE_MAG_FILTER,P.LINEAR),ie=P.getUniformLocation(Ee,"u_tex"),P.clearColor(0,0,0,0),P}const fe=document.createElement("canvas");fe.width=495,fe.height=660;const Ie=fe.getContext("2d");function Te(){if(l.readyState<2)return;const P=l.currentTime;P<=0||ge>=0&&P-ge<K||(ge=P,Ie.drawImage(l,0,0,fe.width,fe.height),typeof createImageBitmap=="function"&&createImageBitmap(fe).then(xe=>{X.push({time:P,bitmap:xe}),X.sort((me,we)=>me.time-we.time)}).catch(()=>{}))}function ue(P){!_||!q||!P||P instanceof HTMLVideoElement&&P.videoWidth===0||P instanceof HTMLImageElement&&(!P.complete||P.naturalWidth===0)||(_.bindTexture(_.TEXTURE_2D,q),_.pixelStorei(_.UNPACK_FLIP_Y_WEBGL,!1),_.texImage2D(_.TEXTURE_2D,0,_.RGBA,_.RGBA,_.UNSIGNED_BYTE,P),_.uniform1i(ie,0),_.viewport(0,0,a.width,a.height),_.clear(_.COLOR_BUFFER_BIT),_.drawArrays(_.TRIANGLES,0,6))}function H(){te||(te=!0,l.play().catch(()=>{ae=!0}))}function Y(){if(!O)return;const P=a.getContext("2d");if(!P)return;P.drawImage(O,0,0,a.width,a.height);const xe=P.getImageData(0,0,a.width,a.height),me=xe.data;for(let we=0;we<me.length;we+=4){const Ee=me[we],Oe=me[we+1],Ge=me[we+2],He=Math.max(Ee,Ge),Xe=Oe-He;if(Xe>96){me[we+3]=0;continue}Xe>12&&(me[we+3]=Math.round(255*(1-(Xe-12)/84)),me[we+1]=Math.min(Oe,Math.round(.96*He)))}P.putImageData(xe,0,0)}const R=performance.now();let x=.5,A=.5,B=.5,W=R,Z=-1,U=0,Q=!0;function F(P){if(!Q)return;const xe=Math.min(.05,(P-W)/1e3);W=P;const me=(P-R)/1e3,we=h(P);let Ee=f.targetX,Oe=f.targetY;we||(Ee=.5+.34*Math.sin(.7*me),Oe=.5+.2*Math.sin(.45*me));const Ge=we?7:2.2;A=$l(A,Ee,Ge,xe),B=$l(B,Oe,Ge,xe);const He=A-.5,Xe=B-.5;if(r.style.setProperty("--px",He.toFixed(4)),r.style.setProperty("--py",Xe.toFixed(4)),x=n?.5:$l(x,A,we?9:4,xe),s&&!n&&(s.style.transform=`translate3d(${(He*2*.8).toFixed(3)}rem, ${(Xe*2*.4).toFixed(3)}rem, 0) rotateX(${(Xe*2*3.5).toFixed(2)}deg) rotateZ(${(He*2*1.1).toFixed(2)}deg)`),_){n||(!te&&l.readyState>=2&&H(),te&&!l.ended&&Te());let Qe=null,ot=!1;if(n)Qe=O,ot=Qe!==D;else if(X.length>0){const At=pe(x);let Tt=0,bt=1/0;for(let oe=0;oe<X.length;oe+=1){const ke=Math.abs(X[oe].time-At);ke<bt&&(bt=ke,Tt=oe)}Qe=X[Tt].bitmap,ot=Tt!==Z,Z=Tt}else l.readyState>=2&&l.currentTime>0?(Qe=l,ot=!0):(Qe=O,ot=Qe!==D);Qe&&ot&&(D=Qe,ue(Qe))}n||T(A,B),U=requestAnimationFrame(F)}if(u){_=he(),O=new Image,O.decoding="async",O.src="assets/hand-still.webp";const P=()=>{_?(ue(O),D=O):Y()};typeof O.decode=="function"?O.decode().then(P).catch(()=>O.addEventListener("load",P,{once:!0})):O.addEventListener("load",P,{once:!0}),n&&(l.removeAttribute("autoplay"),l.pause()),l.addEventListener("loadeddata",()=>{n||H()}),n||(l.load(),l.addEventListener("ended",()=>{l.pause()}))}const I=()=>{ae&&l&&(ae=!1,l.play().catch(()=>{}))};u&&window.addEventListener("pointerdown",I,{passive:!0});const J=document.getElementById("statement"),de=J?[...J.querySelectorAll(".w")]:[];function re(){if(!J||de.length===0)return;const P=J.getBoundingClientRect(),xe=window.innerHeight*.95,me=window.innerHeight*.75,we=fn((xe-P.top)/me,0,1),Ee=Math.round(we*de.length);de.forEach((Oe,Ge)=>{Oe.classList.toggle("on",Ge<Ee)})}const ne=document.getElementById("stats"),ve=ne?[...ne.querySelectorAll(".stat-number")]:[];let Pe=!1,Ne=0;function _e(){if(Pe)return;Pe=!0;const P=1400,xe=performance.now(),me=we=>{const Ee=fn((we-xe)/P,0,1),Oe=1-Math.pow(1-Ee,3);for(const Ge of ve){const He=Number(Ge.dataset.target??0),Xe=Ge.dataset.prefix??"",Qe=Ge.dataset.suffix??"";Ge.textContent=`${Xe}${Math.round(He*Oe)}${Qe}`}Ee<1&&(Ne=requestAnimationFrame(me))};Ne=requestAnimationFrame(me)}let Fe=null;ne&&(n?_e():(Fe=new IntersectionObserver(P=>{for(const xe of P)xe.isIntersecting&&(_e(),Fe.disconnect())},{threshold:.4}),Fe.observe(ne)));const Ke=document.getElementById("bronze"),qe=P=>{const xe=Ke.getBoundingClientRect(),me=fn((P.clientX-xe.left)/xe.width,0,1);Ke.style.setProperty("--streak",`${(20+me*60).toFixed(2)}%`)};Ke==null||Ke.addEventListener("pointermove",qe);const le=()=>re();return window.addEventListener("scroll",le,{passive:!0}),window.addEventListener("resize",le),re(),u&&(U=requestAnimationFrame(F),requestAnimationFrame(()=>{var P;return(P=document.getElementById("cards"))==null?void 0:P.classList.add("donuts-in")})),()=>{var P,xe;Q=!1,cancelAnimationFrame(U),cancelAnimationFrame(Ne),Fe==null||Fe.disconnect(),window.removeEventListener("pointermove",y),window.removeEventListener("pointerdown",I),window.removeEventListener("scroll",le),window.removeEventListener("resize",le),document.removeEventListener("pointerleave",w),b==null||b.removeEventListener("click",C),Ke==null||Ke.removeEventListener("pointermove",qe);for(const me of X)(xe=(P=me.bitmap).close)==null||xe.call(P);if(X=[],_){const me=_.getExtension("WEBGL_lose_context");me==null||me.loseContext()}l==null||l.pause()}}const ec=[{code:"en",label:"ENGLISH",shortLabel:"EN",nativeName:"English"},{code:"ar",label:"العربية",shortLabel:"AR",nativeName:"Arabic"},{code:"zh",label:"中文",shortLabel:"ZH",nativeName:"Chinese"},{code:"es",label:"ESPAÑOL",shortLabel:"ES",nativeName:"Español"},{code:"fr",label:"FRANÇAIS",shortLabel:"FR",nativeName:"Français"},{code:"it",label:"ITALIANO",shortLabel:"IT",nativeName:"Italiano"}],ze={hero:{navStatus:{label:"Global",detail:"DXB · OM · UK · SG"},navLinks:{left:[{label:"Quick Order",href:"#top",active:!0},{label:"Services",href:"#about"}],right:[{label:"Partners",href:"#about"},{label:"FAQ",href:"#faq"}]},navCta:{label:"Get the app",href:"#faq"},intro:{roles:["Food","Groceries","Parcels"],headline:["Everything delivered,","in one simple app."],description:"Quick Order gets your meal in seconds. Fresh vegetables and groceries at your door. Parcels moved across the city."},books:[{label:"Food Delivery",title:"Food Delivery",coverLines:["Food","Delivery"],topics:["Biryani","Burgers"],art:"sunrise",coverImage:"/assets/food-delivery.jpg",colors:{cover:"#f5ede0",type:"#171412",spine:"#1ce03b"},chapter:"01 · Hot Kitchens",chapterTitle:"Meals & Drinks",text:"Chicken biryani, Yemeni biryani, roti, curd rice, burgers, crispy fried chicken, french fries, milkshakes & hot coffee."},{label:"Fresh Vegetables",title:"Fresh Vegetables",coverLines:["Fresh","Veggies"],topics:["Farm","Produce"],art:"lamp",coverImage:"/assets/fresh-vegetables.jpg",colors:{cover:"#d8ecd8",type:"#171412",spine:"#1ce03b"},chapter:"02 · Daily Harvest",chapterTitle:"Crisp Produce",text:"Fresh carrots, tomatoes, onions, curry leaves, brinjal & potatoes picked daily from local stores and farms."},{label:"Cargo Parcels",title:"Cargo Parcels",coverLines:["Cargo","Parcels"],topics:["Home","Vehicles"],art:"path",coverImage:"/assets/cargo-parcels.jpg",colors:{cover:"#e2daf0",type:"#171412",spine:"#1ce03b"},chapter:"03 · 4 Countries",chapterTitle:"Move Anything",text:"Sofas, TVs, beds, bikes & cars moved safely across Dubai, Oman, the UK & Singapore with clear upfront pricing."}],bookCard:{href:"#about",open:"Explore",close:"Close and show next service",folio:"RIVO"},letter:{eyebrow:"The RIVO Promise",greeting:"Dear Customer,",greetings:["Dear Customer,","Dear Customer,","Dear Customer,","Dear Customer,"],stamp:"Handled Safely",postmark:"RIVO",seal:"R",sealing:"Sending with Care",counter:"Order Care",messages:["Your order is being processed right now. Every dish is sealed hot, checked carefully, and handled with care from kitchen to door.","Fresh vegetables and groceries are hand-picked, packed cleanly, and protected so everything arrives crisp and fresh.","From fragile boxes to home cargo, every parcel is secured safely and tracked live on the map until handover.","Your delivery is on the way — handled safely by our trained riders with care at every step."],attachments:[[{src:"/dish/Gemini_Generated_Image_jhqk1ejhqk1ejhqk.png",alt:"Pasta"},{src:"/dish/Gemini_Generated_Image_jhqk1ejhqk1ejhqk (1).png",alt:"Masala Dosa"},{src:"/dish/Gemini_Generated_Image_bhmc1cbhmc1cbhmc.png",alt:"Burgers"}],[{src:"/fresh/Gemini_Generated_Image_9teua29teua29teu.png",alt:"Fresh Vegetables"},{src:"/fresh/Gemini_Generated_Image_9teua29teua29teu (2).png",alt:"Tomatoes and Peppers"},{src:"/fresh/Gemini_Generated_Image_9teua29teua29teu (1).png",alt:"Broccoli and Spinach"}],[{src:"/cargo/Gemini_Generated_Image_3m5ewt3m5ewt3m5e (2).png",alt:"Moving Boxes"},{src:"/cargo/Gemini_Generated_Image_5m29qm5m29qm5m29.png",alt:"Sofas and Living Room"},{src:"/cargo/Gemini_Generated_Image_5m29qm5m29qm5m29 (3).png",alt:"TVs and Appliances"}],[{src:"/dish/Gemini_Generated_Image_bhmc1cbhmc1cbhmc (1).png",alt:"Pizzas"},{src:"/fresh/Gemini_Generated_Image_mspo2nmspo2nmspo (1).png",alt:"Avocados and Radish"},{src:"/cargo/Gemini_Generated_Image_rue9sqrue9sqrue9 (3).png",alt:"Commercial Pallets"}]]}},metrics:{headingPrefix:"RIVO by the",headingAccent:"stats",labels:["Partners & customers","Quick orders delivered","Customer review","Kitchens & stores","Dubai · Oman · UK · SG"]},about:{pill:"ABOUT US",words:["One","simple","app.","Order","in","one","tap,","pay","online,","and","watch","every","delivery","move","live","on","the","map."],stats:[{suffix:" apps",label:"Customer, Partner, Admin, Website"},{suffix:" charges",label:"Hidden charges for delivery partners"},{suffix:" tap",label:"Quick Order — order in seconds"}],pendulum:{links:[{label:"Quick Order",href:"#top"},{label:"About",href:"#about"},{label:"Stats",href:"#metrics"},{label:"FAQ",href:"#faq"}],questions:[`HUNGRY
NOW?`,`EMPTY
FRIDGE?`,`URGENT
PARCEL?`],answers:[`ONE TAP.
ORDERED.`,`FRESH AT
YOUR DOOR.`,`ACROSS
THE CITY.`],tagline:"Food, fresh groceries & parcels — across Dubai, Oman, UK & Singapore.",ctaLabel:"Explore RIVO"}},closing:{heading:"Questions, answered",faqs:[{q:"What can I order on RIVO?",a:"Food from your favourite kitchens, fresh vegetables and groceries from local stores, and parcels moved across the city — from a single bag to a full truck. All from one app, one account.",open:!0},{q:"What is Quick Order?",a:"The fastest way to buy food. A curated showcase of dishes opens the moment you open the app — pick one, confirm, done. No long menus, no checkout pages. Restaurant and store owners can list their new dishes there too."},{q:"How much do delivery partners earn?",a:"Genuine money, no games. Every trip shows exactly what it pays before you accept it, with zero hidden deductions. Payouts arrive fast, and your full earning history stays in the partner app."},{q:"How do I pay for my orders?",a:"Pay online with UPI, cards or wallets, or choose cash on delivery. What you see at checkout is exactly what you pay — transparent pricing, records and invoices all inside the app."},{q:"Can my restaurant or store join RIVO?",a:"Yes. Kitchens, grocery stores and delivery partners can apply in minutes from the partner app. Applications reach our team the same day, and you can track the approval status inside the app."}],tagline:"One simple app for everything you need delivered — food, fresh vegetables, groceries and parcels. Order in one tap, pay online, and track every delivery live.",copy:"© RIVO 2026 · All rights reserved"},faq:{headline:`Questions,
answered`,intro:"Everything you need to know about Quick Order, fresh groceries, city parcels, and transparent partner earnings across Dubai, Oman, the UK, and Singapore.",ticker:["QUICK ORDER","DUBAI · OMAN · UK · SINGAPORE","LIVE MAP TRACKING","ZERO HIDDEN CHARGES"],searchLabel:"Search the answers",contactPrompt:"Still have a question?",contactLabel:"Get the RIVO app"},footer:{columns:[{title:"Product",links:[{label:"Quick Order",href:"#top"},{label:"Food Delivery",href:"#about"},{label:"Groceries",href:"#about"},{label:"Parcels & Freight",href:"#about"}]},{title:"Company",links:[{label:"About",href:"#about"},{label:"Partner with us",href:"#faq"},{label:"Metrics",href:"#metrics"},{label:"Contact",href:"#faq"}]},{title:"Support",links:[{label:"Help Center",href:"#faq"},{label:"Partner Support",href:"#faq"},{label:"Track an Order",href:"#about"},{label:"FAQs",href:"#faq"}]}],status:"All hubs operational · Dubai, Oman, UK & Singapore",newsletterPlaceholder:"you@rivo.app",newsletterButton:"Subscribe",newsletterDone:"Subscribed",legal:[{label:"Privacy",href:"#faq"},{label:"Terms",href:"#faq"}]}},Tp={en:ze,ar:{...ze,hero:{...ze.hero,navStatus:{label:"عالمي",detail:"دبي · عُمان · UK · SG"},navLinks:{left:[{label:"طلب سريع",href:"#top",active:!0},{label:"الخدمات",href:"#about"}],right:[{label:"الشركاء",href:"#about"},{label:"الأسئلة",href:"#faq"}]},navCta:{label:"حمّل التطبيق",href:"#faq"},intro:{roles:["طعام","بقالة","طرود"],headline:["كل ما تحتاجه","في تطبيق واحد."],description:"طلب سريع يصلك في ثوانٍ. خضروات وبقالة طازجة إلى بابك. وطرود عبر المدينة."},letter:{...ze.hero.letter,eyebrow:"وعد RIVO",greeting:"عزيزي العميل،",greetings:["عزيزي العميل،","عزيزي العميل،","عزيزي العميل،","عزيزي العميل،"],stamp:"عناية آمنة",sealing:"جاري الإرسال",counter:"العناية بالطلب",messages:["طلبك قيد التجهيز الآن. كل وجبة تُغلف ساخنة وتُفحص بعناية من المطبخ حتى بابك.","الخضروات الطازجة ومشترياتك اليومية تُنتقى يدوياً وتُحفظ بعناية لتصلك طازجة تماماً.","من الصناديق الحساسة إلى الشحن المنزلي، كل طرد يُؤمَّن بعناية ويُتابع مباشرة على الخريطة.","طلبك في طريقه إليك — يُسلّم بأمان وعناية عبر شركاء التوصيل المدربين في كل خطوة."]}},metrics:{headingPrefix:"أرقام ومنجزات",headingAccent:"RIVO",labels:["شريك وعميل","طلب سريع مكتمل","تقييم العملاء","مطعم ومتجر","دبي · عُمان · UK · سنغافورة"]},about:{...ze.about,pill:"من نحن",words:["تطبيق","واحد","بسيط.","اطلب","بضغطة","واحدة،","ادفع","أونلاين،","وتابع","كل","توصيل","مباشرة","على","الخريطة."],pendulum:{...ze.about.pendulum,tagline:"طعام وبقالة طازجة وطرود — في دبي وعُمان وبريطانيا وسنغافورة.",ctaLabel:"استكشف RIVO"}},closing:{...ze.closing,heading:"إجابات على أسئلتك"},faq:{...ze.faq,headline:`إجابات
على أسئلتك`,intro:"كل ما تحتاج معرفته عن الطلب السريع والبقالة الطازجة والطرود وأرباح الشركاء في دبي وعُمان وبريطانيا وسنغافورة.",searchLabel:"ابحث في الإجابات",contactPrompt:"هل لديك سؤال آخر؟",contactLabel:"تواصل معنا"},footer:{...ze.footer,status:"جميع المراكز تعمل · دبي وعُمان وبريطانيا وسنغافورة",newsletterButton:"اشترك",newsletterDone:"تم الاشتراك"}},zh:{...ze,hero:{...ze.hero,navStatus:{label:"全球",detail:"迪拜 · 阿曼 · 英国 · 新加坡"},navLinks:{left:[{label:"极速下单",href:"#top",active:!0},{label:"服务",href:"#about"}],right:[{label:"合作伙伴",href:"#about"},{label:"常见问题",href:"#faq"}]},navCta:{label:"获取应用",href:"#faq"},intro:{roles:["美食","生鲜百货","同城包裹"],headline:["万物速达，","尽在一个应用。"],description:"Quick Order 秒速点餐。新鲜蔬果与日常百货直达家门。同城与货运包裹全程追踪。"},letter:{...ze.hero.letter,eyebrow:"RIVO 承诺",greeting:"亲爱的用户，",greetings:["亲爱的用户，","亲爱的用户，","亲爱的用户，","亲爱的用户，"],stamp:"安全护送",sealing:"用心寄出",counter:"订单关怀",messages:["您的订单正在加急处理中。每一份美食都经保温密封与仔细核验，安全送达您手中。","新鲜蔬果与日常百货均由人工精选、洁净打包，妥善保护以保持最佳鲜度。","无论是易碎包裹还是大件家居货运，全程稳妥固定并在地图上实时追踪。","您的订单正在派送途中 — 由受过专业培训的骑手每一步用心呵护送达。"]}},metrics:{headingPrefix:"RIVO 核心",headingAccent:"数据",labels:["合作伙伴与用户","极速订单已送达","用户评分","入驻餐厅与门店","迪拜 · 阿曼 · 英国 · 新加坡"]},about:{...ze.about,pill:"关于我们",words:["一个","简洁","应用。","一键","下单，","在线","支付，","地图","实时","追踪","每一单","配送。"],pendulum:{...ze.about.pendulum,tagline:"美食、生鲜百货与包裹配送 — 覆盖迪拜、阿曼、英国和新加坡。",ctaLabel:"探索 RIVO"}},closing:{...ze.closing,heading:"常见问题解答"},faq:{...ze.faq,headline:`常见
问题解答`,intro:"了解 Quick Order 极速点餐、生鲜百货、同城包裹以及迪拜、阿曼、英国与新加坡骑手零隐藏扣费机制。",searchLabel:"搜索问题与解答",contactPrompt:"还有其他疑问？",contactLabel:"下载 RIVO 应用"},footer:{...ze.footer,status:"全站点运行正常 · 迪拜、阿曼、英国与新加坡",newsletterButton:"订阅",newsletterDone:"已订阅"}},es:{...ze,hero:{...ze.hero,navStatus:{label:"Global",detail:"DXB · OM · UK · SG"},navLinks:{left:[{label:"Pedidos",href:"#top",active:!0},{label:"Servicios",href:"#about"}],right:[{label:"Socios",href:"#about"},{label:"FAQ",href:"#faq"}]},navCta:{label:"Descargar app",href:"#faq"},intro:{roles:["Comida","Mercado","Paquetes"],headline:["Todo entregado,","en una sola app."],description:"Quick Order lleva tu comida en segundos. Verduras frescas a tu puerta y envíos por toda la ciudad."},letter:{...ze.hero.letter,eyebrow:"La Promesa RIVO",greeting:"Estimado cliente,",greetings:["Estimado cliente,","Estimado cliente,","Estimado cliente,","Estimado cliente,"],stamp:"Con Cuidado",sealing:"Enviando carta",counter:"Cuidado",messages:["Tu pedido se está procesando ahora mismo. Cada plato se sella caliente y se revisa con cuidado hasta tu puerta.","Las verduras frescas y compras diarias se seleccionan a mano y se protegen para llegar impecables.","Desde cajas frágiles hasta carga del hogar, cada paquete se asegura con cuidado y se sigue en vivo.","Tu entrega está en camino — cuidada en cada paso por nuestros repartidores hasta tus manos."]}},metrics:{headingPrefix:"RIVO en",headingAccent:"cifras",labels:["Socios y clientes","Pedidos rápidos","Reseña de clientes","Cocinas y tiendas","Dubái · Omán · UK · SG"]},about:{...ze.about,pill:"NOSOTROS",words:["Una","sola","app.","Pide","en","un","toque,","paga","en","línea","y","sigue","cada","entrega","en","vivo","en","el","mapa."],pendulum:{...ze.about.pendulum,tagline:"Comida, mercado fresco y paquetes — en Dubái, Omán, Reino Unido y Singapur.",ctaLabel:"Explorar RIVO"}},closing:{...ze.closing,heading:"Preguntas frecuentes"},faq:{...ze.faq,headline:`Preguntas,
resueltas`,intro:"Todo sobre Quick Order, mercado fresco, paquetes y ganancias transparentes en Dubái, Omán, Reino Unido y Singapur.",searchLabel:"Buscar en las respuestas",contactPrompt:"¿Aún tienes dudas?",contactLabel:"Descargar RIVO"},footer:{...ze.footer,status:"Todos los centros activos · Dubái, Omán, UK y Singapur",newsletterButton:"Suscribirse",newsletterDone:"Suscrito"}},fr:{...ze,hero:{...ze.hero,navStatus:{label:"Global",detail:"DXB · OM · UK · SG"},navLinks:{left:[{label:"Express",href:"#top",active:!0},{label:"Services",href:"#about"}],right:[{label:"Partenaires",href:"#about"},{label:"FAQ",href:"#faq"}]},navCta:{label:"Télécharger",href:"#faq"},intro:{roles:["Repas","Épicerie","Colis"],headline:["Tout livré,","dans une seule app."],description:"Quick Order livre vos repas en secondes. Légumes frais à votre porte et colis à travers la ville."},letter:{...ze.hero.letter,eyebrow:"La Promesse RIVO",greeting:"Cher client,",greetings:["Cher client,","Cher client,","Cher client,","Cher client,"],stamp:"Soin Garanti",sealing:"Envoi avec soin",counter:"Suivi",messages:["Votre commande est en cours de préparation. Chaque plat est scellé chaud et vérifié avec attention.","Légumes frais et courses du quotidien sont sélectionnés à la main et protégés jusqu’à chez vous.","Des colis fragiles aux meubles encombrants, chaque envoi est sécurisé et suivi en direct sur la carte.","Votre livraison est en route — manipulée avec soin à chaque étape par nos livreurs formés."]}},metrics:{headingPrefix:"RIVO en",headingAccent:"chiffres",labels:["Partenaires & clients","Commandes livrées","Avis clients","Cuisines & boutiques","Dubaï · Oman · UK · SG"]},about:{...ze.about,pill:"À PROPOS",words:["Une","application","simple.","Commandez","en","un","geste,","payez","en","ligne","et","suivez","chaque","livraison","en","direct."],pendulum:{...ze.about.pendulum,tagline:"Repas, produits frais et colis — à Dubaï, Oman, au Royaume-Uni et à Singapour.",ctaLabel:"Découvrir RIVO"}},closing:{...ze.closing,heading:"Vos questions, nos réponses"},faq:{...ze.faq,headline:`Questions,
réponses`,intro:"Tout savoir sur Quick Order, les courses fraîches, les colis et les revenus partenaires à Dubaï, Oman, au Royaume-Uni et à Singapour.",searchLabel:"Rechercher dans la FAQ",contactPrompt:"Encore une question ?",contactLabel:"Télécharger RIVO"},footer:{...ze.footer,status:"Tous les hubs actifs · Dubaï, Oman, UK & Singapour",newsletterButton:"S’abonner",newsletterDone:"Abonné"}},it:{...ze,hero:{...ze.hero,navStatus:{label:"Globale",detail:"DXB · OM · UK · SG"},navLinks:{left:[{label:"Rapido",href:"#top",active:!0},{label:"Servizi",href:"#about"}],right:[{label:"Partner",href:"#about"},{label:"FAQ",href:"#faq"}]},navCta:{label:"Scarica l’app",href:"#faq"},intro:{roles:["Cibo","Spesa","Pacchi"],headline:["Tutto consegnato,","in una sola app."],description:"Quick Order porta il tuo pasto in secondi. Verdura fresca a casa e pacchi in tutta la città."},letter:{...ze.hero.letter,eyebrow:"La Promessa RIVO",greeting:"Gentile cliente,",greetings:["Gentile cliente,","Gentile cliente,","Gentile cliente,","Gentile cliente,"],stamp:"Con Cura",sealing:"Invio sicuro",counter:"Cura Ordine",messages:["Il tuo ordine è in lavorazione ora. Ogni piatto è sigillato caldo e controllato con cura fino a casa.","Verdura fresca e spesa quotidiana vengono scelte a mano e protette per arrivare freschissime.","Dai pacchi fragili ai carichi di casa, ogni spedizione è fissata in sicurezza e tracciata dal vivo.","La tua consegna è in viaggio — gestita con sicurezza e attenzione in ogni fase dai nostri corrieri."]}},metrics:{headingPrefix:"RIVO in",headingAccent:"numeri",labels:["Partner e clienti","Ordini consegnati","Recensioni clienti","Cucine e negozi","Dubai · Oman · UK · SG"]},about:{...ze.about,pill:"CHI SIAMO",words:["Una","semplice","app.","Ordina","con","un","tocco,","paga","online","e","segui","ogni","consegna","live","sulla","mappa."],pendulum:{...ze.about.pendulum,tagline:"Cibo, spesa fresca e pacchi — tra Dubai, Oman, Regno Unito e Singapore.",ctaLabel:"Scopri RIVO"}},closing:{...ze.closing,heading:"Domande e risposte"},faq:{...ze.faq,headline:`Domande,
risposte`,intro:"Tutto su Quick Order, spesa fresca, pacchi e guadagni trasparenti tra Dubai, Oman, Regno Unito e Singapore.",searchLabel:"Cerca nelle risposte",contactPrompt:"Hai altre domande?",contactLabel:"Scarica RIVO"},footer:{...ze.footer,status:"Tutti gli hub attivi · Dubai, Oman, UK e Singapore",newsletterButton:"Iscriviti",newsletterDone:"Iscritto"}}},$h=S.createContext({lang:"en",setLang:()=>{},t:ze}),Np="rivo_lang";function ry({children:n}){const[r,s]=S.useState(()=>{if(typeof window>"u")return"en";const l=window.localStorage.getItem(Np);return l&&l in Tp?l:"en"}),a=l=>{s(l),typeof window<"u"&&window.localStorage.setItem(Np,l)};return S.useEffect(()=>{document.documentElement.lang=r},[r]),d.jsx($h.Provider,{value:{lang:r,setLang:a,t:Tp[r]},children:n})}function fr(){return S.useContext($h)}const iy=n=>(n.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g)??[]).join("-").toLowerCase();function sy(n,r,s=[]){if(r==null)throw new Error("[lucide]: iconNode is required when icon name is used");return{name:iy(n),size:24,node:r,...s.length>0?{aliases:s}:{}}}const oy=n=>{let r="",s=!1;for(const a of n){if(a==="-"||a==="_"||a<=" "){s=r.length>0;continue}r.length===0?r+=a.toLowerCase():r+=s?a.toUpperCase():a,s=!1}return r},ay=n=>{const r=oy(n);return r.charAt(0).toUpperCase()+r.slice(1)},Ec=(...n)=>{const r=new Set;for(const s of n)if(typeof s=="string")for(const a of s.split(/\s+/))a&&r.add(a);return[...r].join(" ")},ii={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};function tc(n){return n!=null}function ly(n,r={}){var b,M;const s=r.attributeNames??{},a=C=>s[C]??C,l=n.size??n.width??ii.width,u=n.size??n.height??ii.height,f=((b=n.aliases)==null?void 0:b.filter(C=>typeof C=="string"&&C.trim()!=="").map(C=>`lucide-${C}`))??[],h=[...n.name?[`lucide-${n.name}`]:[],...f],g=((M=r.className)==null?void 0:M.split(" ").filter(Boolean))??[],v=r.includeDefaultClasses===!1?Ec(...g):Ec("lucide",...h,...g);let y=r.strokeWidth??ii["stroke-width"];if(r.absoluteStrokeWidth){const C=Number(y)*Number(n.size??n.width??ii.width)/Number(r.size??r.width??ii.width);Number.isFinite(C)&&(y=C)}return["svg",{...Object.entries(ii).reduce((C,[T,E])=>(C[a(T)]=E,C),{}),..."color"in r&&r.color&&{[a("stroke")]:r.color},..."size"in r&&tc(r.size)&&{[a("width")]:r.size,[a("height")]:r.size},..."width"in r&&tc(r.width)&&{[a("width")]:r.width},..."height"in r&&tc(r.height)&&{[a("height")]:r.height},[a("stroke-width")]:y,...v&&{[a("class")]:v},[a("viewBox")]:`0 0 ${l} ${u}`,...r.hasA11yProp===!1?{[a("aria-hidden")]:"true"}:{},..."attributes"in r&&r.attributes},n.node.map(C=>{const[T,E,G]=C,K=r.nonScalingStroke?{[a("vector-effect")]:"non-scaling-stroke",...E}:E;return G?[T,K,G]:[T,K]})]}function cy(n,r={}){return ly(n,{...r,attributeNames:{...r.attributeNames,class:"className","stroke-width":"strokeWidth","stroke-linecap":"strokeLinecap","stroke-linejoin":"strokeLinejoin","vector-effect":"vectorEffect"}})}const uy=n=>{if(n==null||typeof n!="object")return!1;for(const r in n)if(Object.prototype.hasOwnProperty.call(n,r)&&(r.startsWith("aria-")||r==="role"||r==="title")&&n[r]!=null)return!0;return!1},dy=S.createContext({}),fy=()=>S.useContext(dy),py=S.forwardRef(({color:n,size:r,width:s,height:a,strokeWidth:l,absoluteStrokeWidth:u,nonScalingStroke:f,className:h="",children:g,iconNode:v=[],icon:y={node:v,aliases:[],size:24},...w},b)=>{const{size:M=24,strokeWidth:C=2,absoluteStrokeWidth:T=!1,nonScalingStroke:E=!1,color:G="currentColor",className:K=""}=fy()??{},_=uy(w),[q,ie,X=[]]=cy(y,{color:n??G,width:s??r??M,height:a??r??M,strokeWidth:l??C,absoluteStrokeWidth:u??T,nonScalingStroke:f??E,className:Ec(K,h),hasA11yProp:_,attributes:w});return S.createElement(q,{ref:b,...ie},[...X.map(([D,O])=>S.createElement(D,O)),...Array.isArray(g)?g:[g]])});function qt(n,r=[],s=[]){const a=typeof n=="string"?sy(n,r,s):n,l=S.forwardRef(({className:u,...f},h)=>S.createElement(py,{ref:h,icon:a,className:u,...f}));return a.name&&(l.displayName=ay(a.name)),l}const em={name:"arrow-left",size:24,node:[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]};em.node;const hy=qt(em),tm={name:"arrow-right",size:24,node:[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]};tm.node;const nm=qt(tm),rm={name:"arrow-up-right",size:24,node:[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]};rm.node;const Ac=qt(rm),im={name:"check",size:24,node:[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]};im.node;const sm=qt(im),om={name:"chevron-down",size:24,node:[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]};om.node;const my=qt(om),am={name:"chevron-left",size:24,node:[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]};am.node;const gy=qt(am),lm={name:"chevron-right",size:24,node:[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]};lm.node;const vy=qt(lm),cm={name:"loader-circle",size:24,node:[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]],aliases:["loader-2"]};cm.node;const yy=qt(cm),um={name:"package",size:24,node:[["path",{d:"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",key:"1a0edw"}],["path",{d:"M12 22V12",key:"d0xqtd"}],["polyline",{points:"3.29 7 12 12 20.71 7",key:"ousv84"}],["path",{d:"m7.5 4.27 9 5.15",key:"1c824w"}]]};um.node;const xy=qt(um),dm={name:"shopping-basket",size:24,node:[["path",{d:"m15 11-1 9",key:"5wnq3a"}],["path",{d:"m19 11-4-7",key:"cnml18"}],["path",{d:"M2 11h20",key:"3eubbj"}],["path",{d:"m3.5 11 1.6 7.4a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6l1.7-7.4",key:"yiazzp"}],["path",{d:"M4.5 15.5h15",key:"13mye1"}],["path",{d:"m5 11 4-7",key:"116ra9"}],["path",{d:"m9 11 1 9",key:"1ojof7"}]]};dm.node;const wy=qt(dm),fm={name:"shopping-cart",size:24,node:[["path",{d:"m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18",key:"uebgi3"}],["path",{d:"M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25",key:"1j7c9p"}],["circle",{cx:"18",cy:"20",r:"2",key:"t9985n"}],["circle",{cx:"8",cy:"20",r:"2",key:"ckkr5m"}]]};fm.node;const ky=qt(fm),pm={name:"utensils",size:24,node:[["path",{d:"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2",key:"cjf0a3"}],["path",{d:"M7 2v20",key:"1473qp"}],["path",{d:"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7",key:"1kxujs"}]],aliases:["fork-knife"]};pm.node;const by=qt(pm),hm={name:"x",size:24,node:[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]};hm.node;const Sy=qt(hm),mm=S.createContext({isOpen:!1,openAppModal:()=>{},closeAppModal:()=>{}});function eu(){return S.useContext(mm)}const Cy=[{id:"customer",title:"RIVO Customer",audience:"For Customers",description:"Quick Order food, fresh vegetables, groceries & city parcels in one tap.",cover:"/CC.png",coverVariant:"icon"},{id:"partner",title:"RIVO Partner",audience:"For Delivery Partners",description:"Accept nearby trips with clear upfront earnings and zero hidden deductions.",cover:"/p.png",coverVariant:"portrait"},{id:"owner",title:"RIVO Console",audience:"For Restaurant & Grocery Owners",description:"List Quick Order dishes, manage daily store stock & track every dispatch live.",cover:"/ro.png",coverVariant:"icon"}];function jy({children:n}){const[r,s]=S.useState(!1),a=S.useCallback(()=>s(!0),[]),l=S.useCallback(()=>s(!1),[]);return S.useEffect(()=>{if(!r)return;const u=document.body.style.overflow;document.body.style.overflow="hidden";const f=h=>{h.key==="Escape"&&l()};return window.addEventListener("keydown",f),()=>{document.body.style.overflow=u,window.removeEventListener("keydown",f)}},[r,l]),d.jsxs(mm.Provider,{value:{isOpen:r,openAppModal:a,closeAppModal:l},children:[n,r&&d.jsx("div",{className:"rivo-modal-backdrop",role:"dialog","aria-modal":"true","aria-labelledby":"rivo-app-modal-title",onClick:l,children:d.jsxs("div",{className:"rivo-modal-rect",onClick:u=>u.stopPropagation(),children:[d.jsx("button",{type:"button",className:"rivo-modal-close",onClick:l,"aria-label":"Close app download popup",children:d.jsx(Sy,{"aria-hidden":"true"})}),d.jsxs("div",{className:"rivo-modal-header",children:[d.jsx("span",{className:"rivo-modal-brand-pill",children:"RIVO APPS"}),d.jsx("h2",{id:"rivo-app-modal-title",className:"rivo-modal-title",children:"Get the RIVO App now!"}),d.jsx("p",{className:"rivo-modal-subtitle",children:"Choose the app built for you — Customer, Delivery Partner, or Restaurant & Grocery Owner."})]}),d.jsx("div",{className:"rivo-modal-apps-grid",children:Cy.map(u=>d.jsxs("article",{className:"rivo-modal-app-card",children:[d.jsx("div",{className:`rivo-modal-cover-wrap ${u.coverVariant==="portrait"?"is-portrait":"is-icon"}`,children:d.jsx("img",{src:u.cover,alt:u.title,className:"rivo-modal-cover-img"})}),d.jsxs("div",{className:"rivo-modal-app-body",children:[d.jsx("span",{className:"rivo-modal-app-audience",children:u.audience}),d.jsx("h3",{className:"rivo-modal-app-title",children:u.title}),d.jsx("p",{className:"rivo-modal-app-desc",children:u.description}),d.jsxs("div",{className:"rivo-modal-coming-soon",children:[d.jsx("span",{className:"rivo-coming-dot","aria-hidden":"true"}),"Coming Soon"]})]})]},u.id))})]})})]})}const gm=S.createContext({});function bi(n){const r=S.useRef(null);return r.current===null&&(r.current=n()),r.current}const Ey=typeof window<"u",yi=Ey?S.useLayoutEffect:S.useEffect,ia=S.createContext(null);function Ay(n,r){n.indexOf(r)===-1&&n.push(r)}function sa(n,r){const s=n.indexOf(r);s>-1&&n.splice(s,1)}const Ir=(n,r,s)=>s>r?r:s<n?n:s,pn={},tu=n=>/^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(n),nu=n=>typeof n=="object"&&n!==null,ru=n=>/^0[^.\s]+$/u.test(n);function Ty(n){let r;return()=>(r===void 0&&(r=n()),r)}const bs=n=>n,oa=(...n)=>n.reduce((r,s)=>a=>s(r(a))),ps=(n,r,s)=>{const a=r-n;return a?(s-n)/a:1};class Tc{constructor(){this.subscriptions=[]}add(r){return Ay(this.subscriptions,r),()=>this.remove(r)}remove(r){sa(this.subscriptions,r)}notify(r,s,a){const l=this.subscriptions.length;if(l)if(l===1)this.subscriptions[0](r,s,a);else for(let u=0;u<l;u++){const f=this.subscriptions[u];f&&f(r,s,a)}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}}const Ft=n=>n*1e3,tn=n=>n/1e3,vm=(n,r)=>r?n*(1e3/r):0,Ny=(n,r,s)=>{const a=r-n;return((s-n)%a+a)%a+n},nc=(n,r,s)=>n*(3*(1-n)*((1-n)*r+n*s)+n*n);function Ss(n,r,s,a){return n===r&&s===a?bs:l=>{let u=0,f=1,h=l;for(let g=0;;g++){h>=u&&h<=f||(h=(u+f)/2);const v=nc(h,n,s)-l;if(v*v<1e-28||g===40)break;v>0?f=h:u=h,h-=v*1e-7/(nc(h+1e-7,n,s)-l-v)}return nc(h,r,a)}}const ym=n=>r=>r<=.5?n(2*r)/2:(2-n(2*(1-r)))/2,iu=n=>r=>1-n(1-r),xm=Ss(.33,1.53,.69,.99),su=iu(xm),wm=ym(su),km=n=>n>=1?1:(n*=2)<1?.5*su(n):.5*(2-Math.pow(2,-10*(n-1))),ou=n=>1-Math.sin(Math.acos(n)),My=iu(ou),bm=ym(ou),Ry=Ss(.42,0,1,1),Iy=Ss(0,0,.58,1),au=Ss(.42,0,.58,1),lu=n=>Array.isArray(n)&&typeof n[0]!="number";function Sm(n,r){return lu(n)?n[Ny(0,n.length,r)]:n}const cu=n=>Array.isArray(n)&&typeof n[0]=="number",Py={linear:bs,easeIn:Ry,easeInOut:au,easeOut:Iy,circIn:ou,circInOut:bm,circOut:My,backIn:su,backInOut:wm,backOut:xm,anticipate:km},Ly=n=>typeof n=="string",Nc=n=>{if(cu(n)){const[r,s,a,l]=n;return Ss(r,s,a,l)}else if(Ly(n))return Py[n];return n},An={delta:0,timestamp:0,isProcessing:!1};let qo;function Oy(){qo=void 0}const Ze={now:()=>(qo===void 0&&Ze.set(An.isProcessing||pn.useManualTiming?An.timestamp:performance.now()),qo),set:n=>{qo=n,queueMicrotask(Oy)}},hi=n=>Math.round(n*1e5)/1e5,Cm=n=>r=>typeof r=="string"&&r.startsWith(n),jm=Cm("--"),Dy=Cm("var(--"),uu=n=>Dy(n)?Vy.test(n.split("/*")[0].trim()):!1,Vy=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;function rc(n){return typeof n!="string"?!1:n.split("/*")[0].includes("var(--")}const Si={test:n=>typeof n=="number",parse:parseFloat,transform:n=>n},hs={...Si,transform:n=>Ir(0,1,n)},Vo={...Si,default:1},du=/-?(?:\d+(?:\.\d+)?|\.\d+)/gu;function Fy(n){return n==null}const zy=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,fu=(n,r)=>s=>!!(typeof s=="string"&&zy.test(s)&&s.startsWith(n)||r&&!Fy(s)&&Object.prototype.hasOwnProperty.call(s,r)),Em=(n,r,s)=>a=>{if(typeof a!="string")return a;const[l,u,f,h]=a.match(du);return{[n]:parseFloat(l),[r]:parseFloat(u),[s]:parseFloat(f),alpha:h!==void 0?parseFloat(h):1}},_y=n=>Ir(0,255,n),ic={...Si,transform:n=>Math.round(_y(n))},Er={test:fu("rgb","red"),parse:Em("red","green","blue"),transform:({red:n,green:r,blue:s,alpha:a=1})=>"rgba("+ic.transform(n)+", "+ic.transform(r)+", "+ic.transform(s)+", "+hi(hs.transform(a))+")"},Fo=(n,r,s)=>{const a=n.substring(1+r*s,1+(r+1)*s);return s>1?a:a+a};function By(n){const r=n.length>5?2:1,s=Fo(n,3,r);return{red:parseInt(Fo(n,0,r),16),green:parseInt(Fo(n,1,r),16),blue:parseInt(Fo(n,2,r),16),alpha:s?parseInt(s,16)/255:1}}const Mc={test:fu("#"),parse:By,transform:Er.transform},Cs=n=>({test:r=>typeof r=="string"&&r.endsWith(n)&&r.split(" ").length===1,parse:parseFloat,transform:r=>`${r}${n}`}),Vn=Cs("deg"),mi=Cs("%"),je=Cs("px"),Gy=Cs("vh"),Uy=Cs("vw"),Mp={...mi,parse:n=>mi.parse(n)/100,transform:n=>mi.transform(n*100)},ui={test:fu("hsl","hue"),parse:Em("hue","saturation","lightness"),transform:({hue:n,saturation:r,lightness:s,alpha:a=1})=>"hsla("+Math.round(n)+", "+mi.transform(hi(r))+", "+mi.transform(hi(s))+", "+hi(hs.transform(a))+")"},ht={test:n=>Er.test(n)||Mc.test(n)||ui.test(n),parse:n=>Er.test(n)?Er.parse(n):ui.test(n)?ui.parse(n):Mc.parse(n),transform:n=>typeof n=="string"?n:n.hasOwnProperty("red")?Er.transform(n):ui.transform(n),getAnimatableNone:n=>{const r=ht.parse(n);return r.alpha=0,ht.transform(r)}},qy=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu,Am=new RegExp(du.source),Tm=new RegExp(qy.source,"i");function Wy(n){return isNaN(n)&&typeof n=="string"&&(Am.test(n)||Tm.test(n))}const Nm="number",Mm="color",Hy="var",Ky="var(",Rp="${}",Yy=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)(?![a-z]*\()/giu;function Xy(n){const r=n.toString();return Am.test(r)||Tm.test(r)}function ms(n){const r=n.toString(),s=[],a={color:[],number:[],var:[]},l=[];let u=0;const h=r.replace(Yy,g=>(ht.test(g)?(a.color.push(u),l.push(Mm),s.push(ht.parse(g))):g.startsWith(Ky)?(a.var.push(u),l.push(Hy),s.push(g)):(a.number.push(u),l.push(Nm),s.push(parseFloat(g))),++u,Rp)).split(Rp);return{values:s,split:h,indexes:a,types:l}}function Qy(n){return ms(n).values}function pu({split:n,types:r}){const s=n.length;return a=>{let l="";for(let u=0;u<s;u++)if(l+=n[u],a[u]!==void 0){const f=r[u];f===Nm?l+=hi(a[u]):f===Mm?l+=ht.transform(a[u]):l+=a[u]}return l}}function Zy(n){return pu(ms(n))}const Jy=n=>typeof n=="number"?0:ht.test(n)?ht.getAnimatableNone(n):n,$y=(n,r)=>typeof n=="number"?r!=null&&r.trim().endsWith("/")?n:0:Jy(n);function e1(n){const r=ms(n);return pu(r)(r.values.map((a,l)=>$y(a,r.split[l])))}const En={test:Wy,parse:Qy,createTransformer:Zy,getAnimatableNone:e1};function sc(n,r,s){return s<0&&(s+=1),s>1&&(s-=1),s<1/6?n+(r-n)*6*s:s<1/2?r:s<2/3?n+(r-n)*(2/3-s)*6:n}function t1({hue:n,saturation:r,lightness:s,alpha:a}){n/=360,r/=100,s/=100;let l=0,u=0,f=0;if(!r)l=u=f=s;else{const h=s<.5?s*(1+r):s+r-s*r,g=2*s-h;l=sc(g,h,n+1/3),u=sc(g,h,n),f=sc(g,h,n-1/3)}return{red:Math.round(l*255),green:Math.round(u*255),blue:Math.round(f*255),alpha:a}}function Qo(n,r){return s=>s>0?r:n}const Pr=(n,r,s)=>n+(r-n)*s,oc=(n,r,s)=>{const a=n*n,l=s*(r*r-a)+a;return l<0?0:Math.sqrt(l)},n1=[Mc,Er,ui],r1=n=>n1.find(r=>r.test(n));function Ip(n){const r=r1(n);if(!r)return!1;let s=r.parse(n);return r===ui&&(s=t1(s)),s}const Pp=(n,r)=>{const s=Ip(n),a=Ip(r);if(!s||!a)return Qo(n,r);const l={...s};return u=>(l.red=oc(s.red,a.red,u),l.green=oc(s.green,a.green,u),l.blue=oc(s.blue,a.blue,u),l.alpha=Pr(s.alpha,a.alpha,u),Er.transform(l))},Rc=new Set(["none","hidden"]);function i1(n,r){return Rc.has(n)?s=>s<=0?n:r:s=>s>=1?r:n}function s1(n,r){return s=>Pr(n,r,s)}function hu(n){return typeof n=="number"?s1:typeof n=="string"?uu(n)?Qo:ht.test(n)?Pp:l1:Array.isArray(n)?Rm:typeof n=="object"?ht.test(n)?Pp:o1:Qo}function Rm(n,r){const s=[...n],a=s.length,l=n.map((u,f)=>hu(u)(u,r[f]));return u=>{for(let f=0;f<a;f++)s[f]=l[f](u);return s}}function o1(n,r){const s={...n,...r},a={};for(const l in s)n[l]!==void 0&&r[l]!==void 0&&(a[l]=hu(n[l])(n[l],r[l]));return l=>{for(const u in a)s[u]=a[u](l);return s}}function a1(n,r){const s=[],a={color:0,var:0,number:0};for(let l=0;l<r.values.length;l++){const u=r.types[l],f=n.indexes[u][a[u]],h=n.values[f]??0;s[l]=h,a[u]++}return s}const l1=(n,r)=>{const s=ms(n),a=ms(r);return s.indexes.var.length===a.indexes.var.length&&s.indexes.color.length===a.indexes.color.length&&s.indexes.number.length>=a.indexes.number.length?Rc.has(n)&&!a.values.length||Rc.has(r)&&!s.values.length?i1(n,r):oa(Rm(a1(s,a),a.values),pu(a)):Qo(n,r)},Lp=/^(-?(?:\d+(?:\.\d*)?|\.\d+))([a-z%]*)$/iu;function c1(n,r){const s=Lp.exec(n);if(!s)return;const a=Lp.exec(r);if(!a||s[2]!==a[2])return;const l=s[2],u=parseFloat(s[1]),f=parseFloat(a[1]);return h=>hi(Pr(u,f,h))+l}function mu(n,r,s){if(typeof n=="number"&&typeof r=="number"&&typeof s=="number")return Pr(n,r,s);if(typeof n=="string"&&typeof r=="string"){const l=c1(n,r);if(l)return l}return hu(n)(n,r)}const zo=["setup","read","resolveKeyframes","preUpdate","update","preRender","render","postRender"];function u1(n){let r=new Set,s=new Set,a=!1,l=!1,u;const f=new Set;let h={delta:0,timestamp:0,isProcessing:!1};function g(y){f.has(y)&&(s.add(y),n()),(u=y)(h)}const v={schedule:(y,w=!1,b=!1)=>{const M=b&&a,C=M?r:s;return w&&f.add(y),M&&y!==u&&C.delete(y),C.add(y),y},cancel:y=>{s.delete(y),f.delete(y)},process:y=>{if(h=y,a){l=!0;return}a=!0;const w=r;r=s,s=w,r.forEach(g),r.clear(),u=void 0,a=!1,l&&(l=!1,v.process(y))}};return v}const d1=40;function Im(n,r,s={delta:0,timestamp:0,isProcessing:!1}){let a=!1,l=!0;const u=()=>a=!0,f=zo.reduce((_,q)=>(_[q]=u1(u),_),{}),{setup:h,read:g,resolveKeyframes:v,preUpdate:y,update:w,preRender:b,render:M,postRender:C}=f,T=()=>{const _=pn.useManualTiming,q=_?s.timestamp:performance.now();a=!1,_||(s.delta=l?1e3/60:Math.max(Math.min(q-s.timestamp,d1),1)),s.timestamp=q,s.isProcessing=!0,h.process(s),g.process(s),v.process(s),y.process(s),w.process(s),b.process(s),M.process(s),C.process(s),s.isProcessing=!1,a&&r&&(l=!1,n(T))},E=()=>{a=!0,l=!0,s.isProcessing||n(T)};return{schedule:zo.reduce((_,q)=>{const ie=f[q];return _[q]=(X,D=!1,O=!1)=>(a||E(),ie.schedule(X,D,O)),_},{}),cancel:_=>{for(let q=0;q<zo.length;q++)f[zo[q]].cancel(_)},state:s,steps:f}}const{schedule:dt,cancel:Sn}=Im(typeof requestAnimationFrame<"u"?requestAnimationFrame:bs,!0,An),gu=n=>{const r=({timestamp:s})=>n(s);return{start:(s=!0)=>dt.update(r,s),stop:()=>Sn(r),now:()=>An.isProcessing?An.timestamp:Ze.now()}},Pm=(n,r,s=10)=>{let a="";const l=Math.max(Math.round(r/s),2);for(let u=0;u<l;u++)a+=Math.round(n(u/(l-1))*1e4)/1e4+", ";return`linear(${a.substring(0,a.length-2)})`},vu=2e4;function yu(n,r=50,s=vu,a){let l=0,u=n.next(l);for(;!u.done&&l<s;)l+=r,u=n.next(l);return l>=s?1/0:l}function Lm(n,r=100,s){const{keyframes:a,velocity:l}=n,u=a&&a[a.length-1]-a[0],f=s({...n,velocity:l&&u?l*r/u:l,keyframes:[0,r]}),h=Math.min(yu(f),vu);return{type:"keyframes",ease:g=>f.next(h*g).value/r,duration:tn(h)}}const Op=100,Dp=10,f1=1,p1=800,Om=.3,h1=.3,m1=.01,g1=2,v1=.005,y1=.5,x1=.01,w1=10,Vp=.05,Dm=n=>n<0?1/Math.max(1+n,Vp):Math.max(1-n,Vp);function Vm(n,r){if(!(n>1))return 1;const s=Math.sqrt(n*n-1),a=n-s,l=n+s,u=2*s*Math.exp(-r)*(1+r);return Fm(f=>l*Math.exp(-a*f)-a*Math.exp(-l*f)-u,f=>Math.exp(-l*f)-Math.exp(-a*f),r)/r}function Ic(n,r){return n*Math.sqrt(1-r*r)}const k1=12;function Fm(n,r,s){let a=s;for(let l=1;l<k1;l++)a=a-n(a)/r(a);return a}const ac=.001;function b1({duration:n=p1,bounce:r=Om}){let s,a;const l=Dm(r);n=Ir(x1,w1,tn(n)),l<1?(s=v=>{const y=v*l,w=y*n,b=Ic(v,l),M=Math.exp(-w);return ac-y/b*M},a=v=>{const w=v*l*n,b=l*l*v*v*n,M=Math.exp(-w),C=Ic(v*v,l);return(-s(v)+ac>0?-1:1)*-b*M/C}):(s=v=>{const y=Math.exp(-v*n),w=v*n+1;return-ac+y*w},a=v=>{const y=Math.exp(-v*n),w=-v*(n*n);return y*w});const u=5/n,f=Fm(s,a,u),h=f*Vm(l,f*n),g=h*h;return{stiffness:g,damping:l*2*Math.sqrt(g),duration:Ft(n)}}const Pc=(n,r)=>(r?n>=0:n>0)&&n<1/0;function lc(n,r){if(Pc(n,r))return n}function S1(n){const r=lc(n.stiffness),s=lc(n.damping,!0),a=lc(n.mass),l={...n,stiffness:r??Op,damping:s??Dp,mass:a??f1,isResolvedFromDuration:!1,isTimeDefined:(r??s??a)===void 0&&(n.duration!==void 0||n.bounce!==void 0)};if(l.isTimeDefined){if(n.visualDuration){const u=Dm(n.bounce||0),f=2*Math.PI/(n.visualDuration*1.2)*Vm(u,2*Math.PI/1.2);l.stiffness=f*f,l.damping=2*u*Math.sqrt(l.stiffness)}else Object.assign(l,b1(l)),l.isResolvedFromDuration=!0;(!Pc(l.stiffness)||!Pc(l.damping,!0))&&(l.stiffness=Op,l.damping=Dp)}return l}function Fp(n=h1,r=Om){const s=typeof n!="object"?{visualDuration:n,keyframes:[0,1],bounce:r}:n,a=s.keyframes[0],l=s.keyframes[s.keyframes.length-1],u={done:!1,value:a},{stiffness:f,damping:h,mass:g,duration:v,isResolvedFromDuration:y,isTimeDefined:w}=S1({...s}),b=D=>y?0:-tn(D),M=h/(2*Math.sqrt(f*g)),C=tn(Math.sqrt(f/g)),T=M*C,E={target:l,delta:l-a,velocity:b(s.velocity)||0,restSpeed:0,restDelta:0},G=()=>{const D=Math.abs(E.delta)<5;E.restSpeed=s.restSpeed||(D?m1:g1),E.restDelta=s.restDelta||(D?v1:y1)};G();let K,_,q;if(M<1){const D=Ic(C,M),O={A:0,sinC:0,cosC:0,t:-1,env:0,sin:0,cos:0};q=()=>{O.A=(E.velocity+T*E.delta)/D,O.sinC=T*O.A+E.delta*D,O.cosC=T*E.delta-O.A*D};const te=ae=>{ae!==O.t&&(O.t=ae,O.env=Math.exp(-T*ae),O.sin=Math.sin(D*ae),O.cos=Math.cos(D*ae))};K=ae=>(te(ae),E.target-O.env*(O.A*O.sin+E.delta*O.cos)),_=ae=>(te(ae),O.env*(O.sinC*O.sin+O.cosC*O.cos))}else if(M===1){K=O=>E.target-Math.exp(-C*O)*(E.delta+(E.velocity+C*E.delta)*O);const D={C:0};q=()=>{D.C=E.velocity+C*E.delta},_=O=>Math.exp(-C*O)*(C*D.C*O-E.velocity)}else{const D=C*Math.sqrt(M*M-1),O=T-D,te=T+D,ae=D<1||w?1/0:300/D,ge=(he,fe)=>Math.exp(fe>ae?(T-he)*ae-T*fe:-he*fe),pe={S:0,F:0};q=()=>{const he=(E.velocity+T*E.delta)/D;pe.S=(E.delta+he)/2,pe.F=(E.delta-he)/2},K=he=>E.target-pe.S*ge(O,he)-pe.F*ge(te,he),_=he=>O*pe.S*ge(O,he)+te*pe.F*ge(te,he)}q();const ie=y&&v||null,X={calculatedDuration:ie,retarget:(D,O)=>{E.target=D[D.length-1],E.delta=E.target-D[0],E.velocity=b(O),s.restSpeed&&s.restDelta||G(),X.calculatedDuration=ie,u.done=!1,q()},velocity:D=>Ft(_(D)),next:D=>{const O=K(D);if(y)u.done=D>=v;else{const te=Ft(_(D));u.done=Math.abs(te)<=E.restSpeed&&Math.abs(E.target-O)<=E.restDelta}return u.value=u.done?E.target:O,u},toString:()=>{const D=Math.min(yu(X),vu),O=Pm(te=>X.next(D*te).value,D,30);return D+"ms "+O}};return X}const aa=Object.assign(Fp,{applyToOptions:n=>{const r=Lm(n,100,Fp);return n.ease=r.ease,n.duration=Ft(r.duration),n.type="keyframes",n}});function Zo({keyframes:n,velocity:r=0,power:s=.8,timeConstant:a=325,bounceDamping:l=10,bounceStiffness:u=500,modifyTarget:f,min:h,max:g,restDelta:v=.5,restSpeed:y}){const w=n[0],b={done:!1,value:w},M=D=>D<h||D>g,C=D=>h===void 0?g:g===void 0||Math.abs(h-D)<Math.abs(g-D)?h:g;let T=s*r;const E=w+T,G=f?f(E):E;G!==E&&(T=G-w);const K=D=>-T*Math.exp(-D/a),_=D=>{const O=K(D);b.done=Math.abs(O)<=v,b.value=b.done?G:D?G+O:w};let q,ie;const X=D=>{M(b.value)&&(q=D,ie=aa({keyframes:[b.value,C(b.value)],velocity:-K(D)/a*1e3,damping:l,stiffness:u,restDelta:v,restSpeed:y}))};return X(0),{calculatedDuration:null,next:D=>{let O=!1;return!ie&&q===void 0&&(O=!0,_(D),X(D)),q!==void 0&&D>=q?ie.next(D-q):(!O&&_(D),b)}}}function C1(n,r,s){const a=[],l=pn.mix||mu,u=n.length-1;for(let f=0;f<u;f++){let h=(s==null?void 0:s(n[f],n[f+1]))||l(n[f],n[f+1]);if(r){const g=Array.isArray(r)?r[f]||bs:r;h=oa(g,h)}a.push(h)}return a}function zm(n,r,{clamp:s=!0,ease:a,mixer:l}={}){const u=n.length;if(u===1)return()=>r[0];if(u===2&&r[0]===r[1])return()=>r[1];const f=n[0]===n[1];n[0]>n[u-1]&&(n=[...n].reverse(),r=[...r].reverse());const h=C1(r,a,l),g=h.length,v=y=>{if(f&&y<n[0])return r[0];let w=0;if(g>1)for(;w<n.length-2&&!(y<n[w+1]);w++);const b=ps(n[w],n[w+1],y);return h[w](b)};return s?y=>v(Ir(n[0],n[u-1],y)):v}function _m(n,r){const s=n[n.length-1];for(let a=1;a<=r;a++){const l=ps(0,r,a);n.push(Pr(s,1,l))}}function xi(n){const r=[0];return _m(r,n.length-1),r}function j1(n,r){return n.map(s=>s*r)}function E1(n,r){return n.map(()=>r||au).splice(0,n.length-1)}function dr({duration:n=300,keyframes:r,times:s,ease:a="easeInOut",mixer:l}){const u=typeof r[0]=="number"?void 0:l,f=lu(a)?a.map(Nc):Nc(a)||au,h={done:!1,value:r[0]};let g=-1;if(!u){for(let w=1;w<r.length;w++)if(r[w]!==r[w-1]){if(g>=0){g=-2;break}g=w-1}}if(g>=0){const w=s&&s.length===r.length?s:xi(r),b=w[g]*n,M=w[g+1]*n,C=r[g],T=r[g+1],E=Array.isArray(f)?f[g]:f,G=(pn.mix||mu)(C,T),K=r.length-2;return{calculatedDuration:n,next:_=>(h.value=g&&_<b?G(0):g<K&&(_>=M||!n)?typeof T=="number"?T:G(1):G(E(_>=M||!n?1:_<=b?0:(_-b)/(M-b))),h.done=_>=n,h)}}const v=j1(s&&s.length===r.length?s:xi(r),n),y=zm(v,r,{ease:Array.isArray(f)?f:E1(r,f),mixer:u});return{calculatedDuration:n,next:w=>(h.value=y(w),h.done=w>=n,h)}}const A1=5;function T1(n,r,s){const a=Math.max(r-A1,0);return vm(s-n(a),r-a)}function Bm(n,r,s=0){return r<=0?s:n.velocity?n.velocity(r):T1(a=>n.next(a).value,r,n.next(r).value)}function gs(n,{repeat:r,repeatType:s="loop"},a,l=1){let u,f,h=0;for(let y=0;y<n.length;y++){const w=n[y];w!==null&&(h++||(u=w),f=w)}const v=l<0||r&&s!=="loop"&&r%2===1?0:h-1;return!v||a===void 0?v?f:u:a}const N1={decay:Zo,inertia:Zo,tween:dr,keyframes:dr,spring:aa};function Gm(n){typeof n.type=="string"&&(n.type=N1[n.type])}const M1=40,xu=(n,r)=>r-n>M1&&!pn.useManualTiming?r:n;function R1(n,r){return{kind:n,animation:r,timestamp:Ze.now(),frameTimestamp:An.timestamp,frameIsProcessing:An.isProcessing}}function Um(n,r,s){const a=globalThis.__MOTION_INSPECT__;if(a)try{a({...R1("animation-start",n),options:s?{...r,...s}:r})}catch{}}class la{constructor(){this.isResolved=!1}get finished(){return this._finished||(this._finished=this.isResolved?Promise.resolve():new Promise(r=>{this._resolve=r})),this._finished}updateFinished(){this._finished=this._resolve=void 0,this.isResolved=!1}notifyFinished(){var r;this.isResolved=!0,(r=this._resolve)==null||r.call(this)}then(r,s){return this.finished.then(r,s)}}const I1=n=>n/100,vs=n=>Math.round(n*1e4)/1e4;class wi extends la{constructor(r){super(),this.state="idle",this.startTime=null,this.isStopped=!1,this.currentTime=0,this.holdTime=null,this.playbackSpeed=1,this.delayState={done:!1,value:void 0},this.stop=()=>{var l,u;const{motionValue:s}=this.options,a=Ze.now();s&&s.updatedAt!==a&&this.tick(s.updatedAt=a),this.isStopped=!0,this.state!=="idle"&&(this.teardown(),(u=(l=this.options).onStop)==null||u.call(l))},this.options=r,this.initAnimation(),this.play(),r.autoplay===!1&&this.pause(),Um(this,this.options)}initAnimation(){var w;const{options:r}=this;Gm(r);const{type:s=dr,repeat:a=0,repeatDelay:l=0,repeatType:u,velocity:f=0}=r;let{keyframes:h}=r;const g=s||dr;this.mixKeyframes=void 0,g!==dr&&typeof h[0]!="number"&&(this.mixKeyframes=oa(I1,((w=r.mixer)==null?void 0:w.call(r,h[0],h[1]))||mu(h[0],h[1])),h=[0,100]);const v=g(h===r.keyframes?r:{...r,keyframes:h});u==="mirror"&&(this.mirroredGenerator=g({...r,keyframes:[...h].reverse(),velocity:-f})),v.calculatedDuration===null&&(v.calculatedDuration=yu(v));const{calculatedDuration:y}=v;this.calculatedDuration=y,this.resolvedDuration=y+l,this.totalDuration=this.resolvedDuration*(a+1)-l,this.generator=v}updateTime(r){this.currentTime=this.holdTime??Math.round(r-this.startTime)*this.playbackSpeed}tick(r,s=!1){const{generator:a,totalDuration:l,calculatedDuration:u}=this;if(this.startTime===null)return a.next(0);const{delay:f=0,keyframes:h,type:g,onUpdate:v,finalKeyframe:y}=this.options;this.startTime===this.pendingStartTime&&(this.startTime=xu(this.startTime,r)),this.pendingStartTime=void 0,this.speed>0?this.startTime=Math.min(this.startTime,r):this.speed<0&&(this.startTime=Math.min(r-l/this.speed,this.startTime)),s?this.currentTime=r:this.updateTime(r);const w=this.currentTime-f*(this.playbackSpeed>=0?1:-1),b=this.playbackSpeed>=0?w<0:w>l;this.currentTime=Math.max(w,0),this.state==="finished"&&this.holdTime===null&&(this.currentTime=l);const M=this.generate(this.currentTime,b);let{done:C}=M;b||(C=this.playbackSpeed>=0?u<1/0?this.currentTime>=l:C:this.currentTime<=0);const T=this.holdTime===null&&(this.state==="finished"||this.state==="running"&&C);return T&&g!==Zo&&(M.value=gs(h,this.options,y,this.speed)),v&&v(M.value),T&&this.finish(),M}at(r){return this.holdTime??vs((r-this.startTime)*this.playbackSpeed)}sampleAt(r,s){const{options:a,totalDuration:l}=this,u=this.at(r)-(a.delay||0);return u>=l&&a.type!==Zo?gs(a.keyframes,a,s?void 0:a.finalKeyframe):this.generate(Math.max(u,0),u<0).value}generate(r,s){const{generator:a,totalDuration:l,mixKeyframes:u,mirroredGenerator:f,resolvedDuration:h}=this,{keyframes:g,repeat:v,repeatType:y,repeatDelay:w}=this.options;let b=r,M=a;if(v){const T=Math.min(r,l)/h;let E=Math.floor(T),G=T%1;!G&&T>=1&&(G=1),G===1&&E--,E=Math.min(E,v+1),!!(E%2)&&(y==="reverse"?(G=1-G,w&&(G-=w/h)):y==="mirror"&&(M=f)),b=Ir(0,1,G)*h}let C;return s?(this.delayState.value=g[0],C=this.delayState):C=M.next(b),u&&!s&&(C.value=u(C.value)),C}get duration(){return tn(this.calculatedDuration)}get iterationDuration(){return this.duration+tn(this.options.delay??0)}get time(){return tn(this.currentTime)}set time(r){this.state==="finished"&&this.updateFinished(),r=Ft(r),this.currentTime=r,this.startTime===null||this.holdTime!==null||this.playbackSpeed===0?this.holdTime=r:this.driver&&(this.startTime=this.driver.now()-r/this.playbackSpeed),this.driver?this.driver.start(!1):(this.startTime=0,this.state="paused",this.holdTime=r,this.tick(r))}getGeneratorVelocity(){return Bm(this.generator,this.currentTime,this.options.velocity)}get speed(){return this.playbackSpeed}set speed(r){const s=this.playbackSpeed!==r;s&&this.driver&&this.updateTime(Ze.now()),this.playbackSpeed=r,s&&this.driver&&(this.time=tn(this.currentTime))}play(){var l,u;if(this.isStopped)return;const{driver:r=gu,startTime:s}=this.options;this.driver||(this.driver=r(f=>this.tick(f))),(u=(l=this.options).onPlay)==null||u.call(l);const a=this.driver.now();this.state==="finished"?(this.updateFinished(),this.startTime=a):this.holdTime!==null?this.startTime=a-this.holdTime/(this.playbackSpeed||1):this.startTime||(this.startTime=s??(this.pendingStartTime=a)),this.state==="finished"&&this.speed<0&&(this.startTime+=this.calculatedDuration),this.holdTime=null,this.state="running",this.driver.start()}pause(){this.state="paused",this.updateTime(Ze.now()),this.holdTime=this.currentTime}complete(){this.state!=="running"&&this.play(),this.state="finished",this.holdTime=null}finish(){var r,s;this.notifyFinished(),this.teardown(),this.state="finished",(s=(r=this.options).onComplete)==null||s.call(r)}cancel(){var r,s;this.holdTime=null,this.startTime=0,this.tick(0),this.teardown(),(s=(r=this.options).onCancel)==null||s.call(r)}teardown(){var r;this.state="idle",(r=this.driver)==null||r.stop(),this.driver=void 0,this.startTime=this.holdTime=null}sample(r){return this.startTime=0,this.tick(r,!0)}attachTimeline(r){var s;return this.options.allowFlatten&&(this.options.type="keyframes",this.options.ease="linear",this.initAnimation()),(s=this.driver)==null||s.stop(),r.observe(this)}}const P1=new Set(["brightness","contrast","saturate","opacity"]);function L1(n){const[r,s]=n.slice(0,-1).split("(");if(r==="drop-shadow")return n;const[a]=s.match(du)||[];if(!a)return n;const l=s.replace(a,"");let u=P1.has(r)?1:0;return a!==s&&(u*=100),r+"("+u+l+")"}const O1=/\b([a-z-]*)\(.*?\)/gu,Lc={...En,getAnimatableNone:n=>{const r=n.match(O1);return r?r.map(L1).join(" "):n}},Oc={...En,getAnimatableNone:n=>{const r=En.parse(n);return En.createTransformer(n)(r.map(a=>typeof a=="number"?0:typeof a=="object"?{...a,alpha:1}:a))}},zp={...Si,transform:Math.round},qm={rotate:Vn,pathRotation:Vn,rotateX:Vn,rotateY:Vn,rotateZ:Vn,scale:Vo,scaleX:Vo,scaleY:Vo,scaleZ:Vo,skew:Vn,skewX:Vn,skewY:Vn,distance:je,translateX:je,translateY:je,translateZ:je,x:je,y:je,z:je,perspective:je,transformPerspective:je,opacity:hs,originX:Mp,originY:Mp,originZ:je},Fn={borderWidth:je,borderTopWidth:je,borderRightWidth:je,borderBottomWidth:je,borderLeftWidth:je,borderRadius:je,borderTopLeftRadius:je,borderTopRightRadius:je,borderBottomRightRadius:je,borderBottomLeftRadius:je,width:je,maxWidth:je,height:je,maxHeight:je,top:je,right:je,bottom:je,left:je,inset:je,insetBlock:je,insetBlockStart:je,insetBlockEnd:je,insetInline:je,insetInlineStart:je,insetInlineEnd:je,padding:je,paddingTop:je,paddingRight:je,paddingBottom:je,paddingLeft:je,paddingBlock:je,paddingBlockStart:je,paddingBlockEnd:je,paddingInline:je,paddingInlineStart:je,paddingInlineEnd:je,margin:je,marginTop:je,marginRight:je,marginBottom:je,marginLeft:je,marginBlock:je,marginBlockStart:je,marginBlockEnd:je,marginInline:je,marginInlineStart:je,marginInlineEnd:je,fontSize:je,backgroundPositionX:je,backgroundPositionY:je,...qm,zIndex:zp,fillOpacity:hs,strokeOpacity:hs,numOctaves:zp},D1={...Fn,color:ht,backgroundColor:ht,outlineColor:ht,fill:ht,stroke:ht,borderColor:ht,borderTopColor:ht,borderRightColor:ht,borderBottomColor:ht,borderLeftColor:ht,filter:Lc,WebkitFilter:Lc,mask:Oc,WebkitMask:Oc},Wm=n=>D1[n],V1=new Set([Lc,Oc]);let _p,Bp,cc;function wu(n,r){if(n===_p&&r===Bp)return cc;let s=Wm(n);return V1.has(s)||(s=En),cc=s.getAnimatableNone?s.getAnimatableNone(r):void 0,_p=n,Bp=r,cc}function F1(n){for(let r=1;r<n.length;r++)n[r]??(n[r]=n[r-1])}const Ar=n=>n*180/Math.PI,Dc=n=>{const r=Ar(Math.atan2(n[1],n[0]));return Vc(r)},z1={x:4,y:5,translateX:4,translateY:5,scaleX:0,scaleY:3,scaleZ:()=>1,scale:n=>(Math.abs(n[0])+Math.abs(n[3]))/2,rotate:Dc,rotateZ:Dc,skewX:n=>Ar(Math.atan(n[1])),skewY:n=>Ar(Math.atan(n[2])),skew:n=>(Math.abs(n[1])+Math.abs(n[2]))/2},Vc=n=>(n=n%360,n<0&&(n+=360),n),Gp=Dc,Up=n=>Math.hypot(n[0],n[1]),qp=n=>Math.hypot(n[4],n[5]),_1={x:12,y:13,z:14,translateX:12,translateY:13,translateZ:14,scaleX:Up,scaleY:qp,scaleZ:n=>Math.hypot(n[8],n[9],n[10]),scale:n=>(Up(n)+qp(n))/2,rotateX:n=>Vc(Ar(Math.atan2(n[6],n[5]))),rotateY:n=>Vc(Ar(Math.atan2(-n[2],n[0]))),rotateZ:Gp,rotate:Gp,skewX:n=>Ar(Math.atan(n[4])),skewY:n=>Ar(Math.atan(n[1])),skew:n=>(Math.abs(n[1])+Math.abs(n[4]))/2};function ys(n){return n.includes("scale")?1:0}function ku(n,r){if(!n||n==="none")return ys(r);const s=n.match(/^matrix(3d)?\(([-\d.e\s,]+)\)$/u);if(!s)return ys(r);const a=(s[1]?_1:z1)[r],l=s[2].split(",").map(u=>parseFloat(u));return typeof a=="function"?a(l):l[a]}const Hm=(n,r)=>{const{transform:s="none"}=getComputedStyle(n);return ku(s,r)},hn=["transformPerspective","x","y","z","translateX","translateY","translateZ","scale","scaleX","scaleY","scaleZ","rotate","rotateX","rotateY","rotateZ","skew","skewX","skewY"],Ut=new Set([...hn,"pathRotation"]),Wp=n=>n===Si||n===je,B1=new Set(["x","y","z"]),G1=hn.filter(n=>!B1.has(n));function U1(n){const r=[];return G1.forEach(s=>{const a=n.getValue(s);if(a!==void 0){const l=a.get(),u=s.startsWith("scale")?1:0;if(l===u)return;r.push([s,l]),a.set(u)}}),r}const q1=new Set(["bottom","right"]);function Hp(n,r,s,a,l,u){const f=parseFloat(n);if(!isNaN(f))return f;const{min:h,max:g}=r()[s],v=g-h;return u==="border-box"?v:v-parseFloat(a)-parseFloat(l)}const Kp=({transform:n})=>ku(n,"x"),Yp=({transform:n})=>ku(n,"y"),uc={width:({width:n,paddingLeft:r="0",paddingRight:s="0",boxSizing:a},l)=>Hp(n,l,"x",r,s,a),height:({height:n,paddingTop:r="0",paddingBottom:s="0",boxSizing:a},l)=>Hp(n,l,"y",r,s,a),top:({top:n})=>parseFloat(n),left:({left:n})=>parseFloat(n),bottom:({top:n},r)=>{const{y:s}=r();return parseFloat(n)+(s.max-s.min)},right:({left:n},r)=>{const{x:s}=r();return parseFloat(n)+(s.max-s.min)},x:Kp,y:Yp,translateX:Kp,translateY:Yp},Tr=new Set;let Fc=!1,zc=!1,_c=!1;function Km(){if(zc){const n=[],r=new Set,s=new Set;Tr.forEach(l=>{l.needsMeasurement&&(n.push(l),r.add(l.element),q1.has(l.name)&&s.add(l.element))});const a=new Map;s.forEach(l=>{const u=U1(l);u.length&&(a.set(l,u),l.render())}),n.forEach(l=>l.measureInitialState()),r.forEach(l=>{l.render();const u=a.get(l);u&&u.forEach(([f,h])=>{var g;(g=l.getValue(f))==null||g.set(h)})}),n.forEach(l=>l.measureEndState()),n.forEach(l=>{l.suspendedScrollY!==void 0&&window.scrollTo(0,l.suspendedScrollY)})}zc=!1,Fc=!1,Tr.forEach(n=>n.complete(_c)),Tr.clear()}function Ym(){Tr.forEach(n=>{n.readKeyframes(),n.needsMeasurement&&(zc=!0)})}function W1(){_c=!0,Ym(),Km(),_c=!1}function H1(n,r,s){if(typeof n=="string"){if(tu(n)||ru(n))return parseFloat(n);if(!En.test(n)&&En.test(s))return wu(r,s)}return n??void 0}class bu{constructor(r,s,a,l,u,f=!1){this.state="pending",this.isAsync=!1,this.needsMeasurement=!1,this.unresolvedKeyframes=[...r],this.onComplete=s,this.name=a,this.motionValue=l,this.element=u,this.isAsync=f}scheduleResolve(){this.state="scheduled",this.isAsync?(Tr.add(this),Fc||(Fc=!0,dt.read(Ym),dt.resolveKeyframes(Km))):(this.readKeyframes(),this.complete())}readKeyframes(){const{unresolvedKeyframes:r,name:s,element:a,motionValue:l}=this;if(r[0]===null){const u=l==null?void 0:l.get(),f=r[r.length-1];if(u!==void 0)r[0]=u;else if(a&&s){const h=H1(a.readValue(s,f),s,f);h!==void 0&&(r[0]=h)}r[0]===void 0&&(r[0]=f),l&&u===void 0&&l.set(r[0])}F1(r)}setFinalKeyframe(){}measureInitialState(){}renderEndStyles(){}measureEndState(){}complete(r=!1){this.state="complete",this.onComplete(this.unresolvedKeyframes,this.finalKeyframe,r),Tr.delete(this)}cancel(){this.state==="scheduled"&&(Tr.delete(this),this.state="pending")}resume(){this.state==="pending"&&this.scheduleResolve()}}const js=n=>n.startsWith("--");function Xm(n,r,s){js(r)?n.style.setProperty(r,s):n.style[r]=s}const K1={};function Qm(n,r){const s=Ty(n);return()=>K1[r]??s()}const Y1=Qm(()=>window.ScrollTimeline!==void 0,"scrollTimeline"),Su=Qm(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch{return!1}return!0},"linearEasing"),di=([n,r,s,a])=>`cubic-bezier(${n}, ${r}, ${s}, ${a})`,Bc={linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:di([0,.65,.55,1]),circOut:di([.55,0,1,.45]),backIn:di([.31,.01,.66,-.59]),backOut:di([.33,1.53,.69,.99])};function Zm(n,r){if(n)return typeof n=="function"?Su()?Pm(n,r):"ease-out":cu(n)?di(n):Array.isArray(n)?n.map(s=>Zm(s,r)||Bc.easeOut):Bc[n]}function X1(n,r,s,{delay:a=0,duration:l=300,repeat:u=0,repeatType:f="loop",ease:h="easeOut",times:g}={},v=void 0){const y={[r]:s};g&&(y.offset=g);const w=Zm(h,l);Array.isArray(w)&&(y.easing=w);const b={delay:a,duration:l,easing:Array.isArray(w)?"linear":w,fill:"both",iterations:u+1,direction:f==="reverse"?"alternate":"normal"};return v&&(b.pseudoElement=v),n.animate(y,b)}function Cu(n){return typeof n=="function"&&"applyToOptions"in n}function Q1({type:n,...r}){return Cu(n)&&Su()?n.applyToOptions(r):(r.duration??(r.duration=300),r.ease??(r.ease="easeOut"),r)}class Jm extends la{constructor(r){if(super(),this.finishedTime=null,this.isStopped=!1,this.manualStartTime=null,!r)return;const{element:s,name:a,keyframes:l,pseudoElement:u,allowFlatten:f=!1,finalKeyframe:h,onComplete:g}=r;this.isPseudoElement=!!u,this.allowFlatten=f,this.options=r;const v=Q1(r);this.animation=X1(s,a,l,v,u),v.autoplay===!1&&this.animation.pause(),this.animation.onfinish=this.onFinish=()=>{var y;if(this.animation.onfinish=null,this.finishedTime=this.time,!u){const w=gs(l,this.options,h,this.speed);(y=this.updateMotionValue)==null||y.call(this,w),Xm(s,a,w),this.animation.cancel()}g==null||g(),this.notifyFinished()},Um(this,r,v)}play(){this.isStopped||(this.manualStartTime=null,this.animation.onfinish=this.onFinish,this.animation.play(),this.state==="finished"&&this.updateFinished())}pause(){this.animation.pause()}complete(){var r,s;this.isStopped||(this.animation.onfinish=this.onFinish),(s=(r=this.animation).finish)==null||s.call(r)}cancel(){this.animation.onfinish=null;try{this.animation.cancel()}catch{}}stop(){this.isStopped||(this.isStopped=!0,!(this.state==="idle"||this.finishedTime!==null)&&(this.updateMotionValue?this.updateMotionValue():this.commitStyles(),this.isPseudoElement||this.cancel()))}commitStyles(){var s,a,l;const r=(s=this.options)==null?void 0:s.element;!this.isPseudoElement&&(r!=null&&r.isConnected)&&((l=(a=this.animation).commitStyles)==null||l.call(a))}get duration(){var s,a;const r=((a=(s=this.animation.effect)==null?void 0:s.getComputedTiming)==null?void 0:a.call(s).duration)||0;return tn(Number(r))}get iterationDuration(){const{delay:r=0}=this.options||{};return this.duration+tn(r)}get time(){return tn(Number(this.animation.currentTime)||0)}set time(r){const s=this.finishedTime!==null;this.manualStartTime=null,this.finishedTime=null,this.animation.currentTime=Ft(r),s&&(this.animation.pause(),this.updateFinished())}get speed(){return this.animation.playbackRate}set speed(r){r<0&&(this.finishedTime=null),this.animation.playbackRate=r}get state(){return this.finishedTime!==null?"finished":this.animation.playState}get startTime(){return this.manualStartTime??Number(this.animation.startTime)}set startTime(r){this.manualStartTime=this.animation.startTime=r}attachTimeline({timeline:r,onAttach:s,observe:a}){var l;return this.allowFlatten&&((l=this.animation.effect)==null||l.updateTiming({easing:"linear"})),this.animation.onfinish=this.onFinish=null,r&&Y1()?(this.animation.timeline=r,s==null||s(this.animation),bs):a(this)}}const $m={anticipate:km,backInOut:wm,circInOut:bm};function Z1(n){return n in $m}function J1(n){typeof n.ease=="string"&&Z1(n.ease)&&(n.ease=$m[n.ease])}const Jo=10;class $1 extends Jm{constructor(r){J1(r),Gm(r),super(r),r.startTime!==void 0&&r.autoplay!==!1&&(this.startTime=r.startTime),this.options=r}elapsed(){return this.state==="running"?(Ze.now()-this.startTime)*this.speed:this.time*1e3}sample(r){if(!this.sampler){const{motionValue:s,onUpdate:a,onComplete:l,onPlay:u,onStop:f,element:h,...g}=this.options;this.sampler=new wi({...g,autoplay:!1}),this.sampler.stop()}return this.sampler.sample(Math.max(0,r)).value}liveValue(){const{state:r}=this;if(r==="running"||r==="paused")return this.sample(this.elapsed())}updateMotionValue(r){const{motionValue:s,element:a,name:l}=this.options;if(!s)return;if(r!==void 0){s.set(r);return}const{speed:u}=this,f=this.elapsed(),h=this.state==="running"&&u?Ir(0,Jo,f):0,g=this.sample(f);a&&l&&Xm(a,l,g),s.setWithVelocity(this.sample(f-h*Math.sign(u)),g,h/Math.abs(u||1))}}const Xp=(n,r)=>r==="zIndex"?!1:!!(typeof n=="number"||Array.isArray(n)||typeof n=="string"&&(En.test(n)||n==="0")&&!n.startsWith("url("));function ex(n){const r=n[0];if(n.length===1)return!0;for(let s=0;s<n.length;s++)if(n[s]!==r)return!0}function tx(n,r,s,a){const l=n[0];if(l===null)return!1;if(r==="display"||r==="visibility")return!0;const u=n[n.length-1],f=Xp(l,r),h=Xp(u,r);return!f||!h?!1:ex(n)||(s==="spring"||Cu(s))&&a}function Gc(n){n.duration=0,n.type="keyframes"}const Uc=new Set(["opacity","clipPath","filter","transform"]),nx=/^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;function rx(n){for(let r=0;r<n.length;r++)if(typeof n[r]=="string"&&nx.test(n[r]))return!0;return!1}const eg=({mixer:n,keyframes:r})=>n&&typeof r[0]!="number"&&r.some((s,a)=>a&&n(r[a-1],s)),Qp=new Set(["color","backgroundColor","outlineColor","fill","stroke","borderColor","borderTopColor","borderRightColor","borderBottomColor","borderLeftColor"]),tg=()=>!pn.useManualTiming&&Object.hasOwnProperty.call(Element.prototype,"animate");function ix(n){var w;const{motionValue:r,name:s,repeatDelay:a,repeatType:l,damping:u,type:f,keyframes:h}=n;if(!s||!(Uc.has(s)||Qp.has(s)))return!1;const g=(w=r==null?void 0:r.owner)==null?void 0:w.current;if(!(g instanceof HTMLElement)&&!(g instanceof SVGElement))return!1;const{onUpdate:v,transformTemplate:y}=r.owner.getProps();return tg()&&(Uc.has(s)||Qp.has(s)&&rx(h))&&(s!=="transform"||!y)&&!v&&!a&&l!=="mirror"&&u!==0&&f!=="inertia"&&!eg(n)}const Mr=(n,r)=>r&&typeof n=="number"?r.transform(n):n,sx={x:"translateX",y:"translateY",z:"translateZ",transformPerspective:"perspective"},ox=hn.length,Zp={},xs=(n,r,s=Mr(r,qm[n]))=>(Zp[n]||(Zp[n]=(sx[n]||n)+"("))+s+")",$o=(n,r)=>(typeof r=="number"?r:parseFloat(r))===(n.startsWith("scale")?1:0);function ax(n,r,s){let a="";for(let u=0;u<ox;u++){const f=hn[u],h=n[f];if(h===void 0)continue;const g=s&&(r[f]=Mr(h,Fn[f]));$o(f,h)||(a+=xs(f,h,g||void 0)+" ")}const l=n.pathRotation;return l&&(a+=xs("rotate",l)),a=a.trim(),s?s(r,a):a||"none"}const ki=new WeakMap,lx=200,ng=.001,cx=.1,ux=.001,dx=100,Jp=100,fx=new Set(["linear","easeIn","easeOut","easeInOut"]),px=n=>fx.has(n),$p=new WeakMap,hx=(n,r)=>{let s=$p.get(n);return(s==null?void 0:s[0])!==r&&(s=[r,"linear("+xi(Array(r+1)).map(a=>vs(n(a))+" "+vs(a*100)+"%")+")"],$p.set(n,s)),s[1]},eh=(n,r)=>Math.min(lx,Math.max(2,Math.ceil((r-n)/Jo))),ds=(n,r)=>Math.abs(n-r)<=ng,dc=(n,r)=>n-r,th=(n,r,s)=>xi(Array(s+1)).map(a=>Pr(n,r,a)),Wo=n=>n.motionValue.owner,ea=n=>ki.get(n),nh=({state:n})=>n==="idle"||n==="finished",fi=(n,r)=>{var s;return n.latestValues?n.latestValues[r]:(s=n.getValue(r))==null?void 0:s.get()},mx=({name:n,motionValue:r})=>{var s;return n&&hn.includes(n)&&((s=r==null?void 0:r.owner)==null?void 0:s.current)instanceof HTMLElement&&tg()&&Su()};function gx(n){var l;const r=Wo(n),{onUpdate:s,transformTemplate:a}=r.getProps();return!n.isHandoff&&!s&&!n.hasOnUpdate&&!a&&n.type!=="inertia"&&(fi(r,"transform")||"none")==="none"&&!fi(r,"pathRotation")&&!((l=r.projection)!=null&&l.isProjecting())&&!eg(n)}class vx{constructor(r,s,a,l){this.element=r,this.update=s,this.makeDriver=a,this.animation=l}get js(){return this.driver||(this.driver=this.makeDriver(this.update))}now(){return this.driver||this.makeDriver!==gu?this.js.now():An.isProcessing?An.timestamp:Ze.now()}start(r=!0){const s=ea(this.element);!s||s.isJS?this.js.start(r):s.schedule(!1,!r)}stopJS(){var r;(r=this.driver)==null||r.stop()}stop(){this.stopJS();const r=ea(this.element);r&&!r.isFinishing&&r.release(this.animation)}}let rh;class yx extends wi{constructor(r){const s=Wo(r).current,{driver:a=gu}=r;let l;const u=gx(r);r.driver=g=>new vx(s,g,a,l),super(r),l=this;const f=this.driver;f&&(f.animation=this),this.canAccelerate=u;const{stop:h}=this;this.stop=()=>{this.isAccelerated()&&this.sync(),h()}}offsets(){const{keyframes:r,times:s}=this.options;return s||(this.offsetsOf!==r&&(this.offsetsOf=r,this.cachedOffsets=xi(r)),this.cachedOffsets)}get group(){return ea(Wo(this.options).current)}get js(){var r;return(r=this.driver)==null?void 0:r.js}stopJS(){var r;(r=this.driver)==null||r.stopJS()}get name(){return this.options.name}timing(){const{startTime:r,speed:s,totalDuration:a}=this,{delay:l=0,repeatType:u}=this.options;return this.holdTime!==null?[1/0,0]:a===1/0?[r+l/s,this.resolvedDuration*(u==="loop"?1:2)/s||1]:[r+(l+a)/s,0]}isAccelerated(){const{group:r,state:s}=this;return(r==null?void 0:r.tracks.has(this))&&!r.isJS&&this.canAccelerate&&(s==="running"||s==="paused")}liveValue(){return this.isAccelerated()?this.sampleAt(Ze.now()):void 0}tween(){const{keyframes:r,type:s,repeat:a,delay:l=0}=this.options;let u=-1;if(a||s!==dr||this.holdTime!==null)return;for(let v=1;v<r.length;v++)if(r[v]!==r[v-1]){if(u>=0)return;u=v-1}let{ease:f}=this.options;lu(f)&&(f=f[u]);const h=this.offsets(),g=v=>this.startTime+(l+h[v]*this.totalDuration)/this.speed;if(u>=0){const v=cu(f)?di(f):px(f)?Bc[f]:Nc(f);return[g(u),g(u+1),typeof v=="string"||ds(v(0),0)&&ds(v(1),1)?v:void 0]}}boundaries(r,s){const{startTime:a,speed:l,resolvedDuration:u,options:f}=this,{delay:h=0,repeat:g=0,repeatDelay:v=0,repeatType:y,type:w}=f,b=(w||dr)===dr?this.offsets():[0,1],M=a+h/l,C=[];if(this.holdTime!==null||!(u>0))return C;for(let T=Math.max(0,Math.floor((r-M)*l/u));T<=g;T++){const E=M+T*u/l;if(E>s)break;for(const G of b){const K=E+(T%2&&y&&y!=="loop"?1-G:G)*(u-v)/l;K>r&&K<s&&C.push(K)}}return C}numberAt(r){return parseFloat(this.sampleAt(r,!0))}sync(){const r=Ze.now(),s=this.sampleAt(r,!0);this.options.motionValue.setWithVelocity(this.holdTime===null?this.sampleAt(r-Jo,!0):s,s,Jo)}play(){this.isStopped||((this.group||wx(Wo(this.options))).tracks.add(this),super.play())}pause(){super.pause(),this.isAccelerated()&&this.group.schedule(!1)}complete(){super.complete();const{group:r}=this;r&&!r.isJS&&this.tick(Ze.now())}get time(){return this.isAccelerated()?tn(Ir(0,this.totalDuration,this.at(Ze.now())-(this.options.delay||0))):super.time}set time(r){(rh??(rh=Object.getOwnPropertyDescriptor(wi.prototype,"time").set)).call(this,r)}attachTimeline(r){var s;return this.canAccelerate=!1,(s=this.group)==null||s.demote(!0),super.attachTimeline(r)}}let ls;const xx=n=>{ls||queueMicrotask(()=>{const r=ls;ls=void 0,r.forEach(s=>s())}),(ls||(ls=[])).push(n)};function wx(n){const r=n.current,s=new Set,a=new Map;let l={},u=[],f=new Map,h=[],g=!1,v=!1,y=!1,w=!1,b=-1/0,M,C=1/0,T;const E=R=>{for(const x of s)if(x.name===R)return!0},G=(R,x)=>{const A={};for(const B of R===void 0?hn:u){const W=a.get(B),Z=R===void 0?fi(n,B):W?W.sampleAt(x>R&&!W.timing()[1]?x:R):l[B];Z!==void 0&&(A[B]=Z)}return A},K=(R,x)=>{let A="";for(const B in R){const W=R[B];(!x||!$o(B,W))&&(A+=xs(B,W)+" ")}return(x?A.trim():A)||"none"},_=(R,x)=>K(G(R,x)),q=(R=G())=>{r.style.transform=K(R,!0)},ie=R=>{R.onfinish=R.oncancel=null,R.cancel()},X=(R=!0)=>{clearTimeout(M),C=1/0,T=void 0,R&&q(),h.forEach(({animation:x})=>ie(x)),h=[]},D=(R,x)=>new Animation(new KeyframeEffect(r,R,x)),O=(R,x,A=1/0)=>{const B={animation:R,offset:x,end:A};R.startTime=Ze.now()+x,A<1/0&&(R.onfinish=()=>{B.isDone=!0,h.some(W=>W.end===1/0)&&(ie(R),h=h.filter(W=>W!==B)),Y.schedule(!1)}),R.oncancel=()=>h.includes(B)&&Y.demote(),h.push(B)},te=(R,x,A)=>{const B=(Z,U)=>Math.abs(R(U)-R(Z)),W=B(x,A);for(;A-x>.01;){const Z=(x+A)/2;B(x,Z)>B(Z,A)?A=Z:x=Z}return B(x,A)>W/2?[x,A]:[]},ae=(R,x,A,B)=>{const W=eh(x,A);if(B.length*4>W)return;let Z;for(const re of R){const ne=re.numberAt(x),ve=(re.numberAt((x+A)/2)-ne)/(re.numberAt(A)-ne);if(ve===ve){if(Z===void 0)Z=ve;else if(!ds(ve,Z))return}}const U=th(x,A,W).concat(B).sort(dc),Q=re=>ps(x,A,re);let F,I;for(const re of R){const ne=re.numberAt(x),ve=U.map(Fe=>re.numberAt(Fe)-ne),Pe=ve[ve.length-1],Ne=ve.some(Fe=>Math.abs(Fe)*ng>Math.abs(Pe))?0:Pe,_e=ve.map(Fe=>Ne?Fe/Ne:Fe);if(Ne&&!F)F=_e,I=Fe=>(re.numberAt(Fe)-ne)/Ne;else if(_e.some((Fe,Ke)=>!ds(Fe,Ne&&F[Ke])))return}if(!F||F.every((re,ne)=>ds(re,Q(U[ne]))))return"linear";const J=[],de=(re,ne=I(re))=>J.push(vs(ne)+" "+vs(Q(re)*100)+"%");return F.forEach((re,ne)=>{ne&&Math.abs(re-F[ne-1])>.2&&te(I,U[ne-1],U[ne]).forEach(ve=>de(ve)),de(U[ne],re)}),"linear("+J+")"},ge=(R,x,A,B)=>{const W=[x],Z=[];let U=A,Q=x;for(const re of R){const ne=re.tween();if((ne==null?void 0:ne[2])!=="linear"){const[ve,Pe]=re.timing(),[Ne,_e]=ne||[x,Pe?A:ve];U=Math.min(U,Ne),Q=Math.max(Q,_e),Z.push(re)}}U=Math.max(x,U),Q=Math.min(A,Q);const F=(re,ne)=>Z.every(ve=>!(Math.abs(ve.numberAt((re+ne)/2)-(ve.numberAt(re)+ve.numberAt(ne))/2)>(ve.name.startsWith("scale")?ux:cx))),I=(re,ne,ve)=>{if(ne-re<1||F(re,ne))W.push(ne);else if(ve<4)I(re,(re+ne)/2,ve+1),I((re+ne)/2,ne,ve+1);else{for(const Pe of R)W.push(...te(Ne=>Pe.numberAt(Ne),re,ne));W.push(ne)}},J=Q>U?th(U,Q,Math.ceil((Q-U)/100)):[];J.push(A);for(const re of B)J.push(re,Math.min(re+.01,A));let de=x;for(const re of J.sort(dc))re>de&&I(de,re,0),de=re;return W.sort(dc)},pe=R=>{let x;for(const A of R){const B=A.tween();if(!B||x&&(Math.abs(B[0]-x[0])>1||Math.abs(B[1]-x[1])>1))return;x=[B[0],B[1],!x||B[2]===x[2]?B[2]:void 0]}return x},he=(R,x,A,B,W={fill:"both"},Z)=>{const U=B?[]:R.flatMap(de=>de.boundaries(x,A)),Q=B||ae(R,x,A,U),F=Q?[x,A]:ge(R,x,A,U),I=F.map(de=>_(de,Z));let J={transform:I};return Q||(J.offset=F.map(de=>ps(x,A,de))),I.every(de=>de===I[0])&&(q(G(x,Z)),J=null),D(J,{...W,duration:A-x,easing:Q||"linear"})},fe=R=>{const x=Ze.now()+R;x<C&&(clearTimeout(M),C=x,M=setTimeout(()=>{C=1/0,Y.schedule(!1)},R))},Ie=R=>{let x=R,A=0,B=0;const W=[],Z=[],U=new Set;a.clear(),f=new Map;for(const F of s){a.set(F.name,F);const[I,J]=F.timing(),de=I===1/0;if(f.set(F,[F.at(R),F.speed,de]),!de){if(F.speed<0)return;if(J){if(A){const re=(I-B)/J;if(Math.abs(J-A)>1||Math.abs(re-Math.round(re))*A>1)return}else A=J,B=I;Z.push(F)}else U.add(I);W.push(F),x=Math.max(x,I)}}l={},u=hn.filter(F=>{if(a.has(F))return!0;const I=l[F]=fi(n,F);return I!==void 0&&!$o(F,I)}),X(!1);const Q=!A&&pe(W);try{if(x>R){let F;if(Q&&Q[1]>R){const[I,J,de]=Q;if(I-R>Jp)return W.forEach(re=>re.sync()),fe(T=I-R-Jp),!0;F=typeof de=="string"?de:de?hx(de,eh(I,J)):ae(W,I,J,[]),F&&O(he(W,I,J,F,{fill:"both",endDelay:x-J}),I-R,x-I)}F||O(he(W,R,x),0,x-R),U.forEach(I=>I<x-1&&O(D(null,{duration:I-R}),0,I-R))}if(A){const F=B+Math.floor((x-B)/A)*A;O(he(Z,F,F+A,void 0,{iterations:1/0,iterationStart:(x-F)/A,fill:"forwards"},x),x-R)}}catch{return}return h.length||X(),!0},Te=(R,x)=>{let A,B=0;for(const W of s){const Z=f.get(W);if(!Z)return!1;const[U,Q,F]=Z,I=W.at(R),J=W.timing()[0]===1/0;if(F){if(J&&(I===U||!h.length))continue;return!1}const de=(I-U)/Q,re=J?0:W.speed/Q;if(A===void 0)A=de,B=re;else if(Math.abs(de-A)>1||re!==B)return!1}if(A===void 0)return!0;if(!h.length){if(T===void 0||x&&B)return!1;if(B){const W=(T-A)/B;if(W<1)return!1;fe(W)}return!0}for(const{offset:W,end:Z,isDone:U}of h){const Q=A-W;if(Z<1/0&&(U?Q<Z-1:Q<0&&(x||W<=0)||Q>=Z))return!1}for(const{animation:W,offset:Z,isDone:U}of h){if(U)continue;const Q=A-Z;B&&W.updatePlaybackRate&&W.playState==="running"&&Math.abs(Number(W.currentTime)-Q)<20?W.playbackRate!==B&&W.updatePlaybackRate(B):B?(W.playbackRate!==B&&(W.playbackRate=B),W.startTime=R-Q/B):(W.startTime=null,W.currentTime=Q)}return!0},ue=()=>s.size?!1:(y=!0,ea(r)===Y&&ki.delete(r),Y.isJS||X(),!0),H=()=>{const R=Ze.now();if(Y.isJS||(Y.isFinishing=!0,s.forEach(B=>{const[W,Z]=B.timing();B.state==="running"&&B.speed>0&&!Z&&W<=R+1&&(B.complete(),l[B.name]=fi(n,B.name),f.has(B)||(g=!0))}),Y.isFinishing=!1),v=!1,y||(s.forEach(B=>nh(B)&&s.delete(B)),ue()))return;for(const B of s)if(!B.canAccelerate)return Y.demote(!0);Y.isJS&&(Y.isJS=!1,g=!0,s.forEach(B=>B.stopJS()));const x=g,A=w;if(g=w=!1,x||!Te(R,A)){if(A){if(R-b<dx)return Y.demote();b=R}if(!Ie(R))return Y.demote()}else if(T!==void 0&&!A)return;s.forEach(B=>B.timing()[0]===1/0&&B.sync())},Y={tracks:s,isJS:!1,isFinishing:!1,schedule(R,x){y||(g||(g=R),w||(w=!!x),v||(v=!0,An.isProcessing?dt.render(H,!1,!0):xx(H)))},release(R){nh(R)&&s.delete(R),ue()||Y.schedule(!0)},check(){if(!Y.isJS){for(const R in l)if(fi(n,R)!==l[R]&&!E(R))return Y.schedule(!0,!0)}},demote(R){if(!(Y.isJS||y))return s.forEach(x=>{x.isAccelerated()&&x.sync(),R||(x.canAccelerate=!1)}),Y.isJS=!0,f=new Map,X(),s.forEach(x=>{var A;return x.state==="running"&&((A=x.js)==null?void 0:A.start())}),!0}};return ki.set(r,Y),Y}class kx extends la{constructor(r){var g;super(),this.stop=()=>{var v,y;this._animation&&(this._animation.stop(),(v=this.stopTimeline)==null||v.call(this)),(y=this.keyframeResolver)==null||y.cancel()},this.createdAt=Ze.now();const{keyframes:s,name:a,motionValue:l,element:u}=r,f=r;f.autoplay??(f.autoplay=!0),f.delay??(f.delay=0),f.type??(f.type="keyframes"),f.repeat??(f.repeat=0),f.repeatDelay??(f.repeatDelay=0),f.repeatType??(f.repeatType="loop");const h=(u==null?void 0:u.KeyframeResolver)||bu;this.keyframeResolver=new h(s,(v,y,w)=>this.onKeyframesResolved(v,y,f,!w),a,l,u),(g=this.keyframeResolver)==null||g.scheduleResolve()}onKeyframesResolved(r,s,a,l){var E,G;this.keyframeResolver=void 0;const{name:u,type:f,velocity:h,delay:g,isHandoff:v,onUpdate:y}=a;this.resolvedAt=Ze.now();const w=tx(r,u,f,h);w||((pn.instantAnimations||!g)&&(y==null||y(gs(r,a,s))),r[0]=r[r.length-1],Gc(a),a.repeat=0);const{onComplete:b}=a;a.finalKeyframe=s,a.keyframes=r,a.onComplete=()=>{b==null||b(),this.notifyFinished()};const M=w&&!v&&ix(a),C=!M&&mx(a);l&&(M||C||this.resolvedAt!==this.createdAt)&&(a.startTime??(a.startTime=xu(this.createdAt,this.resolvedAt)));let T;if(M){a.element=(G=(E=a.motionValue)==null?void 0:E.owner)==null?void 0:G.current;try{T=new $1(a)}catch{T=new wi(a)}}else C?T=new yx(a):T=new wi(a);this.pendingTimeline&&(this.stopTimeline=T.attachTimeline(this.pendingTimeline),this.pendingTimeline=void 0),this._animation=T}get finished(){return this._animation?this._animation.finished:super.finished}then(r,s){return this.finished.finally(r).then(()=>{})}liveValue(){var r,s;return(s=(r=this._animation)==null?void 0:r.liveValue)==null?void 0:s.call(r)}get animation(){var r;return this._animation||((r=this.keyframeResolver)==null||r.resume(),W1()),this._animation}get duration(){return this.animation.duration}get iterationDuration(){return this.animation.iterationDuration}get time(){return this.animation.time}set time(r){this.animation.time=r}get speed(){return this.animation.speed}get state(){return this.animation.state}set speed(r){this.animation.speed=r}get startTime(){return this.animation.startTime}attachTimeline(r){return this._animation?this.stopTimeline=this.animation.attachTimeline(r):this.pendingTimeline=r,()=>this.stop()}play(){this.animation.play()}pause(){this.animation.pause()}complete(){this.animation.complete()}cancel(){var r,s;(r=this._animation)==null||r.cancel(),(s=this.keyframeResolver)==null||s.cancel()}}class bx{constructor(r){this.stop=()=>{for(const s of this.animations)s.stop()},this.animations=r.filter(Boolean)}get finished(){return Promise.all(this.animations.map(r=>r.finished))}getAll(r){return this.animations[0][r]}attachTimeline(r){const s=this.animations.map(a=>a.attachTimeline(r));return()=>{s.forEach((a,l)=>{a&&a(),this.animations[l].stop()})}}get time(){return this.getAll("time")}set time(r){for(const s of this.animations)s.time=r}get speed(){return this.getAll("speed")}set speed(r){for(const s of this.animations)s.speed=r}get state(){return this.getAll("state")}get startTime(){return this.getAll("startTime")}get duration(){return ih(this.animations,"duration")}get iterationDuration(){return ih(this.animations,"iterationDuration")}play(){for(const r of this.animations)r.play()}pause(){for(const r of this.animations)r.pause()}cancel(){for(const r of this.animations)r.cancel()}complete(){for(const r of this.animations)r.complete()}}function ih(n,r){let s=0;for(let a=0;a<n.length;a++){const l=n[a][r];l!==null&&l>s&&(s=l)}return s}class sh extends bx{then(r,s){return this.finished.finally(r).then(()=>{})}}function rg(n,r,s,a=0,l=1){const u=Array.from(n).sort((v,y)=>v.sortNodePosition(y)).indexOf(r),f=n.size,h=(f-1)*a;return typeof s=="function"?s(u,f):l===1?u*a:h-u*a}const oh=30,Sx=n=>!isNaN(parseFloat(n)),Ho={current:void 0};class fs{constructor(r,s={}){this.canTrackVelocity=null,this.events={},this.updateAndNotify=a=>{const l=Ze.now();if(this.updatedAt!==l&&this.setPrevFrameValue(),this.prev=this.current,this.setCurrent(a),this.current!==this.prev&&(this.dirty(),this.dependents))for(const u of this.dependents)u.dirty()},this.hasAnimated=!1,this.setCurrent(r),this.owner=s.owner}setCurrent(r){this.current=r,this.updatedAt=Ze.now(),this.canTrackVelocity===null&&r!==void 0&&(this.canTrackVelocity=Sx(this.current))}setPrevFrameValue(r=this.current){this.prevFrameValue=r,this.prevUpdatedAt=this.updatedAt}onChange(r){return this.on("change",r)}on(r,s){var a;return r==="change"?this.onChangeSubscribe(s):((a=this.events)[r]||(a[r]=new Tc)).add(s)}onChangeSubscribe(r){const{events:s}=this;return!s.change&&!this.changeSubscriber?this.changeSubscriber=r:(s.change||(s.change=new Tc,s.change.add(this.changeSubscriber),this.changeSubscriber=void 0),s.change.add(r)),()=>{var a;this.changeSubscriber===r?this.changeSubscriber=void 0:(a=s.change)==null||a.remove(r),this.stopIfUnobserved()}}stopIfUnobserved(){dt.read(()=>{var r;!this.changeSubscriber&&!((r=this.events.change)!=null&&r.getSize())&&this.stop()})}clearListeners(){this.changeSubscriber=void 0;for(const r in this.events)this.events[r].clear()}attach(r,s){this.passiveEffect=r,this.stopPassiveEffect=s}set(r){this.passiveEffect?this.passiveEffect(r,this.updateAndNotify):this.updateAndNotify(r)}setWithVelocity(r,s,a){this.set(s),this.prev=void 0,this.prevFrameValue=r,this.prevUpdatedAt=this.updatedAt-a}jump(r,s=!0){var a;s&&(this.updatedAt=Ze.now(),this.stop()),this.updateAndNotify(r),this.prev=r,this.prevUpdatedAt=this.prevFrameValue=void 0,(a=this.stopPassiveEffect)==null||a.call(this)}dirty(){var a;const{current:r,changeSubscriber:s}=this;s?s(r):(a=this.events.change)==null||a.notify(r)}addDependent(r){(this.dependents||(this.dependents=new Set)).add(r)}removeDependent(r){var s;(s=this.dependents)==null||s.delete(r)}get(){var s,a,l;(s=Ho.current)==null||s.push(this);const r=(l=(a=this.animation)==null?void 0:a.liveValue)==null?void 0:l.call(a);return r===void 0?this.current:r}getCurrent(){return this.current}getPrevious(){return this.prev}getVelocity(){const r=Ze.now();if(!this.canTrackVelocity||this.prevFrameValue===void 0||r-this.updatedAt>oh)return 0;const s=Math.min(this.updatedAt-this.prevUpdatedAt,oh);return vm(parseFloat(this.current)-parseFloat(this.prevFrameValue),s)}start(r){return new Promise(s=>this.run(r,s))}run(r,s){var u;this.stop(),this.hasAnimated=!0;let a=!1,l;l=r(()=>{var f;a=!0,(f=this.events.animationComplete)==null||f.notify(),this.animation===l&&(this.animation=void 0),s==null||s()}),a||(this.animation=l),(u=this.events.animationStart)==null||u.notify()}stop(){var r;this.animation&&(this.animation.stop(),(r=this.events.animationCancel)==null||r.notify()),this.animation=void 0}isAnimating(){return!!this.animation}destroy(){var r,s,a;(r=this.dependents)==null||r.clear(),(s=this.events.destroy)==null||s.notify(),this.clearListeners(),this.stop(),(a=this.stopPassiveEffect)==null||a.call(this)}}function _n(n,r){return new fs(n,r)}function ig(n,r){if(n!=null&&n.inherit&&r){const{inherit:s,...a}=n;return{...r,...a}}return n}function sg(n,r){const s=(n==null?void 0:n[r])??(n==null?void 0:n.default)??n;return s!==n?ig(s,n):s}const Cx={type:"spring",stiffness:500,damping:25,restSpeed:10},jx=n=>({type:"spring",stiffness:550,damping:n===0?2*Math.sqrt(550):30,restSpeed:10}),Ex={type:"keyframes",duration:.8},Ax={type:"keyframes",ease:[.25,.1,.35,1],duration:.3},Tx=(n,{keyframes:r})=>r.length>2?Ex:Ut.has(n)?n.startsWith("scale")?jx(r[1]):Cx:Ax,Nx=new Set(["when","delay","delayChildren","staggerChildren","staggerDirection","repeat","repeatType","repeatDelay","from","elapsed","out","mixer"]);function Mx(n){for(const r in n)if(!Nx.has(r))return!0;return!1}const ju=(n,r,s,a={},l,u)=>f=>{const h=sg(a,n)||{},g=h.delay||a.delay||0;let{elapsed:v=0}=a;v=v-Ft(g);const y={keyframes:Array.isArray(s)?s:[null,s],ease:"easeOut",velocity:r.getVelocity(),...h,delay:-v,onUpdate:b=>{r.set(b),h.onUpdate&&h.onUpdate(b)},onComplete:()=>{f(),h.onComplete&&h.onComplete()},name:n,motionValue:r,element:u?void 0:l,hasOnUpdate:!!h.onUpdate};Mx(h)||Object.assign(y,Tx(n,y)),y.duration&&(y.duration=Ft(y.duration)),y.repeatDelay&&(y.repeatDelay=Ft(y.repeatDelay)),y.from!==void 0&&(y.keyframes[0]=y.from);let w=!1;if((y.type===!1||y.duration===0&&!y.repeatDelay)&&(Gc(y),y.delay===0&&(w=!0)),(pn.instantAnimations||pn.skipAnimations||l!=null&&l.shouldSkipAnimations||h.skipAnimations)&&(w=!0,Gc(y),y.delay=0),y.allowFlatten=!h.type&&!h.ease,w&&!u&&r.get()!==void 0){const b=gs(y.keyframes,h);if(b!==void 0){dt.update(()=>{y.onUpdate(b),y.onComplete()});return}}return h.isSync?new wi(y):new kx(y)},Rx=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;function Ix(n){const r=Rx.exec(n);if(!r)return[,];const[,s,a,l]=r;return[`--${s??a}`,l]}function og(n,r,s=1){const[a,l]=Ix(n);if(!a)return;const u=window.getComputedStyle(r).getPropertyValue(a);if(u){const f=u.trim();return tu(f)?parseFloat(f):f}return uu(l)?og(l,r,s+1):l}function Px(n){const r=[{},{}];return n==null||n.values.forEach((s,a)=>{r[0][a]=s.get(),r[1][a]=s.getVelocity()}),r}function ag(n,r,s,a){const l=u=>typeof u=="function"?u(s!==void 0?s:n.custom,...Px(a)):u;return r=l(r),typeof r=="string"&&(r=n.variants&&n.variants[r]),l(r)}function Nr(n,r,s){return ag(n.getProps(),r,s,n)}const lg=(n,r)=>{var s;return r==="exit"?(s=n.presenceContext)==null?void 0:s.custom:void 0},Eu=new Set(["width","height","top","left","right","bottom",...hn]),Lx=n=>Array.isArray(n);function Ox(n,r,s){n.hasValue(r)?n.getValue(r).set(s):n.addValue(r,_n(s))}function Dx(n){return Lx(n)?n[n.length-1]||0:n}function Vx(n,r){const s=Nr(n,r);let{transitionEnd:a={},transition:l={},...u}=s||{};u={...u,...a};for(const f in u){const h=Dx(u[f]);Ox(n,f,h)}}const st=n=>!!(n&&n.getVelocity);function Fx(n){return!!(st(n)&&n.add)}function zx(n,r){const s=n.getValue("willChange");if(Fx(s))return s.add(r);if(!s&&pn.WillChange){const a=new pn.WillChange("auto");n.addValue("willChange",a),a.add(r)}}const cg="data-framer-appear-id";function _x(n){return n.props[cg]}const Bx=typeof window<"u";function Gx({protectedKeys:n,needsAnimating:r},s){const a=s in n&&!r[s];return r[s]=!1,a}function ug(n,r,{delay:s=0,transitionOverride:a,type:l}={}){var C,T;let{transition:u,transitionEnd:f,...h}=r;const g=n.getDefaultTransition();u=u?ig(u,g):g;const v=u==null?void 0:u.reduceMotion,y=u==null?void 0:u.skipAnimations;a&&(u=a);const w=[],b=l&&((C=n.animationState)==null?void 0:C.getState()[l]),M=u==null?void 0:u.path;M&&(M.animateValues?M.animateValues(E=>n.getValue(E,n.latestValues[E]??0),h,u,s,w):(T=M.animateVisualElement)==null||T.call(M,n,h,u,s,w));for(const E in h){const G=n.getValue(E,n.latestValues[E]??null),K=h[E];if(K===void 0||b&&Gx(b,E))continue;const _={delay:s,...sg((b==null?void 0:b.out[E])||u||{},E)};y&&(_.skipAnimations=!0);const q=G.get();if(q!==void 0&&!G.isAnimating()&&!Array.isArray(K)&&K===q&&!_.velocity){dt.update(()=>G.set(K));continue}let ie=!1;if(Bx&&window.MotionHandoffAnimation){const O=_x(n);if(O){const te=window.MotionHandoffAnimation(O,E,dt);te!==null&&(_.startTime=te,ie=!0)}}zx(n,E);const X=v??n.shouldReduceMotion;G.run(ju(E,G,K,X&&Eu.has(E)?{type:!1}:_,n,ie));const D=G.animation;D&&w.push(D)}if(f){const E=()=>dt.update(()=>{f&&Vx(n,f)});w.length?Promise.all(w).then(E):E()}return w}function qc(n,r,s={}){const a=Nr(n,r,lg(n,s.type)),l=s.transitionOverride||((a==null?void 0:a.transition)??(n.getDefaultTransition()||{})),u=()=>Promise.all(a?ug(n,a,s):[]),f=(g=0)=>{const{variantChildren:v}=n,{delayChildren:y=0,staggerChildren:w,staggerDirection:b}=l,M=[];return v==null||v.forEach(C=>{C.notify("AnimationStart",r),M.push(qc(C,r,{...s,delay:g+(typeof y=="function"?0:y)+rg(v,C,y,w,b)}).then(()=>C.notify("AnimationComplete",r)))}),Promise.all(M)},{when:h}=l;return h?h==="beforeChildren"?u().then(()=>f()):f().then(u):Promise.all([u(),f(s.delay)])}function Ux(n,r,s={}){return n.notify("AnimationStart",r),(Array.isArray(r)?Promise.all(r.map(l=>qc(n,l,s))):typeof r=="string"?qc(n,r,s):Promise.all(ug(n,Nr(n,r,s.custom),s))).then(()=>{n.notify("AnimationComplete",r)})}const qx={test:n=>n==="auto",parse:n=>n},Wx=n=>r=>r.test(n),Hx=[Si,je,mi,Vn,Uy,Gy,qx],ah=n=>Hx.find(Wx(n));function Kx(n){return typeof n=="number"?n===0:n!==null?n==="none"||n==="0"||ru(n):!0}const Yx=new Set(["auto","none","0"]);function Xx(n,r,s){let a=0,l;for(;a<n.length&&!l;){const u=n[a];typeof u=="string"&&!Yx.has(u)&&Xy(u)&&(l=n[a]),a++}if(l&&s)for(const u of r)n[u]!==l&&(n[u]=wu(s,l))}class dg extends bu{constructor(r,s,a,l,u){super(r,s,a,l,u,!0)}scheduleResolve(){if(this.canReadNow()&&(this.readKeyframes(),!this.needsMeasurement))return this.complete();super.scheduleResolve()}canReadNow(){const{unresolvedKeyframes:r,element:s,motionValue:a}=this,l=r[0]??(a==null?void 0:a.get());if(!(s!=null&&s.current)||l===void 0)return!1;for(let u=0;u<r.length;u++)if(rc(u?r[u]:l))return!1;return!0}readKeyframes(){const{unresolvedKeyframes:r,element:s,name:a}=this;if(!(s!=null&&s.current))return;super.readKeyframes();for(let y=0;y<r.length;y++){let w=r[y];if(typeof w=="string"&&(w=w.trim(),uu(w))){const b=og(w,s.current);b!==void 0&&(r[y]=b),y===r.length-1&&(this.finalKeyframe=w)}}if(this.resolveNoneKeyframes(),!Eu.has(a)||r.length!==2)return;const[l,u]=r;if(typeof l=="number"&&typeof u=="number")return;const f=ah(l),h=ah(u),g=rc(l),v=rc(u);if(g!==v&&uc[a]){this.needsMeasurement=!0;return}if(f!==h)if(Wp(f)&&Wp(h))for(let y=0;y<r.length;y++){const w=r[y];typeof w=="string"&&(r[y]=parseFloat(w))}else uc[a]&&(this.needsMeasurement=!0)}resolveNoneKeyframes(){const{unresolvedKeyframes:r,name:s}=this,a=[];for(let l=0;l<r.length;l++)(r[l]===null||Kx(r[l]))&&a.push(l);a.length&&Xx(r,a,s)}measure(){const{element:r,name:s}=this;return uc[s](window.getComputedStyle(r.current),()=>r.measureViewportBox())}measureInitialState(){var u;const{element:r,unresolvedKeyframes:s,name:a}=this;if(!(r!=null&&r.current))return;a==="height"&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=this.measure(),s[0]=this.measuredOrigin;const l=s[s.length-1];l!==void 0&&((u=this.motionValue)==null||u.jump(l,!1))}measureEndState(){var u;const{element:r,unresolvedKeyframes:s}=this;if(!(r!=null&&r.current))return;(u=this.motionValue)==null||u.jump(this.measuredOrigin,!1);const a=s.length-1,l=s[a];s[a]=this.measure(),l!==null&&this.finalKeyframe===void 0&&(this.finalKeyframe=l),this.resolveNoneKeyframes()}}const Au=[];function Qx(n){fg(n),Au.unshift(n)}function fg(n){sa(Au,n)}function Zx(n){return Au.find(r=>r.test(n))}function pg(n,r,s={},a){const l=[],{velocity:u,path:f}=s,h=s.reduceMotion??(a==null?void 0:a.shouldReduceMotion);f!=null&&f.animateValues&&a&&(r={...r},f.animateValues(n,r,s,0,l));for(const v in r){if(v==="transition"||v==="transitionEnd")continue;const y=r[v];if(y===void 0)continue;const w=n(v),b=w.get();if(b!==void 0&&!w.isAnimating()&&!Array.isArray(y)&&y===b&&!u){dt.update(()=>w.set(y));continue}w.run(ju(v,w,y,h&&Eu.has(v)?{type:!1}:s,a)),w.animation&&l.push(w.animation)}const{transitionEnd:g}=r;if(g){const v=()=>dt.update(()=>{for(const y in g)n(y).set(g[y])});l.length?Promise.all(l).then(v):v()}return l}function hg(n,r,s,a,l){let u,f=!1;const h=pg(g=>{let v=(u==null?void 0:u[g])??n.get(r,g);if(!v){let y;if(!l){const w=s[g];y=Jx(w)??n.read(r,g,w)}v=_n(y,{owner:l}),f?n(r,{[g]:v}):(u||(u={}))[g]=v}return v},s,a,l);return f=!0,u&&n(r,u),h}function Jx(n){const r=Array.isArray(n)?n[0]:void 0;return r===null?void 0:r}function gi(n){return nu(n)&&"offsetHeight"in n&&!("ownerSVGElement"in n)}function Tu(n){return nu(n)&&"ownerSVGElement"in n}const Cn={};function $x(n){var r;return(r=Cn.current)==null||r.add(n),n}const mg=n=>Cn.current?Cn.current.bind(n):n;function gg(n,r,s){var a;if(n==null)return[];if(n instanceof EventTarget)return[n];if(typeof n=="string"){const l=r?r.current:((a=Cn.current)==null?void 0:a.root)||document,u=(s==null?void 0:s[n])??l.querySelectorAll(n);return u?Array.from(u):[]}return Array.from(n).filter(l=>l!=null)}class ew{constructor(r=dt.render){this.step=r,this.values=new Map,this.pending=[],this.numPending=0,this.flush=()=>{const{pending:s,numPending:a}=this;this.numPending=0;for(let l=0;l<a;l++)s[l]()}}set(r,s,a,l){var g;if((g=this.values.get(r))==null||g.onRemove(),l)for(const v of this.values.values())v.value===l&&(a=v.render);const u=()=>a&&this.schedule(a);s.get()!==void 0&&u();const f=s.on("change",u),h=()=>{var v;f(),a&&!l&&this.cancel(a),((v=this.values.get(r))==null?void 0:v.onRemove)===h&&this.values.delete(r)};return this.values.set(r,{value:s,render:l?void 0:a,onRemove:h}),h}get(r){var s;return(s=this.values.get(r))==null?void 0:s.value}release(){const r=new Map;return this.values.forEach((s,a)=>{r.set(a,s.value),s.onRemove()}),this.transformKeys=this.transformValues=void 0,r}schedule(r){const{pending:s,numPending:a}=this;for(let l=0;l<a;l++)if(s[l]===r)return;a||this.step(this.flush),s[this.numPending++]=r}cancel(r){const{pending:s}=this;for(let a=0;a<this.numPending;a++)if(s[a]===r){s[a]=s[--this.numPending];return}}}function Nu(n,{step:r,...s}={}){const a=new WeakMap;return Object.assign((u,f)=>{const h=a.get(u)??new ew(r);a.set(u,h);const g=[];for(const v in f){const y=f[v],w=n(u,h,v,y);g.push(w)}return()=>{for(const v of g)v()}},s,{get:(u,f)=>{var h;return(h=a.get(u))==null?void 0:h.get(f)},flush:u=>{var f;return(f=a.get(u))==null?void 0:f.flush()},state:u=>a.get(u)})}function tw(n){var u;let r="";const{transformKeys:s=[],transformValues:a={}}=n;for(let f=0;f<s.length;f++){const h=s[f],g=a[h].getCurrent();g!==void 0&&($o(h,g)||(r+=(r&&" ")+xs(h,g)))}const l=(u=n.get("pathRotation"))==null?void 0:u.get();return l&&(r+=(r&&" ")+xs("rotate",l)),r||"none"}const vg=new Set(["originX","originY","originZ"]),fc=(n,r)=>{var s;return Mr((s=n.get(r))==null?void 0:s.get(),Fn[r])},Mu=(n,r,s,a)=>{let l,u;if(Ut.has(s)){if(s!=="pathRotation"){const f=r.transformKeys??(r.transformKeys=[]);(r.transformValues??(r.transformValues={}))[s]=a,f.includes(s)||(f.push(s),f.sort((h,g)=>hn.indexOf(h)-hn.indexOf(g)))}r.get("transform")||(!gi(n)&&!r.get("transformBox")&&Mu(n,r,"transformBox",new fs("fill-box")),r.set("transform",new fs("none"),()=>{var f;(f=ki.get(n))==null||f.check(),n.style.transform=tw(r)})),u=r.get("transform")}else vg.has(s)?(r.get("transformOrigin")||r.set("transformOrigin",new fs(""),()=>{const f=fc(r,"originX")??"50%",h=fc(r,"originY")??"50%",g=fc(r,"originZ")??0;n.style.transformOrigin=`${f} ${h} ${g}`}),u=r.get("transformOrigin")):js(s)?l=()=>{n.style.setProperty(s,a.getCurrent())}:l=()=>{n.style[s]=Mr(a.getCurrent(),Fn[s])};return r.set(s,a,l,u)},nw=n=>gi(n)||Tu(n),yg=(n,r)=>{if(Ut.has(r))return Hm(n,r);const s=getComputedStyle(n),a=js(r)?s.getPropertyValue(r):s[r];return typeof a=="string"&&a.trim()||0},rw=Nu(Mu,{test:nw,read:yg});function ws(n){return n.replace(/([A-Z])/g,r=>`-${r.toLowerCase()}`)}function Ru(n,r,s){const{style:a,vars:l,transformOrigin:u}=n;let f=!1,h=!1;for(const g in r){const v=r[g];if(Ut.has(g)){f=!0;continue}else if(jm(g)){l[g]=v;continue}else{const y=Mr(v,Fn[g]);g.startsWith("origin")?(h=!0,u[g]=y):a[g]=y}}if(r.transform||(f||s?a.transform=ax(r,n.transform,s):a.transform&&(a.transform="none")),h){const{originX:g="50%",originY:v="50%",originZ:y=0}=u;a.transformOrigin=`${g} ${v} ${y}`}}const iw={offset:"stroke-dashoffset",array:"stroke-dasharray"},sw={offset:"strokeDashoffset",array:"strokeDasharray"};function ow(n,r,s=1,a=0,l=!0){n.pathLength=1;const u=l?iw:sw;n[u.offset]=`${-a}`,n[u.array]=`${r} ${s}`}const Iu=["transform","opacity","clipPath","filter","offsetDistance","offsetPath","offsetRotate","offsetAnchor"];function xg(n,{attrX:r,attrY:s,attrScale:a,pathLength:l,pathSpacing:u=1,pathOffset:f=0,...h},g,v,y){if(Ru(n,h,v),g){n.style.viewBox&&(n.attrs.viewBox=n.style.viewBox);return}n.attrs=n.style,n.style={};const{attrs:w,style:b}=n;for(const M of Iu)w[M]!==void 0&&(b[M]=w[M],delete w[M]);(b.transform||w.transformOrigin)&&(b.transformOrigin=w.transformOrigin??"50% 50%",delete w.transformOrigin),b.transform&&(b.transformBox=(y==null?void 0:y.transformBox)??"fill-box",delete w.transformBox),r!==void 0&&(w.x=r),s!==void 0&&(w.y=s),a!==void 0&&(w.scale=a),l!==void 0&&ow(w,l,u,f,!1)}function aw(n,r){if(!(r in n))return!1;const s=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(n),r)||Object.getOwnPropertyDescriptor(n,r);return s&&typeof s.set=="function"}const lh=(n,r,s,a,l=s)=>{const u=aw(n,l);!u&&(l.startsWith("data")||l.startsWith("aria"))&&(l=ws(l));const f=Fn[s]||Fn[l],h=u?()=>{n[l]=Mr(a.get(),Fn[s])}:()=>{const g=Mr(a.get(),f);g==null?n.removeAttribute(l):n.setAttribute(l,String(g))};return r.set(s,a,h)};function lw(n,r,s,a){return dt.render(()=>n.setAttribute("pathLength","1")),s==="pathOffset"?r.set(s,a,()=>{const l=a.get();n.setAttribute("stroke-dashoffset",`${-l}`)}):(r.get("stroke-dasharray")||r.set("stroke-dasharray",new fs("1 1"),()=>{var f,h;const l=((f=r.get("pathLength"))==null?void 0:f.get())??1,u=(h=r.get("pathSpacing"))==null?void 0:h.get();n.setAttribute("stroke-dasharray",`${l} ${u??1-Number(l)}`)}),r.set(s,a,void 0,r.get("stroke-dasharray")))}const cw=(n,r,s,a)=>s.startsWith("path")&&!Ut.has(s)?lw(n,r,s,a):s.startsWith("attr")?lh(n,r,s,a,wg(s)):s==="d"?r.set(s,a,()=>{var f;const u=(f=a.get())==null?void 0:f.replace(/path\(|["')]/g,"");u===void 0?n.removeAttribute(s):n.setAttribute(s,u)}):(Ut.has(s)||vg.has(s)||js(s)||s in n.style?Mu:lh)(n,r,s,a),uw=(n,r)=>{var s;return Ut.has(r)?((s=Fn[r])==null?void 0:s.default)||0:js(r)||Iu.includes(r)?yg(n,r)||n.getAttribute(ws(r))||0:(r=wg(r),n.getAttribute(ws(r))??n.getAttribute(r)??void 0)},dw=Nu(cw,{test:Tu,read:uw});function wg(n){return n.replace(/^attr([A-Z])/,(r,s)=>s.toLowerCase())}function fw({top:n,left:r,right:s,bottom:a}){return{x:{min:r,max:s},y:{min:n,max:a}}}function pw(n,r){if(!r)return n;const s=r({x:n.left,y:n.top}),a=r({x:n.right,y:n.bottom});return{top:s.y,left:s.x,bottom:a.y,right:a.x}}function kg(n,r){return fw(pw(n.getBoundingClientRect(),r))}const hw={},mw=n=>Tu(n)?dw:rw;class gw{constructor(r,s){this.effect=r,this.current=s,this.KeyframeResolver=dg}getValue(r){return this.effect.get(this.current,r)}readValue(r,s){return this.effect.read(this.current,r,s)}render(){this.effect.flush(this.current)}measureViewportBox(){return kg(this.current)}getProps(){return hw}}function vw(n,r,s,a){var u;if((u=Cn.current)==null||u.track(n),a)return pg(f=>a.getValue(f,null),r,s,a);const l=mw(n);return hg(l,n,r,s,new gw(l,n))}const yw=Nu((n,r,s,a)=>r.set(s,a,()=>{n[s]=a.get()}),{test:n=>nu(n),read:(n,r)=>{const s=n[r];return typeof s=="string"||typeof s=="number"?s:void 0}}),{schedule:Wc}=Im(queueMicrotask,!1);function bg(n,r,s){const a=st(n)?n:_n(n);return a.run(ju("",a,r,s)),a.animation}const xw={};function ww(n){return st(n)?n.get():n}const _o=n=>typeof n=="number"?n:parseFloat(n),ch=()=>({min:0,max:0}),Sg=()=>({x:ch(),y:ch()});function uh(n,r,s,a={passive:!0}){return n.addEventListener(r,s,a),()=>n.removeEventListener(r,s,a)}const Cg=new WeakMap;function ca(n){return n!==null&&typeof n=="object"&&typeof n.start=="function"}function ks(n){return typeof n=="string"||Array.isArray(n)}const ua=["animate","whileInView","whileFocus","whileHover","whileTap","whileDrag","whilePinch","exit"],dh=["initial"].concat(ua);function da(n){if(ca(n.animate))return!0;for(let r=0;r<dh.length;r++)if(ks(n[dh[r]]))return!0;return!1}function jg(n){return!!(da(n)||n.variants)}function kw(n,r,s){for(const a in r){const l=r[a],u=s[a];if(st(l))n.addValue(a,l);else if(st(u))n.addValue(a,_n(l,{owner:n}));else if(u!==l)if(n.hasValue(a)){const f=n.getValue(a);f.liveStyle===!0?f.jump(l):f.hasAnimated||f.set(l)}else{const f=n.getStaticValue(a);n.addValue(a,_n(f!==void 0?f:l,{owner:n}))}}for(const a in s)r[a]===void 0&&n.removeValue(a);return r}const ta={current:null},Pu={current:!1},bw=typeof window<"u";function Eg(){if(Pu.current=!0,!!bw)if(window.matchMedia){const n=window.matchMedia("(prefers-reduced-motion)"),r=()=>ta.current=n.matches;n.addEventListener("change",r),r()}else ta.current=!1}const fh=["AnimationStart","AnimationComplete","Update","BeforeLayoutMeasure","LayoutMeasure","LayoutAnimationStart","LayoutAnimationComplete"];let na={};function Ag(n){na=n}function Sw(){return na}class Cw{scrapeMotionValuesFromProps(r,s,a){return{}}constructor({parent:r,props:s,presenceContext:a,reducedMotionConfig:l,skipAnimations:u,blockInitialAnimation:f,visualState:h},g={}){this.current=null,this.children=new Set,this.isVariantNode=!1,this.isControllingVariants=!1,this.shouldReduceMotion=null,this.shouldSkipAnimations=!1,this.values=new Map,this.KeyframeResolver=bu,this.features={},this.valueSubscriptions=new Map,this.prevMotionValues={},this.hasBeenMounted=!1,this.events={},this.propEventSubscriptions={},this.notifyUpdate=()=>this.notify("Update",this.latestValues),this.render=()=>{this.current&&(this.triggerBuild(),this.renderInstance(this.current,this.renderState,this.props.style,this.projection))},this.renderScheduledAt=0,this.scheduleRender=()=>{const M=Ze.now();this.renderScheduledAt<M&&(this.renderScheduledAt=M,dt.render(this.render,!1,!0))};const{latestValues:v,renderState:y}=h;this.latestValues=v,this.baseTarget={...v},this.initialValues=s.initial?{...v}:{},this.renderState=y,this.parent=r,this.props=s,this.presenceContext=a,this.depth=r?r.depth+1:0,this.reducedMotionConfig=l,this.skipAnimationsConfig=u,this.options=g,this.blockInitialAnimation=!!f,this.isControllingVariants=da(s),this.isVariantNode=jg(s),this.isVariantNode&&(this.variantChildren=new Set),this.manuallyAnimateOnMount=!!(r&&r.current);const{willChange:w,...b}=this.scrapeMotionValuesFromProps(s,{},this);for(const M in b){const C=b[M];v[M]!==void 0&&st(C)&&C.set(v[M])}}mount(r){var a,l,u,f;const s=this.presenceContext;if(this.hasBeenMounted&&(s==null?void 0:s.isPresent)!==!1&&!(s!=null&&s.keepValuesOnRemount))for(const h in this.initialValues)(a=this.values.get(h))==null||a.jump(this.initialValues[h]),this.latestValues[h]=this.initialValues[h];if(this.current=r,Cg.set(r,this),(l=this.projection)!=null&&l.instance||((u=this.projection)==null||u.mount(r)),this.isVariantNode&&!this.isControllingVariants){let h=this;do h=h.props.inherit!==!1&&h.parent;while(h&&!h.isVariantNode);if(h){const{variantChildren:g}=h;g.add(this),this.removeFromVariantTree=()=>g.delete(this)}}this.values.forEach((h,g)=>this.bindToMotionValue(g,h)),this.reducedMotionConfig==="never"?this.shouldReduceMotion=!1:this.reducedMotionConfig==="always"?this.shouldReduceMotion=!0:(Pu.current||Eg(),this.shouldReduceMotion=ta.current),this.shouldSkipAnimations=this.skipAnimationsConfig??!1,(f=this.parent)==null||f.addChild(this),this.update(this.props,this.presenceContext),this.hasBeenMounted=!0}unmount(){var r,s,a;(r=this.projection)==null||r.unmount(),Sn(this.notifyUpdate),Sn(this.render),this.valueSubscriptions.forEach(l=>l()),this.valueSubscriptions.clear(),(s=this.removeFromVariantTree)==null||s.call(this),(a=this.parent)==null||a.removeChild(this);for(const l in this.events)this.events[l].clear();for(const l in this.features){const u=this.features[l];u&&(u.unmount(),u.isMounted=!1)}this.current=null}addChild(r){this.children.add(r),(this.enteringChildren||(this.enteringChildren=new Set)).add(r)}removeChild(r){var s;this.children.delete(r),(s=this.enteringChildren)==null||s.delete(r)}bindToMotionValue(r,s){var f;if((f=this.valueSubscriptions.get(r))==null||f(),s.accelerate&&Uc.has(r)&&this.current instanceof HTMLElement){const{factory:h,keyframes:g,times:v,ease:y,duration:w}=s.accelerate,b=new Jm({element:this.current,name:r,keyframes:g,times:v,ease:y,duration:Ft(w)}),M=h(b);this.valueSubscriptions.set(r,()=>{M(),b.cancel()});return}const a=Ut.has(r);a&&this.onBindTransform&&this.onBindTransform();const l=s.on("change",h=>{var g;this.latestValues[r]=h,this.props.onUpdate&&dt.preRender(this.notifyUpdate),a&&(this.projection&&(this.projection.isTransformDirty=!0),(g=ki.get(this.current))==null||g.check()),this.scheduleRender()});let u;typeof window<"u"&&window.MotionCheckAppearSync&&(u=window.MotionCheckAppearSync(this,r,s)),this.valueSubscriptions.set(r,()=>{l(),u==null||u()})}sortNodePosition(r){return!this.current||!r.current||!this.sortInstanceNodePosition||this.type!==r.type?0:this.sortInstanceNodePosition(this.current,r.current)}updateFeatures(){let r="animation";for(r in na){const s=na[r];if(!s)continue;const{isEnabled:a,Feature:l}=s;if(!this.features[r]&&l&&a(this.props)&&(this.features[r]=new l(this)),this.features[r]){const u=this.features[r];u.isMounted?u.update():(u.mount(),u.isMounted=!0)}}}triggerBuild(){this.build(this.renderState,this.latestValues,this.props)}measureViewportBox(){return this.current?this.measureInstanceViewportBox(this.current,this.props):Sg()}getStaticValue(r){return this.latestValues[r]}setStaticValue(r,s){this.latestValues[r]=s}update(r,s){var u,f,h,g;const{transformTemplate:a,onUpdate:l}=this.props;(r.transformTemplate||a)&&this.scheduleRender(),(r.transformTemplate&&!a||r.onUpdate&&!l)&&((u=ki.get(this.current))==null||u.demote()),this.prevProps=this.props,this.props=r,this.prevPresenceContext=this.presenceContext,this.presenceContext=s;for(let v=0;v<fh.length;v++){const y=fh[v];(h=(f=this.propEventSubscriptions)[y])==null||h.call(f),delete this.propEventSubscriptions[y];const w="on"+y,b=r[w];b&&(this.propEventSubscriptions[y]=this.on(y,b))}this.prevMotionValues=kw(this,this.scrapeMotionValuesFromProps(r,this.prevProps||{},this),this.prevMotionValues),(g=this.handleChildMotionValue)==null||g.call(this)}getProps(){return this.props}getVariant(r){var s;return(s=this.props.variants)==null?void 0:s[r]}getDefaultTransition(){return this.props.transition}getTransformPagePoint(){return this.props.transformPagePoint}addValue(r,s){const a=this.values.get(r);if(s!==a){a&&this.removeValue(r),this.bindToMotionValue(r,s),this.values.set(r,s);const l=s.get();l!==void 0&&(this.latestValues[r]=l)}}removeValue(r){var s;this.values.delete(r),(s=this.valueSubscriptions.get(r))==null||s(),this.valueSubscriptions.delete(r),delete this.latestValues[r],this.removeValueFromRenderState(r,this.renderState)}hasValue(r){return this.values.has(r)}getValue(r,s){var l,u;let a=(l=this.props.values)==null?void 0:l[r];return a||(a=this.values.get(r),a===void 0&&s!==void 0&&(a=_n(s??((u=this.getDefaultValue)==null?void 0:u.call(this,r)),{owner:this}),this.addValue(r,a)),a)}readValue(r,s){let a=this.latestValues[r]!==void 0||!this.current?this.latestValues[r]:this.getBaseTargetFromProps(this.props,r)??this.readValueFromInstance(this.current,r,this.options);return a!=null&&(typeof a=="string"&&(tu(a)||ru(a))?a=parseFloat(a):typeof a!="number"&&!En.test(a)&&En.test(s)&&(a=wu(r,s)),this.setBaseTarget(r,st(a)?a.get():a)),st(a)?a.get():a}setBaseTarget(r,s){this.baseTarget[r]=s}on(r,s){return(this.events[r]||(this.events[r]=new Tc)).add(s)}notify(r,...s){var a;(a=this.events[r])==null||a.notify(...s)}scheduleRenderMicrotask(){Wc.render(this.render)}}class Tg extends Cw{constructor(){super(...arguments),this.KeyframeResolver=dg}sortInstanceNodePosition(r,s){return r.compareDocumentPosition(s)&2?1:-1}getBaseTargetFromProps(r,s){const a=r.style;return a?a[s]:void 0}removeValueFromRenderState(r,{vars:s,style:a}){delete s[r],delete a[r]}handleChildMotionValue(){this.childSubscription&&(this.childSubscription(),delete this.childSubscription);const{children:r}=this.props;st(r)&&(this.childSubscription=r.on("change",s=>{this.current&&(this.current.textContent=`${s}`)}))}}function Ng(n,{style:r,vars:s},a,l){const u=n.style;let f;for(f in r)u[f]=r[f];l==null||l.applyProjectionStyles(u,a);for(f in s)u.setProperty(f,s[f])}function Mg(n,{layout:r,layoutId:s}){return Ut.has(n)||n.startsWith("origin")||(r||s!==void 0)&&(!!xw[n]||n==="opacity")}function Lu(n,r,s){var f;const a=n.style,l=r==null?void 0:r.style,u={};if(!a)return u;for(const h in a)(st(a[h])||l&&st(l[h])||Mg(h,n)||((f=s==null?void 0:s.getValue(h))==null?void 0:f.liveStyle)!==void 0)&&(u[h]=a[h]);return u}function jw(n){return window.getComputedStyle(n)}class Ew extends Tg{constructor(){super(...arguments),this.type="html",this.renderInstance=Ng}mount(r){super.mount(r)}readValueFromInstance(r,s){var a;if(Ut.has(s))return(a=this.projection)!=null&&a.isProjecting?ys(s):Hm(r,s);{const l=jw(r),u=(jm(s)?l.getPropertyValue(s):l[s])||0;return typeof u=="string"?u.trim():u}}measureInstanceViewportBox(r,{transformPagePoint:s}){return kg(r,s)}build(r,s,a){Ru(r,s,a.transformTemplate)}scrapeMotionValuesFromProps(r,s,a){return Lu(r,s,a)}}const Hc=n=>n.pointerType==="mouse"?typeof n.button!="number"||n.button<=0:n.isPrimary!==!1;function Aw(n){return{point:{x:n.pageX,y:n.pageY}}}const Tw=new Set(["BUTTON","INPUT","SELECT","TEXTAREA","A"]);function Nw(n){return Tw.has(n.tagName)||n.isContentEditable===!0}const Mw={y:!1};function Rg(){return Mw.y}function Ig(n,r){const s=gg(n),a=new AbortController,l={passive:!0,...r,signal:a.signal},u=$x(()=>a.abort());return[s,l,u]}function Rw(n){return!(n.pointerType==="touch"||Rg())}function Iw(n,r,s={}){r=mg(r);const[a,l,u]=Ig(n,s);return a.forEach(f=>{let h=!1,g=!1,v;const y=()=>{f.removeEventListener("pointerleave",C)},w=E=>{v&&(v(E),v=void 0),y()},b=E=>{h=!1,window.removeEventListener("pointerup",b),window.removeEventListener("pointercancel",b),g&&(g=!1,w(E))},M=()=>{h=!0,window.addEventListener("pointerup",b,l),window.addEventListener("pointercancel",b,l)},C=E=>{if(E.pointerType!=="touch"){if(h){g=!0;return}w(E)}},T=E=>{if(!Rw(E))return;g=!1;const G=r(f,E);typeof G=="function"&&(v=G,f.addEventListener("pointerleave",C,l))};f.addEventListener("pointerenter",T,l),f.addEventListener("pointerdown",M,l)}),u}const Pg=(n,r)=>r?n===r?!0:Pg(n,r.parentElement):!1,Kc=new WeakSet;function ph(n){return r=>{r.key==="Enter"&&n(r)}}function pc(n,r){n.dispatchEvent(new PointerEvent("pointer"+r,{isPrimary:!0,bubbles:!0}))}const Pw=(n,r)=>{let s=!1;const a=ph(()=>{s||Kc.has(n)||(s=!0,pc(n,"down"))}),l=ph(()=>{s&&(s=!1,pc(n,"up"))});n.addEventListener("keydown",a,r),n.addEventListener("keyup",l,r),n.addEventListener("blur",()=>{n.removeEventListener("keydown",a),n.removeEventListener("keyup",l),s&&pc(n,"cancel")},{...r,once:!0})};function Lw(n){return Hc(n)&&!0}const hh=new WeakSet,Ow=100,Dw=8,mh=(n,r,s)=>Math.hypot(n.clientX-r.clientX,n.clientY-r.clientY)>s,gh=n=>n.preventDefault();function Vw(n,r,s={}){r=mg(r);const[a,l,u]=Ig(n,s),f=new WeakMap,h=g=>{var H;const v=g.currentTarget;if(!Lw(g)||hh.has(g))return;s.stopPropagation&&hh.add(g);const{count:y=1,countTimeout:w=.3,hold:b=0,repeat:M}=s,C=Ze.now(),T=Ft(b),E=Ft(w);let G=f.get(v);G!=null&&G.expire(mh(G.event,g,Ow))?G=void 0:G&&(Sn(G.expire),f.delete(v));const K=G?G.count+1:1,_=K>=y,q=_&&(b||M);let ie=!b,X=0,D;if(Kc.add(v),G)D=G.handlers;else{const Y=r(v,g);D=typeof Y=="function"?{onComplete:Y}:Y||{}}_&&ie&&((H=D.onActive)==null||H.call(D));const O=Ft(M);let te=T||O,ae=C+te,ge=!0;const pe=()=>{var R,x,A;if(l.signal.aborted)return Sn(pe);let Y=Math.min(1-(ae-Ze.now())/te,1);ge&&Y<1&&(Y=0),ge=!1,(R=D.onHold)==null||R.call(D,Y),!(Y<1)&&(ie?(x=D.onRepeat)==null||x.call(D,++X):(ie=!0,(A=D.onActive)==null||A.call(D)),M?(ge=!0,ae+=te=O):Sn(pe))},he={...l,capture:!0},fe=(Y,R)=>{var x;if(Hc(Y))if(window.removeEventListener("pointerup",Ie,he),window.removeEventListener("pointercancel",Te,he),window.removeEventListener("pointermove",ue,he),v.removeEventListener("contextmenu",gh),Sn(pe),Kc.delete(v),R&&!_){const A=Ze.now(),B=W=>{var U;const Z=l.signal.aborted;if(Z||W===!0||Ze.now()-A>E)return Sn(B),f.delete(v),Z||((U=D.onComplete)==null||U.call(D,Y,{success:!1})),!0};f.set(v,{count:K,event:g,handlers:D,expire:B}),dt.update(B,!0)}else(x=D.onComplete)==null||x.call(D,Y,{success:R&&ie})},Ie=Y=>{fe(Y,v===window||v===document||s.useGlobalTarget||Pg(v,Y.target))},Te=Y=>{fe(Y,!1)},ue=Y=>{Hc(Y)&&((M||!ie)&&mh(g,Y,Dw)||y>1&&Rg())&&Te(Y)};window.addEventListener("pointerup",Ie,he),window.addEventListener("pointercancel",Te,he),(q||y>1)&&window.addEventListener("pointermove",ue,he),q&&(dt.update(pe,!0),v.addEventListener("contextmenu",gh,{...l,passive:!1}))};return a.forEach(g=>{(s.useGlobalTarget?window:g).addEventListener("pointerdown",h,l),gi(g)&&(g.addEventListener("focus",()=>Pw(g,l),l),!Nw(g)&&!g.hasAttribute("tabindex")&&(g.tabIndex=0))}),u}function Fw(...n){const r=!Array.isArray(n[0]),s=r?0:-1,a=n[0+s],l=n[1+s],u=n[2+s],f=n[3+s],h=zm(l,u,f);return r?h(a):h}const us=new Set,vh=({timestamp:n})=>{us.forEach(r=>r.tick(n))};class zw extends la{constructor(r){super(),this.state="idle",this.startTime=0,this.currentTime=0,this.started=!1,this.hasNextTarget=!1,this.nextTarget=0,this.stop=()=>{var a,l;this.state!=="idle"&&(this.teardown(),(l=(a=this.options).onStop)==null||l.call(a))},this.options=r,this.factory=r.type,this.generator=this.factory(r);const{driver:s}=r;s&&(this.driver=s(a=>this.tick(a))),this.startTime=this.now(),this.state="running",this.driver?this.driver.start():(us.size||dt.update(vh,!0),us.add(this))}setTarget(r,s){this.nextTarget=r,this.nextVelocity=s,this.hasNextTarget=!0}retarget(r,s){const{options:a,generator:l}=this;a.keyframes=r,a.velocity=s,this.startTime=this.now(),this.currentTime=0,l.retarget?l.retarget(r,s):this.generator=this.factory(a)}tick(r){var w;const{options:s,hasNextTarget:a}=this,{delay:l=0,onUpdate:u,onPlay:f}=s;this.started||(this.startTime=xu(this.startTime,r));const h=Math.round(r-this.startTime)-l,g=this.currentTime=Math.max(0,h),v=this.generator.next(g),y=h<0?s.keyframes[0]:v.value;if(a){this.hasNextTarget=!1;const{keyframes:b}=s;b[0]=y,b[1]=this.nextTarget,this.retarget(b,this.nextVelocity??this.getGeneratorVelocity())}(a||!this.started)&&(this.started=!0,f==null||f()),this.state==="running"&&(u==null||u(y),v.done&&h>=0&&!a&&!this.hasNextTarget&&this.state==="running"&&(this.notifyFinished(),this.teardown(),this.state="finished",(w=s.onComplete)==null||w.call(s)))}getGeneratorVelocity(){return Bm(this.generator,this.currentTime,this.options.velocity)}now(){return this.driver?this.driver.now():Ze.now()}teardown(){this.state="idle",this.driver?this.driver.stop():(us.delete(this),us.size||Sn(vh))}}function _w(n,r,s){const a=n.get();let l=null,u;const f=typeof a=="string"?a.replace(/[\d.-]/g,""):void 0,h=y=>u(f?y+f:y),g=()=>{var y;return(y=n.events.animationStart)==null?void 0:y.notify()},v=()=>{l&&(l.stop(),l=null),n.animation=void 0};if(n.attach((y,w)=>{u=w;const b=_o(y);if((l==null?void 0:l.state)==="running"){l.setTarget(b,s.velocity);return}const M=_o(n.get()),C=l?l.getGeneratorVelocity():n.getVelocity();if(v(),M===b)return;const T={keyframes:[M,b],velocity:C,restDelta:.001,restSpeed:.01,...s,onUpdate:h},E=l=new zw({...T,onPlay:g});n.animation=E,E.then(()=>{var G;l===E&&(l=null,n.animation=void 0,(G=n.events.animationComplete)==null||G.notify())})},v),st(r)){let y=s.skipInitialAnimation===!0;const w=T=>{y?(y=!1,n.jump(yh(T,f),!1)):n.set(yh(T,f))},b=r.on("change",w),M=r.get();_o(M)-_o(n.get())&&w(M);const C=n.on("destroy",b);return()=>{b(),C(),v()}}return v}function yh(n,r){return r?n+r:n}function Bw(n,r,s){return _w(n,r,{...s,type:aa})}class Ci{constructor(r){this.isMounted=!1,this.node=r}update(){}}const Lg=new Set(["baseFrequency","diffuseConstant","kernelMatrix","kernelUnitLength","keySplines","keyTimes","limitingConeAngle","markerHeight","markerWidth","numOctaves","targetX","targetY","surfaceScale","specularConstant","specularExponent","stdDeviation","tableValues","viewBox","gradientTransform","pathLength","startOffset","textLength","lengthAdjust"]),Og=n=>typeof n=="string"&&n.toLowerCase()==="svg";function Gw(n,r,s,a){Ng(n,r,void 0,a);for(const l in r.attrs)n.setAttribute(Lg.has(l)?l:ws(l),r.attrs[l])}function Dg(n,r,s){const a=Lu(n,r,s);for(const l in n)if(l!=="children"&&(st(n[l])||st(r[l]))){const u=hn.indexOf(l)!==-1?"attr"+l.charAt(0).toUpperCase()+l.substring(1):l;a[u]=n[l]}return a}class Uw extends Tg{constructor(){super(...arguments),this.type="svg",this.isSVGTag=!1,this.measureInstanceViewportBox=Sg}getBaseTargetFromProps(r,s){return Ut.has(s)?super.getBaseTargetFromProps(r,s)??ys(s):r[s]}getDefaultValue(r){return Ut.has(r)?this.latestValues[r]??ys(r):void 0}readValueFromInstance(r,s){if(Ut.has(s)){const a=Wm(s);return a&&a.default||0}if(Iu.includes(s)){const l=getComputedStyle(r)[s];if(typeof l=="string"&&l)return l.trim()}return s=Lg.has(s)?s:ws(s),r.getAttribute(s)}scrapeMotionValuesFromProps(r,s,a){return Dg(r,s,a)}build(r,s,a){xg(r,s,this.isSVGTag,a.transformTemplate,a.style)}renderInstance(r,s,a,l){Gw(r,s,a,l)}mount(r){this.isSVGTag=Og(r.tagName),super.mount(r)}}function Vg(n,r){if(!Array.isArray(r))return!1;const s=r.length;if(s!==n.length)return!1;for(let a=0;a<s;a++)if(r[a]!==n[a])return!1;return!0}const qw=[...ua].reverse(),xh=n=>(n==null?void 0:n.out)===!0?n:n==null?void 0:n.out;function Ww(n){let r=h=>Promise.all(h.map(({animation:g,options:v})=>Ux(n,g,v))),s=wh(),a=!0,l=!1;function u(h){var ie;const{props:g,parent:v,manuallyAnimateOnMount:y}=n,{initial:w}=g,b=a||l,M=[],C=(X=w)=>{var D;return typeof X!="boolean"&&Nr(n,Array.isArray(X)?X[0]:X,(D=n.presenceContext)==null?void 0:D.custom)||void 0},T=new Map;let E={},G=1/0,K=n;do K=K.props.inherit!==!1&&K.parent;while(K&&!K.isControllingVariants);const _=b&&xh((ie=C(w??(K&&K.props.initial)))==null?void 0:ie.transition);if(qw.forEach((X,D)=>{var A,B;const O=s[X],te=g[X],ae=K&&K.props[X],ge=te!==void 0?te:ks(ae)||ae===!1?ae:void 0,pe=ks(ge),he=X===h?O.isActive:null,fe=pe&&te===void 0&&!(b&&y);if(O.protectedKeys={...E},!O.isActive&&he===null||!ge&&!O.prevProp||ca(ge)||typeof ge=="boolean")return;if(he===!1&&(G=D),X==="exit"&&O.isActive&&he!==!0){E={...E,...O.prevResolvedValues};return}const Ie=Hw(O.prevProp,ge);let Te=Ie||pe&&(he&&!fe||D>G),ue=!1;const H=Array.isArray(ge)?ge:[ge];let Y={},R;if(he!==!1)for(const W of H){const{transition:Z,transitionEnd:U,...Q}=Nr(n,W,lg(n,X))||{};Y={...Y,...Q,...U},R=xh(Z)||R}const{prevResolvedValues:x}=O;for(const W in{...x,...Y}){if(W in E)continue;const Z=Y[W],U=x[W],Q=Array.isArray(Z)&&Array.isArray(U)?!Vg(Z,U)||Ie:Z!==U;let F;if(Q&&Z==null)T.has(W)||T.set(W,O.prevOut);else if(Q||Z!==void 0&&T.has(W)){Te=!0,F=T.get(W)||_,T.delete(W)&&(ue=!0),O.needsAnimating[W]=!0;const I=n.getValue(W);I&&(I.liveStyle=!1)}else O.protectedKeys[W]=!0;O.out[W]=F}if(O.prevProp=ge,O.prevResolvedValues=Y,O.prevOut=R,O.isActive&&(E={...E,...Y}),Te&&(!(fe&&Ie)||ue))for(const W of H){const Z={type:X};if(typeof W=="string"&&b&&y&&(v!=null&&v.enteringChildren)){const U=(B=(A=Nr(v,W))==null?void 0:A.transition)==null?void 0:B.delayChildren;Z.delay=rg(v.enteringChildren,n,U)}M.push({animation:W,options:Z})}}),T.size){const X={},D=C();let O=D==null?void 0:D.transition;T.forEach((te,ae)=>{te&&(O={...O||n.getDefaultTransition(),[ae]:te});const ge=n.getValue(ae);ge&&(ge.liveStyle=!0);const pe=D&&!Array.isArray(w)?D[ae]:void 0,he=n.getBaseTargetFromProps(g,ae);X[ae]=(pe!==void 0?pe:he!==void 0&&!st(he)?he:n.initialValues[ae]===void 0?n.baseTarget[ae]:void 0)??null}),O&&(X.transition=O),M.push({animation:X})}const q=b&&n.blockInitialAnimation||a&&!y&&(g.initial===!1||g.initial===g.animate);return a=l=!1,!q&&M.length?r(M):Promise.resolve()}function f(h,g){var y;if(s[h].isActive===g)return Promise.resolve();(y=n.variantChildren)==null||y.forEach(w=>{var b;return(b=w.animationState)==null?void 0:b.setActive(h,g)}),s[h].isActive=g;const v=u(h);for(const w in s)s[w].protectedKeys={};return v}return{animateChanges:u,setActive:f,setAnimateFunction:h=>{r=h(n)},getState:()=>s,reset:()=>{s=wh(),l=!0}}}function Hw(n,r){return typeof r=="string"?r!==n:Array.isArray(r)?!Vg(r,n):!1}function wh(){const n={};for(const r of ua)n[r]={isActive:r==="animate",protectedKeys:{},needsAnimating:{},prevResolvedValues:{},out:{}};return n}const Es=S.createContext({transformPagePoint:n=>n,isStatic:!1,reducedMotion:"never"});function kh(n,r){if(typeof n=="function")return n(r);n!=null&&(n.current=r)}function Kw(...n){return r=>{let s=!1;const a=n.map(l=>{const u=kh(l,r);return!s&&typeof u=="function"&&(s=!0),u});if(s)return()=>{for(let l=0;l<a.length;l++){const u=a[l];typeof u=="function"?u():kh(n[l],null)}}}}function Yw(...n){return S.useCallback(Kw(...n),n)}const bh=n=>{const{width:r,height:s}=(n==null?void 0:n.getBoundingClientRect())||{};return[r/(n==null?void 0:n.offsetWidth)||1,s/(n==null?void 0:n.offsetHeight)||1]},Fg=n=>{var f;let{left:r,top:s}=n.getBoundingClientRect(),a=n;for(;a=a.parentElement||((f=a.parentNode)==null?void 0:f.host);){const{scrollLeft:h,scrollTop:g}=a;if(h||g){const[v,y]=bh(a);r+=h*v,s+=g*y}if(getComputedStyle(a).position==="fixed")break}const[l,u]=bh(n.offsetParent);return[r/l,s/u]};class Xw extends S.Component{getSnapshotBeforeUpdate(r){const s=this.props.getElement();if(gi(s)&&r.isPresent&&!this.props.isPresent&&this.props.pop!==!1){const a=s.offsetParent,l=gi(a)&&a.offsetWidth||0,u=gi(a)&&a.offsetHeight||0,f=getComputedStyle(s),h=this.props.sizeRef.current;h.height=parseFloat(f.height),h.width=parseFloat(f.width),h.top=s.offsetTop,h.left=s.offsetLeft,h.right=l-h.width-h.left,h.bottom=u-h.height-h.top,h.direction=f.direction,h.point=Fg(s)}return null}componentDidUpdate(){}render(){return this.props.children}}function Qw({children:n,isPresent:r,anchorX:s,anchorY:a,root:l,pop:u,popNode:f}){var T;const h=S.useId(),g=S.useRef(null),v=S.useRef({width:0,height:0,top:0,left:0,right:0,bottom:0,direction:"ltr"}),{nonce:y}=S.useContext(Es),w=u!==!1?((T=n.props)==null?void 0:T.ref)??(n==null?void 0:n.ref):void 0,b=Yw(g,w),M=()=>{var E;return g.current||((E=f==null?void 0:f.current)==null?void 0:E.current)},C=E=>{const{width:G,height:K,top:_,left:q,right:ie,bottom:X,direction:D}=v.current,O=D==="rtl",te=s==="left"?O?`right:${ie}`:`left:${q}`:O?`left:${q}`:`right:${ie}`,ae=a==="bottom"?`bottom:${X}`:`top:${_}`;E==null||E.insertRule(`[data-motion-pop-id="${h}"]{position:absolute!important;width:${G}px!important;height:${K}px!important;${te}px!important;${ae}px!important}`)};return S.useInsertionEffect(()=>{const{width:E,height:G}=v.current,K=M();if(r||u===!1||!K||!E||!G)return;K.dataset.motionPopId=h;const _=K.ownerDocument,q=_.createElement("style");y&&(q.nonce=y);const ie=l??_.head;ie.appendChild(q),C(q.sheet);let X=0,D=0;return Wc.setup(()=>{const[O,te]=Fg(K);X=v.current.point[0]-O,D=v.current.point[1]-te}),Wc.read(()=>{const{sheet:O}=q;if(!O||!X&&!D)return;const te=v.current;te.left+=X,te.right-=X,te.top+=D,te.bottom-=D,O.deleteRule(0),C(O)}),()=>{K.removeAttribute("data-motion-pop-id"),ie.contains(q)&&ie.removeChild(q)}},[r]),d.jsx(Xw,{isPresent:r,getElement:M,sizeRef:v,pop:u,children:u===!1?n:S.cloneElement(n,{ref:b})})}const Zw=({children:n,initial:r,isPresent:s,onExitComplete:a,custom:l,presenceAffectsLayout:u,mode:f,anchorX:h,anchorY:g,root:v})=>{const y=bi(Jw),w=S.useId(),b=S.useRef(),M=S.useRef(s),C=S.useRef(a);yi(()=>{M.current=s,C.current=a});let T=!0,E=S.useMemo(()=>(T=!1,{id:w,initial:r,isPresent:s,custom:l,onExitComplete:G=>{y.set(G,!0);for(const K of y.values())if(!K)return;a&&a()},register:(G,K)=>{var _,q;return y.set(G,!1),K&&((q=(_=K.parent)==null?void 0:_.presenceContext)==null?void 0:q.id)!==w&&(b.current=K),()=>{var ie;y.delete(G),!M.current&&!y.size&&((ie=C.current)==null||ie.call(C))}}}),[s,y,a]);return u&&T&&(E={...E}),S.useMemo(()=>{y.forEach((G,K)=>y.set(K,!1))},[s]),S.useEffect(()=>{!s&&!y.size&&a&&a()},[s]),n=d.jsx(Qw,{pop:f==="popLayout",isPresent:s,anchorX:h,anchorY:g,root:v,popNode:b,children:n}),d.jsx(ia.Provider,{value:E,children:n})};function Jw(){return new Map}function $w(n=!0){const r=S.useContext(ia);if(r===null)return[!0,null];const{isPresent:s,onExitComplete:a,register:l}=r,u=S.useId();S.useEffect(()=>{if(n)return l(u)},[n]);const f=S.useCallback(()=>n&&a&&a(u),[u,a,n]);return!s&&a?[!1,f]:[!0]}const cs=n=>n.key||"";function Sh(n){const r=[];return S.Children.forEach(n,s=>{S.isValidElement(s)&&r.push(s)}),r}const zg=({children:n,custom:r,initial:s=!0,onExitComplete:a,presenceAffectsLayout:l=!0,mode:u="sync",propagate:f=!1,anchorX:h="left",anchorY:g="top",root:v})=>{const[y,w]=$w(f),b=S.useMemo(()=>Sh(n),[n]),M=f&&!y?[]:b.map(cs),C=S.useRef(!0),T=bi(()=>new Map),E=S.useRef(new Set),[G,K]=S.useState(b),[_,q]=S.useState(b);yi(()=>{f&&!y&&!_.length&&(w==null||w())},[y,f,_.length,w]);const ie=S.useRef();S.useEffect(()=>()=>{const O=ie.current;ie.current=void 0,O==null||O()},[_]),yi(()=>{C.current=!1;for(let O=0;O<_.length;O++){const te=cs(_[O]);M.includes(te)?(T.delete(te),E.current.delete(te)):T.get(te)!==!0&&T.set(te,!1)}},[_,M.length,M.join("-")]);const X=[];if(b!==G){let O=[...b],te=0;for(const ae of _){const ge=M.indexOf(cs(ae));ge===-1?(O.splice(te++,0,ae),X.push(ae)):te=ge+X.length+1}return X.every(ae=>T.get(cs(ae)))?O=b:u==="wait"&&(O=X),q(Sh(O)),K(b),null}const{forceRender:D}=S.useContext(gm);return d.jsx(d.Fragment,{children:_.map(O=>{const te=cs(O),ae=f&&!y?!1:b===_||M.includes(te),ge=()=>{if(E.current.has(te))return;if(T.has(te))E.current.add(te),T.set(te,!0);else return;let pe=!0;T.forEach(he=>{he||(pe=!1)}),pe&&(D==null||D(),K([]),f&&(w==null||w()),ie.current=a)};return d.jsx(Zw,{isPresent:ae,initial:!C.current||s?void 0:!1,custom:r,presenceAffectsLayout:l,mode:u,root:v,onExitComplete:ae?void 0:ge,anchorX:h,anchorY:g,children:O},te)})})},Ou=S.createContext({strict:!1}),Ch={animation:["variants",...ua],exit:["exit"],drag:["drag","dragControls"],focus:["whileFocus"],hover:["whileHover","onHoverStart","onHoverEnd"],tap:["whileTap","onTap","onTapStart","onTapCancel"],pan:["onPan","onPanStart","onPanSessionStart","onPanEnd"],inView:["whileInView","onViewportEnter","onViewportLeave"],layout:["layout","layoutId"]};let jh=!1;function ek(){if(jh)return;const n={};for(const r in Ch)n[r]={isEnabled:s=>Ch[r].some(a=>!!s[a])};Ag(n),jh=!0}function _g(){return ek(),Sw()}function Yc(n){const r=_g();for(const s in n)r[s]={...r[s],...n[s]};Ag(r)}function tk({children:n,features:r,strict:s=!1}){const[,a]=S.useState(!hc(r)),l=S.useRef(void 0);if(!hc(r)){const{renderer:u,...f}=r;l.current=u,Yc(f)}return S.useEffect(()=>{hc(r)&&r().then(({renderer:u,...f})=>{Yc(f),l.current=u,S.startTransition(()=>a(!0))})},[]),d.jsx(Ou.Provider,{value:{renderer:l.current,strict:s},children:n})}function hc(n){return typeof n=="function"}const fa=S.createContext({});function nk(n,r){if(da(n)){const{initial:s,animate:a}=n;return{initial:s===!1||ks(s)?s:void 0,animate:ks(a)?a:void 0}}return n.inherit!==!1?r:{}}function rk(n){const{initial:r,animate:s}=nk(n,S.useContext(fa));return S.useMemo(()=>({initial:r,animate:s}),[Eh(r),Eh(s)])}function Eh(n){return Array.isArray(n)?n.join(" "):n}const Du=()=>({style:{},transform:{},transformOrigin:{},vars:{}});function Bg(n,r,s){for(const a in r)!st(r[a])&&!Mg(a,s)&&(n[a]=r[a])}function ik({transformTemplate:n},r){return S.useMemo(()=>{const s=Du();return Ru(s,r,n),Object.assign({},s.vars,s.style)},[r])}function sk(n,r){const s=n.style||{},a={};return Bg(a,s,n),Object.assign(a,ik(n,r)),a}function ok(n,r){const s={},a=sk(n,r);return n.drag&&n.dragListener!==!1&&(s.draggable=!1,a.userSelect=a.WebkitUserSelect=a.WebkitTouchCallout="none",a.touchAction=n.drag===!0?"none":`pan-${n.drag==="x"?"y":"x"}`),n.tabIndex===void 0&&(n.onTap||n.onTapStart||n.whileTap)&&(s.tabIndex=0),s.style=a,s}const Gg=()=>({...Du(),attrs:{}});function ak(n,r,s,a){const l=S.useMemo(()=>{const u=Gg();return xg(u,r,Og(a),n.transformTemplate,n.style),{...u.attrs,style:{...u.style}}},[r]);if(n.style){const u={};return Bg(u,n.style,n),{...l,style:{...u,...l.style}}}return l}const lk=new Set(["animate","exit","variants","initial","style","values","transition","transformTemplate","custom","inherit","onBeforeLayoutMeasure","onAnimationStart","onAnimationComplete","onUpdate","onDragStart","onDrag","onDragEnd","onMeasureDragConstraints","onDirectionLock","onDragTransitionEnd","_dragX","_dragY","onHoverStart","onHoverEnd","onViewportEnter","onViewportLeave","globalTapTarget","tap","propagate","ignoreStrict","viewport","pinch"]);function ra(n){return n.startsWith("while")||n.startsWith("drag")&&n!=="draggable"||n.startsWith("layout")||n.startsWith("onTap")||n.startsWith("onPan")||n.startsWith("onLayout")||lk.has(n)}function ck(n,r){return n.startsWith("on")?!ra(n):(r==null?void 0:r(n))??!ra(n)}function uk(n,r,s,a){const l={};for(const u in n)if(!(u==="values"&&typeof n.values=="object")&&!st(n[u])){if(u==="fx"){n.fx&&(l.fx="");continue}(ck(u,a)||s===!0&&ra(u)||!r&&!ra(u)||n.draggable&&u.startsWith("onDrag"))&&(l[u]=n[u])}return l}const dk=["animate","circle","defs","desc","ellipse","g","image","line","filter","marker","mask","metadata","path","pattern","polygon","polyline","rect","stop","switch","symbol","svg","text","tspan","use","view"];function Vu(n){return typeof n!="string"||n.includes("-")?!1:!!(dk.indexOf(n)>-1||/[A-Z]/u.test(n))}function fk(n,r,s,{latestValues:a},l,u=!1,f,h){const v=(f??Vu(n)?ak:ok)(r,a,l,n),y=uk(r,typeof n=="string",u,h),w=n!==S.Fragment?{...y,...v,ref:s}:{},{children:b}=r,M=S.useMemo(()=>st(b)?b.get():b,[b]);return S.createElement(n,{...w,children:M})}function pk({scrapeMotionValuesFromProps:n,createRenderState:r},s,a,l){return{latestValues:hk(s,a,l,n),renderState:r()}}function hk(n,r,s,a){const l={},u=a(n,{});for(const b in u)l[b]=ww(u[b]);let{initial:f,animate:h}=n;const g=da(n),v=jg(n);r&&v&&!g&&n.inherit!==!1&&(f===void 0&&(f=r.initial),h===void 0&&(h=r.animate));let y=s?s.initial===!1:!1;y=y||f===!1;const w=y?h:f;if(w&&typeof w!="boolean"&&!ca(w)){const b=Array.isArray(w)?w:[w];for(let M=0;M<b.length;M++){const C=ag(n,b[M]);if(C){const{transitionEnd:T,transition:E,...G}=C;for(const K in G){let _=G[K];if(Array.isArray(_)){const q=y?_.length-1:0;_=_[q]}_!==null&&(l[K]=_)}for(const K in T)l[K]=T[K]}}}return l}const Ug=n=>(r,s)=>{const a=S.useContext(fa),l=S.useContext(ia),u=()=>pk(n,r,a,l);return s?u():bi(u)},mk=Ug({scrapeMotionValuesFromProps:Lu,createRenderState:Du}),gk=Ug({scrapeMotionValuesFromProps:Dg,createRenderState:Gg}),vk=Symbol.for("motionComponentSymbol");function yk(n,r,s){const a=S.useRef(s);S.useInsertionEffect(()=>{a.current=s});const l=S.useRef(null);return S.useCallback(u=>{var h;u&&((h=n.onMount)==null||h.call(n,u)),r&&(u?r.mount(u):r.unmount());const f=a.current;if(typeof f=="function")if(u){const g=f(u);typeof g=="function"&&(l.current=g)}else l.current?(l.current(),l.current=null):f(u);else f&&(f.current=u)},[r])}const xk=S.createContext({});function wk(n,r,s,a,l,u){var K,_;const{visualElement:f}=S.useContext(fa),h=S.useContext(Ou),g=S.useContext(ia),v=S.useContext(Es),y=v.reducedMotion,w=v.skipAnimations,b=S.useRef(null),M=S.useRef(!1);a=a||h.renderer,!b.current&&a&&(b.current=a(n,{visualState:r,parent:f,props:s,presenceContext:g,blockInitialAnimation:g?g.initial===!1:!1,reducedMotionConfig:y,skipAnimations:w,isSVG:u}),M.current&&b.current&&(b.current.manuallyAnimateOnMount=!0));const C=b.current,T=S.useContext(xk);C&&!C.projection&&l&&(C.type==="html"||C.type==="svg")&&l.create(C,s,T),S.useInsertionEffect(()=>{C&&C.props!==s&&C.update(s,g)});const E=s[cg],G=S.useRef(!!E&&typeof window<"u"&&!((K=window.MotionHandoffIsComplete)!=null&&K.call(window,E))&&((_=window.MotionHasOptimisedAnimation)==null?void 0:_.call(window,E)));return yi(()=>{var q;!M.current||!C||((q=C.animationState)==null||q.animateChanges(),C.enteringChildren=void 0)},[]),yi(()=>{M.current=!0,C&&(window.MotionIsMounted=!0,C.updateFeatures(),C.scheduleRenderMicrotask(),G.current&&C.animationState&&C.animationState.animateChanges())}),S.useEffect(()=>{C&&(!G.current&&C.animationState&&C.animationState.animateChanges(),G.current&&(queueMicrotask(()=>{var q;(q=window.MotionHandoffMarkAsComplete)==null||q.call(window,E)}),G.current=!1),C.enteringChildren=void 0)}),C}function mc(n,{forwardMotionProps:r=!1,type:s}={},a,l){a&&Yc(a);const u=s?s==="svg":Vu(n),f=u?gk:mk;function h(v,y){var K,_;let w;const b=kk(v);bi(()=>!1)&&(v={...v,initial:!1});const M={...S.useContext(Es),...v,layoutId:b},{isStatic:C,isValidProp:T}=M,E=rk(v),G=f(v,C);if(!C&&typeof window<"u"){bk();const q=Sk(M);E.visualElement=wk(n,G,M,l,q.ProjectionNode,u),(q.isEnabled||(_=(K=E.visualElement)==null?void 0:K.projection)!=null&&_.options.layoutId)&&(w=q.MeasureLayout)}return d.jsxs(fa.Provider,{value:E,children:[w&&E.visualElement?d.jsx(w,{visualElement:E.visualElement,...M}):null,fk(n,v,yk(G,E.visualElement,y),G,C,r,u,T)]})}h.displayName=`motion.${typeof n=="string"?n:`create(${n.displayName??n.name??""})`}`;const g=S.forwardRef(h);return g[vk]=n,g}function kk({layoutId:n}){const r=S.useContext(gm).id;return r&&n!==void 0?r+"-"+n:n}function bk(n,r){S.useContext(Ou).strict}function Sk(n){const r=_g(),{drag:s,layout:a}=r;if(!s&&!a)return{};const l={...s,...a};return{MeasureLayout:l.MeasureLayout,isEnabled:(s==null?void 0:s.isEnabled(n))||(a==null?void 0:a.isEnabled(n)),ProjectionNode:l.ProjectionNode}}function Ck(n,r){if(typeof Proxy>"u")return mc;const s=new Map,a=(u,f)=>mc(u,f,n,r),l=(u,f)=>a(u,f);return new Proxy(l,{get:(u,f)=>f==="create"?a:(s.has(f)||s.set(f,mc(f,void 0,n,r)),s.get(f))})}const jk=Ck(),Ek=(n,r)=>r.isSVG??Vu(n)?new Uw(r):new Ew(r,{allowProjection:n!==S.Fragment});class Ak extends Ci{constructor(r){super(r),r.animationState||(r.animationState=Ww(r))}updateAnimationControlsSubscription(){const{animate:r}=this.node.getProps();ca(r)&&(this.unmountControls=r.subscribe(this.node))}mount(){this.updateAnimationControlsSubscription()}update(){var r;this.node.getProps().animate!==((r=this.node.prevProps)==null?void 0:r.animate)&&this.updateAnimationControlsSubscription()}unmount(){var r;this.node.animationState.reset(),(r=this.unmountControls)==null||r.call(this)}}let Tk=0;class Nk extends Ci{constructor(){super(...arguments),this.id=Tk++}update(){var f;const{presenceContext:r,animationState:s}=this.node;if(!r||!s)return;const{isPresent:a,onExitComplete:l}=r;if(a===!this.exit)return;if(a){if(this.exit===!0){const{initial:h}=this.node.getProps();if(h&&!Array.isArray(h)){const{transition:g,transitionEnd:v,...y}=Nr(this.node,h)||{};for(const w in y)(f=this.node.getValue(w))==null||f.jump(y[w])}this.node.blockInitialAnimation=!1,s.reset(),s.animateChanges()}else s.setActive("exit",!1);this.exit=void 0;return}const u=this.exit=s.setActive("exit",!0);l&&u.then(()=>{this.exit===u&&(this.exit=!0,l(this.id))})}mount(){const{register:r}=this.node.presenceContext||{};r&&(this.unmount=r(this.id,this.node)),this.update()}unmount(){}}const Mk={animation:{Feature:Ak},exit:{Feature:Nk}};function Xc(n,r,s,a,l){const{props:u}=n,f="while"+s;!l&&n.animationState&&u[f]&&n.animationState.setActive(f,a==="Start");const h=u["on"+s+a];h&&dt.postRender(()=>h(r,Aw(r)))}class Rk extends Ci{mount(){const{current:r}=this.node;r&&(this.unmount=Iw(r,(s,a)=>(Xc(this.node,a,"Hover","Start"),l=>Xc(this.node,l,"Hover","End"))))}unmount(){}}class Ik extends Ci{constructor(){super(...arguments),this.isActive=!1}onFocus(){let r=!1;try{r=this.node.current.matches(":focus-visible")}catch{r=!0}!r||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!0),this.isActive=!0)}onBlur(){!this.isActive||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!1),this.isActive=!1)}mount(){this.unmount=oa(uh(this.node.current,"focus",()=>this.onFocus()),uh(this.node.current,"blur",()=>this.onBlur()))}unmount(){}}function gc(n,r,s,a){n.current instanceof HTMLButtonElement&&n.current.disabled||Xc(n,r,"Tap",s,a)}class Pk extends Ci{constructor(){super(...arguments),this.options={}}mount(){const{current:r}=this.node;r&&(this.update(),this.unmount=Vw(r,(s,a)=>(gc(this.node,a,"Start"),{onComplete:(l,{success:u})=>gc(this.node,l,u?"":"Cancel"),onRepeat:()=>gc(this.node,a,"",!0)}),this.options))}update(){const{options:r,node:s}=this,{globalTapTarget:a,propagate:l,tap:u}=s.props;for(const f in r)delete r[f];Object.assign(r,u,{useGlobalTarget:a,stopPropagation:(l==null?void 0:l.tap)===!1})}unmount(){}}const Qc=new WeakMap,vc=new WeakMap,Lk=n=>{const r=Qc.get(n.target);r&&r(n)},Ok=n=>{n.forEach(Lk)};function Dk({root:n,...r}){const s=n||document;vc.has(s)||vc.set(s,{});const a=vc.get(s),l=JSON.stringify(r);return a[l]||(a[l]=new IntersectionObserver(Ok,{root:n,...r})),a[l]}function Vk(n,r,s){const a=Dk(r);return Qc.set(n,s),a.observe(n),()=>{Qc.delete(n),a.unobserve(n)}}const Fk={some:0,all:1};class zk extends Ci{constructor(){super(...arguments),this.hasEnteredView=!1,this.isInView=!1}startObserver(){var g;(g=this.stopObserver)==null||g.call(this);const{viewport:r={}}=this.node.getProps(),{root:s,margin:a,amount:l="some",once:u}=r,f={root:s?s.current:void 0,rootMargin:a,threshold:typeof l=="number"?l:Fk[l]},h=v=>{const{isIntersecting:y}=v;if(this.isInView===y||(this.isInView=y,u&&!y&&this.hasEnteredView))return;y&&(this.hasEnteredView=!0),this.node.animationState&&this.node.animationState.setActive("whileInView",y);const{onViewportEnter:w,onViewportLeave:b}=this.node.getProps(),M=y?w:b;M&&M(v)};this.stopObserver=Vk(this.node.current,f,h)}mount(){this.startObserver()}update(){if(typeof IntersectionObserver>"u")return;const{props:r,prevProps:s}=this.node;["amount","margin","root"].some(_k(r,s))&&this.startObserver()}unmount(){var r;(r=this.stopObserver)==null||r.call(this),this.hasEnteredView=!1,this.isInView=!1}}function _k({viewport:n={}},{viewport:r={}}={}){return s=>n[s]!==r[s]}const Bk={inView:{Feature:zk},tap:{Feature:Pk},focus:{Feature:Ik},hover:{Feature:Rk}},Gk=Object.assign({renderer:Ek},Mk,Bk);function Rt(n){const r=bi(()=>_n(n)),{isStatic:s}=S.useContext(Es);if(s){const[,a]=S.useState(n);S.useEffect(()=>r.on("change",a),[])}return r}function Fu(n,r){const s=Rt(r()),a=()=>s.set(r());return a(),yi(()=>{const l=()=>dt.preRender(a,!1,!0),u=n.map(f=>f.on("change",l));return a(),()=>{u.forEach(f=>f()),Sn(a)}}),s}function Ko(n,...r){const s=n.length;function a(){let l="";for(let u=0;u<s;u++){l+=n[u];const f=r[u];f&&(l+=st(f)?f.get():f)}return l}return Fu(r.filter(st),a)}function qg(n){Ho.current=[],n();const r=Fu(Ho.current,n);return Ho.current=void 0,r}function Uk(n,r,s){const{isStatic:a}=S.useContext(Es),l=()=>st(n)?n.get():n;if(a)return qg(l);const u=Rt(l());return S.useInsertionEffect(()=>s(u,n,r),[u,JSON.stringify(r)]),u}function jn(n,r={}){return Uk(n,r,Bw)}function $t(n,r,s,a){if(typeof n=="function")return qg(n);const u=typeof r=="function"?r:Fw(r,s,a),f=Array.isArray(n)?Ah(n,u):Ah([n],([g])=>u(g)),h=Array.isArray(n)?void 0:n.accelerate;return h&&!h.isTransformed&&typeof r!="function"&&Array.isArray(s)&&(a==null?void 0:a.clamp)!==!1&&(f.accelerate={...h,times:[0,...r,1],keyframes:[s[0],...s,s[s.length-1]],isTransformed:!0}),f}function Ah(n,r){const s=bi(()=>[]);return Fu(n,()=>{s.length=0;const a=n.length;for(let l=0;l<a;l++)s[l]=n[l].get();return r(s)})}function qk(){!Pu.current&&Eg();const[n]=S.useState(ta.current);return n}function zu(n){return typeof n=="object"&&!Array.isArray(n)}function Wg(n,r,s,a){return n==null?[]:typeof n=="string"&&zu(r)?gg(n,s,a):n instanceof NodeList?Array.from(n):Array.isArray(n)?n.filter(l=>l!=null):[n]}function Wk(n,r,s){return n*(r+1)+s*r}function Hg(n,r){if(r.has(n))return r.get(n);const[,s,a]=n.match(/^(.+?)([+-][\d.]+)$/)||[];return r.has(s)?Math.max(0,r.get(s)+parseFloat(a)):void 0}function Hk(n,r,s,a){return typeof r=="number"?r:r.startsWith("-")||r.startsWith("+")?Math.max(0,n+parseFloat(r)):r==="<"?s:r.startsWith("<")?Math.max(0,s+parseFloat(r.slice(1))):Hg(r,a)??n}function Kk(n,r,s){for(let a=0;a<n.length;a++){const l=n[a];l.at>r&&l.at<s&&(sa(n,l),a--)}}function Yk(n,r,s,a,l,u){Kk(n,l,u);for(let f=0;f<r.length;f++)n.push({value:r[f],at:Pr(l,u,a[f]),easing:Sm(s,f)})}function Xk(n,r,s=0){const a=r+1+r*s;for(let l=0;l<n.length;l++)n[l]=n[l]/a}function Qk(n,r){return n.at===r.at?n.value===null?1:r.value===null?-1:0:n.at-r.at}const Zk="easeInOut",Jk=20;function $k(n,{defaultTransition:r={},...s}={},a,l,u){const f=r.duration||.3,h=new Map,g=new Map,v={},y=new Map;let w=0,b=0,M=0;const C=(G,K)=>{let _=K;const q=ie=>typeof ie=="number"?K+ie:Hk(b,ie,w,y);for(let ie=0;ie<G.length;ie++){const X=G[ie];if(typeof X=="string"){y.set(X,b);continue}else if(!Array.isArray(X)){const pe=X.at===void 0?b:q(X.at);"sequence"in X?(w=b=pe,b=C(X.sequence,pe),w=pe,_=Math.max(_,b)):y.set(X.name,pe);continue}let[D,O,te={}]=X;te.at!==void 0&&(b=q(te.at));let ae=0;const ge=(pe,he,fe,Ie=0,Te=0)=>{const ue=e2(pe),{delay:H=0,times:Y=xi(ue),type:R=r.type||"keyframes",repeat:x,repeatType:A,repeatDelay:B=0,...W}=he;let{ease:Z=r.ease||"easeOut",duration:U}=he;fe.mixer||(fe.mixer=he.mixer);const Q=typeof H=="function"?H(Ie,Te):H,F=ue.length,I=Cu(R)?R:l==null?void 0:l[R||"keyframes"];if(F<=2&&I){let ne=100;if(F===2&&r2(ue)){const Ne=ue[1]-ue[0];ne=Math.abs(Ne)}const ve={...r,...W};U!==void 0&&(ve.duration=Ft(U));const Pe=Lm(ve,ne,I);Z=Pe.ease,U=Pe.duration}U??(U=f);const J=b+Q;Y.length===1&&Y[0]===0&&(Y[1]=1);const de=Y.length-ue.length;if(de>0&&_m(Y,de),ue.length===1&&ue.unshift(null),x&&x<Jk){const ne=U>0?B/U:0;U=Wk(U,x,B);const ve=[...ue],Pe=[...Y];Z=Array.isArray(Z)?[...Z]:[Z];const Ne=[...Z],_e=A==="reverse"||A==="mirror";let Fe=ve,Ke=Ne;_e&&(Fe=[...ve].reverse(),A==="reverse"&&(Ke=[...Ne].reverse().map(qe=>typeof qe=="function"?iu(qe):qe)));for(let qe=0;qe<x;qe++){const le=_e&&qe%2===0,P=le?Fe:ve,xe=le?Ke:Ne,me=(qe+1)*(1+ne);ne>0&&(ue.push(ue[ue.length-1]),Y.push(me),Z.push("linear")),ue.push(...P);for(let we=0;we<P.length;we++)Y.push(Pe[we]+me),Z.push(we===0?"linear":Sm(xe,we-1))}Xk(Y,x,ne)}const re=J+U;Yk(fe,ue,Z,Y,J,re),ae=Math.max(Q+U,ae),M=Math.max(re,M)};if(st(D)){const pe=Th(D,g);ge(O,te,Nh("default",pe))}else{const pe=Wg(D,O,a,v),he=pe.length;for(let fe=0;fe<he;fe++){O=O,te=te;const Ie=pe[fe],Te=Th(Ie,g);for(const ue in O)ge(O[ue],t2(te,ue),Nh(ue,Te),fe,he)}}w=b,b+=ae,_=Math.max(_,b)}return _};C(n,0),u&&(u.duration=M,u.labels=y);const{type:T,...E}=r;return g.forEach((G,K)=>{for(const _ in G){const q=G[_];q.sort(Qk);const ie=[],X=[],D=[];for(let te=0;te<q.length;te++){const{at:ae,value:ge,easing:pe}=q[te];ie.push(ge),X.push(ps(0,M,ae)),D.push(pe||"easeOut")}X[0]!==0&&(X.unshift(0),ie.unshift(ie[0]),D.unshift(Zk)),X[X.length-1]!==1&&(X.push(1),ie.push(null)),h.has(K)||h.set(K,{keyframes:{},transition:{}});const O=h.get(K);O.keyframes[_]=ie,O.transition[_]={...E,duration:M,ease:D,times:X,mixer:q.mixer||r.mixer,...s}}}),h}function Th(n,r){return!r.has(n)&&r.set(n,{}),r.get(n)}function Nh(n,r){return r[n]||(r[n]=[]),r[n]}function e2(n){return Array.isArray(n)?n:[n]}function t2(n,r){return n&&n[r]?{...n,...n[r]}:{...n}}const n2=n=>typeof n=="number",r2=n=>n.every(n2);function i2(n,r){return st(n)||typeof n=="number"||typeof n=="string"&&!zu(r)}function Kg(n,r,s,a){const l=[];if(i2(n,r))l.push(bg(n,zu(r)&&r.default||r,s&&(s.default||s)));else{if(n==null)return l;const u=Wg(n,r,a),f=u.length;for(let h=0;h<f;h++){const g=u[h],v={...s};"delay"in v&&typeof v.delay=="function"&&(v.delay=v.delay(h,f)),g instanceof Element?l.push(...vw(g,r,v,Cg.get(g))):l.push(...hg(Zx(g)??yw,g,r,v))}}return l}function s2(n,r,s,a){var g;const l=[],u=n.map(v=>{if(Array.isArray(v)&&typeof v[0]=="function"){const y=v[0],w=_n(0);return w.on("change",y),v.length===1?[w,[0,1]]:v.length===2?[w,[0,1],v[1]]:[w,v[1],v[2]]}return v}),f=$k(u,r,s,{spring:aa},a),h=(r==null?void 0:r.reduceMotion)??((g=r==null?void 0:r.defaultTransition)==null?void 0:g.reduceMotion);return f.forEach(({keyframes:v,transition:y},w)=>{l.push(...Kg(w,v,{...y,reduceMotion:h}))}),l}let Mh=0;function si({repeat:n=0,repeatDelay:r=0,repeatType:s="loop",delay:a=0},l,u,f){const h=l+r,g=f===void 0;if(g){const v=Math.max(0,u-a);f=h&&v>0?Math.min(n,Math.ceil(v/h-1e-9)-1):0,u=Math.min(v-f*h,l)}return s!=="loop"&&f%2&&(u=l-u),[f,g?u:a+f*h+u]}function o2(n,r){const s=[...n],a=typeof s[0]=="function"?Math.max(1,s.length-1):2;return s[a]={...s[a],at:r},s}const Rh=(n,r)=>r===void 0?n:{name:n,at:r};function Ih(n){n.pause(),n.time=0,n.stop()}class vi{constructor(r=[],s={},a){this.options=s,this.entries=[],this.repeatIndex=0,this.prevTime=0,this.markers=[],this.labels=new Map,this.totalDuration=0,this.isDirty=!1,this.isDone=!1,this.isRebuilding=!1,this.playbackSpeed=1,this.motionScope=Cn.current,this.isKilled=!1,this.isWrapped=!1,this.stop=()=>{var l;this.flush(),(l=this.group)==null||l.stop()},this.isPaused=s.autoplay===!1,this.newFinished(),r.forEach(l=>this.add(l)),a?(this.isDirty=!1,this.isWrapped=!0,this.group=new sh(a),this.watch()):(this.invalidate(),this.flush())}add(r,s){return r instanceof vi&&r.adopt(this),this.push({item:r,at:s})}call(r,s){return this.push({item:r,at:s,marker:{name:"_m"+Mh++,time:0,callback:r}})}addPause(r,s){return this.push({item:s||{},at:r,marker:{name:"_m"+Mh++,time:0,callback:s,pause:!0}})}move(r,s){return this.entries.forEach(a=>{a.item===r&&(a.at=s)}),this.invalidate()}remove(r){return r instanceof vi&&(r.parent=void 0),this.entries=this.entries.filter(s=>s.item!==r),this.invalidate()}clear(){return this.entries=[],this.invalidate()}getLabelTime(r){return this.flush(),this.labels.get(r)}seek(r){return this.time=this.resolve(r),this}playTo(r){const s=this.resolve(r),a=this.iterationDuration,l=this.time,[u]=si(this.options,a,l),f=si(this.options,a,s,u)[1],h=Math.abs(this.speed);return this.speed=f<l?-h:h,this.stopAt=s,this.clock||this.invalidate(),this.play(),this}reverse(){return this.speed=-this.speed,this.play(),this}get progress(){return this.duration?this.time/this.duration:0}set progress(r){this.time=r*this.duration}get time(){var r;return((r=this.active())==null?void 0:r.time)??0}set time(r){this.flush(),this.prevTime=r,this.group&&(this.group.time=r),this.repeatIndex=this.currentRepeat()}get speed(){return this.playbackSpeed}set speed(r){this.playbackSpeed=r,this.group&&(this.group.speed=r)}get duration(){return this.flush(),this.isWrapped?this.group.duration:this.totalDuration}get iterationDuration(){return this.flush(),this.isWrapped?this.group.iterationDuration:this.totalDuration}get state(){var r;return((r=this.active())==null?void 0:r.state)??"idle"}get startTime(){var r;return((r=this.active())==null?void 0:r.startTime)??null}play(){var r;this.flush(),this.isPaused=!1,(r=this.group)==null||r.play(),this.isDone&&(this.newFinished(),this.watch())}pause(){var r;this.flush(),this.isPaused=!0,(r=this.group)==null||r.pause()}cancel(){var r;this.flush(),(r=this.group)==null||r.cancel()}complete(){var r;this.flush(),(r=this.group)==null||r.complete()}attachTimeline(r){var s;return this.flush(),this.scrollTimeline=r,this.detachScroll=(s=this.group)==null?void 0:s.attachTimeline(r),()=>{var a;this.scrollTimeline=void 0,(a=this.detachScroll)==null||a.call(this)}}then(r,s){return this.finished.then(r,s)}active(){var r;return this.flush(),(r=this.group)!=null&&r.animations.length?this.group:void 0}push(r){return this.entries.push(r),this.invalidate()}invalidate(){return this.parent?this.parent.invalidate():this.isDirty||(this.isDirty=!0,queueMicrotask(()=>this.flush())),this}flush(){this.isDirty&&!this.parent&&!this.isKilled&&this.build()}adopt(r){this.group&&(Ih(this.group),this.group=void 0),this.isDirty=!1,this.parent=r}build(){var ae;const r=this.isWrapped?this.group.iterationDuration:this.totalDuration;this.isDirty=!1,this.isWrapped=!1;const s=this.group;let a=0;s&&(this.isRebuilding=!0,this.scrollTimeline?((ae=this.detachScroll)==null||ae.call(this),s.cancel()):(a=s.animations.length?s.time:0,Ih(s)),this.isRebuilding=!1);const{defaultTransition:l,onComplete:u,onUpdate:f,onRepeat:h,onReverseComplete:g,autoplay:v,scope:y,...w}=this.options,b={};(y==null?void 0:y.reduceMotion)!==void 0&&(b.reduceMotion=y.reduceMotion),(y==null?void 0:y.skipAnimations)!==void 0&&(b.skipAnimations=y.skipAnimations),Object.assign(b,w);const M=new Map,C={},T=Cn.current;Cn.current=this.motionScope;let E;try{E=s2(this.toSequence(M),{defaultTransition:l,...b},y,C)}finally{Cn.current=T}const G=C.labels;let K=b.duration??C.duration;const _=C.duration?K/C.duration:1;if(G.forEach((ge,pe)=>G.set(pe,ge*_)),this.markers=[],M.forEach((ge,pe)=>{ge.time=G.get(pe),G.delete(pe),K=Math.max(K,ge.time),this.markers.push(ge)}),this.markers.sort((ge,pe)=>ge.time-pe.time),this.labels=G,this.totalDuration=K,this.clock=this.clockAnimation=void 0,this.markers.length||this.stopAt!==void 0||f||h){const ge=this.clock=_n(0);ge.on("change",pe=>ge===this.clock&&this.onClock(pe)),E.unshift(this.clockAnimation=bg(ge,[0,K],{...b,duration:K,ease:"linear"}))}const q=this.group=new sh(E),{delay:ie=0,repeat:X=0,repeatDelay:D=0}=this.options,[O,te]=si(this.options,r,a);a>ie&&(a=si(this.options,K,Math.min(te,K),O)[1]),this.isDone&&a<ie+(X+1)*(K+D)-D&&this.newFinished(),this.scrollTimeline?this.detachScroll=q.attachTimeline(this.scrollTimeline):(q.speed=this.playbackSpeed,this.isPaused&&q.pause(),a&&(q.time=a)),this.repeatIndex=this.currentRepeat(),this.prevTime=a||-1,this.watch()}toSequence(r){return this.entries.map(({item:s,at:a,marker:l})=>l?(r.set(l.name,l),Rh(l.name,a)):s instanceof vi?{sequence:s.toSequence(r),at:a}:typeof s=="string"?Rh(s,a):a===void 0?s:Array.isArray(s)?o2(s,a):{...s,at:a})}resolve(r){return this.flush(),typeof r=="number"?r:Hg(r,this.labels)??this.time}currentRepeat(){var r;return si(this.options,this.totalDuration,((r=this.clockAnimation)==null?void 0:r.time)??0)[0]}onClock(r){let s=this.prevTime;if(this.prevTime=r,this.isRebuilding)return;const{onUpdate:a,onRepeat:l,repeatType:u="loop"}=this.options;a==null||a(r);const f=this.currentRepeat(),h=f>this.repeatIndex?1:-1;for(;f!==this.repeatIndex;){const g=this.speed>0==(u==="loop"||!(this.repeatIndex%2)),v=g?this.totalDuration:0;if(this.cross(s,v))return;this.repeatIndex+=h,l==null||l(),s=u==="loop"?g?-1:1/0:v}this.cross(s,r)}cross(r,s){var f;if(r===s)return;const a=s>r,l=h=>a?h>r&&h<=s:h<r&&h>=s,u=a?this.markers:[...this.markers].reverse();for(const h of u)if(l(h.time)&&((f=h.callback)==null||f.call(h,a?1:-1),h.pause))return this.pauseAt(h.time);if(this.stopAt!==void 0&&l(this.stopAt))return this.pauseAt(this.stopAt),this.stopAt=void 0,!0}pauseAt(r){return this.pause(),this.time=si(this.options,this.totalDuration,r,this.repeatIndex)[1],!0}watch(){const r=this.group;r.finished.then(()=>{if(r!==this.group||this.isDone)return;this.isDone=!0;const{onComplete:s,onReverseComplete:a}=this.options,l=this.speed<0&&a||s,u=this.resolveFinished;l==null||l(),u()})}newFinished(){var a;this.isDone=!1,this.finished=new Promise(l=>{this.resolveFinished=l});const{scope:r}=this.options,s=(a=this.motionScope)==null?void 0:a.add(()=>{this.isKilled=!0,this.stop()});r==null||r.animations.push(this),this.finished.then(()=>{s==null||s(),r&&sa(r.animations,this)})}}function a2(n){return Array.isArray(n)&&n.some(r=>Array.isArray(r)||(r==null?void 0:r.sequence))}function l2(n={}){const{scope:r,reduceMotion:s,skipAnimations:a}=n;function l(u,f,h){var w,b;const g=(w=Cn.current)==null?void 0:w.transition,v={};s!==void 0&&(v.reduceMotion=s),a!==void 0&&(v.skipAnimations=a);let y;if(a2(u)){const M={...v,...f,scope:r};g&&(M.defaultTransition={...g,...M.defaultTransition}),M.reduceMotion=(f==null?void 0:f.reduceMotion)??((b=M.defaultTransition)==null?void 0:b.reduceMotion)??s,y=new vi(u,M)}else{const{onComplete:M,...C}=h||{},T={...v,...g,...C},{onUpdate:E}=C,G=typeof u=="number"||typeof u=="string"&&(typeof f=="string"||Array.isArray(f))?[E||(()=>{}),Array.isArray(f)?f:[u,f],{...T,onUpdate:void 0}]:[u,f,T];y=new vi([G],{...v,onComplete:M,scope:r},Kg(u,f,T,r))}return y}return l}const Zc=Object.assign(l2(),{addEffect:Qx,removeEffect:fg}),Ve=jk,Rr=(...n)=>n.filter(Boolean).join(" "),zn=[.16,1,.3,1],oi={delays:{nav:0,first:.1,last:.25,portrait:.4,book:.6,pad:.7,intro:.8,socials:1.15},letterStagger:.055,depth:{portrait:14,first:6,last:9},letter:{perCharacter:.075,pauseAfterPunctuation:.36,beforeSeal:1.4,press:.8,sealHold:4.8},bookTilt:14,bookOpen:34,bookCycle:3,spotlight:{radius:145,readyAfter:2.1},cursor:{dot:10,ring:44,disc:72,readLabel:"Click"}},c2={drawAt:.1,drawDuration:.75,floodAt:.7,floodDuration:.65,openAt:1.4,openDuration:.85,fontTimeout:1.2},Yo={finePointer:"(hover: hover) and (pointer: fine)",composition:"(min-width: 1024px) and (min-aspect-ratio: 5/4)",reducedMotion:"(prefers-reduced-motion: reduce)"},u2={eyebrow:"",greeting:"",stamp:"",postmark:"",seal:"",sealing:"",messages:[],counter:""},Yg=S.createContext(null),nn=()=>{const n=S.useContext(Yg);if(!n)throw new Error("Elias parts must render inside <Elias>");return n},Bn=()=>{const{REDUCED:n}=nn(),r=qk();return n??r},Xg=S.createContext(!0),Lr=()=>S.useContext(Xg),Qg=S.createContext(!0),Zg=()=>S.useContext(Qg),Xo=n=>{const r=S.useCallback(s=>{const a=window.matchMedia(n);return a.addEventListener("change",s),()=>a.removeEventListener("change",s)},[n]);return S.useSyncExternalStore(r,()=>window.matchMedia(n).matches,()=>!1)},kt=(n,r,s=1)=>n?{duration:0}:{delay:r,duration:s,ease:zn},d2=n=>d.jsxs("svg",{width:"0",height:"0","aria-hidden":!0,focusable:"false",className:"absolute",...n,children:[d.jsxs("filter",{id:"ea-ink-duotone",colorInterpolationFilters:"sRGB",children:[d.jsx("feColorMatrix",{type:"matrix",values:"0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0 0 0 1 0"}),d.jsxs("feComponentTransfer",{children:[d.jsx("feFuncR",{type:"table",tableValues:"0.090 0.25 0.110 0.965"}),d.jsx("feFuncG",{type:"table",tableValues:"0.078 0.215 0.878 0.957"}),d.jsx("feFuncB",{type:"table",tableValues:"0.071 0.195 0.231 0.941"})]})]}),d.jsxs("filter",{id:"ea-ink-outline",children:[d.jsx("feMorphology",{in:"SourceAlpha",operator:"erode",radius:"2",result:"inside"}),d.jsx("feComposite",{in:"SourceGraphic",in2:"inside",operator:"out"})]})]}),f2=n=>{const r=Array.from({length:20},(s,a)=>({x:20+a%5*15,y:84+Math.floor(a/5)*11,marked:a===12}));return d.jsxs("svg",{viewBox:"0 0 100 139",preserveAspectRatio:"xMidYMid slice","aria-hidden":!0,...n,children:[d.jsx("rect",{width:"100",height:"139",fill:"#d3e6f1"}),r.map(s=>d.jsx("circle",{cx:s.x,cy:s.y,r:s.marked?5:3.4,fill:s.marked?"#4ef568":"#a3c8de"},`${s.x}-${s.y}`))]})},p2=n=>d.jsxs("svg",{viewBox:"0 0 100 139",preserveAspectRatio:"xMidYMid slice","aria-hidden":!0,...n,children:[d.jsx("rect",{width:"100",height:"139",fill:"#d3e3d2"}),d.jsx("circle",{cx:"70",cy:"86",r:"30",fill:"#e6efdf"}),d.jsx("circle",{cx:"70",cy:"86",r:"14",fill:"#f6efd9"}),d.jsx("rect",{x:"12",y:"112",width:"56",height:"10",rx:"1.5",fill:"#8fb59a"}),d.jsx("rect",{x:"18",y:"102",width:"46",height:"10",rx:"1.5",fill:"#a9c8b1"}),d.jsx("rect",{x:"14",y:"92",width:"40",height:"10",rx:"1.5",fill:"#f2e9d6"}),d.jsx("rect",{x:"0",y:"122",width:"100",height:"17",fill:"#bcd4bd"})]}),h2=n=>d.jsxs("svg",{viewBox:"0 0 100 139",preserveAspectRatio:"xMidYMid slice","aria-hidden":!0,...n,children:[d.jsx("rect",{width:"100",height:"139",fill:"#e2daf0"}),d.jsx("circle",{cx:"84",cy:"30",r:"7",fill:"#f6f1fb"}),d.jsx("path",{d:"M92 139c-10-14-34-14-30-28s24-12 14-26-46-6-50-18",fill:"none",stroke:"#b4a6d8",strokeWidth:"8",strokeLinecap:"round"}),d.jsxs("g",{fill:"#f6f1fb",children:[d.jsx("circle",{cx:"79",cy:"128",r:"1.6"}),d.jsx("circle",{cx:"65",cy:"116",r:"1.6"}),d.jsx("circle",{cx:"73",cy:"100",r:"1.6"}),d.jsx("circle",{cx:"60",cy:"88",r:"1.6"}),d.jsx("circle",{cx:"42",cy:"82",r:"1.6"})]})]}),m2=n=>d.jsxs("svg",{viewBox:"0 0 100 139",preserveAspectRatio:"xMidYMid slice","aria-hidden":!0,...n,children:[d.jsx("rect",{width:"100",height:"139",fill:"#dcf7e1"}),d.jsx("circle",{cx:"50",cy:"96",r:"38",fill:"#eafbeb"}),d.jsx("path",{d:"M20 96a30 30 0 0 1 60 0Z",fill:"#1ce03b"}),d.jsx("rect",{y:"96",width:"100",height:"43",fill:"#c5eccb"}),d.jsx("rect",{x:"14",y:"104",width:"72",height:"2.4",rx:"1.2",fill:"#9ed8a7"}),d.jsx("rect",{x:"24",y:"112",width:"52",height:"2.4",rx:"1.2",fill:"#9ed8a7"}),d.jsx("rect",{x:"34",y:"120",width:"32",height:"2.4",rx:"1.2",fill:"#9ed8a7"})]}),g2=({label:n,icon:r="right",href:s,disabled:a=!1,onClick:l,className:u})=>{const f=r==="up-right"?Ac:nm,h=Rr("ea-cta",r==="up-right"&&"ea-cta-diagonal",u),g=d.jsxs(d.Fragment,{children:[d.jsx("span",{className:"ea-cta-label",children:n}),d.jsxs("span",{"aria-hidden":!0,className:"ea-cta-mark",children:[d.jsx(f,{className:"ea-cta-arrow ea-cta-arrow-out",strokeWidth:2}),d.jsx(f,{className:"ea-cta-arrow ea-cta-arrow-in",strokeWidth:2})]})]});return s?d.jsx("a",{href:s,className:h,onClick:l,children:g}):d.jsx("button",{type:"button",className:h,disabled:a,onClick:l,children:g})},v2=(n,r)=>{const s=document.createElement("canvas").getContext("2d");if(!s)return[];const a=getComputedStyle(n),l=a.textTransform==="uppercase"?r.toUpperCase():r;s.font=`${a.fontWeight} 100px ${a.fontFamily}`;const u=f=>s.measureText(f).width;return[...l].map((f,h)=>{const g=l[h+1];return g?(u(f+g)-u(f)-u(g))/100:0})},Ph=({text:n,delay:r,from:s,reverse:a=!1,decorateO:l=!1})=>{const{MOTION:u}=nn(),[f,h]=S.useState([]),g=S.useRef(null),v=Bn(),y=Lr(),w=[...n],b=s==="below"?"105%":"-105%";return S.useEffect(()=>{let M=!0;return document.fonts.ready.then(()=>{M&&g.current&&h(v2(g.current,n))}),()=>{M=!1}},[n]),d.jsx("span",{ref:g,"aria-hidden":!0,className:"inline-block whitespace-nowrap",children:w.map((M,C)=>{const T=a?w.length-1-C:C,E=l&&M.toUpperCase()==="O";return d.jsx("span",{className:Rr("ea-letter-mask inline-block",E&&"rivo-o-mask"),style:f[C]?{marginRight:`${f[C]}em`}:void 0,children:d.jsxs(Ve.span,{className:Rr("inline-block",E&&"relative"),initial:{transform:`translateY(${b})`},animate:y?{transform:"translateY(0%)"}:void 0,transition:kt(v,r+T*u.letterStagger,1.05),children:[M,E&&d.jsxs("span",{"aria-hidden":!0,className:"rivo-o-face",children:[d.jsx("span",{className:"rivo-o-inner-tint"}),d.jsx("img",{src:"/eyebrow.png",alt:"",className:"rivo-o-eyebrow"}),d.jsx("img",{src:"/glass.png",alt:"",className:"rivo-o-glass"}),d.jsx("img",{src:"/smile.png",alt:"",className:"rivo-o-smile"}),d.jsx("img",{src:encodeURI("/Three Black Burst Accent Rays.png"),alt:"",className:"rivo-o-rays"})]})]})},`${M}-${C}`)})})},Lh={stiffness:420,damping:34,mass:.5},y2=n=>n instanceof Element?n.closest(".ea-book-frame")?"read":n.closest("a, button")?"link":"dot":"dot",x2=()=>{const[n,r]=S.useState("dot"),s=S.useRef(null),a=S.useRef("dot"),l=Rt(-100),u=Rt(-100),f=Rt(0),h=jn(l,Lh),g=jn(u,Lh),{MOTION:v}=nn(),{dot:y,ring:w,disc:b,readLabel:M}=v.cursor;return S.useEffect(()=>{var G;const C=(G=s.current)==null?void 0:G.parentElement;if(!C)return;const T=K=>{const _=C.getBoundingClientRect(),q=y2(K.target);l.set(K.clientX-_.left),u.set(K.clientY-_.top),f.set(1),q!==a.current&&(a.current=q,r(q))},E=()=>f.set(0);return C.addEventListener("pointermove",T,{passive:!0}),C.addEventListener("pointerleave",E),()=>{C.removeEventListener("pointermove",T),C.removeEventListener("pointerleave",E)}},[l,u,f]),d.jsxs("div",{ref:s,"aria-hidden":!0,className:"pointer-events-none absolute inset-0 z-[60] overflow-hidden",children:[d.jsxs(Ve.div,{className:"absolute top-0 left-0",style:{x:h,y:g,opacity:f},children:[d.jsx(Ve.div,{className:"border-ea-accent absolute rounded-full border-[1.5px]",style:{width:w,height:w,left:-w/2,top:-w/2},initial:{transform:"scale(0.2)",opacity:0},animate:n==="link"?{transform:"scale(1)",opacity:1}:{transform:"scale(0.2)",opacity:0},transition:{duration:.35,ease:zn}}),d.jsx(Ve.div,{className:"bg-ea-accent text-ea-ink absolute grid place-items-center rounded-full text-[11px] font-medium tracking-[0.18em] uppercase",style:{width:b,height:b,left:-b/2,top:-b/2},initial:{transform:"scale(0)",opacity:0},animate:n==="read"?{transform:"scale(1)",opacity:1}:{transform:"scale(0)",opacity:0},transition:{duration:.4,ease:zn},children:M})]}),d.jsx(Ve.div,{className:"absolute top-0 left-0",style:{x:l,y:u,opacity:f},children:d.jsx(Ve.div,{className:"bg-ea-accent ring-ea-page absolute rounded-full ring-2",style:{width:y,height:y,left:-y/2,top:-y/2},animate:{transform:n==="dot"?"scale(1)":n==="link"?"scale(0.5)":"scale(0)"},transition:{duration:.3,ease:zn}})})]})},Oh=[.76,0,.24,1],yc={fromRadius:70,toRadius:760},w2=({onOpen:n})=>{const{INTRO:r,NAME:s,SPLASH:a}=nn(),[l,u]=S.useState(!1),[f,h]=S.useState(!1),g=S.useRef(!1),v=S.useId(),y=Rt(0),w=$t(y,T=>T-1),b=Ko`radial-gradient(circle ${y}px at 50% 50%, transparent ${w}px, #000 ${y}px)`,M=S.useId(),C=S.useCallback(()=>{if(g.current)return;g.current=!0,n();const T=Math.hypot(window.innerWidth,window.innerHeight)/2+24;Zc(y,T,{duration:a.openDuration,ease:Oh}).then(()=>h(!0))},[y,n]);return S.useEffect(()=>{let T=!0;const E=new Promise(G=>window.setTimeout(G,a.fontTimeout*1e3));return Promise.race([document.fonts.ready,E]).then(()=>{T&&u(!0)}),()=>{T=!1}},[]),S.useEffect(()=>{if(!l)return;const T=window.setTimeout(C,a.openAt*1e3);return()=>window.clearTimeout(T)},[l,C]),S.useEffect(()=>{if(f)return;const T=document.documentElement,E=T.style.overflow;return T.style.overflow="hidden",window.addEventListener("keydown",C),()=>{T.style.overflow=E,window.removeEventListener("keydown",C)}},[f,C]),f?null:d.jsxs(Ve.div,{"aria-hidden":!0,className:"ea-splash bg-ea-ink fixed top-0 left-0 z-50 flex h-svh w-full flex-col",style:{maskImage:b,WebkitMaskImage:b},onPointerDown:C,children:[d.jsx("div",{className:"ea-wrap flex h-19 shrink-0 items-center",children:d.jsx(Ve.p,{className:"text-ea-page/70 flex gap-[0.6em] text-[11px] font-medium tracking-[0.2em] uppercase",initial:{opacity:0},animate:l?{opacity:1}:void 0,transition:{delay:.2,duration:.8},children:r.roles.map((T,E)=>d.jsxs(S.Fragment,{children:[E>0&&d.jsx("span",{className:"text-ea-accent",children:"/"}),d.jsx("span",{children:T})]},T))})}),d.jsx("div",{className:"pointer-events-none absolute inset-0 flex items-center justify-center",children:d.jsxs("svg",{viewBox:"0 23 1000 414",className:"ea-splash-name font-ea-display font-black",children:[d.jsxs("defs",{children:[d.jsx("clipPath",{id:M,children:d.jsx(Ve.rect,{x:0,y:0,width:1e3,height:440,style:{originX:0},initial:{scaleX:0},animate:l?{scaleX:1}:void 0,transition:{delay:a.drawAt,duration:a.drawDuration,ease:zn}})}),d.jsx("clipPath",{id:v,children:d.jsx(Ve.circle,{cx:0,cy:230,r:yc.fromRadius,initial:{x:-260,scale:1},animate:l?{x:500,scale:yc.toRadius/yc.fromRadius}:void 0,transition:{delay:a.floodAt,duration:a.floodDuration,ease:Oh}})})]}),d.jsxs("g",{clipPath:`url(#${M})`,filter:"url(#ea-ink-outline)",textAnchor:"middle",children:[d.jsx("text",{x:500,y:255,fontSize:300,letterSpacing:"0.02em",fill:"var(--color-ea-accent)",children:s.first.toUpperCase()}),d.jsx("text",{x:500,y:424,fontSize:196,letterSpacing:"0.02em",fill:"var(--color-ea-page)",children:s.last.toUpperCase()})]}),d.jsxs("g",{clipPath:`url(#${v})`,textAnchor:"middle",children:[d.jsx("text",{x:500,y:255,fontSize:300,letterSpacing:"0.02em",fill:"var(--color-ea-accent)",children:s.first.toUpperCase()}),d.jsx("text",{x:500,y:424,fontSize:196,letterSpacing:"0.02em",fill:"var(--color-ea-page)",children:s.last.toUpperCase()})]})]})})]})},Dh=({label:n,href:r,active:s=!1,step:a})=>{const{MOTION:l}=nn(),u=Bn(),f=Lr();return d.jsx(Ve.li,{initial:{opacity:0,transform:"translateY(8px)"},animate:f?{opacity:1,transform:"translateY(0px)"}:void 0,transition:kt(u,l.delays.nav+.15+a*.08,.8),children:d.jsx("a",{href:r,"aria-current":s?"page":void 0,className:Rr("ea-nav-link inline-flex min-h-10 items-center gap-2 font-medium uppercase",s?"text-ea-accent":"text-ea-ink"),children:d.jsxs("span",{className:"ea-roll",children:[d.jsx("span",{children:n}),d.jsx("span",{"aria-hidden":!0,children:n})]})})})},k2=()=>{const{BRAND:n,MOTION:r,NAV_CTA:s,NAV_EXTRA:a,NAV_LINKS:l,NAV_STATUS:u}=nn(),f=Bn(),h=Lr(),{left:g,right:v}=l;return d.jsx("header",{className:"ea-wrap relative z-40",children:d.jsxs("nav",{"aria-label":"Main",className:"ea-nav",children:[d.jsx("a",{href:n.href,"aria-label":n.name,className:"ea-nav-logo font-ea-display text-ea-accent overflow-y-clip leading-none font-black tracking-[-0.045em] uppercase",children:d.jsx(Ve.span,{className:"block",initial:{transform:"translateY(105%)"},animate:h?{transform:"translateY(0%)"}:void 0,transition:kt(f,r.delays.nav,.9),children:n.logoSrc?d.jsx("img",{src:n.logoSrc,alt:n.name,className:"block h-9 w-auto max-w-[140px] rounded-lg object-contain",onError:y=>{const w=y.currentTarget;w.dataset.fallbackApplied||!n.fallbackLogoSrc||(w.dataset.fallbackApplied="true",w.src=n.fallbackLogoSrc)}}):n.name})}),d.jsxs(Ve.p,{className:"ea-nav-status",initial:{opacity:0},animate:h?{opacity:1}:void 0,transition:kt(f,r.delays.nav+.5,.8),children:[d.jsx("span",{"aria-hidden":!0,className:"ea-nav-status-dot"}),u.label,d.jsx("span",{"aria-hidden":!0,className:"text-ea-accent",children:"·"}),d.jsx("span",{className:"text-ea-ink",children:u.detail})]}),d.jsx("ul",{className:"ea-nav-left",children:g.map((y,w)=>d.jsx(Dh,{...y,step:g.length-1-w},w))}),d.jsx("ul",{className:"ea-nav-right",children:v.map((y,w)=>d.jsx(Dh,{...y,step:w},w))}),d.jsxs(Ve.div,{className:"ea-nav-cta",initial:{opacity:0,transform:"translateY(8px)"},animate:h?{opacity:1,transform:"translateY(0px)"}:void 0,transition:kt(f,r.delays.nav+.15+v.length*.08,.8),children:[a,s&&d.jsx(g2,{label:s.label,href:s.href,onClick:s.onClick,icon:"up-right"})]})]})})},Bo={hidden:{opacity:0,transform:"translateY(0.45em)",clipPath:"inset(0% 0% 100% 0%)"},shown:{opacity:1,transform:"translateY(0em)",clipPath:"inset(-20% -5% -35% -5%)"}},b2=()=>{const{INTRO:n,MOTION:r}=nn(),s=Bn(),a=Lr(),l=r.delays.intro;return d.jsxs("div",{className:"ea-intro",children:[d.jsx(Ve.p,{className:"ea-intro-roles text-ea-ink font-medium uppercase",initial:Bo.hidden,animate:a?Bo.shown:void 0,transition:kt(s,l,.9),children:n.roles.map((u,f)=>d.jsxs(S.Fragment,{children:[f>0&&d.jsx("span",{"aria-hidden":!0,className:"text-ea-accent",children:"/"}),d.jsx("span",{children:u})]},f))}),d.jsx("p",{className:"ea-intro-headline text-ea-ink font-medium",children:n.headline.map((u,f)=>d.jsx(Ve.span,{className:"block",initial:Bo.hidden,animate:a?Bo.shown:void 0,transition:kt(s,l+.1+f*.09,1),children:u},f))}),d.jsx(Ve.hr,{className:"ea-intro-rule bg-ea-accent origin-left border-0",initial:{transform:"scaleX(0)"},animate:a?{transform:"scaleX(1)"}:void 0,transition:kt(s,l+.45,.9)}),d.jsx(Ve.p,{className:"ea-intro-description text-ea-muted font-light",initial:{opacity:0,transform:"translateY(10px)"},animate:a?{opacity:1,transform:"translateY(0px)"}:void 0,transition:kt(s,l+.55,.9),children:n.description})]})},S2=()=>{const{MOTION:n,SOCIAL_LINKS:r,SOCIAL_CONTENT:s}=nn(),a=Bn(),l=Lr(),u=f=>kt(a,n.delays.socials+f*.07,.8);return s?d.jsx(Ve.div,{className:"ea-socials",initial:{opacity:0,transform:"translateY(8px)"},animate:l?{opacity:1,transform:"translateY(0px)"}:void 0,transition:u(0),children:s}):d.jsx("ul",{"aria-label":"Social links",className:"ea-socials text-ea-ink flex items-center gap-2.5 text-[14px] lg:gap-2 lg:text-[13px]",children:r.map((f,h)=>d.jsxs(S.Fragment,{children:[h>0&&d.jsx(Ve.li,{"aria-hidden":!0,className:"text-ea-accent",initial:{opacity:0},animate:l?{opacity:1}:void 0,transition:u(h*2-1),children:"/"}),d.jsx(Ve.li,{initial:{opacity:0,transform:"translateY(8px)"},animate:l?{opacity:1,transform:"translateY(0px)"}:void 0,transition:u(h*2),children:d.jsx("a",{href:f.href,target:"_blank",rel:"noreferrer",className:"ea-link inline-flex min-h-10 items-center",children:f.label})})]},f.label))})},Vh=()=>{const n=new Date;return n.setDate(n.getDate()+1),n.toLocaleDateString("en-US",{month:"short",day:"numeric"})},Fh=n=>String(n).padStart(2,"0"),C2=({date:n})=>{const{LETTER:r}=nn(),s=Bn(),a=(l,u)=>s?{duration:0}:{delay:l,duration:u,ease:zn};return d.jsxs("span",{"aria-hidden":!0,className:"ea-envelope",children:[d.jsx(Ve.span,{className:"ea-envelope-letter",initial:{transform:"translateY(-78%)"},animate:{transform:"translateY(6%)"},transition:a(.2,1.05)}),d.jsx("span",{className:"ea-envelope-side ea-envelope-left"}),d.jsx("span",{className:"ea-envelope-side ea-envelope-right"}),d.jsx("span",{className:"ea-envelope-bottom"}),d.jsx(Ve.span,{className:"ea-envelope-flap",initial:{transform:"rotateX(180deg)",opacity:0},animate:{transform:"rotateX(0deg)",opacity:1},transition:a(1.2,.95),children:d.jsx("span",{className:"ea-envelope-flap-shape"})}),d.jsx(Ve.span,{className:"ea-wax-seal font-ea-display",initial:{transform:"scale(2.2)",opacity:0},animate:{transform:"scale(1)",opacity:1},transition:a(2.25,.55),children:r.seal}),d.jsxs(Ve.span,{className:"ea-postmark",initial:{transform:"scale(1.7) rotate(-34deg)",opacity:0},animate:{transform:"scale(1) rotate(-12deg)",opacity:1},transition:a(2.75,.55),children:[d.jsx("span",{children:r.postmark}),d.jsx("span",{className:"ea-postmark-date",children:n})]})]})},j2=()=>{var K,_;const{LETTER:n,MOTION:r}=nn(),[s,a]=S.useState(0),[l,u]=S.useState(0),[f,h]=S.useState("typing"),g=S.useRef({step:"",ms:0}),v=Bn(),y=Lr(),w=Zg(),b=r.letter,M=((K=n.greetings)==null?void 0:K[s])??n.greeting,C=n.messages[s],T=v?C:C.slice(0,l),E=T.length===C.length,G=v?{duration:0}:{duration:.75,ease:zn};return S.useEffect(()=>{if(!y||v||!w)return;let q,ie;if(f==="typing"&&l<C.length){const ae=C[l-1]??"";q=b.perCharacter+(/[,.]/.test(ae)?b.pauseAfterPunctuation:0),ie=()=>u(ge=>ge+1)}else f==="typing"?(q=b.beforeSeal,ie=()=>h("pressing")):f==="pressing"?(q=b.press,ie=()=>h("sealing")):(q=b.sealHold,ie=()=>{a(ae=>(ae+1)%n.messages.length),u(0),h("typing")});const X=`${s}:${f}:${l}`,D=g.current.step===X?g.current.ms:0,O=performance.now()-D,te=window.setTimeout(ie,Math.max(0,q*1e3-D));return()=>{g.current={step:X,ms:performance.now()-O},window.clearTimeout(te)}},[y,v,w,s,f,l,C,b]),d.jsxs(Ve.section,{"aria-label":n.eyebrow,className:"ea-pad",initial:{clipPath:"inset(0% 0% 0% 100%)"},animate:y?{clipPath:"inset(-10% -10% 0% -10%)"}:void 0,transition:kt(v,r.delays.pad,1.15),children:[d.jsx("p",{className:"sr-only",children:`${M} ${n.messages[0]}`}),d.jsx("div",{"aria-hidden":!0,className:"ea-pad-inner",children:d.jsx(zg,{mode:"wait",initial:!1,children:f!=="sealing"?d.jsxs(Ve.div,{className:"ea-letter-sheet",initial:{opacity:0,transform:"translateY(28px) rotate(-1.4deg)"},animate:{opacity:1,transform:"translateY(0px) rotate(-1.4deg)"},exit:{opacity:0,transform:"translateY(40px) scale(0.94) rotate(-1.4deg)"},transition:G,children:[d.jsx("p",{className:"ea-letter-eyebrow",children:n.eyebrow}),d.jsx("span",{className:Rr("ea-letter-stamp",E&&"is-ready",f==="pressing"&&"is-pressed"),children:n.stamp}),d.jsx("p",{className:"ea-letter-greeting",children:M}),d.jsxs("p",{className:"ea-letter-field ea-letter-read",children:[T,f==="typing"&&!v&&d.jsx("span",{className:"ea-letter-caret"})]}),((_=n.attachments)==null?void 0:_[s])&&n.attachments[s].length>0&&d.jsx("div",{className:"ea-letter-photos",children:n.attachments[s].map((q,ie)=>d.jsx("span",{className:"ea-letter-photo-frame",style:{transform:`rotate(${ie===0?-2.5:ie===1?1.8:-1.2}deg)`},children:d.jsx("img",{src:encodeURI(q.src),alt:q.alt,className:"ea-letter-photo-img"})},q.src))}),d.jsxs("p",{className:"ea-letter-meta",children:[n.counter," ",Fh(s+1)," / ",Fh(n.messages.length)]})]},`sheet-${s}`):d.jsxs(Ve.div,{className:"ea-letter-envelope-view",initial:{opacity:0},animate:{opacity:1},exit:{opacity:0,x:"70%",rotate:8},transition:v?{duration:0}:{duration:.9,ease:[.6,0,.35,1]},children:[d.jsxs("p",{className:"ea-letter-eyebrow",children:[n.sealing," · ",Vh()]}),d.jsx(C2,{date:Vh()})]},`envelope-${s}`)})})]})},E2={sunrise:m2,lamp:p2,path:h2,days:f2},xc={stiffness:160,damping:20,mass:.7},A2={stiffness:90,damping:17,mass:.9},zh={rotateY:-24,rotateX:6},T2=()=>{const{BOOK_CARD:n,BOOKS:r,MOTION:s,NAME:a}=nn(),[l,u]=S.useState(0),[f,h]=S.useState(!1),[g,v]=S.useState(!1),[y,w]=S.useState(!1),b=S.useRef(null),M=S.useRef(null),C=Bn(),T=Lr(),E=Zg(),G=Xo(Yo.finePointer),K=Rt(0),_=Rt(0),q=Rt(0),ie=Rt(0),X=jn(K,xc),D=jn(_,xc),O=jn(q,xc),te=jn(ie,A2),ae=$t([X,te],([U,Q])=>(zh.rotateY+U*s.bookTilt)*(1-Q)+U*3*Q),ge=$t([D,te],([U,Q])=>(zh.rotateX-U*s.bookTilt*.5)*(1-Q)-U*2*Q),pe=$t(te,U=>`${U*50}%`),he=$t(te,U=>1+U*.2),fe=$t(te,U=>1+U*1.1),Ie=$t([O,te],([U,Q])=>-Math.max(U*s.bookOpen,Q*178)),Te=G&&!C,{delays:ue}=s,H=r[l],Y=E2[H.art],R={rotateY:ae,rotateX:ge,x:pe,scale:he,"--ea-cover":H.colors.cover,"--ea-cover-type":H.colors.type,"--ea-spine":H.colors.spine},x=()=>{h(!1),ie.set(0)};S.useEffect(()=>{if(!f)return;const U=Q=>{Q.key==="Escape"&&x()};return window.addEventListener("keydown",U),()=>window.removeEventListener("keydown",U)}),S.useEffect(()=>()=>{b.current&&window.clearTimeout(b.current)},[]);const A=()=>{if(q.set(0),H.showcase){v(!0),u(U=>(U+1)%r.length);return}if(!f){h(!0),C&&te.jump(1),ie.set(1);return}x(),C&&te.jump(0),b.current=window.setTimeout(()=>{v(!0),u(U=>(U+1)%r.length)},C?0:650)};S.useEffect(()=>{var I;if(!T||y||f||C||!E)return;const U=((I=M.current)==null?void 0:I.index)===l?M.current.ms:0,Q=performance.now()-U,F=window.setTimeout(()=>{v(!0),u(J=>(J+1)%r.length)},Math.max(0,s.bookCycle*1e3-U));return()=>{M.current={index:l,ms:performance.now()-Q},window.clearTimeout(F)}},[T,y,f,C,E,l]),S.useEffect(()=>{M.current=null},[y,f]);const B=()=>{w(!0),Te&&!f&&q.set(1)},W=U=>{if(!Te)return;const Q=U.currentTarget.getBoundingClientRect();K.set((U.clientX-Q.left)/Q.width*2-1),_.set((U.clientY-Q.top)/Q.height*2-1)},Z=()=>{w(!1),K.set(0),_.set(0),q.set(0)};return d.jsxs("figure",{className:"ea-book",children:[d.jsx(Ve.button,{type:"button","aria-expanded":f,"aria-label":`${f?n.close:n.open} ${H.title}`,className:"ea-book-frame block w-full overflow-hidden",initial:{clipPath:"inset(0% 0% 100% 0%)"},animate:T?{clipPath:"inset(0% 0% 0% 0%)"}:void 0,transition:kt(C,ue.book,1.05),onPointerEnter:B,onPointerMove:W,onPointerLeave:Z,onClick:A,children:d.jsxs("span",{"aria-hidden":!0,className:"ea-book-stage",children:[!H.showcase&&d.jsx(Ve.span,{className:"ea-book-shadow",style:{scaleX:fe}}),d.jsx(zg,{initial:!1,children:d.jsx(Ve.span,{className:"ea-book-slot",initial:{transform:"translateX(100%)"},animate:{transform:"translateX(0%)"},exit:{transform:"translateX(-100%)"},transition:C?{duration:0}:{duration:.9,ease:[.65,0,.35,1]},children:H.showcase&&H.coverImage?d.jsx("span",{className:"rivo-hero-showcase-box",style:{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",padding:"12px",borderRadius:"10px",background:H.colors.cover||"#ffffff",overflow:"hidden"},children:d.jsx("img",{src:encodeURI(H.coverImage),alt:H.title,style:{maxWidth:"100%",maxHeight:"100%",width:"auto",height:"auto",objectFit:"contain",display:"block",filter:"drop-shadow(0 8px 16px rgba(15, 20, 16, 0.14))"}})}):d.jsxs(Ve.span,{className:"ea-book-3d",style:R,initial:g?!1:{y:"18%",opacity:0},animate:T?{y:"0%",opacity:1}:void 0,transition:kt(C,ue.book+.35,1.1),children:[d.jsx("span",{className:"ea-book-back"}),d.jsx("span",{className:"ea-book-edge"}),d.jsx("span",{className:"ea-book-spine",children:d.jsx("span",{children:H.title})}),d.jsxs("span",{className:"ea-book-page",children:[d.jsx("span",{className:"ea-book-page-text",children:H.text}),d.jsx("span",{className:"ea-book-folio",children:n.folio})]}),d.jsx("span",{className:"ea-book-hinge",children:d.jsxs(Ve.span,{className:"ea-book-cover",style:{rotateY:Ie},children:[d.jsxs("span",{className:"ea-book-cover-front",children:[H.coverImage?d.jsx("img",{src:H.coverImage,alt:"",className:"ea-book-art object-cover"}):d.jsx(Y,{className:"ea-book-art"}),d.jsx("span",{className:"ea-book-title font-ea-display",children:H.coverLines.map(U=>d.jsx("span",{className:"block",children:U},U))}),!H.coverImage&&d.jsx("span",{className:"ea-book-byline",children:d.jsx("span",{children:`${a.first} ${a.last}`.trim()})})]}),d.jsxs("span",{className:"ea-book-cover-inside",children:[d.jsx("span",{className:"ea-book-page-chapter",children:H.chapter}),d.jsx("span",{className:"ea-book-inside-title font-ea-display",children:H.chapterTitle})]})]})})]})},l)})]})}),d.jsx("p",{className:"sr-only","aria-live":"polite",children:f?`${H.title}. ${H.chapter}: ${H.chapterTitle}. ${H.text}`:""}),d.jsxs("figcaption",{className:"ea-book-caption flex items-center gap-3",children:[d.jsx(Ve.span,{className:"ea-book-label text-ea-ink mr-auto text-[15px] font-medium whitespace-nowrap",initial:{opacity:0,transform:"translateX(-12px)"},animate:T?{opacity:1,transform:"translateX(0px)"}:void 0,transition:kt(C,ue.book+.45,.8),children:d.jsx(Ve.span,{className:"block",initial:{opacity:0,transform:"translateY(6px)"},animate:{opacity:1,transform:"translateY(0px)"},children:H.label},l)}),d.jsx(Ve.span,{className:"ea-book-topics text-ea-muted text-[13px] whitespace-nowrap",initial:{opacity:0},animate:T?{opacity:1}:void 0,transition:kt(C,ue.book+.6,.8),children:d.jsx(Ve.span,{className:"block",initial:{opacity:0,transform:"translateY(6px)"},animate:{opacity:1,transform:"translateY(0px)"},children:H.topics.map((U,Q)=>d.jsxs(S.Fragment,{children:[Q>0&&d.jsx("span",{"aria-hidden":!0,className:"text-ea-accent",children:" / "}),U]},U))},l)}),d.jsx(Ve.a,{href:n.href,"aria-label":`Read about ${H.title}`,className:"ea-book-arrow relative shrink-0 rounded-full after:absolute after:-inset-2",initial:{transform:"scale(0) rotate(-90deg)"},animate:T?{transform:"scale(1) rotate(0deg)"}:void 0,transition:kt(C,ue.book+.7,.7),children:d.jsxs("span",{className:"ea-cta-mark ea-cta-diagonal",children:[d.jsx(Ac,{"aria-hidden":!0,className:"ea-cta-arrow ea-cta-arrow-out",strokeWidth:2}),d.jsx(Ac,{"aria-hidden":!0,className:"ea-cta-arrow ea-cta-arrow-in",strokeWidth:2})]})})]})]})},_h={stiffness:50,damping:18,mass:.9},Bh={stiffness:380,damping:36,mass:.6},N2=()=>{const{BOOKS:n,DECORATE_O:r,IMAGES:s,LETTER:a,MOTION:l,NAME:u,PAD_CONTENT:f,REDUCED:h}=nn(),[g,v]=S.useState(!1),[y,w]=S.useState(!1),[b,M]=S.useState(!0),C=S.useRef(null),T=S.useRef(null),E=S.useRef(!1),G=Bn(),K=Xo(Yo.finePointer),_=Xo(Yo.composition),q=Xo(Yo.reducedMotion),ie=h??q,X=Rt(0),D=Rt(0),O=jn(X,_h),te=jn(D,_h),ae=$t(O,ne=>ne*-l.depth.first),ge=$t(te,ne=>ne*-l.depth.first*.4),pe=$t(O,ne=>ne*-l.depth.last),he=$t(te,ne=>ne*-l.depth.last*.3),fe=$t(O,ne=>ne*l.depth.portrait),Ie=Rt(0),Te=Rt(0),ue=Rt(0),H=jn(Ie,Bh),Y=jn(Te,Bh),R=Ko`${H}px`,x=Ko`${Y}px`,A=Ko`${ue}px`,{delays:B,spotlight:W}=l,Z=K&&!G,U=Z&&_&&y,Q=g||ie,F=K&&!ie,I={"--ea-spot-x":R,"--ea-spot-y":x,"--ea-spot-r":A};S.useEffect(()=>{if(!Q)return;const ne=window.setTimeout(()=>w(!0),W.readyAfter*1e3);return()=>window.clearTimeout(ne)},[Q,W.readyAfter]),S.useEffect(()=>{const ne=C.current;if(!ne)return;let ve=!0;const Pe=()=>M(ve&&!document.hidden),Ne=new IntersectionObserver(([_e])=>{ve=_e.isIntersecting,Pe()});return Ne.observe(ne),document.addEventListener("visibilitychange",Pe),()=>{Ne.disconnect(),document.removeEventListener("visibilitychange",Pe)}},[]);const J=S.useCallback(()=>v(!0),[]),de=ne=>{if(!Z||(X.set(ne.clientX/window.innerWidth*2-1),D.set(ne.clientY/window.innerHeight*2-1),!U||!T.current))return;const ve=T.current.getBoundingClientRect(),Pe=ne.clientX-ve.left,Ne=ne.clientY-ve.top;E.current||(E.current=!0,ue.get()<1&&(H.jump(Pe),Y.jump(Ne)),Zc(ue,W.radius,{duration:.6,ease:zn})),Ie.set(Pe),Te.set(Ne)},re=()=>{X.set(0),D.set(0),E.current=!1,Zc(ue,0,{duration:.45,ease:zn})};return d.jsxs("section",{ref:C,id:"top","aria-label":`${u.first} ${u.last}`,className:Rr("ea-hero bg-ea-page text-ea-ink font-ea-sans relative",F&&"ea-has-cursor"),onPointerMove:de,onPointerLeave:re,children:[d.jsx(d2,{}),F&&d.jsx(x2,{}),!ie&&d.jsx(w2,{onOpen:J}),d.jsxs(Xg.Provider,{value:Q,children:[d.jsx(k2,{}),d.jsx("div",{className:"ea-wrap ea-stage",children:d.jsxs(Ve.div,{ref:T,className:"ea-canvas",style:I,children:[d.jsxs("div",{className:"ea-figure",children:[d.jsx("div",{className:"ea-layer ea-layer-name ea-layer-base",children:d.jsxs("h1",{className:"ea-name font-ea-display font-black uppercase",children:[d.jsx("span",{className:"sr-only",children:`${u.first} ${u.last}`}),d.jsx(Ve.span,{className:"ea-name-first text-ea-accent",style:{x:ae,y:ge},children:d.jsx(Ph,{text:u.first,delay:B.first,from:"below",decorateO:r})}),d.jsx(Ve.span,{className:"ea-name-last text-ea-ink",style:{x:pe,y:he},children:d.jsx(Ph,{text:u.last,delay:B.last,from:"above",reverse:!0})})]})}),U&&d.jsx("div",{"aria-hidden":!0,className:"ea-layer ea-layer-name ea-layer-ink",children:d.jsxs("div",{className:"ea-name font-ea-display font-black uppercase",children:[d.jsx(Ve.span,{className:"ea-name-first ea-ink-first",style:{x:ae,y:ge},children:u.first}),d.jsx(Ve.span,{className:"ea-name-last ea-ink-last",style:{x:pe,y:he},children:u.last})]})}),d.jsx("div",{className:"ea-layer ea-layer-portrait ea-layer-base",children:s.portrait&&d.jsx(Ve.img,{src:s.portrait.src,alt:s.portrait.alt,width:s.portrait.width,height:s.portrait.height,fetchPriority:"high",decoding:"async",className:"ea-portrait origin-bottom",style:{x:fe},initial:{clipPath:"inset(100% 0% 0% 0%)",scale:1.06},animate:Q?{clipPath:"inset(0% 0% 0% 0%)",scale:1}:void 0,transition:kt(G,B.portrait,1.3)})}),U&&s.portrait&&d.jsx("div",{"aria-hidden":!0,className:"ea-layer ea-layer-portrait ea-layer-ink",children:d.jsx(Ve.img,{src:s.portrait.src,alt:"",width:s.portrait.width,height:s.portrait.height,decoding:"async",className:"ea-portrait ea-ink-portrait",style:{x:fe}})})]}),d.jsx(b2,{}),d.jsxs(Qg.Provider,{value:b,children:[f?d.jsx("div",{className:"ea-pad",children:d.jsx("div",{className:"ea-pad-inner",children:f})}):a.messages.length>0&&d.jsx(j2,{}),n.length>0&&d.jsx(T2,{})]}),d.jsx(S2,{})]})})]})]})},M2={width:"100%"},R2=`/* Theme tokens of the block (its @theme), scoped to the component */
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
`,I2=({brand:n={name:"",href:"#"},navLinks:r={left:[],right:[]},navCta:s,navExtra:a,navStatus:l={label:"",detail:""},name:u={first:"",last:""},decorateO:f=!1,intro:h={roles:[],headline:[],description:""},portrait:g,books:v=[],bookCard:y={href:"#",open:"Open",close:"Close and show the next book",folio:"1"},letter:w,padContent:b,socialLinks:M=[],socialContent:C,motion:T,splash:E,reducedMotion:G,className:K})=>{const _={BRAND:n,NAV_LINKS:r,NAV_CTA:s,NAV_EXTRA:a,NAV_STATUS:l,NAME:u,DECORATE_O:f,INTRO:h,IMAGES:{portrait:g},BOOKS:v,BOOK_CARD:y,LETTER:w??u2,PAD_CONTENT:b,SOCIAL_LINKS:M,SOCIAL_CONTENT:C,MOTION:{...oi,...T,delays:{...oi.delays,...T==null?void 0:T.delays},depth:{...oi.depth,...T==null?void 0:T.depth},letter:{...oi.letter,...T==null?void 0:T.letter},spotlight:{...oi.spotlight,...T==null?void 0:T.spotlight},cursor:{...oi.cursor,...T==null?void 0:T.cursor}},SPLASH:{...c2,...E},REDUCED:G};return d.jsx(Yg.Provider,{value:_,children:d.jsxs(tk,{features:Gk,children:[d.jsx("style",{children:R2}),d.jsx("main",{"data-slot":"elias",className:Rr("bg-ea-page",K),style:M2,children:d.jsx(N2,{})})]})})};function Gh({code:n}){switch(n){case"en":return d.jsxs("svg",{viewBox:"0 0 20 14",className:"h-[14px] w-[20px] shrink-0 rounded-[2px] ring-1 ring-black/10","aria-hidden":!0,children:[d.jsx("rect",{width:"20",height:"14",fill:"#012169"}),d.jsx("path",{d:"M0 0L20 14M20 0L0 14",stroke:"#ffffff",strokeWidth:"2.4"}),d.jsx("path",{d:"M0 0L20 14M20 0L0 14",stroke:"#C8102E",strokeWidth:"1.2"}),d.jsx("path",{d:"M10 0V14M0 7H20",stroke:"#ffffff",strokeWidth:"4"}),d.jsx("path",{d:"M10 0V14M0 7H20",stroke:"#C8102E",strokeWidth:"2.4"})]});case"ar":return d.jsxs("svg",{viewBox:"0 0 20 14",className:"h-[14px] w-[20px] shrink-0 rounded-[2px] ring-1 ring-black/10","aria-hidden":!0,children:[d.jsx("rect",{width:"20",height:"4.67",y:"0",fill:"#00732F"}),d.jsx("rect",{width:"20",height:"4.67",y:"4.67",fill:"#ffffff"}),d.jsx("rect",{width:"20",height:"4.66",y:"9.34",fill:"#000000"}),d.jsx("rect",{width:"5.5",height:"14",x:"0",y:"0",fill:"#FF0000"})]});case"zh":return d.jsxs("svg",{viewBox:"0 0 20 14",className:"h-[14px] w-[20px] shrink-0 rounded-[2px] ring-1 ring-black/10","aria-hidden":!0,children:[d.jsx("rect",{width:"20",height:"7",y:"0",fill:"#EF3340"}),d.jsx("rect",{width:"20",height:"7",y:"7",fill:"#ffffff"}),d.jsx("circle",{cx:"5.4",cy:"3.5",r:"2.3",fill:"#ffffff"}),d.jsx("circle",{cx:"6.3",cy:"3.5",r:"1.9",fill:"#EF3340"}),d.jsx("circle",{cx:"7.5",cy:"2.6",r:"0.35",fill:"#ffffff"}),d.jsx("circle",{cx:"8.4",cy:"3.4",r:"0.35",fill:"#ffffff"}),d.jsx("circle",{cx:"7.5",cy:"4.4",r:"0.35",fill:"#ffffff"}),d.jsx("circle",{cx:"6.6",cy:"3.6",r:"0.35",fill:"#ffffff"})]});case"es":return d.jsxs("svg",{viewBox:"0 0 20 14",className:"h-[14px] w-[20px] shrink-0 rounded-[2px] ring-1 ring-black/10","aria-hidden":!0,children:[d.jsx("rect",{width:"20",height:"3.5",y:"0",fill:"#AA151B"}),d.jsx("rect",{width:"20",height:"7",y:"3.5",fill:"#F1BF00"}),d.jsx("rect",{width:"20",height:"3.5",y:"10.5",fill:"#AA151B"}),d.jsx("rect",{x:"4.2",y:"5.2",width:"2.2",height:"3.6",rx:"0.6",fill:"#AA151B"})]});case"fr":return d.jsxs("svg",{viewBox:"0 0 20 14",className:"h-[14px] w-[20px] shrink-0 rounded-[2px] ring-1 ring-black/10","aria-hidden":!0,children:[d.jsx("rect",{width:"6.67",height:"14",x:"0",fill:"#0055A4"}),d.jsx("rect",{width:"6.67",height:"14",x:"6.67",fill:"#ffffff"}),d.jsx("rect",{width:"6.66",height:"14",x:"13.34",fill:"#EF4135"})]});case"it":return d.jsxs("svg",{viewBox:"0 0 20 14",className:"h-[14px] w-[20px] shrink-0 rounded-[2px] ring-1 ring-black/10","aria-hidden":!0,children:[d.jsx("rect",{width:"6.67",height:"14",x:"0",fill:"#009246"}),d.jsx("rect",{width:"6.67",height:"14",x:"6.67",fill:"#ffffff"}),d.jsx("rect",{width:"6.66",height:"14",x:"13.34",fill:"#CE2B37"})]})}}function P2(){const{lang:n,setLang:r}=fr(),[s,a]=S.useState(!1),l=S.useRef(null),u=ec.find(f=>f.code===n)??ec[0];return S.useEffect(()=>{if(!s)return;const f=g=>{l.current&&!l.current.contains(g.target)&&a(!1)},h=g=>{g.key==="Escape"&&a(!1)};return window.addEventListener("pointerdown",f),window.addEventListener("keydown",h),()=>{window.removeEventListener("pointerdown",f),window.removeEventListener("keydown",h)}},[s]),d.jsxs("div",{ref:l,className:"relative z-[70]",children:[d.jsxs("button",{type:"button","aria-haspopup":"menu","aria-expanded":s,"aria-label":`Language: ${u.nativeName}`,onClick:()=>a(f=>!f),className:"inline-flex h-[44px] items-center gap-2 rounded-full border border-[#171412]/20 bg-white/95 px-3 text-[12px] font-semibold tracking-[0.06em] text-[#171412] shadow-xs backdrop-blur-xs transition-colors hover:border-[#171412]/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1ce03b]",children:[d.jsx(Gh,{code:u.code}),d.jsx(my,{className:`h-3.5 w-3.5 text-[#171412]/70 transition-transform duration-200 ${s?"rotate-180":""}`,strokeWidth:2.2,"aria-hidden":!0})]}),s&&d.jsx("div",{role:"menu","aria-label":"Select language",className:"absolute top-[calc(100%+10px)] right-0 min-w-[184px] rounded-xl border border-[#171412]/10 bg-white p-1.5 shadow-[0_18px_40px_-12px_rgba(23,20,18,0.22)]",children:ec.map(f=>{const h=f.code===n;return d.jsxs("button",{type:"button",role:"menuitemradio","aria-checked":h,onClick:()=>{r(f.code),a(!1)},className:`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-[12px] font-semibold tracking-[0.06em] transition-colors ${h?"bg-[#f6f4f0] text-[#171412]":"text-[#171412]/80 hover:bg-[#f6f4f0]/70 hover:text-[#171412]"}`,children:[d.jsx(Gh,{code:f.code}),d.jsx("span",{className:"flex-1",children:f.label}),h&&d.jsx(sm,{className:"h-4 w-4 text-[#16b831]",strokeWidth:2.6,"aria-hidden":!0})]},f.code)})})]})}function L2(){return d.jsxs("svg",{viewBox:"0 0 28 20",className:"rivo-flag-svg","aria-hidden":"true",children:[d.jsx("rect",{width:"28",height:"20",fill:"#ffffff"}),d.jsx("rect",{y:"6.67",width:"28",height:"6.67",fill:"#db161b"}),d.jsx("rect",{y:"13.33",width:"28",height:"6.67",fill:"#008000"}),d.jsx("rect",{width:"8",height:"20",fill:"#db161b"}),d.jsx("circle",{cx:"4",cy:"5.2",r:"1.7",fill:"none",stroke:"#ffffff",strokeWidth:"0.8"})]})}function O2(){return d.jsxs("svg",{viewBox:"0 0 28 20",className:"rivo-flag-svg","aria-hidden":"true",children:[d.jsx("rect",{width:"28",height:"6.67",fill:"#00732f"}),d.jsx("rect",{y:"6.67",width:"28",height:"6.67",fill:"#ffffff"}),d.jsx("rect",{y:"13.33",width:"28",height:"6.67",fill:"#000000"}),d.jsx("rect",{width:"7.5",height:"20",fill:"#ff0000"})]})}function D2(){return d.jsxs("svg",{viewBox:"0 0 28 20",className:"rivo-flag-svg","aria-hidden":"true",children:[d.jsx("rect",{width:"28",height:"10",fill:"#ef3340"}),d.jsx("rect",{y:"10",width:"28",height:"10",fill:"#ffffff"}),d.jsx("circle",{cx:"5.4",cy:"5",r:"3.1",fill:"#ffffff"}),d.jsx("circle",{cx:"6.5",cy:"5",r:"2.55",fill:"#ef3340"}),d.jsx("circle",{cx:"8.4",cy:"3.3",r:"0.6",fill:"#ffffff"}),d.jsx("circle",{cx:"9.8",cy:"4.6",r:"0.6",fill:"#ffffff"}),d.jsx("circle",{cx:"9.2",cy:"6.3",r:"0.6",fill:"#ffffff"}),d.jsx("circle",{cx:"7.4",cy:"6.3",r:"0.6",fill:"#ffffff"}),d.jsx("circle",{cx:"6.9",cy:"4.6",r:"0.6",fill:"#ffffff"})]})}function V2(){return d.jsxs("svg",{viewBox:"0 0 28 20",className:"rivo-flag-svg","aria-hidden":"true",children:[d.jsx("rect",{width:"28",height:"20",fill:"#012169"}),d.jsx("path",{d:"M0 0L28 20M28 0L0 20",stroke:"#ffffff",strokeWidth:"3.6"}),d.jsx("path",{d:"M0 0L28 20M28 0L0 20",stroke:"#c8102e",strokeWidth:"1.6"}),d.jsx("path",{d:"M14 0V20M0 10H28",stroke:"#ffffff",strokeWidth:"5.4"}),d.jsx("path",{d:"M14 0V20M0 10H28",stroke:"#c8102e",strokeWidth:"3.2"})]})}const Uh=[{name:"Oman",code:"OM",flag:d.jsx(L2,{})},{name:"UAE",code:"AE",flag:d.jsx(O2,{})},{name:"Singapore",code:"SG",flag:d.jsx(D2,{})},{name:"UK",code:"GB",flag:d.jsx(V2,{})}];function qh({item:n}){return d.jsx("span",{className:"rivo-flag-item",title:n.name,"aria-label":n.name,children:n.flag})}function F2(){return d.jsxs("div",{className:"rivo-launching","aria-label":"Launching in Oman, UAE, Singapore, UK",children:[d.jsx("p",{className:"rivo-launching-label",children:"Launching in"}),d.jsx("div",{className:"rivo-launching-viewport",children:d.jsxs("div",{className:"rivo-launching-track",children:[d.jsx("div",{className:"rivo-launching-group",children:Uh.map(n=>d.jsx(qh,{item:n},`a-${n.code}`))}),d.jsx("div",{className:"rivo-launching-group","aria-hidden":"true",children:Uh.map(n=>d.jsx(qh,{item:n},`b-${n.code}`))})]})})]})}const ai=[{id:"fresh-vegetables",lines:["Fresh","Vegetables"],image:"/fresh/Gemini_Generated_Image_9teua29teua29teu.png",backdrop:"radial-gradient(circle at 55% 32%, #4a7c2c 0%, #1d3a10 58%, #0b1606 100%)",icon:d.jsx(wy,{className:"rivo-hc-icon",strokeWidth:1.8,"aria-hidden":"true"})},{id:"food-delivery",lines:["Food","Delivery"],image:"/dish/Gemini_Generated_Image_jhqk1ejhqk1ejhqk (1).png",backdrop:"radial-gradient(circle at 55% 35%, #7c491e 0%, #3a1f0b 58%, #140a03 100%)",icon:d.jsx(by,{className:"rivo-hc-icon",strokeWidth:1.8,"aria-hidden":"true"})},{id:"groceries",lines:["Groceries"],image:"/fresh/Gemini_Generated_Image_9teua29teua29teu (3).png",backdrop:"radial-gradient(circle at 55% 35%, #8b6a3e 0%, #3e2e19 58%, #141009 100%)",icon:d.jsx(ky,{className:"rivo-hc-icon",strokeWidth:1.8,"aria-hidden":"true"})},{id:"cargo-parcels",lines:["Cargo","& Parcels"],image:"/cargo/Gemini_Generated_Image_5m29qm5m29qm5m29.png",backdrop:"radial-gradient(circle at 55% 32%, #7a818b 0%, #3d4249 58%, #14171a 100%)",icon:d.jsx(xy,{className:"rivo-hc-icon",strokeWidth:1.8,"aria-hidden":"true"})}];function z2(){const[n,r]=S.useState(1),[s,a]=S.useState(!1);S.useEffect(()=>{if(s)return;const f=window.setInterval(()=>{r(h=>(h+1)%ai.length)},3400);return()=>window.clearInterval(f)},[s]);const l=()=>{r(f=>(f+ai.length-1)%ai.length)},u=()=>{r(f=>(f+1)%ai.length)};return d.jsxs("div",{className:"rivo-hc-wrap","aria-label":"RIVO services",onMouseEnter:()=>a(!0),onMouseLeave:()=>a(!1),children:[d.jsxs("div",{className:"rivo-hc-stage",children:[d.jsx("button",{type:"button",className:"rivo-hc-nav rivo-hc-nav-prev",onClick:l,"aria-label":"Previous service",children:d.jsx(gy,{"aria-hidden":"true"})}),d.jsx("div",{className:"rivo-hc-tray",children:d.jsx("div",{className:"rivo-hc-grid",children:ai.map((f,h)=>{const g=h===n;return d.jsxs("button",{type:"button",onClick:()=>r(h),"aria-pressed":g,className:`rivo-hc-card${g?" is-active":""}`,style:{background:f.backdrop},children:[d.jsx("span",{className:"rivo-hc-art","aria-hidden":"true",children:d.jsx("img",{src:encodeURI(f.image),alt:"",className:"rivo-hc-img"})}),d.jsx("span",{className:"rivo-hc-scrim","aria-hidden":"true"}),d.jsxs("span",{className:"rivo-hc-content",children:[f.icon,d.jsx("span",{className:"rivo-hc-title",children:f.lines.map(v=>d.jsx("span",{className:"block",children:v},v))})]})]},f.id)})})}),d.jsx("button",{type:"button",className:"rivo-hc-nav rivo-hc-nav-next",onClick:u,"aria-label":"Next service",children:d.jsx(vy,{"aria-hidden":"true"})})]}),d.jsx("div",{className:"rivo-hc-dots",role:"tablist","aria-label":"Select service",children:ai.map((f,h)=>{const g=h===n;return d.jsx("button",{type:"button",role:"tab","aria-selected":g,"aria-label":f.lines.join(" "),onClick:()=>r(h),className:`rivo-hc-dot${g?" is-active":""}`},f.id)})})]})}const _2={brand:{name:"RIVO",href:"#top",logoSrc:"/al.png",fallbackLogoSrc:"/CC.png"},name:{first:"RIVO",last:"ORDERS"},socialLinks:[{label:"LinkedIn",href:"https://linkedin.com"},{label:"X",href:"https://x.com"},{label:"Instagram",href:"https://instagram.com"},{label:"YouTube",href:"https://youtube.com"}]},B2=`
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
`;function G2(){const{t:n}=fr(),{openAppModal:r}=eu();return d.jsxs(d.Fragment,{children:[d.jsx("style",{children:B2}),d.jsx(I2,{..._2,decorateO:!0,navStatus:n.hero.navStatus,navLinks:n.hero.navLinks,navCta:{...n.hero.navCta,onClick:s=>{s.preventDefault(),r()}},navExtra:d.jsx(P2,{}),intro:n.hero.intro,books:n.hero.books,bookCard:n.hero.bookCard,letter:n.hero.letter,padContent:d.jsx(z2,{}),socialContent:d.jsx(F2,{}),className:"rivo-no-portrait"})]})}const U2=[{target:2.5,decimals:1,suffix:"k+"},{target:50,decimals:0,suffix:"k+"},{target:4.9,decimals:1,suffix:"/5.0"},{target:300,decimals:0,suffix:"+"},{target:4,decimals:0,suffix:""}];function q2(n,r){return r>0?n.toFixed(r):String(Math.round(n))}function W2(){const{t:n}=fr(),r=S.useRef(null),[s,a]=S.useState(0);return S.useEffect(()=>{const l=r.current;if(!l)return;if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){a(1);return}let f=0,h=!1;const g=()=>{if(h)return;h=!0;const y=1200,w=performance.now(),b=M=>{const C=Math.min(1,(M-w)/y),T=1-Math.pow(1-C,3);a(T),C<1&&(f=requestAnimationFrame(b))};f=requestAnimationFrame(b)},v=new IntersectionObserver(y=>{y.some(w=>w.isIntersecting)&&(g(),v.disconnect())},{threshold:.25});return v.observe(l),()=>{v.disconnect(),cancelAnimationFrame(f)}},[]),d.jsx("section",{ref:r,id:"metrics","aria-label":"RIVO by the stats",className:"w-full bg-[#0e1209] px-6 py-20 text-[#f5f7f0] sm:px-10 md:py-28",children:d.jsxs("div",{className:"mx-auto flex max-w-[1160px] flex-col items-center",children:[d.jsxs("h2",{className:"text-center text-[clamp(30px,4.2vw,52px)] leading-[1.08] font-bold tracking-[-0.03em] text-[#f5f7f0]",children:[n.metrics.headingPrefix," ",d.jsx("span",{className:"text-[#c8ff00]",children:n.metrics.headingAccent})]}),d.jsx("dl",{className:"mt-14 grid w-full grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:mt-16 lg:grid-cols-5 lg:gap-x-8",children:U2.map((l,u)=>{const f=q2(l.target*s,l.decimals),h=n.metrics.labels[u];return d.jsxs("div",{className:"flex flex-col items-center text-center",children:[d.jsxs("dd",{className:"m-0 flex items-baseline justify-center font-bold italic tracking-[-0.03em] text-[#f6f8f2] tabular-nums text-[clamp(34px,3.6vw,48px)] leading-none",children:[l.prefix?d.jsx("span",{children:l.prefix}):null,d.jsx("span",{children:f}),l.suffix?d.jsx("span",{className:"ml-[2px] text-[0.42em] font-semibold italic text-[#c7cec0]",children:l.suffix}):null]}),d.jsx("dt",{className:"mt-3 text-[12.5px] font-normal tracking-[0.01em] text-[#8d9385]",children:h})]},u)})})]})})}const li="#141414",ci="#ece7dd",H2="https://cdn.21st.dev/assets/mirror/ba/ba8ebcd0963f7c93bb622357a14b028750429b87f91856132b81b8f7260508ef.webp",K2=[{label:"New in",href:"#new"},{label:"Women",href:"#women"},{label:"Men",href:"#men"},{label:"Lookbook",href:"#lookbook"}],Y2=[`NOTHING
FITS?`,`SAME OLD
OUTFIT?`,`BIG NIGHT
OUT?`],X2=["DRESSED.",`READY FOR
SATURDAY.`,`CUT TO
FIT YOU.`],en={g:4.6,l1:1,l2:.08,m1:1.5,m2:1,c1:.2,c2:3,hand:70,lagMax:1.05,stop:900,dt:1/240};function Q2(n,r){const{g:s,l1:a,l2:l,m1:u,m2:f,c1:h,c2:g}=en,v=n.a1-n.a2,y=2*u+f-f*Math.cos(2*v),w=(-s*(2*u+f)*Math.sin(n.a1)-f*s*Math.sin(n.a1-2*n.a2)-2*Math.sin(v)*f*(n.w2*n.w2*l+n.w1*n.w1*a*Math.cos(v)))/(a*y),b=2*Math.sin(v)*(n.w1*n.w1*a*(u+f)+s*(u+f)*Math.cos(n.a1)+n.w2*n.w2*l*f*Math.cos(v))/(l*y);return[w-h*n.w1+r,b-g*(n.w2-n.w1)]}function Z2(n,r){const{g:s,l1:a,l2:l,c2:u}=en,f=a*(r*Math.cos(n.a1)-n.w1*n.w1*Math.sin(n.a1)),h=a*(r*Math.sin(n.a1)+n.w1*n.w1*Math.cos(n.a1));return-((s+h)*Math.sin(n.a2)+f*Math.cos(n.a2))/l-u*(n.w2-n.w1)}function J2(n,r,s){const a=en.dt;let l,u;s===null?[l,u]=Q2(n,r):(l=en.hand*(s-n.a1)-2*Math.sqrt(en.hand)*n.w1,u=Z2(n,l));const f=n.a2-n.a1,h=Math.abs(f)-en.lagMax;h>0&&(u-=Math.sign(f)*(en.stop*h+14*Math.abs(n.w2-n.w1))),n.w1+=l*a,n.w2+=u*a;const g=1.25;n.a1>g&&n.w1>0&&(n.w1*=.9),n.a1<-g&&n.w1<0&&(n.w1*=.9),n.a1+=n.w1*a,n.a2+=n.w2*a}function $2(n){const r=en.g/(en.l1+en.l2),s=n.w1*n.w1/(2*r)+(1-Math.cos(n.a1));return Math.acos(Math.max(-1,1-s))}function eb(n,r){const s=r-$2(n);return Math.max(-.7,Math.min(.9,9*s))*n.w1/(Math.abs(n.w1)+.25)}function pi(n,r){return Math.atan2(r[0]-n[0],r[1]-n[1])}function tb(n,r,s,a){const l=Math.cos(r),u=Math.sin(r),f=v=>(v[0]-n[0])*l-(v[1]-n[1])*u,h=[[0,0],[s,0],[s,a],[0,a]],g=[];for(let v=0;v<4;v++){const y=h[v],w=h[(v+1)%4],b=f(y),M=f(w);if(b>=0&&g.push(y),b>=0!=M>=0){const C=b/(b-M);g.push([y[0]+(w[0]-y[0])*C,y[1]+(w[1]-y[1])*C])}}return g}function nb(n,r,s,a,l){const u=[pi(n,[r,s]),pi(n,[a,s]),pi(n,[a,l]),pi(n,[r,l])];return[Math.min(...u),Math.max(...u)]}function rb(n,r){return n<r[0]?"L":n>r[1]?"R":null}const ib="@font-face{font-family:PwhDisplay;font-weight:900;font-style:normal;font-display:block;src:url(data:font/woff2;base64,d09GMgABAAAAABYcABAAAAAAMvwAABW8AAIAQgAAAAAAAAAAAAAAAAAAAAAAAAAAGhwbnxQcegZgP1NUQVRaAIEeEQgKugytJAE2AiQDglQLgSwABCAFgS4HIAwHG9AqUZSS2tCKojQvNoqvEjgn6uCJfWEw20uDECwty1FjZLm41V3+n2bhm8dTcoTGPsnloX6/17P3wacXQJCdyJJiUAZYd6pUVWWUL7oalzVoXbNHP+WWP+TgIdrmvWD98WASZmIVYBVpUFaivXDRoK5QF67s2KYuMlG3dlHliH86xGb3bUr1WAcMl0YNuDVsIAmHKGAhLQd0dqe/AP793hvaBBKIx3vhOI6Px+NB9Cn4PD4+SU56r3cSNN9c+TZTJNVKZONImDpyFWp2JruTSZayh0mJDoDmJZcCskPKbgFRIchWuArZV1XbV2GutWwFoLAC6P/HYEpovxlinFe+k8iVv8F5YyZJMjOZZM77x/6XV8v0xQlObMT42lEIdICiCJcQZ3pEjQztqh/A/iFXCIiPZxVlgKiG05Hh4WpWGdCiVFArFYth85SOFTfqpDOpdAXmWqxSl1r1WnQZtcchn0GYRLRGOpMcPlEpRWUtM2wC8dTcKLXngHhYjgKYFKLX+dH2UllSRhFPmbBomSQcIsveZwBcvQPVW1A9MmARI1cwHR55U0UVMS0KCxAJjZXKEM0izZk0r0ABFEEJNJ9EqoIaDVr0McAIHcYwjkkwDZZKqM2vgaf7s7CCowwAqcCD0JLzmyPYIV3lRbgMGwD6jOHY4p8YPFlqwwQ5IetI3Ouv3bMARqPH84OeNXhL0y7WPXQTckTzM3BVtZG1+exA6UOydUvJcgQHdA+7hisEA9L73HsWkHdXYy4tWS2G64gHXAhuyVkkXDvbvHEu/vbPGSSNHTXTQdzs9XXUpOoFZDmlHTvrmb5vuy8cMu1MuXuJtJxpALI1hGMfOyfKQwkbIudKqE2QC5CydzYmaIOFVyKKxYWq+9EipGFDl/8b8NgSGVo0mwPRkrA2bniB7WzZTtawF2dEMpi1pxjIOBzkcj1dLpUD1GR5LBXsimwZIoMcVvZMsmHXugbZYeTkQ3DMSaqEiwSxt5iEdZBNAPQTOen0ZmnssyWifgxDyTqUzwmj9XpqgO0s6os3mcPI0OFnyEQi+0fz3He+GazMQIHxurdmXS196MWQ5TDT4jJhWQCbLv2hzP3JnsmxAjY26zmyi0E1BIk/EDC7jBQHwZ8t/AiNbBLE6DMTmfq88lv7vV+MCT2MdHomLBOtCnKJiHJLSfHKyfMpKguoagnrW7CxE8vVCZ+bqzgeiPCAmmUCaiskwAIdMAcmyabQOp0DomkQoLEIgCUAITBDNQtarUOccfmDnBeTlhIRlpQQEoWCq1JvYcf2rBXxKC4dMQ1Qmr3pTOKMGbNLNoPVt6g9jJsi0D4je0dg7AnTaINU/540h4a83XxCXEhQjFtAmAf79K9MhzgR2Pwzb/7xTpYFaika6azbu0ZnVlBcVhttU0Knq5jWQtFuKrujB+2yRGybCajeaFK+uhLwDeYe3+reoLb4Bah8JO4f82PBMRBdXqrKKkF91JoAAWVRbTtgEy2EvgqzaJyiXi8rChAEeH1TUIEAcfeUVYIYobSmhRGIJU9ACGIWVw2oFKUZAwIU7KWAx5XxFbDIQOvbklPR0zeVbKG9y7ObS/ljU1pBVd/ETBb/EMJQR16R8q8/5QuIRX5RwC58CvNQNKE4HFwJIvFEYIuRCBH13wTCUwDfAe+AwSkw+g/oQKOohCI+BYomS1reghRWxyL2sm+VxF5YvXo7qTxwd6dK6+7DDFDUChIJqDMBb0DQcKDpkDHUkExCQ7UMdJyIKOpJJOvb5hSmKNWXhBnhMaYOAe9qpKM3gdncIJxK03EgmqF0Oh7PRal4cwM9It3PxN5aR9eEQLhZZTz2SJiQNjRgvI41CElEJlTH8NmYWCgR5+GErhICLMYKCWKCMAWKNze1tZHRhpYWA6hOqhkfB/Jjl7zB7svjQK5Sodmw5iCiaOpDUQTW9DcjigMomqWcmEAUk/AaM1RxYgJVqlQAfLFqhDWTJxEoV6E6tgXBcGKzi0d3Iohix5ELKDoPJwECwL4QhQqylKjoBt8o2y+ciYGXRm98XEUQFMHUUPE+fC8QYAjEowgBGBKeUAgCgfxwDb+J4KAaBR9QTYbl5hGSheCMDJ4CTNTY2UmDzd07jSUYHsUpursRtGF0lCpFk5t2dJHRTVsyUPPsWd6mwUFDqFAgOIhH84eOkFG5HNAkN8i5ruKayau3gVcmLFbGLo/f2JwPJgBcFo6W5Rnag6KlYqUShZkAoSj/JiRGRBCjOT+m9KGEt4HOIQoK3CjHBvaPw5q9e/uH6YEpfnBORlEGQ59woXtODexG75hWGgxHQHQBQQ0ORwvF1xq2Q8GKsKRNY2M02Lxzp3EKVgDTYVJja6sh3NJ8J1DGzG/BMJXARdqafG5saDCQQlk+JoKSkEeKUSGGU3VRg4jMqJqLgRv7CSuh3Nj2M6jy1D4AhpsVIXmowZdGCEGPClVOHDBCB1QqSc3ZiwcRRKk6B+SDu7OUE2GoEFWHAA5fzIJ08SJcCOX2DbTQ8/ssl+iRAz644nghYnb2rtqqnneEbIoQo8dUEsw2bxs6gCrPjYYB0LUej7v/cDNWrGRM0TS0x5HgEMShCNy9u6dP2wJUuQ+AEUDVRMoLJxDFTb89O3YCog8AwjPxokjCj6m89x+/h67kPUA+CLGamkOVRoeWYCBGSs1FRHHBAOfE0+VM4hCuhuIUbTTKjwK1DDdIPRHxP+LMV545Y4fwzzK2VkRtEkyYRBBTvGgrgiPOURelgckqsI72Xg1RWC8wWC+iCMF1chtcJpu44ISClOzx4V566+D+LAQdOKcSSUgolEB8aHtwuH0/SQxPqcjVi9LuePtvbRGn80Z1lGkc3O0+uzfVf2Yias/ElRNh14FcbnDk9jS4a1cPkJ8e99kddBwUhg8ERaAEAgjQfhICwcZTp5a8WGjrcyPqEq5k9marSgXToWhTaysNNrePUCQwVYnrRG5vR0YhpPpwj+U2hlOFUCaWCMpJV1QoUqar3cFhY5B8NNocg6WjqjssonwkTZ5p8s6N4oRhGo553DFMs+8kLbKLcFHX0daymYYFG+YPmMw3gWeJehkiSMLZJHB8bSGAt92YByevNrchz21tIjxU8piNu3oMMDASUIfjO7CIVC+8Ebfrg4Ecpdt99JI3aJAcEvvo5KQENqju1u0PkeaTJ3caQzUIUOCusPHw+U6CW8s9nNpHFaeQAEG4pSux/vGTDHvVx3Cl8DCoeYQB+eHzUEdMzLV4yDiZNENwrsjLn3seAnmFxsXkQD6eouCtLCLfhoLpP6ASExuhvib/eSwEAyKkf6aiCLaPplzQXApNScak0hQiQxTDB+/EkeGP6qbIQEPoJkN0c9ON/Sa+r8tjQD566NK+AQD0qESEg/dwvohAFwk8piLYbjw0Y+Kp6MlJ2p6JsN1pEUQfpCD9B3dWHraCipVHiP1qR2Q49FIlV/CMcJDbReCFHVNFGiLZN+qRDn4l2CxEbA9scEO1B7se1b17h+cL2OfojfpoEuTMTRgYIk0HtD37BkaQCiEwowL5Yag4RxEEAygpM/ahr4e6PYSD02evC5jktf+qcC/VIARa3BGdu17bITnePnmW+kG32fZNY508zbg/r9IAezQhINXJl+PpaV5Nxcu+20b6+fnHZ7mwMtunjc0tSC8P602vea+//Y0hOYj2HjyHm07GZbbOGX6078783ez8aslHmy0cc6+QBBc7njvN1Y4vcAsKiDPttXklzKzazQbs0XXy/YKcxrIyhmqz8oYhpeOPOwttqDYL7nzPKbe8PBx+kdTT1ZPxYXh0Fe0bPl6xenj1c3AVXr8+smtuWet1wUZpk8XckLCs0I+GY+Q/NgFCcu1RRyrTlZtmE+0l0Y0wwl+vPSmvNeQszrCfqQfYoz++ln/9IdX/5f+PRzIK8mDJJh9eRarOK333n64+gNH3sz03fskWxnkL7lw3Tzeq32aXY2oNi1aqlS9HDl+YVgv/VHx/Hq4Z9kRr7kCYPzWn0yDNUCuf7lRR7Hz3wake4X8VaJHwRAs6YI9OJpoJE+c0oEQ3Mv7l6HgYMeTVPW2il9Ff8APWXRaVt5WnmO2XhXVrLgmVxdhU2yVR3ZAbh5p+1I5qdyStULdeNO1IkaPpjwzAHnWMkLECSqJjGaUyZrjnpXnv7MKtqUQS7R2QVS6bh6irLzshLMVe2TNndxQ4HmnbankXIuTlB3vVWzqSVTSy8g9FNjExWalhkmBuaHJFXwPchEmNBrM9Q5Mj1TRxn3CaOLNl0aibvjz3lQWmd5KLpmvnkdJNuB50nj8rKLHYq4bC5a8iF3gw4xiED3iDtno39z9PCftPFTHdiOtGj/UVZRcOuQPmF5vDwYdtvoB3cM1+fkpDed6PZHFyRkKigDX4R165/R/9AT6Q8Ef0lliUSZeu1pybUli1zEKTPwKunh/5G+8ua60w0jRKy1hG57m7cN1DlQtcNY1Ly5fSE9yfnR8xya50V6RQNJ2XlTnnVAJCdLYjN3hFl9baLhvnsKiSoO7j2oPHQQFJ3GG544XmjhdkUQcJUKPXHJ45TIxee7hpGGDQS4KFWLHcg8NiFlkNaRdC41FXa0PfBH38U5w63o0f2+w4q7DeissJOa3zXcdvATmCYOcbrhc8S+tUlLlIB1tC8s1Ko1pKSnRMDfUr54C7kFHiUK2tE79nfOr/oHA6nGAiWMbgLMjI4CxYxtjQTC+tN9MzW19Gt3z88DZVw3x5OWiApb2stAVpaWkLe5mlbIVxjr+f0P8Jldzr4HF8n5WB1bkQSx+HfZqGdxh+omy/anyPTrx2dYkD2kwvX26uQb398LElvWy9mZ5ZfSlogzOHAtIXZpj6dpjVG5C0INPul4FuCMXV7M3XF/Glpz8720NBvZWopfvvxWUT+h47sKhqdt1sYjRDKLMLpWxcKVwUwthsRuqp66kCVdetr8ZYO6/9bz5l4hYSFFXlH+YQIYluoGWZV21kryBedvYLt3zls8A6JDZ2iZlgmdVVDFPYuaaK0tn+gXG5zkyvsj+kRRMkyivyH/ItCuVu7Wb/OguLOn+/VgvDZhPAGp9S0xr8H020FRR4eudx/KdMDXct4BvZlDy2JAEmb+XUyoc8nSmdX/YI22lhYE31XsS0k5kTp3QjnVIzXIG2sOraCd07Nx8yNapOpwavUKccByydPUSRdv1hhjh9R06ORzt67sbL9fQ0VmNPkivFknWCUVivXsCuGKcEfWfL+tyYSsgCU1kwYkEvq6T23GHfcY/X+wLMU+N7dOO1q4sdGOkEJlxhnIVCelm9ae4EOhavtogJpk/9HyRN7/Vheh0pOP9kYVF1tagup/OsvWl9meXvCquUm+bkSHKfzPzGtbfG78FsyJqrl213xAWniXuBU1cDp3+HDGa36+tP52jmb+IbPE129vaJSHWYqxPqX05KsS50wmkjz7SwjvmG2hY+dZgOQaD+5GaaDs/mg5evb0y640JdUAxjZMZ+MeEvCutmObcPd2yp2zJmH+AdvFAlrQD2cO7c2TNiViSdNtkTC9JUSH8/AdP/SF+lD9Lf/Jmi8X9huvDem386+P6N9DlhKn1np7N2YH09K3bq73qKtaGSrhXYtYMrnHr0TX/Cfp7QK3fSclL0JcQ8BXg85c2P4Iwq9RlV8MPfv55Rdav68lbQf93+QP6iDNsda2dOk75JX6a/eROCcjuOb2eInr958WSmXzIvutwB0EJpobAuO8g0wqGO+/3+IIaZO1X1oeo612EOGwtAj/yP9Van6z2+3q3iBySzTbCw1jshw1rB4wl3fIbRt0Ll5gtqvRopolC3UIqwwctzgCpsp5IqGgRRA3cc71R0LTdf5qYVo312AHh4eHgKEsOymP/+Cd34RgbLPOj2snPqk/y+OlSPjpd1ByziLaCJvVx4Xu4+AklYnq/GuPl07+oxsAUu6fLlpfgZ3tE3CbEKF4S4OVBa22i5VXG0tlaKYVeuk7nlPV3iDVNvgbDBs6x0gzsn0df270I2PgrjS8P9eEkdPuDQ6t7ONUnyuE3GnI8Cp8TgVHYyh2/yXvkpMeBMRY54afPS1aALLhlgiAqi7pjSTjnRn5tYWpo8p5sZ+XQcM7SWJ27rR/N+9fCJLqnLfWJk3AhRUWsgaIWpSoe0BLdlkly3ujSp0jE1v9FbnM+9Y/4yxybgDJnDOBlBjtIyFa12i0+L5CUVdfvNqHU6pWVmrnnKyfGUprmZ1ikwEu2wKkaeM2/z8Oh4xvukbF5+QInFrEAmaIWzBlxSk0KDOLFnnzhGOIelJLW4ZmQ2u4I7zJl25ckkOzYoNDWp32VWbVSUva1tlH2jkQRFjZEWUVG2lpaWsYUgzQHWwbwmeo1wA3ZGkiO1zIqnR/St3KMuSZVOu+hyuwqozFlX1K8A5tm0sZJgk3lG6r3cmPS5roAZOhXxn0NBPsmpPXkekH47TxraTrrbht9s7dAnnV3qR7HcmqckahI0btB0UXuL0BNC63w9ZkA2iWe29L6d1c1f09+3MeyDtr6H9/BrqDu01qlKDYLX7aKUtFcLF0GVYn4Js9myIzoa58psLAWNj9ZrWsJosuyMgnRqFgOPQ1tZW8HhhscNwNUxSfH6U7zg0LN+TnCGzBWULHFf032pu6QDPqrH1Y9V1Tf/W4Dg1v53kiX76+el9/YUjLvNnXfBeUtK4tqcCMtcRgTbUajn5BGpt61OOyE1lORgHwpNux1YnlFpFpXaApTKKzXWFY7p4rcimjhnZugcO3FcuTkjgnGE2kF2PmmZGJVTvOCEr2L91ZiyjbPbzrdNWqVqSbABmWYyMVWTagPntl80NAtPIKbo61o8A1/glmMeycnBgRxpKBGPhfM9GEnSHR4rqg64ZicG0B5CUMjBGF4xqCpV30BZQ2mq2k1duoRiXJGkz46NJ2tQzsyragiOTijcSafrvXBezHMIiusbl5pXZ0yw/gk43Evg57/VMQD477E3Nc9M9a/+GLQKCP7/l5vNE+5FLyxHb0/7KuwcoJUuVXGYS3ppqgD29KvJfSrSamL1v+ZzbxGqZz+amH5g+vHIkQVgJPUszilFyX3c3BCtcQWb45ScYS69U+MgHGPDOMrS7iTjLNmJoB+z+qtZwyYVEeI6K3WiyxjDwi5xklQjpbvjKFV/I94tBdD3oL+H+gOotjDEOsonWu4TJnyaksnfHWe5ftc6jmpxkY8Xj1IycVvG/mI2LGkOT7YlWAhmcys321+Ity785gPxzk9As2IHz/FY2eeGx8NqVlD+eoxbSsPRDIKnZNR3ofHdVs8rODG0QTEOURcCdMarImBoGaAFd6vSGMpVjSgu754xyS0J8sjMUSLLLJJMC7NSoIIqFspVIYVJUucoFmm+GUjL1jSPKsaqkAUKwxOUK739cGrrckMX97z9X/4DXwcAAAA=) format('woff2')}@font-face{font-family:PwhUi;font-weight:600;font-style:normal;font-display:swap;src:url(data:font/woff2;base64,d09GMgABAAAAABXIABAAAAAAMsgAABVrAAIAQgAAAAAAAAAAAAAAAAAAAAAAAAAAGhwbnw4cegZgP1NUQVRaAIEeEQgKuVysdgE2AiQDglQLgSwABCAFgTAHIAwHG54qo6Kk0nInihK9GEr+8oAbMvANNEcorZWqKmHxdazBEnbAalFuGf4T4vGEYsy/59vofMUcnssIjx3PjtDkFK3wfK2V7/dwD+ws8SGwPuHvEhVNykSoCBnhU36FD/UQbfMwcmASgkSrRAtvDRDMJwQEGwMjYpuxahdR6jLCdVtpK2ekPcO0ZGDKAIN84ZD/P7dZm2rTJ4wMlCPmLhN9HOLvu7TCwRhkQg24Ne/kAY3VT9pEPt/gNkOuUJ8Rl6Fyc/9jm7GRCZnrlMARl00y+eeJ/jyXl2ciW2uWtcnUAcoH1VdAisC2rGodEh38/2u+2ZmPSTm/ZcUgXIUicCRU3c2dJG9u3oeZKSVTwkxKkJZfcH4ZFJCqJEJFrLt2hVpHSnXtCrNOrtrj96yQbtXqEOcDlYlzKuq7XvVGxmqrDGGEOYQI8npZ86/L2CrHdVEjSicqPykCIkTKTi/miAXL1YcCWp8Zam8ftgDU/UlDFUCxAVeOme4u6qqAB6YV2VQVRQ+Xj5R/fKkLo6XJV6NJhwVGm2iWBdbZaLs3QKSEKxRJFVR16TdmwrxtSQxSODnqyAkSxeq8LliOMFmXJQjZTVVP2qC8EoBGcF0KlDfmGVd1JYHOnAJdZ72R7jlSTLoAsTktkduh7jI20RBoOEcjWh6Vx+Txr3auDTEFbOAAF/ggACGIQAwSkIIcqBbU5mQuiP5tjRZqEABgjgBWnq3bp8/zbnWFRln8WVVH1HqzwczBZc1RRu7T6obBu3lh/HvKJ7sevVmy1fdF7d9sJNZ36W8mJKovcJoki7ppdIABSg4ZRMuQpYKXwLjZRUdtWGXm3Vfs2FPJD26kjNtpchzuAo1uMnpdCly4AZMsD4rV98wPhjSaj5cUf6mP7cE0YOvo6Cp3C+DWUYjG7CzdtFHqwopKeZRiYpaMpfxIF1vCzvUJG+VagHYxZt+s5q+c+SRXEX/g1rcgxwlG1GGM6Tqe45SpIgx33kj92gEoK2aDsvf4yxtB41pBbBAxrqeshawwaRiYXeLnM7r7Poj9lDSIhlEEvxGuRo6NWLk5DQk2WhYJXsnMNeICKOZ9D4/I2AD8GzW7XjAeL5J1t9ooydLsLBDviXjmiz0i+sBJXO2M777Ljym5OFnvFCp7iQbJTr9yVicNa9tjkLjqT0MLlRzyxxDD5ZqbtCoM3eNspE3hHXVrm1udqdnC7wiIxaUTHd/JN533iJ983Luw1nvfWpjNeYSFBY2rEePCKrnxyEpMeCAU6a8xoybQ0FDU1qWkX7+KYSOqxkyomzKvZcUuhmOJ+M7pCVwxEhHiipMaH9jqvVe2LCMXHy0VyrJEIoMCOSAAHJWcUVWM64S8WIHcl4a8PSm+tZJuA/q1tfTp1dSFlNOAE68f9Dit4gJUAZxZ9kRtry2ScsVifUJ5Dp9MgolsHALwIXt5so3IyLEE0HC/AQWJ0rNn7tWjqaFbSV1LGYVrLXZpehF0vZF3fH9TnCfbXLZ8gV+bI1LQ0GPIAkuXXou8yoB5ipacq9cyZF1Czm9naNK4Qv3KZ4Cvadfy24zfqNNPgOWmLg/1ieAg6NqtWlUVYB/MPLjHVNtO/QBdLOLOZQHZtYxRD+cNJQgE4O2qpAEBkH+yuEYEnuLKaRGgBusVMKgTWXFKA0jVcgjwwWPmXPjbsn0GqEhZfN2GTVq2YkuGNjt2t3RVzR+ILgNGTVmxaVterQ/MTxLBpBqp9m/l3wJRUdMFoA+9wmvxLIySwUy0dDSSJDBDkP6H9UDcA8B3gI9AcAwQDL8hFDFEObg08fx4mali1THmMWDT2CpP5Hp/zSrPz4IqdS4V6oF+Htcau0XLoXCdkdNRsCVadaKalmLZWsrI7TVb0pFE5FKyLd/vI5p6x0LG7rIx7oYoOFdLc2fS4AOF3R0z4wwl+/SZsRs+5w778FtyyZnFxmBvmm1EZtVtKwcOVSEGe1urTGHd1TBng6aNwyTu6PBcYjCCgcRmPSLiScrnk8t04JFyHin78uCCzQVUr3en+XAYI7uz1GuhsNWqvB23RWn4n0DGnyQ0SWMNfXMAyJ1wD/qLDLIKGtOi/c8VlXvVk1WlGF5PhuwF4gxrqobHRFDAiHZgP8B0LGyVxE/RjwBlNQLRRj3ywJ8Qg9yVexTTUE6sqR7aHSmG5Lc3RyvMiF4VpviwpoSgpf+Js8u4wCnNUpyVQmqZ+fKAOn1ngnTKkMLM0HTdSU8uDgIvGWBoNiNj7i555EMPCGmf+87eTsbi8QNq2Qh91ATtp0DCzu0EwkicwSForOEp2+ppt96uPvGdfm8ODZIPsOt7R5SWLz2dOSnlhNeTJA1zZft+D5FUUQh9uinarSihjFdFWK8C4n5wWYqTpHGMM88tj1IRERLkC1KUvNVdFFBCW4FHDK+ntqXIr6uRi3CeimuhBw4gmYQT8vMipxJoPEFfptTytF4YsyqdZ+w/G3Bm1e5/NxhKDgpz3bwL+P1P3ZkckAnYt2XyH4kU9lroL0zaGlWZmgMOnIFz8NJVocz9Y3mJaJfkxKKbZFY0mXk6D9B1OitSLlVDvxdIC6PXEe/PpkZlhN4AAomKfOAV3tcxr//9oWX3eJftWAMXdG6fhURxq4x1JiGrF01PU175yW/rAeotli6m26QslH5Rrfsr0V6UAlWzqJxDcFv5jtdi8mBms6emCzaKkyQICxIPBzcbHOFFh0S6WwFRiklAfPQozOduV6wJsUtYEv0G9YI3XHuFfu2phUqiuxezTTvLdD2pkR9ARwmCYlblw6hpFJjz21bJdh/QCfjSY1caGhYEM+60UHBUKIX7mjQqMu2tbREc8oMRRCYRBzhzelk9jSEU1DL4W4mV0kxA5cMumYTGlYjB10qATVZ933OZ9ZjzP70sqIpoJiyqMCeXNUnFlJphnWvM8f4/iJW1I56tXS2OCWhDOfZ0iCVh5LNimVVfo9MhBmHMDT9ugvz858AR94QttS2RLCbptppoUeJ5I8RJmtoCWZUeJESMU4SN2MJ4BRuSJ32SRt6R0CDGUZ80qi9TQRCYeg7VdoqzYW3smTEkk8o9apr6MQIaUkszgvTk74kQG5d8RuU0oDDW6Pj0b6SEDf9/Kpqw/Dm+lHjOz/s1UCDROxguXNIAIEWn9ElCGpcsmXCqmpLE6JQ25m/F5Oazr4cJasH1BAVw4ZYUJng3bOm96Z5AdbXU/9vq6vG41IAx7faF/gHuaXv0uSg1d/kWTeNgUUse08vkrHBUBkX8xPYzYVQB2a4pf7GSIvLhLUyYcb/d7rtTqdSFPeAgWd5z40GlL7ugBZ3HzAApIUqY7uNOZN8y4TPHzd89XmvtzpBvBYT6N74lDGLeiM0FisEI7TP3guVdJIq24e5LnVJymQYT9GurxNKppWQlWZNh0kTj+3fCHTOvIZKOflXa31x6klFTA775b9bYDGrOjQz0I9BsynkKEL9Cnw5nVsB7v+xdLrKs/XfikoDTp/xdqXfdYS3A1atvhXffpPBpEb933v6/o9kF9W/dpnc1O/+FAdzfJLeGipIl7Adhv1xse6kanlJhzgmJ/Fz1JBQWBqcfp9+pvEwapcVyX7JugVbv0hmJ+gUd2wb6FqaOhYwNGaPEYZpkukiTLg0r1mH0uK00iVaqo4VpxJ0ZhoaxCgD3B5T0JhpmNTUaZuvDl0ytmiZMJGCCTHK0Airm1oXT+I6ArZ65trS6dOf86t279ba6fGd8dTwO9NDigXU7W00LFsBV6npiWpQoc+ho6mGaypcpNwWX4W2R6BRecZZQG5lGF2vE7ncqsmuyvZLvxbJS/AHc341VYruVyVayvyP7gT/gMp48rePsXSxelVwmi1cd6TlikleWhi/OEiOIXuyJRs2edzaqwn7vZTA6rfb6XT1XPsy8qY/iQWpfVlzecaa/O5OPyHRSuXngfvtpS2rGttSMsbx6a/XwQiQhYHImgPs7GDO0V7egXVF45Mxh/e3M2e3qcFckATUHjKby+bBpYUuraYGtUF4xD9ZaW3KA05RXSvXEDIIVwkQQbBmrX/qsTrwtAgPhrb8JAO5Pg/NlojxNrKSgKFx34UvBGXGZlD7iFv0MCEprm2r8PNAP1IisJRbGnF7lk8VfaSlcIBHZVbGRRXMnBU4e9u/af/WeOF1C7bhBuweSvaFinEHK04e7eTv3OHm5UHPicSIqW9+w1ocoOwUHGtEw6QxdLRCGxCfxCzCR8lxMojA0STqky4vIfhbG++CLCxKdgAOMGJh4lq7i65Kyu0PBl5g7NVDN3RhQ4p3RBWma0jd2bzCYjDBsMRo2dG9M1zZ1QcDlZ9+kZTeg1qYQV3ZhS+TSm2OS1weONvvGV+0MNaWSXAmc5HC3op2ri35H4pOSbLjy7bTt7ptZdYjn0BBdUHFmTuUh4P2t+IF28eynrt+/nTMfaL6XLBrwcOvzAJu2u8+atZXqupk62W0WFhBvVAJLNXpo5f+3anCCMON1eGG4IM4a0uKbwMFe0TCZ036iUE0uXu48mcpOG5qQxeYlyn4E2JEUS29GML7zQKqby8NHzgWkR++RBJw8C1lI9/fiA5u3xBwyx91TW3ilzcnt+8UDjMgMSNJizxW3ZkFFJTw1Jl6OUmAS1DzysVP32EgpLl4LCDBVRMhac+zhLRURKbKUoBVEnbSDaT9JD5XhkiCkApds4dJO1tKbRETdTBMBfPdWZkPi1ly7pCUTimAcuPjdzantSqGn1n2sJWRISZgMFy9Fsu+dOkbmqTEJCpQcE68GNFiqI+StOXZ5S3WEBS5SSBpzGEW+QepcHrb9pmtQi5iW+N6M7Ut6Rn3bl4VjJ24DGetgBxxLr5ot9XmyvTdVjCnCRNkd9nVgdpV+xxrCpb0pPxHM6giPY8Xz5VJ9ISeBaLMxZoBm+spP2FELmXKxIZ+TkILO80XGBjyPhOEoHj/eHKo4ZDsUcNbdB++JO4X7g8W+aS6RKblcg0xm4BJLnwHVlTaEu8uDZQwxTOcYYgvadcFHR0MYquEFUwyUOQ1tDa05qDbU/VV40NGoz9d7LWJ0EUbaFk2tbMY4y8q9D6YMnNmlmtg+qEta9PK0V4AKVeSpdXffOpLGj2dGBjd5dStdEE8N1alK24yErZqX/sQHq5niR/m9V26TWJenLHfGCYO1PgKyATvUoitYbXURFew5UGuktUC4Ap+kQCmWJVYID4OBcsOeQk0wxxwiUWUVsZ4cSWsGFLnmqyZPgkSEanEJsiHsu+cQMCPzqjc5IjKdrTkTZkNKiSVkbE87wp4PnpRju+6yh8hk7GEFR+f/Dkzuc07fpvquzK9nkj84f2X4AOsNpeLmn6a7uju1OLk4eX2IJuJfDQbi25V+iR4qtMo1hB20PSVAKIADRj6luCMRze4BZQMUnLxyk3fANcFNKDlQSW4V8mnK5xY/cIZETRUUUVCHGj09rzfTkclCWzECS+/xL6BDcI7JUdCWsUkGGeI2VGE6/3MGJ0fITssbo0dwmqv1t2e++U3HESRY9iCHJxBT27Kd3ESt+a6x+J44QrSjPtiNkFfPjyc1zkd2Rf4SD0yhuLmbV3ZH/wJ6D6r/34ziZW6lyyYM/N7lN71hm1vjNjC6yrxNsSnQM9FNZ5Gdeb9zn3zTusbMXL0t2vCnY+DTS0ayp5oCcJc9a3461iu8ajEOoqtLctLwwijib722dUvWSRTs6q/Jk6Xdu/iG30IsxkU+/xKMw5GhsFGiDeSxpaUCGuI1FQrrK8Dp5AWCx76OZKnOt+ixgO9kSsFS+J8iJ9B0rNy4KvmyEWOm+kclzXEAyUEeOTFLHY5blBjDS+ChoTMsFm4SLbTNJcAnSZ1RFabSWNlIfy1RSNFDGn3MheoDPlMSqgAVhkqxIivGp8NffFUh+yjncLuokCOK5HqOTpt7hUj+Mo/q2xEEQZYinlpTFAaZo0NOY9+5GOLMmugoWzkf6ObyHWxV7AT53ABL51F2taBUkBGiPnCwrxs/5LY5wpbqSJ0LSEiokEU64oazdkbTacSzvLDteApuxM2BehShfXw1xWvNLZE3BcoUyPLgZKi0LBzwEZlFVcHUTns5ZUpMaiYzMjlbwbFHdzBo86iiQN88EGur+B6akBnBKVRpIwuLwxMKWIhWOrMFsI75trDorb6gVx+yRNub2nXEVv3KiIvPU1dKG0kdQyWADGu5TJQhV0gtswZ5RpFMlOqQJCcXSMSpMhHfOLhKYlHIRRllstR8aKdYsgOCTkjEJxUKYb5Q4BCKLAKhCaDhVLHcqKZcfPOBOq7yRW3cImVcpKOvOjI7ipwyytTHBxWwfFuZjBZfFgvRwmC2ABB3jugE+mWSngfvg2M6hzdGMOKPgpJJkdE57GocUL6X8mGyMxx7RV/E5wOC0OaERYZGvFdW5HQG85ixDuWOdOtwoSBpUflb9YHi0DhURVk8nb94weVpc0mU5gM4RhFDQ0hk6b5phNwxeOlJybI972izvUjJMGRFT6ct0utpS6J7s0DbfVOWtQqwTJmGiqj4P5GBtjiqtwKw/9X8rQGPbIOZIGG8pP79g+CYzhGNEcz4o0A3y6ent7MX0wOQ5/fk77mQd2Fv/t7z4JZj5EFr8Y6pLYkru4rW8O32xWFN6arJhRqiQ6i5pfQncj2z0a6fFgxnBoa+esYRDeiZ5T7KkMCNTlSK4eYQZIWLp1vobysZUploIWrhI2xtAGkWK8dcnjlqSUxZ8wZD9tL29WvXbSYkeGiQCbpmrXecW4ArsXPfGYKfKMXbj+I/+BZovY1tfK0tOh42LnZhxsYqo9XmljCjrp6nskBBbb5Ur6tcKgwxgyjeqeRYh5L+MDOMGaPGCEQ/PvaevO7IylNG2ZtHkaJs8yobEEDZeUveVGj3ifq/RjsPAn79bYQEoCP6qPwfV1oYzEPgUgAE3/OhBh0OoCjSke4zEZxjnBzWVS4Zz01aIlLeOAt487kLaeo8SyJGdlBEjWDId2ugwHgWSeecmX9l5YJy1VEW81rYzSv9vLNSn6kNMVw9MVKFblCDSKIzjEQSA78kUPkjo351HHJVW8iGMwncqiEVAFSmr5ZoaCLEiRcdP06+sUKjq8eZvyrRQS0kbotHUOdQM1HKkyUhblTI+bwJifMjIDQyXA9y5ZdjVDoMpymkGp3iCYNcUApxyRWyMPibsePYNxt+AtQr08Jz47llnoB7xVwBCDI9L9/5nYuefRNUG0AAIkkNBNBqNdxBqq8GVmROxmduXRmBdsakULFGFfLUsXkq9cESDVSllEMDmStUySG1ahUH6TXVHZTHfRI1pFCpAqYaToZUcUZdMyquCX+MGfUefAM=) format('woff2')}.pwh-root{position:relative;width:100%;overflow:hidden;container-type:size;isolation:isolate;--pwh-g:clamp(16px,3.4cqw,48px);font-family:PwhUi,ui-sans-serif,system-ui,sans-serif;-webkit-font-smoothing:antialiased}.pwh-face{position:absolute;inset:0;overflow:hidden}.pwh-wash{position:absolute;inset:0;pointer-events:none;background:radial-gradient(120% 80% at 50% -12%,rgba(255,255,255,.1),rgba(255,255,255,0) 62%),radial-gradient(90% 60% at 50% 115%,rgba(0,0,0,.14),rgba(0,0,0,0) 70%)}.pwh-bar{position:absolute;left:var(--pwh-g);right:var(--pwh-g);top:var(--pwh-g);height:44px;display:flex;align-items:center;justify-content:space-between}.pwh-logo{font-size:17px;line-height:1;letter-spacing:.24em;font-weight:600;text-transform:uppercase;text-decoration:none;color:inherit;white-space:nowrap}.pwh-links{position:absolute;left:50%;top:0;height:44px;transform:translateX(-50%);display:flex;align-items:center;gap:30px;margin:0;padding:0;list-style:none}.pwh-links a{color:inherit;text-decoration:none;font-size:14px;font-weight:600;line-height:1;white-space:nowrap;background:linear-gradient(currentColor,currentColor) 0 100%/0 1px no-repeat;padding:3px 0;transition:background-size .3s}.pwh-links a:hover,.pwh-links a:focus-visible{background-size:100% 1px}.pwh-tools{display:flex;align-items:center;gap:6px}.pwh-tool{appearance:none;border:0;background:transparent;color:inherit;font:inherit;font-size:14px;font-weight:600;line-height:1;height:40px;padding:0 10px;border-radius:999px;display:inline-flex;align-items:center;gap:8px;cursor:pointer;white-space:nowrap}.pwh-tool:hover{background:color-mix(in srgb,currentColor 10%,transparent)}.pwh-tool svg{width:18px;height:18px;flex:none}.pwh-count{min-width:20px;height:20px;padding:0 6px;border-radius:999px;display:inline-flex;align-items:center;justify-content:center;font-size:11px;box-sizing:border-box}.pwh-menu{display:none}.pwh-head{position:absolute;left:var(--pwh-g);right:var(--pwh-g);top:42%;transform:translateY(-50%);margin:0;text-align:center;white-space:pre-line;font-family:PwhDisplay,'Arial Black',Impact,sans-serif;font-weight:900;line-height:.9;letter-spacing:-.01em;pointer-events:none;user-select:none;-webkit-user-select:none}.pwh-line{display:block}.pwh-foot{position:absolute;left:var(--pwh-g);right:var(--pwh-g);bottom:var(--pwh-g);display:flex;flex-direction:column;align-items:center;gap:18px}.pwh-tagline{margin:0;font-size:15px;line-height:1.4;text-align:center;opacity:.78;max-width:34em}.pwh-cta{display:inline-flex;align-items:center;gap:10px;height:48px;padding:0 26px;border-radius:999px;font-size:15px;font-weight:600;line-height:1;text-decoration:none;white-space:nowrap;transition:transform .25s cubic-bezier(.2,.9,.25,1)}.pwh-cta:hover{transform:translateY(-2px)}.pwh-cta svg{width:16px;height:16px;transition:transform .25s}.pwh-cta:hover svg{transform:translateX(3px)}.pwh-shade{position:absolute;left:0;top:0;width:72px;transform-origin:0 0;pointer-events:none;background:linear-gradient(to left,rgba(0,0,0,.22),rgba(0,0,0,.06) 40%,rgba(0,0,0,0))}.pwh-rope{position:absolute;inset:0;width:100%;height:100%;z-index:4;pointer-events:none;overflow:visible}.pwh-charmbox{position:absolute;left:0;top:0;z-index:5;filter:drop-shadow(9px 14px 9px rgba(0,0,0,.34)) drop-shadow(2px 3px 2px rgba(0,0,0,.24))}.pwh-charm{position:relative;display:block;padding:0;margin:0;border:0;background:transparent;cursor:grab;touch-action:none;transform-origin:50% 1%;-webkit-tap-highlight-color:transparent}.pwh-charm:active{cursor:grabbing}.pwh-charm img{position:absolute;left:0;top:0;display:block;width:100%;height:100%;max-width:none;object-fit:contain;pointer-events:none;-webkit-user-drag:none}.pwh-root a:focus-visible,.pwh-root button:focus-visible{outline:2px solid currentColor;outline-offset:3px}.pwh-charm:focus-visible{outline-color:#9a9a9a}.pwh-sheet{position:absolute;inset:0;z-index:7;display:flex;flex-direction:column;padding:var(--pwh-g);box-sizing:border-box;transform:translateY(-102%);transition:transform .5s cubic-bezier(.2,.9,.25,1),visibility 0s .5s;visibility:hidden}.pwh-sheet[data-open=true]{transform:translateY(0);visibility:visible;transition:transform .5s cubic-bezier(.2,.9,.25,1)}.pwh-sheet-top{height:44px;display:flex;align-items:center;justify-content:space-between}.pwh-sheet ul{list-style:none;margin:auto 0;padding:0;display:flex;flex-direction:column;gap:6px}.pwh-sheet ul a{color:inherit;text-decoration:none;font-family:PwhDisplay,'Arial Black',sans-serif;font-weight:900;font-size:clamp(34px,11cqw,64px);line-height:1.05;text-transform:uppercase}.pwh-in{animation:pwh-rise .9s cubic-bezier(.2,.9,.25,1) both}@keyframes pwh-rise{from{opacity:0;transform:translateY(38%)}to{opacity:1;transform:none}}.pwh-fade{animation:pwh-fade .8s ease both}@keyframes pwh-fade{from{opacity:0}to{opacity:1}}@container (max-width:860px){.pwh-links,.pwh-tool-label{display:none}.pwh-menu{display:inline-flex}}@container (max-width:520px){.pwh-logo{font-size:15px;letter-spacing:.2em}.pwh-tool{padding:0 8px}.pwh-tagline{font-size:14px}}@media (prefers-reduced-motion:reduce){.pwh-in,.pwh-fade{animation:none}.pwh-sheet,.pwh-sheet[data-open=true],.pwh-cta,.pwh-cta svg,.pwh-links a{transition:none}}";function Go(n){return n.split(`
`)}const sb=()=>d.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round","aria-hidden":"true",children:[d.jsx("circle",{cx:"11",cy:"11",r:"7"}),d.jsx("path",{d:"M20 20l-3.5-3.5"})]}),ob=()=>d.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinejoin:"round","aria-hidden":"true",children:[d.jsx("path",{d:"M5 8h14l-1 12H6L5 8z"}),d.jsx("path",{d:"M9 8V6a3 3 0 0 1 6 0v2"})]}),ab=()=>d.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round","aria-hidden":"true",children:d.jsx("path",{d:"M4 8h16M4 16h16"})}),lb=()=>d.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round","aria-hidden":"true",children:d.jsx("path",{d:"M6 6l12 12M18 6L6 18"})}),Wh=()=>d.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:d.jsx("path",{d:"M5 12h14M13 6l6 6-6 6"})});function cb({height:n="100svh",brand:r="Kedhareswer",links:s=K2,questions:a=Y2,answers:l=X2,tagline:u="Tailored pieces, cut to last. Season 01 is in.",ctaLabel:f="Shop the edit",ctaHref:h="#shop",bagCount:g=0,onBag:v,onSearch:y,charm:w=H2,autoplay:b=!0,className:M}){const C=S.useRef(null),T=S.useRef(null),E=S.useRef(null),G=S.useRef(null),K=S.useRef(null),_=S.useRef(null),q=S.useRef(null),ie=S.useRef(null),X=S.useRef(null),D=S.useRef(null),[O,te]=S.useState({L:0,R:0}),[ae,ge]=S.useState(null),[pe,he]=S.useState({w:0,h:0}),[fe,Ie]=S.useState(!1),Te=S.useRef({s:{a1:-.5,w1:0,a2:-.5,w2:0},faces:{L:0,R:0},armed:{L:!1,R:!1},w:0,h:0,fit:null,drag:null,lastUser:-1e9,t0:0,reduced:!1,autoplay:b,nq:a.length,na:l.length,hover:null});Te.current.autoplay=b,Te.current.nq=a.length,Te.current.na=l.length;const ue=S.useCallback((F,I,J)=>{const de=Math.max(.72*I,Math.min(1.9*I,1.25*F)),re=Math.max(16,Math.min(48,F*.034)),ne=J?re*.5:F/2,ve=Math.min(.66*I-de,-(F/2)/Math.tan(.72)),Pe=.66*I-ve,Ne=Math.max(56,Math.min(104,I*.1,F*.17));return{L:Pe,p:[ne,ve],charm:Ne}},[]);S.useLayoutEffect(()=>{const F=C.current;if(!F)return;let I=!0;const J=()=>{const ne=F.getBoundingClientRect(),ve=ne.width,Pe=ne.height,Ne=Math.max(16,Math.min(48,ve*.034)),_e=document.createElement("canvas").getContext("2d");if(!_e)return;_e.font="900 100px PwhDisplay, 'Arial Black', sans-serif";const Fe=ve-2*Ne-8,Ke=me=>{const we=Go(me);let Ee=0;for(const Ge of we)Ee=Math.max(Ee,_e.measureText(Ge).width);const Oe=Math.max(28,Math.min(Fe/Ee*100,ve*.125,Pe*.3/(we.length*.9)));return{s:Oe,w:Ee*Oe/100,h:we.length*.92*Oe}},qe=a.map(Ke),le=l.map(Ke),P=qe.concat(le),xe={q:qe.map(me=>me.s),a:le.map(me=>me.s),w:Math.max(...P.map(me=>me.w)),h:Math.max(...P.map(me=>me.h))};I&&(Te.current.fit=xe,Te.current.w=ve,Te.current.h=Pe,ge(xe),he({w:ve,h:Pe}))};J();const de=document.fonts;de&&Promise.all([de.load("900 100px PwhDisplay"),de.load("600 16px PwhUi")]).then(J).catch(()=>{});const re=new ResizeObserver(J);return re.observe(F),()=>{I=!1,re.disconnect()}},[a,l]),S.useEffect(()=>{const F=C.current;if(!F)return;const I=Te.current,J=window.matchMedia("(prefers-reduced-motion: reduce)");I.reduced=J.matches;const de=()=>{I.reduced=J.matches};J.addEventListener("change",de);let re=0,ne=performance.now();I.t0=ne;let ve=0,Pe=!0;const Ne=new IntersectionObserver(Fe=>{Pe=Fe[0]?Fe[0].isIntersecting:!0});Ne.observe(F),I.reduced&&(I.s.a1=0,I.s.a2=0);const _e=Fe=>{re=requestAnimationFrame(_e);const Ke=Math.min(.05,(Fe-ne)/1e3);ne=Fe;const qe=I.w,le=I.h,P=I.fit;if(!qe||!le||!P||!Pe)return;const{L:xe,p:me,charm:we}=ue(qe,le,I.reduced),Ee=I.s,Oe=(Fe-I.t0)/1e3,Ge=qe/2,He=le*.42,Xe=nb(me,Ge-P.w/2,He-P.h/2,Ge+P.w/2,He+P.h/2),Qe=Math.max(-Xe[0],Xe[1])+.06,ot=Fe-I.lastUser>3200&&!I.drag;let At=0;!I.reduced&&!I.drag&&I.autoplay&&ot&&Oe>1.6&&(At=eb(Ee,Math.min(1.05,Qe+.03))),ve+=Ke;let Tt=0;for(;ve>=en.dt&&Tt<40;)J2(Ee,At,I.drag?I.drag.to:null),ve-=en.dt,Tt++;Tt>=40&&(ve=0);const bt=Ee.a1,oe=rb(bt,Xe);let ke=!1;oe==="L"?I.armed.L&&(I.faces={L:(I.faces.L+1)%I.na,R:I.faces.R},I.armed.L=!1,ke=!0):I.armed.L=!0,oe==="R"?I.armed.R&&(I.faces={L:I.faces.L,R:(I.faces.R+1)%I.nq},I.armed.R=!1,ke=!0):I.armed.R=!0,ke&&te({...I.faces});const De=I.reduced?1:ub(Oe),$e=xe*De,yt=me[0]+$e*Math.sin(bt),rn=me[1]+$e*Math.cos(bt),Wt=tb(me,bt,qe,le),Gn=T.current;Gn&&(Gn.style.clipPath=Wt.length?"polygon("+Wt.map(mn=>mn[0].toFixed(2)+"px "+mn[1].toFixed(2)+"px").join(",")+")":"polygon(0 0,0 0,0 0)");const Tn=E.current;Tn&&(Tn.style.height=(xe+le*2).toFixed(0)+"px",Tn.style.transform="translate("+me[0].toFixed(2)+"px,"+me[1].toFixed(2)+"px) rotate("+(-bt).toFixed(5)+"rad) translateX(-100%)");const Un=G.current,Ht=K.current,ji=_.current;if(Un&&Ht&&ji){const mn=-.7*Math.cos(bt),Ai=.7*Math.sin(bt);for(const[gn,As,qn]of[[Un,0,0],[Ht,7,11],[ji,mn,Ai]])gn.setAttribute("x1",(me[0]+As).toFixed(2)),gn.setAttribute("y1",(me[1]+qn).toFixed(2)),gn.setAttribute("x2",(yt+As).toFixed(2)),gn.setAttribute("y2",(rn+qn).toFixed(2))}const Or=q.current,Ei=ie.current;Or&&Ei&&(Or.style.transform="translate("+(yt-we/2).toFixed(2)+"px,"+(rn-we*.012).toFixed(2)+"px)",Ei.style.transform="rotate("+(-Ee.a2).toFixed(5)+"rad)")};return re=requestAnimationFrame(_e),()=>{cancelAnimationFrame(re),Ne.disconnect(),J.removeEventListener("change",de)}},[ue]),S.useEffect(()=>{var J;if(!fe)return;const F=(J=D.current)==null?void 0:J.querySelector("a");F==null||F.focus();const I=de=>{var re;de.key==="Escape"&&(Ie(!1),(re=X.current)==null||re.focus())};return window.addEventListener("keydown",I),()=>window.removeEventListener("keydown",I)},[fe]);const H=F=>{const I=C.current.getBoundingClientRect();return[F.clientX-I.left,F.clientY-I.top]},Y=(F,I)=>{const J=Te.current;J.s.w1+=F*I,J.lastUser=performance.now()},R=()=>{const F=Te.current.s;return F.w1!==0?Math.sign(F.w1):-Math.sign(F.a1||1)},x=F=>{const I=Te.current;if(!I.w)return;F.currentTarget.setPointerCapture(F.pointerId);const{p:J}=ue(I.w,I.h,I.reduced),de=H(F),re=pi(J,de);I.drag={id:F.pointerId,to:re,hist:[[performance.now(),re]],moved:0,x0:de[0],y0:de[1]},I.lastUser=performance.now()},A=F=>{const I=Te.current,J=I.drag;if(!J||J.id!==F.pointerId)return;const{p:de}=ue(I.w,I.h,I.reduced),re=H(F),ne=Math.max(-1.2,Math.min(1.2,pi(de,re)));J.to=ne,J.moved=Math.max(J.moved,Math.hypot(re[0]-J.x0,re[1]-J.y0));const ve=performance.now();for(J.hist.push([ve,ne]);J.hist.length>2&&ve-J.hist[0][0]>90;)J.hist.shift();I.lastUser=ve},B=F=>{const I=Te.current,J=I.drag;if(!J||J.id!==F.pointerId)return;if(I.drag=null,I.lastUser=performance.now(),J.moved<6){Y(R(),.75);return}const de=J.hist[0],re=J.hist[J.hist.length-1],ne=(re[0]-de[0])/1e3;ne>.008&&(I.s.w1=Math.max(-3.2,Math.min(3.2,(re[1]-de[1])/ne)))},W=F=>{const I=Te.current;if(I.drag||F.pointerType!=="mouse"||!I.w)return;const{L:J,p:de}=ue(I.w,I.h,I.reduced),re=H(F),ne=I.hover,ve=performance.now();if(I.hover=[re[0],re[1],ve],!ne||ve-ne[2]>80)return;const Pe=I.s.a1,Ne=Math.cos(Pe),_e=Math.sin(Pe),Fe=(re[0]-de[0])*_e+(re[1]-de[1])*Ne,Ke=(re[0]-de[0])*Ne-(re[1]-de[1])*_e;if(Fe<0||Fe>J*1.08||Math.abs(Ke)>26)return;const qe=(re[0]-ne[0])*Ne-(re[1]-ne[1])*_e;I.s.w1+=Math.max(-.12,Math.min(.12,qe/J*1.6)),I.lastUser=ve},Z=F=>{F.key==="ArrowLeft"||F.key==="ArrowRight"?(F.preventDefault(),Y(F.key==="ArrowLeft"?-1:1,.6)):(F.key==="Enter"||F.key===" ")&&(F.preventDefault(),Y(R(),.75))},{charm:U}=ue(pe.w||1440,pe.h||900,!1),Q=F=>{const I=F==="L",J=I?ci:li,de=I?li:ci,re=I?l:a,ne=O[F]%re.length,ve=ae?(I?ae.a:ae.q)[ne]:0,Pe=I?-1:void 0;return d.jsxs("div",{ref:I?void 0:T,className:"pwh-face","aria-hidden":I?!0:void 0,style:{background:J,color:de,zIndex:I?0:2},children:[d.jsx("div",{className:"pwh-wash"}),d.jsxs("header",{className:"pwh-bar pwh-fade",children:[d.jsx("a",{className:"pwh-logo",href:"#top",tabIndex:Pe,children:r}),d.jsx("nav",{"aria-label":"Primary",children:d.jsx("ul",{className:"pwh-links",children:s.map(Ne=>d.jsx("li",{children:d.jsx("a",{href:Ne.href,tabIndex:Pe,children:Ne.label})},Ne.href))})}),d.jsxs("div",{className:"pwh-tools",children:[d.jsxs("button",{type:"button",className:"pwh-tool",tabIndex:Pe,onClick:y,"aria-label":"Search",children:[d.jsx(sb,{}),d.jsx("span",{className:"pwh-tool-label",children:"Search"})]}),d.jsxs("button",{type:"button",className:"pwh-tool",tabIndex:Pe,onClick:v,"aria-label":"Bag, "+g+(g===1?" item":" items"),children:[d.jsx(ob,{}),d.jsx("span",{className:"pwh-count",style:{background:de,color:J},children:g})]}),d.jsx("button",{ref:I?void 0:X,type:"button",className:"pwh-tool pwh-menu",tabIndex:Pe,"aria-expanded":fe,"aria-label":"Menu",onClick:()=>Ie(!0),children:d.jsx(ab,{})})]})]}),d.jsx("h1",{className:"pwh-head",style:{fontSize:ve?ve.toFixed(2)+"px":"11cqw",visibility:ae?"visible":"hidden"},children:Go(re[ne]).map((Ne,_e)=>d.jsx("span",{className:"pwh-line pwh-in",style:{animationDelay:(.55+_e*.09).toFixed(2)+"s"},children:Ne},_e))}),d.jsxs("div",{className:"pwh-foot pwh-fade",children:[d.jsx("p",{className:"pwh-tagline",children:u}),d.jsxs("a",{className:"pwh-cta",href:h,tabIndex:Pe,style:{background:de,color:J},children:[f,d.jsx(Wh,{})]})]})]})};return d.jsxs("div",{ref:C,className:"pwh-root"+(M?" "+M:""),onPointerMove:W,style:{height:n,width:"100%","--color-background":li,"--color-foreground":ci,background:li,color:ci},children:[d.jsx("style",{children:ib}),Q("L"),d.jsx("div",{ref:E,className:"pwh-shade",style:{zIndex:1}}),Q("R"),d.jsxs("svg",{className:"pwh-rope","aria-hidden":"true",children:[d.jsx("line",{ref:K,stroke:"rgba(0,0,0,.14)",strokeWidth:3,strokeLinecap:"round"}),d.jsx("line",{ref:G,stroke:"#7d7870",strokeWidth:2,strokeLinecap:"round"}),d.jsx("line",{ref:_,stroke:"rgba(255,255,255,.3)",strokeWidth:.8,strokeLinecap:"round"})]}),d.jsx("div",{ref:q,className:"pwh-charmbox",style:{width:U,height:U*1.2167},children:d.jsx("button",{ref:ie,type:"button",className:"pwh-charm","aria-label":"Swing the hanger to flip the page",onPointerDown:x,onPointerMove:A,onPointerUp:B,onPointerCancel:B,onKeyDown:Z,style:{width:U,height:U*1.2167},children:d.jsx("img",{src:w,alt:"",width:Math.round(U),height:Math.round(U*1.2167),draggable:!1})})}),d.jsxs("div",{ref:D,className:"pwh-sheet","data-open":fe,role:"dialog","aria-modal":"true","aria-label":"Menu",style:{background:li,color:ci},children:[d.jsxs("div",{className:"pwh-sheet-top",children:[d.jsx("span",{className:"pwh-logo",children:r}),d.jsx("button",{type:"button",className:"pwh-tool","aria-label":"Close menu",tabIndex:fe?void 0:-1,onClick:()=>{var F;Ie(!1),(F=X.current)==null||F.focus()},children:d.jsx(lb,{})})]}),d.jsx("ul",{children:s.map(F=>d.jsx("li",{children:d.jsx("a",{href:F.href,tabIndex:fe?void 0:-1,onClick:()=>Ie(!1),children:F.label})},F.href))}),d.jsxs("a",{className:"pwh-cta",href:h,tabIndex:fe?void 0:-1,onClick:()=>Ie(!1),style:{background:ci,color:li,alignSelf:"flex-start"},children:[f,d.jsx(Wh,{})]})]}),d.jsx("p",{style:{position:"absolute",width:1,height:1,overflow:"hidden",clip:"rect(0 0 0 0)",margin:0},"aria-live":"polite",children:Go(a[O.R%a.length]).join(" ")+" "+Go(l[O.L%l.length]).join(" ")})]})}function ub(n){const r=Math.max(0,n-.15);if(r<=0)return .55;const s=1-Math.exp(-5.2*r)*Math.cos(7.5*r);return .55+.45*Math.min(1.04,s)}function db(){const{t:n}=fr(),[r,s]=S.useState(3);return d.jsx("div",{className:"about-pendulum-frame",children:d.jsx(cb,{height:"100%",brand:"RIVO",links:n.about.pendulum.links,questions:n.about.pendulum.questions,answers:n.about.pendulum.answers,tagline:n.about.pendulum.tagline,ctaLabel:n.about.pendulum.ctaLabel,ctaHref:"#faq",bagCount:r,onBag:()=>s(a=>a%9+1),onSearch:()=>{var a;(a=document.getElementById("faq"))==null||a.scrollIntoView({behavior:"smooth"})}})})}const fb=[{label:"Pasta",src:"/dish/Gemini_Generated_Image_jhqk1ejhqk1ejhqk.png"},{label:"Shawarma",src:"/dish/Gemini_Generated_Image_7wnvb17wnvb17wnv (1).png"},{label:"Dosa",src:"/dish/Gemini_Generated_Image_jhqk1ejhqk1ejhqk (1).png"},{label:"Ramen",src:"/dish/Gemini_Generated_Image_5mymuj5mymuj5mym (1).png"},{label:"Pure Veg",src:"/dish/Gemini_Generated_Image_jhqk1ejhqk1ejhqk (2).png"},{label:"Salad",src:"/dish/Gemini_Generated_Image_5mymuj5mymuj5mym.png"},{label:"Uthappam",src:"/dish/Gemini_Generated_Image_jhqk1ejhqk1ejhqk (3).png"},{label:"Pancakes",src:"/dish/Gemini_Generated_Image_5mymuj5mymuj5mym (3).png"},{label:"Burgers",src:"/dish/Gemini_Generated_Image_bhmc1cbhmc1cbhmc.png"},{label:"Ice Cream",src:"/dish/Gemini_Generated_Image_5mymuj5mymuj5mym (2).png"},{label:"Pizzas",src:"/dish/Gemini_Generated_Image_bhmc1cbhmc1cbhmc (1).png"},{label:"Tacos",src:"/dish/Gemini_Generated_Image_bhmc1cbhmc1cbhmc (3).png"},{label:"Fried Chicken",src:"/dish/Gemini_Generated_Image_7wnvb17wnvb17wnv (2).png"},{label:"Sushi",src:"/dish/Gemini_Generated_Image_bhmc1cbhmc1cbhmc (2).png"},{label:"Sandwiches",src:"/dish/Gemini_Generated_Image_cszxb4cszxb4cszx.png"},{label:"Poke Bowl",src:"/dish/Gemini_Generated_Image_cszxb4cszxb4cszx (1).png"},{label:"Iced Coffee",src:"/dish/Gemini_Generated_Image_7wnvb17wnvb17wnv (3).png"},{label:"Cheesecake",src:"/dish/Gemini_Generated_Image_cszxb4cszxb4cszx (2).png"},{label:"Grilled Salmon",src:"/dish/Gemini_Generated_Image_d9kxt4d9kxt4d9kx.png"},{label:"Waffles",src:"/dish/Gemini_Generated_Image_d9kxt4d9kxt4d9kx (2).png"},{label:"Steak Grill",src:"/dish/Gemini_Generated_Image_7wnvb17wnvb17wnv.png"},{label:"BBQ Ribs",src:"/dish/Gemini_Generated_Image_d9kxt4d9kxt4d9kx (1).png"},{label:"Brownie",src:"/dish/Gemini_Generated_Image_cszxb4cszxb4cszx (3).png"},{label:"Acai Bowl",src:"/dish/Gemini_Generated_Image_d9kxt4d9kxt4d9kx (3).png"}],pb=[{label:"Fresh Vegetables",src:"/fresh/Gemini_Generated_Image_9teua29teua29teu.png"},{label:"Broccoli and Spinach",src:"/fresh/Gemini_Generated_Image_9teua29teua29teu (1).png"},{label:"Tomatoes and Peppers",src:"/fresh/Gemini_Generated_Image_9teua29teua29teu (2).png"},{label:"Potatoes and Onions",src:"/fresh/Gemini_Generated_Image_9teua29teua29teu (3).png"},{label:"Bok Choy and Cabbage",src:"/fresh/Gemini_Generated_Image_mspo2nmspo2nmspo.png"},{label:"Avocados and Radish",src:"/fresh/Gemini_Generated_Image_mspo2nmspo2nmspo (1).png"},{label:"Artichokes and Fennel",src:"/fresh/Gemini_Generated_Image_mspo2nmspo2nmspo (2).png"},{label:"Kale, Basil and Chard",src:"/fresh/Gemini_Generated_Image_mspo2nmspo2nmspo (3).png"},{label:"Zucchini and Green Beans",src:"/fresh/Gemini_Generated_Image_sry9x9sry9x9sry9.png"},{label:"Eggplant and Garlic",src:"/fresh/Gemini_Generated_Image_sry9x9sry9x9sry9 (1).png"},{label:"Sweet Corn and Yams",src:"/fresh/Gemini_Generated_Image_sry9x9sry9x9sry9 (2).png"},{label:"Lettuce and Asparagus",src:"/fresh/Gemini_Generated_Image_sry9x9sry9x9sry9 (3).png"},{label:"Pumpkin and Ginger",src:"/fresh/Gemini_Generated_Image_76ulei76ulei76ul.png"},{label:"Celery and Leeks",src:"/fresh/Gemini_Generated_Image_76ulei76ulei76ul (1).png"},{label:"Radish and Beetroot",src:"/fresh/Gemini_Generated_Image_76ulei76ulei76ul (2).png"},{label:"Chillies and Peppers",src:"/fresh/Gemini_Generated_Image_76ulei76ulei76ul (3).png"}],hb=[{label:"Sofas and Living Room",src:"/cargo/Gemini_Generated_Image_5m29qm5m29qm5m29.png"},{label:"Beds and Mattresses",src:"/cargo/Gemini_Generated_Image_3m5ewt3m5ewt3m5e (1).png"},{label:"Moving Boxes & Packing",src:"/cargo/Gemini_Generated_Image_3m5ewt3m5ewt3m5e (2).png"},{label:"TVs and Washers",src:"/cargo/Gemini_Generated_Image_5m29qm5m29qm5m29 (3).png"},{label:"Fridges and Appliances",src:"/cargo/Gemini_Generated_Image_3m5ewt3m5ewt3m5e.png"},{label:"Dining Tables & Chairs",src:"/cargo/Gemini_Generated_Image_3m5ewt3m5ewt3m5e (3).png"},{label:"Office Desks & Chairs",src:"/cargo/Gemini_Generated_Image_rue9sqrue9sqrue9.png"},{label:"Motorcycles & Bikes",src:"/cargo/Gemini_Generated_Image_5m29qm5m29qm5m29 (1).png"},{label:"Cars and Vehicles",src:"/cargo/Gemini_Generated_Image_5m29qm5m29qm5m29 (2).png"},{label:"Gym and Treadmills",src:"/cargo/Gemini_Generated_Image_rue9sqrue9sqrue9 (1).png"},{label:"Musical Instruments",src:"/cargo/Gemini_Generated_Image_rue9sqrue9sqrue9 (2).png"},{label:"Commercial Pallets",src:"/cargo/Gemini_Generated_Image_rue9sqrue9sqrue9 (3).png"}];function Jg(){const n=S.useRef(null),[r,s]=S.useState(!1),[a,l]=S.useState(!0),u=S.useCallback(()=>{const h=n.current;if(!h)return;const g=h.scrollWidth-h.clientWidth;s(h.scrollLeft>4),l(g>4&&h.scrollLeft<g-4)},[]);S.useEffect(()=>(u(),window.addEventListener("resize",u),()=>window.removeEventListener("resize",u)),[u]);const f=S.useCallback(h=>{const g=n.current;if(!g)return;const v=Math.max(280,Math.round(g.clientWidth*.65));g.scrollBy({left:h*v,behavior:"smooth"})},[]);return{trackRef:n,canPrev:r,canNext:a,syncScrollState:u,scrollByDirection:f}}function $g({title:n,canPrev:r,canNext:s,onPrev:a,onNext:l}){return d.jsxs("div",{className:"rivo-cat-header",children:[d.jsx("h3",{className:"rivo-cat-title",children:n}),d.jsxs("div",{className:"rivo-cat-arrows",children:[d.jsx("button",{type:"button",className:"rivo-cat-arrow-btn",onClick:a,disabled:!r,"aria-label":`Scroll ${n} left`,children:d.jsx(hy,{"aria-hidden":"true"})}),d.jsx("button",{type:"button",className:"rivo-cat-arrow-btn",onClick:l,disabled:!s,"aria-label":`Scroll ${n} right`,children:d.jsx(nm,{"aria-hidden":"true"})})]})]})}function Hh({title:n,items:r}){const{trackRef:s,canPrev:a,canNext:l,syncScrollState:u,scrollByDirection:f}=Jg();return d.jsxs("div",{className:"rivo-cat-section",children:[d.jsx($g,{title:n,canPrev:a,canNext:l,onPrev:()=>f(-1),onNext:()=>f(1)}),d.jsx("div",{ref:s,className:"rivo-card-track",onScroll:u,children:r.map(h=>d.jsxs("div",{className:"rivo-card-item",children:[d.jsx("div",{className:"rivo-card-box",children:d.jsx("img",{src:encodeURI(h.src),alt:h.label,className:"rivo-card-img",loading:"lazy"})}),d.jsx("span",{className:"rivo-card-label",children:h.label})]},h.src))})]})}function mb(){return d.jsxs("svg",{viewBox:"0 0 100 100",className:"rivo-qr-svg","aria-hidden":"true",shapeRendering:"crispEdges",children:[d.jsx("rect",{width:"100",height:"100",fill:"#ffffff"}),d.jsx("path",{fill:"#0b0c0e",d:"M6 6h26v26H6zm4 4v18h18V10zm4 4h10v10H14zM68 6h26v26H68zm4 4v18h18V10zm4 4h10v10H76zM6 68h26v26H6zm4 4v18h18V72zm4 4h10v10H14z"}),d.jsx("path",{fill:"#0b0c0e",d:"M38 8h6v6h-6zm10 0h6v12h-6zm10 6h6v6h-6zM38 20h12v6H38zm16 4h6v8h-6zM8 38h10v6H8zm14 0h8v10h-8zm14 2h8v6h-8zm14-2h10v6H50zm16 0h10v8H66zm16 2h12v6H82zM12 50h12v6H12zm18 0h10v10H30zm16 4h12v6H46zm18-2h8v10h-8zm14 2h12v6H78zM38 64h8v8h-8zm12 2h10v6H50zm16-2h10v10H66zm16 4h10v6H82zM38 78h10v6H38zm14 0h8v12h-8zm12 2h12v6H64zm16 2h10v8H80zM40 88h6v6h-6zm20 0h10v6H60z"})]})}function gb(){const{openAppModal:n}=eu();return d.jsxs("div",{className:"rivo-app-banner",role:"button",tabIndex:0,"aria-label":"Get the RIVO App",onClick:n,onKeyDown:r=>{(r.key==="Enter"||r.key===" ")&&(r.preventDefault(),n())},children:[d.jsxs("div",{className:"rivo-app-left",children:[d.jsx("div",{className:"rivo-app-brand",children:d.jsx("img",{src:"/a.png",alt:"RIVO",className:"rivo-app-logo"})}),d.jsx("h3",{className:"rivo-app-heading",children:"Get the RIVO App now!"}),d.jsx("p",{className:"rivo-app-sub",children:"For best offers and discounts curated specially for you."})]}),d.jsxs("div",{className:"rivo-app-right",children:[d.jsx("img",{src:encodeURI("/dish/Gemini_Generated_Image_bhmc1cbhmc1cbhmc (2).png"),alt:"","aria-hidden":"true",className:"rivo-float-item rivo-float-top-left"}),d.jsx("img",{src:"/dish/Gemini_Generated_Image_bhmc1cbhmc1cbhmc.png",alt:"","aria-hidden":"true",className:"rivo-float-item rivo-float-bottom-left"}),d.jsx("img",{src:"/dish/Gemini_Generated_Image_d9kxt4d9kxt4d9kx.png",alt:"","aria-hidden":"true",className:"rivo-float-item rivo-float-top-right"}),d.jsx("img",{src:"/fresh/Gemini_Generated_Image_9teua29teua29teu.png",alt:"","aria-hidden":"true",className:"rivo-float-item rivo-float-bottom-right"}),d.jsx("div",{className:"rivo-phone-frame",children:d.jsxs("div",{className:"rivo-phone-screen",children:[d.jsx("div",{className:"rivo-phone-notch","aria-hidden":"true"}),d.jsxs("div",{className:"rivo-qr-box",children:[d.jsx(mb,{}),d.jsx("span",{className:"rivo-qr-badge",children:"Coming Soon"})]}),d.jsx("span",{className:"rivo-qr-caption",children:"Coming Soon"})]})})]})]})}function vb(){const n=Jg();return d.jsx("div",{className:"rivo-catalog-band",children:d.jsxs("div",{className:"rivo-catalog-inner",children:[d.jsxs("div",{className:"rivo-cat-section",children:[d.jsx($g,{title:"Order our best food options",canPrev:n.canPrev,canNext:n.canNext,onPrev:()=>n.scrollByDirection(-1),onNext:()=>n.scrollByDirection(1)}),d.jsx("div",{ref:n.trackRef,className:"rivo-dish-track",onScroll:n.syncScrollState,children:fb.map(r=>d.jsxs("div",{className:"rivo-dish-item",children:[d.jsx("div",{className:"rivo-dish-img-wrap",children:d.jsx("img",{src:encodeURI(r.src),alt:r.label,className:"rivo-dish-img",loading:"lazy"})}),d.jsx("span",{className:"rivo-dish-label",children:r.label})]},r.src))})]}),d.jsx(Hh,{title:"Shop fresh vegetables on RIVO",items:pb}),d.jsx(Hh,{title:"Move parcels & cargo with RIVO",items:hb}),d.jsx(gb,{})]})})}const Kh={signal:{light:{paper:"#ffffff",ink:"#e10e17",onInk:"#ffffff"},dark:{paper:"#140c0c",ink:"#ff4a3d",onInk:"#140c0c"}},cobalt:{light:{paper:"#f6f7ff",ink:"#1d3cf5",onInk:"#ffffff"},dark:{paper:"#0b1030",ink:"#7b8cff",onInk:"#0b1030"}},moss:{light:{paper:"#f4f6ef",ink:"#1f4d2b",onInk:"#f4f6ef"},dark:{paper:"#0e1a12",ink:"#8fd19e",onInk:"#0e1a12"}},carbon:{light:{paper:"#f3f3f1",ink:"#111111",onInk:"#f3f3f1"},dark:{paper:"#131313",ink:"#f1f1ee",onInk:"#131313"}}};function yb(n){return n.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,64)||"question"}function xb(n,r){const s={};return n.map((a,l)=>{const u=r[l]||yb(a);return s[u]=(s[u]||0)+1,s[u]>1?u+"-"+s[u]:u})}function _u(n){return n.toLowerCase().split(/\s+/).filter(Boolean)}function wc(n,r){const s=_u(r);if(!s.length)return!0;const a=n.toLowerCase();return s.every(l=>a.includes(l))}function wb(n,r){const s=_u(r);if(!s.length||!n)return[{text:n,hit:!1}];const a=n.toLowerCase(),l=new Array(n.length).fill(!1);for(const f of s){let h=a.indexOf(f);for(;h>-1;){for(let g=h;g<h+f.length;g++)l[g]=!0;h=a.indexOf(f,h+1)}}const u=[];for(let f=0;f<n.length;f++){const h=u[u.length-1];h&&h.hit===l[f]?h.text+=n[f]:u.push({text:n[f],hit:l[f]})}return u}function kb(n,r,s=44){const a=_u(r);if(!a.length||!n)return"";const l=n.toLowerCase();let u=-1;for(const g of a){const v=l.indexOf(g);v>-1&&(u<0||v<u)&&(u=v)}if(u<0)return"";let f=Math.max(0,u-s),h=Math.min(n.length,u+s*2);return f>0&&(f=n.indexOf(" ",f)+1||f),h<n.length&&(h=n.lastIndexOf(" ",h)>u?n.lastIndexOf(" ",h):h),(f>0?"…":"")+n.slice(f,h).trim()+(h<n.length?"…":"")}function bb(n,r,s,a=""){if(n===void 0)return[];const l=Array.isArray(n)?n:[n],u=[];for(const f of l){const h=typeof f=="string"?r.includes(f)?f:r.includes(a+f)?a+f:void 0:void 0,g=typeof f=="number"?r[f]:h;g&&!u.includes(g)&&u.push(g)}return s?u.slice(0,1):u}function Sb(n,r,s){return s?n==="ArrowDown"?(r+1)%s:n==="ArrowUp"?(r-1+s)%s:n==="Home"?0:n==="End"?s-1:-1:-1}function kc(n){const r=n/255;return r<=.03928?r/12.92:Math.pow((r+.055)/1.055,2.4)}function Yh(n){let r=n.trim().replace("#","");if(r.length===3&&(r=r[0]+r[0]+r[1]+r[1]+r[2]+r[2]),!/^[0-9a-f]{6}$/i.test(r))return NaN;const s=kc(parseInt(r.slice(0,2),16)),a=kc(parseInt(r.slice(2,4),16)),l=kc(parseInt(r.slice(4,6),16));return .2126*s+.7152*a+.0722*l}function bc(n,r){const s=Yh(n),a=Yh(r);return Number.isNaN(s)||Number.isNaN(a)?NaN:(Math.max(s,a)+.05)/(Math.min(s,a)+.05)}function Xh(n,r){const s=bc(n,r);return Number.isNaN(s)||s>=4.5?r:bc(n,"#ffffff")>=bc(n,"#111111")?"#ffffff":"#111111"}const Cb=typeof window<"u"?S.useLayoutEffect:S.useEffect;function Jc(n){return n==null||typeof n=="boolean"?"":typeof n=="string"||typeof n=="number"?String(n):Array.isArray(n)?n.map(Jc).join(" "):S.isValidElement(n)?Jc(n.props.children):""}function Sc({text:n,query:r}){const s=wb(n,r);return d.jsx(d.Fragment,{children:s.map((a,l)=>a.hit?d.jsx("mark",{className:"stf-mark",children:a.text},l):d.jsx(S.Fragment,{children:a.text},l))})}function jb(){return d.jsx("span",{className:"stf-cell","aria-hidden":"true",children:d.jsx("svg",{className:"stf-plus",viewBox:"0 0 32 32",fill:"none",children:d.jsx("path",{d:"M16 1v30M1 16h30",stroke:"currentColor",strokeWidth:"2"})})})}const Eb=[{question:"What files should I send?",answer:"One PDF with a page per ink colour, each in greyscale. Pure black prints at full strength and grey prints as a screen, so set tints in grey, not in colour. Add 3 mm bleed and keep text 5 mm from the trim."},{question:"How many ink colours can one print have?",answer:"Up to five. We run two machines with five drums between them, and every colour is its own pass through the press. Each extra colour adds about a day to the job."},{question:"Why does every copy look slightly different?",answer:"Risograph is a stencil process. Layers can drift a millimetre or two against each other and solid areas pick up a little texture. That is the look. If a job needs exact registration, it belongs on an offset press."},{question:"Which papers can you print on?",answer:"Uncoated stock from 90 to 300 gsm, in white, natural and about thirty colours. Soy ink never fully dries on coated or glossy paper, so we will not run it."},{question:"What is the smallest run you take?",answer:"Fifty copies. Every colour needs its own master, and below fifty the masters cost more than the printing. Zines, posters and postcards can share masters in one batch."},{question:"How long does an order take?",answer:"Five working days from the moment you approve the proof. Rush jobs ship in two working days for 30 percent more, when the drums are free."},{question:"Can I see a proof before the full run?",answer:"A digital proof is free and arrives within a day. A printed proof costs £18, and we take it off the final invoice if you go ahead."},{question:"Do you ship outside the UK?",answer:"Yes, tracked to Europe and North America. Prints travel flat between greyboard, and rolled posters go in a tube only if you ask for one."}],Ab=`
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
`;function Tb({text:n,id:r,slit:s}){let a=0;const l=n.split(`
`);return d.jsx("h2",{className:"stf-title",id:r,"aria-label":l.join(" "),"data-slit":s?"true":"false",children:l.map((u,f)=>d.jsx("span",{className:"stf-line","aria-hidden":"true",children:u.split(" ").map((h,g,v)=>d.jsxs(S.Fragment,{children:[d.jsx("span",{className:"stf-word",children:Array.from(h).map((y,w)=>d.jsx("span",{className:"stf-ch",style:{"--i":a++},children:y},w))}),g<v.length-1?" ":null]},g))},f))})}function Nb({items:n=Eb,headline:r=`Before you
send files`,slit:s=.42,intro:a="Riso is a stencil process with soy ink and real drums. Most surprises start with file setup, so here is what to know first.",preset:l="signal",palette:u,darkPalette:f,theme:h="auto",type:g="single",defaultOpen:v=0,open:y,idPrefix:w="",search:b=!0,searchLabel:M="Search the answers",categories:C,ticker:T,contact:E={prompt:"Still have a question?",label:"Email the press room",href:"mailto:hello@drumroom.press"},copyLinks:G=!0,syncHash:K=!1,minHeight:_=0,displayFont:q='"Inter Display", Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", "Helvetica Neue", "Arial Black", Arial, sans-serif',textFont:ie='Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", "Helvetica Neue", Arial, sans-serif',onOpenChange:X,ariaLabel:D,className:O,style:te}){const ae=S.useId().replace(/[^a-zA-Z0-9_-]/g,""),ge=S.useRef(null),pe=S.useRef([]),he=S.useRef({}),fe=g==="single",Ie=S.useMemo(()=>xb(n.map(oe=>oe.question),n.map(oe=>oe.id)).map(oe=>w+oe),[n,w]),Te=S.useMemo(()=>n.map(oe=>oe.answerText??Jc(oe.answer)),[n]),ue=S.useMemo(()=>n.map((oe,ke)=>oe.question+" "+Te[ke]),[n,Te]),[H,Y]=S.useState(()=>bb(v,Ie,fe,w)),R=y??H,x=S.useRef(R);x.current=R;const A=S.useRef(!1);A.current=y!==void 0;const B=S.useRef(X);B.current=X;const W=S.useCallback(oe=>{var ke;A.current||Y(oe),(ke=B.current)==null||ke.call(B,oe)},[]),[Z,U]=S.useState([]),[Q,F]=S.useState(""),[I,J]=S.useState(null),[de,re]=S.useState(null),[ne,ve]=S.useState(!1),[Pe,Ne]=S.useState("pending"),_e=S.useCallback(()=>typeof window<"u"&&!!window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,[]);S.useEffect(()=>{const oe=ge.current;if(!oe||_e()||typeof IntersectionObserver>"u"){Ne("done");return}const ke=new IntersectionObserver($e=>{$e.some(yt=>yt.isIntersecting)&&(requestAnimationFrame(()=>Ne("done")),ke.disconnect())},{threshold:.15});ke.observe(oe);const De=window.setTimeout(()=>Ne("done"),2500);return()=>{ke.disconnect(),window.clearTimeout(De)}},[_e]),S.useEffect(()=>{const oe=()=>{const ke=decodeURIComponent(location.hash.replace(/^#/,""));if(!ke||!Ie.includes(ke))return;const De=x.current;De.includes(ke)||W(fe?[ke]:[...De,ke]);const $e=Ie.indexOf(ke);window.setTimeout(()=>{var yt;return(yt=pe.current[$e])==null?void 0:yt.scrollIntoView({block:"center",behavior:_e()?"auto":"smooth"})},60)};return oe(),window.addEventListener("hashchange",oe),()=>window.removeEventListener("hashchange",oe)},[Ie,fe,_e,W]),S.useEffect(()=>{const oe=he.current;return()=>Object.values(oe).forEach(ke=>window.clearTimeout(ke))},[]);const Fe=S.useCallback(oe=>{if(oe.length&&!_e()){U(ke=>[...ke.filter(De=>!oe.includes(De)),...oe]);for(const ke of oe)window.clearTimeout(he.current[ke]),he.current[ke]=window.setTimeout(()=>{U(De=>De.filter($e=>$e!==ke))},300)}},[_e]),Ke=S.useRef(R),qe=R.join("|");Cb(()=>{const oe=Ke.current,ke=x.current;Ke.current=ke;const De=ke.filter($e=>!oe.includes($e));if(De.length){for(const $e of De)window.clearTimeout(he.current[$e]);U($e=>$e.filter(yt=>!De.includes(yt)))}Fe(oe.filter($e=>!ke.includes($e)))},[qe,Fe]);const le=oe=>{const ke=R.includes(oe);if(W(ke?R.filter(De=>De!==oe):fe?[oe]:[...R,oe]),K&&typeof history<"u"){const De=decodeURIComponent(location.hash.replace(/^#/,""))===oe;(!ke||De)&&history.replaceState(history.state,"",location.pathname+location.search+(ke?"":"#"+oe))}},P=async oe=>{const ke=location.origin+location.pathname+location.search+"#"+oe;try{await navigator.clipboard.writeText(ke)}catch{const De=document.createElement("textarea");De.value=ke,De.setAttribute("readonly",""),De.style.position="fixed",De.style.opacity="0",document.body.appendChild(De),De.select();try{document.execCommand("copy")}catch{}De.remove()}re(oe),window.clearTimeout(he.current.__copy),he.current.__copy=window.setTimeout(()=>re(null),1800)},xe=S.useMemo(()=>{const oe={};return n.forEach((ke,De)=>{ke.category&&wc(ue[De],Q)&&(oe[ke.category]=(oe[ke.category]||0)+1)}),oe},[n,ue,Q]),me=ue.filter(oe=>wc(oe,Q)).length,we=n.map((oe,ke)=>({it:oe,i:ke,id:Ie[ke]})).filter(({it:oe,i:ke})=>(!I||oe.category===I)&&wc(ue[ke],Q)),Ee=(oe,ke)=>{var $e;const De=Sb(oe.key,ke,we.length);De<0||(oe.preventDefault(),($e=pe.current[we[De].i])==null||$e.focus())},Oe=Kh[l]??Kh.signal,Ge={...Oe.light,...u},He={...Oe.dark,...f},Xe=(u==null?void 0:u.onInk)??(u!=null&&u.ink||u!=null&&u.paper?Xh(Ge.ink,Ge.paper):Ge.onInk),Qe=(f==null?void 0:f.onInk)??(f!=null&&f.ink||f!=null&&f.paper?Xh(He.ink,He.paper):He.onInk),ot=Math.min(.5,Math.max(0,s)),At={"--stf-cut":ot>0?"calc("+(ot*.72).toFixed(3)+"em + 0.05em)":"0px","--stf-paper-l":Ge.paper,"--stf-ink-l":Ge.ink,"--stf-on-l":Xe,"--stf-paper-d":He.paper,"--stf-ink-d":He.ink,"--stf-on-d":Qe,"--stf-display-font":q,"--stf-text-font":ie,minHeight:typeof _=="number"?_+"px":_,...te},Tt=r.split(`
`).join(" "),bt=Q.trim()!==""||I!==null;return d.jsxs("section",{ref:ge,className:"stf"+(O?" "+O:""),"data-theme":h,"data-intro":Pe,"aria-label":D??(r?void 0:"Frequently asked questions"),"aria-labelledby":!D&&r?ae+"-h":void 0,style:At,children:[d.jsx("style",{children:Ab}),d.jsxs("div",{className:"stf-wrap",children:[r?d.jsx(Tb,{text:r,id:ae+"-h",slit:ot>0}):null,T&&T.length?d.jsxs("div",{className:"stf-ticker","data-paused":ne?"true":"false",children:[d.jsx("p",{className:"stf-sr",children:T.join(". ")}),d.jsx("div",{className:"stf-ticker-mask","aria-hidden":"true",children:d.jsx("div",{className:"stf-ticker-track",children:[0,1].map(oe=>d.jsx("div",{className:"stf-ticker-run",children:[...T,...T].map((ke,De)=>d.jsx("span",{children:ke},De))},oe))})}),d.jsx("button",{type:"button",className:"stf-ticker-toggle","aria-label":ne?"Play the moving line":"Pause the moving line","aria-pressed":ne,onClick:()=>ve(oe=>!oe),children:ne?d.jsx("svg",{viewBox:"0 0 14 14","aria-hidden":"true",children:d.jsx("path",{d:"M3.5 2v10l8.5-5z",fill:"currentColor"})}):d.jsx("svg",{viewBox:"0 0 14 14","aria-hidden":"true",children:d.jsx("path",{d:"M3 2h3v10H3zM8 2h3v10H8z",fill:"currentColor"})})})]}):null,a||b?d.jsxs("div",{className:"stf-meta",children:[a?d.jsx("p",{className:"stf-intro",children:a}):d.jsx("span",{}),b?d.jsxs("div",{className:"stf-search",role:"search",children:[d.jsx("label",{htmlFor:ae+"-q",children:M}),d.jsxs("div",{className:"stf-field",children:[d.jsxs("svg",{viewBox:"0 0 20 20",fill:"none","aria-hidden":"true",children:[d.jsx("circle",{cx:"8.5",cy:"8.5",r:"6",stroke:"currentColor",strokeWidth:"1.6"}),d.jsx("path",{d:"m13 13 5 5",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round"})]}),d.jsx("input",{id:ae+"-q",type:"search",autoComplete:"off",spellCheck:!1,value:Q,placeholder:"Try “"+(Mb(n)||"shipping")+"”",onChange:oe=>F(oe.target.value),onKeyDown:oe=>{var ke;oe.key==="Escape"&&Q&&(oe.preventDefault(),F("")),oe.key==="ArrowDown"&&we.length&&(oe.preventDefault(),(ke=pe.current[we[0].i])==null||ke.focus())}}),Q?d.jsx("button",{type:"button",className:"stf-clear",onClick:()=>F(""),children:"Clear"}):null]}),d.jsx("div",{className:"stf-count","aria-live":"polite",children:bt?we.length+" of "+n.length+" questions":""})]}):null]}):null,C&&C.length?d.jsxs("ul",{className:"stf-chips","aria-label":"Filter by topic",children:[d.jsx("li",{children:d.jsxs("button",{type:"button",className:"stf-chip","aria-pressed":I===null,onClick:()=>J(null),children:["All ",d.jsx("small",{children:me})]})}),C.map(oe=>d.jsx("li",{children:d.jsxs("button",{type:"button",className:"stf-chip","aria-pressed":I===oe,onClick:()=>J(I===oe?null:oe),children:[oe," ",d.jsx("small",{children:xe[oe]||0})]})},oe))]}):null,we.length?d.jsx("ul",{className:"stf-list","aria-label":Tt?void 0:"Questions",children:we.map(({it:oe,i:ke,id:De},$e)=>{const yt=R.includes(De),rn=yt?"open":Z.includes(De)?"closing":"closed",Wt=ae+"-b-"+ke,Gn=ae+"-p-"+ke,Tn=Q.trim()&&!yt?kb(Te[ke],Q):"",Un=Ht=>d.jsxs("span",{className:"stf-row"+(Ht?" stf-row--inv":""),"aria-hidden":Ht?"true":void 0,children:[d.jsxs("span",{className:"stf-label",children:[d.jsx(Sc,{text:oe.question,query:Q}),Tn?d.jsx("span",{className:"stf-snippet",children:d.jsx(Sc,{text:Tn,query:Q})}):null]}),d.jsx(jb,{})]});return d.jsxs("li",{id:De,className:"stf-item","data-state":rn,children:[d.jsx("span",{className:"stf-fill","aria-hidden":"true"}),d.jsx("h3",{className:"stf-h",children:d.jsxs("button",{ref:Ht=>{pe.current[ke]=Ht},id:Wt,type:"button",className:"stf-btn","aria-expanded":yt,"aria-controls":Gn,onClick:()=>le(De),onKeyDown:Ht=>Ee(Ht,$e),children:[Un(!1),Un(!0)]})}),d.jsx("div",{className:"stf-panel",id:Gn,role:"region","aria-labelledby":Wt,children:d.jsx("div",{className:"stf-panel-in",children:d.jsxs("div",{className:"stf-answer",children:[d.jsx("div",{className:"stf-text",children:typeof oe.answer=="string"?d.jsx("p",{children:d.jsx(Sc,{text:oe.answer,query:Q})}):oe.answer}),G||oe.category?d.jsxs("div",{className:"stf-tools",children:[oe.category?d.jsx("span",{className:"stf-tag",children:oe.category}):null,G?d.jsx("button",{type:"button",className:"stf-copy",onClick:()=>P(De),children:de===De?"Link copied":"Copy link"}):null]}):null]})})})]},De)})}):d.jsxs("div",{className:"stf-empty",role:"status",children:[d.jsxs("p",{children:["Nothing here matches “",Q.trim()||I,"”."]}),d.jsx("button",{type:"button",className:"stf-copy stf-reset",onClick:()=>{F(""),J(null)},children:"Show every question"})]}),E?d.jsxs("div",{className:"stf-contact",children:[d.jsx("p",{children:E.prompt}),d.jsxs("a",{className:"stf-cta",href:E.href,onClick:E.onClick,children:[d.jsxs("span",{children:[E.label," ",d.jsx(Qh,{})]}),d.jsxs("span",{"aria-hidden":"true",children:[E.label," ",d.jsx(Qh,{})]})]})]}):null,d.jsx("span",{className:"stf-sr","aria-live":"polite",children:de?"Link copied":""})]})]})}function Qh(){return d.jsx("svg",{viewBox:"0 0 18 18",fill:"none","aria-hidden":"true",children:d.jsx("path",{d:"M3 9h11M10 4.5 14.5 9 10 13.5",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"})})}function Mb(n){const r=new Set(["what","which","where","when","does","should","could","would","every","there","their","about","before","after","your","from","with","have","this","that","many","much","long","take","make","copy","look","slightly","different"]);for(const s of n.slice(1))for(const a of s.question.toLowerCase().replace(/[^a-z\s]/g,"").split(/\s+/))if(a.length>4&&!r.has(a))return a;return""}const Cc=["Orders","Delivery","Partners","Payments"];function Rb(){const{t:n}=fr(),{openAppModal:r}=eu(),s=n.closing.faqs.map((a,l)=>({question:a.q,answer:a.a,category:Cc[l%Cc.length]}));return d.jsx("div",{id:"faq",children:d.jsx(Nb,{items:s,headline:n.faq.headline,intro:n.faq.intro,ticker:n.faq.ticker,searchLabel:n.faq.searchLabel,categories:Cc,idPrefix:"faq-",defaultOpen:0,copyLinks:!0,palette:{paper:"#f6f4f0",ink:"#171412",onInk:"#f6f4f0"},theme:"light",contact:{prompt:n.faq.contactPrompt,label:n.faq.contactLabel,href:"#footer",onClick:a=>{a.preventDefault(),r()}},displayFont:'"Inter", "Inter Tight", ui-sans-serif, system-ui, sans-serif',textFont:'"Figtree", "Inter Tight", ui-sans-serif, system-ui, sans-serif'})})}const jc="cubic-bezier(0.2, 0.8, 0.2, 1)",Ib="cubic-bezier(0.55, 0, 0.8, 0.4)",bn={lead:300,stagger:70,letter:620,reflection:400,drop:400,statusAfter:500,clocksAfter:300},Zh="clamp(72px, 15vw, 220px)",Jh={ok:"bg-chart-2",warn:"bg-chart-4",down:"bg-destructive"};function Pb(){const[n,r]=S.useState(!0);return S.useEffect(()=>{const s=window.matchMedia("(prefers-reduced-motion: reduce)"),a=()=>r(s.matches);return a(),s.addEventListener("change",a),()=>s.removeEventListener("change",a)},[]),n}function Lb(n,r){try{return new Intl.DateTimeFormat("en-US",{hour:"2-digit",minute:"2-digit",hourCycle:"h23",timeZone:r}).format(n)}catch{return"--:--"}}function ur(n){return!!n&&typeof n.animate=="function"}function Ob({wordmark:n,brand:r,columns:s,status:a,offices:l,newsletter:u,socials:f,legal:h,reflection:g=!0,reveal:v="inView",revealed:y,defaultRevealed:w=!1,onRevealEnd:b,className:M="",ref:C,...T}){const E=Pb(),G=S.useId(),[K,_]=S.useState(w),q=y??K,ie=y!==void 0,[X,D]=S.useState(!1),[O,te]=S.useState(-1),[ae,ge]=S.useState({descent:0,fit:0}),[pe,he]=S.useState(0),[fe,Ie]=S.useState("idle"),Te=S.useRef(null),ue=S.useRef(null),H=S.useRef(null),Y=S.useRef(null),R=S.useRef(null),x=S.useRef([]),A=S.useRef(null),B=S.useRef(null),W=S.useRef(null),Z=S.useRef([]),U=S.useRef(null),Q=S.useRef([]),F=S.useRef([]),I=S.useRef(null),J=S.useRef(b);J.current=b;const de=S.useMemo(()=>[...n],[n]),re=bn.lead+Math.max(0,de.length-1)*bn.stagger+bn.letter;S.useEffect(()=>{if(ie||v==="manual")return;if(v==="mount"){_(!0);return}const le=Te.current;if(!le||typeof IntersectionObserver>"u"){_(!0);return}const P=new IntersectionObserver(xe=>{var me;for(const we of xe){const Ee=((me=we.rootBounds)==null?void 0:me.height)??window.innerHeight;we.isIntersecting&&(we.intersectionRatio>=.5||we.intersectionRect.height>=Ee*.5)&&(_(!0),P.disconnect())}},{threshold:[0,.25,.5,.75,1]});return P.observe(le),()=>P.disconnect()},[ie,v]),S.useLayoutEffect(()=>{const le=ue.current,P=H.current,xe=Y.current;if(!le||!P||!xe)return;const me=()=>{le.style.fontSize=Zh;const Ee=le.clientWidth,Oe=P.scrollWidth,Ge=Number.parseFloat(getComputedStyle(le).fontSize)||72,He=Ee>0&&Oe>Ee?Math.max(24,Math.floor(Ge*(Ee/Oe)*10)/10):0;He&&(le.style.fontSize=`${He}px`);const Xe=P.getBoundingClientRect(),Qe=xe.getBoundingClientRect(),ot=Math.max(0,Math.round((Xe.bottom-Qe.top)*10)/10);ge(At=>At.descent===ot&&At.fit===He?At:{descent:ot,fit:He})};if(me(),typeof ResizeObserver>"u")return;const we=new ResizeObserver(()=>me());return we.observe(le,{box:"border-box"}),()=>we.disconnect()},[n]),S.useLayoutEffect(()=>{const le=I.current;if(I.current=q,le===q)return;for(const Ee of Q.current)Ee.cancel();Q.current=[];for(const Ee of F.current)window.clearTimeout(Ee);F.current=[];const P=x.current.slice(0,de.length),xe=R.current,me=!E&&P.every(Ee=>ur(Ee));if(q){if(!me){D(!0),F.current.push(window.setTimeout(()=>{var Oe;return(Oe=J.current)==null?void 0:Oe.call(J)},0));return}const Ee=P.map((Oe,Ge)=>Oe.animate([{transform:"translateY(110%)"},{transform:"translateY(0%)"}],{duration:bn.letter,delay:bn.lead+Ge*bn.stagger,easing:jc,fill:"backwards"}));if(Q.current.push(...Ee),ur(xe)){const Oe=getComputedStyle(xe).opacity;Q.current.push(xe.animate([{opacity:0},{opacity:Oe}],{duration:bn.reflection,delay:re+100,easing:"ease-out",fill:"backwards"}))}Promise.all(Ee.map(Oe=>Oe.finished)).then(()=>{var Oe;return(Oe=J.current)==null?void 0:Oe.call(J)},()=>{}),F.current.push(window.setTimeout(()=>D(!0),re+bn.statusAfter));return}if(le===null||!me)return;const we=P.length-1;if(P.forEach((Ee,Oe)=>{Q.current.push(Ee.animate([{transform:"translateY(0%)"},{transform:"translateY(110%)"}],{duration:bn.drop,delay:(we-Oe)*20,easing:Ib,fill:"backwards"}))}),ur(xe)){const Ee=xe.getAnimations().length?"0":getComputedStyle(xe).opacity;Q.current.push(xe.animate([{opacity:Ee==="0"?0:Ee},{opacity:0}],{duration:200,easing:"ease-out",fill:"backwards"}))}},[q,E,de.length,re]),S.useLayoutEffect(()=>{if(!X)return;const le=A.current,P=B.current,xe=W.current,me=Z.current.filter(Ee=>!!Ee);if(E||!ur(le))return;const we=[];return we.push(le.animate([{transform:"scale(0)"},{transform:"scale(1)"}],{duration:200,easing:jc,fill:"backwards"})),ur(xe)&&we.push(xe.animate([{opacity:0},{opacity:1}],{duration:320,delay:120,easing:"ease-out",fill:"backwards"})),me.forEach((Ee,Oe)=>{ur(Ee)&&we.push(Ee.animate([{transform:"translateY(100%)"},{transform:"translateY(0%)"}],{duration:380,delay:bn.clocksAfter+Oe*120,easing:jc,fill:"backwards"}))}),ur(P)&&we.push(P.animate([{transform:"scale(1)",opacity:.55},{transform:"scale(2.1)",opacity:0}],{duration:2400,delay:400,iterations:Number.POSITIVE_INFINITY,easing:"ease-out"})),()=>{for(const Ee of we)Ee.cancel()}},[X,E]);const ne=(l??[]).map(le=>le.timeZone).join("|");S.useEffect(()=>{if(!ne)return;let le=0;const P=()=>{he(Date.now()),le=window.setTimeout(P,6e4-Date.now()%6e4+20)};return P(),()=>window.clearTimeout(le)},[ne]),S.useEffect(()=>()=>{for(const le of Q.current)le.cancel();for(const le of F.current)window.clearTimeout(le)},[]);const ve=le=>{var xe;te(le);const P=((xe=x.current[le])==null?void 0:xe.firstElementChild)??null;E||!ur(P)||P.getAnimations().length||P.animate([{backgroundPosition:"0% 0%"},{backgroundPosition:"100% 0%"}],{duration:640,easing:"cubic-bezier(0.4, 0, 0.2, 1)"})},Pe=async le=>{if(le.preventDefault(),!u||fe==="sending"||fe==="done")return;const P=U.current,xe=(P==null?void 0:P.value.trim())??"";if(!P||!P.checkValidity()||!xe){Ie("invalid");return}Ie("sending");try{await u.onSubscribe(xe),Ie("done")}catch{Ie("idle")}},Ne=(a==null?void 0:a.tone)??"ok",_e=ae.descent,Fe=Math.max(0,_e-3),Ke=ae.fit?`${ae.fit}px`:Zh,qe=pe?new Date(pe):null;return d.jsx("footer",{...T,ref:le=>{Te.current=le,typeof C=="function"?C(le):C&&typeof C=="object"&&(C.current=le)},"data-slot":"wordmark-reveal-footer","data-revealed":q?"true":"false","data-lit":X?"true":"false","data-reveal":v,className:`@container relative flex w-full flex-col bg-background text-foreground ${M}`,children:d.jsxs("div",{className:"mx-auto flex w-full max-w-[1200px] flex-1 flex-col px-6 pt-8 @3xl:px-10 @3xl:pt-10",children:[d.jsxs("div",{className:"grid gap-8 @2xl:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] @2xl:gap-10",children:[r&&d.jsxs("div",{"data-brand":!0,className:"max-w-[340px]",children:[d.jsx("div",{className:"flex items-center gap-2.5",children:r.logoSrc?d.jsx("img",{src:r.logoSrc,alt:r.name,className:"h-9 w-auto max-w-[160px] rounded-md object-contain",onError:le=>{const P=le.currentTarget;P.dataset.fallbackApplied||!r.logoFallbackSrc||(P.dataset.fallbackApplied="true",P.src=r.logoFallbackSrc)}}):d.jsxs(d.Fragment,{children:[r.mark&&d.jsx("span",{"aria-hidden":"true",className:"inline-flex size-7 items-center justify-center text-foreground [&_svg]:size-7",children:r.mark}),d.jsx("span",{className:"text-[15px] font-semibold tracking-tight",children:r.name})]})}),d.jsx("p",{className:"mt-3 text-sm leading-relaxed text-muted-foreground",children:r.blurb}),u&&d.jsxs("form",{"data-newsletter":!0,"data-status":fe,noValidate:!0,onSubmit:Pe,className:"mt-4 flex items-stretch gap-2",children:[d.jsxs("div",{className:"min-w-0 flex-1",children:[d.jsx("label",{htmlFor:`${G}-email`,className:"sr-only",children:u.label??"Email address"}),d.jsx("input",{ref:U,id:`${G}-email`,name:"email",type:"email",required:!0,autoComplete:"email",placeholder:u.placeholder??"you@company.com","aria-invalid":fe==="invalid"?"true":void 0,"aria-describedby":fe==="invalid"?`${G}-email-error`:void 0,disabled:fe==="done"||fe==="sending",onChange:()=>{fe==="invalid"&&Ie("idle")},className:`h-9 w-full min-w-0 rounded-lg border bg-background px-3 text-sm outline-none transition-colors motion-reduce:transition-none placeholder:text-muted-foreground/70 focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-70 ${fe==="invalid"?"border-destructive":"border-border"}`}),fe==="invalid"&&d.jsx("p",{id:`${G}-email-error`,className:"mt-1 text-xs text-destructive",children:"Enter a valid email address."})]}),d.jsxs("button",{type:"submit","data-subscribe":!0,"aria-label":fe==="done"?u.doneLabel??"Subscribed":void 0,className:`inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-lg px-3.5 text-sm font-medium outline-none transition-[background-color,color,width] duration-300 motion-reduce:transition-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background ${fe==="done"?"bg-muted text-foreground":"bg-primary text-primary-foreground hover:bg-primary/90"}`,children:[fe==="sending"&&d.jsx(yy,{className:"size-4 animate-spin motion-reduce:animate-none","aria-hidden":"true"}),fe==="done"?d.jsx(sm,{className:"size-4 text-chart-2","aria-hidden":"true"}):null,fe==="done"?u.doneLabel??"Subscribed":u.buttonLabel??"Subscribe"]}),d.jsx("p",{className:"sr-only","aria-live":"polite",children:fe==="done"?u.doneLabel??"Subscribed":""})]})]}),d.jsx("div",{className:`grid gap-6 ${s.length>=3?"grid-cols-3":s.length===2?"grid-cols-2":"grid-cols-1"}`,children:s.map(le=>d.jsxs("nav",{"aria-label":le.title,"data-column":!0,children:[d.jsx("p",{className:"text-xs font-medium uppercase tracking-wide text-muted-foreground",children:le.title}),d.jsx("ul",{className:"mt-3 space-y-2",children:le.links.map(P=>d.jsx("li",{children:d.jsx("a",{href:P.href,className:"inline-block rounded-sm text-sm text-foreground/80 outline-none transition-colors motion-reduce:transition-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",children:P.label})},P.label))})]},le.title))})]}),(a||l&&l.length>0)&&d.jsxs("div",{"data-band":!0,className:"mt-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-border py-3 text-xs @3xl:mt-10",children:[a&&d.jsxs("p",{role:"status","data-status-indicator":!0,"data-tone":Ne,className:"flex items-center gap-2.5 text-foreground/80",children:[d.jsxs("span",{className:"relative inline-flex size-2.5 items-center justify-center",children:[d.jsx("span",{ref:B,"aria-hidden":"true","data-halo":!0,className:`absolute inset-0 rounded-full ${Jh[Ne]} ${X&&!E?"":"opacity-0"}`}),d.jsx("span",{ref:A,"data-dot":!0,className:`relative size-2.5 rounded-full ${Jh[Ne]}`,style:{transform:X?"scale(1)":"scale(0)"}})]}),d.jsx("span",{ref:W,style:{opacity:X?1:0},children:X?a.label:""})]}),l&&l.length>0&&d.jsx("ul",{"data-offices":!0,"aria-label":"Office hours",className:"flex flex-wrap items-center gap-x-4 gap-y-1 tabular-nums text-muted-foreground",children:l.map((le,P)=>d.jsx("li",{"data-office":le.timeZone,className:"overflow-hidden leading-5",children:d.jsxs("span",{ref:xe=>{Z.current[P]=xe},className:"inline-flex items-baseline gap-1.5 will-change-transform",style:{transform:X?"translateY(0%)":"translateY(100%)"},children:[d.jsx("span",{children:le.city}),d.jsx("span",{"data-office-time":!0,className:"font-medium text-foreground/80",children:qe?Lb(qe,le.timeZone):""})]})},le.timeZone+le.city))})]}),d.jsxs("div",{ref:ue,"data-wordmark":!0,role:"img","aria-label":n,onPointerLeave:()=>te(-1),className:"relative mt-auto select-none pt-8 text-center font-extrabold @3xl:pt-12 leading-none tracking-[-0.04em] [--glint:color-mix(in_oklch,var(--color-foreground)_42%,var(--color-background))] [--wm:var(--color-foreground)] dark:[--glint:var(--color-foreground)] dark:[--wm:color-mix(in_oklch,var(--color-foreground)_90%,transparent)]",style:{fontSize:Ke},children:[d.jsxs("div",{ref:H,"data-row":!0,className:"relative whitespace-nowrap",style:{clipPath:`inset(-100% -0.05em ${Fe}px -0.05em)`,marginBottom:`${-Fe}px`},children:[de.map((le,P)=>d.jsx("span",{ref:xe=>{x.current[P]=xe},"data-letter":P,"aria-hidden":"true",onPointerEnter:()=>ve(P),className:"inline-block will-change-transform",style:{transform:q?"translateY(0%)":"translateY(110%)"},children:d.jsx("span",{"data-glyph":!0,className:"inline-block transition-transform duration-150 ease-out will-change-transform motion-reduce:transition-none",style:{padding:"0.08em 0.02em",margin:"-0.08em -0.02em",transform:O===P?"translateY(-6px)":"translateY(0px)",color:"var(--wm)",backgroundImage:"linear-gradient(105deg, var(--wm) 0%, var(--wm) 46%, var(--glint) 50%, var(--wm) 54%, var(--wm) 100%)",backgroundSize:"250% 100%",backgroundPosition:"0% 0%",backgroundClip:"text",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"},children:le===" "?" ":le})},`${P}-${le}`)),d.jsx("span",{ref:Y,"aria-hidden":"true","data-baseline":!0,className:"inline-block h-0 w-0 align-baseline"})]}),d.jsx("div",{"data-floor":!0,"aria-hidden":"true",className:"relative h-px w-full bg-border"}),g&&d.jsx("div",{ref:R,"data-reflection":!0,"aria-hidden":"true",className:"relative overflow-hidden opacity-[0.14] dark:opacity-10",style:{height:"0.42em",maskImage:"linear-gradient(to bottom, black 0%, transparent 92%)",WebkitMaskImage:"linear-gradient(to bottom, black 0%, transparent 92%)",opacity:q?void 0:0},children:d.jsx("div",{"data-mirror-row":!0,className:"whitespace-nowrap",style:{transform:"scaleY(-1)",marginTop:`${-Fe-1}px`},children:de.map((le,P)=>d.jsx("span",{"data-mirror":P,className:"inline-block transition-transform duration-150 ease-out will-change-transform motion-reduce:transition-none",style:{padding:"0.08em 0.02em",margin:"-0.08em -0.02em",transform:O===P?"translateY(-6px)":"translateY(0px)",color:"var(--wm)",filter:"blur(1px)"},children:le===" "?" ":le},`${P}-${le}`))})})]}),d.jsxs("div",{"data-legal":!0,className:"flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-4 text-xs text-muted-foreground",children:[d.jsxs("div",{className:"flex flex-wrap items-center gap-x-4 gap-y-1",children:[r&&d.jsxs("span",{children:["© ",new Date().getFullYear()," ",r.name]}),h==null?void 0:h.map(le=>d.jsx("a",{href:le.href,className:"rounded-sm outline-none transition-colors motion-reduce:transition-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",children:le.label},le.label))]}),f&&f.length>0&&d.jsx("ul",{"aria-label":"Social links",className:"flex items-center gap-1",children:f.map(le=>d.jsx("li",{children:d.jsx("a",{href:le.href,"aria-label":le.label,className:"inline-flex size-8 items-center justify-center rounded-lg outline-none transition-colors motion-reduce:transition-none hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring [&_svg]:size-4",children:le.icon})},le.label))})]})]})})}const Db=[{city:"Dubai",timeZone:"Asia/Dubai"},{city:"Muscat",timeZone:"Asia/Muscat"},{city:"London",timeZone:"Europe/London"},{city:"Singapore",timeZone:"Asia/Singapore"}],Vb=[{label:"RIVO on LinkedIn",href:"https://linkedin.com",icon:d.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[d.jsx("rect",{x:"3",y:"3",width:"18",height:"18",rx:"3"}),d.jsx("path",{d:"M8 10v6M8 7.5v.01M12 16v-3.5a2 2 0 0 1 4 0V16M12 10v6"})]})},{label:"RIVO on X",href:"https://x.com",icon:d.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round","aria-hidden":"true",children:d.jsx("path",{d:"M4 4l16 16M20 4L4 20"})})},{label:"RIVO on Instagram",href:"https://instagram.com",icon:d.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[d.jsx("rect",{x:"3",y:"3",width:"18",height:"18",rx:"5"}),d.jsx("circle",{cx:"12",cy:"12",r:"4"}),d.jsx("path",{d:"M17 7v.01"})]})},{label:"RIVO on YouTube",href:"https://youtube.com",icon:d.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[d.jsx("rect",{x:"3",y:"5",width:"18",height:"14",rx:"4"}),d.jsx("path",{d:"M10 9.5v5l4.5-2.5Z"})]})}];function Fb(){const{t:n}=fr();return d.jsx(Ob,{id:"footer",wordmark:"RIVO",brand:{name:"RIVO",logoSrc:"/al.png",logoFallbackSrc:"/CC.png",blurb:n.closing.tagline},columns:n.footer.columns,status:{label:n.footer.status,tone:"ok"},offices:Db,newsletter:{placeholder:n.footer.newsletterPlaceholder,buttonLabel:n.footer.newsletterButton,doneLabel:n.footer.newsletterDone,onSubscribe:()=>new Promise(r=>window.setTimeout(r,450))},socials:Vb,legal:n.footer.legal,reveal:"inView",className:"rivo-footer-surface border-t border-border"})}const zb="M12 2.4c1.9 0 3.5 1.6 3.5 3.5 0 2.6-3.5 6.6-3.5 6.6s-3.5-4-3.5-6.6c0-1.9 1.6-3.5 3.5-3.5z";function Uo({fill:n,rotationBase:r=0}){return d.jsx(d.Fragment,{children:[0,72,144,216,288].map(s=>d.jsx("path",{d:zb,fill:n,transform:`rotate(${s+r} 12 12)`},s))})}function _b(){const{t:n}=fr();return d.jsxs("section",{className:"about",id:"about",children:[d.jsxs("div",{className:"about-split",children:[d.jsxs("div",{className:"about-left",children:[d.jsxs("div",{className:"about-copy",children:[d.jsxs("p",{className:"about-pill",children:[d.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",className:"pill-asterisk",children:d.jsx("g",{fill:"#1ce03b",children:d.jsx(Uo,{fill:"#1ce03b"})})}),n.about.pill]}),d.jsxs("h2",{className:"statement statement-split",id:"statement",children:[d.jsxs("span",{className:"tile-row","aria-hidden":"true",children:[d.jsx("span",{className:"tile tile-a",children:d.jsx("svg",{viewBox:"0 0 24 24",children:d.jsx("g",{fill:"#f6f4f0",children:d.jsx(Uo,{fill:"#f6f4f0"})})})}),d.jsx("span",{className:"tile tile-b",children:d.jsx("svg",{viewBox:"0 0 24 24",children:d.jsx("g",{fill:"#f6f4f0",children:d.jsx(Uo,{fill:"#f6f4f0"})})})}),d.jsx("span",{className:"tile tile-c",children:d.jsx("svg",{viewBox:"0 0 24 24",children:d.jsx("g",{fill:"#171412",children:d.jsx(Uo,{fill:"#171412"})})})})]}),n.about.words.map((r,s)=>d.jsxs(S.Fragment,{children:[" ",d.jsx("span",{className:"w",children:r})]},`${r}-${s}`))]})]}),d.jsxs("dl",{className:"stats stats-split",id:"stats",children:[d.jsxs("div",{className:"stat",children:[d.jsxs("dd",{className:"stat-number","data-target":"4","data-suffix":n.about.stats[0].suffix,children:["4",n.about.stats[0].suffix]}),d.jsx("dt",{className:"stat-label",children:n.about.stats[0].label})]}),d.jsxs("div",{className:"stat",children:[d.jsxs("dd",{className:"stat-number","data-target":"0","data-suffix":n.about.stats[1].suffix,children:["0",n.about.stats[1].suffix]}),d.jsx("dt",{className:"stat-label",children:n.about.stats[1].label})]}),d.jsxs("div",{className:"stat",children:[d.jsxs("dd",{className:"stat-number","data-target":"1","data-suffix":n.about.stats[2].suffix,children:["1",n.about.stats[2].suffix]}),d.jsx("dt",{className:"stat-label",children:n.about.stats[2].label})]})]})]}),d.jsx("div",{className:"about-right",children:d.jsx(db,{})})]}),d.jsx("div",{className:"bronze",id:"bronze",children:d.jsx("span",{className:"bronze-streak",id:"bronzeStreak"})}),d.jsx(vb,{})]})}function Bb(){const{lang:n}=fr();return S.useEffect(()=>ny(),[n]),d.jsxs("div",{className:"page",children:[d.jsx(G2,{}),d.jsx(W2,{}),d.jsx(_b,{}),d.jsx(Rb,{}),d.jsx(Fb,{})]})}function Gb(){return d.jsx(ry,{children:d.jsx(jy,{children:d.jsx(Bb,{})})})}ty.createRoot(document.getElementById("root")).render(d.jsx(Gb,{}));
