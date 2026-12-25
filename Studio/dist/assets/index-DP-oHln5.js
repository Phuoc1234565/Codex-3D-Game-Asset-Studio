(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const c of a.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&i(c)}).observe(document,{childList:!0,subtree:!0});function t(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(s){if(s.ep)return;s.ep=!0;const a=t(s);fetch(s.href,a)}})();var mh={exports:{}},ha={},gh={exports:{}},wt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var jm;function ux(){if(jm)return wt;jm=1;var o=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),i=Symbol.for("react.strict_mode"),s=Symbol.for("react.profiler"),a=Symbol.for("react.provider"),c=Symbol.for("react.context"),u=Symbol.for("react.forward_ref"),d=Symbol.for("react.suspense"),f=Symbol.for("react.memo"),p=Symbol.for("react.lazy"),g=Symbol.iterator;function _(k){return k===null||typeof k!="object"?null:(k=g&&k[g]||k["@@iterator"],typeof k=="function"?k:null)}var y={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,E={};function S(k,ee,Pe){this.props=k,this.context=ee,this.refs=E,this.updater=Pe||y}S.prototype.isReactComponent={},S.prototype.setState=function(k,ee){if(typeof k!="object"&&typeof k!="function"&&k!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,k,ee,"setState")},S.prototype.forceUpdate=function(k){this.updater.enqueueForceUpdate(this,k,"forceUpdate")};function x(){}x.prototype=S.prototype;function L(k,ee,Pe){this.props=k,this.context=ee,this.refs=E,this.updater=Pe||y}var I=L.prototype=new x;I.constructor=L,M(I,S.prototype),I.isPureReactComponent=!0;var b=Array.isArray,Y=Object.prototype.hasOwnProperty,B={current:null},D={key:!0,ref:!0,__self:!0,__source:!0};function O(k,ee,Pe){var J,me={},Z=null,de=null;if(ee!=null)for(J in ee.ref!==void 0&&(de=ee.ref),ee.key!==void 0&&(Z=""+ee.key),ee)Y.call(ee,J)&&!D.hasOwnProperty(J)&&(me[J]=ee[J]);var Te=arguments.length-2;if(Te===1)me.children=Pe;else if(1<Te){for(var Ue=Array(Te),$e=0;$e<Te;$e++)Ue[$e]=arguments[$e+2];me.children=Ue}if(k&&k.defaultProps)for(J in Te=k.defaultProps,Te)me[J]===void 0&&(me[J]=Te[J]);return{$$typeof:o,type:k,key:Z,ref:de,props:me,_owner:B.current}}function R(k,ee){return{$$typeof:o,type:k.type,key:ee,ref:k.ref,props:k.props,_owner:k._owner}}function A(k){return typeof k=="object"&&k!==null&&k.$$typeof===o}function F(k){var ee={"=":"=0",":":"=2"};return"$"+k.replace(/[=:]/g,function(Pe){return ee[Pe]})}var oe=/\/+/g;function ne(k,ee){return typeof k=="object"&&k!==null&&k.key!=null?F(""+k.key):ee.toString(36)}function fe(k,ee,Pe,J,me){var Z=typeof k;(Z==="undefined"||Z==="boolean")&&(k=null);var de=!1;if(k===null)de=!0;else switch(Z){case"string":case"number":de=!0;break;case"object":switch(k.$$typeof){case o:case e:de=!0}}if(de)return de=k,me=me(de),k=J===""?"."+ne(de,0):J,b(me)?(Pe="",k!=null&&(Pe=k.replace(oe,"$&/")+"/"),fe(me,ee,Pe,"",function($e){return $e})):me!=null&&(A(me)&&(me=R(me,Pe+(!me.key||de&&de.key===me.key?"":(""+me.key).replace(oe,"$&/")+"/")+k)),ee.push(me)),1;if(de=0,J=J===""?".":J+":",b(k))for(var Te=0;Te<k.length;Te++){Z=k[Te];var Ue=J+ne(Z,Te);de+=fe(Z,ee,Pe,Ue,me)}else if(Ue=_(k),typeof Ue=="function")for(k=Ue.call(k),Te=0;!(Z=k.next()).done;)Z=Z.value,Ue=J+ne(Z,Te++),de+=fe(Z,ee,Pe,Ue,me);else if(Z==="object")throw ee=String(k),Error("Objects are not valid as a React child (found: "+(ee==="[object Object]"?"object with keys {"+Object.keys(k).join(", ")+"}":ee)+"). If you meant to render a collection of children, use an array instead.");return de}function pe(k,ee,Pe){if(k==null)return k;var J=[],me=0;return fe(k,J,"","",function(Z){return ee.call(Pe,Z,me++)}),J}function ie(k){if(k._status===-1){var ee=k._result;ee=ee(),ee.then(function(Pe){(k._status===0||k._status===-1)&&(k._status=1,k._result=Pe)},function(Pe){(k._status===0||k._status===-1)&&(k._status=2,k._result=Pe)}),k._status===-1&&(k._status=0,k._result=ee)}if(k._status===1)return k._result.default;throw k._result}var he={current:null},H={transition:null},ue={ReactCurrentDispatcher:he,ReactCurrentBatchConfig:H,ReactCurrentOwner:B};function re(){throw Error("act(...) is not supported in production builds of React.")}return wt.Children={map:pe,forEach:function(k,ee,Pe){pe(k,function(){ee.apply(this,arguments)},Pe)},count:function(k){var ee=0;return pe(k,function(){ee++}),ee},toArray:function(k){return pe(k,function(ee){return ee})||[]},only:function(k){if(!A(k))throw Error("React.Children.only expected to receive a single React element child.");return k}},wt.Component=S,wt.Fragment=t,wt.Profiler=s,wt.PureComponent=L,wt.StrictMode=i,wt.Suspense=d,wt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ue,wt.act=re,wt.cloneElement=function(k,ee,Pe){if(k==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+k+".");var J=M({},k.props),me=k.key,Z=k.ref,de=k._owner;if(ee!=null){if(ee.ref!==void 0&&(Z=ee.ref,de=B.current),ee.key!==void 0&&(me=""+ee.key),k.type&&k.type.defaultProps)var Te=k.type.defaultProps;for(Ue in ee)Y.call(ee,Ue)&&!D.hasOwnProperty(Ue)&&(J[Ue]=ee[Ue]===void 0&&Te!==void 0?Te[Ue]:ee[Ue])}var Ue=arguments.length-2;if(Ue===1)J.children=Pe;else if(1<Ue){Te=Array(Ue);for(var $e=0;$e<Ue;$e++)Te[$e]=arguments[$e+2];J.children=Te}return{$$typeof:o,type:k.type,key:me,ref:Z,props:J,_owner:de}},wt.createContext=function(k){return k={$$typeof:c,_currentValue:k,_currentValue2:k,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},k.Provider={$$typeof:a,_context:k},k.Consumer=k},wt.createElement=O,wt.createFactory=function(k){var ee=O.bind(null,k);return ee.type=k,ee},wt.createRef=function(){return{current:null}},wt.forwardRef=function(k){return{$$typeof:u,render:k}},wt.isValidElement=A,wt.lazy=function(k){return{$$typeof:p,_payload:{_status:-1,_result:k},_init:ie}},wt.memo=function(k,ee){return{$$typeof:f,type:k,compare:ee===void 0?null:ee}},wt.startTransition=function(k){var ee=H.transition;H.transition={};try{k()}finally{H.transition=ee}},wt.unstable_act=re,wt.useCallback=function(k,ee){return he.current.useCallback(k,ee)},wt.useContext=function(k){return he.current.useContext(k)},wt.useDebugValue=function(){},wt.useDeferredValue=function(k){return he.current.useDeferredValue(k)},wt.useEffect=function(k,ee){return he.current.useEffect(k,ee)},wt.useId=function(){return he.current.useId()},wt.useImperativeHandle=function(k,ee,Pe){return he.current.useImperativeHandle(k,ee,Pe)},wt.useInsertionEffect=function(k,ee){return he.current.useInsertionEffect(k,ee)},wt.useLayoutEffect=function(k,ee){return he.current.useLayoutEffect(k,ee)},wt.useMemo=function(k,ee){return he.current.useMemo(k,ee)},wt.useReducer=function(k,ee,Pe){return he.current.useReducer(k,ee,Pe)},wt.useRef=function(k){return he.current.useRef(k)},wt.useState=function(k){return he.current.useState(k)},wt.useSyncExternalStore=function(k,ee,Pe){return he.current.useSyncExternalStore(k,ee,Pe)},wt.useTransition=function(){return he.current.useTransition()},wt.version="18.3.1",wt}var Xm;function ef(){return Xm||(Xm=1,gh.exports=ux()),gh.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var qm;function hx(){if(qm)return ha;qm=1;var o=ef(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),i=Object.prototype.hasOwnProperty,s=o.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,a={key:!0,ref:!0,__self:!0,__source:!0};function c(u,d,f){var p,g={},_=null,y=null;f!==void 0&&(_=""+f),d.key!==void 0&&(_=""+d.key),d.ref!==void 0&&(y=d.ref);for(p in d)i.call(d,p)&&!a.hasOwnProperty(p)&&(g[p]=d[p]);if(u&&u.defaultProps)for(p in d=u.defaultProps,d)g[p]===void 0&&(g[p]=d[p]);return{$$typeof:e,type:u,key:_,ref:y,props:g,_owner:s.current}}return ha.Fragment=t,ha.jsx=c,ha.jsxs=c,ha}var Ym;function dx(){return Ym||(Ym=1,mh.exports=hx()),mh.exports}var C=dx(),Ze=ef(),Vl={},_h={exports:{}},Gn={},vh={exports:{}},xh={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Km;function fx(){return Km||(Km=1,(function(o){function e(H,ue){var re=H.length;H.push(ue);e:for(;0<re;){var k=re-1>>>1,ee=H[k];if(0<s(ee,ue))H[k]=ue,H[re]=ee,re=k;else break e}}function t(H){return H.length===0?null:H[0]}function i(H){if(H.length===0)return null;var ue=H[0],re=H.pop();if(re!==ue){H[0]=re;e:for(var k=0,ee=H.length,Pe=ee>>>1;k<Pe;){var J=2*(k+1)-1,me=H[J],Z=J+1,de=H[Z];if(0>s(me,re))Z<ee&&0>s(de,me)?(H[k]=de,H[Z]=re,k=Z):(H[k]=me,H[J]=re,k=J);else if(Z<ee&&0>s(de,re))H[k]=de,H[Z]=re,k=Z;else break e}}return ue}function s(H,ue){var re=H.sortIndex-ue.sortIndex;return re!==0?re:H.id-ue.id}if(typeof performance=="object"&&typeof performance.now=="function"){var a=performance;o.unstable_now=function(){return a.now()}}else{var c=Date,u=c.now();o.unstable_now=function(){return c.now()-u}}var d=[],f=[],p=1,g=null,_=3,y=!1,M=!1,E=!1,S=typeof setTimeout=="function"?setTimeout:null,x=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function I(H){for(var ue=t(f);ue!==null;){if(ue.callback===null)i(f);else if(ue.startTime<=H)i(f),ue.sortIndex=ue.expirationTime,e(d,ue);else break;ue=t(f)}}function b(H){if(E=!1,I(H),!M)if(t(d)!==null)M=!0,ie(Y);else{var ue=t(f);ue!==null&&he(b,ue.startTime-H)}}function Y(H,ue){M=!1,E&&(E=!1,x(O),O=-1),y=!0;var re=_;try{for(I(ue),g=t(d);g!==null&&(!(g.expirationTime>ue)||H&&!F());){var k=g.callback;if(typeof k=="function"){g.callback=null,_=g.priorityLevel;var ee=k(g.expirationTime<=ue);ue=o.unstable_now(),typeof ee=="function"?g.callback=ee:g===t(d)&&i(d),I(ue)}else i(d);g=t(d)}if(g!==null)var Pe=!0;else{var J=t(f);J!==null&&he(b,J.startTime-ue),Pe=!1}return Pe}finally{g=null,_=re,y=!1}}var B=!1,D=null,O=-1,R=5,A=-1;function F(){return!(o.unstable_now()-A<R)}function oe(){if(D!==null){var H=o.unstable_now();A=H;var ue=!0;try{ue=D(!0,H)}finally{ue?ne():(B=!1,D=null)}}else B=!1}var ne;if(typeof L=="function")ne=function(){L(oe)};else if(typeof MessageChannel<"u"){var fe=new MessageChannel,pe=fe.port2;fe.port1.onmessage=oe,ne=function(){pe.postMessage(null)}}else ne=function(){S(oe,0)};function ie(H){D=H,B||(B=!0,ne())}function he(H,ue){O=S(function(){H(o.unstable_now())},ue)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(H){H.callback=null},o.unstable_continueExecution=function(){M||y||(M=!0,ie(Y))},o.unstable_forceFrameRate=function(H){0>H||125<H?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):R=0<H?Math.floor(1e3/H):5},o.unstable_getCurrentPriorityLevel=function(){return _},o.unstable_getFirstCallbackNode=function(){return t(d)},o.unstable_next=function(H){switch(_){case 1:case 2:case 3:var ue=3;break;default:ue=_}var re=_;_=ue;try{return H()}finally{_=re}},o.unstable_pauseExecution=function(){},o.unstable_requestPaint=function(){},o.unstable_runWithPriority=function(H,ue){switch(H){case 1:case 2:case 3:case 4:case 5:break;default:H=3}var re=_;_=H;try{return ue()}finally{_=re}},o.unstable_scheduleCallback=function(H,ue,re){var k=o.unstable_now();switch(typeof re=="object"&&re!==null?(re=re.delay,re=typeof re=="number"&&0<re?k+re:k):re=k,H){case 1:var ee=-1;break;case 2:ee=250;break;case 5:ee=1073741823;break;case 4:ee=1e4;break;default:ee=5e3}return ee=re+ee,H={id:p++,callback:ue,priorityLevel:H,startTime:re,expirationTime:ee,sortIndex:-1},re>k?(H.sortIndex=re,e(f,H),t(d)===null&&H===t(f)&&(E?(x(O),O=-1):E=!0,he(b,re-k))):(H.sortIndex=ee,e(d,H),M||y||(M=!0,ie(Y))),H},o.unstable_shouldYield=F,o.unstable_wrapCallback=function(H){var ue=_;return function(){var re=_;_=ue;try{return H.apply(this,arguments)}finally{_=re}}}})(xh)),xh}var $m;function px(){return $m||($m=1,vh.exports=fx()),vh.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Zm;function mx(){if(Zm)return Gn;Zm=1;var o=ef(),e=px();function t(n){for(var r="https://reactjs.org/docs/error-decoder.html?invariant="+n,l=1;l<arguments.length;l++)r+="&args[]="+encodeURIComponent(arguments[l]);return"Minified React error #"+n+"; visit "+r+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var i=new Set,s={};function a(n,r){c(n,r),c(n+"Capture",r)}function c(n,r){for(s[n]=r,n=0;n<r.length;n++)i.add(r[n])}var u=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),d=Object.prototype.hasOwnProperty,f=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,p={},g={};function _(n){return d.call(g,n)?!0:d.call(p,n)?!1:f.test(n)?g[n]=!0:(p[n]=!0,!1)}function y(n,r,l,h){if(l!==null&&l.type===0)return!1;switch(typeof r){case"function":case"symbol":return!0;case"boolean":return h?!1:l!==null?!l.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function M(n,r,l,h){if(r===null||typeof r>"u"||y(n,r,l,h))return!0;if(h)return!1;if(l!==null)switch(l.type){case 3:return!r;case 4:return r===!1;case 5:return isNaN(r);case 6:return isNaN(r)||1>r}return!1}function E(n,r,l,h,m,v,T){this.acceptsBooleans=r===2||r===3||r===4,this.attributeName=h,this.attributeNamespace=m,this.mustUseProperty=l,this.propertyName=n,this.type=r,this.sanitizeURL=v,this.removeEmptyString=T}var S={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){S[n]=new E(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var r=n[0];S[r]=new E(r,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){S[n]=new E(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){S[n]=new E(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){S[n]=new E(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){S[n]=new E(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){S[n]=new E(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){S[n]=new E(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){S[n]=new E(n,5,!1,n.toLowerCase(),null,!1,!1)});var x=/[\-:]([a-z])/g;function L(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var r=n.replace(x,L);S[r]=new E(r,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var r=n.replace(x,L);S[r]=new E(r,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var r=n.replace(x,L);S[r]=new E(r,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){S[n]=new E(n,1,!1,n.toLowerCase(),null,!1,!1)}),S.xlinkHref=new E("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){S[n]=new E(n,1,!1,n.toLowerCase(),null,!0,!0)});function I(n,r,l,h){var m=S.hasOwnProperty(r)?S[r]:null;(m!==null?m.type!==0:h||!(2<r.length)||r[0]!=="o"&&r[0]!=="O"||r[1]!=="n"&&r[1]!=="N")&&(M(r,l,m,h)&&(l=null),h||m===null?_(r)&&(l===null?n.removeAttribute(r):n.setAttribute(r,""+l)):m.mustUseProperty?n[m.propertyName]=l===null?m.type===3?!1:"":l:(r=m.attributeName,h=m.attributeNamespace,l===null?n.removeAttribute(r):(m=m.type,l=m===3||m===4&&l===!0?"":""+l,h?n.setAttributeNS(h,r,l):n.setAttribute(r,l))))}var b=o.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Y=Symbol.for("react.element"),B=Symbol.for("react.portal"),D=Symbol.for("react.fragment"),O=Symbol.for("react.strict_mode"),R=Symbol.for("react.profiler"),A=Symbol.for("react.provider"),F=Symbol.for("react.context"),oe=Symbol.for("react.forward_ref"),ne=Symbol.for("react.suspense"),fe=Symbol.for("react.suspense_list"),pe=Symbol.for("react.memo"),ie=Symbol.for("react.lazy"),he=Symbol.for("react.offscreen"),H=Symbol.iterator;function ue(n){return n===null||typeof n!="object"?null:(n=H&&n[H]||n["@@iterator"],typeof n=="function"?n:null)}var re=Object.assign,k;function ee(n){if(k===void 0)try{throw Error()}catch(l){var r=l.stack.trim().match(/\n( *(at )?)/);k=r&&r[1]||""}return`
`+k+n}var Pe=!1;function J(n,r){if(!n||Pe)return"";Pe=!0;var l=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(r)if(r=function(){throw Error()},Object.defineProperty(r.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(r,[])}catch(se){var h=se}Reflect.construct(n,[],r)}else{try{r.call()}catch(se){h=se}n.call(r.prototype)}else{try{throw Error()}catch(se){h=se}n()}}catch(se){if(se&&h&&typeof se.stack=="string"){for(var m=se.stack.split(`
`),v=h.stack.split(`
`),T=m.length-1,U=v.length-1;1<=T&&0<=U&&m[T]!==v[U];)U--;for(;1<=T&&0<=U;T--,U--)if(m[T]!==v[U]){if(T!==1||U!==1)do if(T--,U--,0>U||m[T]!==v[U]){var z=`
`+m[T].replace(" at new "," at ");return n.displayName&&z.includes("<anonymous>")&&(z=z.replace("<anonymous>",n.displayName)),z}while(1<=T&&0<=U);break}}}finally{Pe=!1,Error.prepareStackTrace=l}return(n=n?n.displayName||n.name:"")?ee(n):""}function me(n){switch(n.tag){case 5:return ee(n.type);case 16:return ee("Lazy");case 13:return ee("Suspense");case 19:return ee("SuspenseList");case 0:case 2:case 15:return n=J(n.type,!1),n;case 11:return n=J(n.type.render,!1),n;case 1:return n=J(n.type,!0),n;default:return""}}function Z(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case D:return"Fragment";case B:return"Portal";case R:return"Profiler";case O:return"StrictMode";case ne:return"Suspense";case fe:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case F:return(n.displayName||"Context")+".Consumer";case A:return(n._context.displayName||"Context")+".Provider";case oe:var r=n.render;return n=n.displayName,n||(n=r.displayName||r.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case pe:return r=n.displayName||null,r!==null?r:Z(n.type)||"Memo";case ie:r=n._payload,n=n._init;try{return Z(n(r))}catch{}}return null}function de(n){var r=n.type;switch(n.tag){case 24:return"Cache";case 9:return(r.displayName||"Context")+".Consumer";case 10:return(r._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=r.render,n=n.displayName||n.name||"",r.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return r;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Z(r);case 8:return r===O?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof r=="function")return r.displayName||r.name||null;if(typeof r=="string")return r}return null}function Te(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Ue(n){var r=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(r==="checkbox"||r==="radio")}function $e(n){var r=Ue(n)?"checked":"value",l=Object.getOwnPropertyDescriptor(n.constructor.prototype,r),h=""+n[r];if(!n.hasOwnProperty(r)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var m=l.get,v=l.set;return Object.defineProperty(n,r,{configurable:!0,get:function(){return m.call(this)},set:function(T){h=""+T,v.call(this,T)}}),Object.defineProperty(n,r,{enumerable:l.enumerable}),{getValue:function(){return h},setValue:function(T){h=""+T},stopTracking:function(){n._valueTracker=null,delete n[r]}}}}function Mt(n){n._valueTracker||(n._valueTracker=$e(n))}function xt(n){if(!n)return!1;var r=n._valueTracker;if(!r)return!0;var l=r.getValue(),h="";return n&&(h=Ue(n)?n.checked?"true":"false":n.value),n=h,n!==l?(r.setValue(n),!0):!1}function Nt(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function W(n,r){var l=r.checked;return re({},r,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:l??n._wrapperState.initialChecked})}function De(n,r){var l=r.defaultValue==null?"":r.defaultValue,h=r.checked!=null?r.checked:r.defaultChecked;l=Te(r.value!=null?r.value:l),n._wrapperState={initialChecked:h,initialValue:l,controlled:r.type==="checkbox"||r.type==="radio"?r.checked!=null:r.value!=null}}function xe(n,r){r=r.checked,r!=null&&I(n,"checked",r,!1)}function ze(n,r){xe(n,r);var l=Te(r.value),h=r.type;if(l!=null)h==="number"?(l===0&&n.value===""||n.value!=l)&&(n.value=""+l):n.value!==""+l&&(n.value=""+l);else if(h==="submit"||h==="reset"){n.removeAttribute("value");return}r.hasOwnProperty("value")?it(n,r.type,l):r.hasOwnProperty("defaultValue")&&it(n,r.type,Te(r.defaultValue)),r.checked==null&&r.defaultChecked!=null&&(n.defaultChecked=!!r.defaultChecked)}function Ie(n,r,l){if(r.hasOwnProperty("value")||r.hasOwnProperty("defaultValue")){var h=r.type;if(!(h!=="submit"&&h!=="reset"||r.value!==void 0&&r.value!==null))return;r=""+n._wrapperState.initialValue,l||r===n.value||(n.value=r),n.defaultValue=r}l=n.name,l!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,l!==""&&(n.name=l)}function it(n,r,l){(r!=="number"||Nt(n.ownerDocument)!==n)&&(l==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+l&&(n.defaultValue=""+l))}var Ee=Array.isArray;function N(n,r,l,h){if(n=n.options,r){r={};for(var m=0;m<l.length;m++)r["$"+l[m]]=!0;for(l=0;l<n.length;l++)m=r.hasOwnProperty("$"+n[l].value),n[l].selected!==m&&(n[l].selected=m),m&&h&&(n[l].defaultSelected=!0)}else{for(l=""+Te(l),r=null,m=0;m<n.length;m++){if(n[m].value===l){n[m].selected=!0,h&&(n[m].defaultSelected=!0);return}r!==null||n[m].disabled||(r=n[m])}r!==null&&(r.selected=!0)}}function w(n,r){if(r.dangerouslySetInnerHTML!=null)throw Error(t(91));return re({},r,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function Q(n,r){var l=r.value;if(l==null){if(l=r.children,r=r.defaultValue,l!=null){if(r!=null)throw Error(t(92));if(Ee(l)){if(1<l.length)throw Error(t(93));l=l[0]}r=l}r==null&&(r=""),l=r}n._wrapperState={initialValue:Te(l)}}function _e(n,r){var l=Te(r.value),h=Te(r.defaultValue);l!=null&&(l=""+l,l!==n.value&&(n.value=l),r.defaultValue==null&&n.defaultValue!==l&&(n.defaultValue=l)),h!=null&&(n.defaultValue=""+h)}function ye(n){var r=n.textContent;r===n._wrapperState.initialValue&&r!==""&&r!==null&&(n.value=r)}function ge(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Xe(n,r){return n==null||n==="http://www.w3.org/1999/xhtml"?ge(r):n==="http://www.w3.org/2000/svg"&&r==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Le,Be=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(r,l,h,m){MSApp.execUnsafeLocalFunction(function(){return n(r,l,h,m)})}:n})(function(n,r){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=r;else{for(Le=Le||document.createElement("div"),Le.innerHTML="<svg>"+r.valueOf().toString()+"</svg>",r=Le.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;r.firstChild;)n.appendChild(r.firstChild)}});function gt(n,r){if(r){var l=n.firstChild;if(l&&l===n.lastChild&&l.nodeType===3){l.nodeValue=r;return}}n.textContent=r}var Ae={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},We=["Webkit","ms","Moz","O"];Object.keys(Ae).forEach(function(n){We.forEach(function(r){r=r+n.charAt(0).toUpperCase()+n.substring(1),Ae[r]=Ae[n]})});function rt(n,r,l){return r==null||typeof r=="boolean"||r===""?"":l||typeof r!="number"||r===0||Ae.hasOwnProperty(n)&&Ae[n]?(""+r).trim():r+"px"}function tt(n,r){n=n.style;for(var l in r)if(r.hasOwnProperty(l)){var h=l.indexOf("--")===0,m=rt(l,r[l],h);l==="float"&&(l="cssFloat"),h?n.setProperty(l,m):n[l]=m}}var Ve=re({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function _t(n,r){if(r){if(Ve[n]&&(r.children!=null||r.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(r.dangerouslySetInnerHTML!=null){if(r.children!=null)throw Error(t(60));if(typeof r.dangerouslySetInnerHTML!="object"||!("__html"in r.dangerouslySetInnerHTML))throw Error(t(61))}if(r.style!=null&&typeof r.style!="object")throw Error(t(62))}}function at(n,r){if(n.indexOf("-")===-1)return typeof r.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Lt=null;function j(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Ne=null,ce=null,ve=null;function Fe(n){if(n=$o(n)){if(typeof Ne!="function")throw Error(t(280));var r=n.stateNode;r&&(r=il(r),Ne(n.stateNode,n.type,r))}}function ke(n){ce?ve?ve.push(n):ve=[n]:ce=n}function lt(){if(ce){var n=ce,r=ve;if(ve=ce=null,Fe(n),r)for(n=0;n<r.length;n++)Fe(r[n])}}function zt(n,r){return n(r)}function V(){}var Ge=!1;function Tt(n,r,l){if(Ge)return n(r,l);Ge=!0;try{return zt(n,r,l)}finally{Ge=!1,(ce!==null||ve!==null)&&(V(),lt())}}function mt(n,r){var l=n.stateNode;if(l===null)return null;var h=il(l);if(h===null)return null;l=h[r];e:switch(r){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(h=!h.disabled)||(n=n.type,h=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!h;break e;default:n=!1}if(n)return null;if(l&&typeof l!="function")throw Error(t(231,r,typeof l));return l}var Qt=!1;if(u)try{var Jn={};Object.defineProperty(Jn,"passive",{get:function(){Qt=!0}}),window.addEventListener("test",Jn,Jn),window.removeEventListener("test",Jn,Jn)}catch{Qt=!1}function Gi(n,r,l,h,m,v,T,U,z){var se=Array.prototype.slice.call(arguments,3);try{r.apply(l,se)}catch(Me){this.onError(Me)}}var Wi=!1,Kr=null,$r=!1,pr=null,Fa={onError:function(n){Wi=!0,Kr=n}};function Ms(n,r,l,h,m,v,T,U,z){Wi=!1,Kr=null,Gi.apply(Fa,arguments)}function Oa(n,r,l,h,m,v,T,U,z){if(Ms.apply(this,arguments),Wi){if(Wi){var se=Kr;Wi=!1,Kr=null}else throw Error(t(198));$r||($r=!0,pr=se)}}function Ii(n){var r=n,l=n;if(n.alternate)for(;r.return;)r=r.return;else{n=r;do r=n,(r.flags&4098)!==0&&(l=r.return),n=r.return;while(n)}return r.tag===3?l:null}function Ba(n){if(n.tag===13){var r=n.memoizedState;if(r===null&&(n=n.alternate,n!==null&&(r=n.memoizedState)),r!==null)return r.dehydrated}return null}function za(n){if(Ii(n)!==n)throw Error(t(188))}function Fc(n){var r=n.alternate;if(!r){if(r=Ii(n),r===null)throw Error(t(188));return r!==n?null:n}for(var l=n,h=r;;){var m=l.return;if(m===null)break;var v=m.alternate;if(v===null){if(h=m.return,h!==null){l=h;continue}break}if(m.child===v.child){for(v=m.child;v;){if(v===l)return za(m),n;if(v===h)return za(m),r;v=v.sibling}throw Error(t(188))}if(l.return!==h.return)l=m,h=v;else{for(var T=!1,U=m.child;U;){if(U===l){T=!0,l=m,h=v;break}if(U===h){T=!0,h=m,l=v;break}U=U.sibling}if(!T){for(U=v.child;U;){if(U===l){T=!0,l=v,h=m;break}if(U===h){T=!0,h=v,l=m;break}U=U.sibling}if(!T)throw Error(t(189))}}if(l.alternate!==h)throw Error(t(190))}if(l.tag!==3)throw Error(t(188));return l.stateNode.current===l?n:r}function P(n){return n=Fc(n),n!==null?q(n):null}function q(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var r=q(n);if(r!==null)return r;n=n.sibling}return null}var ae=e.unstable_scheduleCallback,le=e.unstable_cancelCallback,K=e.unstable_shouldYield,Ce=e.unstable_requestPaint,be=e.unstable_now,Qe=e.unstable_getCurrentPriorityLevel,Ye=e.unstable_ImmediatePriority,ct=e.unstable_UserBlockingPriority,dt=e.unstable_NormalPriority,Je=e.unstable_LowPriority,Rt=e.unstable_IdlePriority,Ut=null,bt=null;function xn(n){if(bt&&typeof bt.onCommitFiberRoot=="function")try{bt.onCommitFiberRoot(Ut,n,void 0,(n.current.flags&128)===128)}catch{}}var vt=Math.clz32?Math.clz32:It,nt=Math.log,di=Math.LN2;function It(n){return n>>>=0,n===0?32:31-(nt(n)/di|0)|0}var yn=64,fi=4194304;function rn(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Di(n,r){var l=n.pendingLanes;if(l===0)return 0;var h=0,m=n.suspendedLanes,v=n.pingedLanes,T=l&268435455;if(T!==0){var U=T&~m;U!==0?h=rn(U):(v&=T,v!==0&&(h=rn(v)))}else T=l&~m,T!==0?h=rn(T):v!==0&&(h=rn(v));if(h===0)return 0;if(r!==0&&r!==h&&(r&m)===0&&(m=h&-h,v=r&-r,m>=v||m===16&&(v&4194240)!==0))return r;if((h&4)!==0&&(h|=l&16),r=n.entangledLanes,r!==0)for(n=n.entanglements,r&=h;0<r;)l=31-vt(r),m=1<<l,h|=n[l],r&=~m;return h}function Wt(n,r){switch(n){case 1:case 2:case 4:return r+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return r+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ei(n,r){for(var l=n.suspendedLanes,h=n.pingedLanes,m=n.expirationTimes,v=n.pendingLanes;0<v;){var T=31-vt(v),U=1<<T,z=m[T];z===-1?((U&l)===0||(U&h)!==0)&&(m[T]=Wt(U,r)):z<=r&&(n.expiredLanes|=U),v&=~U}}function ji(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function bn(){var n=yn;return yn<<=1,(yn&4194240)===0&&(yn=64),n}function ti(n){for(var r=[],l=0;31>l;l++)r.push(n);return r}function Fn(n,r,l){n.pendingLanes|=r,r!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,r=31-vt(r),n[r]=l}function Ha(n,r){var l=n.pendingLanes&~r;n.pendingLanes=r,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=r,n.mutableReadLanes&=r,n.entangledLanes&=r,r=n.entanglements;var h=n.eventTimes;for(n=n.expirationTimes;0<l;){var m=31-vt(l),v=1<<m;r[m]=0,h[m]=-1,n[m]=-1,l&=~v}}function Oc(n,r){var l=n.entangledLanes|=r;for(n=n.entanglements;l;){var h=31-vt(l),m=1<<h;m&r|n[h]&r&&(n[h]|=r),l&=~m}}var Ot=0;function Ef(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var Tf,Bc,wf,Af,bf,zc=!1,Va=[],mr=null,gr=null,_r=null,No=new Map,Uo=new Map,vr=[],Iv="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Rf(n,r){switch(n){case"focusin":case"focusout":mr=null;break;case"dragenter":case"dragleave":gr=null;break;case"mouseover":case"mouseout":_r=null;break;case"pointerover":case"pointerout":No.delete(r.pointerId);break;case"gotpointercapture":case"lostpointercapture":Uo.delete(r.pointerId)}}function ko(n,r,l,h,m,v){return n===null||n.nativeEvent!==v?(n={blockedOn:r,domEventName:l,eventSystemFlags:h,nativeEvent:v,targetContainers:[m]},r!==null&&(r=$o(r),r!==null&&Bc(r)),n):(n.eventSystemFlags|=h,r=n.targetContainers,m!==null&&r.indexOf(m)===-1&&r.push(m),n)}function Dv(n,r,l,h,m){switch(r){case"focusin":return mr=ko(mr,n,r,l,h,m),!0;case"dragenter":return gr=ko(gr,n,r,l,h,m),!0;case"mouseover":return _r=ko(_r,n,r,l,h,m),!0;case"pointerover":var v=m.pointerId;return No.set(v,ko(No.get(v)||null,n,r,l,h,m)),!0;case"gotpointercapture":return v=m.pointerId,Uo.set(v,ko(Uo.get(v)||null,n,r,l,h,m)),!0}return!1}function Cf(n){var r=Zr(n.target);if(r!==null){var l=Ii(r);if(l!==null){if(r=l.tag,r===13){if(r=Ba(l),r!==null){n.blockedOn=r,bf(n.priority,function(){wf(l)});return}}else if(r===3&&l.stateNode.current.memoizedState.isDehydrated){n.blockedOn=l.tag===3?l.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Ga(n){if(n.blockedOn!==null)return!1;for(var r=n.targetContainers;0<r.length;){var l=Vc(n.domEventName,n.eventSystemFlags,r[0],n.nativeEvent);if(l===null){l=n.nativeEvent;var h=new l.constructor(l.type,l);Lt=h,l.target.dispatchEvent(h),Lt=null}else return r=$o(l),r!==null&&Bc(r),n.blockedOn=l,!1;r.shift()}return!0}function Pf(n,r,l){Ga(n)&&l.delete(r)}function Nv(){zc=!1,mr!==null&&Ga(mr)&&(mr=null),gr!==null&&Ga(gr)&&(gr=null),_r!==null&&Ga(_r)&&(_r=null),No.forEach(Pf),Uo.forEach(Pf)}function Fo(n,r){n.blockedOn===r&&(n.blockedOn=null,zc||(zc=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,Nv)))}function Oo(n){function r(m){return Fo(m,n)}if(0<Va.length){Fo(Va[0],n);for(var l=1;l<Va.length;l++){var h=Va[l];h.blockedOn===n&&(h.blockedOn=null)}}for(mr!==null&&Fo(mr,n),gr!==null&&Fo(gr,n),_r!==null&&Fo(_r,n),No.forEach(r),Uo.forEach(r),l=0;l<vr.length;l++)h=vr[l],h.blockedOn===n&&(h.blockedOn=null);for(;0<vr.length&&(l=vr[0],l.blockedOn===null);)Cf(l),l.blockedOn===null&&vr.shift()}var Es=b.ReactCurrentBatchConfig,Wa=!0;function Uv(n,r,l,h){var m=Ot,v=Es.transition;Es.transition=null;try{Ot=1,Hc(n,r,l,h)}finally{Ot=m,Es.transition=v}}function kv(n,r,l,h){var m=Ot,v=Es.transition;Es.transition=null;try{Ot=4,Hc(n,r,l,h)}finally{Ot=m,Es.transition=v}}function Hc(n,r,l,h){if(Wa){var m=Vc(n,r,l,h);if(m===null)su(n,r,h,ja,l),Rf(n,h);else if(Dv(m,n,r,l,h))h.stopPropagation();else if(Rf(n,h),r&4&&-1<Iv.indexOf(n)){for(;m!==null;){var v=$o(m);if(v!==null&&Tf(v),v=Vc(n,r,l,h),v===null&&su(n,r,h,ja,l),v===m)break;m=v}m!==null&&h.stopPropagation()}else su(n,r,h,null,l)}}var ja=null;function Vc(n,r,l,h){if(ja=null,n=j(h),n=Zr(n),n!==null)if(r=Ii(n),r===null)n=null;else if(l=r.tag,l===13){if(n=Ba(r),n!==null)return n;n=null}else if(l===3){if(r.stateNode.current.memoizedState.isDehydrated)return r.tag===3?r.stateNode.containerInfo:null;n=null}else r!==n&&(n=null);return ja=n,null}function Lf(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Qe()){case Ye:return 1;case ct:return 4;case dt:case Je:return 16;case Rt:return 536870912;default:return 16}default:return 16}}var xr=null,Gc=null,Xa=null;function If(){if(Xa)return Xa;var n,r=Gc,l=r.length,h,m="value"in xr?xr.value:xr.textContent,v=m.length;for(n=0;n<l&&r[n]===m[n];n++);var T=l-n;for(h=1;h<=T&&r[l-h]===m[v-h];h++);return Xa=m.slice(n,1<h?1-h:void 0)}function qa(n){var r=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&r===13&&(n=13)):n=r,n===10&&(n=13),32<=n||n===13?n:0}function Ya(){return!0}function Df(){return!1}function jn(n){function r(l,h,m,v,T){this._reactName=l,this._targetInst=m,this.type=h,this.nativeEvent=v,this.target=T,this.currentTarget=null;for(var U in n)n.hasOwnProperty(U)&&(l=n[U],this[U]=l?l(v):v[U]);return this.isDefaultPrevented=(v.defaultPrevented!=null?v.defaultPrevented:v.returnValue===!1)?Ya:Df,this.isPropagationStopped=Df,this}return re(r.prototype,{preventDefault:function(){this.defaultPrevented=!0;var l=this.nativeEvent;l&&(l.preventDefault?l.preventDefault():typeof l.returnValue!="unknown"&&(l.returnValue=!1),this.isDefaultPrevented=Ya)},stopPropagation:function(){var l=this.nativeEvent;l&&(l.stopPropagation?l.stopPropagation():typeof l.cancelBubble!="unknown"&&(l.cancelBubble=!0),this.isPropagationStopped=Ya)},persist:function(){},isPersistent:Ya}),r}var Ts={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Wc=jn(Ts),Bo=re({},Ts,{view:0,detail:0}),Fv=jn(Bo),jc,Xc,zo,Ka=re({},Bo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Yc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==zo&&(zo&&n.type==="mousemove"?(jc=n.screenX-zo.screenX,Xc=n.screenY-zo.screenY):Xc=jc=0,zo=n),jc)},movementY:function(n){return"movementY"in n?n.movementY:Xc}}),Nf=jn(Ka),Ov=re({},Ka,{dataTransfer:0}),Bv=jn(Ov),zv=re({},Bo,{relatedTarget:0}),qc=jn(zv),Hv=re({},Ts,{animationName:0,elapsedTime:0,pseudoElement:0}),Vv=jn(Hv),Gv=re({},Ts,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),Wv=jn(Gv),jv=re({},Ts,{data:0}),Uf=jn(jv),Xv={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},qv={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Yv={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Kv(n){var r=this.nativeEvent;return r.getModifierState?r.getModifierState(n):(n=Yv[n])?!!r[n]:!1}function Yc(){return Kv}var $v=re({},Bo,{key:function(n){if(n.key){var r=Xv[n.key]||n.key;if(r!=="Unidentified")return r}return n.type==="keypress"?(n=qa(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?qv[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Yc,charCode:function(n){return n.type==="keypress"?qa(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?qa(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),Zv=jn($v),Qv=re({},Ka,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),kf=jn(Qv),Jv=re({},Bo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Yc}),e0=jn(Jv),t0=re({},Ts,{propertyName:0,elapsedTime:0,pseudoElement:0}),n0=jn(t0),i0=re({},Ka,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),r0=jn(i0),s0=[9,13,27,32],Kc=u&&"CompositionEvent"in window,Ho=null;u&&"documentMode"in document&&(Ho=document.documentMode);var o0=u&&"TextEvent"in window&&!Ho,Ff=u&&(!Kc||Ho&&8<Ho&&11>=Ho),Of=" ",Bf=!1;function zf(n,r){switch(n){case"keyup":return s0.indexOf(r.keyCode)!==-1;case"keydown":return r.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Hf(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var ws=!1;function a0(n,r){switch(n){case"compositionend":return Hf(r);case"keypress":return r.which!==32?null:(Bf=!0,Of);case"textInput":return n=r.data,n===Of&&Bf?null:n;default:return null}}function l0(n,r){if(ws)return n==="compositionend"||!Kc&&zf(n,r)?(n=If(),Xa=Gc=xr=null,ws=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(r.ctrlKey||r.altKey||r.metaKey)||r.ctrlKey&&r.altKey){if(r.char&&1<r.char.length)return r.char;if(r.which)return String.fromCharCode(r.which)}return null;case"compositionend":return Ff&&r.locale!=="ko"?null:r.data;default:return null}}var c0={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Vf(n){var r=n&&n.nodeName&&n.nodeName.toLowerCase();return r==="input"?!!c0[n.type]:r==="textarea"}function Gf(n,r,l,h){ke(h),r=el(r,"onChange"),0<r.length&&(l=new Wc("onChange","change",null,l,h),n.push({event:l,listeners:r}))}var Vo=null,Go=null;function u0(n){ap(n,0)}function $a(n){var r=Ps(n);if(xt(r))return n}function h0(n,r){if(n==="change")return r}var Wf=!1;if(u){var $c;if(u){var Zc="oninput"in document;if(!Zc){var jf=document.createElement("div");jf.setAttribute("oninput","return;"),Zc=typeof jf.oninput=="function"}$c=Zc}else $c=!1;Wf=$c&&(!document.documentMode||9<document.documentMode)}function Xf(){Vo&&(Vo.detachEvent("onpropertychange",qf),Go=Vo=null)}function qf(n){if(n.propertyName==="value"&&$a(Go)){var r=[];Gf(r,Go,n,j(n)),Tt(u0,r)}}function d0(n,r,l){n==="focusin"?(Xf(),Vo=r,Go=l,Vo.attachEvent("onpropertychange",qf)):n==="focusout"&&Xf()}function f0(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return $a(Go)}function p0(n,r){if(n==="click")return $a(r)}function m0(n,r){if(n==="input"||n==="change")return $a(r)}function g0(n,r){return n===r&&(n!==0||1/n===1/r)||n!==n&&r!==r}var pi=typeof Object.is=="function"?Object.is:g0;function Wo(n,r){if(pi(n,r))return!0;if(typeof n!="object"||n===null||typeof r!="object"||r===null)return!1;var l=Object.keys(n),h=Object.keys(r);if(l.length!==h.length)return!1;for(h=0;h<l.length;h++){var m=l[h];if(!d.call(r,m)||!pi(n[m],r[m]))return!1}return!0}function Yf(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Kf(n,r){var l=Yf(n);n=0;for(var h;l;){if(l.nodeType===3){if(h=n+l.textContent.length,n<=r&&h>=r)return{node:l,offset:r-n};n=h}e:{for(;l;){if(l.nextSibling){l=l.nextSibling;break e}l=l.parentNode}l=void 0}l=Yf(l)}}function $f(n,r){return n&&r?n===r?!0:n&&n.nodeType===3?!1:r&&r.nodeType===3?$f(n,r.parentNode):"contains"in n?n.contains(r):n.compareDocumentPosition?!!(n.compareDocumentPosition(r)&16):!1:!1}function Zf(){for(var n=window,r=Nt();r instanceof n.HTMLIFrameElement;){try{var l=typeof r.contentWindow.location.href=="string"}catch{l=!1}if(l)n=r.contentWindow;else break;r=Nt(n.document)}return r}function Qc(n){var r=n&&n.nodeName&&n.nodeName.toLowerCase();return r&&(r==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||r==="textarea"||n.contentEditable==="true")}function _0(n){var r=Zf(),l=n.focusedElem,h=n.selectionRange;if(r!==l&&l&&l.ownerDocument&&$f(l.ownerDocument.documentElement,l)){if(h!==null&&Qc(l)){if(r=h.start,n=h.end,n===void 0&&(n=r),"selectionStart"in l)l.selectionStart=r,l.selectionEnd=Math.min(n,l.value.length);else if(n=(r=l.ownerDocument||document)&&r.defaultView||window,n.getSelection){n=n.getSelection();var m=l.textContent.length,v=Math.min(h.start,m);h=h.end===void 0?v:Math.min(h.end,m),!n.extend&&v>h&&(m=h,h=v,v=m),m=Kf(l,v);var T=Kf(l,h);m&&T&&(n.rangeCount!==1||n.anchorNode!==m.node||n.anchorOffset!==m.offset||n.focusNode!==T.node||n.focusOffset!==T.offset)&&(r=r.createRange(),r.setStart(m.node,m.offset),n.removeAllRanges(),v>h?(n.addRange(r),n.extend(T.node,T.offset)):(r.setEnd(T.node,T.offset),n.addRange(r)))}}for(r=[],n=l;n=n.parentNode;)n.nodeType===1&&r.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof l.focus=="function"&&l.focus(),l=0;l<r.length;l++)n=r[l],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var v0=u&&"documentMode"in document&&11>=document.documentMode,As=null,Jc=null,jo=null,eu=!1;function Qf(n,r,l){var h=l.window===l?l.document:l.nodeType===9?l:l.ownerDocument;eu||As==null||As!==Nt(h)||(h=As,"selectionStart"in h&&Qc(h)?h={start:h.selectionStart,end:h.selectionEnd}:(h=(h.ownerDocument&&h.ownerDocument.defaultView||window).getSelection(),h={anchorNode:h.anchorNode,anchorOffset:h.anchorOffset,focusNode:h.focusNode,focusOffset:h.focusOffset}),jo&&Wo(jo,h)||(jo=h,h=el(Jc,"onSelect"),0<h.length&&(r=new Wc("onSelect","select",null,r,l),n.push({event:r,listeners:h}),r.target=As)))}function Za(n,r){var l={};return l[n.toLowerCase()]=r.toLowerCase(),l["Webkit"+n]="webkit"+r,l["Moz"+n]="moz"+r,l}var bs={animationend:Za("Animation","AnimationEnd"),animationiteration:Za("Animation","AnimationIteration"),animationstart:Za("Animation","AnimationStart"),transitionend:Za("Transition","TransitionEnd")},tu={},Jf={};u&&(Jf=document.createElement("div").style,"AnimationEvent"in window||(delete bs.animationend.animation,delete bs.animationiteration.animation,delete bs.animationstart.animation),"TransitionEvent"in window||delete bs.transitionend.transition);function Qa(n){if(tu[n])return tu[n];if(!bs[n])return n;var r=bs[n],l;for(l in r)if(r.hasOwnProperty(l)&&l in Jf)return tu[n]=r[l];return n}var ep=Qa("animationend"),tp=Qa("animationiteration"),np=Qa("animationstart"),ip=Qa("transitionend"),rp=new Map,sp="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function yr(n,r){rp.set(n,r),a(r,[n])}for(var nu=0;nu<sp.length;nu++){var iu=sp[nu],x0=iu.toLowerCase(),y0=iu[0].toUpperCase()+iu.slice(1);yr(x0,"on"+y0)}yr(ep,"onAnimationEnd"),yr(tp,"onAnimationIteration"),yr(np,"onAnimationStart"),yr("dblclick","onDoubleClick"),yr("focusin","onFocus"),yr("focusout","onBlur"),yr(ip,"onTransitionEnd"),c("onMouseEnter",["mouseout","mouseover"]),c("onMouseLeave",["mouseout","mouseover"]),c("onPointerEnter",["pointerout","pointerover"]),c("onPointerLeave",["pointerout","pointerover"]),a("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),a("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),a("onBeforeInput",["compositionend","keypress","textInput","paste"]),a("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),a("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),a("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Xo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),S0=new Set("cancel close invalid load scroll toggle".split(" ").concat(Xo));function op(n,r,l){var h=n.type||"unknown-event";n.currentTarget=l,Oa(h,r,void 0,n),n.currentTarget=null}function ap(n,r){r=(r&4)!==0;for(var l=0;l<n.length;l++){var h=n[l],m=h.event;h=h.listeners;e:{var v=void 0;if(r)for(var T=h.length-1;0<=T;T--){var U=h[T],z=U.instance,se=U.currentTarget;if(U=U.listener,z!==v&&m.isPropagationStopped())break e;op(m,U,se),v=z}else for(T=0;T<h.length;T++){if(U=h[T],z=U.instance,se=U.currentTarget,U=U.listener,z!==v&&m.isPropagationStopped())break e;op(m,U,se),v=z}}}if($r)throw n=pr,$r=!1,pr=null,n}function Xt(n,r){var l=r[hu];l===void 0&&(l=r[hu]=new Set);var h=n+"__bubble";l.has(h)||(lp(r,n,2,!1),l.add(h))}function ru(n,r,l){var h=0;r&&(h|=4),lp(l,n,h,r)}var Ja="_reactListening"+Math.random().toString(36).slice(2);function qo(n){if(!n[Ja]){n[Ja]=!0,i.forEach(function(l){l!=="selectionchange"&&(S0.has(l)||ru(l,!1,n),ru(l,!0,n))});var r=n.nodeType===9?n:n.ownerDocument;r===null||r[Ja]||(r[Ja]=!0,ru("selectionchange",!1,r))}}function lp(n,r,l,h){switch(Lf(r)){case 1:var m=Uv;break;case 4:m=kv;break;default:m=Hc}l=m.bind(null,r,l,n),m=void 0,!Qt||r!=="touchstart"&&r!=="touchmove"&&r!=="wheel"||(m=!0),h?m!==void 0?n.addEventListener(r,l,{capture:!0,passive:m}):n.addEventListener(r,l,!0):m!==void 0?n.addEventListener(r,l,{passive:m}):n.addEventListener(r,l,!1)}function su(n,r,l,h,m){var v=h;if((r&1)===0&&(r&2)===0&&h!==null)e:for(;;){if(h===null)return;var T=h.tag;if(T===3||T===4){var U=h.stateNode.containerInfo;if(U===m||U.nodeType===8&&U.parentNode===m)break;if(T===4)for(T=h.return;T!==null;){var z=T.tag;if((z===3||z===4)&&(z=T.stateNode.containerInfo,z===m||z.nodeType===8&&z.parentNode===m))return;T=T.return}for(;U!==null;){if(T=Zr(U),T===null)return;if(z=T.tag,z===5||z===6){h=v=T;continue e}U=U.parentNode}}h=h.return}Tt(function(){var se=v,Me=j(l),we=[];e:{var Se=rp.get(n);if(Se!==void 0){var He=Wc,qe=n;switch(n){case"keypress":if(qa(l)===0)break e;case"keydown":case"keyup":He=Zv;break;case"focusin":qe="focus",He=qc;break;case"focusout":qe="blur",He=qc;break;case"beforeblur":case"afterblur":He=qc;break;case"click":if(l.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":He=Nf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":He=Bv;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":He=e0;break;case ep:case tp:case np:He=Vv;break;case ip:He=n0;break;case"scroll":He=Fv;break;case"wheel":He=r0;break;case"copy":case"cut":case"paste":He=Wv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":He=kf}var Ke=(r&4)!==0,en=!Ke&&n==="scroll",$=Ke?Se!==null?Se+"Capture":null:Se;Ke=[];for(var G=se,te;G!==null;){te=G;var Re=te.stateNode;if(te.tag===5&&Re!==null&&(te=Re,$!==null&&(Re=mt(G,$),Re!=null&&Ke.push(Yo(G,Re,te)))),en)break;G=G.return}0<Ke.length&&(Se=new He(Se,qe,null,l,Me),we.push({event:Se,listeners:Ke}))}}if((r&7)===0){e:{if(Se=n==="mouseover"||n==="pointerover",He=n==="mouseout"||n==="pointerout",Se&&l!==Lt&&(qe=l.relatedTarget||l.fromElement)&&(Zr(qe)||qe[Xi]))break e;if((He||Se)&&(Se=Me.window===Me?Me:(Se=Me.ownerDocument)?Se.defaultView||Se.parentWindow:window,He?(qe=l.relatedTarget||l.toElement,He=se,qe=qe?Zr(qe):null,qe!==null&&(en=Ii(qe),qe!==en||qe.tag!==5&&qe.tag!==6)&&(qe=null)):(He=null,qe=se),He!==qe)){if(Ke=Nf,Re="onMouseLeave",$="onMouseEnter",G="mouse",(n==="pointerout"||n==="pointerover")&&(Ke=kf,Re="onPointerLeave",$="onPointerEnter",G="pointer"),en=He==null?Se:Ps(He),te=qe==null?Se:Ps(qe),Se=new Ke(Re,G+"leave",He,l,Me),Se.target=en,Se.relatedTarget=te,Re=null,Zr(Me)===se&&(Ke=new Ke($,G+"enter",qe,l,Me),Ke.target=te,Ke.relatedTarget=en,Re=Ke),en=Re,He&&qe)t:{for(Ke=He,$=qe,G=0,te=Ke;te;te=Rs(te))G++;for(te=0,Re=$;Re;Re=Rs(Re))te++;for(;0<G-te;)Ke=Rs(Ke),G--;for(;0<te-G;)$=Rs($),te--;for(;G--;){if(Ke===$||$!==null&&Ke===$.alternate)break t;Ke=Rs(Ke),$=Rs($)}Ke=null}else Ke=null;He!==null&&cp(we,Se,He,Ke,!1),qe!==null&&en!==null&&cp(we,en,qe,Ke,!0)}}e:{if(Se=se?Ps(se):window,He=Se.nodeName&&Se.nodeName.toLowerCase(),He==="select"||He==="input"&&Se.type==="file")var et=h0;else if(Vf(Se))if(Wf)et=m0;else{et=f0;var st=d0}else(He=Se.nodeName)&&He.toLowerCase()==="input"&&(Se.type==="checkbox"||Se.type==="radio")&&(et=p0);if(et&&(et=et(n,se))){Gf(we,et,l,Me);break e}st&&st(n,Se,se),n==="focusout"&&(st=Se._wrapperState)&&st.controlled&&Se.type==="number"&&it(Se,"number",Se.value)}switch(st=se?Ps(se):window,n){case"focusin":(Vf(st)||st.contentEditable==="true")&&(As=st,Jc=se,jo=null);break;case"focusout":jo=Jc=As=null;break;case"mousedown":eu=!0;break;case"contextmenu":case"mouseup":case"dragend":eu=!1,Qf(we,l,Me);break;case"selectionchange":if(v0)break;case"keydown":case"keyup":Qf(we,l,Me)}var ot;if(Kc)e:{switch(n){case"compositionstart":var ut="onCompositionStart";break e;case"compositionend":ut="onCompositionEnd";break e;case"compositionupdate":ut="onCompositionUpdate";break e}ut=void 0}else ws?zf(n,l)&&(ut="onCompositionEnd"):n==="keydown"&&l.keyCode===229&&(ut="onCompositionStart");ut&&(Ff&&l.locale!=="ko"&&(ws||ut!=="onCompositionStart"?ut==="onCompositionEnd"&&ws&&(ot=If()):(xr=Me,Gc="value"in xr?xr.value:xr.textContent,ws=!0)),st=el(se,ut),0<st.length&&(ut=new Uf(ut,n,null,l,Me),we.push({event:ut,listeners:st}),ot?ut.data=ot:(ot=Hf(l),ot!==null&&(ut.data=ot)))),(ot=o0?a0(n,l):l0(n,l))&&(se=el(se,"onBeforeInput"),0<se.length&&(Me=new Uf("onBeforeInput","beforeinput",null,l,Me),we.push({event:Me,listeners:se}),Me.data=ot))}ap(we,r)})}function Yo(n,r,l){return{instance:n,listener:r,currentTarget:l}}function el(n,r){for(var l=r+"Capture",h=[];n!==null;){var m=n,v=m.stateNode;m.tag===5&&v!==null&&(m=v,v=mt(n,l),v!=null&&h.unshift(Yo(n,v,m)),v=mt(n,r),v!=null&&h.push(Yo(n,v,m))),n=n.return}return h}function Rs(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function cp(n,r,l,h,m){for(var v=r._reactName,T=[];l!==null&&l!==h;){var U=l,z=U.alternate,se=U.stateNode;if(z!==null&&z===h)break;U.tag===5&&se!==null&&(U=se,m?(z=mt(l,v),z!=null&&T.unshift(Yo(l,z,U))):m||(z=mt(l,v),z!=null&&T.push(Yo(l,z,U)))),l=l.return}T.length!==0&&n.push({event:r,listeners:T})}var M0=/\r\n?/g,E0=/\u0000|\uFFFD/g;function up(n){return(typeof n=="string"?n:""+n).replace(M0,`
`).replace(E0,"")}function tl(n,r,l){if(r=up(r),up(n)!==r&&l)throw Error(t(425))}function nl(){}var ou=null,au=null;function lu(n,r){return n==="textarea"||n==="noscript"||typeof r.children=="string"||typeof r.children=="number"||typeof r.dangerouslySetInnerHTML=="object"&&r.dangerouslySetInnerHTML!==null&&r.dangerouslySetInnerHTML.__html!=null}var cu=typeof setTimeout=="function"?setTimeout:void 0,T0=typeof clearTimeout=="function"?clearTimeout:void 0,hp=typeof Promise=="function"?Promise:void 0,w0=typeof queueMicrotask=="function"?queueMicrotask:typeof hp<"u"?function(n){return hp.resolve(null).then(n).catch(A0)}:cu;function A0(n){setTimeout(function(){throw n})}function uu(n,r){var l=r,h=0;do{var m=l.nextSibling;if(n.removeChild(l),m&&m.nodeType===8)if(l=m.data,l==="/$"){if(h===0){n.removeChild(m),Oo(r);return}h--}else l!=="$"&&l!=="$?"&&l!=="$!"||h++;l=m}while(l);Oo(r)}function Sr(n){for(;n!=null;n=n.nextSibling){var r=n.nodeType;if(r===1||r===3)break;if(r===8){if(r=n.data,r==="$"||r==="$!"||r==="$?")break;if(r==="/$")return null}}return n}function dp(n){n=n.previousSibling;for(var r=0;n;){if(n.nodeType===8){var l=n.data;if(l==="$"||l==="$!"||l==="$?"){if(r===0)return n;r--}else l==="/$"&&r++}n=n.previousSibling}return null}var Cs=Math.random().toString(36).slice(2),Ni="__reactFiber$"+Cs,Ko="__reactProps$"+Cs,Xi="__reactContainer$"+Cs,hu="__reactEvents$"+Cs,b0="__reactListeners$"+Cs,R0="__reactHandles$"+Cs;function Zr(n){var r=n[Ni];if(r)return r;for(var l=n.parentNode;l;){if(r=l[Xi]||l[Ni]){if(l=r.alternate,r.child!==null||l!==null&&l.child!==null)for(n=dp(n);n!==null;){if(l=n[Ni])return l;n=dp(n)}return r}n=l,l=n.parentNode}return null}function $o(n){return n=n[Ni]||n[Xi],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Ps(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function il(n){return n[Ko]||null}var du=[],Ls=-1;function Mr(n){return{current:n}}function qt(n){0>Ls||(n.current=du[Ls],du[Ls]=null,Ls--)}function jt(n,r){Ls++,du[Ls]=n.current,n.current=r}var Er={},Sn=Mr(Er),On=Mr(!1),Qr=Er;function Is(n,r){var l=n.type.contextTypes;if(!l)return Er;var h=n.stateNode;if(h&&h.__reactInternalMemoizedUnmaskedChildContext===r)return h.__reactInternalMemoizedMaskedChildContext;var m={},v;for(v in l)m[v]=r[v];return h&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=m),m}function Bn(n){return n=n.childContextTypes,n!=null}function rl(){qt(On),qt(Sn)}function fp(n,r,l){if(Sn.current!==Er)throw Error(t(168));jt(Sn,r),jt(On,l)}function pp(n,r,l){var h=n.stateNode;if(r=r.childContextTypes,typeof h.getChildContext!="function")return l;h=h.getChildContext();for(var m in h)if(!(m in r))throw Error(t(108,de(n)||"Unknown",m));return re({},l,h)}function sl(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Er,Qr=Sn.current,jt(Sn,n),jt(On,On.current),!0}function mp(n,r,l){var h=n.stateNode;if(!h)throw Error(t(169));l?(n=pp(n,r,Qr),h.__reactInternalMemoizedMergedChildContext=n,qt(On),qt(Sn),jt(Sn,n)):qt(On),jt(On,l)}var qi=null,ol=!1,fu=!1;function gp(n){qi===null?qi=[n]:qi.push(n)}function C0(n){ol=!0,gp(n)}function Tr(){if(!fu&&qi!==null){fu=!0;var n=0,r=Ot;try{var l=qi;for(Ot=1;n<l.length;n++){var h=l[n];do h=h(!0);while(h!==null)}qi=null,ol=!1}catch(m){throw qi!==null&&(qi=qi.slice(n+1)),ae(Ye,Tr),m}finally{Ot=r,fu=!1}}return null}var Ds=[],Ns=0,al=null,ll=0,ni=[],ii=0,Jr=null,Yi=1,Ki="";function es(n,r){Ds[Ns++]=ll,Ds[Ns++]=al,al=n,ll=r}function _p(n,r,l){ni[ii++]=Yi,ni[ii++]=Ki,ni[ii++]=Jr,Jr=n;var h=Yi;n=Ki;var m=32-vt(h)-1;h&=~(1<<m),l+=1;var v=32-vt(r)+m;if(30<v){var T=m-m%5;v=(h&(1<<T)-1).toString(32),h>>=T,m-=T,Yi=1<<32-vt(r)+m|l<<m|h,Ki=v+n}else Yi=1<<v|l<<m|h,Ki=n}function pu(n){n.return!==null&&(es(n,1),_p(n,1,0))}function mu(n){for(;n===al;)al=Ds[--Ns],Ds[Ns]=null,ll=Ds[--Ns],Ds[Ns]=null;for(;n===Jr;)Jr=ni[--ii],ni[ii]=null,Ki=ni[--ii],ni[ii]=null,Yi=ni[--ii],ni[ii]=null}var Xn=null,qn=null,Yt=!1,mi=null;function vp(n,r){var l=ai(5,null,null,0);l.elementType="DELETED",l.stateNode=r,l.return=n,r=n.deletions,r===null?(n.deletions=[l],n.flags|=16):r.push(l)}function xp(n,r){switch(n.tag){case 5:var l=n.type;return r=r.nodeType!==1||l.toLowerCase()!==r.nodeName.toLowerCase()?null:r,r!==null?(n.stateNode=r,Xn=n,qn=Sr(r.firstChild),!0):!1;case 6:return r=n.pendingProps===""||r.nodeType!==3?null:r,r!==null?(n.stateNode=r,Xn=n,qn=null,!0):!1;case 13:return r=r.nodeType!==8?null:r,r!==null?(l=Jr!==null?{id:Yi,overflow:Ki}:null,n.memoizedState={dehydrated:r,treeContext:l,retryLane:1073741824},l=ai(18,null,null,0),l.stateNode=r,l.return=n,n.child=l,Xn=n,qn=null,!0):!1;default:return!1}}function gu(n){return(n.mode&1)!==0&&(n.flags&128)===0}function _u(n){if(Yt){var r=qn;if(r){var l=r;if(!xp(n,r)){if(gu(n))throw Error(t(418));r=Sr(l.nextSibling);var h=Xn;r&&xp(n,r)?vp(h,l):(n.flags=n.flags&-4097|2,Yt=!1,Xn=n)}}else{if(gu(n))throw Error(t(418));n.flags=n.flags&-4097|2,Yt=!1,Xn=n}}}function yp(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Xn=n}function cl(n){if(n!==Xn)return!1;if(!Yt)return yp(n),Yt=!0,!1;var r;if((r=n.tag!==3)&&!(r=n.tag!==5)&&(r=n.type,r=r!=="head"&&r!=="body"&&!lu(n.type,n.memoizedProps)),r&&(r=qn)){if(gu(n))throw Sp(),Error(t(418));for(;r;)vp(n,r),r=Sr(r.nextSibling)}if(yp(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,r=0;n;){if(n.nodeType===8){var l=n.data;if(l==="/$"){if(r===0){qn=Sr(n.nextSibling);break e}r--}else l!=="$"&&l!=="$!"&&l!=="$?"||r++}n=n.nextSibling}qn=null}}else qn=Xn?Sr(n.stateNode.nextSibling):null;return!0}function Sp(){for(var n=qn;n;)n=Sr(n.nextSibling)}function Us(){qn=Xn=null,Yt=!1}function vu(n){mi===null?mi=[n]:mi.push(n)}var P0=b.ReactCurrentBatchConfig;function Zo(n,r,l){if(n=l.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(l._owner){if(l=l._owner,l){if(l.tag!==1)throw Error(t(309));var h=l.stateNode}if(!h)throw Error(t(147,n));var m=h,v=""+n;return r!==null&&r.ref!==null&&typeof r.ref=="function"&&r.ref._stringRef===v?r.ref:(r=function(T){var U=m.refs;T===null?delete U[v]:U[v]=T},r._stringRef=v,r)}if(typeof n!="string")throw Error(t(284));if(!l._owner)throw Error(t(290,n))}return n}function ul(n,r){throw n=Object.prototype.toString.call(r),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(r).join(", ")+"}":n))}function Mp(n){var r=n._init;return r(n._payload)}function Ep(n){function r($,G){if(n){var te=$.deletions;te===null?($.deletions=[G],$.flags|=16):te.push(G)}}function l($,G){if(!n)return null;for(;G!==null;)r($,G),G=G.sibling;return null}function h($,G){for($=new Map;G!==null;)G.key!==null?$.set(G.key,G):$.set(G.index,G),G=G.sibling;return $}function m($,G){return $=Ir($,G),$.index=0,$.sibling=null,$}function v($,G,te){return $.index=te,n?(te=$.alternate,te!==null?(te=te.index,te<G?($.flags|=2,G):te):($.flags|=2,G)):($.flags|=1048576,G)}function T($){return n&&$.alternate===null&&($.flags|=2),$}function U($,G,te,Re){return G===null||G.tag!==6?(G=ch(te,$.mode,Re),G.return=$,G):(G=m(G,te),G.return=$,G)}function z($,G,te,Re){var et=te.type;return et===D?Me($,G,te.props.children,Re,te.key):G!==null&&(G.elementType===et||typeof et=="object"&&et!==null&&et.$$typeof===ie&&Mp(et)===G.type)?(Re=m(G,te.props),Re.ref=Zo($,G,te),Re.return=$,Re):(Re=Nl(te.type,te.key,te.props,null,$.mode,Re),Re.ref=Zo($,G,te),Re.return=$,Re)}function se($,G,te,Re){return G===null||G.tag!==4||G.stateNode.containerInfo!==te.containerInfo||G.stateNode.implementation!==te.implementation?(G=uh(te,$.mode,Re),G.return=$,G):(G=m(G,te.children||[]),G.return=$,G)}function Me($,G,te,Re,et){return G===null||G.tag!==7?(G=ls(te,$.mode,Re,et),G.return=$,G):(G=m(G,te),G.return=$,G)}function we($,G,te){if(typeof G=="string"&&G!==""||typeof G=="number")return G=ch(""+G,$.mode,te),G.return=$,G;if(typeof G=="object"&&G!==null){switch(G.$$typeof){case Y:return te=Nl(G.type,G.key,G.props,null,$.mode,te),te.ref=Zo($,null,G),te.return=$,te;case B:return G=uh(G,$.mode,te),G.return=$,G;case ie:var Re=G._init;return we($,Re(G._payload),te)}if(Ee(G)||ue(G))return G=ls(G,$.mode,te,null),G.return=$,G;ul($,G)}return null}function Se($,G,te,Re){var et=G!==null?G.key:null;if(typeof te=="string"&&te!==""||typeof te=="number")return et!==null?null:U($,G,""+te,Re);if(typeof te=="object"&&te!==null){switch(te.$$typeof){case Y:return te.key===et?z($,G,te,Re):null;case B:return te.key===et?se($,G,te,Re):null;case ie:return et=te._init,Se($,G,et(te._payload),Re)}if(Ee(te)||ue(te))return et!==null?null:Me($,G,te,Re,null);ul($,te)}return null}function He($,G,te,Re,et){if(typeof Re=="string"&&Re!==""||typeof Re=="number")return $=$.get(te)||null,U(G,$,""+Re,et);if(typeof Re=="object"&&Re!==null){switch(Re.$$typeof){case Y:return $=$.get(Re.key===null?te:Re.key)||null,z(G,$,Re,et);case B:return $=$.get(Re.key===null?te:Re.key)||null,se(G,$,Re,et);case ie:var st=Re._init;return He($,G,te,st(Re._payload),et)}if(Ee(Re)||ue(Re))return $=$.get(te)||null,Me(G,$,Re,et,null);ul(G,Re)}return null}function qe($,G,te,Re){for(var et=null,st=null,ot=G,ut=G=0,fn=null;ot!==null&&ut<te.length;ut++){ot.index>ut?(fn=ot,ot=null):fn=ot.sibling;var Dt=Se($,ot,te[ut],Re);if(Dt===null){ot===null&&(ot=fn);break}n&&ot&&Dt.alternate===null&&r($,ot),G=v(Dt,G,ut),st===null?et=Dt:st.sibling=Dt,st=Dt,ot=fn}if(ut===te.length)return l($,ot),Yt&&es($,ut),et;if(ot===null){for(;ut<te.length;ut++)ot=we($,te[ut],Re),ot!==null&&(G=v(ot,G,ut),st===null?et=ot:st.sibling=ot,st=ot);return Yt&&es($,ut),et}for(ot=h($,ot);ut<te.length;ut++)fn=He(ot,$,ut,te[ut],Re),fn!==null&&(n&&fn.alternate!==null&&ot.delete(fn.key===null?ut:fn.key),G=v(fn,G,ut),st===null?et=fn:st.sibling=fn,st=fn);return n&&ot.forEach(function(Dr){return r($,Dr)}),Yt&&es($,ut),et}function Ke($,G,te,Re){var et=ue(te);if(typeof et!="function")throw Error(t(150));if(te=et.call(te),te==null)throw Error(t(151));for(var st=et=null,ot=G,ut=G=0,fn=null,Dt=te.next();ot!==null&&!Dt.done;ut++,Dt=te.next()){ot.index>ut?(fn=ot,ot=null):fn=ot.sibling;var Dr=Se($,ot,Dt.value,Re);if(Dr===null){ot===null&&(ot=fn);break}n&&ot&&Dr.alternate===null&&r($,ot),G=v(Dr,G,ut),st===null?et=Dr:st.sibling=Dr,st=Dr,ot=fn}if(Dt.done)return l($,ot),Yt&&es($,ut),et;if(ot===null){for(;!Dt.done;ut++,Dt=te.next())Dt=we($,Dt.value,Re),Dt!==null&&(G=v(Dt,G,ut),st===null?et=Dt:st.sibling=Dt,st=Dt);return Yt&&es($,ut),et}for(ot=h($,ot);!Dt.done;ut++,Dt=te.next())Dt=He(ot,$,ut,Dt.value,Re),Dt!==null&&(n&&Dt.alternate!==null&&ot.delete(Dt.key===null?ut:Dt.key),G=v(Dt,G,ut),st===null?et=Dt:st.sibling=Dt,st=Dt);return n&&ot.forEach(function(cx){return r($,cx)}),Yt&&es($,ut),et}function en($,G,te,Re){if(typeof te=="object"&&te!==null&&te.type===D&&te.key===null&&(te=te.props.children),typeof te=="object"&&te!==null){switch(te.$$typeof){case Y:e:{for(var et=te.key,st=G;st!==null;){if(st.key===et){if(et=te.type,et===D){if(st.tag===7){l($,st.sibling),G=m(st,te.props.children),G.return=$,$=G;break e}}else if(st.elementType===et||typeof et=="object"&&et!==null&&et.$$typeof===ie&&Mp(et)===st.type){l($,st.sibling),G=m(st,te.props),G.ref=Zo($,st,te),G.return=$,$=G;break e}l($,st);break}else r($,st);st=st.sibling}te.type===D?(G=ls(te.props.children,$.mode,Re,te.key),G.return=$,$=G):(Re=Nl(te.type,te.key,te.props,null,$.mode,Re),Re.ref=Zo($,G,te),Re.return=$,$=Re)}return T($);case B:e:{for(st=te.key;G!==null;){if(G.key===st)if(G.tag===4&&G.stateNode.containerInfo===te.containerInfo&&G.stateNode.implementation===te.implementation){l($,G.sibling),G=m(G,te.children||[]),G.return=$,$=G;break e}else{l($,G);break}else r($,G);G=G.sibling}G=uh(te,$.mode,Re),G.return=$,$=G}return T($);case ie:return st=te._init,en($,G,st(te._payload),Re)}if(Ee(te))return qe($,G,te,Re);if(ue(te))return Ke($,G,te,Re);ul($,te)}return typeof te=="string"&&te!==""||typeof te=="number"?(te=""+te,G!==null&&G.tag===6?(l($,G.sibling),G=m(G,te),G.return=$,$=G):(l($,G),G=ch(te,$.mode,Re),G.return=$,$=G),T($)):l($,G)}return en}var ks=Ep(!0),Tp=Ep(!1),hl=Mr(null),dl=null,Fs=null,xu=null;function yu(){xu=Fs=dl=null}function Su(n){var r=hl.current;qt(hl),n._currentValue=r}function Mu(n,r,l){for(;n!==null;){var h=n.alternate;if((n.childLanes&r)!==r?(n.childLanes|=r,h!==null&&(h.childLanes|=r)):h!==null&&(h.childLanes&r)!==r&&(h.childLanes|=r),n===l)break;n=n.return}}function Os(n,r){dl=n,xu=Fs=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&r)!==0&&(zn=!0),n.firstContext=null)}function ri(n){var r=n._currentValue;if(xu!==n)if(n={context:n,memoizedValue:r,next:null},Fs===null){if(dl===null)throw Error(t(308));Fs=n,dl.dependencies={lanes:0,firstContext:n}}else Fs=Fs.next=n;return r}var ts=null;function Eu(n){ts===null?ts=[n]:ts.push(n)}function wp(n,r,l,h){var m=r.interleaved;return m===null?(l.next=l,Eu(r)):(l.next=m.next,m.next=l),r.interleaved=l,$i(n,h)}function $i(n,r){n.lanes|=r;var l=n.alternate;for(l!==null&&(l.lanes|=r),l=n,n=n.return;n!==null;)n.childLanes|=r,l=n.alternate,l!==null&&(l.childLanes|=r),l=n,n=n.return;return l.tag===3?l.stateNode:null}var wr=!1;function Tu(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Ap(n,r){n=n.updateQueue,r.updateQueue===n&&(r.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Zi(n,r){return{eventTime:n,lane:r,tag:0,payload:null,callback:null,next:null}}function Ar(n,r,l){var h=n.updateQueue;if(h===null)return null;if(h=h.shared,(Pt&2)!==0){var m=h.pending;return m===null?r.next=r:(r.next=m.next,m.next=r),h.pending=r,$i(n,l)}return m=h.interleaved,m===null?(r.next=r,Eu(h)):(r.next=m.next,m.next=r),h.interleaved=r,$i(n,l)}function fl(n,r,l){if(r=r.updateQueue,r!==null&&(r=r.shared,(l&4194240)!==0)){var h=r.lanes;h&=n.pendingLanes,l|=h,r.lanes=l,Oc(n,l)}}function bp(n,r){var l=n.updateQueue,h=n.alternate;if(h!==null&&(h=h.updateQueue,l===h)){var m=null,v=null;if(l=l.firstBaseUpdate,l!==null){do{var T={eventTime:l.eventTime,lane:l.lane,tag:l.tag,payload:l.payload,callback:l.callback,next:null};v===null?m=v=T:v=v.next=T,l=l.next}while(l!==null);v===null?m=v=r:v=v.next=r}else m=v=r;l={baseState:h.baseState,firstBaseUpdate:m,lastBaseUpdate:v,shared:h.shared,effects:h.effects},n.updateQueue=l;return}n=l.lastBaseUpdate,n===null?l.firstBaseUpdate=r:n.next=r,l.lastBaseUpdate=r}function pl(n,r,l,h){var m=n.updateQueue;wr=!1;var v=m.firstBaseUpdate,T=m.lastBaseUpdate,U=m.shared.pending;if(U!==null){m.shared.pending=null;var z=U,se=z.next;z.next=null,T===null?v=se:T.next=se,T=z;var Me=n.alternate;Me!==null&&(Me=Me.updateQueue,U=Me.lastBaseUpdate,U!==T&&(U===null?Me.firstBaseUpdate=se:U.next=se,Me.lastBaseUpdate=z))}if(v!==null){var we=m.baseState;T=0,Me=se=z=null,U=v;do{var Se=U.lane,He=U.eventTime;if((h&Se)===Se){Me!==null&&(Me=Me.next={eventTime:He,lane:0,tag:U.tag,payload:U.payload,callback:U.callback,next:null});e:{var qe=n,Ke=U;switch(Se=r,He=l,Ke.tag){case 1:if(qe=Ke.payload,typeof qe=="function"){we=qe.call(He,we,Se);break e}we=qe;break e;case 3:qe.flags=qe.flags&-65537|128;case 0:if(qe=Ke.payload,Se=typeof qe=="function"?qe.call(He,we,Se):qe,Se==null)break e;we=re({},we,Se);break e;case 2:wr=!0}}U.callback!==null&&U.lane!==0&&(n.flags|=64,Se=m.effects,Se===null?m.effects=[U]:Se.push(U))}else He={eventTime:He,lane:Se,tag:U.tag,payload:U.payload,callback:U.callback,next:null},Me===null?(se=Me=He,z=we):Me=Me.next=He,T|=Se;if(U=U.next,U===null){if(U=m.shared.pending,U===null)break;Se=U,U=Se.next,Se.next=null,m.lastBaseUpdate=Se,m.shared.pending=null}}while(!0);if(Me===null&&(z=we),m.baseState=z,m.firstBaseUpdate=se,m.lastBaseUpdate=Me,r=m.shared.interleaved,r!==null){m=r;do T|=m.lane,m=m.next;while(m!==r)}else v===null&&(m.shared.lanes=0);rs|=T,n.lanes=T,n.memoizedState=we}}function Rp(n,r,l){if(n=r.effects,r.effects=null,n!==null)for(r=0;r<n.length;r++){var h=n[r],m=h.callback;if(m!==null){if(h.callback=null,h=l,typeof m!="function")throw Error(t(191,m));m.call(h)}}}var Qo={},Ui=Mr(Qo),Jo=Mr(Qo),ea=Mr(Qo);function ns(n){if(n===Qo)throw Error(t(174));return n}function wu(n,r){switch(jt(ea,r),jt(Jo,n),jt(Ui,Qo),n=r.nodeType,n){case 9:case 11:r=(r=r.documentElement)?r.namespaceURI:Xe(null,"");break;default:n=n===8?r.parentNode:r,r=n.namespaceURI||null,n=n.tagName,r=Xe(r,n)}qt(Ui),jt(Ui,r)}function Bs(){qt(Ui),qt(Jo),qt(ea)}function Cp(n){ns(ea.current);var r=ns(Ui.current),l=Xe(r,n.type);r!==l&&(jt(Jo,n),jt(Ui,l))}function Au(n){Jo.current===n&&(qt(Ui),qt(Jo))}var $t=Mr(0);function ml(n){for(var r=n;r!==null;){if(r.tag===13){var l=r.memoizedState;if(l!==null&&(l=l.dehydrated,l===null||l.data==="$?"||l.data==="$!"))return r}else if(r.tag===19&&r.memoizedProps.revealOrder!==void 0){if((r.flags&128)!==0)return r}else if(r.child!==null){r.child.return=r,r=r.child;continue}if(r===n)break;for(;r.sibling===null;){if(r.return===null||r.return===n)return null;r=r.return}r.sibling.return=r.return,r=r.sibling}return null}var bu=[];function Ru(){for(var n=0;n<bu.length;n++)bu[n]._workInProgressVersionPrimary=null;bu.length=0}var gl=b.ReactCurrentDispatcher,Cu=b.ReactCurrentBatchConfig,is=0,Zt=null,sn=null,hn=null,_l=!1,ta=!1,na=0,L0=0;function Mn(){throw Error(t(321))}function Pu(n,r){if(r===null)return!1;for(var l=0;l<r.length&&l<n.length;l++)if(!pi(n[l],r[l]))return!1;return!0}function Lu(n,r,l,h,m,v){if(is=v,Zt=r,r.memoizedState=null,r.updateQueue=null,r.lanes=0,gl.current=n===null||n.memoizedState===null?U0:k0,n=l(h,m),ta){v=0;do{if(ta=!1,na=0,25<=v)throw Error(t(301));v+=1,hn=sn=null,r.updateQueue=null,gl.current=F0,n=l(h,m)}while(ta)}if(gl.current=yl,r=sn!==null&&sn.next!==null,is=0,hn=sn=Zt=null,_l=!1,r)throw Error(t(300));return n}function Iu(){var n=na!==0;return na=0,n}function ki(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return hn===null?Zt.memoizedState=hn=n:hn=hn.next=n,hn}function si(){if(sn===null){var n=Zt.alternate;n=n!==null?n.memoizedState:null}else n=sn.next;var r=hn===null?Zt.memoizedState:hn.next;if(r!==null)hn=r,sn=n;else{if(n===null)throw Error(t(310));sn=n,n={memoizedState:sn.memoizedState,baseState:sn.baseState,baseQueue:sn.baseQueue,queue:sn.queue,next:null},hn===null?Zt.memoizedState=hn=n:hn=hn.next=n}return hn}function ia(n,r){return typeof r=="function"?r(n):r}function Du(n){var r=si(),l=r.queue;if(l===null)throw Error(t(311));l.lastRenderedReducer=n;var h=sn,m=h.baseQueue,v=l.pending;if(v!==null){if(m!==null){var T=m.next;m.next=v.next,v.next=T}h.baseQueue=m=v,l.pending=null}if(m!==null){v=m.next,h=h.baseState;var U=T=null,z=null,se=v;do{var Me=se.lane;if((is&Me)===Me)z!==null&&(z=z.next={lane:0,action:se.action,hasEagerState:se.hasEagerState,eagerState:se.eagerState,next:null}),h=se.hasEagerState?se.eagerState:n(h,se.action);else{var we={lane:Me,action:se.action,hasEagerState:se.hasEagerState,eagerState:se.eagerState,next:null};z===null?(U=z=we,T=h):z=z.next=we,Zt.lanes|=Me,rs|=Me}se=se.next}while(se!==null&&se!==v);z===null?T=h:z.next=U,pi(h,r.memoizedState)||(zn=!0),r.memoizedState=h,r.baseState=T,r.baseQueue=z,l.lastRenderedState=h}if(n=l.interleaved,n!==null){m=n;do v=m.lane,Zt.lanes|=v,rs|=v,m=m.next;while(m!==n)}else m===null&&(l.lanes=0);return[r.memoizedState,l.dispatch]}function Nu(n){var r=si(),l=r.queue;if(l===null)throw Error(t(311));l.lastRenderedReducer=n;var h=l.dispatch,m=l.pending,v=r.memoizedState;if(m!==null){l.pending=null;var T=m=m.next;do v=n(v,T.action),T=T.next;while(T!==m);pi(v,r.memoizedState)||(zn=!0),r.memoizedState=v,r.baseQueue===null&&(r.baseState=v),l.lastRenderedState=v}return[v,h]}function Pp(){}function Lp(n,r){var l=Zt,h=si(),m=r(),v=!pi(h.memoizedState,m);if(v&&(h.memoizedState=m,zn=!0),h=h.queue,Uu(Np.bind(null,l,h,n),[n]),h.getSnapshot!==r||v||hn!==null&&hn.memoizedState.tag&1){if(l.flags|=2048,ra(9,Dp.bind(null,l,h,m,r),void 0,null),dn===null)throw Error(t(349));(is&30)!==0||Ip(l,r,m)}return m}function Ip(n,r,l){n.flags|=16384,n={getSnapshot:r,value:l},r=Zt.updateQueue,r===null?(r={lastEffect:null,stores:null},Zt.updateQueue=r,r.stores=[n]):(l=r.stores,l===null?r.stores=[n]:l.push(n))}function Dp(n,r,l,h){r.value=l,r.getSnapshot=h,Up(r)&&kp(n)}function Np(n,r,l){return l(function(){Up(r)&&kp(n)})}function Up(n){var r=n.getSnapshot;n=n.value;try{var l=r();return!pi(n,l)}catch{return!0}}function kp(n){var r=$i(n,1);r!==null&&xi(r,n,1,-1)}function Fp(n){var r=ki();return typeof n=="function"&&(n=n()),r.memoizedState=r.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ia,lastRenderedState:n},r.queue=n,n=n.dispatch=N0.bind(null,Zt,n),[r.memoizedState,n]}function ra(n,r,l,h){return n={tag:n,create:r,destroy:l,deps:h,next:null},r=Zt.updateQueue,r===null?(r={lastEffect:null,stores:null},Zt.updateQueue=r,r.lastEffect=n.next=n):(l=r.lastEffect,l===null?r.lastEffect=n.next=n:(h=l.next,l.next=n,n.next=h,r.lastEffect=n)),n}function Op(){return si().memoizedState}function vl(n,r,l,h){var m=ki();Zt.flags|=n,m.memoizedState=ra(1|r,l,void 0,h===void 0?null:h)}function xl(n,r,l,h){var m=si();h=h===void 0?null:h;var v=void 0;if(sn!==null){var T=sn.memoizedState;if(v=T.destroy,h!==null&&Pu(h,T.deps)){m.memoizedState=ra(r,l,v,h);return}}Zt.flags|=n,m.memoizedState=ra(1|r,l,v,h)}function Bp(n,r){return vl(8390656,8,n,r)}function Uu(n,r){return xl(2048,8,n,r)}function zp(n,r){return xl(4,2,n,r)}function Hp(n,r){return xl(4,4,n,r)}function Vp(n,r){if(typeof r=="function")return n=n(),r(n),function(){r(null)};if(r!=null)return n=n(),r.current=n,function(){r.current=null}}function Gp(n,r,l){return l=l!=null?l.concat([n]):null,xl(4,4,Vp.bind(null,r,n),l)}function ku(){}function Wp(n,r){var l=si();r=r===void 0?null:r;var h=l.memoizedState;return h!==null&&r!==null&&Pu(r,h[1])?h[0]:(l.memoizedState=[n,r],n)}function jp(n,r){var l=si();r=r===void 0?null:r;var h=l.memoizedState;return h!==null&&r!==null&&Pu(r,h[1])?h[0]:(n=n(),l.memoizedState=[n,r],n)}function Xp(n,r,l){return(is&21)===0?(n.baseState&&(n.baseState=!1,zn=!0),n.memoizedState=l):(pi(l,r)||(l=bn(),Zt.lanes|=l,rs|=l,n.baseState=!0),r)}function I0(n,r){var l=Ot;Ot=l!==0&&4>l?l:4,n(!0);var h=Cu.transition;Cu.transition={};try{n(!1),r()}finally{Ot=l,Cu.transition=h}}function qp(){return si().memoizedState}function D0(n,r,l){var h=Pr(n);if(l={lane:h,action:l,hasEagerState:!1,eagerState:null,next:null},Yp(n))Kp(r,l);else if(l=wp(n,r,l,h),l!==null){var m=Cn();xi(l,n,h,m),$p(l,r,h)}}function N0(n,r,l){var h=Pr(n),m={lane:h,action:l,hasEagerState:!1,eagerState:null,next:null};if(Yp(n))Kp(r,m);else{var v=n.alternate;if(n.lanes===0&&(v===null||v.lanes===0)&&(v=r.lastRenderedReducer,v!==null))try{var T=r.lastRenderedState,U=v(T,l);if(m.hasEagerState=!0,m.eagerState=U,pi(U,T)){var z=r.interleaved;z===null?(m.next=m,Eu(r)):(m.next=z.next,z.next=m),r.interleaved=m;return}}catch{}finally{}l=wp(n,r,m,h),l!==null&&(m=Cn(),xi(l,n,h,m),$p(l,r,h))}}function Yp(n){var r=n.alternate;return n===Zt||r!==null&&r===Zt}function Kp(n,r){ta=_l=!0;var l=n.pending;l===null?r.next=r:(r.next=l.next,l.next=r),n.pending=r}function $p(n,r,l){if((l&4194240)!==0){var h=r.lanes;h&=n.pendingLanes,l|=h,r.lanes=l,Oc(n,l)}}var yl={readContext:ri,useCallback:Mn,useContext:Mn,useEffect:Mn,useImperativeHandle:Mn,useInsertionEffect:Mn,useLayoutEffect:Mn,useMemo:Mn,useReducer:Mn,useRef:Mn,useState:Mn,useDebugValue:Mn,useDeferredValue:Mn,useTransition:Mn,useMutableSource:Mn,useSyncExternalStore:Mn,useId:Mn,unstable_isNewReconciler:!1},U0={readContext:ri,useCallback:function(n,r){return ki().memoizedState=[n,r===void 0?null:r],n},useContext:ri,useEffect:Bp,useImperativeHandle:function(n,r,l){return l=l!=null?l.concat([n]):null,vl(4194308,4,Vp.bind(null,r,n),l)},useLayoutEffect:function(n,r){return vl(4194308,4,n,r)},useInsertionEffect:function(n,r){return vl(4,2,n,r)},useMemo:function(n,r){var l=ki();return r=r===void 0?null:r,n=n(),l.memoizedState=[n,r],n},useReducer:function(n,r,l){var h=ki();return r=l!==void 0?l(r):r,h.memoizedState=h.baseState=r,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:r},h.queue=n,n=n.dispatch=D0.bind(null,Zt,n),[h.memoizedState,n]},useRef:function(n){var r=ki();return n={current:n},r.memoizedState=n},useState:Fp,useDebugValue:ku,useDeferredValue:function(n){return ki().memoizedState=n},useTransition:function(){var n=Fp(!1),r=n[0];return n=I0.bind(null,n[1]),ki().memoizedState=n,[r,n]},useMutableSource:function(){},useSyncExternalStore:function(n,r,l){var h=Zt,m=ki();if(Yt){if(l===void 0)throw Error(t(407));l=l()}else{if(l=r(),dn===null)throw Error(t(349));(is&30)!==0||Ip(h,r,l)}m.memoizedState=l;var v={value:l,getSnapshot:r};return m.queue=v,Bp(Np.bind(null,h,v,n),[n]),h.flags|=2048,ra(9,Dp.bind(null,h,v,l,r),void 0,null),l},useId:function(){var n=ki(),r=dn.identifierPrefix;if(Yt){var l=Ki,h=Yi;l=(h&~(1<<32-vt(h)-1)).toString(32)+l,r=":"+r+"R"+l,l=na++,0<l&&(r+="H"+l.toString(32)),r+=":"}else l=L0++,r=":"+r+"r"+l.toString(32)+":";return n.memoizedState=r},unstable_isNewReconciler:!1},k0={readContext:ri,useCallback:Wp,useContext:ri,useEffect:Uu,useImperativeHandle:Gp,useInsertionEffect:zp,useLayoutEffect:Hp,useMemo:jp,useReducer:Du,useRef:Op,useState:function(){return Du(ia)},useDebugValue:ku,useDeferredValue:function(n){var r=si();return Xp(r,sn.memoizedState,n)},useTransition:function(){var n=Du(ia)[0],r=si().memoizedState;return[n,r]},useMutableSource:Pp,useSyncExternalStore:Lp,useId:qp,unstable_isNewReconciler:!1},F0={readContext:ri,useCallback:Wp,useContext:ri,useEffect:Uu,useImperativeHandle:Gp,useInsertionEffect:zp,useLayoutEffect:Hp,useMemo:jp,useReducer:Nu,useRef:Op,useState:function(){return Nu(ia)},useDebugValue:ku,useDeferredValue:function(n){var r=si();return sn===null?r.memoizedState=n:Xp(r,sn.memoizedState,n)},useTransition:function(){var n=Nu(ia)[0],r=si().memoizedState;return[n,r]},useMutableSource:Pp,useSyncExternalStore:Lp,useId:qp,unstable_isNewReconciler:!1};function gi(n,r){if(n&&n.defaultProps){r=re({},r),n=n.defaultProps;for(var l in n)r[l]===void 0&&(r[l]=n[l]);return r}return r}function Fu(n,r,l,h){r=n.memoizedState,l=l(h,r),l=l==null?r:re({},r,l),n.memoizedState=l,n.lanes===0&&(n.updateQueue.baseState=l)}var Sl={isMounted:function(n){return(n=n._reactInternals)?Ii(n)===n:!1},enqueueSetState:function(n,r,l){n=n._reactInternals;var h=Cn(),m=Pr(n),v=Zi(h,m);v.payload=r,l!=null&&(v.callback=l),r=Ar(n,v,m),r!==null&&(xi(r,n,m,h),fl(r,n,m))},enqueueReplaceState:function(n,r,l){n=n._reactInternals;var h=Cn(),m=Pr(n),v=Zi(h,m);v.tag=1,v.payload=r,l!=null&&(v.callback=l),r=Ar(n,v,m),r!==null&&(xi(r,n,m,h),fl(r,n,m))},enqueueForceUpdate:function(n,r){n=n._reactInternals;var l=Cn(),h=Pr(n),m=Zi(l,h);m.tag=2,r!=null&&(m.callback=r),r=Ar(n,m,h),r!==null&&(xi(r,n,h,l),fl(r,n,h))}};function Zp(n,r,l,h,m,v,T){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(h,v,T):r.prototype&&r.prototype.isPureReactComponent?!Wo(l,h)||!Wo(m,v):!0}function Qp(n,r,l){var h=!1,m=Er,v=r.contextType;return typeof v=="object"&&v!==null?v=ri(v):(m=Bn(r)?Qr:Sn.current,h=r.contextTypes,v=(h=h!=null)?Is(n,m):Er),r=new r(l,v),n.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=Sl,n.stateNode=r,r._reactInternals=n,h&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=m,n.__reactInternalMemoizedMaskedChildContext=v),r}function Jp(n,r,l,h){n=r.state,typeof r.componentWillReceiveProps=="function"&&r.componentWillReceiveProps(l,h),typeof r.UNSAFE_componentWillReceiveProps=="function"&&r.UNSAFE_componentWillReceiveProps(l,h),r.state!==n&&Sl.enqueueReplaceState(r,r.state,null)}function Ou(n,r,l,h){var m=n.stateNode;m.props=l,m.state=n.memoizedState,m.refs={},Tu(n);var v=r.contextType;typeof v=="object"&&v!==null?m.context=ri(v):(v=Bn(r)?Qr:Sn.current,m.context=Is(n,v)),m.state=n.memoizedState,v=r.getDerivedStateFromProps,typeof v=="function"&&(Fu(n,r,v,l),m.state=n.memoizedState),typeof r.getDerivedStateFromProps=="function"||typeof m.getSnapshotBeforeUpdate=="function"||typeof m.UNSAFE_componentWillMount!="function"&&typeof m.componentWillMount!="function"||(r=m.state,typeof m.componentWillMount=="function"&&m.componentWillMount(),typeof m.UNSAFE_componentWillMount=="function"&&m.UNSAFE_componentWillMount(),r!==m.state&&Sl.enqueueReplaceState(m,m.state,null),pl(n,l,m,h),m.state=n.memoizedState),typeof m.componentDidMount=="function"&&(n.flags|=4194308)}function zs(n,r){try{var l="",h=r;do l+=me(h),h=h.return;while(h);var m=l}catch(v){m=`
Error generating stack: `+v.message+`
`+v.stack}return{value:n,source:r,stack:m,digest:null}}function Bu(n,r,l){return{value:n,source:null,stack:l??null,digest:r??null}}function zu(n,r){try{console.error(r.value)}catch(l){setTimeout(function(){throw l})}}var O0=typeof WeakMap=="function"?WeakMap:Map;function em(n,r,l){l=Zi(-1,l),l.tag=3,l.payload={element:null};var h=r.value;return l.callback=function(){Rl||(Rl=!0,th=h),zu(n,r)},l}function tm(n,r,l){l=Zi(-1,l),l.tag=3;var h=n.type.getDerivedStateFromError;if(typeof h=="function"){var m=r.value;l.payload=function(){return h(m)},l.callback=function(){zu(n,r)}}var v=n.stateNode;return v!==null&&typeof v.componentDidCatch=="function"&&(l.callback=function(){zu(n,r),typeof h!="function"&&(Rr===null?Rr=new Set([this]):Rr.add(this));var T=r.stack;this.componentDidCatch(r.value,{componentStack:T!==null?T:""})}),l}function nm(n,r,l){var h=n.pingCache;if(h===null){h=n.pingCache=new O0;var m=new Set;h.set(r,m)}else m=h.get(r),m===void 0&&(m=new Set,h.set(r,m));m.has(l)||(m.add(l),n=Q0.bind(null,n,r,l),r.then(n,n))}function im(n){do{var r;if((r=n.tag===13)&&(r=n.memoizedState,r=r!==null?r.dehydrated!==null:!0),r)return n;n=n.return}while(n!==null);return null}function rm(n,r,l,h,m){return(n.mode&1)===0?(n===r?n.flags|=65536:(n.flags|=128,l.flags|=131072,l.flags&=-52805,l.tag===1&&(l.alternate===null?l.tag=17:(r=Zi(-1,1),r.tag=2,Ar(l,r,1))),l.lanes|=1),n):(n.flags|=65536,n.lanes=m,n)}var B0=b.ReactCurrentOwner,zn=!1;function Rn(n,r,l,h){r.child=n===null?Tp(r,null,l,h):ks(r,n.child,l,h)}function sm(n,r,l,h,m){l=l.render;var v=r.ref;return Os(r,m),h=Lu(n,r,l,h,v,m),l=Iu(),n!==null&&!zn?(r.updateQueue=n.updateQueue,r.flags&=-2053,n.lanes&=~m,Qi(n,r,m)):(Yt&&l&&pu(r),r.flags|=1,Rn(n,r,h,m),r.child)}function om(n,r,l,h,m){if(n===null){var v=l.type;return typeof v=="function"&&!lh(v)&&v.defaultProps===void 0&&l.compare===null&&l.defaultProps===void 0?(r.tag=15,r.type=v,am(n,r,v,h,m)):(n=Nl(l.type,null,h,r,r.mode,m),n.ref=r.ref,n.return=r,r.child=n)}if(v=n.child,(n.lanes&m)===0){var T=v.memoizedProps;if(l=l.compare,l=l!==null?l:Wo,l(T,h)&&n.ref===r.ref)return Qi(n,r,m)}return r.flags|=1,n=Ir(v,h),n.ref=r.ref,n.return=r,r.child=n}function am(n,r,l,h,m){if(n!==null){var v=n.memoizedProps;if(Wo(v,h)&&n.ref===r.ref)if(zn=!1,r.pendingProps=h=v,(n.lanes&m)!==0)(n.flags&131072)!==0&&(zn=!0);else return r.lanes=n.lanes,Qi(n,r,m)}return Hu(n,r,l,h,m)}function lm(n,r,l){var h=r.pendingProps,m=h.children,v=n!==null?n.memoizedState:null;if(h.mode==="hidden")if((r.mode&1)===0)r.memoizedState={baseLanes:0,cachePool:null,transitions:null},jt(Vs,Yn),Yn|=l;else{if((l&1073741824)===0)return n=v!==null?v.baseLanes|l:l,r.lanes=r.childLanes=1073741824,r.memoizedState={baseLanes:n,cachePool:null,transitions:null},r.updateQueue=null,jt(Vs,Yn),Yn|=n,null;r.memoizedState={baseLanes:0,cachePool:null,transitions:null},h=v!==null?v.baseLanes:l,jt(Vs,Yn),Yn|=h}else v!==null?(h=v.baseLanes|l,r.memoizedState=null):h=l,jt(Vs,Yn),Yn|=h;return Rn(n,r,m,l),r.child}function cm(n,r){var l=r.ref;(n===null&&l!==null||n!==null&&n.ref!==l)&&(r.flags|=512,r.flags|=2097152)}function Hu(n,r,l,h,m){var v=Bn(l)?Qr:Sn.current;return v=Is(r,v),Os(r,m),l=Lu(n,r,l,h,v,m),h=Iu(),n!==null&&!zn?(r.updateQueue=n.updateQueue,r.flags&=-2053,n.lanes&=~m,Qi(n,r,m)):(Yt&&h&&pu(r),r.flags|=1,Rn(n,r,l,m),r.child)}function um(n,r,l,h,m){if(Bn(l)){var v=!0;sl(r)}else v=!1;if(Os(r,m),r.stateNode===null)El(n,r),Qp(r,l,h),Ou(r,l,h,m),h=!0;else if(n===null){var T=r.stateNode,U=r.memoizedProps;T.props=U;var z=T.context,se=l.contextType;typeof se=="object"&&se!==null?se=ri(se):(se=Bn(l)?Qr:Sn.current,se=Is(r,se));var Me=l.getDerivedStateFromProps,we=typeof Me=="function"||typeof T.getSnapshotBeforeUpdate=="function";we||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(U!==h||z!==se)&&Jp(r,T,h,se),wr=!1;var Se=r.memoizedState;T.state=Se,pl(r,h,T,m),z=r.memoizedState,U!==h||Se!==z||On.current||wr?(typeof Me=="function"&&(Fu(r,l,Me,h),z=r.memoizedState),(U=wr||Zp(r,l,U,h,Se,z,se))?(we||typeof T.UNSAFE_componentWillMount!="function"&&typeof T.componentWillMount!="function"||(typeof T.componentWillMount=="function"&&T.componentWillMount(),typeof T.UNSAFE_componentWillMount=="function"&&T.UNSAFE_componentWillMount()),typeof T.componentDidMount=="function"&&(r.flags|=4194308)):(typeof T.componentDidMount=="function"&&(r.flags|=4194308),r.memoizedProps=h,r.memoizedState=z),T.props=h,T.state=z,T.context=se,h=U):(typeof T.componentDidMount=="function"&&(r.flags|=4194308),h=!1)}else{T=r.stateNode,Ap(n,r),U=r.memoizedProps,se=r.type===r.elementType?U:gi(r.type,U),T.props=se,we=r.pendingProps,Se=T.context,z=l.contextType,typeof z=="object"&&z!==null?z=ri(z):(z=Bn(l)?Qr:Sn.current,z=Is(r,z));var He=l.getDerivedStateFromProps;(Me=typeof He=="function"||typeof T.getSnapshotBeforeUpdate=="function")||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(U!==we||Se!==z)&&Jp(r,T,h,z),wr=!1,Se=r.memoizedState,T.state=Se,pl(r,h,T,m);var qe=r.memoizedState;U!==we||Se!==qe||On.current||wr?(typeof He=="function"&&(Fu(r,l,He,h),qe=r.memoizedState),(se=wr||Zp(r,l,se,h,Se,qe,z)||!1)?(Me||typeof T.UNSAFE_componentWillUpdate!="function"&&typeof T.componentWillUpdate!="function"||(typeof T.componentWillUpdate=="function"&&T.componentWillUpdate(h,qe,z),typeof T.UNSAFE_componentWillUpdate=="function"&&T.UNSAFE_componentWillUpdate(h,qe,z)),typeof T.componentDidUpdate=="function"&&(r.flags|=4),typeof T.getSnapshotBeforeUpdate=="function"&&(r.flags|=1024)):(typeof T.componentDidUpdate!="function"||U===n.memoizedProps&&Se===n.memoizedState||(r.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||U===n.memoizedProps&&Se===n.memoizedState||(r.flags|=1024),r.memoizedProps=h,r.memoizedState=qe),T.props=h,T.state=qe,T.context=z,h=se):(typeof T.componentDidUpdate!="function"||U===n.memoizedProps&&Se===n.memoizedState||(r.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||U===n.memoizedProps&&Se===n.memoizedState||(r.flags|=1024),h=!1)}return Vu(n,r,l,h,v,m)}function Vu(n,r,l,h,m,v){cm(n,r);var T=(r.flags&128)!==0;if(!h&&!T)return m&&mp(r,l,!1),Qi(n,r,v);h=r.stateNode,B0.current=r;var U=T&&typeof l.getDerivedStateFromError!="function"?null:h.render();return r.flags|=1,n!==null&&T?(r.child=ks(r,n.child,null,v),r.child=ks(r,null,U,v)):Rn(n,r,U,v),r.memoizedState=h.state,m&&mp(r,l,!0),r.child}function hm(n){var r=n.stateNode;r.pendingContext?fp(n,r.pendingContext,r.pendingContext!==r.context):r.context&&fp(n,r.context,!1),wu(n,r.containerInfo)}function dm(n,r,l,h,m){return Us(),vu(m),r.flags|=256,Rn(n,r,l,h),r.child}var Gu={dehydrated:null,treeContext:null,retryLane:0};function Wu(n){return{baseLanes:n,cachePool:null,transitions:null}}function fm(n,r,l){var h=r.pendingProps,m=$t.current,v=!1,T=(r.flags&128)!==0,U;if((U=T)||(U=n!==null&&n.memoizedState===null?!1:(m&2)!==0),U?(v=!0,r.flags&=-129):(n===null||n.memoizedState!==null)&&(m|=1),jt($t,m&1),n===null)return _u(r),n=r.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((r.mode&1)===0?r.lanes=1:n.data==="$!"?r.lanes=8:r.lanes=1073741824,null):(T=h.children,n=h.fallback,v?(h=r.mode,v=r.child,T={mode:"hidden",children:T},(h&1)===0&&v!==null?(v.childLanes=0,v.pendingProps=T):v=Ul(T,h,0,null),n=ls(n,h,l,null),v.return=r,n.return=r,v.sibling=n,r.child=v,r.child.memoizedState=Wu(l),r.memoizedState=Gu,n):ju(r,T));if(m=n.memoizedState,m!==null&&(U=m.dehydrated,U!==null))return z0(n,r,T,h,U,m,l);if(v){v=h.fallback,T=r.mode,m=n.child,U=m.sibling;var z={mode:"hidden",children:h.children};return(T&1)===0&&r.child!==m?(h=r.child,h.childLanes=0,h.pendingProps=z,r.deletions=null):(h=Ir(m,z),h.subtreeFlags=m.subtreeFlags&14680064),U!==null?v=Ir(U,v):(v=ls(v,T,l,null),v.flags|=2),v.return=r,h.return=r,h.sibling=v,r.child=h,h=v,v=r.child,T=n.child.memoizedState,T=T===null?Wu(l):{baseLanes:T.baseLanes|l,cachePool:null,transitions:T.transitions},v.memoizedState=T,v.childLanes=n.childLanes&~l,r.memoizedState=Gu,h}return v=n.child,n=v.sibling,h=Ir(v,{mode:"visible",children:h.children}),(r.mode&1)===0&&(h.lanes=l),h.return=r,h.sibling=null,n!==null&&(l=r.deletions,l===null?(r.deletions=[n],r.flags|=16):l.push(n)),r.child=h,r.memoizedState=null,h}function ju(n,r){return r=Ul({mode:"visible",children:r},n.mode,0,null),r.return=n,n.child=r}function Ml(n,r,l,h){return h!==null&&vu(h),ks(r,n.child,null,l),n=ju(r,r.pendingProps.children),n.flags|=2,r.memoizedState=null,n}function z0(n,r,l,h,m,v,T){if(l)return r.flags&256?(r.flags&=-257,h=Bu(Error(t(422))),Ml(n,r,T,h)):r.memoizedState!==null?(r.child=n.child,r.flags|=128,null):(v=h.fallback,m=r.mode,h=Ul({mode:"visible",children:h.children},m,0,null),v=ls(v,m,T,null),v.flags|=2,h.return=r,v.return=r,h.sibling=v,r.child=h,(r.mode&1)!==0&&ks(r,n.child,null,T),r.child.memoizedState=Wu(T),r.memoizedState=Gu,v);if((r.mode&1)===0)return Ml(n,r,T,null);if(m.data==="$!"){if(h=m.nextSibling&&m.nextSibling.dataset,h)var U=h.dgst;return h=U,v=Error(t(419)),h=Bu(v,h,void 0),Ml(n,r,T,h)}if(U=(T&n.childLanes)!==0,zn||U){if(h=dn,h!==null){switch(T&-T){case 4:m=2;break;case 16:m=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:m=32;break;case 536870912:m=268435456;break;default:m=0}m=(m&(h.suspendedLanes|T))!==0?0:m,m!==0&&m!==v.retryLane&&(v.retryLane=m,$i(n,m),xi(h,n,m,-1))}return ah(),h=Bu(Error(t(421))),Ml(n,r,T,h)}return m.data==="$?"?(r.flags|=128,r.child=n.child,r=J0.bind(null,n),m._reactRetry=r,null):(n=v.treeContext,qn=Sr(m.nextSibling),Xn=r,Yt=!0,mi=null,n!==null&&(ni[ii++]=Yi,ni[ii++]=Ki,ni[ii++]=Jr,Yi=n.id,Ki=n.overflow,Jr=r),r=ju(r,h.children),r.flags|=4096,r)}function pm(n,r,l){n.lanes|=r;var h=n.alternate;h!==null&&(h.lanes|=r),Mu(n.return,r,l)}function Xu(n,r,l,h,m){var v=n.memoizedState;v===null?n.memoizedState={isBackwards:r,rendering:null,renderingStartTime:0,last:h,tail:l,tailMode:m}:(v.isBackwards=r,v.rendering=null,v.renderingStartTime=0,v.last=h,v.tail=l,v.tailMode=m)}function mm(n,r,l){var h=r.pendingProps,m=h.revealOrder,v=h.tail;if(Rn(n,r,h.children,l),h=$t.current,(h&2)!==0)h=h&1|2,r.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=r.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&pm(n,l,r);else if(n.tag===19)pm(n,l,r);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===r)break e;for(;n.sibling===null;){if(n.return===null||n.return===r)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}h&=1}if(jt($t,h),(r.mode&1)===0)r.memoizedState=null;else switch(m){case"forwards":for(l=r.child,m=null;l!==null;)n=l.alternate,n!==null&&ml(n)===null&&(m=l),l=l.sibling;l=m,l===null?(m=r.child,r.child=null):(m=l.sibling,l.sibling=null),Xu(r,!1,m,l,v);break;case"backwards":for(l=null,m=r.child,r.child=null;m!==null;){if(n=m.alternate,n!==null&&ml(n)===null){r.child=m;break}n=m.sibling,m.sibling=l,l=m,m=n}Xu(r,!0,l,null,v);break;case"together":Xu(r,!1,null,null,void 0);break;default:r.memoizedState=null}return r.child}function El(n,r){(r.mode&1)===0&&n!==null&&(n.alternate=null,r.alternate=null,r.flags|=2)}function Qi(n,r,l){if(n!==null&&(r.dependencies=n.dependencies),rs|=r.lanes,(l&r.childLanes)===0)return null;if(n!==null&&r.child!==n.child)throw Error(t(153));if(r.child!==null){for(n=r.child,l=Ir(n,n.pendingProps),r.child=l,l.return=r;n.sibling!==null;)n=n.sibling,l=l.sibling=Ir(n,n.pendingProps),l.return=r;l.sibling=null}return r.child}function H0(n,r,l){switch(r.tag){case 3:hm(r),Us();break;case 5:Cp(r);break;case 1:Bn(r.type)&&sl(r);break;case 4:wu(r,r.stateNode.containerInfo);break;case 10:var h=r.type._context,m=r.memoizedProps.value;jt(hl,h._currentValue),h._currentValue=m;break;case 13:if(h=r.memoizedState,h!==null)return h.dehydrated!==null?(jt($t,$t.current&1),r.flags|=128,null):(l&r.child.childLanes)!==0?fm(n,r,l):(jt($t,$t.current&1),n=Qi(n,r,l),n!==null?n.sibling:null);jt($t,$t.current&1);break;case 19:if(h=(l&r.childLanes)!==0,(n.flags&128)!==0){if(h)return mm(n,r,l);r.flags|=128}if(m=r.memoizedState,m!==null&&(m.rendering=null,m.tail=null,m.lastEffect=null),jt($t,$t.current),h)break;return null;case 22:case 23:return r.lanes=0,lm(n,r,l)}return Qi(n,r,l)}var gm,qu,_m,vm;gm=function(n,r){for(var l=r.child;l!==null;){if(l.tag===5||l.tag===6)n.appendChild(l.stateNode);else if(l.tag!==4&&l.child!==null){l.child.return=l,l=l.child;continue}if(l===r)break;for(;l.sibling===null;){if(l.return===null||l.return===r)return;l=l.return}l.sibling.return=l.return,l=l.sibling}},qu=function(){},_m=function(n,r,l,h){var m=n.memoizedProps;if(m!==h){n=r.stateNode,ns(Ui.current);var v=null;switch(l){case"input":m=W(n,m),h=W(n,h),v=[];break;case"select":m=re({},m,{value:void 0}),h=re({},h,{value:void 0}),v=[];break;case"textarea":m=w(n,m),h=w(n,h),v=[];break;default:typeof m.onClick!="function"&&typeof h.onClick=="function"&&(n.onclick=nl)}_t(l,h);var T;l=null;for(se in m)if(!h.hasOwnProperty(se)&&m.hasOwnProperty(se)&&m[se]!=null)if(se==="style"){var U=m[se];for(T in U)U.hasOwnProperty(T)&&(l||(l={}),l[T]="")}else se!=="dangerouslySetInnerHTML"&&se!=="children"&&se!=="suppressContentEditableWarning"&&se!=="suppressHydrationWarning"&&se!=="autoFocus"&&(s.hasOwnProperty(se)?v||(v=[]):(v=v||[]).push(se,null));for(se in h){var z=h[se];if(U=m!=null?m[se]:void 0,h.hasOwnProperty(se)&&z!==U&&(z!=null||U!=null))if(se==="style")if(U){for(T in U)!U.hasOwnProperty(T)||z&&z.hasOwnProperty(T)||(l||(l={}),l[T]="");for(T in z)z.hasOwnProperty(T)&&U[T]!==z[T]&&(l||(l={}),l[T]=z[T])}else l||(v||(v=[]),v.push(se,l)),l=z;else se==="dangerouslySetInnerHTML"?(z=z?z.__html:void 0,U=U?U.__html:void 0,z!=null&&U!==z&&(v=v||[]).push(se,z)):se==="children"?typeof z!="string"&&typeof z!="number"||(v=v||[]).push(se,""+z):se!=="suppressContentEditableWarning"&&se!=="suppressHydrationWarning"&&(s.hasOwnProperty(se)?(z!=null&&se==="onScroll"&&Xt("scroll",n),v||U===z||(v=[])):(v=v||[]).push(se,z))}l&&(v=v||[]).push("style",l);var se=v;(r.updateQueue=se)&&(r.flags|=4)}},vm=function(n,r,l,h){l!==h&&(r.flags|=4)};function sa(n,r){if(!Yt)switch(n.tailMode){case"hidden":r=n.tail;for(var l=null;r!==null;)r.alternate!==null&&(l=r),r=r.sibling;l===null?n.tail=null:l.sibling=null;break;case"collapsed":l=n.tail;for(var h=null;l!==null;)l.alternate!==null&&(h=l),l=l.sibling;h===null?r||n.tail===null?n.tail=null:n.tail.sibling=null:h.sibling=null}}function En(n){var r=n.alternate!==null&&n.alternate.child===n.child,l=0,h=0;if(r)for(var m=n.child;m!==null;)l|=m.lanes|m.childLanes,h|=m.subtreeFlags&14680064,h|=m.flags&14680064,m.return=n,m=m.sibling;else for(m=n.child;m!==null;)l|=m.lanes|m.childLanes,h|=m.subtreeFlags,h|=m.flags,m.return=n,m=m.sibling;return n.subtreeFlags|=h,n.childLanes=l,r}function V0(n,r,l){var h=r.pendingProps;switch(mu(r),r.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return En(r),null;case 1:return Bn(r.type)&&rl(),En(r),null;case 3:return h=r.stateNode,Bs(),qt(On),qt(Sn),Ru(),h.pendingContext&&(h.context=h.pendingContext,h.pendingContext=null),(n===null||n.child===null)&&(cl(r)?r.flags|=4:n===null||n.memoizedState.isDehydrated&&(r.flags&256)===0||(r.flags|=1024,mi!==null&&(rh(mi),mi=null))),qu(n,r),En(r),null;case 5:Au(r);var m=ns(ea.current);if(l=r.type,n!==null&&r.stateNode!=null)_m(n,r,l,h,m),n.ref!==r.ref&&(r.flags|=512,r.flags|=2097152);else{if(!h){if(r.stateNode===null)throw Error(t(166));return En(r),null}if(n=ns(Ui.current),cl(r)){h=r.stateNode,l=r.type;var v=r.memoizedProps;switch(h[Ni]=r,h[Ko]=v,n=(r.mode&1)!==0,l){case"dialog":Xt("cancel",h),Xt("close",h);break;case"iframe":case"object":case"embed":Xt("load",h);break;case"video":case"audio":for(m=0;m<Xo.length;m++)Xt(Xo[m],h);break;case"source":Xt("error",h);break;case"img":case"image":case"link":Xt("error",h),Xt("load",h);break;case"details":Xt("toggle",h);break;case"input":De(h,v),Xt("invalid",h);break;case"select":h._wrapperState={wasMultiple:!!v.multiple},Xt("invalid",h);break;case"textarea":Q(h,v),Xt("invalid",h)}_t(l,v),m=null;for(var T in v)if(v.hasOwnProperty(T)){var U=v[T];T==="children"?typeof U=="string"?h.textContent!==U&&(v.suppressHydrationWarning!==!0&&tl(h.textContent,U,n),m=["children",U]):typeof U=="number"&&h.textContent!==""+U&&(v.suppressHydrationWarning!==!0&&tl(h.textContent,U,n),m=["children",""+U]):s.hasOwnProperty(T)&&U!=null&&T==="onScroll"&&Xt("scroll",h)}switch(l){case"input":Mt(h),Ie(h,v,!0);break;case"textarea":Mt(h),ye(h);break;case"select":case"option":break;default:typeof v.onClick=="function"&&(h.onclick=nl)}h=m,r.updateQueue=h,h!==null&&(r.flags|=4)}else{T=m.nodeType===9?m:m.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=ge(l)),n==="http://www.w3.org/1999/xhtml"?l==="script"?(n=T.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof h.is=="string"?n=T.createElement(l,{is:h.is}):(n=T.createElement(l),l==="select"&&(T=n,h.multiple?T.multiple=!0:h.size&&(T.size=h.size))):n=T.createElementNS(n,l),n[Ni]=r,n[Ko]=h,gm(n,r,!1,!1),r.stateNode=n;e:{switch(T=at(l,h),l){case"dialog":Xt("cancel",n),Xt("close",n),m=h;break;case"iframe":case"object":case"embed":Xt("load",n),m=h;break;case"video":case"audio":for(m=0;m<Xo.length;m++)Xt(Xo[m],n);m=h;break;case"source":Xt("error",n),m=h;break;case"img":case"image":case"link":Xt("error",n),Xt("load",n),m=h;break;case"details":Xt("toggle",n),m=h;break;case"input":De(n,h),m=W(n,h),Xt("invalid",n);break;case"option":m=h;break;case"select":n._wrapperState={wasMultiple:!!h.multiple},m=re({},h,{value:void 0}),Xt("invalid",n);break;case"textarea":Q(n,h),m=w(n,h),Xt("invalid",n);break;default:m=h}_t(l,m),U=m;for(v in U)if(U.hasOwnProperty(v)){var z=U[v];v==="style"?tt(n,z):v==="dangerouslySetInnerHTML"?(z=z?z.__html:void 0,z!=null&&Be(n,z)):v==="children"?typeof z=="string"?(l!=="textarea"||z!=="")&&gt(n,z):typeof z=="number"&&gt(n,""+z):v!=="suppressContentEditableWarning"&&v!=="suppressHydrationWarning"&&v!=="autoFocus"&&(s.hasOwnProperty(v)?z!=null&&v==="onScroll"&&Xt("scroll",n):z!=null&&I(n,v,z,T))}switch(l){case"input":Mt(n),Ie(n,h,!1);break;case"textarea":Mt(n),ye(n);break;case"option":h.value!=null&&n.setAttribute("value",""+Te(h.value));break;case"select":n.multiple=!!h.multiple,v=h.value,v!=null?N(n,!!h.multiple,v,!1):h.defaultValue!=null&&N(n,!!h.multiple,h.defaultValue,!0);break;default:typeof m.onClick=="function"&&(n.onclick=nl)}switch(l){case"button":case"input":case"select":case"textarea":h=!!h.autoFocus;break e;case"img":h=!0;break e;default:h=!1}}h&&(r.flags|=4)}r.ref!==null&&(r.flags|=512,r.flags|=2097152)}return En(r),null;case 6:if(n&&r.stateNode!=null)vm(n,r,n.memoizedProps,h);else{if(typeof h!="string"&&r.stateNode===null)throw Error(t(166));if(l=ns(ea.current),ns(Ui.current),cl(r)){if(h=r.stateNode,l=r.memoizedProps,h[Ni]=r,(v=h.nodeValue!==l)&&(n=Xn,n!==null))switch(n.tag){case 3:tl(h.nodeValue,l,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&tl(h.nodeValue,l,(n.mode&1)!==0)}v&&(r.flags|=4)}else h=(l.nodeType===9?l:l.ownerDocument).createTextNode(h),h[Ni]=r,r.stateNode=h}return En(r),null;case 13:if(qt($t),h=r.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Yt&&qn!==null&&(r.mode&1)!==0&&(r.flags&128)===0)Sp(),Us(),r.flags|=98560,v=!1;else if(v=cl(r),h!==null&&h.dehydrated!==null){if(n===null){if(!v)throw Error(t(318));if(v=r.memoizedState,v=v!==null?v.dehydrated:null,!v)throw Error(t(317));v[Ni]=r}else Us(),(r.flags&128)===0&&(r.memoizedState=null),r.flags|=4;En(r),v=!1}else mi!==null&&(rh(mi),mi=null),v=!0;if(!v)return r.flags&65536?r:null}return(r.flags&128)!==0?(r.lanes=l,r):(h=h!==null,h!==(n!==null&&n.memoizedState!==null)&&h&&(r.child.flags|=8192,(r.mode&1)!==0&&(n===null||($t.current&1)!==0?on===0&&(on=3):ah())),r.updateQueue!==null&&(r.flags|=4),En(r),null);case 4:return Bs(),qu(n,r),n===null&&qo(r.stateNode.containerInfo),En(r),null;case 10:return Su(r.type._context),En(r),null;case 17:return Bn(r.type)&&rl(),En(r),null;case 19:if(qt($t),v=r.memoizedState,v===null)return En(r),null;if(h=(r.flags&128)!==0,T=v.rendering,T===null)if(h)sa(v,!1);else{if(on!==0||n!==null&&(n.flags&128)!==0)for(n=r.child;n!==null;){if(T=ml(n),T!==null){for(r.flags|=128,sa(v,!1),h=T.updateQueue,h!==null&&(r.updateQueue=h,r.flags|=4),r.subtreeFlags=0,h=l,l=r.child;l!==null;)v=l,n=h,v.flags&=14680066,T=v.alternate,T===null?(v.childLanes=0,v.lanes=n,v.child=null,v.subtreeFlags=0,v.memoizedProps=null,v.memoizedState=null,v.updateQueue=null,v.dependencies=null,v.stateNode=null):(v.childLanes=T.childLanes,v.lanes=T.lanes,v.child=T.child,v.subtreeFlags=0,v.deletions=null,v.memoizedProps=T.memoizedProps,v.memoizedState=T.memoizedState,v.updateQueue=T.updateQueue,v.type=T.type,n=T.dependencies,v.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),l=l.sibling;return jt($t,$t.current&1|2),r.child}n=n.sibling}v.tail!==null&&be()>Gs&&(r.flags|=128,h=!0,sa(v,!1),r.lanes=4194304)}else{if(!h)if(n=ml(T),n!==null){if(r.flags|=128,h=!0,l=n.updateQueue,l!==null&&(r.updateQueue=l,r.flags|=4),sa(v,!0),v.tail===null&&v.tailMode==="hidden"&&!T.alternate&&!Yt)return En(r),null}else 2*be()-v.renderingStartTime>Gs&&l!==1073741824&&(r.flags|=128,h=!0,sa(v,!1),r.lanes=4194304);v.isBackwards?(T.sibling=r.child,r.child=T):(l=v.last,l!==null?l.sibling=T:r.child=T,v.last=T)}return v.tail!==null?(r=v.tail,v.rendering=r,v.tail=r.sibling,v.renderingStartTime=be(),r.sibling=null,l=$t.current,jt($t,h?l&1|2:l&1),r):(En(r),null);case 22:case 23:return oh(),h=r.memoizedState!==null,n!==null&&n.memoizedState!==null!==h&&(r.flags|=8192),h&&(r.mode&1)!==0?(Yn&1073741824)!==0&&(En(r),r.subtreeFlags&6&&(r.flags|=8192)):En(r),null;case 24:return null;case 25:return null}throw Error(t(156,r.tag))}function G0(n,r){switch(mu(r),r.tag){case 1:return Bn(r.type)&&rl(),n=r.flags,n&65536?(r.flags=n&-65537|128,r):null;case 3:return Bs(),qt(On),qt(Sn),Ru(),n=r.flags,(n&65536)!==0&&(n&128)===0?(r.flags=n&-65537|128,r):null;case 5:return Au(r),null;case 13:if(qt($t),n=r.memoizedState,n!==null&&n.dehydrated!==null){if(r.alternate===null)throw Error(t(340));Us()}return n=r.flags,n&65536?(r.flags=n&-65537|128,r):null;case 19:return qt($t),null;case 4:return Bs(),null;case 10:return Su(r.type._context),null;case 22:case 23:return oh(),null;case 24:return null;default:return null}}var Tl=!1,Tn=!1,W0=typeof WeakSet=="function"?WeakSet:Set,je=null;function Hs(n,r){var l=n.ref;if(l!==null)if(typeof l=="function")try{l(null)}catch(h){Jt(n,r,h)}else l.current=null}function Yu(n,r,l){try{l()}catch(h){Jt(n,r,h)}}var xm=!1;function j0(n,r){if(ou=Wa,n=Zf(),Qc(n)){if("selectionStart"in n)var l={start:n.selectionStart,end:n.selectionEnd};else e:{l=(l=n.ownerDocument)&&l.defaultView||window;var h=l.getSelection&&l.getSelection();if(h&&h.rangeCount!==0){l=h.anchorNode;var m=h.anchorOffset,v=h.focusNode;h=h.focusOffset;try{l.nodeType,v.nodeType}catch{l=null;break e}var T=0,U=-1,z=-1,se=0,Me=0,we=n,Se=null;t:for(;;){for(var He;we!==l||m!==0&&we.nodeType!==3||(U=T+m),we!==v||h!==0&&we.nodeType!==3||(z=T+h),we.nodeType===3&&(T+=we.nodeValue.length),(He=we.firstChild)!==null;)Se=we,we=He;for(;;){if(we===n)break t;if(Se===l&&++se===m&&(U=T),Se===v&&++Me===h&&(z=T),(He=we.nextSibling)!==null)break;we=Se,Se=we.parentNode}we=He}l=U===-1||z===-1?null:{start:U,end:z}}else l=null}l=l||{start:0,end:0}}else l=null;for(au={focusedElem:n,selectionRange:l},Wa=!1,je=r;je!==null;)if(r=je,n=r.child,(r.subtreeFlags&1028)!==0&&n!==null)n.return=r,je=n;else for(;je!==null;){r=je;try{var qe=r.alternate;if((r.flags&1024)!==0)switch(r.tag){case 0:case 11:case 15:break;case 1:if(qe!==null){var Ke=qe.memoizedProps,en=qe.memoizedState,$=r.stateNode,G=$.getSnapshotBeforeUpdate(r.elementType===r.type?Ke:gi(r.type,Ke),en);$.__reactInternalSnapshotBeforeUpdate=G}break;case 3:var te=r.stateNode.containerInfo;te.nodeType===1?te.textContent="":te.nodeType===9&&te.documentElement&&te.removeChild(te.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Re){Jt(r,r.return,Re)}if(n=r.sibling,n!==null){n.return=r.return,je=n;break}je=r.return}return qe=xm,xm=!1,qe}function oa(n,r,l){var h=r.updateQueue;if(h=h!==null?h.lastEffect:null,h!==null){var m=h=h.next;do{if((m.tag&n)===n){var v=m.destroy;m.destroy=void 0,v!==void 0&&Yu(r,l,v)}m=m.next}while(m!==h)}}function wl(n,r){if(r=r.updateQueue,r=r!==null?r.lastEffect:null,r!==null){var l=r=r.next;do{if((l.tag&n)===n){var h=l.create;l.destroy=h()}l=l.next}while(l!==r)}}function Ku(n){var r=n.ref;if(r!==null){var l=n.stateNode;switch(n.tag){case 5:n=l;break;default:n=l}typeof r=="function"?r(n):r.current=n}}function ym(n){var r=n.alternate;r!==null&&(n.alternate=null,ym(r)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(r=n.stateNode,r!==null&&(delete r[Ni],delete r[Ko],delete r[hu],delete r[b0],delete r[R0])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Sm(n){return n.tag===5||n.tag===3||n.tag===4}function Mm(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Sm(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function $u(n,r,l){var h=n.tag;if(h===5||h===6)n=n.stateNode,r?l.nodeType===8?l.parentNode.insertBefore(n,r):l.insertBefore(n,r):(l.nodeType===8?(r=l.parentNode,r.insertBefore(n,l)):(r=l,r.appendChild(n)),l=l._reactRootContainer,l!=null||r.onclick!==null||(r.onclick=nl));else if(h!==4&&(n=n.child,n!==null))for($u(n,r,l),n=n.sibling;n!==null;)$u(n,r,l),n=n.sibling}function Zu(n,r,l){var h=n.tag;if(h===5||h===6)n=n.stateNode,r?l.insertBefore(n,r):l.appendChild(n);else if(h!==4&&(n=n.child,n!==null))for(Zu(n,r,l),n=n.sibling;n!==null;)Zu(n,r,l),n=n.sibling}var mn=null,_i=!1;function br(n,r,l){for(l=l.child;l!==null;)Em(n,r,l),l=l.sibling}function Em(n,r,l){if(bt&&typeof bt.onCommitFiberUnmount=="function")try{bt.onCommitFiberUnmount(Ut,l)}catch{}switch(l.tag){case 5:Tn||Hs(l,r);case 6:var h=mn,m=_i;mn=null,br(n,r,l),mn=h,_i=m,mn!==null&&(_i?(n=mn,l=l.stateNode,n.nodeType===8?n.parentNode.removeChild(l):n.removeChild(l)):mn.removeChild(l.stateNode));break;case 18:mn!==null&&(_i?(n=mn,l=l.stateNode,n.nodeType===8?uu(n.parentNode,l):n.nodeType===1&&uu(n,l),Oo(n)):uu(mn,l.stateNode));break;case 4:h=mn,m=_i,mn=l.stateNode.containerInfo,_i=!0,br(n,r,l),mn=h,_i=m;break;case 0:case 11:case 14:case 15:if(!Tn&&(h=l.updateQueue,h!==null&&(h=h.lastEffect,h!==null))){m=h=h.next;do{var v=m,T=v.destroy;v=v.tag,T!==void 0&&((v&2)!==0||(v&4)!==0)&&Yu(l,r,T),m=m.next}while(m!==h)}br(n,r,l);break;case 1:if(!Tn&&(Hs(l,r),h=l.stateNode,typeof h.componentWillUnmount=="function"))try{h.props=l.memoizedProps,h.state=l.memoizedState,h.componentWillUnmount()}catch(U){Jt(l,r,U)}br(n,r,l);break;case 21:br(n,r,l);break;case 22:l.mode&1?(Tn=(h=Tn)||l.memoizedState!==null,br(n,r,l),Tn=h):br(n,r,l);break;default:br(n,r,l)}}function Tm(n){var r=n.updateQueue;if(r!==null){n.updateQueue=null;var l=n.stateNode;l===null&&(l=n.stateNode=new W0),r.forEach(function(h){var m=ex.bind(null,n,h);l.has(h)||(l.add(h),h.then(m,m))})}}function vi(n,r){var l=r.deletions;if(l!==null)for(var h=0;h<l.length;h++){var m=l[h];try{var v=n,T=r,U=T;e:for(;U!==null;){switch(U.tag){case 5:mn=U.stateNode,_i=!1;break e;case 3:mn=U.stateNode.containerInfo,_i=!0;break e;case 4:mn=U.stateNode.containerInfo,_i=!0;break e}U=U.return}if(mn===null)throw Error(t(160));Em(v,T,m),mn=null,_i=!1;var z=m.alternate;z!==null&&(z.return=null),m.return=null}catch(se){Jt(m,r,se)}}if(r.subtreeFlags&12854)for(r=r.child;r!==null;)wm(r,n),r=r.sibling}function wm(n,r){var l=n.alternate,h=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(vi(r,n),Fi(n),h&4){try{oa(3,n,n.return),wl(3,n)}catch(Ke){Jt(n,n.return,Ke)}try{oa(5,n,n.return)}catch(Ke){Jt(n,n.return,Ke)}}break;case 1:vi(r,n),Fi(n),h&512&&l!==null&&Hs(l,l.return);break;case 5:if(vi(r,n),Fi(n),h&512&&l!==null&&Hs(l,l.return),n.flags&32){var m=n.stateNode;try{gt(m,"")}catch(Ke){Jt(n,n.return,Ke)}}if(h&4&&(m=n.stateNode,m!=null)){var v=n.memoizedProps,T=l!==null?l.memoizedProps:v,U=n.type,z=n.updateQueue;if(n.updateQueue=null,z!==null)try{U==="input"&&v.type==="radio"&&v.name!=null&&xe(m,v),at(U,T);var se=at(U,v);for(T=0;T<z.length;T+=2){var Me=z[T],we=z[T+1];Me==="style"?tt(m,we):Me==="dangerouslySetInnerHTML"?Be(m,we):Me==="children"?gt(m,we):I(m,Me,we,se)}switch(U){case"input":ze(m,v);break;case"textarea":_e(m,v);break;case"select":var Se=m._wrapperState.wasMultiple;m._wrapperState.wasMultiple=!!v.multiple;var He=v.value;He!=null?N(m,!!v.multiple,He,!1):Se!==!!v.multiple&&(v.defaultValue!=null?N(m,!!v.multiple,v.defaultValue,!0):N(m,!!v.multiple,v.multiple?[]:"",!1))}m[Ko]=v}catch(Ke){Jt(n,n.return,Ke)}}break;case 6:if(vi(r,n),Fi(n),h&4){if(n.stateNode===null)throw Error(t(162));m=n.stateNode,v=n.memoizedProps;try{m.nodeValue=v}catch(Ke){Jt(n,n.return,Ke)}}break;case 3:if(vi(r,n),Fi(n),h&4&&l!==null&&l.memoizedState.isDehydrated)try{Oo(r.containerInfo)}catch(Ke){Jt(n,n.return,Ke)}break;case 4:vi(r,n),Fi(n);break;case 13:vi(r,n),Fi(n),m=n.child,m.flags&8192&&(v=m.memoizedState!==null,m.stateNode.isHidden=v,!v||m.alternate!==null&&m.alternate.memoizedState!==null||(eh=be())),h&4&&Tm(n);break;case 22:if(Me=l!==null&&l.memoizedState!==null,n.mode&1?(Tn=(se=Tn)||Me,vi(r,n),Tn=se):vi(r,n),Fi(n),h&8192){if(se=n.memoizedState!==null,(n.stateNode.isHidden=se)&&!Me&&(n.mode&1)!==0)for(je=n,Me=n.child;Me!==null;){for(we=je=Me;je!==null;){switch(Se=je,He=Se.child,Se.tag){case 0:case 11:case 14:case 15:oa(4,Se,Se.return);break;case 1:Hs(Se,Se.return);var qe=Se.stateNode;if(typeof qe.componentWillUnmount=="function"){h=Se,l=Se.return;try{r=h,qe.props=r.memoizedProps,qe.state=r.memoizedState,qe.componentWillUnmount()}catch(Ke){Jt(h,l,Ke)}}break;case 5:Hs(Se,Se.return);break;case 22:if(Se.memoizedState!==null){Rm(we);continue}}He!==null?(He.return=Se,je=He):Rm(we)}Me=Me.sibling}e:for(Me=null,we=n;;){if(we.tag===5){if(Me===null){Me=we;try{m=we.stateNode,se?(v=m.style,typeof v.setProperty=="function"?v.setProperty("display","none","important"):v.display="none"):(U=we.stateNode,z=we.memoizedProps.style,T=z!=null&&z.hasOwnProperty("display")?z.display:null,U.style.display=rt("display",T))}catch(Ke){Jt(n,n.return,Ke)}}}else if(we.tag===6){if(Me===null)try{we.stateNode.nodeValue=se?"":we.memoizedProps}catch(Ke){Jt(n,n.return,Ke)}}else if((we.tag!==22&&we.tag!==23||we.memoizedState===null||we===n)&&we.child!==null){we.child.return=we,we=we.child;continue}if(we===n)break e;for(;we.sibling===null;){if(we.return===null||we.return===n)break e;Me===we&&(Me=null),we=we.return}Me===we&&(Me=null),we.sibling.return=we.return,we=we.sibling}}break;case 19:vi(r,n),Fi(n),h&4&&Tm(n);break;case 21:break;default:vi(r,n),Fi(n)}}function Fi(n){var r=n.flags;if(r&2){try{e:{for(var l=n.return;l!==null;){if(Sm(l)){var h=l;break e}l=l.return}throw Error(t(160))}switch(h.tag){case 5:var m=h.stateNode;h.flags&32&&(gt(m,""),h.flags&=-33);var v=Mm(n);Zu(n,v,m);break;case 3:case 4:var T=h.stateNode.containerInfo,U=Mm(n);$u(n,U,T);break;default:throw Error(t(161))}}catch(z){Jt(n,n.return,z)}n.flags&=-3}r&4096&&(n.flags&=-4097)}function X0(n,r,l){je=n,Am(n)}function Am(n,r,l){for(var h=(n.mode&1)!==0;je!==null;){var m=je,v=m.child;if(m.tag===22&&h){var T=m.memoizedState!==null||Tl;if(!T){var U=m.alternate,z=U!==null&&U.memoizedState!==null||Tn;U=Tl;var se=Tn;if(Tl=T,(Tn=z)&&!se)for(je=m;je!==null;)T=je,z=T.child,T.tag===22&&T.memoizedState!==null?Cm(m):z!==null?(z.return=T,je=z):Cm(m);for(;v!==null;)je=v,Am(v),v=v.sibling;je=m,Tl=U,Tn=se}bm(n)}else(m.subtreeFlags&8772)!==0&&v!==null?(v.return=m,je=v):bm(n)}}function bm(n){for(;je!==null;){var r=je;if((r.flags&8772)!==0){var l=r.alternate;try{if((r.flags&8772)!==0)switch(r.tag){case 0:case 11:case 15:Tn||wl(5,r);break;case 1:var h=r.stateNode;if(r.flags&4&&!Tn)if(l===null)h.componentDidMount();else{var m=r.elementType===r.type?l.memoizedProps:gi(r.type,l.memoizedProps);h.componentDidUpdate(m,l.memoizedState,h.__reactInternalSnapshotBeforeUpdate)}var v=r.updateQueue;v!==null&&Rp(r,v,h);break;case 3:var T=r.updateQueue;if(T!==null){if(l=null,r.child!==null)switch(r.child.tag){case 5:l=r.child.stateNode;break;case 1:l=r.child.stateNode}Rp(r,T,l)}break;case 5:var U=r.stateNode;if(l===null&&r.flags&4){l=U;var z=r.memoizedProps;switch(r.type){case"button":case"input":case"select":case"textarea":z.autoFocus&&l.focus();break;case"img":z.src&&(l.src=z.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(r.memoizedState===null){var se=r.alternate;if(se!==null){var Me=se.memoizedState;if(Me!==null){var we=Me.dehydrated;we!==null&&Oo(we)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}Tn||r.flags&512&&Ku(r)}catch(Se){Jt(r,r.return,Se)}}if(r===n){je=null;break}if(l=r.sibling,l!==null){l.return=r.return,je=l;break}je=r.return}}function Rm(n){for(;je!==null;){var r=je;if(r===n){je=null;break}var l=r.sibling;if(l!==null){l.return=r.return,je=l;break}je=r.return}}function Cm(n){for(;je!==null;){var r=je;try{switch(r.tag){case 0:case 11:case 15:var l=r.return;try{wl(4,r)}catch(z){Jt(r,l,z)}break;case 1:var h=r.stateNode;if(typeof h.componentDidMount=="function"){var m=r.return;try{h.componentDidMount()}catch(z){Jt(r,m,z)}}var v=r.return;try{Ku(r)}catch(z){Jt(r,v,z)}break;case 5:var T=r.return;try{Ku(r)}catch(z){Jt(r,T,z)}}}catch(z){Jt(r,r.return,z)}if(r===n){je=null;break}var U=r.sibling;if(U!==null){U.return=r.return,je=U;break}je=r.return}}var q0=Math.ceil,Al=b.ReactCurrentDispatcher,Qu=b.ReactCurrentOwner,oi=b.ReactCurrentBatchConfig,Pt=0,dn=null,tn=null,gn=0,Yn=0,Vs=Mr(0),on=0,aa=null,rs=0,bl=0,Ju=0,la=null,Hn=null,eh=0,Gs=1/0,Ji=null,Rl=!1,th=null,Rr=null,Cl=!1,Cr=null,Pl=0,ca=0,nh=null,Ll=-1,Il=0;function Cn(){return(Pt&6)!==0?be():Ll!==-1?Ll:Ll=be()}function Pr(n){return(n.mode&1)===0?1:(Pt&2)!==0&&gn!==0?gn&-gn:P0.transition!==null?(Il===0&&(Il=bn()),Il):(n=Ot,n!==0||(n=window.event,n=n===void 0?16:Lf(n.type)),n)}function xi(n,r,l,h){if(50<ca)throw ca=0,nh=null,Error(t(185));Fn(n,l,h),((Pt&2)===0||n!==dn)&&(n===dn&&((Pt&2)===0&&(bl|=l),on===4&&Lr(n,gn)),Vn(n,h),l===1&&Pt===0&&(r.mode&1)===0&&(Gs=be()+500,ol&&Tr()))}function Vn(n,r){var l=n.callbackNode;ei(n,r);var h=Di(n,n===dn?gn:0);if(h===0)l!==null&&le(l),n.callbackNode=null,n.callbackPriority=0;else if(r=h&-h,n.callbackPriority!==r){if(l!=null&&le(l),r===1)n.tag===0?C0(Lm.bind(null,n)):gp(Lm.bind(null,n)),w0(function(){(Pt&6)===0&&Tr()}),l=null;else{switch(Ef(h)){case 1:l=Ye;break;case 4:l=ct;break;case 16:l=dt;break;case 536870912:l=Rt;break;default:l=dt}l=Bm(l,Pm.bind(null,n))}n.callbackPriority=r,n.callbackNode=l}}function Pm(n,r){if(Ll=-1,Il=0,(Pt&6)!==0)throw Error(t(327));var l=n.callbackNode;if(Ws()&&n.callbackNode!==l)return null;var h=Di(n,n===dn?gn:0);if(h===0)return null;if((h&30)!==0||(h&n.expiredLanes)!==0||r)r=Dl(n,h);else{r=h;var m=Pt;Pt|=2;var v=Dm();(dn!==n||gn!==r)&&(Ji=null,Gs=be()+500,os(n,r));do try{$0();break}catch(U){Im(n,U)}while(!0);yu(),Al.current=v,Pt=m,tn!==null?r=0:(dn=null,gn=0,r=on)}if(r!==0){if(r===2&&(m=ji(n),m!==0&&(h=m,r=ih(n,m))),r===1)throw l=aa,os(n,0),Lr(n,h),Vn(n,be()),l;if(r===6)Lr(n,h);else{if(m=n.current.alternate,(h&30)===0&&!Y0(m)&&(r=Dl(n,h),r===2&&(v=ji(n),v!==0&&(h=v,r=ih(n,v))),r===1))throw l=aa,os(n,0),Lr(n,h),Vn(n,be()),l;switch(n.finishedWork=m,n.finishedLanes=h,r){case 0:case 1:throw Error(t(345));case 2:as(n,Hn,Ji);break;case 3:if(Lr(n,h),(h&130023424)===h&&(r=eh+500-be(),10<r)){if(Di(n,0)!==0)break;if(m=n.suspendedLanes,(m&h)!==h){Cn(),n.pingedLanes|=n.suspendedLanes&m;break}n.timeoutHandle=cu(as.bind(null,n,Hn,Ji),r);break}as(n,Hn,Ji);break;case 4:if(Lr(n,h),(h&4194240)===h)break;for(r=n.eventTimes,m=-1;0<h;){var T=31-vt(h);v=1<<T,T=r[T],T>m&&(m=T),h&=~v}if(h=m,h=be()-h,h=(120>h?120:480>h?480:1080>h?1080:1920>h?1920:3e3>h?3e3:4320>h?4320:1960*q0(h/1960))-h,10<h){n.timeoutHandle=cu(as.bind(null,n,Hn,Ji),h);break}as(n,Hn,Ji);break;case 5:as(n,Hn,Ji);break;default:throw Error(t(329))}}}return Vn(n,be()),n.callbackNode===l?Pm.bind(null,n):null}function ih(n,r){var l=la;return n.current.memoizedState.isDehydrated&&(os(n,r).flags|=256),n=Dl(n,r),n!==2&&(r=Hn,Hn=l,r!==null&&rh(r)),n}function rh(n){Hn===null?Hn=n:Hn.push.apply(Hn,n)}function Y0(n){for(var r=n;;){if(r.flags&16384){var l=r.updateQueue;if(l!==null&&(l=l.stores,l!==null))for(var h=0;h<l.length;h++){var m=l[h],v=m.getSnapshot;m=m.value;try{if(!pi(v(),m))return!1}catch{return!1}}}if(l=r.child,r.subtreeFlags&16384&&l!==null)l.return=r,r=l;else{if(r===n)break;for(;r.sibling===null;){if(r.return===null||r.return===n)return!0;r=r.return}r.sibling.return=r.return,r=r.sibling}}return!0}function Lr(n,r){for(r&=~Ju,r&=~bl,n.suspendedLanes|=r,n.pingedLanes&=~r,n=n.expirationTimes;0<r;){var l=31-vt(r),h=1<<l;n[l]=-1,r&=~h}}function Lm(n){if((Pt&6)!==0)throw Error(t(327));Ws();var r=Di(n,0);if((r&1)===0)return Vn(n,be()),null;var l=Dl(n,r);if(n.tag!==0&&l===2){var h=ji(n);h!==0&&(r=h,l=ih(n,h))}if(l===1)throw l=aa,os(n,0),Lr(n,r),Vn(n,be()),l;if(l===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=r,as(n,Hn,Ji),Vn(n,be()),null}function sh(n,r){var l=Pt;Pt|=1;try{return n(r)}finally{Pt=l,Pt===0&&(Gs=be()+500,ol&&Tr())}}function ss(n){Cr!==null&&Cr.tag===0&&(Pt&6)===0&&Ws();var r=Pt;Pt|=1;var l=oi.transition,h=Ot;try{if(oi.transition=null,Ot=1,n)return n()}finally{Ot=h,oi.transition=l,Pt=r,(Pt&6)===0&&Tr()}}function oh(){Yn=Vs.current,qt(Vs)}function os(n,r){n.finishedWork=null,n.finishedLanes=0;var l=n.timeoutHandle;if(l!==-1&&(n.timeoutHandle=-1,T0(l)),tn!==null)for(l=tn.return;l!==null;){var h=l;switch(mu(h),h.tag){case 1:h=h.type.childContextTypes,h!=null&&rl();break;case 3:Bs(),qt(On),qt(Sn),Ru();break;case 5:Au(h);break;case 4:Bs();break;case 13:qt($t);break;case 19:qt($t);break;case 10:Su(h.type._context);break;case 22:case 23:oh()}l=l.return}if(dn=n,tn=n=Ir(n.current,null),gn=Yn=r,on=0,aa=null,Ju=bl=rs=0,Hn=la=null,ts!==null){for(r=0;r<ts.length;r++)if(l=ts[r],h=l.interleaved,h!==null){l.interleaved=null;var m=h.next,v=l.pending;if(v!==null){var T=v.next;v.next=m,h.next=T}l.pending=h}ts=null}return n}function Im(n,r){do{var l=tn;try{if(yu(),gl.current=yl,_l){for(var h=Zt.memoizedState;h!==null;){var m=h.queue;m!==null&&(m.pending=null),h=h.next}_l=!1}if(is=0,hn=sn=Zt=null,ta=!1,na=0,Qu.current=null,l===null||l.return===null){on=1,aa=r,tn=null;break}e:{var v=n,T=l.return,U=l,z=r;if(r=gn,U.flags|=32768,z!==null&&typeof z=="object"&&typeof z.then=="function"){var se=z,Me=U,we=Me.tag;if((Me.mode&1)===0&&(we===0||we===11||we===15)){var Se=Me.alternate;Se?(Me.updateQueue=Se.updateQueue,Me.memoizedState=Se.memoizedState,Me.lanes=Se.lanes):(Me.updateQueue=null,Me.memoizedState=null)}var He=im(T);if(He!==null){He.flags&=-257,rm(He,T,U,v,r),He.mode&1&&nm(v,se,r),r=He,z=se;var qe=r.updateQueue;if(qe===null){var Ke=new Set;Ke.add(z),r.updateQueue=Ke}else qe.add(z);break e}else{if((r&1)===0){nm(v,se,r),ah();break e}z=Error(t(426))}}else if(Yt&&U.mode&1){var en=im(T);if(en!==null){(en.flags&65536)===0&&(en.flags|=256),rm(en,T,U,v,r),vu(zs(z,U));break e}}v=z=zs(z,U),on!==4&&(on=2),la===null?la=[v]:la.push(v),v=T;do{switch(v.tag){case 3:v.flags|=65536,r&=-r,v.lanes|=r;var $=em(v,z,r);bp(v,$);break e;case 1:U=z;var G=v.type,te=v.stateNode;if((v.flags&128)===0&&(typeof G.getDerivedStateFromError=="function"||te!==null&&typeof te.componentDidCatch=="function"&&(Rr===null||!Rr.has(te)))){v.flags|=65536,r&=-r,v.lanes|=r;var Re=tm(v,U,r);bp(v,Re);break e}}v=v.return}while(v!==null)}Um(l)}catch(et){r=et,tn===l&&l!==null&&(tn=l=l.return);continue}break}while(!0)}function Dm(){var n=Al.current;return Al.current=yl,n===null?yl:n}function ah(){(on===0||on===3||on===2)&&(on=4),dn===null||(rs&268435455)===0&&(bl&268435455)===0||Lr(dn,gn)}function Dl(n,r){var l=Pt;Pt|=2;var h=Dm();(dn!==n||gn!==r)&&(Ji=null,os(n,r));do try{K0();break}catch(m){Im(n,m)}while(!0);if(yu(),Pt=l,Al.current=h,tn!==null)throw Error(t(261));return dn=null,gn=0,on}function K0(){for(;tn!==null;)Nm(tn)}function $0(){for(;tn!==null&&!K();)Nm(tn)}function Nm(n){var r=Om(n.alternate,n,Yn);n.memoizedProps=n.pendingProps,r===null?Um(n):tn=r,Qu.current=null}function Um(n){var r=n;do{var l=r.alternate;if(n=r.return,(r.flags&32768)===0){if(l=V0(l,r,Yn),l!==null){tn=l;return}}else{if(l=G0(l,r),l!==null){l.flags&=32767,tn=l;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{on=6,tn=null;return}}if(r=r.sibling,r!==null){tn=r;return}tn=r=n}while(r!==null);on===0&&(on=5)}function as(n,r,l){var h=Ot,m=oi.transition;try{oi.transition=null,Ot=1,Z0(n,r,l,h)}finally{oi.transition=m,Ot=h}return null}function Z0(n,r,l,h){do Ws();while(Cr!==null);if((Pt&6)!==0)throw Error(t(327));l=n.finishedWork;var m=n.finishedLanes;if(l===null)return null;if(n.finishedWork=null,n.finishedLanes=0,l===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var v=l.lanes|l.childLanes;if(Ha(n,v),n===dn&&(tn=dn=null,gn=0),(l.subtreeFlags&2064)===0&&(l.flags&2064)===0||Cl||(Cl=!0,Bm(dt,function(){return Ws(),null})),v=(l.flags&15990)!==0,(l.subtreeFlags&15990)!==0||v){v=oi.transition,oi.transition=null;var T=Ot;Ot=1;var U=Pt;Pt|=4,Qu.current=null,j0(n,l),wm(l,n),_0(au),Wa=!!ou,au=ou=null,n.current=l,X0(l),Ce(),Pt=U,Ot=T,oi.transition=v}else n.current=l;if(Cl&&(Cl=!1,Cr=n,Pl=m),v=n.pendingLanes,v===0&&(Rr=null),xn(l.stateNode),Vn(n,be()),r!==null)for(h=n.onRecoverableError,l=0;l<r.length;l++)m=r[l],h(m.value,{componentStack:m.stack,digest:m.digest});if(Rl)throw Rl=!1,n=th,th=null,n;return(Pl&1)!==0&&n.tag!==0&&Ws(),v=n.pendingLanes,(v&1)!==0?n===nh?ca++:(ca=0,nh=n):ca=0,Tr(),null}function Ws(){if(Cr!==null){var n=Ef(Pl),r=oi.transition,l=Ot;try{if(oi.transition=null,Ot=16>n?16:n,Cr===null)var h=!1;else{if(n=Cr,Cr=null,Pl=0,(Pt&6)!==0)throw Error(t(331));var m=Pt;for(Pt|=4,je=n.current;je!==null;){var v=je,T=v.child;if((je.flags&16)!==0){var U=v.deletions;if(U!==null){for(var z=0;z<U.length;z++){var se=U[z];for(je=se;je!==null;){var Me=je;switch(Me.tag){case 0:case 11:case 15:oa(8,Me,v)}var we=Me.child;if(we!==null)we.return=Me,je=we;else for(;je!==null;){Me=je;var Se=Me.sibling,He=Me.return;if(ym(Me),Me===se){je=null;break}if(Se!==null){Se.return=He,je=Se;break}je=He}}}var qe=v.alternate;if(qe!==null){var Ke=qe.child;if(Ke!==null){qe.child=null;do{var en=Ke.sibling;Ke.sibling=null,Ke=en}while(Ke!==null)}}je=v}}if((v.subtreeFlags&2064)!==0&&T!==null)T.return=v,je=T;else e:for(;je!==null;){if(v=je,(v.flags&2048)!==0)switch(v.tag){case 0:case 11:case 15:oa(9,v,v.return)}var $=v.sibling;if($!==null){$.return=v.return,je=$;break e}je=v.return}}var G=n.current;for(je=G;je!==null;){T=je;var te=T.child;if((T.subtreeFlags&2064)!==0&&te!==null)te.return=T,je=te;else e:for(T=G;je!==null;){if(U=je,(U.flags&2048)!==0)try{switch(U.tag){case 0:case 11:case 15:wl(9,U)}}catch(et){Jt(U,U.return,et)}if(U===T){je=null;break e}var Re=U.sibling;if(Re!==null){Re.return=U.return,je=Re;break e}je=U.return}}if(Pt=m,Tr(),bt&&typeof bt.onPostCommitFiberRoot=="function")try{bt.onPostCommitFiberRoot(Ut,n)}catch{}h=!0}return h}finally{Ot=l,oi.transition=r}}return!1}function km(n,r,l){r=zs(l,r),r=em(n,r,1),n=Ar(n,r,1),r=Cn(),n!==null&&(Fn(n,1,r),Vn(n,r))}function Jt(n,r,l){if(n.tag===3)km(n,n,l);else for(;r!==null;){if(r.tag===3){km(r,n,l);break}else if(r.tag===1){var h=r.stateNode;if(typeof r.type.getDerivedStateFromError=="function"||typeof h.componentDidCatch=="function"&&(Rr===null||!Rr.has(h))){n=zs(l,n),n=tm(r,n,1),r=Ar(r,n,1),n=Cn(),r!==null&&(Fn(r,1,n),Vn(r,n));break}}r=r.return}}function Q0(n,r,l){var h=n.pingCache;h!==null&&h.delete(r),r=Cn(),n.pingedLanes|=n.suspendedLanes&l,dn===n&&(gn&l)===l&&(on===4||on===3&&(gn&130023424)===gn&&500>be()-eh?os(n,0):Ju|=l),Vn(n,r)}function Fm(n,r){r===0&&((n.mode&1)===0?r=1:(r=fi,fi<<=1,(fi&130023424)===0&&(fi=4194304)));var l=Cn();n=$i(n,r),n!==null&&(Fn(n,r,l),Vn(n,l))}function J0(n){var r=n.memoizedState,l=0;r!==null&&(l=r.retryLane),Fm(n,l)}function ex(n,r){var l=0;switch(n.tag){case 13:var h=n.stateNode,m=n.memoizedState;m!==null&&(l=m.retryLane);break;case 19:h=n.stateNode;break;default:throw Error(t(314))}h!==null&&h.delete(r),Fm(n,l)}var Om;Om=function(n,r,l){if(n!==null)if(n.memoizedProps!==r.pendingProps||On.current)zn=!0;else{if((n.lanes&l)===0&&(r.flags&128)===0)return zn=!1,H0(n,r,l);zn=(n.flags&131072)!==0}else zn=!1,Yt&&(r.flags&1048576)!==0&&_p(r,ll,r.index);switch(r.lanes=0,r.tag){case 2:var h=r.type;El(n,r),n=r.pendingProps;var m=Is(r,Sn.current);Os(r,l),m=Lu(null,r,h,n,m,l);var v=Iu();return r.flags|=1,typeof m=="object"&&m!==null&&typeof m.render=="function"&&m.$$typeof===void 0?(r.tag=1,r.memoizedState=null,r.updateQueue=null,Bn(h)?(v=!0,sl(r)):v=!1,r.memoizedState=m.state!==null&&m.state!==void 0?m.state:null,Tu(r),m.updater=Sl,r.stateNode=m,m._reactInternals=r,Ou(r,h,n,l),r=Vu(null,r,h,!0,v,l)):(r.tag=0,Yt&&v&&pu(r),Rn(null,r,m,l),r=r.child),r;case 16:h=r.elementType;e:{switch(El(n,r),n=r.pendingProps,m=h._init,h=m(h._payload),r.type=h,m=r.tag=nx(h),n=gi(h,n),m){case 0:r=Hu(null,r,h,n,l);break e;case 1:r=um(null,r,h,n,l);break e;case 11:r=sm(null,r,h,n,l);break e;case 14:r=om(null,r,h,gi(h.type,n),l);break e}throw Error(t(306,h,""))}return r;case 0:return h=r.type,m=r.pendingProps,m=r.elementType===h?m:gi(h,m),Hu(n,r,h,m,l);case 1:return h=r.type,m=r.pendingProps,m=r.elementType===h?m:gi(h,m),um(n,r,h,m,l);case 3:e:{if(hm(r),n===null)throw Error(t(387));h=r.pendingProps,v=r.memoizedState,m=v.element,Ap(n,r),pl(r,h,null,l);var T=r.memoizedState;if(h=T.element,v.isDehydrated)if(v={element:h,isDehydrated:!1,cache:T.cache,pendingSuspenseBoundaries:T.pendingSuspenseBoundaries,transitions:T.transitions},r.updateQueue.baseState=v,r.memoizedState=v,r.flags&256){m=zs(Error(t(423)),r),r=dm(n,r,h,l,m);break e}else if(h!==m){m=zs(Error(t(424)),r),r=dm(n,r,h,l,m);break e}else for(qn=Sr(r.stateNode.containerInfo.firstChild),Xn=r,Yt=!0,mi=null,l=Tp(r,null,h,l),r.child=l;l;)l.flags=l.flags&-3|4096,l=l.sibling;else{if(Us(),h===m){r=Qi(n,r,l);break e}Rn(n,r,h,l)}r=r.child}return r;case 5:return Cp(r),n===null&&_u(r),h=r.type,m=r.pendingProps,v=n!==null?n.memoizedProps:null,T=m.children,lu(h,m)?T=null:v!==null&&lu(h,v)&&(r.flags|=32),cm(n,r),Rn(n,r,T,l),r.child;case 6:return n===null&&_u(r),null;case 13:return fm(n,r,l);case 4:return wu(r,r.stateNode.containerInfo),h=r.pendingProps,n===null?r.child=ks(r,null,h,l):Rn(n,r,h,l),r.child;case 11:return h=r.type,m=r.pendingProps,m=r.elementType===h?m:gi(h,m),sm(n,r,h,m,l);case 7:return Rn(n,r,r.pendingProps,l),r.child;case 8:return Rn(n,r,r.pendingProps.children,l),r.child;case 12:return Rn(n,r,r.pendingProps.children,l),r.child;case 10:e:{if(h=r.type._context,m=r.pendingProps,v=r.memoizedProps,T=m.value,jt(hl,h._currentValue),h._currentValue=T,v!==null)if(pi(v.value,T)){if(v.children===m.children&&!On.current){r=Qi(n,r,l);break e}}else for(v=r.child,v!==null&&(v.return=r);v!==null;){var U=v.dependencies;if(U!==null){T=v.child;for(var z=U.firstContext;z!==null;){if(z.context===h){if(v.tag===1){z=Zi(-1,l&-l),z.tag=2;var se=v.updateQueue;if(se!==null){se=se.shared;var Me=se.pending;Me===null?z.next=z:(z.next=Me.next,Me.next=z),se.pending=z}}v.lanes|=l,z=v.alternate,z!==null&&(z.lanes|=l),Mu(v.return,l,r),U.lanes|=l;break}z=z.next}}else if(v.tag===10)T=v.type===r.type?null:v.child;else if(v.tag===18){if(T=v.return,T===null)throw Error(t(341));T.lanes|=l,U=T.alternate,U!==null&&(U.lanes|=l),Mu(T,l,r),T=v.sibling}else T=v.child;if(T!==null)T.return=v;else for(T=v;T!==null;){if(T===r){T=null;break}if(v=T.sibling,v!==null){v.return=T.return,T=v;break}T=T.return}v=T}Rn(n,r,m.children,l),r=r.child}return r;case 9:return m=r.type,h=r.pendingProps.children,Os(r,l),m=ri(m),h=h(m),r.flags|=1,Rn(n,r,h,l),r.child;case 14:return h=r.type,m=gi(h,r.pendingProps),m=gi(h.type,m),om(n,r,h,m,l);case 15:return am(n,r,r.type,r.pendingProps,l);case 17:return h=r.type,m=r.pendingProps,m=r.elementType===h?m:gi(h,m),El(n,r),r.tag=1,Bn(h)?(n=!0,sl(r)):n=!1,Os(r,l),Qp(r,h,m),Ou(r,h,m,l),Vu(null,r,h,!0,n,l);case 19:return mm(n,r,l);case 22:return lm(n,r,l)}throw Error(t(156,r.tag))};function Bm(n,r){return ae(n,r)}function tx(n,r,l,h){this.tag=n,this.key=l,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=r,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=h,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ai(n,r,l,h){return new tx(n,r,l,h)}function lh(n){return n=n.prototype,!(!n||!n.isReactComponent)}function nx(n){if(typeof n=="function")return lh(n)?1:0;if(n!=null){if(n=n.$$typeof,n===oe)return 11;if(n===pe)return 14}return 2}function Ir(n,r){var l=n.alternate;return l===null?(l=ai(n.tag,r,n.key,n.mode),l.elementType=n.elementType,l.type=n.type,l.stateNode=n.stateNode,l.alternate=n,n.alternate=l):(l.pendingProps=r,l.type=n.type,l.flags=0,l.subtreeFlags=0,l.deletions=null),l.flags=n.flags&14680064,l.childLanes=n.childLanes,l.lanes=n.lanes,l.child=n.child,l.memoizedProps=n.memoizedProps,l.memoizedState=n.memoizedState,l.updateQueue=n.updateQueue,r=n.dependencies,l.dependencies=r===null?null:{lanes:r.lanes,firstContext:r.firstContext},l.sibling=n.sibling,l.index=n.index,l.ref=n.ref,l}function Nl(n,r,l,h,m,v){var T=2;if(h=n,typeof n=="function")lh(n)&&(T=1);else if(typeof n=="string")T=5;else e:switch(n){case D:return ls(l.children,m,v,r);case O:T=8,m|=8;break;case R:return n=ai(12,l,r,m|2),n.elementType=R,n.lanes=v,n;case ne:return n=ai(13,l,r,m),n.elementType=ne,n.lanes=v,n;case fe:return n=ai(19,l,r,m),n.elementType=fe,n.lanes=v,n;case he:return Ul(l,m,v,r);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case A:T=10;break e;case F:T=9;break e;case oe:T=11;break e;case pe:T=14;break e;case ie:T=16,h=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return r=ai(T,l,r,m),r.elementType=n,r.type=h,r.lanes=v,r}function ls(n,r,l,h){return n=ai(7,n,h,r),n.lanes=l,n}function Ul(n,r,l,h){return n=ai(22,n,h,r),n.elementType=he,n.lanes=l,n.stateNode={isHidden:!1},n}function ch(n,r,l){return n=ai(6,n,null,r),n.lanes=l,n}function uh(n,r,l){return r=ai(4,n.children!==null?n.children:[],n.key,r),r.lanes=l,r.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},r}function ix(n,r,l,h,m){this.tag=r,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=ti(0),this.expirationTimes=ti(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ti(0),this.identifierPrefix=h,this.onRecoverableError=m,this.mutableSourceEagerHydrationData=null}function hh(n,r,l,h,m,v,T,U,z){return n=new ix(n,r,l,U,z),r===1?(r=1,v===!0&&(r|=8)):r=0,v=ai(3,null,null,r),n.current=v,v.stateNode=n,v.memoizedState={element:h,isDehydrated:l,cache:null,transitions:null,pendingSuspenseBoundaries:null},Tu(v),n}function rx(n,r,l){var h=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:B,key:h==null?null:""+h,children:n,containerInfo:r,implementation:l}}function zm(n){if(!n)return Er;n=n._reactInternals;e:{if(Ii(n)!==n||n.tag!==1)throw Error(t(170));var r=n;do{switch(r.tag){case 3:r=r.stateNode.context;break e;case 1:if(Bn(r.type)){r=r.stateNode.__reactInternalMemoizedMergedChildContext;break e}}r=r.return}while(r!==null);throw Error(t(171))}if(n.tag===1){var l=n.type;if(Bn(l))return pp(n,l,r)}return r}function Hm(n,r,l,h,m,v,T,U,z){return n=hh(l,h,!0,n,m,v,T,U,z),n.context=zm(null),l=n.current,h=Cn(),m=Pr(l),v=Zi(h,m),v.callback=r??null,Ar(l,v,m),n.current.lanes=m,Fn(n,m,h),Vn(n,h),n}function kl(n,r,l,h){var m=r.current,v=Cn(),T=Pr(m);return l=zm(l),r.context===null?r.context=l:r.pendingContext=l,r=Zi(v,T),r.payload={element:n},h=h===void 0?null:h,h!==null&&(r.callback=h),n=Ar(m,r,T),n!==null&&(xi(n,m,T,v),fl(n,m,T)),T}function Fl(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function Vm(n,r){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var l=n.retryLane;n.retryLane=l!==0&&l<r?l:r}}function dh(n,r){Vm(n,r),(n=n.alternate)&&Vm(n,r)}function sx(){return null}var Gm=typeof reportError=="function"?reportError:function(n){console.error(n)};function fh(n){this._internalRoot=n}Ol.prototype.render=fh.prototype.render=function(n){var r=this._internalRoot;if(r===null)throw Error(t(409));kl(n,r,null,null)},Ol.prototype.unmount=fh.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var r=n.containerInfo;ss(function(){kl(null,n,null,null)}),r[Xi]=null}};function Ol(n){this._internalRoot=n}Ol.prototype.unstable_scheduleHydration=function(n){if(n){var r=Af();n={blockedOn:null,target:n,priority:r};for(var l=0;l<vr.length&&r!==0&&r<vr[l].priority;l++);vr.splice(l,0,n),l===0&&Cf(n)}};function ph(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Bl(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function Wm(){}function ox(n,r,l,h,m){if(m){if(typeof h=="function"){var v=h;h=function(){var se=Fl(T);v.call(se)}}var T=Hm(r,h,n,0,null,!1,!1,"",Wm);return n._reactRootContainer=T,n[Xi]=T.current,qo(n.nodeType===8?n.parentNode:n),ss(),T}for(;m=n.lastChild;)n.removeChild(m);if(typeof h=="function"){var U=h;h=function(){var se=Fl(z);U.call(se)}}var z=hh(n,0,!1,null,null,!1,!1,"",Wm);return n._reactRootContainer=z,n[Xi]=z.current,qo(n.nodeType===8?n.parentNode:n),ss(function(){kl(r,z,l,h)}),z}function zl(n,r,l,h,m){var v=l._reactRootContainer;if(v){var T=v;if(typeof m=="function"){var U=m;m=function(){var z=Fl(T);U.call(z)}}kl(r,T,n,m)}else T=ox(l,r,n,m,h);return Fl(T)}Tf=function(n){switch(n.tag){case 3:var r=n.stateNode;if(r.current.memoizedState.isDehydrated){var l=rn(r.pendingLanes);l!==0&&(Oc(r,l|1),Vn(r,be()),(Pt&6)===0&&(Gs=be()+500,Tr()))}break;case 13:ss(function(){var h=$i(n,1);if(h!==null){var m=Cn();xi(h,n,1,m)}}),dh(n,1)}},Bc=function(n){if(n.tag===13){var r=$i(n,134217728);if(r!==null){var l=Cn();xi(r,n,134217728,l)}dh(n,134217728)}},wf=function(n){if(n.tag===13){var r=Pr(n),l=$i(n,r);if(l!==null){var h=Cn();xi(l,n,r,h)}dh(n,r)}},Af=function(){return Ot},bf=function(n,r){var l=Ot;try{return Ot=n,r()}finally{Ot=l}},Ne=function(n,r,l){switch(r){case"input":if(ze(n,l),r=l.name,l.type==="radio"&&r!=null){for(l=n;l.parentNode;)l=l.parentNode;for(l=l.querySelectorAll("input[name="+JSON.stringify(""+r)+'][type="radio"]'),r=0;r<l.length;r++){var h=l[r];if(h!==n&&h.form===n.form){var m=il(h);if(!m)throw Error(t(90));xt(h),ze(h,m)}}}break;case"textarea":_e(n,l);break;case"select":r=l.value,r!=null&&N(n,!!l.multiple,r,!1)}},zt=sh,V=ss;var ax={usingClientEntryPoint:!1,Events:[$o,Ps,il,ke,lt,sh]},ua={findFiberByHostInstance:Zr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},lx={bundleType:ua.bundleType,version:ua.version,rendererPackageName:ua.rendererPackageName,rendererConfig:ua.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:b.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=P(n),n===null?null:n.stateNode},findFiberByHostInstance:ua.findFiberByHostInstance||sx,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Hl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Hl.isDisabled&&Hl.supportsFiber)try{Ut=Hl.inject(lx),bt=Hl}catch{}}return Gn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ax,Gn.createPortal=function(n,r){var l=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!ph(r))throw Error(t(200));return rx(n,r,null,l)},Gn.createRoot=function(n,r){if(!ph(n))throw Error(t(299));var l=!1,h="",m=Gm;return r!=null&&(r.unstable_strictMode===!0&&(l=!0),r.identifierPrefix!==void 0&&(h=r.identifierPrefix),r.onRecoverableError!==void 0&&(m=r.onRecoverableError)),r=hh(n,1,!1,null,null,l,!1,h,m),n[Xi]=r.current,qo(n.nodeType===8?n.parentNode:n),new fh(r)},Gn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var r=n._reactInternals;if(r===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=P(r),n=n===null?null:n.stateNode,n},Gn.flushSync=function(n){return ss(n)},Gn.hydrate=function(n,r,l){if(!Bl(r))throw Error(t(200));return zl(null,n,r,!0,l)},Gn.hydrateRoot=function(n,r,l){if(!ph(n))throw Error(t(405));var h=l!=null&&l.hydratedSources||null,m=!1,v="",T=Gm;if(l!=null&&(l.unstable_strictMode===!0&&(m=!0),l.identifierPrefix!==void 0&&(v=l.identifierPrefix),l.onRecoverableError!==void 0&&(T=l.onRecoverableError)),r=Hm(r,null,n,1,l??null,m,!1,v,T),n[Xi]=r.current,qo(n),h)for(n=0;n<h.length;n++)l=h[n],m=l._getVersion,m=m(l._source),r.mutableSourceEagerHydrationData==null?r.mutableSourceEagerHydrationData=[l,m]:r.mutableSourceEagerHydrationData.push(l,m);return new Ol(r)},Gn.render=function(n,r,l){if(!Bl(r))throw Error(t(200));return zl(null,n,r,!1,l)},Gn.unmountComponentAtNode=function(n){if(!Bl(n))throw Error(t(40));return n._reactRootContainer?(ss(function(){zl(null,null,n,!1,function(){n._reactRootContainer=null,n[Xi]=null})}),!0):!1},Gn.unstable_batchedUpdates=sh,Gn.unstable_renderSubtreeIntoContainer=function(n,r,l,h){if(!Bl(l))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return zl(n,r,l,!1,h)},Gn.version="18.3.1-next-f1338f8080-20240426",Gn}var Qm;function gx(){if(Qm)return _h.exports;Qm=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),_h.exports=mx(),_h.exports}var Jm;function _x(){if(Jm)return Vl;Jm=1;var o=gx();return Vl.createRoot=o.createRoot,Vl.hydrateRoot=o.hydrateRoot,Vl}var vx=_x();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xx=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),D_=(...o)=>o.filter((e,t,i)=>!!e&&e.trim()!==""&&i.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var yx={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sx=Ze.forwardRef(({color:o="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:i,className:s="",children:a,iconNode:c,...u},d)=>Ze.createElement("svg",{ref:d,...yx,width:e,height:e,stroke:o,strokeWidth:i?Number(t)*24/Number(e):t,className:D_("lucide",s),...u},[...c.map(([f,p])=>Ze.createElement(f,p)),...Array.isArray(a)?a:[a]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pt=(o,e)=>{const t=Ze.forwardRef(({className:i,...s},a)=>Ze.createElement(Sx,{ref:a,iconNode:e,className:D_(`lucide-${xx(o)}`,i),...s}));return t.displayName=`${o}`,t};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mx=pt("ArrowUpRight",[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ex=pt("AudioLines",[["path",{d:"M2 10v3",key:"1fnikh"}],["path",{d:"M6 6v11",key:"11sgs0"}],["path",{d:"M10 3v18",key:"yhl04a"}],["path",{d:"M14 8v7",key:"3a1oy3"}],["path",{d:"M18 5v13",key:"123xd1"}],["path",{d:"M22 10v3",key:"154ddg"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tx=pt("Axis3d",[["path",{d:"M4 4v16h16",key:"1s015l"}],["path",{d:"m4 20 7-7",key:"17qe9y"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sa=pt("Box",[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",key:"hh9hay"}],["path",{d:"m3.3 7 8.7 5 8.7-5",key:"g66t2b"}],["path",{d:"M12 22V12",key:"d0xqtd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wx=pt("Boxes",[["path",{d:"M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z",key:"lc1i9w"}],["path",{d:"m7 16.5-4.74-2.85",key:"1o9zyk"}],["path",{d:"m7 16.5 5-3",key:"va8pkn"}],["path",{d:"M7 16.5v5.17",key:"jnp8gn"}],["path",{d:"M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z",key:"8zsnat"}],["path",{d:"m17 16.5-5-3",key:"8arw3v"}],["path",{d:"m17 16.5 4.74-2.85",key:"8rfmw"}],["path",{d:"M17 16.5v5.17",key:"k6z78m"}],["path",{d:"M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z",key:"1xygjf"}],["path",{d:"M12 8 7.26 5.15",key:"1vbdud"}],["path",{d:"m12 8 4.74-2.85",key:"3rx089"}],["path",{d:"M12 13.5V8",key:"1io7kd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ax=pt("Camera",[["path",{d:"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",key:"1tc9qg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eg=pt("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tg=pt("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bx=pt("CircleAlert",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ng=pt("Clock3",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16.5 12",key:"1aq6pp"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ig=pt("CloudUpload",[["path",{d:"M12 13v8",key:"1l5pq0"}],["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242",key:"1pljnt"}],["path",{d:"m8 17 4-4 4 4",key:"1quai1"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rx=pt("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cx=pt("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N_=pt("Focus",[["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}],["path",{d:"M3 7V5a2 2 0 0 1 2-2h2",key:"aa7l1z"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2",key:"4qcy5o"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2",key:"6vwrx8"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2",key:"ioqczr"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rg=pt("FolderOpen",[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",key:"usdka0"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Px=pt("Grid2x2",[["path",{d:"M12 3v18",key:"108xh3"}],["path",{d:"M3 12h18",key:"1i2n21"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2",key:"h1oib"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lx=pt("ImagePlus",[["path",{d:"M16 5h6",key:"1vod17"}],["path",{d:"M19 2v6",key:"4bpg5p"}],["path",{d:"M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5",key:"1ue2ih"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",key:"1xmnt7"}],["circle",{cx:"9",cy:"9",r:"2",key:"af1f0g"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ix=pt("Info",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dx=pt("Languages",[["path",{d:"m5 8 6 6",key:"1wu5hv"}],["path",{d:"m4 14 6-6 2-3",key:"1k1g8d"}],["path",{d:"M2 5h12",key:"or177f"}],["path",{d:"M7 2h1",key:"1t2jsx"}],["path",{d:"m22 22-5-10-5 10",key:"don7ne"}],["path",{d:"M14 18h6",key:"1m8k6r"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nx=pt("Layers",[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ux=pt("LayoutGrid",[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1",key:"1g98yp"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1",key:"6d4xhi"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1",key:"nxv5o0"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1",key:"1bb6yr"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sg=pt("ListChecks",[["path",{d:"m3 17 2 2 4-4",key:"1jhpwq"}],["path",{d:"m3 7 2 2 4-4",key:"1obspn"}],["path",{d:"M13 6h8",key:"15sg57"}],["path",{d:"M13 12h8",key:"h98zly"}],["path",{d:"M13 18h8",key:"oe0vm4"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xc=pt("LoaderCircle",[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kx=pt("Maximize",[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3",key:"1dcmit"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3",key:"1e4gt3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3",key:"wsl5sc"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3",key:"18trek"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fx=pt("Minimize",[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3",key:"hohbtr"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3",key:"5jw1f3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3",key:"198tvr"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3",key:"ph8mxp"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ox=pt("Orbit",[["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}],["circle",{cx:"19",cy:"5",r:"2",key:"mhkx31"}],["circle",{cx:"5",cy:"19",r:"2",key:"v8kfzx"}],["path",{d:"M10.4 21.9a10 10 0 0 0 9.941-15.416",key:"eohfx2"}],["path",{d:"M13.5 2.1a10 10 0 0 0-9.841 15.416",key:"19pvbm"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bx=pt("Palette",[["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor",key:"1okk4w"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor",key:"f64h9f"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor",key:"fotxhn"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor",key:"qy21gx"}],["path",{d:"M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z",key:"12rzf8"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zx=pt("PanelRight",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M15 3v18",key:"14nvp0"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hx=pt("Pause",[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vx=pt("PersonStanding",[["circle",{cx:"12",cy:"5",r:"1",key:"gxeob9"}],["path",{d:"m9 20 3-6 3 6",key:"se2kox"}],["path",{d:"m6 8 6 2 6-2",key:"4o3us4"}],["path",{d:"M12 10v4",key:"1kjpxc"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gx=pt("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const og=pt("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wx=pt("Repeat",[["path",{d:"m17 2 4 4-4 4",key:"nntrym"}],["path",{d:"M3 11v-1a4 4 0 0 1 4-4h14",key:"84bu3i"}],["path",{d:"m7 22-4-4 4-4",key:"1wqhfi"}],["path",{d:"M21 13v1a4 4 0 0 1-4 4H3",key:"1rx37r"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wa=pt("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jx=pt("Ruler",[["path",{d:"M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z",key:"icamh8"}],["path",{d:"m14.5 12.5 2-2",key:"inckbg"}],["path",{d:"m11.5 9.5 2-2",key:"fmmyf7"}],["path",{d:"m8.5 6.5 2-2",key:"vc6u1g"}],["path",{d:"m17.5 15.5 2-2",key:"wo5hmg"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xx=pt("ScanFace",[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2",key:"aa7l1z"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2",key:"4qcy5o"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2",key:"6vwrx8"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2",key:"ioqczr"}],["path",{d:"M8 14s1.5 2 4 2 4-2 4-2",key:"1y1vjs"}],["path",{d:"M9 9h.01",key:"1q5me6"}],["path",{d:"M15 9h.01",key:"x1ddxp"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qx=pt("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ag=pt("Settings2",[["path",{d:"M20 7h-9",key:"3s1dr2"}],["path",{d:"M14 17H5",key:"gfn3mx"}],["circle",{cx:"17",cy:"17",r:"3",key:"18b49y"}],["circle",{cx:"7",cy:"7",r:"3",key:"dfmy0x"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yx=pt("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kx=pt("SlidersHorizontal",[["line",{x1:"21",x2:"14",y1:"4",y2:"4",key:"obuewd"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4",key:"1q6298"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12",key:"1iu8h1"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12",key:"ntss68"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20",key:"14d8ph"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20",key:"m0wm8r"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6",key:"14e1ph"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14",key:"1i6ji0"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22",key:"1lctlv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rd=pt("Sword",[["polyline",{points:"14.5 17.5 3 6 3 3 6 3 17.5 14.5",key:"1hfsw2"}],["line",{x1:"13",x2:"19",y1:"19",y2:"13",key:"1vrmhu"}],["line",{x1:"16",x2:"20",y1:"16",y2:"20",key:"1bron3"}],["line",{x1:"19",x2:"21",y1:"21",y2:"19",key:"13pww6"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gl=pt("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $x=pt("Triangle",[["path",{d:"M13.73 4a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z",key:"14u9p9"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yh=pt("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);function Zx(o,e,t){var g;const[i,s]=Ze.useState(),[a,c]=Ze.useState(),u=i||o&&(o.presets.mage??Object.values(o.presets)[0]);if(!o||!u)return{valid:!1,fields:{},form:null};const d=a||{weapon:u.weapon},f=((g=o.pairs[u.profession])==null?void 0:g[u.weapon])||[],p=e?u.clips.length>0&&u.clips.every(_=>f.includes(_)):!!o.options.weapon[d.weapon];return{fields:e?u:d,valid:p,form:C.jsx(Qx,{en:t,catalog:o,avatar:e,draft:u,gear:d,edit:s,equip:c},e?"avatar":"gear")}}function Qx({en:o,catalog:e,avatar:t,draft:i,gear:s,edit:a,equip:c}){var B;const[u,d]=Ze.useState("clips"),f=(D,O)=>o?O:D,{options:p,presets:g,pairs:_}=e,y=((B=_[i.profession])==null?void 0:B[i.weapon])||[],M={variant:f("Mẫu nhân vật","Preset"),profession:f("Nghề nghiệp","Profession"),weapon:f("Vũ khí","Weapon"),body:f("Vóc dáng","Build"),face:f("Khuôn mặt","Face"),ears:f("Tai","Ears"),hair:f("Kiểu tóc","Hair"),bangs:f("Tóc mái","Bangs"),eyes:f("Dáng mắt","Eyes"),outfit:f("Trang phục","Outfit")},E={head:f("Đầu","Head"),eyes:f("Mắt","Eyes"),hair_length:f("Độ dài tóc","Hair length"),brim:f("Vành mũ","Hat brim"),robe_length:f("Độ dài áo","Coat length"),ear_length:f("Độ dài tai","Ear length"),weapon_width:f("Độ rộng vũ khí","Weapon width"),weapon_length:f("Độ dài vũ khí","Weapon length")},S=[f("Màu chính","Primary"),f("Màu phụ","Secondary"),f("Viền","Trim"),f("Điểm nhấn","Accent"),f("Tóc","Hair"),f("Da","Skin")];function x(D,O){return(D!=="ear_length"||O.ears==="elf")&&(D!=="brim"||O.outfit==="robe")}function L(D,O){var A;if(!t){c({...s,weapon:O});return}if(D==="variant"){a(g[O]);return}const R={...i,[D]:O};if(D==="profession"||D==="weapon"){(A=_[R.profession])!=null&&A[R.weapon]||(D==="profession"?R.weapon=Object.keys(_[O])[0]:R.profession=Object.keys(_).find(oe=>_[oe][O]));const F=_[R.profession][R.weapon];R.clips=i.clips.filter(oe=>F.includes(oe)),R.clips.length||(R.clips=F.slice(0,1))}R.shape&&(R.shape=Object.fromEntries(Object.entries(R.shape).filter(([F])=>x(F,R))),Object.keys(R.shape).length||delete R.shape),a(R)}function I(D){const O=t?i[D]:s.weapon,R=Object.keys(p[D]).filter(A=>D==="profession"?!!Object.keys(_[A]||{}).length:D==="weapon"&&t?Object.values(_).some(F=>{var oe;return(oe=F[A])==null?void 0:oe.length}):D==="variant"?!!g[A]:!0);return C.jsxs("label",{children:[M[D],C.jsx("select",{name:D,"aria-label":M[D],value:O,onChange:A=>L(D,A.target.value),children:R.map(A=>C.jsx("option",{value:A,children:p[D][A][o?1:0]},A))})]},D)}function b(D){const O=D==="shape"?i.shape:t?i.weapon_shape:s.weapon_shape;return Object.entries(e[D]).filter(([R])=>x(R,i)).map(([R,[A,F]])=>{const oe=R==="eyes"&&i.variant==="ranger"?.91:1,ne=(O==null?void 0:O[R])??oe;return C.jsxs("label",{className:"dimension",children:[C.jsx("span",{children:E[R]||R}),C.jsx("input",{name:R,"aria-label":E[R]||R,type:"range",min:A,max:F,step:".01",value:ne,onChange:fe=>{const pe={...O,[R]:+fe.target.value};pe[R]===oe&&delete pe[R];const ie=Object.keys(pe).length?pe:void 0;t?a({...i,[D]:ie}):c({...s,weapon_shape:ie})}}),C.jsxs("output",{children:[Math.round(100*ne),"%"]})]},R)})}function Y(D,O,R){return C.jsxs("button",{"aria-pressed":u===D,onClick:()=>d(D),children:[C.jsx(R,{}),O]})}return C.jsxs("section",{className:"editor",children:[C.jsxs("div",{className:"line",children:[C.jsx("b",{children:f("Dựng theo mẫu","Template build")}),C.jsxs("button",{className:"reset",onClick:()=>t?a(g[i.variant]):c({weapon:s.weapon}),children:[C.jsx(wa,{}),f("Đặt lại","Reset")]})]}),C.jsxs("div",{className:"choices",children:[t&&I("variant"),t&&I("profession"),I("weapon")]}),t&&C.jsxs(C.Fragment,{children:[C.jsx("small",{children:f("Nghề và vũ khí tự ghép theo cặp tương thích.","Profession and weapon stay compatible.")}),C.jsxs("div",{className:"panels",children:[Y("clips","Clip"+(o?"s":"")+" · "+i.clips.length,Ex),Y("look",f("Diện mạo","Looks"),Bx),Y("size",f("Tỷ lệ","Scale"),jx)]}),u==="clips"&&C.jsx("div",{className:"clip-grid",children:y.map(D=>C.jsxs("label",{children:[C.jsx("input",{type:"checkbox",name:"clips",value:D,checked:i.clips.includes(D),onChange:()=>a({...i,clips:y.filter(O=>O===D?!i.clips.includes(O):i.clips.includes(O))})}),D]},D))}),u==="look"&&C.jsxs(C.Fragment,{children:[C.jsx("div",{className:"features",children:["body","face","eyes","ears","hair","bangs","outfit"].map(I)}),C.jsx("div",{className:"palette",children:i.palette.map((D,O)=>C.jsx("input",{name:"palette-"+O,type:"color","aria-label":S[O],title:S[O]+" · "+D,value:D,onChange:R=>a({...i,palette:i.palette.map((A,F)=>O===F?R.target.value:A)})},O))})]}),!i.clips.length&&C.jsx("p",{role:"alert",children:f("Chọn ít nhất một clip để dựng.","Pick at least one clip to build.")})]}),(!t||u==="size")&&C.jsxs("div",{className:"dimensions",children:[t&&b("shape"),b("weapon_shape")]})]})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const tf="170",ho={ROTATE:0,DOLLY:1,PAN:2},ao={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Jx=0,lg=1,ey=2,U_=1,k_=2,or=3,dr=0,Dn=1,Ti=2,jr=0,fo=1,cg=2,ug=3,hg=4,ty=5,_s=100,ny=101,iy=102,ry=103,sy=104,oy=200,ay=201,ly=202,cy=203,sd=204,od=205,uy=206,hy=207,dy=208,fy=209,py=210,my=211,gy=212,_y=213,vy=214,ad=0,ld=1,cd=2,_o=3,ud=4,hd=5,dd=6,fd=7,F_=0,xy=1,yy=2,Xr=0,Sy=1,My=2,Ey=3,Ty=4,wy=5,Ay=6,O_=7,dg="attached",by="detached",B_=300,vo=301,xo=302,pd=303,md=304,Dc=306,yo=1e3,Gr=1001,bc=1002,Nn=1003,z_=1004,Ma=1005,Zn=1006,yc=1007,lr=1008,fr=1009,H_=1010,V_=1011,Ca=1012,nf=1013,ys=1014,bi=1015,Da=1016,rf=1017,sf=1018,So=1020,G_=35902,W_=1021,j_=1022,ui=1023,X_=1024,q_=1025,po=1026,Mo=1027,of=1028,af=1029,Y_=1030,lf=1031,cf=1033,Sc=33776,Mc=33777,Ec=33778,Tc=33779,gd=35840,_d=35841,vd=35842,xd=35843,yd=36196,Sd=37492,Md=37496,Ed=37808,Td=37809,wd=37810,Ad=37811,bd=37812,Rd=37813,Cd=37814,Pd=37815,Ld=37816,Id=37817,Dd=37818,Nd=37819,Ud=37820,kd=37821,wc=36492,Fd=36494,Od=36495,K_=36283,Bd=36284,zd=36285,Hd=36286,$_=2200,Z_=2201,Ry=2202,Pa=2300,La=2301,Sh=2302,lo=2400,co=2401,Rc=2402,uf=2500,Cy=2501,Py=0,Q_=1,Vd=2,Ly=3200,Iy=3201,J_=0,Dy=1,Vr="",_n="srgb",kn="srgb-linear",Nc="linear",Ht="srgb",js=7680,fg=519,Ny=512,Uy=513,ky=514,ev=515,Fy=516,Oy=517,By=518,zy=519,Gd=35044,pg="300 es",cr=2e3,Cc=2001;class Yr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let a=0,c=s.length;a<c;a++)s[a].call(this,e);e.target=null}}}const wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let mg=1234567;const Aa=Math.PI/180,Eo=180/Math.PI;function Ri(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(wn[o&255]+wn[o>>8&255]+wn[o>>16&255]+wn[o>>24&255]+"-"+wn[e&255]+wn[e>>8&255]+"-"+wn[e>>16&15|64]+wn[e>>24&255]+"-"+wn[t&63|128]+wn[t>>8&255]+"-"+wn[t>>16&255]+wn[t>>24&255]+wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]).toLowerCase()}function vn(o,e,t){return Math.max(e,Math.min(t,o))}function hf(o,e){return(o%e+e)%e}function Hy(o,e,t,i,s){return i+(o-e)*(s-i)/(t-e)}function Vy(o,e,t){return o!==e?(t-o)/(e-o):0}function ba(o,e,t){return(1-t)*o+t*e}function Gy(o,e,t,i){return ba(o,e,1-Math.exp(-t*i))}function Wy(o,e=1){return e-Math.abs(hf(o,e*2)-e)}function jy(o,e,t){return o<=e?0:o>=t?1:(o=(o-e)/(t-e),o*o*(3-2*o))}function Xy(o,e,t){return o<=e?0:o>=t?1:(o=(o-e)/(t-e),o*o*o*(o*(o*6-15)+10))}function qy(o,e){return o+Math.floor(Math.random()*(e-o+1))}function Yy(o,e){return o+Math.random()*(e-o)}function Ky(o){return o*(.5-Math.random())}function $y(o){o!==void 0&&(mg=o);let e=mg+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Zy(o){return o*Aa}function Qy(o){return o*Eo}function Jy(o){return(o&o-1)===0&&o!==0}function eS(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function tS(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function nS(o,e,t,i,s){const a=Math.cos,c=Math.sin,u=a(t/2),d=c(t/2),f=a((e+i)/2),p=c((e+i)/2),g=a((e-i)/2),_=c((e-i)/2),y=a((i-e)/2),M=c((i-e)/2);switch(s){case"XYX":o.set(u*p,d*g,d*_,u*f);break;case"YZY":o.set(d*_,u*p,d*g,u*f);break;case"ZXZ":o.set(d*g,d*_,u*p,u*f);break;case"XZX":o.set(u*p,d*M,d*y,u*f);break;case"YXY":o.set(d*y,u*p,d*M,u*f);break;case"ZYZ":o.set(d*M,d*y,u*p,u*f);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function wi(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Bt(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const Pc={DEG2RAD:Aa,RAD2DEG:Eo,generateUUID:Ri,clamp:vn,euclideanModulo:hf,mapLinear:Hy,inverseLerp:Vy,lerp:ba,damp:Gy,pingpong:Wy,smoothstep:jy,smootherstep:Xy,randInt:qy,randFloat:Yy,randFloatSpread:Ky,seededRandom:$y,degToRad:Zy,radToDeg:Qy,isPowerOfTwo:Jy,ceilPowerOfTwo:eS,floorPowerOfTwo:tS,setQuaternionFromProperEuler:nS,normalize:Bt,denormalize:wi};class ft{constructor(e=0,t=0){ft.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(vn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),a=this.x-e.x,c=this.y-e.y;return this.x=a*i-c*s+e.x,this.y=a*s+c*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class yt{constructor(e,t,i,s,a,c,u,d,f){yt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,c,u,d,f)}set(e,t,i,s,a,c,u,d,f){const p=this.elements;return p[0]=e,p[1]=s,p[2]=u,p[3]=t,p[4]=a,p[5]=d,p[6]=i,p[7]=c,p[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,a=this.elements,c=i[0],u=i[3],d=i[6],f=i[1],p=i[4],g=i[7],_=i[2],y=i[5],M=i[8],E=s[0],S=s[3],x=s[6],L=s[1],I=s[4],b=s[7],Y=s[2],B=s[5],D=s[8];return a[0]=c*E+u*L+d*Y,a[3]=c*S+u*I+d*B,a[6]=c*x+u*b+d*D,a[1]=f*E+p*L+g*Y,a[4]=f*S+p*I+g*B,a[7]=f*x+p*b+g*D,a[2]=_*E+y*L+M*Y,a[5]=_*S+y*I+M*B,a[8]=_*x+y*b+M*D,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],c=e[4],u=e[5],d=e[6],f=e[7],p=e[8];return t*c*p-t*u*f-i*a*p+i*u*d+s*a*f-s*c*d}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],c=e[4],u=e[5],d=e[6],f=e[7],p=e[8],g=p*c-u*f,_=u*d-p*a,y=f*a-c*d,M=t*g+i*_+s*y;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);const E=1/M;return e[0]=g*E,e[1]=(s*f-p*i)*E,e[2]=(u*i-s*c)*E,e[3]=_*E,e[4]=(p*t-s*d)*E,e[5]=(s*a-u*t)*E,e[6]=y*E,e[7]=(i*d-f*t)*E,e[8]=(c*t-i*a)*E,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,a,c,u){const d=Math.cos(a),f=Math.sin(a);return this.set(i*d,i*f,-i*(d*c+f*u)+c+e,-s*f,s*d,-s*(-f*c+d*u)+u+t,0,0,1),this}scale(e,t){return this.premultiply(Mh.makeScale(e,t)),this}rotate(e){return this.premultiply(Mh.makeRotation(-e)),this}translate(e,t){return this.premultiply(Mh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Mh=new yt;function tv(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Ia(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function iS(){const o=Ia("canvas");return o.style.display="block",o}const gg={};function Ea(o){o in gg||(gg[o]=!0,console.warn(o))}function rS(o,e,t){return new Promise(function(i,s){function a(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:s();break;case o.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}function sS(o){const e=o.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function oS(o){const e=o.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Ct={enabled:!0,workingColorSpace:kn,spaces:{},convert:function(o,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Ht&&(o.r=hr(o.r),o.g=hr(o.g),o.b=hr(o.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(o.applyMatrix3(this.spaces[e].toXYZ),o.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Ht&&(o.r=mo(o.r),o.g=mo(o.g),o.b=mo(o.b))),o},fromWorkingColorSpace:function(o,e){return this.convert(o,this.workingColorSpace,e)},toWorkingColorSpace:function(o,e){return this.convert(o,e,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Vr?Nc:this.spaces[o].transfer},getLuminanceCoefficients:function(o,e=this.workingColorSpace){return o.fromArray(this.spaces[e].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,e,t){return o.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}};function hr(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function mo(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}const _g=[.64,.33,.3,.6,.15,.06],vg=[.2126,.7152,.0722],xg=[.3127,.329],yg=new yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sg=new yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ct.define({[kn]:{primaries:_g,whitePoint:xg,transfer:Nc,toXYZ:yg,fromXYZ:Sg,luminanceCoefficients:vg,workingColorSpaceConfig:{unpackColorSpace:_n},outputColorSpaceConfig:{drawingBufferColorSpace:_n}},[_n]:{primaries:_g,whitePoint:xg,transfer:Ht,toXYZ:yg,fromXYZ:Sg,luminanceCoefficients:vg,outputColorSpaceConfig:{drawingBufferColorSpace:_n}}});let Xs;class aS{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Xs===void 0&&(Xs=Ia("canvas")),Xs.width=e.width,Xs.height=e.height;const i=Xs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Xs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ia("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),a=s.data;for(let c=0;c<a.length;c++)a[c]=hr(a[c]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(hr(t[i]/255)*255):t[i]=hr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let lS=0;class nv{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:lS++}),this.uuid=Ri(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let c=0,u=s.length;c<u;c++)s[c].isDataTexture?a.push(Eh(s[c].image)):a.push(Eh(s[c]))}else a=Eh(s);i.url=a}return t||(e.images[this.uuid]=i),i}}function Eh(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?aS.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let cS=0;class ln extends Yr{constructor(e=ln.DEFAULT_IMAGE,t=ln.DEFAULT_MAPPING,i=Gr,s=Gr,a=Zn,c=lr,u=ui,d=fr,f=ln.DEFAULT_ANISOTROPY,p=Vr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cS++}),this.uuid=Ri(),this.name="",this.source=new nv(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=c,this.anisotropy=f,this.format=u,this.internalFormat=null,this.type=d,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==B_)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case yo:e.x=e.x-Math.floor(e.x);break;case Gr:e.x=e.x<0?0:1;break;case bc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case yo:e.y=e.y-Math.floor(e.y);break;case Gr:e.y=e.y<0?0:1;break;case bc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=B_;ln.DEFAULT_ANISOTROPY=1;class kt{constructor(e=0,t=0,i=0,s=1){kt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,a=this.w,c=e.elements;return this.x=c[0]*t+c[4]*i+c[8]*s+c[12]*a,this.y=c[1]*t+c[5]*i+c[9]*s+c[13]*a,this.z=c[2]*t+c[6]*i+c[10]*s+c[14]*a,this.w=c[3]*t+c[7]*i+c[11]*s+c[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,a;const d=e.elements,f=d[0],p=d[4],g=d[8],_=d[1],y=d[5],M=d[9],E=d[2],S=d[6],x=d[10];if(Math.abs(p-_)<.01&&Math.abs(g-E)<.01&&Math.abs(M-S)<.01){if(Math.abs(p+_)<.1&&Math.abs(g+E)<.1&&Math.abs(M+S)<.1&&Math.abs(f+y+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const I=(f+1)/2,b=(y+1)/2,Y=(x+1)/2,B=(p+_)/4,D=(g+E)/4,O=(M+S)/4;return I>b&&I>Y?I<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(I),s=B/i,a=D/i):b>Y?b<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(b),i=B/s,a=O/s):Y<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(Y),i=D/a,s=O/a),this.set(i,s,a,t),this}let L=Math.sqrt((S-M)*(S-M)+(g-E)*(g-E)+(_-p)*(_-p));return Math.abs(L)<.001&&(L=1),this.x=(S-M)/L,this.y=(g-E)/L,this.z=(_-p)/L,this.w=Math.acos((f+y+x-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class uS extends Yr{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new kt(0,0,e,t),this.scissorTest=!1,this.viewport=new kt(0,0,e,t);const s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const a=new ln(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];const c=i.count;for(let u=0;u<c;u++)this.textures[u]=a.clone(),this.textures[u].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new nv(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ss extends uS{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class iv extends ln{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=Gr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class hS extends ln{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=Gr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Qn{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,a,c,u){let d=i[s+0],f=i[s+1],p=i[s+2],g=i[s+3];const _=a[c+0],y=a[c+1],M=a[c+2],E=a[c+3];if(u===0){e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=g;return}if(u===1){e[t+0]=_,e[t+1]=y,e[t+2]=M,e[t+3]=E;return}if(g!==E||d!==_||f!==y||p!==M){let S=1-u;const x=d*_+f*y+p*M+g*E,L=x>=0?1:-1,I=1-x*x;if(I>Number.EPSILON){const Y=Math.sqrt(I),B=Math.atan2(Y,x*L);S=Math.sin(S*B)/Y,u=Math.sin(u*B)/Y}const b=u*L;if(d=d*S+_*b,f=f*S+y*b,p=p*S+M*b,g=g*S+E*b,S===1-u){const Y=1/Math.sqrt(d*d+f*f+p*p+g*g);d*=Y,f*=Y,p*=Y,g*=Y}}e[t]=d,e[t+1]=f,e[t+2]=p,e[t+3]=g}static multiplyQuaternionsFlat(e,t,i,s,a,c){const u=i[s],d=i[s+1],f=i[s+2],p=i[s+3],g=a[c],_=a[c+1],y=a[c+2],M=a[c+3];return e[t]=u*M+p*g+d*y-f*_,e[t+1]=d*M+p*_+f*g-u*y,e[t+2]=f*M+p*y+u*_-d*g,e[t+3]=p*M-u*g-d*_-f*y,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,a=e._z,c=e._order,u=Math.cos,d=Math.sin,f=u(i/2),p=u(s/2),g=u(a/2),_=d(i/2),y=d(s/2),M=d(a/2);switch(c){case"XYZ":this._x=_*p*g+f*y*M,this._y=f*y*g-_*p*M,this._z=f*p*M+_*y*g,this._w=f*p*g-_*y*M;break;case"YXZ":this._x=_*p*g+f*y*M,this._y=f*y*g-_*p*M,this._z=f*p*M-_*y*g,this._w=f*p*g+_*y*M;break;case"ZXY":this._x=_*p*g-f*y*M,this._y=f*y*g+_*p*M,this._z=f*p*M+_*y*g,this._w=f*p*g-_*y*M;break;case"ZYX":this._x=_*p*g-f*y*M,this._y=f*y*g+_*p*M,this._z=f*p*M-_*y*g,this._w=f*p*g+_*y*M;break;case"YZX":this._x=_*p*g+f*y*M,this._y=f*y*g+_*p*M,this._z=f*p*M-_*y*g,this._w=f*p*g-_*y*M;break;case"XZY":this._x=_*p*g-f*y*M,this._y=f*y*g-_*p*M,this._z=f*p*M+_*y*g,this._w=f*p*g+_*y*M;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+c)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],a=t[8],c=t[1],u=t[5],d=t[9],f=t[2],p=t[6],g=t[10],_=i+u+g;if(_>0){const y=.5/Math.sqrt(_+1);this._w=.25/y,this._x=(p-d)*y,this._y=(a-f)*y,this._z=(c-s)*y}else if(i>u&&i>g){const y=2*Math.sqrt(1+i-u-g);this._w=(p-d)/y,this._x=.25*y,this._y=(s+c)/y,this._z=(a+f)/y}else if(u>g){const y=2*Math.sqrt(1+u-i-g);this._w=(a-f)/y,this._x=(s+c)/y,this._y=.25*y,this._z=(d+p)/y}else{const y=2*Math.sqrt(1+g-i-u);this._w=(c-s)/y,this._x=(a+f)/y,this._y=(d+p)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(vn(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,a=e._z,c=e._w,u=t._x,d=t._y,f=t._z,p=t._w;return this._x=i*p+c*u+s*f-a*d,this._y=s*p+c*d+a*u-i*f,this._z=a*p+c*f+i*d-s*u,this._w=c*p-i*u-s*d-a*f,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,a=this._z,c=this._w;let u=c*e._w+i*e._x+s*e._y+a*e._z;if(u<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,u=-u):this.copy(e),u>=1)return this._w=c,this._x=i,this._y=s,this._z=a,this;const d=1-u*u;if(d<=Number.EPSILON){const y=1-t;return this._w=y*c+t*this._w,this._x=y*i+t*this._x,this._y=y*s+t*this._y,this._z=y*a+t*this._z,this.normalize(),this}const f=Math.sqrt(d),p=Math.atan2(f,u),g=Math.sin((1-t)*p)/f,_=Math.sin(t*p)/f;return this._w=c*g+this._w*_,this._x=i*g+this._x*_,this._y=s*g+this._y*_,this._z=a*g+this._z*_,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class X{constructor(e=0,t=0,i=0){X.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mg.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*s,this.y=a[1]*t+a[4]*i+a[7]*s,this.z=a[2]*t+a[5]*i+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,a=e.elements,c=1/(a[3]*t+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*s+a[12])*c,this.y=(a[1]*t+a[5]*i+a[9]*s+a[13])*c,this.z=(a[2]*t+a[6]*i+a[10]*s+a[14])*c,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,a=e.x,c=e.y,u=e.z,d=e.w,f=2*(c*s-u*i),p=2*(u*t-a*s),g=2*(a*i-c*t);return this.x=t+d*f+c*g-u*p,this.y=i+d*p+u*f-a*g,this.z=s+d*g+a*p-c*f,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s,this.y=a[1]*t+a[5]*i+a[9]*s,this.z=a[2]*t+a[6]*i+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,a=e.z,c=t.x,u=t.y,d=t.z;return this.x=s*d-a*u,this.y=a*c-i*d,this.z=i*u-s*c,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Th.copy(this).projectOnVector(e),this.sub(Th)}reflect(e){return this.sub(Th.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(vn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Th=new X,Mg=new Qn;class hi{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(yi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(yi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=yi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let c=0,u=a.count;c<u;c++)e.isMesh===!0?e.getVertexPosition(c,yi):yi.fromBufferAttribute(a,c),yi.applyMatrix4(e.matrixWorld),this.expandByPoint(yi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Wl.copy(i.boundingBox)),Wl.applyMatrix4(e.matrixWorld),this.union(Wl)}const s=e.children;for(let a=0,c=s.length;a<c;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,yi),yi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(da),jl.subVectors(this.max,da),qs.subVectors(e.a,da),Ys.subVectors(e.b,da),Ks.subVectors(e.c,da),Nr.subVectors(Ys,qs),Ur.subVectors(Ks,Ys),cs.subVectors(qs,Ks);let t=[0,-Nr.z,Nr.y,0,-Ur.z,Ur.y,0,-cs.z,cs.y,Nr.z,0,-Nr.x,Ur.z,0,-Ur.x,cs.z,0,-cs.x,-Nr.y,Nr.x,0,-Ur.y,Ur.x,0,-cs.y,cs.x,0];return!wh(t,qs,Ys,Ks,jl)||(t=[1,0,0,0,1,0,0,0,1],!wh(t,qs,Ys,Ks,jl))?!1:(Xl.crossVectors(Nr,Ur),t=[Xl.x,Xl.y,Xl.z],wh(t,qs,Ys,Ks,jl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(er[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),er[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),er[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),er[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),er[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),er[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),er[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),er[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(er),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const er=[new X,new X,new X,new X,new X,new X,new X,new X],yi=new X,Wl=new hi,qs=new X,Ys=new X,Ks=new X,Nr=new X,Ur=new X,cs=new X,da=new X,jl=new X,Xl=new X,us=new X;function wh(o,e,t,i,s){for(let a=0,c=o.length-3;a<=c;a+=3){us.fromArray(o,a);const u=s.x*Math.abs(us.x)+s.y*Math.abs(us.y)+s.z*Math.abs(us.z),d=e.dot(us),f=t.dot(us),p=i.dot(us);if(Math.max(-Math.max(d,f,p),Math.min(d,f,p))>u)return!1}return!0}const dS=new hi,fa=new X,Ah=new X;class zi{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):dS.setFromPoints(e).getCenter(i);let s=0;for(let a=0,c=e.length;a<c;a++)s=Math.max(s,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fa.subVectors(e,this.center);const t=fa.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(fa,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ah.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fa.copy(e.center).add(Ah)),this.expandByPoint(fa.copy(e.center).sub(Ah))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const tr=new X,bh=new X,ql=new X,kr=new X,Rh=new X,Yl=new X,Ch=new X;class Na{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,tr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=tr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(tr.copy(this.origin).addScaledVector(this.direction,t),tr.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){bh.copy(e).add(t).multiplyScalar(.5),ql.copy(t).sub(e).normalize(),kr.copy(this.origin).sub(bh);const a=e.distanceTo(t)*.5,c=-this.direction.dot(ql),u=kr.dot(this.direction),d=-kr.dot(ql),f=kr.lengthSq(),p=Math.abs(1-c*c);let g,_,y,M;if(p>0)if(g=c*d-u,_=c*u-d,M=a*p,g>=0)if(_>=-M)if(_<=M){const E=1/p;g*=E,_*=E,y=g*(g+c*_+2*u)+_*(c*g+_+2*d)+f}else _=a,g=Math.max(0,-(c*_+u)),y=-g*g+_*(_+2*d)+f;else _=-a,g=Math.max(0,-(c*_+u)),y=-g*g+_*(_+2*d)+f;else _<=-M?(g=Math.max(0,-(-c*a+u)),_=g>0?-a:Math.min(Math.max(-a,-d),a),y=-g*g+_*(_+2*d)+f):_<=M?(g=0,_=Math.min(Math.max(-a,-d),a),y=_*(_+2*d)+f):(g=Math.max(0,-(c*a+u)),_=g>0?a:Math.min(Math.max(-a,-d),a),y=-g*g+_*(_+2*d)+f);else _=c>0?-a:a,g=Math.max(0,-(c*_+u)),y=-g*g+_*(_+2*d)+f;return i&&i.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(bh).addScaledVector(ql,_),y}intersectSphere(e,t){tr.subVectors(e.center,this.origin);const i=tr.dot(this.direction),s=tr.dot(tr)-i*i,a=e.radius*e.radius;if(s>a)return null;const c=Math.sqrt(a-s),u=i-c,d=i+c;return d<0?null:u<0?this.at(d,t):this.at(u,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,a,c,u,d;const f=1/this.direction.x,p=1/this.direction.y,g=1/this.direction.z,_=this.origin;return f>=0?(i=(e.min.x-_.x)*f,s=(e.max.x-_.x)*f):(i=(e.max.x-_.x)*f,s=(e.min.x-_.x)*f),p>=0?(a=(e.min.y-_.y)*p,c=(e.max.y-_.y)*p):(a=(e.max.y-_.y)*p,c=(e.min.y-_.y)*p),i>c||a>s||((a>i||isNaN(i))&&(i=a),(c<s||isNaN(s))&&(s=c),g>=0?(u=(e.min.z-_.z)*g,d=(e.max.z-_.z)*g):(u=(e.max.z-_.z)*g,d=(e.min.z-_.z)*g),i>d||u>s)||((u>i||i!==i)&&(i=u),(d<s||s!==s)&&(s=d),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,tr)!==null}intersectTriangle(e,t,i,s,a){Rh.subVectors(t,e),Yl.subVectors(i,e),Ch.crossVectors(Rh,Yl);let c=this.direction.dot(Ch),u;if(c>0){if(s)return null;u=1}else if(c<0)u=-1,c=-c;else return null;kr.subVectors(this.origin,e);const d=u*this.direction.dot(Yl.crossVectors(kr,Yl));if(d<0)return null;const f=u*this.direction.dot(Rh.cross(kr));if(f<0||d+f>c)return null;const p=-u*kr.dot(Ch);return p<0?null:this.at(p/c,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class St{constructor(e,t,i,s,a,c,u,d,f,p,g,_,y,M,E,S){St.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,c,u,d,f,p,g,_,y,M,E,S)}set(e,t,i,s,a,c,u,d,f,p,g,_,y,M,E,S){const x=this.elements;return x[0]=e,x[4]=t,x[8]=i,x[12]=s,x[1]=a,x[5]=c,x[9]=u,x[13]=d,x[2]=f,x[6]=p,x[10]=g,x[14]=_,x[3]=y,x[7]=M,x[11]=E,x[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new St().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/$s.setFromMatrixColumn(e,0).length(),a=1/$s.setFromMatrixColumn(e,1).length(),c=1/$s.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*c,t[9]=i[9]*c,t[10]=i[10]*c,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,a=e.z,c=Math.cos(i),u=Math.sin(i),d=Math.cos(s),f=Math.sin(s),p=Math.cos(a),g=Math.sin(a);if(e.order==="XYZ"){const _=c*p,y=c*g,M=u*p,E=u*g;t[0]=d*p,t[4]=-d*g,t[8]=f,t[1]=y+M*f,t[5]=_-E*f,t[9]=-u*d,t[2]=E-_*f,t[6]=M+y*f,t[10]=c*d}else if(e.order==="YXZ"){const _=d*p,y=d*g,M=f*p,E=f*g;t[0]=_+E*u,t[4]=M*u-y,t[8]=c*f,t[1]=c*g,t[5]=c*p,t[9]=-u,t[2]=y*u-M,t[6]=E+_*u,t[10]=c*d}else if(e.order==="ZXY"){const _=d*p,y=d*g,M=f*p,E=f*g;t[0]=_-E*u,t[4]=-c*g,t[8]=M+y*u,t[1]=y+M*u,t[5]=c*p,t[9]=E-_*u,t[2]=-c*f,t[6]=u,t[10]=c*d}else if(e.order==="ZYX"){const _=c*p,y=c*g,M=u*p,E=u*g;t[0]=d*p,t[4]=M*f-y,t[8]=_*f+E,t[1]=d*g,t[5]=E*f+_,t[9]=y*f-M,t[2]=-f,t[6]=u*d,t[10]=c*d}else if(e.order==="YZX"){const _=c*d,y=c*f,M=u*d,E=u*f;t[0]=d*p,t[4]=E-_*g,t[8]=M*g+y,t[1]=g,t[5]=c*p,t[9]=-u*p,t[2]=-f*p,t[6]=y*g+M,t[10]=_-E*g}else if(e.order==="XZY"){const _=c*d,y=c*f,M=u*d,E=u*f;t[0]=d*p,t[4]=-g,t[8]=f*p,t[1]=_*g+E,t[5]=c*p,t[9]=y*g-M,t[2]=M*g-y,t[6]=u*p,t[10]=E*g+_}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fS,e,pS)}lookAt(e,t,i){const s=this.elements;return Kn.subVectors(e,t),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),Fr.crossVectors(i,Kn),Fr.lengthSq()===0&&(Math.abs(i.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),Fr.crossVectors(i,Kn)),Fr.normalize(),Kl.crossVectors(Kn,Fr),s[0]=Fr.x,s[4]=Kl.x,s[8]=Kn.x,s[1]=Fr.y,s[5]=Kl.y,s[9]=Kn.y,s[2]=Fr.z,s[6]=Kl.z,s[10]=Kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,a=this.elements,c=i[0],u=i[4],d=i[8],f=i[12],p=i[1],g=i[5],_=i[9],y=i[13],M=i[2],E=i[6],S=i[10],x=i[14],L=i[3],I=i[7],b=i[11],Y=i[15],B=s[0],D=s[4],O=s[8],R=s[12],A=s[1],F=s[5],oe=s[9],ne=s[13],fe=s[2],pe=s[6],ie=s[10],he=s[14],H=s[3],ue=s[7],re=s[11],k=s[15];return a[0]=c*B+u*A+d*fe+f*H,a[4]=c*D+u*F+d*pe+f*ue,a[8]=c*O+u*oe+d*ie+f*re,a[12]=c*R+u*ne+d*he+f*k,a[1]=p*B+g*A+_*fe+y*H,a[5]=p*D+g*F+_*pe+y*ue,a[9]=p*O+g*oe+_*ie+y*re,a[13]=p*R+g*ne+_*he+y*k,a[2]=M*B+E*A+S*fe+x*H,a[6]=M*D+E*F+S*pe+x*ue,a[10]=M*O+E*oe+S*ie+x*re,a[14]=M*R+E*ne+S*he+x*k,a[3]=L*B+I*A+b*fe+Y*H,a[7]=L*D+I*F+b*pe+Y*ue,a[11]=L*O+I*oe+b*ie+Y*re,a[15]=L*R+I*ne+b*he+Y*k,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],a=e[12],c=e[1],u=e[5],d=e[9],f=e[13],p=e[2],g=e[6],_=e[10],y=e[14],M=e[3],E=e[7],S=e[11],x=e[15];return M*(+a*d*g-s*f*g-a*u*_+i*f*_+s*u*y-i*d*y)+E*(+t*d*y-t*f*_+a*c*_-s*c*y+s*f*p-a*d*p)+S*(+t*f*g-t*u*y-a*c*g+i*c*y+a*u*p-i*f*p)+x*(-s*u*p-t*d*g+t*u*_+s*c*g-i*c*_+i*d*p)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],c=e[4],u=e[5],d=e[6],f=e[7],p=e[8],g=e[9],_=e[10],y=e[11],M=e[12],E=e[13],S=e[14],x=e[15],L=g*S*f-E*_*f+E*d*y-u*S*y-g*d*x+u*_*x,I=M*_*f-p*S*f-M*d*y+c*S*y+p*d*x-c*_*x,b=p*E*f-M*g*f+M*u*y-c*E*y-p*u*x+c*g*x,Y=M*g*d-p*E*d-M*u*_+c*E*_+p*u*S-c*g*S,B=t*L+i*I+s*b+a*Y;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const D=1/B;return e[0]=L*D,e[1]=(E*_*a-g*S*a-E*s*y+i*S*y+g*s*x-i*_*x)*D,e[2]=(u*S*a-E*d*a+E*s*f-i*S*f-u*s*x+i*d*x)*D,e[3]=(g*d*a-u*_*a-g*s*f+i*_*f+u*s*y-i*d*y)*D,e[4]=I*D,e[5]=(p*S*a-M*_*a+M*s*y-t*S*y-p*s*x+t*_*x)*D,e[6]=(M*d*a-c*S*a-M*s*f+t*S*f+c*s*x-t*d*x)*D,e[7]=(c*_*a-p*d*a+p*s*f-t*_*f-c*s*y+t*d*y)*D,e[8]=b*D,e[9]=(M*g*a-p*E*a-M*i*y+t*E*y+p*i*x-t*g*x)*D,e[10]=(c*E*a-M*u*a+M*i*f-t*E*f-c*i*x+t*u*x)*D,e[11]=(p*u*a-c*g*a-p*i*f+t*g*f+c*i*y-t*u*y)*D,e[12]=Y*D,e[13]=(p*E*s-M*g*s+M*i*_-t*E*_-p*i*S+t*g*S)*D,e[14]=(M*u*s-c*E*s-M*i*d+t*E*d+c*i*S-t*u*S)*D,e[15]=(c*g*s-p*u*s+p*i*d-t*g*d-c*i*_+t*u*_)*D,this}scale(e){const t=this.elements,i=e.x,s=e.y,a=e.z;return t[0]*=i,t[4]*=s,t[8]*=a,t[1]*=i,t[5]*=s,t[9]*=a,t[2]*=i,t[6]*=s,t[10]*=a,t[3]*=i,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),a=1-i,c=e.x,u=e.y,d=e.z,f=a*c,p=a*u;return this.set(f*c+i,f*u-s*d,f*d+s*u,0,f*u+s*d,p*u+i,p*d-s*c,0,f*d-s*u,p*d+s*c,a*d*d+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,a,c){return this.set(1,i,a,0,e,1,c,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,a=t._x,c=t._y,u=t._z,d=t._w,f=a+a,p=c+c,g=u+u,_=a*f,y=a*p,M=a*g,E=c*p,S=c*g,x=u*g,L=d*f,I=d*p,b=d*g,Y=i.x,B=i.y,D=i.z;return s[0]=(1-(E+x))*Y,s[1]=(y+b)*Y,s[2]=(M-I)*Y,s[3]=0,s[4]=(y-b)*B,s[5]=(1-(_+x))*B,s[6]=(S+L)*B,s[7]=0,s[8]=(M+I)*D,s[9]=(S-L)*D,s[10]=(1-(_+E))*D,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let a=$s.set(s[0],s[1],s[2]).length();const c=$s.set(s[4],s[5],s[6]).length(),u=$s.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),e.x=s[12],e.y=s[13],e.z=s[14],Si.copy(this);const f=1/a,p=1/c,g=1/u;return Si.elements[0]*=f,Si.elements[1]*=f,Si.elements[2]*=f,Si.elements[4]*=p,Si.elements[5]*=p,Si.elements[6]*=p,Si.elements[8]*=g,Si.elements[9]*=g,Si.elements[10]*=g,t.setFromRotationMatrix(Si),i.x=a,i.y=c,i.z=u,this}makePerspective(e,t,i,s,a,c,u=cr){const d=this.elements,f=2*a/(t-e),p=2*a/(i-s),g=(t+e)/(t-e),_=(i+s)/(i-s);let y,M;if(u===cr)y=-(c+a)/(c-a),M=-2*c*a/(c-a);else if(u===Cc)y=-c/(c-a),M=-c*a/(c-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+u);return d[0]=f,d[4]=0,d[8]=g,d[12]=0,d[1]=0,d[5]=p,d[9]=_,d[13]=0,d[2]=0,d[6]=0,d[10]=y,d[14]=M,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(e,t,i,s,a,c,u=cr){const d=this.elements,f=1/(t-e),p=1/(i-s),g=1/(c-a),_=(t+e)*f,y=(i+s)*p;let M,E;if(u===cr)M=(c+a)*g,E=-2*g;else if(u===Cc)M=a*g,E=-1*g;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+u);return d[0]=2*f,d[4]=0,d[8]=0,d[12]=-_,d[1]=0,d[5]=2*p,d[9]=0,d[13]=-y,d[2]=0,d[6]=0,d[10]=E,d[14]=-M,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const $s=new X,Si=new St,fS=new X(0,0,0),pS=new X(1,1,1),Fr=new X,Kl=new X,Kn=new X,Eg=new St,Tg=new Qn;class Bi{constructor(e=0,t=0,i=0,s=Bi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,a=s[0],c=s[4],u=s[8],d=s[1],f=s[5],p=s[9],g=s[2],_=s[6],y=s[10];switch(t){case"XYZ":this._y=Math.asin(vn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-p,y),this._z=Math.atan2(-c,a)):(this._x=Math.atan2(_,f),this._z=0);break;case"YXZ":this._x=Math.asin(-vn(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(u,y),this._z=Math.atan2(d,f)):(this._y=Math.atan2(-g,a),this._z=0);break;case"ZXY":this._x=Math.asin(vn(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-g,y),this._z=Math.atan2(-c,f)):(this._y=0,this._z=Math.atan2(d,a));break;case"ZYX":this._y=Math.asin(-vn(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(_,y),this._z=Math.atan2(d,a)):(this._x=0,this._z=Math.atan2(-c,f));break;case"YZX":this._z=Math.asin(vn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-p,f),this._y=Math.atan2(-g,a)):(this._x=0,this._y=Math.atan2(u,y));break;case"XZY":this._z=Math.asin(-vn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(_,f),this._y=Math.atan2(u,a)):(this._x=Math.atan2(-p,y),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Eg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Eg,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Tg.setFromEuler(this),this.setFromQuaternion(Tg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Bi.DEFAULT_ORDER="XYZ";class rv{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let mS=0;const wg=new X,Zs=new Qn,nr=new St,$l=new X,pa=new X,gS=new X,_S=new Qn,Ag=new X(1,0,0),bg=new X(0,1,0),Rg=new X(0,0,1),Cg={type:"added"},vS={type:"removed"},Qs={type:"childadded",child:null},Ph={type:"childremoved",child:null};class Kt extends Yr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mS++}),this.uuid=Ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Kt.DEFAULT_UP.clone();const e=new X,t=new Bi,i=new Qn,s=new X(1,1,1);function a(){i.setFromEuler(t,!1)}function c(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new St},normalMatrix:{value:new yt}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=Kt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new rv,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.multiply(Zs),this}rotateOnWorldAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.premultiply(Zs),this}rotateX(e){return this.rotateOnAxis(Ag,e)}rotateY(e){return this.rotateOnAxis(bg,e)}rotateZ(e){return this.rotateOnAxis(Rg,e)}translateOnAxis(e,t){return wg.copy(e).applyQuaternion(this.quaternion),this.position.add(wg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ag,e)}translateY(e){return this.translateOnAxis(bg,e)}translateZ(e){return this.translateOnAxis(Rg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(nr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?$l.copy(e):$l.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),pa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?nr.lookAt(pa,$l,this.up):nr.lookAt($l,pa,this.up),this.quaternion.setFromRotationMatrix(nr),s&&(nr.extractRotation(s.matrixWorld),Zs.setFromRotationMatrix(nr),this.quaternion.premultiply(Zs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cg),Qs.child=e,this.dispatchEvent(Qs),Qs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(vS),Ph.child=e,this.dispatchEvent(Ph),Ph.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),nr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),nr.multiply(e.parent.matrixWorld)),e.applyMatrix4(nr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cg),Qs.child=e,this.dispatchEvent(Qs),Qs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const c=this.children[i].getObjectByProperty(e,t);if(c!==void 0)return c}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let a=0,c=s.length;a<c;a++)s[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pa,e,gS),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pa,_S,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let a=0,c=s.length;a<c;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(u=>({boxInitialized:u.boxInitialized,boxMin:u.box.min.toArray(),boxMax:u.box.max.toArray(),sphereInitialized:u.sphereInitialized,sphereRadius:u.sphere.radius,sphereCenter:u.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function a(u,d){return u[d.uuid]===void 0&&(u[d.uuid]=d.toJSON(e)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);const u=this.geometry.parameters;if(u!==void 0&&u.shapes!==void 0){const d=u.shapes;if(Array.isArray(d))for(let f=0,p=d.length;f<p;f++){const g=d[f];a(e.shapes,g)}else a(e.shapes,d)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const u=[];for(let d=0,f=this.material.length;d<f;d++)u.push(a(e.materials,this.material[d]));s.material=u}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let u=0;u<this.children.length;u++)s.children.push(this.children[u].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let u=0;u<this.animations.length;u++){const d=this.animations[u];s.animations.push(a(e.animations,d))}}if(t){const u=c(e.geometries),d=c(e.materials),f=c(e.textures),p=c(e.images),g=c(e.shapes),_=c(e.skeletons),y=c(e.animations),M=c(e.nodes);u.length>0&&(i.geometries=u),d.length>0&&(i.materials=d),f.length>0&&(i.textures=f),p.length>0&&(i.images=p),g.length>0&&(i.shapes=g),_.length>0&&(i.skeletons=_),y.length>0&&(i.animations=y),M.length>0&&(i.nodes=M)}return i.object=s,i;function c(u){const d=[];for(const f in u){const p=u[f];delete p.metadata,d.push(p)}return d}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}Kt.DEFAULT_UP=new X(0,1,0);Kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Mi=new X,ir=new X,Lh=new X,rr=new X,Js=new X,eo=new X,Pg=new X,Ih=new X,Dh=new X,Nh=new X,Uh=new kt,kh=new kt,Fh=new kt;class Ai{constructor(e=new X,t=new X,i=new X){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Mi.subVectors(e,t),s.cross(Mi);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,i,s,a){Mi.subVectors(s,t),ir.subVectors(i,t),Lh.subVectors(e,t);const c=Mi.dot(Mi),u=Mi.dot(ir),d=Mi.dot(Lh),f=ir.dot(ir),p=ir.dot(Lh),g=c*f-u*u;if(g===0)return a.set(0,0,0),null;const _=1/g,y=(f*d-u*p)*_,M=(c*p-u*d)*_;return a.set(1-y-M,M,y)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,rr)===null?!1:rr.x>=0&&rr.y>=0&&rr.x+rr.y<=1}static getInterpolation(e,t,i,s,a,c,u,d){return this.getBarycoord(e,t,i,s,rr)===null?(d.x=0,d.y=0,"z"in d&&(d.z=0),"w"in d&&(d.w=0),null):(d.setScalar(0),d.addScaledVector(a,rr.x),d.addScaledVector(c,rr.y),d.addScaledVector(u,rr.z),d)}static getInterpolatedAttribute(e,t,i,s,a,c){return Uh.setScalar(0),kh.setScalar(0),Fh.setScalar(0),Uh.fromBufferAttribute(e,t),kh.fromBufferAttribute(e,i),Fh.fromBufferAttribute(e,s),c.setScalar(0),c.addScaledVector(Uh,a.x),c.addScaledVector(kh,a.y),c.addScaledVector(Fh,a.z),c}static isFrontFacing(e,t,i,s){return Mi.subVectors(i,t),ir.subVectors(e,t),Mi.cross(ir).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mi.subVectors(this.c,this.b),ir.subVectors(this.a,this.b),Mi.cross(ir).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ai.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ai.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,a){return Ai.getInterpolation(e,this.a,this.b,this.c,t,i,s,a)}containsPoint(e){return Ai.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ai.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,a=this.c;let c,u;Js.subVectors(s,i),eo.subVectors(a,i),Ih.subVectors(e,i);const d=Js.dot(Ih),f=eo.dot(Ih);if(d<=0&&f<=0)return t.copy(i);Dh.subVectors(e,s);const p=Js.dot(Dh),g=eo.dot(Dh);if(p>=0&&g<=p)return t.copy(s);const _=d*g-p*f;if(_<=0&&d>=0&&p<=0)return c=d/(d-p),t.copy(i).addScaledVector(Js,c);Nh.subVectors(e,a);const y=Js.dot(Nh),M=eo.dot(Nh);if(M>=0&&y<=M)return t.copy(a);const E=y*f-d*M;if(E<=0&&f>=0&&M<=0)return u=f/(f-M),t.copy(i).addScaledVector(eo,u);const S=p*M-y*g;if(S<=0&&g-p>=0&&y-M>=0)return Pg.subVectors(a,s),u=(g-p)/(g-p+(y-M)),t.copy(s).addScaledVector(Pg,u);const x=1/(S+E+_);return c=E*x,u=_*x,t.copy(i).addScaledVector(Js,c).addScaledVector(eo,u)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const sv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Or={h:0,s:0,l:0},Zl={h:0,s:0,l:0};function Oh(o,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?o+(e-o)*6*t:t<1/2?e:t<2/3?o+(e-o)*6*(2/3-t):o}class ht{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_n){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ct.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=Ct.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ct.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=Ct.workingColorSpace){if(e=hf(e,1),t=vn(t,0,1),i=vn(i,0,1),t===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+t):i+t-i*t,c=2*i-a;this.r=Oh(c,a,e+1/3),this.g=Oh(c,a,e),this.b=Oh(c,a,e-1/3)}return Ct.toWorkingColorSpace(this,s),this}setStyle(e,t=_n){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const c=s[1],u=s[2];switch(c){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=s[1],c=a.length;if(c===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(c===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_n){const i=sv[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hr(e.r),this.g=hr(e.g),this.b=hr(e.b),this}copyLinearToSRGB(e){return this.r=mo(e.r),this.g=mo(e.g),this.b=mo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_n){return Ct.fromWorkingColorSpace(An.copy(this),e),Math.round(vn(An.r*255,0,255))*65536+Math.round(vn(An.g*255,0,255))*256+Math.round(vn(An.b*255,0,255))}getHexString(e=_n){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ct.workingColorSpace){Ct.fromWorkingColorSpace(An.copy(this),t);const i=An.r,s=An.g,a=An.b,c=Math.max(i,s,a),u=Math.min(i,s,a);let d,f;const p=(u+c)/2;if(u===c)d=0,f=0;else{const g=c-u;switch(f=p<=.5?g/(c+u):g/(2-c-u),c){case i:d=(s-a)/g+(s<a?6:0);break;case s:d=(a-i)/g+2;break;case a:d=(i-s)/g+4;break}d/=6}return e.h=d,e.s=f,e.l=p,e}getRGB(e,t=Ct.workingColorSpace){return Ct.fromWorkingColorSpace(An.copy(this),t),e.r=An.r,e.g=An.g,e.b=An.b,e}getStyle(e=_n){Ct.fromWorkingColorSpace(An.copy(this),e);const t=An.r,i=An.g,s=An.b;return e!==_n?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Or),this.setHSL(Or.h+e,Or.s+t,Or.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Or),e.getHSL(Zl);const i=ba(Or.h,Zl.h,t),s=ba(Or.s,Zl.s,t),a=ba(Or.l,Zl.l,t);return this.setHSL(i,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*s,this.g=a[1]*t+a[4]*i+a[7]*s,this.b=a[2]*t+a[5]*i+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const An=new ht;ht.NAMES=sv;let xS=0;class Ci extends Yr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xS++}),this.uuid=Ri(),this.name="",this.blending=fo,this.side=dr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sd,this.blendDst=od,this.blendEquation=_s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ht(0,0,0),this.blendAlpha=0,this.depthFunc=_o,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=js,this.stencilZFail=js,this.stencilZPass=js,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==fo&&(i.blending=this.blending),this.side!==dr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==sd&&(i.blendSrc=this.blendSrc),this.blendDst!==od&&(i.blendDst=this.blendDst),this.blendEquation!==_s&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==_o&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==fg&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==js&&(i.stencilFail=this.stencilFail),this.stencilZFail!==js&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==js&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){const c=[];for(const u in a){const d=a[u];delete d.metadata,c.push(d)}return c}if(t){const a=s(e.textures),c=s(e.images);a.length>0&&(i.textures=a),c.length>0&&(i.images=c)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ur extends Ci{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=F_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const nn=new X,Ql=new ft;class Un{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Gd,this.updateRanges=[],this.gpuType=bi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ql.fromBufferAttribute(this,t),Ql.applyMatrix3(e),this.setXY(t,Ql.x,Ql.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix3(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=wi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Bt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=wi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=wi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=wi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=wi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),i=Bt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),i=Bt(i,this.array),s=Bt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,a){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),i=Bt(i,this.array),s=Bt(s,this.array),a=Bt(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Gd&&(e.usage=this.usage),e}}class ov extends Un{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class av extends Un{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Pi extends Un{constructor(e,t,i){super(new Float32Array(e),t,i)}}let yS=0;const li=new St,Bh=new Kt,to=new X,$n=new hi,ma=new hi,pn=new X;class Li extends Yr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yS++}),this.uuid=Ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(tv(e)?av:ov)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new yt().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return li.makeRotationFromQuaternion(e),this.applyMatrix4(li),this}rotateX(e){return li.makeRotationX(e),this.applyMatrix4(li),this}rotateY(e){return li.makeRotationY(e),this.applyMatrix4(li),this}rotateZ(e){return li.makeRotationZ(e),this.applyMatrix4(li),this}translate(e,t,i){return li.makeTranslation(e,t,i),this.applyMatrix4(li),this}scale(e,t,i){return li.makeScale(e,t,i),this.applyMatrix4(li),this}lookAt(e){return Bh.lookAt(e),Bh.updateMatrix(),this.applyMatrix4(Bh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(to).negate(),this.translate(to.x,to.y,to.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,a=e.length;s<a;s++){const c=e[s];i.push(c.x,c.y,c.z||0)}this.setAttribute("position",new Pi(i,3))}else{for(let i=0,s=t.count;i<s;i++){const a=e[i];t.setXYZ(i,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const a=t[i];$n.setFromBufferAttribute(a),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,$n.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){const i=this.boundingSphere.center;if($n.setFromBufferAttribute(e),t)for(let a=0,c=t.length;a<c;a++){const u=t[a];ma.setFromBufferAttribute(u),this.morphTargetsRelative?(pn.addVectors($n.min,ma.min),$n.expandByPoint(pn),pn.addVectors($n.max,ma.max),$n.expandByPoint(pn)):($n.expandByPoint(ma.min),$n.expandByPoint(ma.max))}$n.getCenter(i);let s=0;for(let a=0,c=e.count;a<c;a++)pn.fromBufferAttribute(e,a),s=Math.max(s,i.distanceToSquared(pn));if(t)for(let a=0,c=t.length;a<c;a++){const u=t[a],d=this.morphTargetsRelative;for(let f=0,p=u.count;f<p;f++)pn.fromBufferAttribute(u,f),d&&(to.fromBufferAttribute(e,f),pn.add(to)),s=Math.max(s,i.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Un(new Float32Array(4*i.count),4));const c=this.getAttribute("tangent"),u=[],d=[];for(let O=0;O<i.count;O++)u[O]=new X,d[O]=new X;const f=new X,p=new X,g=new X,_=new ft,y=new ft,M=new ft,E=new X,S=new X;function x(O,R,A){f.fromBufferAttribute(i,O),p.fromBufferAttribute(i,R),g.fromBufferAttribute(i,A),_.fromBufferAttribute(a,O),y.fromBufferAttribute(a,R),M.fromBufferAttribute(a,A),p.sub(f),g.sub(f),y.sub(_),M.sub(_);const F=1/(y.x*M.y-M.x*y.y);isFinite(F)&&(E.copy(p).multiplyScalar(M.y).addScaledVector(g,-y.y).multiplyScalar(F),S.copy(g).multiplyScalar(y.x).addScaledVector(p,-M.x).multiplyScalar(F),u[O].add(E),u[R].add(E),u[A].add(E),d[O].add(S),d[R].add(S),d[A].add(S))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let O=0,R=L.length;O<R;++O){const A=L[O],F=A.start,oe=A.count;for(let ne=F,fe=F+oe;ne<fe;ne+=3)x(e.getX(ne+0),e.getX(ne+1),e.getX(ne+2))}const I=new X,b=new X,Y=new X,B=new X;function D(O){Y.fromBufferAttribute(s,O),B.copy(Y);const R=u[O];I.copy(R),I.sub(Y.multiplyScalar(Y.dot(R))).normalize(),b.crossVectors(B,R);const F=b.dot(d[O])<0?-1:1;c.setXYZW(O,I.x,I.y,I.z,F)}for(let O=0,R=L.length;O<R;++O){const A=L[O],F=A.start,oe=A.count;for(let ne=F,fe=F+oe;ne<fe;ne+=3)D(e.getX(ne+0)),D(e.getX(ne+1)),D(e.getX(ne+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Un(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let _=0,y=i.count;_<y;_++)i.setXYZ(_,0,0,0);const s=new X,a=new X,c=new X,u=new X,d=new X,f=new X,p=new X,g=new X;if(e)for(let _=0,y=e.count;_<y;_+=3){const M=e.getX(_+0),E=e.getX(_+1),S=e.getX(_+2);s.fromBufferAttribute(t,M),a.fromBufferAttribute(t,E),c.fromBufferAttribute(t,S),p.subVectors(c,a),g.subVectors(s,a),p.cross(g),u.fromBufferAttribute(i,M),d.fromBufferAttribute(i,E),f.fromBufferAttribute(i,S),u.add(p),d.add(p),f.add(p),i.setXYZ(M,u.x,u.y,u.z),i.setXYZ(E,d.x,d.y,d.z),i.setXYZ(S,f.x,f.y,f.z)}else for(let _=0,y=t.count;_<y;_+=3)s.fromBufferAttribute(t,_+0),a.fromBufferAttribute(t,_+1),c.fromBufferAttribute(t,_+2),p.subVectors(c,a),g.subVectors(s,a),p.cross(g),i.setXYZ(_+0,p.x,p.y,p.z),i.setXYZ(_+1,p.x,p.y,p.z),i.setXYZ(_+2,p.x,p.y,p.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)pn.fromBufferAttribute(e,t),pn.normalize(),e.setXYZ(t,pn.x,pn.y,pn.z)}toNonIndexed(){function e(u,d){const f=u.array,p=u.itemSize,g=u.normalized,_=new f.constructor(d.length*p);let y=0,M=0;for(let E=0,S=d.length;E<S;E++){u.isInterleavedBufferAttribute?y=d[E]*u.data.stride+u.offset:y=d[E]*p;for(let x=0;x<p;x++)_[M++]=f[y++]}return new Un(_,p,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Li,i=this.index.array,s=this.attributes;for(const u in s){const d=s[u],f=e(d,i);t.setAttribute(u,f)}const a=this.morphAttributes;for(const u in a){const d=[],f=a[u];for(let p=0,g=f.length;p<g;p++){const _=f[p],y=e(_,i);d.push(y)}t.morphAttributes[u]=d}t.morphTargetsRelative=this.morphTargetsRelative;const c=this.groups;for(let u=0,d=c.length;u<d;u++){const f=c[u];t.addGroup(f.start,f.count,f.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const d=this.parameters;for(const f in d)d[f]!==void 0&&(e[f]=d[f]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const d in i){const f=i[d];e.data.attributes[d]=f.toJSON(e.data)}const s={};let a=!1;for(const d in this.morphAttributes){const f=this.morphAttributes[d],p=[];for(let g=0,_=f.length;g<_;g++){const y=f[g];p.push(y.toJSON(e.data))}p.length>0&&(s[d]=p,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const c=this.groups;c.length>0&&(e.data.groups=JSON.parse(JSON.stringify(c)));const u=this.boundingSphere;return u!==null&&(e.data.boundingSphere={center:u.center.toArray(),radius:u.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const s=e.attributes;for(const f in s){const p=s[f];this.setAttribute(f,p.clone(t))}const a=e.morphAttributes;for(const f in a){const p=[],g=a[f];for(let _=0,y=g.length;_<y;_++)p.push(g[_].clone(t));this.morphAttributes[f]=p}this.morphTargetsRelative=e.morphTargetsRelative;const c=e.groups;for(let f=0,p=c.length;f<p;f++){const g=c[f];this.addGroup(g.start,g.count,g.materialIndex)}const u=e.boundingBox;u!==null&&(this.boundingBox=u.clone());const d=e.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Lg=new St,hs=new Na,Jl=new zi,Ig=new X,ec=new X,tc=new X,nc=new X,zh=new X,ic=new X,Dg=new X,rc=new X;class Vt extends Kt{constructor(e=new Li,t=new ur){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,c=s.length;a<c;a++){const u=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=a}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,c=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const u=this.morphTargetInfluences;if(a&&u){ic.set(0,0,0);for(let d=0,f=a.length;d<f;d++){const p=u[d],g=a[d];p!==0&&(zh.fromBufferAttribute(g,e),c?ic.addScaledVector(zh,p):ic.addScaledVector(zh.sub(t),p))}t.add(ic)}return t}raycast(e,t){const i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Jl.copy(i.boundingSphere),Jl.applyMatrix4(a),hs.copy(e.ray).recast(e.near),!(Jl.containsPoint(hs.origin)===!1&&(hs.intersectSphere(Jl,Ig)===null||hs.origin.distanceToSquared(Ig)>(e.far-e.near)**2))&&(Lg.copy(a).invert(),hs.copy(e.ray).applyMatrix4(Lg),!(i.boundingBox!==null&&hs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,hs)))}_computeIntersections(e,t,i){let s;const a=this.geometry,c=this.material,u=a.index,d=a.attributes.position,f=a.attributes.uv,p=a.attributes.uv1,g=a.attributes.normal,_=a.groups,y=a.drawRange;if(u!==null)if(Array.isArray(c))for(let M=0,E=_.length;M<E;M++){const S=_[M],x=c[S.materialIndex],L=Math.max(S.start,y.start),I=Math.min(u.count,Math.min(S.start+S.count,y.start+y.count));for(let b=L,Y=I;b<Y;b+=3){const B=u.getX(b),D=u.getX(b+1),O=u.getX(b+2);s=sc(this,x,e,i,f,p,g,B,D,O),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=S.materialIndex,t.push(s))}}else{const M=Math.max(0,y.start),E=Math.min(u.count,y.start+y.count);for(let S=M,x=E;S<x;S+=3){const L=u.getX(S),I=u.getX(S+1),b=u.getX(S+2);s=sc(this,c,e,i,f,p,g,L,I,b),s&&(s.faceIndex=Math.floor(S/3),t.push(s))}}else if(d!==void 0)if(Array.isArray(c))for(let M=0,E=_.length;M<E;M++){const S=_[M],x=c[S.materialIndex],L=Math.max(S.start,y.start),I=Math.min(d.count,Math.min(S.start+S.count,y.start+y.count));for(let b=L,Y=I;b<Y;b+=3){const B=b,D=b+1,O=b+2;s=sc(this,x,e,i,f,p,g,B,D,O),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=S.materialIndex,t.push(s))}}else{const M=Math.max(0,y.start),E=Math.min(d.count,y.start+y.count);for(let S=M,x=E;S<x;S+=3){const L=S,I=S+1,b=S+2;s=sc(this,c,e,i,f,p,g,L,I,b),s&&(s.faceIndex=Math.floor(S/3),t.push(s))}}}}function SS(o,e,t,i,s,a,c,u){let d;if(e.side===Dn?d=i.intersectTriangle(c,a,s,!0,u):d=i.intersectTriangle(s,a,c,e.side===dr,u),d===null)return null;rc.copy(u),rc.applyMatrix4(o.matrixWorld);const f=t.ray.origin.distanceTo(rc);return f<t.near||f>t.far?null:{distance:f,point:rc.clone(),object:o}}function sc(o,e,t,i,s,a,c,u,d,f){o.getVertexPosition(u,ec),o.getVertexPosition(d,tc),o.getVertexPosition(f,nc);const p=SS(o,e,t,i,ec,tc,nc,Dg);if(p){const g=new X;Ai.getBarycoord(Dg,ec,tc,nc,g),s&&(p.uv=Ai.getInterpolatedAttribute(s,u,d,f,g,new ft)),a&&(p.uv1=Ai.getInterpolatedAttribute(a,u,d,f,g,new ft)),c&&(p.normal=Ai.getInterpolatedAttribute(c,u,d,f,g,new X),p.normal.dot(i.direction)>0&&p.normal.multiplyScalar(-1));const _={a:u,b:d,c:f,normal:new X,materialIndex:0};Ai.getNormal(ec,tc,nc,_.normal),p.face=_,p.barycoord=g}return p}class Co extends Li{constructor(e=1,t=1,i=1,s=1,a=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:a,depthSegments:c};const u=this;s=Math.floor(s),a=Math.floor(a),c=Math.floor(c);const d=[],f=[],p=[],g=[];let _=0,y=0;M("z","y","x",-1,-1,i,t,e,c,a,0),M("z","y","x",1,-1,i,t,-e,c,a,1),M("x","z","y",1,1,e,i,t,s,c,2),M("x","z","y",1,-1,e,i,-t,s,c,3),M("x","y","z",1,-1,e,t,i,s,a,4),M("x","y","z",-1,-1,e,t,-i,s,a,5),this.setIndex(d),this.setAttribute("position",new Pi(f,3)),this.setAttribute("normal",new Pi(p,3)),this.setAttribute("uv",new Pi(g,2));function M(E,S,x,L,I,b,Y,B,D,O,R){const A=b/D,F=Y/O,oe=b/2,ne=Y/2,fe=B/2,pe=D+1,ie=O+1;let he=0,H=0;const ue=new X;for(let re=0;re<ie;re++){const k=re*F-ne;for(let ee=0;ee<pe;ee++){const Pe=ee*A-oe;ue[E]=Pe*L,ue[S]=k*I,ue[x]=fe,f.push(ue.x,ue.y,ue.z),ue[E]=0,ue[S]=0,ue[x]=B>0?1:-1,p.push(ue.x,ue.y,ue.z),g.push(ee/D),g.push(1-re/O),he+=1}}for(let re=0;re<O;re++)for(let k=0;k<D;k++){const ee=_+k+pe*re,Pe=_+k+pe*(re+1),J=_+(k+1)+pe*(re+1),me=_+(k+1)+pe*re;d.push(ee,Pe,me),d.push(Pe,J,me),H+=6}u.addGroup(y,H,R),y+=H,_+=he}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Co(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function To(o){const e={};for(const t in o){e[t]={};for(const i in o[t]){const s=o[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Ln(o){const e={};for(let t=0;t<o.length;t++){const i=To(o[t]);for(const s in i)e[s]=i[s]}return e}function MS(o){const e=[];for(let t=0;t<o.length;t++)e.push(o[t].clone());return e}function lv(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ct.workingColorSpace}const ES={clone:To,merge:Ln};var TS=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wS=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class qr extends Ci{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=TS,this.fragmentShader=wS,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=To(e.uniforms),this.uniformsGroups=MS(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const c=this.uniforms[s].value;c&&c.isTexture?t.uniforms[s]={type:"t",value:c.toJSON(e).uuid}:c&&c.isColor?t.uniforms[s]={type:"c",value:c.getHex()}:c&&c.isVector2?t.uniforms[s]={type:"v2",value:c.toArray()}:c&&c.isVector3?t.uniforms[s]={type:"v3",value:c.toArray()}:c&&c.isVector4?t.uniforms[s]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?t.uniforms[s]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?t.uniforms[s]={type:"m4",value:c.toArray()}:t.uniforms[s]={value:c}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class cv extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=cr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Br=new X,Ng=new ft,Ug=new ft;class In extends cv{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Eo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Aa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Eo*2*Math.atan(Math.tan(Aa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Br.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Br.x,Br.y).multiplyScalar(-e/Br.z),Br.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Br.x,Br.y).multiplyScalar(-e/Br.z)}getViewSize(e,t){return this.getViewBounds(e,Ng,Ug),t.subVectors(Ug,Ng)}setViewOffset(e,t,i,s,a,c){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Aa*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,a=-.5*s;const c=this.view;if(this.view!==null&&this.view.enabled){const d=c.fullWidth,f=c.fullHeight;a+=c.offsetX*s/d,t-=c.offsetY*i/f,s*=c.width/d,i*=c.height/f}const u=this.filmOffset;u!==0&&(a+=e*u/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const no=-90,io=1;class AS extends Kt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new In(no,io,e,t);s.layers=this.layers,this.add(s);const a=new In(no,io,e,t);a.layers=this.layers,this.add(a);const c=new In(no,io,e,t);c.layers=this.layers,this.add(c);const u=new In(no,io,e,t);u.layers=this.layers,this.add(u);const d=new In(no,io,e,t);d.layers=this.layers,this.add(d);const f=new In(no,io,e,t);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,a,c,u,d]=t;for(const f of t)this.remove(f);if(e===cr)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),u.up.set(0,1,0),u.lookAt(0,0,1),d.up.set(0,1,0),d.lookAt(0,0,-1);else if(e===Cc)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),u.up.set(0,-1,0),u.lookAt(0,0,1),d.up.set(0,-1,0),d.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const f of t)this.add(f),f.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,c,u,d,f,p]=this.children,g=e.getRenderTarget(),_=e.getActiveCubeFace(),y=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;const E=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,a),e.setRenderTarget(i,1,s),e.render(t,c),e.setRenderTarget(i,2,s),e.render(t,u),e.setRenderTarget(i,3,s),e.render(t,d),e.setRenderTarget(i,4,s),e.render(t,f),i.texture.generateMipmaps=E,e.setRenderTarget(i,5,s),e.render(t,p),e.setRenderTarget(g,_,y),e.xr.enabled=M,i.texture.needsPMREMUpdate=!0}}class uv extends ln{constructor(e,t,i,s,a,c,u,d,f,p){e=e!==void 0?e:[],t=t!==void 0?t:vo,super(e,t,i,s,a,c,u,d,f,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class bS extends Ss{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new uv(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Zn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Co(5,5,5),a=new qr({name:"CubemapFromEquirect",uniforms:To(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Dn,blending:jr});a.uniforms.tEquirect.value=t;const c=new Vt(s,a),u=t.minFilter;return t.minFilter===lr&&(t.minFilter=Zn),new AS(1,10,this).update(e,c),t.minFilter=u,c.geometry.dispose(),c.material.dispose(),this}clear(e,t,i,s){const a=e.getRenderTarget();for(let c=0;c<6;c++)e.setRenderTarget(this,c),e.clear(t,i,s);e.setRenderTarget(a)}}const Hh=new X,RS=new X,CS=new yt;class Hr{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Hh.subVectors(i,t).cross(RS.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Hh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||CS.getNormalMatrix(e),s=this.coplanarPoint(Hh).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ds=new zi,oc=new X;class df{constructor(e=new Hr,t=new Hr,i=new Hr,s=new Hr,a=new Hr,c=new Hr){this.planes=[e,t,i,s,a,c]}set(e,t,i,s,a,c){const u=this.planes;return u[0].copy(e),u[1].copy(t),u[2].copy(i),u[3].copy(s),u[4].copy(a),u[5].copy(c),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=cr){const i=this.planes,s=e.elements,a=s[0],c=s[1],u=s[2],d=s[3],f=s[4],p=s[5],g=s[6],_=s[7],y=s[8],M=s[9],E=s[10],S=s[11],x=s[12],L=s[13],I=s[14],b=s[15];if(i[0].setComponents(d-a,_-f,S-y,b-x).normalize(),i[1].setComponents(d+a,_+f,S+y,b+x).normalize(),i[2].setComponents(d+c,_+p,S+M,b+L).normalize(),i[3].setComponents(d-c,_-p,S-M,b-L).normalize(),i[4].setComponents(d-u,_-g,S-E,b-I).normalize(),t===cr)i[5].setComponents(d+u,_+g,S+E,b+I).normalize();else if(t===Cc)i[5].setComponents(u,g,E,I).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(e){return ds.center.set(0,0,0),ds.radius=.7071067811865476,ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(oc.x=s.normal.x>0?e.max.x:e.min.x,oc.y=s.normal.y>0?e.max.y:e.min.y,oc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(oc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function hv(){let o=null,e=!1,t=null,i=null;function s(a,c){t(a,c),i=o.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=o.requestAnimationFrame(s),e=!0)},stop:function(){o.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){o=a}}}function PS(o){const e=new WeakMap;function t(u,d){const f=u.array,p=u.usage,g=f.byteLength,_=o.createBuffer();o.bindBuffer(d,_),o.bufferData(d,f,p),u.onUploadCallback();let y;if(f instanceof Float32Array)y=o.FLOAT;else if(f instanceof Uint16Array)u.isFloat16BufferAttribute?y=o.HALF_FLOAT:y=o.UNSIGNED_SHORT;else if(f instanceof Int16Array)y=o.SHORT;else if(f instanceof Uint32Array)y=o.UNSIGNED_INT;else if(f instanceof Int32Array)y=o.INT;else if(f instanceof Int8Array)y=o.BYTE;else if(f instanceof Uint8Array)y=o.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)y=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:_,type:y,bytesPerElement:f.BYTES_PER_ELEMENT,version:u.version,size:g}}function i(u,d,f){const p=d.array,g=d.updateRanges;if(o.bindBuffer(f,u),g.length===0)o.bufferSubData(f,0,p);else{g.sort((y,M)=>y.start-M.start);let _=0;for(let y=1;y<g.length;y++){const M=g[_],E=g[y];E.start<=M.start+M.count+1?M.count=Math.max(M.count,E.start+E.count-M.start):(++_,g[_]=E)}g.length=_+1;for(let y=0,M=g.length;y<M;y++){const E=g[y];o.bufferSubData(f,E.start*p.BYTES_PER_ELEMENT,p,E.start,E.count)}d.clearUpdateRanges()}d.onUploadCallback()}function s(u){return u.isInterleavedBufferAttribute&&(u=u.data),e.get(u)}function a(u){u.isInterleavedBufferAttribute&&(u=u.data);const d=e.get(u);d&&(o.deleteBuffer(d.buffer),e.delete(u))}function c(u,d){if(u.isInterleavedBufferAttribute&&(u=u.data),u.isGLBufferAttribute){const p=e.get(u);(!p||p.version<u.version)&&e.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}const f=e.get(u);if(f===void 0)e.set(u,t(u,d));else if(f.version<u.version){if(f.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,u,d),f.version=u.version}}return{get:s,remove:a,update:c}}class Ua extends Li{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const a=e/2,c=t/2,u=Math.floor(i),d=Math.floor(s),f=u+1,p=d+1,g=e/u,_=t/d,y=[],M=[],E=[],S=[];for(let x=0;x<p;x++){const L=x*_-c;for(let I=0;I<f;I++){const b=I*g-a;M.push(b,-L,0),E.push(0,0,1),S.push(I/u),S.push(1-x/d)}}for(let x=0;x<d;x++)for(let L=0;L<u;L++){const I=L+f*x,b=L+f*(x+1),Y=L+1+f*(x+1),B=L+1+f*x;y.push(I,b,B),y.push(b,Y,B)}this.setIndex(y),this.setAttribute("position",new Pi(M,3)),this.setAttribute("normal",new Pi(E,3)),this.setAttribute("uv",new Pi(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ua(e.width,e.height,e.widthSegments,e.heightSegments)}}var LS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,IS=`#ifdef USE_ALPHAHASH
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
#endif`,DS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,NS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,US=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,FS=`#ifdef USE_AOMAP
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
#endif`,OS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,BS=`#ifdef USE_BATCHING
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
#endif`,zS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,HS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,VS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,GS=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,WS=`#ifdef USE_IRIDESCENCE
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
#endif`,jS=`#ifdef USE_BUMPMAP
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
#endif`,XS=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,YS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,KS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$S=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ZS=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,QS=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,JS=`#if defined( USE_COLOR_ALPHA )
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
#endif`,eM=`#define PI 3.141592653589793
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
} // validated`,tM=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,nM=`vec3 transformedNormal = objectNormal;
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
#endif`,iM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,oM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,aM="gl_FragColor = linearToOutputTexel( gl_FragColor );",lM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cM=`#ifdef USE_ENVMAP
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
#endif`,uM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,hM=`#ifdef USE_ENVMAP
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
#endif`,dM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fM=`#ifdef USE_ENVMAP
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
#endif`,pM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_M=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vM=`#ifdef USE_GRADIENTMAP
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
}`,xM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,SM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,MM=`uniform bool receiveShadow;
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
#endif`,EM=`#ifdef USE_ENVMAP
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
#endif`,TM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,AM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,RM=`PhysicalMaterial material;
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
#endif`,CM=`struct PhysicalMaterial {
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
}`,PM=`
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
#endif`,LM=`#if defined( RE_IndirectDiffuse )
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
#endif`,IM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,DM=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,NM=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,UM=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kM=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,FM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,OM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,BM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zM=`#if defined( USE_POINTS_UV )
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
#endif`,HM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,VM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,GM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,WM=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,jM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,XM=`#ifdef USE_MORPHTARGETS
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
#endif`,qM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,YM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,KM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$M=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ZM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,QM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,JM=`#ifdef USE_NORMALMAP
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
#endif`,eE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,oE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,aE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,uE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,fE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mE=`float getShadowMask() {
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
}`,gE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_E=`#ifdef USE_SKINNING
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
#endif`,vE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xE=`#ifdef USE_SKINNING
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
#endif`,yE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,SE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ME=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,EE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,TE=`#ifdef USE_TRANSMISSION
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
#endif`,wE=`#ifdef USE_TRANSMISSION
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
#endif`,AE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,RE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,CE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const PE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,LE=`uniform sampler2D t2D;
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
}`,IE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,DE=`#ifdef ENVMAP_TYPE_CUBE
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
}`,NE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,UE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kE=`#include <common>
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
}`,FE=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,OE=`#define DISTANCE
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
}`,BE=`#define DISTANCE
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
}`,zE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,HE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,VE=`uniform float scale;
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
}`,GE=`uniform vec3 diffuse;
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
}`,WE=`#include <common>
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
}`,jE=`uniform vec3 diffuse;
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
}`,XE=`#define LAMBERT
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
}`,qE=`#define LAMBERT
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
}`,YE=`#define MATCAP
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
}`,KE=`#define MATCAP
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
}`,$E=`#define NORMAL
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
}`,ZE=`#define NORMAL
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
}`,QE=`#define PHONG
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
}`,JE=`#define PHONG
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
}`,e1=`#define STANDARD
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
}`,t1=`#define STANDARD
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
}`,n1=`#define TOON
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
}`,i1=`#define TOON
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
}`,r1=`uniform float size;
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
}`,s1=`uniform vec3 diffuse;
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
}`,o1=`#include <common>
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
}`,a1=`uniform vec3 color;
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
}`,l1=`uniform float rotation;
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
}`,c1=`uniform vec3 diffuse;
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
}`,Et={alphahash_fragment:LS,alphahash_pars_fragment:IS,alphamap_fragment:DS,alphamap_pars_fragment:NS,alphatest_fragment:US,alphatest_pars_fragment:kS,aomap_fragment:FS,aomap_pars_fragment:OS,batching_pars_vertex:BS,batching_vertex:zS,begin_vertex:HS,beginnormal_vertex:VS,bsdfs:GS,iridescence_fragment:WS,bumpmap_pars_fragment:jS,clipping_planes_fragment:XS,clipping_planes_pars_fragment:qS,clipping_planes_pars_vertex:YS,clipping_planes_vertex:KS,color_fragment:$S,color_pars_fragment:ZS,color_pars_vertex:QS,color_vertex:JS,common:eM,cube_uv_reflection_fragment:tM,defaultnormal_vertex:nM,displacementmap_pars_vertex:iM,displacementmap_vertex:rM,emissivemap_fragment:sM,emissivemap_pars_fragment:oM,colorspace_fragment:aM,colorspace_pars_fragment:lM,envmap_fragment:cM,envmap_common_pars_fragment:uM,envmap_pars_fragment:hM,envmap_pars_vertex:dM,envmap_physical_pars_fragment:EM,envmap_vertex:fM,fog_vertex:pM,fog_pars_vertex:mM,fog_fragment:gM,fog_pars_fragment:_M,gradientmap_pars_fragment:vM,lightmap_pars_fragment:xM,lights_lambert_fragment:yM,lights_lambert_pars_fragment:SM,lights_pars_begin:MM,lights_toon_fragment:TM,lights_toon_pars_fragment:wM,lights_phong_fragment:AM,lights_phong_pars_fragment:bM,lights_physical_fragment:RM,lights_physical_pars_fragment:CM,lights_fragment_begin:PM,lights_fragment_maps:LM,lights_fragment_end:IM,logdepthbuf_fragment:DM,logdepthbuf_pars_fragment:NM,logdepthbuf_pars_vertex:UM,logdepthbuf_vertex:kM,map_fragment:FM,map_pars_fragment:OM,map_particle_fragment:BM,map_particle_pars_fragment:zM,metalnessmap_fragment:HM,metalnessmap_pars_fragment:VM,morphinstance_vertex:GM,morphcolor_vertex:WM,morphnormal_vertex:jM,morphtarget_pars_vertex:XM,morphtarget_vertex:qM,normal_fragment_begin:YM,normal_fragment_maps:KM,normal_pars_fragment:$M,normal_pars_vertex:ZM,normal_vertex:QM,normalmap_pars_fragment:JM,clearcoat_normal_fragment_begin:eE,clearcoat_normal_fragment_maps:tE,clearcoat_pars_fragment:nE,iridescence_pars_fragment:iE,opaque_fragment:rE,packing:sE,premultiplied_alpha_fragment:oE,project_vertex:aE,dithering_fragment:lE,dithering_pars_fragment:cE,roughnessmap_fragment:uE,roughnessmap_pars_fragment:hE,shadowmap_pars_fragment:dE,shadowmap_pars_vertex:fE,shadowmap_vertex:pE,shadowmask_pars_fragment:mE,skinbase_vertex:gE,skinning_pars_vertex:_E,skinning_vertex:vE,skinnormal_vertex:xE,specularmap_fragment:yE,specularmap_pars_fragment:SE,tonemapping_fragment:ME,tonemapping_pars_fragment:EE,transmission_fragment:TE,transmission_pars_fragment:wE,uv_pars_fragment:AE,uv_pars_vertex:bE,uv_vertex:RE,worldpos_vertex:CE,background_vert:PE,background_frag:LE,backgroundCube_vert:IE,backgroundCube_frag:DE,cube_vert:NE,cube_frag:UE,depth_vert:kE,depth_frag:FE,distanceRGBA_vert:OE,distanceRGBA_frag:BE,equirect_vert:zE,equirect_frag:HE,linedashed_vert:VE,linedashed_frag:GE,meshbasic_vert:WE,meshbasic_frag:jE,meshlambert_vert:XE,meshlambert_frag:qE,meshmatcap_vert:YE,meshmatcap_frag:KE,meshnormal_vert:$E,meshnormal_frag:ZE,meshphong_vert:QE,meshphong_frag:JE,meshphysical_vert:e1,meshphysical_frag:t1,meshtoon_vert:n1,meshtoon_frag:i1,points_vert:r1,points_frag:s1,shadow_vert:o1,shadow_frag:a1,sprite_vert:l1,sprite_frag:c1},Oe={common:{diffuse:{value:new ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new yt}},envmap:{envMap:{value:null},envMapRotation:{value:new yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new yt},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0},uvTransform:{value:new yt}},sprite:{diffuse:{value:new ht(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}}},Oi={basic:{uniforms:Ln([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:Et.meshbasic_vert,fragmentShader:Et.meshbasic_frag},lambert:{uniforms:Ln([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new ht(0)}}]),vertexShader:Et.meshlambert_vert,fragmentShader:Et.meshlambert_frag},phong:{uniforms:Ln([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new ht(0)},specular:{value:new ht(1118481)},shininess:{value:30}}]),vertexShader:Et.meshphong_vert,fragmentShader:Et.meshphong_frag},standard:{uniforms:Ln([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag},toon:{uniforms:Ln([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new ht(0)}}]),vertexShader:Et.meshtoon_vert,fragmentShader:Et.meshtoon_frag},matcap:{uniforms:Ln([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:Et.meshmatcap_vert,fragmentShader:Et.meshmatcap_frag},points:{uniforms:Ln([Oe.points,Oe.fog]),vertexShader:Et.points_vert,fragmentShader:Et.points_frag},dashed:{uniforms:Ln([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Et.linedashed_vert,fragmentShader:Et.linedashed_frag},depth:{uniforms:Ln([Oe.common,Oe.displacementmap]),vertexShader:Et.depth_vert,fragmentShader:Et.depth_frag},normal:{uniforms:Ln([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:Et.meshnormal_vert,fragmentShader:Et.meshnormal_frag},sprite:{uniforms:Ln([Oe.sprite,Oe.fog]),vertexShader:Et.sprite_vert,fragmentShader:Et.sprite_frag},background:{uniforms:{uvTransform:{value:new yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Et.background_vert,fragmentShader:Et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new yt}},vertexShader:Et.backgroundCube_vert,fragmentShader:Et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Et.cube_vert,fragmentShader:Et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Et.equirect_vert,fragmentShader:Et.equirect_frag},distanceRGBA:{uniforms:Ln([Oe.common,Oe.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Et.distanceRGBA_vert,fragmentShader:Et.distanceRGBA_frag},shadow:{uniforms:Ln([Oe.lights,Oe.fog,{color:{value:new ht(0)},opacity:{value:1}}]),vertexShader:Et.shadow_vert,fragmentShader:Et.shadow_frag}};Oi.physical={uniforms:Ln([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new yt},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new yt},sheen:{value:0},sheenColor:{value:new ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new yt},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new yt},attenuationDistance:{value:0},attenuationColor:{value:new ht(0)},specularColor:{value:new ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new yt},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new yt}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag};const ac={r:0,b:0,g:0},fs=new Bi,u1=new St;function h1(o,e,t,i,s,a,c){const u=new ht(0);let d=a===!0?0:1,f,p,g=null,_=0,y=null;function M(L){let I=L.isScene===!0?L.background:null;return I&&I.isTexture&&(I=(L.backgroundBlurriness>0?t:e).get(I)),I}function E(L){let I=!1;const b=M(L);b===null?x(u,d):b&&b.isColor&&(x(b,1),I=!0);const Y=o.xr.getEnvironmentBlendMode();Y==="additive"?i.buffers.color.setClear(0,0,0,1,c):Y==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,c),(o.autoClear||I)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function S(L,I){const b=M(I);b&&(b.isCubeTexture||b.mapping===Dc)?(p===void 0&&(p=new Vt(new Co(1,1,1),new qr({name:"BackgroundCubeMaterial",uniforms:To(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(Y,B,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(p)),fs.copy(I.backgroundRotation),fs.x*=-1,fs.y*=-1,fs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(fs.y*=-1,fs.z*=-1),p.material.uniforms.envMap.value=b,p.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(u1.makeRotationFromEuler(fs)),p.material.toneMapped=Ct.getTransfer(b.colorSpace)!==Ht,(g!==b||_!==b.version||y!==o.toneMapping)&&(p.material.needsUpdate=!0,g=b,_=b.version,y=o.toneMapping),p.layers.enableAll(),L.unshift(p,p.geometry,p.material,0,0,null)):b&&b.isTexture&&(f===void 0&&(f=new Vt(new Ua(2,2),new qr({name:"BackgroundMaterial",uniforms:To(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:dr,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(f)),f.material.uniforms.t2D.value=b,f.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,f.material.toneMapped=Ct.getTransfer(b.colorSpace)!==Ht,b.matrixAutoUpdate===!0&&b.updateMatrix(),f.material.uniforms.uvTransform.value.copy(b.matrix),(g!==b||_!==b.version||y!==o.toneMapping)&&(f.material.needsUpdate=!0,g=b,_=b.version,y=o.toneMapping),f.layers.enableAll(),L.unshift(f,f.geometry,f.material,0,0,null))}function x(L,I){L.getRGB(ac,lv(o)),i.buffers.color.setClear(ac.r,ac.g,ac.b,I,c)}return{getClearColor:function(){return u},setClearColor:function(L,I=1){u.set(L),d=I,x(u,d)},getClearAlpha:function(){return d},setClearAlpha:function(L){d=L,x(u,d)},render:E,addToRenderList:S}}function d1(o,e){const t=o.getParameter(o.MAX_VERTEX_ATTRIBS),i={},s=_(null);let a=s,c=!1;function u(A,F,oe,ne,fe){let pe=!1;const ie=g(ne,oe,F);a!==ie&&(a=ie,f(a.object)),pe=y(A,ne,oe,fe),pe&&M(A,ne,oe,fe),fe!==null&&e.update(fe,o.ELEMENT_ARRAY_BUFFER),(pe||c)&&(c=!1,b(A,F,oe,ne),fe!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(fe).buffer))}function d(){return o.createVertexArray()}function f(A){return o.bindVertexArray(A)}function p(A){return o.deleteVertexArray(A)}function g(A,F,oe){const ne=oe.wireframe===!0;let fe=i[A.id];fe===void 0&&(fe={},i[A.id]=fe);let pe=fe[F.id];pe===void 0&&(pe={},fe[F.id]=pe);let ie=pe[ne];return ie===void 0&&(ie=_(d()),pe[ne]=ie),ie}function _(A){const F=[],oe=[],ne=[];for(let fe=0;fe<t;fe++)F[fe]=0,oe[fe]=0,ne[fe]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:oe,attributeDivisors:ne,object:A,attributes:{},index:null}}function y(A,F,oe,ne){const fe=a.attributes,pe=F.attributes;let ie=0;const he=oe.getAttributes();for(const H in he)if(he[H].location>=0){const re=fe[H];let k=pe[H];if(k===void 0&&(H==="instanceMatrix"&&A.instanceMatrix&&(k=A.instanceMatrix),H==="instanceColor"&&A.instanceColor&&(k=A.instanceColor)),re===void 0||re.attribute!==k||k&&re.data!==k.data)return!0;ie++}return a.attributesNum!==ie||a.index!==ne}function M(A,F,oe,ne){const fe={},pe=F.attributes;let ie=0;const he=oe.getAttributes();for(const H in he)if(he[H].location>=0){let re=pe[H];re===void 0&&(H==="instanceMatrix"&&A.instanceMatrix&&(re=A.instanceMatrix),H==="instanceColor"&&A.instanceColor&&(re=A.instanceColor));const k={};k.attribute=re,re&&re.data&&(k.data=re.data),fe[H]=k,ie++}a.attributes=fe,a.attributesNum=ie,a.index=ne}function E(){const A=a.newAttributes;for(let F=0,oe=A.length;F<oe;F++)A[F]=0}function S(A){x(A,0)}function x(A,F){const oe=a.newAttributes,ne=a.enabledAttributes,fe=a.attributeDivisors;oe[A]=1,ne[A]===0&&(o.enableVertexAttribArray(A),ne[A]=1),fe[A]!==F&&(o.vertexAttribDivisor(A,F),fe[A]=F)}function L(){const A=a.newAttributes,F=a.enabledAttributes;for(let oe=0,ne=F.length;oe<ne;oe++)F[oe]!==A[oe]&&(o.disableVertexAttribArray(oe),F[oe]=0)}function I(A,F,oe,ne,fe,pe,ie){ie===!0?o.vertexAttribIPointer(A,F,oe,fe,pe):o.vertexAttribPointer(A,F,oe,ne,fe,pe)}function b(A,F,oe,ne){E();const fe=ne.attributes,pe=oe.getAttributes(),ie=F.defaultAttributeValues;for(const he in pe){const H=pe[he];if(H.location>=0){let ue=fe[he];if(ue===void 0&&(he==="instanceMatrix"&&A.instanceMatrix&&(ue=A.instanceMatrix),he==="instanceColor"&&A.instanceColor&&(ue=A.instanceColor)),ue!==void 0){const re=ue.normalized,k=ue.itemSize,ee=e.get(ue);if(ee===void 0)continue;const Pe=ee.buffer,J=ee.type,me=ee.bytesPerElement,Z=J===o.INT||J===o.UNSIGNED_INT||ue.gpuType===nf;if(ue.isInterleavedBufferAttribute){const de=ue.data,Te=de.stride,Ue=ue.offset;if(de.isInstancedInterleavedBuffer){for(let $e=0;$e<H.locationSize;$e++)x(H.location+$e,de.meshPerAttribute);A.isInstancedMesh!==!0&&ne._maxInstanceCount===void 0&&(ne._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let $e=0;$e<H.locationSize;$e++)S(H.location+$e);o.bindBuffer(o.ARRAY_BUFFER,Pe);for(let $e=0;$e<H.locationSize;$e++)I(H.location+$e,k/H.locationSize,J,re,Te*me,(Ue+k/H.locationSize*$e)*me,Z)}else{if(ue.isInstancedBufferAttribute){for(let de=0;de<H.locationSize;de++)x(H.location+de,ue.meshPerAttribute);A.isInstancedMesh!==!0&&ne._maxInstanceCount===void 0&&(ne._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let de=0;de<H.locationSize;de++)S(H.location+de);o.bindBuffer(o.ARRAY_BUFFER,Pe);for(let de=0;de<H.locationSize;de++)I(H.location+de,k/H.locationSize,J,re,k*me,k/H.locationSize*de*me,Z)}}else if(ie!==void 0){const re=ie[he];if(re!==void 0)switch(re.length){case 2:o.vertexAttrib2fv(H.location,re);break;case 3:o.vertexAttrib3fv(H.location,re);break;case 4:o.vertexAttrib4fv(H.location,re);break;default:o.vertexAttrib1fv(H.location,re)}}}}L()}function Y(){O();for(const A in i){const F=i[A];for(const oe in F){const ne=F[oe];for(const fe in ne)p(ne[fe].object),delete ne[fe];delete F[oe]}delete i[A]}}function B(A){if(i[A.id]===void 0)return;const F=i[A.id];for(const oe in F){const ne=F[oe];for(const fe in ne)p(ne[fe].object),delete ne[fe];delete F[oe]}delete i[A.id]}function D(A){for(const F in i){const oe=i[F];if(oe[A.id]===void 0)continue;const ne=oe[A.id];for(const fe in ne)p(ne[fe].object),delete ne[fe];delete oe[A.id]}}function O(){R(),c=!0,a!==s&&(a=s,f(a.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:u,reset:O,resetDefaultState:R,dispose:Y,releaseStatesOfGeometry:B,releaseStatesOfProgram:D,initAttributes:E,enableAttribute:S,disableUnusedAttributes:L}}function f1(o,e,t){let i;function s(f){i=f}function a(f,p){o.drawArrays(i,f,p),t.update(p,i,1)}function c(f,p,g){g!==0&&(o.drawArraysInstanced(i,f,p,g),t.update(p,i,g))}function u(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,f,0,p,0,g);let y=0;for(let M=0;M<g;M++)y+=p[M];t.update(y,i,1)}function d(f,p,g,_){if(g===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let M=0;M<f.length;M++)c(f[M],p[M],_[M]);else{y.multiDrawArraysInstancedWEBGL(i,f,0,p,0,_,0,g);let M=0;for(let E=0;E<g;E++)M+=p[E]*_[E];t.update(M,i,1)}}this.setMode=s,this.render=a,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function p1(o,e,t,i){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const D=e.get("EXT_texture_filter_anisotropic");s=o.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function c(D){return!(D!==ui&&i.convert(D)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function u(D){const O=D===Da&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(D!==fr&&i.convert(D)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==bi&&!O)}function d(D){if(D==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=t.precision!==void 0?t.precision:"highp";const p=d(f);p!==f&&(console.warn("THREE.WebGLRenderer:",f,"not supported, using",p,"instead."),f=p);const g=t.logarithmicDepthBuffer===!0,_=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),y=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),M=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=o.getParameter(o.MAX_TEXTURE_SIZE),S=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),x=o.getParameter(o.MAX_VERTEX_ATTRIBS),L=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),I=o.getParameter(o.MAX_VARYING_VECTORS),b=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),Y=M>0,B=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:d,textureFormatReadable:c,textureTypeReadable:u,precision:f,logarithmicDepthBuffer:g,reverseDepthBuffer:_,maxTextures:y,maxVertexTextures:M,maxTextureSize:E,maxCubemapSize:S,maxAttributes:x,maxVertexUniforms:L,maxVaryings:I,maxFragmentUniforms:b,vertexTextures:Y,maxSamples:B}}function m1(o){const e=this;let t=null,i=0,s=!1,a=!1;const c=new Hr,u=new yt,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(g,_){const y=g.length!==0||_||i!==0||s;return s=_,i=g.length,y},this.beginShadows=function(){a=!0,p(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(g,_){t=p(g,_,0)},this.setState=function(g,_,y){const M=g.clippingPlanes,E=g.clipIntersection,S=g.clipShadows,x=o.get(g);if(!s||M===null||M.length===0||a&&!S)a?p(null):f();else{const L=a?0:i,I=L*4;let b=x.clippingState||null;d.value=b,b=p(M,_,I,y);for(let Y=0;Y!==I;++Y)b[Y]=t[Y];x.clippingState=b,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=L}};function f(){d.value!==t&&(d.value=t,d.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function p(g,_,y,M){const E=g!==null?g.length:0;let S=null;if(E!==0){if(S=d.value,M!==!0||S===null){const x=y+E*4,L=_.matrixWorldInverse;u.getNormalMatrix(L),(S===null||S.length<x)&&(S=new Float32Array(x));for(let I=0,b=y;I!==E;++I,b+=4)c.copy(g[I]).applyMatrix4(L,u),c.normal.toArray(S,b),S[b+3]=c.constant}d.value=S,d.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,S}}function g1(o){let e=new WeakMap;function t(c,u){return u===pd?c.mapping=vo:u===md&&(c.mapping=xo),c}function i(c){if(c&&c.isTexture){const u=c.mapping;if(u===pd||u===md)if(e.has(c)){const d=e.get(c).texture;return t(d,c.mapping)}else{const d=c.image;if(d&&d.height>0){const f=new bS(d.height);return f.fromEquirectangularTexture(o,c),e.set(c,f),c.addEventListener("dispose",s),t(f.texture,c.mapping)}else return null}}return c}function s(c){const u=c.target;u.removeEventListener("dispose",s);const d=e.get(u);d!==void 0&&(e.delete(u),d.dispose())}function a(){e=new WeakMap}return{get:i,dispose:a}}class ff extends cv{constructor(e=-1,t=1,i=1,s=-1,a=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=a,this.far=c,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,a,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=i-e,c=i+e,u=s+t,d=s-t;if(this.view!==null&&this.view.enabled){const f=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=f*this.view.offsetX,c=a+f*this.view.width,u-=p*this.view.offsetY,d=u-p*this.view.height}this.projectionMatrix.makeOrthographic(a,c,u,d,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const uo=4,kg=[.125,.215,.35,.446,.526,.582],vs=20,Vh=new ff,Fg=new ht;let Gh=null,Wh=0,jh=0,Xh=!1;const gs=(1+Math.sqrt(5))/2,ro=1/gs,Og=[new X(-gs,ro,0),new X(gs,ro,0),new X(-ro,0,gs),new X(ro,0,gs),new X(0,gs,-ro),new X(0,gs,ro),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)];class Wd{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Gh=this._renderer.getRenderTarget(),Wh=this._renderer.getActiveCubeFace(),jh=this._renderer.getActiveMipmapLevel(),Xh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,s,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Gh,Wh,jh),this._renderer.xr.enabled=Xh,e.scissorTest=!1,lc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===vo||e.mapping===xo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Gh=this._renderer.getRenderTarget(),Wh=this._renderer.getActiveCubeFace(),jh=this._renderer.getActiveMipmapLevel(),Xh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Zn,minFilter:Zn,generateMipmaps:!1,type:Da,format:ui,colorSpace:kn,depthBuffer:!1},s=Bg(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Bg(e,t,i);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_1(a)),this._blurMaterial=v1(a,e,t)}return s}_compileMaterial(e){const t=new Vt(this._lodPlanes[0],e);this._renderer.compile(t,Vh)}_sceneToCubeUV(e,t,i,s){const u=new In(90,1,t,i),d=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],p=this._renderer,g=p.autoClear,_=p.toneMapping;p.getClearColor(Fg),p.toneMapping=Xr,p.autoClear=!1;const y=new ur({name:"PMREM.Background",side:Dn,depthWrite:!1,depthTest:!1}),M=new Vt(new Co,y);let E=!1;const S=e.background;S?S.isColor&&(y.color.copy(S),e.background=null,E=!0):(y.color.copy(Fg),E=!0);for(let x=0;x<6;x++){const L=x%3;L===0?(u.up.set(0,d[x],0),u.lookAt(f[x],0,0)):L===1?(u.up.set(0,0,d[x]),u.lookAt(0,f[x],0)):(u.up.set(0,d[x],0),u.lookAt(0,0,f[x]));const I=this._cubeSize;lc(s,L*I,x>2?I:0,I,I),p.setRenderTarget(s),E&&p.render(M,u),p.render(e,u)}M.geometry.dispose(),M.material.dispose(),p.toneMapping=_,p.autoClear=g,e.background=S}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===vo||e.mapping===xo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zg());const a=s?this._cubemapMaterial:this._equirectMaterial,c=new Vt(this._lodPlanes[0],a),u=a.uniforms;u.envMap.value=e;const d=this._cubeSize;lc(t,0,0,3*d,2*d),i.setRenderTarget(t),i.render(c,Vh)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let a=1;a<s;a++){const c=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),u=Og[(s-a-1)%Og.length];this._blur(e,a-1,a,c,u)}t.autoClear=i}_blur(e,t,i,s,a){const c=this._pingPongRenderTarget;this._halfBlur(e,c,t,i,s,"latitudinal",a),this._halfBlur(c,e,i,i,s,"longitudinal",a)}_halfBlur(e,t,i,s,a,c,u){const d=this._renderer,f=this._blurMaterial;c!=="latitudinal"&&c!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const p=3,g=new Vt(this._lodPlanes[s],f),_=f.uniforms,y=this._sizeLods[i]-1,M=isFinite(a)?Math.PI/(2*y):2*Math.PI/(2*vs-1),E=a/M,S=isFinite(a)?1+Math.floor(p*E):vs;S>vs&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${vs}`);const x=[];let L=0;for(let D=0;D<vs;++D){const O=D/E,R=Math.exp(-O*O/2);x.push(R),D===0?L+=R:D<S&&(L+=2*R)}for(let D=0;D<x.length;D++)x[D]=x[D]/L;_.envMap.value=e.texture,_.samples.value=S,_.weights.value=x,_.latitudinal.value=c==="latitudinal",u&&(_.poleAxis.value=u);const{_lodMax:I}=this;_.dTheta.value=M,_.mipInt.value=I-i;const b=this._sizeLods[s],Y=3*b*(s>I-uo?s-I+uo:0),B=4*(this._cubeSize-b);lc(t,Y,B,3*b,2*b),d.setRenderTarget(t),d.render(g,Vh)}}function _1(o){const e=[],t=[],i=[];let s=o;const a=o-uo+1+kg.length;for(let c=0;c<a;c++){const u=Math.pow(2,s);t.push(u);let d=1/u;c>o-uo?d=kg[c-o+uo-1]:c===0&&(d=0),i.push(d);const f=1/(u-2),p=-f,g=1+f,_=[p,p,g,p,g,g,p,p,g,g,p,g],y=6,M=6,E=3,S=2,x=1,L=new Float32Array(E*M*y),I=new Float32Array(S*M*y),b=new Float32Array(x*M*y);for(let B=0;B<y;B++){const D=B%3*2/3-1,O=B>2?0:-1,R=[D,O,0,D+2/3,O,0,D+2/3,O+1,0,D,O,0,D+2/3,O+1,0,D,O+1,0];L.set(R,E*M*B),I.set(_,S*M*B);const A=[B,B,B,B,B,B];b.set(A,x*M*B)}const Y=new Li;Y.setAttribute("position",new Un(L,E)),Y.setAttribute("uv",new Un(I,S)),Y.setAttribute("faceIndex",new Un(b,x)),e.push(Y),s>uo&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Bg(o,e,t){const i=new Ss(o,e,t);return i.texture.mapping=Dc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function lc(o,e,t,i,s){o.viewport.set(e,t,i,s),o.scissor.set(e,t,i,s)}function v1(o,e,t){const i=new Float32Array(vs),s=new X(0,1,0);return new qr({name:"SphericalGaussianBlur",defines:{n:vs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:pf(),fragmentShader:`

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
		`,blending:jr,depthTest:!1,depthWrite:!1})}function zg(){return new qr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:pf(),fragmentShader:`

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
		`,blending:jr,depthTest:!1,depthWrite:!1})}function Hg(){return new qr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:pf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:jr,depthTest:!1,depthWrite:!1})}function pf(){return`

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
	`}function x1(o){let e=new WeakMap,t=null;function i(u){if(u&&u.isTexture){const d=u.mapping,f=d===pd||d===md,p=d===vo||d===xo;if(f||p){let g=e.get(u);const _=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==_)return t===null&&(t=new Wd(o)),g=f?t.fromEquirectangular(u,g):t.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{const y=u.image;return f&&y&&y.height>0||p&&y&&s(y)?(t===null&&(t=new Wd(o)),g=f?t.fromEquirectangular(u):t.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",a),g.texture):null}}}return u}function s(u){let d=0;const f=6;for(let p=0;p<f;p++)u[p]!==void 0&&d++;return d===f}function a(u){const d=u.target;d.removeEventListener("dispose",a);const f=e.get(d);f!==void 0&&(e.delete(d),f.dispose())}function c(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:c}}function y1(o){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=o.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&Ea("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function S1(o,e,t,i){const s={},a=new WeakMap;function c(g){const _=g.target;_.index!==null&&e.remove(_.index);for(const M in _.attributes)e.remove(_.attributes[M]);for(const M in _.morphAttributes){const E=_.morphAttributes[M];for(let S=0,x=E.length;S<x;S++)e.remove(E[S])}_.removeEventListener("dispose",c),delete s[_.id];const y=a.get(_);y&&(e.remove(y),a.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function u(g,_){return s[_.id]===!0||(_.addEventListener("dispose",c),s[_.id]=!0,t.memory.geometries++),_}function d(g){const _=g.attributes;for(const M in _)e.update(_[M],o.ARRAY_BUFFER);const y=g.morphAttributes;for(const M in y){const E=y[M];for(let S=0,x=E.length;S<x;S++)e.update(E[S],o.ARRAY_BUFFER)}}function f(g){const _=[],y=g.index,M=g.attributes.position;let E=0;if(y!==null){const L=y.array;E=y.version;for(let I=0,b=L.length;I<b;I+=3){const Y=L[I+0],B=L[I+1],D=L[I+2];_.push(Y,B,B,D,D,Y)}}else if(M!==void 0){const L=M.array;E=M.version;for(let I=0,b=L.length/3-1;I<b;I+=3){const Y=I+0,B=I+1,D=I+2;_.push(Y,B,B,D,D,Y)}}else return;const S=new(tv(_)?av:ov)(_,1);S.version=E;const x=a.get(g);x&&e.remove(x),a.set(g,S)}function p(g){const _=a.get(g);if(_){const y=g.index;y!==null&&_.version<y.version&&f(g)}else f(g);return a.get(g)}return{get:u,update:d,getWireframeAttribute:p}}function M1(o,e,t){let i;function s(_){i=_}let a,c;function u(_){a=_.type,c=_.bytesPerElement}function d(_,y){o.drawElements(i,y,a,_*c),t.update(y,i,1)}function f(_,y,M){M!==0&&(o.drawElementsInstanced(i,y,a,_*c,M),t.update(y,i,M))}function p(_,y,M){if(M===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,y,0,a,_,0,M);let S=0;for(let x=0;x<M;x++)S+=y[x];t.update(S,i,1)}function g(_,y,M,E){if(M===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let x=0;x<_.length;x++)f(_[x]/c,y[x],E[x]);else{S.multiDrawElementsInstancedWEBGL(i,y,0,a,_,0,E,0,M);let x=0;for(let L=0;L<M;L++)x+=y[L]*E[L];t.update(x,i,1)}}this.setMode=s,this.setIndex=u,this.render=d,this.renderInstances=f,this.renderMultiDraw=p,this.renderMultiDrawInstances=g}function E1(o){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,c,u){switch(t.calls++,c){case o.TRIANGLES:t.triangles+=u*(a/3);break;case o.LINES:t.lines+=u*(a/2);break;case o.LINE_STRIP:t.lines+=u*(a-1);break;case o.LINE_LOOP:t.lines+=u*a;break;case o.POINTS:t.points+=u*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",c);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function T1(o,e,t){const i=new WeakMap,s=new kt;function a(c,u,d){const f=c.morphTargetInfluences,p=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,g=p!==void 0?p.length:0;let _=i.get(u);if(_===void 0||_.count!==g){let A=function(){O.dispose(),i.delete(u),u.removeEventListener("dispose",A)};var y=A;_!==void 0&&_.texture.dispose();const M=u.morphAttributes.position!==void 0,E=u.morphAttributes.normal!==void 0,S=u.morphAttributes.color!==void 0,x=u.morphAttributes.position||[],L=u.morphAttributes.normal||[],I=u.morphAttributes.color||[];let b=0;M===!0&&(b=1),E===!0&&(b=2),S===!0&&(b=3);let Y=u.attributes.position.count*b,B=1;Y>e.maxTextureSize&&(B=Math.ceil(Y/e.maxTextureSize),Y=e.maxTextureSize);const D=new Float32Array(Y*B*4*g),O=new iv(D,Y,B,g);O.type=bi,O.needsUpdate=!0;const R=b*4;for(let F=0;F<g;F++){const oe=x[F],ne=L[F],fe=I[F],pe=Y*B*4*F;for(let ie=0;ie<oe.count;ie++){const he=ie*R;M===!0&&(s.fromBufferAttribute(oe,ie),D[pe+he+0]=s.x,D[pe+he+1]=s.y,D[pe+he+2]=s.z,D[pe+he+3]=0),E===!0&&(s.fromBufferAttribute(ne,ie),D[pe+he+4]=s.x,D[pe+he+5]=s.y,D[pe+he+6]=s.z,D[pe+he+7]=0),S===!0&&(s.fromBufferAttribute(fe,ie),D[pe+he+8]=s.x,D[pe+he+9]=s.y,D[pe+he+10]=s.z,D[pe+he+11]=fe.itemSize===4?s.w:1)}}_={count:g,texture:O,size:new ft(Y,B)},i.set(u,_),u.addEventListener("dispose",A)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)d.getUniforms().setValue(o,"morphTexture",c.morphTexture,t);else{let M=0;for(let S=0;S<f.length;S++)M+=f[S];const E=u.morphTargetsRelative?1:1-M;d.getUniforms().setValue(o,"morphTargetBaseInfluence",E),d.getUniforms().setValue(o,"morphTargetInfluences",f)}d.getUniforms().setValue(o,"morphTargetsTexture",_.texture,t),d.getUniforms().setValue(o,"morphTargetsTextureSize",_.size)}return{update:a}}function w1(o,e,t,i){let s=new WeakMap;function a(d){const f=i.render.frame,p=d.geometry,g=e.get(d,p);if(s.get(g)!==f&&(e.update(g),s.set(g,f)),d.isInstancedMesh&&(d.hasEventListener("dispose",u)===!1&&d.addEventListener("dispose",u),s.get(d)!==f&&(t.update(d.instanceMatrix,o.ARRAY_BUFFER),d.instanceColor!==null&&t.update(d.instanceColor,o.ARRAY_BUFFER),s.set(d,f))),d.isSkinnedMesh){const _=d.skeleton;s.get(_)!==f&&(_.update(),s.set(_,f))}return g}function c(){s=new WeakMap}function u(d){const f=d.target;f.removeEventListener("dispose",u),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:c}}class dv extends ln{constructor(e,t,i,s,a,c,u,d,f,p=po){if(p!==po&&p!==Mo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&p===po&&(i=ys),i===void 0&&p===Mo&&(i=So),super(null,s,a,c,u,d,p,i,f),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=u!==void 0?u:Nn,this.minFilter=d!==void 0?d:Nn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const fv=new ln,Vg=new dv(1,1),pv=new iv,mv=new hS,gv=new uv,Gg=[],Wg=[],jg=new Float32Array(16),Xg=new Float32Array(9),qg=new Float32Array(4);function Po(o,e,t){const i=o[0];if(i<=0||i>0)return o;const s=e*t;let a=Gg[s];if(a===void 0&&(a=new Float32Array(s),Gg[s]=a),e!==0){i.toArray(a,0);for(let c=1,u=0;c!==e;++c)u+=t,o[c].toArray(a,u)}return a}function cn(o,e){if(o.length!==e.length)return!1;for(let t=0,i=o.length;t<i;t++)if(o[t]!==e[t])return!1;return!0}function un(o,e){for(let t=0,i=e.length;t<i;t++)o[t]=e[t]}function Uc(o,e){let t=Wg[e];t===void 0&&(t=new Int32Array(e),Wg[e]=t);for(let i=0;i!==e;++i)t[i]=o.allocateTextureUnit();return t}function A1(o,e){const t=this.cache;t[0]!==e&&(o.uniform1f(this.addr,e),t[0]=e)}function b1(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;o.uniform2fv(this.addr,e),un(t,e)}}function R1(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(cn(t,e))return;o.uniform3fv(this.addr,e),un(t,e)}}function C1(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;o.uniform4fv(this.addr,e),un(t,e)}}function P1(o,e){const t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;o.uniformMatrix2fv(this.addr,!1,e),un(t,e)}else{if(cn(t,i))return;qg.set(i),o.uniformMatrix2fv(this.addr,!1,qg),un(t,i)}}function L1(o,e){const t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;o.uniformMatrix3fv(this.addr,!1,e),un(t,e)}else{if(cn(t,i))return;Xg.set(i),o.uniformMatrix3fv(this.addr,!1,Xg),un(t,i)}}function I1(o,e){const t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;o.uniformMatrix4fv(this.addr,!1,e),un(t,e)}else{if(cn(t,i))return;jg.set(i),o.uniformMatrix4fv(this.addr,!1,jg),un(t,i)}}function D1(o,e){const t=this.cache;t[0]!==e&&(o.uniform1i(this.addr,e),t[0]=e)}function N1(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;o.uniform2iv(this.addr,e),un(t,e)}}function U1(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;o.uniform3iv(this.addr,e),un(t,e)}}function k1(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;o.uniform4iv(this.addr,e),un(t,e)}}function F1(o,e){const t=this.cache;t[0]!==e&&(o.uniform1ui(this.addr,e),t[0]=e)}function O1(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;o.uniform2uiv(this.addr,e),un(t,e)}}function B1(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;o.uniform3uiv(this.addr,e),un(t,e)}}function z1(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;o.uniform4uiv(this.addr,e),un(t,e)}}function H1(o,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(o.uniform1i(this.addr,s),i[0]=s);let a;this.type===o.SAMPLER_2D_SHADOW?(Vg.compareFunction=ev,a=Vg):a=fv,t.setTexture2D(e||a,s)}function V1(o,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(o.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||mv,s)}function G1(o,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(o.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||gv,s)}function W1(o,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(o.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||pv,s)}function j1(o){switch(o){case 5126:return A1;case 35664:return b1;case 35665:return R1;case 35666:return C1;case 35674:return P1;case 35675:return L1;case 35676:return I1;case 5124:case 35670:return D1;case 35667:case 35671:return N1;case 35668:case 35672:return U1;case 35669:case 35673:return k1;case 5125:return F1;case 36294:return O1;case 36295:return B1;case 36296:return z1;case 35678:case 36198:case 36298:case 36306:case 35682:return H1;case 35679:case 36299:case 36307:return V1;case 35680:case 36300:case 36308:case 36293:return G1;case 36289:case 36303:case 36311:case 36292:return W1}}function X1(o,e){o.uniform1fv(this.addr,e)}function q1(o,e){const t=Po(e,this.size,2);o.uniform2fv(this.addr,t)}function Y1(o,e){const t=Po(e,this.size,3);o.uniform3fv(this.addr,t)}function K1(o,e){const t=Po(e,this.size,4);o.uniform4fv(this.addr,t)}function $1(o,e){const t=Po(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,t)}function Z1(o,e){const t=Po(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,t)}function Q1(o,e){const t=Po(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,t)}function J1(o,e){o.uniform1iv(this.addr,e)}function eT(o,e){o.uniform2iv(this.addr,e)}function tT(o,e){o.uniform3iv(this.addr,e)}function nT(o,e){o.uniform4iv(this.addr,e)}function iT(o,e){o.uniform1uiv(this.addr,e)}function rT(o,e){o.uniform2uiv(this.addr,e)}function sT(o,e){o.uniform3uiv(this.addr,e)}function oT(o,e){o.uniform4uiv(this.addr,e)}function aT(o,e,t){const i=this.cache,s=e.length,a=Uc(t,s);cn(i,a)||(o.uniform1iv(this.addr,a),un(i,a));for(let c=0;c!==s;++c)t.setTexture2D(e[c]||fv,a[c])}function lT(o,e,t){const i=this.cache,s=e.length,a=Uc(t,s);cn(i,a)||(o.uniform1iv(this.addr,a),un(i,a));for(let c=0;c!==s;++c)t.setTexture3D(e[c]||mv,a[c])}function cT(o,e,t){const i=this.cache,s=e.length,a=Uc(t,s);cn(i,a)||(o.uniform1iv(this.addr,a),un(i,a));for(let c=0;c!==s;++c)t.setTextureCube(e[c]||gv,a[c])}function uT(o,e,t){const i=this.cache,s=e.length,a=Uc(t,s);cn(i,a)||(o.uniform1iv(this.addr,a),un(i,a));for(let c=0;c!==s;++c)t.setTexture2DArray(e[c]||pv,a[c])}function hT(o){switch(o){case 5126:return X1;case 35664:return q1;case 35665:return Y1;case 35666:return K1;case 35674:return $1;case 35675:return Z1;case 35676:return Q1;case 5124:case 35670:return J1;case 35667:case 35671:return eT;case 35668:case 35672:return tT;case 35669:case 35673:return nT;case 5125:return iT;case 36294:return rT;case 36295:return sT;case 36296:return oT;case 35678:case 36198:case 36298:case 36306:case 35682:return aT;case 35679:case 36299:case 36307:return lT;case 35680:case 36300:case 36308:case 36293:return cT;case 36289:case 36303:case 36311:case 36292:return uT}}class dT{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=j1(t.type)}}class fT{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hT(t.type)}}class pT{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let a=0,c=s.length;a!==c;++a){const u=s[a];u.setValue(e,t[u.id],i)}}}const qh=/(\w+)(\])?(\[|\.)?/g;function Yg(o,e){o.seq.push(e),o.map[e.id]=e}function mT(o,e,t){const i=o.name,s=i.length;for(qh.lastIndex=0;;){const a=qh.exec(i),c=qh.lastIndex;let u=a[1];const d=a[2]==="]",f=a[3];if(d&&(u=u|0),f===void 0||f==="["&&c+2===s){Yg(t,f===void 0?new dT(u,o,e):new fT(u,o,e));break}else{let g=t.map[u];g===void 0&&(g=new pT(u),Yg(t,g)),t=g}}}class Ac{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const a=e.getActiveUniform(t,s),c=e.getUniformLocation(t,a.name);mT(a,c,this)}}setValue(e,t,i,s){const a=this.map[t];a!==void 0&&a.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let a=0,c=t.length;a!==c;++a){const u=t[a],d=i[u.id];d.needsUpdate!==!1&&u.setValue(e,d.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,a=e.length;s!==a;++s){const c=e[s];c.id in t&&i.push(c)}return i}}function Kg(o,e,t){const i=o.createShader(e);return o.shaderSource(i,t),o.compileShader(i),i}const gT=37297;let _T=0;function vT(o,e){const t=o.split(`
`),i=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let c=s;c<a;c++){const u=c+1;i.push(`${u===e?">":" "} ${u}: ${t[c]}`)}return i.join(`
`)}const $g=new yt;function xT(o){Ct._getMatrix($g,Ct.workingColorSpace,o);const e=`mat3( ${$g.elements.map(t=>t.toFixed(4))} )`;switch(Ct.getTransfer(o)){case Nc:return[e,"LinearTransferOETF"];case Ht:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function Zg(o,e,t){const i=o.getShaderParameter(e,o.COMPILE_STATUS),s=o.getShaderInfoLog(e).trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const c=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+vT(o.getShaderSource(e),c)}else return s}function yT(o,e){const t=xT(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ST(o,e){let t;switch(e){case Sy:t="Linear";break;case My:t="Reinhard";break;case Ey:t="Cineon";break;case Ty:t="ACESFilmic";break;case Ay:t="AgX";break;case O_:t="Neutral";break;case wy:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+o+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const cc=new X;function MT(){Ct.getLuminanceCoefficients(cc);const o=cc.x.toFixed(4),e=cc.y.toFixed(4),t=cc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ET(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ta).join(`
`)}function TT(o){const e=[];for(const t in o){const i=o[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function wT(o,e){const t={},i=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const a=o.getActiveAttrib(e,s),c=a.name;let u=1;a.type===o.FLOAT_MAT2&&(u=2),a.type===o.FLOAT_MAT3&&(u=3),a.type===o.FLOAT_MAT4&&(u=4),t[c]={type:a.type,location:o.getAttribLocation(e,c),locationSize:u}}return t}function Ta(o){return o!==""}function Qg(o,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Jg(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const AT=/^[ \t]*#include +<([\w\d./]+)>/gm;function jd(o){return o.replace(AT,RT)}const bT=new Map;function RT(o,e){let t=Et[e];if(t===void 0){const i=bT.get(e);if(i!==void 0)t=Et[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return jd(t)}const CT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function e_(o){return o.replace(CT,PT)}function PT(o,e,t,i){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function t_(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function LT(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===U_?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===k_?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===or&&(e="SHADOWMAP_TYPE_VSM"),e}function IT(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case vo:case xo:e="ENVMAP_TYPE_CUBE";break;case Dc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function DT(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case xo:e="ENVMAP_MODE_REFRACTION";break}return e}function NT(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case F_:e="ENVMAP_BLENDING_MULTIPLY";break;case xy:e="ENVMAP_BLENDING_MIX";break;case yy:e="ENVMAP_BLENDING_ADD";break}return e}function UT(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function kT(o,e,t,i){const s=o.getContext(),a=t.defines;let c=t.vertexShader,u=t.fragmentShader;const d=LT(t),f=IT(t),p=DT(t),g=NT(t),_=UT(t),y=ET(t),M=TT(a),E=s.createProgram();let S,x,L=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(Ta).join(`
`),S.length>0&&(S+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(Ta).join(`
`),x.length>0&&(x+=`
`)):(S=[t_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ta).join(`
`),x=[t_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.envMap?"#define "+p:"",t.envMap?"#define "+g:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xr?"#define TONE_MAPPING":"",t.toneMapping!==Xr?Et.tonemapping_pars_fragment:"",t.toneMapping!==Xr?ST("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Et.colorspace_pars_fragment,yT("linearToOutputTexel",t.outputColorSpace),MT(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ta).join(`
`)),c=jd(c),c=Qg(c,t),c=Jg(c,t),u=jd(u),u=Qg(u,t),u=Jg(u,t),c=e_(c),u=e_(u),t.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,S=[y,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,x=["#define varying in",t.glslVersion===pg?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===pg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const I=L+S+c,b=L+x+u,Y=Kg(s,s.VERTEX_SHADER,I),B=Kg(s,s.FRAGMENT_SHADER,b);s.attachShader(E,Y),s.attachShader(E,B),t.index0AttributeName!==void 0?s.bindAttribLocation(E,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(E,0,"position"),s.linkProgram(E);function D(F){if(o.debug.checkShaderErrors){const oe=s.getProgramInfoLog(E).trim(),ne=s.getShaderInfoLog(Y).trim(),fe=s.getShaderInfoLog(B).trim();let pe=!0,ie=!0;if(s.getProgramParameter(E,s.LINK_STATUS)===!1)if(pe=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(s,E,Y,B);else{const he=Zg(s,Y,"vertex"),H=Zg(s,B,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(E,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+oe+`
`+he+`
`+H)}else oe!==""?console.warn("THREE.WebGLProgram: Program Info Log:",oe):(ne===""||fe==="")&&(ie=!1);ie&&(F.diagnostics={runnable:pe,programLog:oe,vertexShader:{log:ne,prefix:S},fragmentShader:{log:fe,prefix:x}})}s.deleteShader(Y),s.deleteShader(B),O=new Ac(s,E),R=wT(s,E)}let O;this.getUniforms=function(){return O===void 0&&D(this),O};let R;this.getAttributes=function(){return R===void 0&&D(this),R};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(E,gT)),A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(E),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_T++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=Y,this.fragmentShader=B,this}let FT=0;class OT{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),a=this._getShaderStage(i),c=this._getShaderCacheForMaterial(e);return c.has(s)===!1&&(c.add(s),s.usedTimes++),c.has(a)===!1&&(c.add(a),a.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new BT(e),t.set(e,i)),i}}class BT{constructor(e){this.id=FT++,this.code=e,this.usedTimes=0}}function zT(o,e,t,i,s,a,c){const u=new rv,d=new OT,f=new Set,p=[],g=s.logarithmicDepthBuffer,_=s.vertexTextures;let y=s.precision;const M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(R){return f.add(R),R===0?"uv":`uv${R}`}function S(R,A,F,oe,ne){const fe=oe.fog,pe=ne.geometry,ie=R.isMeshStandardMaterial?oe.environment:null,he=(R.isMeshStandardMaterial?t:e).get(R.envMap||ie),H=he&&he.mapping===Dc?he.image.height:null,ue=M[R.type];R.precision!==null&&(y=s.getMaxPrecision(R.precision),y!==R.precision&&console.warn("THREE.WebGLProgram.getParameters:",R.precision,"not supported, using",y,"instead."));const re=pe.morphAttributes.position||pe.morphAttributes.normal||pe.morphAttributes.color,k=re!==void 0?re.length:0;let ee=0;pe.morphAttributes.position!==void 0&&(ee=1),pe.morphAttributes.normal!==void 0&&(ee=2),pe.morphAttributes.color!==void 0&&(ee=3);let Pe,J,me,Z;if(ue){const Ge=Oi[ue];Pe=Ge.vertexShader,J=Ge.fragmentShader}else Pe=R.vertexShader,J=R.fragmentShader,d.update(R),me=d.getVertexShaderID(R),Z=d.getFragmentShaderID(R);const de=o.getRenderTarget(),Te=o.state.buffers.depth.getReversed(),Ue=ne.isInstancedMesh===!0,$e=ne.isBatchedMesh===!0,Mt=!!R.map,xt=!!R.matcap,Nt=!!he,W=!!R.aoMap,De=!!R.lightMap,xe=!!R.bumpMap,ze=!!R.normalMap,Ie=!!R.displacementMap,it=!!R.emissiveMap,Ee=!!R.metalnessMap,N=!!R.roughnessMap,w=R.anisotropy>0,Q=R.clearcoat>0,_e=R.dispersion>0,ye=R.iridescence>0,ge=R.sheen>0,Xe=R.transmission>0,Le=w&&!!R.anisotropyMap,Be=Q&&!!R.clearcoatMap,gt=Q&&!!R.clearcoatNormalMap,Ae=Q&&!!R.clearcoatRoughnessMap,We=ye&&!!R.iridescenceMap,rt=ye&&!!R.iridescenceThicknessMap,tt=ge&&!!R.sheenColorMap,Ve=ge&&!!R.sheenRoughnessMap,_t=!!R.specularMap,at=!!R.specularColorMap,Lt=!!R.specularIntensityMap,j=Xe&&!!R.transmissionMap,Ne=Xe&&!!R.thicknessMap,ce=!!R.gradientMap,ve=!!R.alphaMap,Fe=R.alphaTest>0,ke=!!R.alphaHash,lt=!!R.extensions;let zt=Xr;R.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(zt=o.toneMapping);const V={shaderID:ue,shaderType:R.type,shaderName:R.name,vertexShader:Pe,fragmentShader:J,defines:R.defines,customVertexShaderID:me,customFragmentShaderID:Z,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:y,batching:$e,batchingColor:$e&&ne._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&ne.instanceColor!==null,instancingMorph:Ue&&ne.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:de===null?o.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:kn,alphaToCoverage:!!R.alphaToCoverage,map:Mt,matcap:xt,envMap:Nt,envMapMode:Nt&&he.mapping,envMapCubeUVHeight:H,aoMap:W,lightMap:De,bumpMap:xe,normalMap:ze,displacementMap:_&&Ie,emissiveMap:it,normalMapObjectSpace:ze&&R.normalMapType===Dy,normalMapTangentSpace:ze&&R.normalMapType===J_,metalnessMap:Ee,roughnessMap:N,anisotropy:w,anisotropyMap:Le,clearcoat:Q,clearcoatMap:Be,clearcoatNormalMap:gt,clearcoatRoughnessMap:Ae,dispersion:_e,iridescence:ye,iridescenceMap:We,iridescenceThicknessMap:rt,sheen:ge,sheenColorMap:tt,sheenRoughnessMap:Ve,specularMap:_t,specularColorMap:at,specularIntensityMap:Lt,transmission:Xe,transmissionMap:j,thicknessMap:Ne,gradientMap:ce,opaque:R.transparent===!1&&R.blending===fo&&R.alphaToCoverage===!1,alphaMap:ve,alphaTest:Fe,alphaHash:ke,combine:R.combine,mapUv:Mt&&E(R.map.channel),aoMapUv:W&&E(R.aoMap.channel),lightMapUv:De&&E(R.lightMap.channel),bumpMapUv:xe&&E(R.bumpMap.channel),normalMapUv:ze&&E(R.normalMap.channel),displacementMapUv:Ie&&E(R.displacementMap.channel),emissiveMapUv:it&&E(R.emissiveMap.channel),metalnessMapUv:Ee&&E(R.metalnessMap.channel),roughnessMapUv:N&&E(R.roughnessMap.channel),anisotropyMapUv:Le&&E(R.anisotropyMap.channel),clearcoatMapUv:Be&&E(R.clearcoatMap.channel),clearcoatNormalMapUv:gt&&E(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&E(R.clearcoatRoughnessMap.channel),iridescenceMapUv:We&&E(R.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&E(R.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&E(R.sheenColorMap.channel),sheenRoughnessMapUv:Ve&&E(R.sheenRoughnessMap.channel),specularMapUv:_t&&E(R.specularMap.channel),specularColorMapUv:at&&E(R.specularColorMap.channel),specularIntensityMapUv:Lt&&E(R.specularIntensityMap.channel),transmissionMapUv:j&&E(R.transmissionMap.channel),thicknessMapUv:Ne&&E(R.thicknessMap.channel),alphaMapUv:ve&&E(R.alphaMap.channel),vertexTangents:!!pe.attributes.tangent&&(ze||w),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!pe.attributes.color&&pe.attributes.color.itemSize===4,pointsUvs:ne.isPoints===!0&&!!pe.attributes.uv&&(Mt||ve),fog:!!fe,useFog:R.fog===!0,fogExp2:!!fe&&fe.isFogExp2,flatShading:R.flatShading===!0,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:g,reverseDepthBuffer:Te,skinning:ne.isSkinnedMesh===!0,morphTargets:pe.morphAttributes.position!==void 0,morphNormals:pe.morphAttributes.normal!==void 0,morphColors:pe.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:ee,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:R.dithering,shadowMapEnabled:o.shadowMap.enabled&&F.length>0,shadowMapType:o.shadowMap.type,toneMapping:zt,decodeVideoTexture:Mt&&R.map.isVideoTexture===!0&&Ct.getTransfer(R.map.colorSpace)===Ht,decodeVideoTextureEmissive:it&&R.emissiveMap.isVideoTexture===!0&&Ct.getTransfer(R.emissiveMap.colorSpace)===Ht,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===Ti,flipSided:R.side===Dn,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:lt&&R.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(lt&&R.extensions.multiDraw===!0||$e)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return V.vertexUv1s=f.has(1),V.vertexUv2s=f.has(2),V.vertexUv3s=f.has(3),f.clear(),V}function x(R){const A=[];if(R.shaderID?A.push(R.shaderID):(A.push(R.customVertexShaderID),A.push(R.customFragmentShaderID)),R.defines!==void 0)for(const F in R.defines)A.push(F),A.push(R.defines[F]);return R.isRawShaderMaterial===!1&&(L(A,R),I(A,R),A.push(o.outputColorSpace)),A.push(R.customProgramCacheKey),A.join()}function L(R,A){R.push(A.precision),R.push(A.outputColorSpace),R.push(A.envMapMode),R.push(A.envMapCubeUVHeight),R.push(A.mapUv),R.push(A.alphaMapUv),R.push(A.lightMapUv),R.push(A.aoMapUv),R.push(A.bumpMapUv),R.push(A.normalMapUv),R.push(A.displacementMapUv),R.push(A.emissiveMapUv),R.push(A.metalnessMapUv),R.push(A.roughnessMapUv),R.push(A.anisotropyMapUv),R.push(A.clearcoatMapUv),R.push(A.clearcoatNormalMapUv),R.push(A.clearcoatRoughnessMapUv),R.push(A.iridescenceMapUv),R.push(A.iridescenceThicknessMapUv),R.push(A.sheenColorMapUv),R.push(A.sheenRoughnessMapUv),R.push(A.specularMapUv),R.push(A.specularColorMapUv),R.push(A.specularIntensityMapUv),R.push(A.transmissionMapUv),R.push(A.thicknessMapUv),R.push(A.combine),R.push(A.fogExp2),R.push(A.sizeAttenuation),R.push(A.morphTargetsCount),R.push(A.morphAttributeCount),R.push(A.numDirLights),R.push(A.numPointLights),R.push(A.numSpotLights),R.push(A.numSpotLightMaps),R.push(A.numHemiLights),R.push(A.numRectAreaLights),R.push(A.numDirLightShadows),R.push(A.numPointLightShadows),R.push(A.numSpotLightShadows),R.push(A.numSpotLightShadowsWithMaps),R.push(A.numLightProbes),R.push(A.shadowMapType),R.push(A.toneMapping),R.push(A.numClippingPlanes),R.push(A.numClipIntersection),R.push(A.depthPacking)}function I(R,A){u.disableAll(),A.supportsVertexTextures&&u.enable(0),A.instancing&&u.enable(1),A.instancingColor&&u.enable(2),A.instancingMorph&&u.enable(3),A.matcap&&u.enable(4),A.envMap&&u.enable(5),A.normalMapObjectSpace&&u.enable(6),A.normalMapTangentSpace&&u.enable(7),A.clearcoat&&u.enable(8),A.iridescence&&u.enable(9),A.alphaTest&&u.enable(10),A.vertexColors&&u.enable(11),A.vertexAlphas&&u.enable(12),A.vertexUv1s&&u.enable(13),A.vertexUv2s&&u.enable(14),A.vertexUv3s&&u.enable(15),A.vertexTangents&&u.enable(16),A.anisotropy&&u.enable(17),A.alphaHash&&u.enable(18),A.batching&&u.enable(19),A.dispersion&&u.enable(20),A.batchingColor&&u.enable(21),R.push(u.mask),u.disableAll(),A.fog&&u.enable(0),A.useFog&&u.enable(1),A.flatShading&&u.enable(2),A.logarithmicDepthBuffer&&u.enable(3),A.reverseDepthBuffer&&u.enable(4),A.skinning&&u.enable(5),A.morphTargets&&u.enable(6),A.morphNormals&&u.enable(7),A.morphColors&&u.enable(8),A.premultipliedAlpha&&u.enable(9),A.shadowMapEnabled&&u.enable(10),A.doubleSided&&u.enable(11),A.flipSided&&u.enable(12),A.useDepthPacking&&u.enable(13),A.dithering&&u.enable(14),A.transmission&&u.enable(15),A.sheen&&u.enable(16),A.opaque&&u.enable(17),A.pointsUvs&&u.enable(18),A.decodeVideoTexture&&u.enable(19),A.decodeVideoTextureEmissive&&u.enable(20),A.alphaToCoverage&&u.enable(21),R.push(u.mask)}function b(R){const A=M[R.type];let F;if(A){const oe=Oi[A];F=ES.clone(oe.uniforms)}else F=R.uniforms;return F}function Y(R,A){let F;for(let oe=0,ne=p.length;oe<ne;oe++){const fe=p[oe];if(fe.cacheKey===A){F=fe,++F.usedTimes;break}}return F===void 0&&(F=new kT(o,A,R,a),p.push(F)),F}function B(R){if(--R.usedTimes===0){const A=p.indexOf(R);p[A]=p[p.length-1],p.pop(),R.destroy()}}function D(R){d.remove(R)}function O(){d.dispose()}return{getParameters:S,getProgramCacheKey:x,getUniforms:b,acquireProgram:Y,releaseProgram:B,releaseShaderCache:D,programs:p,dispose:O}}function HT(){let o=new WeakMap;function e(c){return o.has(c)}function t(c){let u=o.get(c);return u===void 0&&(u={},o.set(c,u)),u}function i(c){o.delete(c)}function s(c,u,d){o.get(c)[u]=d}function a(){o=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:a}}function VT(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function n_(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function i_(){const o=[];let e=0;const t=[],i=[],s=[];function a(){e=0,t.length=0,i.length=0,s.length=0}function c(g,_,y,M,E,S){let x=o[e];return x===void 0?(x={id:g.id,object:g,geometry:_,material:y,groupOrder:M,renderOrder:g.renderOrder,z:E,group:S},o[e]=x):(x.id=g.id,x.object=g,x.geometry=_,x.material=y,x.groupOrder=M,x.renderOrder=g.renderOrder,x.z=E,x.group=S),e++,x}function u(g,_,y,M,E,S){const x=c(g,_,y,M,E,S);y.transmission>0?i.push(x):y.transparent===!0?s.push(x):t.push(x)}function d(g,_,y,M,E,S){const x=c(g,_,y,M,E,S);y.transmission>0?i.unshift(x):y.transparent===!0?s.unshift(x):t.unshift(x)}function f(g,_){t.length>1&&t.sort(g||VT),i.length>1&&i.sort(_||n_),s.length>1&&s.sort(_||n_)}function p(){for(let g=e,_=o.length;g<_;g++){const y=o[g];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:t,transmissive:i,transparent:s,init:a,push:u,unshift:d,finish:p,sort:f}}function GT(){let o=new WeakMap;function e(i,s){const a=o.get(i);let c;return a===void 0?(c=new i_,o.set(i,[c])):s>=a.length?(c=new i_,a.push(c)):c=a[s],c}function t(){o=new WeakMap}return{get:e,dispose:t}}function WT(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new X,color:new ht};break;case"SpotLight":t={position:new X,direction:new X,color:new ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new ht,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new ht,groundColor:new ht};break;case"RectAreaLight":t={color:new ht,position:new X,halfWidth:new X,halfHeight:new X};break}return o[e.id]=t,t}}}function jT(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=t,t}}}let XT=0;function qT(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function YT(o){const e=new WT,t=jT(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)i.probe.push(new X);const s=new X,a=new St,c=new St;function u(f){let p=0,g=0,_=0;for(let R=0;R<9;R++)i.probe[R].set(0,0,0);let y=0,M=0,E=0,S=0,x=0,L=0,I=0,b=0,Y=0,B=0,D=0;f.sort(qT);for(let R=0,A=f.length;R<A;R++){const F=f[R],oe=F.color,ne=F.intensity,fe=F.distance,pe=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)p+=oe.r*ne,g+=oe.g*ne,_+=oe.b*ne;else if(F.isLightProbe){for(let ie=0;ie<9;ie++)i.probe[ie].addScaledVector(F.sh.coefficients[ie],ne);D++}else if(F.isDirectionalLight){const ie=e.get(F);if(ie.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const he=F.shadow,H=t.get(F);H.shadowIntensity=he.intensity,H.shadowBias=he.bias,H.shadowNormalBias=he.normalBias,H.shadowRadius=he.radius,H.shadowMapSize=he.mapSize,i.directionalShadow[y]=H,i.directionalShadowMap[y]=pe,i.directionalShadowMatrix[y]=F.shadow.matrix,L++}i.directional[y]=ie,y++}else if(F.isSpotLight){const ie=e.get(F);ie.position.setFromMatrixPosition(F.matrixWorld),ie.color.copy(oe).multiplyScalar(ne),ie.distance=fe,ie.coneCos=Math.cos(F.angle),ie.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),ie.decay=F.decay,i.spot[E]=ie;const he=F.shadow;if(F.map&&(i.spotLightMap[Y]=F.map,Y++,he.updateMatrices(F),F.castShadow&&B++),i.spotLightMatrix[E]=he.matrix,F.castShadow){const H=t.get(F);H.shadowIntensity=he.intensity,H.shadowBias=he.bias,H.shadowNormalBias=he.normalBias,H.shadowRadius=he.radius,H.shadowMapSize=he.mapSize,i.spotShadow[E]=H,i.spotShadowMap[E]=pe,b++}E++}else if(F.isRectAreaLight){const ie=e.get(F);ie.color.copy(oe).multiplyScalar(ne),ie.halfWidth.set(F.width*.5,0,0),ie.halfHeight.set(0,F.height*.5,0),i.rectArea[S]=ie,S++}else if(F.isPointLight){const ie=e.get(F);if(ie.color.copy(F.color).multiplyScalar(F.intensity),ie.distance=F.distance,ie.decay=F.decay,F.castShadow){const he=F.shadow,H=t.get(F);H.shadowIntensity=he.intensity,H.shadowBias=he.bias,H.shadowNormalBias=he.normalBias,H.shadowRadius=he.radius,H.shadowMapSize=he.mapSize,H.shadowCameraNear=he.camera.near,H.shadowCameraFar=he.camera.far,i.pointShadow[M]=H,i.pointShadowMap[M]=pe,i.pointShadowMatrix[M]=F.shadow.matrix,I++}i.point[M]=ie,M++}else if(F.isHemisphereLight){const ie=e.get(F);ie.skyColor.copy(F.color).multiplyScalar(ne),ie.groundColor.copy(F.groundColor).multiplyScalar(ne),i.hemi[x]=ie,x++}}S>0&&(o.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Oe.LTC_FLOAT_1,i.rectAreaLTC2=Oe.LTC_FLOAT_2):(i.rectAreaLTC1=Oe.LTC_HALF_1,i.rectAreaLTC2=Oe.LTC_HALF_2)),i.ambient[0]=p,i.ambient[1]=g,i.ambient[2]=_;const O=i.hash;(O.directionalLength!==y||O.pointLength!==M||O.spotLength!==E||O.rectAreaLength!==S||O.hemiLength!==x||O.numDirectionalShadows!==L||O.numPointShadows!==I||O.numSpotShadows!==b||O.numSpotMaps!==Y||O.numLightProbes!==D)&&(i.directional.length=y,i.spot.length=E,i.rectArea.length=S,i.point.length=M,i.hemi.length=x,i.directionalShadow.length=L,i.directionalShadowMap.length=L,i.pointShadow.length=I,i.pointShadowMap.length=I,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=L,i.pointShadowMatrix.length=I,i.spotLightMatrix.length=b+Y-B,i.spotLightMap.length=Y,i.numSpotLightShadowsWithMaps=B,i.numLightProbes=D,O.directionalLength=y,O.pointLength=M,O.spotLength=E,O.rectAreaLength=S,O.hemiLength=x,O.numDirectionalShadows=L,O.numPointShadows=I,O.numSpotShadows=b,O.numSpotMaps=Y,O.numLightProbes=D,i.version=XT++)}function d(f,p){let g=0,_=0,y=0,M=0,E=0;const S=p.matrixWorldInverse;for(let x=0,L=f.length;x<L;x++){const I=f[x];if(I.isDirectionalLight){const b=i.directional[g];b.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(S),g++}else if(I.isSpotLight){const b=i.spot[y];b.position.setFromMatrixPosition(I.matrixWorld),b.position.applyMatrix4(S),b.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(S),y++}else if(I.isRectAreaLight){const b=i.rectArea[M];b.position.setFromMatrixPosition(I.matrixWorld),b.position.applyMatrix4(S),c.identity(),a.copy(I.matrixWorld),a.premultiply(S),c.extractRotation(a),b.halfWidth.set(I.width*.5,0,0),b.halfHeight.set(0,I.height*.5,0),b.halfWidth.applyMatrix4(c),b.halfHeight.applyMatrix4(c),M++}else if(I.isPointLight){const b=i.point[_];b.position.setFromMatrixPosition(I.matrixWorld),b.position.applyMatrix4(S),_++}else if(I.isHemisphereLight){const b=i.hemi[E];b.direction.setFromMatrixPosition(I.matrixWorld),b.direction.transformDirection(S),E++}}}return{setup:u,setupView:d,state:i}}function r_(o){const e=new YT(o),t=[],i=[];function s(p){f.camera=p,t.length=0,i.length=0}function a(p){t.push(p)}function c(p){i.push(p)}function u(){e.setup(t)}function d(p){e.setupView(t,p)}const f={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:f,setupLights:u,setupLightsView:d,pushLight:a,pushShadow:c}}function KT(o){let e=new WeakMap;function t(s,a=0){const c=e.get(s);let u;return c===void 0?(u=new r_(o),e.set(s,[u])):a>=c.length?(u=new r_(o),c.push(u)):u=c[a],u}function i(){e=new WeakMap}return{get:t,dispose:i}}class $T extends Ci{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ly,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ZT extends Ci{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const QT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,JT=`uniform sampler2D shadow_pass;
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
}`;function ew(o,e,t){let i=new df;const s=new ft,a=new ft,c=new kt,u=new $T({depthPacking:Iy}),d=new ZT,f={},p=t.maxTextureSize,g={[dr]:Dn,[Dn]:dr,[Ti]:Ti},_=new qr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:QT,fragmentShader:JT}),y=_.clone();y.defines.HORIZONTAL_PASS=1;const M=new Li;M.setAttribute("position",new Un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const E=new Vt(M,_),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=U_;let x=this.type;this.render=function(B,D,O){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||B.length===0)return;const R=o.getRenderTarget(),A=o.getActiveCubeFace(),F=o.getActiveMipmapLevel(),oe=o.state;oe.setBlending(jr),oe.buffers.color.setClear(1,1,1,1),oe.buffers.depth.setTest(!0),oe.setScissorTest(!1);const ne=x!==or&&this.type===or,fe=x===or&&this.type!==or;for(let pe=0,ie=B.length;pe<ie;pe++){const he=B[pe],H=he.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",he,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const ue=H.getFrameExtents();if(s.multiply(ue),a.copy(H.mapSize),(s.x>p||s.y>p)&&(s.x>p&&(a.x=Math.floor(p/ue.x),s.x=a.x*ue.x,H.mapSize.x=a.x),s.y>p&&(a.y=Math.floor(p/ue.y),s.y=a.y*ue.y,H.mapSize.y=a.y)),H.map===null||ne===!0||fe===!0){const k=this.type!==or?{minFilter:Nn,magFilter:Nn}:{};H.map!==null&&H.map.dispose(),H.map=new Ss(s.x,s.y,k),H.map.texture.name=he.name+".shadowMap",H.camera.updateProjectionMatrix()}o.setRenderTarget(H.map),o.clear();const re=H.getViewportCount();for(let k=0;k<re;k++){const ee=H.getViewport(k);c.set(a.x*ee.x,a.y*ee.y,a.x*ee.z,a.y*ee.w),oe.viewport(c),H.updateMatrices(he,k),i=H.getFrustum(),b(D,O,H.camera,he,this.type)}H.isPointLightShadow!==!0&&this.type===or&&L(H,O),H.needsUpdate=!1}x=this.type,S.needsUpdate=!1,o.setRenderTarget(R,A,F)};function L(B,D){const O=e.update(E);_.defines.VSM_SAMPLES!==B.blurSamples&&(_.defines.VSM_SAMPLES=B.blurSamples,y.defines.VSM_SAMPLES=B.blurSamples,_.needsUpdate=!0,y.needsUpdate=!0),B.mapPass===null&&(B.mapPass=new Ss(s.x,s.y)),_.uniforms.shadow_pass.value=B.map.texture,_.uniforms.resolution.value=B.mapSize,_.uniforms.radius.value=B.radius,o.setRenderTarget(B.mapPass),o.clear(),o.renderBufferDirect(D,null,O,_,E,null),y.uniforms.shadow_pass.value=B.mapPass.texture,y.uniforms.resolution.value=B.mapSize,y.uniforms.radius.value=B.radius,o.setRenderTarget(B.map),o.clear(),o.renderBufferDirect(D,null,O,y,E,null)}function I(B,D,O,R){let A=null;const F=O.isPointLight===!0?B.customDistanceMaterial:B.customDepthMaterial;if(F!==void 0)A=F;else if(A=O.isPointLight===!0?d:u,o.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0){const oe=A.uuid,ne=D.uuid;let fe=f[oe];fe===void 0&&(fe={},f[oe]=fe);let pe=fe[ne];pe===void 0&&(pe=A.clone(),fe[ne]=pe,D.addEventListener("dispose",Y)),A=pe}if(A.visible=D.visible,A.wireframe=D.wireframe,R===or?A.side=D.shadowSide!==null?D.shadowSide:D.side:A.side=D.shadowSide!==null?D.shadowSide:g[D.side],A.alphaMap=D.alphaMap,A.alphaTest=D.alphaTest,A.map=D.map,A.clipShadows=D.clipShadows,A.clippingPlanes=D.clippingPlanes,A.clipIntersection=D.clipIntersection,A.displacementMap=D.displacementMap,A.displacementScale=D.displacementScale,A.displacementBias=D.displacementBias,A.wireframeLinewidth=D.wireframeLinewidth,A.linewidth=D.linewidth,O.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const oe=o.properties.get(A);oe.light=O}return A}function b(B,D,O,R,A){if(B.visible===!1)return;if(B.layers.test(D.layers)&&(B.isMesh||B.isLine||B.isPoints)&&(B.castShadow||B.receiveShadow&&A===or)&&(!B.frustumCulled||i.intersectsObject(B))){B.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,B.matrixWorld);const ne=e.update(B),fe=B.material;if(Array.isArray(fe)){const pe=ne.groups;for(let ie=0,he=pe.length;ie<he;ie++){const H=pe[ie],ue=fe[H.materialIndex];if(ue&&ue.visible){const re=I(B,ue,R,A);B.onBeforeShadow(o,B,D,O,ne,re,H),o.renderBufferDirect(O,null,ne,re,B,H),B.onAfterShadow(o,B,D,O,ne,re,H)}}}else if(fe.visible){const pe=I(B,fe,R,A);B.onBeforeShadow(o,B,D,O,ne,pe,null),o.renderBufferDirect(O,null,ne,pe,B,null),B.onAfterShadow(o,B,D,O,ne,pe,null)}}const oe=B.children;for(let ne=0,fe=oe.length;ne<fe;ne++)b(oe[ne],D,O,R,A)}function Y(B){B.target.removeEventListener("dispose",Y);for(const O in f){const R=f[O],A=B.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}const tw={[ad]:ld,[cd]:dd,[ud]:fd,[_o]:hd,[ld]:ad,[dd]:cd,[fd]:ud,[hd]:_o};function nw(o,e){function t(){let j=!1;const Ne=new kt;let ce=null;const ve=new kt(0,0,0,0);return{setMask:function(Fe){ce!==Fe&&!j&&(o.colorMask(Fe,Fe,Fe,Fe),ce=Fe)},setLocked:function(Fe){j=Fe},setClear:function(Fe,ke,lt,zt,V){V===!0&&(Fe*=zt,ke*=zt,lt*=zt),Ne.set(Fe,ke,lt,zt),ve.equals(Ne)===!1&&(o.clearColor(Fe,ke,lt,zt),ve.copy(Ne))},reset:function(){j=!1,ce=null,ve.set(-1,0,0,0)}}}function i(){let j=!1,Ne=!1,ce=null,ve=null,Fe=null;return{setReversed:function(ke){if(Ne!==ke){const lt=e.get("EXT_clip_control");Ne?lt.clipControlEXT(lt.LOWER_LEFT_EXT,lt.ZERO_TO_ONE_EXT):lt.clipControlEXT(lt.LOWER_LEFT_EXT,lt.NEGATIVE_ONE_TO_ONE_EXT);const zt=Fe;Fe=null,this.setClear(zt)}Ne=ke},getReversed:function(){return Ne},setTest:function(ke){ke?de(o.DEPTH_TEST):Te(o.DEPTH_TEST)},setMask:function(ke){ce!==ke&&!j&&(o.depthMask(ke),ce=ke)},setFunc:function(ke){if(Ne&&(ke=tw[ke]),ve!==ke){switch(ke){case ad:o.depthFunc(o.NEVER);break;case ld:o.depthFunc(o.ALWAYS);break;case cd:o.depthFunc(o.LESS);break;case _o:o.depthFunc(o.LEQUAL);break;case ud:o.depthFunc(o.EQUAL);break;case hd:o.depthFunc(o.GEQUAL);break;case dd:o.depthFunc(o.GREATER);break;case fd:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}ve=ke}},setLocked:function(ke){j=ke},setClear:function(ke){Fe!==ke&&(Ne&&(ke=1-ke),o.clearDepth(ke),Fe=ke)},reset:function(){j=!1,ce=null,ve=null,Fe=null,Ne=!1}}}function s(){let j=!1,Ne=null,ce=null,ve=null,Fe=null,ke=null,lt=null,zt=null,V=null;return{setTest:function(Ge){j||(Ge?de(o.STENCIL_TEST):Te(o.STENCIL_TEST))},setMask:function(Ge){Ne!==Ge&&!j&&(o.stencilMask(Ge),Ne=Ge)},setFunc:function(Ge,Tt,mt){(ce!==Ge||ve!==Tt||Fe!==mt)&&(o.stencilFunc(Ge,Tt,mt),ce=Ge,ve=Tt,Fe=mt)},setOp:function(Ge,Tt,mt){(ke!==Ge||lt!==Tt||zt!==mt)&&(o.stencilOp(Ge,Tt,mt),ke=Ge,lt=Tt,zt=mt)},setLocked:function(Ge){j=Ge},setClear:function(Ge){V!==Ge&&(o.clearStencil(Ge),V=Ge)},reset:function(){j=!1,Ne=null,ce=null,ve=null,Fe=null,ke=null,lt=null,zt=null,V=null}}}const a=new t,c=new i,u=new s,d=new WeakMap,f=new WeakMap;let p={},g={},_=new WeakMap,y=[],M=null,E=!1,S=null,x=null,L=null,I=null,b=null,Y=null,B=null,D=new ht(0,0,0),O=0,R=!1,A=null,F=null,oe=null,ne=null,fe=null;const pe=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ie=!1,he=0;const H=o.getParameter(o.VERSION);H.indexOf("WebGL")!==-1?(he=parseFloat(/^WebGL (\d)/.exec(H)[1]),ie=he>=1):H.indexOf("OpenGL ES")!==-1&&(he=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),ie=he>=2);let ue=null,re={};const k=o.getParameter(o.SCISSOR_BOX),ee=o.getParameter(o.VIEWPORT),Pe=new kt().fromArray(k),J=new kt().fromArray(ee);function me(j,Ne,ce,ve){const Fe=new Uint8Array(4),ke=o.createTexture();o.bindTexture(j,ke),o.texParameteri(j,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(j,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let lt=0;lt<ce;lt++)j===o.TEXTURE_3D||j===o.TEXTURE_2D_ARRAY?o.texImage3D(Ne,0,o.RGBA,1,1,ve,0,o.RGBA,o.UNSIGNED_BYTE,Fe):o.texImage2D(Ne+lt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Fe);return ke}const Z={};Z[o.TEXTURE_2D]=me(o.TEXTURE_2D,o.TEXTURE_2D,1),Z[o.TEXTURE_CUBE_MAP]=me(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[o.TEXTURE_2D_ARRAY]=me(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),Z[o.TEXTURE_3D]=me(o.TEXTURE_3D,o.TEXTURE_3D,1,1),a.setClear(0,0,0,1),c.setClear(1),u.setClear(0),de(o.DEPTH_TEST),c.setFunc(_o),xe(!1),ze(lg),de(o.CULL_FACE),W(jr);function de(j){p[j]!==!0&&(o.enable(j),p[j]=!0)}function Te(j){p[j]!==!1&&(o.disable(j),p[j]=!1)}function Ue(j,Ne){return g[j]!==Ne?(o.bindFramebuffer(j,Ne),g[j]=Ne,j===o.DRAW_FRAMEBUFFER&&(g[o.FRAMEBUFFER]=Ne),j===o.FRAMEBUFFER&&(g[o.DRAW_FRAMEBUFFER]=Ne),!0):!1}function $e(j,Ne){let ce=y,ve=!1;if(j){ce=_.get(Ne),ce===void 0&&(ce=[],_.set(Ne,ce));const Fe=j.textures;if(ce.length!==Fe.length||ce[0]!==o.COLOR_ATTACHMENT0){for(let ke=0,lt=Fe.length;ke<lt;ke++)ce[ke]=o.COLOR_ATTACHMENT0+ke;ce.length=Fe.length,ve=!0}}else ce[0]!==o.BACK&&(ce[0]=o.BACK,ve=!0);ve&&o.drawBuffers(ce)}function Mt(j){return M!==j?(o.useProgram(j),M=j,!0):!1}const xt={[_s]:o.FUNC_ADD,[ny]:o.FUNC_SUBTRACT,[iy]:o.FUNC_REVERSE_SUBTRACT};xt[ry]=o.MIN,xt[sy]=o.MAX;const Nt={[oy]:o.ZERO,[ay]:o.ONE,[ly]:o.SRC_COLOR,[sd]:o.SRC_ALPHA,[py]:o.SRC_ALPHA_SATURATE,[dy]:o.DST_COLOR,[uy]:o.DST_ALPHA,[cy]:o.ONE_MINUS_SRC_COLOR,[od]:o.ONE_MINUS_SRC_ALPHA,[fy]:o.ONE_MINUS_DST_COLOR,[hy]:o.ONE_MINUS_DST_ALPHA,[my]:o.CONSTANT_COLOR,[gy]:o.ONE_MINUS_CONSTANT_COLOR,[_y]:o.CONSTANT_ALPHA,[vy]:o.ONE_MINUS_CONSTANT_ALPHA};function W(j,Ne,ce,ve,Fe,ke,lt,zt,V,Ge){if(j===jr){E===!0&&(Te(o.BLEND),E=!1);return}if(E===!1&&(de(o.BLEND),E=!0),j!==ty){if(j!==S||Ge!==R){if((x!==_s||b!==_s)&&(o.blendEquation(o.FUNC_ADD),x=_s,b=_s),Ge)switch(j){case fo:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case cg:o.blendFunc(o.ONE,o.ONE);break;case ug:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case hg:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case fo:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case cg:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case ug:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case hg:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}L=null,I=null,Y=null,B=null,D.set(0,0,0),O=0,S=j,R=Ge}return}Fe=Fe||Ne,ke=ke||ce,lt=lt||ve,(Ne!==x||Fe!==b)&&(o.blendEquationSeparate(xt[Ne],xt[Fe]),x=Ne,b=Fe),(ce!==L||ve!==I||ke!==Y||lt!==B)&&(o.blendFuncSeparate(Nt[ce],Nt[ve],Nt[ke],Nt[lt]),L=ce,I=ve,Y=ke,B=lt),(zt.equals(D)===!1||V!==O)&&(o.blendColor(zt.r,zt.g,zt.b,V),D.copy(zt),O=V),S=j,R=!1}function De(j,Ne){j.side===Ti?Te(o.CULL_FACE):de(o.CULL_FACE);let ce=j.side===Dn;Ne&&(ce=!ce),xe(ce),j.blending===fo&&j.transparent===!1?W(jr):W(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),c.setFunc(j.depthFunc),c.setTest(j.depthTest),c.setMask(j.depthWrite),a.setMask(j.colorWrite);const ve=j.stencilWrite;u.setTest(ve),ve&&(u.setMask(j.stencilWriteMask),u.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),u.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),it(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?de(o.SAMPLE_ALPHA_TO_COVERAGE):Te(o.SAMPLE_ALPHA_TO_COVERAGE)}function xe(j){A!==j&&(j?o.frontFace(o.CW):o.frontFace(o.CCW),A=j)}function ze(j){j!==Jx?(de(o.CULL_FACE),j!==F&&(j===lg?o.cullFace(o.BACK):j===ey?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Te(o.CULL_FACE),F=j}function Ie(j){j!==oe&&(ie&&o.lineWidth(j),oe=j)}function it(j,Ne,ce){j?(de(o.POLYGON_OFFSET_FILL),(ne!==Ne||fe!==ce)&&(o.polygonOffset(Ne,ce),ne=Ne,fe=ce)):Te(o.POLYGON_OFFSET_FILL)}function Ee(j){j?de(o.SCISSOR_TEST):Te(o.SCISSOR_TEST)}function N(j){j===void 0&&(j=o.TEXTURE0+pe-1),ue!==j&&(o.activeTexture(j),ue=j)}function w(j,Ne,ce){ce===void 0&&(ue===null?ce=o.TEXTURE0+pe-1:ce=ue);let ve=re[ce];ve===void 0&&(ve={type:void 0,texture:void 0},re[ce]=ve),(ve.type!==j||ve.texture!==Ne)&&(ue!==ce&&(o.activeTexture(ce),ue=ce),o.bindTexture(j,Ne||Z[j]),ve.type=j,ve.texture=Ne)}function Q(){const j=re[ue];j!==void 0&&j.type!==void 0&&(o.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function _e(){try{o.compressedTexImage2D.apply(o,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ye(){try{o.compressedTexImage3D.apply(o,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ge(){try{o.texSubImage2D.apply(o,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Xe(){try{o.texSubImage3D.apply(o,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Le(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Be(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function gt(){try{o.texStorage2D.apply(o,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Ae(){try{o.texStorage3D.apply(o,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function We(){try{o.texImage2D.apply(o,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function rt(){try{o.texImage3D.apply(o,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function tt(j){Pe.equals(j)===!1&&(o.scissor(j.x,j.y,j.z,j.w),Pe.copy(j))}function Ve(j){J.equals(j)===!1&&(o.viewport(j.x,j.y,j.z,j.w),J.copy(j))}function _t(j,Ne){let ce=f.get(Ne);ce===void 0&&(ce=new WeakMap,f.set(Ne,ce));let ve=ce.get(j);ve===void 0&&(ve=o.getUniformBlockIndex(Ne,j.name),ce.set(j,ve))}function at(j,Ne){const ve=f.get(Ne).get(j);d.get(Ne)!==ve&&(o.uniformBlockBinding(Ne,ve,j.__bindingPointIndex),d.set(Ne,ve))}function Lt(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),c.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),p={},ue=null,re={},g={},_=new WeakMap,y=[],M=null,E=!1,S=null,x=null,L=null,I=null,b=null,Y=null,B=null,D=new ht(0,0,0),O=0,R=!1,A=null,F=null,oe=null,ne=null,fe=null,Pe.set(0,0,o.canvas.width,o.canvas.height),J.set(0,0,o.canvas.width,o.canvas.height),a.reset(),c.reset(),u.reset()}return{buffers:{color:a,depth:c,stencil:u},enable:de,disable:Te,bindFramebuffer:Ue,drawBuffers:$e,useProgram:Mt,setBlending:W,setMaterial:De,setFlipSided:xe,setCullFace:ze,setLineWidth:Ie,setPolygonOffset:it,setScissorTest:Ee,activeTexture:N,bindTexture:w,unbindTexture:Q,compressedTexImage2D:_e,compressedTexImage3D:ye,texImage2D:We,texImage3D:rt,updateUBOMapping:_t,uniformBlockBinding:at,texStorage2D:gt,texStorage3D:Ae,texSubImage2D:ge,texSubImage3D:Xe,compressedTexSubImage2D:Le,compressedTexSubImage3D:Be,scissor:tt,viewport:Ve,reset:Lt}}function s_(o,e,t,i){const s=iw(i);switch(t){case W_:return o*e;case X_:return o*e;case q_:return o*e*2;case of:return o*e/s.components*s.byteLength;case af:return o*e/s.components*s.byteLength;case Y_:return o*e*2/s.components*s.byteLength;case lf:return o*e*2/s.components*s.byteLength;case j_:return o*e*3/s.components*s.byteLength;case ui:return o*e*4/s.components*s.byteLength;case cf:return o*e*4/s.components*s.byteLength;case Sc:case Mc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Ec:case Tc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case _d:case xd:return Math.max(o,16)*Math.max(e,8)/4;case gd:case vd:return Math.max(o,8)*Math.max(e,8)/2;case yd:case Sd:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Md:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Ed:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Td:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case wd:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case Ad:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case bd:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case Rd:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Cd:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Pd:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Ld:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Id:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Dd:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Nd:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case Ud:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case kd:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case wc:case Fd:case Od:return Math.ceil(o/4)*Math.ceil(e/4)*16;case K_:case Bd:return Math.ceil(o/4)*Math.ceil(e/4)*8;case zd:case Hd:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function iw(o){switch(o){case fr:case H_:return{byteLength:1,components:1};case Ca:case V_:case Da:return{byteLength:2,components:1};case rf:case sf:return{byteLength:2,components:4};case ys:case nf:case bi:return{byteLength:4,components:1};case G_:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}function rw(o,e,t,i,s,a,c){const u=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new ft,p=new WeakMap;let g;const _=new WeakMap;let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(N,w){return y?new OffscreenCanvas(N,w):Ia("canvas")}function E(N,w,Q){let _e=1;const ye=Ee(N);if((ye.width>Q||ye.height>Q)&&(_e=Q/Math.max(ye.width,ye.height)),_e<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const ge=Math.floor(_e*ye.width),Xe=Math.floor(_e*ye.height);g===void 0&&(g=M(ge,Xe));const Le=w?M(ge,Xe):g;return Le.width=ge,Le.height=Xe,Le.getContext("2d").drawImage(N,0,0,ge,Xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ye.width+"x"+ye.height+") to ("+ge+"x"+Xe+")."),Le}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ye.width+"x"+ye.height+")."),N;return N}function S(N){return N.generateMipmaps}function x(N){o.generateMipmap(N)}function L(N){return N.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?o.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function I(N,w,Q,_e,ye=!1){if(N!==null){if(o[N]!==void 0)return o[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let ge=w;if(w===o.RED&&(Q===o.FLOAT&&(ge=o.R32F),Q===o.HALF_FLOAT&&(ge=o.R16F),Q===o.UNSIGNED_BYTE&&(ge=o.R8)),w===o.RED_INTEGER&&(Q===o.UNSIGNED_BYTE&&(ge=o.R8UI),Q===o.UNSIGNED_SHORT&&(ge=o.R16UI),Q===o.UNSIGNED_INT&&(ge=o.R32UI),Q===o.BYTE&&(ge=o.R8I),Q===o.SHORT&&(ge=o.R16I),Q===o.INT&&(ge=o.R32I)),w===o.RG&&(Q===o.FLOAT&&(ge=o.RG32F),Q===o.HALF_FLOAT&&(ge=o.RG16F),Q===o.UNSIGNED_BYTE&&(ge=o.RG8)),w===o.RG_INTEGER&&(Q===o.UNSIGNED_BYTE&&(ge=o.RG8UI),Q===o.UNSIGNED_SHORT&&(ge=o.RG16UI),Q===o.UNSIGNED_INT&&(ge=o.RG32UI),Q===o.BYTE&&(ge=o.RG8I),Q===o.SHORT&&(ge=o.RG16I),Q===o.INT&&(ge=o.RG32I)),w===o.RGB_INTEGER&&(Q===o.UNSIGNED_BYTE&&(ge=o.RGB8UI),Q===o.UNSIGNED_SHORT&&(ge=o.RGB16UI),Q===o.UNSIGNED_INT&&(ge=o.RGB32UI),Q===o.BYTE&&(ge=o.RGB8I),Q===o.SHORT&&(ge=o.RGB16I),Q===o.INT&&(ge=o.RGB32I)),w===o.RGBA_INTEGER&&(Q===o.UNSIGNED_BYTE&&(ge=o.RGBA8UI),Q===o.UNSIGNED_SHORT&&(ge=o.RGBA16UI),Q===o.UNSIGNED_INT&&(ge=o.RGBA32UI),Q===o.BYTE&&(ge=o.RGBA8I),Q===o.SHORT&&(ge=o.RGBA16I),Q===o.INT&&(ge=o.RGBA32I)),w===o.RGB&&Q===o.UNSIGNED_INT_5_9_9_9_REV&&(ge=o.RGB9_E5),w===o.RGBA){const Xe=ye?Nc:Ct.getTransfer(_e);Q===o.FLOAT&&(ge=o.RGBA32F),Q===o.HALF_FLOAT&&(ge=o.RGBA16F),Q===o.UNSIGNED_BYTE&&(ge=Xe===Ht?o.SRGB8_ALPHA8:o.RGBA8),Q===o.UNSIGNED_SHORT_4_4_4_4&&(ge=o.RGBA4),Q===o.UNSIGNED_SHORT_5_5_5_1&&(ge=o.RGB5_A1)}return(ge===o.R16F||ge===o.R32F||ge===o.RG16F||ge===o.RG32F||ge===o.RGBA16F||ge===o.RGBA32F)&&e.get("EXT_color_buffer_float"),ge}function b(N,w){let Q;return N?w===null||w===ys||w===So?Q=o.DEPTH24_STENCIL8:w===bi?Q=o.DEPTH32F_STENCIL8:w===Ca&&(Q=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ys||w===So?Q=o.DEPTH_COMPONENT24:w===bi?Q=o.DEPTH_COMPONENT32F:w===Ca&&(Q=o.DEPTH_COMPONENT16),Q}function Y(N,w){return S(N)===!0||N.isFramebufferTexture&&N.minFilter!==Nn&&N.minFilter!==Zn?Math.log2(Math.max(w.width,w.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?w.mipmaps.length:1}function B(N){const w=N.target;w.removeEventListener("dispose",B),O(w),w.isVideoTexture&&p.delete(w)}function D(N){const w=N.target;w.removeEventListener("dispose",D),A(w)}function O(N){const w=i.get(N);if(w.__webglInit===void 0)return;const Q=N.source,_e=_.get(Q);if(_e){const ye=_e[w.__cacheKey];ye.usedTimes--,ye.usedTimes===0&&R(N),Object.keys(_e).length===0&&_.delete(Q)}i.remove(N)}function R(N){const w=i.get(N);o.deleteTexture(w.__webglTexture);const Q=N.source,_e=_.get(Q);delete _e[w.__cacheKey],c.memory.textures--}function A(N){const w=i.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),i.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let _e=0;_e<6;_e++){if(Array.isArray(w.__webglFramebuffer[_e]))for(let ye=0;ye<w.__webglFramebuffer[_e].length;ye++)o.deleteFramebuffer(w.__webglFramebuffer[_e][ye]);else o.deleteFramebuffer(w.__webglFramebuffer[_e]);w.__webglDepthbuffer&&o.deleteRenderbuffer(w.__webglDepthbuffer[_e])}else{if(Array.isArray(w.__webglFramebuffer))for(let _e=0;_e<w.__webglFramebuffer.length;_e++)o.deleteFramebuffer(w.__webglFramebuffer[_e]);else o.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&o.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&o.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let _e=0;_e<w.__webglColorRenderbuffer.length;_e++)w.__webglColorRenderbuffer[_e]&&o.deleteRenderbuffer(w.__webglColorRenderbuffer[_e]);w.__webglDepthRenderbuffer&&o.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const Q=N.textures;for(let _e=0,ye=Q.length;_e<ye;_e++){const ge=i.get(Q[_e]);ge.__webglTexture&&(o.deleteTexture(ge.__webglTexture),c.memory.textures--),i.remove(Q[_e])}i.remove(N)}let F=0;function oe(){F=0}function ne(){const N=F;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),F+=1,N}function fe(N){const w=[];return w.push(N.wrapS),w.push(N.wrapT),w.push(N.wrapR||0),w.push(N.magFilter),w.push(N.minFilter),w.push(N.anisotropy),w.push(N.internalFormat),w.push(N.format),w.push(N.type),w.push(N.generateMipmaps),w.push(N.premultiplyAlpha),w.push(N.flipY),w.push(N.unpackAlignment),w.push(N.colorSpace),w.join()}function pe(N,w){const Q=i.get(N);if(N.isVideoTexture&&Ie(N),N.isRenderTargetTexture===!1&&N.version>0&&Q.__version!==N.version){const _e=N.image;if(_e===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(_e.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(Q,N,w);return}}t.bindTexture(o.TEXTURE_2D,Q.__webglTexture,o.TEXTURE0+w)}function ie(N,w){const Q=i.get(N);if(N.version>0&&Q.__version!==N.version){J(Q,N,w);return}t.bindTexture(o.TEXTURE_2D_ARRAY,Q.__webglTexture,o.TEXTURE0+w)}function he(N,w){const Q=i.get(N);if(N.version>0&&Q.__version!==N.version){J(Q,N,w);return}t.bindTexture(o.TEXTURE_3D,Q.__webglTexture,o.TEXTURE0+w)}function H(N,w){const Q=i.get(N);if(N.version>0&&Q.__version!==N.version){me(Q,N,w);return}t.bindTexture(o.TEXTURE_CUBE_MAP,Q.__webglTexture,o.TEXTURE0+w)}const ue={[yo]:o.REPEAT,[Gr]:o.CLAMP_TO_EDGE,[bc]:o.MIRRORED_REPEAT},re={[Nn]:o.NEAREST,[z_]:o.NEAREST_MIPMAP_NEAREST,[Ma]:o.NEAREST_MIPMAP_LINEAR,[Zn]:o.LINEAR,[yc]:o.LINEAR_MIPMAP_NEAREST,[lr]:o.LINEAR_MIPMAP_LINEAR},k={[Ny]:o.NEVER,[zy]:o.ALWAYS,[Uy]:o.LESS,[ev]:o.LEQUAL,[ky]:o.EQUAL,[By]:o.GEQUAL,[Fy]:o.GREATER,[Oy]:o.NOTEQUAL};function ee(N,w){if(w.type===bi&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Zn||w.magFilter===yc||w.magFilter===Ma||w.magFilter===lr||w.minFilter===Zn||w.minFilter===yc||w.minFilter===Ma||w.minFilter===lr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(N,o.TEXTURE_WRAP_S,ue[w.wrapS]),o.texParameteri(N,o.TEXTURE_WRAP_T,ue[w.wrapT]),(N===o.TEXTURE_3D||N===o.TEXTURE_2D_ARRAY)&&o.texParameteri(N,o.TEXTURE_WRAP_R,ue[w.wrapR]),o.texParameteri(N,o.TEXTURE_MAG_FILTER,re[w.magFilter]),o.texParameteri(N,o.TEXTURE_MIN_FILTER,re[w.minFilter]),w.compareFunction&&(o.texParameteri(N,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(N,o.TEXTURE_COMPARE_FUNC,k[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Nn||w.minFilter!==Ma&&w.minFilter!==lr||w.type===bi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const Q=e.get("EXT_texture_filter_anisotropic");o.texParameterf(N,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Pe(N,w){let Q=!1;N.__webglInit===void 0&&(N.__webglInit=!0,w.addEventListener("dispose",B));const _e=w.source;let ye=_.get(_e);ye===void 0&&(ye={},_.set(_e,ye));const ge=fe(w);if(ge!==N.__cacheKey){ye[ge]===void 0&&(ye[ge]={texture:o.createTexture(),usedTimes:0},c.memory.textures++,Q=!0),ye[ge].usedTimes++;const Xe=ye[N.__cacheKey];Xe!==void 0&&(ye[N.__cacheKey].usedTimes--,Xe.usedTimes===0&&R(w)),N.__cacheKey=ge,N.__webglTexture=ye[ge].texture}return Q}function J(N,w,Q){let _e=o.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(_e=o.TEXTURE_2D_ARRAY),w.isData3DTexture&&(_e=o.TEXTURE_3D);const ye=Pe(N,w),ge=w.source;t.bindTexture(_e,N.__webglTexture,o.TEXTURE0+Q);const Xe=i.get(ge);if(ge.version!==Xe.__version||ye===!0){t.activeTexture(o.TEXTURE0+Q);const Le=Ct.getPrimaries(Ct.workingColorSpace),Be=w.colorSpace===Vr?null:Ct.getPrimaries(w.colorSpace),gt=w.colorSpace===Vr||Le===Be?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,w.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,w.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let Ae=E(w.image,!1,s.maxTextureSize);Ae=it(w,Ae);const We=a.convert(w.format,w.colorSpace),rt=a.convert(w.type);let tt=I(w.internalFormat,We,rt,w.colorSpace,w.isVideoTexture);ee(_e,w);let Ve;const _t=w.mipmaps,at=w.isVideoTexture!==!0,Lt=Xe.__version===void 0||ye===!0,j=ge.dataReady,Ne=Y(w,Ae);if(w.isDepthTexture)tt=b(w.format===Mo,w.type),Lt&&(at?t.texStorage2D(o.TEXTURE_2D,1,tt,Ae.width,Ae.height):t.texImage2D(o.TEXTURE_2D,0,tt,Ae.width,Ae.height,0,We,rt,null));else if(w.isDataTexture)if(_t.length>0){at&&Lt&&t.texStorage2D(o.TEXTURE_2D,Ne,tt,_t[0].width,_t[0].height);for(let ce=0,ve=_t.length;ce<ve;ce++)Ve=_t[ce],at?j&&t.texSubImage2D(o.TEXTURE_2D,ce,0,0,Ve.width,Ve.height,We,rt,Ve.data):t.texImage2D(o.TEXTURE_2D,ce,tt,Ve.width,Ve.height,0,We,rt,Ve.data);w.generateMipmaps=!1}else at?(Lt&&t.texStorage2D(o.TEXTURE_2D,Ne,tt,Ae.width,Ae.height),j&&t.texSubImage2D(o.TEXTURE_2D,0,0,0,Ae.width,Ae.height,We,rt,Ae.data)):t.texImage2D(o.TEXTURE_2D,0,tt,Ae.width,Ae.height,0,We,rt,Ae.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){at&&Lt&&t.texStorage3D(o.TEXTURE_2D_ARRAY,Ne,tt,_t[0].width,_t[0].height,Ae.depth);for(let ce=0,ve=_t.length;ce<ve;ce++)if(Ve=_t[ce],w.format!==ui)if(We!==null)if(at){if(j)if(w.layerUpdates.size>0){const Fe=s_(Ve.width,Ve.height,w.format,w.type);for(const ke of w.layerUpdates){const lt=Ve.data.subarray(ke*Fe/Ve.data.BYTES_PER_ELEMENT,(ke+1)*Fe/Ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ce,0,0,ke,Ve.width,Ve.height,1,We,lt)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ce,0,0,0,Ve.width,Ve.height,Ae.depth,We,Ve.data)}else t.compressedTexImage3D(o.TEXTURE_2D_ARRAY,ce,tt,Ve.width,Ve.height,Ae.depth,0,Ve.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?j&&t.texSubImage3D(o.TEXTURE_2D_ARRAY,ce,0,0,0,Ve.width,Ve.height,Ae.depth,We,rt,Ve.data):t.texImage3D(o.TEXTURE_2D_ARRAY,ce,tt,Ve.width,Ve.height,Ae.depth,0,We,rt,Ve.data)}else{at&&Lt&&t.texStorage2D(o.TEXTURE_2D,Ne,tt,_t[0].width,_t[0].height);for(let ce=0,ve=_t.length;ce<ve;ce++)Ve=_t[ce],w.format!==ui?We!==null?at?j&&t.compressedTexSubImage2D(o.TEXTURE_2D,ce,0,0,Ve.width,Ve.height,We,Ve.data):t.compressedTexImage2D(o.TEXTURE_2D,ce,tt,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?j&&t.texSubImage2D(o.TEXTURE_2D,ce,0,0,Ve.width,Ve.height,We,rt,Ve.data):t.texImage2D(o.TEXTURE_2D,ce,tt,Ve.width,Ve.height,0,We,rt,Ve.data)}else if(w.isDataArrayTexture)if(at){if(Lt&&t.texStorage3D(o.TEXTURE_2D_ARRAY,Ne,tt,Ae.width,Ae.height,Ae.depth),j)if(w.layerUpdates.size>0){const ce=s_(Ae.width,Ae.height,w.format,w.type);for(const ve of w.layerUpdates){const Fe=Ae.data.subarray(ve*ce/Ae.data.BYTES_PER_ELEMENT,(ve+1)*ce/Ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,ve,Ae.width,Ae.height,1,We,rt,Fe)}w.clearLayerUpdates()}else t.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Ae.width,Ae.height,Ae.depth,We,rt,Ae.data)}else t.texImage3D(o.TEXTURE_2D_ARRAY,0,tt,Ae.width,Ae.height,Ae.depth,0,We,rt,Ae.data);else if(w.isData3DTexture)at?(Lt&&t.texStorage3D(o.TEXTURE_3D,Ne,tt,Ae.width,Ae.height,Ae.depth),j&&t.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Ae.width,Ae.height,Ae.depth,We,rt,Ae.data)):t.texImage3D(o.TEXTURE_3D,0,tt,Ae.width,Ae.height,Ae.depth,0,We,rt,Ae.data);else if(w.isFramebufferTexture){if(Lt)if(at)t.texStorage2D(o.TEXTURE_2D,Ne,tt,Ae.width,Ae.height);else{let ce=Ae.width,ve=Ae.height;for(let Fe=0;Fe<Ne;Fe++)t.texImage2D(o.TEXTURE_2D,Fe,tt,ce,ve,0,We,rt,null),ce>>=1,ve>>=1}}else if(_t.length>0){if(at&&Lt){const ce=Ee(_t[0]);t.texStorage2D(o.TEXTURE_2D,Ne,tt,ce.width,ce.height)}for(let ce=0,ve=_t.length;ce<ve;ce++)Ve=_t[ce],at?j&&t.texSubImage2D(o.TEXTURE_2D,ce,0,0,We,rt,Ve):t.texImage2D(o.TEXTURE_2D,ce,tt,We,rt,Ve);w.generateMipmaps=!1}else if(at){if(Lt){const ce=Ee(Ae);t.texStorage2D(o.TEXTURE_2D,Ne,tt,ce.width,ce.height)}j&&t.texSubImage2D(o.TEXTURE_2D,0,0,0,We,rt,Ae)}else t.texImage2D(o.TEXTURE_2D,0,tt,We,rt,Ae);S(w)&&x(_e),Xe.__version=ge.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function me(N,w,Q){if(w.image.length!==6)return;const _e=Pe(N,w),ye=w.source;t.bindTexture(o.TEXTURE_CUBE_MAP,N.__webglTexture,o.TEXTURE0+Q);const ge=i.get(ye);if(ye.version!==ge.__version||_e===!0){t.activeTexture(o.TEXTURE0+Q);const Xe=Ct.getPrimaries(Ct.workingColorSpace),Le=w.colorSpace===Vr?null:Ct.getPrimaries(w.colorSpace),Be=w.colorSpace===Vr||Xe===Le?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,w.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,w.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);const gt=w.isCompressedTexture||w.image[0].isCompressedTexture,Ae=w.image[0]&&w.image[0].isDataTexture,We=[];for(let ve=0;ve<6;ve++)!gt&&!Ae?We[ve]=E(w.image[ve],!0,s.maxCubemapSize):We[ve]=Ae?w.image[ve].image:w.image[ve],We[ve]=it(w,We[ve]);const rt=We[0],tt=a.convert(w.format,w.colorSpace),Ve=a.convert(w.type),_t=I(w.internalFormat,tt,Ve,w.colorSpace),at=w.isVideoTexture!==!0,Lt=ge.__version===void 0||_e===!0,j=ye.dataReady;let Ne=Y(w,rt);ee(o.TEXTURE_CUBE_MAP,w);let ce;if(gt){at&&Lt&&t.texStorage2D(o.TEXTURE_CUBE_MAP,Ne,_t,rt.width,rt.height);for(let ve=0;ve<6;ve++){ce=We[ve].mipmaps;for(let Fe=0;Fe<ce.length;Fe++){const ke=ce[Fe];w.format!==ui?tt!==null?at?j&&t.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Fe,0,0,ke.width,ke.height,tt,ke.data):t.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Fe,_t,ke.width,ke.height,0,ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):at?j&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Fe,0,0,ke.width,ke.height,tt,Ve,ke.data):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Fe,_t,ke.width,ke.height,0,tt,Ve,ke.data)}}}else{if(ce=w.mipmaps,at&&Lt){ce.length>0&&Ne++;const ve=Ee(We[0]);t.texStorage2D(o.TEXTURE_CUBE_MAP,Ne,_t,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(Ae){at?j&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,We[ve].width,We[ve].height,tt,Ve,We[ve].data):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,_t,We[ve].width,We[ve].height,0,tt,Ve,We[ve].data);for(let Fe=0;Fe<ce.length;Fe++){const lt=ce[Fe].image[ve].image;at?j&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Fe+1,0,0,lt.width,lt.height,tt,Ve,lt.data):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Fe+1,_t,lt.width,lt.height,0,tt,Ve,lt.data)}}else{at?j&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,tt,Ve,We[ve]):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,_t,tt,Ve,We[ve]);for(let Fe=0;Fe<ce.length;Fe++){const ke=ce[Fe];at?j&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Fe+1,0,0,tt,Ve,ke.image[ve]):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Fe+1,_t,tt,Ve,ke.image[ve])}}}S(w)&&x(o.TEXTURE_CUBE_MAP),ge.__version=ye.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function Z(N,w,Q,_e,ye,ge){const Xe=a.convert(Q.format,Q.colorSpace),Le=a.convert(Q.type),Be=I(Q.internalFormat,Xe,Le,Q.colorSpace),gt=i.get(w),Ae=i.get(Q);if(Ae.__renderTarget=w,!gt.__hasExternalTextures){const We=Math.max(1,w.width>>ge),rt=Math.max(1,w.height>>ge);ye===o.TEXTURE_3D||ye===o.TEXTURE_2D_ARRAY?t.texImage3D(ye,ge,Be,We,rt,w.depth,0,Xe,Le,null):t.texImage2D(ye,ge,Be,We,rt,0,Xe,Le,null)}t.bindFramebuffer(o.FRAMEBUFFER,N),ze(w)?u.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,_e,ye,Ae.__webglTexture,0,xe(w)):(ye===o.TEXTURE_2D||ye>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&ye<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,_e,ye,Ae.__webglTexture,ge),t.bindFramebuffer(o.FRAMEBUFFER,null)}function de(N,w,Q){if(o.bindRenderbuffer(o.RENDERBUFFER,N),w.depthBuffer){const _e=w.depthTexture,ye=_e&&_e.isDepthTexture?_e.type:null,ge=b(w.stencilBuffer,ye),Xe=w.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Le=xe(w);ze(w)?u.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Le,ge,w.width,w.height):Q?o.renderbufferStorageMultisample(o.RENDERBUFFER,Le,ge,w.width,w.height):o.renderbufferStorage(o.RENDERBUFFER,ge,w.width,w.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Xe,o.RENDERBUFFER,N)}else{const _e=w.textures;for(let ye=0;ye<_e.length;ye++){const ge=_e[ye],Xe=a.convert(ge.format,ge.colorSpace),Le=a.convert(ge.type),Be=I(ge.internalFormat,Xe,Le,ge.colorSpace),gt=xe(w);Q&&ze(w)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,gt,Be,w.width,w.height):ze(w)?u.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,gt,Be,w.width,w.height):o.renderbufferStorage(o.RENDERBUFFER,Be,w.width,w.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Te(N,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(o.FRAMEBUFFER,N),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const _e=i.get(w.depthTexture);_e.__renderTarget=w,(!_e.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),pe(w.depthTexture,0);const ye=_e.__webglTexture,ge=xe(w);if(w.depthTexture.format===po)ze(w)?u.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,ye,0,ge):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,ye,0);else if(w.depthTexture.format===Mo)ze(w)?u.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,ye,0,ge):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,ye,0);else throw new Error("Unknown depthTexture format")}function Ue(N){const w=i.get(N),Q=N.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==N.depthTexture){const _e=N.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),_e){const ye=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,_e.removeEventListener("dispose",ye)};_e.addEventListener("dispose",ye),w.__depthDisposeCallback=ye}w.__boundDepthTexture=_e}if(N.depthTexture&&!w.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");Te(w.__webglFramebuffer,N)}else if(Q){w.__webglDepthbuffer=[];for(let _e=0;_e<6;_e++)if(t.bindFramebuffer(o.FRAMEBUFFER,w.__webglFramebuffer[_e]),w.__webglDepthbuffer[_e]===void 0)w.__webglDepthbuffer[_e]=o.createRenderbuffer(),de(w.__webglDepthbuffer[_e],N,!1);else{const ye=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ge=w.__webglDepthbuffer[_e];o.bindRenderbuffer(o.RENDERBUFFER,ge),o.framebufferRenderbuffer(o.FRAMEBUFFER,ye,o.RENDERBUFFER,ge)}}else if(t.bindFramebuffer(o.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=o.createRenderbuffer(),de(w.__webglDepthbuffer,N,!1);else{const _e=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ye=w.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,ye),o.framebufferRenderbuffer(o.FRAMEBUFFER,_e,o.RENDERBUFFER,ye)}t.bindFramebuffer(o.FRAMEBUFFER,null)}function $e(N,w,Q){const _e=i.get(N);w!==void 0&&Z(_e.__webglFramebuffer,N,N.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),Q!==void 0&&Ue(N)}function Mt(N){const w=N.texture,Q=i.get(N),_e=i.get(w);N.addEventListener("dispose",D);const ye=N.textures,ge=N.isWebGLCubeRenderTarget===!0,Xe=ye.length>1;if(Xe||(_e.__webglTexture===void 0&&(_e.__webglTexture=o.createTexture()),_e.__version=w.version,c.memory.textures++),ge){Q.__webglFramebuffer=[];for(let Le=0;Le<6;Le++)if(w.mipmaps&&w.mipmaps.length>0){Q.__webglFramebuffer[Le]=[];for(let Be=0;Be<w.mipmaps.length;Be++)Q.__webglFramebuffer[Le][Be]=o.createFramebuffer()}else Q.__webglFramebuffer[Le]=o.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){Q.__webglFramebuffer=[];for(let Le=0;Le<w.mipmaps.length;Le++)Q.__webglFramebuffer[Le]=o.createFramebuffer()}else Q.__webglFramebuffer=o.createFramebuffer();if(Xe)for(let Le=0,Be=ye.length;Le<Be;Le++){const gt=i.get(ye[Le]);gt.__webglTexture===void 0&&(gt.__webglTexture=o.createTexture(),c.memory.textures++)}if(N.samples>0&&ze(N)===!1){Q.__webglMultisampledFramebuffer=o.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(o.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let Le=0;Le<ye.length;Le++){const Be=ye[Le];Q.__webglColorRenderbuffer[Le]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,Q.__webglColorRenderbuffer[Le]);const gt=a.convert(Be.format,Be.colorSpace),Ae=a.convert(Be.type),We=I(Be.internalFormat,gt,Ae,Be.colorSpace,N.isXRRenderTarget===!0),rt=xe(N);o.renderbufferStorageMultisample(o.RENDERBUFFER,rt,We,N.width,N.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Le,o.RENDERBUFFER,Q.__webglColorRenderbuffer[Le])}o.bindRenderbuffer(o.RENDERBUFFER,null),N.depthBuffer&&(Q.__webglDepthRenderbuffer=o.createRenderbuffer(),de(Q.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(o.FRAMEBUFFER,null)}}if(ge){t.bindTexture(o.TEXTURE_CUBE_MAP,_e.__webglTexture),ee(o.TEXTURE_CUBE_MAP,w);for(let Le=0;Le<6;Le++)if(w.mipmaps&&w.mipmaps.length>0)for(let Be=0;Be<w.mipmaps.length;Be++)Z(Q.__webglFramebuffer[Le][Be],N,w,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Be);else Z(Q.__webglFramebuffer[Le],N,w,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0);S(w)&&x(o.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Xe){for(let Le=0,Be=ye.length;Le<Be;Le++){const gt=ye[Le],Ae=i.get(gt);t.bindTexture(o.TEXTURE_2D,Ae.__webglTexture),ee(o.TEXTURE_2D,gt),Z(Q.__webglFramebuffer,N,gt,o.COLOR_ATTACHMENT0+Le,o.TEXTURE_2D,0),S(gt)&&x(o.TEXTURE_2D)}t.unbindTexture()}else{let Le=o.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Le=N.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),t.bindTexture(Le,_e.__webglTexture),ee(Le,w),w.mipmaps&&w.mipmaps.length>0)for(let Be=0;Be<w.mipmaps.length;Be++)Z(Q.__webglFramebuffer[Be],N,w,o.COLOR_ATTACHMENT0,Le,Be);else Z(Q.__webglFramebuffer,N,w,o.COLOR_ATTACHMENT0,Le,0);S(w)&&x(Le),t.unbindTexture()}N.depthBuffer&&Ue(N)}function xt(N){const w=N.textures;for(let Q=0,_e=w.length;Q<_e;Q++){const ye=w[Q];if(S(ye)){const ge=L(N),Xe=i.get(ye).__webglTexture;t.bindTexture(ge,Xe),x(ge),t.unbindTexture()}}}const Nt=[],W=[];function De(N){if(N.samples>0){if(ze(N)===!1){const w=N.textures,Q=N.width,_e=N.height;let ye=o.COLOR_BUFFER_BIT;const ge=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Xe=i.get(N),Le=w.length>1;if(Le)for(let Be=0;Be<w.length;Be++)t.bindFramebuffer(o.FRAMEBUFFER,Xe.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Be,o.RENDERBUFFER,null),t.bindFramebuffer(o.FRAMEBUFFER,Xe.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Be,o.TEXTURE_2D,null,0);t.bindFramebuffer(o.READ_FRAMEBUFFER,Xe.__webglMultisampledFramebuffer),t.bindFramebuffer(o.DRAW_FRAMEBUFFER,Xe.__webglFramebuffer);for(let Be=0;Be<w.length;Be++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ye|=o.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ye|=o.STENCIL_BUFFER_BIT)),Le){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Xe.__webglColorRenderbuffer[Be]);const gt=i.get(w[Be]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,gt,0)}o.blitFramebuffer(0,0,Q,_e,0,0,Q,_e,ye,o.NEAREST),d===!0&&(Nt.length=0,W.length=0,Nt.push(o.COLOR_ATTACHMENT0+Be),N.depthBuffer&&N.resolveDepthBuffer===!1&&(Nt.push(ge),W.push(ge),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,W)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,Nt))}if(t.bindFramebuffer(o.READ_FRAMEBUFFER,null),t.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Le)for(let Be=0;Be<w.length;Be++){t.bindFramebuffer(o.FRAMEBUFFER,Xe.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Be,o.RENDERBUFFER,Xe.__webglColorRenderbuffer[Be]);const gt=i.get(w[Be]).__webglTexture;t.bindFramebuffer(o.FRAMEBUFFER,Xe.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Be,o.TEXTURE_2D,gt,0)}t.bindFramebuffer(o.DRAW_FRAMEBUFFER,Xe.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&d){const w=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[w])}}}function xe(N){return Math.min(s.maxSamples,N.samples)}function ze(N){const w=i.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ie(N){const w=c.render.frame;p.get(N)!==w&&(p.set(N,w),N.update())}function it(N,w){const Q=N.colorSpace,_e=N.format,ye=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||Q!==kn&&Q!==Vr&&(Ct.getTransfer(Q)===Ht?(_e!==ui||ye!==fr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),w}function Ee(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(f.width=N.naturalWidth||N.width,f.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(f.width=N.displayWidth,f.height=N.displayHeight):(f.width=N.width,f.height=N.height),f}this.allocateTextureUnit=ne,this.resetTextureUnits=oe,this.setTexture2D=pe,this.setTexture2DArray=ie,this.setTexture3D=he,this.setTextureCube=H,this.rebindTextures=$e,this.setupRenderTarget=Mt,this.updateRenderTargetMipmap=xt,this.updateMultisampleRenderTarget=De,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=Z,this.useMultisampledRTT=ze}function sw(o,e){function t(i,s=Vr){let a;const c=Ct.getTransfer(s);if(i===fr)return o.UNSIGNED_BYTE;if(i===rf)return o.UNSIGNED_SHORT_4_4_4_4;if(i===sf)return o.UNSIGNED_SHORT_5_5_5_1;if(i===G_)return o.UNSIGNED_INT_5_9_9_9_REV;if(i===H_)return o.BYTE;if(i===V_)return o.SHORT;if(i===Ca)return o.UNSIGNED_SHORT;if(i===nf)return o.INT;if(i===ys)return o.UNSIGNED_INT;if(i===bi)return o.FLOAT;if(i===Da)return o.HALF_FLOAT;if(i===W_)return o.ALPHA;if(i===j_)return o.RGB;if(i===ui)return o.RGBA;if(i===X_)return o.LUMINANCE;if(i===q_)return o.LUMINANCE_ALPHA;if(i===po)return o.DEPTH_COMPONENT;if(i===Mo)return o.DEPTH_STENCIL;if(i===of)return o.RED;if(i===af)return o.RED_INTEGER;if(i===Y_)return o.RG;if(i===lf)return o.RG_INTEGER;if(i===cf)return o.RGBA_INTEGER;if(i===Sc||i===Mc||i===Ec||i===Tc)if(c===Ht)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Sc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Mc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ec)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Tc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Sc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Mc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ec)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Tc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===gd||i===_d||i===vd||i===xd)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===gd)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===_d)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===vd)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===xd)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===yd||i===Sd||i===Md)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===yd||i===Sd)return c===Ht?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Md)return c===Ht?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ed||i===Td||i===wd||i===Ad||i===bd||i===Rd||i===Cd||i===Pd||i===Ld||i===Id||i===Dd||i===Nd||i===Ud||i===kd)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Ed)return c===Ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Td)return c===Ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===wd)return c===Ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ad)return c===Ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===bd)return c===Ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Rd)return c===Ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Cd)return c===Ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Pd)return c===Ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ld)return c===Ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Id)return c===Ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Dd)return c===Ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Nd)return c===Ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ud)return c===Ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===kd)return c===Ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===wc||i===Fd||i===Od)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===wc)return c===Ht?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Fd)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Od)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===K_||i===Bd||i===zd||i===Hd)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===wc)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Bd)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===zd)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Hd)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===So?o.UNSIGNED_INT_24_8:o[i]!==void 0?o[i]:null}return{convert:t}}class ow extends In{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class xs extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const aw={type:"move"};class Yh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,a=null,c=null;const u=this._targetRay,d=this._grip,f=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(f&&e.hand){c=!0;for(const E of e.hand.values()){const S=t.getJointPose(E,i),x=this._getHandJoint(f,E);S!==null&&(x.matrix.fromArray(S.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=S.radius),x.visible=S!==null}const p=f.joints["index-finger-tip"],g=f.joints["thumb-tip"],_=p.position.distanceTo(g.position),y=.02,M=.005;f.inputState.pinching&&_>y+M?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!f.inputState.pinching&&_<=y-M&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else d!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(d.matrix.fromArray(a.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,a.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(a.linearVelocity)):d.hasLinearVelocity=!1,a.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(a.angularVelocity)):d.hasAngularVelocity=!1));u!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(u.matrix.fromArray(s.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,s.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(s.linearVelocity)):u.hasLinearVelocity=!1,s.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(s.angularVelocity)):u.hasAngularVelocity=!1,this.dispatchEvent(aw)))}return u!==null&&(u.visible=s!==null),d!==null&&(d.visible=a!==null),f!==null&&(f.visible=c!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new xs;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const lw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cw=`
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

}`;class uw{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const s=new ln,a=e.properties.get(s);a.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new qr({vertexShader:lw,fragmentShader:cw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Vt(new Ua(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class hw extends Yr{constructor(e,t){super();const i=this;let s=null,a=1,c=null,u="local-floor",d=1,f=null,p=null,g=null,_=null,y=null,M=null;const E=new uw,S=t.getContextAttributes();let x=null,L=null;const I=[],b=[],Y=new ft;let B=null;const D=new In;D.viewport=new kt;const O=new In;O.viewport=new kt;const R=[D,O],A=new ow;let F=null,oe=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let me=I[J];return me===void 0&&(me=new Yh,I[J]=me),me.getTargetRaySpace()},this.getControllerGrip=function(J){let me=I[J];return me===void 0&&(me=new Yh,I[J]=me),me.getGripSpace()},this.getHand=function(J){let me=I[J];return me===void 0&&(me=new Yh,I[J]=me),me.getHandSpace()};function ne(J){const me=b.indexOf(J.inputSource);if(me===-1)return;const Z=I[me];Z!==void 0&&(Z.update(J.inputSource,J.frame,f||c),Z.dispatchEvent({type:J.type,data:J.inputSource}))}function fe(){s.removeEventListener("select",ne),s.removeEventListener("selectstart",ne),s.removeEventListener("selectend",ne),s.removeEventListener("squeeze",ne),s.removeEventListener("squeezestart",ne),s.removeEventListener("squeezeend",ne),s.removeEventListener("end",fe),s.removeEventListener("inputsourceschange",pe);for(let J=0;J<I.length;J++){const me=b[J];me!==null&&(b[J]=null,I[J].disconnect(me))}F=null,oe=null,E.reset(),e.setRenderTarget(x),y=null,_=null,g=null,s=null,L=null,Pe.stop(),i.isPresenting=!1,e.setPixelRatio(B),e.setSize(Y.width,Y.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){a=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){u=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||c},this.setReferenceSpace=function(J){f=J},this.getBaseLayer=function(){return _!==null?_:y},this.getBinding=function(){return g},this.getFrame=function(){return M},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(x=e.getRenderTarget(),s.addEventListener("select",ne),s.addEventListener("selectstart",ne),s.addEventListener("selectend",ne),s.addEventListener("squeeze",ne),s.addEventListener("squeezestart",ne),s.addEventListener("squeezeend",ne),s.addEventListener("end",fe),s.addEventListener("inputsourceschange",pe),S.xrCompatible!==!0&&await t.makeXRCompatible(),B=e.getPixelRatio(),e.getSize(Y),s.renderState.layers===void 0){const me={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:a};y=new XRWebGLLayer(s,t,me),s.updateRenderState({baseLayer:y}),e.setPixelRatio(1),e.setSize(y.framebufferWidth,y.framebufferHeight,!1),L=new Ss(y.framebufferWidth,y.framebufferHeight,{format:ui,type:fr,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil})}else{let me=null,Z=null,de=null;S.depth&&(de=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=S.stencil?Mo:po,Z=S.stencil?So:ys);const Te={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:a};g=new XRWebGLBinding(s,t),_=g.createProjectionLayer(Te),s.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),L=new Ss(_.textureWidth,_.textureHeight,{format:ui,type:fr,depthTexture:new dv(_.textureWidth,_.textureHeight,Z,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(d),f=null,c=await s.requestReferenceSpace(u),Pe.setContext(s),Pe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return E.getDepthTexture()};function pe(J){for(let me=0;me<J.removed.length;me++){const Z=J.removed[me],de=b.indexOf(Z);de>=0&&(b[de]=null,I[de].disconnect(Z))}for(let me=0;me<J.added.length;me++){const Z=J.added[me];let de=b.indexOf(Z);if(de===-1){for(let Ue=0;Ue<I.length;Ue++)if(Ue>=b.length){b.push(Z),de=Ue;break}else if(b[Ue]===null){b[Ue]=Z,de=Ue;break}if(de===-1)break}const Te=I[de];Te&&Te.connect(Z)}}const ie=new X,he=new X;function H(J,me,Z){ie.setFromMatrixPosition(me.matrixWorld),he.setFromMatrixPosition(Z.matrixWorld);const de=ie.distanceTo(he),Te=me.projectionMatrix.elements,Ue=Z.projectionMatrix.elements,$e=Te[14]/(Te[10]-1),Mt=Te[14]/(Te[10]+1),xt=(Te[9]+1)/Te[5],Nt=(Te[9]-1)/Te[5],W=(Te[8]-1)/Te[0],De=(Ue[8]+1)/Ue[0],xe=$e*W,ze=$e*De,Ie=de/(-W+De),it=Ie*-W;if(me.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(it),J.translateZ(Ie),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Te[10]===-1)J.projectionMatrix.copy(me.projectionMatrix),J.projectionMatrixInverse.copy(me.projectionMatrixInverse);else{const Ee=$e+Ie,N=Mt+Ie,w=xe-it,Q=ze+(de-it),_e=xt*Mt/N*Ee,ye=Nt*Mt/N*Ee;J.projectionMatrix.makePerspective(w,Q,_e,ye,Ee,N),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function ue(J,me){me===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(me.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let me=J.near,Z=J.far;E.texture!==null&&(E.depthNear>0&&(me=E.depthNear),E.depthFar>0&&(Z=E.depthFar)),A.near=O.near=D.near=me,A.far=O.far=D.far=Z,(F!==A.near||oe!==A.far)&&(s.updateRenderState({depthNear:A.near,depthFar:A.far}),F=A.near,oe=A.far),D.layers.mask=J.layers.mask|2,O.layers.mask=J.layers.mask|4,A.layers.mask=D.layers.mask|O.layers.mask;const de=J.parent,Te=A.cameras;ue(A,de);for(let Ue=0;Ue<Te.length;Ue++)ue(Te[Ue],de);Te.length===2?H(A,D,O):A.projectionMatrix.copy(D.projectionMatrix),re(J,A,de)};function re(J,me,Z){Z===null?J.matrix.copy(me.matrixWorld):(J.matrix.copy(Z.matrixWorld),J.matrix.invert(),J.matrix.multiply(me.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(me.projectionMatrix),J.projectionMatrixInverse.copy(me.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Eo*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(_===null&&y===null))return d},this.setFoveation=function(J){d=J,_!==null&&(_.fixedFoveation=J),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=J)},this.hasDepthSensing=function(){return E.texture!==null},this.getDepthSensingMesh=function(){return E.getMesh(A)};let k=null;function ee(J,me){if(p=me.getViewerPose(f||c),M=me,p!==null){const Z=p.views;y!==null&&(e.setRenderTargetFramebuffer(L,y.framebuffer),e.setRenderTarget(L));let de=!1;Z.length!==A.cameras.length&&(A.cameras.length=0,de=!0);for(let Ue=0;Ue<Z.length;Ue++){const $e=Z[Ue];let Mt=null;if(y!==null)Mt=y.getViewport($e);else{const Nt=g.getViewSubImage(_,$e);Mt=Nt.viewport,Ue===0&&(e.setRenderTargetTextures(L,Nt.colorTexture,_.ignoreDepthValues?void 0:Nt.depthStencilTexture),e.setRenderTarget(L))}let xt=R[Ue];xt===void 0&&(xt=new In,xt.layers.enable(Ue),xt.viewport=new kt,R[Ue]=xt),xt.matrix.fromArray($e.transform.matrix),xt.matrix.decompose(xt.position,xt.quaternion,xt.scale),xt.projectionMatrix.fromArray($e.projectionMatrix),xt.projectionMatrixInverse.copy(xt.projectionMatrix).invert(),xt.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),Ue===0&&(A.matrix.copy(xt.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),de===!0&&A.cameras.push(xt)}const Te=s.enabledFeatures;if(Te&&Te.includes("depth-sensing")){const Ue=g.getDepthInformation(Z[0]);Ue&&Ue.isValid&&Ue.texture&&E.init(e,Ue,s.renderState)}}for(let Z=0;Z<I.length;Z++){const de=b[Z],Te=I[Z];de!==null&&Te!==void 0&&Te.update(de,me,f||c)}k&&k(J,me),me.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:me}),M=null}const Pe=new hv;Pe.setAnimationLoop(ee),this.setAnimationLoop=function(J){k=J},this.dispose=function(){}}}const ps=new Bi,dw=new St;function fw(o,e){function t(S,x){S.matrixAutoUpdate===!0&&S.updateMatrix(),x.value.copy(S.matrix)}function i(S,x){x.color.getRGB(S.fogColor.value,lv(o)),x.isFog?(S.fogNear.value=x.near,S.fogFar.value=x.far):x.isFogExp2&&(S.fogDensity.value=x.density)}function s(S,x,L,I,b){x.isMeshBasicMaterial||x.isMeshLambertMaterial?a(S,x):x.isMeshToonMaterial?(a(S,x),g(S,x)):x.isMeshPhongMaterial?(a(S,x),p(S,x)):x.isMeshStandardMaterial?(a(S,x),_(S,x),x.isMeshPhysicalMaterial&&y(S,x,b)):x.isMeshMatcapMaterial?(a(S,x),M(S,x)):x.isMeshDepthMaterial?a(S,x):x.isMeshDistanceMaterial?(a(S,x),E(S,x)):x.isMeshNormalMaterial?a(S,x):x.isLineBasicMaterial?(c(S,x),x.isLineDashedMaterial&&u(S,x)):x.isPointsMaterial?d(S,x,L,I):x.isSpriteMaterial?f(S,x):x.isShadowMaterial?(S.color.value.copy(x.color),S.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function a(S,x){S.opacity.value=x.opacity,x.color&&S.diffuse.value.copy(x.color),x.emissive&&S.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(S.map.value=x.map,t(x.map,S.mapTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,t(x.alphaMap,S.alphaMapTransform)),x.bumpMap&&(S.bumpMap.value=x.bumpMap,t(x.bumpMap,S.bumpMapTransform),S.bumpScale.value=x.bumpScale,x.side===Dn&&(S.bumpScale.value*=-1)),x.normalMap&&(S.normalMap.value=x.normalMap,t(x.normalMap,S.normalMapTransform),S.normalScale.value.copy(x.normalScale),x.side===Dn&&S.normalScale.value.negate()),x.displacementMap&&(S.displacementMap.value=x.displacementMap,t(x.displacementMap,S.displacementMapTransform),S.displacementScale.value=x.displacementScale,S.displacementBias.value=x.displacementBias),x.emissiveMap&&(S.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,S.emissiveMapTransform)),x.specularMap&&(S.specularMap.value=x.specularMap,t(x.specularMap,S.specularMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest);const L=e.get(x),I=L.envMap,b=L.envMapRotation;I&&(S.envMap.value=I,ps.copy(b),ps.x*=-1,ps.y*=-1,ps.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(ps.y*=-1,ps.z*=-1),S.envMapRotation.value.setFromMatrix4(dw.makeRotationFromEuler(ps)),S.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=x.reflectivity,S.ior.value=x.ior,S.refractionRatio.value=x.refractionRatio),x.lightMap&&(S.lightMap.value=x.lightMap,S.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,S.lightMapTransform)),x.aoMap&&(S.aoMap.value=x.aoMap,S.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,S.aoMapTransform))}function c(S,x){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,x.map&&(S.map.value=x.map,t(x.map,S.mapTransform))}function u(S,x){S.dashSize.value=x.dashSize,S.totalSize.value=x.dashSize+x.gapSize,S.scale.value=x.scale}function d(S,x,L,I){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,S.size.value=x.size*L,S.scale.value=I*.5,x.map&&(S.map.value=x.map,t(x.map,S.uvTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,t(x.alphaMap,S.alphaMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest)}function f(S,x){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,S.rotation.value=x.rotation,x.map&&(S.map.value=x.map,t(x.map,S.mapTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,t(x.alphaMap,S.alphaMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest)}function p(S,x){S.specular.value.copy(x.specular),S.shininess.value=Math.max(x.shininess,1e-4)}function g(S,x){x.gradientMap&&(S.gradientMap.value=x.gradientMap)}function _(S,x){S.metalness.value=x.metalness,x.metalnessMap&&(S.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,S.metalnessMapTransform)),S.roughness.value=x.roughness,x.roughnessMap&&(S.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,S.roughnessMapTransform)),x.envMap&&(S.envMapIntensity.value=x.envMapIntensity)}function y(S,x,L){S.ior.value=x.ior,x.sheen>0&&(S.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),S.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(S.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,S.sheenColorMapTransform)),x.sheenRoughnessMap&&(S.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,S.sheenRoughnessMapTransform))),x.clearcoat>0&&(S.clearcoat.value=x.clearcoat,S.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(S.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,S.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(S.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Dn&&S.clearcoatNormalScale.value.negate())),x.dispersion>0&&(S.dispersion.value=x.dispersion),x.iridescence>0&&(S.iridescence.value=x.iridescence,S.iridescenceIOR.value=x.iridescenceIOR,S.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(S.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,S.iridescenceMapTransform)),x.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),x.transmission>0&&(S.transmission.value=x.transmission,S.transmissionSamplerMap.value=L.texture,S.transmissionSamplerSize.value.set(L.width,L.height),x.transmissionMap&&(S.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,S.transmissionMapTransform)),S.thickness.value=x.thickness,x.thicknessMap&&(S.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=x.attenuationDistance,S.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(S.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(S.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=x.specularIntensity,S.specularColor.value.copy(x.specularColor),x.specularColorMap&&(S.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,S.specularColorMapTransform)),x.specularIntensityMap&&(S.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,S.specularIntensityMapTransform))}function M(S,x){x.matcap&&(S.matcap.value=x.matcap)}function E(S,x){const L=e.get(x).light;S.referencePosition.value.setFromMatrixPosition(L.matrixWorld),S.nearDistance.value=L.shadow.camera.near,S.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function pw(o,e,t,i){let s={},a={},c=[];const u=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function d(L,I){const b=I.program;i.uniformBlockBinding(L,b)}function f(L,I){let b=s[L.id];b===void 0&&(M(L),b=p(L),s[L.id]=b,L.addEventListener("dispose",S));const Y=I.program;i.updateUBOMapping(L,Y);const B=e.render.frame;a[L.id]!==B&&(_(L),a[L.id]=B)}function p(L){const I=g();L.__bindingPointIndex=I;const b=o.createBuffer(),Y=L.__size,B=L.usage;return o.bindBuffer(o.UNIFORM_BUFFER,b),o.bufferData(o.UNIFORM_BUFFER,Y,B),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,I,b),b}function g(){for(let L=0;L<u;L++)if(c.indexOf(L)===-1)return c.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(L){const I=s[L.id],b=L.uniforms,Y=L.__cache;o.bindBuffer(o.UNIFORM_BUFFER,I);for(let B=0,D=b.length;B<D;B++){const O=Array.isArray(b[B])?b[B]:[b[B]];for(let R=0,A=O.length;R<A;R++){const F=O[R];if(y(F,B,R,Y)===!0){const oe=F.__offset,ne=Array.isArray(F.value)?F.value:[F.value];let fe=0;for(let pe=0;pe<ne.length;pe++){const ie=ne[pe],he=E(ie);typeof ie=="number"||typeof ie=="boolean"?(F.__data[0]=ie,o.bufferSubData(o.UNIFORM_BUFFER,oe+fe,F.__data)):ie.isMatrix3?(F.__data[0]=ie.elements[0],F.__data[1]=ie.elements[1],F.__data[2]=ie.elements[2],F.__data[3]=0,F.__data[4]=ie.elements[3],F.__data[5]=ie.elements[4],F.__data[6]=ie.elements[5],F.__data[7]=0,F.__data[8]=ie.elements[6],F.__data[9]=ie.elements[7],F.__data[10]=ie.elements[8],F.__data[11]=0):(ie.toArray(F.__data,fe),fe+=he.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,oe,F.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function y(L,I,b,Y){const B=L.value,D=I+"_"+b;if(Y[D]===void 0)return typeof B=="number"||typeof B=="boolean"?Y[D]=B:Y[D]=B.clone(),!0;{const O=Y[D];if(typeof B=="number"||typeof B=="boolean"){if(O!==B)return Y[D]=B,!0}else if(O.equals(B)===!1)return O.copy(B),!0}return!1}function M(L){const I=L.uniforms;let b=0;const Y=16;for(let D=0,O=I.length;D<O;D++){const R=Array.isArray(I[D])?I[D]:[I[D]];for(let A=0,F=R.length;A<F;A++){const oe=R[A],ne=Array.isArray(oe.value)?oe.value:[oe.value];for(let fe=0,pe=ne.length;fe<pe;fe++){const ie=ne[fe],he=E(ie),H=b%Y,ue=H%he.boundary,re=H+ue;b+=ue,re!==0&&Y-re<he.storage&&(b+=Y-re),oe.__data=new Float32Array(he.storage/Float32Array.BYTES_PER_ELEMENT),oe.__offset=b,b+=he.storage}}}const B=b%Y;return B>0&&(b+=Y-B),L.__size=b,L.__cache={},this}function E(L){const I={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(I.boundary=4,I.storage=4):L.isVector2?(I.boundary=8,I.storage=8):L.isVector3||L.isColor?(I.boundary=16,I.storage=12):L.isVector4?(I.boundary=16,I.storage=16):L.isMatrix3?(I.boundary=48,I.storage=48):L.isMatrix4?(I.boundary=64,I.storage=64):L.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",L),I}function S(L){const I=L.target;I.removeEventListener("dispose",S);const b=c.indexOf(I.__bindingPointIndex);c.splice(b,1),o.deleteBuffer(s[I.id]),delete s[I.id],delete a[I.id]}function x(){for(const L in s)o.deleteBuffer(s[L]);c=[],s={},a={}}return{bind:d,update:f,dispose:x}}class mw{constructor(e={}){const{canvas:t=iS(),context:i=null,depth:s=!0,stencil:a=!1,alpha:c=!1,antialias:u=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:f=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:g=!1,reverseDepthBuffer:_=!1}=e;this.isWebGLRenderer=!0;let y;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=i.getContextAttributes().alpha}else y=c;const M=new Uint32Array(4),E=new Int32Array(4);let S=null,x=null;const L=[],I=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=_n,this.toneMapping=Xr,this.toneMappingExposure=1;const b=this;let Y=!1,B=0,D=0,O=null,R=-1,A=null;const F=new kt,oe=new kt;let ne=null;const fe=new ht(0);let pe=0,ie=t.width,he=t.height,H=1,ue=null,re=null;const k=new kt(0,0,ie,he),ee=new kt(0,0,ie,he);let Pe=!1;const J=new df;let me=!1,Z=!1;const de=new St,Te=new St,Ue=new X,$e=new kt,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let xt=!1;function Nt(){return O===null?H:1}let W=i;function De(P,q){return t.getContext(P,q)}try{const P={alpha:!0,depth:s,stencil:a,antialias:u,premultipliedAlpha:d,preserveDrawingBuffer:f,powerPreference:p,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${tf}`),t.addEventListener("webglcontextlost",ve,!1),t.addEventListener("webglcontextrestored",Fe,!1),t.addEventListener("webglcontextcreationerror",ke,!1),W===null){const q="webgl2";if(W=De(q,P),W===null)throw De(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let xe,ze,Ie,it,Ee,N,w,Q,_e,ye,ge,Xe,Le,Be,gt,Ae,We,rt,tt,Ve,_t,at,Lt,j;function Ne(){xe=new y1(W),xe.init(),at=new sw(W,xe),ze=new p1(W,xe,e,at),Ie=new nw(W,xe),ze.reverseDepthBuffer&&_&&Ie.buffers.depth.setReversed(!0),it=new E1(W),Ee=new HT,N=new rw(W,xe,Ie,Ee,ze,at,it),w=new g1(b),Q=new x1(b),_e=new PS(W),Lt=new d1(W,_e),ye=new S1(W,_e,it,Lt),ge=new w1(W,ye,_e,it),tt=new T1(W,ze,N),Ae=new m1(Ee),Xe=new zT(b,w,Q,xe,ze,Lt,Ae),Le=new fw(b,Ee),Be=new GT,gt=new KT(xe),rt=new h1(b,w,Q,Ie,ge,y,d),We=new ew(b,ge,ze),j=new pw(W,it,ze,Ie),Ve=new f1(W,xe,it),_t=new M1(W,xe,it),it.programs=Xe.programs,b.capabilities=ze,b.extensions=xe,b.properties=Ee,b.renderLists=Be,b.shadowMap=We,b.state=Ie,b.info=it}Ne();const ce=new hw(b,W);this.xr=ce,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){const P=xe.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=xe.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(P){P!==void 0&&(H=P,this.setSize(ie,he,!1))},this.getSize=function(P){return P.set(ie,he)},this.setSize=function(P,q,ae=!0){if(ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ie=P,he=q,t.width=Math.floor(P*H),t.height=Math.floor(q*H),ae===!0&&(t.style.width=P+"px",t.style.height=q+"px"),this.setViewport(0,0,P,q)},this.getDrawingBufferSize=function(P){return P.set(ie*H,he*H).floor()},this.setDrawingBufferSize=function(P,q,ae){ie=P,he=q,H=ae,t.width=Math.floor(P*ae),t.height=Math.floor(q*ae),this.setViewport(0,0,P,q)},this.getCurrentViewport=function(P){return P.copy(F)},this.getViewport=function(P){return P.copy(k)},this.setViewport=function(P,q,ae,le){P.isVector4?k.set(P.x,P.y,P.z,P.w):k.set(P,q,ae,le),Ie.viewport(F.copy(k).multiplyScalar(H).round())},this.getScissor=function(P){return P.copy(ee)},this.setScissor=function(P,q,ae,le){P.isVector4?ee.set(P.x,P.y,P.z,P.w):ee.set(P,q,ae,le),Ie.scissor(oe.copy(ee).multiplyScalar(H).round())},this.getScissorTest=function(){return Pe},this.setScissorTest=function(P){Ie.setScissorTest(Pe=P)},this.setOpaqueSort=function(P){ue=P},this.setTransparentSort=function(P){re=P},this.getClearColor=function(P){return P.copy(rt.getClearColor())},this.setClearColor=function(){rt.setClearColor.apply(rt,arguments)},this.getClearAlpha=function(){return rt.getClearAlpha()},this.setClearAlpha=function(){rt.setClearAlpha.apply(rt,arguments)},this.clear=function(P=!0,q=!0,ae=!0){let le=0;if(P){let K=!1;if(O!==null){const Ce=O.texture.format;K=Ce===cf||Ce===lf||Ce===af}if(K){const Ce=O.texture.type,be=Ce===fr||Ce===ys||Ce===Ca||Ce===So||Ce===rf||Ce===sf,Qe=rt.getClearColor(),Ye=rt.getClearAlpha(),ct=Qe.r,dt=Qe.g,Je=Qe.b;be?(M[0]=ct,M[1]=dt,M[2]=Je,M[3]=Ye,W.clearBufferuiv(W.COLOR,0,M)):(E[0]=ct,E[1]=dt,E[2]=Je,E[3]=Ye,W.clearBufferiv(W.COLOR,0,E))}else le|=W.COLOR_BUFFER_BIT}q&&(le|=W.DEPTH_BUFFER_BIT),ae&&(le|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ve,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),Be.dispose(),gt.dispose(),Ee.dispose(),w.dispose(),Q.dispose(),ge.dispose(),Lt.dispose(),j.dispose(),Xe.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",Qt),ce.removeEventListener("sessionend",Jn),Gi.stop()};function ve(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),Y=!0}function Fe(){console.log("THREE.WebGLRenderer: Context Restored."),Y=!1;const P=it.autoReset,q=We.enabled,ae=We.autoUpdate,le=We.needsUpdate,K=We.type;Ne(),it.autoReset=P,We.enabled=q,We.autoUpdate=ae,We.needsUpdate=le,We.type=K}function ke(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function lt(P){const q=P.target;q.removeEventListener("dispose",lt),zt(q)}function zt(P){V(P),Ee.remove(P)}function V(P){const q=Ee.get(P).programs;q!==void 0&&(q.forEach(function(ae){Xe.releaseProgram(ae)}),P.isShaderMaterial&&Xe.releaseShaderCache(P))}this.renderBufferDirect=function(P,q,ae,le,K,Ce){q===null&&(q=Mt);const be=K.isMesh&&K.matrixWorld.determinant()<0,Qe=Ba(P,q,ae,le,K);Ie.setMaterial(le,be);let Ye=ae.index,ct=1;if(le.wireframe===!0){if(Ye=ye.getWireframeAttribute(ae),Ye===void 0)return;ct=2}const dt=ae.drawRange,Je=ae.attributes.position;let Rt=dt.start*ct,Ut=(dt.start+dt.count)*ct;Ce!==null&&(Rt=Math.max(Rt,Ce.start*ct),Ut=Math.min(Ut,(Ce.start+Ce.count)*ct)),Ye!==null?(Rt=Math.max(Rt,0),Ut=Math.min(Ut,Ye.count)):Je!=null&&(Rt=Math.max(Rt,0),Ut=Math.min(Ut,Je.count));const bt=Ut-Rt;if(bt<0||bt===1/0)return;Lt.setup(K,le,Qe,ae,Ye);let xn,vt=Ve;if(Ye!==null&&(xn=_e.get(Ye),vt=_t,vt.setIndex(xn)),K.isMesh)le.wireframe===!0?(Ie.setLineWidth(le.wireframeLinewidth*Nt()),vt.setMode(W.LINES)):vt.setMode(W.TRIANGLES);else if(K.isLine){let nt=le.linewidth;nt===void 0&&(nt=1),Ie.setLineWidth(nt*Nt()),K.isLineSegments?vt.setMode(W.LINES):K.isLineLoop?vt.setMode(W.LINE_LOOP):vt.setMode(W.LINE_STRIP)}else K.isPoints?vt.setMode(W.POINTS):K.isSprite&&vt.setMode(W.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)vt.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(xe.get("WEBGL_multi_draw"))vt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const nt=K._multiDrawStarts,di=K._multiDrawCounts,It=K._multiDrawCount,yn=Ye?_e.get(Ye).bytesPerElement:1,fi=Ee.get(le).currentProgram.getUniforms();for(let rn=0;rn<It;rn++)fi.setValue(W,"_gl_DrawID",rn),vt.render(nt[rn]/yn,di[rn])}else if(K.isInstancedMesh)vt.renderInstances(Rt,bt,K.count);else if(ae.isInstancedBufferGeometry){const nt=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,di=Math.min(ae.instanceCount,nt);vt.renderInstances(Rt,bt,di)}else vt.render(Rt,bt)};function Ge(P,q,ae){P.transparent===!0&&P.side===Ti&&P.forceSinglePass===!1?(P.side=Dn,P.needsUpdate=!0,Ms(P,q,ae),P.side=dr,P.needsUpdate=!0,Ms(P,q,ae),P.side=Ti):Ms(P,q,ae)}this.compile=function(P,q,ae=null){ae===null&&(ae=P),x=gt.get(ae),x.init(q),I.push(x),ae.traverseVisible(function(K){K.isLight&&K.layers.test(q.layers)&&(x.pushLight(K),K.castShadow&&x.pushShadow(K))}),P!==ae&&P.traverseVisible(function(K){K.isLight&&K.layers.test(q.layers)&&(x.pushLight(K),K.castShadow&&x.pushShadow(K))}),x.setupLights();const le=new Set;return P.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const Ce=K.material;if(Ce)if(Array.isArray(Ce))for(let be=0;be<Ce.length;be++){const Qe=Ce[be];Ge(Qe,ae,K),le.add(Qe)}else Ge(Ce,ae,K),le.add(Ce)}),I.pop(),x=null,le},this.compileAsync=function(P,q,ae=null){const le=this.compile(P,q,ae);return new Promise(K=>{function Ce(){if(le.forEach(function(be){Ee.get(be).currentProgram.isReady()&&le.delete(be)}),le.size===0){K(P);return}setTimeout(Ce,10)}xe.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let Tt=null;function mt(P){Tt&&Tt(P)}function Qt(){Gi.stop()}function Jn(){Gi.start()}const Gi=new hv;Gi.setAnimationLoop(mt),typeof self<"u"&&Gi.setContext(self),this.setAnimationLoop=function(P){Tt=P,ce.setAnimationLoop(P),P===null?Gi.stop():Gi.start()},ce.addEventListener("sessionstart",Qt),ce.addEventListener("sessionend",Jn),this.render=function(P,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Y===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(q),q=ce.getCamera()),P.isScene===!0&&P.onBeforeRender(b,P,q,O),x=gt.get(P,I.length),x.init(q),I.push(x),Te.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),J.setFromProjectionMatrix(Te),Z=this.localClippingEnabled,me=Ae.init(this.clippingPlanes,Z),S=Be.get(P,L.length),S.init(),L.push(S),ce.enabled===!0&&ce.isPresenting===!0){const Ce=b.xr.getDepthSensingMesh();Ce!==null&&Wi(Ce,q,-1/0,b.sortObjects)}Wi(P,q,0,b.sortObjects),S.finish(),b.sortObjects===!0&&S.sort(ue,re),xt=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,xt&&rt.addToRenderList(S,P),this.info.render.frame++,me===!0&&Ae.beginShadows();const ae=x.state.shadowsArray;We.render(ae,P,q),me===!0&&Ae.endShadows(),this.info.autoReset===!0&&this.info.reset();const le=S.opaque,K=S.transmissive;if(x.setupLights(),q.isArrayCamera){const Ce=q.cameras;if(K.length>0)for(let be=0,Qe=Ce.length;be<Qe;be++){const Ye=Ce[be];$r(le,K,P,Ye)}xt&&rt.render(P);for(let be=0,Qe=Ce.length;be<Qe;be++){const Ye=Ce[be];Kr(S,P,Ye,Ye.viewport)}}else K.length>0&&$r(le,K,P,q),xt&&rt.render(P),Kr(S,P,q);O!==null&&(N.updateMultisampleRenderTarget(O),N.updateRenderTargetMipmap(O)),P.isScene===!0&&P.onAfterRender(b,P,q),Lt.resetDefaultState(),R=-1,A=null,I.pop(),I.length>0?(x=I[I.length-1],me===!0&&Ae.setGlobalState(b.clippingPlanes,x.state.camera)):x=null,L.pop(),L.length>0?S=L[L.length-1]:S=null};function Wi(P,q,ae,le){if(P.visible===!1)return;if(P.layers.test(q.layers)){if(P.isGroup)ae=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(q);else if(P.isLight)x.pushLight(P),P.castShadow&&x.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||J.intersectsSprite(P)){le&&$e.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Te);const be=ge.update(P),Qe=P.material;Qe.visible&&S.push(P,be,Qe,ae,$e.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||J.intersectsObject(P))){const be=ge.update(P),Qe=P.material;if(le&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),$e.copy(P.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),$e.copy(be.boundingSphere.center)),$e.applyMatrix4(P.matrixWorld).applyMatrix4(Te)),Array.isArray(Qe)){const Ye=be.groups;for(let ct=0,dt=Ye.length;ct<dt;ct++){const Je=Ye[ct],Rt=Qe[Je.materialIndex];Rt&&Rt.visible&&S.push(P,be,Rt,ae,$e.z,Je)}}else Qe.visible&&S.push(P,be,Qe,ae,$e.z,null)}}const Ce=P.children;for(let be=0,Qe=Ce.length;be<Qe;be++)Wi(Ce[be],q,ae,le)}function Kr(P,q,ae,le){const K=P.opaque,Ce=P.transmissive,be=P.transparent;x.setupLightsView(ae),me===!0&&Ae.setGlobalState(b.clippingPlanes,ae),le&&Ie.viewport(F.copy(le)),K.length>0&&pr(K,q,ae),Ce.length>0&&pr(Ce,q,ae),be.length>0&&pr(be,q,ae),Ie.buffers.depth.setTest(!0),Ie.buffers.depth.setMask(!0),Ie.buffers.color.setMask(!0),Ie.setPolygonOffset(!1)}function $r(P,q,ae,le){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[le.id]===void 0&&(x.state.transmissionRenderTarget[le.id]=new Ss(1,1,{generateMipmaps:!0,type:xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float")?Da:fr,minFilter:lr,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ct.workingColorSpace}));const Ce=x.state.transmissionRenderTarget[le.id],be=le.viewport||F;Ce.setSize(be.z,be.w);const Qe=b.getRenderTarget();b.setRenderTarget(Ce),b.getClearColor(fe),pe=b.getClearAlpha(),pe<1&&b.setClearColor(16777215,.5),b.clear(),xt&&rt.render(ae);const Ye=b.toneMapping;b.toneMapping=Xr;const ct=le.viewport;if(le.viewport!==void 0&&(le.viewport=void 0),x.setupLightsView(le),me===!0&&Ae.setGlobalState(b.clippingPlanes,le),pr(P,ae,le),N.updateMultisampleRenderTarget(Ce),N.updateRenderTargetMipmap(Ce),xe.has("WEBGL_multisampled_render_to_texture")===!1){let dt=!1;for(let Je=0,Rt=q.length;Je<Rt;Je++){const Ut=q[Je],bt=Ut.object,xn=Ut.geometry,vt=Ut.material,nt=Ut.group;if(vt.side===Ti&&bt.layers.test(le.layers)){const di=vt.side;vt.side=Dn,vt.needsUpdate=!0,Fa(bt,ae,le,xn,vt,nt),vt.side=di,vt.needsUpdate=!0,dt=!0}}dt===!0&&(N.updateMultisampleRenderTarget(Ce),N.updateRenderTargetMipmap(Ce))}b.setRenderTarget(Qe),b.setClearColor(fe,pe),ct!==void 0&&(le.viewport=ct),b.toneMapping=Ye}function pr(P,q,ae){const le=q.isScene===!0?q.overrideMaterial:null;for(let K=0,Ce=P.length;K<Ce;K++){const be=P[K],Qe=be.object,Ye=be.geometry,ct=le===null?be.material:le,dt=be.group;Qe.layers.test(ae.layers)&&Fa(Qe,q,ae,Ye,ct,dt)}}function Fa(P,q,ae,le,K,Ce){P.onBeforeRender(b,q,ae,le,K,Ce),P.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),K.onBeforeRender(b,q,ae,le,P,Ce),K.transparent===!0&&K.side===Ti&&K.forceSinglePass===!1?(K.side=Dn,K.needsUpdate=!0,b.renderBufferDirect(ae,q,le,K,P,Ce),K.side=dr,K.needsUpdate=!0,b.renderBufferDirect(ae,q,le,K,P,Ce),K.side=Ti):b.renderBufferDirect(ae,q,le,K,P,Ce),P.onAfterRender(b,q,ae,le,K,Ce)}function Ms(P,q,ae){q.isScene!==!0&&(q=Mt);const le=Ee.get(P),K=x.state.lights,Ce=x.state.shadowsArray,be=K.state.version,Qe=Xe.getParameters(P,K.state,Ce,q,ae),Ye=Xe.getProgramCacheKey(Qe);let ct=le.programs;le.environment=P.isMeshStandardMaterial?q.environment:null,le.fog=q.fog,le.envMap=(P.isMeshStandardMaterial?Q:w).get(P.envMap||le.environment),le.envMapRotation=le.environment!==null&&P.envMap===null?q.environmentRotation:P.envMapRotation,ct===void 0&&(P.addEventListener("dispose",lt),ct=new Map,le.programs=ct);let dt=ct.get(Ye);if(dt!==void 0){if(le.currentProgram===dt&&le.lightsStateVersion===be)return Ii(P,Qe),dt}else Qe.uniforms=Xe.getUniforms(P),P.onBeforeCompile(Qe,b),dt=Xe.acquireProgram(Qe,Ye),ct.set(Ye,dt),le.uniforms=Qe.uniforms;const Je=le.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Je.clippingPlanes=Ae.uniform),Ii(P,Qe),le.needsLights=Fc(P),le.lightsStateVersion=be,le.needsLights&&(Je.ambientLightColor.value=K.state.ambient,Je.lightProbe.value=K.state.probe,Je.directionalLights.value=K.state.directional,Je.directionalLightShadows.value=K.state.directionalShadow,Je.spotLights.value=K.state.spot,Je.spotLightShadows.value=K.state.spotShadow,Je.rectAreaLights.value=K.state.rectArea,Je.ltc_1.value=K.state.rectAreaLTC1,Je.ltc_2.value=K.state.rectAreaLTC2,Je.pointLights.value=K.state.point,Je.pointLightShadows.value=K.state.pointShadow,Je.hemisphereLights.value=K.state.hemi,Je.directionalShadowMap.value=K.state.directionalShadowMap,Je.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Je.spotShadowMap.value=K.state.spotShadowMap,Je.spotLightMatrix.value=K.state.spotLightMatrix,Je.spotLightMap.value=K.state.spotLightMap,Je.pointShadowMap.value=K.state.pointShadowMap,Je.pointShadowMatrix.value=K.state.pointShadowMatrix),le.currentProgram=dt,le.uniformsList=null,dt}function Oa(P){if(P.uniformsList===null){const q=P.currentProgram.getUniforms();P.uniformsList=Ac.seqWithValue(q.seq,P.uniforms)}return P.uniformsList}function Ii(P,q){const ae=Ee.get(P);ae.outputColorSpace=q.outputColorSpace,ae.batching=q.batching,ae.batchingColor=q.batchingColor,ae.instancing=q.instancing,ae.instancingColor=q.instancingColor,ae.instancingMorph=q.instancingMorph,ae.skinning=q.skinning,ae.morphTargets=q.morphTargets,ae.morphNormals=q.morphNormals,ae.morphColors=q.morphColors,ae.morphTargetsCount=q.morphTargetsCount,ae.numClippingPlanes=q.numClippingPlanes,ae.numIntersection=q.numClipIntersection,ae.vertexAlphas=q.vertexAlphas,ae.vertexTangents=q.vertexTangents,ae.toneMapping=q.toneMapping}function Ba(P,q,ae,le,K){q.isScene!==!0&&(q=Mt),N.resetTextureUnits();const Ce=q.fog,be=le.isMeshStandardMaterial?q.environment:null,Qe=O===null?b.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:kn,Ye=(le.isMeshStandardMaterial?Q:w).get(le.envMap||be),ct=le.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,dt=!!ae.attributes.tangent&&(!!le.normalMap||le.anisotropy>0),Je=!!ae.morphAttributes.position,Rt=!!ae.morphAttributes.normal,Ut=!!ae.morphAttributes.color;let bt=Xr;le.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(bt=b.toneMapping);const xn=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,vt=xn!==void 0?xn.length:0,nt=Ee.get(le),di=x.state.lights;if(me===!0&&(Z===!0||P!==A)){const bn=P===A&&le.id===R;Ae.setState(le,P,bn)}let It=!1;le.version===nt.__version?(nt.needsLights&&nt.lightsStateVersion!==di.state.version||nt.outputColorSpace!==Qe||K.isBatchedMesh&&nt.batching===!1||!K.isBatchedMesh&&nt.batching===!0||K.isBatchedMesh&&nt.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&nt.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&nt.instancing===!1||!K.isInstancedMesh&&nt.instancing===!0||K.isSkinnedMesh&&nt.skinning===!1||!K.isSkinnedMesh&&nt.skinning===!0||K.isInstancedMesh&&nt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&nt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&nt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&nt.instancingMorph===!1&&K.morphTexture!==null||nt.envMap!==Ye||le.fog===!0&&nt.fog!==Ce||nt.numClippingPlanes!==void 0&&(nt.numClippingPlanes!==Ae.numPlanes||nt.numIntersection!==Ae.numIntersection)||nt.vertexAlphas!==ct||nt.vertexTangents!==dt||nt.morphTargets!==Je||nt.morphNormals!==Rt||nt.morphColors!==Ut||nt.toneMapping!==bt||nt.morphTargetsCount!==vt)&&(It=!0):(It=!0,nt.__version=le.version);let yn=nt.currentProgram;It===!0&&(yn=Ms(le,q,K));let fi=!1,rn=!1,Di=!1;const Wt=yn.getUniforms(),ei=nt.uniforms;if(Ie.useProgram(yn.program)&&(fi=!0,rn=!0,Di=!0),le.id!==R&&(R=le.id,rn=!0),fi||A!==P){Ie.buffers.depth.getReversed()?(de.copy(P.projectionMatrix),sS(de),oS(de),Wt.setValue(W,"projectionMatrix",de)):Wt.setValue(W,"projectionMatrix",P.projectionMatrix),Wt.setValue(W,"viewMatrix",P.matrixWorldInverse);const ti=Wt.map.cameraPosition;ti!==void 0&&ti.setValue(W,Ue.setFromMatrixPosition(P.matrixWorld)),ze.logarithmicDepthBuffer&&Wt.setValue(W,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(le.isMeshPhongMaterial||le.isMeshToonMaterial||le.isMeshLambertMaterial||le.isMeshBasicMaterial||le.isMeshStandardMaterial||le.isShaderMaterial)&&Wt.setValue(W,"isOrthographic",P.isOrthographicCamera===!0),A!==P&&(A=P,rn=!0,Di=!0)}if(K.isSkinnedMesh){Wt.setOptional(W,K,"bindMatrix"),Wt.setOptional(W,K,"bindMatrixInverse");const bn=K.skeleton;bn&&(bn.boneTexture===null&&bn.computeBoneTexture(),Wt.setValue(W,"boneTexture",bn.boneTexture,N))}K.isBatchedMesh&&(Wt.setOptional(W,K,"batchingTexture"),Wt.setValue(W,"batchingTexture",K._matricesTexture,N),Wt.setOptional(W,K,"batchingIdTexture"),Wt.setValue(W,"batchingIdTexture",K._indirectTexture,N),Wt.setOptional(W,K,"batchingColorTexture"),K._colorsTexture!==null&&Wt.setValue(W,"batchingColorTexture",K._colorsTexture,N));const ji=ae.morphAttributes;if((ji.position!==void 0||ji.normal!==void 0||ji.color!==void 0)&&tt.update(K,ae,yn),(rn||nt.receiveShadow!==K.receiveShadow)&&(nt.receiveShadow=K.receiveShadow,Wt.setValue(W,"receiveShadow",K.receiveShadow)),le.isMeshGouraudMaterial&&le.envMap!==null&&(ei.envMap.value=Ye,ei.flipEnvMap.value=Ye.isCubeTexture&&Ye.isRenderTargetTexture===!1?-1:1),le.isMeshStandardMaterial&&le.envMap===null&&q.environment!==null&&(ei.envMapIntensity.value=q.environmentIntensity),rn&&(Wt.setValue(W,"toneMappingExposure",b.toneMappingExposure),nt.needsLights&&za(ei,Di),Ce&&le.fog===!0&&Le.refreshFogUniforms(ei,Ce),Le.refreshMaterialUniforms(ei,le,H,he,x.state.transmissionRenderTarget[P.id]),Ac.upload(W,Oa(nt),ei,N)),le.isShaderMaterial&&le.uniformsNeedUpdate===!0&&(Ac.upload(W,Oa(nt),ei,N),le.uniformsNeedUpdate=!1),le.isSpriteMaterial&&Wt.setValue(W,"center",K.center),Wt.setValue(W,"modelViewMatrix",K.modelViewMatrix),Wt.setValue(W,"normalMatrix",K.normalMatrix),Wt.setValue(W,"modelMatrix",K.matrixWorld),le.isShaderMaterial||le.isRawShaderMaterial){const bn=le.uniformsGroups;for(let ti=0,Fn=bn.length;ti<Fn;ti++){const Ha=bn[ti];j.update(Ha,yn),j.bind(Ha,yn)}}return yn}function za(P,q){P.ambientLightColor.needsUpdate=q,P.lightProbe.needsUpdate=q,P.directionalLights.needsUpdate=q,P.directionalLightShadows.needsUpdate=q,P.pointLights.needsUpdate=q,P.pointLightShadows.needsUpdate=q,P.spotLights.needsUpdate=q,P.spotLightShadows.needsUpdate=q,P.rectAreaLights.needsUpdate=q,P.hemisphereLights.needsUpdate=q}function Fc(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(P,q,ae){Ee.get(P.texture).__webglTexture=q,Ee.get(P.depthTexture).__webglTexture=ae;const le=Ee.get(P);le.__hasExternalTextures=!0,le.__autoAllocateDepthBuffer=ae===void 0,le.__autoAllocateDepthBuffer||xe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),le.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,q){const ae=Ee.get(P);ae.__webglFramebuffer=q,ae.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(P,q=0,ae=0){O=P,B=q,D=ae;let le=!0,K=null,Ce=!1,be=!1;if(P){const Ye=Ee.get(P);if(Ye.__useDefaultFramebuffer!==void 0)Ie.bindFramebuffer(W.FRAMEBUFFER,null),le=!1;else if(Ye.__webglFramebuffer===void 0)N.setupRenderTarget(P);else if(Ye.__hasExternalTextures)N.rebindTextures(P,Ee.get(P.texture).__webglTexture,Ee.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const Je=P.depthTexture;if(Ye.__boundDepthTexture!==Je){if(Je!==null&&Ee.has(Je)&&(P.width!==Je.image.width||P.height!==Je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(P)}}const ct=P.texture;(ct.isData3DTexture||ct.isDataArrayTexture||ct.isCompressedArrayTexture)&&(be=!0);const dt=Ee.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(dt[q])?K=dt[q][ae]:K=dt[q],Ce=!0):P.samples>0&&N.useMultisampledRTT(P)===!1?K=Ee.get(P).__webglMultisampledFramebuffer:Array.isArray(dt)?K=dt[ae]:K=dt,F.copy(P.viewport),oe.copy(P.scissor),ne=P.scissorTest}else F.copy(k).multiplyScalar(H).floor(),oe.copy(ee).multiplyScalar(H).floor(),ne=Pe;if(Ie.bindFramebuffer(W.FRAMEBUFFER,K)&&le&&Ie.drawBuffers(P,K),Ie.viewport(F),Ie.scissor(oe),Ie.setScissorTest(ne),Ce){const Ye=Ee.get(P.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+q,Ye.__webglTexture,ae)}else if(be){const Ye=Ee.get(P.texture),ct=q||0;W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ye.__webglTexture,ae||0,ct)}R=-1},this.readRenderTargetPixels=function(P,q,ae,le,K,Ce,be){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Qe=Ee.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&be!==void 0&&(Qe=Qe[be]),Qe){Ie.bindFramebuffer(W.FRAMEBUFFER,Qe);try{const Ye=P.texture,ct=Ye.format,dt=Ye.type;if(!ze.textureFormatReadable(ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ze.textureTypeReadable(dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=P.width-le&&ae>=0&&ae<=P.height-K&&W.readPixels(q,ae,le,K,at.convert(ct),at.convert(dt),Ce)}finally{const Ye=O!==null?Ee.get(O).__webglFramebuffer:null;Ie.bindFramebuffer(W.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(P,q,ae,le,K,Ce,be){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Qe=Ee.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&be!==void 0&&(Qe=Qe[be]),Qe){const Ye=P.texture,ct=Ye.format,dt=Ye.type;if(!ze.textureFormatReadable(ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ze.textureTypeReadable(dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(q>=0&&q<=P.width-le&&ae>=0&&ae<=P.height-K){Ie.bindFramebuffer(W.FRAMEBUFFER,Qe);const Je=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Je),W.bufferData(W.PIXEL_PACK_BUFFER,Ce.byteLength,W.STREAM_READ),W.readPixels(q,ae,le,K,at.convert(ct),at.convert(dt),0);const Rt=O!==null?Ee.get(O).__webglFramebuffer:null;Ie.bindFramebuffer(W.FRAMEBUFFER,Rt);const Ut=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await rS(W,Ut,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Je),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Ce),W.deleteBuffer(Je),W.deleteSync(Ut),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,q=null,ae=0){P.isTexture!==!0&&(Ea("WebGLRenderer: copyFramebufferToTexture function signature has changed."),q=arguments[0]||null,P=arguments[1]);const le=Math.pow(2,-ae),K=Math.floor(P.image.width*le),Ce=Math.floor(P.image.height*le),be=q!==null?q.x:0,Qe=q!==null?q.y:0;N.setTexture2D(P,0),W.copyTexSubImage2D(W.TEXTURE_2D,ae,0,0,be,Qe,K,Ce),Ie.unbindTexture()},this.copyTextureToTexture=function(P,q,ae=null,le=null,K=0){P.isTexture!==!0&&(Ea("WebGLRenderer: copyTextureToTexture function signature has changed."),le=arguments[0]||null,P=arguments[1],q=arguments[2],K=arguments[3]||0,ae=null);let Ce,be,Qe,Ye,ct,dt,Je,Rt,Ut;const bt=P.isCompressedTexture?P.mipmaps[K]:P.image;ae!==null?(Ce=ae.max.x-ae.min.x,be=ae.max.y-ae.min.y,Qe=ae.isBox3?ae.max.z-ae.min.z:1,Ye=ae.min.x,ct=ae.min.y,dt=ae.isBox3?ae.min.z:0):(Ce=bt.width,be=bt.height,Qe=bt.depth||1,Ye=0,ct=0,dt=0),le!==null?(Je=le.x,Rt=le.y,Ut=le.z):(Je=0,Rt=0,Ut=0);const xn=at.convert(q.format),vt=at.convert(q.type);let nt;q.isData3DTexture?(N.setTexture3D(q,0),nt=W.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(N.setTexture2DArray(q,0),nt=W.TEXTURE_2D_ARRAY):(N.setTexture2D(q,0),nt=W.TEXTURE_2D),W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,q.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,q.unpackAlignment);const di=W.getParameter(W.UNPACK_ROW_LENGTH),It=W.getParameter(W.UNPACK_IMAGE_HEIGHT),yn=W.getParameter(W.UNPACK_SKIP_PIXELS),fi=W.getParameter(W.UNPACK_SKIP_ROWS),rn=W.getParameter(W.UNPACK_SKIP_IMAGES);W.pixelStorei(W.UNPACK_ROW_LENGTH,bt.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,bt.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Ye),W.pixelStorei(W.UNPACK_SKIP_ROWS,ct),W.pixelStorei(W.UNPACK_SKIP_IMAGES,dt);const Di=P.isDataArrayTexture||P.isData3DTexture,Wt=q.isDataArrayTexture||q.isData3DTexture;if(P.isRenderTargetTexture||P.isDepthTexture){const ei=Ee.get(P),ji=Ee.get(q),bn=Ee.get(ei.__renderTarget),ti=Ee.get(ji.__renderTarget);Ie.bindFramebuffer(W.READ_FRAMEBUFFER,bn.__webglFramebuffer),Ie.bindFramebuffer(W.DRAW_FRAMEBUFFER,ti.__webglFramebuffer);for(let Fn=0;Fn<Qe;Fn++)Di&&W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ee.get(P).__webglTexture,K,dt+Fn),P.isDepthTexture?(Wt&&W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ee.get(q).__webglTexture,K,Ut+Fn),W.blitFramebuffer(Ye,ct,Ce,be,Je,Rt,Ce,be,W.DEPTH_BUFFER_BIT,W.NEAREST)):Wt?W.copyTexSubImage3D(nt,K,Je,Rt,Ut+Fn,Ye,ct,Ce,be):W.copyTexSubImage2D(nt,K,Je,Rt,Ut+Fn,Ye,ct,Ce,be);Ie.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Wt?P.isDataTexture||P.isData3DTexture?W.texSubImage3D(nt,K,Je,Rt,Ut,Ce,be,Qe,xn,vt,bt.data):q.isCompressedArrayTexture?W.compressedTexSubImage3D(nt,K,Je,Rt,Ut,Ce,be,Qe,xn,bt.data):W.texSubImage3D(nt,K,Je,Rt,Ut,Ce,be,Qe,xn,vt,bt):P.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,K,Je,Rt,Ce,be,xn,vt,bt.data):P.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,K,Je,Rt,bt.width,bt.height,xn,bt.data):W.texSubImage2D(W.TEXTURE_2D,K,Je,Rt,Ce,be,xn,vt,bt);W.pixelStorei(W.UNPACK_ROW_LENGTH,di),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,It),W.pixelStorei(W.UNPACK_SKIP_PIXELS,yn),W.pixelStorei(W.UNPACK_SKIP_ROWS,fi),W.pixelStorei(W.UNPACK_SKIP_IMAGES,rn),K===0&&q.generateMipmaps&&W.generateMipmap(nt),Ie.unbindTexture()},this.copyTextureToTexture3D=function(P,q,ae=null,le=null,K=0){return P.isTexture!==!0&&(Ea("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ae=arguments[0]||null,le=arguments[1]||null,P=arguments[2],q=arguments[3],K=arguments[4]||0),Ea('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,q,ae,le,K)},this.initRenderTarget=function(P){Ee.get(P).__webglFramebuffer===void 0&&N.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?N.setTextureCube(P,0):P.isData3DTexture?N.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?N.setTexture2DArray(P,0):N.setTexture2D(P,0),Ie.unbindTexture()},this.resetState=function(){B=0,D=0,O=null,Ie.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return cr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ct._getUnpackColorSpace()}}class _v extends Kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bi,this.environmentIntensity=1,this.environmentRotation=new Bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class gw{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Gd,this.updateRanges=[],this.version=0,this.uuid=Ri()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,a=this.stride;s<a;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ri()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ri()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Pn=new X;class mf{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Pn.fromBufferAttribute(this,t),Pn.applyMatrix4(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Pn.fromBufferAttribute(this,t),Pn.applyNormalMatrix(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Pn.fromBufferAttribute(this,t),Pn.transformDirection(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=wi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Bt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=wi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=wi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=wi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=wi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),i=Bt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),i=Bt(i,this.array),s=Bt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),i=Bt(i,this.array),s=Bt(s,this.array),a=Bt(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=a,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return new Un(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new mf(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const o_=new X,a_=new kt,l_=new kt,_w=new X,c_=new St,uc=new X,Kh=new zi,u_=new St,$h=new Na;class Xd extends Vt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=dg,this.bindMatrix=new St,this.bindMatrixInverse=new St,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new hi),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,uc),this.boundingBox.expandByPoint(uc)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new zi),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,uc),this.boundingSphere.expandByPoint(uc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Kh.copy(this.boundingSphere),Kh.applyMatrix4(s),e.ray.intersectsSphere(Kh)!==!1&&(u_.copy(s).invert(),$h.copy(e.ray).applyMatrix4(u_),!(this.boundingBox!==null&&$h.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,$h)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new kt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);const a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===dg?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===by?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const i=this.skeleton,s=this.geometry;a_.fromBufferAttribute(s.attributes.skinIndex,e),l_.fromBufferAttribute(s.attributes.skinWeight,e),o_.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let a=0;a<4;a++){const c=l_.getComponent(a);if(c!==0){const u=a_.getComponent(a);c_.multiplyMatrices(i.bones[u].matrixWorld,i.boneInverses[u]),t.addScaledVector(_w.copy(o_).applyMatrix4(c_),c)}}return t.applyMatrix4(this.bindMatrixInverse)}}class vv extends Kt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class xv extends ln{constructor(e=null,t=1,i=1,s,a,c,u,d,f=Nn,p=Nn,g,_){super(null,c,u,d,f,p,s,a,g,_),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const h_=new St,vw=new St;class gf{constructor(e=[],t=[]){this.uuid=Ri(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new St)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const i=new St;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let a=0,c=e.length;a<c;a++){const u=e[a]?e[a].matrixWorld:vw;h_.multiplyMatrices(u,t[a]),h_.toArray(i,a*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new gf(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const i=new xv(t,e,e,ui,bi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){const a=e.bones[i];let c=t[a];c===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",a),c=new vv),this.bones.push(c),this.boneInverses.push(new St().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,i=this.boneInverses;for(let s=0,a=t.length;s<a;s++){const c=t[s];e.bones.push(c.uuid);const u=i[s];e.boneInverses.push(u.toArray())}return e}}class qd extends Un{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const so=new St,d_=new St,hc=[],f_=new hi,xw=new St,ga=new Vt,_a=new zi;class Yd extends Vt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new qd(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,xw)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new hi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,so),f_.copy(e.boundingBox).applyMatrix4(so),this.boundingBox.union(f_)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new zi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,so),_a.copy(e.boundingSphere).applyMatrix4(so),this.boundingSphere.union(_a)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,a=i.length+1,c=e*a+1;for(let u=0;u<i.length;u++)i[u]=s[c+u]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(ga.geometry=this.geometry,ga.material=this.material,ga.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_a.copy(this.boundingSphere),_a.applyMatrix4(i),e.ray.intersectsSphere(_a)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,so),d_.multiplyMatrices(i,so),ga.matrixWorld=d_,ga.raycast(e,hc);for(let c=0,u=hc.length;c<u;c++){const d=hc[c];d.instanceId=a,d.object=this,t.push(d)}hc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new qd(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new xv(new Float32Array(s*this.count),s,this.count,of,bi));const a=this.morphTexture.source.data.data;let c=0;for(let f=0;f<i.length;f++)c+=i[f];const u=this.geometry.morphTargetsRelative?1:1-c,d=s*e;a[d]=u,a.set(i,d+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class _f extends Ci{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new ht(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Lc=new X,Ic=new X,p_=new St,va=new Na,dc=new zi,Zh=new X,m_=new X;class vf extends Kt{constructor(e=new Li,t=new _f){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,a=t.count;s<a;s++)Lc.fromBufferAttribute(t,s-1),Ic.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Lc.distanceTo(Ic);e.setAttribute("lineDistance",new Pi(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,a=e.params.Line.threshold,c=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),dc.copy(i.boundingSphere),dc.applyMatrix4(s),dc.radius+=a,e.ray.intersectsSphere(dc)===!1)return;p_.copy(s).invert(),va.copy(e.ray).applyMatrix4(p_);const u=a/((this.scale.x+this.scale.y+this.scale.z)/3),d=u*u,f=this.isLineSegments?2:1,p=i.index,_=i.attributes.position;if(p!==null){const y=Math.max(0,c.start),M=Math.min(p.count,c.start+c.count);for(let E=y,S=M-1;E<S;E+=f){const x=p.getX(E),L=p.getX(E+1),I=fc(this,e,va,d,x,L);I&&t.push(I)}if(this.isLineLoop){const E=p.getX(M-1),S=p.getX(y),x=fc(this,e,va,d,E,S);x&&t.push(x)}}else{const y=Math.max(0,c.start),M=Math.min(_.count,c.start+c.count);for(let E=y,S=M-1;E<S;E+=f){const x=fc(this,e,va,d,E,E+1);x&&t.push(x)}if(this.isLineLoop){const E=fc(this,e,va,d,M-1,y);E&&t.push(E)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,c=s.length;a<c;a++){const u=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=a}}}}}function fc(o,e,t,i,s,a){const c=o.geometry.attributes.position;if(Lc.fromBufferAttribute(c,s),Ic.fromBufferAttribute(c,a),t.distanceSqToSegment(Lc,Ic,Zh,m_)>i)return;Zh.applyMatrix4(o.matrixWorld);const d=e.ray.origin.distanceTo(Zh);if(!(d<e.near||d>e.far))return{distance:d,point:m_.clone().applyMatrix4(o.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:o}}const g_=new X,__=new X;class yv extends vf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let s=0,a=t.count;s<a;s+=2)g_.fromBufferAttribute(t,s),__.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+g_.distanceTo(__);e.setAttribute("lineDistance",new Pi(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class yw extends vf{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Sv extends Ci{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const v_=new St,Kd=new Na,pc=new zi,mc=new X;class Sw extends Kt{constructor(e=new Li,t=new Sv){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,a=e.params.Points.threshold,c=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),pc.copy(i.boundingSphere),pc.applyMatrix4(s),pc.radius+=a,e.ray.intersectsSphere(pc)===!1)return;v_.copy(s).invert(),Kd.copy(e.ray).applyMatrix4(v_);const u=a/((this.scale.x+this.scale.y+this.scale.z)/3),d=u*u,f=i.index,g=i.attributes.position;if(f!==null){const _=Math.max(0,c.start),y=Math.min(f.count,c.start+c.count);for(let M=_,E=y;M<E;M++){const S=f.getX(M);mc.fromBufferAttribute(g,S),x_(mc,S,d,s,e,t,this)}}else{const _=Math.max(0,c.start),y=Math.min(g.count,c.start+c.count);for(let M=_,E=y;M<E;M++)mc.fromBufferAttribute(g,M),x_(mc,M,d,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,c=s.length;a<c;a++){const u=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=a}}}}}function x_(o,e,t,i,s,a,c){const u=Kd.distanceSqToPoint(o);if(u<t){const d=new X;Kd.closestPointToPoint(o,d),d.applyMatrix4(i);const f=s.ray.origin.distanceTo(d);if(f<s.near||f>s.far)return;a.push({distance:f,distanceToRay:Math.sqrt(u),point:d,index:e,face:null,faceIndex:null,barycoord:null,object:c})}}class Mw extends Ci{static get type(){return"ShadowMaterial"}constructor(e){super(),this.isShadowMaterial=!0,this.color=new ht(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}}class wo extends Ci{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=J_,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Hi extends wo{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ft(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return vn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ht(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ht(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ht(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}function gc(o,e,t){return!o||!t&&o.constructor===e?o:typeof e.BYTES_PER_ELEMENT=="number"?new e(o):Array.prototype.slice.call(o)}function Ew(o){return ArrayBuffer.isView(o)&&!(o instanceof DataView)}function Tw(o){function e(s,a){return o[s]-o[a]}const t=o.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function y_(o,e,t){const i=o.length,s=new o.constructor(i);for(let a=0,c=0;c!==i;++a){const u=t[a]*e;for(let d=0;d!==e;++d)s[c++]=o[u+d]}return s}function Mv(o,e,t,i){let s=1,a=o[0];for(;a!==void 0&&a[i]===void 0;)a=o[s++];if(a===void 0)return;let c=a[i];if(c!==void 0)if(Array.isArray(c))do c=a[i],c!==void 0&&(e.push(a.time),t.push.apply(t,c)),a=o[s++];while(a!==void 0);else if(c.toArray!==void 0)do c=a[i],c!==void 0&&(e.push(a.time),c.toArray(t,t.length)),a=o[s++];while(a!==void 0);else do c=a[i],c!==void 0&&(e.push(a.time),t.push(c)),a=o[s++];while(a!==void 0)}class ka{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let i=this._cachedIndex,s=t[i],a=t[i-1];e:{t:{let c;n:{i:if(!(e<s)){for(let u=i+2;;){if(s===void 0){if(e<a)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===u)break;if(a=s,s=t[++i],e<s)break t}c=t.length;break n}if(!(e>=a)){const u=t[1];e<u&&(i=2,a=u);for(let d=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===d)break;if(s=a,a=t[--i-1],e>=a)break t}c=i,i=0;break n}break e}for(;i<c;){const u=i+c>>>1;e<t[u]?c=u:i=u+1}if(s=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,s)}return this.interpolate_(i,a,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=e*s;for(let c=0;c!==s;++c)t[c]=i[a+c];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class ww extends ka{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lo,endingEnd:lo}}intervalChanged_(e,t,i){const s=this.parameterPositions;let a=e-2,c=e+1,u=s[a],d=s[c];if(u===void 0)switch(this.getSettings_().endingStart){case co:a=e,u=2*t-i;break;case Rc:a=s.length-2,u=t+s[a]-s[a+1];break;default:a=e,u=i}if(d===void 0)switch(this.getSettings_().endingEnd){case co:c=e,d=2*i-t;break;case Rc:c=1,d=i+s[1]-s[0];break;default:c=e-1,d=t}const f=(i-t)*.5,p=this.valueSize;this._weightPrev=f/(t-u),this._weightNext=f/(d-i),this._offsetPrev=a*p,this._offsetNext=c*p}interpolate_(e,t,i,s){const a=this.resultBuffer,c=this.sampleValues,u=this.valueSize,d=e*u,f=d-u,p=this._offsetPrev,g=this._offsetNext,_=this._weightPrev,y=this._weightNext,M=(i-t)/(s-t),E=M*M,S=E*M,x=-_*S+2*_*E-_*M,L=(1+_)*S+(-1.5-2*_)*E+(-.5+_)*M+1,I=(-1-y)*S+(1.5+y)*E+.5*M,b=y*S-y*E;for(let Y=0;Y!==u;++Y)a[Y]=x*c[p+Y]+L*c[f+Y]+I*c[d+Y]+b*c[g+Y];return a}}class Ev extends ka{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){const a=this.resultBuffer,c=this.sampleValues,u=this.valueSize,d=e*u,f=d-u,p=(i-t)/(s-t),g=1-p;for(let _=0;_!==u;++_)a[_]=c[f+_]*g+c[d+_]*p;return a}}class Aw extends ka{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class Vi{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=gc(t,this.TimeBufferType),this.values=gc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:gc(e.times,Array),values:gc(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Aw(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ev(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ww(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Pa:t=this.InterpolantFactoryMethodDiscrete;break;case La:t=this.InterpolantFactoryMethodLinear;break;case Sh:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pa;case this.InterpolantFactoryMethodLinear:return La;case this.InterpolantFactoryMethodSmooth:return Sh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){const i=this.times,s=i.length;let a=0,c=s-1;for(;a!==s&&i[a]<e;)++a;for(;c!==-1&&i[c]>t;)--c;if(++c,a!==0||c!==s){a>=c&&(c=Math.max(c,1),a=c-1);const u=this.getValueSize();this.times=i.slice(a,c),this.values=this.values.slice(a*u,c*u)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const i=this.times,s=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let c=null;for(let u=0;u!==a;u++){const d=i[u];if(typeof d=="number"&&isNaN(d)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,u,d),e=!1;break}if(c!==null&&c>d){console.error("THREE.KeyframeTrack: Out of order keys.",this,u,d,c),e=!1;break}c=d}if(s!==void 0&&Ew(s))for(let u=0,d=s.length;u!==d;++u){const f=s[u];if(isNaN(f)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,u,f),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Sh,a=e.length-1;let c=1;for(let u=1;u<a;++u){let d=!1;const f=e[u],p=e[u+1];if(f!==p&&(u!==1||f!==e[0]))if(s)d=!0;else{const g=u*i,_=g-i,y=g+i;for(let M=0;M!==i;++M){const E=t[g+M];if(E!==t[_+M]||E!==t[y+M]){d=!0;break}}}if(d){if(u!==c){e[c]=e[u];const g=u*i,_=c*i;for(let y=0;y!==i;++y)t[_+y]=t[g+y]}++c}}if(a>0){e[c]=e[a];for(let u=a*i,d=c*i,f=0;f!==i;++f)t[d+f]=t[u+f];++c}return c!==e.length?(this.times=e.slice(0,c),this.values=t.slice(0,c*i)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}Vi.prototype.TimeBufferType=Float32Array;Vi.prototype.ValueBufferType=Float32Array;Vi.prototype.DefaultInterpolation=La;class Lo extends Vi{constructor(e,t,i){super(e,t,i)}}Lo.prototype.ValueTypeName="bool";Lo.prototype.ValueBufferType=Array;Lo.prototype.DefaultInterpolation=Pa;Lo.prototype.InterpolantFactoryMethodLinear=void 0;Lo.prototype.InterpolantFactoryMethodSmooth=void 0;class Tv extends Vi{}Tv.prototype.ValueTypeName="color";class Ao extends Vi{}Ao.prototype.ValueTypeName="number";class bw extends ka{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){const a=this.resultBuffer,c=this.sampleValues,u=this.valueSize,d=(i-t)/(s-t);let f=e*u;for(let p=f+u;f!==p;f+=4)Qn.slerpFlat(a,0,c,f-u,c,f,d);return a}}class bo extends Vi{InterpolantFactoryMethodLinear(e){return new bw(this.times,this.values,this.getValueSize(),e)}}bo.prototype.ValueTypeName="quaternion";bo.prototype.InterpolantFactoryMethodSmooth=void 0;class Io extends Vi{constructor(e,t,i){super(e,t,i)}}Io.prototype.ValueTypeName="string";Io.prototype.ValueBufferType=Array;Io.prototype.DefaultInterpolation=Pa;Io.prototype.InterpolantFactoryMethodLinear=void 0;Io.prototype.InterpolantFactoryMethodSmooth=void 0;class Ro extends Vi{}Ro.prototype.ValueTypeName="vector";class $d{constructor(e="",t=-1,i=[],s=uf){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=Ri(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],i=e.tracks,s=1/(e.fps||1);for(let c=0,u=i.length;c!==u;++c)t.push(Cw(i[c]).scale(s));const a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a}static toJSON(e){const t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let a=0,c=i.length;a!==c;++a)t.push(Vi.toJSON(i[a]));return s}static CreateFromMorphTargetSequence(e,t,i,s){const a=t.length,c=[];for(let u=0;u<a;u++){let d=[],f=[];d.push((u+a-1)%a,u,(u+1)%a),f.push(0,1,0);const p=Tw(d);d=y_(d,1,p),f=y_(f,1,p),!s&&d[0]===0&&(d.push(a),f.push(f[0])),c.push(new Ao(".morphTargetInfluences["+t[u].name+"]",d,f).scale(1/i))}return new this(e,-1,c)}static findByName(e,t){let i=e;if(!Array.isArray(e)){const s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){const s={},a=/^([\w-]*?)([\d]+)$/;for(let u=0,d=e.length;u<d;u++){const f=e[u],p=f.name.match(a);if(p&&p.length>1){const g=p[1];let _=s[g];_||(s[g]=_=[]),_.push(f)}}const c=[];for(const u in s)c.push(this.CreateFromMorphTargetSequence(u,s[u],t,i));return c}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const i=function(g,_,y,M,E){if(y.length!==0){const S=[],x=[];Mv(y,S,x,M),S.length!==0&&E.push(new g(_,S,x))}},s=[],a=e.name||"default",c=e.fps||30,u=e.blendMode;let d=e.length||-1;const f=e.hierarchy||[];for(let g=0;g<f.length;g++){const _=f[g].keys;if(!(!_||_.length===0))if(_[0].morphTargets){const y={};let M;for(M=0;M<_.length;M++)if(_[M].morphTargets)for(let E=0;E<_[M].morphTargets.length;E++)y[_[M].morphTargets[E]]=-1;for(const E in y){const S=[],x=[];for(let L=0;L!==_[M].morphTargets.length;++L){const I=_[M];S.push(I.time),x.push(I.morphTarget===E?1:0)}s.push(new Ao(".morphTargetInfluence["+E+"]",S,x))}d=y.length*c}else{const y=".bones["+t[g].name+"]";i(Ro,y+".position",_,"pos",s),i(bo,y+".quaternion",_,"rot",s),i(Ro,y+".scale",_,"scl",s)}}return s.length===0?null:new this(a,d,s,u)}resetDuration(){const e=this.tracks;let t=0;for(let i=0,s=e.length;i!==s;++i){const a=this.tracks[i];t=Math.max(t,a.times[a.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Rw(o){switch(o.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ao;case"vector":case"vector2":case"vector3":case"vector4":return Ro;case"color":return Tv;case"quaternion":return bo;case"bool":case"boolean":return Lo;case"string":return Io}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+o)}function Cw(o){if(o.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Rw(o.type);if(o.times===void 0){const t=[],i=[];Mv(o.keys,t,i,"value"),o.times=t,o.values=i}return e.parse!==void 0?e.parse(o):new e(o.name,o.times,o.values,o.interpolation)}const Wr={enabled:!1,files:{},add:function(o,e){this.enabled!==!1&&(this.files[o]=e)},get:function(o){if(this.enabled!==!1)return this.files[o]},remove:function(o){delete this.files[o]},clear:function(){this.files={}}};class wv{constructor(e,t,i){const s=this;let a=!1,c=0,u=0,d;const f=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(p){u++,a===!1&&s.onStart!==void 0&&s.onStart(p,c,u),a=!0},this.itemEnd=function(p){c++,s.onProgress!==void 0&&s.onProgress(p,c,u),c===u&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(p){s.onError!==void 0&&s.onError(p)},this.resolveURL=function(p){return d?d(p):p},this.setURLModifier=function(p){return d=p,this},this.addHandler=function(p,g){return f.push(p,g),this},this.removeHandler=function(p){const g=f.indexOf(p);return g!==-1&&f.splice(g,2),this},this.getHandler=function(p){for(let g=0,_=f.length;g<_;g+=2){const y=f[g],M=f[g+1];if(y.global&&(y.lastIndex=0),y.test(p))return M}return null}}}const Pw=new wv;class Do{constructor(e){this.manager=e!==void 0?e:Pw,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(s,a){i.load(e,s,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Do.DEFAULT_MATERIAL_NAME="__DEFAULT";const sr={};class Lw extends Error{constructor(e,t){super(e),this.response=t}}class Av extends Do{constructor(e){super(e)}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=Wr.get(e);if(a!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0),a;if(sr[e]!==void 0){sr[e].push({onLoad:t,onProgress:i,onError:s});return}sr[e]=[],sr[e].push({onLoad:t,onProgress:i,onError:s});const c=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),u=this.mimeType,d=this.responseType;fetch(c).then(f=>{if(f.status===200||f.status===0){if(f.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||f.body===void 0||f.body.getReader===void 0)return f;const p=sr[e],g=f.body.getReader(),_=f.headers.get("X-File-Size")||f.headers.get("Content-Length"),y=_?parseInt(_):0,M=y!==0;let E=0;const S=new ReadableStream({start(x){L();function L(){g.read().then(({done:I,value:b})=>{if(I)x.close();else{E+=b.byteLength;const Y=new ProgressEvent("progress",{lengthComputable:M,loaded:E,total:y});for(let B=0,D=p.length;B<D;B++){const O=p[B];O.onProgress&&O.onProgress(Y)}x.enqueue(b),L()}},I=>{x.error(I)})}}});return new Response(S)}else throw new Lw(`fetch for "${f.url}" responded with ${f.status}: ${f.statusText}`,f)}).then(f=>{switch(d){case"arraybuffer":return f.arrayBuffer();case"blob":return f.blob();case"document":return f.text().then(p=>new DOMParser().parseFromString(p,u));case"json":return f.json();default:if(u===void 0)return f.text();{const g=/charset="?([^;"\s]*)"?/i.exec(u),_=g&&g[1]?g[1].toLowerCase():void 0,y=new TextDecoder(_);return f.arrayBuffer().then(M=>y.decode(M))}}}).then(f=>{Wr.add(e,f);const p=sr[e];delete sr[e];for(let g=0,_=p.length;g<_;g++){const y=p[g];y.onLoad&&y.onLoad(f)}}).catch(f=>{const p=sr[e];if(p===void 0)throw this.manager.itemError(e),f;delete sr[e];for(let g=0,_=p.length;g<_;g++){const y=p[g];y.onError&&y.onError(f)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class Iw extends Do{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=this,c=Wr.get(e);if(c!==void 0)return a.manager.itemStart(e),setTimeout(function(){t&&t(c),a.manager.itemEnd(e)},0),c;const u=Ia("img");function d(){p(),Wr.add(e,this),t&&t(this),a.manager.itemEnd(e)}function f(g){p(),s&&s(g),a.manager.itemError(e),a.manager.itemEnd(e)}function p(){u.removeEventListener("load",d,!1),u.removeEventListener("error",f,!1)}return u.addEventListener("load",d,!1),u.addEventListener("error",f,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(u.crossOrigin=this.crossOrigin),a.manager.itemStart(e),u.src=e,u}}class Dw extends Do{constructor(e){super(e)}load(e,t,i,s){const a=new ln,c=new Iw(this.manager);return c.setCrossOrigin(this.crossOrigin),c.setPath(this.path),c.load(e,function(u){a.image=u,a.needsUpdate=!0,t!==void 0&&t(a)},i,s),a}}class kc extends Kt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ht(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Nw extends kc{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ht(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Qh=new St,S_=new X,M_=new X;class xf{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.map=null,this.mapPass=null,this.matrix=new St,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new df,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;S_.setFromMatrixPosition(e.matrixWorld),t.position.copy(S_),M_.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(M_),t.updateMatrixWorld(),Qh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qh),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Qh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Uw extends xf{constructor(){super(new In(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,i=Eo*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,a=e.distance||t.far;(i!==t.fov||s!==t.aspect||a!==t.far)&&(t.fov=i,t.aspect=s,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class kw extends kc{constructor(e,t,i=0,s=Math.PI/3,a=0,c=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.distance=i,this.angle=s,this.penumbra=a,this.decay=c,this.map=null,this.shadow=new Uw}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const E_=new St,xa=new X,Jh=new X;class Fw extends xf{constructor(){super(new In(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ft(4,2),this._viewportCount=6,this._viewports=[new kt(2,1,1,1),new kt(0,1,1,1),new kt(3,1,1,1),new kt(1,1,1,1),new kt(3,0,1,1),new kt(1,0,1,1)],this._cubeDirections=[new X(1,0,0),new X(-1,0,0),new X(0,0,1),new X(0,0,-1),new X(0,1,0),new X(0,-1,0)],this._cubeUps=[new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,0,1),new X(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,s=this.matrix,a=e.distance||i.far;a!==i.far&&(i.far=a,i.updateProjectionMatrix()),xa.setFromMatrixPosition(e.matrixWorld),i.position.copy(xa),Jh.copy(i.position),Jh.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Jh),i.updateMatrixWorld(),s.makeTranslation(-xa.x,-xa.y,-xa.z),E_.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(E_)}}class bv extends kc{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Fw}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Ow extends xf{constructor(){super(new ff(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Zd extends kc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.shadow=new Ow}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Ra{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let i=0,s=e.length;i<s;i++)t+=String.fromCharCode(e[i]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class Bw extends Do{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=this,c=Wr.get(e);if(c!==void 0){if(a.manager.itemStart(e),c.then){c.then(f=>{t&&t(f),a.manager.itemEnd(e)}).catch(f=>{s&&s(f)});return}return setTimeout(function(){t&&t(c),a.manager.itemEnd(e)},0),c}const u={};u.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",u.headers=this.requestHeader;const d=fetch(e,u).then(function(f){return f.blob()}).then(function(f){return createImageBitmap(f,Object.assign(a.options,{colorSpaceConversion:"none"}))}).then(function(f){return Wr.add(e,f),t&&t(f),a.manager.itemEnd(e),f}).catch(function(f){s&&s(f),Wr.remove(e),a.manager.itemError(e),a.manager.itemEnd(e)});Wr.add(e,d),a.manager.itemStart(e)}}class zw{constructor(e,t,i){this.binding=e,this.valueSize=i;let s,a,c;switch(t){case"quaternion":s=this._slerp,a=this._slerpAdditive,c=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":s=this._select,a=this._select,c=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:s=this._lerp,a=this._lerpAdditive,c=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=a,this._setIdentity=c,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const i=this.buffer,s=this.valueSize,a=e*s+s;let c=this.cumulativeWeight;if(c===0){for(let u=0;u!==s;++u)i[a+u]=i[u];c=t}else{c+=t;const u=t/c;this._mixBufferRegion(i,a,0,u,s)}this.cumulativeWeight=c}accumulateAdditive(e){const t=this.buffer,i=this.valueSize,s=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,i=this.buffer,s=e*t+t,a=this.cumulativeWeight,c=this.cumulativeWeightAdditive,u=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,a<1){const d=t*this._origIndex;this._mixBufferRegion(i,s,d,1-a,t)}c>0&&this._mixBufferRegionAdditive(i,s,this._addIndex*t,1,t);for(let d=t,f=t+t;d!==f;++d)if(i[d]!==i[d+t]){u.setValue(i,s);break}}saveOriginalState(){const e=this.binding,t=this.buffer,i=this.valueSize,s=i*this._origIndex;e.getValue(t,s);for(let a=i,c=s;a!==c;++a)t[a]=t[s+a%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,s,a){if(s>=.5)for(let c=0;c!==a;++c)e[t+c]=e[i+c]}_slerp(e,t,i,s){Qn.slerpFlat(e,t,e,t,e,i,s)}_slerpAdditive(e,t,i,s,a){const c=this._workIndex*a;Qn.multiplyQuaternionsFlat(e,c,e,t,e,i),Qn.slerpFlat(e,t,e,t,e,c,s)}_lerp(e,t,i,s,a){const c=1-s;for(let u=0;u!==a;++u){const d=t+u;e[d]=e[d]*c+e[i+u]*s}}_lerpAdditive(e,t,i,s,a){for(let c=0;c!==a;++c){const u=t+c;e[u]=e[u]+e[i+c]*s}}}const yf="\\[\\]\\.:\\/",Hw=new RegExp("["+yf+"]","g"),Sf="[^"+yf+"]",Vw="[^"+yf.replace("\\.","")+"]",Gw=/((?:WC+[\/:])*)/.source.replace("WC",Sf),Ww=/(WCOD+)?/.source.replace("WCOD",Vw),jw=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sf),Xw=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sf),qw=new RegExp("^"+Gw+Ww+jw+Xw+"$"),Yw=["material","materials","bones","map"];class Kw{constructor(e,t,i){const s=i||Ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){const i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=i.length;s!==a;++s)i[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}}class Ft{constructor(e,t,i){this.path=t,this.parsedPath=i||Ft.parseTrackName(t),this.node=Ft.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new Ft.Composite(e,t,i):new Ft(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Hw,"")}static parseTrackName(e){const t=qw.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const a=i.nodeName.substring(s+1);Yw.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){const i=function(a){for(let c=0;c<a.length;c++){const u=a[c];if(u.name===t||u.uuid===t)return u;const d=i(u.children);if(d)return d}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,i=t.objectName,s=t.propertyName;let a=t.propertyIndex;if(e||(e=Ft.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let f=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let p=0;p<e.length;p++)if(e[p].name===f){f=p;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(f!==void 0){if(e[f]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[f]}}const c=e[s];if(c===void 0){const f=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+f+"."+s+" but it wasn't found.",e);return}let u=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?u=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(u=this.Versioning.MatrixWorldNeedsUpdate);let d=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}d=this.BindingType.ArrayElement,this.resolvedProperty=c,this.propertyIndex=a}else c.fromArray!==void 0&&c.toArray!==void 0?(d=this.BindingType.HasFromToArray,this.resolvedProperty=c):Array.isArray(c)?(d=this.BindingType.EntireArray,this.resolvedProperty=c):this.propertyName=s;this.getValue=this.GetterByBindingType[d],this.setValue=this.SetterByBindingTypeAndVersioning[d][u]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Ft.Composite=Kw;Ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ft.prototype.GetterByBindingType=[Ft.prototype._getValue_direct,Ft.prototype._getValue_array,Ft.prototype._getValue_arrayElement,Ft.prototype._getValue_toArray];Ft.prototype.SetterByBindingTypeAndVersioning=[[Ft.prototype._setValue_direct,Ft.prototype._setValue_direct_setNeedsUpdate,Ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_array,Ft.prototype._setValue_array_setNeedsUpdate,Ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_arrayElement,Ft.prototype._setValue_arrayElement_setNeedsUpdate,Ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_fromArray,Ft.prototype._setValue_fromArray_setNeedsUpdate,Ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class $w{constructor(e,t,i=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=s;const a=t.tracks,c=a.length,u=new Array(c),d={endingStart:lo,endingEnd:lo};for(let f=0;f!==c;++f){const p=a[f].createInterpolant(null);u[f]=p,p.settings=d}this._interpolantSettings=d,this._interpolants=u,this._propertyBindings=new Array(c),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Z_,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i){if(e.fadeOut(t),this.fadeIn(t),i){const s=this._clip.duration,a=e._clip.duration,c=a/s,u=s/a;e.warp(1,c,t),this.warp(u,1,t)}return this}crossFadeTo(e,t,i){return e.crossFadeFrom(this,t,i)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){const s=this._mixer,a=s.time,c=this.timeScale;let u=this._timeScaleInterpolant;u===null&&(u=s._lendControlInterpolant(),this._timeScaleInterpolant=u);const d=u.parameterPositions,f=u.sampleValues;return d[0]=a,d[1]=a+i,f[0]=e/c,f[1]=t/c,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,s){if(!this.enabled){this._updateWeight(e);return}const a=this._startTime;if(a!==null){const d=(e-a)*i;d<0||i===0?t=0:(this._startTime=null,t=i*d)}t*=this._updateTimeScale(e);const c=this._updateTime(t),u=this._updateWeight(e);if(u>0){const d=this._interpolants,f=this._propertyBindings;switch(this.blendMode){case Cy:for(let p=0,g=d.length;p!==g;++p)d[p].evaluate(c),f[p].accumulateAdditive(u);break;case uf:default:for(let p=0,g=d.length;p!==g;++p)d[p].evaluate(c),f[p].accumulate(s,u)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const i=this._weightInterpolant;if(i!==null){const s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const i=this._timeScaleInterpolant;if(i!==null){const s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,i=this.loop;let s=this.time+e,a=this._loopCount;const c=i===Ry;if(e===0)return a===-1?s:c&&(a&1)===1?t-s:s;if(i===$_){a===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(a===-1&&(e>=0?(a=0,this._setEndings(!0,this.repetitions===0,c)):this._setEndings(this.repetitions===0,!0,c)),s>=t||s<0){const u=Math.floor(s/t);s-=t*u,a+=Math.abs(u);const d=this.repetitions-a;if(d<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(d===1){const f=e<0;this._setEndings(f,!f,c)}else this._setEndings(!1,!1,c);this._loopCount=a,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:u})}}else this.time=s;if(c&&(a&1)===1)return t-s}return s}_setEndings(e,t,i){const s=this._interpolantSettings;i?(s.endingStart=co,s.endingEnd=co):(e?s.endingStart=this.zeroSlopeAtStart?co:lo:s.endingStart=Rc,t?s.endingEnd=this.zeroSlopeAtEnd?co:lo:s.endingEnd=Rc)}_scheduleFading(e,t,i){const s=this._mixer,a=s.time;let c=this._weightInterpolant;c===null&&(c=s._lendControlInterpolant(),this._weightInterpolant=c);const u=c.parameterPositions,d=c.sampleValues;return u[0]=a,d[0]=t,u[1]=a+e,d[1]=i,this}}const Zw=new Float32Array(1);class Qw extends Yr{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){const i=e._localRoot||this._root,s=e._clip.tracks,a=s.length,c=e._propertyBindings,u=e._interpolants,d=i.uuid,f=this._bindingsByRootAndName;let p=f[d];p===void 0&&(p={},f[d]=p);for(let g=0;g!==a;++g){const _=s[g],y=_.name;let M=p[y];if(M!==void 0)++M.referenceCount,c[g]=M;else{if(M=c[g],M!==void 0){M._cacheIndex===null&&(++M.referenceCount,this._addInactiveBinding(M,d,y));continue}const E=t&&t._propertyBindings[g].binding.parsedPath;M=new zw(Ft.create(i,y,E),_.ValueTypeName,_.getValueSize()),++M.referenceCount,this._addInactiveBinding(M,d,y),c[g]=M}u[g].resultBuffer=M.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const i=(e._localRoot||this._root).uuid,s=e._clip.uuid,a=this._actionsByClip[s];this._bindAction(e,a&&a.knownActions[0]),this._addInactiveAction(e,s,i)}const t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){const a=t[i];a.useCount++===0&&(this._lendBinding(a),a.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){const a=t[i];--a.useCount===0&&(a.restoreOriginalState(),this._takeBackBinding(a))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){const s=this._actions,a=this._actionsByClip;let c=a[t];if(c===void 0)c={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,a[t]=c;else{const u=c.knownActions;e._byClipCacheIndex=u.length,u.push(e)}e._cacheIndex=s.length,s.push(e),c.actionByRoot[i]=e}_removeInactiveAction(e){const t=this._actions,i=t[t.length-1],s=e._cacheIndex;i._cacheIndex=s,t[s]=i,t.pop(),e._cacheIndex=null;const a=e._clip.uuid,c=this._actionsByClip,u=c[a],d=u.knownActions,f=d[d.length-1],p=e._byClipCacheIndex;f._byClipCacheIndex=p,d[p]=f,d.pop(),e._byClipCacheIndex=null;const g=u.actionByRoot,_=(e._localRoot||this._root).uuid;delete g[_],d.length===0&&delete c[a],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){const a=t[i];--a.referenceCount===0&&this._removeInactiveBinding(a)}}_lendAction(e){const t=this._actions,i=e._cacheIndex,s=this._nActiveActions++,a=t[s];e._cacheIndex=s,t[s]=e,a._cacheIndex=i,t[i]=a}_takeBackAction(e){const t=this._actions,i=e._cacheIndex,s=--this._nActiveActions,a=t[s];e._cacheIndex=s,t[s]=e,a._cacheIndex=i,t[i]=a}_addInactiveBinding(e,t,i){const s=this._bindingsByRootAndName,a=this._bindings;let c=s[t];c===void 0&&(c={},s[t]=c),c[i]=e,e._cacheIndex=a.length,a.push(e)}_removeInactiveBinding(e){const t=this._bindings,i=e.binding,s=i.rootNode.uuid,a=i.path,c=this._bindingsByRootAndName,u=c[s],d=t[t.length-1],f=e._cacheIndex;d._cacheIndex=f,t[f]=d,t.pop(),delete u[a],Object.keys(u).length===0&&delete c[s]}_lendBinding(e){const t=this._bindings,i=e._cacheIndex,s=this._nActiveBindings++,a=t[s];e._cacheIndex=s,t[s]=e,a._cacheIndex=i,t[i]=a}_takeBackBinding(e){const t=this._bindings,i=e._cacheIndex,s=--this._nActiveBindings,a=t[s];e._cacheIndex=s,t[s]=e,a._cacheIndex=i,t[i]=a}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let i=e[t];return i===void 0&&(i=new Ev(new Float32Array(2),new Float32Array(2),1,Zw),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){const t=this._controlInterpolants,i=e.__cacheIndex,s=--this._nActiveControlInterpolants,a=t[s];e.__cacheIndex=s,t[s]=e,a.__cacheIndex=i,t[i]=a}clipAction(e,t,i){const s=t||this._root,a=s.uuid;let c=typeof e=="string"?$d.findByName(s,e):e;const u=c!==null?c.uuid:e,d=this._actionsByClip[u];let f=null;if(i===void 0&&(c!==null?i=c.blendMode:i=uf),d!==void 0){const g=d.actionByRoot[a];if(g!==void 0&&g.blendMode===i)return g;f=d.knownActions[0],c===null&&(c=f._clip)}if(c===null)return null;const p=new $w(this,c,t,i);return this._bindAction(p,f),this._addInactiveAction(p,u,a),p}existingAction(e,t){const i=t||this._root,s=i.uuid,a=typeof e=="string"?$d.findByName(i,e):e,c=a?a.uuid:e,u=this._actionsByClip[c];return u!==void 0&&u.actionByRoot[s]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let i=t-1;i>=0;--i)e[i].stop();return this}update(e){e*=this.timeScale;const t=this._actions,i=this._nActiveActions,s=this.time+=e,a=Math.sign(e),c=this._accuIndex^=1;for(let f=0;f!==i;++f)t[f]._update(s,e,a,c);const u=this._bindings,d=this._nActiveBindings;for(let f=0;f!==d;++f)u[f].apply(c);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,i=e.uuid,s=this._actionsByClip,a=s[i];if(a!==void 0){const c=a.knownActions;for(let u=0,d=c.length;u!==d;++u){const f=c[u];this._deactivateAction(f);const p=f._cacheIndex,g=t[t.length-1];f._cacheIndex=null,f._byClipCacheIndex=null,g._cacheIndex=p,t[p]=g,t.pop(),this._removeInactiveBindingsForAction(f)}delete s[i]}}uncacheRoot(e){const t=e.uuid,i=this._actionsByClip;for(const c in i){const u=i[c].actionByRoot,d=u[t];d!==void 0&&(this._deactivateAction(d),this._removeInactiveAction(d))}const s=this._bindingsByRootAndName,a=s[t];if(a!==void 0)for(const c in a){const u=a[c];u.restoreOriginalState(),this._removeInactiveBinding(u)}}uncacheAction(e,t){const i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}}class T_{constructor(e=1,t=0,i=0){return this.radius=e,this.phi=t,this.theta=i,this}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(vn(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Jw extends yv{constructor(e=10,t=10,i=4473924,s=8947848){i=new ht(i),s=new ht(s);const a=t/2,c=e/t,u=e/2,d=[],f=[];for(let _=0,y=0,M=-u;_<=t;_++,M+=c){d.push(-u,0,M,u,0,M),d.push(M,0,-u,M,0,u);const E=_===a?i:s;E.toArray(f,y),y+=3,E.toArray(f,y),y+=3,E.toArray(f,y),y+=3,E.toArray(f,y),y+=3}const p=new Li;p.setAttribute("position",new Pi(d,3)),p.setAttribute("color",new Pi(f,3));const g=new _f({vertexColors:!0,toneMapped:!1});super(p,g),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class eA extends Yr{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:tf}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=tf);function w_(o,e){if(e===Py)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),o;if(e===Vd||e===Q_){let t=o.getIndex();if(t===null){const c=[],u=o.getAttribute("position");if(u!==void 0){for(let d=0;d<u.count;d++)c.push(d);o.setIndex(c),t=o.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),o}const i=t.count-2,s=[];if(e===Vd)for(let c=1;c<=i;c++)s.push(t.getX(0)),s.push(t.getX(c)),s.push(t.getX(c+1));else for(let c=0;c<i;c++)c%2===0?(s.push(t.getX(c)),s.push(t.getX(c+1)),s.push(t.getX(c+2))):(s.push(t.getX(c+2)),s.push(t.getX(c+1)),s.push(t.getX(c)));s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const a=o.clone();return a.setIndex(s),a.clearGroups(),a}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),o}class tA extends Do{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new oA(t)}),this.register(function(t){return new aA(t)}),this.register(function(t){return new gA(t)}),this.register(function(t){return new _A(t)}),this.register(function(t){return new vA(t)}),this.register(function(t){return new cA(t)}),this.register(function(t){return new uA(t)}),this.register(function(t){return new hA(t)}),this.register(function(t){return new dA(t)}),this.register(function(t){return new sA(t)}),this.register(function(t){return new fA(t)}),this.register(function(t){return new lA(t)}),this.register(function(t){return new mA(t)}),this.register(function(t){return new pA(t)}),this.register(function(t){return new iA(t)}),this.register(function(t){return new xA(t)}),this.register(function(t){return new yA(t)})}load(e,t,i,s){const a=this;let c;if(this.resourcePath!=="")c=this.resourcePath;else if(this.path!==""){const f=Ra.extractUrlBase(e);c=Ra.resolveURL(f,this.path)}else c=Ra.extractUrlBase(e);this.manager.itemStart(e);const u=function(f){s?s(f):console.error(f),a.manager.itemError(e),a.manager.itemEnd(e)},d=new Av(this.manager);d.setPath(this.path),d.setResponseType("arraybuffer"),d.setRequestHeader(this.requestHeader),d.setWithCredentials(this.withCredentials),d.load(e,function(f){try{a.parse(f,c,function(p){t(p),a.manager.itemEnd(e)},u)}catch(p){u(p)}},i,u)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let a;const c={},u={},d=new TextDecoder;if(typeof e=="string")a=JSON.parse(e);else if(e instanceof ArrayBuffer)if(d.decode(new Uint8Array(e,0,4))===Rv){try{c[At.KHR_BINARY_GLTF]=new SA(e)}catch(g){s&&s(g);return}a=JSON.parse(c[At.KHR_BINARY_GLTF].content)}else a=JSON.parse(d.decode(e));else a=e;if(a.asset===void 0||a.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const f=new NA(a,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});f.fileLoader.setRequestHeader(this.requestHeader);for(let p=0;p<this.pluginCallbacks.length;p++){const g=this.pluginCallbacks[p](f);g.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),u[g.name]=g,c[g.name]=!0}if(a.extensionsUsed)for(let p=0;p<a.extensionsUsed.length;++p){const g=a.extensionsUsed[p],_=a.extensionsRequired||[];switch(g){case At.KHR_MATERIALS_UNLIT:c[g]=new rA;break;case At.KHR_DRACO_MESH_COMPRESSION:c[g]=new MA(a,this.dracoLoader);break;case At.KHR_TEXTURE_TRANSFORM:c[g]=new EA;break;case At.KHR_MESH_QUANTIZATION:c[g]=new TA;break;default:_.indexOf(g)>=0&&u[g]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+g+'".')}}f.setExtensions(c),f.setPlugins(u),f.parse(i,s)}parseAsync(e,t){const i=this;return new Promise(function(s,a){i.parse(e,t,s,a)})}}function nA(){let o={};return{get:function(e){return o[e]},add:function(e,t){o[e]=t},remove:function(e){delete o[e]},removeAll:function(){o={}}}}const At={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class iA{constructor(e){this.parser=e,this.name=At.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){const a=t[i];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(e){const t=this.parser,i="light:"+e;let s=t.cache.get(i);if(s)return s;const a=t.json,d=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e];let f;const p=new ht(16777215);d.color!==void 0&&p.setRGB(d.color[0],d.color[1],d.color[2],kn);const g=d.range!==void 0?d.range:0;switch(d.type){case"directional":f=new Zd(p),f.target.position.set(0,0,-1),f.add(f.target);break;case"point":f=new bv(p),f.distance=g;break;case"spot":f=new kw(p),f.distance=g,d.spot=d.spot||{},d.spot.innerConeAngle=d.spot.innerConeAngle!==void 0?d.spot.innerConeAngle:0,d.spot.outerConeAngle=d.spot.outerConeAngle!==void 0?d.spot.outerConeAngle:Math.PI/4,f.angle=d.spot.outerConeAngle,f.penumbra=1-d.spot.innerConeAngle/d.spot.outerConeAngle,f.target.position.set(0,0,-1),f.add(f.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+d.type)}return f.position.set(0,0,0),f.decay=2,ar(f,d),d.intensity!==void 0&&(f.intensity=d.intensity),f.name=t.createUniqueName(d.name||"light_"+e),s=Promise.resolve(f),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,i=this.parser,a=i.json.nodes[e],u=(a.extensions&&a.extensions[this.name]||{}).light;return u===void 0?null:this._loadLight(u).then(function(d){return i._getNodeRef(t.cache,u,d)})}}class rA{constructor(){this.name=At.KHR_MATERIALS_UNLIT}getMaterialType(){return ur}extendParams(e,t,i){const s=[];e.color=new ht(1,1,1),e.opacity=1;const a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){const c=a.baseColorFactor;e.color.setRGB(c[0],c[1],c[2],kn),e.opacity=c[3]}a.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",a.baseColorTexture,_n))}return Promise.all(s)}}class sA{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=s.extensions[this.name].emissiveStrength;return a!==void 0&&(t.emissiveIntensity=a),Promise.resolve()}}class oA{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Hi}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],c=s.extensions[this.name];if(c.clearcoatFactor!==void 0&&(t.clearcoat=c.clearcoatFactor),c.clearcoatTexture!==void 0&&a.push(i.assignTexture(t,"clearcoatMap",c.clearcoatTexture)),c.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=c.clearcoatRoughnessFactor),c.clearcoatRoughnessTexture!==void 0&&a.push(i.assignTexture(t,"clearcoatRoughnessMap",c.clearcoatRoughnessTexture)),c.clearcoatNormalTexture!==void 0&&(a.push(i.assignTexture(t,"clearcoatNormalMap",c.clearcoatNormalTexture)),c.clearcoatNormalTexture.scale!==void 0)){const u=c.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ft(u,u)}return Promise.all(a)}}class aA{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_DISPERSION}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Hi}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=s.extensions[this.name];return t.dispersion=a.dispersion!==void 0?a.dispersion:0,Promise.resolve()}}class lA{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Hi}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],c=s.extensions[this.name];return c.iridescenceFactor!==void 0&&(t.iridescence=c.iridescenceFactor),c.iridescenceTexture!==void 0&&a.push(i.assignTexture(t,"iridescenceMap",c.iridescenceTexture)),c.iridescenceIor!==void 0&&(t.iridescenceIOR=c.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),c.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=c.iridescenceThicknessMinimum),c.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=c.iridescenceThicknessMaximum),c.iridescenceThicknessTexture!==void 0&&a.push(i.assignTexture(t,"iridescenceThicknessMap",c.iridescenceThicknessTexture)),Promise.all(a)}}class cA{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_SHEEN}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Hi}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[];t.sheenColor=new ht(0,0,0),t.sheenRoughness=0,t.sheen=1;const c=s.extensions[this.name];if(c.sheenColorFactor!==void 0){const u=c.sheenColorFactor;t.sheenColor.setRGB(u[0],u[1],u[2],kn)}return c.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=c.sheenRoughnessFactor),c.sheenColorTexture!==void 0&&a.push(i.assignTexture(t,"sheenColorMap",c.sheenColorTexture,_n)),c.sheenRoughnessTexture!==void 0&&a.push(i.assignTexture(t,"sheenRoughnessMap",c.sheenRoughnessTexture)),Promise.all(a)}}class uA{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Hi}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],c=s.extensions[this.name];return c.transmissionFactor!==void 0&&(t.transmission=c.transmissionFactor),c.transmissionTexture!==void 0&&a.push(i.assignTexture(t,"transmissionMap",c.transmissionTexture)),Promise.all(a)}}class hA{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_VOLUME}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Hi}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],c=s.extensions[this.name];t.thickness=c.thicknessFactor!==void 0?c.thicknessFactor:0,c.thicknessTexture!==void 0&&a.push(i.assignTexture(t,"thicknessMap",c.thicknessTexture)),t.attenuationDistance=c.attenuationDistance||1/0;const u=c.attenuationColor||[1,1,1];return t.attenuationColor=new ht().setRGB(u[0],u[1],u[2],kn),Promise.all(a)}}class dA{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_IOR}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Hi}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=s.extensions[this.name];return t.ior=a.ior!==void 0?a.ior:1.5,Promise.resolve()}}class fA{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_SPECULAR}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Hi}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],c=s.extensions[this.name];t.specularIntensity=c.specularFactor!==void 0?c.specularFactor:1,c.specularTexture!==void 0&&a.push(i.assignTexture(t,"specularIntensityMap",c.specularTexture));const u=c.specularColorFactor||[1,1,1];return t.specularColor=new ht().setRGB(u[0],u[1],u[2],kn),c.specularColorTexture!==void 0&&a.push(i.assignTexture(t,"specularColorMap",c.specularColorTexture,_n)),Promise.all(a)}}class pA{constructor(e){this.parser=e,this.name=At.EXT_MATERIALS_BUMP}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Hi}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],c=s.extensions[this.name];return t.bumpScale=c.bumpFactor!==void 0?c.bumpFactor:1,c.bumpTexture!==void 0&&a.push(i.assignTexture(t,"bumpMap",c.bumpTexture)),Promise.all(a)}}class mA{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Hi}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],c=s.extensions[this.name];return c.anisotropyStrength!==void 0&&(t.anisotropy=c.anisotropyStrength),c.anisotropyRotation!==void 0&&(t.anisotropyRotation=c.anisotropyRotation),c.anisotropyTexture!==void 0&&a.push(i.assignTexture(t,"anisotropyMap",c.anisotropyTexture)),Promise.all(a)}}class gA{constructor(e){this.parser=e,this.name=At.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const a=s.extensions[this.name],c=t.options.ktx2Loader;if(!c){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,a.source,c)}}class _A{constructor(e){this.parser=e,this.name=At.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,i=this.parser,s=i.json,a=s.textures[e];if(!a.extensions||!a.extensions[t])return null;const c=a.extensions[t],u=s.images[c.source];let d=i.textureLoader;if(u.uri){const f=i.options.manager.getHandler(u.uri);f!==null&&(d=f)}return this.detectSupport().then(function(f){if(f)return i.loadTextureImage(e,c.source,d);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class vA{constructor(e){this.parser=e,this.name=At.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,i=this.parser,s=i.json,a=s.textures[e];if(!a.extensions||!a.extensions[t])return null;const c=a.extensions[t],u=s.images[c.source];let d=i.textureLoader;if(u.uri){const f=i.options.manager.getHandler(u.uri);f!==null&&(d=f)}return this.detectSupport().then(function(f){if(f)return i.loadTextureImage(e,c.source,d);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class xA{constructor(e){this.name=At.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){const s=i.extensions[this.name],a=this.parser.getDependency("buffer",s.buffer),c=this.parser.options.meshoptDecoder;if(!c||!c.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(u){const d=s.byteOffset||0,f=s.byteLength||0,p=s.count,g=s.byteStride,_=new Uint8Array(u,d,f);return c.decodeGltfBufferAsync?c.decodeGltfBufferAsync(p,g,_,s.mode,s.filter).then(function(y){return y.buffer}):c.ready.then(function(){const y=new ArrayBuffer(p*g);return c.decodeGltfBuffer(new Uint8Array(y),p,g,_,s.mode,s.filter),y})})}else return null}}class yA{constructor(e){this.name=At.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const s=t.meshes[i.mesh];for(const f of s.primitives)if(f.mode!==ci.TRIANGLES&&f.mode!==ci.TRIANGLE_STRIP&&f.mode!==ci.TRIANGLE_FAN&&f.mode!==void 0)return null;const c=i.extensions[this.name].attributes,u=[],d={};for(const f in c)u.push(this.parser.getDependency("accessor",c[f]).then(p=>(d[f]=p,d[f])));return u.length<1?null:(u.push(this.parser.createNodeMesh(e)),Promise.all(u).then(f=>{const p=f.pop(),g=p.isGroup?p.children:[p],_=f[0].count,y=[];for(const M of g){const E=new St,S=new X,x=new Qn,L=new X(1,1,1),I=new Yd(M.geometry,M.material,_);for(let b=0;b<_;b++)d.TRANSLATION&&S.fromBufferAttribute(d.TRANSLATION,b),d.ROTATION&&x.fromBufferAttribute(d.ROTATION,b),d.SCALE&&L.fromBufferAttribute(d.SCALE,b),I.setMatrixAt(b,E.compose(S,x,L));for(const b in d)if(b==="_COLOR_0"){const Y=d[b];I.instanceColor=new qd(Y.array,Y.itemSize,Y.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&M.geometry.setAttribute(b,d[b]);Kt.prototype.copy.call(I,M),this.parser.assignFinalMaterial(I),y.push(I)}return p.isGroup?(p.clear(),p.add(...y),p):y[0]}))}}const Rv="glTF",ya=12,A_={JSON:1313821514,BIN:5130562};class SA{constructor(e){this.name=At.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,ya),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Rv)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-ya,a=new DataView(e,ya);let c=0;for(;c<s;){const u=a.getUint32(c,!0);c+=4;const d=a.getUint32(c,!0);if(c+=4,d===A_.JSON){const f=new Uint8Array(e,ya+c,u);this.content=i.decode(f)}else if(d===A_.BIN){const f=ya+c;this.body=e.slice(f,f+u)}c+=u}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class MA{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=At.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const i=this.json,s=this.dracoLoader,a=e.extensions[this.name].bufferView,c=e.extensions[this.name].attributes,u={},d={},f={};for(const p in c){const g=Qd[p]||p.toLowerCase();u[g]=c[p]}for(const p in e.attributes){const g=Qd[p]||p.toLowerCase();if(c[p]!==void 0){const _=i.accessors[e.attributes[p]],y=go[_.componentType];f[g]=y.name,d[g]=_.normalized===!0}}return t.getDependency("bufferView",a).then(function(p){return new Promise(function(g,_){s.decodeDracoFile(p,function(y){for(const M in y.attributes){const E=y.attributes[M],S=d[M];S!==void 0&&(E.normalized=S)}g(y)},u,f,kn,_)})})}}class EA{constructor(){this.name=At.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class TA{constructor(){this.name=At.KHR_MESH_QUANTIZATION}}class Cv extends ka{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=e*s*3+s;for(let c=0;c!==s;c++)t[c]=i[a+c];return t}interpolate_(e,t,i,s){const a=this.resultBuffer,c=this.sampleValues,u=this.valueSize,d=u*2,f=u*3,p=s-t,g=(i-t)/p,_=g*g,y=_*g,M=e*f,E=M-f,S=-2*y+3*_,x=y-_,L=1-S,I=x-_+g;for(let b=0;b!==u;b++){const Y=c[E+b+u],B=c[E+b+d]*p,D=c[M+b+u],O=c[M+b]*p;a[b]=L*Y+I*B+S*D+x*O}return a}}const wA=new Qn;class AA extends Cv{interpolate_(e,t,i,s){const a=super.interpolate_(e,t,i,s);return wA.fromArray(a).normalize().toArray(a),a}}const ci={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},go={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},b_={9728:Nn,9729:Zn,9984:z_,9985:yc,9986:Ma,9987:lr},R_={33071:Gr,33648:bc,10497:yo},ed={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Qd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},zr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},bA={CUBICSPLINE:void 0,LINEAR:La,STEP:Pa},td={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function RA(o){return o.DefaultMaterial===void 0&&(o.DefaultMaterial=new wo({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:dr})),o.DefaultMaterial}function ms(o,e,t){for(const i in t.extensions)o[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function ar(o,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(o.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function CA(o,e,t){let i=!1,s=!1,a=!1;for(let f=0,p=e.length;f<p;f++){const g=e[f];if(g.POSITION!==void 0&&(i=!0),g.NORMAL!==void 0&&(s=!0),g.COLOR_0!==void 0&&(a=!0),i&&s&&a)break}if(!i&&!s&&!a)return Promise.resolve(o);const c=[],u=[],d=[];for(let f=0,p=e.length;f<p;f++){const g=e[f];if(i){const _=g.POSITION!==void 0?t.getDependency("accessor",g.POSITION):o.attributes.position;c.push(_)}if(s){const _=g.NORMAL!==void 0?t.getDependency("accessor",g.NORMAL):o.attributes.normal;u.push(_)}if(a){const _=g.COLOR_0!==void 0?t.getDependency("accessor",g.COLOR_0):o.attributes.color;d.push(_)}}return Promise.all([Promise.all(c),Promise.all(u),Promise.all(d)]).then(function(f){const p=f[0],g=f[1],_=f[2];return i&&(o.morphAttributes.position=p),s&&(o.morphAttributes.normal=g),a&&(o.morphAttributes.color=_),o.morphTargetsRelative=!0,o})}function PA(o,e){if(o.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)o.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(o.morphTargetInfluences.length===t.length){o.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)o.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function LA(o){let e;const t=o.extensions&&o.extensions[At.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+nd(t.attributes):e=o.indices+":"+nd(o.attributes)+":"+o.mode,o.targets!==void 0)for(let i=0,s=o.targets.length;i<s;i++)e+=":"+nd(o.targets[i]);return e}function nd(o){let e="";const t=Object.keys(o).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+o[t[i]]+";";return e}function Jd(o){switch(o){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function IA(o){return o.search(/\.jpe?g($|\?)/i)>0||o.search(/^data\:image\/jpeg/)===0?"image/jpeg":o.search(/\.webp($|\?)/i)>0||o.search(/^data\:image\/webp/)===0?"image/webp":o.search(/\.ktx2($|\?)/i)>0||o.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const DA=new St;class NA{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new nA,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,a=!1,c=-1;if(typeof navigator<"u"){const u=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(u)===!0;const d=u.match(/Version\/(\d+)/);s=i&&d?parseInt(d[1],10):-1,a=u.indexOf("Firefox")>-1,c=a?u.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||a&&c<98?this.textureLoader=new Dw(this.options.manager):this.textureLoader=new Bw(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Av(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const i=this,s=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(c){return c._markDefs&&c._markDefs()}),Promise.all(this._invokeAll(function(c){return c.beforeRoot&&c.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(c){const u={scene:c[0][s.scene||0],scenes:c[0],animations:c[1],cameras:c[2],asset:s.asset,parser:i,userData:{}};return ms(a,u,s),ar(u,s),Promise.all(i._invokeAll(function(d){return d.afterRoot&&d.afterRoot(u)})).then(function(){for(const d of u.scenes)d.updateMatrixWorld();e(u)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,a=t.length;s<a;s++){const c=t[s].joints;for(let u=0,d=c.length;u<d;u++)e[c[u]].isBone=!0}for(let s=0,a=e.length;s<a;s++){const c=e[s];c.mesh!==void 0&&(this._addNodeRef(this.meshCache,c.mesh),c.skin!==void 0&&(i[c.mesh].isSkinnedMesh=!0)),c.camera!==void 0&&this._addNodeRef(this.cameraCache,c.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;const s=i.clone(),a=(c,u)=>{const d=this.associations.get(c);d!=null&&this.associations.set(u,d);for(const[f,p]of c.children.entries())a(p,u.children[f])};return a(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){const s=e(t[i]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const i=[];for(let s=0;s<t.length;s++){const a=e(t[s]);a&&i.push(a)}return i}getDependency(e,t){const i=e+":"+t;let s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(a){return a.loadNode&&a.loadNode(t)});break;case"mesh":s=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(a,c){return i.getDependency(e,c)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[At.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(a,c){i.load(Ra.resolveURL(t.uri,s.path),a,void 0,function(){c(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){const s=t.byteLength||0,a=t.byteOffset||0;return i.slice(a,a+s)})}loadAccessor(e){const t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const c=ed[s.type],u=go[s.componentType],d=s.normalized===!0,f=new u(s.count*c);return Promise.resolve(new Un(f,c,d))}const a=[];return s.bufferView!==void 0?a.push(this.getDependency("bufferView",s.bufferView)):a.push(null),s.sparse!==void 0&&(a.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(a).then(function(c){const u=c[0],d=ed[s.type],f=go[s.componentType],p=f.BYTES_PER_ELEMENT,g=p*d,_=s.byteOffset||0,y=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,M=s.normalized===!0;let E,S;if(y&&y!==g){const x=Math.floor(_/y),L="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+x+":"+s.count;let I=t.cache.get(L);I||(E=new f(u,x*y,s.count*y/p),I=new gw(E,y/p),t.cache.add(L,I)),S=new mf(I,d,_%y/p,M)}else u===null?E=new f(s.count*d):E=new f(u,_,s.count*d),S=new Un(E,d,M);if(s.sparse!==void 0){const x=ed.SCALAR,L=go[s.sparse.indices.componentType],I=s.sparse.indices.byteOffset||0,b=s.sparse.values.byteOffset||0,Y=new L(c[1],I,s.sparse.count*x),B=new f(c[2],b,s.sparse.count*d);u!==null&&(S=new Un(S.array.slice(),S.itemSize,S.normalized)),S.normalized=!1;for(let D=0,O=Y.length;D<O;D++){const R=Y[D];if(S.setX(R,B[D*d]),d>=2&&S.setY(R,B[D*d+1]),d>=3&&S.setZ(R,B[D*d+2]),d>=4&&S.setW(R,B[D*d+3]),d>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}S.normalized=M}return S})}loadTexture(e){const t=this.json,i=this.options,a=t.textures[e].source,c=t.images[a];let u=this.textureLoader;if(c.uri){const d=i.manager.getHandler(c.uri);d!==null&&(u=d)}return this.loadTextureImage(e,a,u)}loadTextureImage(e,t,i){const s=this,a=this.json,c=a.textures[e],u=a.images[t],d=(u.uri||u.bufferView)+":"+c.sampler;if(this.textureCache[d])return this.textureCache[d];const f=this.loadImageSource(t,i).then(function(p){p.flipY=!1,p.name=c.name||u.name||"",p.name===""&&typeof u.uri=="string"&&u.uri.startsWith("data:image/")===!1&&(p.name=u.uri);const _=(a.samplers||{})[c.sampler]||{};return p.magFilter=b_[_.magFilter]||Zn,p.minFilter=b_[_.minFilter]||lr,p.wrapS=R_[_.wrapS]||yo,p.wrapT=R_[_.wrapT]||yo,p.generateMipmaps=!p.isCompressedTexture&&p.minFilter!==Nn&&p.minFilter!==Zn,s.associations.set(p,{textures:e}),p}).catch(function(){return null});return this.textureCache[d]=f,f}loadImageSource(e,t){const i=this,s=this.json,a=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(g=>g.clone());const c=s.images[e],u=self.URL||self.webkitURL;let d=c.uri||"",f=!1;if(c.bufferView!==void 0)d=i.getDependency("bufferView",c.bufferView).then(function(g){f=!0;const _=new Blob([g],{type:c.mimeType});return d=u.createObjectURL(_),d});else if(c.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const p=Promise.resolve(d).then(function(g){return new Promise(function(_,y){let M=_;t.isImageBitmapLoader===!0&&(M=function(E){const S=new ln(E);S.needsUpdate=!0,_(S)}),t.load(Ra.resolveURL(g,a.path),M,void 0,y)})}).then(function(g){return f===!0&&u.revokeObjectURL(d),ar(g,c),g.userData.mimeType=c.mimeType||IA(c.uri),g}).catch(function(g){throw console.error("THREE.GLTFLoader: Couldn't load texture",d),g});return this.sourceCache[e]=p,p}assignTexture(e,t,i,s){const a=this;return this.getDependency("texture",i.index).then(function(c){if(!c)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(c=c.clone(),c.channel=i.texCoord),a.extensions[At.KHR_TEXTURE_TRANSFORM]){const u=i.extensions!==void 0?i.extensions[At.KHR_TEXTURE_TRANSFORM]:void 0;if(u){const d=a.associations.get(c);c=a.extensions[At.KHR_TEXTURE_TRANSFORM].extendTexture(c,u),a.associations.set(c,d)}}return s!==void 0&&(c.colorSpace=s),e[t]=c,c})}assignFinalMaterial(e){const t=e.geometry;let i=e.material;const s=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,c=t.attributes.normal===void 0;if(e.isPoints){const u="PointsMaterial:"+i.uuid;let d=this.cache.get(u);d||(d=new Sv,Ci.prototype.copy.call(d,i),d.color.copy(i.color),d.map=i.map,d.sizeAttenuation=!1,this.cache.add(u,d)),i=d}else if(e.isLine){const u="LineBasicMaterial:"+i.uuid;let d=this.cache.get(u);d||(d=new _f,Ci.prototype.copy.call(d,i),d.color.copy(i.color),d.map=i.map,this.cache.add(u,d)),i=d}if(s||a||c){let u="ClonedMaterial:"+i.uuid+":";s&&(u+="derivative-tangents:"),a&&(u+="vertex-colors:"),c&&(u+="flat-shading:");let d=this.cache.get(u);d||(d=i.clone(),a&&(d.vertexColors=!0),c&&(d.flatShading=!0),s&&(d.normalScale&&(d.normalScale.y*=-1),d.clearcoatNormalScale&&(d.clearcoatNormalScale.y*=-1)),this.cache.add(u,d),this.associations.set(d,this.associations.get(i))),i=d}e.material=i}getMaterialType(){return wo}loadMaterial(e){const t=this,i=this.json,s=this.extensions,a=i.materials[e];let c;const u={},d=a.extensions||{},f=[];if(d[At.KHR_MATERIALS_UNLIT]){const g=s[At.KHR_MATERIALS_UNLIT];c=g.getMaterialType(),f.push(g.extendParams(u,a,t))}else{const g=a.pbrMetallicRoughness||{};if(u.color=new ht(1,1,1),u.opacity=1,Array.isArray(g.baseColorFactor)){const _=g.baseColorFactor;u.color.setRGB(_[0],_[1],_[2],kn),u.opacity=_[3]}g.baseColorTexture!==void 0&&f.push(t.assignTexture(u,"map",g.baseColorTexture,_n)),u.metalness=g.metallicFactor!==void 0?g.metallicFactor:1,u.roughness=g.roughnessFactor!==void 0?g.roughnessFactor:1,g.metallicRoughnessTexture!==void 0&&(f.push(t.assignTexture(u,"metalnessMap",g.metallicRoughnessTexture)),f.push(t.assignTexture(u,"roughnessMap",g.metallicRoughnessTexture))),c=this._invokeOne(function(_){return _.getMaterialType&&_.getMaterialType(e)}),f.push(Promise.all(this._invokeAll(function(_){return _.extendMaterialParams&&_.extendMaterialParams(e,u)})))}a.doubleSided===!0&&(u.side=Ti);const p=a.alphaMode||td.OPAQUE;if(p===td.BLEND?(u.transparent=!0,u.depthWrite=!1):(u.transparent=!1,p===td.MASK&&(u.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&c!==ur&&(f.push(t.assignTexture(u,"normalMap",a.normalTexture)),u.normalScale=new ft(1,1),a.normalTexture.scale!==void 0)){const g=a.normalTexture.scale;u.normalScale.set(g,g)}if(a.occlusionTexture!==void 0&&c!==ur&&(f.push(t.assignTexture(u,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(u.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&c!==ur){const g=a.emissiveFactor;u.emissive=new ht().setRGB(g[0],g[1],g[2],kn)}return a.emissiveTexture!==void 0&&c!==ur&&f.push(t.assignTexture(u,"emissiveMap",a.emissiveTexture,_n)),Promise.all(f).then(function(){const g=new c(u);return a.name&&(g.name=a.name),ar(g,a),t.associations.set(g,{materials:e}),a.extensions&&ms(s,g,a),g})}createUniqueName(e){const t=Ft.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,i=this.extensions,s=this.primitiveCache;function a(u){return i[At.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(u,t).then(function(d){return C_(d,u,t)})}const c=[];for(let u=0,d=e.length;u<d;u++){const f=e[u],p=LA(f),g=s[p];if(g)c.push(g.promise);else{let _;f.extensions&&f.extensions[At.KHR_DRACO_MESH_COMPRESSION]?_=a(f):_=C_(new Li,f,t),s[p]={primitive:f,promise:_},c.push(_)}}return Promise.all(c)}loadMesh(e){const t=this,i=this.json,s=this.extensions,a=i.meshes[e],c=a.primitives,u=[];for(let d=0,f=c.length;d<f;d++){const p=c[d].material===void 0?RA(this.cache):this.getDependency("material",c[d].material);u.push(p)}return u.push(t.loadGeometries(c)),Promise.all(u).then(function(d){const f=d.slice(0,d.length-1),p=d[d.length-1],g=[];for(let y=0,M=p.length;y<M;y++){const E=p[y],S=c[y];let x;const L=f[y];if(S.mode===ci.TRIANGLES||S.mode===ci.TRIANGLE_STRIP||S.mode===ci.TRIANGLE_FAN||S.mode===void 0)x=a.isSkinnedMesh===!0?new Xd(E,L):new Vt(E,L),x.isSkinnedMesh===!0&&x.normalizeSkinWeights(),S.mode===ci.TRIANGLE_STRIP?x.geometry=w_(x.geometry,Q_):S.mode===ci.TRIANGLE_FAN&&(x.geometry=w_(x.geometry,Vd));else if(S.mode===ci.LINES)x=new yv(E,L);else if(S.mode===ci.LINE_STRIP)x=new vf(E,L);else if(S.mode===ci.LINE_LOOP)x=new yw(E,L);else if(S.mode===ci.POINTS)x=new Sw(E,L);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+S.mode);Object.keys(x.geometry.morphAttributes).length>0&&PA(x,a),x.name=t.createUniqueName(a.name||"mesh_"+e),ar(x,a),S.extensions&&ms(s,x,S),t.assignFinalMaterial(x),g.push(x)}for(let y=0,M=g.length;y<M;y++)t.associations.set(g[y],{meshes:e,primitives:y});if(g.length===1)return a.extensions&&ms(s,g[0],a),g[0];const _=new xs;a.extensions&&ms(s,_,a),t.associations.set(_,{meshes:e});for(let y=0,M=g.length;y<M;y++)_.add(g[y]);return _})}loadCamera(e){let t;const i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new In(Pc.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new ff(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),ar(t,i),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],i=[];for(let s=0,a=t.joints.length;s<a;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){const a=s.pop(),c=s,u=[],d=[];for(let f=0,p=c.length;f<p;f++){const g=c[f];if(g){u.push(g);const _=new St;a!==null&&_.fromArray(a.array,f*16),d.push(_)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[f])}return new gf(u,d)})}loadAnimation(e){const t=this.json,i=this,s=t.animations[e],a=s.name?s.name:"animation_"+e,c=[],u=[],d=[],f=[],p=[];for(let g=0,_=s.channels.length;g<_;g++){const y=s.channels[g],M=s.samplers[y.sampler],E=y.target,S=E.node,x=s.parameters!==void 0?s.parameters[M.input]:M.input,L=s.parameters!==void 0?s.parameters[M.output]:M.output;E.node!==void 0&&(c.push(this.getDependency("node",S)),u.push(this.getDependency("accessor",x)),d.push(this.getDependency("accessor",L)),f.push(M),p.push(E))}return Promise.all([Promise.all(c),Promise.all(u),Promise.all(d),Promise.all(f),Promise.all(p)]).then(function(g){const _=g[0],y=g[1],M=g[2],E=g[3],S=g[4],x=[];for(let L=0,I=_.length;L<I;L++){const b=_[L],Y=y[L],B=M[L],D=E[L],O=S[L];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();const R=i._createAnimationTracks(b,Y,B,D,O);if(R)for(let A=0;A<R.length;A++)x.push(R[A])}return new $d(a,void 0,x)})}createNodeMesh(e){const t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(a){const c=i._getNodeRef(i.meshCache,s.mesh,a);return s.weights!==void 0&&c.traverse(function(u){if(u.isMesh)for(let d=0,f=s.weights.length;d<f;d++)u.morphTargetInfluences[d]=s.weights[d]}),c})}loadNode(e){const t=this.json,i=this,s=t.nodes[e],a=i._loadNodeShallow(e),c=[],u=s.children||[];for(let f=0,p=u.length;f<p;f++)c.push(i.getDependency("node",u[f]));const d=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([a,Promise.all(c),d]).then(function(f){const p=f[0],g=f[1],_=f[2];_!==null&&p.traverse(function(y){y.isSkinnedMesh&&y.bind(_,DA)});for(let y=0,M=g.length;y<M;y++)p.add(g[y]);return p})}_loadNodeShallow(e){const t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const a=t.nodes[e],c=a.name?s.createUniqueName(a.name):"",u=[],d=s._invokeOne(function(f){return f.createNodeMesh&&f.createNodeMesh(e)});return d&&u.push(d),a.camera!==void 0&&u.push(s.getDependency("camera",a.camera).then(function(f){return s._getNodeRef(s.cameraCache,a.camera,f)})),s._invokeAll(function(f){return f.createNodeAttachment&&f.createNodeAttachment(e)}).forEach(function(f){u.push(f)}),this.nodeCache[e]=Promise.all(u).then(function(f){let p;if(a.isBone===!0?p=new vv:f.length>1?p=new xs:f.length===1?p=f[0]:p=new Kt,p!==f[0])for(let g=0,_=f.length;g<_;g++)p.add(f[g]);if(a.name&&(p.userData.name=a.name,p.name=c),ar(p,a),a.extensions&&ms(i,p,a),a.matrix!==void 0){const g=new St;g.fromArray(a.matrix),p.applyMatrix4(g)}else a.translation!==void 0&&p.position.fromArray(a.translation),a.rotation!==void 0&&p.quaternion.fromArray(a.rotation),a.scale!==void 0&&p.scale.fromArray(a.scale);return s.associations.has(p)||s.associations.set(p,{}),s.associations.get(p).nodes=e,p}),this.nodeCache[e]}loadScene(e){const t=this.extensions,i=this.json.scenes[e],s=this,a=new xs;i.name&&(a.name=s.createUniqueName(i.name)),ar(a,i),i.extensions&&ms(t,a,i);const c=i.nodes||[],u=[];for(let d=0,f=c.length;d<f;d++)u.push(s.getDependency("node",c[d]));return Promise.all(u).then(function(d){for(let p=0,g=d.length;p<g;p++)a.add(d[p]);const f=p=>{const g=new Map;for(const[_,y]of s.associations)(_ instanceof Ci||_ instanceof ln)&&g.set(_,y);return p.traverse(_=>{const y=s.associations.get(_);y!=null&&g.set(_,y)}),g};return s.associations=f(a),a})}_createAnimationTracks(e,t,i,s,a){const c=[],u=e.name?e.name:e.uuid,d=[];zr[a.path]===zr.weights?e.traverse(function(_){_.morphTargetInfluences&&d.push(_.name?_.name:_.uuid)}):d.push(u);let f;switch(zr[a.path]){case zr.weights:f=Ao;break;case zr.rotation:f=bo;break;case zr.position:case zr.scale:f=Ro;break;default:switch(i.itemSize){case 1:f=Ao;break;case 2:case 3:default:f=Ro;break}break}const p=s.interpolation!==void 0?bA[s.interpolation]:La,g=this._getArrayFromAccessor(i);for(let _=0,y=d.length;_<y;_++){const M=new f(d[_]+"."+zr[a.path],t.array,g,p);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(M),c.push(M)}return c}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const i=Jd(t.constructor),s=new Float32Array(t.length);for(let a=0,c=t.length;a<c;a++)s[a]=t[a]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){const s=this instanceof bo?AA:Cv;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function UA(o,e,t){const i=e.attributes,s=new hi;if(i.POSITION!==void 0){const u=t.json.accessors[i.POSITION],d=u.min,f=u.max;if(d!==void 0&&f!==void 0){if(s.set(new X(d[0],d[1],d[2]),new X(f[0],f[1],f[2])),u.normalized){const p=Jd(go[u.componentType]);s.min.multiplyScalar(p),s.max.multiplyScalar(p)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const a=e.targets;if(a!==void 0){const u=new X,d=new X;for(let f=0,p=a.length;f<p;f++){const g=a[f];if(g.POSITION!==void 0){const _=t.json.accessors[g.POSITION],y=_.min,M=_.max;if(y!==void 0&&M!==void 0){if(d.setX(Math.max(Math.abs(y[0]),Math.abs(M[0]))),d.setY(Math.max(Math.abs(y[1]),Math.abs(M[1]))),d.setZ(Math.max(Math.abs(y[2]),Math.abs(M[2]))),_.normalized){const E=Jd(go[_.componentType]);d.multiplyScalar(E)}u.max(d)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(u)}o.boundingBox=s;const c=new zi;s.getCenter(c.center),c.radius=s.min.distanceTo(s.max)/2,o.boundingSphere=c}function C_(o,e,t){const i=e.attributes,s=[];function a(c,u){return t.getDependency("accessor",c).then(function(d){o.setAttribute(u,d)})}for(const c in i){const u=Qd[c]||c.toLowerCase();u in o.attributes||s.push(a(i[c],u))}if(e.indices!==void 0&&!o.index){const c=t.getDependency("accessor",e.indices).then(function(u){o.setIndex(u)});s.push(c)}return Ct.workingColorSpace!==kn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ct.workingColorSpace}" not supported.`),ar(o,e),UA(o,e,t),Promise.all(s).then(function(){return e.targets!==void 0?CA(o,e.targets,t):o})}const P_={type:"change"},Mf={type:"start"},Pv={type:"end"},_c=new Na,L_=new Hr,kA=Math.cos(70*Pc.DEG2RAD),an=new X,Wn=2*Math.PI,Gt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},id=1e-6;class FA extends eA{constructor(e,t=null){super(e,t),this.state=Gt.NONE,this.enabled=!0,this.target=new X,this.cursor=new X,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ho.ROTATE,MIDDLE:ho.DOLLY,RIGHT:ho.PAN},this.touches={ONE:ao.ROTATE,TWO:ao.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new X,this._lastQuaternion=new Qn,this._lastTargetPosition=new X,this._quat=new Qn().setFromUnitVectors(e.up,new X(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new T_,this._sphericalDelta=new T_,this._scale=1,this._panOffset=new X,this._rotateStart=new ft,this._rotateEnd=new ft,this._rotateDelta=new ft,this._panStart=new ft,this._panEnd=new ft,this._panDelta=new ft,this._dollyStart=new ft,this._dollyEnd=new ft,this._dollyDelta=new ft,this._dollyDirection=new X,this._mouse=new ft,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=BA.bind(this),this._onPointerDown=OA.bind(this),this._onPointerUp=zA.bind(this),this._onContextMenu=qA.bind(this),this._onMouseWheel=GA.bind(this),this._onKeyDown=WA.bind(this),this._onTouchStart=jA.bind(this),this._onTouchMove=XA.bind(this),this._onMouseDown=HA.bind(this),this._onMouseMove=VA.bind(this),this._interceptControlDown=YA.bind(this),this._interceptControlUp=KA.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(P_),this.update(),this.state=Gt.NONE}update(e=null){const t=this.object.position;an.copy(t).sub(this.target),an.applyQuaternion(this._quat),this._spherical.setFromVector3(an),this.autoRotate&&this.state===Gt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Wn:i>Math.PI&&(i-=Wn),s<-Math.PI?s+=Wn:s>Math.PI&&(s-=Wn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const c=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=c!=this._spherical.radius}if(an.setFromSpherical(this._spherical),an.applyQuaternion(this._quatInverse),t.copy(this.target).add(an),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let c=null;if(this.object.isPerspectiveCamera){const u=an.length();c=this._clampDistance(u*this._scale);const d=u-c;this.object.position.addScaledVector(this._dollyDirection,d),this.object.updateMatrixWorld(),a=!!d}else if(this.object.isOrthographicCamera){const u=new X(this._mouse.x,this._mouse.y,0);u.unproject(this.object);const d=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=d!==this.object.zoom;const f=new X(this._mouse.x,this._mouse.y,0);f.unproject(this.object),this.object.position.sub(f).add(u),this.object.updateMatrixWorld(),c=an.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;c!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(c).add(this.object.position):(_c.origin.copy(this.object.position),_c.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(_c.direction))<kA?this.object.lookAt(this.target):(L_.setFromNormalAndCoplanarPoint(this.object.up,this.target),_c.intersectPlane(L_,this.target))))}else if(this.object.isOrthographicCamera){const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),c!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>id||8*(1-this._lastQuaternion.dot(this.object.quaternion))>id||this._lastTargetPosition.distanceToSquared(this.target)>id?(this.dispatchEvent(P_),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Wn/60*this.autoRotateSpeed*e:Wn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){an.setFromMatrixColumn(t,0),an.multiplyScalar(-e),this._panOffset.add(an)}_panUp(e,t){this.screenSpacePanning===!0?an.setFromMatrixColumn(t,1):(an.setFromMatrixColumn(t,0),an.crossVectors(this.object.up,an)),an.multiplyScalar(e),this._panOffset.add(an)}_pan(e,t){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;an.copy(s).sub(this.target);let a=an.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*a/i.clientHeight,this.object.matrix),this._panUp(2*t*a/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=e-i.left,a=t-i.top,c=i.width,u=i.height;this._mouse.x=s/c*2-1,this._mouse.y=-(a/u)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Wn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Wn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(Wn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-Wn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(Wn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-Wn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,a=Math.sqrt(i*i+s*s);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),a=.5*(e.pageY+i.y);this._rotateEnd.set(s,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Wn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Wn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,a=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const c=(e.pageX+t.x)*.5,u=(e.pageY+t.y)*.5;this._updateZoomParameters(c,u)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ft,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function OA(o){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(o.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(o)&&(this._addPointer(o),o.pointerType==="touch"?this._onTouchStart(o):this._onMouseDown(o)))}function BA(o){this.enabled!==!1&&(o.pointerType==="touch"?this._onTouchMove(o):this._onMouseMove(o))}function zA(o){switch(this._removePointer(o),this._pointers.length){case 0:this.domElement.releasePointerCapture(o.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Pv),this.state=Gt.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function HA(o){let e;switch(o.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ho.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(o),this.state=Gt.DOLLY;break;case ho.ROTATE:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Gt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Gt.ROTATE}break;case ho.PAN:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Gt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Gt.PAN}break;default:this.state=Gt.NONE}this.state!==Gt.NONE&&this.dispatchEvent(Mf)}function VA(o){switch(this.state){case Gt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(o);break;case Gt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(o);break;case Gt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(o);break}}function GA(o){this.enabled===!1||this.enableZoom===!1||this.state!==Gt.NONE||(o.preventDefault(),this.dispatchEvent(Mf),this._handleMouseWheel(this._customWheelEvent(o)),this.dispatchEvent(Pv))}function WA(o){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(o)}function jA(o){switch(this._trackPointer(o),this._pointers.length){case 1:switch(this.touches.ONE){case ao.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(o),this.state=Gt.TOUCH_ROTATE;break;case ao.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(o),this.state=Gt.TOUCH_PAN;break;default:this.state=Gt.NONE}break;case 2:switch(this.touches.TWO){case ao.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(o),this.state=Gt.TOUCH_DOLLY_PAN;break;case ao.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(o),this.state=Gt.TOUCH_DOLLY_ROTATE;break;default:this.state=Gt.NONE}break;default:this.state=Gt.NONE}this.state!==Gt.NONE&&this.dispatchEvent(Mf)}function XA(o){switch(this._trackPointer(o),this.state){case Gt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(o),this.update();break;case Gt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(o),this.update();break;case Gt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(o),this.update();break;case Gt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(o),this.update();break;default:this.state=Gt.NONE}}function qA(o){this.enabled!==!1&&o.preventDefault()}function YA(o){o.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function KA(o){o.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class $A extends _v{constructor(){super();const e=new Co;e.deleteAttribute("uv");const t=new wo({side:Dn}),i=new wo,s=new bv(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const a=new Vt(e,t);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);const c=new Vt(e,i);c.position.set(-10.906,2.009,1.846),c.rotation.set(0,-.195,0),c.scale.set(2.328,7.905,4.651),this.add(c);const u=new Vt(e,i);u.position.set(-5.607,-.754,-.758),u.rotation.set(0,.994,0),u.scale.set(1.97,1.534,3.955),this.add(u);const d=new Vt(e,i);d.position.set(6.167,.857,7.803),d.rotation.set(0,.561,0),d.scale.set(3.927,6.285,3.687),this.add(d);const f=new Vt(e,i);f.position.set(-2.017,.018,6.124),f.rotation.set(0,.333,0),f.scale.set(2.002,4.566,2.064),this.add(f);const p=new Vt(e,i);p.position.set(2.291,-.756,-2.621),p.rotation.set(0,-.286,0),p.scale.set(1.546,1.552,1.496),this.add(p);const g=new Vt(e,i);g.position.set(-2.193,-.369,-5.547),g.rotation.set(0,.516,0),g.scale.set(3.875,3.487,2.986),this.add(g);const _=new Vt(e,oo(50));_.position.set(-16.116,14.37,8.208),_.scale.set(.1,2.428,2.739),this.add(_);const y=new Vt(e,oo(50));y.position.set(-16.109,18.021,-8.207),y.scale.set(.1,2.425,2.751),this.add(y);const M=new Vt(e,oo(17));M.position.set(14.904,12.198,-1.832),M.scale.set(.15,4.265,6.331),this.add(M);const E=new Vt(e,oo(43));E.position.set(-.462,8.89,14.52),E.scale.set(4.38,5.441,.088),this.add(E);const S=new Vt(e,oo(20));S.position.set(3.235,11.486,-12.541),S.scale.set(2.5,2,.1),this.add(S);const x=new Vt(e,oo(100));x.position.set(0,20,0),x.scale.set(1,.1,1),this.add(x)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function oo(o){const e=new ur;return e.color.setScalar(o),e}const ZA={home:[.43,.16,1],front:[0,0,1],back:[0,0,-1],left:[-1,0,0],right:[1,0,0],top:[0,1,1e-5]},Ei=()=>new X,Lv={light:1,pale:!1,grid:!0,orbit:!1,mode:"original"};function I_(o){const e=new Set,t=new Set;o.traverse(i=>{var a,c;const s=i;(a=s.geometry)==null||a.dispose(),(c=s.skeleton)==null||c.dispose(),s.material&&[s.material].flat().forEach(u=>e.add(u))}),e.forEach(i=>{for(const s of Object.values(i))s instanceof ln&&t.add(s);i.dispose()}),t.forEach(i=>{typeof ImageBitmap<"u"&&i.image instanceof ImageBitmap&&i.image.close(),i.dispose()})}async function QA(o,e){if(new URL(o,location.href).origin!==location.origin)throw Error("Origin");const t=await fetch(o,{signal:e,redirect:"error",mode:"same-origin"});if(!t.ok)throw Error("Missing");const i=await t.arrayBuffer(),s=new DataView(i);if(s.getUint32(0,!0)!==1179937895||s.getUint32(16,!0)!==1313821514)throw Error("GLB");const a=JSON.parse(new TextDecoder().decode(new Uint8Array(i,20,s.getUint32(12,!0))));for(const u of[...a.buffers??[],...a.images??[]])if(u.uri!==void 0&&!/^data:(image\/(png|jpeg|webp|avif)|application\/(octet-stream|gltf-buffer));base64,/i.test(u.uri))throw Error("External");const c=new wv;return c.setURLModifier(u=>{if(!/^(blob:|data:)/i.test(u))throw Error("External");return u}),new tA(c).parseAsync(i,"")}function JA(o,e,t,i,s){const a=new AbortController,c=new _v,u=new In(33,1,.001,1e3),d=new mw({alpha:!0,antialias:!0});d.setPixelRatio(Math.min(devicePixelRatio,2)),d.shadowMap.enabled=!0,d.shadowMap.type=k_,d.toneMapping=O_;const f=d.domElement;o.appendChild(f);const p=new FA(u,f);p.autoRotateSpeed=1.25,p.zoomToCursor=!0;const g=Ei(),_=new hi,y=new wo({color:12371674,roughness:.63,side:Ti}),M=new ur({color:11443455,wireframe:!0}),E=new Map;let S,x,L,I,b,Y=[],B=Lv,D=1,O=!1,R=!1,A=!1,F=0,oe=0,ne=0,fe="model";const pe=new Set,ie=new Set,he=new Set,H=new Map,ue=[],re=new Vt(new Ua(1,1),new Mw({opacity:.32}));function k(){if(!b)return;b.updateMatrixWorld(!0);const De=new hi,xe=new hi;if(_.makeEmpty(),ue.length=0,E.forEach((ze,Ie)=>{if(!Ie.visible||fe==="face"&&!ie.has(Ie)&&!pe.has(Ie))return;Ie instanceof Xd&&Ie.skeleton.update(),De.makeEmpty();const it=Ei();for(let Ee=0;Ee<Ie.geometry.attributes.position.count;Ee++)De.expandByPoint(Ie.getVertexPosition(Ee,it).applyMatrix4(Ie.matrixWorld));if(Ie instanceof Yd&&De.setFromObject(Ie),!De.isEmpty()){pe.has(Ie)&&xe.union(De),_.union(De);for(let Ee=0;Ee<8;Ee++)ue.push(Ei().set((Ee&1?De.max:De.min).x,(Ee&2?De.max:De.min).y,(Ee&4?De.max:De.min).z))}}),_.isEmpty()&&_.setFromObject(b,!0),_.getCenter(g),fe==="face"&&!xe.isEmpty()){const ze=xe.getSize(Ei()).x;if(ze>.01*D){xe.getCenter(g);const Ie=Math.max(.07*D,ze*.94);ue.length=0;for(const it of[-Ie,Ie])for(const Ee of[-Ie,Ie])ue.push(g.clone().add(Ei().set(it,Ee,0)))}}}function ee(De){fe=De,E.forEach((xe,ze)=>{ze.visible=fe!=="weapon"||he.has(ze)}),re.visible=fe==="model",S.visible=B.grid&&re.visible,p.autoRotate=!1,$e(De==="model"?"home":"front")}const Pe=new Zd(16772568,2.25),J=new Zd(13425407,2.65),me=new Nw(15134719,14076140,.72);c.add(Pe,Pe.target,J,J.target,me);function Z(){!F&&!A&&!document.hidden&&b&&(F=requestAnimationFrame(de))}function de(De){F=0;const xe=oe?Math.min(.1,(De-oe)/1e3):0;oe=De,I&&!I.paused&&(L==null||L.update(xe),i(I.time)),p.autoRotate&&p.update(xe),d.render(c,u),p.autoRotate||I&&!I.paused?Z():oe=0}function Te(){document.hidden?(cancelAnimationFrame(F),F=oe=0):Z()}function Ue(De){B=De,p.autoRotate=De.orbit,d.toneMappingExposure=De.light,S&&(S.visible=De.grid&&re.visible,S.material.opacity=De.pale?.32:.22),M.color.set(De.pale?4797084:11972607),E.forEach((xe,ze)=>{ze.material=De.mode==="original"?xe:De.mode==="wire"?M:y}),Z()}function $e(De="fit",xe=!1){if(!b||!o.clientHeight||!o.clientWidth)return;xe||k();const ze=De==="fit"?u.position.clone().sub(p.target).normalize():Ei().fromArray(De==="home"&&O?[.17,1,.43]:De==="home"&&R?[.16,.17,1]:ZA[De]).normalize(),Ie=Ei().crossVectors(u.up,ze).normalize(),it=Ei().crossVectors(ze,Ie),Ee=Math.tan(Pc.degToRad(u.fov/2));let N=0;for(const w of ue){const Q=w.clone().sub(g);N=Math.max(N,Q.dot(ze)+Math.max(Math.abs(Q.dot(Ie))/u.aspect,Math.abs(Q.dot(it)))*1.09/Ee)}if(xe&&ne){const w=p.getDistance()*N/ne;u.position.copy(p.target).addScaledVector(ze,w)}else p.target.copy(g),u.position.copy(g).addScaledVector(ze,N);ne=N,p.update(),Z()}function Mt(){const De=o.clientWidth,xe=o.clientHeight;if(!De||!xe)return;d.setSize(De,xe,!1);const ze=Math.min(80,xe*.18);u.setViewOffset(De,xe,0,ze*.22,De,xe),u.zoom=1-ze/xe,u.updateProjectionMatrix(),$e("fit",!0)}const xt=new ResizeObserver(Mt);xt.observe(o),p.addEventListener("change",Z),document.addEventListener("visibilitychange",Te),f.addEventListener("webglcontextlost",s),Mt(),QA(e,a.signal).then(De=>{if(A){De.scenes.forEach(I_);return}b=De.scene,c.add(b),Y=De.animations.filter(Ee=>Number.isFinite(Ee.duration)&&Ee.duration>0),L=new Qw(b),_.setFromObject(b,!0),_.getCenter(g);const xe=_.getSize(Ei());if(D=Math.max(...xe.toArray()),!(D>0&&Number.isFinite(D)))throw Error("Bounds");let ze=0;if(b.traverse(Ee=>{var N,w;if(Ee instanceof Vt){E.set(Ee,Ee.material),Ee instanceof Xd&&(Ee.frustumCulled=!1),Ee.morphTargetInfluences&&H.set(Ee,Ee.morphTargetInfluences.slice());const Q=[Ee.name,Ee.geometry.name,((N=Ee.parent)==null?void 0:N.name)??""];Q.some(_e=>/^(Leafspring|Moonwake|Fantasy|Staff|Greatsword|Bow|Longbow|Nock|Arrow|StringBow|Weapon[._-])/i.test(_e))?he.add(Ee):Q.some(_e=>/iris|pupil|sclera|eyewhite|eye_white|eye[. _-]|^eyes?$|connguo/i.test(_e))?pe.add(Ee):Q.some(_e=>/face|cranium|skull|^head($|[._-])/i.test(_e))&&ie.add(Ee),ze+=Math.floor((((w=Ee.geometry.index)==null?void 0:w.count)??Ee.geometry.attributes.position.count)/3)*(Ee instanceof Yd?Ee.count:1),Ee.castShadow=!0,Ee.receiveShadow=!0}}),!ze)throw Error("Geometry");R=!!b.getObjectByName("BowNock"),O=!!b.getObjectByName("Artwork")&&xe.y<.3*D;const Ie=new $A,it=new Wd(d);x=it.fromScene(Ie,.04),c.environment=x.texture,c.environmentIntensity=.52,it.dispose(),Ie.dispose(),Pe.position.copy(g).addScaledVector(Ei().set(-2,4,2),D),J.position.copy(g).addScaledVector(Ei().set(2,2,-3),D),J.target.position.copy(g),Pe.target.position.copy(g),Pe.castShadow=!0,Pe.shadow.mapSize.set(1024,1024),Object.assign(Pe.shadow.camera,{left:-D,right:D,top:D,bottom:-D,near:.1*D,far:8*D}),Pe.shadow.camera.updateProjectionMatrix(),Pe.shadow.normalBias=D*.002,Pe.shadow.bias=-25e-5,re.scale.setScalar(D*8),re.rotation.x=-Math.PI/2,re.position.set(g.x,_.min.y-.001*D,g.z),re.receiveShadow=!0,S=new Jw(D*8,64,7767202,5859976),S.position.copy(re.position),S.material.transparent=!0,S.material.depthWrite=!1,c.add(S,re),p.minDistance=.04*D,p.maxDistance=30*D,u.near=.003*D,u.far=100*D,u.updateProjectionMatrix(),Ue(B),$e("home"),t({face:!!(pe.size||ie.size),weapon:he.size>0&&he.size<E.size,triangles:ze,dimensions:xe.toArray().map(Ee=>Number(Ee.toPrecision(3))).join(" × ")+" m",clips:Y})}).catch(()=>{A||s()});function Nt(De){L==null||L.stopAllAction(),L&&(L.time=0),I=void 0,H.forEach((xe,ze)=>xe.forEach((Ie,it)=>{ze.morphTargetInfluences[it]=Ie})),i(0),Z(),!(!L||!Y[De])&&(I=L.clipAction(Y[De]).reset().play(),I.clampWhenFinished=!0,I.paused=!0,L.update(0),i(0),Z())}function W(De){if(!I)return;const xe=I.paused;I.paused=!0,I.time=Pc.clamp(De,0,I.getClip().duration),L==null||L.update(0),I.paused=xe,i(De),Z()}return{configure:Ue,choose:Nt,seek:W,fit:$e,focus:ee,playback(De,xe,ze){I&&(De&&I.time>=I.getClip().duration&&I.reset().play(),I.paused=!De,I.timeScale=xe,I.setLoop(ze?Z_:$_,ze?1/0:1),Z())},capture(){d.render(c,u);const De=document.createElement("canvas");De.width=f.width,De.height=f.height;const xe=De.getContext("2d");xe.fillStyle=B.pale?"#e3e9f4":"#1b2232",xe.fillRect(0,0,De.width,De.height),xe.drawImage(f,0,0);const ze=document.createElement("a");ze.download="Studio.png",ze.href=De.toDataURL("image/png"),ze.click()},dispose(){A=!0,a.abort(),cancelAnimationFrame(F),xt.disconnect(),document.removeEventListener("visibilitychange",Te),f.removeEventListener("webglcontextlost",s),p.removeEventListener("change",Z),p.dispose(),L==null||L.stopAllAction(),b&&(L==null||L.uncacheRoot(b)),E.forEach((De,xe)=>{xe.material=De}),I_(c),y.dispose(),M.dispose(),x==null||x.dispose(),Pe.shadow.dispose(),d.dispose(),d.forceContextLoss(),f.remove()}}}const vc=new Map;function eb(o){return C.jsx(tb,{...o},o.asset.id+o.asset.files.glb)}function tb({asset:o,en:e,onAnimated:t}){var me;const i=(Z,de)=>e?de:Z,s=Ze.useRef(null),a=Ze.useRef(null),c=Ze.useRef(),u=Ze.useRef(t);u.current=t;const[d,f]=Ze.useState(Lv),[p,g]=Ze.useState(),[_,y]=Ze.useState(!o.files.glb),[M,E]=Ze.useState(!1),[S,x]=Ze.useState(""),[L,I]=Ze.useState(-1),[b,Y]=Ze.useState("model"),[B,D]=Ze.useState(0),[O,R]=Ze.useState(!1),[A,F]=Ze.useState(!0),[oe,ne]=Ze.useState(1),[fe,pe]=Ze.useState(0),ie=p==null?void 0:p.clips[Math.max(0,L)],he=ie&&((me=o.hits)==null?void 0:me[ie.name]);Ze.useEffect(()=>{if(!(_||!a.current||!o.files.glb)){try{c.current=JA(a.current,o.files.glb,g,D,()=>y(!0))}catch{y(!0)}return()=>{var Z;(Z=c.current)==null||Z.dispose(),c.current=void 0}}},[_,fe,o.files.glb]),Ze.useEffect(()=>(u.current(!!ie&&!_),()=>u.current(!1)),[!!ie,_]),Ze.useEffect(()=>{var Z;(Z=c.current)==null||Z.configure(d)},[d,fe]);const H=Ze.useRef(-1);Ze.useEffect(()=>{if(!p)return;const Z=vc.get(o.id);Z!==void 0&&I(p.clips.findIndex(de=>de.name===Z))},[o.id,p]),Ze.useEffect(()=>{var Z;H.current!==L&&((Z=c.current)==null||Z.choose(L),H.current=L,L<0?vc.delete(o.id):ie&&vc.set(o.id,ie.name))},[ie,L,o.id]),Ze.useEffect(()=>{var Z;(Z=c.current)==null||Z.playback(O,oe,A)},[O,oe,A,L,ie]),Ze.useEffect(()=>{ie&&!A&&B>=ie.duration&&R(!1)},[B,A,ie]),Ze.useEffect(()=>{function Z(){E(document.fullscreenElement===s.current)}function de(Te){Te.key==="Escape"&&(x(""),document.fullscreenElement||E(!1))}return document.addEventListener("fullscreenchange",Z),document.addEventListener("keydown",de),()=>{document.removeEventListener("fullscreenchange",Z),document.removeEventListener("keydown",de)}},[]);async function ue(){if(M&&document.fullscreenElement)await document.exitFullscreen();else if(M)E(!1);else try{await s.current.requestFullscreen()}catch{E(!0)}}function re(Z){var de,Te;f({...d,orbit:!1}),Z==="home"?(Y("model"),(de=c.current)==null||de.focus("model")):(Te=c.current)==null||Te.fit(Z),x("")}function k(Z){var Te;const de=b===Z?"model":Z;f({...d,orbit:!1}),x(""),Y(de),(Te=c.current)==null||Te.focus(de)}function ee(Z,de,Te,Ue){return C.jsx("button",{type:"button","aria-label":Z,title:Z,"aria-pressed":Ue,onClick:Te,children:de})}const Pe={front:i("Trước","Front"),back:i("Sau","Back"),left:i("Trái","Left"),right:i("Phải","Right"),top:i("Trên","Top")},J=Z=>x(Z===S?"":Z);return C.jsxs("div",{className:"sv"+(M?" sv-full":"")+(d.pale?" sv-pale":""),ref:s,children:[C.jsxs("div",{className:"sv-screen",children:[C.jsx("div",{className:"sv-host",ref:a,onPointerDown:()=>x("")}),_?C.jsxs("div",{className:"sv-error",role:"alert",children:[o.files.png&&C.jsx("img",{src:o.files.png,alt:o.name,onError:Z=>Z.currentTarget.hidden=!0}),C.jsxs("strong",{children:[C.jsx(bx,{size:16})," ",o.files.glb?i("Không mở được 3D","3D unavailable"):i("Thiếu tệp GLB","Missing GLB")]}),C.jsxs("details",{children:[C.jsx("summary",{children:i("Hướng dẫn","Troubleshooting")}),i("Bật tăng tốc đồ họa và WebGL 2, rồi mở lại Studio. Tạo lại mẫu nếu tệp bị thiếu hoặc lỗi.","Enable hardware acceleration and WebGL 2 and reopen Studio. Rebuild missing or damaged files.")]}),o.files.glb&&C.jsx("button",{onClick:()=>{g(void 0),R(!1),I(-1),H.current=-1,Y("model"),D(0),y(!1),pe(fe+1)},children:i("Thử lại","Retry")}),M&&C.jsx("button",{onClick:ue,children:i("Thoát","Exit")})]}):p?C.jsxs(C.Fragment,{children:[C.jsxs("div",{className:"sv-info",children:[C.jsxs("span",{title:i("Tam giác","Triangles"),children:[C.jsx($x,{}),p.triangles.toLocaleString(e?"en-US":"vi-VN")]}),C.jsxs("span",{children:[C.jsx(Sa,{}),p.dimensions]}),C.jsx("span",{children:p.clips.length?p.clips.length+" clip"+(e&&p.clips.length>1?"s":""):i("Model tĩnh","Static model")})]}),C.jsxs("div",{className:"sv-tools",children:[p.face&&ee(i("Cận mặt","Face close-up"),C.jsx(Xx,{}),()=>k("face"),b==="face"),p.weapon&&ee(i("Xem riêng vũ khí","Isolate weapon"),C.jsx(rd,{}),()=>k("weapon"),b==="weapon"),ee(i("Đặt lại góc nhìn","Reset view"),C.jsx(wa,{}),()=>re("home")),ee(i("Căn vừa","Fit"),C.jsx(N_,{}),()=>re("fit")),ee(i("Góc nhìn","Views"),C.jsx(Tx,{}),()=>J("views"),S==="views"),ee(i("Tự xoay camera","Auto orbit"),C.jsx(Ox,{}),()=>f({...d,orbit:!d.orbit}),d.orbit),C.jsx("i",{}),ee(i("Lưới sàn","Grid"),C.jsx(Px,{}),()=>f({...d,grid:!d.grid}),d.grid),ee(i("Vật liệu và ánh sáng","Material and light"),C.jsx(Kx,{}),()=>J("light"),S==="light"),ee(i("Lưu ảnh PNG","Save PNG"),C.jsx(Ax,{}),()=>{var Z;return(Z=c.current)==null?void 0:Z.capture()}),ee(M?i("Thoát toàn màn hình","Exit fullscreen"):i("Toàn màn hình","Fullscreen"),M?C.jsx(Fx,{}):C.jsx(kx,{}),ue)]}),S&&C.jsx("div",{className:"sv-menu",children:S==="views"?Object.keys(Pe).map(Z=>C.jsx("button",{onClick:()=>re(Z),children:Pe[Z]},Z)):C.jsxs(C.Fragment,{children:[C.jsxs("label",{children:[i("Bề mặt","Surface"),C.jsxs("select",{value:d.mode,onChange:Z=>f({...d,mode:Z.target.value}),children:[C.jsx("option",{value:"original",children:i("Gốc","Original")}),C.jsx("option",{value:"clay",children:i("Đơn sắc","Clay")}),C.jsx("option",{value:"wire",children:"Wireframe"})]})]}),C.jsxs("label",{children:[i("Ánh sáng","Light")," ",Math.round(d.light*100),"%",C.jsx("input",{type:"range",min:".2",max:"2",step:".05",value:d.light,onChange:Z=>f({...d,light:+Z.target.value})})]}),C.jsxs("label",{children:[C.jsx("input",{type:"checkbox",checked:d.pale,onChange:Z=>f({...d,pale:Z.target.checked})}),i("Nền sáng","Light background")]})]})})]}):C.jsxs("div",{className:"sv-loading",role:"status",children:[C.jsx(xc,{}),i("Đang nạp mô hình…","Loading model…")]})]}),!_&&ie&&p&&C.jsxs("div",{className:"sv-timeline",children:[C.jsxs("select",{"aria-label":"Clip",value:L,onChange:Z=>{R(!1),I(+Z.target.value)},children:[C.jsx("option",{value:-1,children:i("Tư thế nghỉ","Rest pose")}),p.clips.map((Z,de)=>C.jsx("option",{value:de,children:Z.name||"Clip "+(de+1)},de))]}),ee(O?i("Tạm dừng","Pause"):i("Phát","Play"),O?C.jsx(Hx,{}):C.jsx(Gx,{}),()=>{L<0&&I(0),R(!O)}),ee(i("Lặp","Loop"),C.jsx(Wx,{}),()=>F(!A),A),C.jsx("select",{"aria-label":i("Tốc độ","Speed"),value:oe,onChange:Z=>ne(+Z.target.value),children:[.25,.5,.75,1,1.25,1.5,1.75,2].map(Z=>C.jsxs("option",{value:Z,children:[Z,"×"]},Z))}),C.jsxs("output",{children:[L<0?i("Tĩnh","Static"):B.toFixed(2)," / ",ie.duration.toFixed(2)," s ",o.fps?" · "+Math.round(B*o.fps)+"f":""]}),C.jsxs("div",{className:"sv-scrub",children:[L>=0&&he&&C.jsx("span",{title:i("Khoảng trúng đòn","Hit window"),style:{left:100*he[0]/ie.duration+"%",width:100*(he[1]-he[0])/ie.duration+"%"}}),C.jsx("input",{"aria-label":i("Thời gian","Time"),type:"range",min:"0",max:ie.duration,value:B,step:"any",onChange:Z=>{var de,Te;L<0&&(I(0),(de=c.current)==null||de.choose(0),H.current=0,vc.set(o.id,ie.name)),(Te=c.current)==null||Te.seek(+Z.target.value)}})]})]})]})}const nb=vx.createRoot(document.getElementById("root"));function ib(){const[o,e]=Ze.useState(localStorage.lang==="en"),t=(V,Ge)=>o?Ge:V,[i,s]=Ze.useState(),[a,c]=Ze.useState(!1),[u,d]=Ze.useState(!1),[f,p]=Ze.useState(""),[g,_]=Ze.useState(""),[y,M]=Ze.useState("create"),[E,S]=Ze.useState("beacon"),[x,L]=Ze.useState(!1),[I,b]=Ze.useState(localStorage.asset||""),[Y,B]=Ze.useState(!1),[D,O]=Ze.useState(!1),[R,A]=Ze.useState(!1),[F,oe]=Ze.useState(),ne=Ze.useRef(null),[fe,pe]=Ze.useState(0),[ie,he]=Ze.useState([]),[H,ue]=Ze.useState(""),[re,k]=Ze.useState(""),[ee,Pe]=Ze.useState(""),[J,me]=Ze.useState("new"),Z=Ze.useRef(null),de=Ze.useRef(sessionStorage.job||""),Te=Ze.useRef(0),Ue=Ze.useRef(!1);function $e(V){localStorage.asset=V,b(V),A(!1),L(!1),de.current=sessionStorage.job=""}function Mt(V){p(""),M(V),A(!0),_(""),L(!1)}function xt(V){e(V),localStorage.lang=V?"en":"vi",document.documentElement.lang=localStorage.lang}async function Nt(){const V=++Te.current;try{const Ge=await fetch("/api/state",{signal:AbortSignal.timeout(8e3)});if(!Ge.ok)throw Error();const Tt=await Ge.json();if(Te.current!==V)return;s(Tt),c(!1);const mt=Tt.jobs.find(Qt=>Qt.id===de.current);mt!=null&&mt.asset&&($e(mt.asset),p(mt.status==="cache"?"cache":"succeeded")),mt&&["failed","needs_analysis","cancelled"].includes(mt.status)&&(de.current=sessionStorage.job="",M("queue"),A(!0))}catch{if(V===Te.current)return c(!0),!1}}Ze.useEffect(()=>{document.documentElement.lang=o?"en":"vi";let V,Ge=!1,Tt=0;const mt=async()=>{const Jn=await Nt();Ge||(Tt=Jn===!1?Tt+1:0,Tt<6&&(V=window.setTimeout(mt,Tt?Math.min(12e3,1200*2**Tt):document.hidden?5500:1550)))};mt();const Qt=Jn=>{Jn.key==="Escape"&&(L(!1),A(!1),_(""))};return addEventListener("keydown",Qt),()=>{Ge=!0,clearTimeout(V),removeEventListener("keydown",Qt)}},[]),Ze.useEffect(()=>{if(f){const V=setTimeout(()=>p(""),3600);return()=>clearTimeout(V)}},[f]);const W=(i==null?void 0:i.assets)||[],De=(i==null?void 0:i.jobs)||[],xe=W.find(V=>V.id===I)||W[0],ze=xe==null?void 0:xe.files.glb,Ie=De.filter(V=>["queued","running"].includes(V.status)),it=Ie.find(V=>V.id===de.current),Ee={queued:t("Đang chờ","Queued"),running:t("Đang xử lý","Running"),needs_analysis:t("Chờ Codex phân tích","Awaiting Codex analysis"),succeeded:t("Đã hoàn tất","Completed"),cache:t("Đã dùng bản lưu","Verified cache"),failed:t("Không thể dựng","Failed"),cancelled:t("Đã hủy","Cancelled"),copied:t("Đã sao chép","Copied")},N=V=>V==="Hải đăng mẫu"||V==="coastal_beacon"?t("Hải đăng mẫu","Coastal beacon"):V==="Kiếm tập"?t("Kiếm tập","Practice sword"):o&&/^(Pháp sư · |Du hiệp · |Cung thủ elf · )?(Pháp trượng|Đại kiếm|Cung dài)$/.test(V)?V.replace("Pháp sư","Mage").replace("Du hiệp","Ranger").replace("Pháp trượng","Staff").replace("Đại kiếm","Greatsword").replace("Cung thủ elf","Elf archer").replace("Cung dài","Longbow"):V.replace(/\.(png|jpe?g|webp)$/i,""),[w,Q]=Ze.useState("character"),_e=E==="detail"||E==="fantasy",ye=Zx(i==null?void 0:i.catalog,E==="detail",o),ge=V=>V.startsWith("studio_")?t("Dựng theo mẫu","Template build"):V.startsWith("reference")?t("Theo cấu hình đã phân tích","Reviewed recipe"):"",Xe=[["beacon",Sa,t("Hải đăng mẫu","Coastal beacon"),t("Dựng từ mẫu có sẵn","Built-in example")],["badge",Lx,t("Huy hiệu từ ảnh","Image badge"),t("In ảnh lên mặt huy hiệu 3D","Print on a 3D badge")],["sword",rd,t("Kiếm tập","Practice sword"),t("Tùy chỉnh độ dài và màu sắc","Set blade length and colors")],["character",Vx,t("Dựng nhanh","Quick build"),t("Nhân vật theo công thức cũ","Legacy character recipe")],["detail",Nx,t("Dựng chi tiết","Detailed build"),t("Chọn ngoại hình, nghề nghiệp và động tác","Choose appearance, profession and clips")],["fantasy",rd,t("Vũ khí fantasy","Fantasy weapons"),t("Tùy chỉnh kích thước vũ khí","Customize weapon dimensions")],["reference",ig,t("Dựng theo ảnh với Codex","Reference with Codex"),t("Ảnh nhân vật hoặc vũ khí","Character or weapon image")]],Le=[["create",og,t("Tạo mới","Create")],["library",Ux,t("Thư viện","Library")],["queue",sg,t("Hàng đợi","Queue")],["settings",ag,t("Cài đặt","Settings")]];async function Be(V,Ge={},Tt){if(!(Ue.current||!i||a)){Ue.current=!0,d(!0),_("");try{const mt=await fetch("/api/"+V,{method:"POST",headers:{"X-Studio-Token":i.token,...Tt?{"X-Filename":encodeURIComponent(Tt)}:{"Content-Type":"application/json"}},body:Tt?Ge:JSON.stringify(Ge),signal:AbortSignal.timeout(3e4)}),Qt=await mt.json();if(!mt.ok)throw Error(Qt.error);Tt&&oe({...Qt,name:Tt}),(V==="jobs"||V.endsWith("/retry"))&&(de.current=sessionStorage.job=Qt.id,A(!1)),await Nt()}catch(mt){_(mt instanceof Error?mt.message:"Error")}finally{d(!1),Ue.current=!1}}}function gt(V){if(V){if(oe(void 0),V.size>20971520||!V.size||!/[.](png|jpe?g|webp)$/i.test(V.name))return _(t("Chọn ảnh PNG, JPEG hoặc WebP dưới 20 MiB.","Use PNG, JPEG or WebP up to 20 MiB."));Be("upload",V,V.name)}}const Ae=C.jsxs("button",{className:"lang","aria-label":t("Đổi ngôn ngữ","Switch language"),title:t("Đổi sang tiếng Anh","Switch to Vietnamese"),onClick:()=>xt(!o),children:[C.jsx(Dx,{}),o?"EN":"VI"]}),We=(V,Ge,Tt)=>C.jsxs("button",{"aria-label":Tt,className:y===V?"on":"",onClick:()=>Mt(V),children:[C.jsx(Ge,{}),V==="queue"&&Ie.length>0&&C.jsx("i",{}),C.jsx("span",{children:Tt})]},V),rt=Le.find(V=>V[0]===y)[2],tt=i==null?void 0:i.sword,Ve=ie.length?ie:(tt==null?void 0:tt.palette)||[],_t=fe||(tt==null?void 0:tt.blade_length)||0,at=E==="badge"||E==="character"||E==="reference",Lt=!!(i!=null&&i.blender)&&!a&&!u&&(!at||F)&&(!_e||ye.valid);function j(){Be("jobs",{mode:E,..._e?ye.fields:at?{upload:F==null?void 0:F.id,filename:F==null?void 0:F.name,...E==="reference"?{target:w}:{}}:E==="sword"?{blade_length:_t,palette:Ve}:{}})}const Ne=E==="beacon"?t("Dựng hải đăng mẫu","Build sample beacon"):E==="character"||E==="reference"?t("Tạo yêu cầu phân tích","Request analysis"):t("Tạo 3D","Create 3D"),ce=W.filter(V=>(!re||V.group===re)&&(!ee||ee==="missing"===V.missing)&&(N(V.name)+" "+V.key).toLowerCase().includes(H.toLowerCase())).sort((V,Ge)=>J==="old"?V.created-Ge.created:J==="name"?V.name.localeCompare(Ge.name):Ge.created-V.created),ve=(V,Ge)=>C.jsxs("a",{className:"btn",href:V+"?download",download:!0,children:[C.jsx(Cx,{}),Ge]},V),Fe=(V,Ge)=>C.jsxs("div",{className:"empty",children:[C.jsx(V,{}),Ge,C.jsxs("button",{onClick:()=>Mt("create"),children:[C.jsx(og,{}),Le[0][2]]})]}),ke=C.jsx("p",{children:t("Chạy Doctor.bat, kiểm tra Blender 5.3.x và Python 3.11 x64 rồi mở lại Studio.","Run Doctor.bat, check Blender 5.3.x and Python 3.11 x64, then restart Studio.")}),lt=it?N(it.name).slice(0,16)+" · "+(it.status==="queued"?Ee.queued:t("Đang xử lý","Running")):"",zt=V=>o?V:{Items:"Vật phẩm",Weapons:"Vũ khí",Characters:"Nhân vật",Equipment:"Trang bị",Monsters:"Quái vật",Environment:"Môi trường"}[V]||V;return C.jsxs("div",{className:"app "+(R?"drawer":""),children:[C.jsxs("header",{children:[C.jsxs("div",{className:"brand",children:[C.jsxs("svg",{width:"32",height:"34",viewBox:"0 0 32 34",fill:"none",children:[C.jsx("path",{fill:"#ac9aff",d:"M16 1 31 9 16 17 1 9Z"}),C.jsx("path",{fill:"#8261fe",d:"M1 12 14.5 19.5V33L1 25.5Z"}),C.jsx("path",{fill:"#6843dc",d:"M31 12 17.5 19.5V33L31 25.5Z"}),C.jsx("path",{fill:"#33256a",d:"M8 9 16 5 24 9 16 13Z"})]}),C.jsx("b",{children:"Codex 3D"})," Studio"]}),C.jsxs("div",{className:"current",children:[C.jsx(Sa,{}),C.jsx("strong",{children:xe?N(xe.name):Xe[0][2]}),C.jsx("small",{children:(xe==null?void 0:xe.version)||t("Mẫu","Sample")})]}),C.jsxs("div",{className:"actions",children:[C.jsxs("button",{className:"health",onClick:()=>Mt("settings"),children:[C.jsx("i",{className:i!=null&&i.blender&&!a?"good":"bad"}),"Blender ",a?"—":(i==null?void 0:i.version)||"…"]}),C.jsxs("button",{className:"count",onClick:()=>Mt("queue"),title:Le[2][2],children:[C.jsx(sg,{}),Ie.length]}),Ae,C.jsx("button",{title:Le[3][2],onClick:()=>Mt("settings"),children:C.jsx(ag,{})})]})]}),C.jsx("nav",{children:Le.map(V=>We(...V))}),C.jsxs("aside",{children:[C.jsxs("div",{className:"heading",children:[C.jsx("h2",{children:rt}),C.jsx("button",{className:"mobile","aria-label":t("Đóng","Close"),onClick:()=>A(!1),children:C.jsx(yh,{})})]}),C.jsxs("div",{className:"scroll",ref:Z,children:[y==="create"&&C.jsxs(C.Fragment,{children:[C.jsx("label",{className:"kicker",children:t("Chọn tác vụ","Task type")}),C.jsx("div",{className:"modes",children:Xe.map(([V,Ge,Tt,mt])=>C.jsxs("button",{title:mt,className:E===V?"selected":"","aria-pressed":E===V,onClick:()=>{var Qt;S(V),_(""),(Qt=Z.current)==null||Qt.scrollTo(0,0)},children:[C.jsx("span",{children:C.jsx(Ge,{})}),C.jsxs("div",{children:[C.jsx("b",{children:Tt}),C.jsx("small",{children:mt})]}),E===V?C.jsx(eg,{}):C.jsx(tg,{})]},V))}),E==="beacon"&&C.jsxs("section",{children:[C.jsx("label",{className:"kicker",children:t("Đầu ra","Output")}),C.jsx("div",{className:"formats",children:["GLB","BLEND","PNG"].map(V=>C.jsx("span",{children:V},V))}),C.jsx("p",{children:t("Tạo mô hình đầu tiên bằng Blender. Không cần ảnh đầu vào.","Build your first model with Blender. No input image required.")})]}),_e&&(ye.form||C.jsx("p",{role:"status",children:t("Đang tải danh mục…","Loading catalog…")})),E==="reference"&&C.jsx("div",{className:"choices",children:C.jsxs("label",{children:[t("Loại ảnh","Subject"),C.jsxs("select",{value:w,onChange:V=>Q(V.target.value),children:[C.jsx("option",{value:"character",children:t("Nhân vật","Character")}),C.jsx("option",{value:"weapon",children:t("Vũ khí","Weapon")})]})]})}),at&&C.jsxs("section",{children:[C.jsx("label",{className:"kicker",children:t("Ảnh đầu vào","Input image")}),C.jsx("input",{ref:ne,type:"file",hidden:!0,accept:".jpg,.jpeg,.png,.webp",onChange:V=>{var Ge;gt((Ge=V.target.files)==null?void 0:Ge[0]),V.target.value=""}}),C.jsx("button",{className:"drop "+(D?"drag":""),disabled:u,onDragOver:V=>{V.preventDefault(),O(!0)},onDragLeave:()=>O(!1),onDrop:V=>{V.preventDefault(),O(!1),gt(V.dataTransfer.files[0])},onClick:()=>{var V;return(V=ne.current)==null?void 0:V.click()},children:F?C.jsxs(C.Fragment,{children:[C.jsx("img",{src:F.preview}),C.jsx("b",{children:F.name}),C.jsx("small",{children:t("Thay ảnh","Replace image")})]}):C.jsxs(C.Fragment,{children:[C.jsx(ig,{}),C.jsx("b",{children:t("Chọn ảnh hoặc thả vào đây","Choose or drop an image")}),C.jsx("small",{children:"PNG, JPG, WebP · 20 MiB · 24 MP"})]})}),(E==="character"||E==="reference")&&C.jsx("p",{children:t("Tạo phiếu để Codex xem ảnh và viết công thức. Studio sẽ tiếp tục khi có JSON hợp lệ.","Ask Codex to review the image and write a recipe. Studio resumes when a valid JSON file appears.")})]}),E==="sword"&&tt&&C.jsxs("section",{children:[C.jsxs("div",{className:"line",children:[t("Chiều dài lưỡi","Blade length")," ",C.jsxs("b",{children:[_t.toFixed(2)," m"]})]}),C.jsx("input",{type:"range",min:tt.min,max:tt.max,step:".01",value:_t,onChange:V=>pe(+V.target.value)}),C.jsxs("details",{children:[C.jsx("summary",{children:t("Bảng màu","Palette")}),C.jsx("div",{className:"palette",children:Ve.map((V,Ge)=>C.jsx("input",{type:"color",title:t("Màu ","Color ")+(Ge+1),value:V,onChange:Tt=>he(Ve.map((mt,Qt)=>Ge===Qt?Tt.target.value:mt))},Ge))})]}),C.jsxs("button",{onClick:()=>{pe(0),he([])},children:[C.jsx(wa,{}),t("Khôi phục","Reset")]})]})]}),y==="queue"&&C.jsxs(C.Fragment,{children:[De.length===0&&Fe(ng,t("Chưa có tác vụ","No tasks yet")),De.map(V=>{var Ge,Tt;return C.jsxs("article",{children:[C.jsxs("div",{className:"row",children:[C.jsx("img",{src:V.preview||((Ge=W.find(mt=>mt.id===V.asset))==null?void 0:Ge.files.png)||"/sample.png",alt:""}),C.jsxs("div",{children:[C.jsx("strong",{title:V.name,children:V.mode==="character"?V.name:N(V.name)}),C.jsxs("small",{children:[new Date(V.created*1e3).toLocaleTimeString(o?"en-GB":"vi-VN")," · ",Math.max(0,Math.floor((V.ended||Date.now()/1e3)-V.created))," s"]})]})]}),C.jsxs("b",{className:"status "+V.status,children:[V.status==="running"&&C.jsx(xc,{className:"spin"}),Ee[V.status]]}),(V.mode==="detail"||V.mode==="fantasy")&&C.jsx("small",{children:ge("studio_")}),V.asset&&V.mode==="reference"&&C.jsx("small",{children:ge("reference")}),V.prompt&&C.jsxs(C.Fragment,{children:[C.jsx("p",{children:t("Mở dự án trong Codex và gửi yêu cầu này. Studio đợi công thức JSON.","Open the project in Codex and send this prompt. Studio is waiting for JSON.")}),C.jsxs("button",{onClick:()=>navigator.clipboard.writeText(V.prompt).then(()=>p("copied")).catch(()=>_("Clipboard")),children:[C.jsx(Rx,{}),t("Sao chép prompt cho Codex","Copy prompt for Codex")]}),V.request&&ve(V.request,t("Tải yêu cầu","Request")),C.jsxs("button",{onClick:()=>Be("open/"+V.id),children:[C.jsx(rg,{}),t("Mở thư mục","Folder")]})]}),V.asset&&W.some(mt=>mt.id===V.asset)&&C.jsxs("button",{onClick:()=>$e(V.asset),children:[C.jsx(Mx,{}),t("Mở kết quả","Open result")]}),V.status==="queued"&&C.jsx("button",{onClick:()=>Be("jobs/"+V.id+"/cancel"),children:t("Hủy","Cancel")}),["failed","cancelled"].includes(V.status)&&C.jsxs("button",{onClick:()=>Be("jobs/"+V.id+"/retry"),children:[C.jsx(wa,{}),t("Thử lại","Retry")]}),V.error&&C.jsx("p",{children:V.error}),C.jsxs("details",{children:[C.jsx("summary",{children:t("Chi tiết xử lý","Processing details")}),V.stage," ",V.version,(Tt=V.warnings)==null?void 0:Tt.map((mt,Qt)=>C.jsx("p",{children:mt},Qt)),C.jsx("br",{}),V.id]})]},V.id)})]}),y==="library"&&C.jsxs(C.Fragment,{children:[C.jsxs("div",{className:"search",children:[C.jsx(qx,{}),C.jsx("input",{placeholder:t("Tìm theo tên","Search by name"),value:H,onChange:V=>ue(V.target.value)})]}),C.jsxs("div",{className:"filters",children:[C.jsxs("select",{"aria-label":"Group",value:re,onChange:V=>k(V.target.value),children:[C.jsx("option",{value:"",children:t("Tất cả nhóm","All groups")}),[...new Set(W.map(V=>V.group))].map(V=>C.jsx("option",{value:V,children:zt(V)},V))]}),C.jsxs("select",{"aria-label":"Status",value:ee,onChange:V=>Pe(V.target.value),children:[C.jsx("option",{value:"",children:t("Trạng thái","Status")}),C.jsx("option",{value:"ok",children:t("Sẵn sàng","Ready")}),C.jsx("option",{value:"missing",children:t("Thiếu tệp","Missing")})]})]}),C.jsxs("select",{"aria-label":"Sort",value:J,onChange:V=>me(V.target.value),children:[C.jsx("option",{value:"new",children:t("Gần nhất","Latest")}),C.jsx("option",{value:"old",children:t("Cũ nhất","Oldest")}),C.jsx("option",{value:"name",children:"A – Z"})]}),C.jsx("div",{className:"cards",children:ce.map(V=>C.jsxs("button",{className:V===xe?"selected":"",title:V.key,onClick:()=>$e(V.id),children:[V.files.png?C.jsx("img",{loading:"lazy",src:V.files.png}):C.jsx(Gl,{}),C.jsx("strong",{children:N(V.name)}),C.jsx("small",{children:V.missing?t("Thiếu tệp","Missing files"):V.version})]},V.id))}),!ce.length&&Fe(wx,t("Không có kết quả","No results"))]}),y==="settings"&&C.jsxs(C.Fragment,{children:[C.jsxs("article",{children:[C.jsxs("div",{className:"line",children:[t("Ngôn ngữ","Language"),Ae]}),C.jsx("p",{children:"Studio 4.6.0-rc.3 · Core 4.5.0-rc.2"}),C.jsxs("b",{children:["Blender ",(i==null?void 0:i.version)||"—"]}),ke,C.jsx("small",{children:"GameAssetsV3/Work/studio-host/studio.log"})]}),C.jsxs("article",{children:[C.jsx("b",{children:t("Trang bị","Equipment")}),(i==null?void 0:i.equipment)==="preset"?C.jsx("button",{onClick:()=>{ue(""),Pe(""),k("Equipment"),Mt("library")},children:t("Xem bộ có sẵn","View presets")}):C.jsx("p",{children:t("Thiếu bộ trang bị. Chỉ nhập gói tương thích có manifest đã kiểm tra bằng Setup/import_assets.py. Core chưa hỗ trợ gắn món tùy ý.","No presets. Import a compatible verified pack via Setup/import_assets.py. Core cannot fit arbitrary gear.")})]}),C.jsxs("article",{children:[C.jsx("b",{children:t("Phím tắt","Shortcuts")}),C.jsx("p",{children:t("Kéo để xoay, kéo chuột phải để dịch, cuộn để thu phóng. Esc đóng ngăn.","Drag to orbit, right-drag to pan, scroll to zoom. Esc closes panels.")}),C.jsx("p",{children:t("Để dừng Studio sau khi làm việc, chạy Stop-Studio.bat.","Run Stop-Studio.bat to stop Studio.")})]})]})]},y),y==="create"&&C.jsxs("footer",{children:[i&&!i.blender?ke:C.jsxs("div",{className:"local",children:[C.jsx(Yx,{}),t("Xử lý cục bộ trên máy","Processed locally on this PC")]}),C.jsxs("button",{className:"primary",disabled:!Lt||!!it&&it.mode===E,onClick:j,children:[u||(it==null?void 0:it.mode)===E?C.jsx(xc,{className:"spin"}):C.jsx(Sa,{}),(it==null?void 0:it.mode)===E?lt:Ne]})]})]}),C.jsxs("main",{children:[C.jsxs("div",{className:"top",children:[C.jsxs("div",{children:[C.jsxs("span",{className:"mini",children:[C.jsx(Sa,{})," ",xe?N(xe.name):Xe[0][2]]}),C.jsxs("span",{className:"wide",title:t("Kéo để xoay · Chuột phải để dịch · Cuộn để thu phóng","Drag to orbit · Right-drag to pan · Scroll to zoom"),children:[C.jsx(N_,{}),t("Khung nhìn 3D","3D viewport")]}),xe&&ge(xe.key)&&C.jsx("span",{className:"origin",children:ge(xe.key)})]}),C.jsxs("div",{children:[(xe==null?void 0:xe.files.glb)&&ve(xe.files.glb,t("Tải GLB","Get GLB")),xe&&C.jsxs("button",{"aria-label":t("Chi tiết","Details"),"aria-expanded":x,onClick:()=>L(!x),children:[C.jsx(zx,{}),C.jsx("span",{children:t("Chi tiết","Details")})]})]})]}),C.jsxs("div",{className:"workspace",children:[C.jsxs("div",{className:"stage",children:[ze?C.jsx(eb,{asset:xe,en:o,onAnimated:B},xe.id):xe?C.jsxs("div",{className:"empty",children:[xe.files.png&&C.jsx("img",{src:xe.files.png}),C.jsx(Gl,{}),t("Thiếu tệp. Khôi phục từ bản sao hoặc tạo lại với đầu vào mới.","Missing files. Restore a backup or rebuild with new inputs.")]}):C.jsxs("div",{className:"sample",children:[C.jsx("div",{className:"plane"}),C.jsx("img",{src:"/sample.png",alt:Xe[0][2]}),C.jsxs("div",{className:"caption",children:[C.jsx("b",{children:t("Mẫu hải đăng","Coastal beacon")}),C.jsx("small",{children:t("Ảnh xem trước · Dựng mẫu để xoay xem 3D","Preview · Build the sample to explore in 3D")})]})]}),it&&C.jsxs("button",{className:"progress",onClick:()=>Mt("queue"),children:[C.jsx(xc,{className:"spin"}),lt,C.jsx(tg,{})]})]}),x&&xe&&C.jsxs("div",{className:"details",children:[C.jsxs("div",{className:"line",children:[C.jsx("h3",{children:t("Chi tiết","Details")}),C.jsx("button",{"aria-label":t("Đóng","Close"),onClick:()=>L(!1),children:C.jsx(yh,{})})]}),C.jsx("b",{children:N(xe.name)}),ge(xe.key)&&C.jsx("small",{className:"origin",children:ge(xe.key)}),C.jsxs("p",{children:[zt(xe.group)," · ",new Date(xe.created*1e3).toLocaleString(o?"en-GB":"vi-VN")]}),C.jsx("select",{value:xe.id,"aria-label":"Version",onChange:V=>{de.current=sessionStorage.job="",b(V.target.value),localStorage.asset=V.target.value},children:W.filter(V=>V.key===xe.key&&V.group===xe.group).map(V=>C.jsx("option",{value:V.id,children:V.version},V.id))}),C.jsxs("div",{className:"compare",children:[xe.source&&C.jsxs("div",{children:[C.jsx("img",{src:xe.source}),t("Ảnh gốc","Input")]}),xe.files.png&&C.jsxs("div",{children:[C.jsx("img",{src:xe.files.png}),t("Bản dựng","Render")]})]}),xe.missing&&C.jsx("p",{children:t("Thiếu tệp. Khôi phục bản sao gốc.","Missing files. Restore a backup.")}),C.jsx("label",{className:"kicker",children:t("Xuất mô hình","Export")}),C.jsx("div",{className:"formats",children:Object.entries(xe.files).map(([V,Ge])=>ve(Ge,V.toUpperCase()))}),C.jsxs("button",{onClick:()=>Be("open/"+xe.id),children:[C.jsx(rg,{}),t("Mở thư mục kết quả","Open output folder")]})]})]}),(!Y||!ze)&&C.jsx("div",{className:"recent",children:W.length?C.jsxs(C.Fragment,{children:[C.jsxs("button",{onClick:()=>Mt("library"),children:[C.jsx(ng,{}),t("Gần đây","Recent")]}),C.jsx("div",{children:W.slice(0,12).map(V=>C.jsxs("button",{className:V===xe?"selected":"",title:N(V.name),onClick:()=>$e(V.id),children:[V.files.png?C.jsx("img",{src:V.files.png}):C.jsx(Gl,{}),C.jsx("strong",{children:N(V.name)})]},V.id))})]}):C.jsx(C.Fragment,{children:C.jsxs("span",{children:[C.jsx(Ix,{}),t("Dựng mẫu để mở khung nhìn tương tác","Build the sample for interactive controls")]})})})]}),(a||f||g)&&C.jsxs("div",{role:"alert",className:"toast "+(a||g?"warning":""),children:[a||g?C.jsx(Gl,{}):C.jsx(eg,{}),C.jsx("div",{children:a?t("Mất kết nối. Kiểm tra cửa sổ Studio.bat.","Disconnected. Check the Studio.bat window."):g?(o?"Check your file or settings. ":"")+g:Ee[f]}),a&&C.jsxs("button",{onClick:()=>location.reload(),children:[C.jsx(wa,{}),t("Thử lại","Retry")]}),!a&&C.jsx("button",{"aria-label":t("Đóng","Close"),onClick:()=>{p(""),_("")},children:C.jsx(yh,{})})]})]})}nb.render(C.jsx(ib,{}));
